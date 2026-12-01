/* Offline-Cache: App-Shell wird beim Installieren gespeichert, danach cache-first. */
const CACHE = 'organik-v1.1.0';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css', './fonts/fraunces.woff2', './fonts/plex-sans-400.woff2', './fonts/plex-sans-500.woff2', './fonts/plex-sans-600.woff2', './fonts/plex-mono-500.woff2',
  './js/util.js', './js/alkane.js', './js/mol.js', './js/app.js', './js/games.js', './js/nomen.js',
  './js/data/ch01-05.js', './js/data/ch06-10.js', './js/data/ch11-15.js',
  './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
