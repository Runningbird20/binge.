// "Ask binge.": natural-language search ("something like Arrival but less
// slow, under 2 hours"). The server asks Groq for suggestions and checks
// each one exists on TMDB; here they're matched to the catalog (so every
// pick is playable) and keep the model's one-line reason.
import { api } from '../api';
import { normalizeTmdbResult } from './tmdb';
import { resolveTmdbItems } from './catalogLookup';

// Words that signal a request rather than a title. Mood words ("dark",
// "funny") aren't enough on their own — they're in too many titles.
const REQUEST_WORDS = /\b(like|similar|under|over|something|anything|recommend|vibe|mood|minutes?|hours?|tonight|movies?|films?|shows?|series|watch)\b/i;

export function isConversational(query) {
  const words = String(query || '').trim().split(/\s+/).filter(Boolean);
  return words.length >= 5 || (words.length >= 3 && REQUEST_WORDS.test(query));
}

// { summary, items, intent, related, discover, wanted }:
//   items    catalog rows of the AI's picks, with `_reason`, best first;
//   intent   'title' | 'person' | 'genre' | 'request';
//   related  a few searches to try next ("caper comedies");
//   discover TMDB discover params per type ({ movie, tv }) for endless results;
//   wanted   the title they meant: { tmdb, item } (item null when binge.
//            doesn't have it), only for a title search.
// kidsSafe: the profile's maturity restriction (picks over it are dropped).
export async function askBinge(query, { kidsSafe = false } = {}) {
  const result = await api.post('/extras/ai/picks', { q: query });
  const picks = result?.picks || [];
  const toTmdb = (pick) => normalizeTmdbResult({ ...pick.raw, media_type: pick.mediaType === 'tv_show' ? 'tv' : 'movie' }, pick.mediaType);
  const normalized = picks.map((pick) => ({ pick, tmdb: toTmdb(pick) }));
  const wantedTmdb = result?.wanted?.raw ? toTmdb(result.wanted) : null;
  const ofType = (type) => [
    ...normalized.filter((entry) => entry.pick.mediaType === type).map((entry) => entry.tmdb),
    ...(wantedTmdb && result.wanted.mediaType === type ? [wantedTmdb] : []),
  ];
  const [movies, shows] = await Promise.all([
    resolveTmdbItems(ofType('movie'), 'movie', { kidsSafe }),
    resolveTmdbItems(ofType('tv_show'), 'tv_show', { kidsSafe }),
  ]);
  const byKey = new Map([...movies, ...shows].map((item) => [`${item.media_type}:${item._tmdb?.tmdbId}`, item]));
  const items = normalized
    .map(({ pick }) => {
      const item = byKey.get(`${pick.mediaType}:${pick.tmdbId}`);
      return item ? { ...item, _reason: pick.why } : null;
    })
    .filter(Boolean);
  const wanted = wantedTmdb
    ? { tmdb: wantedTmdb, item: byKey.get(`${result.wanted.mediaType}:${result.wanted.tmdbId}`) || null }
    : null;
  return {
    summary: result?.summary || '',
    items,
    intent: result?.intent || 'request',
    related: Array.isArray(result?.related) ? result.related : [],
    discover: result?.discover || null,
    wanted,
  };
}
