/* tukiem-ot.js — NÚT 🩺 TỰ KIỂM RIÊNG CHO ÔN TRƯỜNG (bảng lớp ot-thay + trang em on-truong)
 * ==VA-TUKIEMOT-31-10==  thầy 31/10: «thêm nút soi lỗi deck thầy và deck học sinh cho trang ôn trường giống khóa A2».
 *   Nguồn: _Chung/ma nguon (deck Tong Quat)/tukiem-ot.js → chép site/tukiem-ot.js (một nguồn, trang nạp lúc bấm).
 *   tukiem.js của deck A2 dò slide/section — trên trang Ôn trường gần như vô dụng, nên đây là bộ riêng.
 *
 * HAI CHẾ ĐỘ, tự nhận:
 *   · BẢNG — có W.__otThay (ot-thay.html): soi bảng, rồi soi luôn KHUNG BÀI #khung (on-truong.html?thay=1, cùng origin)
 *     như «trang học sinh».
 *   · EM — trang on-truong.html (Ctrl+Alt+K, hoặc nút 🩺 khi mở ?kiem=1).
 * LUẬT CỦA NÚT (như tukiem.js):
 *   ⚠ CHỈ ĐỌC — chỉ GET, không ghi localStorage/sessionStorage, không gửi gì.
 *   ⚠ KHÔNG LÀM VỠ TRANG — mỗi phép trong try riêng, hạn 8 giây; phép ném → dòng vàng, đi tiếp.
 *   ⚠ NÓI RA CÁI CHƯA ĐO ĐƯỢC — thiếu điều kiện thì «chưa đo được», không ghi ✓.
 * Mỗi phép dẫn mốc lỗi THẬT trong _Chung/LOI CAN THEM VAO NUT SOI.md (nút soi chỉ đáng tin khi mỗi phép sinh từ một lỗi có thật).
 */
