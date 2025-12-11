// Service Worker Cache Name
const CACHE_NAME = 'social-boost-cache-v1';

// List of core files to cache (replace with your actual paths)
const urlsToCache = [
    '/',
    '/index.html',
    '/pricing.html',
    '/contact.html',
    '/styles.css',
    '/script.js',
    '/manifest.json',
    // Add paths for your icons here
    '/icon-192x192.png', 
    '/icon-512x512.png'
];

// 1. INSTALL: Caches static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and pre-cached core assets');
        return cache.addAll(urlsToCache);
      })
  );
});

// 2. FETCH: Serves content from cache first (Offline capability)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        // No cache hit - fetch from network
        return fetch(event.request);
      }
    )
  );
});

// 3. ACTIVATE: Cleans up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            // Delete old caches
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
