import LoadingBar from './LoadingBar';
import ThemedSelect from './ThemedSelect';
// "Your fantasy teams" under the live score: every ESPN Fantasy team this
// profile tracks for the sport being watched (utils/fantasy.js), each with
// this week's matchup and the players who are in this game, points updating
// while it's live. Adding a team uses the same form as the Sports page board.
import { useEffect, useState } from 'react';
import { Plus } from '@phosphor-icons/react';
import { FantasyTeamForm } from './FantasyBoard';
import Face from './PlayerFace';
import {
  fantasyGameFor, fetchFantasyLeague, FANTASY_EVENT, formatPoints, GAME_LABELS, injuryLabel, isBenchSlot, loadFantasy,
  playerImage, playingInGame, setFantasyTeam, slotName, summarizeTeam,
} from '../utils/fantasy';

const LIVE_POLL_MS = 30_000;

const recordOf = (team) => (team?.record ? [team.record.wins, team.record.losses, team.record.ties || null].filter((n) => n != null).join('–') : '');

// One side of this week's matchup, as a scoreboard row.
function MatchupSide({ team, points, leading, mine = false }) {
  const Name = mine ? 'h4' : 'p';
  return (
    <div className={`st-fr-side${mine ? ' mine' : ''}${leading ? ' leading' : ''}`}>
      <Face className="st-fr-logo" src={team.logo} name={team.abbrev || team.name} />
      <span className="st-fr-side-id">
        <Name className="st-fr-team-name">{team.name}</Name>
        <span className="st-fr-team-meta">{[recordOf(team), mine ? null : team.owner].filter(Boolean).join(' · ')}</span>
      </span>
      <strong className="st-fr-score">{formatPoints(points)}</strong>
    </div>
  );
}

// Your team against this week's opponent, the leader's score marked, and a
// bar of each side's share of the points so far.
function Matchup({ game, data, summary }) {
  const { team, opponent, points, opponentPoints } = summary;
  const against = opponent && opponentPoints != null;
  const total = (points || 0) + (opponentPoints || 0);
  const share = total > 0 ? (points || 0) / total : 0.5;
  const leader = against && points !== opponentPoints ? (points > opponentPoints ? 'mine' : 'theirs') : null;
  const period = data.week ? `${game === 'ffl' ? 'Week' : 'Matchup'} ${data.week}` : '';
  return (
    <div className="st-fr-matchup">
      <MatchupSide team={team} points={points} leading={leader === 'mine'} mine />
      {against && <MatchupSide team={opponent} points={opponentPoints} leading={leader === 'theirs'} />}
      {against && (
        <div
          className="st-fr-share"
          role="img"
          aria-label={`${team.name} has ${Math.round(share * 100)}% of the points in this matchup`}
        >
          <span style={{ width: `${share * 100}%` }} />
        </div>
      )}
      {(data.leagueName || period) && <p className="st-fr-league">{[data.leagueName, period].filter(Boolean).join(' · ')}</p>}
    </div>
  );
}

// A player in this game: picture, slot, pro team, injury, points so far
// against the projection (the bar turns green once they've beaten it).
function PlayerRow({ game, player }) {
  const bench = isBenchSlot(game, player.slotId);
  const injury = injuryLabel(player.injury);
  const scored = player.points != null;
  const pace = scored && player.projected > 0 ? Math.min(1, player.points / player.projected) : null;
  return (
    <li className={`st-fr-player${bench ? ' bench' : ''}`}>
      <Face className="st-fr-face" src={playerImage(game, player)} name={player.name} />
      <span className="st-fr-who">
        <strong className="st-fr-name">{player.name}</strong>
        <span className="st-fr-meta">
          <span className="st-fr-slot">{slotName(game, player.slotId)}</span>
          {player.proTeam && <span>{player.proTeam}</span>}
          {injury && <span className="st-fr-injury">{injury}</span>}
        </span>
      </span>
      <span className={`st-fr-points${scored ? '' : ' projected'}`}>
        {scored ? <strong>{formatPoints(player.points)}</strong> : player.projected != null && <strong>{formatPoints(player.projected)}</strong>}
        {player.projected != null && <span>{scored ? `of ${formatPoints(player.projected)}` : 'proj'}</span>}
      </span>
      {pace != null && (
        <span className={`st-fr-pace${player.points >= player.projected ? ' beat' : ''}`} aria-hidden="true">
          <span style={{ width: `${pace * 100}%` }} />
        </span>
      )}
    </li>
  );
}

