/* ==VA-PODNHA-21-12== thợ nền của app «Podcast nhà mình» (/nghe-nha).
   Tiếng KHÔNG đi qua đây — file nằm trong IndexedDB của máy. Thợ nền chỉ cất VỎ TRANG để mở được khi không có mạng
   (đang trên máy bay / ngoài vùng sóng): có mạng → lấy bản mới rồi cất lại; mất mạng → dùng bản đã cất. */
var KHO = 'nghe-nha-v1';
var VO = ['/nghe-nha', '/nghe-nha.webmanifest', '/pwa/podnha-192.png', '/pwa/podnha-apple-180.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(KHO).then(function (c) { return c.addAll(VO); }).catch(function () {}).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^nghe-nha-/.test(k) && k !== KHO; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url); if (u.origin !== location.origin) return;
  var p = u.pathname, laTrang = e.request.mode === 'navigate';
  if (!laTrang && VO.indexOf(p) < 0) return;
  var khoa = laTrang ? '/nghe-nha' : p;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r && r.ok && !r.redirected) { var b = r.clone(); caches.open(KHO).then(function (c) { c.put(khoa, b); }); }
    return r;
  }).catch(function () { return caches.match(khoa).then(function (m) { return m || new Response('Chưa có mạng và chưa cất bản nào — mở lại khi có mạng.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }); }));
});
