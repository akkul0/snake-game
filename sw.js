const CACHE_NAME = 'kafa-yilani-v1';
const urlsToCache = [
  './',
  './index.html',
  // Fotoğrafların URL'lerini ekle (picsum veya kendi yüklediklerin)
  'https://i.imgur.com/IPByPE6.jpeg/40/40',
  'https://i.imgur.com/cDsbEMV.jpeg/40/40',
  'https://i.imgur.com/IAI6oAT.png/40/40'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});