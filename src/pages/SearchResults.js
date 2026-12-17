import LoadingBar from '../components/LoadingBar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ClockCounterClockwise, MagnifyingGlass, Trophy, X } from '@phosphor-icons/react';
import { askBinge } from '../utils/aiSearch';
import Navbar from '../components/Navbar';
import { api } from '../api';
import ThemedSelect from '../components/ThemedSelect';
import { filterItems, filterOptions, hasFilters, mediaTypeOf, readFilters } from '../utils/searchFilters';
import { blendSearch, resultKey } from '../utils/searchBlend';
import TitleCard from '../components/TitleCard';
import { maturityRestriction } from '../utils/kidsMode';
import { useAuth } from '../contexts/AuthContext';
import { filterSearchPayload } from '../utils/searchMaturity';
import {
  addRecentSearch, clearRecentSearches, getRecentSearches, isGameLive, removeRecentSearch, searchGames, searchPerson,
} from '../utils/searchExtras';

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

// Every result in one grid, in the order searchBlend.js decides.
function ResultsGrid({ items }) {
  if (!items.length) return null;
  return (
    <section className="st-search-section" aria-label="Results">
      <div className="st-grid">
        {items.map((item, index) => (
          <div className="st-grid-cell" key={resultKey(item)}>
            <TitleCard item={{ ...item, media_type: mediaTypeOf(item) }} priority={index < 6} showMatch={false} />
          </div>
        ))}
      </div>
    </section>
  );
}

// Type as chips, decade and language as dropdowns: one row, so the
// results start high on the page. Each only shows when the results differ
// on it (filterOptions).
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

