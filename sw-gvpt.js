/* ==VA-GVPTAPP-08-12== thợ nền của app «Góc giáo viên» (PWA) — đăng ký với scope /goc-giao-vien.
   KHÔNG CẤT GÌ: không Cache Storage, không giữ trang hay dữ liệu (giáo viên phải luôn thấy điểm mới nhất,
   không bao giờ thấy sổ điểm cũ). Việc duy nhất: mất mạng lúc mở trang thì hiện một trang báo thay cho màn khủng long. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
var MAT_MANG = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
  + '<title>Góc giáo viên — mất mạng</title><style>body{margin:0;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#eef2f8;color:#16203a;'
  + 'display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center}'
  + 'h1{font-size:20px;color:#172a4f;margin:0 0 8px}button{font:inherit;font-weight:600;margin-top:16px;padding:10px 22px;border:0;border-radius:10px;background:#0f8f86;color:#fff;min-height:44px;cursor:pointer}</style></head>'
  + '<body><div><h1>Chưa kết nối được</h1><p>Góc giáo viên cần mạng để lấy điểm và danh sách lớp mới nhất.<br>Kiểm tra Wi-Fi hoặc dữ liệu di động, rồi bấm Thử lại.</p>'
  + '<button onclick="location.reload()">Thử lại</button></div></body></html>';
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate' || e.request.method !== 'GET') return;   /* chỉ lời mở trang; json, ảnh, Supabase đi thẳng mạng như không có thợ nền */
  /* ==VA-GVPTAPPSOI-08-12== chỉ đúng trang Góc giáo viên: scope /goc-giao-vien khớp theo tiền tố nên ôm cả trang giới thiệu và /goc-giao-vien.html
     (308 của Cloudflare — để trình duyệt tự đi, khỏi qua thợ nền; Safari khó tính với chuyển hướng qua thợ nền) */
  var p = new URL(e.request.url).pathname; if (p !== '/goc-giao-vien' && p !== '/goc-giao-vien/') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response(MAT_MANG, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  }));
});
