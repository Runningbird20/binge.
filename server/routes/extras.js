const express = require('express');

const router = express.Router();

// Server-side helpers that need secret keys (OMDb, Groq) or shared caching:
//   GET  /api/extras/ratings?type=movie|tv&tmdb=ID     IMDb / RT / Metacritic
//   GET  /api/extras/episodes?tmdb=ID&season=N          IMDb episode ratings
//   POST /api/extras/ai/picks { q }                     conversational search
//   GET  /api/extras/subtitles?type=&tmdb=&season=&episode=&lang=  OpenSubtitles (cached)
// OMDB_API_KEY (free, 1,000 requests/day) and GROQ_API_KEY are server-only.
// Results are cached in Supabase (title_ratings, episode_ratings_cache) via
// the service role so the OMDb quota is shared across all users.

const TMDB = 'https://api.themoviedb.org/3';
const RATINGS_TTL_MS = 7 * 86400000;
const EPISODES_TTL_MS = 3 * 86400000;
const memory = new Map(); // short-lived in-process cache: key -> { at, value }

function remember(key, ttl, compute) {
  const hit = memory.get(key);
  if (hit && Date.now() - hit.at < ttl) return hit.value;
  const value = compute().catch((error) => { memory.delete(key); throw error; });
  memory.set(key, { at: Date.now(), value });
  if (memory.size > 2000) memory.delete(memory.keys().next().value);
  return value;
}

function adminDb() {
  const url = process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;
  const key = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) return null;
  return require('../data-access/client').createHybridClient(url, key, { auth: { persistSession: false } });
}

async function getJson(url, init) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`${new URL(url).hostname} ${res.status}`);
  return res.json();
}

function tmdbKey() {
  return process.env.TMDB_API_KEY || process.env.REACT_APP_TMDB_API_KEY;
}

function validId(value) {
  return /^[0-9]{1,9}$/.test(String(value || ''));
}

async function imdbIdFor(type, tmdbId) {
  return remember(`imdb:${type}:${tmdbId}`, 86400000, async () => {
    const data = await getJson(`${TMDB}/${type}/${tmdbId}/external_ids?api_key=${tmdbKey()}`);
    return data.imdb_id || null;
  });
}

