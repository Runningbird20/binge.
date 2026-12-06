import { render, screen, within } from '@testing-library/react';
import GameStats, { pairLeaders } from './GameStats';

const teams = [
  { id: '15', short: 'MIA', logo: 'mia.png' },
  { id: '7', short: 'DEN', logo: 'den.png' },
];
const leader = (category, name, stat, detail, id) => ({
  category, id, name, position: 'QB', stat, detail,
  headshot: `https://a.espncdn.com/combiner/i?img=/i/headshots/nfl/players/full/${id}.png&w=110&h=80&scale=crop`,
});
const summary = {
  teams,
  statRows: [
    { key: 'totalYards', label: 'Total Yards', away: '71', home: '225' },
    { key: 'possessionTime', label: 'Possession', away: '11:49', home: '13:05' },
    { key: 'turnovers', label: 'Turnovers', away: '0', home: '0' },
  ],
  leaders: [
    { team: 'DEN', teamId: '7', items: [leader('Passing Yards', 'B. Nix', '170', '17/21, 1 TD', 4426338), leader('Sacks', 'A. Singleton', '1', '', 2612151)] },
    { team: 'MIA', teamId: '15', items: [leader('Passing Yards', 'K. McCord', '64', '7/10', 4433971)] },
  ],
};

// A stat's row: the list item holding its label.
const statRow = (label) => screen.getAllByRole('listitem').find((item) => within(item).queryByText(label));

test('team stats: both teams’ values around the label, each named for screen readers', () => {
  render(<GameStats summary={summary} />);
  expect(screen.getByRole('heading', { name: 'Team stats' })).toBeInTheDocument();
  const yards = statRow('Total Yards');
  expect(within(yards).getByText('71')).toBeInTheDocument();
  expect(within(yards).getByText('225')).toBeInTheDocument();
  expect(yards).toHaveTextContent('MIA 71Total YardsDEN 225');
  expect(statRow('Possession')).toHaveTextContent('11:49');
});

test('leaders: per category, the away team’s player first, a missing side left empty', () => {
  render(<GameStats summary={summary} />);
  expect(screen.getByRole('heading', { name: 'Leaders' })).toBeInTheDocument();
  const passing = statRow('Passing Yards');
  expect(passing).toHaveTextContent(/MIA K\. McCord.*64.*7\/10.*DEN B\. Nix.*170.*17\/21, 1 TD/);
  const sacks = statRow('Sacks');
  expect(within(sacks).getByText('A. Singleton')).toBeInTheDocument();
  expect(within(sacks).queryByText(/MIA/)).toBeNull();
});

test('pairs leaders by team id, or by abbreviation when there is no id', () => {
  const pairs = pairLeaders([{ team: 'MIA', items: [leader('Passing Yards', 'K. McCord', '64', '', 1)] }], teams[0], teams[1]);
  expect(pairs).toEqual([{ category: 'Passing Yards', away: expect.objectContaining({ name: 'K. McCord' }), home: null }]);
});

test('nothing at all for a game ESPN has no stats for yet', () => {
  render(<GameStats summary={{ teams, statRows: [], leaders: [] }} />);
  expect(screen.queryByRole('heading')).toBeNull();
});
