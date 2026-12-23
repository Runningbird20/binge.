import { useEffect, useRef } from 'react';

// The deadline and visual progress share one clock, so pausing the carousel
// freezes the ring at exactly the time remaining before the next slide.
export default function useCarouselCountdown({ cycleKey, duration, paused, enabled, onAdvance }) {
  const progressRef = useRef(null);
  const elapsedRef = useRef(0);
  const completedRef = useRef(false);
  const configRef = useRef(null);
  const advanceRef = useRef(onAdvance);

  useEffect(() => {
    advanceRef.current = onAdvance;
  }, [onAdvance]);

  useEffect(() => {
    const previous = configRef.current;
    if (!previous || previous.cycleKey !== cycleKey || previous.duration !== duration || previous.enabled !== enabled) {
      elapsedRef.current = 0;
      completedRef.current = false;
    }
    configRef.current = { cycleKey, duration, enabled };

    const total = Math.max(0, duration);
    const writeProgress = (elapsed) => {
      const progress = enabled ? (total ? Math.min(1, elapsed / total) : 1) : 0;
      progressRef.current?.style.setProperty('--carousel-progress', String(progress));
    };
    writeProgress(elapsedRef.current);
    if (!enabled || paused || completedRef.current) return undefined;

    const elapsedBefore = elapsedRef.current;
    const startedAt = performance.now();
    const elapsedNow = () => Math.min(total, elapsedBefore + performance.now() - startedAt);
    let frame;
    const draw = () => {
      writeProgress(elapsedNow());
      frame = requestAnimationFrame(draw);
    };
    const timer = setTimeout(() => {
      completedRef.current = true;
      elapsedRef.current = total;
      cancelAnimationFrame(frame);
      writeProgress(total);
      advanceRef.current();
    }, Math.max(0, total - elapsedBefore));
    frame = requestAnimationFrame(draw);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      if (!completedRef.current) elapsedRef.current = elapsedNow();
    };
  }, [cycleKey, duration, paused, enabled]);

  return progressRef;
}
