const cacheName = 'sivabalaji-portfolio-d77fe2f81b8becd0';
const files = ["B-K-Siva-Balaji-Resume.pdf", "biohack-team.webp", "depth.webp", "employee-editorial.webp", "helix-cover.webp", "index.html", "maintenance-cover.webp", "offline.js", "pcb-cover.webp", "portfolio-offline.html", "reserve-homepage.png", "reserve.webp", "sovereign-cover.webp", "style.css", "tcs-2.webp", "theme.js"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('sivabalaji-portfolio-') && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const key = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  if (!files.includes(key)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) || fetch(event.request)));
});
