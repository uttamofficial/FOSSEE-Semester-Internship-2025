// FOSSEE Workshop Portal Service Worker
const CACHE_NAME = 'fossee-workshop-v1.0.0';
const STATIC_CACHE_URLS = [
  '/',
  '/workshop/',
  '/workshop/login/',
  '/workshop/register/',
  '/workshop/types/',
  '/static/workshop_app/css/base.css',
  '/static/workshop_app/css/enhanced-ui.css',
  '/static/workshop_app/js/enhanced-ui.js',
  '/static/workshop_app/manifest.json'
];

// Install event - cache static resources
self.addEventListener('install', (event) => {
  console.log('🚀 Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('📦 Service Worker: Caching static resources');
        return cache.addAll(STATIC_CACHE_URLS.map(url => new Request(url, {cache: 'reload'})));
      })
      .catch((error) => {
        console.warn('⚠️ Service Worker: Failed to cache some resources', error);
      })
  );
  
  // Skip waiting to activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('✅ Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => {
            console.log('🗑️ Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          })
      );
    })
  );
  
  // Claim all clients immediately
  return self.clients.claim();
});

// Fetch event - serve from cache with network fallback
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }
  
  // Skip chrome-extension and other non-http requests
  if (!event.request.url.startsWith('http')) {
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        // Return cached version if available
        if (cachedResponse) {
          console.log('📦 Service Worker: Serving from cache:', event.request.url);
          return cachedResponse;
        }
        
        // Otherwise fetch from network
        console.log('🌐 Service Worker: Fetching from network:', event.request.url);
        return fetch(event.request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clone the response before caching
            const responseToCache = response.clone();
            
            // Cache successful responses for static assets
            if (event.request.url.includes('/static/') || 
                event.request.url.includes('.css') || 
                event.request.url.includes('.js') ||
                event.request.url.includes('.png') ||
                event.request.url.includes('.jpg') ||
                event.request.url.includes('.svg')) {
              
              caches.open(CACHE_NAME)
                .then((cache) => {
                  cache.put(event.request, responseToCache);
                });
            }
            
            return response;
          })
          .catch((error) => {
            console.warn('⚠️ Service Worker: Network fetch failed:', error);
            
            // Return a custom offline page for navigation requests
            if (event.request.mode === 'navigate') {
              return new Response(
                `<!DOCTYPE html>
                <html>
                <head>
                  <title>Offline - FOSSEE Workshops</title>
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <style>
                    body { 
                      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                      color: white;
                      text-align: center;
                      padding: 2rem;
                      min-height: 100vh;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      margin: 0;
                    }
                    .offline-content {
                      background: rgba(255, 255, 255, 0.1);
                      backdrop-filter: blur(10px);
                      border-radius: 20px;
                      padding: 3rem;
                      max-width: 500px;
                    }
                    h1 { margin-bottom: 1rem; }
                    p { margin-bottom: 2rem; opacity: 0.9; }
                    button {
                      background: rgba(255, 255, 255, 0.2);
                      border: 2px solid rgba(255, 255, 255, 0.3);
                      color: white;
                      padding: 1rem 2rem;
                      border-radius: 10px;
                      cursor: pointer;
                      font-size: 1rem;
                      transition: all 0.3s ease;
                    }
                    button:hover {
                      background: rgba(255, 255, 255, 0.3);
                      transform: translateY(-2px);
                    }
                  </style>
                </head>
                <body>
                  <div class="offline-content">
                    <h1>🌐 You're Offline</h1>
                    <p>It looks like you're not connected to the internet. Please check your connection and try again.</p>
                    <button onclick="window.location.reload()">Try Again</button>
                  </div>
                </body>
                </html>`,
                {
                  headers: {
                    'Content-Type': 'text/html',
                  },
                }
              );
            }
            
            // For other requests, just fail
            throw error;
          });
      })
  );
});

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('🔄 Service Worker: Background sync triggered');
  
  if (event.tag === 'workshop-data-sync') {
    event.waitUntil(
      // Add your background sync logic here
      console.log('📊 Service Worker: Syncing workshop data...')
    );
  }
});

// Push notifications (for future use)
self.addEventListener('push', (event) => {
  console.log('🔔 Service Worker: Push notification received');
  
  const options = {
    body: event.data ? event.data.text() : 'New workshop notification',
    icon: '/static/workshop_app/img/icon-192.png',
    badge: '/static/workshop_app/img/icon-192.png',
    vibrate: [200, 100, 200],
    data: {
      url: '/workshop/'
    },
    actions: [
      {
        action: 'view',
        title: 'View Workshop',
        icon: '/static/workshop_app/img/icon-192.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/static/workshop_app/img/icon-192.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('FOSSEE Workshop Portal', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('🔔 Service Worker: Notification clicked');
  
  event.notification.close();
  
  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow(event.notification.data.url || '/workshop/')
    );
  }
});

console.log('🎉 FOSSEE Workshop Portal Service Worker loaded successfully!');