import LoadingBar from './LoadingBar';
import { useEffect, useMemo, useRef, useState } from 'react';
import { readKept, writeKept } from '../utils/keptCache';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import useRowScroll from '../hooks/useRowScroll';
import TitleCard from './TitleCard';
import ErrorBoundary from './ErrorBoundary';
import { useWatchedKeys, withoutWatched } from '../utils/watchedTitles';

// One horizontally scrolling row. Built to be usable with any input:
//   - mouse: always-visible ‹ › buttons whenever there's more to scroll
//     (not hover-only, not swipe-only)
//   - keyboard: the buttons are focusable, and arrow keys move between
//     cards (components/KeyboardShortcuts.js), scrolling the row as needed
//   - touch/trackpad: native horizontal scroll still works
//
// Pass either `items` directly or a `load()` that resolves to items; a
// loader only runs once the row is near the viewport, so a page with 20
// rows doesn't fire 20 requests up front.
//
// Recommendation rows pass `hideWatched`: titles this profile has watched are
// left out (utils/watchedTitles.js) before `limit` cuts the list, so a Top 10
// still shows ten.
function TitleRowInner({
  title,
  subtitle,
  items: providedItems,
  load,
  ranked = false,
  eager = false,
  renderItem,
  action,
  minItems = 1,
  loading = false,
  hideWatched = false,
  limit,
  className = '',
  keepKey,
}) {
  // keepKey: the row as it was last visit paints at once (keptCache.js);
  // the loader still runs and replaces it.
  const [loadedItems, setItems] = useState(() => providedItems || readKept(keepKey) || null);
  const [state, setState] = useState(providedItems ? 'done' : 'idle');
  const sectionRef = useRef(null);
  const watched = useWatchedKeys(hideWatched);
  const items = useMemo(() => {
    if (!loadedItems) return loadedItems;
    const shown = hideWatched ? withoutWatched(loadedItems, watched) : loadedItems;
    return limit ? shown.slice(0, limit) : shown;
  }, [loadedItems, hideWatched, watched, limit]);
  const { ref: trackRef, canLeft, canRight, scrollBy } = useRowScroll(items);

  useEffect(() => {
    if (providedItems) {
      setItems(providedItems);
      setState('done');
    }
  }, [providedItems]);

  useEffect(() => {
    if (providedItems || !load || state !== 'idle') return undefined;
    const node = sectionRef.current;

    function start() {
      setState('loading');
      load()
        .then((result) => {
          const next = Array.isArray(result) ? result : [];
          setItems(next);
          setState('done');
          if (keepKey && next.length) writeKept(keepKey, next);
        })
        .catch(() => setState('error'));
    }

    if (eager || typeof window.IntersectionObserver !== 'function' || !node) {
      start();
      return undefined;
    }

    const observer = new window.IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        observer.disconnect();
        start();
      }
    }, { rootMargin: '600px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [providedItems, load, state, eager, keepKey]);

  if (state === 'error') return <RowProblem title={title} onRetry={() => setState('idle')} />;
  const showSkeleton = loading || !items || (state !== 'done' && !loadedItems) || (hideWatched && !watched);
  if (!showSkeleton && items.length < minItems) return null;

  return (
    <section className={`st-row${ranked ? ' st-row--ranked' : ''} ${className}`} ref={sectionRef} aria-label={title}>
      <div className="st-row-header">
        <div>
          <h2 className="st-row-title">{title}</h2>
          {subtitle && <p className="st-row-subtitle">{subtitle}</p>}
        </div>
        {action}
      </div>

      <div className="st-row-body">
        <button
          type="button"
          className="st-row-arrow st-row-arrow--left"
          onClick={() => scrollBy(-1)}
          disabled={!canLeft}
          aria-label={`Scroll ${title} left`}
        >
          <CaretLeft size={32} weight="bold" />
        </button>

        <div className={`st-row-track${canLeft ? ' fade-left' : ''}${canRight ? ' fade-right' : ''}`} ref={trackRef}>
          {showSkeleton
            ? <LoadingBar compact label={`Loading ${title}…`} />
            : items.map((item, index) => (
              <div className="st-row-cell" key={`${item.media_type || ''}:${item.id}:${index}`}>
                {renderItem
                  ? renderItem(item, index)
                  : <TitleCard item={item} priority={eager && index < 6} rank={ranked ? index + 1 : null} />}
              </div>
            ))}
        </div>

        <button
          type="button"
          className="st-row-arrow st-row-arrow--right"
          onClick={() => scrollBy(1)}
          disabled={!canRight}
          aria-label={`Scroll ${title} right`}
        >
          <CaretRight size={32} weight="bold" />
        </button>
      </div>
    </section>
  );
}

// A row whose data failed to load (or that crashed rendering) says so in
// place, with Retry, instead of taking the page down or silently vanishing.
function RowProblem({ title, onRetry }) {
  return (
    <section className="st-row st-row--problem" aria-label={title}>
      <div className="st-row-header"><h2 className="st-row-title">{title}</h2></div>
      <div className="st-row-problem">
        <span>Couldn’t load this row.</span>
        {onRetry && <button type="button" className="st-btn st-btn--ghost" onClick={onRetry}>Retry</button>}
      </div>
    </section>
  );
}

export default function TitleRow(props) {
  return (
    <ErrorBoundary resetKey={props.items} fallback={({ retry }) => <RowProblem title={props.title} onRetry={retry} />}>
      <TitleRowInner {...props} />
    </ErrorBoundary>
  );
}
