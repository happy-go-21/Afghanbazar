const CACHE_NAME = 'afghanistan-marketplace-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/about.html',
  '/books.html',
  '/contact.html',
  '/electronics.html',
  '/fashion.html',
  '/feedback.html',
  '/games.html',
  '/home.html',
  '/jobs.html',
  '/kids.html',
  '/login.html',
  '/pets.html',
  '/post.html',
  '/privacy.html',
  '/products.html',
  '/realestate.html',
  '/services.html',
  '/sports.html',
  '/vehicles.html',
  '/style.css',
  '/script.js',
  '/manifest.json'
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});