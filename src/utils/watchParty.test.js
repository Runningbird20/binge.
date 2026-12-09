import {
  commandPlayer, describeDrift, describePartyAction, detectLocalAction, isPartyId,
  joinPartyChannel, membersLabel, newPartyId, partyControl, partyFromAddress, partyLink, partyMembers,
  planFollow, rememberPartyLink, takePartyLink, timekeeper,
} from './watchParty';

const ID = '3f2b8c1e-9a4d-4c3b-8e2f-1a2b3c4d5e6f';

function fakeFrame() {
  const posts = [];
  return { posts, iframe: { contentWindow: { postMessage: (message, origin) => posts.push({ message, origin }) } } };
}

describe('party ids and links', () => {
  test('a new party id is a uuid the channel policy accepts', () => {
    const id = newPartyId();
    expect(isPartyId(id)).toBe(true);
    expect(isPartyId('party')).toBe(false);
    expect(isPartyId(`${ID}x`)).toBe(false);
  });

  test('a movie link opens the player in the party', () => {
    expect(partyLink({ origin: 'https://binge.test', mediaType: 'movie', itemId: 42, partyId: ID }))
      .toBe(`https://binge.test/movie/42?play=1&party=${ID}`);
  });

  test('a series link carries the episode', () => {
    expect(partyLink({ origin: 'https://binge.test', mediaType: 'tv_show', itemId: 7, season: 2, episode: 5, partyId: ID }))
      .toBe(`https://binge.test/tv-show/7?play=1&season=2&episode=5&party=${ID}`);
  });

  test("the address names a party only on that title's own page", () => {
    const at = (pathname, search) => ({ pathname, search });
    expect(partyFromAddress(at('/movie/42', `?play=1&party=${ID}`), 'movie', 42)).toBe(ID);
    expect(partyFromAddress(at('/movie/42/', `?party=${ID}`), 'movie', 42)).toBe(ID);
    expect(partyFromAddress(at('/movie/43', `?party=${ID}`), 'movie', 42)).toBeNull();
    expect(partyFromAddress(at('/tv-show/42', `?party=${ID}`), 'movie', 42)).toBeNull();
    expect(partyFromAddress(at('/movie/42', '?party=nope'), 'movie', 42)).toBeNull();
  });
});

describe('moving the player', () => {
  test('only VidRift and CineSrc take commands, and every server in the phone apps', () => {
    expect(partyControl('vidrift', false)).toBe('vidrift');
    expect(partyControl('cinesrc', false)).toBe('cinesrc');
    expect(partyControl('vidlink', false)).toBeNull();
    expect(partyControl('vidlink', true)).toBe('bridge');
  });

  test('VidRift gets its documented messages, at its own origin', () => {
    const { posts, iframe } = fakeFrame();
    expect(commandPlayer(iframe, 'vidrift', 'pause')).toBe(true);
    commandPlayer(iframe, 'vidrift', 'seek', 600);
    expect(posts).toEqual([
      { message: { type: 'vidrift:pause' }, origin: 'https://embed.vidrift.net' },
      { message: { type: 'vidrift:resume', currentTime: 600 }, origin: 'https://embed.vidrift.net' },
    ]);
  });

  test('CineSrc gets its command message', () => {
    const { posts, iframe } = fakeFrame();
    commandPlayer(iframe, 'cinesrc', 'seek', 90);
    commandPlayer(iframe, 'cinesrc', 'play');
    expect(posts).toEqual([
      { message: { type: 'cinesrc:command', command: 'seek', args: [90] }, origin: 'https://cinesrc.st' },
      { message: { type: 'cinesrc:command', command: 'play', args: [] }, origin: 'https://cinesrc.st' },
    ]);
  });

  test('the phone apps get frame-bridge commands', () => {
    const { posts, iframe } = fakeFrame();
    commandPlayer(iframe, 'bridge', 'seek', 30);
    expect(posts).toEqual([{ message: { type: 'binge-frame-cmd', cmd: 'seek', t: 30 }, origin: '*' }]);
  });

  test("a server that can't be moved isn't sent anything", () => {
    const { posts, iframe } = fakeFrame();
    expect(commandPlayer(iframe, null, 'pause')).toBe(false);
    expect(commandPlayer(null, 'vidrift', 'pause')).toBe(false);
    expect(posts).toEqual([]);
  });
});

