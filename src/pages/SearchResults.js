import LoadingBar from '../components/LoadingBar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ClockCounterClockwise, MagnifyingGlass, Trophy, X } from '@phosphor-icons/react';
import { askBinge } from '../utils/aiSearch';
import Navbar from '../components/Navbar';
import BrowseHero from '../components/BrowseHero';
import { api } from '../api';
import ThemedSelect from '../components/ThemedSelect';
import { filterItems, filterOptions, hasFilters, mediaTypeOf, readFilters } from '../utils/searchFilters';
import { blendSearch, rankPool, resultKey, titleStrength } from '../utils/searchBlend';
import { createSearchFeed } from '../utils/searchFeed';
import TitleCard, { titleUrl } from '../components/TitleCard';
import { fetchTrending, tmdbImage } from '../utils/tmdb';
import { resolveTmdbItems } from '../utils/catalogLookup';
import { fetchTasteProfile } from '../utils/personalization';
import { maturityRestriction } from '../utils/kidsMode';
import { useAuth } from '../contexts/AuthContext';
import { filterSearchPayload } from '../utils/searchMaturity';
import {
  addRecentSearch, clearRecentSearches, getRecentSearches, isGameLive, removeRecentSearch, searchGames, searchPerson,
} from '../utils/searchExtras';

// Search, the way the big services do it (the research behind it is in
// utils/searchBlend.js and utils/searchFeed.js):
//   - results change as you type (Spotify, Netflix);
//   - the thing you named gets a spotlight: the title, the person, or what
//     Ask binge. understood from a request;
//   - a title binge. doesn't carry says so and shows what's like it (Netflix);
//   - related searches to explore from (Netflix's "Explore titles related to");
//   - one grid that keeps loading as you scroll, never a dead end.

// How long the page waits for Ask binge. before showing the other results
// without it (its picks then go at the end, so nothing on screen moves).
const AI_WAIT_MS = 5000;
// Typing pauses before the URL (and so the title search) follows, and before
// asking the AI, which costs more and is rate-limited.
const TYPE_PAUSE_MS = 300;
const AI_PAUSE_MS = 650;
// TMDB popularity above which an exact title match is surely what was meant.
const SPOTLIGHT_POPULARITY = 8;
// A search counts as "recent" once it has stayed put this long.
const RECENT_AFTER_MS = 2500;

// Ideas for an empty search box: each runs as a search (Ask binge. reads it).
const MOODS = [
  'Feel-good comedies', 'Mind-bending sci-fi', 'Cozy mysteries', 'Edge-of-your-seat thrillers',
  'Malayalam hits', 'Anime to start with', 'Under 90 minutes', 'True crime documentaries',
  'Epic fantasy series', 'Heist movies', 'Award winners from the 90s', 'K-dramas to binge',
];

const tagType = (list, type) => (list || []).map((item) => ({ ...item, _type: type }));
const withType = (item) => ({ ...item, media_type: mediaTypeOf(item) });
const searchUrl = (term) => `/search?q=${encodeURIComponent(term)}`;
const capitalize = (text) => (text ? text.charAt(0).toUpperCase() + text.slice(1) : '');

function GameTile({ game }) {
  const live = isGameLive(game);
  return (
    <Link to={`/sports?game=${encodeURIComponent(game.id)}`} className="sr-game">
      <span className="sr-game-icon"><Trophy size={20} weight="bold" /></span>
      <span className="sr-game-text">
        <span className="sr-game-name">{game.name}</span>
        <span className="sr-game-meta">
          {live ? <><span className="st-live-dot" aria-hidden="true" /> Live</> : `Starts ${new Date(game.startsAt * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`}
          {game.league ? ` · ${game.league}` : ''}
        </span>
      </span>
    </Link>
  );
}

