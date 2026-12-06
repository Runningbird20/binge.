// The game's stats in the live score panel: the team stats that matter for
// the sport, each with a bar of how the two teams split it in their colors,
// then each team's leaders side by side with their pictures. Away on the
// left, home on the right, as in the line score.
import PlayerFace from '../PlayerFace';
import { statShare } from '../../utils/liveScores';
import { statBarColors } from '../../utils/teamColors';

// Each team with its logo and, when the bars are in team colors, a swatch of
// its color.
function TeamKey({ away, home, colors }) {
  return (
    <div className="st-gs-key" aria-hidden="true">
      {[away, home].map((team, index) => (
        <span key={team?.id ?? index} className={`st-gs-key-team${index ? ' home' : ''}`}>
          {team?.logo && <img src={team.logo} alt="" loading="lazy" />}
          {team?.short}
          {colors && <i className="st-gs-swatch" style={{ background: colors[index] }} />}
        </span>
      ))}
    </div>
  );
}

function StatRow({ row, away, home, colors }) {
  const share = statShare(row.away, row.home);
  const more = share == null || share === 0.5 ? null : share > 0.5 ? 'away' : 'home';
  return (
    <li className="st-gs-stat">
      <span className={`st-gs-value${more === 'away' ? ' more' : ''}`}><span className="sr-only">{away?.short} </span><b>{row.away}</b></span>
      <span className="st-gs-label">{row.label}</span>
      <span className={`st-gs-value home${more === 'home' ? ' more' : ''}`}><span className="sr-only">{home?.short} </span><b>{row.home}</b></span>
      {share != null && (
        <span className="st-gs-bar" aria-hidden="true">
          <i className={more === 'away' ? 'more' : ''} style={{ flexGrow: share, background: colors?.[0] }} />
          <i className={more === 'home' ? 'more' : ''} style={{ flexGrow: 1 - share, background: colors?.[1] }} />
        </span>
      )}
    </li>
  );
}

// The two teams' leaders per category ("Passing Yards"), in ESPN's order.
export function pairLeaders(leaders, away, home) {
  const groupOf = (team) => (leaders || []).find((group) => (
    (group.teamId && team?.id != null && group.teamId === String(team.id)) || (group.team && group.team === team?.short)
  ));
  const sides = [groupOf(away), groupOf(home)];
  const categories = [...new Set(sides.flatMap((group) => (group?.items || []).map((item) => item.category)))];
  return categories.map((category) => {
    const [a, h] = sides.map((group) => group?.items.find((item) => item.category === category) || null);
    return { category, away: a, home: h };
  });
}

function Leader({ leader, team }) {
  if (!leader) return <span className="st-gs-leader none" />;
  return (
    <span className="st-gs-leader">
      <PlayerFace className="st-gs-face" src={leader.headshot} name={leader.name} />
      <span className="st-gs-leader-text">
        <span className="st-gs-leader-name">
          <span className="sr-only">{team?.short} </span><span className="st-gs-name">{leader.name}</span>
          {leader.position && <span className="st-gs-position">{leader.position}</span>}
        </span>
        <span className="st-gs-leader-line"><b>{leader.stat}</b>{leader.detail && <span>{leader.detail}</span>}</span>
      </span>
    </span>
  );
}

export default function GameStats({ summary }) {
  const [away, home] = summary.teams;
  const rows = summary.statRows || [];
  const leaders = pairLeaders(summary.leaders, away, home);
  // Each team's bar in its own color; without colors, the bigger share bright.
  const colors = statBarColors(away, home);
  return (
    <>
      {rows.length > 0 && (
        <section className="st-ls-section" aria-labelledby="st-gs-stats-title">
          <h3 id="st-gs-stats-title" className="st-ls-heading">Team stats</h3>
          <div className="st-ls-card">
            <TeamKey away={away} home={home} colors={colors} />
            <ul className="st-gs-stats">{rows.map((row) => <StatRow key={row.key || row.label} row={row} away={away} home={home} colors={colors} />)}</ul>
          </div>
        </section>
      )}
      {leaders.length > 0 && (
        <section className="st-ls-section" aria-labelledby="st-gs-leaders-title">
          <h3 id="st-gs-leaders-title" className="st-ls-heading">Leaders</h3>
          <ul className="st-ls-card st-gs-leaders">
            {leaders.map((pair) => (
              <li key={pair.category} className="st-gs-category">
                <p className="st-gs-category-name">{pair.category}</p>
                <div className="st-gs-pair">
                  <Leader leader={pair.away} team={away} />
                  <Leader leader={pair.home} team={home} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
