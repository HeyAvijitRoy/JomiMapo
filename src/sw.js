// Made by build.mjs from src/sw.js. Change that, not sw.js in the root.
// Network first, so visitors always get the latest version; cache when offline.
const PREFIX = 'jomimapo-';
const CACHE = `${PREFIX}__CACHE__`;
const OLD = 'jomimap-v1';
const FILES = __FILES__;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  // The origin hosts other sites too, so only remove this site's old caches
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key === OLD || key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return cached;
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) event.respondWith(networkFirst(request));
});
