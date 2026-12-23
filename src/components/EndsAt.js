import { useEffect, useRef, useState } from 'react';
import { endsAtLabel } from '../utils/endsAt';

const TICK_MS = 15000;

// "Ends at 11:42 PM" (utils/endsAt.js). endTime(now) gives the end as a
// timestamp, or null to show nothing. It's asked again every 15 seconds, so
// the time keeps up with the clock and with the player; only a changed label
// re-renders.
export default function EndsAt({ endTime, className }) {
  const endTimeRef = useRef(endTime);
  endTimeRef.current = endTime;
  const [, setShown] = useState('');
  useEffect(() => {
    const timer = setInterval(() => setShown(endsAtLabel(endTimeRef.current(Date.now()))), TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const label = endsAtLabel(endTime(Date.now()));
  if (!label) return null;
  return <span className={className}>{label}</span>;
}
