const CACHE_NAME = 'kinder-brain-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/api/activities' // Cache the activities API response
];

// Install service worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch events
self.addEventListener('fetch', (event) => {
  // Check if we're offline
  if (!navigator.onLine) {
    event.respondWith(
      caches.match(event.request)
        .then((response) => {
          // Return cached version or fallback
          if (response) {
            return response;
          }
          
          // For API requests, return a basic response
          if (event.request.url.includes('/api/')) {
            return new Response(
              JSON.stringify({ message: 'You are offline' }),
              { headers: { 'Content-Type': 'application/json' } }
            );
          }
          
          // For HTML requests, return a basic offline page
          if (event.request.headers.get('accept').includes('text/html')) {
            return caches.match('/offline.html');
          }
          
          return new Response('You are offline');
        })
    );
  } else {
    // Online - cache new requests
    event.respondWith(
      caches.match(event.request)
        .then((response) => {
          // Return cached version and update cache in background
          if (response) {
            // Update cache in background
            fetch(event.request)
              .then((networkResponse) => {
                caches.open(CACHE_NAME)
                  .then((cache) => {
                    cache.put(event.request, networkResponse);
                  });
              });
            return response;
          }
          
          // Not in cache, fetch from network
          return fetch(event.request)
            .then((networkResponse) => {
              // Check if valid response
              if (!networkResponse || networkResponse.status !== 200) {
                return networkResponse;
              }
              
              // Clone the response
              const responseToCache = networkResponse.clone();
              
              caches.open(CACHE_NAME)
                .then((cache) => {
                  cache.put(event.request, responseToCache);
                });
              
              return networkResponse;
            });
        })
    );
  }
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});