// Watch parties: the player's "Watch together". Everyone watching one title
// together shares a private Supabase Realtime channel, party:{id}. Play, pause,
// jumps and episode changes are broadcast on it, and presence says who's
// there. Nothing is stored: the id in the link is the invitation, and any
// signed-in binge. user who has it can join (migration PARTY_MIGRATION lets
// signed-in users use party channels; nobody else can). Anyone in the party
// can pause, play or jump for everyone.
//
// The website can only move a player that takes commands: VidRift and CineSrc
// (their documented postMessage commands) and, inside the phone apps, every
// server (the frame bridge). Elsewhere it reads what the player does and
// says what the others did, with Catch up (a reload at their second) where
// the server can start at a second, and an offer to switch to a server that
// keeps in step.
import { sendToFrame } from './frameBridge';
import { formatClock } from './playbackPositions';

export const PARTY_MIGRATION = '20261208120000_watch_parties.sql';

// Servers the party can drive by message, best first.
export const SYNCED_SERVERS = ['vidrift', 'cinesrc'];

// A jump smaller than this isn't one (timeupdates arrive a second or more apart).
export const SEEK_SECONDS = 5;
// How far off a player the party can move may drift before it's moved: after
// someone's play/pause/jump, and on the timekeeper's regular tick.
export const FOLLOW_SECONDS = 2;
export const TICK_FOLLOW_SECONDS = 4;
// A player that can't be moved gets Catch up once it's this far off.
export const CATCH_UP_SECONDS = 20;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function isPartyId(value) {
  return UUID.test(String(value || ''));
}

