/* sw-ontruong.js — VA-OFFLINE-09-09 · VA-APP-28-09 · VA-SWSOI-28-09 · thợ nền của trang Ôn bài ở trường
 *                   và của app chung «Thầy Công»
 *
 * ══ CHỈ MẤY NHÓM, KHÔNG HƠN ═════════════════════════════════════════════
 * Thợ nền đăng ký ở gốc (/sw-ontruong.js) nên nó ĐỨNG TRƯỚC CẢ SITE — kể cả `ghi-danh`,
 * `bang-diem`, `tien-bo`, mọi deck, mọi trang bài. Luật số một: **đường nào không nằm trong
 * danh sách VO dưới đây thì KHÔNG ĐỘNG TỚI** — không `respondWith`, y như chưa có thợ nền.
 * Tiếng /audio/… cũng KHÔNG đụng (VA-TIENGTHANG-28-09: v2 trộn phản hồi opaque với 206 dựng
 * từ đệm → nghe vài giây rồi chuyển giọng máy).
 *
 * ══ VỎ · MẠNG TRƯỚC, CHỜ TỐI ĐA 3 GIÂY ══════════════════════════════════
 * Thầy 28/09: «nhanh tốt hơn». Tải TRỌN thân trong 3 giây → bản mới; quá hạn mà đệm có → bản cũ
 * ngay, bản mới tải tiếp sau lưng. Chưa có đệm → chờ mạng. Mạng hỏng → đệm → 504.
 *
 * ══ VA-SWSOI-28-09 · SỬA THEO BẢN SOI CHATGPT (A1–A5) ═══════════════════
 *  A1 · máy chủ trả 5xx/408 thì ưu tiên bản đệm (v3 để 503 thắng cuộc đua, bỏ qua bản lưu).
 *       Chỉ LƯU phản hồi 200 — không lưu trang lỗi.
 *  A2 · đổi VER: CHUYỂN khoá vỏ từ đệm vỏ đời cũ sang đệm hiện hành rồi mới xoá (v3 xoá trước →
 *       mất mạng ngay sau khi nâng cấp là 504 dù máy từng có vỏ).
 *  A3 · ghi đệm KHÔNG nằm trong cuộc đua 3 giây (ghi đĩa chậm không được đẩy em về bản cũ).
 *  A4 · hai lượt tải cùng khoá: lượt BẮT ĐẦU sau thắng; lượt cũ kết thúc muộn không ghi đè.
 *  A5 · đọc/xoá đệm theo TÊN CHÍNH XÁC (v3 so tiền tố → «ontruong-v30» cũng sống sót);
 *       /pwa/ thay bằng danh sách tên file cụ thể.
 */
'use strict';

var VER      = 'ontruong-v4';
var DEM_VO   = VER + '-vo';
var GIU      = [DEM_VO];                          /* tên đệm được sống — so ĐÚNG TÊN */
var CHO_MANG = 3000;                              /* ms — thầy chốt «nhanh» 28/09 */
var VO = ['/on-truong', '/on-truong.html', '/on-truong.json', '/app', '/app.html',
          '/thaycong.webmanifest', '/pwa/cai-app.js', '/pwa/icon-192.png', '/pwa/icon-512.png',
          '/pwa/icon-maskable-512.png', '/pwa/apple-touch-icon.png'];

function laVo(u){ return VO.indexOf(u.pathname) >= 0; }
function laTieng(u){ return u.pathname.indexOf('/audio/') === 0; }

