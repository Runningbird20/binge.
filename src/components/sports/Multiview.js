import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowsOut, CaretUp, CornersOut, GridFour, X } from '@phosphor-icons/react';
import SlidingTabs from '../SlidingTabs';
import TitleRow from '../TitleRow';
import { providerLabel } from '../../utils/sportsProviders';
import { MULTIVIEW_MAX, getStatus } from './gameInfo';
import { CatIcon } from './CatIcon';
import { GameCard } from './GameCard';
import { useServerRotation } from './useServerRotation';

// The Focus layout's split: the main game's share of the width (less the
// gap), resized by dragging its corner (ResizeGrip). Kept on this device.
const SPLIT_KEY = 'binge.multiview.split';
const MIN_SPLIT = 0.35;
// Room for a side game's bar (name, Server, three buttons). Keep in step
// with --mv-side-min in sports.css.
const SIDE_MIN_PX = 220;
const VIDEO_ASPECT = 16 / 9;
const KEY_STEP = 0.02;

function readSplit() {
  try {
    const value = Number(window.localStorage.getItem(SPLIT_KEY));
    return value > 0 && value < 1 ? value : null;
  } catch {
    return null;
  }
}

function saveSplit(value) {
  try {
    if (value == null) window.localStorage.removeItem(SPLIT_KEY);
    else window.localStorage.setItem(SPLIT_KEY, String(value));
  } catch { /* private mode: the size just isn't kept */ }
}

// The width the two columns share, and the split's limits at that width.
function splitBounds(grid) {
  const style = window.getComputedStyle(grid);
  const gap = parseFloat(style.columnGap) || 0;
  const shared = Math.max(1, grid.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0) - gap);
  return { shared, min: MIN_SPLIT, max: Math.max(MIN_SPLIT, 1 - SIDE_MIN_PX / shared) };
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// The main game's bottom-right corner, at the end of its bar (nothing of
// ours goes on the video). Dragging it resizes the main game, keeping 16:9,
// so either direction works; the side games take the rest of the width and
// the gaps stay as they are. Every frame of the drag writes the split
// straight to the grid's --mv-focus (no re-render of the players); React
// takes the final value when the drag ends. Arrow keys resize too, and a
// double-click goes back to the default.
function ResizeGrip({ gridRef, split, maxSplit, onResizing, onChange }) {
  function startDrag(event) {
    const grid = gridRef.current;
    const tile = event.currentTarget.closest('.st-mv-tile');
    if (event.button !== 0 || !grid || !tile) return;
    event.preventDefault();
    const handle = event.currentTarget;
    // Capture keeps the drag when the pointer crosses a player's iframe.
    handle.setPointerCapture?.(event.pointerId);
    const { shared, min, max } = splitBounds(grid);
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = tile.getBoundingClientRect().width;
    let next = clamp(startWidth / shared, min, max);
    let frame = 0;
    onResizing(true);

    function move(moveEvent) {
      const across = moveEvent.clientX - startX;
      const down = (moveEvent.clientY - startY) * VIDEO_ASPECT;
      next = clamp((startWidth + (Math.abs(across) >= Math.abs(down) ? across : down)) / shared, min, max);
      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          grid.style.setProperty('--mv-focus', String(next));
        });
      }
    }
    function end() {
      window.cancelAnimationFrame(frame);
      grid.style.setProperty('--mv-focus', String(next));
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
      onResizing(false);
      onChange(next);
    }
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  function onKeyDown(event) {
    const grid = gridRef.current;
    if (!grid) return;
    const { min, max } = splitBounds(grid);
    const steps = { ArrowRight: KEY_STEP, ArrowUp: KEY_STEP, ArrowLeft: -KEY_STEP, ArrowDown: -KEY_STEP };
    let next = null;
    if (event.key in steps) next = split + steps[event.key];
    else if (event.key === 'Home') next = min;
    else if (event.key === 'End') next = max;
    if (next == null) return;
    event.preventDefault();
    onChange(clamp(next, min, max));
  }

  const percent = Math.round(Math.min(split, maxSplit) * 100);
  return (
    <div
      className="st-mv-grip"
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label="Resize the main game"
      aria-valuemin={Math.round(MIN_SPLIT * 100)}
      aria-valuemax={Math.round(maxSplit * 100)}
      aria-valuenow={percent}
      aria-valuetext={`Main game ${percent}% of the width`}
      title="Drag to resize the main game. Double-click to reset."
      onPointerDown={startDrag}
      onKeyDown={onKeyDown}
      onDoubleClick={() => onChange(null)}
    />
  );
}

