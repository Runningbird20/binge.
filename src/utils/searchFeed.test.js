import { createSearchFeed, likeTitleSources, searchFeedSources } from './searchFeed';

describe('searchFeedSources', () => {
  it('pages through discover for a genre or request', () => {
    const ai = { intent: 'request', discover: { movie: { with_genres: '35', with_keywords: '10051' }, tv: { with_keywords: '10051' } } };
    expect(searchFeedSources({ ai })).toEqual([
      { type: 'discover', media: 'movie', params: { with_genres: '35', with_keywords: '10051' } },
      { type: 'discover', media: 'tv', params: { with_keywords: '10051' } },
    ]);
  });

  it("follows a title with TMDB's recommendations and similar titles", () => {
    const top = { id: 9, media_type: 'tv_show', _tmdb: { tmdbId: 136315 } };
    expect(searchFeedSources({ ai: { intent: 'title' }, top }).map((s) => s.path)).toEqual([
      '/tv/136315/recommendations', '/tv/136315/similar',
    ]);
  });

  it('works from a TMDB result too (a title binge. does not have)', () => {
    expect(searchFeedSources({ top: { tmdbId: 27205, mediaType: 'movie' } })[0].path).toBe('/movie/27205/recommendations');
  });

  it("falls back to what's trending, but not for a person (their work is listed already)", () => {
    expect(searchFeedSources({ ai: { intent: 'request' } }).map((s) => s.path)).toEqual(['/trending/movie/week', '/trending/tv/week']);
    expect(searchFeedSources({ person: { items: [{ id: 1 }] } })).toEqual([]);
  });
});

describe('createSearchFeed', () => {
  it('loads the next titles on binge., page by page', async () => {
    const get = jest.fn(async (path, params) => ({
      results: [{ id: Number(params.page) * 10, title: `Page ${params.page}` }],
      total_pages: 2,
    }));
    const resolve = jest.fn(async (list, kind) => list.map((r) => ({ id: r.tmdbId, title: r.title, media_type: kind, _tmdb: r })));
    const feed = createSearchFeed({ ai: { intent: 'genre', discover: { movie: { with_genres: '16' } } }, get, resolve });
    expect((await feed.next()).map((item) => item.title)).toEqual(['Page 1']);
    expect((await feed.next()).map((item) => item.title)).toEqual(['Page 2']);
    expect(feed.done).toBe(true);
    expect(get).toHaveBeenCalledWith('/discover/movie', expect.objectContaining({ with_genres: '16', page: '1' }));
  });
});

describe('likeTitleSources', () => {
  it("uses a catalog row's genres and its language when it isn't English", () => {
    expect(likeTitleSources({ media_type: 'movie', genre: 'Drama, Thriller, Crime', original_language: 'ml' })).toEqual([
      { type: 'discover', media: 'movie', params: { 'vote_count.gte': '40', with_genres: '18|53', with_original_language: 'ml' } },
    ]);
  });

  it("uses a TMDB result's genre ids", () => {
    expect(likeTitleSources({ mediaType: 'tv', genreIds: [35, 18], originalLanguage: 'en' })[0].params)
      .toEqual({ 'vote_count.gte': '40', with_genres: '35|18' });
  });
});

describe('a title search that runs out of recommendations', () => {
  it('carries on with titles like it', async () => {
    const get = jest.fn(async (path, params) => (path.includes('/discover/')
      ? { results: [{ id: 500 + Number(params.page), name: `Like ${params.page}` }], total_pages: 5 }
      : { results: path.endsWith('recommendations') ? [{ id: 1, name: 'Rec' }] : [], total_pages: 1 }));
    const resolve = jest.fn(async (list, kind) => list.map((r) => ({ id: r.tmdbId, title: r.title, media_type: kind, _tmdb: r })));
    const top = { media_type: 'tv_show', source_key: 'tmdb:tv:136315', genre: 'Comedy, Drama' };
    const feed = createSearchFeed({ ai: { intent: 'title' }, top, get, resolve });
    expect((await feed.next()).map((item) => item.title)).toEqual(['Rec']);
    expect((await feed.next()).map((item) => item.title)).toEqual(['Like 1']);
    expect((await feed.next()).map((item) => item.title)).toEqual(['Like 2']);
    expect(feed.done).toBe(false);
  });
});
