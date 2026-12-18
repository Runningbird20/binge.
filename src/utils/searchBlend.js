// One list of search results, the way Netflix and Prime Video search: no
// sections to pick between, just the titles in the order the viewer most
// likely wants them.
//
//   1. Titles whose name is what was typed ("office" → The Office).
//   2. A person's titles, when the search is their name ("tom hanks"), so
//      their films come before documentaries named after them.
//   3. Titles that start with what was typed ("breaking" → Breaking Bad).
//      Parts 1–3 show at once.
//   4. Ask binge.'s picks: the AI reads the search the way a person would
//      (a misspelt title and its sequels first, or titles that fit a request
//      like "cozy mysteries under 2 hours").
//   5. The other title matches (the word somewhere in the name, typos).
//   6. Titles whose description matches the words.
//
// While the AI is thinking only parts 1–3 show, so nothing on screen
// moves when its picks arrive. If it takes too long, the page shows the rest
// without it, and picks arriving after that go at the end (`aiLate`).

const ARTICLE = /^(the|a|an) /;

export function normTitle(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(ARTICLE, '');
}

// 3 = the title is the search, 2 = it starts with it, 1 = it holds the
// search's words, 0 = no name match (a typo hit, or only the description).
export function titleStrength(query, item) {
  const q = normTitle(query);
  if (!q) return 0;
  let best = 0;
  for (const name of [item?.title, item?.original_title]) {
    const t = normTitle(name);
    if (!t) continue;
    if (t === q) return 3;
    if (t.startsWith(`${q} `) || (q.length >= 4 && t.startsWith(q))) best = Math.max(best, 2);
    else if (q.length >= 3 && ` ${t} `.includes(` ${q} `)) best = Math.max(best, 1);
  }
  return best;
}

const MEDIA = { movie: 'movie', tv: 'tv_show', tv_show: 'tv_show' };
export const resultKey = (item) => `${MEDIA[item?.media_type] || MEDIA[item?._type] || ''}:${item?.id}`;

// Title matches that lead the results: exact first, then "starts with",
// each in the catalog search's own order.
export function strongMatches(query, titles) {
  return (titles || [])
    .map((item, index) => ({ item, index, strength: titleStrength(query, item) }))
    .filter((entry) => entry.strength >= 2)
    .sort((a, b) => b.strength - a.strength || a.index - b.index)
    .map((entry) => entry.item);
}

// How each source's titles rank against each other below the name matches
// (the second stage, as Prime Video and Spotify do it: gather widely, then
// order). The AI's picks are its own judgement of fit; recommendations for
// the top title are TMDB's "people who watched it watched"; the rest only
// share words with the search.
export const SOURCE_WEIGHT = { ai: 1, recs: 0.8, discover: 0.72, weak: 0.62, related: 0.55 };
// For a genre or request, sharing a word with it says little (The Lord of
// the Rings for "scary movies"), so those count for less than a pick.
const REQUEST_WEIGHT = { ...SOURCE_WEIGHT, weak: 0.4, related: 0.3 };

function genresOf(item) {
  const names = String(item?.genre || '').split(',').map((g) => g.trim()).filter(Boolean);
  if (names.length) return names;
  return item?._genreNames || [];
}

// 0–1: how well a title fits this profile (its genres and language),
// less what it tends to dislike. No taste (a new profile) is neutral.
export function tasteFit(item, taste) {
  if (!taste) return 0;
  const genres = genresOf(item);
  let fit = 0;
  genres.forEach((genre) => {
    fit += (taste.genres?.get?.(genre) || 0) - (taste.dislikedGenres?.get?.(genre) || 0) * 0.8;
  });
  if (genres.length) fit /= Math.sqrt(genres.length);
  const language = item?.original_language || item?._tmdb?.originalLanguage;
  if (language) fit += (taste.languages?.get?.(language) || 0) * 0.7;
  return Math.max(-1, Math.min(1, fit));
}

// YouTube's three signals, for a streaming catalog: relevance (the source
// and its place in it), quality (the rating) and popularity, plus taste.
export function searchScore(item, { weight = 0.5, rank = 0, total = 1, taste = null } = {}) {
  // Relevance leads (up to 1.4); quality, popularity and taste (up to 0.5
  // together) settle close calls and reorder within a source.
  const relevance = 1.4 * weight * (1 - (0.3 * rank) / Math.max(total, 1));
  const vote = Number(item?._tmdb?.voteAverage ?? item?.vote_average) || 0;
  const popularity = Number(item?._tmdb?.popularity ?? item?.popularity) || 0;
  const quality = Math.min(vote, 9) / 9;
  const buzz = Math.min(1, Math.log10(1 + popularity) / 3);
  return relevance + quality * 0.18 + buzz * 0.12 + tasteFit(item, taste) * 0.2;
}

// Titles from several sources in one order, each once (its best score).
export function rankPool(sources, taste, weights = SOURCE_WEIGHT) {
  const best = new Map();
  Object.entries(sources).forEach(([source, list]) => {
    const items = list || [];
    items.forEach((item, rank) => {
      const score = searchScore(item, { weight: weights[source] ?? 0.5, rank, total: items.length, taste });
      const key = resultKey(item);
      if (!best.has(key) || best.get(key).score < score) best.set(key, { item, score });
    });
  });
  return [...best.values()].sort((a, b) => b.score - a.score).map((entry) => entry.item);
}

// titles: the catalog's title matches (best first); person: { items } when
// the search is someone's name; ai: Ask binge.'s picks, or null while it
// thinks; recs: TMDB's recommendations for the top title; related:
// description matches; taste: fetchTasteProfile(). Returns { items, waiting,
// leadsWithTitle }: waiting means only the leading titles are in.
export function blendSearch({ query, titles = [], person = null, ai = null, aiLate = false, intent = null, recs = [], related = [], taste = null, limit = 120 }) {
  const strong = strongMatches(query, titles);
  const strongKeys = new Set(strong.map(resultKey));
  const weak = titles.filter((item) => !strongKeys.has(resultKey(item)));
  const exact = strong.filter((item) => titleStrength(query, item) === 3);
  const prefix = strong.filter((item) => titleStrength(query, item) < 3);
  const waiting = ai === null && !aiLate;
  // A genre or request ("anime", "funny heist movies") is answered by Ask
  // binge.'s picks; titles that merely have the words in their name
  // ("Anime Manga Explosion") are ranked among the rest, not put first.
  const byName = !waiting && !aiLate && (intent === 'genre' || intent === 'request');
  const head = byName ? [...(person?.items || [])] : [...exact, ...(person?.items || []), ...prefix];

  let tail = [];
  if (!waiting && !aiLate) tail = rankPool({ ai, recs, weak: byName ? [...strong, ...weak] : weak, related }, taste, byName ? REQUEST_WEIGHT : SOURCE_WEIGHT);
  // Past the wait: what was shown stays put, and the AI's picks (whenever
  // they come) go after it.
  if (aiLate) tail = [...rankPool({ recs, weak, related }, taste), ...rankPool({ ai: ai || [] }, taste)];

  const seen = new Set();
  const items = [];
  for (const item of [...head, ...tail]) {
    const key = resultKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(item);
    if (items.length >= limit) break;
  }
  return { items, waiting, leadsWithTitle: strong.length > 0 };
}
