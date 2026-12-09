/* ==VA-BETAPVE-12-10== service worker riêng của Bé Tập Vẽ — CHỈ giữ trang + icon của app (đường bắt đầu /be-tap-ve);
   không đụng tiếng (/audio/…) hay trang khác của thaycong.com. */
const V='betapve-v3';
const FILES=['/be-tap-ve','/be-tap-ve.webmanifest','/be-tap-ve-3muc.json?v=e4e91bae3d','/be-tap-ve-icon-192.png','/be-tap-ve-icon-512.png','/be-tap-ve-icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('betapve')&&k!==V).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/be-tap-ve'))return;
 e.respondWith((e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-store'}):fetch(e.request)).then(r=>{if(r&&r.redirected)return Response.redirect(r.url,302);/* ==VA-SWCHUYEN-02-11== .html → 308: không trả bản đã chuyển cho trang điều hướng */if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));}return r;})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('/be-tap-ve'))));});
