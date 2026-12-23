import { act, cleanup, createEvent, fireEvent, render, screen, within } from '@testing-library/react';
import BrowseHero from './BrowseHero';

jest.mock('react-router-dom', () => ({
  Link: ({ to, children, className, title, 'aria-label': label }) => (
    <a href={to} className={className} title={title} aria-label={label}>{children}</a>
  ),
  useLocation: () => ({ pathname: '/movies' }),
}), { virtual: true });
jest.mock('@phosphor-icons/react', () => new Proxy({}, { get: () => () => null }));
jest.mock('./TitleCard', () => ({ titleUrl: (item) => `/movie/${item.id}` }));
jest.mock('./ErrorBoundary', () => ({ children }) => children);
jest.mock('./LoadingBar', () => () => null);
jest.mock('../utils/tmdb', () => ({ languageName: () => 'English' }));
jest.mock('../utils/trailers', () => ({ canAutoplayPreviews: () => false }));
jest.mock('../hooks/useTitleDetails', () => ({ mayHaveTitleLogo: () => false }));

// Keep the real progress ring and countdown together; only external media
// lookups, routing, and unrelated presentation are replaced.
const SLIDES = ['Alien', 'The Crow', 'Arrival'].map((title, index) => ({
  id: index + 1,
  media_type: 'movie',
  title,
  backdrop_url: `https://example.com/backdrop-${index + 1}.jpg`,
}));

const ring = () => screen.getByRole('group', { name: 'Choose featured title' });
const segment = (index) => within(ring()).getByRole('button', {
  name: `Show ${SLIDES[index].title} (${index + 1} of ${SLIDES.length})`,
});
const progress = () => Number(ring().style.getPropertyValue('--carousel-progress'));

function expectSlide(index) {
  expect(screen.getByRole('heading', { level: 1, name: SLIDES[index].title })).toBeInTheDocument();
  expect(segment(index)).toHaveAttribute('aria-current', 'true');
}

function elapse(ms) {
  act(() => { jest.advanceTimersByTime(ms); });
}

function mousePointer(hero, type) {
  // JSDOM does not provide PointerEvent, so preserve the pointer type on
  // the native event React uses to synthesize pointer enter/leave.
  const event = type === 'enter' ? createEvent.pointerOver(hero) : createEvent.pointerOut(hero);
  Object.defineProperty(event, 'pointerType', { value: 'mouse' });
  fireEvent(hero, event);
}

beforeEach(() => jest.useFakeTimers('modern'));
afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

test('the ring fills for nine seconds, advances the title, and resets for the next slide', () => {
  render(<BrowseHero items={SLIDES} />);
  expectSlide(0);
  expect(within(ring()).queryByText((_content, element) => element.tagName.toLowerCase() === 'text')).not.toBeInTheDocument();
  expect(progress()).toBe(0);

  elapse(4500);
  expect(progress()).toBeCloseTo(0.5, 2);
  expectSlide(0);
  elapse(4499);
  expectSlide(0);
  elapse(1);
  expectSlide(1);
  expect(segment(0)).not.toHaveAttribute('aria-current');
  expect(progress()).toBe(0);

  elapse(9000);
  expectSlide(2);
  expect(progress()).toBe(0);
});

test('selecting a segment holds it for fifteen seconds, then returns to nine-second rotation', () => {
  render(<BrowseHero items={SLIDES} />);
  elapse(6000);
  fireEvent.click(segment(2));
  expectSlide(2);
  expect(progress()).toBe(0);

  elapse(7500);
  expect(progress()).toBeCloseTo(0.5, 2);
  elapse(7499);
  expectSlide(2);
  elapse(1);
  expectSlide(0);
  expect(progress()).toBe(0);

  elapse(8999);
  expectSlide(0);
  elapse(1);
  expectSlide(1);
});

test('selecting the current segment starts a fresh fifteen-second hold each time', () => {
  render(<BrowseHero items={SLIDES} />);
  elapse(8000);
  fireEvent.click(segment(0));
  expect(progress()).toBe(0);
  elapse(10000);
  expectSlide(0);
  expect(progress()).toBeCloseTo(2 / 3, 2);

  fireEvent.click(segment(0));
  expect(progress()).toBe(0);
  elapse(14999);
  expectSlide(0);
  elapse(1);
  expectSlide(1);
});

test.each(['Enter', ' '])('a segment supports the %p key and its manual hold', (key) => {
  render(<BrowseHero items={SLIDES} />);
  elapse(2000);
  fireEvent.keyDown(segment(1), { key });
  expectSlide(1);
  expect(progress()).toBe(0);
  elapse(14999);
  expectSlide(1);
  elapse(1);
  expectSlide(2);
});

test.each(['mouse', 'focus'])('releasing %s alone keeps overlapping hover and focus paused', (releaseFirst) => {
  render(<BrowseHero items={SLIDES} />);
  const hero = screen.getByRole('region', { name: 'Featured titles' });
  const first = segment(0);
  elapse(3000);
  mousePointer(hero, 'enter');
  fireEvent.focus(first);
  const frozen = progress();
  expect(frozen).toBeCloseTo(1 / 3, 6);

  elapse(20000);
  expectSlide(0);
  expect(progress()).toBe(frozen);
  if (releaseFirst === 'mouse') mousePointer(hero, 'leave');
  else fireEvent.blur(first, { relatedTarget: document.body });
  elapse(20000);
  expectSlide(0);
  expect(progress()).toBe(frozen);

  if (releaseFirst === 'mouse') fireEvent.blur(first, { relatedTarget: document.body });
  else mousePointer(hero, 'leave');
  elapse(5999);
  expectSlide(0);
  elapse(1);
  expectSlide(1);
});

test('moving focus between segments keeps progress paused until focus leaves the hero', () => {
  render(<BrowseHero items={SLIDES} />);
  elapse(3000);
  const first = segment(0);
  const second = segment(1);
  fireEvent.focus(first);
  const frozen = progress();

  fireEvent.blur(first, { relatedTarget: second });
  elapse(20000);
  expectSlide(0);
  expect(progress()).toBe(frozen);
  fireEvent.focus(second, { relatedTarget: first });
  elapse(20000);
  expectSlide(0);
  expect(progress()).toBe(frozen);

  fireEvent.blur(second, { relatedTarget: document.body });
  elapse(5999);
  expectSlide(0);
  elapse(1);
  expectSlide(1);
});

test('a single title has no ring or rotation work after the logo wait settles', () => {
  render(<BrowseHero items={SLIDES.slice(0, 1)} />);
  expect(screen.queryByRole('group', { name: 'Choose featured title' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Next featured title' })).not.toBeInTheDocument();
  elapse(1000);
  expect(jest.getTimerCount()).toBe(0);
  elapse(60000);
  expect(screen.getByRole('heading', { level: 1, name: 'Alien' })).toBeInTheDocument();
});
