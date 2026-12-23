import LoadingBar from '../components/LoadingBar';
import SlidingTabs from '../components/SlidingTabs';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FilmSlate, MonitorPlay, Star, PencilSimple, Users, ClockCounterClockwise, Sparkle, SlidersHorizontal, CalendarBlank } from '@phosphor-icons/react';
import Navbar from '../components/Navbar';
import UserAvatar from '../components/UserAvatar';
import ProfileAvatar from '../components/ProfileAvatar';
import ThemedSelect from '../components/ThemedSelect';
import WatchlistStatusControl from '../components/WatchlistStatusControl';
import RatingArtifact, { computeStarRating, computeNormalizedScore } from '../components/RatingArtifact';
import { useAuth } from '../contexts/AuthContext';
import {
  addSupabaseWatchlistItem,
  deleteSupabaseRating,
  fetchSupabaseWatchlist,
  fetchSupabaseWatchlistStatusMap,
  fetchSupabaseRatings,
  updateSupabaseWatchlistStatus,
  removeSupabaseWatchlistItem,
} from '../utils/supabaseData';
import { STATUS_LABELS } from '../utils/watchlistStatus';
import { computeProgressBadge } from '../utils/continueWatching';
import { excludeRated, countCompleted, computeWatchMinutes, describeWatchTime, formatWatchTime, isFinished, splitFinished } from '../utils/libraryStats';
import { posterSrc, posterSrcSet } from '../utils/imageQuality';
import { tmdbGet, tmdbIdFromItem, tmdbImage, tmdbKind } from '../utils/tmdb';
import { getCached, setCached, buildUserDataCacheKey } from '../utils/sessionCache';
import { isRemovalPending, removeWithUndo } from '../components/UndoToast';

const TYPE_FILTERS = [
  { value: '', label: 'All', Icon: null },
  { value: 'movie', label: 'Movies', Icon: FilmSlate },
  { value: 'tv_show', label: 'Series', Icon: MonitorPlay },
];

// My List's status filter: finished titles have their own Watched tab.
const STATUS_FILTER_OPTIONS = [
  { value: '', label: 'All Statuses' },
  ...Object.entries(STATUS_LABELS)
    .filter(([value]) => !isFinished({ status: value }))
    .map(([value, label]) => ({ value, label })),
];

// A rating's Undo key: its table and row id.
function ratingKey(rating) {
  return `rating:${rating.media_type}:${rating.id}`;
}

// A rated title going back on My List: its leftover list row when it has one
// (see handleRatingChange), else a new row, else one the page didn't know of.
async function putOnList(rating, status, leftover) {
  if (leftover?.id) {
    await updateSupabaseWatchlistStatus(leftover.id, status);
    return { id: leftover.id, status };
  }
  try {
    return await addSupabaseWatchlistItem({ mediaType: rating.media_type, mediaId: rating.media_id, status });
  } catch (error) {
    const existing = (await fetchSupabaseWatchlistStatusMap(rating.media_type).catch(() => ({})))[rating.media_id];
    if (!existing?.id) throw error;
    await updateSupabaseWatchlistStatus(existing.id, status);
    return { id: existing.id, status };
  }
}

function getMediaUrl(item) {
  return item.media_type === 'tv_show' ? `/tv-show/${item.media_id}` : `/movie/${item.media_id}`;
}

function resolvePosterUrl(url) {
  if (!url) return null;
  try {
    if (url.includes('plex.tv')) {
      const inner = new URL(url).searchParams.get('url');
      if (inner) return decodeURIComponent(inner);
    }
  } catch { /* fall through */ }
  return url;
}

function TypeFilterBar({ value, onChange }) {
  return (
    <SlidingTabs className="st-tabs st-tabs--sm" role="group" aria-label="Filter by type">
      {TYPE_FILTERS.map((t) => (
        <button
          key={t.value}
          type="button"
          aria-pressed={value === t.value}
          className={`st-tab ${value === t.value ? 'active' : ''}`}
          onClick={() => onChange(t.value)}
        >
          {t.Icon && <t.Icon size={15} weight="bold" aria-hidden="true" />} {t.label}
        </button>
      ))}
    </SlidingTabs>
  );
}

