import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CaretLeft } from '@phosphor-icons/react';
import Navbar from '../components/Navbar';
import LoadingBar from '../components/LoadingBar';
import { useAuth } from '../contexts/AuthContext';
import { maturityRestriction } from '../utils/kidsMode';
import { loadCollections, sharedFeed, topicLine, visibleCollections } from '../utils/collections';
import { posterSrc } from '../utils/imageQuality';

// Sets whose first posters make up a topic tile's art.
const TOPIC_POSTERS = 4;

// /collections: the ready-made sets by topic (Malayalam, Franchises,
// Holidays…), each a tile that opens the topic's page (?group=franchises)
// with a card per set. Art loads once a tile or card nears the screen, and
// the sets' first pages are kept (sharedFeed), so opening one shows it at
// once. The sets themselves are utils/collections.js.
export default function Collections() {
  const { activeProfile } = useAuth();
  const kidsSafe = maturityRestriction(activeProfile);
  const [searchParams] = useSearchParams();
  const groupId = searchParams.get('group') || '';
  const [state, setState] = useState({ status: 'loading', groups: [] });

  useEffect(() => {
    let cancelled = false;
    loadCollections()
      .then((data) => { if (!cancelled) setState({ status: 'done', ...visibleCollections(data, { kidsSafe }) }); })
      .catch(() => { if (!cancelled) setState({ status: 'error', groups: [] }); });
    return () => { cancelled = true; };
  }, [kidsSafe]);

  // Opening a topic (or going back to all of them) starts at the top.
  const firstRenderRef = useRef(true);
  useEffect(() => {
    if (firstRenderRef.current) { firstRenderRef.current = false; return; }
    window.scrollTo(0, 0);
  }, [groupId]);

  const group = groupId ? state.groups.find((g) => g.id === groupId) : null;

  return (
    <div className="app-layout">
      <Navbar />
      <main className="page-content coll-page">
        {groupId && (
          <Link to="/collections" className="coll-back"><CaretLeft size={16} weight="bold" aria-hidden="true" /> Collections</Link>
        )}
        {!groupId && (
          <header className="st-page-head">
            <div>
              <h1 className="st-page-title">Collections</h1>
              <p className="st-page-sub">Ready-made sets to scroll through, by topic. New releases join them on their own.</p>
            </div>
          </header>
        )}
        {group && (
          <header className="st-page-head">
            <div>
              <h1 className="st-page-title">{group.title}</h1>
              <p className="st-page-sub">{group.collections.length} collection{group.collections.length === 1 ? '' : 's'}. New releases join them on their own.</p>
            </div>
          </header>
        )}

        {state.status === 'loading' && <LoadingBar label={groupId ? 'Loading this topic…' : 'Loading collections…'} />}
        {state.status === 'error' && (
          <div className="coll-empty">
            <p>Couldn't load the collections right now.</p>
            <button type="button" className="st-btn" onClick={() => window.location.reload()}>Try again</button>
          </div>
        )}

        {state.status === 'done' && !groupId && (
          <div className="coll-topics">
            {state.groups.map((g) => <TopicTile key={g.id} group={g} kidsSafe={kidsSafe} />)}
          </div>
        )}
        {group && (
          <div className="coll-grid">
            {group.collections.map((collection) => <CollectionCard key={collection.id} collection={collection} kidsSafe={kidsSafe} />)}
          </div>
        )}
        {state.status === 'done' && groupId && !group && (
          <div className="coll-empty">
            <p>That topic isn't here any more.</p>
            <Link className="st-btn" to="/collections">See all collections</Link>
          </div>
        )}
      </main>
    </div>
  );
}

// True once the element comes near the screen (at once without IntersectionObserver).
function useNearScreen(ref) {
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    const node = ref.current;
    if (near || !node) return undefined;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { observer.disconnect(); setNear(true); }
    }, { rootMargin: '300px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [near, ref]);
  return near;
}

// The posters for a tile or card: `pick` turns each set's titles into them.
// Sets already loaded this visit show at once; the rest load near the screen.
function usePosters(ref, collections, kidsSafe, pick) {
  const near = useNearScreen(ref);
  const [posters, setPosters] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const feeds = collections.map((collection) => sharedFeed(collection, { kidsSafe }));
    const show = (lists) => { if (!cancelled) setPosters(pick(lists)); };
    const loaded = (feed) => feed.items().length > 0 || feed.done();
    if (feeds.every(loaded)) show(feeds.map((feed) => feed.items()));
    else if (near) Promise.all(feeds.map((feed) => (loaded(feed) ? feed.items() : feed.more().catch(() => [])))).then(show);
    return () => { cancelled = true; };
  }, [collections, kidsSafe, near, pick]);
  return posters;
}

const posterOf = (item) => item.poster_url;
// A set's card: its first three posters.
const firstThree = ([items]) => items.slice(0, 3).map(posterOf).filter(Boolean);
// A topic's tile: the first poster of each set, none twice.
function firstOfEach(lists) {
  const seen = new Set();
  return lists.map((items) => {
    const poster = items.map(posterOf).find((url) => url && !seen.has(url));
    if (poster) seen.add(poster);
    return poster;
  }).filter(Boolean);
}

function PosterFan({ posters, count, className }) {
  return (
    <span className={className} aria-hidden="true">
      {(posters || Array(count).fill(null)).slice(0, count).map((poster, index) => (
        poster
          ? <img key={poster} src={posterSrc(poster)} alt="" loading="lazy" className={`coll-poster coll-poster--${index}`} />
          : <span key={`empty-${index}`} className={`coll-poster coll-poster--${index} coll-poster--empty`} />
      ))}
    </span>
  );
}

function TopicTile({ group, kidsSafe }) {
  const ref = useRef(null);
  const sets = useMemo(() => group.collections.slice(0, TOPIC_POSTERS), [group]);
  const posters = usePosters(ref, sets, kidsSafe, firstOfEach);
  return (
    <Link ref={ref} to={`/collections?group=${encodeURIComponent(group.id)}`} className="coll-topic">
      <span className="coll-topic-text">
        <span className="coll-topic-title">{group.title}</span>
        <span className="coll-sub">{topicLine(group)}</span>
      </span>
      <PosterFan posters={posters} count={TOPIC_POSTERS} className="coll-topic-art" />
    </Link>
  );
}

function CollectionCard({ collection, kidsSafe }) {
  const ref = useRef(null);
  const sets = useMemo(() => [collection], [collection]);
  const posters = usePosters(ref, sets, kidsSafe, firstThree);
  return (
    <Link ref={ref} to={`/collections/${collection.id}`} className="coll-card">
      <PosterFan posters={posters} count={3} className="coll-art" />
      <span className="coll-text">
        <span className="coll-title">{collection.title}</span>
        <span className="coll-sub">{collection.subtitle}</span>
      </span>
    </Link>
  );
}
