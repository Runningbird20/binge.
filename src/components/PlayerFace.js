// A player's headshot (or a team's logo) in a circle, with initials when
// there's no picture or it fails to load. Shared by the fantasy roster and
// the game leaders in the live score panel.
import { useState } from 'react';

// A team's abbreviation as it is ("GG"); a name's first two initials.
export function initialsOf(name) {
  const words = String(name || '').split(/\s+/).filter(Boolean);
  if (words.length === 1 && words[0].length <= 4) return words[0].toUpperCase();
  return words.slice(0, 2).map((word) => word[0]).join('').toUpperCase();
}

export default function PlayerFace({ src, name, className }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={className} aria-hidden="true">
      {src && !failed
        ? <img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
        : initialsOf(name)}
    </span>
  );
}
