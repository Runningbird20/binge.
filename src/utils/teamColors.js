// Team colors for the score panel's stat bars: each team's own color, made to
// show on the dark panel and to tell the two teams apart.
//
// ESPN gives every team a primary and an alternate color. The primary is used
// when it shows on the panel (3:1 contrast, as for any graphic); a dark one
// (the Bills' or the Broncos' navy) gives way to the alternate when that shows
// (the Broncos' orange), else it's lightened until it does (the Bills' navy
// becomes a brighter blue). Two teams that come out alike (two reds) get the
// home team's other color, or failing that a neutral grey for the home team.

const HEX = /^#?([0-9a-f]{6})$/i;
// The stats card on the panel: #12151d under 4% white.
const PANEL = [0x1b, 0x1e, 0x26];
const MIN_CONTRAST = 3;
// Below this (redmean distance, 0–765) two colors read as the same.
const MIN_DISTANCE = 150;
const NEUTRAL = [0xc9, 0xce, 0xd8];

function rgbOf(value) {
  const match = HEX.exec(String(value || ''));
  return match ? [0, 2, 4].map((at) => parseInt(match[1].slice(at, at + 2), 16)) : null;
}

const hexOf = (rgb) => `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;

function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const shows = (rgb) => contrast(rgb, PANEL) >= MIN_CONTRAST;

// Mixed toward white just enough to show on the panel.
function lightened(rgb) {
  for (let t = 0.05; t < 1; t += 0.05) {
    const mixed = rgb.map((c) => c + (255 - c) * t);
    if (shows(mixed)) return mixed;
  }
  return [255, 255, 255];
}

export function colorDistance(a, b) {
  const mean = (a[0] + b[0]) / 2;
  const [dr, dg, db] = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  return Math.sqrt((2 + mean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - mean) / 256) * db * db);
}

// A team's colors that show on the panel, best first.
function choices(team) {
  const primary = rgbOf(team?.color);
  const alternate = rgbOf(team?.altColor);
  const list = [];
  if (primary && shows(primary)) list.push(primary);
  if (alternate && shows(alternate)) list.push(alternate);
  if (primary && !shows(primary)) list.push(lightened(primary));
  if (alternate && !shows(alternate)) list.push(lightened(alternate));
  return list;
}

// [away, home] as hex colors, or null when ESPN gave neither team a color.
export function statBarColors(away, home) {
  const awayChoices = choices(away);
  const homeChoices = choices(home);
  if (!awayChoices.length && !homeChoices.length) return null;
  const awayColor = awayChoices[0] || NEUTRAL;
  const homeColor = homeChoices.find((rgb) => colorDistance(rgb, awayColor) >= MIN_DISTANCE)
    || (colorDistance(NEUTRAL, awayColor) >= MIN_DISTANCE ? NEUTRAL : [255, 255, 255]);
  return [hexOf(awayColor), hexOf(homeColor)];
}
