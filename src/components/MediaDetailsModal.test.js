import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import MediaDetailsModal from './MediaDetailsModal';
import * as data from '../utils/supabaseData';
import { positionKey, savePosition } from '../utils/playbackPositions';

jest.mock('react-router-dom', () => require('../testUtils/pageTestSetup').routerMock, { virtual: true });
jest.mock('./EmbedPlayer', () => () => null);
jest.mock('./AlertsBell', () => () => <span>alerts bell</span>);
jest.mock('./OutsideRatings', () => () => null);
jest.mock('./WhereToWatch', () => () => null);
jest.mock('./EpisodeHeatmap', () => () => null);
jest.mock('./FranchiseOrder', () => () => null);
jest.mock('./RateReviewPanel', () => () => null);
jest.mock('../utils/catalogLookup', () => ({ resolveTmdbItems: jest.fn(() => Promise.resolve([])) }));
let mockAuth = null;
jest.mock('../contexts/AuthContext', () => ({ useAuth: () => mockAuth }));
jest.mock('../utils/tmdb', () => ({ ...jest.requireActual('../utils/tmdb'), fetchTmdbRecommendations: () => Promise.resolve([]) }));

const mockSeasons = [
  { season_number: 1, episode_count: 3, name: 'Season 1', air_date: '2020-01-01' },
  { season_number: 2, episode_count: 2, name: 'Season 2', air_date: '2021-01-01' },
];
const mockEpisodes = {
  1: [1, 2, 3].map((number) => ({ number, title: `One ${number}`, airDate: '2020-01-01' })),
  2: [1, 2].map((number) => ({ number, title: `Two ${number}`, airDate: '2021-01-01' })),
};
// Extra TMDB details for one test (its release date or status).
const mockDetailsExtra = { current: {} };
jest.mock('../hooks/useTitleDetails', () => ({
  __esModule: true,
  default: () => ({ tmdbId: 1, seasons: mockSeasons, ...mockDetailsExtra.current }),
  useSeasonEpisodes: (tmdbId, season) => mockEpisodes[season] || null,
}));

jest.mock('../utils/supabaseData', () => ({
  fetchEpisodeProgress: jest.fn(),
  markEpisodesWatched: jest.fn(),
  unmarkEpisodesWatched: jest.fn(),
  upsertSupabaseContinueWatching: jest.fn(),
  updateWatchlistProgress: jest.fn(),
  removeContinueWatchingFor: jest.fn(),
}));

const SHOW = { id: 42, title: 'The Show', media_type: 'tv_show', source_key: 'tmdb:tv:1' };

// A marking button once the episode progress has loaded (until then they're disabled).
async function ready(name) {
  await waitFor(() => expect(screen.getByRole('button', { name })).toBeEnabled());
  return screen.getByRole('button', { name });
}

function open(props = {}) {
  return render(<MediaDetailsModal item={SHOW} mediaType="tv_show" onClose={() => {}} {...props} />);
}

beforeEach(() => {
  mockDetailsExtra.current = {};
  Object.values(data).forEach((fn) => fn.mockReset?.());
  data.fetchEpisodeProgress.mockResolvedValue([]);
  data.markEpisodesWatched.mockResolvedValue();
  data.unmarkEpisodesWatched.mockResolvedValue();
  data.upsertSupabaseContinueWatching.mockResolvedValue();
  data.updateWatchlistProgress.mockResolvedValue();
  data.removeContinueWatchingFor.mockResolvedValue();
});

test('Mark season watched saves the season and moves the show on to the next one', async () => {
  open();
  fireEvent.click(await ready('Mark season watched'));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Marked 3 episodes watched. Up next: S2 · E1.'));
  expect(data.markEpisodesWatched).toHaveBeenCalledWith({
    mediaId: 42,
    episodes: [{ season: 1, episode: 1 }, { season: 1, episode: 2 }, { season: 1, episode: 3 }],
  });
  expect(data.upsertSupabaseContinueWatching).toHaveBeenCalledWith({ mediaType: 'tv_show', mediaId: 42, currentSeason: 2, currentEpisode: 1, positionSeconds: 0 });
  expect(data.updateWatchlistProgress).toHaveBeenCalledWith({ mediaType: 'tv_show', mediaId: 42, currentSeason: 2, currentEpisode: 1 });
  expect(screen.getAllByText(/Resume S2 · E1/).length).toBeGreaterThan(0);
  // The list follows to season 2, ready for the next one.
  expect(await screen.findByText('Two 1')).toBeInTheDocument();
});

