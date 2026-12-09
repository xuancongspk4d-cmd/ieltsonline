/* ot-them.js — nút 🎲 GỌI TÊN · ⚠ HAI TAB · 🩺 TỰ KIỂM cho BẢNG LỚP Ôn trường (ot-thay.html)
 * ==VA-OTTHEM-31-10==  thầy 31/10: «thêm nút soi lỗi deck thầy và deck học sinh cho trang ôn trường giống khóa A2» ·
 *   «còn thiếu nút gọi tên học sinh từ supabase». Nguồn: _Chung/ma nguon (deck Tong Quat)/ot-them.js → chép site/ot-them.js.
 *   Nạp bằng <script src="ot-them.js?v=…"> ở cuối ot-thay.html · ot-thay-thu.html · khoi_otthay.html.
 *
 * 🎲 GỌI TÊN — mang từ deck A2 (VA-GOITEN-12-08), giữ đủ BẢY BẪY của bản ấy:
 *   1 · không nướng sẵn mã lớp — chưa mở bảng / chưa có mã thì NÓI, đừng gọi tên bạn lớp khác
 *   2 · lọc hồ sơ ẩn (BANG · / GAME · / THỬ n · / PHIẾU ·) — gọi trúng là gọi vào hư không
 *   3 · không lặp cho tới khi hết một vòng
 *   4 · sổ «đã gọi» ở sessionStorage (chỉ có nghĩa trong MỘT buổi)
 *   5 · khoá sổ gồm mã lớp
 *   6 · đổi lớp thì dọn danh sách LẪN sổ của lớp cũ
 *   7 · (deck A2: nút tự mọc lại vì deck ráp lại cây DOM) — bảng lớp là trang tĩnh, dựng một lần, nhịp 2 giây chỉ dựng lại nếu mất
 *   Thêm riêng Ôn trường: lớp mở đông, nhiều em trong danh sách không vào buổi → ƯU TIÊN bạn CÓ MẶT (có bài nộp bất kỳ, kể cả
 *   OT-VAO, từ mốc buổi — như tinh() của bảng). Chưa ai có mặt → bốc cả danh sách và NÓI RÕ. Chỉ GET (W.__otThay.keoTrang),
 *   không ghi gì lên Supabase; chỉ đọc cột anon đọc được (id,name,team — sổ lỗi 02/10 lượt 29: cột lạ → 42501).
 *
 * ⚠ HAI TAB — localStorage 'otthay.tab' {id, luc, ma} mỗi 5 giây; thấy tab KHÁC còn tươi (< 12 giây) cùng mã → dải đỏ. Hai bảng
 *   cùng 📡 thì nhịp nhắc 25 giây của hai bên giành nhau đẩy lớp về hai chỗ.
 *
 * 🩺 — nạp tukiem-ot.js (bộ soi riêng Ôn trường) khi bấm; bộ bắt lỗi JS sớm ở đây để bộ soi đọc (W.__otLoiSom).
 */