// Search box at the top of the page (the phone's way in, via the bottom nav).
function SearchBox({ query }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [value, setValue] = useState(query);
  const [recent, setRecent] = useState(() => getRecentSearches());
  const inputRef = useRef(null);

  useEffect(() => { setValue(query); }, [query]);
  useEffect(() => {
    if (!query || searchParams.get('focus') === '1') inputRef.current?.focus();
  }, [query, searchParams]);

  function submit(term) {
    const clean = term.trim();
    if (clean.length < 2) return;
    addRecentSearch(clean);
    setRecent(getRecentSearches());
    navigate(`/search?q=${encodeURIComponent(clean)}`);
    inputRef.current?.blur();
  }

  return (
    <div className="sr-box">
      <form role="search" onSubmit={(event) => { event.preventDefault(); submit(value); }}>
        <MagnifyingGlass size={20} weight="bold" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          className="st-search-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Titles, people, moods, teams…"
          aria-label="Search"
        />
        {value && <button type="button" className="sr-box-clear" onClick={() => { setValue(''); inputRef.current?.focus(); }} aria-label="Clear search"><X size={16} weight="bold" /></button>}
      </form>
      {!query && recent.length > 0 && (
        <div className="sr-recent">
          <div className="sr-recent-head">
            <span>Recent searches</span>
            <button type="button" onClick={() => { clearRecentSearches(); setRecent([]); }}>Clear</button>
          </div>
          <ul>
            {recent.map((term) => (
              <li key={term}>
                <button type="button" className="sr-recent-term" onClick={() => submit(term)}><ClockCounterClockwise size={15} weight="bold" /> {term}</button>
                <button type="button" className="sr-recent-remove" onClick={() => { removeRecentSearch(term); setRecent(getRecentSearches()); }} aria-label={`Remove ${term}`}><X size={12} weight="bold" /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
const tagType = (list, type) => (list || []).map((item) => ({ ...item, _type: type }));

// How long the page waits for Ask binge. before showing the other results
// without it (its picks then go at the end, so nothing on screen moves).
const AI_WAIT_MS = 5000;

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const kidsSafe = maturityRestriction(useAuth()?.activeProfile);
  const query = searchParams.get('q') || '';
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

  // Title matches show at once; description matches take longer (a word
  // index over the overviews), and Ask binge. a second or two.
  const [primaryState, setPrimaryState] = useState('idle');
  const [primary, setPrimary] = useState(null);
  const [relatedState, setRelatedState] = useState('idle');
  const [related, setRelated] = useState(null);
  const [games, setGames] = useState([]);
  const [person, setPerson] = useState(null);
  // Ask binge.: { summary, items } once it answers (items [] if it failed).
  const [ai, setAi] = useState(null);
  const [aiLate, setAiLate] = useState(false);

  useEffect(() => {
    setPrimary(null);
    setRelated(null);
    setGames([]);
    setPerson(null);
    setAi(null);
    setAiLate(false);
    if (!query.trim()) {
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
    addRecentSearch(query);

    if (query.trim().length >= 2) {
      askBinge(query, { kidsSafe })
        .then(guard(setAi))
        .catch(guard(() => setAi({ summary: '', items: [] })));
    } else {
      setAi({ summary: '', items: [] });
    }
    const late = setTimeout(guard(() => setAiLate(true)), AI_WAIT_MS);

    return () => { cancelled = true; clearTimeout(late); };
  }, [query, kidsSafe]);

  const titles = [...tagType(primary?.movies, 'movie'), ...tagType(primary?.tv, 'tv')]
    .sort((a, b) => (Number(b.relevance) || 0) - (Number(a.relevance) || 0));
  const relatedItems = [...tagType(related?.moviesRelated, 'movie'), ...tagType(related?.tvRelated, 'tv')];
  const blend = blendSearch({
    query,
    titles,
    person: person?.items?.length ? person : null,
    ai: ai ? ai.items : null,
    aiLate,
    related: relatedItems,
  });
  const results = filterItems(blend.items, filters);
  const filtering = hasFilters(filters);

  // The chips offer what's in the results (before filtering).
  const options = filterOptions(blend.items, filters);

  const settled = primaryState !== 'loading' && relatedState !== 'loading' && (ai !== null || aiLate);
  const waiting = blend.waiting || (!settled && blend.items.length === 0);
  const nothingFound = settled && blend.items.length === 0 && !games.length;
  const filteredAway = filtering && settled && blend.items.length > 0 && results.length === 0;
  // What Ask binge. understood, for a request ("funny heist movies") rather
  // than a name: no title or person matched, and it's three words or more.
  const isRequest = query.trim().split(/\s+/).length >= 3;
  const understood = isRequest && !blend.leadsWithTitle && !person?.items?.length && ai?.items?.length ? ai.summary : '';

  return (
    <div className="app-layout">
      <Navbar />
      <main className="page-content sr-page">
        <h1 className="sr-only">{query ? `Search results for “${query}”` : 'Search'}</h1>
        <SearchBox query={query} />

        {query && (
          <div className="sr-context">
            {person?.items?.length > 0 && (
              <Link to={`/person/${person.person.id}`} className="sr-person-link">
                {person.person.photo
                  ? <img src={person.person.photo} alt="" referrerPolicy="no-referrer" />
                  : <span className="sr-person-initial" aria-hidden="true">{person.person.name.charAt(0)}</span>}
                <span>{person.person.name}</span>
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            )}
            {understood && <p className="sr-understood">{understood}</p>}
          </div>
        )}

        {query && <SearchFilters options={options} filters={filters} onChange={setFilter} />}

        {games.length > 0 && !filtering && (
          <section className="st-search-section" aria-label="Live games">
            <div className="sr-games">{games.map((game) => <GameTile key={game.id} game={game} />)}</div>
          </section>
        )}

        <ResultsGrid items={results} />

        {query && waiting && <LoadingBar label={results.length ? 'Finding more…' : 'Searching…'} />}

        {primaryState === 'error' && relatedState === 'error' && settled && !results.length && (
          <div className="empty-state">
            <p>Something went wrong running that search.</p>
          </div>
        )}

        {filteredAway && (
          <div className="empty-state">
            <p>Nothing matches these filters.</p>
            <button type="button" className="st-btn st-btn--ghost" onClick={clearFilters}>Clear filters</button>
          </div>
        )}

        {nothingFound && primaryState !== 'error' && (
          <div className="empty-state">
            <MagnifyingGlass size={28} weight="bold" aria-hidden="true" />
            <p>Nothing on binge. for “{query}”.</p>
            <p className="empty-hint">Try a title, an actor, or what you’re in the mood for, like “funny heist movies”.</p>
          </div>
        )}
      </main>
    </div>
  );
}
