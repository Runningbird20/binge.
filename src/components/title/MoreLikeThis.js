import LoadingBar from '../LoadingBar';
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchTmdbRecommendations } from '../../utils/tmdb';
import { resolveTmdbItems } from '../../utils/catalogLookup';
import { useWatchedKeys, withoutWatched } from '../../utils/watchedTitles';
import { maturityRestriction } from '../../utils/kidsMode';
import { useAuth } from '../../contexts/AuthContext';
import TitleCard from '../TitleCard';

// TMDB's recommendations for this title within the profile's maturity
// level, minus what the profile has watched.
export function MoreLikeThis({ mediaType, tmdbId }) {
  const location = useLocation();
  const kidsSafe = maturityRestriction(useAuth()?.activeProfile);
  const [loaded, setItems] = useState(null);
  const watched = useWatchedKeys();
  const items = useMemo(() => (loaded && watched ? withoutWatched(loaded, watched).slice(0, 12) : null), [loaded, watched]);

  useEffect(() => {
    setItems(null);
    if (!tmdbId) return undefined;
    let cancelled = false;
    fetchTmdbRecommendations(mediaType, tmdbId)
      .then((list) => resolveTmdbItems(list || [], mediaType, { kidsSafe }))
      .then((resolved) => { if (!cancelled) setItems(resolved.slice(0, 30)); })
      .catch(() => { if (!cancelled) setItems([]); });
    return () => { cancelled = true; };
  }, [mediaType, tmdbId, kidsSafe]);

  if (items && items.length === 0) return null;
  // Opening one swaps it in over the page the popup was opened from.
  const linkState = { backgroundLocation: location.state?.backgroundLocation || location };
  const replace = Boolean(location.state?.backgroundLocation);

  return (
    <section className="td-section" aria-label="More like this">
      <div className="td-section-head"><h3>More Like This</h3></div>
      <div className="td-more-grid">
        {!items && <div style={{ gridColumn: '1 / -1' }}><LoadingBar compact label="Loading similar titles…" /></div>}
        {items?.map((entry) => (
          <div className="st-grid-cell" key={entry.id}>
            <TitleCard item={entry} showMatch={false} linkState={linkState} replace={replace} preview={false} />
          </div>
        ))}
      </div>
    </section>
  );
}
