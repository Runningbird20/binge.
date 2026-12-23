import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Profile from './Profile';
import * as data from '../utils/supabaseData';
import { flushPendingRemovals } from '../components/UndoToast';

jest.mock('react-router-dom', () => require('../testUtils/pageTestSetup').routerMock, { virtual: true });
jest.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'user-1', username: 'Cristal' }, activeProfile: { id: 'profile-1', name: 'Cristal' } }),
}));
jest.mock('../components/Navbar', () => () => null);
jest.mock('../utils/sessionCache', () => ({ getCached: () => null, setCached: () => {}, buildUserDataCacheKey: () => 'k' }));
jest.mock('../utils/tmdb', () => ({ ...jest.requireActual('../utils/tmdb'), tmdbGet: () => Promise.resolve(null) }));
jest.mock('../utils/supabaseData', () => ({
  fetchSupabaseWatchlist: jest.fn(),
  fetchSupabaseRatings: jest.fn(),
  updateSupabaseWatchlistStatus: jest.fn(),
  removeSupabaseWatchlistItem: jest.fn(),
  addSupabaseWatchlistItem: jest.fn(),
  deleteSupabaseRating: jest.fn(),
  fetchSupabaseWatchlistStatusMap: jest.fn(),
}));

const row = (id, title, media_type, status, extra = {}) => ({ id, title, media_type, media_id: id * 10, status, ...extra });

beforeEach(() => {
  data.fetchSupabaseWatchlist.mockResolvedValue([
    row(1, 'Planned Movie', 'movie', 'plan_to_watch'),
    row(2, 'Watching Show', 'tv_show', 'watching'),
    row(3, 'Old Watch', 'movie', 'watched', { updated_at: '2026-01-01T00:00:00Z' }),
    row(4, 'Finished Show', 'tv_show', 'watched', { updated_at: '2026-06-01T00:00:00Z' }),
    row(5, 'Rated Watch', 'movie', 'watched'), // rated: lives under Ratings & Reviews
  ]);
  data.fetchSupabaseRatings.mockResolvedValue([{ id: 900, media_type: 'movie', media_id: 50, title: 'Rated Watch', created_at: '2026-02-01T00:00:00Z' }]);
  data.updateSupabaseWatchlistStatus.mockResolvedValue();
  data.removeSupabaseWatchlistItem.mockResolvedValue();
  data.deleteSupabaseRating.mockResolvedValue();
});

// A test's Undo popups mustn't carry into the next.
afterEach(() => flushPendingRemovals());

const tab = (name) => screen.getByRole('tab', { name: new RegExp(`^${name}`) });

test('finished, unrated titles get their own Watched tab between My List and Ratings & Reviews', async () => {
  render(<Profile />);
  expect(await screen.findByText('Planned Movie')).toBeInTheDocument();
  // In this order, with their counts (the Ratings tab also carries its short phone label).
  const tabs = screen.getAllByRole('tab');
  expect(tabs.map((t) => t.textContent.split(/\s/)[0])).toEqual(['My', 'Watched', 'Ratings']);
  expect(tab('My List')).toHaveTextContent(/2$/);
  expect(tab('Watched')).toHaveTextContent(/2$/);
  expect(tab('Ratings')).toHaveTextContent(/1$/);
  // My List keeps to what's still to watch or in progress.
  expect(screen.getByText('Watching Show')).toBeInTheDocument();
  expect(screen.queryByText('Old Watch')).toBeNull();

  fireEvent.click(tab('Watched'));
  const titles = screen.getAllByText(/^(Planned Movie|Watching Show|Old Watch|Finished Show)$/).map((el) => el.textContent);
  expect(titles).toEqual(['Finished Show', 'Old Watch']); // newest first
  expect(screen.getByText(/rate one to move it to Ratings & Reviews/)).toBeInTheDocument();
  expect(screen.queryByText('Planned Movie')).toBeNull();
});

