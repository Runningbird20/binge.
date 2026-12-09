import { buildPersonalizedRows, pickBecauseRows } from './personalization';
import { fetchSupabaseRatings } from './supabaseData';
import { fetchTmdbRecommendations } from './tmdb';

jest.mock('./supabaseData', () => ({
  fetchSupabaseRatings: jest.fn(),
  fetchSupabaseWatchlist: () => Promise.resolve([]),
  fetchSupabaseContinueWatching: () => Promise.resolve([]),
  fetchEpisodeProgressCounts: () => Promise.resolve(new Map()),
  fetchHiddenRecommendations: () => Promise.resolve([]),
  averageRatingValue: (row) => row.rating,
}));
jest.mock('./tmdb', () => ({
  fetchDiscover: () => Promise.resolve([]),
  fetchTmdbRecommendations: jest.fn(),
  fetchTmdbSimilar: () => Promise.resolve([]),
  genreNamesFromIds: () => [],
  languageName: (code) => code,
  tmdbGenreId: () => null,
  tmdbIdFromItem: (item) => item.tmdb_id || null,
}));
// CRA resets jest.fn() mocks before each test, so the fixed answers are plain
// functions. Every TMDB title is on binge., as catalog id 100000 + its TMDB
// id, and they all look the same to the taste profile, so only the seeds
// decide the order.
jest.mock('./catalogLookup', () => ({
  resolveTmdbItems: (results, mediaType) => Promise.resolve(results.map((result) => ({
    id: 100000 + result.tmdbId,
    media_type: mediaType,
    title: result.title,
    genre: 'Action',
    original_language: 'en',
    _tmdb: { ...result, voteAverage: 7, popularity: 50, originalLanguage: 'en', genreIds: [] },
  }))),
}));
jest.mock('./activeProfile', () => ({ getActiveProfileId: () => 'profile-1' }));

describe('pickBecauseRows', () => {
  const titles = (prefix, count = 6) => Array.from({ length: count }, (_, i) => ({ id: `${prefix}${i}`, media_type: 'movie' }));
  const row = (key, language, genre, items = titles(key)) => ({ id: key, seed: { key, language, genre, polarity: 1, weight: 1 }, items });
  const ids = (picked) => picked.map((r) => r.id);

  test('keeps the strongest seed and prefers different flavours', () => {
    const rows = [row('a', 'ko', 'Drama'), row('b', 'ko', 'Drama'), row('c', 'en', 'Comedy'), row('d', 'en', 'Crime')];
    const picked = pickBecauseRows(rows, 3);
    expect(picked[0].id).toBe('a');
    expect(ids(picked)).not.toContain('b');
    expect(picked).toHaveLength(3);
  });

  test('fills with look-alikes only when nothing else is left', () => {
    const rows = [row('a', 'ko', 'Drama'), row('b', 'ko', 'Drama')];
    expect(ids(pickBecauseRows(rows, 3))).toEqual(['a', 'b']);
  });

  test('skips a row that mostly repeats an earlier one, whatever its genre', () => {
    // Divergent and Allegiant: one franchise, the same recommendations.
    const shared = titles('s', 10);
    const rows = [
      row('divergent', 'en', 'Action', shared),
      row('allegiant', 'en', 'Science Fiction', [...shared.slice(0, 8), ...titles('x', 4)]),
      row('arrival', 'en', 'Drama'),
    ];
    expect(ids(pickBecauseRows(rows, 3))).toEqual(['divergent', 'arrival']);
  });

  test('a weaker seed stands in for a strong one that repeats an earlier row', () => {
    const shared = titles('s', 10);
    const strong = [row('a', 'en', 'Action', shared), ...['b', 'c', 'd', 'e'].map((key) => row(key, 'en', key, shared))];
    const picked = pickBecauseRows([...strong, row('weak', 'en', 'Drama')], 2);
    expect(ids(picked)).toEqual(['a', 'weak']);
  });

  test('never shows a title in two rows, and drops a row left too short', () => {
    const rows = [
      row('a', 'en', 'Action', titles('a', 8)),
      row('b', 'en', 'Drama', [...titles('a', 3), ...titles('b', 5)]),
      row('c', 'en', 'Comedy', [...titles('a', 2), ...titles('c', 4)]),
    ];
    const picked = pickBecauseRows(rows, 3);
    expect(ids(picked)).toEqual(['a', 'b']);
    expect(ids(picked[1].items)).toEqual(ids(titles('b', 5)));
  });

  test("moves Top Picks' first cards to the back of a row", () => {
    const items = titles('a', 6);
    const [picked] = pickBecauseRows([row('a', 'en', 'Action', items)], 1, { lead: [items[0], items[2]] });
    expect(ids(picked.items)).toEqual(['a1', 'a3', 'a4', 'a5', 'a0', 'a2']);
  });
});

