import { espnThumb, fetchTeamLooks, periodLabel, pickStatRows, statAmount, statShare } from './liveScores';

describe('periodLabel', () => {
  it('numbers regulation periods', () => {
    expect(periodLabel('football/nfl', 4)).toBe('4');
    expect(periodLabel('basketball/nba', 3)).toBe('3');
    expect(periodLabel('hockey/nhl', 3)).toBe('3');
  });

  it('labels football overtimes OT, 2OT…', () => {
    expect(periodLabel('football/nfl', 5)).toBe('OT');
    expect(periodLabel('football/college-football', 7)).toBe('3OT');
  });

  it('labels basketball overtimes after 4 quarters, or 2 halves in men’s college', () => {
    expect(periodLabel('basketball/nba', 5)).toBe('OT');
    expect(periodLabel('basketball/wnba', 6)).toBe('2OT');
    expect(periodLabel('basketball/mens-college-basketball', 3)).toBe('OT');
    expect(periodLabel('basketball/mens-college-basketball', 2)).toBe('2');
  });

  it('labels hockey OT, then a shootout in the regular season but more OTs in the playoffs', () => {
    expect(periodLabel('hockey/nhl', 4, 2)).toBe('OT');
    expect(periodLabel('hockey/nhl', 5, 2)).toBe('SO');
    expect(periodLabel('hockey/nhl', 5, 3)).toBe('2OT');
    expect(periodLabel('hockey/nhl', 7, 3)).toBe('4OT');
  });

  it('leaves other sports numbered', () => {
    expect(periodLabel('baseball/mlb', 10)).toBe('10');
    expect(periodLabel('soccer/eng.1', 3)).toBe('3');
  });
});

describe('fetchTeamLooks (cards for games past the scoreboards)', () => {
  const realTimeout = AbortSignal.timeout;
  const team = (displayName, location, name, abbr, color) => ({
    id: abbr, displayName, shortDisplayName: name, location, name, color,
    logos: [{ rel: ['full', 'default'], href: `https://logo.example/${abbr}.png` }, { rel: ['full', 'dark'], href: `https://logo.example/dark/${abbr}.png` }],
  });
  const reply = (body) => Promise.resolve({ ok: true, json: () => Promise.resolve(body) });
  beforeEach(() => {
    AbortSignal.timeout = () => new AbortController().signal;
    global.fetch = jest.fn((url) => {
      if (String(url).includes('football/nfl/teams')) {
        return reply({ sports: [{ leagues: [{ teams: [
          { team: team('Washington Commanders', 'Washington', 'Commanders', 'wsh', '5a1414') },
          { team: team('New York Giants', 'New York', 'Giants', 'nyg', '003c7f') },
          { team: team('New York Jets', 'New York', 'Jets', 'nyj', '115740') },
        ] }] }] });
      }
      if (String(url).includes('college-football/scoreboard')) {
        return reply({ events: [{ competitions: [{ conferenceCompetition: true, groups: { id: '1', name: 'Atlantic Coast Conference', shortName: 'ACC', isConference: true }, competitors: [
          { team: { id: '228', displayName: 'Clemson Tigers', shortDisplayName: 'Clemson', location: 'Clemson', name: 'Tigers', color: 'f56600', conferenceId: '1', logo: 'https://logo.example/clem.png' } },
          { team: { id: '59', displayName: 'Georgia Tech Yellow Jackets', shortDisplayName: 'Georgia Tech', location: 'Georgia Tech', name: 'Yellow Jackets', color: '003057', conferenceId: '1', logo: 'https://logo.example/gt.png' } },
        ] }] }, { competitions: [{ conferenceCompetition: true, groups: { id: '8', name: 'Southeastern Conference', isConference: true }, competitors: [
          { team: { id: '61', displayName: 'Georgia Bulldogs', location: 'Georgia', name: 'Bulldogs', conferenceId: '8', logo: 'https://logo.example/uga.png' } },
          { team: { id: '142', displayName: 'Missouri Tigers', location: 'Missouri', name: 'Tigers', conferenceId: '8', logo: 'https://logo.example/miz.png' } },
        ] }] }] });
      }
      return reply({});
    });
  });
  afterEach(() => { delete global.fetch; AbortSignal.timeout = realTimeout; });

  it('finds both teams by name, in the order of the game’s name, with the default logos', async () => {
    const looks = await fetchTeamLooks([{ id: 'g1', league: 'NFL', name: 'Washington Commanders vs New York Giants', startsAt: 1 }]);
    expect(looks.get('g1')).toEqual({
      logos: { home: 'https://logo.example/wsh.png', away: 'https://logo.example/nyg.png' },
      colors: ['#5a1414', '#003c7f'],
      conference: null,
    });
  });

  it('gives nothing for a name that fits two teams, rather than a wrong logo', async () => {
    const looks = await fetchTeamLooks([{ id: 'g2', league: 'NFL', name: 'Washington vs New York', startsAt: 1 }]);
    expect(looks.has('g2')).toBe(false);
  });

  it('college football comes from the week’s scoreboard; leagues without a source are left alone', async () => {
    const looks = await fetchTeamLooks([
      { id: 'g3', league: 'College Football', name: 'Georgia Tech at Clemson', teams: { home: 'Georgia Tech', away: 'Clemson' }, startsAt: 1 },
      { id: 'g4', league: 'Wrestling', name: 'WWE Raw', startsAt: 1 },
    ]);
    expect(looks.get('g3').logos).toEqual({ home: 'https://logo.example/gt.png', away: 'https://logo.example/clem.png' });
    expect(looks.get('g3').conference).toBe('Atlantic Coast Conference');
    expect(looks.has('g4')).toBe(false);
    expect(global.fetch.mock.calls.map(([url]) => String(url)).some((url) => url.includes('college-football/teams'))).toBe(false);
  });

  it('a college football game that already has logos is still asked about its conference', async () => {
    const looks = await fetchTeamLooks([{
      id: 'g5', league: 'College Football', name: 'Missouri at Georgia', teams: { home: 'Georgia', away: 'Missouri' },
      logos: { home: 'a.png', away: 'b.png' }, colors: ['#000001', '#000002'], startsAt: 1,
    }]);
    expect(looks.get('g5').conference).toBe('Southeastern Conference');
  });
});