function toNumber(value) {
  const n = Number(String(value || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : null;
}

// ── Outside ratings ────────────────────────────────────────────────────

router.get('/ratings', async (req, res) => {
  const type = req.query.type === 'tv' ? 'tv' : 'movie';
  if (!validId(req.query.tmdb)) return res.status(400).json({ error: 'bad tmdb id' });
  const sourceKey = `tmdb:${type}:${req.query.tmdb}`;
  const db = adminDb();
  try {
    if (db) {
      const { data: cached } = await db.from('title_ratings').select('*').eq('source_key', sourceKey).maybeSingle();
      if (cached && Date.now() - new Date(cached.fetched_at).getTime() < RATINGS_TTL_MS) return res.json(cached);
    }
    if (!process.env.OMDB_API_KEY) return res.json({ source_key: sourceKey, unavailable: 'no-omdb-key' });
    const row = await remember(`ratings:${sourceKey}`, 3600000, async () => {
      const imdbId = await imdbIdFor(type, req.query.tmdb);
      if (!imdbId) return { source_key: sourceKey, imdb_id: null };
      const omdb = await getJson(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${imdbId}&tomatoes=true`);
      const find = (name) => (omdb.Ratings || []).find((entry) => entry.Source === name)?.Value;
      return {
        source_key: sourceKey,
        imdb_id: imdbId,
        imdb_rating: toNumber(omdb.imdbRating),
        imdb_votes: toNumber(omdb.imdbVotes),
        rotten_tomatoes: toNumber(find('Rotten Tomatoes')),
        metacritic: toNumber(omdb.Metascore) ?? toNumber(find('Metacritic')),
        fetched_at: new Date().toISOString(),
      };
    });
    if (db && row.imdb_id) await db.from('title_ratings').upsert(row);
    res.set('Cache-Control', 'public, max-age=3600').json(row);
  } catch (error) {
    res.status(502).json({ error: error.message });
  }
});

// ── IMDb episode ratings (heatmap) ─────────────────────────────────────

router.get('/episodes', async (req, res) => {
  const season = Number(req.query.season);
  if (!validId(req.query.tmdb) || !(season >= 0 && season < 200)) return res.status(400).json({ error: 'bad params' });
  if (!process.env.OMDB_API_KEY) return res.json({ unavailable: 'no-omdb-key', episodes: [] });
  const db = adminDb();
  try {
    const imdbId = await imdbIdFor('tv', req.query.tmdb);
    if (!imdbId) return res.json({ episodes: [] });
    if (db) {
      const { data: cached } = await db.from('episode_ratings_cache').select('*').eq('imdb_id', imdbId).eq('season', season).maybeSingle();
      if (cached && Date.now() - new Date(cached.fetched_at).getTime() < EPISODES_TTL_MS) return res.json({ imdb_id: imdbId, episodes: cached.episodes });
    }
    const episodes = await remember(`episodes:${imdbId}:${season}`, 3600000, async () => {
      const omdb = await getJson(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${imdbId}&Season=${season}`);
      return (omdb.Episodes || []).map((episode) => ({
        episode: Number(episode.Episode),
        title: episode.Title,
        rating: toNumber(episode.imdbRating),
      })).filter((episode) => episode.episode > 0);
    });
    if (db && episodes.length) await db.from('episode_ratings_cache').upsert({ imdb_id: imdbId, season, episodes, fetched_at: new Date().toISOString() });
    res.set('Cache-Control', 'public, max-age=3600').json({ imdb_id: imdbId, episodes });
  } catch (error) {
    res.status(502).json({ error: error.message });
  }
});

// ── Subtitles (OpenSubtitles) ──────────────────────────────────────────
// GET /api/extras/subtitles?type=movie|tv&tmdb=ID[&season=N&episode=N]&lang=en[&version=0]
// The TV app draws these itself instead of relying on each server's tracks.
// OpenSubtitles' free API allows only a few downloads a day, so every file
// is fetched once and cached for everyone in subtitle_cache (service role).
// Needs OPENSUBTITLES_API_KEY (free at opensubtitles.com/consumers);
// OPENSUBTITLES_USERNAME/PASSWORD raise the daily download allowance.

const OS_API = 'https://api.opensubtitles.com/api/v1';
const OS_AGENT = 'binge v1.0';
let osToken = null; // { token, at }

async function osHeaders() {
  const headers = { 'Api-Key': process.env.OPENSUBTITLES_API_KEY, 'User-Agent': OS_AGENT, Accept: 'application/json', 'Content-Type': 'application/json' };
  const { OPENSUBTITLES_USERNAME: username, OPENSUBTITLES_PASSWORD: password } = process.env;
  if (username && password) {
    if (!osToken || Date.now() - osToken.at > 12 * 3600000) {
      const res = await fetch(`${OS_API}/login`, { method: 'POST', headers, body: JSON.stringify({ username, password }), signal: AbortSignal.timeout(10000) });
      if (res.ok) osToken = { token: (await res.json()).token, at: Date.now() };
    }
    if (osToken?.token) headers.Authorization = `Bearer ${osToken.token}`;
  }
  return headers;
}

// Best first: human-made, most downloaded, trusted uploaders; hearing-
// impaired versions only if nothing else. Forced (signs-only) files are
// useless as full subtitles, and "dubbed" releases follow the dub's script
// rather than the original audio, so they go after the rest.
const isForced = (a) => a.foreign_parts_only || /\bforced\b/i.test(a.release || '');
const isDubScript = (a) => /\bdub(bed)?\b/i.test(a.release || '');
// Only files for this exact title: OpenSubtitles can answer a movie id with
// an episode that shares the number (seen: a Brooklyn Nine-Nine episode for
// a 2026 movie), so each result's own feature details must match.
function matchesFeature(a, want) {
  const f = a.feature_details || {};
  if (want.type === 'tv') {
    return f.feature_type === 'Episode' && String(f.parent_tmdb_id) === want.tmdb
      && Number(f.season_number) === want.season && Number(f.episode_number) === want.episode;
  }
  return f.feature_type === 'Movie' && String(f.tmdb_id) === want.tmdb;
}

function rankSubtitleFiles(data, want) {
  return (data || [])
    .map((item) => item.attributes || {})
    .filter((a) => a.files?.length && !a.ai_translated && !a.machine_translated && !isForced(a) && (!want || matchesFeature(a, want)))
    .sort((a, b) => Number(isDubScript(a)) - Number(isDubScript(b))
      || Number(Boolean(a.hearing_impaired)) - Number(Boolean(b.hearing_impaired))
      || Number(Boolean(b.from_trusted)) - Number(Boolean(a.from_trusted))
      || (b.download_count || 0) - (a.download_count || 0))
    .map((a) => ({ fileId: a.files[0].file_id, release: a.release || a.files[0].file_name || '' }));
}

router.get('/subtitles', async (req, res) => {
  const type = req.query.type === 'tv' ? 'tv' : 'movie';
  const season = Number(req.query.season) || 0;
  const episode = Number(req.query.episode) || 0;
  const lang = String(req.query.lang || 'en').toLowerCase().slice(0, 5).replace(/[^a-z-]/g, '');
  const version = Math.max(0, Math.min(9, Number(req.query.version) || 0));
  if (!validId(req.query.tmdb) || (type === 'tv' && !(season > 0 && episode > 0))) return res.status(400).json({ error: 'bad params' });
  // r3: ranking revision (bump when rankSubtitleFiles changes which file a version means).
  const key = `r3:${type}:${req.query.tmdb}:${season}:${episode}:${lang}:${version}`;
  // format=vtt: the file itself, for another site's player to load (VidLink's
  // sub_file on the website, src/utils/foreignCaptions.js). Public data, so
  // any origin may read it.
  const asFile = req.query.format === 'vtt';
  const answer = (result, maxAge) => {
    res.set('Cache-Control', `public, max-age=${maxAge}`);
    if (!asFile) return res.json({ ...result, source: 'opensubtitles' });
    res.set('Access-Control-Allow-Origin', '*');
    if (!result?.vtt) return res.status(404).type('text/plain').send('No subtitles for this title');
    return res.type('text/vtt').send(result.vtt);
  };
  const db = adminDb();
  try {
    if (db) {
      const { data: cached } = await db.from('subtitle_cache').select('vtt, release, versions').eq('key', key).maybeSingle();
      if (cached) return answer(cached, 86400);
    }
    if (!process.env.OPENSUBTITLES_API_KEY) return asFile ? answer(null, 3600) : res.json({ unavailable: 'no-opensubtitles-key' });
    const result = await remember(`subs:${key}`, 6 * 3600000, async () => {
      const headers = await osHeaders();
      const params = new URLSearchParams({ languages: lang, order_by: 'download_count', type: type === 'tv' ? 'episode' : 'movie' });
      if (type === 'tv') {
        params.set('parent_tmdb_id', req.query.tmdb);
        params.set('season_number', String(season));
        params.set('episode_number', String(episode));
      } else {
        params.set('tmdb_id', req.query.tmdb);
      }
      const search = await getJson(`${OS_API}/subtitles?${params}`, { headers });
      const files = rankSubtitleFiles(search.data, { type, tmdb: String(req.query.tmdb), season, episode });
      const pick = files[version];
      if (!pick) return { vtt: null, versions: files.length };
      const dl = await fetch(`${OS_API}/download`, { method: 'POST', headers, body: JSON.stringify({ file_id: pick.fileId, sub_format: 'webvtt' }), signal: AbortSignal.timeout(10000) });
      if (!dl.ok) throw new Error(`opensubtitles download ${dl.status}`);
      const { link } = await dl.json();
      const text = await (await fetch(link, { signal: AbortSignal.timeout(15000) })).text();
      return { vtt: text.slice(0, 600000), release: pick.release, versions: files.length };
    });
    if (db && result.vtt) await db.from('subtitle_cache').upsert({ key, vtt: result.vtt, release: result.release, versions: result.versions, created_at: new Date().toISOString() });
    answer(result, result.vtt ? 86400 : 3600);
  } catch (error) {
    if (asFile) res.set('Access-Control-Allow-Origin', '*');
    res.status(502).json({ error: error.message });
  }
});

// ── Conversational search (Groq) ───────────────────────────────────────

const AI_MODEL = 'openai/gpt-oss-120b';
const AI_FALLBACK_MODEL = 'openai/gpt-oss-20b';
const GENRE_NAMES = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 'History',
  'Horror', 'Music', 'Mystery', 'Romance', 'Science Fiction', 'Thriller', 'War', 'Western'];
const aiSystem = () => `You are the search box of a streaming site (movies and TV). Today is ${new Date().toISOString().slice(0, 10)}.
The viewer may type an exact title, a person, a genre or mood, or a request in plain words. Reply with JSON only:
{"intent":"title"|"person"|"genre"|"request",
 "title":{"title":"","year":0,"media_type":"movie"|"tv"}|null,
 "media_type":"movie"|"tv"|"any","max_runtime":number|null,"summary":"one short sentence restating what they want",
 "languages":["ISO 639-1 codes the request implies, e.g. Malayalam/Mollywood→ml, Hindi/Bollywood→hi, Tamil→ta, Telugu→te, Korean/K-drama→ko, Japanese/anime→ja; [] if none"],
 "min_year":number|null,"max_year":number|null,
 "genres":["0-2 of: ${GENRE_NAMES.join(', ')}"],
 "keywords":["0-3 short TMDB-style themes, e.g. heist, time travel, small town, serial killer, coming of age"],
 "related":["4-6 short searches the viewer might try next: close moods, a famous example title, a subgenre"],
 "suggestions":[{"title":"","year":0,"media_type":"movie"|"tv","why":"max 14 words, specific to their request"}]}
Rules: intent "title" when they typed a title (even partly or misspelled): put it in "title", and the first suggestions are that title and its sequels/seasons, then titles like it.
intent "person" for an actor or director: suggest their best-known work. "genre" for a genre or mood in a word or two ("anime", "cozy mystery"); "request" for anything longer.
"new", "latest", "recent" or "this year" means released in the last 12 months: set min_year to ${new Date().getFullYear() - 1} and only suggest titles from then on.
A named era ("90s", "from 2015") sets min_year/max_year. Only set "languages" when the viewer names a language, country or film industry; then every suggestion must be in it.
Give 20 suggestions of real titles that genuinely fit (mood, pace, length, era, language), the best fits first. Never include a title they named as a reference.
Respect runtime limits (minutes) for movies.`;

const aiHits = new Map(); // ip -> [timestamps]
function aiRateLimited(ip) {
  const now = Date.now();
  const recent = (aiHits.get(ip) || []).filter((t) => now - t < 60000);
  recent.push(now);
  aiHits.set(ip, recent);
  return recent.length > 20;
}

const yearOf = (item) => Number(String(item.release_date || item.first_air_date || '').slice(0, 4)) || null;

async function verifyOnTmdb(suggestion, maxRuntime) {
  const kind = suggestion.media_type === 'tv' ? 'tv' : 'movie';
  const params = new URLSearchParams({ api_key: tmdbKey(), query: String(suggestion.title || '').slice(0, 100), include_adult: 'false' });
  if (suggestion.year) params.set(kind === 'tv' ? 'first_air_date_year' : 'year', String(suggestion.year));
  let data = await getJson(`${TMDB}/search/${kind}?${params}`).catch(() => null);
  if (!data?.results?.length && suggestion.year) {
    params.delete(kind === 'tv' ? 'first_air_date_year' : 'year');
    data = await getJson(`${TMDB}/search/${kind}?${params}`).catch(() => null);
  }
  const hit = (data?.results || [])[0];
  if (!hit) return null;
  if (kind === 'movie' && maxRuntime) {
    const details = await getJson(`${TMDB}/movie/${hit.id}?api_key=${tmdbKey()}`).catch(() => null);
    if (details?.runtime && details.runtime > maxRuntime + 5) return null;
  }
  return { tmdbId: hit.id, mediaType: kind === 'tv' ? 'tv_show' : 'movie', why: String(suggestion.why || '').slice(0, 160), raw: hit };
}

// Real, current titles straight from TMDB for requests with a language or a
// time window ("new Malayalam movies"): the model's memory ends at its
// training date, TMDB's release lists don't.
async function discoverPicks({ kinds, language, minYear, maxYear }) {
  const today = new Date().toISOString().slice(0, 10);
  const lists = await Promise.all(kinds.map(async (kind) => {
    const dateField = kind === 'tv' ? 'first_air_date' : 'primary_release_date';
    const params = new URLSearchParams({ api_key: tmdbKey(), include_adult: 'false', sort_by: 'popularity.desc', 'vote_count.gte': minYear ? '3' : '30' });
    if (language) params.set('with_original_language', language);
    if (minYear) params.set(`${dateField}.gte`, `${minYear}-01-01`);
    params.set(`${dateField}.lte`, maxYear ? `${maxYear}-12-31` : today);
    const data = await getJson(`${TMDB}/discover/${kind}?${params}`).catch(() => null);
    return (data?.results || []).slice(0, 14).map((hit) => ({ tmdbId: hit.id, mediaType: kind === 'tv' ? 'tv_show' : 'movie', raw: hit, why: '' }));
  }));
  return lists.flat();
}

// Titles whose name matches what was typed ("fighting spirit" → the anime),
// so a plain title search still finds the exact show first.
const normalizeTitle = (text) => String(text || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim();
async function titleMatches(q) {
  const params = new URLSearchParams({ api_key: tmdbKey(), query: q, include_adult: 'false' });
  const data = await getJson(`${TMDB}/search/multi?${params}`).catch(() => null);
  const wanted = normalizeTitle(q);
  if (wanted.length < 2) return [];
  return (data?.results || [])
    .filter((hit) => hit.media_type === 'movie' || hit.media_type === 'tv')
    .filter((hit) => {
      const name = normalizeTitle(hit.title || hit.name);
      const original = normalizeTitle(hit.original_title || hit.original_name);
      // Exact or "starts with" only: a word inside a longer name ("the bear"
      // → Masha and the Bear) is the catalog search's business.
      return name === wanted || original === wanted || name.startsWith(`${wanted} `);
    })
    .slice(0, 6)
    .map((hit) => ({ tmdbId: hit.id, mediaType: hit.media_type === 'tv' ? 'tv_show' : 'movie', raw: hit, why: 'Title match' }));
}

// TMDB keyword ids for the themes the model named ("heist" → 10051), so
// the page can page through every title with that theme.
async function keywordIds(words) {
  const ids = await Promise.all((words || []).slice(0, 3).map(async (word) => {
    const params = new URLSearchParams({ api_key: tmdbKey(), query: String(word).slice(0, 40) });
    const data = await getJson(`${TMDB}/search/keyword?${params}`).catch(() => null);
    const wanted = normalizeTitle(word);
    const hit = (data?.results || []).find((k) => normalizeTitle(k.name) === wanted) || (data?.results || [])[0];
    return hit ? hit.id : null;
  }));
  return [...new Set(ids.filter(Boolean))];
}

const TMDB_GENRE_IDS = {
  movie: { Action: 28, Adventure: 12, Animation: 16, Comedy: 35, Crime: 80, Documentary: 99, Drama: 18, Family: 10751, Fantasy: 14, History: 36, Horror: 27, Music: 10402, Mystery: 9648, Romance: 10749, 'Science Fiction': 878, Thriller: 53, War: 10752, Western: 37 },
  // TV has no Horror, Thriller, Romance, History or Music genre on TMDB.
  tv: { Action: 10759, Adventure: 10759, Animation: 16, Comedy: 35, Crime: 80, Documentary: 99, Drama: 18, Family: 10751, Fantasy: 10765, Mystery: 9648, 'Science Fiction': 10765, War: 10768, Western: 37 },
};

// A TMDB discover recipe per media type for the page's endless results:
// the genres and themes of the search, its language, years and runtime.
// Only for genre / request searches (a title or a person has its own lists).
function discoverRecipe({ intent, mediaType, genres, keywords, languages, minYear, maxYear, maxRuntime }) {
  if (intent !== 'genre' && intent !== 'request') return null;
  if (!genres.length && !keywords.length && !languages.length && !minYear) return null;
  const kinds = mediaType === 'any' ? ['movie', 'tv'] : [mediaType];
  const recipe = {};
  for (const kind of kinds) {
    const params = { sort_by: 'popularity.desc', 'vote_count.gte': languages.length || minYear ? '5' : '40' };
    const genreIds = [...new Set(genres.map((g) => TMDB_GENRE_IDS[kind][g]).filter(Boolean))];
    // Nothing that narrows this type (a horror search has no TV genre):
    // leave it out rather than list every popular series.
    if (!genreIds.length && !keywords.length && !languages.length && !minYear) continue;
    // Genres are all required (comma), so with themes only the main one is:
    // "anime" is Animation + the anime theme, fantasy or not.
    if (genreIds.length) params.with_genres = (keywords.length ? genreIds.slice(0, 1) : genreIds).join(',');
    if (keywords.length) params.with_keywords = keywords.join('|');
    if (languages.length) params.with_original_language = languages.join('|');
    const dateField = kind === 'tv' ? 'first_air_date' : 'primary_release_date';
    if (minYear) params[`${dateField}.gte`] = `${minYear}-01-01`;
    if (maxYear) params[`${dateField}.lte`] = `${maxYear}-12-31`;
    if (kind === 'movie' && maxRuntime) params['with_runtime.lte'] = String(maxRuntime);
    if (kind === 'movie') params['with_runtime.gte'] = '60';
    recipe[kind] = params;
  }
  return Object.keys(recipe).length ? recipe : null;
}

const LANGUAGE_NAMES = { ml: 'Malayalam', hi: 'Hindi', ta: 'Tamil', te: 'Telugu', ko: 'Korean', ja: 'Japanese', kn: 'Kannada', bn: 'Bengali', es: 'Spanish', fr: 'French' };

router.post('/ai/picks', async (req, res) => {
  const q = String(req.body?.q || '').trim().slice(0, 240);
  if (q.length < 2) return res.status(400).json({ error: 'Type a little more.' });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: 'AI search isn’t set up (GROQ_API_KEY).' });
  if (aiRateLimited(req.ip)) return res.status(429).json({ error: 'Too many searches at once — try again in a minute.' });
  try {
    const result = await remember(`ai3:${new Date().toISOString().slice(0, 10)}:${q.toLowerCase()}`, 3600000, async () => {
      const exact = titleMatches(q); // in parallel with the model
      const ask = (model) => getJson('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          response_format: { type: 'json_object' },
          reasoning_effort: 'low',
          temperature: 0.3,
          messages: [{ role: 'system', content: aiSystem() }, { role: 'user', content: q }],
        }),
      }).then((completion) => JSON.parse(completion.choices?.[0]?.message?.content || ''));
      // The smaller model when the big one fails or is rate limited (Groq's
      // limits are per model), or its answer doesn't arrive as JSON.
      const parsed = await ask(AI_MODEL).catch(() => ask(AI_FALLBACK_MODEL));
      const maxRuntime = Number(parsed.max_runtime) || null;
      const languages = (Array.isArray(parsed.languages) ? parsed.languages : []).map((l) => String(l).toLowerCase().slice(0, 2)).filter((l) => /^[a-z]{2}$/.test(l));
      const minYear = Number(parsed.min_year) || null;
      const maxYear = Number(parsed.max_year) || null;
      const mediaType = parsed.media_type === 'tv' || parsed.media_type === 'movie' ? parsed.media_type : 'any';
      const suggestions = (Array.isArray(parsed.suggestions) ? parsed.suggestions : []).slice(0, 22);
      const intent = ['title', 'person', 'genre', 'request'].includes(parsed.intent) ? parsed.intent : 'request';
      const genres = (Array.isArray(parsed.genres) ? parsed.genres : []).filter((g) => GENRE_NAMES.includes(g)).slice(0, 2);
      const related = (Array.isArray(parsed.related) ? parsed.related : []).map((r) => String(r).trim().slice(0, 40)).filter(Boolean).slice(0, 6);
      const keywordsLookup = keywordIds(Array.isArray(parsed.keywords) ? parsed.keywords : []);
      // The title they meant, checked on TMDB, so the page can say when
      // binge. doesn't have it and show what's like it instead.
      const wantedLookup = intent === 'title' && parsed.title?.title ? verifyOnTmdb(parsed.title, null) : Promise.resolve(null);
      // Verify every title on TMDB so nothing made-up gets through, and keep
      // only those that fit the language and years the request asked for.
      const fits = (pick) => {
        const year = yearOf(pick.raw);
        if (minYear && year && year < minYear) return false;
        if (maxYear && year && year > maxYear) return false;
        if (languages.length && pick.raw.original_language && !languages.includes(pick.raw.original_language)) return false;
        return true;
      };
      const verified = (await Promise.all(suggestions.map((s) => verifyOnTmdb(s, maxRuntime)))).filter(Boolean).filter(fits);
      let extra = [];
      if (languages.length || minYear) {
        const kinds = mediaType === 'any' ? ['movie', 'tv'] : [mediaType];
        extra = (await discoverPicks({ kinds, language: languages[0], minYear, maxYear })).filter(fits).map((pick) => ({
          ...pick,
          why: [minYear ? `${yearOf(pick.raw) || 'New'}` : null, languages[0] ? LANGUAGE_NAMES[languages[0]] || null : null,
            pick.mediaType === 'tv_show' ? 'series' : 'release'].filter(Boolean).join(' '),
        }));
      }
      const seen = new Set();
      // Exact-title hits only lead a title search ("anime" isn't asking for
      // a film called Anime Supremacy, nor "tom hanks" for documentaries).
      const picks = [...(intent === 'title' ? await exact : []), ...verified, ...extra].filter((pick) => {
        const key = `${pick.mediaType}:${pick.tmdbId}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 30);
      const [keywords, wanted] = await Promise.all([keywordsLookup, wantedLookup]);
      const discover = discoverRecipe({ intent, mediaType, genres, keywords, languages, minYear, maxYear, maxRuntime });
      return {
        summary: String(parsed.summary || '').slice(0, 200), maxRuntime, languages, minYear, picks,
        intent, genres, related, discover,
        wanted: wanted ? { tmdbId: wanted.tmdbId, mediaType: wanted.mediaType, raw: wanted.raw } : null,
      };
    });
    res.json(result);
  } catch (error) {
    console.error('[ai/picks]', error.message);
    res.status(502).json({ error: 'The AI search didn’t respond. Try again.' });
  }
});

module.exports = router;
