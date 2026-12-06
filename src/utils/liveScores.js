// Live score, line score, team stats and leaders for a game, from ESPN's public
// site API (no key; CORS-enabled). A stream is matched to an ESPN event by
// league + both team names, so the panel still has value when the stream
// lags or drops.
import { teamsMatch, splitTeamsFromTitle } from './sportsProviders';

const BASE = 'https://site.api.espn.com/apis/site/v2/sports';

const LEAGUE_PATHS = {
  NFL: ['football/nfl'],
  'College Football': ['football/college-football'],
  'College Basketball': ['basketball/mens-college-basketball'],
  "Women's College Basketball": ['basketball/womens-college-basketball'],
  NBA: ['basketball/nba'],
  WNBA: ['basketball/wnba'],
  NHL: ['hockey/nhl'],
  MLB: ['baseball/mlb'],
  MLS: ['soccer/usa.1'],
  'Premier League': ['soccer/eng.1'],
  LaLiga: ['soccer/esp.1'],
  'Champions League': ['soccer/uefa.champions'],
  'Serie A': ['soccer/ita.1'],
  Bundesliga: ['soccer/ger.1'],
  'Ligue 1': ['soccer/fra.1'],
  'Liga MX': ['soccer/mex.1'],
};

const CATEGORY_PATHS = {
  'American Football': ['football/nfl', 'football/college-football'],
  Basketball: ['basketball/nba', 'basketball/wnba', 'basketball/mens-college-basketball'],
  Hockey: ['hockey/nhl'],
  Baseball: ['baseball/mlb'],
  Soccer: ['soccer/eng.1', 'soccer/esp.1', 'soccer/usa.1', 'soccer/uefa.champions', 'soccer/ita.1', 'soccer/ger.1', 'soccer/fra.1', 'soccer/mex.1'],
};

export function espnPathsFor(stream) {
  return LEAGUE_PATHS[stream.league] || CATEGORY_PATHS[stream.category] || [];
}

const cache = new Map(); // url -> { at, promise }

