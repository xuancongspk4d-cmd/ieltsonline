/* ==VA-TAPDOCCONGKHAI-03-11== (sinh từ sw-be-tap-doc.js) service worker riêng của app «Cassie tập đọc» (be.thaycong.com/be-tap-doc · thaycong.com/be-tap-doc).
   Trang + icon: mạng trước, mất mạng thì bản đã lưu. Tiếng /audio/tapdoc/* (đi qua _worker.js, cùng tên miền): lưu lần đầu nghe,
   lần sau phát từ máy — bé chơi được cả khi mất mạng. Không đụng trang/tiếng khác của thaycong.com. */
const V = 'tapdocck-v1', VT = 'tapdocck-tieng-v1';
const FILES = ['/tap-doc', '/tap-doc.webmanifest', '/be-tap-doc-icon-192.png', '/be-tap-doc-icon-512.png', '/be-tap-doc-icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tapdocck') && k !== V && k !== VT).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.startsWith('/audio/tapdoc/')) {
    if (u.pathname.endsWith('.json')) {   /* mốc truyện: mạng trước (có thể đổi), mất mạng thì bản lưu */
      e.respondWith(fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(VT).then(c => c.put(e.request, cp)); } return r; })
        .catch(() => caches.match(e.request)));
      return;
    }
    e.respondWith(caches.open(VT).then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r && r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (!u.pathname.startsWith('/tap-doc')) return;
  e.respondWith((e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-store' }) : fetch(e.request))
    .then(r => { if (r && r.redirected) return Response.redirect(r.url, 302);   /* ==VA-SWCHUYEN-02-11== /be-tap-doc.html → 308 /be-tap-doc: trả bản đã chuyển cho trang điều hướng = Chrome báo lỗi trắng */
      if (r && r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('/tap-doc'))));
});
