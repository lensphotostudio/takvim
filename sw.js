// Lens Takip: internet yokken de açılsın
const KASA = 'lens-v1';
self.addEventListener('install', (e) => e.waitUntil(caches.open(KASA).then((k) => k.addAll(['./', './index.html'])).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then((y) => {
    if (y.ok) { const kopya = y.clone(); e.waitUntil(caches.open(KASA).then((k) => k.put(r, kopya))); }
    return y;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then((y) => y || caches.match('./index.html'))));
});