// Through our own /api when ESPN refuses the browser (bot filters, CORS).
function proxyUrl(url) {
  const parsed = new URL(url);
  const params = new URLSearchParams(parsed.search);
  params.set('path', parsed.pathname.replace('/apis/site/v2/sports/', ''));
  return `/api/sports/espn?${params}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

function getJson(url, ttl) {
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < ttl) return hit.promise;
  const promise = fetchJson(url)
    .catch(() => fetchJson(proxyUrl(url)))
    .catch(() => null);
  cache.set(url, { at: Date.now(), promise });
  return promise;
}

// Every Division I game, not just ESPN's featured ones: group 50 is D-I
// basketball (men's and women's), 80 is FBS football.
function collegeGroups(path) {
  return `groups=${path.includes('basketball') ? 50 : 80}&limit=500`;
}

// ESPN's scoreboard "dates" are US Eastern calendar days.
function easternDay(unixSeconds) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date(unixSeconds * 1000));
  const get = (type) => parts.find((part) => part.type === type)?.value;
  return `${get('year')}${get('month')}${get('day')}`;
}

function eventMatches(event, teams) {
  const competitors = event.competitions?.[0]?.competitors || [];
  const names = competitors.map((c) => c.team?.displayName || c.team?.name || '');
  if (names.length !== 2) return false;
  return (teamsMatch(teams.home, names[0]) && teamsMatch(teams.away, names[1]))
    || (teamsMatch(teams.home, names[1]) && teamsMatch(teams.away, names[0]));
}

// { path, eventId } or null.
export async function findEspnEvent(stream) {
  const teams = stream.teams || splitTeamsFromTitle(stream.name);
  if (!teams || stream.alwaysLive) return null;
  const day = stream.startsAt ? easternDay(stream.startsAt) : null;
  for (const path of espnPathsFor(stream)) {
    const url = `${BASE}/${path}/scoreboard${day ? `?dates=${day}` : ''}${path.includes('college') ? `${day ? '&' : '?'}${collegeGroups(path)}` : ''}`;
    const board = await getJson(url, 60_000);
    const event = (board?.events || []).find((candidate) => eventMatches(candidate, teams));
    if (event) return { path, eventId: event.id };
  }
  return null;
}

function teamStats(boxTeam) {
  // Most sports give { label, displayValue }; baseball nests per-category
  // arrays instead, which we skip (line score covers it).
  return (boxTeam?.statistics || [])
    .filter((stat) => stat && typeof stat.displayValue === 'string')
    .map((stat) => ({ key: stat.name || stat.label, label: stat.label || stat.name, value: stat.displayValue }));
}

// The team stats worth a glance, per sport, in this order (ESPN's own names;
// its first eight are mostly minor ones, like 4th-down tries). Any other
// sport shows its first eight.
const KEY_STATS = {
  football: ['totalYards', 'netPassingYards', 'rushingYards', 'firstDowns', 'thirdDownEff', 'turnovers', 'totalPenaltiesYards', 'possessionTime'],
  basketball: ['fieldGoalPct', 'threePointFieldGoalPct', 'freeThrowPct', 'totalRebounds', 'assists', 'turnovers', 'steals', 'blocks', 'pointsInPaint', 'fastBreakPoints'],
  hockey: ['shotsTotal', 'powerPlayGoals', 'faceoffPercent', 'hits', 'blockedShots', 'takeaways', 'giveaways', 'penaltyMinutes'],
  soccer: ['possessionPct', 'totalShots', 'shotsOnTarget', 'wonCorners', 'saves', 'foulsCommitted', 'yellowCards', 'offsides'],
};

// ESPN's labels where they don't say enough on their own ("Passing").
const STAT_LABELS = {
  netPassingYards: 'Passing yards', rushingYards: 'Rushing yards', thirdDownEff: '3rd down conversions', totalPenaltiesYards: 'Penalties',
  fieldGoalPct: 'Field goal %', threePointFieldGoalPct: 'Three point %', freeThrowPct: 'Free throw %', totalRebounds: 'Rebounds',
  shotsTotal: 'Shots', faceoffPercent: 'Faceoffs won', powerPlayGoals: 'Power play goals',
  possessionPct: 'Possession', totalShots: 'Shots', shotsOnTarget: 'Shots on target', wonCorners: 'Corners', foulsCommitted: 'Fouls',
};

// Percentages ESPN gives as bare numbers ("45", "40.0").
const PERCENT_STATS = new Set(['fieldGoalPct', 'threePointFieldGoalPct', 'freeThrowPct', 'faceoffPercent', 'possessionPct']);

function statText(key, value) {
  if (!PERCENT_STATS.has(key) || value === '' || /%$/.test(value) || Number.isNaN(Number(value))) return value;
  return `${Number(value)}%`;
}

export function pickStatRows(path, awayStats = [], homeStats = []) {
  const keys = KEY_STATS[String(path || '').split('/')[0]];
  const chosen = keys
    ? keys.map((key) => awayStats.find((stat) => stat.key === key)).filter(Boolean)
    : awayStats.slice(0, 8);
  return chosen.map((stat) => ({
    key: stat.key,
    label: STAT_LABELS[stat.key] || stat.label,
    away: statText(stat.key, stat.value),
    home: statText(stat.key, homeStats.find((other) => other.key === stat.key)?.value ?? ''),
  }));
}

// The amount a stat's text stands for, to compare the two teams: a clock is
// seconds ("31:15" possession), "made-tried" and "made/tried" count what was
// made, a percentage its number. Nothing for text that isn't a number.
export function statAmount(value) {
  const text = String(value ?? '').trim();
  const clock = text.match(/^(\d+):(\d{2})$/);
  if (clock) return Number(clock[1]) * 60 + Number(clock[2]);
  const number = text.match(/^\d+(?:\.\d+)?/);
  return number ? Number(number[0]) : null;
}

// The away team's share of a stat (0–1), or null when it can't be compared.
export function statShare(away, home) {
  const a = statAmount(away);
  const h = statAmount(home);
  if (a == null || h == null || a + h <= 0) return null;
  return a / (a + h);
}

// An ESPN picture resized on ESPN's CDN (its image combiner): a full headshot
// is ~230 KB, this ~8 KB.
export function espnThumb(href, { width = 110, height = 80 } = {}) {
  if (!href) return null;
  try {
    const url = new URL(href);
    if (url.hostname === 'a.espncdn.com' && url.pathname.startsWith('/i/')) {
      return `https://a.espncdn.com/combiner/i?img=${url.pathname}&w=${width}&h=${height}&scale=crop`;
    }
  } catch { /* not a URL */ }
  return href;
}

// Normalized summary for the panel.
// Regulation periods per sport: football 4 quarters, basketball 4 quarters
// (men's college: 2 halves), hockey 3 periods.
function regulationPeriods(path) {
  const value = String(path || '');
  if (value === 'basketball/mens-college-basketball') return 2;
  if (value.startsWith('football/') || value.startsWith('basketball/')) return 4;
  if (value.startsWith('hockey/')) return 3;
  return null;
}

