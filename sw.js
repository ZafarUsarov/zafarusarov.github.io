const CACHE = 'zu-v5.7.10';
const FILES = ['./','./index.html','./style.css?v=5.7.10','./script.js?v=5.7.10','./favicon.svg','./uzde-logo.webp','./qr-code.svg','./contact.vcf','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/zafar-usarov.webp'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('zu-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') return (await cache.match('./index.html')) || fetch(request);
    return (await cache.match(request)) || fetch(request);
  })());
});
