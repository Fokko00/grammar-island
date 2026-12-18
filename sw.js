/* Offline-Speicher für Grammar Island. Bei jeder neuen Version VERSION erhöhen. */
const VERSION = 'gi-2026-12-18a';
const FILES = ['./', './index.html', './game.js', './rl.js', './g4.js', './g5.js', './g6.js', './g7.js', './g8.js', './g9.js', './g10.js',
  './fonts/fredoka.woff2', './fonts/nunito.woff2', './icon-180.png', './icon-192.png', './icon-512.png', './manifest.webmanifest',
  './img/boss10.webp', './img/boss4.webp', './img/boss5.webp', './img/boss6.webp', './img/boss7.webp', './img/boss8.webp', './img/boss9.webp', './img/isl10.webp', './img/isl4.webp', './img/isl5.webp', './img/isl6.webp', './img/isl7.webp', './img/isl8.webp', './img/isl9.webp', './img/pip0-blue.webp', './img/pip0-gold.webp', './img/pip0-green.webp', './img/pip0-pink.webp', './img/pip0-red.webp', './img/pip0-sun.webp', './img/pip1-blue.webp', './img/pip1-gold.webp', './img/pip1-green.webp', './img/pip1-pink.webp', './img/pip1-red.webp', './img/pip1-sun.webp', './img/pip2-blue.webp', './img/pip2-gold.webp', './img/pip2-green.webp', './img/pip2-pink.webp', './img/pip2-red.webp', './img/pip2-sun.webp', './img/pip3-blue.webp', './img/pip3-gold.webp', './img/pip3-green.webp', './img/pip3-pink.webp', './img/pip3-red.webp', './img/pip3-sun.webp', './img/pip4-blue.webp', './img/pip4-gold.webp', './img/pip4-green.webp', './img/pip4-pink.webp', './img/pip4-red.webp', './img/pip4-sun.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