// Line-score column heading: after regulation, OT, 2OT, 3OT… instead of
// 5, 6, 7. A regular-season NHL game that's still tied after its one OT goes
// to a shootout (SO); playoff hockey keeps adding overtimes.
export function periodLabel(path, period, seasonType = null) {
  const regulation = regulationPeriods(path);
  if (!regulation || period <= regulation) return String(period);
  const overtime = period - regulation;
  if (String(path).startsWith('hockey/') && seasonType !== 3 && overtime === 2) return 'SO';
  return overtime === 1 ? 'OT' : `${overtime}OT`;
}

export async function fetchGameSummary({ path, eventId }, { fresh = false } = {}) {
  const data = await getJson(`${BASE}/${path}/summary?event=${eventId}`, fresh ? 15_000 : 60_000);
  if (!data) return null;
  const competition = data.header?.competitions?.[0] || {};
  const status = competition.status?.type || {};
  const competitors = [...(competition.competitors || [])].sort((a) => (a.homeAway === 'away' ? -1 : 1));
  const teams = competitors.map((c) => ({
    id: c.team?.id,
    name: c.team?.displayName,
    short: c.team?.abbreviation || c.team?.shortDisplayName,
    // Prefer the variant made for dark backgrounds (the panel is dark).
    logo: (c.team?.logos || []).find((logo) => (logo.rel || []).includes('dark'))?.href || c.team?.logos?.[0]?.href || c.team?.logo || null,
    // The stat bars' colors (utils/teamColors.js).
    color: /^[0-9a-f]{6}$/i.test(c.team?.color || '') ? `#${c.team.color}` : null,
    altColor: /^[0-9a-f]{6}$/i.test(c.team?.alternateColor || '') ? `#${c.team.alternateColor}` : null,
    score: c.score ?? '',
    homeAway: c.homeAway,
    lines: (c.linescores || []).map((line) => line.displayValue ?? line.value ?? ''),
    record: c.record?.[0]?.summary || '',
  }));

  const box = data.boxscore?.teams || [];
  const statsByTeam = teams.map((team) => teamStats(box.find((entry) => entry.team?.id === team.id)));
  const statRows = pickStatRows(path, statsByTeam[0], statsByTeam[1]);

  // Each team's top three: the player, their picture, the stat that leads
  // ("170", or ESPN's whole line where it has no main stat) and the rest of
  // their line ("17/21, 1 TD").
  const leaders = (data.leaders || []).map((group) => ({
    team: group.team?.abbreviation,
    teamId: group.team?.id != null ? String(group.team.id) : null,
    items: (group.leaders || []).slice(0, 3).map((category) => {
      const top = category.leaders?.[0];
      const athlete = top?.athlete;
      return {
        category: category.displayName,
        id: athlete?.id ?? null,
        name: athlete?.shortName || athlete?.displayName,
        position: athlete?.position?.abbreviation || '',
        headshot: espnThumb(athlete?.headshot?.href),
        stat: top?.mainStat?.value ?? top?.displayValue ?? '',
        detail: top?.mainStat ? top.summary || '' : '',
      };
    }).filter((entry) => entry.name),
  })).filter((group) => group.items.length);

  const lastPlay = (data.plays || []).filter((play) => play.text).at(-1)?.text || '';

  return {
    state: status.state || 'pre', // pre | in | post
    detail: status.shortDetail || status.detail || '',
    teams,
    periods: Math.max(0, ...teams.map((team) => team.lines.length)),
    seasonType: data.header?.season?.type ?? null, // 2 regular season, 3 playoffs
    statRows,
    leaders,
    lastPlay,
  };
}

