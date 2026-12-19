// Service worker panel admin: menyimpan halaman dan file agar bisa dibuka cepat dan tetap terbuka saat sinyal lemah.
// Data pesanan dan produk tidak pernah disimpan di cache (selalu diambil dari Supabase).
const CACHE = "admin-asthapedia-v1";
const SHELL = [
  "admin.html",
  "assets/admin.css",
  "assets/admin-core.js",
  "assets/admin.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  // Jangan pernah menyimpan permintaan ke Supabase atau pihak lain
  if (url.origin !== self.location.origin || event.request.method !== "GET") return;

  // Berkas panel: coba jaringan dulu (agar pembaruan langsung terlihat), cadangan dari cache bila offline
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then(hit => hit || caches.match("admin.html")))
  );
});
