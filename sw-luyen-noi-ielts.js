/* ==VA-CAIAPPLN-18-10== thợ nền riêng của app «Luyện Nói IELTS» — CHỈ giữ trang + dữ liệu + icon của app (đường bắt đầu
   /luyen-noi-ielts); không đụng tiếng (/audio/…) hay trang khác của thaycong.com. Trang luôn lấy bản mới khi có mạng (no-store),
   mất mạng mới dùng bản đã giữ. */
const V='luyennoi-v1';
const FILES=['/luyen-noi-ielts','/luyen-noi-ielts.webmanifest','/luyen-noi-ielts-icon-192.png','/luyen-noi-ielts-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('luyennoi')&&k!==V).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/luyen-noi-ielts'))return;
 e.respondWith((e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-store'}):fetch(e.request)).then(r=>{if(r&&r.redirected)return Response.redirect(r.url,302);/* ==VA-SWCHUYEN-02-11== .html → 308: không trả bản đã chuyển cho trang điều hướng */if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));}return r;})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('/luyen-noi-ielts'))));});