// All teams in a league (for the "follow a team" picker).
export async function fetchLeagueTeams(path) {
  const data = await getJson(`${BASE}/${path}/teams?limit=500`, 86400000);
  return (data?.sports?.[0]?.leagues?.[0]?.teams || [])
    .map(({ team }) => ({
      id: team.id,
      name: team.displayName,
      short: team.abbreviation,
      logo: (team.logos || []).find((logo) => (logo.rel || []).includes('dark'))?.href || team.logos?.[0]?.href || null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// ── Scoreboards for the whole schedule ────────────────────────────────
// One ESPN scoreboard per league and (Eastern) day on the schedule gives
// every card its score, clock, network and logos. Only leagues with their
// own scoreboard are asked (no category-wide fan-out), so a busy Saturday is
// ~15 small requests, refreshed every 30s only for leagues with a game on.

const SCOREBOARD_PATHS = {
  ...Object.fromEntries(Object.entries(LEAGUE_PATHS).map(([league, paths]) => [league, paths[0]])),
  Eredivisie: 'soccer/ned.1',
  'EFL Championship': 'soccer/eng.2',
  Allsvenskan: 'soccer/swe.1',
  'Canadian Football': 'football/cfl',
};

const LIVE_TTL = 30_000;
const IDLE_TTL = 5 * 60_000;

function scoreboardUrl(path, day) {
  return `${BASE}/${path}/scoreboard?dates=${day}${path.includes('college') ? `&${collegeGroups(path)}` : ''}`;
}

// Late in the game and within one score: worth switching to.
const CLOSE_RULES = {
  football: { period: 4, margin: 8 },
  basketball: { period: 4, margin: 6 },
  hockey: { period: 3, margin: 1 },
  soccer: { period: 2, margin: 1, minute: 70 },
  baseball: { period: 7, margin: 2 },
};

function isClose(path, score) {
  if (score.state !== 'in' || score.teams.length !== 2) return false;
  const rule = CLOSE_RULES[path.split('/')[0]];
  if (!rule) return false;
  const [a, b] = score.teams.map((team) => Number(team.score));
  if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a - b) > rule.margin) return false;
  if (rule.minute) return (parseInt(score.clock, 10) || 0) >= rule.minute;
  return (score.period || 0) >= rule.period;
}

function eventScore(event, path) {
  const competition = event.competitions?.[0] || {};
  const status = competition.status || event.status || {};
  const type = status.type || {};
  // Away first, the way scores are read ("MIZ 20 – 6 TA&M" at Missouri).
  const competitors = [...(competition.competitors || [])].sort((a) => (a.homeAway === 'away' ? -1 : 1));
  const score = {
    path,
    eventId: event.id,
    state: type.state || 'pre', // pre | in | post
    detail: type.shortDetail || type.detail || '',
    period: status.period || 0,
    clock: status.displayClock || '',
    broadcast: competition.broadcasts?.[0]?.names?.[0] || competition.geoBroadcasts?.[0]?.media?.shortName || '',
    teams: competitors.map((c) => ({
      id: c.team?.id != null ? String(c.team.id) : null,
      name: c.team?.displayName || c.team?.name || '',
      short: c.team?.abbreviation || c.team?.shortDisplayName || '',
      logo: c.team?.logo || c.team?.logos?.[0]?.href || null,
      color: /^[0-9a-f]{6}$/i.test(c.team?.color || '') ? `#${c.team.color}` : null,
      score: c.score ?? '',
      homeAway: c.homeAway,
      winner: Boolean(c.winner),
      record: c.records?.[0]?.summary || '',
    })),
  };
  // A college conference game (both teams in it, conference tournaments too):
  // its card shows the conference's mark.
  if (path.includes('college') && competition.conferenceCompetition && competition.groups?.isConference && competition.groups.name) {
    score.conference = competition.groups.name;
  }
  score.close = isClose(path, score);
  return score;
}

// Map of stream id → score, for every stream ESPN covers. `streams` are the
// merged sports entries.
export async function fetchScoreboards(streams) {
  const nowSec = Date.now() / 1000;
  const wanted = new Map(); // url -> { path, streams: [], live }
  for (const stream of streams) {
    if (stream.alwaysLive) continue;
    const path = SCOREBOARD_PATHS[stream.league];
    if (!path || !stream.startsAt) continue;
    // Today's and the next day and a half of games; older ones are over.
    if (stream.startsAt < nowSec - 12 * 3600 || stream.startsAt > nowSec + 36 * 3600) continue;
    const url = scoreboardUrl(path, easternDay(stream.startsAt));
    const entry = wanted.get(url) || { path, streams: [], live: false };
    entry.streams.push(stream);
    if (stream.startsAt <= nowSec && (stream.endsAt || 0) >= nowSec) entry.live = true;
    wanted.set(url, entry);
  }

  const result = new Map();
  await Promise.all([...wanted.entries()].map(async ([url, { path, streams: list, live }]) => {
    const board = await getJson(url, live ? LIVE_TTL : IDLE_TTL);
    const events = board?.events || [];
    for (const stream of list) {
      const teams = stream.teams || splitTeamsFromTitle(stream.name);
      if (!teams) continue;
      const event = events.find((candidate) => eventMatches(candidate, teams));
      if (event) result.set(stream.id, eventScore(event, path));
    }
  }));
  return result;
}

// ── Team looks for games past the scoreboards' window ─────────────────
// The scoreboards above give a card its logos and colors for the next day and
// a half. Later games (PPV lists a week ahead) get them from the league's team
// list (a pro league's is ~140 KB, fetched once a day), or for college
// football from the current week's scoreboard (Tuesday to Saturday, one
// request). College basketball's team lists are ~1.4 MB, so its later games
// keep the feed's own thumbnail, as does a team that can't be told apart.

const TEAM_LIST_LEAGUES = new Set(['NFL', 'NBA', 'WNBA', 'NHL', 'MLB', 'MLS', 'Premier League', 'LaLiga', 'Champions League', 'Serie A', 'Bundesliga', 'Ligue 1', 'Liga MX']);
const LOOKS_TTL = 6 * 3600_000;

function teamLook(team, conferences = null) {
  if (!team) return null;
  const logo = team.logo || (team.logos || []).find((entry) => (entry.rel || []).includes('default'))?.href || team.logos?.[0]?.href || null;
  return {
    names: [team.displayName, team.shortDisplayName, team.location, team.location && team.name ? `${team.location} ${team.name}` : null].filter(Boolean),
    logo,
    color: /^[0-9a-f]{6}$/i.test(team.color || '') ? `#${team.color}` : null,
    conference: conferences?.get(String(team.conferenceId)) || null,
  };
}

async function leagueLooks(league) {
  if (league === 'College Football') {
    const board = await getJson(`${BASE}/football/college-football/scoreboard?${collegeGroups('football/college-football')}`, LOOKS_TTL);
    const competitions = (board?.events || []).map((event) => event.competitions?.[0]).filter(Boolean);
    // Conference names by id, from this week's conference games.
    const conferences = new Map(competitions
      .filter((competition) => competition.conferenceCompetition && competition.groups?.isConference)
      .map((competition) => [String(competition.groups.id), competition.groups.name]));
    const teams = competitions.flatMap((competition) => (competition.competitors || []).map((competitor) => competitor.team));
    return [...new Map(teams.filter(Boolean).map((team) => [team.id, teamLook(team, conferences)])).values()];
  }
  if (!TEAM_LIST_LEAGUES.has(league)) return [];
  const data = await getJson(`${BASE}/${SCOREBOARD_PATHS[league]}/teams?limit=100`, LOOKS_TTL);
  return (data?.sports?.[0]?.leagues?.[0]?.teams || []).map(({ team }) => teamLook(team));
}

const plain = (name) => String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// The one team a feed's name means: an exact name first ("Washington
// Commanders", "Clemson"), else the only fuzzy match. Two fuzzy matches
// ("Texas" ~ Texas and Texas Tech) is none, so no wrong logo.
function findTeam(looks, name) {
  const wanted = plain(name);
  const exact = looks.filter((look) => look.names.some((candidate) => plain(candidate) === wanted));
  if (exact.length === 1) return exact[0];
  if (exact.length > 1) return null;
  const fuzzy = looks.filter((look) => teamsMatch(name, look.names[0]));
  return fuzzy.length === 1 ? fuzzy[0] : null;
}

// Map of stream id → { logos, colors, conference } (any may be null) for
// games that still lack them, in the order of the game's name.
export async function fetchTeamLooks(streams) {
  const wanted = streams.filter((stream) => !stream.alwaysLive
    && (TEAM_LIST_LEAGUES.has(stream.league) || stream.league === 'College Football')
    && (!(stream.logos?.home && stream.logos?.away && stream.colors?.length >= 2) || (stream.league === 'College Football' && !stream.conference)));
  const leagues = [...new Set(wanted.map((stream) => stream.league))];
  const byLeague = new Map(await Promise.all(leagues.map(async (league) => [league, await leagueLooks(league).catch(() => [])])));
  const result = new Map();
  for (const stream of wanted) {
    const teams = stream.teams || splitTeamsFromTitle(stream.name);
    if (!teams) continue;
    const looks = byLeague.get(stream.league) || [];
    const first = findTeam(looks, teams.home);
    const second = findTeam(looks, teams.away);
    if (!first || !second || first === second) continue;
    result.set(stream.id, {
      logos: first.logo && second.logo ? { home: first.logo, away: second.logo } : null,
      colors: first.color && second.color ? [first.color, second.color] : null,
      conference: first.conference && first.conference === second.conference ? first.conference : null,
    });
  }
  return result;
}
