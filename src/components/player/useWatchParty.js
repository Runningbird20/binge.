import { useCallback, useEffect, useRef, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../../utils/supabase';
import { RESUMABLE, SERVER_LABELS } from '../../utils/embedProviders';
import { formatClock } from '../../utils/playbackPositions';
import {
  CATCH_UP_SECONDS, PARTY_MIGRATION, SYNCED_SERVERS, commandPlayer, describeDrift, describePartyAction,
  detectLocalAction, isPartyId, joinPartyChannel, newMemberKey, newPartyId, partyControl, partyLink,
  partyMembers, planFollow, timekeeper,
} from '../../utils/watchParty';
import { shareLink } from '../../utils/shareLink';

const TICK_MS = 10000;
// A load's first seconds (starting, jumping to its start) aren't the viewer's doing.
const SETTLE_MS = 12000;
// How long a command applied here is expected back from the player.
const ECHO_MS = 4000;

const serverLabel = (id) => SERVER_LABELS[id]?.label || id;

// The player's watch party (utils/watchParty.js): joins the party in the link
// (`initialPartyId`) or one started here, sends what the viewer does in the
// player, and follows what the others do. usePlaybackMessages hands every
// reading to noteReading. `allowed`: whether this profile may watch the
// title (its maturity level); a party for a title above it is refused.
export default function useWatchParty({
  initialPartyId, allowed, profileName, item, mediaType, isTV, season, episode, setSeason, setEpisode,
  provider, loadKey, rankedServers, switchServer, iframeRef, playbackRef, pendingStartRef, setResumeNonce, bridged,
}) {
  const [partyId, setPartyId] = useState(() => (isPartyId(initialPartyId) ? initialPartyId : null));
  const [status, setStatus] = useState('off'); // off | joining | live | trouble | refused
  const [members, setMembers] = useState([]);
  const [notice, setNotice] = useState(null); // { text, catchUp?: seconds }
  const memberRef = useRef(null);
  if (!memberRef.current) memberRef.current = { key: newMemberKey(), joinedAt: Date.now() };
  const partyRef = useRef(null); // { send, leave } while joined
  const statusRef = useRef(status);
  statusRef.current = status;
  // Set once this player is where the party is: at once for the one who
  // starts it, after the first answer for someone joining.
  const syncedRef = useRef(false);
  const echoRef = useRef(null);
  const pendingPauseRef = useRef(false);
  const remoteEpisodeRef = useRef(null);
  const loadStartedRef = useRef(Date.now());
  const lastReadingAtRef = useRef(0);
  const control = partyControl(provider, bridged);
  const resumable = RESUMABLE.has(provider) || bridged;
  const available = new Set((rankedServers || []).map((server) => server.id));
  const switchTo = control ? null : SYNCED_SERVERS.find((id) => id !== provider && available.has(id)) || null;

  // Everything the channel's callbacks read, current every render.
  const latest = useRef({});
  latest.current = {
    control, resumable, provider, available, season, episode, isTV, members, iframeRef, playbackRef,
    pendingStartRef, setResumeNonce, setSeason, setEpisode, switchServer,
  };

  useEffect(() => { loadStartedRef.current = Date.now(); }, [loadKey]);

  const send = useCallback((payload) => {
    if (statusRef.current === 'live') partyRef.current?.send(payload);
  }, []);

  function expectEcho(kinds, time) {
    echoRef.current = { kinds, time, until: Date.now() + ECHO_MS };
  }

  // Load the party's second here: a reload at that second, where the server
  // can start at one.
  function reloadAt(time) {
    const now = latest.current;
    now.pendingStartRef.current = Math.max(0, Math.floor(time));
    now.setResumeNonce((value) => value + 1);
  }

  function goToEpisode(target) {
    const now = latest.current;
    remoteEpisodeRef.current = { season: target.season, episode: target.episode };
    now.pendingStartRef.current = Math.max(0, Math.floor(Number(target.time) || 0));
    pendingPauseRef.current = Boolean(target.paused);
    now.setSeason(target.season);
    now.setEpisode(target.episode);
  }

  function sameEpisode(action) {
    const now = latest.current;
    return !now.isTV || !action.season
      || (Number(action.season) === Number(now.season) && Number(action.episode) === Number(now.episode));
  }

  // Joining: go where the party is (its episode, its server if that one keeps
  // in step, its second), paused if it's paused.
  function catchUpTo(state) {
    const now = latest.current;
    syncedRef.current = true;
    expectEcho(['seek', 'play', 'pause'], state.time);
    let where = '';
    if (!sameEpisode(state)) {
      goToEpisode(state);
    } else if (!now.control && state.provider !== now.provider && SYNCED_SERVERS.includes(state.provider) && now.available.has(state.provider)) {
      now.switchServer(state.provider, { at: Math.max(1, state.time) });
      pendingPauseRef.current = Boolean(state.paused);
    } else if (now.resumable) {
      reloadAt(state.time);
      pendingPauseRef.current = Boolean(state.paused);
    } else {
      where = ` It's at ${formatClock(state.time)}${state.paused ? ', paused' : ''}; this server can't jump there for you.`;
    }
    setNotice({ text: `You joined ${state.by ? `${state.by}'s` : 'the'} watch party.${where}` });
  }

  function follow(action) {
    const now = latest.current;
    if (!sameEpisode(action)) {
      goToEpisode(action);
      setNotice({ text: describePartyAction({ ...action, kind: 'episode' }) });
      return;
    }
    const local = now.playbackRef.current;
    const plan = planFollow(action, local);
    if (now.control) {
      const frame = now.iframeRef.current;
      if (plan.seekTo != null) commandPlayer(frame, now.control, 'seek', plan.seekTo);
      if (plan.play) commandPlayer(frame, now.control, 'play');
      if (plan.pause) commandPlayer(frame, now.control, 'pause');
      if (plan.seekTo != null || plan.play || plan.pause) expectEcho(['seek', 'play', 'pause'], plan.seekTo ?? action.time);
      if (action.kind !== 'tick') setNotice({ text: describePartyAction(action) });
      return;
    }
    // Can't be moved: say what happened, with Catch up when it's far off.
    const far = Math.abs(plan.drift) > CATCH_UP_SECONDS && now.resumable;
    if (action.kind === 'tick') {
      if (far) setNotice((current) => current || { text: describeDrift(plan.drift), catchUp: action.time });
      return;
    }
    const tail = action.kind === 'pause' ? ' Pause yours too.' : '';
    setNotice({ text: `${describePartyAction(action)}${tail}`, catchUp: far || (action.kind === 'seek' && now.resumable) ? action.time : null });
  }

  function onAction(action) {
    if (!action || action.from === memberRef.current.key) return;
    const now = latest.current;
    const local = now.playbackRef.current;
    if (action.kind === 'hello') {
      // Someone joined: the timekeeper tells them where the party is.
      if (timekeeper(now.members, action.from) !== memberRef.current.key && now.members.length > 1) return;
      send({
        kind: 'state', to: action.from, time: local.time || 0, paused: !local.playing,
        season: now.season, episode: now.episode, provider: now.provider,
      });
      return;
    }
    if (action.kind === 'state') {
      if (action.to === memberRef.current.key && !syncedRef.current) catchUpTo(action);
      return;
    }
    if (action.kind === 'episode') {
      if (!sameEpisode(action)) {
        goToEpisode(action);
        setNotice({ text: describePartyAction(action) });
      }
      return;
    }
    if (['play', 'pause', 'seek', 'tick'].includes(action.kind)) follow(action);
  }
  const onActionRef = useRef(onAction);
  onActionRef.current = onAction;

  // Join (or leave) the channel.
  useEffect(() => {
    setMembers([]);
    if (!partyId) { setStatus('off'); return undefined; }
    if (!allowed) { setStatus('refused'); return undefined; }
    if (!isSupabaseConfigured || !supabase?.channel) { setStatus('trouble'); return undefined; }
    setStatus('joining');
    // Joining time decides who keeps time: whoever has been in the party longest.
    memberRef.current.joinedAt = Date.now();
    let warned = false;
    let answerTimer = null;
    const party = joinPartyChannel(supabase, partyId, {
      member: { ...memberRef.current, name: profileName || 'Someone' },
      onAction: (action) => onActionRef.current(action),
      onMembers: (state) => setMembers(partyMembers(state, memberRef.current.key)),
      onStatus: (channelStatus) => {
        if (channelStatus === 'SUBSCRIBED') {
          statusRef.current = 'live';
          setStatus('live');
          if (!syncedRef.current) {
            send({ kind: 'hello' });
            // Nobody there to answer (everyone left): carry on from here.
            clearTimeout(answerTimer);
            answerTimer = setTimeout(() => { syncedRef.current = true; }, 5000);
          }
        } else if (channelStatus === 'CHANNEL_ERROR' || channelStatus === 'TIMED_OUT') {
          setStatus('trouble');
          if (!warned) {
            warned = true;
            console.info(`Watch parties need the Supabase migration supabase/migrations/${PARTY_MIGRATION} (Realtime access for party channels).`);
          }
        }
      },
    });
    partyRef.current = party;
    return () => {
      clearTimeout(answerTimer);
      party.leave();
      partyRef.current = null;
    };
    // profileName is read once per join.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partyId, allowed, send]);

  // The address carries the party, so a reload rejoins it.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if ((url.searchParams.get('party') || null) === partyId) return;
    if (partyId) {
      url.searchParams.set('party', partyId);
      url.searchParams.set('play', '1');
    } else {
      url.searchParams.delete('party');
    }
    window.history.replaceState(window.history.state, '', url);
  }, [partyId]);

  // Closing the player leaves the party: the title popup underneath keeps the
  // address, and its Play mustn't rejoin. (A reload never gets here, so it rejoins.)
  useEffect(() => () => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (!url.searchParams.has('party')) return;
    url.searchParams.delete('party');
    window.history.replaceState(window.history.state, '', url);
  }, []);

  // Episode changes made here (pickers, Up Next, the server's own Next) go to
  // everyone; one that came from the party doesn't go back.
  const shownEpisodeRef = useRef(`${season}:${episode}`);
  useEffect(() => {
    const key = `${season}:${episode}`;
    if (shownEpisodeRef.current === key) return;
    shownEpisodeRef.current = key;
    const remote = remoteEpisodeRef.current;
    remoteEpisodeRef.current = null;
    if (!isTV || (remote && remote.season === season && remote.episode === episode)) return;
    send({ kind: 'episode', season, episode, time: 0, paused: false });
  }, [isTV, season, episode, send]);

  // The timekeeper sends where it is now and then, so players drift back.
  useEffect(() => {
    if (status !== 'live') return undefined;
    const timer = setInterval(() => {
      const now = latest.current;
      const local = now.playbackRef.current;
      if (now.members.length < 2 || !local.playing || timekeeper(now.members) !== memberRef.current.key) return;
      send({ kind: 'tick', time: local.time, paused: false, season: now.season, episode: now.episode });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [status, send]);

  // Every playback reading (usePlaybackMessages): what the viewer did goes to
  // the party; a player that should be paused (joining a paused party) is.
  const noteReading = useCallback((reading, before) => {
    if (statusRef.current !== 'live') return;
    const now = Date.now();
    const lastAt = lastReadingAtRef.current;
    lastReadingAtRef.current = now;
    const current = latest.current;
    if (pendingPauseRef.current && current.control && reading.state !== 'pause' && Number(reading.time) > 0) {
      pendingPauseRef.current = false;
      commandPlayer(current.iframeRef.current, current.control, 'pause');
      expectEcho(['pause'], reading.time);
      return;
    }
    const action = detectLocalAction(reading, { ...before, at: lastAt || now }, now, {
      settling: now - loadStartedRef.current < SETTLE_MS || !syncedRef.current,
      echo: echoRef.current,
    });
    if (!action) return;
    send({
      kind: action.kind,
      time: action.time,
      paused: action.kind === 'pause' || (action.kind === 'seek' && !before.playing),
      season: current.season,
      episode: current.episode,
    });
  }, [send]);

  const link = partyId && item?.id
    ? partyLink({ origin: window.location.origin, mediaType, itemId: item.id, season, episode, partyId })
    : null;

  const share = useCallback(async (url, { started = false } = {}) => {
    const preferSheet = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
    const result = await shareLink(url, item?.title || 'this', { preferSheet });
    if (result === 'copied') setNotice({ text: `${started ? 'Watch party started. ' : ''}Link copied: anyone signed in to binge. who has it can join.` });
    else if (result === 'failed') setNotice({ text: `Send this link to whoever's watching with you: ${url}` });
    else if (started) setNotice({ text: 'Watch party started.' });
  }, [item?.title]);

  const start = useCallback(() => {
    if (!item?.id) return;
    const id = newPartyId();
    syncedRef.current = true;
    setPartyId(id);
    share(partyLink({ origin: window.location.origin, mediaType, itemId: item.id, season, episode, partyId: id }), { started: true });
  }, [item?.id, mediaType, season, episode, share]);

  const leave = useCallback(() => {
    syncedRef.current = false;
    pendingPauseRef.current = false;
    setPartyId(null);
    setNotice(null);
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  // A server that keeps in step, picked by hand (so failover leaves it be),
  // from the same second.
  const moveToSyncedServer = useCallback(() => {
    if (switchTo) switchServer(switchTo, { manual: true });
  }, [switchTo, switchServer]);

  const catchUp = useCallback(() => {
    if (notice?.catchUp == null) return;
    expectEcho(['seek', 'play', 'pause'], notice.catchUp);
    reloadAt(notice.catchUp);
    setNotice(null);
    // reloadAt only reads refs and setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notice]);

  return {
    active: Boolean(partyId),
    status,
    members,
    control,
    serverLabel: serverLabel(provider),
    switchTo,
    switchToLabel: switchTo ? serverLabel(switchTo) : null,
    moveToSyncedServer,
    notice,
    dismissNotice,
    catchUp,
    start,
    leave,
    copyLink: () => link && share(link),
    noteReading,
    refused: status === 'refused',
  };
}
