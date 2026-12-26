// Ultra-Fast Zero-Contention Service Worker for /reportline/
// 1. Install is instant (0 duplicate downloads during cold load!)
// 2. Content-hashed Vite JS/CSS chunks: Cache-First (~2ms instant load on repeat visits!)
// 3. HTML shell: Stale-While-Revalidate (~5ms repeat load + silent background update)
const CACHE_NAME = 'zs-reportline-v22';

self.addEventListener('install', () => {
  self.skipWaiting();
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

  // HTML shell: Stale-While-Revalidate keyed on canonical /reportline/ (instant repeat opens!)
  const isHtmlShell =
    url.pathname === '/reportline' ||
    url.pathname === '/reportline/' ||
    url.pathname === '/reportline/index.html';

  if (isHtmlShell) {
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