describe('what the viewer did', () => {
  const playing = { time: 100, playing: true, at: 0 };

  test('a pause while playing', () => {
    expect(detectLocalAction({ state: 'pause', time: 101 }, playing, 1000)).toEqual({ kind: 'pause', time: 101 });
  });

  test('play after a pause', () => {
    expect(detectLocalAction({ state: 'play', time: 100 }, { time: 100, playing: false, at: 0 }, 1000)).toEqual({ kind: 'play', time: 100 });
  });

  test("the first play of a load isn't the viewer's", () => {
    expect(detectLocalAction({ state: 'play', time: 0 }, { time: 0, playing: false, at: 0 }, 1000)).toBeNull();
  });

  test('time moving on as it plays is no jump', () => {
    expect(detectLocalAction({ time: 108 }, playing, 8000)).toBeNull();
  });

  test('a jump forward or back is a seek', () => {
    expect(detectLocalAction({ time: 400 }, playing, 1000)).toEqual({ kind: 'seek', time: 400 });
    expect(detectLocalAction({ time: 40 }, playing, 1000)).toEqual({ kind: 'seek', time: 40 });
  });

  test('nothing counts while a load settles', () => {
    expect(detectLocalAction({ state: 'pause', time: 101 }, playing, 1000, { settling: true })).toBeNull();
  });

  test("a command from the party coming back from the player isn't sent again", () => {
    const echo = { kinds: ['seek', 'pause'], time: 400, until: 5000 };
    expect(detectLocalAction({ time: 401 }, playing, 1000, { echo })).toBeNull();
    expect(detectLocalAction({ state: 'pause', time: 401 }, playing, 1000, { echo })).toBeNull();
  });

  test('a different jump during the echo still counts', () => {
    const echo = { kinds: ['seek'], time: 400, until: 5000 };
    expect(detectLocalAction({ time: 900 }, playing, 1000, { echo })).toEqual({ kind: 'seek', time: 900 });
  });

  test('an echo expires', () => {
    const echo = { kinds: ['pause'], time: 100, until: 500 };
    expect(detectLocalAction({ state: 'pause', time: 101 }, playing, 1000, { echo })).toEqual({ kind: 'pause', time: 101 });
  });
});

describe('following the others', () => {
  test('a pause elsewhere pauses here, and a far-off player jumps', () => {
    expect(planFollow({ kind: 'pause', time: 300, paused: true }, { time: 310, playing: true }))
      .toEqual({ seekTo: 300, play: false, pause: true, drift: 10 });
  });

  test('a player a second off stays put', () => {
    expect(planFollow({ kind: 'play', time: 300, paused: false }, { time: 301, playing: false }))
      .toEqual({ seekTo: null, play: true, pause: false, drift: 1 });
  });

  test('the regular tick allows a little more drift', () => {
    expect(planFollow({ kind: 'tick', time: 300 }, { time: 303, playing: true }).seekTo).toBeNull();
    expect(planFollow({ kind: 'tick', time: 300 }, { time: 305, playing: true }).seekTo).toBe(300);
  });
});

describe('words', () => {
  test('what someone did', () => {
    expect(describePartyAction({ kind: 'pause', time: 754, by: 'Sam' })).toBe('Sam paused at 12:34.');
    expect(describePartyAction({ kind: 'play', time: 0, by: 'Sam' })).toBe('Sam pressed play.');
    expect(describePartyAction({ kind: 'seek', time: 3725 })).toBe('Someone jumped to 1:02:05.');
    expect(describePartyAction({ kind: 'episode', season: 2, episode: 3, by: 'Alex' })).toBe('Alex started Season 2, Episode 3.');
  });

  test('how far off this player is', () => {
    expect(describeDrift(-240)).toBe("You're 4 min behind the party.");
    expect(describeDrift(40)).toBe("You're 40 s ahead of the party.");
  });
});