describe('team stats for the panel', () => {
  const stat = (key, label, value) => ({ key, label, value });
  const away = [
    stat('firstDownsPassing', 'Passing 1st downs', '4'), stat('totalYards', 'Total Yards', '71'), stat('netPassingYards', 'Passing', '50'),
    stat('possessionTime', 'Possession', '11:49'), stat('fieldGoalPct', 'Field Goal %', '45'),
  ];
  const home = [stat('totalYards', 'Total Yards', '225'), stat('netPassingYards', 'Passing', '170'), stat('possessionTime', 'Possession', '13:05')];

  it('picks the stats that matter for the sport, in their order, with clearer labels', () => {
    expect(pickStatRows('football/nfl', away, home)).toEqual([
      { key: 'totalYards', label: 'Total Yards', away: '71', home: '225' },
      { key: 'netPassingYards', label: 'Passing yards', away: '50', home: '170' },
      { key: 'possessionTime', label: 'Possession', away: '11:49', home: '13:05' },
    ]);
  });

  it('marks bare percentages, and keeps the first eight for sports it has no list for', () => {
    expect(pickStatRows('basketball/nba', away, [])).toEqual([{ key: 'fieldGoalPct', label: 'Field goal %', away: '45%', home: '' }]);
    expect(pickStatRows('rugby/x', away, home).map((row) => row.key)).toEqual(away.map((s) => s.key));
  });

  it('compares clocks in seconds, made-tried by what was made, and gives up on text', () => {
    expect(statAmount('11:49')).toBe(709);
    expect(statAmount('5-7')).toBe(5);
    expect(statAmount('17/21')).toBe(17);
    expect(statAmount('48.8%')).toBe(48.8);
    expect(statAmount('—')).toBeNull();
    expect(statShare('71', '225')).toBeCloseTo(0.24, 2);
    expect(statShare('0', '0')).toBeNull();
  });

  it('resizes ESPN pictures on ESPN’s CDN, and leaves other addresses alone', () => {
    expect(espnThumb('https://a.espncdn.com/i/headshots/nfl/players/full/4426338.png'))
      .toBe('https://a.espncdn.com/combiner/i?img=/i/headshots/nfl/players/full/4426338.png&w=110&h=80&scale=crop');
    expect(espnThumb('https://example.com/a.png')).toBe('https://example.com/a.png');
    expect(espnThumb(undefined)).toBeNull();
  });
});
