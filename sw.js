// Made by build.mjs from src/sw.js. Change that, not sw.js in the root.
// Network first, so visitors always get the latest version; cache when offline.
const PREFIX = 'jomimapo-';
const CACHE = `${PREFIX}d83bf96533`;
const OLD = 'jomimap-v1';
const FILES = [
  "./",
  "en/",
  "guide/",
  "en/guide/",
  "css/style.css?v=f1d65af288",
  "js/theme.js?v=97624bcb82",
  "js/analytics.js?v=39d3963cf4",
  "js/units.js?v=acb44b9b3b",
  "js/app.js?v=7bc0058ec6",
  "js/offline.js?v=e437c7495a",
  "fonts/bengali.woff2",
  "fonts/latin.woff2",
  "images/JomiMap-Logo.svg",
  "images/by-avropi-labs-for-light.svg",
  "images/by-avropi-labs-for-dark.svg",
  "images/paypal-wordmark.svg",
  "images/ko-fi-wordmark.avif",
  "favicon/favicon-96x96.png",
  "favicon/apple-touch-icon.png",
  "favicon/512.png",
  "manifest.json"
];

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
