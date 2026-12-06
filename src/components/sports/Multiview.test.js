import { fireEvent, render, screen } from '@testing-library/react';
import { Multiview } from './Multiview';

jest.mock('react-router-dom', () => require('../../testUtils/pageTestSetup').routerMock, { virtual: true });
jest.mock('./useServerRotation', () => ({
  useServerRotation: () => ({
    servers: [], serverIndex: 0, retryNonce: 0, embedUrl: null, resolving: false, blocked: new Set(), failed: new Set(),
    allFailed: false, allBlocked: false, advance: () => {}, chooseServer: () => {}, retryAll: () => {}, onFrameLoad: () => {},
  }),
}));

const games = ['Lakers vs Hawks', 'Celtics vs Knicks', 'Bulls vs Heat'].map((name, index) => ({
  id: `g${index}`, name, category: 'Basketball', league: 'NBA', startsAt: 0, providers: [],
}));

const open = (list = games) => render(
  <Multiview games={list} nowMs={0} onBack={() => {}} onRemove={() => {}} onAdd={() => {}} addable={[]} />,
);
const grip = () => screen.getByRole('separator', { name: 'Resize the main game' });

// 1210px wide with no gap in jsdom: the side games keep 220px, so the main
// game can take up to 82% of the width.
beforeEach(() => {
  jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1210);
  window.localStorage.clear();
});

afterEach(() => jest.restoreAllMocks());

test('only the main game has the resize grip, at the default three-quarters', () => {
  open();
  expect(screen.getAllByRole('separator')).toHaveLength(1);
  expect(grip()).toHaveAttribute('aria-valuenow', '75');
  expect(grip()).toHaveAttribute('aria-valuemin', '35');
  expect(grip()).toHaveAttribute('aria-valuemax', '82');
});

test('two games split two-thirds by default', () => {
  open(games.slice(0, 2));
  expect(grip()).toHaveAttribute('aria-valuenow', '67');
});

test('arrow keys resize the main game within its limits, and the size is kept', () => {
  open();
  fireEvent.keyDown(grip(), { key: 'ArrowLeft' });
  expect(grip()).toHaveAttribute('aria-valuenow', '73');
  expect(Number(window.localStorage.getItem('binge.multiview.split'))).toBeCloseTo(0.73);
  fireEvent.keyDown(grip(), { key: 'End' });
  expect(grip()).toHaveAttribute('aria-valuenow', '82');
  fireEvent.keyDown(grip(), { key: 'Home' });
  expect(grip()).toHaveAttribute('aria-valuenow', '35');
});

test('a kept size comes back next time, and a double-click resets it', () => {
  window.localStorage.setItem('binge.multiview.split', '0.6');
  open();
  expect(grip()).toHaveAttribute('aria-valuenow', '60');
  fireEvent.doubleClick(grip());
  expect(grip()).toHaveAttribute('aria-valuenow', '75');
  expect(window.localStorage.getItem('binge.multiview.split')).toBeNull();
});

test('the Grid layout has no grip', () => {
  open();
  fireEvent.click(screen.getByRole('radio', { name: /Grid/ }));
  expect(screen.queryByRole('separator')).toBeNull();
});
