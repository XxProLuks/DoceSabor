// DoceSabor Service Worker - v1.0.0
const CACHE_NAME = 'docesabor-v2';
const OFFLINE_URL = '/offline.html';

// Assets to cache immediately on install
const PRECACHE_ASSETS = [
    '/',
    '/index.html',
    '/catalogo.html',
    '/entregas.html',
    '/offline.html',
    '/manifest.json',
    '/src/style.css',
    '/logo.jpg',
    '/logo.png',
    '/logo-192x192.png',
    '/logo-512x512.png',
    // Local libraries
    '/libs/react.production.min.js',
    '/libs/react-dom.production.min.js',
    '/libs/qrcode.min.js',
    '/libs/jspdf.umd.min.js',
    '/libs/jspdf-autotable.min.js',
    '/libs/chart.umd.min.js',
    '/libs/dexie.min.js',
    '/libs/xlsx.full.min.js',
    '/libs/tesseract.min.js'
];

// Install event - precache essential assets
self.addEventListener('install', (event) => {
    console.log('[SW] Installing Service Worker...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[SW] Precaching assets...');
                return cache.addAll(PRECACHE_ASSETS);
            })
            .then(() => {
                console.log('[SW] Precaching complete!');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('[SW] Precaching failed:', error);
            })
    );
});

// Activate event - cleanup old caches
self.addEventListener('activate', (event) => {
    console.log('[SW] Activating Service Worker...');
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((name) => name !== CACHE_NAME)
                        .map((name) => {
                            console.log('[SW] Deleting old cache:', name);
                            return caches.delete(name);
                        })
                );
            })
            .then(() => {
                console.log('[SW] Claiming clients...');
                return self.clients.claim();
            })
    );
});

// Fetch event - network first, then cache, then offline page
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip non-GET requests
    if (request.method !== 'GET') return;

    // Skip Firebase/external API requests (let them go to network)
    if (url.origin !== location.origin &&
        !url.hostname.includes('gstatic.com') &&
        !url.hostname.includes('googleapis.com')) {
        return;
    }

    // For HTML pages - network first, then cache
    if (request.headers.get('accept')?.includes('text/html')) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    // Clone and cache the response
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(request, clone);
                    });
                    return response;
                })
                .catch(async () => {
                    // Try cache first
                    const cached = await caches.match(request);
                    if (cached) return cached;
                    // Fallback to offline page
                    return caches.match(OFFLINE_URL);
                })
        );
        return;
    }

    // For other assets - cache first, then network
    event.respondWith(
        caches.match(request)
            .then((cached) => {
                if (cached) {
                    // Return cached, but also fetch and update cache in background
                    fetch(request).then((response) => {
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(request, response);
                        });
                    }).catch(() => { });
                    return cached;
                }
                // Not in cache, fetch from network
                return fetch(request).then((response) => {
                    // Cache the response for future
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(request, clone);
                    });
                    return response;
                });
            })
            .catch(() => {
                // If all fails, return offline page for navigation
                if (request.mode === 'navigate') {
                    return caches.match(OFFLINE_URL);
                }
            })
    );
});

// Background sync for offline sales
self.addEventListener('sync', (event) => {
    console.log('[SW] Background sync:', event.tag);
    if (event.tag === 'sync-sales') {
        event.waitUntil(syncOfflineSales());
    }
});

async function syncOfflineSales() {
    console.log('[SW] Syncing offline sales...');
    // This will be handled by the main app via IndexedDB
    const clients = await self.clients.matchAll();
    clients.forEach(client => {
        client.postMessage({ type: 'SYNC_OFFLINE_DATA' });
    });
}

// Push notifications
self.addEventListener('push', (event) => {
    const data = event.data?.json() || {};
    const options = {
        body: data.body || 'Nova notificação',
        icon: '/logo-192x192.png',
        badge: '/logo-96x96.png',
        vibrate: [100, 50, 100],
        data: data.url || '/',
        actions: data.actions || []
    };
    event.waitUntil(
        self.registration.showNotification(data.title || 'DoceSabor', options)
    );
});

// Notification click
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data || '/')
    );
});

console.log('[SW] Service Worker loaded!');