// Type as chips, decade and language as dropdowns: one row. Each only shows
// when the results differ on it (filterOptions).
function SearchFilters({ options, filters, onChange }) {
  if (!options.type.length && !options.decade.length && !options.lang.length) return null;
  return (
    <div className="sr-filters" role="group" aria-label="Filter results">
      {options.type.length > 0 && (
        <div className="sr-type">
          {[{ value: '', label: 'All' }, ...options.type].map((option) => (
            <button
              key={option.value || 'all'}
              type="button"
              className={`genre-chip${filters.type === option.value ? ' active' : ''}`}
              aria-pressed={filters.type === option.value}
              onClick={() => onChange('type', option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      {options.decade.length > 0 && (
        <ThemedSelect
          aria-label="Decade"
          value={filters.decade}
          options={[{ value: '', label: 'Any decade' }, ...options.decade]}
          onChange={(event) => onChange('decade', event.target.value)}
        />
      )}
      {options.lang.length > 0 && (
        <ThemedSelect
          aria-label="Language"
          value={filters.lang}
          options={[{ value: '', label: 'Any language' }, ...options.lang]}
          onChange={(event) => onChange('lang', event.target.value)}
        />
      )}
    </div>
  );
}

// The box leads the page. Results follow what's typed after a short pause
// (the URL is replaced, not pushed, so Back leaves search in one step).
function SearchBox({ query, onType }) {
  const navigate = useNavigate();
  const [value, setValue] = useState(query);
  const typed = useRef(query);
  const inputRef = useRef(null);

  useEffect(() => {
    // Only when the URL changes from elsewhere (a chip, Back): never undo typing.
    if (query !== typed.current) { typed.current = query; setValue(query); }
  }, [query]);
  useEffect(() => {
    if (!query) inputRef.current?.focus();
    // Focus once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (value === typed.current) return undefined;
    const timer = setTimeout(() => { typed.current = value; onType(value.trim()); }, TYPE_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [value, onType]);

  function submit() {
    const clean = value.trim();
    if (clean.length < 2) return;
    addRecentSearch(clean);
    typed.current = clean;
    navigate(searchUrl(clean), { replace: true });
    inputRef.current?.blur();
  }

  return (
    <div className="sr-box">
      <form role="search" onSubmit={(event) => { event.preventDefault(); submit(); }}>
        <MagnifyingGlass size={24} weight="bold" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          className="st-search-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Titles, people, moods, teams…"
          aria-label="Search"
          autoComplete="off"
        />
        {value && (
          <button type="button" className="sr-box-clear" onClick={() => { setValue(''); inputRef.current?.focus(); }} aria-label="Clear search">
            <X size={18} weight="bold" />
          </button>
        )}
      </form>
    </div>
  );
}

// Before anything is typed: recent searches, ideas to try, and what
// everyone is searching for (TMDB's trending titles that binge. has).
function SearchLanding({ kidsSafe }) {
  const location = useLocation();
  const [recent, setRecent] = useState(() => getRecentSearches());
  const [top, setTop] = useState(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchTrending('movie'), fetchTrending('tv_show')])
      .then(async ([movies, shows]) => {
        const [m, t] = await Promise.all([
          resolveTmdbItems(movies || [], 'movie', { kidsSafe }),
          resolveTmdbItems(shows || [], 'tv_show', { kidsSafe }),
        ]);
        // Alternate movies and series, ten in all.
        const mixed = [];
        for (let i = 0; mixed.length < 10 && (i < m.length || i < t.length); i += 1) {
          if (m[i]) mixed.push(m[i]);
          if (t[i] && mixed.length < 10) mixed.push(t[i]);
        }
        if (!cancelled) setTop(mixed);
      })
      .catch(() => { if (!cancelled) setTop([]); });
    return () => { cancelled = true; };
  }, [kidsSafe]);

  return (
    <div className="sr-landing">
      {recent.length > 0 && (
        <section className="sr-landing-section" aria-labelledby="sr-recent-title">
          <div className="sr-landing-head">
            <h2 id="sr-recent-title" className="st-row-title">Recent searches</h2>
            <button type="button" className="sr-text-btn" onClick={() => { clearRecentSearches(); setRecent([]); }}>Clear</button>
          </div>
          <ul className="sr-recent-list">
            {recent.map((term) => (
              <li key={term}>
                <Link to={searchUrl(term)} className="genre-chip sr-recent-chip">
                  <ClockCounterClockwise size={15} weight="bold" aria-hidden="true" /> {term}
                </Link>
                <button type="button" className="sr-recent-remove" onClick={() => { removeRecentSearch(term); setRecent(getRecentSearches()); }} aria-label={`Remove ${term} from recent searches`}>
                  <X size={12} weight="bold" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="sr-landing-section" aria-labelledby="sr-moods-title">
        <h2 id="sr-moods-title" className="st-row-title">Try a mood</h2>
        <p className="sr-landing-sub">Describe what you want in your own words. binge. works out the rest.</p>
        <div className="sr-moods">
          {MOODS.map((mood) => (
            <Link key={mood} to={searchUrl(mood)} className="sr-mood">
              <span>{mood}</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="sr-landing-section" aria-labelledby="sr-top-title">
        <h2 id="sr-top-title" className="st-row-title">Top searches</h2>
        {top === null ? <LoadingBar label="Loading top searches…" /> : (
          <ol className="sr-top-list">
            {top.map((item, index) => {
              const art = item.backdrop_url || tmdbImage(item._tmdb?.backdropPath, 'w780') || item.poster_url;
              const year = String(item.release_date || item._tmdb?.releaseDate || '').slice(0, 4);
              return (
                <li key={resultKey(item)}>
                  <Link to={titleUrl(withType(item))} state={{ backgroundLocation: location }} className="sr-top-item">
                    <span className="sr-top-rank" aria-hidden="true">{index + 1}</span>
                    <span className="sr-top-art">
                      {art && <img src={art} alt="" loading="lazy" referrerPolicy="no-referrer" />}
                    </span>
                    <span className="sr-top-text">
                      <span className="sr-top-name">{item.title}</span>
                      <span className="sr-top-meta">{[mediaTypeOf(item) === 'tv_show' ? 'Series' : 'Movie', year].filter(Boolean).join(' · ')}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}

// The person a search named: their photo and a way to all their work.
function PersonSpotlight({ person }) {
  const { name, photo, department, id } = person.person;
  const role = department === 'Directing' || department === 'Director' ? 'Director' : department === 'Writing' ? 'Writer' : 'Actor';
  return (
    <Link to={`/person/${id}`} className="sr-person-spot">
      {photo ? <img src={photo} alt="" referrerPolicy="no-referrer" /> : <span className="sr-person-initial" aria-hidden="true">{name.charAt(0)}</span>}
      <span className="sr-person-text">
        <span className="sr-person-name">{name}</span>
        <span className="sr-person-meta">{role} · {person.items.length} {person.items.length === 1 ? 'title' : 'titles'} on binge.</span>
      </span>
      <span className="st-btn st-btn--ghost sr-person-go"><span className="sr-person-go-label">All their work</span> <ArrowRight size={16} weight="bold" aria-hidden="true" /></span>
    </Link>
  );
}

// A title binge. doesn't carry (Netflix: about one search in eight): say so,
// and the grid below is what's like it.
function NotOnBinge({ tmdb }) {
  const poster = tmdbImage(tmdb.posterPath, 'w342');
  const year = String(tmdb.releaseDate || '').slice(0, 4);
  return (
    <section className="sr-missing" aria-label={`${tmdb.title} isn't on binge.`}>
      {poster && <img src={poster} alt="" referrerPolicy="no-referrer" />}
      <div>
        <h2 className="sr-missing-title">{tmdb.title}{year ? ` (${year})` : ''} isn’t on binge.</h2>
        <p className="sr-missing-sub">Here’s what’s like it.</p>
      </div>
    </section>
  );
}

// Every result in one grid; a marker at the end loads the next page as it
// comes near.
function ResultsGrid({ items, onEnd, loadingMore, loads, done }) {
  const endRef = useRef(null);
  // Whether the end of the grid is near the screen. The observer only says
  // when that changes, and a page of titles already shown leaves it in view,
  // so the next page is asked for whenever a load finishes with it in view
  // (`loads` counts them: a load answered from cache never shows as loading).
  const [nearEnd, setNearEnd] = useState(false);
  const hasItems = items.length > 0;
  useEffect(() => {
    const node = endRef.current;
    if (!node || done || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver((entries) => {
      setNearEnd(entries.some((entry) => entry.isIntersecting));
    }, { rootMargin: '900px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [done, hasItems]);
  useEffect(() => {
    if (nearEnd && !loadingMore && !done) onEnd();
  }, [nearEnd, loadingMore, loads, done, onEnd]);

  if (!items.length) return null;
  return (
    <section className="st-search-section" aria-label="Results">
      <div className="st-grid">
        {items.map((item, index) => (
          <div className="st-grid-cell" key={resultKey(item)}>
            <TitleCard item={withType(item)} priority={index < 7} showMatch={false} />
          </div>
        ))}
      </div>
      <div ref={endRef} className="sr-end" aria-hidden="true" />
      {loadingMore && <LoadingBar label="Loading more…" compact />}
    </section>
  );
}

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const kidsSafe = maturityRestriction(useAuth()?.activeProfile);
  const query = (searchParams.get('q') || '').trim();
  const filterKey = ['type', 'decade', 'lang'].map((key) => searchParams.get(key) || '').join('|');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filters = useMemo(() => readFilters(searchParams), [filterKey]);
  const setFilter = useCallback((key, value) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set(key, value); else next.delete(key);
      return next;
    }, { replace: true });
  }, [setSearchParams]);
  const clearFilters = () => ['type', 'decade', 'lang'].forEach((key) => setFilter(key, ''));
  const onType = useCallback((term) => {
    setSearchParams(term ? { q: term } : {}, { replace: true });
  }, [setSearchParams]);

  const [primaryState, setPrimaryState] = useState('idle');
  const [primary, setPrimary] = useState(null);
  const [relatedState, setRelatedState] = useState('idle');
  const [related, setRelated] = useState(null);
  const [games, setGames] = useState([]);
  const [person, setPerson] = useState(null);
  const [ai, setAi] = useState(null); // askBinge()'s answer; items [] if it failed
  const [aiLate, setAiLate] = useState(false);
  const [recs, setRecs] = useState([]);
  const [taste, setTaste] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchTasteProfile().then((value) => { if (!cancelled) setTaste(value); }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    setPrimary(null);
    setRelated(null);
    setGames([]);
    setPerson(null);
    setAi(null);
    setAiLate(false);
    setRecs([]);
    if (query.length < 2) {
      setPrimaryState('idle');
      setRelatedState('idle');
      return undefined;
    }

    let cancelled = false;
    const guard = (fn) => (value) => { if (!cancelled) fn(value); };

    setPrimaryState('loading');
    // A restricted profile only sees what its level allows (searchMaturity.js).
    api.get(`/search?q=${encodeURIComponent(query)}&types=movies,tv`)
      .then((data) => filterSearchPayload(data, kidsSafe))
      .then(guard((data) => { setPrimary(data); setPrimaryState('done'); }))
      .catch(guard(() => setPrimaryState('error')));
    setRelatedState('loading');
    api.get(`/search-related?q=${encodeURIComponent(query)}&types=movies,tv`)
      .then((data) => filterSearchPayload(data, kidsSafe))
      .then(guard((data) => { setRelated(data); setRelatedState('done'); }))
      .catch(guard(() => setRelatedState('error')));
    searchGames(query).then(guard(setGames)).catch(() => {});
    searchPerson(query, { kidsSafe }).then(guard(setPerson)).catch(() => {});

    // Late only if it hasn't answered by then: an answer in time keeps its
    // order for good.
    let answered = false;
    const answer = (value) => { answered = true; setAi(value); };
    const aiTimer = setTimeout(() => {
      askBinge(query, { kidsSafe })
        .then(guard(answer))
        .catch(guard(() => answer({ summary: '', items: [], intent: 'request', related: [], discover: null, wanted: null })));
    }, AI_PAUSE_MS);
    const lateTimer = setTimeout(guard(() => { if (!answered) setAiLate(true); }), AI_PAUSE_MS + AI_WAIT_MS);
    const recentTimer = setTimeout(() => addRecentSearch(query), RECENT_AFTER_MS);
    return () => { cancelled = true; clearTimeout(aiTimer); clearTimeout(lateTimer); clearTimeout(recentTimer); };
  }, [query, kidsSafe]);

  const titles = useMemo(() => [...tagType(primary?.movies, 'movie'), ...tagType(primary?.tv, 'tv')]
    .sort((a, b) => (Number(b.relevance) || 0) - (Number(a.relevance) || 0)), [primary]);
  const relatedItems = useMemo(() => [...tagType(related?.moviesRelated, 'movie'), ...tagType(related?.tvRelated, 'tv')], [related]);
  const personMatch = person?.items?.length ? person : null;

  // The title the search is about: one named exactly what was typed, else
  // the title Ask binge. read in it (a misspelling).
  // A well-known exact match leads at once; an obscure one ("Anime", a 2017
  // French film, for "anime") only once Ask binge. says the search is for a
  // title, or doesn't answer. Otherwise it stays first in the grid.
  const exactTop = titles.find((item) => titleStrength(query, item) === 3) || null;
  const exactLeads = exactTop && (Number(exactTop.popularity) >= SPOTLIGHT_POPULARITY || ai?.intent === 'title' || (aiLate && !ai));
  const aiTitle = ai?.intent === 'title' ? (ai.wanted?.item || null) : null;
  const top = personMatch ? null : (exactLeads ? exactTop : null) || aiTitle;
  const missing = !top && !personMatch && ai?.intent === 'title' && ai.wanted && !ai.wanted.item ? ai.wanted.tmdb : null;
  const topKey = top ? resultKey(withType(top)) : '';

  // TMDB's recommendations for the top title (or the missing one), mixed
  // into the first results; the feed carries on from there.
  const recsFor = top || missing;
  const recsKey = recsFor ? `${topKey}|${missing?.tmdbId || ''}` : '';
  useEffect(() => {
    if (!recsKey) return undefined;
    let cancelled = false;
    const feed = createSearchFeed({ top: recsFor, kidsSafe });
    feed?.next().then((items) => { if (!cancelled) setRecs(items); }).catch(() => {});
    return () => { cancelled = true; };
    // recsFor is described by recsKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recsKey, kidsSafe]);

  const blend = blendSearch({
    query,
    titles,
    person: personMatch,
    ai: ai ? ai.items : null,
    aiLate,
    intent: ai?.intent || null,
    recs,
    related: relatedItems,
    taste,
  });

  // The endless part: discover for a genre or request, recommendations for
  // a title, trending when there's nothing else. Starts once the AI has
  // answered (or the wait is over).
  const settledAi = ai !== null || aiLate;
  const [more, setMore] = useState([]);
  const [moreState, setMoreState] = useState({ loading: false, done: false, loads: 0 });
  const feedRef = useRef(null);
  const feedKey = settledAi ? `${query}|${kidsSafe}|${topKey}|${missing?.tmdbId || ''}|${ai?.intent || ''}` : '';
  useEffect(() => {
    setMore([]);
    feedRef.current = feedKey ? createSearchFeed({ ai, top: top || missing, person: personMatch, kidsSafe }) : null;
    setMoreState({ loading: false, done: !feedRef.current, loads: 0 });
    // The feed is rebuilt only when what it's built from changes (feedKey).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedKey]);
  const loadMore = useCallback(() => {
    const feed = feedRef.current;
    if (!feed || feed.done || moreState.loading) return;
    setMoreState((state) => ({ ...state, loading: true }));
    feed.next()
      .then((items) => {
        if (feedRef.current !== feed) return;
        // Each page in the second stage's order, after what's on screen.
        setMore((current) => [...current, ...rankPool({ discover: items }, taste)]);
        setMoreState((state) => ({ loading: false, done: feed.done, loads: state.loads + 1 }));
      })
      .catch(() => { if (feedRef.current === feed) setMoreState((state) => ({ ...state, loading: false, done: true })); });
  }, [moreState.loading, taste]);

  const shownKeys = new Set();
  const all = [];
  [...blend.items, ...more].forEach((item) => {
    const key = resultKey(item);
    if (key === topKey || shownKeys.has(key)) return;
    shownKeys.add(key);
    all.push(item);
  });
  const results = filterItems(all, filters);
  const filtering = hasFilters(filters);
  const options = filterOptions(all, filters);

  const settled = primaryState !== 'loading' && relatedState !== 'loading' && settledAi;
  const waiting = query.length >= 2 && (blend.waiting || (!settled && all.length === 0));
  const nothingFound = settled && all.length === 0 && !top && !games.length && moreState.done;
  const filteredAway = filtering && settled && all.length > 0 && results.length === 0;
  // What Ask binge. understood from a request or mood (not a name).
  const headline = !top && !personMatch && !missing && (ai?.intent === 'genre' || ai?.intent === 'request') && ai.items.length ? capitalize(ai.summary) : '';
  const relatedSearches = (ai?.related || []).filter((term) => term.toLowerCase() !== query.toLowerCase());

  return (
    <div className="app-layout">
      <Navbar />
      <main className="page-content sr-page">
        <h1 className="sr-only">{query ? `Search results for “${query}”` : 'Search'}</h1>
        <SearchBox query={query} onType={onType} />

        {query.length < 2 && <SearchLanding kidsSafe={kidsSafe} />}

        {query.length >= 2 && (
          <>
            {top && (
              <div className="sr-spotlight">
                <BrowseHero items={[withType(top)]} kicker="Top result" />
              </div>
            )}
            {personMatch && <PersonSpotlight person={personMatch} />}
            {missing && <NotOnBinge tmdb={missing} />}
            {headline && <h2 className="sr-headline">{headline}</h2>}

            {relatedSearches.length > 0 && (
              <nav className="sr-explore" aria-label="Related searches">
                <span className="sr-explore-lead">Explore</span>
                {relatedSearches.map((term) => (
                  <Link key={term} to={searchUrl(term)} replace className="genre-chip sr-explore-chip">{term}</Link>
                ))}
              </nav>
            )}

            <SearchFilters options={options} filters={filters} onChange={setFilter} />

            {games.length > 0 && !filtering && (
              <section className="st-search-section" aria-label="Live games">
                <div className="sr-games">{games.map((game) => <GameTile key={game.id} game={game} />)}</div>
              </section>
            )}

            {(top || personMatch || missing) && results.length > 0 && (
              <h2 className="st-row-title sr-more-title">{missing ? `Like ${missing.title}` : top ? 'More results' : `${personMatch.person.name} on binge.`}</h2>
            )}
            <ResultsGrid
              items={results}
              onEnd={loadMore}
              loadingMore={moreState.loading}
              loads={moreState.loads}
              done={moreState.done || waiting}
            />

            {waiting && <LoadingBar label={results.length ? 'Finding more…' : 'Searching…'} />}

            {filteredAway && (
              <div className="empty-state">
                <p>Nothing matches these filters.</p>
                <button type="button" className="st-btn st-btn--ghost" onClick={clearFilters}>Clear filters</button>
              </div>
            )}

            {nothingFound && (
              <div className="empty-state">
                <MagnifyingGlass size={28} weight="bold" aria-hidden="true" />
                <p>Nothing on binge. for “{query}”.</p>
                <p className="empty-hint">Try a title, an actor, or what you’re in the mood for, like “funny heist movies”.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