// The title shows on hover, as on every poster card (none under the poster);
// without art the placeholder shows it.
function CardPoster({ item, children }) {
  const raw = resolvePosterUrl(item.poster_url || item.image_url);
  const title = item.title || '—';
  return (
    <div className="st-card-poster">
      {raw
        ? <img src={posterSrc(raw)} srcSet={posterSrcSet(raw)} sizes="(max-width: 768px) 46vw, 240px" alt="" loading="lazy" referrerPolicy="no-referrer" />
        : <div className="st-card-placeholder"><span>{title}</span></div>}
      {children}
      {raw && (
        <div className="st-card-hover" aria-hidden="true">
          <p className="st-card-hover-title">{title}</p>
        </div>
      )}
    </div>
  );
}

// My List and Watched: the status symbol in the poster's corner, as on the
// Movies/Series grid. Its menu changes the status; choosing the current one
// takes the title off the list (with Undo). A title still on its way from
// Ratings & Reviews (pendingMove) can't be changed until it's saved.
function WatchlistCard({ item, location, onStatusChange, onRemove }) {
  const progressBadge = computeProgressBadge(item);

  return (
    <article className="st-grid-cell pf-card">
      <div className="pf-card-poster-wrap">
        <Link to={getMediaUrl(item)} state={{ backgroundLocation: location }} className="st-card" aria-label={item.title}>
          <CardPoster item={item}>
            {progressBadge && <span className="st-badge">{progressBadge}</span>}
          </CardPoster>
        </Link>
        <div className="st-grid-status">
          <WatchlistStatusControl
            mediaType={item.media_type}
            title={item.title}
            status={item.status}
            disabled={Boolean(item.pendingMove)}
            onChange={(nextStatus) => onStatusChange(item, nextStatus)}
            onRemove={() => onRemove(item)}
          />
        </div>
      </div>
    </article>
  );
}

const WATCHLIST_PAGE_SIZE = 49;

function PaginationBar({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="profile-pagination">
      <button
        type="button"
        className="btn-ghost btn-sm"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 0}
        aria-label="Previous page"
      >
        ‹ Prev
      </button>
      <span className="profile-pagination-label">Page {page + 1} of {totalPages}</span>
      <button
        type="button"
        className="btn-ghost btn-sm"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages - 1}
        aria-label="Next page"
      >
        Next ›
      </button>
    </div>
  );
}

