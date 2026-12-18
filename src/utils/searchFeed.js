// What search keeps loading as the viewer scrolls past the first results,
// so a search never ends after a dozen titles (the collections' feed,
// fed by the search):
//   - a genre or request ("funny heist movies", "anime"): TMDB discover with
//     the genres, themes, language and years Ask binge. read in it;
//   - a title: TMDB's recommendations and similar titles for it (Netflix's
//     answer to a title it doesn't carry, too: what's like it);
//   - nothing to go on: what's trending, so the page is never empty.
// When a title's recommendations run out (a show with one page of them), the
// feed carries on with popular titles in its genres and language.
import { createCollectionFeed } from './collections';
import { tmdbGenreId, tmdbIdFromItem } from './tmdb';

const TMDB_KIND = { movie: 'movie', tv_show: 'tv', tv: 'tv' };

// ai: askBinge()'s answer; top: the title the search is about (a catalog row
// or a TMDB result); person: searchPerson()'s match.
export function searchFeedSources({ ai, top, person }) {
  const sources = [];
  const discover = ai?.discover || null;
  if (discover && (ai.intent === 'genre' || ai.intent === 'request')) {
    Object.entries(discover).forEach(([media, params]) => {
      if (media === 'movie' || media === 'tv') sources.push({ type: 'discover', media, params });
    });
  }
  // A TMDB result carries tmdbId; a catalog row, its source_key / tmdb_id.
  const topId = top ? (top._tmdb?.tmdbId || top.tmdbId || tmdbIdFromItem(top)) : null;
  const topKind = TMDB_KIND[top?.media_type || top?.mediaType || top?._type];
  if (topId && topKind) {
    sources.push({ type: 'list', media: topKind, path: `/${topKind}/${topId}/recommendations` });
    sources.push({ type: 'list', media: topKind, path: `/${topKind}/${topId}/similar` });
  }
  if (!sources.length && !person?.items?.length) {
    sources.push({ type: 'list', media: 'movie', path: '/trending/movie/week' });
    sources.push({ type: 'list', media: 'tv', path: '/trending/tv/week' });
  }
  return sources;
}

// Popular titles like the top one: its first two genres (either will do)
// and, when it isn't in English, its language.
export function likeTitleSources(top) {
  if (!top) return [];
  const kind = TMDB_KIND[top.media_type || top.mediaType || top._type];
  if (!kind) return [];
  const tmdb = top._tmdb || top;
  let ids = Array.isArray(tmdb.genreIds) ? tmdb.genreIds : [];
  if (!ids.length) {
    const names = Array.isArray(top.genre) ? top.genre : String(top.genre || '').split(/[,/|]/);
    ids = names.map(tmdbGenreId).filter(Boolean);
  }
  const language = tmdb.originalLanguage || top.original_language || '';
  const params = { 'vote_count.gte': '40' };
  if (ids.length) params.with_genres = ids.slice(0, 2).join('|');
  if (language && language !== 'en') params.with_original_language = language;
  if (!params.with_genres && !params.with_original_language) return [];
  return [{ type: 'discover', media: kind, params }];
}

// Feeds one after another: the next starts when the one before is done.
function chainFeeds(feeds) {
  const queue = feeds.filter(Boolean);
  return {
    get done() { return queue.every((feed) => feed.done); },
    async next() {
      while (queue.length) {
        const feed = queue[0];
        if (!feed.done) {
          // eslint-disable-next-line no-await-in-loop
          const items = await feed.next();
          if (items.length) return items;
        }
        if (feed.done) queue.shift();
        else return [];
      }
      return [];
    },
  };
}

export function createSearchFeed({ ai, top, person, kidsSafe = false, get, resolve }) {
  const sources = searchFeedSources({ ai, top, person });
  if (!sources.length) return null;
  const options = { kidsSafe };
  if (get) options.get = get;
  if (resolve) options.resolve = resolve;
  const first = createCollectionFeed({ id: 'search', sources }, options);
  const isTitleFeed = sources.some((source) => /\/(recommendations|similar)$/.test(source.path || ''));
  const like = isTitleFeed ? likeTitleSources(top) : [];
  if (!like.length) return first;
  return chainFeeds([first, createCollectionFeed({ id: 'search-like', sources: like }, options)]);
}
