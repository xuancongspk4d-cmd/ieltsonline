/* ==VA-APP-28-09== · cai-app.js — app chung «Thầy Công» (PWA)
 * SINH RA bởi _Chung/ma nguon (deck Tong Quat)/sinh_app.py từ app_nguon/cai-app.src.js.
 * ĐỪNG sửa tay file trong site/pwa/ — sửa bản nguồn rồi chạy lại sinh_app.py --ghi.
 *
 * Làm ba việc, không hơn:
 *   ① đăng ký thợ nền sw-ontruong.js (thợ nền cũ, chỉ đụng on-truong · app · tiếng)
 *   ② dải «Cài app» — Android: nút cài thật (beforeinstallprompt); iPhone: chỉ đường
 *      Chia sẻ → Thêm vào MH chính. Đã cài (mở từ biểu tượng) thì không hiện.
 *   ③ ĐO lượt mở: một dòng ẨN DANH vào bảng app_mo (trang · mở từ app hay web · mã máy
 *      ngẫu nhiên). Không tên, không số điện thoại, không mã em. Hỏng thì IM.
 * ⚠ Không nộp bài, không đụng điểm. Mọi lỗi ở đây phải im — em vào để học.
 */
(function(){
  if (window.__caiApp) return;
  window.__caiApp = 1;
  var W = window, D = document;
  var SB_URL = 'https://cshembjlifvknhsmucdz.supabase.co', SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var s = D.currentScript;
  var TRANG = (s && s.getAttribute('data-trang')) || 'khac';

  function doc(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghi(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }

  var laApp = false;
  try {
    /* ==VA-APPLA-28-09== · ảnh thầy 28/09: «đã cài và mở bằng app nhưng vẫn còn nút cài app» — chỉ hỏi display-mode
       standalone là hụt (Android có thể mở app ở chế độ khác, hoặc bản cài là lối tắt). Thêm ba dấu:
       · mọi display-mode không phải browser · · start_url của manifest mang ?nguon=app (chỉ app mở kiểu ấy)
       · referrer android-app:// của chính trình chạy app · và NHỚ trong phiên để trang sau (bấm link trong app) vẫn biết. */
    var dm = function(m){ return !!(W.matchMedia && W.matchMedia('(display-mode: ' + m + ')').matches); };
    laApp = dm('standalone') || dm('fullscreen') || dm('minimal-ui') || dm('window-controls-overlay')
         || W.navigator.standalone === true
         /* ==VA-APPSOI3-28-09== ① (ChatGPT soi lần 2): ?nguon=app / referrer chỉ là dấu PHỤ — trình duyệt đã tự nhận
            display-mode: browser thì là tab thường (ai cũng gõ được ?nguon=app), không kết luận «đang trong app». */
         || (!dm('browser') && (/[?&]nguon=app(?:&|$)/.test(location.search || '')
             || /^android-app:\/\/(com\.android\.chrome|org\.chromium\.webapk)/i.test(D.referrer || '')));
    try { if (laApp) sessionStorage.setItem('app.la', '1'); else laApp = sessionStorage.getItem('app.la') === '1'; } catch (e) {}
  } catch (e) {}
  W.__laApp = laApp;
  /* ==VA-NGUON-08-10== · đếm lượt mở theo nền tảng (link đăng mạng mang ?nguon=tt|yt|fb|zalo|qr). Nhớ trong phiên
     để trang sau vẫn biết. 'app' là dấu khác (mở từ app) — không tính là nguồn. 08/10 lần đầu vá thẳng site/ nên
     sinh_app.py ghi đè mất — vá ở BẢN NGUỒN này. */
  var NGUON = null;
  try {
    var ng = new URLSearchParams(location.search).get('nguon');
    /* ==VA-NGUONAPP-26-12== đã nhớ nguồn ngoài thì dấu trong nhà (trangchu, game…) không đè lên */
    var cuNg = null; try { cuNg = sessionStorage.getItem('app.nguon'); } catch (e) {}
    if (ng && ng !== 'app' && /^[a-z0-9-]{1,20}$/.test(ng) && (/^(yt|tt|fb|ig|gg|zalo|qr|smartlink|share)$/.test(ng) || !/^(yt|tt|fb|ig|gg|zalo|qr|smartlink|share)$/.test(cuNg || ''))) { NGUON = ng; try { sessionStorage.setItem('app.nguon', ng); } catch (e) {} }
    else { try { NGUON = sessionStorage.getItem('app.nguon'); } catch (e) {} }
  } catch (e) {}

  /* ① thợ nền — `?sw=0` là đường gỡ của on-truong: đừng cài lại ngay trong lượt ấy */
  try {
    if ('serviceWorker' in navigator && location.protocol === 'https:'
        && !/[?&]sw=0(?:&|$)/.test(location.search || '')) {
      W.addEventListener('load', function(){
        navigator.serviceWorker.register('/sw-ontruong.js')['catch'](function(){});
      });
    }
  } catch (e) {}

  /* ③ đo lượt mở */
  function maMay(){
    var m = doc('app.may');
    if (!m || !/^[a-z0-9]{12}$/.test(m)) {
      m = '';
      for (var i = 0; i < 12; i++) m += '0123456789abcdefghijklmnopqrstuvwxyz'.charAt(Math.floor(Math.random() * 36));
      ghi('app.may', m);
    }
    return m;
  }
  function dangThu(){
    try { return !!(W.__onThu && W.__onThu.dang && W.__onThu.dang()); } catch (e) { return false; }
  }
  /* ==VA-APPSOI3-28-09== ③ cờ «đang gửi» giữ trong BỘ NHỚ TRANG: chuyển trang lúc đang gửi thì cờ mất theo trang,
     không kẹt cả phiên như khi để trong sessionStorage. */
  var DANG_GUI = {};
  function ghiMo(trang){
    if (dangThu()) return false;
    if (location.protocol !== 'https:') return false;
    /* VA-SWSOI-28-09 · D1: «đang gửi» chặn gửi đôi; CHỈ gửi được (2xx) mới đánh dấu «đã gửi».
       Gửi hỏng thì bỏ cờ «đang gửi» → lần mở sau trong phiên còn thử lại (tối đa 3 lần). */
    var khoa = 'app.mo.' + trang, lanK = khoa + '.lan';
    function ss(k, v){ try { if (v === undefined) return sessionStorage.getItem(k);
      if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
    if (ss(khoa) || DANG_GUI[trang]) return false;
    var lan = +(ss(lanK) || 0);
    if (lan >= 3) return false;
    DANG_GUI[trang] = 1; ss(lanK, String(lan + 1));
    /* VA-NGUON-08-10: gửi kèm nguồn; máy chủ từ chối (4xx — bảng chưa có cột nguon) thì gửi lại KHÔNG nguồn */
    function gui(coNguon){
      var bd = { trang: trang, tu_app: laApp, may: maMay() };
      if (coNguon && NGUON) bd.nguon = NGUON;
      return fetch(SB_URL + '/rest/v1/app_mo', {
        method: 'POST', keepalive: true,
        headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY,
                   'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(bd)
      }).then(function(r){
        if (coNguon && NGUON && r && r.status >= 400 && r.status < 500) return gui(false);
        return r;
      });
    }
    try {
      gui(true).then(function(r){
        DANG_GUI[trang] = 0;
        if (r && r.ok) ss(khoa, '1');
      }, function(){ DANG_GUI[trang] = 0; });
    } catch (e) { DANG_GUI[trang] = 0; return false; }
    return true;
  }
  /* ==VA-APPHS-30-11== thầy 30/11: «cần biết để nhắn cho em nào chưa cài vào cài». Mở TỪ app (laApp) và máy đã nhớ em đang chọn
     (localStorage app.em, do /app ghi khi em dán link tiến bộ / mã lớp) → báo máy chủ «em này có app»: rpc app_hs_ghi (SQL 483).
     Chỉ mã xem của em ĐANG CHỌN (không gửi cả app.ds — máy thầy nhớ nhiều em), mỗi em mỗi phiên một lần.
     Chưa chạy SQL 483 → 404 im lặng, không ảnh hưởng gì khác. Bảng đếm lượt mở ẩn danh app_mo giữ nguyên như cũ. */
  function ghiEm(){
    if (!laApp || location.protocol !== 'https:' || dangThu()) return;
    var em = null; try { em = JSON.parse(doc('app.em') || 'null'); } catch (e) {}
    if (!em || !em.ma || String(em.ma).length < 16) return;
    var k = 'app.hs.' + String(em.ma);
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    try {
      fetch(SB_URL + '/rest/v1/rpc/app_hs_ghi', {
        method: 'POST', keepalive: true,
        headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_ma: String(em.ma), p_may: maMay() })
      })['catch'](function(){});
    } catch (e) {}
  }
  W.__ghiMoApp = function(t){ try { ghiEm(); } catch (e) {} return ghiMo(t); };
  /* Chờ trang dựng xong (on-truong khai __onThu trong khối mã của nó) rồi mới đo. */
  W.addEventListener('load', function(){ setTimeout(function(){ try { ghiEm(); } catch (e) {} ghiMo(TRANG); }, 400); });

  /* ② dải cài app */
  /* ==VA-APPDACAI-28-09== · thầy: «nếu mở app rồi thì ẩn nút cài app nhé».
     ① đang mở TỪ app → không bao giờ hiện dải (như cũ) và GHI NHỚ «máy này đã cài».
     ② mở trong trình duyệt mà máy đã cài (Android: app và Chrome dùng chung bộ nhớ; Chrome còn
        trả lời getInstalledRelatedApps) → không hiện dải; dải lỡ hiện rồi thì gỡ đi.
     ⚠ Trình duyệt trong Zalo/iPhone Safari KHÔNG biết máy đã cài (bộ nhớ riêng) — dải ở đó có
       thêm dòng «đã cài thì mở biểu tượng trên màn hình chính», và nút ✕ ẩn 14–60 ngày. */
  if (laApp) { ghi('app.dacai', String(Date.now())); return; }
  function daCai(){ return !!doc('app.dacai'); }
  function goDai(){ var d = D.getElementById('caiAppDai'); if (d) d.remove(); }
  try {
    if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function(ds){
      if (ds && ds.length) { ghi('app.dacai', String(Date.now())); goDai();
        try { W.dispatchEvent(new Event('caiapp:doi')); } catch (e) {} }   /* ==VA-APPTHEAN-28-09== báo thẻ «Cài app» trên /app ẩn theo */
    })['catch'](function(){});
  } catch (e) {}
  var ua = (navigator.userAgent || '');
  var laIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in D);
  var laSafari = laIOS && !/CriOS|FxiOS|EdgiOS|OPiOS|Zalo|FBAN|FBAV|Instagram/i.test(ua);
  var hoan = null;

  function tatHan(ngay){ ghi('app.an', String(Date.now() + ngay * 864e5)); }
  function dangAn(){ var t = +doc('app.an') || 0; return daCai() || t > Date.now(); }

  function veDai(chu, nutChu, bam){
    /* ==VA-APPBODAI-28-09== thầy: trên /app có thẻ «Cài app» rồi — bỏ dải phía trên cho khỏi hai chỗ cùng mời (on-truong vẫn giữ dải) */
    if (TRANG === 'app' || TRANG === 'trang-chu' || TRANG === 'de-thi' || TRANG === 'de-giua-ki' || TRANG === 'de-vao-10' || TRANG === 'ghi-danh') return null;   /* ==VA-NGUON2-10-10== đề vào 10 + form ghi danh: chỉ đếm, không mời cài app */   /* VA-DEMDE-08-10: trang đề chỉ ĐẾM, không mời cài app giữa giờ làm bài */   /* VA-TCAPP-28-09: trang chủ có thẻ app riêng */
    if (D.getElementById('caiAppDai') || !D.body) return null;
    var d = D.createElement('div');
    d.id = 'caiAppDai';
    d.setAttribute('style', 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;'
      + 'padding:8px 12px;background:#172a4f;color:#eef4ff;font:14px/1.4 system-ui,sans-serif;'
      + 'border-bottom:1px solid rgba(255,255,255,.15)');
    var t = D.createElement('span'); t.style.flex = '1 1 180px'; t.textContent = chu; d.appendChild(t);
    if (nutChu) {
      var n = D.createElement('button'); n.type = 'button'; n.textContent = nutChu;
      n.setAttribute('style', 'background:#f4c04f;color:#172a4f;border:0;border-radius:8px;'
        + 'padding:6px 12px;font-weight:700;font-size:14px;cursor:pointer');
      n.addEventListener('click', bam); d.appendChild(n);
    }
    var x = D.createElement('button'); x.type = 'button'; x.textContent = '✕';
    x.setAttribute('aria-label', 'Đóng');
    x.setAttribute('style', 'background:none;border:0;color:#eef4ff;font-size:18px;cursor:pointer;padding:2px 6px');
    x.addEventListener('click', function(){ tatHan(14); d.remove(); });
    d.appendChild(x);
    D.body.insertBefore(d, D.body.firstChild);
    return d;
  }

  W.addEventListener('beforeinstallprompt', function(ev){
    try { ev.preventDefault(); } catch (e) {}
    hoan = ev;
    /* ==VA-APPSOI3-28-09== ② Chrome chỉ đưa nút cài khi máy CHƯA cài → dấu «đã cài» cũ là của lần cài đã gỡ: bỏ nó,
       tin tín hiệu mới của Chrome (nút ✕ «ẩn 14 ngày» vẫn được tôn trọng). */
    try { localStorage.removeItem('app.dacai'); } catch (e) {}
    if (dangAn()) return;
    /* ==VA-APPZALO2-28-09== bắn muộn sau dải dự phòng → thay bằng nút cài thật */
    var du = D.getElementById('caiAppDai'); if (du && du.getAttribute('data-du')) du.remove();
    veDai('📲 Cài app «Thầy Công» — mở nhanh từ màn hình chính, không cần gõ link.', 'Cài app', function(){
      if (!hoan) return;
      try { hoan.prompt(); } catch (e) {}
      var d = D.getElementById('caiAppDai'); if (d) d.remove();
      hoan = null;
    });
  });
  W.addEventListener('appinstalled', function(){
    ghi('app.dacai', String(Date.now()));
    var d = D.getElementById('caiAppDai'); if (d) d.remove();
    try { W.dispatchEvent(new Event('caiapp:doi')); } catch (e) {}
  });

  /* ==VA-APPZALO-28-09== · thầy: «vào bằng trình duyệt zalo chưa thấy hiện chỗ cài app».
     Trình duyệt NHÚNG trong Zalo/Facebook/Messenger/Instagram KHÔNG cài app được (không có
     beforeinstallprompt, không có «Thêm vào MH chính»). Nên chỉ đường ra trình duyệt thật:
       Android → nút «Mở bằng Chrome» (intent://, Zalo chặn thì còn chữ chỉ đường ⋮)
       iPhone  → chữ chỉ đường «⋯ → Mở bằng Safari». */
  var laNhung = /Zalo|FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\//i.test(ua)
    /* ==VA-APPZALO2-28-09== · ảnh thầy 28/09: Zalo ANDROID mở link bằng Chrome Custom Tab — UA là Chrome thường,
       không có chữ «Zalo». Dấu còn lại: document.referrer = android-app://com.zing.zalo (Custom Tab tự điền). */
    || /^android-app:\/\/(com\.zing\.zalo|com\.facebook\.)/i.test(D.referrer || '')
    /* ==VA-IMLANG-28-09== số đo thầy 11:09: Custom Tab Zalo có referrer RỖNG nhưng link Zalo mang ?zarsrc=…&utm_source=zalo */
    || /[?&](zarsrc=|utm_source=zalo)/i.test(location.search || '');
  var laAndroid = /Android/i.test(ua);
  /* ==VA-APPTHE-28-09== · thầy 28/09 (ảnh 2): vẫn không thấy dải, và khung Zalo không cho tải lại trang.
     Dải tự bật dựa vào DÒ trình duyệt — dò sai là im. Nên mở CỬA cho trang /app vẽ một thẻ «Cài app» LUÔN có:
     trang hỏi cửa này lúc bấm, không đoán trước. `kiem` = số đo cho chế độ /app?kiem=1. */
  W.__caiAppCua = {
    ban: 'VA-APPTHE-28-09',
    coTheCai: function(){ return !!hoan; },
    cai: function(){ if (!hoan) return false; try { hoan.prompt(); } catch (e) {} hoan = null; return true; },
    moChrome: function(){
      var dich = location.host + location.pathname + (location.search || '');
      location.href = 'intent://' + dich + '#Intent;scheme=https;package=com.android.chrome;end';
    },
    kiem: function(){ return { ban: 'VA-APPTHE-28-09', laApp: laApp, laAndroid: laAndroid, laIOS: laIOS, laSafari: laSafari,
      laNhung: laNhung, dangAn: dangAn(), coBip: !!hoan, ua: ua, referrer: D.referrer || '',
      sw: !!(navigator.serviceWorker && navigator.serviceWorker.controller) }; }
  };
  if (laNhung && !dangAn()) {
    W.addEventListener('load', function(){
      if (laAndroid) {
        veDai('📲 Muốn cài app «Thầy Công»: mở trang này bằng Chrome (hoặc bấm ⋮ góc trên → «Mở bằng trình duyệt»), rồi bấm «Cài app». Đã cài rồi thì mở biểu tượng Thầy Công trên màn hình chính.',
          'Mở bằng Chrome', function(){
            var dich = location.host + location.pathname + (location.search || '');
            location.href = 'intent://' + dich + '#Intent;scheme=https;package=com.android.chrome;end';
          });
      } else {
        veDai('📲 Muốn cài app «Thầy Công»: bấm ⋯ góc trên → «Mở bằng Safari», rồi mở menu Chia sẻ ⬆️ → «Thêm vào MH chính». Đã cài rồi thì mở biểu tượng Thầy Công trên màn hình chính.',
          'Đã hiểu', function(){ tatHan(60); var d = D.getElementById('caiAppDai'); if (d) d.remove(); });
      }
    });
  }

  /* ==VA-APPZALO2-28-09== · lưới dự phòng Android: mở trong khung không cài được (Custom Tab của Zalo/app khác
     mà referrer trống) thì beforeinstallprompt KHÔNG BAO GIỜ bắn → trước đây im hoàn toàn. Chờ 4 giây; chưa có
     dải nào thì chỉ đường. beforeinstallprompt bắn muộn sẽ thay dải này bằng nút «Cài app» thật (xem trên). */
  /* ==VA-IMLANG-28-09== thầy: «không chắc thì đừng hiện» (luật VA-APPCHIKHICAN của /app, nay cho cả Ôn trường). Chrome thật mà
     không đưa nút cài thì thường là MÁY ĐÃ CÀI → nhắc là sai. Zalo nay nhận được qua ?zarsrc/utm_source (ở trên), nên lưới
     đoán mò 4 giây này TẮT. Giữ mã (đổi điều kiện thành false) để còn đọc lại lịch sử. */
  if (false && laAndroid && !laNhung && !dangAn()) {
    W.addEventListener('load', function(){
      setTimeout(function(){
        if (hoan || D.getElementById('caiAppDai') || dangAn()) return;
        var d = veDai('📲 Cài app «Thầy Công»: nếu đang mở trong Zalo, bấm ⋮ góc trên → «Mở bằng Chrome». Trong Chrome, bấm ⋮ → «Cài đặt ứng dụng» (hoặc «Thêm vào màn hình chính»).',
          'Mở bằng Chrome', function(){
            var dich = location.host + location.pathname + (location.search || '');
            location.href = 'intent://' + dich + '#Intent;scheme=https;package=com.android.chrome;end';
          });
        if (d) d.setAttribute('data-du', '1');
      }, 4000);
    });
  }

  if (laSafari && !dangAn()) {
    W.addEventListener('load', function(){
      veDai('📲 Cài app «Thầy Công»: mở menu Chia sẻ ⬆️ → «Thêm vào MH chính».', 'Đã hiểu', function(){
        tatHan(60); var d = D.getElementById('caiAppDai'); if (d) d.remove();
      });
    });
  }
})();
