// v7: opening a push marks its inbox entry read (?notif= on the link it opens).
const CACHE_NAME = 'binge-shell-v7';
// v2: full-resolution TMDB art (1-3 MB each) is no longer cached here.
const IMAGE_CACHE_NAME = 'binge-images-v3';
const IMAGE_CACHE_MAX_ENTRIES = 400;
// Title details/seasons from TMDB's API: network-first, this copy is only
// used when the network fails, so title and episode pages still open on a
// bad connection. Stored without the api_key parameter.
const DATA_CACHE_NAME = 'binge-data-v1';
const DATA_CACHE_MAX_ENTRIES = 300;
const VALID_CACHE_NAMES = [CACHE_NAME, IMAGE_CACHE_NAME, DATA_CACHE_NAME];

function dataCacheKey(url) {
  const copy = new URL(url.href);
  copy.searchParams.delete('api_key');
  return copy.href;
}
const SHELL_ASSETS = ['/', '/index.html', '/manifest.json'];
// Poster/cover art comes from third-party hosts (TMDB, Plex, Open Library,
// Supabase storage), so it can't be caught by the same-origin static-asset
// rule below — it needs its own origin-agnostic check.
function isImageRequest(request, url) {
  // Hero/backdrop art at TMDB "original" size is 1-3 MB a file; caching up
  // to IMAGE_CACHE_MAX_ENTRIES of those would eat device storage. Let the
  // browser's HTTP cache handle them; posters/thumbnails still cache here.
  if (url.hostname === 'image.tmdb.org' && url.pathname.includes('/original/')) return false;
  if (request.destination === 'image') return true;
  return /\.(png|jpe?g|gif|webp|avif|svg)(\?|$)/i.test(url.pathname);
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  // Cache.keys() preserves insertion order, so the front of the list is the
  // oldest entries — good enough as a size cap without tracking real LRU.
  const excess = keys.length - maxEntries;
  for (let i = 0; i < excess; i += 1) {
    await cache.delete(keys[i]);
  }
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !VALID_CACHE_NAMES.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Cache-first for poster/cover art, regardless of origin — this is the
  // bulk of what's slow to re-load on Movies/TV/Home/Profile, and
  // previously fell through the origin check below and was never cached
  // by the app at all (only whatever the remote host's own HTTP caching
  // happened to provide, which several of these hosts don't set well).
  if (isImageRequest(event.request, url)) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        // A CORS request (a canvas reading the pixels: the title popup's
        // where-to-watch logos) can't use an opaque copy saved from a plain
        // <img>, so fetch it again; the CORS copy kept then serves both.
        if (cached && !(cached.type === 'opaque' && event.request.mode === 'cors')) return cached;
        return fetch(event.request).then((response) => {
          // Cross-origin <img> requests (no explicit CORS mode) come back
          // opaque — status 0, ok:false — by design. That's still a valid,
          // cacheable response; we just can't inspect it.
          if (response.ok || response.type === 'opaque') {
            const responseCopy = response.clone();
            caches.open(IMAGE_CACHE_NAME).then((cache) => {
              cache.put(event.request, responseCopy);
              trimCache(IMAGE_CACHE_NAME, IMAGE_CACHE_MAX_ENTRIES);
            });
          }
          return response;
        });
      })
    );
    return;
  }

  if (url.hostname === 'api.themoviedb.org') {
    const key = dataCacheKey(url);
    event.respondWith(
      fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(DATA_CACHE_NAME).then((cache) => {
            cache.put(key, copy);
            trimCache(DATA_CACHE_NAME, DATA_CACHE_MAX_ENTRIES);
          });
        }
        return response;
      }).catch(() => caches.match(key).then((cached) => cached || Response.error()))
    );
    return;
  }

  // Never intercept Supabase, API, or other cross-origin requests
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  // Network-first for HTML so the app always loads fresh
  if (event.request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(event.request)
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  // Cache-first for static assets (JS, CSS, fonts — images are handled above)
  if (/\.(js|css|ico|woff2?|ttf)(\?|$)/.test(url.pathname)) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, response.clone()));
          }
          return response;
        });
      })
    );
  }
});

// ── Alerts (server/routes/cron.js pushTo) ────────────────────────────
// A push carries the id of its notification-inbox row (`inbox`). The service
// worker has no Supabase session to mark it read with, so opening the push
// adds it to the link as ?notif=, and the page marks it (PushOpenedWatcher).
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { title: 'binge.', body: event.data?.text() }; }
  event.waitUntil(self.registration.showNotification(data.title || 'binge.', {
    body: data.body || '',
    icon: '/logo192.png?v=4',
    badge: '/favicon-32.png?v=4',
    tag: data.tag,
    data: { url: data.url || '/home', inbox: data.inbox },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const link = new URL(event.notification.data?.url || '/home', self.location.origin);
  const inbox = event.notification.data?.inbox;
  if (Number.isInteger(inbox)) link.searchParams.set('notif', String(inbox));
  const target = link.href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows.find((client) => client.url.startsWith(self.location.origin));
    if (existing) {
      await existing.focus();
      return existing.navigate(target);
    }
    return self.clients.openWindow(target);
  })());
});