(function () {
  var W = window, D = document;
  if (W.__tuKiemOt) return;
  W.__tuKiemOt = 'VA-TUKIEMOT-31-10';

  /* chế độ EM: bắt lỗi JS từ lúc bộ soi được nạp (trang em không có ot-them.js) */
  var LOI_EM = [];
  try {
    W.addEventListener('error', function (e) { if (LOI_EM.length < 30) LOI_EM.push(String((e && e.message) || e)); }, true);
  } catch (_) {}

  var CSS = '#tkoHop{position:fixed;inset:0;z-index:2147483600;display:none;background:rgba(3,18,22,.94);overflow:auto;padding:18px;'
    + 'font:15px/1.5 -apple-system,Segoe UI,sans-serif;color:#eaf6f2}#tkoHop.on{display:block}'
    + '#tkoHop h3{margin:0 0 10px;font-size:20px;color:#7fe3cf}#tkoHop h4{margin:16px 0 6px;font-size:16px;color:#f8c95c}'
    + '#tkoHop .d{padding:7px 10px;border-radius:8px;margin:4px 0;background:rgba(255,255,255,.05)}'
    + '#tkoHop .ok{border-left:4px solid #4fdd80}#tkoHop .xau{border-left:4px solid #ff6b6b;background:rgba(255,107,107,.12)}'
    + '#tkoHop .chua{border-left:4px solid #f8c95c;opacity:.88}#tkoHop .vi{display:block;opacity:.75;font-size:13px;margin-top:2px}'
    + '#tkoHop .dong{position:sticky;top:0;float:right;background:#0b3a34;color:#eaf6f2;border:1px solid #2b6a58;border-radius:8px;'
    + 'padding:6px 14px;cursor:pointer;font-size:15px}';

  function kq(mau, ten, vi) { return { mau: mau, ten: ten, vi: vi || '' }; }
  function gio(t) { try { return new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); } catch (_) { return String(t); } }
  function docLS(w, k) { try { return w.localStorage.getItem(k); } catch (_) { return null; } }
  var LA_AN = /^(GAME|BANG|BẢNG)\s*·|^TH[ỬU]\s*\d*\s*·|^PHI[ẾE]U\s*·/;

  /* ── PHÉP CỦA BẢNG LỚP ────────────────────────────────────────────── */
  function maBang() { var e = D.getElementById('ma'); return e ? String(e.value || '').replace(/\D/g, '') : ''; }
  function cidBang() { var m = maBang(); return m.length === 5 ? 'OT-' + m : ''; }
  function khungW() { try { var f = D.getElementById('khung'); return f && f.contentWindow && f.contentWindow.document ? f.contentWindow : null; } catch (_) { return null; } }

  var PHEP_BANG = [
    ['Lỗi JS từ lúc mở bảng', function () {
      var a = W.__otLoiSom;
      if (!a) return kq('chua', 'Lỗi JS', 'chưa đo được — bảng chưa nạp ot-them.js (bộ bắt lỗi)');
      return a.length ? kq('xau', 'Lỗi JS: ' + a.length + ' lỗi', a.slice(0, 3).join(' · '))
        : kq('ok', 'Không có lỗi JS', 'đếm từ lúc ot-them.js chạy (cuối trang) — lỗi sớm hơn không bắt được');
    }],
    /* ==VA-OTCHINH-31-10== thầy 31/10: bảng THẬT còn ghi «bản THỬ» + thiếu tính năng bản thử (⏱ 🗂). Sổ lỗi 31/10. */
    ['Bảng thật không mang dấu «THỬ» · đủ ⏱ 🗂', function () {
      var thu = /-thu(\.html)?$/.test(String(W.location && W.location.pathname || ''));
      var goc = D.querySelector('span.goc'), chu = (goc ? goc.textContent : '') + ' ' + (D.title || '');
      var thieu = [];
      if (!D.getElementById('dhNut')) thieu.push('⏱ đồng hồ');
      if (!D.getElementById('theChuoi')) thieu.push('🗂 Dạy nhiều lớp');
      if (thu) return kq('ok', 'Đang mở BẢN THỬ (ot-thay-thu)', 'bản thử được phép ghi «THỬ»');
      if (/TH\u1eec/.test(chu)) return kq('xau', 'Bảng thật vẫn ghi «THỬ»', 'chữ góc/tiêu đề: ' + chu.trim().slice(0, 80));
      return thieu.length ? kq('xau', 'Bảng thật THIẾU: ' + thieu.join(', '), 'tính năng bản thử chưa lên bảng thật — sinh_ot_lopmo.py --web')
        : kq('ok', 'Bảng thật: không ghi «THỬ», có ⏱ và 🗂', goc ? goc.textContent.trim() : '');
    }],
    ['Đã mở bảng bằng mã thầy', function () {
      return W.__otThayMo ? kq('ok', 'Đã mở bảng bằng mã thầy') : kq('xau', 'Bảng CHƯA mở bằng mã thầy', 'chưa mở thì không phát lệnh, không cộng điểm được');
    }],
    /* sổ 02/10 lượt 13/31: ô lớp/mã hai nơi lệch nhau → em không thấy lệnh thầy */
    ['Mã lớp bảng = mã lớp trang em', function () {
      var m = maBang();
      if (m.length !== 5) return kq('xau', 'Mã lớp chưa đủ 5 số', 'ô «Mã lớp» ở thanh dưới đang là «' + m + '»');
      var kw = khungW(), em = kw && kw.__otMaLop;
      if (!em) return kq('chua', 'Mã lớp ' + m, 'chưa đo được mã trang em (khung chưa nạp)');
      return String(em) === m ? kq('ok', 'Mã lớp ' + m + ' — khớp mã in trong trang em')
        : kq('xau', 'Bảng dùng mã ' + m + ', trang em vào lớp bằng mã ' + em, 'em sẽ vào lớp khác — không thấy lệnh, bảng không thấy bài');
    }],
    ['Lớp có học sinh · có hồ sơ BANG', function () {
      var c = cidBang(), T = W.__otThay;
      if (!c || !T || !T.keoTrang) return kq('chua', 'Học sinh trên máy chủ', 'chưa đo được — chưa có mã lớp');
      return T.keoTrang('/rest/v1/students?class_id=eq.' + encodeURIComponent(c) + '&select=id,name,team&order=id.asc').then(function (ds) {
        ds = ds || [];
        var hs = ds.filter(function (e) { return e && e.name && !LA_AN.test(String(e.name).trim()); });
        var bang = ds.some(function (e) { return e && e.name === 'BANG · thầy ôn trường'; });
        /* sổ 02/10 lượt 29: máy em tìm hồ sơ BANG để tin lệnh — không có BANG thì em bỏ MỌI lệnh */
        if (!bang && hs.length) return kq('xau', hs.length + ' học sinh · THIẾU hồ sơ «BANG · thầy ôn trường»', 'máy em không biết lệnh nào của thầy — bấm ▶ Bắt đầu buổi một lần để máy chủ tạo hồ sơ');
        if (!hs.length) return kq('chua', 'Lớp ' + c.slice(3) + ' chưa có học sinh nào', bang ? 'có hồ sơ BANG' : '');
        return kq('ok', hs.length + ' học sinh trong lớp ' + c.slice(3) + ' · có hồ sơ BANG');
      });
    }],
    ['Buổi học', function () {
      var c = cidBang(); if (!c) return kq('chua', 'Buổi học', 'chưa có mã lớp');
      var v = +docLS(W, 'otthay.moc.' + c) || 0, h = +docLS(W, 'otthay.het.' + c) || 0;
      if (!v || Date.now() - v >= 12 * 36e5) return kq('chua', 'Chưa bấm ▶ Bắt đầu buổi', 'bảng đang tính bài làm từ 0 giờ hôm nay');
      if (h >= v || Date.now() - v >= 4 * 36e5) return kq('chua', 'Buổi đã kết thúc (bắt đầu ' + gio(v) + ')', 'lớp không nhận lệnh cho tới khi bấm ▶ lại');
      return kq('ok', 'Buổi đang chạy từ ' + gio(v));
    }],
    ['Dòng trạng thái', function () {
      var t = (D.getElementById('trangthai') || {}).textContent || '';
      return /⚠/.test(t) ? kq('xau', 'Bảng đang báo: ' + t.trim().slice(0, 140)) : kq('ok', 'Dòng trạng thái: ' + (t.trim().slice(0, 80) || '(trống)'));
    }],
    /* sổ 02/10: lệnh tới chậm / không tới — máy em coi «cũ hơn 90 giây = không ai chiếu» */
    ['Lệnh gần nhất tới máy em', function () {
      var c = cidBang(), T = W.__otThay;
      if (!c || !T || !T.keoTrang) return kq('chua', 'Lệnh gần nhất', 'chưa có mã lớp');
      var tu = new Date(Date.now() - 2 * 36e5).toISOString();
      return T.keoTrang('/rest/v1/submissions?class_id=eq.' + encodeURIComponent(c) + '&lesson=eq.BOARD-OT-LENH&created_at=gte.'
        + encodeURIComponent(tu) + '&select=created_at&order=created_at.desc').then(function (ds) {
        var t = 0; (ds || []).forEach(function (x) { var k = Date.parse(x && x.created_at); if (k > t) t = k; });
        var tt = {}; try { tt = T.trangThai() || {}; } catch (_) {}
        if (!t) return kq(tt.dongBo ? 'xau' : 'chua', 'Chưa có lệnh nào trong 2 giờ qua', 'máy em chưa nhận gì từ bảng');
        var g = Math.round((Date.now() - t) / 1000);
        if (tt.dongBo && g > 90) return kq('xau', 'Lệnh cuối cách đây ' + g + ' giây (📡 đang bật)', 'quá 90 giây máy em coi như không ai chiếu — nhịp nhắc 25 giây đang không tới');
        return kq('ok', 'Lệnh cuối cách đây ' + g + ' giây' + (tt.khoa ? ' · 🔒 khoá' : ''));
      });
    }],
    ['Khung bài (màn học sinh)', function () {
      var f = D.getElementById('khung'); if (!f) return kq('xau', 'Không thấy khung bài #khung');
      var src = String(f.getAttribute('src') || f.src || '');
      if (!/on-truong(-thu)?\.html/.test(src) || !/thay=1/.test(src)) return kq('xau', 'Khung bài trỏ sai: ' + src.slice(0, 80), 'phải là on-truong.html?thay=1');
      var kw = khungW(); if (!kw) return kq('chua', 'Khung bài chưa nạp xong', src);
      var mo = kw.__otMo; if (!mo || !mo.san || !mo.san()) return kq('xau', 'Khung đã nạp nhưng chưa có dữ liệu bài ôn', 'thử ⟳ tải lại trang');
      var t = {}; try { t = mo.trang() || {}; } catch (_) {}
      return kq('ok', 'Khung bài sẵn sàng' + (t.lop ? ' · đang mở Lớp ' + t.lop + (t.bai ? ' Unit ' + t.bai : '') + (t.ky ? ' · ' + t.ky : '') : ''));
    }],
    /* sổ 28/09 VA-APPBAN: thợ nền trả HTML đệm → trang và JS lệch đời */
    ['Bản web đang chạy', function () {
      return fetch('version.txt?cb=' + Date.now(), { method: 'GET', cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var m = /ban dung\s*:\s*([^\n(]+)/.exec(t || ''); var sw = '';
        try { sw = W.navigator.serviceWorker && W.navigator.serviceWorker.controller ? ' · thợ nền đang điều khiển trang (bản trang có thể là bản đệm nếu mạng chậm > 3 giây)' : ' · không có thợ nền'; } catch (_) {}
        return m ? kq('ok', 'Web trên mạng: ' + m[1].trim(), 'so với giờ thầy bấm DUA WEB LEN' + sw) : kq('chua', 'Không đọc được version.txt', sw);
      });
    }],
    ['Khoá nghe 📥', function () {
      return docLS(W, 'otthay.khoaNghe') ? kq('ok', 'Đã lưu khoá nghe bài nói (không in ra)') : kq('chua', 'Chưa lưu khoá nghe', 'bấm 📥 lần đầu sẽ hỏi một lần');
    }],
    ['Hai tab', function () {
      var t = W.__otThem && W.__otThem.tab ? W.__otThem.tab() : null;
      if (!t) return kq('chua', 'Hai tab', 'chưa đo được — thiếu ot-them.js');
      return t.khac ? kq('xau', 'Bảng lớp đang mở ở tab khác cùng mã', 'hai bảng cùng 📡 sẽ giành nhau kéo lớp — đóng bớt một tab') : kq('ok', 'Chỉ một bảng lớp đang mở (trên trình duyệt này)');
    }],
    ['Nút 🎲 gọi tên', function () {
      return D.getElementById('goiTen') ? kq('ok', 'Nút 🎲 gọi tên có trên thanh dưới') : kq('xau', 'Thiếu nút 🎲 gọi tên');
    }],
    /* ==VA-OTCONGBO-31-10== sổ lỗi 31/10: lớp mở nộp là lộ đáp án — bảng phải có 🔑 công bố, lệnh mang sổ dap */
    ['🔑 Công bố đáp án đọc/nghe', function () {
      if (!D.getElementById('cbNut') || !W.__otCb) return kq('xau', 'Thiếu nút 🔑 công bố đáp án', 'em nộp bài đọc/nghe trên lớp sẽ không bao giờ thấy đáp án — sinh_ot_lopmo.py --web');
      var ds = W.__otCb.ds(), k = W.__otCb.khoaBai();
      return kq('ok', '🔑 có · đã công bố ' + ds.length + ' bài trong buổi', k ? ('bài đang mở: ' + k + (ds.indexOf(k) >= 0 ? ' (đã công bố)' : ' (chưa công bố — 🏆 chưa cộng bài này)')) : 'khung đang không mở bài đọc/nghe');
    }]
  ];

  /* ── PHÉP CỦA TRANG HỌC SINH (chạy trên cửa sổ w: trang em, hoặc khung bài của bảng) ── */
  var TEN_VIET = /\b(Ha|Lan|Minh|Trang|Khang|Linh|Kien|Hai|Quang|Viet|Khanh|Tran|Tuan|Hoa|Phong|Huong)\b/;
  var DIA_DANH = /Ha Long|Ha Noi|Nha Trang|Tran Phu|Ho Chi Minh|Phong Nha|Huong River|Viet Nam/g;
  function kho(w) {
    try { if (w.__otMo && w.__otMo.kho) { var k = w.__otMo.kho(); if (k) return k; } } catch (_) {}
    try { var e = w.document.getElementById('KHO-ONTRUONG'); if (e && e.textContent.trim()) return JSON.parse(e.textContent); } catch (_) {}
    return null;
  }
  function phepEm(trongKhung) {
    return [
      ['Lỗi JS', function (w) {
        if (trongKhung) return w.__otLoiSom ? kq(w.__otLoiSom.length ? 'xau' : 'ok', 'Lỗi JS trong khung: ' + w.__otLoiSom.length) : null;
        return LOI_EM.length ? kq('xau', 'Lỗi JS: ' + LOI_EM.length, LOI_EM.slice(0, 3).join(' · '))
          : kq('chua', 'Lỗi JS: 0 từ lúc bấm soi', 'lỗi xảy ra trước lúc bấm không bắt được — bấm soi rồi thao tác lại chỗ nghi lỗi, soi lần nữa');
      }],
      ['Dữ liệu bài ôn', function (w) {
        var k = kho(w); if (!k || !k.lop) return kq('xau', 'Chưa có dữ liệu bài ôn', 'on-truong.json chưa nạp / khối nhúng hỏng');
        var nl = 0, nu = 0; Object.keys(k.lop).forEach(function (l) { nl++; nu += Object.keys((k.lop[l] || {}).bai || {}).length; });
        return kq('ok', 'Dữ liệu bài ôn: ' + nl + ' lớp · ' + nu + ' unit');
      }],
      ['Vào lớp', function (w) {
        if (trongKhung) return null;
        var L = w.__otLop, em = null; try { em = L && L.em ? L.em() : null; } catch (_) {}
        var ma = w.__otMaLop || '';
        if (!L) return kq('chua', 'Vào lớp', 'trang chưa có khối lớp mở');
        return em ? kq('ok', 'Đã vào lớp ' + ma + (em.ten || em.name ? ' · ' + (em.ten || em.name) : '')) : kq('chua', 'Chưa vào lớp (mã ' + ma + ')', 'em chưa bấm vào lớp — chỉ cần khi đang học lớp mở');
      }],
      /* sổ 29/09 (VA-PHIENSUA): gói học bổng treo không bao giờ gửi được */
      ['Gói học bổng chờ gửi', function (w) {
        var a = []; try { a = JSON.parse(docLS(w, 'ontruong.hbcho') || '[]'); } catch (_) {}
        if (!Array.isArray(a) || !a.length) return kq('ok', 'Không có gói học bổng nào chờ gửi');
        return kq('xau', a.length + ' gói học bổng chưa gửi được', 'có mạng mà vẫn còn sau vài phút là gói treo — chụp màn này gửi thầy');
      }],
      ['Bộ nhớ trình duyệt', function (w) {
        try { var n = w.localStorage.length; return kq('ok', 'Bộ nhớ trình duyệt dùng được (' + n + ' mục)'); }
        catch (e) { return kq('xau', 'Không dùng được bộ nhớ trình duyệt', 'chế độ ẩn danh / chặn cookie → máy không nhớ em, không nhớ bài'); }
      }],
      ['Tiếng bài đang mở', function (w) {
        var mo = w.__otMo, t = {}; try { t = mo && mo.trang ? mo.trang() : {}; } catch (_) {}
        var k = kho(w); if (!t.lop || !t.bai || !k) return kq('chua', 'Tiếng', 'chưa mở bài nào — mở một Unit rồi soi lại');
        var b = ((k.lop[t.lop] || {}).bai || {})[t.bai] || {}, f = b.nghe_hieu && b.nghe_hieu.ca_bai && b.nghe_hieu.ca_bai.file;
        if (!f) return kq('chua', 'Unit này không có bài nghe');
        var url = mo.duong ? mo.duong(f) : 'audio/' + f;
        return new Promise(function (ok) {
          var A = w.Audio || W.Audio; if (!A) return ok(kq('chua', 'Tiếng', 'trình duyệt không có Audio'));
          var a = new A(), xong = false;
          function het(x) { if (xong) return; xong = true; try { a.removeAttribute('src'); a.load && a.load(); } catch (_) {} ok(x); }
          a.preload = 'metadata';
          a.addEventListener('loadedmetadata', function () { het(kq('ok', 'Tiếng bài nghe mở được (' + Math.round(a.duration || 0) + ' giây)', f)); });
          a.addEventListener('error', function () { het(kq('xau', 'Tiếng bài nghe KHÔNG mở được', f + ' — em sẽ nghe giọng máy hoặc im lặng')); });
          setTimeout(function () { het(kq('chua', 'Tiếng chưa trả lời sau 7 giây', 'mạng chậm? ' + f)); }, 7000);
          a.src = url;
        });
      }],
      /* sổ 28/09 VA-TENANH: giọng AI đọc tên Việt «Ha» thành tiếng cảm thán */
      ['Tên Việt dễ đọc sai trong lời thoại', function (w) {
        var k = kho(w); if (!k || !k.lop) return kq('chua', 'Tên Việt', 'chưa có dữ liệu');
        var trung = [];
        Object.keys(k.lop).forEach(function (l) { var bs = (k.lop[l] || {}).bai || {}; Object.keys(bs).forEach(function (u) {
          var b = bs[u], bai = [b.nghe_hieu].concat(b.nghe_them || []);
          bai.forEach(function (n) { ((n && n.thoai) || []).forEach(function (th) {
            var s = String((th && th.cau) || '').replace(DIA_DANH, ''), m = TEN_VIET.exec(s);
            if (m && trung.length < 40) trung.push('L' + l + 'U' + u + ' «' + m[1] + '»');
          }); });
        }); });
        return trung.length ? kq('xau', trung.length + ' lời thoại có tên Việt dễ đọc sai', trung.slice(0, 8).join(' · ')) : kq('ok', 'Lời thoại không có tên Việt dễ đọc sai');
      }],
      /* ==VA-OTCONGBO-31-10== sổ lỗi 31/10: trên lớp mở, bài đọc/nghe nộp xong mà chưa công bố thì KHÔNG được lộ đúng/sai · lời giải */
      ['Lộ đáp án trước khi thầy công bố', function (w) {
        if (!w.__otLopGiu) return kq('xau', 'Trang em thiếu cổng công bố đáp án (__otLopGiu)', 'trang cũ — chưa mang VA-OTCONGBO');
        if (!w.__otLopGiu()) return kq('chua', 'Không trong lớp mở', 'ngoài lớp: chấm ngay như cũ — đúng thiết kế');
        var t = w.__otMo && w.__otMo.trang && w.__otMo.trang(), k = t ? t.lop + '|' + t.bai + '|' + t.ky : '';
        if (!/\|(doc|nghe):\d+$/.test(k)) return kq('chua', 'Không đang mở bài đọc/nghe');
        var d = w.document, lo = !!(w.__otDaLo && w.__otDaLo(k)), co = d.querySelectorAll('.giai, button.pa[data-kq]').length;
        if (!lo && co) return kq('xau', 'Bài ' + k + ' CHƯA công bố mà đã hiện ' + co + ' chỗ đáp án/lời giải', 'lộ đáp án trên lớp');
        return kq('ok', lo ? 'Bài ' + k + ' đã công bố — hiện đáp án đúng luật' : 'Bài ' + k + ' chưa công bố — chưa lộ đáp án');
      }],
      ['Thợ nền (app/offline)', function (w) {
        var n = w.navigator, sw = n && n.serviceWorker;
        if (!sw) return kq('chua', 'Trình duyệt không có thợ nền');
        var c = sw.controller ? String(sw.controller.scriptURL || '').split('/').pop() : '';
        var p = (w.caches && w.caches.keys) ? w.caches.keys() : Promise.resolve([]);
        return p.then(function (ks) {
          ks = (ks || []).filter(function (x) { return /ontruong|vo/i.test(x); });
          return kq('ok', c ? 'Thợ nền đang điều khiển: ' + c : 'Không có thợ nền điều khiển trang', ks.length ? 'đệm: ' + ks.join(', ') : '');
        });
      }]
    ];
  }

  /* ── chạy · vẽ ─────────────────────────────────────────────────────── */
  function moiPhep(fn, w) {
    return new Promise(function (ok) {
      var xong = false; function het(x) { if (!xong) { xong = true; ok(x); } }
      setTimeout(function () { het(kq('chua', 'phép quá 8 giây chưa xong', 'mạng chậm?')); }, 8000);
      try { Promise.resolve(fn(w)).then(het, function (e) { het(kq('chua', 'phép này ném lỗi', String((e && e.message) || e))); }); }
      catch (e) { het(kq('chua', 'phép này ném lỗi', String((e && e.message) || e))); }
    });
  }
  function nhom(ten, ds, w) {
    return Promise.all(ds.map(function (p) { return moiPhep(p[1], w).then(function (r) { if (r && !r.ten) r.ten = p[0]; return r; }); }))
      .then(function (rs) { return { ten: ten, rs: rs.filter(Boolean) }; });
  }
  var hop = null;
  function ve(nhoms, cheDo) {
    if (!D.getElementById('tkoCss')) { var s = D.createElement('style'); s.id = 'tkoCss'; s.textContent = CSS; D.head.appendChild(s); }
    if (!hop) { hop = D.createElement('div'); hop.id = 'tkoHop'; D.body.appendChild(hop);
      hop.addEventListener('click', function (e) { e.stopPropagation(); if (e.target && e.target.className === 'dong') dong(); }); }
    var xau = 0, h = '<button type="button" class="dong">✕ Đóng</button><h3>🩺 Tự kiểm Ôn trường · ' + (cheDo === 'bang' ? 'bảng lớp' : 'trang học sinh')
      + ' · ' + gio(Date.now()) + '</h3><div style="font-size:13px;opacity:.75">Chỉ đọc — không gửi, không sửa gì. ' + W.__tuKiemOt + '</div>';
    nhoms.forEach(function (g) {
      h += '<h4>' + esc(g.ten) + '</h4>';
      g.rs.forEach(function (r) { if (r.mau === 'xau') xau++;
        h += '<div class="d ' + r.mau + '">' + (r.mau === 'ok' ? '✓ ' : r.mau === 'xau' ? '✗ ' : '⚠ ') + esc(r.ten)
          + (r.vi ? '<span class="vi">' + esc(r.vi) + '</span>' : '') + '</div>'; });
    });
    h = h.replace('</h3>', ' — ' + (xau ? xau + ' chỗ đỏ' : 'không có chỗ đỏ') + '</h3>');
    hop.innerHTML = h; hop.className = 'on';
    return { xau: xau, nhoms: nhoms };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dong() { if (hop) hop.className = ''; }
  D.addEventListener('keydown', function (e) { if (hop && hop.className === 'on' && (e.key === 'Escape' || e.key === 'Esc')) dong(); }, true);

  function chay() {
    var cheDo = W.__otThay ? 'bang' : 'em', vc = [];
    if (cheDo === 'bang') {
      vc.push(nhom('Bảng lớp', PHEP_BANG, W));
      var kw = khungW();
      vc.push(kw ? nhom('Trang học sinh (khung bài trên bảng)', phepEm(true), kw)
        : Promise.resolve({ ten: 'Trang học sinh (khung bài)', rs: [kq('chua', 'Khung bài chưa nạp — chưa đo được trang học sinh')] }));
    } else vc.push(nhom('Trang học sinh', phepEm(false), W));
    return Promise.all(vc).then(function (ns) { return ve(ns, cheDo); });
  }
  W.__tuKiemOtChay = chay;
  W.__tuKiemOtDong = dong;
})();
