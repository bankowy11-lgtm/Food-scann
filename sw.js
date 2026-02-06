const CACHE_NAME = 'foodscan-v1';
const URLS_TO_CACHE = [
  './index.html',
  './manifest.json',
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone/babel.min.js'
];

// Instalacja service workera
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache otwarty');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Aktywacja i czyszczenie starych cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Usuwanie starego cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Strategia Network First (API) i Cache First (zasoby statyczne)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // Dla API OpenFoodFacts - zawsze próbuj network first
  if (url.hostname === 'world.openfoodfacts.org') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Klonuj odpowiedź, żeby móc ją zapisać w cache
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(() => {
          // Jeśli network fail, spróbuj z cache
          return caches.match(event.request);
        })
    );
  } 
  // Dla pozostałych zasobów - cache first
  else {
    event.respondWith(
      caches.match(event.request)
        .then((response) => {
          if (response) {
            return response;
          }
          return fetch(event.request).then((response) => {
            // Nie cache'uj jeśli nie jest to valid response
            if (!response || response.status !== 200 || response.type === 'error') {
              return response;
            }
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
            return response;
          });
        })
    );
  }
});