test('Watched up to here marks earlier seasons too, skips ones already watched, and Undo puts it all back', async () => {
  data.fetchEpisodeProgress.mockResolvedValue([{ season: 1, episode: 1, watched_at: '2026-01-01T00:00:00Z' }]);
  open({ initialSeason: 2 });
  fireEvent.click(await ready('Watched up to episode 1'));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Marked 3 episodes watched. Up next: S2 · E2.'));
  const marked = [{ season: 1, episode: 2 }, { season: 1, episode: 3 }, { season: 2, episode: 1 }];
  expect(data.markEpisodesWatched).toHaveBeenCalledWith({ mediaId: 42, episodes: marked });
  expect(screen.getByRole('button', { name: 'Mark episode 1 unwatched' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  await waitFor(() => expect(data.unmarkEpisodesWatched).toHaveBeenCalledWith({ mediaId: 42, episodes: marked }));
  // It picked up at S2 E1 before (opened there), so it goes back there.
  await waitFor(() => expect(data.upsertSupabaseContinueWatching).toHaveBeenLastCalledWith({ mediaType: 'tv_show', mediaId: 42, currentSeason: 2, currentEpisode: 1, positionSeconds: 0 }));
  expect(await screen.findByRole('button', { name: 'Watched up to episode 1' })).toBeInTheDocument();
});

test('Undo after catching up a show that was never started takes it out of Continue Watching', async () => {
  open();
  fireEvent.click(await ready('Watched up to episode 2'));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Up next: S1 · E3.'));
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  await waitFor(() => expect(data.removeContinueWatchingFor).toHaveBeenCalledWith({ mediaType: 'tv_show', mediaId: 42 }));
  expect(data.updateWatchlistProgress).toHaveBeenLastCalledWith({ mediaType: 'tv_show', mediaId: 42, currentSeason: null, currentEpisode: null });
});

test('a season already watched can be unmarked, and Undo restores the original watch times', async () => {
  const times = ['2026-03-01T20:00:00Z', null, '2026-03-02T21:00:00Z'];
  data.fetchEpisodeProgress.mockResolvedValue(times.map((watched_at, i) => ({ season: 1, episode: i + 1, watched_at })));
  open();
  const toggle = await ready('Season watched');
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(toggle);
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Season 1 marked unwatched.'));
  expect(data.unmarkEpisodesWatched).toHaveBeenCalledWith({ mediaId: 42, episodes: [1, 2, 3].map((episode) => ({ season: 1, episode })) });
  expect(data.upsertSupabaseContinueWatching).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  await waitFor(() => expect(data.markEpisodesWatched).toHaveBeenCalledWith({
    mediaId: 42,
    episodes: times.map((watchedAt, i) => ({ season: 1, episode: i + 1, watchedAt })),
  }));
});

test('a failed save is undone on screen and says why', async () => {
  data.markEpisodesWatched.mockRejectedValue(new Error('Sign in to keep track of episodes.'));
  open();
  fireEvent.click(await ready('Watched up to episode 1'));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Sign in to keep track of episodes.'));
  expect(screen.getByRole('button', { name: 'Watched up to episode 1' })).toBeInTheDocument();
  expect(data.upsertSupabaseContinueWatching).not.toHaveBeenCalled();
});

test('marking waits until the watched episodes have loaded', async () => {
  let loaded;
  data.fetchEpisodeProgress.mockReturnValue(new Promise((resolve) => { loaded = resolve; }));
  open();
  expect(await screen.findByRole('button', { name: 'Mark season watched' })).toBeDisabled();
  loaded([{ season: 1, episode: 1, watched_at: '2026-01-01T00:00:00Z' }]);
  fireEvent.click(await ready('Mark season watched'));
  await waitFor(() => expect(data.markEpisodesWatched).toHaveBeenCalledWith({ mediaId: 42, episodes: [{ season: 1, episode: 2 }, { season: 1, episode: 3 }] }));
});

test('browse-only viewers get the episode list without marking controls', async () => {
  open({ allowActions: false });
  expect(await screen.findByText('One 1')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Mark season watched' })).toBeNull();
  expect(screen.queryByRole('button', { name: /Watched up to/ })).toBeNull();
});

// A day in the viewer's calendar, n days from today.
function dayFromToday(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

test('a series out now can be played', () => {
  mockDetailsExtra.current = { releaseDate: dayFromToday(-30) };
  open();
  expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
});

test('a series the catalog has no date for, premiering later on TMDB, says when instead of offering Play', () => {
  mockDetailsExtra.current = { releaseDate: dayFromToday(16) };
  open();
  expect(screen.queryByRole('button', { name: 'Play' })).not.toBeInTheDocument();
  const day = new Date(`${dayFromToday(16)}T00:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric' });
  expect(screen.getByText(`Coming ${day}`)).toBeInTheDocument();
});

test('a movie months away is not playable either, and its date carries the year', () => {
  mockDetailsExtra.current = { releaseDate: dayFromToday(200) };
  render(<MediaDetailsModal item={{ id: 7, title: 'The Film', media_type: 'movie', source_key: 'tmdb:movie:2', release_date: dayFromToday(200) }} mediaType="movie" onClose={() => {}} />);
  expect(screen.queryByRole('button', { name: 'Play' })).not.toBeInTheDocument();
  const day = new Date(`${dayFromToday(200)}T00:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  expect(screen.getByText(`Coming ${day}`)).toBeInTheDocument();
});

describe('Ends at', () => {
  const FILM = { id: 7, title: 'The Film', media_type: 'movie', source_key: 'tmdb:movie:2' };
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 11, 22, 21, 0, 10));
    mockDetailsExtra.current = { releaseDate: '2024-05-01', runtime: 138 };
  });
  afterEach(() => {
    jest.useRealTimers();
    window.localStorage.clear();
  });

  test('a movie that is out says when it would end, started now', () => {
    render(<MediaDetailsModal item={FILM} mediaType="movie" onClose={() => {}} />);
    expect(screen.getByText('2h 18m')).toBeInTheDocument();
    expect(screen.getByText(/^Ends at 11:18\sPM$/)).toBeInTheDocument();
  });

  test('a movie with a saved position ends what the Resume button has left from now', () => {
    savePosition(positionKey('movie', 7, 1, 1), 60 * 60, 98 * 60);
    render(<MediaDetailsModal item={FILM} mediaType="movie" onClose={() => {}} />);
    expect(screen.getByRole('button', { name: /Resume · 38m left/ })).toBeInTheDocument();
    expect(screen.getByText(/^Ends at 9:38\sPM$/)).toBeInTheDocument();
  });

  test('a movie still to come and a series have none', () => {
    mockDetailsExtra.current = { releaseDate: dayFromToday(200), runtime: 138 };
    const { unmount } = render(<MediaDetailsModal item={FILM} mediaType="movie" onClose={() => {}} />);
    expect(screen.queryByText(/^Ends at/)).not.toBeInTheDocument();
    unmount();
    mockDetailsExtra.current = { releaseDate: '2024-05-01', runtime: 45 };
    open();
    expect(screen.queryByText(/^Ends at/)).not.toBeInTheDocument();
  });
});

test('a title still in production with no date anywhere is coming soon', () => {
  mockDetailsExtra.current = { status: 'In Production' };
  open();
  expect(screen.queryByRole('button', { name: 'Play' })).not.toBeInTheDocument();
  expect(screen.getByText('Coming soon')).toBeInTheDocument();
});

test('a series has the alerts bell; a movie has no bell', () => {
  const { unmount } = open();
  expect(screen.getByText('alerts bell')).toBeInTheDocument();
  unmount();
  render(<MediaDetailsModal item={{ id: 7, title: 'The Film', media_type: 'movie', source_key: 'tmdb:movie:2' }} mediaType="movie" onClose={() => {}} />);
  expect(screen.queryByText('alerts bell')).not.toBeInTheDocument();
});

test('the share button copies the title’s link: a movie’s, a series’', async () => {
  const writeText = jest.fn(() => Promise.resolve());
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  try {
    const { unmount } = render(<MediaDetailsModal item={{ id: 7, title: 'The Film', media_type: 'movie', source_key: 'tmdb:movie:2' }} mediaType="movie" onClose={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy link to The Film' }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith('http://localhost/movie/7'));
    unmount();
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Copy link to The Show' }));
    await waitFor(() => expect(writeText).toHaveBeenLastCalledWith('http://localhost/tv-show/42'));
    expect(screen.queryByRole('button', { name: /Send to/ })).not.toBeInTheDocument();
  } finally {
    delete navigator.clipboard;
  }
});

test('More Like This keeps to a restricted profile’s maturity level', async () => {
  const { resolveTmdbItems } = require('../utils/catalogLookup');
  mockAuth = { activeProfile: { id: 'p1', is_kids: true, settings: { maturity: 'teens' } } };
  try {
    open();
    await waitFor(() => expect(resolveTmdbItems).toHaveBeenCalledWith([], 'tv_show', { kidsSafe: 'teens' }));
  } finally {
    mockAuth = null;
  }
});
