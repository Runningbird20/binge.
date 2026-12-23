import { render, screen } from '@testing-library/react';
import Collections from './Collections';
import CollectionDetail from './CollectionDetail';
import { setMockSearchParams } from '../testUtils/pageTestSetup';
import { loadCollections, sharedFeed } from '../utils/collections';

jest.mock('react-router-dom', () => ({
  ...require('../testUtils/pageTestSetup').routerMock,
  useParams: () => ({ id: 'marvel' }),
}), { virtual: true });
jest.mock('../components/Navbar', () => () => null);
jest.mock('../components/TitleCard', () => ({ item }) => <span>{item.title}</span>);
jest.mock('../contexts/AuthContext', () => ({ useAuth: () => ({ activeProfile: null }) }));
jest.mock('../utils/collections', () => ({
  ...jest.requireActual('../utils/collections'),
  loadCollections: jest.fn(),
  sharedFeed: jest.fn(),
}));

const set = (id, group, title) => ({ id, group, title, subtitle: `About ${title}`, sources: [] });
const DATA = {
  groups: [{ id: 'franchises', title: 'Franchises' }, { id: 'studios', title: 'Studios' }],
  collections: [
    set('marvel', 'franchises', 'Marvel Studios'),
    set('dc', 'franchises', 'DC'),
    set('star-wars', 'franchises', 'Star Wars'),
    set('bond', 'franchises', 'James Bond'),
    set('mi', 'franchises', 'Mission: Impossible'),
    set('pixar', 'studios', 'Pixar'),
  ],
};

beforeEach(() => {
  setMockSearchParams('');
  loadCollections.mockResolvedValue(DATA);
  // Every set's feed: one title, its poster named after the set.
  sharedFeed.mockImplementation((collection) => ({
    items: () => [],
    done: () => false,
    more: jest.fn(() => Promise.resolve([{ id: 1, media_type: 'movie', title: `${collection.title} film`, poster_url: `https://img/${collection.id}.jpg` }])),
  }));
});

test('the page is a tile per topic, each opening its own page; there are no group pills', async () => {
  render(<Collections />);
  expect(screen.getByRole('heading', { level: 1, name: 'Collections' })).toBeInTheDocument();
  const franchises = await screen.findByRole('link', { name: /^Franchises/ });
  expect(franchises).toHaveAttribute('href', '/collections?group=franchises');
  expect(franchises).toHaveTextContent('Marvel Studios, DC and 3 more');
  expect(screen.getByRole('link', { name: /^Studios/ })).toHaveAttribute('href', '/collections?group=studios');
  expect(screen.queryByRole('button', { pressed: true })).not.toBeInTheDocument();
  // A tile's art comes from its first four sets only.
  expect(sharedFeed.mock.calls.map(([collection]) => collection.id)).not.toContain('mi');
});

test('a topic’s page lists its sets, with a way back to every topic', async () => {
  setMockSearchParams('?group=franchises');
  render(<Collections />);
  expect(await screen.findByRole('heading', { level: 1, name: 'Franchises' })).toBeInTheDocument();
  expect(screen.getByText('5 collections. New releases join them on their own.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Collections' })).toHaveAttribute('href', '/collections');
  expect(screen.getByRole('link', { name: /Marvel Studios/ })).toHaveAttribute('href', '/collections/marvel');
  expect(screen.getByRole('link', { name: /Mission: Impossible/ })).toHaveAttribute('href', '/collections/mi');
  expect(screen.queryByRole('link', { name: /Pixar/ })).not.toBeInTheDocument();
});

test('a topic that isn’t there says so', async () => {
  setMockSearchParams('?group=nope');
  render(<Collections />);
  expect(await screen.findByText("That topic isn't here any more.")).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'See all collections' })).toHaveAttribute('href', '/collections');
});

test('a set’s page goes back to its topic', async () => {
  render(<CollectionDetail />);
  expect(await screen.findByRole('heading', { level: 1, name: 'Marvel Studios' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Franchises' })).toHaveAttribute('href', '/collections?group=franchises');
  expect(await screen.findByText('Marvel Studios film')).toBeInTheDocument();
});