export function newPartyId() {
  const cryptoApi = typeof window !== 'undefined' ? window.crypto : null;
  if (cryptoApi?.randomUUID) return cryptoApi.randomUUID();
  const bytes = new Uint8Array(16);
  if (cryptoApi?.getRandomValues) cryptoApi.getRandomValues(bytes);
  else for (let i = 0; i < 16; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

// One per open player, so two tabs (or two devices) of one profile are two members.
export function newMemberKey() {
  return newPartyId().slice(0, 13);
}

// The address that opens this title's player in the party.
export function partyLink({ origin, mediaType, itemId, season, episode, partyId }) {
  const url = new URL(`/${mediaType === 'tv_show' ? 'tv-show' : 'movie'}/${itemId}`, origin);
  url.searchParams.set('play', '1');
  if (mediaType === 'tv_show') {
    url.searchParams.set('season', String(season || 1));
    url.searchParams.set('episode', String(episode || 1));
  }
  url.searchParams.set('party', partyId);
  return url.toString();
}

// The party in the address, when the address is this title's (`/movie/{id}`
// or `/tv-show/{id}`): a party link names one title, and the player can be
// opened over another page whose address has nothing to do with it.
export function partyFromAddress(location, mediaType, itemId) {
  if (!location || !itemId) return null;
  const path = `/${mediaType === 'tv_show' ? 'tv-show' : 'movie'}/${itemId}`;
  if (location.pathname.replace(/\/+$/, '') !== path) return null;
  const id = new URLSearchParams(location.search).get('party');
  return isPartyId(id) ? id : null;
}

// How the party can move this player: 'vidrift' / 'cinesrc' by message,
// 'bridge' in the phone apps (any server), or null (it can only be told).
export function partyControl(provider, bridged) {
  if (bridged) return 'bridge';
  return SYNCED_SERVERS.includes(provider) ? provider : null;
}

// Play, pause or seek (`time`, seconds) the player. False when it can't be moved.
export function commandPlayer(iframe, control, action, time) {
  const frame = iframe?.contentWindow;
  if (!frame || !control) return false;
  if (control === 'bridge') {
    sendToFrame(iframe, action === 'seek' ? { cmd: 'seek', t: time } : { cmd: action });
    return true;
  }
  try {
    if (control === 'vidrift') {
      frame.postMessage(action === 'seek' ? { type: 'vidrift:resume', currentTime: time } : { type: `vidrift:${action}` }, 'https://embed.vidrift.net');
      return true;
    }
    if (control === 'cinesrc') {
      frame.postMessage({ type: 'cinesrc:command', command: action, args: action === 'seek' ? [time] : [] }, 'https://cinesrc.st');
      return true;
    }
  } catch {
    // The frame is reloading; the party's next change moves it.
  }
  return false;
}

// What the viewer just did in the player, from one playback reading
// (utils/playbackMessages) and the state before it ({ time, playing, at }:
// at is when that was read): { kind: 'play' | 'pause' | 'seek', time } or
// null. Nothing counts while a load settles (`settling`: the player starting
// and jumping to its start), nor what `echo` expects ({ kinds, time, until }:
// a party command applied here, which the player then reports).
export function detectLocalAction(reading, before, now, { settling = false, echo = null } = {}) {
  if (!reading || settling) return null;
  const read = Number(reading.time);
  const hasTime = Number.isFinite(read) && read > 0;
  const time = hasTime ? read : before.time;
  let action = null;
  if (reading.state === 'pause' && before.playing) action = { kind: 'pause', time };
  else if (reading.state === 'play' && !before.playing && before.time > 0) action = { kind: 'play', time };
  else if (hasTime && before.time > 0) {
    const elapsed = before.playing ? Math.max(0, (now - before.at) / 1000) : 0;
    if (read > before.time + elapsed + SEEK_SECONDS || read < before.time - SEEK_SECONDS) action = { kind: 'seek', time: read };
  }
  if (!action) return null;
  if (echo && now < echo.until && echo.kinds.includes(action.kind)
    && (action.kind !== 'seek' || Math.abs(action.time - echo.time) < SEEK_SECONDS)) return null;
  return action;
}

// What a player the party can move should do after someone else's change
// (`remote`: { kind, time, paused }), given its own state ({ time, playing }).
export function planFollow(remote, local) {
  const target = Math.max(0, Number(remote.time) || 0);
  const drift = (Number(local.time) || 0) - target;
  const tolerance = remote.kind === 'tick' ? TICK_FOLLOW_SECONDS : FOLLOW_SECONDS;
  return {
    seekTo: Math.abs(drift) > tolerance ? target : null,
    play: !remote.paused && !local.playing,
    pause: Boolean(remote.paused) && Boolean(local.playing),
    drift,
  };
}

// The line under the video for someone else's change.
export function describePartyAction(action) {
  const who = action.by || 'Someone';
  if (action.kind === 'pause') return `${who} paused at ${formatClock(action.time)}.`;
  if (action.kind === 'play') return `${who} pressed play${action.time > 0 ? ` at ${formatClock(action.time)}` : ''}.`;
  if (action.kind === 'seek') return `${who} jumped to ${formatClock(action.time)}.`;
  if (action.kind === 'episode') return `${who} started Season ${action.season}, Episode ${action.episode}.`;
  return null;
}

// "4 min behind the party", "40 s ahead of the party".
export function describeDrift(drift) {
  const seconds = Math.round(Math.abs(drift));
  const amount = seconds >= 90 ? `${Math.round(seconds / 60)} min` : `${seconds} s`;
  return `You're ${amount} ${drift < 0 ? 'behind' : 'ahead of'} the party.`;
}

// Presence → the members, longest there first: [{ key, name, joinedAt, me }].
export function partyMembers(presenceState, myKey) {
  return Object.entries(presenceState || {})
    .map(([key, metas]) => {
      const meta = (Array.isArray(metas) ? metas : [])[0] || {};
      return { key, name: String(meta.name || 'Someone').slice(0, 40), joinedAt: Number(meta.joinedAt) || 0, me: key === myKey };
    })
    .sort((a, b) => a.joinedAt - b.joinedAt || a.key.localeCompare(b.key));
}

// The member who keeps time (answers newcomers, sends the drift ticks): the
// one there longest, leaving out `except` (a newcomer asking).
export function timekeeper(members, except = null) {
  return members.find((member) => member.key !== except)?.key || null;
}

// "Just you so far", "You and Sam", "You, Sam and Alex".
export function membersLabel(members) {
  const others = members.filter((member) => !member.me).map((member) => member.name);
  if (!others.length) return 'Just you so far';
  const names = ['You', ...others];
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

// Hands the link on: the share sheet on phones, else the clipboard.
// 'shared' | 'copied' | 'failed' | 'cancelled' (the sheet was closed).
export async function shareLink(url, title, { preferSheet = false } = {}) {
  if (preferSheet && typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: `Watch ${title} together`, url });
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return 'copied';
  } catch {
    return 'failed';
  }
}

// A party link opened while signed out (ProtectedRoute) is kept through
// sign-in and the profile picker, for an hour at most, then opened
// (AuthContext's switchProfile) instead of Home.
const RETURN_KEY = 'binge:partyLink';

export function rememberPartyLink(path) {
  try {
    window.sessionStorage.setItem(RETURN_KEY, JSON.stringify({ path, at: Date.now() }));
  } catch {
    // Storage blocked: the guest opens the link again after signing in.
  }
}

export function takePartyLink() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(RETURN_KEY));
    window.sessionStorage.removeItem(RETURN_KEY);
    const path = saved?.path;
    if (typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && Date.now() - saved.at < 3600000) return path;
  } catch {
    // Nothing kept.
  }
  return null;
}

// Joins the party's channel. `member`: { key, name, joinedAt }. onAction gets
// every broadcast from the others; onMembers the presence state; onStatus the
// channel's status ('SUBSCRIBED' when live). Returns { send, leave }.
export function joinPartyChannel(client, partyId, { member, onAction, onMembers, onStatus }) {
  const channel = client.channel(`party:${partyId}`, {
    config: { private: true, broadcast: { self: false }, presence: { key: member.key } },
  });
  channel
    .on('broadcast', { event: 'action' }, ({ payload }) => onAction(payload))
    .on('presence', { event: 'sync' }, () => onMembers(channel.presenceState()))
    .subscribe((status, error) => {
      if (status === 'SUBSCRIBED') channel.track({ name: member.name, joinedAt: member.joinedAt });
      onStatus(status, error);
    });
  return {
    send: (payload) => channel.send({ type: 'broadcast', event: 'action', payload: { ...payload, from: member.key, by: member.name } })
      .catch(() => {}),
    leave: () => client.removeChannel(channel),
  };
}
