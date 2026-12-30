const CACHE = 'fib-tem-training-v2';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(cache => {
    const reload = path => cache.add(new Request(path, { cache: 'reload' }));
    // Direct launches may go offline before the first visit to the home page.
    const assets = ['./analytics.js', './favicon.ico', './favicon.svg', './manifest.webmanifest', './icon-192.png'];
    return Promise.all([reload('./index.html')].concat(assets.map(path => reload(path).catch(() => {}))));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok) {
        const cache = await caches.open(CACHE);
        cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (err) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (url.href === self.registration.scope) {
        const home = await caches.match('./index.html');
        if (home) return home;
      }
      throw err;
    }
  })());
});