describe('buildPersonalizedRows: "Because you…" rows', () => {
  const now = new Date().toISOString();
  const rating = (mediaId, title, genre, tmdbId, stars) => ({
    media_type: 'movie', media_id: mediaId, title, genre, original_language: 'en', tmdb_id: tmdbId, rating: stars, created_at: now,
  });
  const list = (from, count) => Array.from({ length: count }, (_, i) => ({ tmdbId: from + i, title: `Title ${from + i}` }));
  const keysOf = (items) => items.map((item) => item.id);

  beforeEach(() => {
    window.dispatchEvent(new Event('binge:historyChanged'));
  });

  test('one franchise gets one row, and no title is in two rows', async () => {
    const franchise = list(1000, 20);
    const recommendations = { 11: franchise, 12: franchise, 13: list(2000, 20) };
    fetchTmdbRecommendations.mockImplementation((_, tmdbId) => Promise.resolve(recommendations[tmdbId]));
    fetchSupabaseRatings.mockResolvedValue([
      rating(1, 'Divergent', 'Action, Science Fiction', 11, 5),
      rating(2, 'Allegiant', 'Science Fiction, Action', 12, 5),
      rating(3, 'Arrival', 'Drama', 13, 4),
    ]);

    const { becauseYouWatched } = await buildPersonalizedRows({ mediaTypes: ['movie'], becauseLimit: 3 });

    expect(becauseYouWatched.map((row) => row.title)).toEqual(['Because you loved Divergent', 'Because you rated Arrival']);
    const all = becauseYouWatched.flatMap((row) => keysOf(row.items));
    expect(new Set(all).size).toBe(all.length);
  });

  test("a row follows its own seed's recommendations, not the titles every seed shares", async () => {
    // "Shared" is far down both seeds' lists (30th), so its combined score
    // still puts it above A's own 22nd–29th titles overall.
    const shared = { tmdbId: 9999, title: 'Shared' };
    const listA = list(1000, 40);
    const listB = list(3000, 40);
    listA[30] = shared;
    listB[30] = shared;
    fetchTmdbRecommendations.mockImplementation((_, tmdbId) => Promise.resolve(tmdbId === 21 ? listA : listB));
    fetchSupabaseRatings.mockResolvedValue([
      rating(1, 'Seed A', 'Action', 21, 5),
      rating(2, 'Seed B', 'Drama', 22, 5),
    ]);

    const { topPicks, becauseYouWatched } = await buildPersonalizedRows({ mediaTypes: ['movie'], becauseLimit: 2 });

    const rowA = keysOf(becauseYouWatched[0].items);
    expect(rowA.indexOf(100000 + 1029)).toBeLessThan(rowA.indexOf(100000 + 9999));
    expect(keysOf(becauseYouWatched[1].items)).not.toContain(100000 + 9999);
    // The row doesn't open with what Top Picks just showed.
    expect(keysOf(topPicks.slice(0, 10))).not.toContain(rowA[0]);
  });
});
