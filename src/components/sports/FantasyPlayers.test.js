import { render, screen } from '@testing-library/react';
import { FantasyCount, FantasyPlayers, countFantasyPlayers, rostersByGame } from './FantasyPlayers';
import { GameCard } from './GameCard';

// Buffalo (2) at Kansas City (12): ESPN's team ids, which Fantasy's proTeamId shares.
const player = (id, name, proTeamId, proTeam) => ({ id, name, proTeamId, proTeam });
const mahomes = player(3139477, 'Patrick Mahomes', 12, 'KC');
const cook = player(4379399, 'James Cook', 2, 'BUF');
const kelce = player(15847, 'Travis Kelce', 12, 'KC');
const jefferson = player(4262921, 'Justin Jefferson', 16, 'MIN');

const rosters = rostersByGame([
  { game: 'ffl', team: { roster: [mahomes, cook, jefferson] } },
  // A second league with Mahomes again: he counts once.
  { game: 'ffl', team: { roster: [mahomes, kelce] } },
  { game: 'fba', team: { roster: [player(1966, 'LeBron James', 13, 'LAL')] } },
  null, // a league that didn't load
]);
const score = (state) => ({ path: 'football/nfl', state, detail: '', teams: [{ id: '2', short: 'BUF', score: '20' }, { id: '12', short: 'KC', score: '24' }] });

test('counts each rostered player in the game once, across leagues, only for that sport', () => {
  expect(countFantasyPlayers(rosters, 'football/nfl', score('in').teams)).toBe(3);
  expect(countFantasyPlayers(rosters, 'football/college-football', score('in').teams)).toBe(0);
  expect(countFantasyPlayers(rosters, 'basketball/nba', score('in').teams)).toBe(0);
  expect(countFantasyPlayers(null, 'football/nfl', score('in').teams)).toBe(0);
});

test('the pill says how many players, and nothing when there are none', () => {
  const { rerender } = render(<FantasyCount count={3} />);
  expect(screen.getByText(/^3 Players/)).toHaveAttribute('title', '3 of your fantasy players are in this game');
  rerender(<FantasyCount count={1} />);
  expect(screen.getByText(/^1 Player/)).toHaveTextContent('1 Player from your fantasy teams');
  rerender(<FantasyCount count={0} />);
  expect(screen.queryByText(/Player/)).toBeNull();
});

test('a live game card shows the pill beside LIVE; a finished one doesn’t', () => {
  const game = { id: 'g', name: 'Buffalo Bills at Kansas City Chiefs', category: 'American Football', league: 'NFL', startsAt: 0, endsAt: 1, providers: [] };
  const card = (state) => (
    <FantasyPlayers.Provider value={rosters}>
      <GameCard stream={{ ...game, score: score(state) }} nowMs={0} onSelect={() => {}} />
    </FantasyPlayers.Provider>
  );
  const { rerender } = render(card('in'));
  expect(screen.getByText('LIVE')).toBeInTheDocument();
  expect(screen.getByText(/^3 Players/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /3 of your fantasy players/ })).toBeInTheDocument();
  rerender(card('post'));
  expect(screen.getByText('FINAL')).toBeInTheDocument();
  expect(screen.queryByText(/^3 Players/)).toBeNull();
});
