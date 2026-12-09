import { useEffect, useRef, useState } from 'react';
import { ArrowsClockwise, LinkSimple, SignOut, UsersThree, X } from '@phosphor-icons/react';
import { formatClock } from '../../utils/playbackPositions';
import { membersLabel } from '../../utils/watchParty';
import { NOTICE_SECONDS } from './PlayerOverlays';

// The watch party's controls (useWatchParty). Computer: a pill in the
// player's bar ("Watch together", or "Watch party · 3" with a short menu).
// Phone: a row of chips under the video. PartyNotice is the line under the
// video saying what the others did.

function statusLine(party) {
  if (party.status === 'joining') return 'Joining the party…';
  if (party.status === 'trouble') return "Can't reach the party right now.";
  return membersLabel(party.members);
}

const sentence = (text) => (/[.…!?]$/.test(text) ? text : `${text}.`);

// Whether play, pause and jumps keep in step on this server, said plainly.
function syncLine(party) {
  if (party.control) return 'Play, pause and jumps keep in step.';
  return `${party.serverLabel} can't be moved for you: you'll see what the others do.`;
}

export function WatchPartyMenu({ party }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    }
    // Escape closes the menu, not the player (capture, before usePlayerKeyboard).
    function onKey(event) {
      if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); }
    }
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [open]);
  useEffect(() => {
    if (!party.active) setOpen(false);
  }, [party.active]);

  if (party.refused) return null;
  if (!party.active) {
    return (
      <button type="button" className="player-pill" onClick={party.start} title="Start a watch party and copy its link">
        <UsersThree size={16} weight="bold" aria-hidden="true" /> <span className="player-pill-label">Watch together</span>
      </button>
    );
  }
  const count = Math.max(1, party.members.length);
  return (
    <div className="player-sleep" ref={wrapRef}>
      <button
        type="button"
        className="player-pill player-pill--on"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Watch party, ${count} watching`}
      >
        <UsersThree size={16} weight="bold" aria-hidden="true" /> <span className="player-pill-label">Watch party ·</span>{count}
      </button>
      {open && (
        <div className="player-sleep-menu player-party-menu" role="group" aria-label="Watch party">
          <p className="player-party-status">{statusLine(party)}</p>
          <p className="player-party-note">{syncLine(party)}</p>
          {party.switchTo && (
            <button type="button" className="player-sleep-option" onClick={() => { party.moveToSyncedServer(); setOpen(false); }}>
              <span className="player-sleep-check"><ArrowsClockwise size={16} weight="bold" aria-hidden="true" /></span>
              Switch to {party.switchToLabel}
            </button>
          )}
          <button type="button" className="player-sleep-option" onClick={() => { party.copyLink(); setOpen(false); }}>
            <span className="player-sleep-check"><LinkSimple size={16} weight="bold" aria-hidden="true" /></span>
            Copy the link
          </button>
          <button type="button" className="player-sleep-option" onClick={() => { party.leave(); setOpen(false); }}>
            <span className="player-sleep-check"><SignOut size={16} weight="bold" aria-hidden="true" /></span>
            Leave the party
          </button>
        </div>
      )}
    </div>
  );
}

export function WatchPartyRow({ party }) {
  if (party.refused) return null;
  return (
    <div className="mp-row">
      <span className="mp-row-label">Watch together</span>
      {party.active && <p className="mp-party-note">{sentence(statusLine(party))} {syncLine(party)}</p>}
      <div className="mp-chips" role="group" aria-label="Watch together">
        {!party.active && (
          <button type="button" className="mp-chip" onClick={party.start}>Start a watch party</button>
        )}
        {party.active && party.switchTo && (
          <button type="button" className="mp-chip" onClick={party.moveToSyncedServer}>Switch to {party.switchToLabel}</button>
        )}
        {party.active && <button type="button" className="mp-chip" onClick={party.copyLink}>Share the link</button>}
        {party.active && <button type="button" className="mp-chip" onClick={party.leave}>Leave</button>}
      </div>
    </div>
  );
}

// What the others did, with Catch up (a reload at their second) where this
// server can't be moved. Clears itself like the server notices, held while
// the pointer or focus is on it.
export function PartyNotice({ party }) {
  const { notice, dismissNotice, catchUp } = party;
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!notice || held) return undefined;
    const timer = setTimeout(dismissNotice, NOTICE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [notice, held, dismissNotice]);
  if (!notice) return null;
  return (
    <div
      className="st-failover"
      role="status"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <UsersThree size={16} weight="bold" aria-hidden="true" className="st-failover-icon" />
      <span>{notice.text}</span>
      {notice.catchUp != null && (
        <button type="button" onClick={catchUp}>
          Catch up to {formatClock(notice.catchUp)}
        </button>
      )}
      <button type="button" className="st-failover-dismiss" onClick={dismissNotice} aria-label="Dismiss">
        <X size={14} weight="bold" />
      </button>
    </div>
  );
}