// My List and Watched share this grid. statusOptions: the status filter
// (none on Watched, where everything is finished); empty: what to say when
// there's nothing at all, and hint: a line under the count.
function WatchlistTab({
  items,
  loading,
  location,
  typeFilter,
  onTypeFilterChange,
  statusFilter = '',
  onStatusFilterChange,
  statusOptions = null,
  onStatusChange,
  onRemove,
  empty = null,
  hint = '',
}) {
  const [page, setPage] = useState(0);

  const filtered = items.filter((item) => (
    (!typeFilter || item.media_type === typeFilter)
    && (!statusFilter || item.status === statusFilter)
  ));

  const totalPages = Math.max(1, Math.ceil(filtered.length / WATCHLIST_PAGE_SIZE));
  const clampedPage = Math.min(page, totalPages - 1);
  const pageItems = filtered.slice(
    clampedPage * WATCHLIST_PAGE_SIZE,
    clampedPage * WATCHLIST_PAGE_SIZE + WATCHLIST_PAGE_SIZE,
  );

  useEffect(() => { setPage(0); }, [typeFilter, statusFilter]);

  return (
    <>
      <div className="pf-controls">
        <TypeFilterBar value={typeFilter} onChange={onTypeFilterChange} />
        {statusOptions && (
          <ThemedSelect
            className="filter-input"
            aria-label="Filter by status"
            value={statusFilter}
            options={statusOptions}
            onChange={(event) => onStatusFilterChange(event.target.value)}
          />
        )}
      </div>
      <p className="pf-count">
        {filtered.length} title{filtered.length === 1 ? '' : 's'}
        {hint && filtered.length > 0 ? ` · ${hint}` : ''}
      </p>

      {loading ? (
        <LoadingBar label="Loading your library..." />
      ) : filtered.length === 0 ? (
        <div className="pf-empty">
          <p>{items.length === 0 ? (empty?.title || 'Your list is empty.') : 'No saved titles match this filter.'}</p>
          {items.length === 0 && empty?.text && <p className="td-muted">{empty.text}</p>}
          {items.length === 0 && !empty && (
            <div className="pf-empty-actions">
              <Link to="/movies" className="st-btn st-btn--ghost">Browse movies</Link>
              <Link to="/tv-shows" className="st-btn st-btn--ghost">Browse series</Link>
            </div>
          )}
        </div>
      ) : (
        <>
          <PaginationBar page={clampedPage} totalPages={totalPages} onPageChange={setPage} />
          <div className="st-grid">
            {pageItems.map((item) => (
              <WatchlistCard
                key={item.id}
                item={item}
                location={location}
                onStatusChange={onStatusChange}
                onRemove={onRemove}
              />
            ))}
          </div>
          <PaginationBar page={clampedPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </>
  );
}

// A rating counts as Watched, so its corner shows the green check. Choosing
// Watched again takes the rating off; Plan to Watch or Watching takes it off
// and puts the title back on My List with that status (onChange).
function RatingCard({ rating, location, onChange }) {
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const stars = computeStarRating(rating.media_type, rating);

  return (
    <article className="st-grid-cell pf-card">
      <div className="pf-card-poster-wrap">
        <Link to={getMediaUrl(rating)} state={{ backgroundLocation: location }} className="st-card" aria-label={rating.title}>
          <CardPoster item={rating}>
            {stars != null && (
              <span className="pf-stars" aria-label={`Rated ${stars} out of 5`}>
                <Star size={13} weight="fill" /> {Number(stars).toFixed(1)}
              </span>
            )}
          </CardPoster>
        </Link>
        <div className="st-grid-status">
          <WatchlistStatusControl
            mediaType={rating.media_type}
            title={rating.title}
            status="watched"
            controlLabel={`Status for ${rating.title}: Watched (rated)`}
            tooltip="Rated, so Watched (choose it again to remove the rating)"
            onChange={(nextStatus) => onChange(rating, nextStatus)}
            onRemove={() => onChange(rating, null)}
          />
        </div>
      </div>
      <button type="button" className="pf-link-btn" onClick={() => setBreakdownOpen((open) => !open)}>
        {breakdownOpen ? 'Hide breakdown' : 'View breakdown'}
      </button>
      {breakdownOpen && <RatingArtifact mediaType={rating.media_type} scores={rating} size={170} />}
    </article>
  );
}

function RatingsTab({ items, loading, location, typeFilter, onTypeFilterChange, sort, onSortChange, onChange }) {
  const filtered = useMemo(() => {
    const byType = typeFilter ? items.filter((r) => r.media_type === typeFilter) : items;
    const sorted = [...byType];
    if (sort === 'score_desc') {
      sorted.sort((a, b) => (computeNormalizedScore(b.media_type, b) || 0) - (computeNormalizedScore(a.media_type, a) || 0));
    } else if (sort === 'score_asc') {
      sorted.sort((a, b) => (computeNormalizedScore(a.media_type, a) || 0) - (computeNormalizedScore(b.media_type, b) || 0));
    } else if (sort === 'title') {
      sorted.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else {
      sorted.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    }
    return sorted;
  }, [items, typeFilter, sort]);

  return (
    <>
      <div className="pf-controls">
        <TypeFilterBar value={typeFilter} onChange={onTypeFilterChange} />
        <ThemedSelect
          className="filter-input"
          aria-label="Sort ratings"
          value={sort}
          options={[
            { value: 'recent', label: 'Most Recent' },
            { value: 'score_desc', label: 'Highest Rated' },
            { value: 'score_asc', label: 'Lowest Rated' },
            { value: 'title', label: 'Title A-Z' },
          ]}
          onChange={(event) => onSortChange(event.target.value)}
        />
      </div>

      {loading ? (
        <LoadingBar label="Loading your ratings..." />
      ) : filtered.length === 0 ? (
        <div className="pf-empty">
          <p>No ratings yet{typeFilter ? ' for this type' : ''}.</p>
          <p className="td-muted">Open any title and tap the star to rate it — ratings shape your recommendations.</p>
        </div>
      ) : (
        <div className="st-grid">
          {filtered.map((rating) => (
            <RatingCard key={`${rating.media_type}-${rating.media_id}`} rating={rating} location={location} onChange={onChange} />
          ))}
        </div>
      )}
    </>
  );
}

export default function Profile() {
  const { user, activeProfile } = useAuth();
  const location = useLocation();
  const [watchlist, setWatchlist] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('watchlist');
  const [wlTypeFilter, setWlTypeFilter] = useState('');
  const [wlStatusFilter, setWlStatusFilter] = useState('');
  const [watchedTypeFilter, setWatchedTypeFilter] = useState('');
  const [ratingsTypeFilter, setRatingsTypeFilter] = useState('');
  const [ratingsSort, setRatingsSort] = useState('recent');

  const userId = user?.id;
  const profileId = activeProfile?.id || null;

  useEffect(() => {
    let cancelled = false;
    const cacheKey = buildUserDataCacheKey('profile-stats', userId, profileId);

    // Stale-while-revalidate: hydrate instantly from cache if we have it,
    // then always still fetch fresh in the background to self-heal.
    const cached = getCached(cacheKey);
    if (cached) {
      setWatchlist(cached.watchlist.filter((entry) => !isRemovalPending(`watchlist:${entry.id}`)));
      setRatings(cached.ratings.filter((rating) => !isRemovalPending(ratingKey(rating))));
      setLoading(false);
    } else {
      setLoading(true);
    }

    async function load() {
      const [watchlistResult, ratingsResult] = await Promise.allSettled([
        fetchSupabaseWatchlist(),
        fetchSupabaseRatings(),
      ]);
      if (cancelled) return;
      const nextWatchlist = (watchlistResult.status === 'fulfilled' ? watchlistResult.value : [])
        .filter((entry) => !isRemovalPending(`watchlist:${entry.id}`));
      const nextRatings = (ratingsResult.status === 'fulfilled' ? ratingsResult.value : [])
        .filter((rating) => !isRemovalPending(ratingKey(rating)));
      setWatchlist(nextWatchlist);
      setRatings(nextRatings);
      setLoading(false);
      setCached(cacheKey, { watchlist: nextWatchlist, ratings: nextRatings });
    }

    load();
    return () => { cancelled = true; };
  }, [userId, profileId]);

  function handleStatusChange(item, nextStatus) {
    setWatchlist((current) => current.map((entry) => (
      entry.id === item.id ? { ...entry, status: nextStatus } : entry
    )));
    updateSupabaseWatchlistStatus(item.id, nextStatus).catch((error) => {
      window.alert(error.message);
      setWatchlist((current) => current.map((entry) => (
        entry.id === item.id ? { ...entry, status: item.status } : entry
      )));
    });
  }

  // Off the page at once (no confirm: the popup has Undo); deleted when the
  // popup runs out.
  function handleRemove(item) {
    const index = watchlist.findIndex((entry) => entry.id === item.id);
    setWatchlist((current) => current.filter((entry) => entry.id !== item.id));
    removeWithUndo({
      key: `watchlist:${item.id}`,
      message: `Removed “${item.title || 'that'}” from your library.`,
      onUndo: () => setWatchlist((current) => (current.some((entry) => entry.id === item.id)
        ? current
        : [...current.slice(0, Math.max(0, index)), item, ...current.slice(Math.max(0, index))])),
      onCommit: () => removeSupabaseWatchlistItem(item.id),
    });
  }

  // Ratings & Reviews' corner control: off the tab at once, and with a status
  // (Plan to Watch, Watching) onto My List at once too, as a placeholder whose
  // control waits. Nothing is written until the Undo popup runs out. A list
  // row left over from before the title was rated (rating takes it off, but
  // best-effort) is hidden with the rating, then reused for the new status or
  // deleted with the rating, so the title doesn't turn up under Watched.
  function handleRatingChange(rating, nextStatus) {
    const key = ratingKey(rating);
    const index = ratings.findIndex((entry) => ratingKey(entry) === key);
    const sameTitle = (entry) => entry.media_type === rating.media_type && String(entry.media_id) === String(rating.media_id);
    const leftovers = watchlist.filter(sameTitle);
    const listId = `moving:${key}`;
    const title = rating.title || 'that';
    setRatings((current) => current.filter((entry) => ratingKey(entry) !== key));
    setWatchlist((current) => [
      ...(nextStatus ? [{ ...rating, id: listId, status: nextStatus, pendingMove: true }] : []),
      ...current.filter((entry) => !sameTitle(entry)),
    ]);
    removeWithUndo({
      key,
      message: nextStatus
        ? `Moved “${title}” to My List as ${STATUS_LABELS[nextStatus]}, without its rating.`
        : `Removed your rating of “${title}”.`,
      onUndo: () => {
        setRatings((current) => (current.some((entry) => ratingKey(entry) === key)
          ? current
          : [...current.slice(0, Math.max(0, index)), rating, ...current.slice(Math.max(0, index))]));
        setWatchlist((current) => [
          ...current.filter((entry) => entry.id !== listId),
          ...leftovers.filter((row) => !current.some((entry) => entry.id === row.id)),
        ]);
      },
      // The list row first, then the rating: if deleting the rating fails, it
      // stays (and Undo puts the page back, where it hides the row again).
      onCommit: async () => {
        const saved = nextStatus ? await putOnList(rating, nextStatus, leftovers[0]) : null;
        await deleteSupabaseRating({ mediaType: rating.media_type, id: rating.id });
        if (saved) {
          setWatchlist((current) => current.map((entry) => (
            entry.id === listId ? { ...entry, id: saved.id, status: saved.status || nextStatus, pendingMove: false } : entry
          )));
        } else {
          await Promise.all(leftovers.map((row) => removeSupabaseWatchlistItem(row.id))).catch(() => {});
        }
      },
    });
  }

  // Rated titles move to the Ratings & Reviews tab, so exclude them from the
  // watchlist tab (display, count, and the in-progress stat).
  const libraryWatchlist = useMemo(() => excludeRated(watchlist, ratings), [watchlist, ratings]);
  // Finished but unrated titles have their own Watched tab, so My List keeps
  // to what's still to watch or in progress.
  const { list: myList, finished: watchedUnrated } = useMemo(() => splitFinished(libraryWatchlist), [libraryWatchlist]);

  const stats = useMemo(() => {
    const completed = countCompleted(watchlist, ratings);
    const inProgress = libraryWatchlist.filter((i) => i.status === 'watching').length;
    const scores = ratings.map((r) => computeStarRating(r.media_type, r)).filter((s) => s != null);
    const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '—';
    return { completed, inProgress, avg, totalRatings: ratings.length, minutes: computeWatchMinutes(watchlist, ratings) };
  }, [watchlist, ratings, libraryWatchlist]);

  // Top genres across highly rated + finished titles — a quick "taste DNA".
  const taste = useMemo(() => {
    const weights = new Map();
    const add = (genreText, weight) => String(genreText || '').split(',').map((g) => g.trim()).filter(Boolean)
      .forEach((genre) => weights.set(genre, (weights.get(genre) || 0) + weight));
    ratings.forEach((rating) => add(rating.genre, (computeStarRating(rating.media_type, rating) || 3) - 2.5));
    watchlist.forEach((item) => add(item.genre, item.status === 'watched' ? 1 : 0.3));
    return [...weights.entries()].filter(([, w]) => w > 0).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([g]) => g);
  }, [ratings, watchlist]);

  // Banner art from the profile's top-rated movie/series.
  const [bannerUrl, setBannerUrl] = useState(null);
  const favorite = useMemo(() => [...ratings]
    .filter((rating) => tmdbIdFromItem(rating))
    .sort((a, b) => (computeStarRating(b.media_type, b) || 0) - (computeStarRating(a.media_type, a) || 0))[0] || null, [ratings]);
  useEffect(() => {
    if (!favorite) { setBannerUrl(null); return undefined; }
    let cancelled = false;
    tmdbGet(`/${tmdbKind(favorite.media_type)}/${tmdbIdFromItem(favorite)}`).then((data) => {
      if (!cancelled) setBannerUrl(data?.backdrop_path ? tmdbImage(data.backdrop_path, 'w1280') : null);
    });
    return () => { cancelled = true; };
  }, [favorite]);

  const displayName = activeProfile?.name || user?.username;

  return (
    <div className="app-layout">
      <Navbar />
      <main className="page-content pf-page">
        <header className="pf-hero">
          {bannerUrl && <img className="pf-hero-bg" src={bannerUrl} alt="" aria-hidden="true" referrerPolicy="no-referrer" />}
          <div className="pf-hero-scrim" aria-hidden="true" />
          <div className="pf-hero-main">
            <div className="pf-avatar">
              {activeProfile
                ? <ProfileAvatar profile={activeProfile} size={104} />
                : <UserAvatar avatarUrl={user?.avatarUrl} name={user?.username} size="lg" />}
            </div>
            <div className="pf-identity">
              <h1 className="pf-name">{displayName}</h1>
              {user?.bio && <p className="pf-bio">{user.bio}</p>}
              <div className="pf-actions">
                <Link to="/account-settings" className="genre-chip pf-action-link"><PencilSimple size={16} weight="bold" /> Edit profile</Link>
                <Link to="/settings" className="genre-chip pf-action-link"><SlidersHorizontal size={16} weight="bold" /> Settings</Link>
                <Link to="/profiles" className="genre-chip pf-action-link"><Users size={16} weight="bold" /> Switch profile</Link>
                <Link to="/calendar" className="genre-chip pf-action-link"><CalendarBlank size={16} weight="bold" /> Release calendar</Link>
                <Link to="/history" className="genre-chip pf-action-link"><ClockCounterClockwise size={16} weight="bold" /> Watch history</Link>
                <Link to="/wrapped" className="genre-chip pf-action-link"><Sparkle size={16} weight="bold" /> Your {new Date().getFullYear()} Wrapped</Link>
              </div>
            </div>
          </div>
          <dl className="pf-stats">
            <div className="pf-stat--time">
              <dt>Time watched:</dt>
              <dd><span aria-hidden="true">{formatWatchTime(stats.minutes)}</span><span className="sr-only">{describeWatchTime(stats.minutes)}</span></dd>
            </div>
            <div><dt>Completed</dt><dd>{stats.completed}</dd></div>
            <div><dt>In progress</dt><dd>{stats.inProgress}</dd></div>
            <div><dt>Ratings</dt><dd>{stats.totalRatings}</dd></div>
            <div><dt>Avg score</dt><dd>{stats.avg}</dd></div>
          </dl>
          {taste.length > 0 && (
            <div className="pf-hero-foot">
              <div className="pf-taste">
                <span className="pf-taste-label">Your taste</span>
                {taste.map((genre) => <span key={genre} className="st-chip">{genre}</span>)}
              </div>
            </div>
          )}
        </header>

        <section className="pf-section">
          <SlidingTabs className="st-tabs" role="tablist" aria-label="Library">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'watchlist'}
              className={`st-tab ${activeTab === 'watchlist' ? 'active' : ''}`}
              onClick={() => setActiveTab('watchlist')}
            >
              My List <span className="pf-tab-count">{myList.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'watched'}
              className={`st-tab ${activeTab === 'watched' ? 'active' : ''}`}
              onClick={() => setActiveTab('watched')}
            >
              Watched <span className="pf-tab-count">{watchedUnrated.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ratings'}
              className={`st-tab ${activeTab === 'ratings' ? 'active' : ''}`}
              onClick={() => setActiveTab('ratings')}
            >
              {/* "Ratings" on phones, where three full labels don't fit. */}
              <span className="pf-tab-full">Ratings &amp; Reviews</span><span className="pf-tab-short">Ratings</span> <span className="pf-tab-count">{ratings.length}</span>
            </button>
          </SlidingTabs>

          {activeTab === 'watchlist' && (
            <WatchlistTab
              items={myList}
              loading={loading}
              location={location}
              typeFilter={wlTypeFilter}
              onTypeFilterChange={setWlTypeFilter}
              statusFilter={wlStatusFilter}
              onStatusFilterChange={setWlStatusFilter}
              statusOptions={STATUS_FILTER_OPTIONS}
              onStatusChange={handleStatusChange}
              onRemove={handleRemove}
            />
          )}
          {activeTab === 'watched' && (
            <WatchlistTab
              items={watchedUnrated}
              loading={loading}
              location={location}
              typeFilter={watchedTypeFilter}
              onTypeFilterChange={setWatchedTypeFilter}
              onStatusChange={handleStatusChange}
              onRemove={handleRemove}
              hint="rate one to move it to Ratings & Reviews"
              empty={{
                title: 'Nothing watched and unrated.',
                text: 'Titles you mark Watched wait here until you rate them.',
              }}
            />
          )}
          {activeTab === 'ratings' && (
            <RatingsTab
              items={ratings}
              loading={loading}
              location={location}
              typeFilter={ratingsTypeFilter}
              onTypeFilterChange={setRatingsTypeFilter}
              sort={ratingsSort}
              onSortChange={setRatingsSort}
              onChange={handleRatingChange}
            />
          )}
        </section>
      </main>
    </div>
  );
}
