// Ultra-Fast Service Worker for /reportline/
// 1. Pre-caches HTML shell on install for sub-100ms repeat entry
// 2. Content-hashed Vite JS/CSS chunks: Cache-First (~2ms instant load)
// 3. HTML shell (clean URL): Stale-While-Revalidate (~15ms repeat load + silent background update)
const CACHE_NAME = 'zs-reportline-v17';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(['/reportline/']))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Content-hashed Vite JS/CSS chunks: Cache-First (zero network wait on repeat visits!)
  if (url.pathname.startsWith('/reportline/assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((resp) => {
            if (resp && resp.ok) cache.put(event.request, resp.clone());
            return resp;
          });
        })
      )
    );
    return;
  }

  // Clean HTML shell: Stale-While-Revalidate for instant repeat opens
  const isHtmlShell =
    url.pathname === '/reportline' ||
    url.pathname === '/reportline/' ||
    url.pathname === '/reportline/index.html';

  if (isHtmlShell && !url.search) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match('/reportline/').then((cached) => {
          const networkPromise = fetch(event.request)
            .then((resp) => {
              if (resp && resp.ok) cache.put('/reportline/', resp.clone());
              return resp;
            })
            .catch(() => null);
          return cached || networkPromise;
        })
      )
    );
  }
});