test('Watched explains itself when there is nothing in it', async () => {
  data.fetchSupabaseWatchlist.mockResolvedValue([row(1, 'Planned Movie', 'movie', 'plan_to_watch')]);
  data.fetchSupabaseRatings.mockResolvedValue([]);
  render(<Profile />);
  await screen.findByText('Planned Movie');
  fireEvent.click(tab('Watched'));
  expect(screen.getByText('Nothing watched and unrated.')).toBeInTheDocument();
  expect(screen.getByText(/wait here until you rate them/)).toBeInTheDocument();
});

// The corner status control (as on the Movies/Series grid).
function choose(controlName, option) {
  fireEvent.click(screen.getByRole('button', { name: controlName }));
  fireEvent.click(screen.getByRole('option', { name: option }));
}

test('My List: choosing a title’s status again takes it off, deleted once Undo runs out', async () => {
  render(<Profile />);
  await screen.findByText('Planned Movie');
  choose('My List status for Planned Movie: Plan to Watch', 'Plan to Watch');

  expect(screen.queryByText('Planned Movie')).toBeNull();
  expect(tab('My List')).toHaveTextContent(/1$/);
  expect(data.removeSupabaseWatchlistItem).not.toHaveBeenCalled();
  flushPendingRemovals();
  await waitFor(() => expect(data.removeSupabaseWatchlistItem).toHaveBeenCalledWith(1));
});

test('My List: another status moves the title, to Watched when finished', async () => {
  render(<Profile />);
  await screen.findByText('Watching Show');
  choose('My List status for Watching Show: Watching', 'Watched');

  expect(data.updateSupabaseWatchlistStatus).toHaveBeenCalledWith(2, 'watched');
  expect(tab('My List')).toHaveTextContent(/1$/);
  expect(tab('Watched')).toHaveTextContent(/3$/);
});

test('Ratings & Reviews: choosing Watched again removes the rating (and a leftover list row)', async () => {
  render(<Profile />);
  await screen.findByText('Planned Movie');
  fireEvent.click(tab('Ratings'));
  choose('Status for Rated Watch: Watched (rated)', 'Watched');

  expect(screen.queryByText('Rated Watch')).toBeNull();
  expect(tab('Ratings')).toHaveTextContent(/0$/);
  expect(tab('Watched')).toHaveTextContent(/2$/); // the leftover row doesn't surface
  expect(data.deleteSupabaseRating).not.toHaveBeenCalled();

  flushPendingRemovals();
  await waitFor(() => expect(data.deleteSupabaseRating).toHaveBeenCalledWith({ mediaType: 'movie', id: 900 }));
  await waitFor(() => expect(data.removeSupabaseWatchlistItem).toHaveBeenCalledWith(5));
});

test('Ratings & Reviews: Watching puts the title back on My List, without its rating', async () => {
  render(<Profile />);
  await screen.findByText('Planned Movie');
  fireEvent.click(tab('Ratings'));
  choose('Status for Rated Watch: Watched (rated)', 'Watching');

  expect(tab('Ratings')).toHaveTextContent(/0$/);
  expect(tab('My List')).toHaveTextContent(/3$/);
  fireEvent.click(tab('My List'));
  // Shown at once, its control waiting until the move is saved.
  expect(screen.getByRole('button', { name: 'My List status for Rated Watch: Watching' })).toBeDisabled();

  flushPendingRemovals();
  await waitFor(() => expect(screen.getByRole('button', { name: 'My List status for Rated Watch: Watching' })).toBeEnabled());
  expect(data.updateSupabaseWatchlistStatus).toHaveBeenCalledWith(5, 'watching'); // the leftover row, reused
  expect(data.addSupabaseWatchlistItem).not.toHaveBeenCalled();
  expect(data.deleteSupabaseRating).toHaveBeenCalledWith({ mediaType: 'movie', id: 900 });
});
