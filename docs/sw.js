const CACHE = "skyday-1797962629208"
const FILES = ["./","manifest.webmanifest","192.png","512.png","assets/index-BzBeoSwI.js","assets/index-Cnl_ULVP.css"]
// build.mjs supplies CACHE and FILES from Vite's production output.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('skyday-') && key !== CACHE)
        .map(key => caches.delete(key))
  )))
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (new URL(request.url).origin !== self.location.origin) return
  event.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(request.mode === 'navigate' ? './' : request)
    return hit || fetch(request)
  }))
})