self.addEventListener('install', function(e){
  /* ⚠ KHÔNG tải sẵn gì — vỏ 6 MB vào đệm ở lần đầu em mở, đúng lúc em cần. */
  e.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(ds){
      var cu = ds.filter(function(d){ return d.indexOf('ontruong-') === 0 && GIU.indexOf(d) < 0; });
      var vocu = cu.filter(function(d){ return /-vo$/.test(d); });
      /* A2 · chuyển khoá vỏ đời cũ sang đệm mới (không đè khoá đệm mới đã có) — RỒI mới xoá. */
      return caches.open(DEM_VO).then(function(moi){
        return vocu.reduce(function(p, ten){
          return p.then(function(){ return caches.open(ten); }).then(function(c){
            return c.keys().then(function(ks){
              return Promise.all(ks.map(function(k){
                return moi.match(k).then(function(co){
                  if (co) return;
                  return c.match(k).then(function(r){ if (r && r.status === 200) return moi.put(k, r); });
                });
              }));
            });
          });
        }, Promise.resolve());
      }).then(function(){
        return Promise.all(cu.map(function(d){ return caches['delete'](d); }));
      })['catch'](function(){});
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var q = e.request;
  if (q.method !== 'GET') return;                   /* nộp bài, thống kê: không đụng */
  var u;
  try { u = new URL(q.url); } catch (_) { return; }
  if (u.origin !== self.location.origin) return;    /* Supabase, R2, CDN: không đụng */
  if (laTieng(u)) return;                           /* tiếng: đi thẳng */
  if (laVo(u)) { e.respondWith(vo(e, q, u)); return; }
  /* Còn lại: KHÔNG respondWith. */
});

var SO_LUOT = {};                                   /* A4 · khoá → số lượt bắt đầu gần nhất */
var DA_GHI  = {};                                   /* A4 · khoá → số lượt đã ghi gần nhất */

function laLoiMay(r){ return !r || r.status >= 500 || r.status === 408; }

/* ══ VỎ ══════════════════════════════════════════════════════════════ */
function vo(e, q, u){
  var khoa = u.origin + u.pathname;                 /* bỏ ?cb=… / ?nguon=… khi cất */
  /* ==VA-APPBAN-28-09== ?v=<md5> (app.html gắn cho cai-app.js) là MỘT PHẦN của khoá: trang mới xin ?v= mới
     → đệm không có → chờ mạng, không bao giờ trả JS đời cũ cho trang đời mới (ảnh ?kiem=1 của thầy 28/09). */
  var ban = u.searchParams && u.searchParams.get('v');
  if (ban && /^[0-9a-f]{6,16}$/.test(ban)) khoa += '?v=' + ban;
  var luot = SO_LUOT[khoa] = (SO_LUOT[khoa] || 0) + 1;
  var dem = caches.open(DEM_VO);
  var tuDem = dem.then(function(d){ return d.match(khoa); })['catch'](function(){ return undefined; });
  var cat = null;
  /* tải TRỌN thân → Response mới; ghi đệm chạy riêng (A3) */
  var mang = fetch(q).then(function(r){
    if (!r || r.type === 'opaqueredirect' || r.status !== 200) return r;
    return r.blob().then(function(b){
      var tuoi = new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers });
      var ban = tuoi.clone();
      cat = dem.then(function(d){
        if ((DA_GHI[khoa] || 0) > luot) return;     /* A4 · đã có lượt MỚI hơn ghi rồi */
        /* ==VA-SWA4B-28-09== giữ chỗ TRƯỚC khi ghi (ChatGPT soi lần 2): v4 chỉ đánh dấu sau khi ghi xong → lượt mới đang
           ghi dở trên đĩa chậm thì lượt cũ xong muộn vẫn lọt chốt và đè. */
        DA_GHI[khoa] = luot;
        return d.put(khoa, ban);
      })['catch'](function(){});
      return tuoi;
    });
  });
  try {
    e.waitUntil(mang.then(function(){ return cat; }, function(){})['catch'](function(){}));
  } catch (_) {}
  /* A1 · 5xx/408 coi như «chưa có bản dùng được» trong cuộc đua */
  var dungDuoc = mang.then(function(r){ return laLoiMay(r) ? null : r; }, function(){ return null; });
  var het = new Promise(function(ok){ setTimeout(function(){ ok(null); }, CHO_MANG); });
  return Promise.race([dungDuoc, het.then(function(){ return tuDem; })]).then(function(r){
    if (r) return r;
    return dungDuoc.then(function(r2){ return r2 || tuDem; }).then(function(r3){
      if (r3) return r3;
      /* không đệm: trả nguyên lỗi máy chủ nếu có (giữ thông báo), không thì 504 */
      return mang.then(function(r4){ return r4 || new Response('', { status: 504 }); },
                       function(){ return new Response('', { status: 504 }); });
    });
  });
}
