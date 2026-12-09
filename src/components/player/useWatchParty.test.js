import { act, renderHook } from '@testing-library/react';
import useWatchParty from './useWatchParty';
import { supabase } from '../../utils/supabase';

// A stand-in for Supabase Realtime: every channel on a topic hears the
// others' broadcasts (not its own) and shares one presence state. Delivery is
// a microtask later, as the real thing is never synchronous.
jest.mock('../../utils/supabase', () => {
  const bus = { channels: [], presence: {} };
  const later = (fn) => Promise.resolve().then(fn);
  const client = {
    bus,
    channel(topic, options) {
      const channel = {
        topic,
        key: options.config.presence.key,
        handlers: {},
        status: null,
        on(type, filter, handler) { channel.handlers[`${type}:${filter.event}`] = handler; return channel; },
        subscribe(callback) { channel.status = callback; return channel; },
        track(meta) {
          bus.presence[topic] = { ...(bus.presence[topic] || {}), [channel.key]: [meta] };
          bus.channels.filter((other) => other.topic === topic)
            .forEach((other) => later(() => other.handlers['presence:sync']?.()));
        },
        presenceState: () => bus.presence[topic] || {},
        send({ payload }) {
          bus.channels.filter((other) => other.topic === topic && other !== channel)
            .forEach((other) => later(() => other.handlers['broadcast:action']?.({ payload })));
          return Promise.resolve('ok');
        },
      };
      bus.channels.push(channel);
      return channel;
    },
    removeChannel(channel) {
      bus.channels = bus.channels.filter((other) => other !== channel);
      const { [channel.key]: gone, ...rest } = bus.presence[channel.topic] || {};
      bus.presence[channel.topic] = rest;
    },
  };
  return { isSupabaseConfigured: true, supabase: client };
});

function fakeIframe() {
  const posts = [];
  return { posts, current: { contentWindow: { postMessage: (message) => posts.push(message) } } };
}

function player({ provider = 'vidrift', time = 0, playing = false, initialPartyId = null, allowed = true, servers, mediaType = 'movie' } = {}) {
  const iframe = fakeIframe();
  const calls = { nonce: 0, switched: [], episodes: [] };
  const props = {
    initialPartyId,
    allowed,
    profileName: initialPartyId ? 'Sam' : 'Robin',
    item: { id: 42, title: 'The Film' },
    mediaType,
    isTV: mediaType === 'tv_show',
    season: 1,
    episode: 1,
    setSeason: (value) => calls.episodes.push({ season: value }),
    setEpisode: (value) => calls.episodes.push({ episode: value }),
    provider,
    loadKey: `${provider}|42`,
    rankedServers: (servers || [provider]).map((id) => ({ id })),
    switchServer: (id, options) => calls.switched.push({ id, ...options }),
    iframeRef: { current: iframe.current },
    playbackRef: { current: { time, playing, duration: 6000 } },
    pendingStartRef: { current: null },
    setResumeNonce: () => { calls.nonce += 1; },
    bridged: false,
  };
  const { result, rerender, unmount } = renderHook(() => useWatchParty(props));
  return { result, rerender, unmount, props, iframe, calls };
}

const flush = () => act(async () => { await Promise.resolve(); await Promise.resolve(); await Promise.resolve(); });

async function connect(member) {
  const channel = supabase.bus.channels[supabase.bus.channels.length - 1];
  await act(async () => { channel.status('SUBSCRIBED'); });
  await flush();
  return channel;
}

// Two players in one party: Robin starts it on VidRift at 10:00, then Sam's
// player opens the link.
async function hostAndGuest(guestOptions = {}, hostOptions = {}) {
  const host = player({ time: 600, playing: true, ...hostOptions });
  act(() => { host.result.current.start(); });
  const hostChannel = await connect();
  const partyId = hostChannel.topic.replace('party:', '');
  jest.setSystemTime(Date.now() + 60000); // Sam opens it a minute later
  const guest = player({ initialPartyId: partyId, mediaType: hostOptions.mediaType, ...guestOptions });
  await connect();
  await flush();
  return { host, guest, partyId };
}

beforeEach(() => {
  supabase.bus.channels = [];
  supabase.bus.presence = {};
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-12-08T20:00:00Z'));
});

afterEach(() => {
  jest.useRealTimers();
});

test('starting a party joins its channel and puts it in the address', async () => {
  const host = player({ time: 600, playing: true });
  expect(host.result.current.active).toBe(false);
  act(() => { host.result.current.start(); });
  await connect();
  expect(host.result.current.status).toBe('live');
  expect(host.result.current.members.map((member) => member.name)).toEqual(['Robin']);
  expect(new URL(window.location.href).searchParams.get('party')).toMatch(/^[0-9a-f-]{36}$/);
  host.unmount();
  expect(new URL(window.location.href).searchParams.get('party')).toBeNull();
});

