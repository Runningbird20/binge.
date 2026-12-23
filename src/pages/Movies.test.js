import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Movies from './Movies';
import * as AuthContextModule from '../contexts/AuthContext';
import * as supabaseDataModule from '../utils/supabaseData';
import * as catalogQueriesModule from '../utils/catalogQueries';
import { flushPendingRemovals } from '../components/UndoToast';
import { setMockSearchParams, mockMovieCatalog, installPageTestHooks } from '../testUtils/pageTestSetup';

jest.mock('react-router-dom', () => require('../testUtils/pageTestSetup').routerMock, { virtual: true });

installPageTestHooks();

test('ignores a page-level search query on the movies page', async () => {
  // Movies' catalog view only ever reads a page-level "genre" param from the
  // URL (for deep-linking a genre chip) — a stray "?search=" has nothing to
  // be read by, so the catalog should render normally either way. This
  // guards against a future regression that starts reading it unexpectedly.
  // The catalog grid lives under "Browse all" (the page itself opens on rows).
  setMockSearchParams('?view=all&search=arrival');

  const allMovies = [
    {
      id: 1,
      title: 'Arrival',
      year: 2016,
      genre: 'Science Fiction, Drama',
      synopsis: 'A linguist works to communicate with visitors from space.',
      poster_url: 'https://example.com/arrival.jpg',
    },
    {
      id: 2,
      title: 'Heat',
      year: 1995,
      genre: 'Crime, Drama',
      synopsis: 'A meticulous detective closes in on a career thief.',
      poster_url: 'https://example.com/heat.jpg',
    },
  ];

  const useAuthSpy = jest.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
    user: {
      id: 7,
      username: 'mediafan',
      email: 'mediafan@example.com',
      bio: 'Always logging the next favorite.',
      avatarUrl: 'data:image/png;base64,avatar-preview',
    },
    authLoading: false,
  });
  const movieSegmentSpy = mockMovieCatalog(allMovies, {
    matchesGenre: (movie, genreValues) =>
      movie.genre.split(',').map((value) => value.trim()).some((value) => genreValues.includes(value)),
  });
  const ratingMapSpy = jest.spyOn(supabaseDataModule, 'fetchSupabaseRatingMap').mockResolvedValue({});

  render(<Movies />);

  expect(await screen.findByText('Arrival')).toBeInTheDocument();
  expect(screen.getByText('Heat')).toBeInTheDocument();

  useAuthSpy.mockRestore();
  movieSegmentSpy.mockRestore();
  ratingMapSpy.mockRestore();
});

test('uses a genre chip filter bar on the movies page', async () => {
  // The catalog grid lives under "Browse all" (the page itself opens on rows).
  setMockSearchParams('?view=all');
  const allMovies = [
    {
      id: 1,
      title: 'Arrival',
      year: 2016,
      genre: 'Science Fiction, Drama',
      synopsis: 'A linguist works to communicate with visitors from space.',
      poster_url: 'https://example.com/arrival.jpg',
    },
    {
      id: 2,
      title: 'Heat',
      year: 1995,
      genre: 'Crime, Drama',
      synopsis: 'A meticulous detective closes in on a career thief.',
      poster_url: 'https://example.com/heat.jpg',
    },
    {
      id: 3,
      title: 'Mad Max: Fury Road',
      year: 2015,
      genre: 'Action, Science Fiction',
      synopsis: 'Survivors race across the wasteland.',
      poster_url: 'https://example.com/fury-road.jpg',
    },
  ];

  const useAuthSpy = jest.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
    user: {
      id: 7,
      username: 'mediafan',
      email: 'mediafan@example.com',
      bio: 'Always logging the next favorite.',
      avatarUrl: 'data:image/png;base64,avatar-preview',
    },
    authLoading: false,
  });
  const movieSegmentSpy = mockMovieCatalog(allMovies, {
    matchesGenre: (movie, genreValues) =>
      movie.genre.split(',').map((value) => value.trim()).some((value) => genreValues.includes(value)),
  });
  const ratingMapSpy = jest.spyOn(supabaseDataModule, 'fetchSupabaseRatingMap').mockResolvedValue({});

  render(<Movies />);

  expect(await screen.findByText('Arrival')).toBeInTheDocument();
  expect(screen.getByText('Heat')).toBeInTheDocument();
  expect(screen.getByText('Mad Max: Fury Road')).toBeInTheDocument();

  const genreBar = screen.getByRole('group', { name: /movie genres/i });
  await userEvent.click(within(genreBar).getByRole('button', { name: /fantasy & sci-fi/i }));

  await waitFor(() => expect(screen.queryByText('Heat')).not.toBeInTheDocument());
  expect(await screen.findByText('Arrival')).toBeInTheDocument();
  expect(await screen.findByText('Mad Max: Fury Road')).toBeInTheDocument();
  expect(screen.queryByText('Heat')).not.toBeInTheDocument();

  useAuthSpy.mockRestore();
  movieSegmentSpy.mockRestore();
  ratingMapSpy.mockRestore();
});

