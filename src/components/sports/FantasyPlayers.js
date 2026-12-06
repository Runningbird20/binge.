// "x Players": how many players on this profile's fantasy teams are in a
// game, shown next to its live badge (game cards, the spotlight, the score
// panel). The Sports page loads the rosters once into this context, from the
// same cached league requests as "Your fantasy teams", and every game counts
// from its ESPN path (which fantasy sport) and its two teams.
import { createContext, useContext, useEffect, useState } from 'react';
import { FANTASY_EVENT, fantasyGameFor, fetchFantasyLeague, loadFantasy, pickMyTeam, playingInGame } from '../../utils/fantasy';

// { [fantasy game]: players[] }, each player once even when two of your
// teams have them; null while loading or without fantasy teams.
export const FantasyPlayers = createContext(null);

// Rosters change with a trade or a waiver claim, not during a game.
const REFRESH_MS = 5 * 60_000;

export function rostersByGame(results) {
  const byGame = {};
  for (const result of results) {
    if (!result?.team) continue;
    const players = byGame[result.game] || (byGame[result.game] = new Map());
    for (const player of result.team.roster || []) players.set(String(player.id), player);
  }
  return Object.fromEntries(Object.entries(byGame).map(([game, players]) => [game, [...players.values()]]));
}

export function useFantasyRosters() {
  const [rosters, setRosters] = useState(null);
  useEffect(() => {
    let alive = true;
    let run = 0;
    let timer = null;
    async function load() {
      const mine = ++run;
      clearTimeout(timer);
      const { teams = [] } = await loadFantasy();
      const results = await Promise.all(teams.map((entry) => fetchFantasyLeague(entry.game, entry)
        .then((data) => ({ game: entry.game, team: pickMyTeam(data, entry) }))
        .catch(() => null)));
      if (!alive || mine !== run) return;
      setRosters(rostersByGame(results));
      if (teams.length) timer = setTimeout(load, REFRESH_MS);
    }
    load();
    window.addEventListener(FANTASY_EVENT, load);
    return () => {
      alive = false;
      clearTimeout(timer);
      window.removeEventListener(FANTASY_EVENT, load);
    };
  }, []);
  return rosters;
}

export function countFantasyPlayers(rosters, espnPath, teams) {
  const players = rosters?.[fantasyGameFor(espnPath)];
  if (!players?.length || !teams?.length) return 0;
  return players.filter((player) => playingInGame(player, teams)).length;
}

export function useFantasyCount(espnPath, teams) {
  return countFantasyPlayers(useContext(FantasyPlayers), espnPath, teams);
}

export const fantasyCountWords = (count) => `${count} of your fantasy players`;

export function FantasyCount({ count }) {
  if (!count) return null;
  return (
    <span className="st-fantasy-count" title={`${fantasyCountWords(count)} ${count === 1 ? 'is' : 'are'} in this game`}>
      {count} {count === 1 ? 'Player' : 'Players'}
      <span className="sr-only"> from your fantasy teams</span>
    </span>
  );
}
