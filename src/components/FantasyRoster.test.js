import { fireEvent, render, screen, within } from '@testing-library/react';
import FantasyRoster from './FantasyRoster';
import { fetchFantasyLeague, loadFantasy } from '../utils/fantasy';

jest.mock('../utils/fantasy', () => ({
  ...jest.requireActual('../utils/fantasy'),
  loadFantasy: jest.fn(),
  fetchFantasyLeague: jest.fn(),
}));

// Buffalo (2) at Kansas City (12): ESPN's team ids, which Fantasy's proTeamId shares.
const gameTeams = [{ id: '2', short: 'BUF' }, { id: '12', short: 'KC' }];
const player = (id, name, proTeamId, proTeam, slotId, points, projected, injury = null) => ({ id, name, proTeamId, proTeam, slotId, points, projected, injury });

const league = {
  leagueName: 'Sunday Funday',
  week: 11,
  teams: [
    {
      id: 1, name: 'Gridiron Gang', abbrev: 'GG', logo: null, record: { wins: 7, losses: 3, ties: 0 },
      matchup: { points: 84.2, opponentId: 2, opponentPoints: 71 },
      roster: [
        player(3139477, 'Patrick Mahomes', 12, 'KC', 0, 18.4, 22.1),
        player(4379399, 'James Cook', 2, 'BUF', 2, 21.6, 14.8),
        player(15847, 'Travis Kelce', 12, 'KC', 6, 9.2, 11.3, 'QUESTIONABLE'),
        player(-16012, 'Chiefs D/ST', 12, 'KC', 16, null, 6.5),
        player(4262921, 'Justin Jefferson', 16, 'Min', 4, 12, 15),
      ],
    },
    { id: 2, name: 'Touchdown Titans', abbrev: 'TT', owner: 'Alex Rivera', logo: null, record: { wins: 5, losses: 5, ties: 0 }, roster: [] },
  ],
};

// A player's row: the list item holding their name.
const row = (name) => screen.getAllByRole('listitem').find((item) => within(item).queryByText(name));

beforeEach(() => {
  loadFantasy.mockResolvedValue({ teams: [{ key: 'ffl:1:1', game: 'ffl', leagueId: '1', teamId: 1 }], signedIn: true });
  fetchFantasyLeague.mockResolvedValue(league);
});

test('the matchup: both teams, their records and scores, the league and week', async () => {
  render(<FantasyRoster espnPath="football/nfl" gameTeams={gameTeams} live />);
  expect(await screen.findByRole('heading', { name: 'Gridiron Gang' })).toBeInTheDocument();
  expect(screen.getByText('Touchdown Titans')).toBeInTheDocument();
  expect(screen.getByText('7–3')).toBeInTheDocument();
  expect(screen.getByText('5–5 · Alex Rivera')).toBeInTheDocument();
  expect(screen.getByText('84.2')).toBeInTheDocument();
  expect(screen.getByText('71')).toBeInTheDocument();
  expect(screen.getByText('Sunday Funday · Week 11')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Gridiron Gang has 54% of the points in this matchup' })).toBeInTheDocument();
});

test('only the players in this game, with slot, team, injury and points against the projection', async () => {
  render(<FantasyRoster espnPath="football/nfl" gameTeams={gameTeams} live />);
  const heading = await screen.findByRole('heading', { name: /In this game/ });
  expect(heading).toHaveTextContent('In this game4');
  expect(screen.queryByText('Justin Jefferson')).toBeNull();

  const kelce = row('Travis Kelce');
  expect(within(kelce).getByText('TE')).toBeInTheDocument();
  expect(within(kelce).getByText('Questionable')).toBeInTheDocument();
  expect(within(kelce).getByText('9.2')).toBeInTheDocument();
  expect(within(kelce).getByText('of 11.3')).toBeInTheDocument();

  // Not played yet: the projection stands in.
  const defense = row('Chiefs D/ST');
  expect(within(defense).getByText('6.5')).toBeInTheDocument();
  expect(within(defense).getByText('proj')).toBeInTheDocument();
});

test('pictures: ESPN headshots, the team logo for a D/ST, initials when there is none', async () => {
  render(<FantasyRoster espnPath="football/nfl" gameTeams={gameTeams} live={false} />);
  await screen.findByText('Travis Kelce');
  const kelce = row('Travis Kelce');
  const picture = (row) => within(row).getByRole('presentation', { hidden: true });
  expect(picture(kelce)).toHaveAttribute('src', expect.stringContaining('/i/headshots/nfl/players/full/15847.png'));
  const defense = row('Chiefs D/ST');
  expect(picture(defense)).toHaveAttribute('src', expect.stringContaining('/i/teamlogos/nfl/500-dark/kc.png'));
  // The team has no logo: its abbreviation. A headshot that fails: initials.
  expect(screen.getByText('GG')).toBeInTheDocument();
  fireEvent.error(picture(kelce));
  expect(within(kelce).getByText('TK')).toBeInTheDocument();
});