test('someone opening the link starts where the party is', async () => {
  const { host, guest } = await hostAndGuest();
  expect(guest.result.current.status).toBe('live');
  expect(guest.props.pendingStartRef.current).toBe(600);
  expect(guest.calls.nonce).toBe(1);
  expect(guest.result.current.notice.text).toBe("You joined Robin's watch party.");
  expect(host.result.current.members.map((member) => member.name)).toEqual(['Robin', 'Sam']);
});

test('a pause on one player pauses the other at the same second, and the echo goes nowhere', async () => {
  const { host, guest } = await hostAndGuest();
  guest.props.playbackRef.current = { time: 604, playing: true, duration: 6000 };
  jest.setSystemTime(Date.now() + 15000); // past the loads' first seconds

  act(() => { host.result.current.noteReading({ state: 'pause', time: 610 }, { time: 609, playing: true }); });
  await flush();
  expect(guest.iframe.posts).toEqual([
    { type: 'vidrift:resume', currentTime: 610 },
    { type: 'vidrift:pause' },
  ]);
  expect(guest.result.current.notice.text).toBe('Robin paused at 10:10.');

  // Sam's player reports the pause it was told to make: not sent back.
  act(() => { guest.result.current.noteReading({ state: 'pause', time: 610 }, { time: 604, playing: true }); });
  await flush();
  expect(host.iframe.posts).toEqual([]);
});

test('the one there longest keeps everyone in step every 10 seconds', async () => {
  const { host, guest } = await hostAndGuest();
  guest.props.playbackRef.current = { time: 640, playing: true, duration: 6000 };
  host.props.playbackRef.current = { time: 650, playing: true, duration: 6000 };
  await act(async () => { jest.advanceTimersByTime(10000); });
  await flush();
  expect(guest.iframe.posts).toEqual([{ type: 'vidrift:resume', currentTime: 650 }]);
  // Sam isn't the timekeeper, so Robin's player is never moved by Sam's ticks.
  expect(host.iframe.posts).toEqual([]);
});

test('another episode on one player moves everyone to it', async () => {
  const { host, guest } = await hostAndGuest({}, { mediaType: 'tv_show' });
  guest.calls.episodes = [];
  host.props.episode = 2;
  host.rerender();
  await flush();
  expect(guest.calls.episodes).toEqual([{ season: 1 }, { episode: 2 }]);
  expect(guest.props.pendingStartRef.current).toBe(0);
  expect(guest.result.current.notice.text).toBe('Robin started Season 1, Episode 2.');
});

test("a server that can't be moved is told what happened, with Catch up", async () => {
  const { host, guest } = await hostAndGuest({ provider: 'vidlink', servers: ['vidlink'] });
  expect(guest.result.current.control).toBeNull();
  guest.props.playbackRef.current = { time: 300, playing: true, duration: 6000 };
  jest.setSystemTime(Date.now() + 15000);

  act(() => { host.result.current.noteReading({ time: 1500 }, { time: 610, playing: true }); });
  await flush();
  expect(guest.result.current.notice).toEqual({ text: 'Robin jumped to 25:00.', catchUp: 1500 });

  act(() => { guest.result.current.catchUp(); });
  expect(guest.props.pendingStartRef.current).toBe(1500);
  expect(guest.result.current.notice).toBeNull();
});

test("joining on a server that can't be moved goes to the party's server", async () => {
  const { guest } = await hostAndGuest({ provider: 'vidlink', servers: ['vidlink', 'vidrift'] });
  expect(guest.calls.switched).toEqual([{ id: 'vidrift', at: 600 }]);
});

test('Switch to VidRift is offered on a server that can\'t be moved, as a hand pick', async () => {
  const guest = player({ provider: 'vidlink', servers: ['vidlink', 'cinesrc', 'vidrift'] });
  expect(guest.result.current.switchTo).toBe('vidrift');
  expect(guest.result.current.switchToLabel).toBe('VidRift');
  act(() => { guest.result.current.moveToSyncedServer(); });
  expect(guest.calls.switched).toEqual([{ id: 'vidrift', manual: true }]);
});

test("a profile whose rating the title is above doesn't join", async () => {
  const guest = player({ initialPartyId: '3f2b8c1e-9a4d-4c3b-8e2f-1a2b3c4d5e6f', allowed: false });
  expect(guest.result.current.refused).toBe(true);
  expect(supabase.bus.channels).toEqual([]);
});

test('leaving takes the party out of the address and the channel', async () => {
  const host = player({ time: 600, playing: true });
  act(() => { host.result.current.start(); });
  await connect();
  act(() => { host.result.current.leave(); });
  expect(host.result.current.active).toBe(false);
  expect(supabase.bus.channels).toEqual([]);
  expect(new URL(window.location.href).searchParams.get('party')).toBeNull();
});
