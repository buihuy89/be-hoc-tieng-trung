/* Bé học tiếng Trung – bộ nhớ đệm để chạy offline. Đổi VERSION khi cập nhật game để máy tải bản mới. */
const VERSION = 'bhtt-v1';
const FILES = ['./', 'index.html', 'app.js', 'data.js', 'images.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Có mạng thì lấy bản mới nhất, mất mạng thì dùng bản đã lưu. Phông chữ Google cũng được lưu lại sau lần tải đầu. */
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (req.method !== 'GET' || (url.origin !== location.origin && !font)) return;
  const key = req.mode === 'navigate' ? 'index.html' : req;
  e.respondWith(
    fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(ch => ch.put(key, c)); } return r; })
      .catch(() => caches.match(key).then(hit => hit || caches.match(req, { ignoreSearch: true })))
  );
});
