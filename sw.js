// Offline support.
//
// Deliberately network-first: during development a cache-first worker serves
// stale files after every edit, which is maddening. This fetches fresh when
// online and falls back to the cache only when the network fails. The one
// exception is a content-versioned painting or narration: its URL changes whenever
// its bytes change, so rereading can safely use the cached copy first.
//
// Two things bite specifically on an iOS home-screen app, and both are
// handled below:
//
//   1. `fetch()` inside a worker still consults the browser's own HTTP cache.
//      python3 -m http.server sends Last-Modified but no Cache-Control, so
//      Safari applies *heuristic* freshness and can serve a stale file
//      without revalidating — network-first isn't enough on its own. Every
//      request here is therefore made with cache: 'no-cache' (REVALIDATE
//      below), which means "always ask the server": the browser never trusts
//      its own idea of freshness, but it does send the ETag/Last-Modified it
//      has, so a file that hasn't changed comes back as a bodiless 304 and is
//      served from the HTTP cache. This used to be 'no-store', which avoids
//      staleness just as well but skips the HTTP cache entirely — no
//      validators sent, so every launch downloaded the whole app (~450KB
//      gzipped) again even when nothing had changed.
//
//   2. If install fails, the new worker never activates and the old one keeps
//      serving the old files forever. cache.addAll() is atomic, so one slow
//      or failed file would sink the whole update. Files are cached
//      individually here and a failure is tolerated — precaching is an
//      optimisation, not a correctness requirement, since the fetch handler
//      populates the cache as pages are used anyway.
//
// The heavy per-kanji data (kanji-expansion-plan.md §4) is deliberately NOT
// listed below: src/data/kanji-grade-*.js, stroke-grade-*.js and
// kanji-components-*.js (well over
// 1MB apiece once every jōyō grade is loaded) are fetched lazily, on demand,
// per grade — precaching all of them here would defeat the whole point.
// They still end up cached, just opportunistically, the first time the
// fetch handler actually sees a request for one. Only the always-needed
// manifest and kana stroke data are small enough to be worth precaching.

const VERSION = '2026-12-24';
const CACHE_PREFIX = 'kana-quest-';
const CACHE = `${CACHE_PREFIX}${VERSION}`;

// See note 1 above. test/service-worker.js checks every network fetch here
// uses it, so neither 'no-store' nor the default mode creeps back in.
const REVALIDATE = { cache: 'no-cache' };

const SHELL = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'icons/icon-180.png?v=book-trail-1',
  'icons/icon-192.png?v=book-trail-1',
  'icons/icon-512.png?v=book-trail-1',
  'icons/icon-512-maskable.png?v=book-trail-1',
  'vendor/wanakana.min.js',
  'src/app.js',
  'src/kana.js',
  'src/kanji.js',
  'src/data/kanji-manifest.js',
  // The JLPT and Kanji Trail teaching orders — small, and needed as soon as
  // the kanji course list is built, like the manifest itself.
  'src/data/kanji-orders.js',
  'src/kanji-components.js',
  'src/kanji-compare.js',
  'src/confusions.js',
  // The shared component->keyword map only; the per-grade breakdowns
  // (kanji-components-*.js) are lazy, like the kanji and stroke data they
  // load alongside.
  'src/data/components.js',
  'src/srs.js',
  'src/progress-history.js',
  'src/fsrs.js',
  'src/vocab.js',
  // Imported at boot like everything else here (test/service-worker.js
  // checks this list against app.js's real static- and lazy-import graph);
  // ~200KB, but the app cannot start without it.
  'src/data/vocab-manifest.js',
  'src/store.js',
  'src/merge.js',
  'src/contributions.js',
  // These are not on app.js's STATIC import graph (S4:
  // review-2026-09-24.md; watch.js: watch-plan.md) — each is fetched with a plain import() the
  // first time it's actually needed (Settings, the feedback sheet, a
  // paired profile's own sync attempt, opening a story). They stay here
  // regardless: SHELL is what makes those screens still work OFFLINE after
  // one online visit, which has nothing to do with when they're fetched.
  'src/changelog.js',
  'src/feedback.js',
  'src/sync-protocol.js',
  'src/sync-transport.js',
  'src/reader.js',
  'src/watch.js',

  'src/strokes.js',
  'src/data/stroke-kana.js',
  'src/stroke-geometry.js',
  'src/stroke-grader.js',
  'src/writing.js',
  'src/library.js',
  'src/furigana.js',
  'src/data/story-manifest.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(async (path) => {
      try {
        const response = await fetch(path, REVALIDATE);
        if (response.ok) await cache.put(path, response);
      } catch {
        // Tolerated on purpose — see note 2 above.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Multiple project PWAs can share one origin (notably on GitHub Pages).
    // Remove only superseded Kanji Trail caches, never a sibling app's data.
    await Promise.all(keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const url = new URL(request.url);
    const artPrefix = `${new URL(self.registration.scope).pathname}assets/stories/`;
    const versionedAsset = url.pathname.startsWith(artPrefix)
      && /^[a-z0-9-]+\/[a-zA-Z0-9_-]+\.(webp|mp3)$/.test(url.pathname.slice(artPrefix.length))
      && /^\?v=[a-f0-9]{16}$/.test(url.search);
    if (versionedAsset) {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
    }
    try {
      // By URL rather than by Request: a navigate-mode Request cannot be
      // rebuilt with different cache options, and this app sends no headers
      // or credentials worth preserving.
      const fresh = await fetch(request.url, REVALIDATE);
      if (fresh.ok) {
        const cache = await caches.open(CACHE);
        // Keep the worker alive until the runtime response is safely cached.
        await cache.put(request, fresh.clone());
      }
      return fresh;
    } catch {
      // Search only Kanji Trail's current cache. A same-origin sibling PWA
      // must never become an accidental fallback source for this app.
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      // The app shell is a valid fallback for SPA navigations only. Returning
      // HTML for a missing script/image/data chunk hides the real failure and
      // produces confusing parse or decode errors.
      if (request.mode === 'navigate') {
        const shell = await cache.match('index.html');
        if (shell) return shell;
      }
      throw new Error('offline and nothing cached');
    }
  })());
});

// Lets the page force an update without waiting for a navigation.
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});