function MultiviewTile({ stream, nowMs, focused, order, autoplay, onFocus, onRemove, grip = null }) {
  const status = getStatus(stream, nowMs);
  const {
    servers, serverIndex, retryNonce, embedUrl, resolving, blocked, failed,
    allFailed, allBlocked, advance, chooseServer, retryAll, onFrameLoad,
  } = useServerRotation(stream, status);
  // Only the first focused tile may autoplay with sound. The permission is
  // fixed when the iframe loads, so later focus changes just move the tile;
  // sound is switched inside each player (cross-origin — we can't mute it).
  const [allow] = useState(autoplay
    ? 'autoplay *; fullscreen *; picture-in-picture *; encrypted-media *'
    : 'fullscreen *; picture-in-picture *; encrypted-media *');
  const tileRef = useRef(null);
  // This game's servers, opened from the tile's Server button.
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef(null);
  useEffect(() => {
    if (!pickerOpen) return undefined;
    const close = (event) => {
      if (event.type === 'keydown' ? event.key === 'Escape' : !pickerRef.current?.contains(event.target)) setPickerOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close); };
  }, [pickerOpen]);

  return (
    <div className={`st-mv-tile${focused ? ' focused' : ''}`} style={{ order }} ref={tileRef}>
      <div className="st-mv-frame">
        {embedUrl ? (
          <iframe
            key={`${stream.id}-${serverIndex}-${retryNonce}`}
            src={embedUrl}
            title={stream.name}
            allowFullScreen
            allow={allow}
            referrerPolicy="no-referrer-when-downgrade"
            scrolling="no"
            onLoad={onFrameLoad}
            onError={advance}
          />
        ) : (
          <div className="st-sp-frame-empty">
            <span className="st-game-art-icon"><CatIcon category={stream.category} size={44} /></span>
            {resolving ? <p>Connecting…</p> : allFailed ? (
              <>
                <p>{allBlocked ? 'Blocked on this network.' : 'No server responded.'}</p>
                <button type="button" className="st-btn st-btn--ghost" onClick={retryAll}>Try again</button>
              </>
            ) : <p>Loading…</p>}
          </div>
        )}
      </div>
      <div className="st-mv-bar">
        <p className="st-mv-name" title={stream.name}>
          {status === 'live' && <span className="st-live-dot" aria-hidden="true" />}
          {stream.name}
        </p>
        <div className="st-mv-server" ref={pickerRef}>
          <button
            type="button"
            className="st-mv-server-btn"
            aria-expanded={pickerOpen}
            aria-label={`Server for ${stream.name}: ${servers[serverIndex] ? providerLabel(servers[serverIndex]) : 'none yet'}. Change server`}
            onClick={() => setPickerOpen((open) => !open)}
            disabled={!servers.length}
          >
            <span className="st-server-no">{servers.length ? serverIndex + 1 : '–'}</span>
            Server
            <CaretUp size={12} weight="bold" aria-hidden="true" />
          </button>
          {pickerOpen && (
            <div className="st-mv-server-list" role="group" aria-label={`Servers for ${stream.name}`}>
              {servers.map((provider, index) => {
                const down = blocked.has(index) ? 'blocked on your network' : failed.has(index) ? 'not responding' : '';
                return (
                  <button
                    key={`${provider.id}-${provider.source || ''}-${index}`}
                    type="button"
                    className={`st-server${index === serverIndex ? ' active' : ''}${down ? ' down' : ''}`}
                    aria-pressed={index === serverIndex}
                    onClick={() => { chooseServer(index); setPickerOpen(false); }}
                    title={down ? `${providerLabel(provider)}: ${down}` : providerLabel(provider)}
                  >
                    <span className="st-server-no">{index + 1}</span>
                    {providerLabel(provider)}
                    {down && <span className="sr-only">, {down}</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        {!focused && (
          <button type="button" className="st-mv-btn" onClick={onFocus} aria-label={`Make ${stream.name} the main game`} title="Make this the main game">
            <CornersOut size={16} weight="bold" />
          </button>
        )}
        <button type="button" className="st-mv-btn" onClick={() => tileRef.current?.requestFullscreen?.().catch(() => {})} aria-label={`Fullscreen ${stream.name}`} title="Fullscreen">
          <ArrowsOut size={16} weight="bold" />
        </button>
        <button type="button" className="st-mv-btn" onClick={onRemove} aria-label={`Remove ${stream.name} from Multiview`} title="Remove">
          <X size={16} weight="bold" />
        </button>
        {grip}
      </div>
    </div>
  );
}

export function Multiview({ games, nowMs, onBack, onRemove, onAdd, addable }) {
  const [focusId, setFocusId] = useState(games[0]?.id);
  const [layout, setLayout] = useState('focus');
  const [firstId] = useState(games[0]?.id);
  const focused = games.some((game) => game.id === focusId) ? focusId : games[0]?.id;
  const gridRef = useRef(null);
  const [split, setSplit] = useState(readSplit);
  const [resizing, setResizing] = useState(false);
  const [maxSplit, setMaxSplit] = useState(1);
  const defaultSplit = games.length === 2 ? 2 / 3 : 3 / 4;
  const changeSplit = (value) => { setSplit(value); saveSplit(value); };

  // The split's upper limit follows the grid's width (side games keep room
  // for their bar); the CSS caps the column the same way.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => setMaxSplit(splitBounds(grid).max);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="st-mv">
      <div className="st-sp-player-head">
        <button type="button" className="st-btn st-btn--ghost" onClick={onBack}>
          <ArrowLeft size={18} weight="bold" /> All games
        </button>
        <div className="st-sp-player-title">
          <h1>Multiview</h1>
          <span className="st-sp-player-league">{games.length} games</span>
        </div>
        <SlidingTabs className="st-tabs st-tabs--sm st-mv-layouts" role="radiogroup" aria-label="Layout">
          <button type="button" role="radio" aria-checked={layout === 'focus'} className={`st-tab${layout === 'focus' ? ' active' : ''}`} onClick={() => setLayout('focus')}>
            <CornersOut size={16} weight="bold" /> Focus
          </button>
          <button type="button" role="radio" aria-checked={layout === 'grid'} className={`st-tab${layout === 'grid' ? ' active' : ''}`} onClick={() => setLayout('grid')}>
            <GridFour size={16} weight="bold" /> Grid
          </button>
        </SlidingTabs>
      </div>

      <p className="st-mv-hint">
        Click <CornersOut size={13} weight="bold" aria-label="main game" /> to make a game the big one, and drag its bottom-right corner to resize it. Sound plays from the main game first; to switch,
        mute and unmute inside each player — browsers don’t let a site control another site’s player audio.
      </p>

      <div
        ref={gridRef}
        className={`st-mv-grid st-mv-grid--${layout} st-mv-grid--n${games.length}${resizing ? ' st-mv-grid--resizing' : ''}`}
        style={split != null ? { '--mv-focus': String(split) } : undefined}
      >
        {games.map((game, index) => (
          <MultiviewTile
            key={game.id}
            stream={game}
            nowMs={nowMs}
            focused={layout === 'focus' && game.id === focused}
            order={layout === 'focus' && game.id === focused ? -1 : index}
            autoplay={game.id === firstId}
            onFocus={() => { setFocusId(game.id); setLayout('focus'); }}
            onRemove={() => onRemove(game.id)}
            grip={layout === 'focus' && game.id === focused && games.length > 1 ? (
              <ResizeGrip
                gridRef={gridRef}
                split={split ?? defaultSplit}
                maxSplit={maxSplit}
                onResizing={setResizing}
                onChange={changeSplit}
              />
            ) : null}
          />
        ))}
      </div>

      {games.length < MULTIVIEW_MAX && addable.length > 0 && (
        <TitleRow
          className="st-row--wide"
          title="Add another game"
          items={addable}
          renderItem={(item) => (
            <GameCard stream={item} nowMs={nowMs} onSelect={() => onAdd(item.id)} />
          )}
        />
      )}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────
