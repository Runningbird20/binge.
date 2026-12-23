import { BookmarkSimple, Check, Eye } from '@phosphor-icons/react';

// The My List status as a symbol: a bookmark for Plan to Watch, an eye for
// Watching, the green check for Watched. Used by the title popup's status pill
// and the "Browse all" grid's corner control, so the two always match.
const ICONS = { plan_to_watch: BookmarkSimple, watching: Eye, watched: Check };

export default function StatusIcon({ status, size = 18 }) {
  const Icon = ICONS[status] || Check;
  return <Icon className={`status-icon status-icon--${ICONS[status] ? status : 'watched'}`} size={size} weight="bold" aria-hidden="true" />;
}
