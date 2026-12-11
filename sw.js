const CACHE_NAME = 'gmtv-quotation-unit-price-20261211'
const BASE = '/gmtv-project-quotation/'
const APP_SHELL = [
  BASE,
  BASE + 'index.html',
  BASE + 'assets/index-unit-price-20261211.js',
  BASE + 'assets/price-editor.css',
  BASE + 'manifest.webmanifest',
  BASE + 'apple-touch-icon.png',
  BASE + 'icons/icon-192.png',
  BASE + 'icons/icon-512.png',
  BASE + 'assets/brand-patch.js',
  BASE + 'assets/brand-patch.css',
  BASE + 'pwa-install.js',
  BASE + 'mobile-viewport-fix.js'
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(BASE + 'index.html', copy))
          return response
        })
        .catch(() => caches.match(BASE + 'index.html'))
    )
    return
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone()
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy))
      }
      return response
    }))
  )
})
