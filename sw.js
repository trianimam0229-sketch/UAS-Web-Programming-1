const CACHE_NAME = 'trian-cms-v1';
const urlsToCache = [
    '/',
    '/UASWebProgramming.html',
    '/uasstylecss300426.css',
    '/uasscript.js'
];

// Install Service Worker & Cache file penting
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('Opened cache');
            return cache.addAll(urlsToCache);
        })
    );
});

// Fetch event untuk offline support
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});

// Listener untuk Push Notification (jika menggunakan Push Server sungguhan)
self.addEventListener('push', event => {
    const options = {
        body: event.data ? event.data.text() : 'Ada pembaruan baru di web Trian!',
        icon: 'https://via.placeholder.com/150',
        badge: 'https://via.placeholder.com/150'
    };
    event.waitUntil(
        self.registration.showNotification('Notifikasi Trian', options)
    );
});