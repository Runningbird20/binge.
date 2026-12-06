import { colorDistance, contrast, statBarColors } from './teamColors';

// ESPN's colors for these teams (primary, alternate).
const team = (color, altColor) => ({ color, altColor });
const BUF = team('#00338d', '#c60c30');
const KC = team('#e31837', '#ffb612');
const DEN = team('#0a2343', '#fc4c02');
const MIA = team('#008e97', '#fc4c02');
const ARI = team('#a40227', '#000000');

const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const PANEL = [0x1b, 0x1e, 0x26];

test('a primary that shows on the panel is used as it is', () => {
  expect(statBarColors(MIA, KC)).toEqual(['#008e97', '#e31837']);
});

test('a dark primary gives way to an alternate that shows (the Broncos’ orange)', () => {
  expect(statBarColors(MIA, DEN)[1]).toBe('#fc4c02');
});

test('else it is lightened until it shows, staying the team’s hue (the Bills’ blue)', () => {
  const [away] = statBarColors(BUF, KC);
  const [r, g, b] = rgb(away);
  expect(contrast(rgb(away), PANEL)).toBeGreaterThanOrEqual(3);
  expect(b).toBeGreaterThan(r);
  expect(b).toBeGreaterThan(g);
});

test('two teams that come out alike: the home team takes its other color', () => {
  const [away, home] = statBarColors(ARI, KC);
  expect(home).toBe('#ffb612');
  expect(colorDistance(rgb(away), rgb(home))).toBeGreaterThanOrEqual(150);
});

test('the same colors on both sides still end up apart', () => {
  const [away, home] = statBarColors(KC, KC);
  expect(colorDistance(rgb(away), rgb(home))).toBeGreaterThanOrEqual(150);
});

test('no colors from ESPN: none, so the bars stay neutral', () => {
  expect(statBarColors({}, { color: 'red' })).toBeNull();
});
