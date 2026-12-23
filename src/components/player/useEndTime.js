import { useEffect, useRef, useState } from 'react';
import { expectedRuntimeSeconds } from '../../utils/runtimeCheck';
import { playerEndTime } from '../../utils/endsAt';

// The player bar's "Ends at" for a movie (series have none): returns
// endTime(now) for EndsAt, or null while nothing is playing (the sleep timer
// stopped it, no stream). Kept here rather than in the bar, which remounts
// when fullscreen toggles: when the load began must outlive that.
export default function useEndTime({ isTV, tmdbId, loadKey, startAt, reports, playbackRef, stopped }) {
  const [runtimeSeconds, setRuntimeSeconds] = useState(null);
  useEffect(() => {
    setRuntimeSeconds(null);
    if (isTV || !tmdbId) return undefined;
    let cancelled = false;
    // The same (cached) TMDB request as the wrong-video check in useFailover.
    expectedRuntimeSeconds({ tmdbId, mediaType: 'movie' })
      .then((runtime) => { if (!cancelled) setRuntimeSeconds(runtime?.seconds || null); });
    return () => { cancelled = true; };
  }, [isTV, tmdbId]);

  const loadRef = useRef({ key: null, at: 0 });
  if (loadRef.current.key !== loadKey) loadRef.current = { key: loadKey, at: Date.now() };
  const loadedAt = loadRef.current.at;

  if (isTV || stopped) return null;
  return (now) => playerEndTime({ now, runtimeSeconds, startAt, loadedAt, reports, playback: playbackRef.current });
}