describe('members', () => {
  const state = {
    b2: [{ name: 'Sam', joinedAt: 200 }],
    a1: [{ name: 'Alex', joinedAt: 100 }],
    me: [{ name: 'Robin', joinedAt: 300 }],
  };

  test('longest there first, with me marked', () => {
    expect(partyMembers(state, 'me')).toEqual([
      { key: 'a1', name: 'Alex', joinedAt: 100, me: false },
      { key: 'b2', name: 'Sam', joinedAt: 200, me: false },
      { key: 'me', name: 'Robin', joinedAt: 300, me: true },
    ]);
  });

  test('the timekeeper is whoever has been there longest, never the one asking', () => {
    const members = partyMembers(state, 'me');
    expect(timekeeper(members)).toBe('a1');
    expect(timekeeper(members, 'a1')).toBe('b2');
  });

  test('who is watching, in words', () => {
    expect(membersLabel(partyMembers({ me: state.me }, 'me'))).toBe('Just you so far');
    expect(membersLabel(partyMembers({ me: state.me, b2: state.b2 }, 'me'))).toBe('You and Sam');
    expect(membersLabel(partyMembers(state, 'me'))).toBe('You, Alex and Sam');
  });
});

describe('keeping a party link through sign-in', () => {
  beforeEach(() => window.sessionStorage.clear());

  test('the link comes back once', () => {
    rememberPartyLink(`/movie/42?play=1&party=${ID}`);
    expect(takePartyLink()).toBe(`/movie/42?play=1&party=${ID}`);
    expect(takePartyLink()).toBeNull();
  });

  test('only a path on this site', () => {
    rememberPartyLink('//elsewhere.example/movie/42');
    expect(takePartyLink()).toBeNull();
  });

  test('not after an hour', () => {
    window.sessionStorage.setItem('binge:partyLink', JSON.stringify({ path: '/movie/42', at: Date.now() - 3600001 }));
    expect(takePartyLink()).toBeNull();
  });
});

describe('the channel', () => {
  function fakeClient() {
    const log = { config: null, handlers: {}, tracked: null, sent: [], removed: false, status: null };
    const channel = {
      on(type, filter, handler) { log.handlers[`${type}:${filter.event}`] = handler; return channel; },
      subscribe(callback) { log.status = callback; return channel; },
      track(meta) { log.tracked = meta; },
      send(message) { log.sent.push(message); return Promise.resolve('ok'); },
      presenceState: () => ({ k1: [{ name: 'Sam', joinedAt: 1 }] }),
    };
    const client = {
      channel(topic, options) { log.topic = topic; log.config = options.config; return channel; },
      removeChannel() { log.removed = true; },
    };
    return { client, log };
  }

  test('a private channel per party, tracked once joined, with every action signed', async () => {
    const { client, log } = fakeClient();
    const seen = { actions: [], members: null, status: [] };
    const party = joinPartyChannel(client, ID, {
      member: { key: 'me', name: 'Robin', joinedAt: 5 },
      onAction: (payload) => seen.actions.push(payload),
      onMembers: (members) => { seen.members = members; },
      onStatus: (status) => seen.status.push(status),
    });
    expect(log.topic).toBe(`party:${ID}`);
    expect(log.config).toEqual({ private: true, broadcast: { self: false }, presence: { key: 'me' } });

    log.status('SUBSCRIBED');
    expect(log.tracked).toEqual({ name: 'Robin', joinedAt: 5 });
    expect(seen.status).toEqual(['SUBSCRIBED']);

    await party.send({ kind: 'pause', time: 12 });
    expect(log.sent).toEqual([{ type: 'broadcast', event: 'action', payload: { kind: 'pause', time: 12, from: 'me', by: 'Robin' } }]);

    log.handlers['broadcast:action']({ payload: { kind: 'play', from: 'k1' } });
    log.handlers['presence:sync']();
    expect(seen.actions).toEqual([{ kind: 'play', from: 'k1' }]);
    expect(seen.members).toEqual({ k1: [{ name: 'Sam', joinedAt: 1 }] });

    party.leave();
    expect(log.removed).toBe(true);
  });
});
