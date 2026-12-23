import { endsAtLabel, playerEndTime, popupEndTime } from './endsAt';

// Local times, so the tests pass in any time zone.
const NINE_PM = new Date(2026, 11, 22, 21, 0, 0).getTime();
const at = (hours, minutes, seconds = 0) => new Date(2026, 11, 22, hours, minutes, seconds).getTime();

describe('endsAtLabel', () => {
  it('names the end time to the nearest minute', () => {
    expect(endsAtLabel(at(23, 42, 10))).toMatch(/^Ends at 11:42\sPM$/);
    expect(endsAtLabel(at(23, 42, 40))).toMatch(/^Ends at 11:43\sPM$/);
  });

  it('is empty without an end time', () => {
    expect(endsAtLabel(null)).toBe('');
    expect(endsAtLabel(NaN)).toBe('');
  });
});

describe('popupEndTime', () => {
  it('counts the runtime from now', () => {
    expect(popupEndTime({ now: NINE_PM, runtimeMinutes: 138 })).toBe(at(23, 18));
  });

  it('counts what is left of a saved position instead', () => {
    expect(popupEndTime({ now: NINE_PM, secondsLeft: 42 * 60, runtimeMinutes: 138 })).toBe(at(21, 42));
  });

  it('has nothing to go on without either', () => {
    expect(popupEndTime({ now: NINE_PM })).toBeNull();
    expect(popupEndTime({ now: NINE_PM, secondsLeft: 0, runtimeMinutes: 0 })).toBeNull();
  });
});

describe('playerEndTime', () => {
  const base = { now: NINE_PM, runtimeSeconds: 120 * 60, loadedAt: at(20, 30) };

  it('follows a reporting server from now, its length less its position', () => {
    const playback = { time: 30 * 60, duration: 118 * 60 };
    expect(playerEndTime({ ...base, reports: true, playback })).toBe(at(22, 28));
  });

  it('moves the end later while a reporting server is paused', () => {
    const playback = { time: 30 * 60, duration: 118 * 60, playing: false };
    expect(playerEndTime({ ...base, now: at(21, 10), reports: true, playback })).toBe(at(22, 38));
  });

  it('uses the runtime from now until a reporting server has said anything', () => {
    const playback = { time: 0, duration: 0 };
    expect(playerEndTime({ ...base, reports: true, startAt: 600, playback })).toBe(at(22, 50));
  });

  it('counts a silent server from when its load began, less the second it started at', () => {
    expect(playerEndTime({ ...base, reports: false, startAt: 600 })).toBe(at(22, 20));
    expect(playerEndTime({ ...base, reports: false })).toBe(at(22, 30));
  });

  it('ignores readings from a server that does not report', () => {
    const playback = { time: 30 * 60, duration: 118 * 60 };
    expect(playerEndTime({ ...base, reports: false, playback })).toBe(at(22, 30));
  });

  it('shows nothing once the video has ended or when the length is unknown', () => {
    expect(playerEndTime({ ...base, reports: true, playback: { time: 7000, duration: 7080, ended: true } })).toBeNull();
    expect(playerEndTime({ now: NINE_PM, reports: false, loadedAt: NINE_PM })).toBeNull();
  });

  it('does not take a short pre-roll for the movie', () => {
    const playback = { time: 5, duration: 30 };
    expect(playerEndTime({ ...base, reports: true, playback })).toBe(at(23, 0));
  });
});
