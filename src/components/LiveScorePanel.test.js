import { fireEvent, render, screen } from '@testing-library/react';
import LiveScorePanel from './LiveScorePanel';
import { FantasyPlayers } from './sports/FantasyPlayers';
import { fetchGameSummary, findEspnEvent } from '../utils/liveScores';

jest.mock('../utils/liveScores', () => ({
  ...jest.requireActual('../utils/liveScores'),
  findEspnEvent: jest.fn(),
  fetchGameSummary: jest.fn(),
}));
jest.mock('../utils/teams', () => ({
  TEAMS_EVENT: 'binge:teams-changed',
  listFollowedTeams: () => Promise.resolve([]),
  followTeam: jest.fn(),
  unfollowTeam: jest.fn(),
}));
jest.mock('./FantasyRoster', () => () => <p>Your fantasy teams</p>);

const summary = {
  state: 'in',
  detail: '3rd - 4:12',
  teams: [
    { id: '2', short: 'BUF', name: 'Buffalo Bills', score: '20', lines: ['7', '10', '3'] },
    { id: '12', short: 'KC', name: 'Kansas City Chiefs', score: '24', lines: ['3', '14', '7'] },
  ],
  periods: 3,
  statRows: [{ key: 'totalYards', label: 'Total Yards', away: '245', home: '298' }],
  leaders: [{ team: 'KC', teamId: '12', items: [{ category: 'Passing Yards', name: 'P. Mahomes', stat: '260', detail: '22/30', headshot: null }] }],
  lastPlay: 'P.Mahomes pass short right to T.Kelce for 9 yards.',
};
const rosters = { ffl: [{ id: 1, proTeamId: 12, proTeam: 'KC' }, { id: 2, proTeamId: 2, proTeam: 'BUF' }, { id: 3, proTeamId: 16, proTeam: 'MIN' }] };

const open = (value) => render(
  <FantasyPlayers.Provider value={value}><LiveScorePanel stream={{ id: 's1', name: 'Bills at Chiefs' }} /></FantasyPlayers.Provider>,
);
const tabs = () => screen.getAllByRole('tab').map((tab) => tab.textContent);

beforeEach(() => {
  findEspnEvent.mockResolvedValue({ path: 'football/nfl', eventId: '1' });
  fetchGameSummary.mockResolvedValue(summary);
});

test('two tabs, Stats then Fantasy, opening on Stats', async () => {
  open(rosters);
  expect(await screen.findByRole('heading', { name: 'Team stats' })).toBeInTheDocument();
  expect(tabs()).toEqual(['Stats', 'Fantasy']);
  expect(screen.getByRole('tab', { name: 'Stats' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('heading', { name: 'Leaders' })).toBeInTheDocument();
  expect(screen.queryByText('Your fantasy teams')).toBeNull();
  expect(screen.getByText(summary.lastPlay)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: 'Fantasy' }));
  expect(screen.getByText('Your fantasy teams')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Team stats' })).toBeNull();
});

test('beside the live status: how many of your fantasy players are in the game', async () => {
  open(rosters);
  const status = await screen.findByText('3rd - 4:12');
  expect(status).toHaveTextContent('3rd - 4:122 Players from your fantasy teams');
});

test('without fantasy teams in the sport there is no pill', async () => {
  open({});
  expect(await screen.findByRole('heading', { name: 'Team stats' })).toBeInTheDocument();
  expect(screen.queryByText(/Players/)).toBeNull();
});

test('before ESPN has stats for the game, Fantasy alone', async () => {
  fetchGameSummary.mockResolvedValue({ ...summary, state: 'pre', statRows: [], leaders: [] });
  open(rosters);
  expect(await screen.findByText('Your fantasy teams')).toBeInTheDocument();
  expect(screen.queryByRole('tablist')).toBeNull();
});

test('a sport without fantasy has no tabs, just the stats', async () => {
  findEspnEvent.mockResolvedValue({ path: 'football/college-football', eventId: '1' });
  open(rosters);
  expect(await screen.findByRole('heading', { name: 'Team stats' })).toBeInTheDocument();
  expect(screen.queryByRole('tablist')).toBeNull();
});
