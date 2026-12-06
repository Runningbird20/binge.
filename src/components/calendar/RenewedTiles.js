import { Link, useLocation } from 'react-router-dom';
import { posterSrc, posterSrcSet } from '../../utils/imageQuality';

// Renewed shows (no date yet) as poster tiles, like the cards on the media
// pages: the confirmed season is printed on the poster over the cards' hover
// gradient (.st-card-caption), always shown; hovering adds the title above
// it (without art the placeholder shows it). Each opens its title.
export default function RenewedTiles({ entries }) {
  const location = useLocation();
  return (
    <ul className="st-grid cal-renewed">
      {entries.map((entry) => (
        <li key={entry.id}>
          <Link to={entry.url} state={{ backgroundLocation: location }} className="st-card" aria-label={`${entry.title}, ${entry.detail}`}>
            <div className="st-card-poster">
              {entry.image ? (
                <img
                  src={posterSrc(entry.image)}
                  srcSet={posterSrcSet(entry.image)}
                  sizes="(max-width: 768px) 46vw, 240px"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="st-card-placeholder"><span>{entry.title}</span></div>
              )}
              <span className="st-card-caption" aria-hidden="true">
                {entry.image && <span className="st-card-caption-title">{entry.title}</span>}
                {entry.detail}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