function TrackedTeam({ entry, gameTeams, live, onNeedsLogin }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let timer = null;
    async function load(fresh) {
      try {
        const next = await fetchFantasyLeague(entry.game, entry, { fresh });
        if (!cancelled) { setData(next); setError(null); }
      } catch (err) {
        if (!cancelled) setError(err);
      }
      if (!cancelled && live) timer = setTimeout(() => load(true), LIVE_POLL_MS);
    }
    load(false);
    return () => { cancelled = true; clearTimeout(timer); };
  // entry is a new object every render; fetchFantasyLeague only uses these ids.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry.game, entry.leagueId, entry.teamId, live]);

  if (error) {
    return (
      <div className="st-fr-team">
        <p className="st-fr-note" role="alert">{error.message}</p>
        {error.needsCredentials && <button type="button" className="st-fr-edit" onClick={onNeedsLogin}>Add ESPN login</button>}
      </div>
    );
  }
  if (!data) return <LoadingBar compact label="Loading roster…" />;
  const summary = summarizeTeam(entry.game, data, entry);
  if (!summary) {
    return (
      <label className="st-fr-field">
        <span>Which team is yours in {data.leagueName || 'this league'}?</span>
        <ThemedSelect aria-label="Choose your fantasy team" value="" onChange={(e) => setFantasyTeam(entry, Number(e.target.value)).catch(() => {})}
            options={[{ value: '', label: 'Choose your team', disabled: true }, ...data.teams.map((team) => ({ value: team.id, label: `${team.name}${team.owner ? ` (${team.owner})` : ''}` }))]} />
      </label>
    );
  }

  const inGame = summary.roster.filter((player) => playingInGame(player, gameTeams));
  return (
    <div className="st-fr-team">
      <Matchup game={entry.game} data={data} summary={summary} />
      <h5 className="st-fr-subhead">
        {live && inGame.length > 0 && <span className="st-live-dot" aria-hidden="true" />}
        In this game
        {inGame.length > 0 && <span className="st-fr-count">{inGame.length}</span>}
      </h5>
      {inGame.length > 0 ? (
        <ul className="st-fr-list">{inGame.map((player) => <PlayerRow key={player.id} game={entry.game} player={player} />)}</ul>
      ) : (
        <p className="st-fr-sub">None of this team&rsquo;s players are in this game.</p>
      )}
    </div>
  );
}

export default function FantasyRoster({ espnPath, gameTeams, live }) {
  const game = fantasyGameFor(espnPath);
  const [saved, setSaved] = useState(undefined); // undefined = loading
  const [adding, setAdding] = useState(false);
  const [askLogin, setAskLogin] = useState(false);

  useEffect(() => {
    if (!game) return undefined;
    let cancelled = false;
    const load = () => loadFantasy().then((next) => { if (!cancelled) setSaved(next); });
    load();
    window.addEventListener(FANTASY_EVENT, load);
    return () => { cancelled = true; window.removeEventListener(FANTASY_EVENT, load); };
  }, [game]);

  if (!game) return null;
  const sport = GAME_LABELS[game].toLowerCase();
  const teams = (saved?.teams || []).filter((entry) => entry.game === game);

  let body;
  if (adding) {
    body = <FantasyTeamForm presetGame={game} login={saved?.login} signedIn={saved?.signedIn} askLogin={askLogin} onDone={() => { setAdding(false); setAskLogin(false); }} />;
  } else if (saved === undefined) {
    body = <LoadingBar compact label="Loading roster…" />;
  } else if (!teams.length) {
    body = <p className="st-fr-note">Add your ESPN {sport} teams to see your players during {sport} games.</p>;
  } else {
    body = teams.map((entry) => (
      <TrackedTeam key={entry.key} entry={entry} gameTeams={gameTeams} live={live} onNeedsLogin={() => { setAskLogin(true); setAdding(true); }} />
    ));
  }

  return (
    <section className="st-fr" aria-label={`Your fantasy ${sport} teams`}>
      {body}
      {!adding && saved !== undefined && (
        <button type="button" className="st-btn st-btn--ghost st-btn--small st-fr-add" onClick={() => { setAskLogin(false); setAdding(true); }}>
          <Plus size={14} weight="bold" /> {teams.length ? `Add another ${sport} team` : `Add an ESPN ${sport} team`}
        </button>
      )}
    </section>
  );
}