(function () {
  var W = window, D = document;
  if (W.__otThem) return;

  /* bắt lỗi JS từ lúc khối này chạy (cuối trang) — tukiem-ot.js đọc W.__otLoiSom */
  var LOI = W.__otLoiSom = W.__otLoiSom || [];
  try {
    W.addEventListener('error', function (e) { if (LOI.length < 30) LOI.push(String((e && e.message) || e)); }, true);
    W.addEventListener('unhandledrejection', function (e) {
      var r = e && e.reason; if (LOI.length < 30) LOI.push('promise: ' + String((r && r.message) || r || ''));
    });
  } catch (_) {}

  function $(i) { return D.getElementById(i); }
  function maLop() { var e = $('ma'); var m = e ? String(e.value || '').replace(/\D/g, '') : ''; return m.length === 5 ? m : ''; }
  function cid() { var m = maLop(), t = $('maTienTo'), tt = t && /^(OT|IE)-$/.test(t.textContent) ? t.textContent : 'OT-'; return m ? tt + m : ''; }   /* ==VA-IESOI9-14-11== thầy 14/11: «giờ lớp là IE-99999 chứ không phải OT-99999» — bảng IELTS bốc tên từ lớp IE- */
  function laHoSoAn(t) {
    t = String(t || '').trim();
    return /^(GAME|BANG|BẢNG)\s*·/.test(t) || /^TH[ỬU]\s*\d*\s*·/.test(t) || /^PHI[ẾE]U\s*·/.test(t);
  }

  /* ── sổ đã gọi (BẪY 3–6) ─────────────────────────────────────────── */
  function khoaSo(c) { return 'otthay.daGoi.' + c; }
  function docSo(c) { try { var a = JSON.parse(sessionStorage.getItem(khoaSo(c)) || '[]'); return Array.isArray(a) ? a : []; } catch (_) { return []; } }
  function ghiSo(c, a) { try { sessionStorage.setItem(khoaSo(c), JSON.stringify(a)); } catch (_) {} }
  var lopCu = '', dsCache = null, tCache = 0;
  function doiLop(c) {           /* BẪY 6 */
    if (lopCu && lopCu !== c) { try { sessionStorage.removeItem(khoaSo(lopCu)); } catch (_) {} dsCache = null; }
    lopCu = c;
  }
  function chon(c, ds, coMat) {
    var pool = ds.filter(function (e) { return coMat[e.id]; }), tuCa = false;   /* ==VA-OTGOITEN2-12-11== chỉ bạn CÓ MẶT, không bốc cả danh sách */
    if (!pool.length) return null;
    var ids = pool.map(function (e) { return e.id; });
    var xong = docSo(c).filter(function (id) { return ids.indexOf(id) >= 0; }), moiVong = false;
    var con_ = pool.filter(function (e) { return xong.indexOf(e.id) < 0; });
    if (!con_.length) { xong = []; con_ = pool.slice(); moiVong = true; }
    var e = con_[Math.floor(Math.random() * con_.length)];
    xong.push(e.id); ghiSo(c, xong);
    return { em: e, tuCa: tuCa, moiVong: moiVong, da: xong.length, tong: pool.length };
  }

  function tai(c) {
    var T = W.__otThay;
    if (!T || typeof T.keoTrang !== 'function') return Promise.reject(new Error('bảng chưa sẵn sàng'));
    if (dsCache && dsCache.c === c && Date.now() - tCache < 15000) return Promise.resolve(dsCache);
    var m = +T.moc() || 0;
    return Promise.all([
      T.keoTrang('/rest/v1/students?class_id=eq.' + encodeURIComponent(c) + '&active=not.is.false&select=id,name,team&order=id.asc'),
      T.keoTrang('/rest/v1/submissions?class_id=eq.' + encodeURIComponent(c) + '&created_at=gte.'
        + encodeURIComponent(new Date(m).toISOString()) + '&select=student_id&order=id.asc')
    ]).then(function (x) {
      var ds = (x[0] || []).filter(function (e) { return e && e.name && !laHoSoAn(e.name); });
      var coMat = {}; (x[1] || []).forEach(function (s) { if (s && s.student_id != null) coMat[s.student_id] = 1; });
      dsCache = { c: c, ds: ds, coMat: coMat }; tCache = Date.now();
      return dsCache;
    });
  }

  /* ── hộp gọi tên (kiểu #gtHop A2) ─────────────────────────────────── */
  var CSS = '#otGtHop{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99990;min-width:420px;'
    + 'max-width:min(720px,92vw);background:#0d2436;border:2px solid #3ee8d3;border-radius:18px;padding:26px 30px;'
    + 'box-shadow:0 24px 60px rgba(0,0,0,.55);text-align:center;font-family:inherit}'
    + '#otGtHop .gtTen{font-size:52px;font-weight:800;color:#faf6ee;line-height:1.15}'
    + '#otGtHop .gtPhu{font-size:20px;color:rgba(250,246,238,.78);margin-top:8px}'
    + '#otGtHop .gtNut{display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap}'
    + '#otGtHop button{font-size:20px;padding:12px 20px;min-height:48px;border-radius:12px;border:2px solid rgba(255,255,255,.28);'
    + 'background:rgba(255,255,255,.08);color:#faf6ee;cursor:pointer}'
    + '#otGtHop button.chinh{background:#3ee8d3;color:#06231f;border-color:transparent;font-weight:800}'
    + '#otHaiTab{position:fixed;left:0;right:0;top:0;height:36px;z-index:99991;background:#c0392b;color:#fff;font:700 14px/24px sans-serif;'
    + 'padding:6px 12px;text-align:center;display:none;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#otHaiTab.on{display:block}'
    + '#otHaiTab button{font:700 13px/20px sans-serif;margin-left:10px;padding:1px 12px;border-radius:999px;border:0;background:#fff;color:#c0392b;cursor:pointer}'
    + 'html.otHaiTabOn body{transform:translateZ(0);margin-top:36px;height:calc(100% - 36px)}';   /* ==VA-IESOI8-13-11== ② */
  try { var st = D.createElement('style'); st.id = 'VA-OTTHEM-31-10-css'; st.textContent = CSS; D.head.appendChild(st); } catch (_) {}

  var hop = null;
  function dong() { if (hop) { try { hop.parentNode.removeChild(hop); } catch (_) {} hop = null; } }
  function ve(ten, phu, coLai) {
    dong();
    var d = D.createElement('div'); d.id = 'otGtHop';
    d.innerHTML = '<div class="gtTen"></div><div class="gtPhu"></div><div class="gtNut">'
      + (coLai ? '<button type="button" class="chinh" id="otGtLai">🎲 Gọi bạn khác</button>' : '')
      + '<button type="button" id="otGtDong">✕ Đóng</button></div>';
    d.querySelector('.gtTen').textContent = ten;
    d.querySelector('.gtPhu').textContent = phu || '';
    d.addEventListener('click', function (ev) { ev.stopPropagation(); });
    d.querySelector('#otGtDong').onclick = dong;
    var lai = d.querySelector('#otGtLai'); if (lai) lai.onclick = goi;
    D.body.appendChild(d); hop = d;
    return d;
  }
  var luotGoi = 0;
  function goi() {
    var c = cid(), lan = ++luotGoi;
    if (!W.__otThayMo) return Promise.resolve(ve('Chưa mở bảng', 'Thầy nhập mã thầy để mở bảng lớp rồi gọi lại nhé', false));
    if (!c) return Promise.resolve(ve('Chưa có mã lớp', 'Ô «Mã lớp» ở thanh dưới cần đủ 5 số', false));
    doiLop(c);
    ve('…', 'Đang bốc thăm', false);
    return tai(c).then(function (k) {
      if (lan !== luotGoi) return null;
      if (!k.ds.length) return ve('Lớp chưa có bạn nào', 'Mã lớp ' + c.slice(3) + ' chưa có học sinh trên máy chủ', false);
      var r = chon(c, k.ds, k.coMat);
      if (!r) return ve('Chưa có bạn nào vào lớp', 'Chưa em nào vào lớp ' + c + ' từ lúc bắt đầu buổi — các em vào lớp rồi thầy gọi lại nhé', false);
      var doi = r.em.team === 'L' ? 'Đội 🦁 · ' : (r.em.team === 'D' ? 'Đội 🐬 · ' : '');
      var phu = doi + 'đã gọi ' + r.da + '/' + r.tong + ' bạn'
        + (r.tuCa ? ' (chưa ai vào lớp — bốc từ cả danh sách)' : ' có mặt')
        + (r.moiVong ? ' · đã gọi hết một vòng, bắt đầu vòng mới' : '');
      return ve(r.em.name, phu, true);
    }).catch(function (e) {
      if (lan !== luotGoi) return null;
      return ve('Chưa đọc được danh sách', String((e && e.message) || e) + ' — thử lại sau vài giây', true);
    });
  }
  D.addEventListener('keydown', function (e) { if (hop && (e.key === 'Escape' || e.key === 'Esc')) dong(); }, true);

  /* ── ⚠ hai tab ─────────────────────────────────────────────────────── */
  var TAB_ID = Math.random().toString(36).slice(2) + Date.now().toString(36), khac = false;
  /* ==VA-IESOI8-13-11== ① tab mở sau = CHỈ XEM: không ghi đè khoá của tab đang giữ lớp, W.__otChiXem chặn phat/ieP của bảng,
     nút «Dùng tab này» lấy lại quyền. ② dải gắn vào <html> (ngoài body) và body dời xuống — không đè thanh trên. */
  function giuTab() { try { localStorage.setItem('otthay.tab', JSON.stringify({ id: TAB_ID, luc: Date.now(), ma: maLop() })); } catch (_) {} }
  function nhipTab() {
    var ma = maLop(), cu = null;
    try { cu = JSON.parse(localStorage.getItem('otthay.tab') || 'null'); } catch (_) {}
    khac = !!(cu && cu.id && cu.id !== TAB_ID && ma && cu.ma === ma && Date.now() - (+cu.luc || 0) < 150000);   /* ==VA-IESOI9-14-11== tab nền bị Chrome giãn nhịp tới ~1 phút — 12 s làm tab CHỈ XEM tự giành quyền */
    W.__otChiXem = khac; D.documentElement.classList.toggle('otChiXem', khac); D.documentElement.classList.toggle('otHaiTabOn', khac);
    var b = $('otHaiTab');
    if (!b && D.body) { b = D.createElement('div'); b.id = 'otHaiTab';
      b.innerHTML = '<span>⚠ Bảng lớp này đang mở ở tab khác — tab này CHỈ XEM (đồng bộ tắt, không điều khiển lớp).</span> '
        + '<button type="button" id="otDungTab">Dùng tab này</button>';
      b.querySelector('button').addEventListener('click', function (e) { e.preventDefault(); giuTab(); nhipTab(); });
      D.documentElement.appendChild(b); }
    if (b) b.classList.toggle('on', khac);
    /* ==VA-IESOI9-14-11== vừa từ CHỈ XEM chuyển sang điều khiển → báo rõ 6 giây */
    if (b && W.__otKhacTruoc === true && !khac){ var sp = b.querySelector('span'), bt = b.querySelector('button'), chuCu = sp ? sp.textContent : '';
      if (sp) sp.textContent = '✅ Tab này đang điều khiển lớp.'; if (bt) bt.style.display = 'none'; b.style.background = '#1d6b50'; b.classList.add('on');
      setTimeout(function(){ if (!W.__otChiXem){ b.classList.remove('on'); } if (sp) sp.textContent = chuCu; if (bt) bt.style.display = ''; b.style.background = ''; }, 6000); }
    W.__otKhacTruoc = khac;
    if (!khac) giuTab();
  }
  /* ==VA-IESOI9-14-11== nghe tab kia đổi khoá (storage) + tab này hiện lại (visibilitychange): không chờ nhịp 5 s, tab giữ lớp nằm nền vẫn được tính */
  try { W.addEventListener('storage', function (e) { if (e.key === 'otthay.tab') nhipTab(); });
        D.addEventListener('visibilitychange', function () { if (!D.hidden) nhipTab(); }); } catch (_) {}
  try { W.addEventListener('pagehide', function () {
    try { var cu = JSON.parse(localStorage.getItem('otthay.tab') || 'null'); if (cu && cu.id === TAB_ID) localStorage.removeItem('otthay.tab'); } catch (_) {}
  }); } catch (_) {}

  /* ── 🩺 nạp bộ soi khi bấm ─────────────────────────────────────────── */
  function soi() {
    if (W.__tuKiemOt && W.__tuKiemOtChay) { try { W.__tuKiemOtChay(); } catch (_) {} return Promise.resolve(true); }
    return fetch('tukiem-ot.js?cb=' + Date.now()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (t) { var s = D.createElement('script'); s.textContent = t; D.head.appendChild(s);
        if (W.__tuKiemOtChay) W.__tuKiemOtChay(); return true; })
      .catch(function (e) { ve('Không tải được bộ tự kiểm', String((e && e.message) || e) + ' — cần mạng', false); return false; });
  }

  /* ── dựng nút cạnh 📱 QR ───────────────────────────────────────────── */
  function nut(id, chu, tieuDe, fn) {
    var b = D.createElement('button'); b.type = 'button'; b.id = id; b.className = 'cbtn icon'; b.textContent = chu; b.title = tieuDe;
    b.addEventListener('click', function (e) { e.preventDefault(); fn(); });
    return b;
  }
  function tienTo() {   /* ==VA-OTGOITEN2-12-11== «OT-» đứng sẵn trước ô mã lớp — thầy chỉ gõ 5 số */
    var o = $('ma'); if (!o || $('maTienTo')) return;
    var s = D.createElement('span'); s.id = 'maTienTo'; s.textContent = 'OT-';
    s.style.cssText = 'font-weight:800;margin-right:2px;opacity:.85';
    o.parentNode.insertBefore(s, o); o.placeholder = '5 số';
  }
  function dung() {
    try { tienTo(); } catch (_) {}
    var qr = $('qrNut'); if (!qr || !qr.parentNode) return false;
    if (!$('goiTen')) qr.parentNode.insertBefore(nut('goiTen', '🎲', 'Gọi tên một bạn (bốc thăm từ các bạn đang có mặt)', goi), qr.nextSibling);
    if (!$('tuKiemOt')) { var g = $('goiTen');
      g.parentNode.insertBefore(nut('tuKiemOt', '🩺', 'Tự kiểm — soi lỗi hay gặp của bảng lớp và trang học sinh, chỉ ĐỌC', soi), g.nextSibling); }
    return true;
  }
  dung(); nhipTab();
  setInterval(function () { dung(); }, 2000);
  setInterval(nhipTab, 5000);

  W.__otThem = { ban: 'VA-OTTHEM-31-10', goi: goi, dong: dong, chon: chon, laHoSoAn: laHoSoAn, cid: cid, doiLop: doiLop,
    tab: function () { return { id: TAB_ID, khac: khac }; }, nhipTab: nhipTab, soi: soi, xoaCache: function () { dsCache = null; } };
})();
