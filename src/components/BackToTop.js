import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUp } from '@phosphor-icons/react';

// After a few screens of a long grid (the Movies/Series ?view=all grids, a
// collection), a round arrow in the bottom right jumps back to the top, where
// the filters are. It also puts focus on the first control in targetRef, so a
// keyboard doesn't have to tab back up through the whole grid. Unmounted
// while hidden, so it's never a stray tab stop; on document.body, so no
// transformed ancestor can pin its position: fixed to itself.
export const BACK_TO_TOP_SCREENS = 3;

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function BackToTop({ targetRef, label = 'Back to top' }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * BACK_TO_TOP_SCREENS);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!shown) return null;

  function jump() {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    targetRef?.current?.querySelector(FOCUSABLE)?.focus({ preventScroll: true });
  }

  return createPortal(
    <button type="button" className="st-back-to-top" onClick={jump} aria-label={label} title={label}>
      <ArrowUp size={20} weight="bold" aria-hidden="true" />
    </button>,
    document.body,
  );
}
