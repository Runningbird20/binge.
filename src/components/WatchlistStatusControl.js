import { useEffect, useRef } from 'react';
import { Plus } from '@phosphor-icons/react';
import ThemedSelect from './ThemedSelect';
import StatusIcon from './StatusIcon';
import { STATUS_LABELS, getStatusOptions } from '../utils/watchlistStatus';

// Compact status control meant to sit on a poster tile / media card itself —
// a bare "+" button when the item isn't saved yet, or, once it is, its status
// symbol (StatusIcon, as on the title popup), which opens the status menu, so
// status can be changed without navigating to the watchlist page. Choosing
// the status it already has takes it off the list (onRemove), and the "+"
// comes back, with focus on it. controlLabel / tooltip replace the words where
// the title isn't on My List (a rated title on Profile counts as Watched).
// Used on the Movies/Series grid (GridTitleTile) and Profile's three tabs.
export default function WatchlistStatusControl({
  mediaType,
  status,
  onAdd,
  onChange,
  onRemove,
  adding = false,
  disabled = false,
  className,
  title = '',
  controlLabel = '',
  tooltip = '',
}) {
  const addRef = useRef(null);
  const removedRef = useRef(false);

  useEffect(() => {
    if (status || !removedRef.current) return;
    removedRef.current = false;
    addRef.current?.focus();
  }, [status]);

  // className, when passed, fully replaces (not appends to) the default
  // variant class — stacking both let each context's CSS bleed into the
  // other (e.g. the modal's light-pill background colliding with the poster
  // tile's dark-pill text color, leaving the label invisible until :hover
  // happened to flip the background).
  if (!status) {
    return (
      <button
        ref={addRef}
        type="button"
        className={className || 'watchlist-status-add'}
        onClick={onAdd}
        disabled={adding}
        title="Add to My List"
        aria-label={title ? `Add ${title} to My List` : 'Add to My List'}
      >
        {/* SVG plus (not a "+" text glyph) so it's geometrically centered in
            the round button regardless of the font's plus-sign metrics. */}
        {adding ? '…' : <Plus size={15} weight="bold" />}
      </button>
    );
  }

  const statusLabel = STATUS_LABELS[status] || status;
  function choose(next) {
    if (next !== status) {
      onChange(next);
    } else if (onRemove) {
      removedRef.current = true;
      onRemove();
    }
  }

  return (
    <ThemedSelect
      className={className || 'watchlist-status-select'}
      value={status}
      aria-label={controlLabel || `My List status${title ? ` for ${title}` : ''}: ${statusLabel}`}
      title={tooltip || (onRemove ? `My List: ${statusLabel} (choose it again to remove)` : `My List: ${statusLabel}`)}
      disabled={disabled}
      trigger={<StatusIcon status={status} />}
      options={getStatusOptions(mediaType).map((value) => ({ value, label: STATUS_LABELS[value] }))}
      onChange={(event) => choose(event.target.value)}
    />
  );
}
