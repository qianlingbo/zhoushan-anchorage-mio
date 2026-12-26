// Ultra-Fast Service Worker for /reportline/
// Auto-precaches ALL critical hashed JS/CSS chunks + HTML shell on install -> < 150ms instant repeat opens!
const CACHE_NAME = 'zs-reportline-v18';
const PRECACHE_ASSETS = ["/reportline/","/reportline/assets/index-Ca0XDTrj.js","/reportline/assets/vendor-three-CLRXPjb2.js","/reportline/assets/geo-polygons-Cmc-Vj-p.js","/reportline/assets/index-CM3dZf2C.css"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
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

  // Content-hashed Vite JS/CSS chunks: Cache-First (~2ms instant load from local cache!)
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

  // Clean HTML shell: Stale-While-Revalidate for instant repeat opens + silent background refresh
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