test('says so, with Retry, when the catalog can’t be reached', async () => {
  setMockSearchParams('?view=all');
  jest.spyOn(AuthContextModule, 'useAuth').mockReturnValue({ user: { id: 7, username: 'mediafan' }, authLoading: false });
  jest.spyOn(supabaseDataModule, 'fetchSupabaseRatingMap').mockResolvedValue({});
  // The catalog fails (there's no second path to try).
  jest.spyOn(catalogQueriesModule, 'fetchMovieCatalogSegment').mockRejectedValue(new Error('offline'));

  render(<Movies />);

  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t load movies right now.');

  mockMovieCatalog([{ id: 1, title: 'Arrival', year: 2016, genre: 'Drama', poster_url: 'https://example.com/arrival.jpg' }]);
  await userEvent.click(screen.getByRole('button', { name: 'Retry' }));

  expect(await screen.findByText('Arrival')).toBeInTheDocument();
  expect(screen.queryByText('Couldn’t load movies right now.')).toBeNull();
});

// The grid's corner control: choosing a title's current status again takes it
// off My List (the "+" comes back at once; the delete waits on Undo).
function renderGridWithSavedArrival() {
  setMockSearchParams('?view=all');
  jest.spyOn(AuthContextModule, 'useAuth').mockReturnValue({ user: { id: 7, username: 'mediafan' }, authLoading: false });
  jest.spyOn(supabaseDataModule, 'fetchSupabaseRatingMap').mockResolvedValue({});
  jest.spyOn(supabaseDataModule, 'fetchSupabaseWatchlistStatusMap').mockResolvedValue({ 1: { id: 55, status: 'watched' } });
  const remove = jest.spyOn(supabaseDataModule, 'removeSupabaseWatchlistItem').mockResolvedValue();
  const update = jest.spyOn(supabaseDataModule, 'updateSupabaseWatchlistStatus').mockResolvedValue();
  mockMovieCatalog([
    { id: 1, title: 'Arrival', year: 2016, genre: 'Drama', poster_url: 'https://example.com/arrival.jpg' },
    { id: 2, title: 'Heat', year: 1995, genre: 'Crime', poster_url: 'https://example.com/heat.jpg' },
  ]);
  render(<Movies />);
  return { remove, update };
}

async function chooseWatchedAgain() {
  await userEvent.click(await screen.findByRole('button', { name: 'My List status for Arrival: Watched' }));
  await userEvent.click(screen.getByRole('option', { name: 'Watched' }));
}

test('choosing a title’s current status again on its tile takes it off My List', async () => {
  const { remove } = renderGridWithSavedArrival();
  await chooseWatchedAgain();

  expect(screen.getByRole('button', { name: 'Add Arrival to My List' })).toHaveFocus();
  expect(screen.queryByRole('button', { name: /My List status for Arrival/ })).toBeNull();
  expect(remove).not.toHaveBeenCalled();

  flushPendingRemovals();
  await waitFor(() => expect(remove).toHaveBeenCalledWith(55));
});

test('"+" before the Undo runs out keeps the row, as Plan to Watch', async () => {
  const { remove, update } = renderGridWithSavedArrival();
  const add = jest.spyOn(supabaseDataModule, 'addSupabaseWatchlistItem');
  await chooseWatchedAgain();

  await userEvent.click(screen.getByRole('button', { name: 'Add Arrival to My List' }));
  expect(await screen.findByRole('button', { name: 'My List status for Arrival: Plan to Watch' })).toBeInTheDocument();
  expect(update).toHaveBeenCalledWith(55, 'plan_to_watch');
  expect(add).not.toHaveBeenCalled();

  flushPendingRemovals();
  expect(remove).not.toHaveBeenCalled();
});
