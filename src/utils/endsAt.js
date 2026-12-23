// "Ends at 11:42 PM": when a movie would finish if started (or resumed) now.
// Shown beside a movie's runtime in the title popup and in the player's bar.

const CLOCK = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });

// The label for an end time (a timestamp), to the nearest minute in the
// viewer's own clock style; '' when there's no end time.
export function endsAtLabel(endMs) {
  if (!Number.isFinite(endMs)) return '';
  return `Ends at ${CLOCK.format(new Date(Math.round(endMs / 60000) * 60000))}`;
}

// When a title shown in the popup would end, started now: secondsLeft is what
// the Resume button counts down from (a saved position), else the runtime.
export function popupEndTime({ now, secondsLeft, runtimeMinutes }) {
  const left = secondsLeft > 0 ? secondsLeft : (runtimeMinutes > 0 ? runtimeMinutes * 60 : null);
  return left ? now + left * 1000 : null;
}

// When the movie in the player will end.
// - A server that reports playback (reports): its own length and position,
//   counted from now, so the time moves later while it's paused or buffering.
//   Until its first reading it hasn't started, so the runtime from now.
// - A server that reports nothing: the runtime, counted from when this load
//   began (loadedAt), less the second it started at (startAt; 0 for servers
//   that can't start part-way).
// null once the video has ended, or when the length isn't known.
export function playerEndTime({ now, runtimeSeconds, startAt = 0, loadedAt, reports, playback }) {
  if (reports && playback?.ended) return null;
  if (reports && playback?.duration > 60) {
    return now + Math.max(0, playback.duration - (playback.time || 0)) * 1000;
  }
  if (!(runtimeSeconds > 0)) return null;
  const left = Math.max(0, runtimeSeconds - (startAt > 0 ? startAt : 0));
  return (reports ? now : loadedAt || now) + left * 1000;
}
