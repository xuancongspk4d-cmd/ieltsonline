/* ==VA-MOIHOC-28-10== · moi-hoc.js — dải nhỏ mời phụ huynh «Đăng ký học thử» trên trang đông người (Ôn trường · đề thi)
 * Thầy 28/10 «làm A B C» sau SQL 234: on-truong 399 máy/30 ngày, de-thi 147 máy — mà không có lối nào sang ghi danh lúc đang dùng.
 * Gắn: <script src="/moi-hoc.js" defer data-trang="on-truong"></script> ngay sau thẻ cai-app.js (va_moihoc.py · và trong 3 bộ sinh đề).
 * Luật (để không làm phiền em đang học):
 *   · chỉ hiện sau ≥ 120 giây trang ĐANG HIỆN (cộng dồn), tối đa 1 lần / ngày / máy
 *   · KHÔNG hiện khi em đang trong buổi lớp mở (otlop.phien < 3 giờ), khi trang ở chế độ thử (__onThu), trên deck/trang học
 *   · ✕ ẩn 30 ngày · bấm «Đăng ký» ẩn 60 ngày
 *   · góc DƯỚI TRÁI, ≤ 340px — nút 💬 hỏi thầy nằm góc phải, không che nhau
 * Bấm → /ghi-danh (nguồn ?nguon= đã nhớ trong phiên, cai-app.js lo) + sessionStorage gd.tu = tên trang → form ghi vào ghi chú.
 * Lỗi gì cũng IM.
 */
(function () {
  try {
    if (window.__moiHoc) return; window.__moiHoc = 1;
    var tag = document.currentScript;
    var TRANG = (tag && tag.getAttribute('data-trang')) || (location.pathname.replace(/^\/|\.html$/g, '') || 'trang-chu');
    var _d = new Date(Date.now()), NGAY = _d.getFullYear() + '-' + (_d.getMonth() + 1) + '-' + _d.getDate();   /* ngày theo giờ máy (VN), không UTC */
    function doc(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function ghi(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function bi() {
      if (+(doc('mh.an') || 0) > Date.now()) return true;
      if (doc('mh.ngay') === NGAY) return true;
      try { if (window.__onThu && window.__onThu.dang && window.__onThu.dang()) return true; } catch (e) {}
      try { var p = JSON.parse(doc('otlop.phien') || 'null'); if (p && p.t && Date.now() - p.t < 3 * 3600e3) return true; } catch (e) {}
      if (/[?&](lop|ma|thu)=/.test(location.search) && TRANG !== 'on-truong' && TRANG !== 'de-thi') return true;
      return false;
    }
    if (bi()) return;
    var gom = 0, moc = Date.now(), dem = null;
    function tick() {
      if (document.hidden) { moc = Date.now(); return; }
      gom += Date.now() - moc; moc = Date.now();
      if (gom >= 120e3) { clearInterval(dem); if (!bi()) hien(); }
    }
    document.addEventListener('visibilitychange', function () { moc = Date.now(); });
    dem = setInterval(tick, 5000);

    function hien() {
      if (document.getElementById('moiHoc')) return;
      ghi('mh.ngay', NGAY);
      var st = document.createElement('style');
      st.textContent = '#moiHoc{position:fixed;left:12px;bottom:12px;z-index:9990;max-width:min(340px,calc(100vw - 96px));'
        + 'background:#10302e;color:#eafaf8;border:1px solid #22c1b6;border-radius:14px;padding:10px 34px 10px 12px;'
        + 'font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)}'
        + '#moiHoc b{color:#fff}#moiHoc small{display:block;opacity:.85;margin:2px 0 8px}'
        + '#moiHoc a.mhDi{display:inline-block;background:#22c1b6;color:#062523;font-weight:700;text-decoration:none;'
        + 'padding:8px 12px;border-radius:10px;min-height:20px}'
        + '#moiHoc button{position:absolute;top:4px;right:4px;width:30px;height:30px;border:0;background:none;color:#eafaf8;'
        + 'font-size:18px;cursor:pointer;line-height:30px}';
      document.head.appendChild(st);
      var d = document.createElement('div');
      d.id = 'moiHoc'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Mời đăng ký học');
      d.innerHTML = '<b>Phụ huynh muốn con học cùng thầy Công?</b>'
        + '<small>Tiếng Anh Tổng Quát A1–B1 · học qua Zoom</small>'   /* ==VA-BOPA2-25-11== bỏ khoá Phát Âm cấp 2 */
        + '<a class="mhDi" href="/ghi-danh.html">Kiểm tra trình độ miễn phí · học 2 buổi rồi mới đóng phí →</a>'
        + '<button type="button" aria-label="Ẩn">✕</button>';
      d.querySelector('button').addEventListener('click', function () {
        ghi('mh.an', String(Date.now() + 30 * 864e5)); d.remove();
      });
      d.querySelector('a').addEventListener('click', function () {
        ghi('mh.an', String(Date.now() + 60 * 864e5));
        try { sessionStorage.setItem('gd.tu', TRANG); } catch (e) {}
      });
      document.body.appendChild(d);
    }
    window.__moiHocThu = { bi: bi, hien: hien, tick: tick };   /* cho bài kiểm */
  } catch (e) {}
})();
