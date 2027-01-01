/* tukiem.js — NÚT 🩺 TỰ KIỂM NGAY TRONG DECK        (VA-TUKIEM-20-09)
 *
 *   Nguồn thật của khối. Sửa ở đây rồi chạy `va_tukiem.py --ghi`.
 *
 * Thầy 20/09: *"có cách nào để mỗi lần mở file giáo viên hay học sinh là
 * có thể bấm nút để kiểm tra các lỗi thường có thể mắc không nhỉ? bấm
 * trên deck luôn."*
 *
 * ── VÌ SAO CẦN, DÙ ĐÃ CÓ BỘ KIỂM NODE ────────────────────────────────
 * Bộ kiểm node đọc file. Mọi lỗi thầy gặp hôm nay đều chỉ hiện ra khi
 * TRANG ĐANG CHẠY TRÊN MÀN THẬT:
 *   · menu chọn từ vẽ ra ngoài màn, nằm dưới thanh nút   (20/09)
 *   · một khối JS nổ lúc chạy, giết cả khối phiếu         (20/09)
 *   · ô lọc bài nộp đang ở luật cũ nên điểm về 0          (19/09)
 *   · deck chưa biết mã lớp nên phiếu trống                (19/09)
 * Hộp cát không có layout thật, không có mạng, không có localStorage của
 * thầy. Nút này chạy TẠI CHỖ, trên đúng cái máy đang dạy.
 *
 * ── HAI LUẬT CỦA CHÍNH NÚT NÀY ───────────────────────────────────────
 * ⚠ CHỈ ĐỌC. Không gửi gì, không sửa gì, không đặt localStorage. Một
 *   dụng cụ đo mà thay đổi cái nó đo thì vô dụng — và nguy trong buổi dạy.
 * ⚠ KHÔNG BAO GIỜ LÀM VỠ TRANG. Mỗi phép kiểm nằm trong try riêng; phép
 *   nào ném thì báo ⚠ và đi tiếp. Nút tự kiểm mà giết trang thì đúng là
 *   thứ nó sinh ra để chặn.
 * ⚠ NÓI RA CÁI CHƯA ĐO ĐƯỢC. Phép nào không chạy được trong hoàn cảnh
 *   hiện tại (chưa vào lớp, không có mạng) thì ghi «chưa đo được», không
 *   ghi ✓. Thước nói dối còn tệ hơn không có thước.
 */
(function () {
  var W = window, D = document;
  if (W.__tuKiem) return;
  W.__tuKiem = 1;

  /* Lỗi JS xảy ra TỪ LÚC khối này chạy trở đi. Khối nằm ở cuối trang nên
     lỗi sớm hơn nó thì không bắt được — nói thẳng điều đó trong kết quả,
     đừng để thầy tưởng đã soi từ đầu. */
  var soLoi = [];
  try {
    W.addEventListener('error', function (e) {
      if (soLoi.length < 20) soLoi.push(String((e && e.message) || e));
    }, true);
    W.addEventListener('unhandledrejection', function (e) {
      if (soLoi.length < 20) soLoi.push('promise: ' + String((e && e.reason) || ''));
    });
  } catch (_) {}

  var CSS = '#tkHop{position:fixed;inset:0;z-index:2147483600;display:none;'
    + 'background:rgba(3,18,22,.92);overflow:auto;padding:18px;'
    + 'font:15px/1.5 -apple-system,Segoe UI,sans-serif;color:#eaf6f2}'
    + '#tkHop.on{display:block}'
    + '#tkHop h3{margin:0 0 10px;font-size:20px;color:#7fe3cf}'
    + '#tkHop .d{padding:7px 10px;border-radius:8px;margin:4px 0;'
    + 'background:rgba(255,255,255,.05)}'
    + '#tkHop .ok{border-left:4px solid #4fdd80}'
    + '#tkHop .xau{border-left:4px solid #ff6b6b;background:rgba(255,107,107,.12)}'
    + '#tkHop .chua{border-left:4px solid #f8c95c;opacity:.85}'
    + '#tkHop .vi{display:block;opacity:.75;font-size:13px;margin-top:2px}'
    + '#tkHop .dong{position:sticky;top:0;float:right;background:#0b3a34;'
    + 'color:#eaf6f2;border:1px solid #2b6a58;border-radius:8px;'
    + 'padding:6px 14px;cursor:pointer;font-size:15px}';

  function nap() {
    if (D.getElementById('tkCss')) return;
    var st = D.createElement('style');
    st.id = 'tkCss'; st.textContent = CSS;
    D.head.appendChild(st);
  }

  /* ── từng phép kiểm: trả {ten, tt:'ok'|'xau'|'chua', vi} ──────────── */
  function anToan(ten, f) {
    try { return f(); }
    catch (e) { return { ten: ten, tt: 'chua', vi: 'phép kiểm lỗi: ' + e.message }; }
  }

  function pKhoa() {
    return anToan('Khoá Supabase', function () {
      var m = D.querySelector('meta[name="sb-key"]');
      var k = (m && m.content) || W.__SB_KEY || '';
      /* ⚠ THIẾU KHOÁ CHỈ LÀ LỖI KHI TRANG CÓ GỬI/NHẬN. Deck Phát Âm bản
         em không gọi máy chủ lần nào — báo đỏ ở đó là bắt thầy đi tìm
         một cái lỗi không tồn tại. */
      /* ⚠ qua sach() — chuỗi 'rest/v1/' có trong CHÍNH khối này (phép
         đo mạng), nên dò trên nguyên trang thì deck Phát Âm (không gọi
         máy chủ lần nào) vẫn bị báo «THIẾU khoá». Lần thứ MƯỜI MỘT. */
      var src = sach(D.documentElement.innerHTML);
      var goi = src.indexOf('rest/v1/') >= 0;
      if (!k && !goi) return { ten: 'Khoá Supabase', tt: 'chua',
        vi: 'trang này không gửi/nhận gì với máy chủ nên không cần khoá' };
      /* ⚠ KHOÁ KHÔNG PHẢI LÚC NÀO CŨNG Ở THẺ META. Deck Phát Âm chép
         thẳng khoá vào mã (đo 20/09: 22 chuỗi JWT, 30 lần gọi rest/v1,
         KHÔNG có thẻ meta). Phép cũ chỉ biết một cách lấy khoá nên báo
         «THIẾU — phiếu và bảng điểm sẽ trống» trên deck vẫn chạy tốt.
         Một phép đo chỉ biết một lối thì mọi lối khác đều hoá ra lỗi. */
      if (k) return { ten: 'Khoá Supabase có trong file', tt: 'ok',
        vi: 'dài ' + k.length + ' ký tự' };
      var m2 = src.match(/eyJ[A-Za-z0-9_\-]{30,}/);
      if (m2) return { ten: 'Khoá Supabase có trong file', tt: 'ok',
        vi: 'khoá nằm trong mã, không ở thẻ meta · dài ' + m2[0].length + ' ký tự' };
      /* ⚠ KHÔNG ĐỌC ĐƯỢC ≠ KHÔNG CÓ. Deck Phát Âm giữ khoá trong biến
         của một script ở ĐUÔI file — sau khi bundler dựng lại tài liệu,
         biến ấy vẫn sống nhưng chữ thì không còn trong DOM. Phép này chỉ
         soi được DOM, nên nói «chưa đọc được» chứ không kết luận THIẾU:
         một dòng đỏ sai làm thầy đi tìm cái không hỏng. */
      return { ten: 'Khoá Supabase', tt: 'chua',
        vi: 'không đọc được khoá từ trang đang chạy (deck Phát Âm giữ khoá '
          + 'trong mã) — nếu bảng điểm trống thì đây là chỗ cần xem đầu tiên' };
    });
  }

  function pLop() {
    return anToan('Mã lớp', function () {
      var ma = (D.body.getAttribute('data-lesson') || '').trim();
      var lop = '';
      try { lop = localStorage.getItem('chieu:lop:' + ma) || ''; } catch (_) {}
      if (!lop) { try { lop = W.__stuGet && W.__stuGet('stu:class') || ''; } catch (_) {} }
      return { ten: 'Đã biết lớp nào', tt: lop ? 'ok' : 'chua',
        vi: lop ? ('lớp ' + lop + ' · bài ' + ma)
                : 'chưa chọn lớp — bấm 📡 Chiếu (deck thầy) hoặc vào lớp (bản em)' };
    });
  }

  function pLoi() {
    return anToan('Lỗi JS', function () {
      return { ten: 'Không có lỗi JS nào nổi lên', tt: soLoi.length ? 'xau' : 'ok',
        vi: soLoi.length ? soLoi.slice(0, 3).join(' · ')
          : 'tính từ lúc khối này chạy — lỗi sớm hơn nó thì không bắt được' };
    });
  }

  function pCau() {
    return anToan('Số câu', function () {
      var qn = [].map.call(D.querySelectorAll('[data-qn]:not(.whDoan)'), function (x) {   /* ==VA-TUKIEMWH-06-12== đoạn trích Word Hunt .whDoan mang data-qn của câu → không tính là trùng */
        return x.getAttribute('data-qn'); }).filter(function (x) { return /^\d+$/.test(x); });
      var dem = {}, trung = [];
      qn.forEach(function (q) { dem[q] = (dem[q] || 0) + 1; });
      Object.keys(dem).forEach(function (q) { if (dem[q] > 1) trung.push(q); });
      var sn = {};
      [].forEach.call(D.querySelectorAll('section.slide[data-sendno]'), function (s) {
        sn[s.getAttribute('data-sendno')] = 1; });
      return { ten: 'Mã câu không trùng nhau',
        tt: trung.length ? 'xau' : 'ok',
        vi: Object.keys(dem).length + ' câu · ' + Object.keys(sn).length + ' phần'
          + (trung.length ? (' · TRÙNG: ' + trung.join(', ')) : '') };
    });
  }

  function pMoc() {
    return anToan('Mốc lời thoại', function () {
      var ds = [].slice.call(D.querySelectorAll('#script .sgrp p[data-t]'));
      if (!ds.length) return { ten: 'Mốc lời thoại', tt: 'chua',
        vi: 'bài này không có lời thoại có mốc' };
      var xau = [];
      for (var i = 0; i < ds.length; i++) {
        var t0 = parseFloat(ds[i].getAttribute('data-t'));
        var d0 = parseFloat(ds[i].getAttribute('data-den'));
        if (!(d0 > t0)) xau.push('dòng ' + (i + 1) + ': den ≤ t');
        /* ==VA-TUKIEM10-23-09== ⚠ CHỈ SO HAI DÒNG CÙNG MỘT FILE TIẾNG. Bài
           nhiều file (L3/L4: 2–4 file trong một khung) thì mỗi file đếm lại
           từ 0 s — chỗ nối file KHÔNG phải «lùi về trước». Đo 23/09 trên
           A2 LS Ch7 L4: bản cũ báo ✗ «dòng 30, 60, 80 lùi» = đúng ba chỗ nối. */
        var cungF = i + 1 < ds.length &&
          (ds[i].getAttribute('data-af') || '') === (ds[i + 1].getAttribute('data-af') || '');
        if (cungF) {
          var t1 = parseFloat(ds[i + 1].getAttribute('data-t'));
          if (t1 < t0) xau.push('dòng ' + (i + 2) + ' lùi về trước');
          else if (t1 < d0 - 0.3) xau.push(/* ==VA-TUKIEMGIA3-31-12== gối nhau dưới 0,3 s là hai người nói liền, tai không nghe ra */'dòng ' + (i + 2) + ' chồng lên dòng ' + (i + 1));
        }
      }
      return { ten: 'Mốc lời thoại đi tới đều, không chồng nhau',
        tt: xau.length ? 'xau' : 'ok',
        vi: ds.length + ' dòng' + (xau.length ? (' · ' + xau.slice(0, 3).join(' · ')) : '') };
    });
  }

  /* Menu chọn từ — ĐÚNG lỗi 20/09. Mở thật một ô rồi đo xem danh sách có
     nằm trong màn và có bị thứ khác đè lên không. Đóng lại ngay. */
  function pMenu() {
    return anToan('Menu chọn từ', function () {
      var camUng = false;
      try { camUng = W.matchMedia && W.matchMedia('(hover: none)').matches; } catch (_) {}
      var sel = D.querySelector('section.slide.on select.gap');
      /* ⚠ CHỈ ĐO Ô ĐANG HIỆN. Bản đầu lùi về `querySelector('select.gap')`
         bất kỳ khi slide đang mở không có ô nào — ô ấy nằm ở slide đang
         ẩn, menu tự vẽ đo ra 0×0 và thước báo «bấm vào ô mà danh sách
         KHÔNG hiện ra». Thầy gặp đúng dòng ấy ở slide bìa 20/09: không
         có gì hỏng cả. Đo một thứ đang ẩn rồi kêu nó không hiện là lỗi
         của thước. */
      if (!sel) {
        var co = D.querySelector('select.gap');
        return { ten: 'Menu chọn từ', tt: 'chua',
          vi: co ? 'slide đang mở không có ô chọn từ — mở slide có ô rồi bấm lại'
                 : 'bài này không có ô chọn từ' };
      }
      if (sel.offsetParent === null)
        return { ten: 'Menu chọn từ', tt: 'chua',
          vi: 'ô chọn từ đang bị ẩn — mở slide có ô rồi bấm lại' };
      if (camUng) return { ten: 'Menu chọn từ', tt: 'chua',
        vi: 'máy cảm ứng — dùng menu của hệ điều hành, không phải menu tự vẽ' };
      var cu = D.querySelector('.mtr-ds');
      if (cu && cu.parentNode) cu.parentNode.removeChild(cu);
      sel.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
      var ds = D.querySelector('.mtr-ds');
      if (!ds) return { ten: 'Menu chọn từ mở được', tt: 'xau',
        vi: 'bấm vào ô mà danh sách KHÔNG hiện ra' };
      var r = ds.getBoundingClientRect();
      var trongMan = r.width > 0 && r.height > 0 && r.top >= 0
                  && r.bottom <= W.innerHeight + 1 && r.left >= 0
                  && r.right <= W.innerWidth + 1;
      var li = ds.querySelector('li');
      var che = null;
      if (li) {
        var b = li.getBoundingClientRect();
        var tren = D.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        if (tren && !ds.contains(tren)) che = tren.tagName
          + (tren.className ? '.' + String(tren.className).slice(0, 20) : '');
      }
      if (ds.parentNode) ds.parentNode.removeChild(ds);   /* dọn sạch */
      return { ten: 'Menu chọn từ mở đúng chỗ, không bị che',
        tt: (trongMan && !che) ? 'ok' : 'xau',
        vi: 'menu ' + Math.round(r.left) + ',' + Math.round(r.top)
          + ' cỡ ' + Math.round(r.width) + '×' + Math.round(r.height)
          + (trongMan ? '' : ' · RA NGOÀI MÀN')
          + (che ? (' · BỊ ' + che + ' ĐÈ LÊN') : '') };
    });
  }

  function pNut() {
    return anToan('Nút nộp', function () {
      var n = D.querySelector('.scSend') || D.getElementById('cSend');
      if (!n) return { ten: 'Nút nộp', tt: 'chua', vi: 'trang này không có nút nộp' };
      var r = n.getBoundingClientRect();
      var tren = D.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      var che = tren && tren !== n && !n.contains(tren) && !tren.contains(n);
      return { ten: 'Nút nộp có trên màn và không bị che',
        tt: (r.width > 0 && !che && !n.disabled) ? 'ok' : 'xau',
        vi: 'cỡ ' + Math.round(r.width) + '×' + Math.round(r.height)
          + (n.disabled ? ' · ĐANG BỊ KHOÁ' : '')
          + (che ? (' · bị ' + tren.tagName + ' đè') : '') };
    });
  }

  function pLoc() {
    return anToan('Ô lọc bài nộp', function () {
      var ma = (D.body.getAttribute('data-lesson') || '').trim();
      var o = null;
      try { o = JSON.parse(localStorage.getItem('tq:locnop:' + ma) || 'null'); } catch (_) {}
      if (!D.getElementById('locMoc')) return { ten: 'Ô lọc bài nộp', tt: 'chua',
        vi: 'trang này không có ô lọc (chỉ deck thầy mới có)' };
      var lan = (o && o.lan) || 'phancuoi', mode = (o && o.mode) || 'mark';
      var ten = { phancuoi: 'lần gần nhất của TỪNG PHẦN', caudau: 'lần đầu của từng câu',
                  dau: 'lần nộp đầu', cuoi: 'lần nộp gần nhất', cao: 'kết quả cao nhất' };
      return { ten: 'Luật gom bài nộp đang dùng',
        tt: (lan === 'phancuoi') ? 'ok' : 'chua',
        vi: (ten[lan] || lan) + ' · cửa sổ: ' + mode
          + (lan === 'dau' ? '  ← luật này cho điểm 0 ở khoá Tổng Quát' : '') };
    });
  }

  function pGio() {
    return anToan('Đồng hồ', function () {
      var het = !!W.__hetGioLop, nha = !!W.__oNha;
      return { ten: 'Cửa nộp theo đồng hồ',
        tt: 'chua',
        vi: het ? (nha ? 'lớp hết giờ, nhưng em đang ở nhà → vẫn nộp được'
                       : 'ĐANG KHOÁ — em bấm nộp sẽ thấy «⏰ Hết giờ»')
                : 'đang mở — em nộp được bình thường' };
    });
  }

  function pDau() {
    return anToan('Dấu bản dựng', function () {
      var s = D.documentElement.innerHTML;
      var m = s.match(/VA-[A-Z0-9]+-\d\d-\d\d/g) || [];
      var rieng = {}; m.forEach(function (x) { rieng[x] = 1; });
      var n = Object.keys(rieng).length;
      /* ⚠ ĐỪNG ÁP NGƯỠNG CỦA TỔNG QUÁT CHO CẢ NHÀ. Deck Tổng Quát để
         mốc trong template nên đếm ra 135–150; deck Phát Âm để phần lớn
         mốc NGOÀI template (đo 20/09: file có 142 mốc, trang đang chạy
         chỉ thấy 9). Câu «deck đang dạy thường có 135–150» làm thầy
         tưởng deck Phát Âm hỏng. Chỉ kêu khi KHÔNG có dấu nào. */
      return { ten: 'Dấu bản dựng', tt: n ? 'ok' : 'chua',
        vi: n + ' dấu đọc được trong trang đang chạy'
          + (n ? '' : ' — không có dấu nào, nghi là bản chưa vá') };
    });
  }

  /* ══ ĐỢT 2 (VA-TUKIEM2-20-09) ══════════════════════════════════════
     Thầy 20/09: *"kiểm tra xem còn những lỗi nào cần soi để đưa vào."*
     Mỗi phép dưới đây ứng với một lỗi ĐÃ trả giá thật, ghi trong sổ tay. */

  /* Khối JS chết câm — bệnh của chính nút này sáng nay: khối có trong
     file, cú pháp đúng, bài kiểm xanh, mà chưa hề chạy (nó rơi vào giữa
     một lời chú CSS). Cách nhận ra: mỗi khối lớn đều gắn một cờ lên
     window. Cờ có trong NGUỒN mà không có trên window = khối chết câm. */
  var CO_KHOI = [
    ['__layLop', 'đọc mã lớp'], ['__hoiLop', 'hỏi mã lớp'],
    ['__diemDoi', 'điểm hai đội'], ['__datDiemDoi', 'đặt điểm hai đội'],
    ['__nutBuoiTQ', 'nút ▶ mốc buổi dạy'], ['__gvBatChieu', 'chiếu lên máy em'],
    ['__karaoke', 'karaoke lời thoại'], ['__tuKiem', 'chính bảng này']
  ];

  function pKhoiChay() {
    return anToan('Khối chết câm', function () {
      /* ⚠ BỎ CHÍNH KHỐI NÀY RA TRƯỚC KHI DÒ. Tên mọi cờ đều có mặt
         trong bảng CO_KHOI ngay phía trên — dò cả khối này thì cờ nào
         cũng «có trong nguồn», và deck nào cũng bị báo chết câm. Nhà
         này đã dính đúng bẫy «chốt vướng lời chú của chính mình» năm
         lần; đây là lần thứ sáu, bắt được trong jsdom trước khi ghi. */
      var src = D.documentElement.innerHTML;
      var i0 = src.indexOf('==VA-TUKIEM');
      if (i0 >= 0) {
        var j0 = src.indexOf('<\/script>', i0);
        src = src.slice(0, i0) + (j0 > 0 ? src.slice(j0) : '');
      }
      var chet = [];
      CO_KHOI.forEach(function (k) {
        /* ⚠ PHẢI THẤY LỆNH GÁN, không phải thấy TÊN. Bản đầu chỉ dò
           tên cờ nên vướng một lời chú viết «bên này không có
           window.__doiMaLop» — và báo deck A2 chết câm khối đổi lớp
           trong khi khối ấy chưa từng tồn tại ở A2. Đây là lần thứ sáu
           nhà này vướng lời chú của chính mình. */
        var gan = new RegExp('(window|W)\\.' + k[0] + '\\s*=');
        if (!gan.test(src)) return;                 /* khối không có mặt */
        if (typeof W[k[0]] === 'undefined') chet.push(k[1]);
      });
      return { ten: 'Mọi khối trong file đều đã chạy',
        tt: chet.length ? 'xau' : 'ok',
        vi: chet.length ? ('KHÔNG CHẠY: ' + chet.join(' · ')
              + ' — khối có trong file nhưng không khởi động')
          : 'đủ cờ của các khối có mặt' };
    });
  }

  function pIdTrung() {
    return anToan('id trùng', function () {
      var dem = {}, trung = [];
      var kieu = {};   /* ==VA-TUKIEMSUA16-16-12== <style> trùng id mà nội dung giống hệt: cả hai đều áp, không khối nào chết — không tính */
      [].forEach.call(D.querySelectorAll('[id]'), function (x) {
        if (x.tagName === 'STYLE') { var nd = x.textContent || ''; if (kieu[x.id] === nd) return; kieu[x.id] = nd; }
        /* ==VA-TUKIEMGIA3-31-12== hình SVG chép y nguyên ở hai slide (A0 B15) vẫn vẽ đúng; nhãn A−/A+ đã được tìm trong từng slide (A1 RW Ch1 L3) */
        if (/^(clippath|lineargradient|radialgradient|filter|mask|pattern|symbol|marker)$/i.test(x.tagName)) { var nh = x.outerHTML || ''; if (kieu['#' + x.id] === nh) return; kieu['#' + x.id] = nh; }
        if (x.getAttribute('data-r') === 'fsr') return;
        if (x.tagName === 'STYLE' && x.closest('section.slide')) return;   /* ==VA-TUKIEMGIA3-31-12== kiểu riêng của từng slide (GIA 04): khối nào cũng áp */
        dem[x.id] = (dem[x.id] || 0) + 1;
      });
      Object.keys(dem).forEach(function (k) { if (dem[k] > 1) trung.push(k); });
      return { ten: 'Không id nào bị nhân đôi', tt: trung.length ? 'xau' : 'ok',
        vi: trung.length ? ('TRÙNG: ' + trung.slice(0, 6).join(', ')
              + ' — getElementById chỉ thấy cái đầu, khối kia chết câm')
          : Object.keys(dem).length + ' id, không cái nào trùng' };
    });
  }

  function pAnh() {
    return anToan('Ảnh', function () {
      var hong = [];
      [].forEach.call(D.images, function (im) {
        if (im.complete && im.naturalWidth === 0) {
          var sl = im.closest && im.closest('section.slide');
          hong.push(sl ? (sl.id || sl.getAttribute('data-sendno') || '?') : '?');
        }
      });
      if (!D.images.length) return { ten: 'Ảnh', tt: 'chua', vi: 'bài này không có ảnh' };
      return { ten: 'Ảnh dựng được hết', tt: hong.length ? 'xau' : 'ok',
        vi: hong.length ? (hong.length + '/' + D.images.length
              + ' ảnh trống — slide ' + hong.slice(0, 5).join(', '))
          : D.images.length + ' ảnh' };
    });
  }

  function pTieng() {
    return anToan('Tiếng', function () {
      var au = D.querySelectorAll('audio');
      var nut = D.querySelectorAll('[data-file]');
      if (!au.length && !nut.length)
        return { ten: 'Tiếng', tt: 'chua', vi: 'bài này không có tiếng' };
      var hong = 0, trong = 0;
      [].forEach.call(au, function (a) {
        var src = a.currentSrc || a.src || '';
        /* ⚠ THẺ TRỐNG KHI CHƯA AI BẤM LÀ BÌNH THƯỜNG, KHÔNG PHẢI LỖI.
           Nhà này dùng MỘT <audio id="au" preload="none"> chung cho cả
           trang; `au.src` chỉ được gán lúc em bấm nút loa:
               var _f = b.getAttribute('data-file');
               au.src = KHO_MP3[_f] || ('audio/' + _f);
           Để trống là cố ý — trang có 10.834 file mp3 trên R2, tải sẵn
           là không xong.
           ⚠⚠ 21/09: bản trước đếm mọi thẻ trống là lỗi, nên nó báo ✗
           trên MỌI trang của nhà, mọi lúc chưa ai bấm loa — kể cả bài
           thử và các bài chưa ai đụng. Thầy phải đọc một dòng đỏ vô
           nghĩa ở mỗi lần tự kiểm, và dòng đỏ thật lẫn vào đó.
           `networkState === 0` (NETWORK_EMPTY) nghĩa là chưa hề gán gì
           — đúng trạng thái chờ. Chỉ thẻ trống mà networkState KHÁC 0
           mới là đã thử tải và hụt. */
        if (!src) { if (a.networkState !== 0) trong++; return; }
        if (a.error || a.networkState === 3) hong++;
      });
      var thieuF = 0;
      [].forEach.call(nut, function (b) {
        if (!String(b.getAttribute('data-file') || '').trim()) thieuF++;
      });
      return { ten: 'Tiếng mở được', tt: (hong || trong || thieuF) ? 'xau' : 'ok',
        vi: nut.length + ' nút loa · ' + au.length + ' máy phát'
          + (thieuF ? (' · ' + thieuF + ' nút KHÔNG có tên file') : '')
          + (trong ? (' · ' + trong + ' máy phát hụt đường dẫn') : '')
          + (hong ? (' · ' + hong + ' máy phát tải hỏng') : '') };
    });
  }

  function pLoiChu() {
    return anToan('Nội dung trong lời chú', function () {
      var w = D.createTreeWalker(D.documentElement, 128 /* SHOW_COMMENT */);
      var sl = 0, cau = 0, c;
      while ((c = w.nextNode())) {
        var t = String(c.nodeValue || '');
        if (t.length < 60) continue;
        sl += (t.match(/<section[^>]*class="[^"]*slide/g) || []).length;
        cau += (t.match(/data-qn=/g) || []).length;
      }
      return { ten: 'Không nội dung nào chết trong lời chú',
        tt: (sl || cau) ? 'xau' : 'ok',
        vi: (sl || cau) ? (sl + ' slide · ' + cau + ' câu đang bị bọc lời chú'
              + ' — chúng biến mất khỏi buổi dạy mà không ai biết')
          : 'không có slide hay câu nào bị bọc' };
    });
  }

  function pTran() {
    return anToan('Slide vừa khung', function () {
      var sl = D.querySelector('section.slide.on');
      if (!sl) return { ten: 'Slide vừa khung', tt: 'chua', vi: 'không thấy slide nào đang mở' };
      var cao = sl.scrollHeight, khung = sl.clientHeight;
      var tran = cao > khung + 6;
      /* ==VA-TUKIEMGIA3-31-12== A2 LS Ch8 L1 slide 13 báo 1186/1078 mà trên màn không gì bị cắt: hỏi thêm có phần tử hiện nào thò dưới mép slide không */
      if (tran) { var day = sl.getBoundingClientRect().bottom, tl = sl.clientHeight ? sl.getBoundingClientRect().height / sl.clientHeight : 1;
        tran = [].some.call(sl.querySelectorAll('*'), function (e) { var r = e.getBoundingClientRect(); if (!r.height || !r.width || r.bottom + sl.scrollTop * tl <= day + 6) return false; if (e.closest('details:not([open])') && !e.closest('summary')) return false; var c = W.getComputedStyle(e); return c.visibility !== 'hidden' && +c.opacity > 0.05 && (/^(IMG|SVG|INPUT|TEXTAREA|SELECT|BUTTON|VIDEO|CANVAS)$/i.test(e.tagName) || [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); })); }); }
      return { ten: 'Slide đang mở vừa khung', tt: tran ? 'xau' : 'ok',
        vi: 'cao ' + cao + '/' + khung + (tran ? ' — CHỮ CUỐI BỊ CẮT khi chiếu' : '') };
    });
  }

  /* ==VA-TUKIEMCOCHU-26-09== · CỠ CHỮ NÚT ĐÁY + Ô QR (thầy 26/09, ảnh deck LS Ch1 L1: «sao cả cỡ chữ phần nút ở dưới lẫn QR đều
     nhỏ đi vậy» · «đưa cỡ chữ vào mục lỗi để soi trong nút soi»). Slide tự co giãn theo khung nên KHÔNG nhỏ đi khi trình duyệt
     thu nhỏ (Ctrl −) — còn nút đáy và ô QR cỡ px cố định thì nhỏ đi theo. Đo HAI thứ, đều là số thật:
       ① mức thu phóng của trình duyệt ≈ outerWidth / innerWidth (Chrome) — dưới 90% là đang thu nhỏ;
       ② cỡ chữ NHÌN THẤY của nút đáy (#ctrl) và ô QR = cỡ chữ tính ra × mức thu phóng — dưới 12px là khó đọc.
     Chưa thấy thanh đáy / ô QR thì «chưa», không đỏ oan. */
  function pCoChu() {
    return anToan('Cỡ chữ nút đáy + ô QR', function () {
      var tp = (W.outerWidth && W.innerWidth) ? W.outerWidth / W.innerWidth : 1;
      if (!(tp > 0.2 && tp < 5)) tp = 1;
      function nhoNhat(goc) {
        var min = 0;
        if (!goc) return 0;
        [].forEach.call(goc.querySelectorAll('button, a, span, div'), function (e) {
          if (!e.offsetWidth || !e.textContent || !e.textContent.trim() || e.children.length > 2) return;
          var fs = parseFloat(W.getComputedStyle(e).fontSize) || 0;
          if (fs && (!min || fs < min)) min = fs;
        });
        return min;
      }
      var thanh = D.getElementById('ctrl');
      var qr = null;
      [].forEach.call(D.querySelectorAll('body *'), function (e) {
        if (!qr && e.children.length < 6 && /Mã lớp\s*\d/.test(e.textContent || '') && W.getComputedStyle(e).position === 'fixed') qr = e;
      });
      if (!thanh && !qr) return { ten: 'Cỡ chữ nút đáy + ô QR', tt: 'chua', vi: 'trang này không có thanh nút đáy / ô QR' };
      var a = nhoNhat(thanh) * tp, b = nhoNhat(qr) * tp, xau = [];
      /* ==VA-TUKIEMZOOM-08-10== ngưỡng 0.97: ở 90% tỉ số ra ~0.91 vì outerWidth cộng viền cửa sổ (thầy 08/10: 11.7 = 13 × 0.9, không có câu Ctrl+0) */
      if (tp < 0.97) xau.push('trình duyệt đang THU NHỎ ~' + Math.round(tp * 100) + '% — bấm Ctrl+0 để về 100%');
      if (a && a < 12) xau.push('chữ nút đáy chỉ ~' + a.toFixed(1) + 'px' + (tp < 0.97 ? ' (ở 100% là ' + (a / tp).toFixed(0) + 'px)' : ''));
      if (b && b < 12) xau.push('chữ ô QR chỉ ~' + b.toFixed(1) + 'px' + (tp < 0.97 ? ' (ở 100% là ' + (b / tp).toFixed(0) + 'px)' : ''));
      return { ten: 'Cỡ chữ nút đáy + ô QR đọc được', tt: xau.length ? 'xau' : 'ok',
        vi: xau.length ? xau.join(' · ') : ('thu phóng ~' + Math.round(tp * 100) + '% · nút đáy ~' + (a ? a.toFixed(1) : '—')
          + 'px · ô QR ~' + (b ? b.toFixed(1) : '—') + 'px') };
    });
  }

  /* ==VA-TUKIEMPHAN-26-09== · HAI LỖI ĐIỂM ĐỘI thầy bắt 26/09 (A2 LS Ch1 L1): «bấm cập nhật điểm mà nó không cộng».
     ① pPhanKhop — hai bản đồ phần phải KHỚP: dải «Cập nhật điểm» gọi slide không có data-sendno là «S<vị trí>»; nếu
        __phanCua.banDo() không biết khoá ấy thì chốt xong cộng 0 (487 câu ở 68 deck, VA-PHANS-26-09).
     ② pGameTinh — slide game có nút «Cập nhật điểm» (__noiDiem) thì hàm tính bảng __a2Tinh PHẢI đọc điểm game đã chụp
        (diemChot); thiếu là bấm chụp xong bảng đặt lại đúng số cũ (48 deck, VA-NOIVAOTINH2-26-09). Đọc thân hàm ĐANG CHẠY. */
  function pPhanKhop() {
    return anToan('Bản đồ phần khớp dải Cập nhật điểm', function () {
      var C = W.__phanCua;
      if (!C || !C.banDo) return { ten: 'Bản đồ phần khớp dải Cập nhật điểm', tt: 'chua', vi: 'trang này không có dải chốt phần' };
      var bd = C.banDo(), ds = [].slice.call(D.querySelectorAll('section.slide')), lech = [], n = 0;
      ds.forEach(function (sc, i) {
        if (!sc.querySelector('[data-qn]')) return;
        var k = sc.getAttribute('data-sendno') || ('S' + (i + 1));
        [].forEach.call(sc.querySelectorAll('[data-qn]'), function (e) {
          n++; var q = e.getAttribute('data-qn');
          if (bd.quaPhan[q] !== k) lech.push('slide ' + (i + 1) + ' câu mã ' + q);
        });
      });
      return { ten: 'Bản đồ phần khớp dải Cập nhật điểm', tt: lech.length ? 'xau' : 'ok',
        vi: lech.length ? (lech.length + ' câu bấm cập nhật sẽ cộng 0: ' + lech.slice(0, 4).join(' · '))
                        : (n + ' ô câu · mọi slide có câu đều có phần') };
    });
  }
  function pGameTinh() {
    return anToan('Điểm game vào bảng khi bấm', function () {
      if (!W.__noiDiem) return { ten: 'Điểm game vào bảng khi bấm', tt: 'chua', vi: 'bài này không có game nối từ' };
      if (typeof W.__a2Tinh !== 'function') return { ten: 'Điểm game vào bảng khi bấm', tt: 'chua', vi: 'không thấy hàm tính bảng __a2Tinh' };
      var than = String(W.__a2Tinh);
      var co = /__noiDiem/.test(than) && /diemChot/.test(than);
      return { ten: 'Điểm game vào bảng khi bấm', tt: co ? 'ok' : 'xau',
        vi: co ? 'hàm tính bảng có đọc điểm game đã chụp'
               : 'hàm tính bảng KHÔNG đọc điểm game — bấm «Cập nhật điểm» ở slide game sẽ không cộng gì' };
    });
  }

  function pLoSom() {
    return anToan('Đáp án lộ sớm', function () {
      var da = !!(W.__daNop || D.querySelector('.scSend.done') || (D.body && D.body.classList.contains('ans')));   /* ==VA-TUKIEMGIA3-31-12== 🔑 đang bật là ý thầy */
      var ds = D.querySelectorAll('section.slide.on .gapkey, section.slide.on [data-ans-show]');
      if (!ds.length) return { ten: 'Đáp án lộ sớm', tt: 'chua',
        vi: 'slide này không có ô đáp án kiểu ấy' };
      var hien = 0;
      [].forEach.call(ds, function (x) { if (x.offsetParent !== null) hien++; });
      return { ten: 'Đáp án chưa lộ trước khi nộp',
        tt: (hien && !da) ? 'xau' : 'ok',
        vi: hien ? (hien + ' ô đáp án đang hiện' + (da ? ' (đã nộp — bình thường)'
              : ' MÀ CHƯA NỘP')) : 'không ô nào hiện' };
    });
  }

  /* ══ ĐỢT 3 (VA-TUKIEM7-20-09) ══════════════════════════════════════
     Thầy 20/09: *"xem giùm tôi xem nút soi lỗi này còn có lỗi nào đáng
     soi mà nó chưa soi không nhé? cho cả deck tổng quát lẫn phát âm."*

     Cách chọn: KHÔNG nghĩ ra danh sách. Đọc lại SO TAY DU AN.txt rồi
     lấy những họ lỗi ĐÃ trả giá thật, tái diễn nhiều lần, và chỉ lộ ra
     khi trang đang chạy. Mười phép dưới đây phủ tám họ như thế.

     ⚠ CẢ MƯỜI PHÉP ĐỀU CHỈ ĐỌC. Không bắn cú bấm giả, không gọi hàm
       chấm, không đặt localStorage. Họ lỗi «nút câm» (13 lần, nặng nhất
       sổ) cần bắn pointerdown/click thật mới đo được — mà bắn thì có
       thể mở menu, gửi bài, đổi trạng thái giữa buổi dạy. Nó để riêng
       cho một chế độ «đo sâu», không trộn vào nút này.

     ⚠ MỘT DÒNG ĐỎ SAI NGUY HƠN KHÔNG CÓ DÒNG NÀO (sổ 20/09: ba trong ba
       dòng đỏ đầu tiên thầy nhận được đều là báo động giả, và «lần sau
       thầy sẽ đọc lướt qua dòng đỏ THẬT»). Nên mỗi phép dưới đây, khi
       trang không có thứ nó soi, ghi «chưa đo được» — không ghi ✓ mà
       cũng không ghi ✗. */

  /* ① NEO CHỈ-CHỖ TRỎ VÀO CHỖ KHÔNG CÓ — ~11 mục sổ (VA-MOTF 499 file ·
     VA-NEOLEO · VA-KHOANGOAI · VA-ROCON). Em bấm số câu mà không có gì
     xanh lên, vì đích neo không tồn tại trong DOM. */
  function pNeoHut() {
    return anToan('Neo chỉ chỗ', function () {
      var ds = [].slice.call(D.querySelectorAll('[data-neo],[data-chi],[data-di]'));
      /* ==VA-TUKIEM10-23-09== phép này chỉ soi neo kiểu phần Skill
         (data-neo/chi/di). Dòng cũ «bài này không có neo chỉ chỗ» SAI với
         bài có neo câu nghe (data-loi) — neo ấy đo ở phép «Neo câu nghe». */
      if (!ds.length) return { ten: 'Neo chỉ chỗ phần Skill', tt: 'chua',
        vi: D.querySelector('[data-loi]')
          ? 'bài không có neo kiểu phần Skill (neo câu nghe đo ở dòng «Neo câu nghe»)'
          : 'bài này không có neo chỉ chỗ' };
      var hut = [];
      ds.forEach(function (x) {
        var k = x.getAttribute('data-neo') || x.getAttribute('data-chi')
             || x.getAttribute('data-di') || '';
        if (!k) return;
        var dich = null;
        /* ==VA-TUKIEMNEO-08-10== neo phần Skill viết «đoạn.câu» («2.3», «1.2,6.2,6.3» — motNeo trong deck tách theo dấu phẩy
           và dấu chấm). Bản trước tra cả chuỗi bằng id / [data-p="2.3"] nên 13/13 neo A2 RW Ch1 L1 báo «không có đích» — OAN
           (thầy 08/10; đo: mọi đoạn/câu đều có). Nay tách từng mảnh: đoạn [data-p=N] phải có, câu thứ M (.rs) trong đoạn phải có. */
        /* ==VA-TUKIEMNEO2-08-10== tra như motNeo: trong SLIDE của câu hỏi (deck có hai bài đọc cùng data-p="1" — Ch7 L2, Ch8 L2),
           và «tieu-de» = .rhead của slide (4 deck báo oan). */
        if (/^(\d+(\.\d+)?|tieu-de)(\s*,\s*(\d+(\.\d+)?|tieu-de))*$/.test(k)) {
          var du = true, sec = (x.closest && x.closest('section')) || D;
          if (!sec.querySelector('.rp[data-p], .rhead')) sec = D;
          k.split(',').forEach(function (m) {
            m = m.trim();
            if (m === 'tieu-de') { if (!sec.querySelector('.rhead')) du = false; return; }
            var p = m.split('.'), doan = sec.querySelector('.rtext .rp[data-p="' + p[0] + '"]') || sec.querySelector('.rp[data-p="' + p[0] + '"], [data-p="' + p[0] + '"]');
            if (!doan) { du = false; return; }
            if (p.length > 1 && !doan.querySelectorAll('.rs')[parseInt(p[1], 10) - 1]) du = false;
          });
          if (!du) hut.push(k);
          return;
        }
        try {
          dich = /^[#.\[]/.test(k) ? D.querySelector(k)
               : (D.getElementById(k) || D.querySelector('[data-p="' + k + '"]'));
        } catch (_) { dich = null; }
        if (!dich) hut.push(k);
      });
      return { ten: 'Mọi neo chỉ chỗ đều có đích', tt: hut.length ? 'xau' : 'ok',
        vi: hut.length ? (hut.length + '/' + ds.length + ' neo trỏ vào chỗ không có: '
              + hut.slice(0, 6).join(' · ')) : ds.length + ' neo đều tìm thấy đích' };
    });
  }

  /* ② KHOÁ HÀNG LỒNG NHAU — cùng bẫy đã cắn BA chỗ (VA-MOTF 19/09: sáu
     hàng T/F mang data-qn 111…116 nằm trong .qitem[data-qn=11…16]; cổng
     lấy khoá GẦN NHẤT nên số câu không bao giờ xanh). */
  function pQnLong() {
    return anToan('Mã câu lồng nhau', function () {
      var ds = [].slice.call(D.querySelectorAll('[data-qn]'));
      if (!ds.length) return { ten: 'Mã câu lồng nhau', tt: 'chua',
        vi: 'trang này không dùng data-qn' };
      var long = [];
      ds.forEach(function (x) {
        var cha = x.parentNode && x.parentNode.closest
                ? x.parentNode.closest('[data-qn]') : null;
        if (cha) long.push(cha.getAttribute('data-qn') + '→'
                         + x.getAttribute('data-qn'));
      });
      return { ten: 'Không hàng nào mang hai mã câu lồng nhau',
        tt: long.length ? 'xau' : 'ok',
        vi: long.length ? (long.length + ' chỗ lồng — cổng lấy mã gần nhất nên '
              + 'số câu sẽ không xanh: ' + long.slice(0, 6).join(' · '))
          : ds.length + ' hàng, không chỗ nào lồng' };
    });
  }

  /* ③ CHẤM SAI VÌ SO CHUỖI LỆCH DẠNG — ~8 mục (VA-DAPEMOJI 13/09: ô lật
     ra «aisle 🛒», dải ghi 0% đúng; VA-TIMOEMOJI 24/08 cùng bệnh bên em
     20 ngày trước). Đo: đáp án đã KHAI (data-tu/data-ans) có khớp đúng
     từng ký tự với chữ ĐANG HIỆN trong ô không. */
  function pDapDang() {
    return anToan('Dạng đáp án', function () {
      var ds = [].slice.call(D.querySelectorAll('[data-tu],[data-ans]')).filter(function (x) { return !(x.closest && x.closest('svg') && !x.closest('[data-qn]')); });   /* ==VA-TUKIEMGIA-29-12== hình bấm được, không chấm */
      if (!ds.length) return { ten: 'Dạng đáp án', tt: 'chua',
        vi: 'slide này không có ô đáp án khai sẵn' };
      var lech = [];
      ds.forEach(function (x) {
        var khai = x.getAttribute('data-tu') || x.getAttribute('data-ans') || '';
        var hien = String(x.textContent || '').trim();
        if (!khai || !hien) return;
        if (khai.trim() === hien) return;                 /* khớp hẳn */
        /* bỏ emoji + gộp khoảng trắng rồi so lại: khác nhau ở ĐÚNG mấy
           thứ ấy mới là bẫy; khác hẳn nghĩa là ô đang hiện chữ khác. */
        var gon = function (t) {
          return t.replace(/[←-⯿️‍]/g, '')
                  .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')
                  .replace(/\s+/g, ' ').trim().toLowerCase();
        };
        if (gon(khai) === gon(hien) && khai.trim() !== hien) {
          lech.push(khai + ' ≠ ' + hien);
        }
      });
      return { ten: 'Đáp án khai khớp chữ đang hiện',
        tt: lech.length ? 'xau' : 'ok',
        vi: lech.length ? (lech.length + ' ô lệch emoji/khoảng trắng — máy sẽ '
              + 'chấm sai em: ' + lech.slice(0, 5).join(' · '))
          : ds.length + ' ô khớp' };
    });
  }

  /* ④ HAI NƠI TÍNH ĐIỂM — ~9 mục (06/08 «ô ghi +16 mà bảng ghi 11» ·
     VA-THUOCDIEM 16/09 cộng chồng · VA-MOCNOP ba số trên một slide).
     Chỉ đọc: gọi CỬA đọc điểm (không ghi) rồi so hai bên. */
  function pDiemLech() {
    return anToan('Điểm hai đội', function () {
      if (typeof W.__diemDoi !== 'function')
        return { ten: 'Điểm hai đội', tt: 'chua',
          vi: 'trang này không có cửa đọc điểm' };
      var a = null;
      try { a = W.__diemDoi(); } catch (e) {
        return { ten: 'Điểm hai đội', tt: 'chua', vi: 'cửa điểm lỗi: ' + e.message };
      }
      var so = function (v) {
        if (v == null) return null;
        if (typeof v === 'number') return v;
        return [v.a, v.b, v.lions, v.tigers, v[0], v[1]]
                 .filter(function (x) { return typeof x === 'number'; }).join('-');
      };
      var man = [];
      [].forEach.call(D.querySelectorAll('[data-diem-doi],#diemDoi,.diemDoi'),
        function (e) { var t = (e.textContent || '').match(/\d+/g);
                       if (t) man.push(t.join('-')); });
      var rieng = {}; man.forEach(function (x) { rieng[x] = 1; });
      var ds = Object.keys(rieng);
      if (!man.length) return { ten: 'Điểm hai đội đọc được', tt: 'ok',
        vi: 'cửa điểm trả ' + so(a) + ' · không có ô điểm nào đang hiện để đối chiếu' };
      return { ten: 'Điểm trên màn khớp cửa điểm', tt: ds.length > 1 ? 'xau' : 'ok',
        vi: ds.length > 1 ? ('màn đang hiện ' + ds.length + ' con số khác nhau: '
              + ds.join(' · ') + ' (cửa: ' + so(a) + ')')
          : ('màn và cửa cùng ' + ds[0]) };
    });
  }

  /* ⑤ MỐC BUỔI SỐNG Ở ĐÂU — ~8 mục (VA-MOCBUOI 13/09 «cả lớp đã nộp mà
     slide báo chưa» vì mốc nằm trong sessionStorage, F5 là mất; VA-MOCNOP
     15/09 `var MOC = Date.now()` lấy lúc NẠP TRANG làm lằn ranh). */
  function pMocBuoi() {
    return anToan('Mốc buổi', function () {
      var doc = function (kho, k) {
        try { return W[kho] && W[kho].getItem(k); } catch (_) { return null; }
      };
      var ten = ['moc-buoi', 'mocBuoi', 'buoi-moc', 'tq-moc'];
      var thay = null, ngan = null;
      ten.forEach(function (k) {
        if (thay) return;
        var a = doc('localStorage', k), b = doc('sessionStorage', k);
        if (a) { thay = a; ngan = 'localStorage'; }
        else if (b) { thay = b; ngan = 'sessionStorage'; }
      });
      if (!thay) return { ten: 'Mốc buổi', tt: 'chua',
        vi: 'chưa mở buổi nào trên máy này' };
      var t = Number(thay) || Date.parse(thay);
      var gio = isFinite(t) ? new Date(t).toLocaleTimeString('vi-VN') : String(thay);
      var tuoi = isFinite(t) ? Math.round((Date.now() - t) / 60000) : null;
      /* ⚠ sessionStorage CHẾT THEO TAB: F5 hay mở tab khác là mốc nhảy
         về «bây giờ», và trăm bài nộp trước đó rơi hết ra ngoài. */
      return { ten: 'Mốc buổi sống qua được F5',
        tt: ngan === 'sessionStorage' ? 'xau' : 'ok',
        vi: gio + (tuoi === null ? '' : ' (' + tuoi + ' phút trước)')
          + ' · đọc từ ' + ngan
          + (ngan === 'sessionStorage'
             ? ' — F5 hoặc mở tab khác là mốc nhảy về bây giờ, cả lớp thành «chưa nộp»'
             : '') };
    });
  }

  /* ⑥ CHỮ ĐÈ NHAU / BỊ XÉN — ~8 mục (13/09: 115/128 bài, 317/981 thẻ bị
     đè ở khổ 360px; VA-TICKDECHU 16/09 213 file, thầy phải báo HAI lượt).
     Chạy trên máy thật nên đo đúng font thật — hộp cát không làm được. */
  function pDeNhau() {
    return anToan('Chữ đè nhau', function () {
      var sl = D.querySelector('section.slide.on') || D.body;
      var ds = [].slice.call(sl.querySelectorAll('*')).filter(function (e) {
        if (!e.offsetParent && e !== D.body) return false;
        if (e.closest && e.closest('details:not([open])') && !e.closest('summary')) return false;   /* ==VA-TUKIEMGIA2-31-12== khung đang đóng */
        if (e.children.length) return false;              /* chỉ ô chữ lá */
        return String(e.textContent || '').trim().length > 1;
      }).slice(0, 400);
      if (!ds.length) return { ten: 'Chữ đè nhau', tt: 'chua',
        vi: 'slide này không có ô chữ nào đang hiện' };
      var xen = [], de = [];
      ds.forEach(function (e) {
        /* ⚠ NGƯỠNG 1,60 — sổ đã chốt từ ảnh chụp thật 13/09. Thấp hơn là
           đếm cả những ô cắt chữ có chủ ý. */
        if (e.scrollWidth > e.clientWidth * 1.6 && e.clientWidth > 20)
          xen.push(String(e.textContent).trim().slice(0, 18));
      });
      /* ⚠ ĐO TỪNG DÒNG, ĐỪNG ĐO HỘP BAO. Một thẻ inline trải ba dòng có
         `getBoundingClientRect()` là hộp BAO TRÙM cả ba — đo 20/09 trên
         trang thật: `<b>two vowels glued together</b>` [0,23,221,47] và
         `<span>· 🔊 Click any sound…</span>` [0,23,297,96] nằm cạnh nhau
         trong cùng một <p>, mà hai hộp bao phủ nhau ĐÚNG 100%. Đó là
         dòng đỏ cuối cùng thầy còn nhận lúc 18:38, và luật «giao ≥ 30%»
         không cứu được vì tỉ lệ đã là 1,00.
         `getClientRects()` trả hộp CỦA TỪNG DÒNG: chữ xếp cạnh nhau thì
         các hộp ấy không giao, còn chữ đè thật (thẻ absolute chồng lên)
         thì vẫn giao. */
      function hop(e) {
        var r = e.getClientRects ? e.getClientRects() : null;
        /* ==VA-TUKIEMGIA3-31-12== khối không có nền: lấy khung của chữ */
        try { var kn = W.getComputedStyle(e).backgroundColor; if (D.createRange && (!kn || kn === 'transparent' || /, ?0\)$/.test(kn))) { var rg = D.createRange(); rg.selectNodeContents(e); var rc = rg.getClientRects && rg.getClientRects(); if (rc && rc.length) r = rc; } } catch (_) {}
        var ra = [];
        if (r && r.length) {
          for (var t = 0; t < r.length && t < 8; t++) ra.push(r[t]);
        } else { ra.push(e.getBoundingClientRect()); }
        return ra;
      }
      for (var i = 0; i < ds.length && de.length < 6; i++) {
        var ha = hop(ds[i]);
        for (var j = i + 1; j < ds.length; j++) {
          if (ds[i].parentNode !== ds[j].parentNode) continue;
          var hb = hop(ds[j]), cham = false;
          for (var x = 0; x < ha.length && !cham; x++) {
            var a = ha[x];
            if (a.width < 4 || a.height < 4) continue;
            for (var y = 0; y < hb.length; y++) {
              var b = hb[y];
              if (b.width < 4 || b.height < 4) continue;
              var giaoX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
              var giaoY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
              var nho = Math.min(a.width * a.height, b.width * b.height);
              if (giaoX > 6 && giaoY > 6 && giaoX * giaoY >= nho * 0.3) {
                cham = true; break;
              }
            }
          }
          if (cham) {
            de.push(String(ds[i].textContent).trim().slice(0, 12) + ' ⟷ '
                  + String(ds[j].textContent).trim().slice(0, 12));
            break;
          }
        }
      }
      var xauQ = xen.length || de.length;
      return { ten: 'Chữ không đè nhau, không bị xén', tt: xauQ ? 'xau' : 'ok',
        vi: xauQ ? ((de.length ? de.length + ' cặp chữ đè nhau: '
                + de.slice(0, 3).join(' · ') + '. ' : '')
              + (xen.length ? xen.length + ' ô bị xén mất chữ: '
                + xen.slice(0, 3).join(' · ') : ''))
          : ds.length + ' ô chữ, không ô nào đè hay xén (khổ màn '
            + W.innerWidth + 'px)' };
    });
  }

  /* ⑦ NHÌN BẰNG MẮT, ba thứ rẻ đo cùng lúc: cỡ chữ ô chọn (VA-MENUCHU —
     lần thứ BA), tương phản (31/08 «tương phản vẫn lỗi»), trang kéo ngang
     (VA-KEONGANG 13/09). */
  /* ==VA-TUKIEMGIA2-31-12== số câu đè lên ô chọn: 30/12 A2 LS Ch2 L2 slide 10, hiện «✅ x% · y/z» thì số câu trôi sang nút B. Đo ở slide đang mở */
  function pSoDeNut() {
    return anToan('Số câu không đè lên nút chọn', function () {
      var s = D.querySelector('section.slide.on'), Q = s ? [].filter.call(s.querySelectorAll('.qno'), function (e) { return e.offsetParent; }) : [], N = s ? [].filter.call(s.querySelectorAll('.qopt,.tfbtn'), function (e) { return e.offsetParent; }) : [], xau = [];
      if (!Q.length || !N.length) return { ten: 'Số câu không đè lên nút chọn', tt: 'chua', vi: 'slide này không có câu chọn đáp án' };
      Q.forEach(function (q) { var a = q.getBoundingClientRect(); if (a.width < 4) return; if (N.some(function (n) { if (n.contains(q)) return false; var b = n.getBoundingClientRect(); return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4; })) xau.push(String(q.textContent).trim()); });
      return { ten: 'Số câu không đè lên nút chọn', tt: xau.length ? 'xau' : 'ok', vi: xau.length ? 'số câu ' + xau.slice(0, 6).join(', ') + ' nằm đè lên ô chọn' : Q.length + ' số câu, không số nào đè lên ô chọn' };
    });
  }

  function pMatNhin() {
    return anToan('Nhìn bằng mắt', function () {
      var xau = [];
      /* ⚠ CHỈ SOI Ô CHỌN CỦA BÀI. Luật «chữ ô chọn phải to» thầy chốt
         cho ô chọn từ TRÊN SLIDE (em nhìn từ xa), không phải ô chọn lớp
         / mốc buổi trên thanh công cụ của thầy — 17:49 deck Phát Âm báo
         sáu dòng «ô chọn chữ 16px», cả sáu đều là ô trên thanh. */
      var sanKhau = D.querySelector('section.slide.on') || D.getElementById('deck');
      var sel = sanKhau ? [].slice.call(sanKhau.querySelectorAll('select'))
        .filter(function (e) { return e.offsetParent !== null; }) : [];
      sel.forEach(function (e) {
        var c = parseFloat(W.getComputedStyle(e).fontSize) || 0;
        if (c && c < 17) xau.push('ô chọn chữ ' + Math.round(c) + 'px');
      });
      if (D.documentElement.scrollWidth > W.innerWidth + 4)
        xau.push('trang kéo ngang được ('
          + D.documentElement.scrollWidth + ' > ' + W.innerWidth + 'px)');
      /* tương phản: chỉ đo ô chữ to đang hiện, và chỉ kêu khi dưới 3.0 —
         ngưỡng AA cho chữ lớn. Kêu ở 4.5 thì slide nào cũng đỏ. */
      var mau = function (t) {
        var m = String(t).match(/\d+/g);
        return m && m.length >= 3 ? [+m[0], +m[1], +m[2]] : null;
      };
      var sang = function (c) {
        return c.map(function (v) { v /= 255;
          return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
      };
      /* ⚠ NỀN MỜ KHÔNG PHẢI NỀN. `rgba(34,193,182,0.05)` chỉ là một lớp
         phủ 5% — lấy ba số đầu của nó là coi như nền ĐẶC màu xanh, và
         khi chữ cũng màu ấy thì tỉ số ra đúng 1.00. Đó là cách 38/120 ô
         chữ của deck bị báo «tương phản dưới 3.0» lúc 17:49 trong khi
         mắt nhìn rõ. Nền có alpha < 0.5 thì bỏ qua, đi tiếp lên cha. */
      var nen = function (e) {
        for (var x = e; x && x !== D.documentElement; x = x.parentNode) {
          var t = W.getComputedStyle(x).backgroundColor;
          var c = mau(t);
          var a = String(t).match(/([\d.]+)\s*\)$/);
          var al = (String(t).indexOf('rgba') === 0 && a) ? parseFloat(a[1]) : 1;
          if (c && al >= 0.5) return c;
        }
        return [12, 24, 34];
      };
      var to = [].slice.call((D.querySelector('section.slide.on') || D.body)
        .querySelectorAll('*')).filter(function (e) {
          return !e.children.length && e.offsetParent
            && String(e.textContent || '').trim().length > 3
            && (parseFloat(W.getComputedStyle(e).fontSize) || 0) >= 20;
        }).slice(0, 120);
      var mo = 0;
      to.forEach(function (e) {
        var c = mau(W.getComputedStyle(e).color);
        if (!c) return;
        var l1 = sang(c), l2 = sang(nen(e));
        var ti = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        if (ti < 3) mo++;
      });
      if (mo) xau.push(mo + '/' + to.length + ' ô chữ to tương phản dưới 3.0');
      if (!sel.length && !to.length)
        return { ten: 'Nhìn bằng mắt', tt: 'chua', vi: 'slide này không có gì để đo' };
      return { ten: 'Cỡ chữ · tương phản · không kéo ngang',
        tt: xau.length ? 'xau' : 'ok',
        vi: xau.length ? xau.join(' · ')
          : (sel.length + ' ô chọn · ' + to.length + ' ô chữ to — đều đạt') };
    });
  }

  /* ⑧ MÁY NGHÈO — VA-NUTSONG 19/09: khối thu âm dùng MediaRecorder,
     máy thầy có đủ nên mọi bài kiểm xanh, còn máy phụ huynh (Safari cũ,
     WebView Zalo, file://, chưa cấp micro) thì nút nộp chết câm. Sổ gọi
     đây là «kiểu hỏng không bài kiểm nào của nhà bắt được». */
  function pMayNgheo() {
    return anToan('Máy đang mở', function () {
      var src = sach(D.documentElement.innerHTML);
      var can = [['MediaRecorder', 'thu âm'], ['getUserMedia', 'xin micro'],
                 ['AudioContext', 'trộn tiếng'], ['navigator.clipboard', 'chép link'],
                 ['speechSynthesis', 'giọng máy']];
      var thieu = [];
      can.forEach(function (x) {
        if (src.indexOf(x[0]) < 0) return;                /* trang không dùng */
        var co = x[0] === 'getUserMedia'
          ? !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
          : x[0] === 'navigator.clipboard' ? !!navigator.clipboard
          : !!(W[x[0]] || W['webkit' + x[0]]);
        if (!co) thieu.push(x[0] + ' (' + x[1] + ')');
      });
      var giao = location.protocol;
      if (!W.isSecureContext && src.indexOf('getUserMedia') >= 0)
        thieu.push('không phải secure context (' + giao + ') nên micro sẽ bị chặn');
      return { ten: 'Máy này chạy đủ thứ trang cần',
        tt: thieu.length ? 'xau' : 'ok',
        vi: (thieu.length ? 'THIẾU: ' + thieu.join(' · ') + '. ' : '')
          + giao + ' · màn ' + W.innerWidth + 'px · '
          + (W.isSecureContext ? 'secure' : 'không secure') };
    });
  }

  /* ⑨ TIẾNG: nhãn chữ ≠ từ máy đọc, và đường tiếng không phá cache.
     · 20/09 bài ɔɪ/aʊ: bản vá đổi data-text mà nhãn trên slide vẫn chữ
       cũ → bấm nghe một đằng, đọc một nẻo (sai vùng escape).
     · VA-TIENGMOI 16/09: sinh tiếng mới, tải R2, đưa web lên đủ cả, máy
       em vẫn phát bản sáng nay vì đường tiếng là URL trần. */
  function pTiengChu() {
    return anToan('Tiếng bản cũ', function () {
      /* ⚠ PHẦN SO «NHÃN TRÊN MÀN ↔ TỪ MÁY ĐỌC» ĐÃ BỊ BỎ — 20/09.
         Nó sinh ra để bắt đúng lỗi sáng nay (đổi data-text mà nhãn vẫn
         chữ cũ). Thầy bấm thử lúc 17:49: 34 dòng đỏ, tất cả đều sai.
         Bốn lượt siết luật, mỗi lượt đo trên trang thật:
           cha của nút = cả SƠ ĐỒ nguyên âm      → 34 báo giả
           anh em liền kề                         → thước CHẾT (0 nút
                                                    được xét, bẻ không cắn)
           tập hợp nhãn lớn ↔ tập data-text       → 74 báo giả (tiêu đề
                                                    tiếng Việt lọc dấu)
           nhãn lớn + nút trong cùng thẻ          → còn 23 báo giả
         Lượt cuối lộ ra điều quyết định: NHIỀU CHỖ NHÃN KHÁC TỪ MÁY ĐỌC
         LÀ CỐ Ý — bài tập mồi nhử ghi «fowl» mà nút đọc «foil», thẻ cặp
         hai từ chỉ bọc một nút. Không có luật DOM nào tách được «cố ý»
         khỏi «sai» ở đây.
         → Bỏ. Lỗi ấy thuộc loại phải bắt bằng BẢN VÁ (script đổi chữ
           đồng thời với data-text, có chốt đếm), không phải bằng thước
           chạy trên mọi deck. Một dòng đỏ sai làm thầy đi tìm cái không
           hỏng, và lần sau đọc lướt qua dòng đỏ THẬT. */
      var mp3 = [].slice.call(D.querySelectorAll('audio[src],source[src]'))
        .map(function (e) { return e.getAttribute('src') || ''; })
        .filter(function (u) { return /\.mp3/.test(u); });
      /* ==VA-TUKIEM10-23-09== deck phát tiếng qua nút [data-file], không
         qua <audio src> — dòng cũ «không có file tiếng» SAI với deck ấy. */
      if (!mp3.length) return { ten: 'Tiếng bản cũ', tt: 'chua',
        vi: D.querySelector('[data-file]')
          ? 'tiếng phát qua nút bấm (data-file), không gắn sẵn trong thẻ '
            + '<audio> — phép này chỉ đo được kiểu gắn sẵn'
          : 'bài này không có file tiếng gắn sẵn' };
      /* VA-TIENGMOI 16/09: thầy sinh tiếng mới, tải R2, đưa web lên đủ
         cả — máy em vẫn phát bản sáng nay, vì đường tiếng là URL trần. */
      var tran = mp3.filter(function (u) { return u.indexOf('?') < 0; });
      return { ten: 'Tiếng không kẹt bản cũ trên máy em',
        tt: tran.length ? 'xau' : 'ok',
        vi: tran.length ? (tran.length + '/' + mp3.length + ' đường tiếng '
              + 'không có phá cache — sinh tiếng mới máy em vẫn nghe bản cũ')
          : mp3.length + ' đường tiếng đều có dấu bản' };
    });
  }

  /* ⑩ CHỮ TRÊN MÀN NÓI SAI SỰ THẬT — ~8 mục, sống lâu nhất (VA-DOITUDONG
     20/09: slide ghi «Lions — tên bắt đầu A → M» trong khi đội đọc cột
     `team` thật, nói dối suốt SÁU TUẦN; VA-BUOITHU: buổi thử mà slide ghi
     «buổi học thật»; VA-TBTQ: trang của em A2 ghi «dành cho khoá Phát Âm»).
     Không đo được nghĩa — đo MÂU THUẪN giữa chữ và trạng thái. */
  function pNoiThat() {
    return anToan('Chữ đúng sự thật', function () {
      /* ⚠ innerText KHÔNG CÓ ở jsdom và vài WebView cũ (Zalo, Safari
         đời cũ) — máy phụ huynh đúng là chỗ hay thiếu nó. Thiếu mà
         không lùi thì phép này im lặng luôn trên đúng những máy cần
         soi nhất. */
      var chu = String(D.body.innerText || D.body.textContent || '');
      var src = sach(D.documentElement.innerHTML);
      var lop = '';
      try { lop = W.localStorage.getItem('stu:class') || ''; } catch (_) {}
      var xau = [];
      /* ==VA-TUKIEMGIA3-31-12== A0 B01 dạy «Viết hoa chữ cái đầu của tên người»: chỉ tính khi cùng câu có chữ đội */
      if (/(A\s*→\s*M|(đội|team)[^.\n]{0,60}(ch[ữu] c[áa]i đ[ầa]u|t[êe]n b[ắa]t đ[ầa]u)|(ch[ữu] c[áa]i đ[ầa]u|t[êe]n b[ắa]t đ[ầa]u)[^.\n]{0,60}(đội|team))/i.test(chu)
          && /team/.test(src))
        xau.push('slide nói chia đội theo tên, mà mã đọc cột team thật');
      if (/kho[áa] Ph[áa]t [ÂA]m/i.test(chu) && /^A[12]-/.test(lop))
        xau.push('chữ ghi khoá Phát Âm, mà lớp đang là ' + lop);
      if (/(Tổng Quát|A2|A1)/.test(chu) && /^PA-/.test(lop))
        xau.push('chữ ghi khoá Tổng Quát, mà lớp đang là ' + lop);
      if (/bu[ổo]i h[ọo]c th[ậa]t/i.test(chu)
          && /(thu|THU|h[ọo]c th[ửu])/.test(location.pathname))
        xau.push('đây là bản học thử mà chữ ghi «buổi học thật»');
      return { ten: 'Chữ trên màn không nói sai sự thật',
        tt: xau.length ? 'xau' : 'ok',
        vi: xau.length ? xau.join(' · ')
          : 'không thấy chỗ nào chữ mâu thuẫn với dữ liệu' };
    });
  }

  /* ⑪ SLIDE NẰM NGOÀI SÂN KHẤU — VA-HAISLIDE 19/09: hai slide cuối nằm
     SAU thẻ đóng body; trình duyệt vẫn dựng, engine chỉ đếm trong #deck
     nên thầy chiếu không ra. «Thầy đếm 19, tôi đếm 17, hai số đều đúng.» */
  function pSlideNgoai() {
    return anToan('Slide ngoài sân khấu', function () {
      var deck = D.getElementById('deck') || D.querySelector('.deck');
      var het = D.querySelectorAll('section[data-label]');
      if (!deck || !het.length) return { ten: 'Slide ngoài sân khấu', tt: 'chua',
        vi: 'trang này không dựng theo sân khấu slide' };
      var ngoai = [].slice.call(het).filter(function (s) { return !deck.contains(s); });
      return { ten: 'Mọi slide đều nằm trong sân khấu',
        tt: ngoai.length ? 'xau' : 'ok',
        vi: ngoai.length ? (ngoai.length + '/' + het.length
              + ' slide nằm ngoài #deck nên chiếu không ra: '
              + ngoai.slice(0, 3).map(function (s) {
                  return s.getAttribute('data-label'); }).join(' · '))
          : het.length + ' slide đều trong sân khấu' };
    });
  }

  /* ⑫ SỔ TRÊN MÁY ĐANG GIỮ GÌ — ~5 mục (29/07 đổi lớp mà điểm game vẫn
     số cũ · máy em vẫn đội cũ sau khi cân · «đã cộng» nhớ theo TAB còn
     bảng scores nhớ theo MÁY · chạm-giữ nhớ 6 tiếng · 19/09 ô lọc bài
     nộp còn luật buổi trước nên bảng điểm hiện 0). Cái tiện «máy nhớ hộ»
     chính là cái đẻ ra cả họ lỗi này: thầy đổi một thứ, máy vẫn trả lời
     bằng buổi hôm qua, và không chỗ nào trên màn nói ra điều đó.
     ⚠ CHỈ ĐỌC. Liệt kê, không xoá — xoá hộ giữa buổi dạy thì cái thước
       này thành cái búa. */
  function pSoMay() {
    return anToan('Sổ trên máy', function () {
      function doc(kho) {
        var ra = [];
        try { for (var i = 0; i < kho.length; i++) ra.push(kho.key(i)); }
        catch (_) { return null; }
        return ra;
      }
      var L = doc(W.localStorage), S2 = doc(W.sessionStorage);
      if (!L && !S2) return { ten: 'Sổ trên máy', tt: 'chua',
        vi: 'trình duyệt không cho đọc sổ (cửa sổ ẩn danh, hay file:// bị chặn)' };
      L = L || []; S2 = S2 || [];
      var xau = [], nhac = [];
      /* ⓐ cửa sổ lọc của bảng điểm — thủ phạm 19/09 «vẫn không thấy điểm
         đâu hết». Mặc định từ 21/09 là 'mark' (từ lúc bấm ⏱ Bắt đầu
         buổi); khác đi tức là đang lọc theo luật khác mà không ai nhắc. */
      try {
        var c = JSON.parse(W.sessionStorage.getItem('bangdiem:cfg') || 'null');
        if (c && c.cua && c.cua !== 'mark') {
          var ten = ({ '0': 'tất cả các buổi', 'today': 'cả ngày hôm nay',
                       'het': 'cả ngày hôm nay' })[c.cua]
                    || (c.cua + ' phút gần đây');
          xau.push('bảng điểm đang lọc «' + ten + '» chứ không phải từ lúc '
                   + 'bấm ⏱ Bắt đầu buổi');
        }
      } catch (_) {}
      /* ⓑ đỉnh chốt buổi trước: điểm đội sẽ KHÔNG tụt xuống dưới nó
         (thầy chốt 31/07 — bạn mới vào lớp không được làm cả đội tụt).
         Đúng, nhưng sang buổi mới thì đỉnh cũ là một cái sàn vô hình. */
      function dem(ds) {
        /* VA-BAMVE0-25-09 · deck Tổng Quát giữ đỉnh ở tq:chot: — trước chỉ đếm lt:chot: (Phát Âm) */
        return ds.filter(function (k) { return k.indexOf('lt:chot:') === 0
                                            || k.indexOf('tq:chot:') === 0; }).length;
      }
      var dinh = dem(L) + dem(S2);
      if (dinh) nhac.push(dinh + ' đỉnh chốt còn trong sổ — điểm đội sẽ không '
                          + 'tụt xuống dưới mức đã đạt');
      /* ==VA-BAMVE0-25-09== ⓓ BẢNG ĐỘI CÒN ĐIỂM TỪ TRƯỚC LÚC BẤM ▶.
         Thầy 25/09: bấm ▶ mà bảng vẫn 0−4, và 🩺 im. Đỏ khi dọn ĐÃ LẼ RA
         xảy ra mà không xảy ra: có mốc ▶ (hơn 5 giây) · bảng ≠ 0−0 · sổ
         buổi tq:daiBuoi không mang đúng mốc ấy. Điểm ± tay bấm SAU ▶
         thì sổ đã mang mốc — không đỏ. */
      try {
        var mb = ((D.body && D.body.getAttribute('data-lesson')) || '').trim();
        var mk = +W.sessionStorage.getItem('live:mark:' + mb) || 0;
        var dd = (typeof W.__diemDoi === 'function') ? W.__diemDoi() : null;
        var sb = W.localStorage.getItem('tq:daiBuoi:' + mb);
        if (mb && mk && dd && ((+dd[0] || 0) || (+dd[1] || 0)) && Date.now() - mk > 5000
            && (sb == null || (+(String(sb).split('|')[2] || 0) || 0) !== mk))
          xau.push('bảng đội còn ' + dd[0] + '−' + dd[1] + ' từ TRƯỚC lúc bấm ▶ Bắt đầu buổi'
                   + ' (bảng không tự về 0)');
      } catch (_) {}
      /* ⓒ mã lớp · đội máy đang nhớ — in ra để thầy đối chiếu bằng mắt,
         vì máy không biết lớp nào mới là lớp thầy định dạy. */
      var giu = [];
      ['stu:class', 'stu:team', 'lvs:lop', 'deck:lop', 'qll:lop'].forEach(function (k) {
        var v = null;
        try { v = W.localStorage.getItem(k); } catch (_) {}
        if (v) giu.push(k + '=' + String(v).slice(0, 24));
      });
      return { ten: xau.length ? 'Sổ trên máy đang lái kết quả'
                               : 'Sổ trên máy không lái kết quả',
        tt: xau.length ? 'xau' : 'ok',
        vi: (xau.length ? (xau.join(' · ') + ' · ') : '')
          + L.length + ' khoá nhớ lâu · ' + S2.length + ' khoá nhớ theo tab'
          + (giu.length ? (' · ' + giu.join(' · ')) : '')
          + (nhac.length ? (' · ' + nhac.join(' · ')) : '') };
    });
  }

  /* ⑬ DẢI GAME ↔ BẢNG ĐIỂM — sáng 21/09 thầy báo BỐN lượt («+8 mà điểm
     hiển thị 1» · «vẫn +6» · «2/2 vẫn cộng 0 điểm đội» · «vẫn ghi là
     +4») trong khi bảng 🩺 xanh suốt.
     ==VA-SOIDAPAN-04-10== ĐỔI PHÉP ĐO. Bản 21/09 so __bdThemGame với
     __lvsThemGame rồi tô đỏ khi lệch. Từ VA-DAIHOIBANG-21-09 (dải) và
     VA-QGDECK-04-10 (số chạy sau khi bấm 🏆) cả hai chỗ đều hỏi
     __bdThemGame TRƯỚC, __lvsThemGame chỉ là đường lùi — mà hai cửa ấy
     KHÁC NHAU theo thiết kế (máy đang mở ≠ hồ sơ lớp). So chúng thì đỏ
     mỗi khi lớp có hồ sơ vắng: dòng đỏ sai. Nay đo đúng CÁI THẦY NHÌN:
     câu game đã bấm 🏆 (nút «✅ Đã cập nhật điểm»), số trên dải «🦁 +N»
     phải bằng số __bdThemGame(k) trả về — 04/10 dải hiện «🐬 +4» (điểm
     thô 1 em × 4) trong khi bảng cộng mức đội.
     ⚠ LỆCH CHỈ TÔ VÀNG: dải chụp số LÚC BẤM, em nộp muộn sau đó thì bảng
       đổi mà dải không — lệch thật mà không phải lỗi. Lỗi cứng (số chạy
       lấy điểm thô) do t_qgdeck.js ② canh trên mã đã ship.
     ⚠ CHỈ ĐỌC: __bdThemGame tắt chotKhongLui trong lúc tính rồi trả lại
       ở `finally` (VA-CUATATCHOT-21-09). */
  function pDaiBang() {
    return anToan('Dải game ↔ bảng điểm', function () {
      if (typeof W.__bdThemGame !== 'function')
        return { ten: 'Dải game ↔ bảng điểm', tt: 'chua',
          vi: 'deck này không có vòng game cộng điểm' };
      var lech = [], so = 0;
      [].forEach.call(D.querySelectorAll('[data-game-bd]'), function (o) {
        var k = +o.getAttribute('data-game-bd');
        var sec = (o.closest && o.closest('section')) || o.parentNode;
        var nut = sec && sec.querySelector('[data-bd-nut]');
        if (!k || !nut || !/Đã cập nhật/.test(nut.textContent || '')) return;
        var a = null;
        try { a = W.__bdThemGame(k); } catch (_) { return; }
        if (!a) return;
        ['L', 'D'].forEach(function (t) {
          var e = sec.querySelector('[data-bd-diem="' + t + '"]');
          var mm = e && /^\D*\+(\d+)\s*$/.exec((e.textContent || '').trim());
          if (!mm || typeof a[t] !== 'number') return;
          so++;
          if (+mm[1] !== a[t]) lech.push('câu ' + k + ' ' + (t === 'L' ? '🦁' : '🐬')
                                        + ': dải +' + mm[1] + ' · bảng +' + a[t]);
        });
      });
      if (!so) return { ten: 'Dải game ↔ bảng điểm', tt: 'chua',
        vi: 'chưa câu game nào đã bấm 🏆 Cập nhật điểm để đối chiếu' };
      return { ten: 'Dải 🏆 nói đúng số bảng cộng',
        tt: lech.length ? 'chua' : 'ok',
        vi: lech.length
          ? (lech.length + ' chỗ lệch: ' + lech.slice(0, 4).join(' · ')
             + ' — nếu KHÔNG em nào nộp sau lúc bấm 🏆 thì dải đang chạy số thô, '
             + 'không phải mức bảng (VA-QGDECK-04-10)')
          : so + ' số trên dải = mức bảng cộng' };
    });
  }

  var PHEP = [pLoi, pKhoa, pLop, pKhoiChay, pIdTrung, pCau, pLoiChu, pMoc,
              pAnh, pTieng, pMenu, pTran, pNut, pLoSom, pLoc, pGio, pDau,
              /* ==VA-TUKIEM7-20-09== đợt 3 */
              pNeoHut, pQnLong, pDapDang, pDiemLech, pMocBuoi, pDeNhau, pSoDeNut,
              pMatNhin, pMayNgheo, pTiengChu, pNoiThat, pSlideNgoai,
              /* ==VA-DOSAU11-21-09== đợt 4 — hai phép đọc trạng thái thật */
              pSoMay, pDaiBang,
              /* ==VA-TUKIEM10-23-09== đợt 5 — bài nghe (lỗi thầy bắt 23/09) */
              pCuonLoi, pKeoDan, pThuaPart, pNeoNghe,
              /* ==VA-TUKIEMCOCHU-26-09== cỡ chữ nút đáy + ô QR (lỗi thầy bắt 26/09) */
              pCoChu,
              /* ==VA-TUKIEMPHAN-26-09== hai lỗi điểm đội thầy bắt 26/09 */
              pPhanKhop, pGameTinh,
              /* ==VA-TUKIEMTS-27-10== nút Transcript báo «không có lời thoại» (thầy bắt 27/10) */
              pTsClip,
              /* ==VA-TUKIEMGIO-02-12== đồng hồ hết giờ chặn game / Bắt đầu buổi chưa thả khoá (thầy bắt 01–02/12) */
              pGioGame,
              /* ==VA-TUKIEMKHUON-04-12== khuôn chung: dấu bản dựng đè · viền ô mờ · tràn ngang / ảnh quá cao (đợt sửa khuôn 04/12) */
              pKhuonDau, pKhuonVien, pKhuonTran,
              /* ==VA-TUKIEMPHONE-10-12== nút nổi che chữ · nút nhỏ (quét A2 điện thoại 10/12) */
              pNoiChe, pNutNho,
              /* ==VA-TUKIEMCHONG-11-12== nút / dấu / 📋 ở hàng công cụ đè nhau (soi 11/12) */
              pNutChong,
              /* ==VA-TUKIEMNGHE-12-12== slide bảo nghe + câu chấm mà không có tiếng (thầy bắt 12/12) */
              pBaoNghe,
              /* ==VA-TUKIEMCUON-14-12== bảng 📝 Bài viết vẽ lại làm nhảy cuộn (thầy bắt 13/12) */
              pCuonBang,
              /* ==VA-TUKIEM3PHEP-14-12== một slide hiện · mốc chữ Dictation · câu nghe thiếu neo */
              pMotSlide, pDictMoc, pNeoThieu,
              /* ==VA-TUKIEMDEM15-15-12== thẻ điểm đội · sổ đã cộng bị xoá · nút vòng trôi · slide viết không đếm (thầy bắt 15/12) */
              pChampDoi, pSoCong, pVongBar, pVietDem,
              /* ==VA-TUKIEMGUITRUNG-16-12== hai nút Send to teacher trên một slide (thầy bắt 16/12) */
              pGuiTrung,
              /* ==VA-TUKIEMNGOAIKHUNG-17-12== slide rơi ra ngoài khung #page — trang em kẹt «12 / 12» (thầy bắt 16/12) */
              pNgoaiKhung,
              /* ==VA-TUKIEMLOIVO-23-12== lời thoại 📜 bị gạch ngang · mã lòi thành chữ (4 deck LS, 23/12) */
              pLoiVo,
              /* ==VA-TUKIEMDIEMDE-24-12== tỉ số hai đội in đè nút trên thanh công cụ (#329) */
              pDiemDe,
              /* ==VA-TUKIEMGIA3-31-12== nút phát một đoạn thiếu khối đặt mốc · bảng lời thoại che số câu (sổ gốc 25/12) */
              pDoanNghe, pBangCheSo];

  /* ══ ĐỢT 5 (VA-TUKIEM10-23-09) · BÀI NGHE ══════════════════════════
     Bốn phép, mỗi phép sinh từ MỘT lần thầy tự mắt bắt lỗi ngày 23/09
     (sổ `_Chung/LOI CAN THEM VAO NUT SOI.md`). Đều CHỈ ĐỌC.
     Lời thoại đánh số theo `#script p` — đúng cách khối chỉ-lời đếm
     `data-loi` (t_motpart ③ đo cùng cách, xanh trên 51 file). */
  function dongLoi() {
    return [].slice.call(D.querySelectorAll('#script p'));
  }

  /* ==VA-TUKIEMTS-27-10== NÚT TRANSCRIPT PHẢI MỞ ĐƯỢC LỜI THOẠI — thầy 27/10 (A2 LS Ch2 L2 slide 12, trang em):
     bấm «Transcript» ra «⚠ Clip này không có lời thoại». Đo hai chỗ: (1) mỗi data-script trên slide có nhóm
     #script .sgrp cùng data-sname; (2) mỗi file nghe (.aud[data-file]) ở slide KHÔNG có nút lời thoại thì vẫn có
     một slide khác cùng file mang nút lời thoại — hàm nhomCua (VA-TSCLIP-27-10) sẽ tìm theo file. */
  function pTsClip() {
    return anToan('Nút Transcript tìm được lời thoại', function () {
      var nut = [].slice.call(D.querySelectorAll('.aud[data-script]'));
      if (!nut.length) return { ten: 'Nút Transcript tìm được lời thoại', tt: 'chua', vi: 'bài không có lời thoại' };
      var co = {};
      [].forEach.call(D.querySelectorAll('#script .sgrp[data-sname]'), function (g) { co[g.getAttribute('data-sname')] = 1; });
      var thieu = [];
      nut.forEach(function (b) { var n = b.getAttribute('data-script') || ''; if (!co[n] && thieu.indexOf(n) < 0) thieu.push(n || '(rỗng)'); });
      if (thieu.length) return { ten: 'Nút Transcript tìm được lời thoại', tt: 'xau',
        vi: 'nút lời thoại trỏ tới nhóm không có trong #script: ' + thieu.join(', ') };
      var fileCo = {};
      nut.forEach(function (b) { var s = b.closest('section'); if (!s) return;
        [].forEach.call(s.querySelectorAll('.aud[data-file]'), function (a) { fileCo[a.getAttribute('data-file')] = 1; }); });
      var mo = [];
      [].forEach.call(D.querySelectorAll('section .aud[data-file]'), function (a) {
        var s = a.closest('section'); if (s.querySelector('.aud[data-script]')) return;
        var f = a.getAttribute('data-file'); if (fileCo[f] && mo.indexOf(f) < 0) mo.push(f); });
      return { ten: 'Nút Transcript tìm được lời thoại', tt: 'ok',
        vi: nut.length + ' nút lời thoại khớp nhóm' + (mo.length ? ' · ' + mo.length + ' file nghe ở slide khác vẫn tra được theo file' : '') };
    });
  }

  /* ==VA-TUKIEMGIO-02-12== ĐỒNG HỒ HẾT GIỜ KHÔNG ĐƯỢC CHẶN GAME / PHẦN SAU — thầy 01/12 (A2-26092 · A2LSC3L4): cả lớp chơi Dictation mà
     deck báo «Chưa có bài gửi»: đồng hồ ⏱ của một phần trước đã hết, deck gửi mãi gio.het:1 → trang em (bản trước VA-GIOKHOA) khoá nộp MỌI slide.
     Thầy 02/12: «bấm bắt đầu buổi xong cho dù trước đó đồng hồ hết giờ … học sinh vẫn nộp được chứ» → phải có trên nút soi.
     Đo TẠI CHỖ (chỉ đọc): window.__gioGui (thứ deck đang gửi) · slide đang mở có game (.dictSlide) · mốc buổi (live:mark:<bài>). */
  function pGioGame() {
    return anToan('Đồng hồ hết giờ ↔ game / buổi mới', function () {
      var g = W.__gioGui || null, het = !!(g && g.het);
      var sl = D.querySelector('section.slide.on'), game = !!(sl && sl.classList.contains('dictSlide'));
      var MA = ((D.body && D.body.getAttribute('data-lesson')) || '').trim(), mk = '';
      try { mk = sessionStorage.getItem('live:mark:' + MA) || ''; } catch (_) {}
      var ten = 'Đồng hồ hết giờ không chặn game Dictation / Word Hunt và phần làm sau';
      if (!het) return { ten: ten, tt: 'ok', vi: g ? 'đồng hồ đang chạy / chưa hết — máy em nộp được' : 'không có đồng hồ nào đang báo xuống máy em' };
      var lo = [];
      if (game) lo.push('slide đang mở là GAME mà dòng chiếu vẫn báo «hết giờ» của lượt ⏱ trước');
      if (mk) lo.push('đã bấm ▶ Bắt đầu buổi nhưng dòng chiếu vẫn mang «hết giờ» cũ');
      return { ten: ten, tt: lo.length ? 'xau' : 'chua',
        vi: (lo.length ? lo.join(' · ') + ' — ' : 'đồng hồ lượt trước đang báo «hết giờ» — ')
          + 'trang em bản có VA-GIOKHOA-02-12 chỉ khoá slide đã bấm giờ (game vẫn gửi được); bản cũ khoá MỌI slide → bấm ↺ trên đồng hồ trước khi chơi, hoặc DUA WEB LEN' };
    });
  }

  /* ==VA-TUKIEMKHUON-04-12== BA PHÉP KHUÔN CHUNG — mỗi phép sinh từ lỗi đã sửa đợt sửa khuôn 04/12 (sổ MAU LOAI + LOI CAN THEM VAO NUT SOI),
     để lỗi không quay lại (góp ý phiên khác 04/12, thầy «thêm nhé»). CHỈ ĐỌC, đo slide đang mở.
       ① dấu bản dựng #banDung đè chữ / nút (deck: «▴ Hide tools», cờ EXTRA — VA-KHUONDECK; trang em: viền thanh dưới — VA-DTKHUON)
       ② viền ô chọn .qopt / vạch ô điền input.gap < 3:1 so với nền (nền tối 1,84 · Paper 1,55 — VA-KHUONDECK)
       ③ phần tử tràn mép phải không bị cắt / ảnh cao > 75% màn (bảng điện thoại, ảnh máy tính bảng — VA-DTKHUON) */
  function khSlide() {
    var s = D.querySelector('section.slide.on');
    if (s) return s;
    var all = D.querySelectorAll('section.slide');
    for (var i = 0; i < all.length; i++) if (all[i].offsetParent !== null || getComputedStyle(all[i]).display !== 'none') return all[i];
    return null;
  }
  function khRgb(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null; var v = m[1].split(',').map(Number); return (v.length > 3 && v[3] === 0) ? null : v; }
  function khMix(f, b) { var a = f.length > 3 ? f[3] : 1; return [0, 1, 2].map(function (i) { return f[i] * a + b[i] * (1 - a); }); }
  function khL(v) { var a = v.slice(0, 3).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function khCr(a, b) { var x = khL(a), y = khL(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function khNen(e) {
    var st = [];
    for (var q = e; q && q.nodeType === 1; q = q.parentElement) {
      var c = getComputedStyle(q);
      if (c.backgroundImage !== 'none' && c.backgroundImage.indexOf('url') !== 0) return null;   /* nền gradient: không đo, không đoán */
      var v = khRgb(c.backgroundColor);
      if (v) { st.push(v); if ((v.length > 3 ? v[3] : 1) >= 1) break; }
    }
    var b = [255, 255, 255];
    for (var i = st.length - 1; i >= 0; i--) b = khMix(st[i], b);
    return b;
  }
  function khThay(e) { if (e.closest && e.closest('details:not([open])') && !e.closest('summary')) return false;   /* ==VA-TUKIEMGIA3-31-12== */
    var r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && +c.opacity > 0; }
  /* ══ VA-TUKIEMCHONG-11-12 · nút / dấu bản dựng / 📋 ở hàng công cụ đè nhau ══
     Lỗi thật 11/12: A2 RW Ch3 L3 📋 đè «Keywords» (thầy chụp) · A1 dấu đè «Clear» ở màn 1920 · GIA 📋 lạc giữa màn.
     Chỉ đọc. Bỏ phần tử bị khung cuộn cắt (B1 «Nghe lại» trong .rqs: báo giả). */
  /* ==VA-TUKIEMNGHE-12-12== BẢO NGHE MÀ KHÔNG CÓ TIẾNG — thầy 12/12 (A2 LS Ch4 L2 slide 10 «Listen once» + 4 câu chấm, không file tiếng):
     «bảo học sinh nghe mà không có tiếng là không chấp nhận được». Chỉ đọc DOM mọi slide; chữ HIỆN = bỏ .vi, style, script, chữ bài đọc .rs/.pn/.rtext (lời dặn là thuộc tính). */
  function pBaoNghe() {
    var TEN = 'Slide bảo nghe phải có tiếng';
    return anToan(TEN, function () {
      var BAO = /\b(?:listen|hear)\b|🎧|(?:^|[.!?»:]\s*)Nghe\b/i,
          NGUON = /<audio\b[^>]*\bsrc=|data-af=|data-dt-a=|data-file=|\.mp3\b|\bdvGoi\b|data-ts=|data-cum-t=/;
      var xau = [], nhac = 0, ds = D.querySelectorAll('section.slide');
      [].forEach.call(ds, function (s, i) {
        var c = s.cloneNode(true);
        [].forEach.call(c.querySelectorAll('.vi, style, script, details:not([open]) > :not(summary), [style*="display:none"], [style*="display: none"], [hidden], .rs, .pn, .rtext, [data-qn], .qitem, .crow, .tfrow'), function (x) { if (x.parentNode) x.parentNode.removeChild(x); });   /* ==VA-TUKIEMSUA16-16-12== chữ TRONG câu hỏi («We’d love to hear it») không phải lời dặn nghe */
        /* nút «🎧 Nghe lại» do máy gắn lúc chạy (chỉ chỗ đáp án) = nguồn tiếng — bỏ khỏi chữ, tính là có tiếng */
        var ngheLai = [].some.call(s.querySelectorAll('button'), function (x) { return /Nghe l\u1EA1i/.test(x.textContent || ''); });
        if (ngheLai || !BAO.test(c.textContent || '') || NGUON.test(s.outerHTML)) return;
        if (s.querySelector('[data-qn]')) xau.push('slide ' + (i + 1) + ' «' + (s.getAttribute('data-label') || '').slice(0, 30) + '»'); else nhac++;
      });
      if (xau.length) return { ten: TEN, tt: 'xau', vi: 'bảo em nghe + có câu chấm mà không có tiếng: ' + xau.join(' · ') };
      return { ten: TEN, tt: 'ok', vi: 'không slide chấm nào thiếu tiếng' + (nhac ? ' (' + nhac + ' slide nhắc nghe không chấm — thường là thầy đọc / nghe bạn)' : '') };
    });
  }

  /* ==VA-TUKIEMCUON-14-12== BẢNG 📝 BÀI VIẾT KÉO CUỘN KHÔNG NHẢY — thầy 13/12 giữa buổi GIA 05 «kéo xuống để xem và sửa thì nó nhảy liên tục».
     Gốc: bảng vẽ lại cả khung (innerHTML) 5 giây/lần dù không có bài mới. Bản vá (VA-GIA05ANBAI4) bọc innerHTML của #voPanel: y hệt → không vẽ.
     Chỉ đọc: hỏi #voPanel có bọc riêng không — không bấm, không cuộn. */
  function pCuonBang() {
    var TEN = 'Bảng 📝 Bài viết kéo cuộn không nhảy';
    return anToan(TEN, function () {
      var p = D.getElementById('voPanel');
      if (!p) {
        if (!W.__vietOLoc && !D.getElementById('cVietDs')) return { ten: TEN, tt: 'ok', vi: 'bài này không có bảng Bài viết tại lớp' };
        return { ten: TEN, tt: 'chua', vi: 'bảng 📝 chưa mở — mở 📝 Bài viết rồi bấm 🩺 lần nữa' };
      }
      var d = Object.getOwnPropertyDescriptor(p, 'innerHTML');
      if (d && d.set) return { ten: TEN, tt: 'ok', vi: 'bảng chỉ vẽ lại khi có bài mới (VA-GIA05ANBAI4)' };
      return { ten: TEN, tt: 'xau', vi: 'bảng vẽ lại mỗi 5 giây → kéo thanh cuộn sẽ nhảy (thiếu khối VA-GIA05ANBAI4 — chạy va_lan3vatoi.py)' };
    });
  }

  /* ==VA-TUKIEM3PHEP-14-12== ba phép chỉ đọc (VIEC #78 · #66 · #69) */
  function tenSl(s, i) { var l = s.getAttribute('data-label') || ''; return 'slide ' + (i + 1) + (l ? ' «' + l.slice(0, 30) + '»' : ''); }
  function pMotSlide() {
    var TEN = 'Chỉ một slide hiện trên màn';
    return anToan(TEN, function () {
      var ss = [].slice.call(D.querySelectorAll('section.slide')); if (!ss.length) return { ten: TEN, tt: 'ok', vi: 'không áp dụng' };
      var x = []; ss.forEach(function (s, i) { if (s.classList.contains('on')) return; var cs = W.getComputedStyle(s); if (cs.display === 'none' || cs.visibility === 'hidden') return; if (s.getBoundingClientRect().width > 0) x.push(tenSl(s, i)); });
      if (!x.length) return { ten: TEN, tt: 'ok', vi: ss.length + ' slide · chỉ slide đang mở hiện' };
      return { ten: TEN, tt: 'xau', vi: x.length + ' slide KHÔNG mở mà vẫn hiện (đè lên slide khác): ' + x.slice(0, 4).join(' · ') };
    });
  }
  function pDictMoc() {
    var TEN = 'Mốc chữ Dictation nằm trong đoạn phát';
    return anToan(TEN, function () {
      var rs = [].slice.call(D.querySelectorAll('.dictRow[data-tu][data-dt-a][data-dt-b]')); if (!rs.length) return { ten: TEN, tt: 'ok', vi: 'bài này không có Dictation có mốc chữ' };
      var x = [];
      rs.forEach(function (r) {
        var a = parseFloat(r.getAttribute('data-dt-a')), b = parseFloat(r.getAttribute('data-dt-b')), tu = (r.getAttribute('data-tu') || '').split(',');
        var d = parseFloat((tu[0] || '').split(':')[0]), c = parseFloat((tu[tu.length - 1] || '').split(':')[1]);
        if (isNaN(a) || isNaN(b) || isNaN(d) || isNaN(c)) return;
        if (d < a - 0.6 || c > b + 0.6) { var q = r.querySelector('.qno'); x.push('câu ' + (q ? q.textContent.trim() : '?')); }
      });
      if (!x.length) return { ten: TEN, tt: 'ok', vi: rs.length + ' dòng Dictation · mốc chữ khớp đoạn phát' };
      return { ten: TEN, tt: 'xau', vi: x.length + ' dòng mốc chữ lệch đoạn phát (chữ sáng không theo tiếng): ' + x.slice(0, 6).join(', ') };
    });
  }
  function pNeoThieu() {   /* tên khác pNeoNghe có sẵn (trùng tên → hàm sau đè, phép mất — đo Chrome 14/12) */
    var TEN = 'Câu nghe có neo chỉ chỗ đáp án';
    return anToan(TEN, function () {
      if (!D.querySelector('#script')) return { ten: TEN, tt: 'ok', vi: 'bài này không có lời thoại 📜' };
      var x = [], n = 0;
      [].forEach.call(D.querySelectorAll('section.slide'), function (s, i) {
        if (!s.querySelector('.aud')) return; if (/skill|model/i.test(s.getAttribute('data-label') || '')) return;
        [].forEach.call(s.querySelectorAll('.qitem[data-qn],.crow[data-qn],.tfrow[data-qn]'), function (q) {
          if (q.classList.contains('dictRow') || q.hasAttribute('data-nocham') || q.closest('[data-loi]')) { n++; return; }
          var so = q.querySelector('.qno'); x.push('câu ' + (so ? so.textContent.trim() : q.getAttribute('data-qn')) + ' (slide ' + (i + 1) + ')');
        });
      });
      if (!x.length) return { ten: TEN, tt: 'ok', vi: n + ' câu nghe đều có neo 🎧' };
      return { ten: TEN, tt: 'xau', vi: x.length + ' câu nghe thiếu neo (số câu không bấm được 🎧): ' + x.slice(0, 6).join(', ') };
    });
  }

  /* ==VA-TUKIEMDEM15-15-12== bốn phép chỉ đọc (lỗi thầy bắt 15/12 tối) */
  function pChampDoi() {
    var TEN = 'Slide champion hiện điểm tổng hai đội';
    return anToan(TEN, function () {
      var c = D.getElementById('champ0'); if (!c) return { ten: TEN, tt: 'ok', vi: 'bài này không có thẻ điểm đội' };
      var g = c.parentElement; while (g && !(g.classList && g.classList.contains('grid'))) g = g.parentElement; g = g || c.parentElement;
      if (W.getComputedStyle(g).display === 'none' || W.getComputedStyle(c).display === 'none')
        return { ten: TEN, tt: 'xau', vi: 'hai thẻ 🦁/🐬 bị ẩn (display:none) — slide cuối chỉ còn bảng từng em; chạy va_champhien.py' };
      return { ten: TEN, tt: 'ok', vi: 'thẻ 🦁/🐬 hiện' };
    });
  }
  function pSoCong() {
    var TEN = 'Sổ «đã cập nhật điểm» không bị xoá oan';
    return anToan(TEN, function () {
      var b = ((D.body && D.body.getAttribute('data-lesson')) || '').trim(); if (!b || typeof W.__daiBac !== 'function') return { ten: TEN, tt: 'ok', vi: 'deck không có dải cập nhật điểm' };
      var chot = [], log = [], dd = null;
      try { chot = JSON.parse(W.localStorage.getItem('tq:daiChot:' + b) || '[]') || []; } catch (_) {}
      try { log = JSON.parse(W.localStorage.getItem('tq:daiQuenLog:' + b) || '[]') || []; } catch (_) {}
      try { dd = W.__diemDoi && W.__diemDoi(); } catch (_) {}
      var han = Date.now() - 6 * 3600000, oan = log.filter(function (x) { return x && +x.luc > han && /^bang-0-0/.test(String(x.ly || '')) && x.chot && x.chot.length   /* ==VA-TUKIEMSUA16-16-12== buoi-moi (ngày/lớp/▶ mới) là dọn ĐÚNG luật */; });
      if (!oan.length) return { ten: TEN, tt: 'ok', vi: chot.length + ' phần đã cập nhật · không có lần xoá nào trong 6 giờ' };
      var cuoi = oan[oan.length - 1], gio = new Date(+cuoi.luc), hh = ('0' + gio.getHours()).slice(-2) + ':' + ('0' + gio.getMinutes()).slice(-2);
      var bang = dd && ((+dd[0] || 0) || (+dd[1] || 0));
      return { ten: TEN, tt: (bang && !chot.length) ? 'xau' : 'chua',
        vi: oan.length + ' lần sổ bị xoá (gần nhất ' + hh + ' · ' + cuoi.ly + ' · mất phần ' + cuoi.chot.join(',') + ')'
          + ((bang && !chot.length) ? ' — bảng còn điểm mà sổ trống: bấm lại «Cập nhật điểm» ở các phần ấy. Chỉ mở deck ở MỘT tab (khởi động lại máy thì đóng tab cũ)' : '') };
    });
  }
  function pVongBar() {
    var TEN = 'Nút chuyển vòng game luôn trong tầm tay';
    return anToan(TEN, function () {
      var n = D.querySelectorAll('section.slide .vgHang').length; if (!n) return { ten: TEN, tt: 'ok', vi: 'bài này không có game hai vòng' };
      /* ==VA-TUKIEMGIA3-31-12== chơi thật hết vòng (A1 LS Ch3 L1, Ch7 L3, màn 730): slide Dictation không cuộn, hàng nút vòng vẫn ở 151–172 px; chỉ game khác (Word Hunt) mới trôi */
      var troi = [].filter.call(D.querySelectorAll('section.slide .vgHang'), function (v) { var s = v.closest('section.slide'); return !s.classList.contains('dictSlide'); }).length;
      if (!W.__vongBar && !troi) return { ten: TEN, tt: 'ok', vi: n + ' slide Dictation · nút vòng nằm yên trên đầu slide' };
      if (!W.__vongBar) return { ten: TEN, tt: 'xau', vi: n + ' slide game có nút vòng chỉ ở đầu slide — xong vòng slide cuộn xuống là mất nút; chạy va_vongbar.py' };
      return { ten: TEN, tt: 'ok', vi: n + ' slide game · có bản nút vòng trên thanh game' };
    });
  }
  function pVietDem() {
    var TEN = 'Slide viết được đếm bài nộp (📝 N)';
    return anToan(TEN, function () {
      var x = [];
      [].forEach.call(D.querySelectorAll('section.slide[data-othu]'), function (s, i) {
        var l = s.getAttribute('data-label') || ''; if (!/your ideas|\bwrite\b|viết/i.test(l)) return;
        if (s.querySelector('textarea, .voHop') || s.hasAttribute('data-viet-luon')) return;
        x.push('slide ' + (i + 1) + ' «' + l.slice(0, 28) + '»');
      });
      if (!x.length) return { ten: TEN, tt: 'ok', vi: 'slide viết đều được bộ đếm 📝 nhận' };
      return { ten: TEN, tt: 'chua', vi: 'nếu trang em có ô viết ở ' + x.slice(0, 3).join(' · ') + ' thì 📝 không đếm — thêm data-viet-luon (va_vietchip.py)' };
    });
  }

  function pGuiTrung() {   /* ==VA-TUKIEMGUITRUNG-16-12== */
    var TEN = 'Mỗi slide viết chỉ MỘT nút gửi (📤 Send to teacher)';
    return anToan(TEN, function () {
      var x = [], co = 0;
      [].forEach.call(D.querySelectorAll('section.slide'), function (s, i) {
        var n = s.querySelectorAll('.gnSend').length; if (n) co++;
        if (n > 1) x.push('slide ' + (i + 1) + ' «' + (s.getAttribute('data-label') || '').slice(0, 24) + '» có ' + n + ' nút');
      });
      if (!co) return { ten: TEN, tt: 'ok', vi: 'trang này không có nút Send to teacher' };
      if (!x.length) return { ten: TEN, tt: 'ok', vi: co + ' slide · mỗi slide một nút' };
      return { ten: TEN, tt: 'xau', vi: x.slice(0, 3).join(' · ') + ' — chạy va_gnsendmot.py' };
    });
  }

  function pNgoaiKhung() {   /* ==VA-TUKIEMNGOAIKHUNG-17-12== */
    var TEN = 'Mọi slide nằm trong khung trang (bộ đếm thấy đủ)';
    return anToan(TEN, function () {
      var all = [].slice.call(D.querySelectorAll('section.slide')).filter(function (s) { return s.hasAttribute('data-label'); });
      var pg = D.getElementById('page');
      if (!pg || !all.length) return { ten: TEN, tt: 'ok', vi: 'không có khung #page (deck thầy)' };
      var ngoai = all.filter(function (s) { return !pg.contains(s); });
      if (!ngoai.length) return { ten: TEN, tt: 'ok', vi: all.length + ' slide đều trong khung' };
      return { ten: TEN, tt: 'xau', vi: ngoai.length + '/' + all.length + ' slide nằm NGOÀI khung (bộ đếm không thấy) — đầu tiên «' + (ngoai[0].getAttribute('data-label') || '').slice(0, 24) + '»: thẻ <div> lệch (thiếu mở / thừa đóng) ở slide ngay trước' };
    });
  }

  /* ==VA-TUKIEMLOIVO-23-12== thẻ script bị cắt đôi lúc chèn khối: nửa đầu «<s» thành thẻ gạch ngang ôm hết lời thoại, nửa sau thành chữ */
  function pLoiVo() {
    var TEN = 'Lời thoại không bị gạch ngang, mã không lòi ra màn';
    return anToan(TEN, function () {
      var S = D.getElementById('script'), x = [];
      var p = S ? [].slice.call(S.querySelectorAll('p[data-t]')) : [];
      var g = p.filter(function (e) { return e.closest('s,strike,del'); }).length;
      if (g) x.push(g + '/' + p.length + ' dòng lời thoại 📜 bị GẠCH NGANG');
      var w = D.createTreeWalker(D.body, 4, null, false), n, lo = 0, mau = '';
      while ((n = w.nextNode())) {
        var c = n.parentNode, v = n.nodeValue || '';
        if (v.length < 9 || !c || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|TEMPLATE|PRE|CODE)$/i.test(c.nodeName)) continue;
        if (!/^\s*cript>|\/\*\s*==VA-[A-Z0-9]+-\d\d-\d\d==/.test(v) || (c.closest && c.closest('#tkHop'))) continue;
        lo++; if (!mau) mau = (/VA-[A-Z0-9]+-\d\d-\d\d/.exec(v) || [v.trim().slice(0, 24)])[0];
      }
      if (lo) x.push(lo + ' chỗ MÃ lòi thành chữ (khối ' + mau + ' không chạy)');
      if (!x.length) return { ten: TEN, tt: 'ok', vi: p.length ? p.length + ' dòng lời thoại đều sạch' : 'bài này không có lời thoại 📜' };
      return { ten: TEN, tt: 'xau', vi: x.join(' · ') + ' — có thẻ bị cắt đôi khi chèn khối' };
    });
  }

  /* ==VA-TUKIEMDIEMDE-24-12== chữ nổi (tỉ số hai đội, chip 👥…) nằm đè nút trên thanh công cụ của slide nghe / đọc */
  function pDoanNghe() {   /* ==VA-TUKIEMGIA3-31-12== */
    var TEN = 'Nút phát một đoạn bắt đầu đúng giây';
    return anToan(TEN, function () {
      var ds = [].filter.call(D.querySelectorAll('section.slide .aud[data-doan]'), function (b) { return !b.getAttribute('onclick') && !b.onclick; });
      if (!ds.length) return { ten: TEN, tt: 'ok', vi: 'bài này không có nút phát một đoạn' };
      if (W.__doanNghe) return { ten: TEN, tt: 'ok', vi: ds.length + ' nút · có khối đặt mốc' };
      return { ten: TEN, tt: 'xau', vi: ds.length + ' nút phát một đoạn đang phát từ đầu băng, chạy lấn sang bài kế — thiếu khối VA-DOANNGHE (va_doandut.py)' };
    });
  }
  function pBangCheSo() {   /* ==VA-TUKIEMGIA3-31-12== */
    var TEN = 'Bảng lời thoại không che số câu';
    return anToan(TEN, function () {
      var h = D.getElementById('script'), sl = D.querySelector('section.slide.on');
      if (!h || !sl || h.hasAttribute('hidden') || !h.getBoundingClientRect().width) return { ten: TEN, tt: 'chua', vi: 'bảng lời thoại đang đóng — mở 📜 rồi bấm 🩺 lần nữa' };
      var b = h.getBoundingClientRect(), x = [].filter.call(sl.querySelectorAll('[data-loi] .qno, [data-cum] .qno'), function (q) { var r = q.getBoundingClientRect(), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2; return r.width && cx > b.left && cx < b.right && cy > b.top && cy < b.bottom; });
      return { ten: TEN, tt: x.length ? 'xau' : 'ok', vi: x.length ? 'bảng đang che ' + x.length + ' số câu (' + x.slice(0, 4).map(function (q) { return q.textContent.trim(); }).join(', ') + ') — kéo bảng sang bên kia' : 'số câu nào cũng bấm được' };
    });
  }
  function pDiemDe() {
    var TEN = 'Không chữ nào in đè nút trên thanh công cụ';
    return anToan(TEN, function () {
      var sl = khSlide(), bar = sl && sl.querySelector('.rws-bar'), nut = bar ? [].filter.call(bar.querySelectorAll('.rb,.sw'), khThay) : [];
      if (!nut.length) return { ten: TEN, tt: 'ok', vi: 'slide này không có thanh công cụ' };
      var B = bar.getBoundingClientRect(), o = nut.map(function (n) { return n.getBoundingClientRect(); }), x = [];
      [].forEach.call(D.body.querySelectorAll('*'), function (e) {
        if (x.length > 3 || sl.contains(e) || e.contains(sl) || e.closest('#tkHop,#tkNut')) return;
        var r = e.getBoundingClientRect(); if (r.width < 2 || r.bottom <= B.top || r.top >= B.bottom) return;
        if (![].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }) || !khThay(e)) return;
        o.forEach(function (q, i) {
          var w = Math.min(r.right, q.right) - Math.max(r.left, q.left), h = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
          if (w > 3 && h > 3 && x.length < 4) x.push('«' + e.textContent.trim().slice(0, 12) + '» đè nút «' + (nut[i].textContent || nut[i].title || '').trim().slice(0, 14) + '» ' + Math.round(w) + '×' + Math.round(h) + 'px');
        });
      });
      return { ten: TEN, tt: x.length ? 'xau' : 'ok', vi: x.length ? x.join(' · ') + ' — VA-DIEMDOINGHE' : nut.length + ' nút đều thấy trọn' };
    });
  }

  function pNutChong() {
    var TEN = 'Nút hàng công cụ không đè nhau';
    return anToan(TEN, function () {
      var w = W.innerWidth, h = W.innerHeight, hop0 = D.getElementById('tkHop');
      function an(e) { for (var p = e; p && p !== D.documentElement; p = p.parentElement) { var c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return true; } return false; }
      function cat(e, r) { for (var p = e.parentElement; p && p !== D.body; p = p.parentElement) { var c = getComputedStyle(p); if (/auto|scroll|hidden|clip/.test(c.overflowX + c.overflowY)) { var q = p.getBoundingClientRect(); if (r.bottom <= q.top + 1 || r.top >= q.bottom - 1 || r.right <= q.left + 1 || r.left >= q.right - 1) return true; } } return false; }
      function khung(e) { var r = e.getBoundingClientRect(); if (e.id === 'banDung') { try { var rg = D.createRange(); rg.selectNodeContents(e); var rs = rg.getClientRects(); if (rs.length) r = rs[0]; } catch (x) {} } return r; }
      function ten(e) { return e.id === 'banDung' ? 'dấu bản dựng' : e.id === 'chepSlide' ? '📋' : '«' + ((e.textContent || e.title || '').trim().replace(/\s+/g, ' ').slice(0, 14) || e.id || e.className) + '»'; }
      function cuon(e) { for (var p = e.parentElement; p && p !== D.body; p = p.parentElement) { var oy = getComputedStyle(p).overflowY; if (/auto|scroll/.test(oy) && p.scrollHeight > p.clientHeight + 2) return true; } return false; }
      function khuat(e, r) { var L = D.elementsFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2) || []; for (var i = 0; i < L.length; i++) { if (L[i] === e || e.contains(L[i])) return false; var q = L[i].getBoundingClientRect(); if (!L[i].contains(e) && q.width * q.height > 0.6 * w * h) return true; } return false; }   /* ==VA-TUKIEMGIA3-31-12== */
      function noi(e) { for (var p = e; p && p !== D.body; p = p.parentElement) { var ps = getComputedStyle(p).position; if (ps === 'fixed' || ps === 'sticky') return true; } return false; }
      var ds = [];
      [].forEach.call(D.querySelectorAll('button,#banDung,select'), function (e) {
        if (hop0 && hop0.contains(e)) return;
        var r = khung(e); if (r.width < 4 || r.height < 4 || r.bottom <= 0 || r.right <= 0 || r.left >= w || r.top >= h) return;
        if (!(r.top < 150 || r.bottom > h - 120) || !khThay(e) || an(e) || cat(e, r) || khuat(e, r)) return; /* VA-TUKIEMCHONG3-11-12: lọc lớp nổi ở bước so cặp (thay VA-TUKIEMCHONG2-11-12) */
        ds.push([e, r]);
      });
      var chong = [], so = 0;
      for (var i = 0; i < ds.length; i++) for (var j = i + 1; j < ds.length; j++) {
        var a = ds[i][0], ra = ds[i][1], b = ds[j][0], rb = ds[j][1];
        if (a.contains(b) || b.contains(a)) continue;
        if (!(noi(a) && noi(b))) { var khac = noi(a) ? b : noi(b) ? a : null; if (!khac || cuon(khac)) continue; }   /* VA-TUKIEMCHONG3-11-12 */
        var x0 = Math.max(ra.left, rb.left), x1 = Math.min(ra.right, rb.right), y0 = Math.max(ra.top, rb.top), y1 = Math.min(ra.bottom, rb.bottom);
        if (x1 - x0 <= 2 || y1 - y0 <= 1) continue;
        var t = D.elementFromPoint((x0 + x1) / 2, (y0 + y1) / 2);
        if (!t || !(a.contains(t) || b.contains(t) || a.id === 'banDung' || b.id === 'banDung')) continue;
        so++; if (chong.length < 4) chong.push(ten(a) + ' ⨯ ' + ten(b) + ' ' + Math.round(x1 - x0) + '×' + Math.round(y1 - y0) + 'px');
      }
      var c = D.getElementById('chepSlide'), d = D.getElementById('banDung');
      if (c && d && c.style.display !== 'none' && khThay(c)) { var rd = khung(d), rc = c.getBoundingClientRect();
        if (rd.width && (Math.abs((rc.top + rc.bottom) / 2 - (rd.top + rd.bottom) / 2) > 14 || rc.left - rd.right > 20 || rc.left < rd.right - 2)) { so++; chong.push('📋 lạc xa dấu bản dựng (' + Math.round(rc.left) + ',' + Math.round(rc.top) + ')'); } }
      return { ten: TEN, tt: so ? 'xau' : 'ok',
        vi: so ? chong.join(' · ') + ' — VA-DAUTRANH / VA-CHEPVITRI2' : ds.length + ' nút/dấu ở hàng trên–dưới, không chỗ nào đè' };
    });
  }
  function pKhuonDau() {
    return anToan('Dấu bản dựng không đè chữ/nút', function () {
      var d = D.getElementById('banDung');
      if (!d || !khThay(d)) return { ten: 'Dấu bản dựng không đè chữ/nút', tt: 'chua', vi: 'không thấy dấu bản dựng đang hiện' };
      var R = d.getBoundingClientRect(), de = []; try { var rgD = D.createRange(); rgD.selectNodeContents(d); var rsD = rgD.getClientRects(); if (rsD.length) R = rsD[0]; } catch (eD) {} /* VA-TUKIEMCHONG-11-12: đo dòng chữ, không đo hộp */
      [].forEach.call(D.body.querySelectorAll('*'), function (e) {
        if (de.length > 2 || e === d || e.children.length || d.contains(e) || e.contains(d)) return;
        if (e.closest && e.closest('#tkHop,#tkNut,[id^="tk"]')) return;
        var t = (e.textContent || '').trim(); if (!t || !khThay(e)) return;
        /* ==VA-TUKIEMC3L3-11-12== chỉ phần chữ NHÌN THẤY: tổ tiên ẩn → bỏ; khung cuộn/cắt → cắt hộp theo khung. A2 RW Ch3 L3 11/12: cuộn .rtext,
           đoạn ¶1 trượt khuất sau mép khung nhưng hộp vẫn trùng toạ độ dấu → báo «đè» oan. */
        var Q = e.getBoundingClientRect(), q0 = { l: Q.left, t: Q.top, r: Q.right, b: Q.bottom };
        for (var pa = e.parentElement; pa && pa !== D.documentElement; pa = pa.parentElement) {
          var cp = getComputedStyle(pa); if (cp.display === 'none' || cp.visibility === 'hidden' || +cp.opacity < 0.05) return;
          if (pa !== D.body && /auto|scroll|hidden|clip/.test(cp.overflowX + cp.overflowY)) { var P = pa.getBoundingClientRect();
            q0 = { l: Math.max(q0.l, P.left), t: Math.max(q0.t, P.top), r: Math.min(q0.r, P.right), b: Math.min(q0.b, P.bottom) }; if (q0.r <= q0.l || q0.b <= q0.t) return; } }
        if (Math.min(q0.r, R.right) - Math.max(q0.l, R.left) > 1 && Math.min(q0.b, R.bottom) - Math.max(q0.t, R.top) > 1) de.push('«' + t.slice(0, 22) + '»');
      });
      return { ten: 'Dấu bản dựng không đè chữ/nút', tt: de.length ? 'xau' : 'ok',
        vi: de.length ? 'đè ' + de.join(' · ') + ' — xem khuon_deck.css (deck) / khoi_dtkhuon.js (trang em)' : 'dấu nằm chỗ trống' };
    });
  }
  function pKhuonVien() {
    return anToan('Viền ô chọn / ô điền rõ', function () {
      if (D.body.classList.contains('ans')) return { ten: 'Viền ô chọn / ô điền rõ', tt: 'chua', vi: 'đang hiện đáp án — tắt 🔑 rồi bấm lại' };
      var sl = khSlide(); if (!sl) return { ten: 'Viền ô chọn / ô điền rõ', tt: 'chua', vi: 'không thấy slide đang mở' };
      var mo = [], so = 0;
      [].forEach.call(sl.querySelectorAll('.qopt:not(.sel), input.gap:not(.ok):not(.bad)'), function (e) {
        if (!khThay(e) || e === D.activeElement || (e.matches && e.matches(':hover'))) return;
        var c = getComputedStyle(e), gap = e.tagName === 'INPUT';
        var w = parseFloat(gap ? c.borderBottomWidth : c.borderTopWidth) || 0, bc = khRgb(gap ? c.borderBottomColor : c.borderTopColor);
        var nb = e.parentElement && khNen(e.parentElement); if (!nb) return;
        so++;
        var own = khRgb(c.backgroundColor), eb = own ? khMix(own, nb) : nb;
        var r = (w > 0 && bc) ? khCr(khMix(bc, eb), nb) : 0, rn = khCr(eb, nb);
        if (r < 3 && rn < 1.3 && mo.length < 4) mo.push((gap ? 'ô điền' : 'ô chọn') + ' «' + ((e.textContent || e.placeholder || '').trim().slice(0, 14)) + '» ' + r.toFixed(2) + ':1');
      });
      if (!so) return { ten: 'Viền ô chọn / ô điền rõ', tt: 'chua', vi: 'slide này không có ô chọn / ô điền đo được' };
      return { ten: 'Viền ô chọn / ô điền rõ (≥ 3:1)', tt: mo.length ? 'xau' : 'ok',
        vi: mo.length ? mo.join(' · ') + ' — nền ' + (sl.classList.contains('paper') ? 'Paper' : 'tối') + ' (VA-KHUONDECK)' : so + ' ô đủ rõ' };
    });
  }
  function pKhuonTran() {
    return anToan('Không tràn ngang · ảnh vừa màn', function () {
      var sl = khSlide(); if (!sl) return { ten: 'Không tràn ngang · ảnh vừa màn', tt: 'chua', vi: 'không thấy slide đang mở' };
      var Wd = D.documentElement.clientWidth || W.innerWidth, H = W.innerHeight, tran = [], cao = [];
      function cat(e) { for (var p = e.parentElement; p && p !== D.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX)) return true; return false; } /* VA-TUKIEMMEP-10-12: hidden/clip = bị cắt, KHÔNG tha */
      [].forEach.call(sl.querySelectorAll('*'), function (e) {
        if (!khThay(e)) return;
        var R = e.getBoundingClientRect(), c = getComputedStyle(e);
        if (tran.length < 3 && R.right > Wd + 2 && c.position !== 'fixed' && !cat(e)) tran.push(e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '') + ' →' + Math.round(R.right) + 'px');
        if (cao.length < 2 && e.tagName === 'IMG' && R.height > H * 0.75) cao.push('ảnh cao ' + Math.round(R.height) + '/' + H + 'px');
      });
      var x = tran.concat(cao);
      return { ten: 'Không tràn ngang · ảnh vừa màn', tt: x.length ? 'xau' : 'ok',
        vi: x.length ? x.join(' · ') + ' (màn ' + Wd + 'px — VA-DTKHUON)' : 'vừa màn ' + Wd + '×' + H };
    });
  }

  /* ⑰ KHUNG SCRIPT KHÔNG TỰ CUỘN — thầy: «script là của audio khác»
     (Ch7 L4, 4 file lời nối nhau, câu đang đọc khuất phía dưới). Rồi bản
     vá đầu vẫn không cuộn trên Chrome: #script position:fixed → offsetParent
     LUÔN null → hàm cuộn tự thoát. Đọc mã khối chữ vàng đang chạy. */
  function pCuonLoi() {
    return anToan('Lời thoại tự cuộn', function () {
      var hop = D.getElementById('script');
      var tu = hop ? hop.querySelectorAll('.kwN') : [];
      if (!tu.length) return { ten: 'Lời thoại tự cuộn', tt: 'chua',
        vi: 'bài không có lời thoại chữ vàng' };
      var f = {};
      [].forEach.call(hop.querySelectorAll('p[data-af]'), function (p) { f[p.getAttribute('data-af')] = 1; });
      var nf = Object.keys(f).length;
      var k = D.getElementById('VA-KARANGHE-23-09');
      var ma = k ? (k.textContent || '') : '';
      var coDinh = false;
      try { coDinh = W.getComputedStyle(hop).position === 'fixed'; } catch (_) {}
      if (/offsetParent\s*===\s*null\)\s*return/.test(ma) && coDinh)
        return { ten: 'Lời thoại tự cuộn', tt: 'xau',
          vi: 'khung Script cố định (fixed) mà hàm cuộn xét offsetParent — '
            + 'trên Chrome nó LUÔN null nên KHÔNG BAO GIỜ cuộn (vá VA-KARACUON2)' };
      /* ==VA-TUKIEMGIA3-31-12== đo thật 31/12: A1 LS Ch3 L1, B1 và B2 Midterm tua tới dòng cuối, dòng ấy nằm trong khung — khối chữ vàng cuộn bằng scrollIntoView */
      var cuonMoi = [].some.call(D.scripts || [], function (x) { var m = x.textContent || ''; return x.id !== 'VA-KARANGHE-23-09' && m.indexOf('nút 🩺') < 0 && m.indexOf('__tuKiem') < 0 && /getElementById\('script'\)[\s\S]{0,200}scrollIntoView\(/.test(m); });
      if (/function cuon\(/.test(ma) || cuonMoi)
        return { ten: 'Lời thoại tự cuộn tới câu đang đọc', tt: 'ok',
          vi: nf + ' file tiếng trong lời thoại · có cuộn + làm mờ file khác' };
      return { ten: 'Lời thoại tự cuộn', tt: nf > 1 ? 'xau' : 'chua',
        vi: nf > 1 ? (nf + ' file tiếng nối nhau trong một khung mà không tự cuộn — '
                      + 'câu đang đọc có thể nằm khuất phía dưới')
                   : 'một file tiếng — không cần cuộn' };
    });
  }

  /* ⑱ CHỮ BỊ CĂN ÂM KÉO DÃN — dấu hiệu lời thoại lệch file tiếng. Ch7 L4
     «that?» bị kéo 59,7 → 83,5 s (5 dòng cuối Part 1 gán nhầm sang file
     Part 2); Ch5 L1 «building.» 232 → 260 s (28 s cuối file không có
     lời). Một chữ người đọc không dài quá 5 s. */
  function pKeoDan() {
    return anToan('Chữ vàng bị kéo dãn', function () {
      var tu = [].slice.call(D.querySelectorAll('#script .kwN[data-w0][data-w1]'));
      if (!tu.length) return { ten: 'Chữ vàng khớp tiếng', tt: 'chua',
        vi: 'bài không có lời thoại chữ vàng' };
      var dai = [];
      tu.forEach(function (x) {
        var d = parseFloat(x.getAttribute('data-w1')) - parseFloat(x.getAttribute('data-w0'));
        /* ==VA-TUKIEMGIA3-31-12== khoá B2 mỗi mốc là một CÂU: cho 1,2 giây mỗi chữ */
        var soChu = (x.textContent || '').trim().split(/\s+/).length;
        if (d > Math.max(5, 1.2 * soChu)) dai.push('«' + (x.textContent || '').trim().slice(0, 40) + '» ' + d.toFixed(0) + ' s');
      });
      return { ten: 'Không chữ vàng nào bị kéo dãn', tt: dai.length ? 'xau' : 'ok',
        vi: dai.length
          ? (dai.length + ' chữ dài hơn 5 giây: ' + dai.slice(0, 4).join(' · ')
             + ' — lời thoại lệch file tiếng (dòng gán nhầm file, hay cuối file '
             + 'có tiếng không có lời)')
          : tu.length + ' chữ, không chữ nào dài quá 5 giây' };
    });
  }

  /* ⑲ SLIDE MỘT PART MÀ CÒN NÚT PART KIA — thầy: «nếu mỗi slide 1 part
     thì bỏ bớt audio và transcript của part còn lại». Part của slide =
     file mà câu trên slide NEO vào (không theo tên slide). Chỉ xét nút mà
     file có lời riêng — «Section by section» cùng bài nghe thì không tính. */
  function pThuaPart() {
    return anToan('Slide thừa nút part khác', function () {
      var ps = dongLoi(), co = {};
      ps.forEach(function (p) { var f = p.getAttribute('data-af'); if (f) co[f] = 1; });
      var thua = [], xet = 0;
      [].forEach.call(D.querySelectorAll('section'), function (sec) {
        var fs = {};
        [].forEach.call(sec.querySelectorAll('.aud.pbig[data-file]'), function (b) {
          var f = b.getAttribute('data-file'); if (co[f]) fs[f] = 1; });
        if (Object.keys(fs).length < 2) return;
        xet++;
        var neo = {};
        [].forEach.call(sec.querySelectorAll('[data-loi]'), function (q) {
          q.getAttribute('data-loi').split(',').forEach(function (x) {
            var p = ps[parseInt(x, 10) - 1], f = p && p.getAttribute('data-af');
            if (f) neo[f] = 1; }); });
        if (Object.keys(neo).length === 1)
          thua.push(String(sec.getAttribute('data-label') || '?').slice(0, 26));
      });
      if (!xet) return { ten: 'Mỗi slide một part', tt: 'chua',
        vi: 'không slide nào có nút của hai part' };
      return { ten: 'Mỗi slide một part', tt: thua.length ? 'xau' : 'ok',
        vi: thua.length
          ? (thua.length + ' slide chỉ dạy một part mà còn nút part kia: '
             + thua.slice(0, 4).join(' · '))
          : xet + ' slide có hai part — slide nào cũng thật sự dùng cả hai' };
    });
  }

  /* ⑳ NEO CÂU NGHE — ba lỗi thầy bắt 23/09:
     · neo trỏ vào dòng không có / dòng của part đã bỏ khỏi slide (bấm
       số câu ra dòng bị giấu) → ĐỎ
     · khung phát (data-cum-t) dài hơn 30 s (Ch2 L3-13 từng 82 s) → cần xem
     · cụm tô xanh CỤT — dừng ở chữ chức năng («can control the») → cần xem
     Đúng Ý hay không là việc người đọc — không phép nào ra đỏ vì Ý. */
  function pNeoNghe() {
    return anToan('Neo câu nghe', function () {
      var ps = dongLoi();
      var qs = [].slice.call(D.querySelectorAll('[data-loi]'));
      if (!qs.length || !ps.length) return { ten: 'Neo câu nghe', tt: 'chua',
        vi: 'bài không có câu nghe neo vào lời thoại' };
      var hong = [], dai = [], cut = [], coLoi = {};
      ps.forEach(function (p) { var f = p.getAttribute('data-af'); if (f) coLoi[f] = 1; });
      qs.forEach(function (q) {
        var sec = q.closest ? q.closest('section') : null;
        var no = q.querySelector('.qno');
        var ten = (no ? no.textContent : '?').trim();
        /* chỉ tính nút mà file CÓ lời riêng. A1 Ch6 L3 (đo 23/09): slide Q1–2
           phát 06a = trọn bài, không có dòng lời riêng; lời nằm ở 06b/06c/06d
           → neo vào dòng 06b là ĐÚNG. Khối lọc VA-MOTPART cũng hiện hết lời
           khi file trên slide không có lời — phép phải nói cùng một luật. */
        var fs = {};
        if (sec) [].forEach.call(sec.querySelectorAll('[data-file]'), function (b) {
          var f = b.getAttribute('data-file'); if (coLoi[f]) fs[f] = 1; });
        q.getAttribute('data-loi').split(',').forEach(function (x) {
          var n = parseInt(x, 10), p = ps[n - 1];
          if (!p) { hong.push('câu ' + ten + '→dòng ' + x + ' (không có)'); return; }
          var f = p.getAttribute('data-af');
          /* ==VA-TUKIEMGIA3-31-12== câu hỏi CẢ BÀI («main idea of the whole discussion») neo về đoạn đầu là đúng; bấm 🎧 Nghe lại phát đúng tệp ấy (A1 LS Ch7 L3 câu 12) */
          if (f && Object.keys(fs).length && !fs[f] && !/\bwhole\b|main idea/i.test(q.textContent || ''))
            hong.push('câu ' + ten + '→dòng ' + n + ' (file không có nút trên slide)');
        });
        var t = (q.getAttribute('data-cum-t') || '').split('-').map(parseFloat);
        if (t.length === 2 && t[1] - t[0] > 30) dai.push('câu ' + ten + ' ' + (t[1] - t[0]).toFixed(0) + ' s');
        /* cụm CỤT = kết thúc bằng chữ chức năng («can control the», «a lot
           of», «ways to», «to widen the» — bản soi 23/09). Cụm ngắn mà đủ
           nghĩa («sleep better», «insects») KHÔNG tính — bản đầu đếm ≤ 3 chữ
           và báo nhầm đúng những đáp án điền từ ấy. */
        (q.getAttribute('data-cum') || '').split('|').forEach(function (c) {
          var w = c.split(':').slice(1).join(':').trim().toLowerCase().split(/\s+/);
          /* ==VA-SOICUT-06-10== cụm chạm CUỐI câu thoại («I’m not so sure about that.») thì đủ câu, không cụt */
          var p9 = ps[parseInt(c, 10) - 1], cuoi = p9 ? String(p9.textContent || '').toLowerCase().replace(/[\u2019']/g, '\'').replace(/[\s.!?,\u2026\u201d]+$/, '') : '';
          var lw = String(w[w.length - 1] || '').replace(/[\u2019']/g, '\'').replace(/[.!?,\u2026]+$/, '');
          if (c && lw && cuoi.length >= lw.length && cuoi.slice(cuoi.length - lw.length) === lw && !/[a-z']$/.test(cuoi.slice(0, cuoi.length - lw.length))) return;
          if (c && /^(the|a|an|of|to|and|or|is|are|was|were|be|in|on|at|for|with|that|this|than|as|by|from|can|will)$/
                .test(w[w.length - 1] || '')) cut.push('câu ' + ten + ' «' + w.join(' ') + '»');
        });
      });
      if (hong.length) return { ten: 'Neo câu nghe trỏ đúng dòng', tt: 'xau',
        vi: hong.length + ' neo hỏng: ' + hong.slice(0, 4).join(' · ') };
      if (dai.length || cut.length) return { ten: 'Neo câu nghe', tt: 'chua',
        vi: 'cần xem: ' + (dai.length ? 'khung phát dài ' + dai.slice(0, 3).join(', ') + '; ' : '')
          + (cut.length ? 'cụm tô xanh cụt (dừng ở chữ chức năng) ' + cut.slice(0, 3).join(', ') : '') };
      return { ten: 'Neo câu nghe trỏ đúng dòng', tt: 'ok',
        vi: qs.length + ' câu · neo nào cũng có dòng, dòng thuộc file trên slide' };
    });
  }


  /* ══ VA-TUKIEMPHONE-10-12 · hai phép từ đợt quét 69 trang A2 điện thoại (sổ LOI CAN THEM VAO NUT SOI 10/12) ══
     CHỈ ĐỌC: không cuộn trang — tính vị trí chữ KHI ĐÃ KÉO HẾT XUỐNG bằng số học. */
  /* ==VA-PNOICHE-13-12== khung cuộn dọc gần nhất (trong slide) của một phần tử, hoặc null */
  function khCuonCha(t, sl) {
    for (var p = t.parentElement; p && p !== sl.parentElement; p = p.parentElement) {
      var c = getComputedStyle(p);
      if (/(auto|scroll)/.test(c.overflowY) && p.scrollHeight > p.clientHeight + 2) return p;
    }
    return null;
  }
  function pNoiChe() {
    var TEN = 'Lớp nổi không che chữ (kể cả khi kéo hết xuống)';
    return anToan(TEN, function () {
      var sl = khSlide(); if (!sl) return { ten: TEN, tt: 'chua', vi: 'không thấy slide đang mở' };
      var H = W.innerHeight, de = D.scrollingElement || D.documentElement;
      var conCuon = Math.max(0, de.scrollHeight - H - (W.scrollY || de.scrollTop || 0));
      var noi = [].filter.call(D.body.querySelectorAll('*'), function (e) {
        if (sl.contains(e) || e.contains(sl) || !khThay(e)) return false;
        if (e.closest && e.closest('#tkHop,#tkNut,[id^="tk"]')) return false;
        var c = getComputedStyle(e); if (c.position !== 'fixed') return false;
        if (/Không tìm thấy audio|Đăng nhập/.test(e.textContent || '')) return false;
        var r = e.getBoundingClientRect(); return r.width > 10 && r.height > 10 && r.width < W.innerWidth * 0.98 && r.top > H * 0.4;
      }).map(function (e) { return [e, e.getBoundingClientRect()]; });
      if (!noi.length) return { ten: TEN, tt: 'ok', vi: 'không có nút nổi ở nửa dưới màn' };
      var bi = [];
      [].forEach.call(sl.querySelectorAll('*'), function (t) {
        if (bi.length > 2 || !khThay(t)) return;
        if (![].some.call(t.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })) return;
        /* ==VA-PNOICHE-13-12== chữ trong CỘT TỰ CUỘN: có vị trí cuộn nào đưa chữ ra khỏi lớp nổi không (số cuộn × tỉ lệ thu) */
        var a = t.getBoundingClientRect(), h = a.height, aT = a.top - conCuon, sc = khCuonCha(t, sl), cr = sc && sc.getBoundingClientRect();
        noi.forEach(function (fr) {
          var r = fr[1], ix = Math.min(a.right, r.right) - Math.max(a.left, r.left), che;
          if (ix <= 4 || bi.length > 2) return;
          if (sc) {
            var k = sc.clientHeight ? cr.height / sc.clientHeight : 1, rem = (sc.scrollHeight - sc.clientHeight - sc.scrollTop) * k,
                lo = aT - rem, hi = aT + sc.scrollTop * k, bT = cr.top - conCuon, bB = Math.min(cr.bottom - conCuon, r.top);
            che = !(Math.max(lo, bT) <= Math.min(hi, bB - 0.7 * h));
          } else {
            var iy = Math.min(aT + h, r.bottom) - Math.max(aT, r.top);
            che = iy > 4 && ix * iy > 0.3 * a.width * h;
          }
          if (che)
            bi.push('«' + (t.textContent || '').trim().slice(0, 22) + '» dưới «' + (fr[0].textContent || fr[0].id || '').trim().slice(0, 18) + '»');
        });
      });
      return { ten: TEN, tt: bi.length ? 'xau' : 'ok',
        vi: bi.length ? bi.join(' · ') + ' — kéo hết xuống vẫn bị che (VA-PHIEUNOI / VA-PHONEA2)' : noi.length + ' nút nổi, không che chữ nào' };
    });
  }
  function pNutNho() {
    var TEN = 'Nút đủ to để chạm (điện thoại)';
    return anToan(TEN, function () {
      if (W.innerWidth > 700) return { ten: TEN, tt: 'chua', vi: 'chỉ đo trên màn hẹp (≤ 700px) — mở trên điện thoại hoặc thu cửa sổ' };
      var sl = khSlide(); if (!sl) return { ten: TEN, tt: 'chua', vi: 'không thấy slide đang mở' };
      var nho = [], vua = [], so = 0;
      [].forEach.call(sl.querySelectorAll('button,[onclick],[role="button"]'), function (e) {
        if (!khThay(e)) return; so++;
        var r = e.getBoundingClientRect(), m = Math.min(r.width, r.height);
        var ten = '«' + ((e.textContent || e.title || '').trim().slice(0, 14) || e.className) + '» ' + Math.round(r.width) + '×' + Math.round(r.height);
        if (m < 24) { if (nho.length < 4) nho.push(ten); } else if (m < 32 && vua.length < 3) vua.push(ten);
      });
      if (!so) return { ten: TEN, tt: 'chua', vi: 'slide này không có nút' };
      return { ten: TEN, tt: nho.length ? 'xau' : (vua.length ? 'chua' : 'ok'),
        vi: nho.length ? 'dưới 24px: ' + nho.join(' · ') : vua.length ? 'hơi nhỏ (24–32px): ' + vua.join(' · ') : so + ' nút đủ to' };
    });
  }
  function chay() {
    nap();
    var h = D.getElementById('tkHop');
    if (!h) {
      h = D.createElement('div'); h.id = 'tkHop';
      D.body.appendChild(h);
    }
    var kq = PHEP.map(function (f) { return f(); });
    /* xau/chua không đếm ở đây nữa: dòng đầu do capTieuDe() tính lại
       mỗi khi một phép async điền xong, và nó đọc thẳng các dòng trong
       bảng — một nguồn số duy nhất thay vì hai chỗ đếm dễ lệch nhau. */
    var html = '<button class="dong" id="tkDong">Đóng ✕</button>'
      + '<button class="dong" id="tkChep" style="margin-right:8px">📋 Chép lỗi</button>'
      + '<h3>🩺 Tự kiểm · đang tính…</h3>';
    kq.forEach(function (x) {
      html += '<div class="d ' + x.tt + '">'
        + (x.tt === 'ok' ? '✓ ' : x.tt === 'xau' ? '✗ ' : '… ')
        + x.ten + '<span class="vi">' + String(x.vi || '')
          .replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></div>';
    });
    /* ba phép CẦN MẠNG — vẽ chỗ trống trước, điền sau khi đo xong. Nếu
       chờ chúng rồi mới vẽ thì mạng lớp yếu là bảng treo giữa buổi. */
    html += '<div class="d chua" id="tkMang">… Mạng tới máy chủ'
      + '<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tkDongHo">… Đồng hồ máy'
      + '<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tkEm">… Bản học sinh của bài này'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-SOIDP-26-09== · bản dự phòng lam-*.html */
      + '<div class="d chua" id="tkDp">… Bản dự phòng của bài này'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-TUKIEMTHU-27-09== · bài nói tại lớp (🎙 · 📥) */
      + '<div class="d chua" id="tkThu">… Bài nói tại lớp: trang em ↔ deck'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-TUKIEMNOI-27-09== · hai lỗi thầy bắt 27/09 (sổ LOI CAN THEM VAO NUT SOI) */
      + '<div class="d chua" id="tkNgheLai">… Em nghe lại bài vừa thu không bị ngắt'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkOLop">… Nút ⊘ bài nói · ô lớp cập nhật được'
      + '<span class="vi">đang đo…</span></div>'
      /* ==VA-TUKIEMTB-28-09== · ba lỗi trang TIẾN BỘ / đường vào bài thầy bắt 28/09 (sổ LOI CAN THEM VAO NUT SOI · T1 T2 T4) */
      + '<div class="d chua" id="tkTbExtra">… «Làm phần Extra» không bị kéo về câu luyện cũ'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkTbDoiEm">… Trang tiến bộ: chạm tên để đổi em'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkTbNut">… Trang tiến bộ: nút ôn mở bài ĐÚNG em, ở chế độ ở nhà'
      + '<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-TUKIEM29-29-09== · bảy lỗi thầy bắt 29/09 (sổ LOI CAN THEM VAO NUT SOI) — «đưa các lỗi lúc nãy vào nút kiểm tra lỗi» */
      + '<div class="d chua" id="tk29a">… 🔁 tấm phủ: ô 📊 không lẫn nhãn với ô 📚<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tk29b">… Công bố đáp án theo BUỔI (bấm ▶ Bắt đầu buổi là máy em về trắng)<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tk29c">… Bạn thử (THỬ 1 · THỬ 2) không thành «em chưa xếp đội»<span class="vi">đang hỏi máy chủ…</span></div>'
      + '<div class="d chua" id="tk29d">… Trang em: hộp đăng nhập (không ô trống lạ · lớp đóng mở ra ô PIN)<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tk29e">… Trang em: số câu xanh theo lớp + buổi · công bố thì KHOÁ chọn lại<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tk29f">… Trang em: 🔁 tự sang/tự về · làm lại trên lớp không tính bài tập về nhà<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tk29g">… Trang em: slide Nói — từ khoá bước 2 đứng yên khi cuộn<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-SOIMOI-03-10== · lỗi thầy bắt 02–03/10 (sổ LOI CAN THEM VAO NUT SOI) — «cập nhật các lỗi mới nhất vào nút soi lỗi» */
      + '<div class="d chua" id="tkMoiOn">… Khung ôn 🔁: «x/y wrong» tươi theo bài nộp mới<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tkMoiQr">… Chip 👥 không bị thẻ QR che<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tkMoiKey">… 🔑 từng câu: câu chưa bấm không lộ đáp án<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tkMoiQopt">… Phương án trắc nghiệm không vỡ cột<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkMoiPhay">… Không có dấu cách trước dấu phẩy<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkMoiNopLai">… Trang em: luyện lại 🔁 xong TỰ NỘP<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkMoiNghe">… Trang em: nút 🎧 nghe lại tới đúng chỗ<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tkMoiGap">… Trang em: ô chọn từ không tràn mép điện thoại<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-SOI0610-06-10== · lỗi thầy bắt 06/10 */
      + '<div class="d chua" id="tk06Dang">… Công bố đáp án: chỉ khoá câu ĐANG hiện đáp án<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tk06Qt">… Chữ câu hỏi không nhỏ hơn chữ lựa chọn<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tk06Neo">… Chỉ đáp án bài nghe: neo trỏ đúng dòng lời thoại<span class="vi">đang đo…</span></div>'
      + '<div class="d chua" id="tk06Em">… Trang em: thầy tắt đáp án là em làm và nộp được<span class="vi">đang tải bản trên mạng…</span></div>'
      + '<div class="d chua" id="tk06Top">… Viên 🏆 Top tháng không bị thẻ QR / chip 👥 đè<span class="vi">đang đo…</span></div>'   /* ==VA-SOI0610B-06-10== */
      /* ==VA-SOIDAPAN-04-10== · đáp án deck ↔ trang em chấm (Phát Âm) */
      + '<div class="d chua" id="tkDapAn">… Đáp án deck = đáp án trang em chấm<span class="vi">đang tải bản trên mạng…</span></div>'
      /* ==VA-DOSAU8-21-09== · ==VA-DOSAU9-21-09== hai ô nữa cần mạng */
      + '<div class="d chua" id="tkTieng">… Tiếng có thật sự kêu được'
      + '<span class="vi">đang thử tải vài file tiếng…</span></div>'
      + '<div class="d chua" id="tkWeb">… Bản trên web có mới bằng deck này'
      + '<span class="vi">đang đọc version.txt…</span></div>'
      /* ==VA-TIENGKHOP-23-09== · tiếng mẫu ↔ chữ trên slide */
      + '<div class="d chua" id="tkKhop">… Tiếng mẫu khớp chữ trên slide'
      + '<span class="vi">đang đọc độ dài file tiếng…</span></div>';
    h.innerHTML = html;
    h.classList.add('on');
    var d = D.getElementById('tkDong');
    if (d) d.addEventListener('click', function () { h.classList.remove('on'); });
    var c = D.getElementById('tkChep');
    if (c) c.addEventListener('click', function (e) { e.stopPropagation(); chepLoi(); });
    SO.emLoi = null; SO.dpLoi = null;   /* ==VA-SOIDP-26-09== */
    capTieuDe();
    try { doXa(); } catch (_) {}
    try { doKhop(); } catch (_) {}
  }

  /* ══ PHÉP CẦN MẠNG ═════════════════════════════════════════════════
     Thầy 20/09 đồng ý cho bảng này gọi mạng, với điều kiện CHỈ ĐỌC.
     Không POST, không ghi, không đụng dữ liệu của em. */

  function ve(id, tt, ten, vi) {
    var e = D.getElementById(id);
    if (!e) return;
    e.className = 'd ' + tt;
    e.innerHTML = (tt === 'ok' ? '✓ ' : tt === 'xau' ? '✗ ' : '… ') + ten
      + '<span class="vi">' + String(vi).replace(/&/g, '&amp;')
        .replace(/</g, '&lt;') + '</span>';
    capTieuDe();
  }

  /* ── DÒNG ĐẦU: thống kê CẢ HAI BÊN ───────────────────────────────────
     Thầy 20/09: *"tóm tắt thống kê lỗi cho cả deck học sinh lẫn thầy
     ngay dòng đầu tiên nhé."* Ba dòng cuối đo qua mạng nên tới muộn —
     mỗi lần một dòng được điền thì tính lại dòng đầu, chứ không chốt
     một con số rồi để nó nói dối suốt phần còn lại. */
  var SO = { emLoi: null };

  function capTieuDe() {
    var h = D.getElementById('tkHop');
    var e = h && h.querySelector('h3');
    if (!e) return;
    var xau = 0, chua = 0;
    [].forEach.call(h.querySelectorAll('.d'), function (d) {
      if (d.id === 'tkEm' || d.id === 'tkDp') return;   /* bên em · bản dự phòng đếm riêng */
      if (/\bxau\b/.test(d.className)) xau++;
      else if (/\bchua\b/.test(d.className)) chua++;
    });
    var em = SO.emLoi;
    e.innerHTML = '🩺 Tự kiểm · <b>deck thầy: '
      + (xau ? xau + ' lỗi' : 'không lỗi') + '</b>'
      + (chua ? (' · ' + chua + ' chưa đo được') : '')
      + ' · <b>bản học sinh: '
      + (em === null ? 'đang đo…' : (em ? em + ' lỗi' : 'không lỗi')) + '</b>'
      + (SO.dpLoi === undefined ? '' : (' · <b>bản dự phòng: '   /* ==VA-SOIDP-26-09== */
        + (SO.dpLoi === null ? 'đang đo…' : (SO.dpLoi ? SO.dpLoi + ' lỗi' : 'không lỗi')) + '</b>'));
  }

  /* ── NÚT CHÉP LỖI ───────────────────────────────────────────────────
     Thầy 20/09: *"tạo nút để copy lỗi để gửi đi cho agent AI sửa nữa."*
     Chép CHỖ HỎNG + đủ bối cảnh để phiên sau khỏi hỏi lại: tên file, mã
     bài, mã lớp, số dấu bản dựng, giờ. Bỏ các dòng ✓ — chúng chỉ làm
     loãng, và cái người đọc cần là chỗ hỏng.
     ⚠ file:// không cho dùng navigator.clipboard ở nhiều bản Chrome, nên
     có đường lùi bằng textarea + execCommand. Không có đường lùi thì nút
     này im lặng vô dụng đúng lúc cần. */
  function chepLoi() {
    var h = D.getElementById('tkHop');
    if (!h) return;
    var dong = [];
    [].forEach.call(h.querySelectorAll('.d'), function (d) {
      if (/\bok\b/.test(d.className)) return;
      /* nodeValue đã mang sẵn «✗ » hoặc «… » — thêm tiền tố nữa thì
         bản chép ra «✗ ✗ Khoá Supabase». Cắt ký hiệu cũ rồi đặt lại. */
      var ten = (d.childNodes[0] && d.childNodes[0].nodeValue || '')
                  .replace(/^[✓✗…]\s*/, '').trim();
      var vi = d.querySelector('.vi');
      dong.push((/\bxau\b/.test(d.className) ? '✗ ' : '… ') + ten
                + (vi ? ('\n     ' + vi.textContent.trim()) : ''));
    });
    var ok = h.querySelectorAll('.d.ok').length;
    var t = ['🩺 TỰ KIỂM — ' + (D.title || '') ,
      /* deck Phát Âm không có data-lesson — in «bài ? · lớp —» chỉ làm
         người đọc tưởng đang thiếu dữ liệu. Có thì ghi, không thì thôi. */
      (function () {
        var ma = (D.body.getAttribute('data-lesson') || '').trim(), r = [];
        if (ma) r.push('bài ' + ma);
        try {
          var l = ma && localStorage.getItem('chieu:lop:' + ma);
          if (l) r.push('lớp ' + l);
        } catch (_) {}
        r.push(new Date().toLocaleString('vi-VN'));
        return r.join(' · ');
      })(),
      ''].concat((function () {   /* ==VA-TBCHEP2-28-09== mục TIẾN BỘ lên đầu — ở cuối thầy lướt qua mất */
        var r = [], n = 0, co = 0;
        ['tkTbExtra', 'tkTbDoiEm', 'tkTbNut'].forEach(function (id) {
          var d = D.getElementById(id); if (!d) return; co++;
          var qua = /\bok\b/.test(d.className); if (qua) n++;
          var v = d.querySelector('.vi');
          r.push((qua ? '✓ ' : /\bxau\b/.test(d.className) ? '✗ ' : '… ')
                 + (d.childNodes[0] && d.childNodes[0].nodeValue || '').replace(/^[✓✗…]\s*/, '').trim()
                 + (v ? ('\n     ' + v.textContent.trim()) : ''));
        });
        return co ? ['🩺 TRANG TIẾN BỘ / ĐƯỜNG VÀO BÀI: ' + n + '/' + co + ' qua' + (n === co ? ' ✓' : ' — xem dòng ✗/…')].concat(r, ['']) : [];
      })(), [ok + ' phép qua ✓ · ' + dong.length + ' chỗ cần xem:', ''], dong).join('\n');
    var xong = function (duoc) {
      var n = D.getElementById('tkChep');
      if (!n) return;
      n.textContent = duoc ? '✓ Đã chép' : '✗ Chép không được';
      setTimeout(function () { n.textContent = '📋 Chép lỗi'; }, 2000);
    };
    try {
      if (W.navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(function () { xong(1); },
                                              function () { xong(cu(t)); });
        return;
      }
    } catch (_) {}
    xong(cu(t));
  }

  function cu(t) {                      /* đường lùi cho file:// */
    try {
      var ta = D.createElement('textarea');
      ta.value = t;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      D.body.appendChild(ta); ta.select();
      var duoc = D.execCommand && D.execCommand('copy');
      D.body.removeChild(ta);
      return duoc;
    } catch (_) { return false; }
  }

  function khoaSB() {
    var m = D.querySelector('meta[name="sb-key"]');
    return (m && m.content) || W.__SB_KEY || '';
  }

  /* ⑯ ==VA-TIENGKHOP-23-09== TIẾNG MẪU ↔ CHỮ TRÊN SLIDE.
     Thầy 23/09 (ảnh tab 1, đồng hồ «0:14 / 0:14»): *"hiện tại tiếng và
     hình không khớp"* — rồi: *"thêm tiếng và chữ không khớp nhau thành 1
     lỗi để soi khi bấm nút soi nhé."*
     Hôm ấy chữ là câu B MỚI (file mới 13,17 s) mà máy phát file CŨ
     14,76 s — bộ đệm 7 ngày của R2 giữ bản cũ ở CÙNG địa chỉ.
     ĐO: đọc độ dài của ĐÚNG file mà nút sẽ phát (gốc tuyệt đối + ?t=băm
     chữ, như VA-BAMCHU), so với mốc tô sáng CUỐI của chữ. Lệch > 0,8 s là
     tiếng một đằng chữ một nẻo.
     ⚠ CHỈ ĐO NÚT CÓ MỐC TÔ SÁNG. Nút câu hỏi không có mốc — so độ dài với
       số chữ là đoán, và một dòng đỏ đoán sai nguy hơn không có dòng nào.
     ⚠ CHỈ ĐỌC: tải phần đầu file (preload=metadata, tắt tiếng), không phát. */
  function doKhop() {
    var TEN = 'Tiếng mẫu khớp chữ trên slide';
    var nut = D.querySelector('[data-n4-nghe]');
    var cau = [].slice.call(D.querySelectorAll('[data-n4-cau]'));
    if (!nut || !cau.length) {
      ve('tkKhop', 'chua', TEN, 'bài này chưa có câu mẫu tô sáng để so');
      return;
    }
    var cuoi = 0;
    cau.forEach(function (c) {
      var x = parseFloat(c.getAttribute('data-kd'));
      if (x > cuoi) cuoi = x;
      [].forEach.call(c.querySelectorAll('[data-kwd]'), function (w) {
        var y = parseFloat(w.getAttribute('data-kwd'));
        if (y > cuoi) cuoi = y;
      });
    });
    if (!(cuoi > 0)) {
      ve('tkKhop', 'chua', TEN, 'câu mẫu chưa có mốc tô sáng');
      return;
    }
    if (!W.__bamChu) {
      ve('tkKhop', 'xau', TEN, 'địa chỉ tiếng không mang dấu băm chữ — sinh '
        + 'lại tiếng thì máy vẫn phát bản cũ tới 7 ngày (thiếu VA-BAMCHU)');
      return;
    }
    var chu = cau.map(function (c) { return c.textContent; }).join(' ');
    var u = 'https://audio.thaycong.com/noimau/'
      + nut.getAttribute('data-n4-nghe') + '-mau.mp3?t=' + W.__bamChu(chu);
    var a, xong = false;
    function bao(tt, vi) {
      if (xong) return;
      xong = true;
      try { a.removeAttribute('src'); a.load(); } catch (_) {}
      ve('tkKhop', tt, TEN, vi);
    }
    try {
      a = new W.Audio();
      a.preload = 'metadata';
      a.muted = true;
    } catch (_) {
      ve('tkKhop', 'chua', TEN, 'máy này không tạo được Audio để đo');
      return;
    }
    a.addEventListener('loadedmetadata', function () {
      var d = a.duration;
      if (!isFinite(d) || !(d > 0)) return bao('chua', 'không đọc được độ dài file');
      var lech = Math.abs(d - cuoi);
      bao(lech > 0.8 ? 'xau' : 'ok',
        'file ' + d.toFixed(2) + ' s · chữ sáng tới ' + cuoi.toFixed(2) + ' s'
        + (lech > 0.8 ? ' — LỆCH ' + lech.toFixed(1) + ' s: tiếng đang phát '
          + 'KHÔNG phải bản của chữ trên slide (bản cũ còn trong bộ đệm, hoặc '
          + 'sinh tiếng mới mà chưa đo lại mốc tô sáng)' : ''));
    });
    a.addEventListener('error', function () {
      bao('chua', 'không tải được file tiếng — chưa có mạng, hoặc chưa bấm '
        + 'TAI TIENG LEN R2');
    });
    setTimeout(function () { bao('chua', 'quá 10 giây chưa tải được file tiếng'); }, 10000);
    a.src = u;
  }
  W.__tuKiemKhop = doKhop;

  function doXa() {
    var URL_SB = 'https://cshembjlifvknhsmucdz.supabase.co';
    var k = khoaSB();
    var t0 = Date.now();
    if (!k) {
      /* không có khoá KHÔNG phải lỗi mạng — deck Phát Âm không gọi máy
         chủ lần nào. Tô vàng «chưa đo được», đừng tô đỏ một thứ không
         hỏng. */
      ve('tkMang', 'chua', 'Mạng tới máy chủ',
         'trang này không có khoá nên không có gì để gọi');
      ve('tkDongHo', 'chua', 'Đồng hồ máy', 'cần khoá mới đo được');
    } else {
      /* HEAD + Prefer:count=exact — chỉ hỏi SỐ LƯỢNG, không tải một dòng
         dữ liệu nào của em về. */
      fetch(URL_SB + '/rest/v1/submissions?select=id&limit=1', {
        method: 'HEAD', headers: { apikey: k, Authorization: 'Bearer ' + k }
      }).then(function (r) {
        var ms = Date.now() - t0;
        ve('tkMang', r.ok ? 'ok' : 'xau', 'Mạng tới máy chủ',
           r.ok ? ('tới được · ' + ms + 'ms') :
           ('máy chủ trả HTTP ' + r.status + ' — bảng điểm và phiếu sẽ trống'));
        var dt = r.headers.get('date');
        if (!dt) { ve('tkDongHo', 'chua', 'Đồng hồ máy', 'máy chủ không gửi giờ'); return; }
        var lech = Math.round((Date.now() - new Date(dt).getTime()) / 1000);
        var xau = Math.abs(lech) > 120;
        ve('tkDongHo', xau ? 'xau' : 'ok', 'Đồng hồ máy khớp máy chủ',
           xau ? ('lệch ' + lech + ' giây — ô lọc «1 giờ qua» sẽ bỏ sót hoặc '
                  + 'nhặt nhầm bài nộp')
               : ('lệch ' + lech + ' giây'));
      }).catch(function (e) {
        ve('tkMang', 'xau', 'Mạng tới máy chủ',
           'KHÔNG TỚI ĐƯỢC — ' + String(e && e.message || e).slice(0, 60)
           + ' (mạng lớp chặn, hay máy đang offline?)');
        ve('tkDongHo', 'chua', 'Đồng hồ máy', 'chưa đo được vì không có mạng');
      });
    }
    soiBanEm();
    try { soiDuPhong(); } catch (_) {}   /* ==VA-SOIDP-26-09== */
    try { soiThuSlide(); } catch (_) {}   /* ==VA-TUKIEMTHU-27-09== */
    try { soiOLop(); } catch (_) {}       /* ==VA-TUKIEMNOI-27-09== */
    try { soiDapAn(); } catch (_) {}      /* ==VA-SOIDAPAN-04-10== */
    try { soiTienBo(); } catch (_) {}     /* ==VA-TUKIEMTB-28-09== */
    try { soi29(); } catch (_) {}         /* ==VA-TUKIEM29-29-09== */
    try { soiMoi(); } catch (_) {}        /* ==VA-SOIMOI-03-10== */
    try { soi0610(); } catch (_) {}       /* ==VA-SOI0610-06-10== */
    try { soiTieng(); } catch (_) {}
    try { soiWeb(); } catch (_) {}
  }

  /* ══ ⑭ TIẾNG CÓ THẬT SỰ KÊU ĐƯỢC ═══════════════════════════════════
     ==VA-DOSAU8-21-09==
     ~6 mục của sổ, trong đó 04–06/09 BA LƯỢT LIỀN tôi đếm file trong thư
     mục rồi kết luận «nút loa chạy» — ba lượt ấy thầy bấm mới ra là chết.
     Sai một chữ trong tên file thì nút 🔊 lặng lẽ rơi về giọng máy: không
     lỗi, không dòng đỏ, chỉ có em học sai âm.

     Vì sao hai phép tiếng phía trên không thay được: chúng soi thẻ
     <audio> TĨNH. Deck Phát Âm có ĐÚNG 0 thẻ ấy và 1.961 đường tiếng
     dựng lúc chạy bằng `new Audio(BASES[i] + fn)` — tức khoá lấy tiếng
     làm nội dung chính là khoá không được đo gì.

     ⚠ ĐO BẰNG new Audio(), KHÔNG BẰNG fetch. Trang tải tiếng bằng thẻ
       audio nên không vướng CORS; fetch sang audio.thaycong.com thì
       vướng, và một phép đo chết vì CORS sẽ tô đỏ cả những file lành.
     ⚠ KHÔNG GỌI play(). preload='metadata' hỏi đúng một câu «lấy được
       file không», và không phát tiếng ra loa giữa buổi dạy.
     ⚠ ĐÂY LÀ CHỖ BẮT ĐƯỢC CACHE ĐỘC 09/09: Cloudflare trả TRANG 404 CŨ
       kèm HTTP 200 và `cf-cache-status: HIT`. Mã 200 nói dối, nhưng
       trình duyệt vẫn không giải nổi cái HTML ấy thành tiếng → error.
       Nên phải đo bằng thứ PHÁT được, không bằng mã trả về. */
  function soiTieng() {
    var src = sach(D.documentElement.innerHTML);
    /* ⚠ ĐỌC ĐÚNG DANH SÁCH `BASES` CỦA DECK, ĐỪNG CHỈ TÌM MỘT BASE
       TUYỆT ĐỐI. Bản đầu tìm `https://…/audio/`; deck Phát Âm có nên
       chạy, còn deck thầy A2 dùng BASES=['audio/','../A2 teacher
       decks/audio/','./'] — toàn đường tương đối — nên phép này tự
       loại mình với lời «deck đang mở bằng file://, không đo được».
       Mà deck thầy thì LÚC NÀO cũng mở bằng file://: nói cách khác nó
       không bao giờ chạy đúng ở chỗ cần nó nhất. Thầy bấm thử 15:22
       ngày 21/09 và dòng ấy hiện ra y như vậy.
       `new Audio()` trên file:// TẢI ĐƯỢC (khác fetch — media element
       không bị chặn như vậy); đó đúng là cách deck phát tiếng offline
       hằng ngày. Nên: thử LẦN LƯỢT từng base như chính deck làm, và
       chỉ kết luận hỏng khi MỌI base đều trượt. */
    var mb = src.match(/BASES\s*=\s*\[([^\]]*)\]/);
    var bases = [];
    if (mb) {
      (mb[1].match(/['"]([^'"]*)['"]/g) || []).forEach(function (x) {
        bases.push(x.slice(1, -1));
      });
    }
    var tuyet = src.match(/https?:\/\/[A-Za-z0-9.\-]+\/audio\//);
    if (tuyet && bases.indexOf(tuyet[0]) < 0) bases.push(tuyet[0]);
    if (!bases.length) bases = [''];
    var base = bases.join(' · ');
    /* ⚠ GOM TỪ DOM ĐANG SỐNG VÀ TỪ DỮ LIỆU DECK — KHÔNG QUÉT NGUYÊN VĂN.
       Hai lần thầy bấm thử 21/09 phơi ra hai lỗi của phép quét chữ:
       ① deck A2 báo đỏ «x.mp3» — chuỗi ấy nằm trong một LỜI CHÚ JS
          (`'audio/x.mp3' còn bên kia mang 'x.mp3' là hỏng lặng lẽ`).
          `sach()` chỉ bóc lời chú HTML. Lần thứ N nhà này vướng lời chú
          của chính mình.
       ② deck Phát Âm báo «bài này không có đường tiếng nào» trong khi
          file có 1.971 đường — vì 1.972 chuỗi ấy nằm NGOÀI thẻ template
          và biến khỏi DOM khi bundler thay `documentElement`. Đo được:
          trong template 4 · ngoài template 1.972.
       → Nguồn đúng là thứ ĐANG SỐNG lúc chạy: thuộc tính trên thẻ, và
         bảng tra giọng thật mà deck bày ra cửa `__giongThat`. */
    var rieng = {}, ds = [];
    function them(u) {
      u = String(u || '').trim();
      if (!u || !/\.mp3(\?|$)/i.test(u) || rieng[u]) return;
      rieng[u] = 1; ds.push(u);
    }
    try {
      [].forEach.call(D.querySelectorAll('[data-file],[data-af]'), function (e) {
        them(e.getAttribute('data-file') || e.getAttribute('data-af'));
      });
      [].forEach.call(D.querySelectorAll('audio[src],source[src]'), function (e) {
        them(e.getAttribute('src'));
      });
    } catch (_) {}
    /* bảng tra giọng thật của deck Phát Âm (VA-GIONGTHAT-18-08): tên
       file dựng lúc chạy từ nhãn nút nên KHÔNG có trên thẻ nào. Đọc
       thẳng bảng của deck — gọi vào nguồn sẵn có, không chép luật. */
    try {
      var mn = W.__giongThat;
      if (mn && typeof mn === 'object') {
        Object.keys(mn).forEach(function (k) {
          var v = mn[k];
          if (typeof v === 'string') { them(v); return; }
          if (v && typeof v === 'object') Object.keys(v).forEach(function (g) { them(v[g]); });
        });
      }
    } catch (_) {}
    if (!ds.length) {
      /* ⚠ NÓI ĐÚNG CÁI CHƯA ĐO ĐƯỢC. «Bài này không có đường tiếng nào»
         là một câu KHẲNG ĐỊNH, và nó đã sai trên deck Phát Âm — nơi có
         1.971 đường. Phân biệt «trang không dùng tiếng» với «tôi không
         với tới được danh sách». */
      var coNut = 0;
      try { coNut = D.querySelectorAll('[data-text],[data-file],[data-af]').length; }
      catch (_) {}
      ve('tkTieng', 'chua', 'Tiếng có thật sự kêu được',
         coNut ? ('thấy ' + coNut + ' nút tiếng nhưng không lấy được đường '
                  + 'dẫn nào — deck dựng tên file lúc chạy và chưa bày bảng '
                  + 'tra ra cửa `__giongThat`')
               : 'bài này không có nút tiếng nào'); return;
    }
    /* mọi địa chỉ deck SẼ thử cho một đường tiếng, đúng thứ tự của deck */
    function duong(u) {
      if (/^https?:/.test(u)) return [u];
      return bases.map(function (b) {
        return b + (b && /\/audio\/$/.test(b) ? u.replace(/^audio\//, '') : u);
      });
    }
    /* lấy mẫu RẢI ĐỀU, không lấy 8 cái đầu: file hỏng thường nằm ở bài
       vừa sinh tiếng, tức CUỐI danh sách.
       ⚠ VÀ PHẢI LẤY CẢ CÁI CUỐI CÙNG. Bản đầu chỉ nhảy theo bước
       `ceil(n/8)`, nên với 40 file nó lấy 0·5·10…35 và không bao giờ
       chạm 39 — đúng cái phần tử đáng ngờ nhất. Chốt ⑭i bắt được. */
    var mau = [], buoc = Math.max(1, Math.ceil(ds.length / 8));
    for (var i = 0; i < ds.length && mau.length < 7; i += buoc) mau.push(ds[i]);
    var cuoi = ds[ds.length - 1];
    if (mau.indexOf(cuoi) < 0) mau.push(cuoi);
    function thu1(u) {
      return new Promise(function (ok) {
        var a = new W.Audio(), xong = 0;
        var t = setTimeout(function () {
          if (xong) return; xong = 1;
          try { a.src = ''; } catch (_) {}
          ok({ u: u, tt: 'cham' });
        }, 8000);
        try {
          a.preload = 'metadata';
          a.onloadedmetadata = function () {
            if (xong) return; xong = 1; clearTimeout(t);
            ok({ u: u, tt: (a.duration > 0.05) ? 'ok' : 'rong', gi: a.duration });
          };
          a.onerror = function () {
            if (xong) return; xong = 1; clearTimeout(t); ok({ u: u, tt: 'hong' });
          };
          a.src = u;
        } catch (_) { if (!xong) { xong = 1; clearTimeout(t); ok({ u: u, tt: 'hong' }); } }
      });
    }
    /* ⚠ MỘT ĐƯỜNG TIẾNG = NHIỀU ĐỊA CHỈ. Deck thử lần lượt các base rồi
       mới bỏ cuộc (đó chính là `tryNext` của nó), nên phép đo cũng phải
       thế: base đầu trượt KHÔNG phải là hỏng. Đo theo base đầu thôi thì
       deck A2 báo đỏ toàn bộ, vì kho tiếng thật nằm ở base thứ hai. */
    function thu(u) {
      var dsu = duong(u), i = 0;
      return new Promise(function (xong) {
        (function tiep() {
          if (i >= dsu.length) { xong({ u: u, tt: 'hong' }); return; }
          thu1(dsu[i++]).then(function (r) {
            if (r.tt === 'ok' || r.tt === 'rong') { xong({ u: u, tt: r.tt, gi: r.gi }); return; }
            if (r.tt === 'cham' && i >= dsu.length) { xong({ u: u, tt: 'cham' }); return; }
            tiep();
          });
        })();
      });
    }
    Promise.all(mau.map(thu)).then(function (ra) {
      function loc(t) { return ra.filter(function (x) { return x.tt === t; }); }
      var hong = loc('hong'), rong = loc('rong'), cham = loc('cham');
      function ten(x) { return String(x.u).split('/').pop().slice(0, 28); }
      var xau = hong.concat(rong);
      ve('tkTieng', xau.length ? 'xau' : (cham.length ? 'chua' : 'ok'),
         xau.length ? 'Có file tiếng KHÔNG kêu được'
                    : 'Tiếng thật sự kêu được',
         (xau.length
            ? (xau.length + '/' + ra.length + ' file thử KHÔNG mở được: '
               + xau.slice(0, 4).map(ten).join(' · ')
               + ' — nút 🔊 của mấy chỗ ấy sẽ lặng lẽ rơi về giọng máy. ')
            : '')
         + 'thử ' + ra.length + '/' + ds.length + ' đường tiếng · '
         + bases.length + ' chỗ tìm (' + base + ')'
         + (cham.length ? (' · ' + cham.length + ' file quá 8 giây chưa về '
                           + '(mạng lớp yếu?)') : ''));
    });
  }

  /* ══ ⑮ BẢN TRÊN WEB CÓ MỚI BẰNG DECK NÀY ═══════════════════════════
     ==VA-DOSAU9-21-09==
     15/09 thầy sửa bốn lượt liên tiếp mà không thấy gì đổi — vì bản vá
     nằm trong `site/` và chưa ai bấm ĐƯA WEB LÊN; cả bốn lượt ấy tôi
     tưởng mình đang sửa sai chỗ. 06/09 thì ngược lại: đọc version.txt
     KHÔNG phá cache nên nhận về bản cũ và suýt báo «web chưa lên».
     Phép này hỏi đúng một câu: web đóng gói lúc nào, so với mốc mới nhất
     của deck đang mở. */
  function soiWeb() {
    fetch('https://ieltsonline.uk/version.txt?cb=' + Date.now())
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (t) {
        var m = t.match(/(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)/);
        var sf = (t.match(/so file\s*:\s*(\d+)/) || [])[1];
        if (!m) {
          ve('tkWeb', 'chua', 'Bản trên web',
             'đọc được version.txt nhưng không thấy ngày đóng gói'); return;
        }
        var web = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
        var ngayWeb = new Date(+m[1], +m[2] - 1, +m[3]);
        /* mốc bản dựng chỉ mang NGÀY-THÁNG, không mang năm.
           ⚠ LUẬT ĐÚNG LÀ «MỐC KHÔNG BAO GIỜ Ở TƯƠNG LAI», không phải một
             ngưỡng nửa năm tự đặt. Bản đầu lùi năm khi mốc cách web hơn
             183 ngày — nên mốc 28-12 với web đóng gói 30/09 (cách 89
             ngày) vẫn được coi là «sẽ tới», và deck nào mang mốc cuối
             năm ngoái cũng bị nhắc oan. Chốt ⑮f bắt được. Hôm nay là lằn
             ranh duy nhất không phải đoán. */
        var src = sach(D.documentElement.innerHTML);
        var homNay = new Date(); homNay.setHours(23, 59, 59, 0);
        var moi = null, tenMoi = '';
        (src.match(/VA-[A-Z0-9]+-\d\d-\d\d/g) || []).forEach(function (x) {
          var p = x.match(/-(\d\d)-(\d\d)$/);
          var d = new Date(homNay.getFullYear(), +p[2] - 1, +p[1]);
          if (d > homNay) d = new Date(homNay.getFullYear() - 1, +p[2] - 1, +p[1]);
          if (!moi || d > moi) { moi = d; tenMoi = x; }
        });
        var gio = m[3] + '/' + m[2] + ' ' + m[4] + ':' + m[5];
        var sau = moi && (moi - ngayWeb > 0);
        ve('tkWeb', sau ? 'chua' : 'ok',
           sau ? 'Deck này có bản vá SAU lần đưa web lên gần nhất'
               : 'Bản trên web không cũ hơn deck này',
           'web đóng gói ' + gio + (sf ? (' · ' + sf + ' file') : '')
           + (moi ? (' · mốc mới nhất của deck: ' + tenMoi) : '')
           + (sau ? ' — nếu bản vá ấy có động tới site/ thì bấm DUA WEB LEN '
                    + '(wrangler).bat, không thì bỏ qua dòng này' : ''));
      })
      .catch(function (e) {
        ve('tkWeb', 'chua', 'Bản trên web',
           'chưa đọc được version.txt (' + String(e && e.message || e).slice(0, 40)
           + ') — cần mạng');
      });
  }

  /* Thầy 20/09: *"nếu bấm nút đó mà soi luôn được deck học sinh thì càng
     tốt nhé."* Bản học sinh là FILE KHÁC, deck không mở DOM của nó được
     (file:// chặn iframe, https thì khác nguồn). Nên soi trên NGUYÊN VĂN
     bản đang chạy trên mạng — và nói thẳng ra rằng đây là đo trên chữ,
     không phải chạy trang. Thước không hứa điều nó chưa đo được. */
  /* ⚠ BỎ CHÍNH KHỐI NÀY RA TRƯỚC KHI DÒ BẤT CỨ CHUỖI NÀO. Khối tự kiểm
     có mặt trong CẢ bản em, và nó chứa nguyên văn các chuỗi nó đi tìm.
     20/09 thước báo đỏ «CÓ KHOÁ NGHE trong bản em — phải gỡ ngay»; đo
     lại thì số lần xuất hiện sau khi bỏ khối này ra là 0. Nó tìm thấy
     chính dòng mã của nó. Đây là lần thứ TÁM nhà này vướng bẫy ấy. */
  function boKhoiNay(t) {
    var i = t.indexOf('==VA-TUKIEM');
    if (i < 0) return t;
    /* ⚠ THẺ ĐÓNG CÓ BA LỐI VIẾT, và không thấy lối nào thì ĐỪNG CẮT GÌ.
       Bản đầu chỉ dò hai lối rồi `t.slice(0, i)` khi không thấy — với
       trang học sinh trên web (thẻ đóng escape thành `<\/script>`) nó
       cắt phăng 2/3 file, nên dòng «bản học sinh» báo liền ba thứ sai:
       thiếu khoá máy chủ, không có nút nộp, 0 câu. Đo lại file ấy: có
       đủ sb-key, scSend, data-qn. Thà dò thừa còn hơn cắt mất. */
    var j = -1;
    for (var k = 0; k < 3; k++) {
      var m = ['<\\u002Fscript>', '<\\/script>', '</' + 'script>'][k];
      var v = t.indexOf(m, i);
      if (v > 0 && (j < 0 || v < j)) j = v;
    }
    if (j < 0) return t;
    /* ⚠ CẮT TỪ THẺ MỞ, KHÔNG PHẢI TỪ GIỮA KHỐI. Mốc `==VA-TUKIEM…` nằm
       trong LỜI CHÚ, tức sau `<script>\n(function () {\n  /* `. Cắt từ
       đúng vị trí mốc thì phần mở ấy ở lại thành một khối cụt 21 ký tự,
       và chính thước này biên dịch nó rồi báo «1 khối JS VỠ CÚ PHÁP —
       nút nộp sẽ chết». Thầy nhận đúng dòng ấy lúc 11:11 ngày 21/09,
       trong khi trang trên mạng có 37 khối và KHÔNG khối nào vỡ (đo lại
       bằng trình duyệt). Lùi về thẻ mở gần nhất trước mốc. */
    var a = t.lastIndexOf('<script', i);
    if (a < 0 || i - a > 4000) a = i;
    return t.slice(0, a) + t.slice(j);
  }
  /* ⚠ ĐỪNG VIẾT `<` + `!--` LIỀN MẠCH TRONG MÃ NÀY. Rào cú pháp của nhà
     (t_cuphapdeck.js) bóc lời chú HTML TRƯỚC khi tách khối script — nó
     thấy hai dấu ấy trong regex và xoá mất cả đoạn, làm 249/249 deck
     báo «vỡ cú pháp» dù không deck nào vỡ. Dựng regex bằng chuỗi rời
     thì không công cụ nào hiểu nhầm nữa. */
  var RE_CHU = new RegExp('<' + '!--[\\s\\S]*?--' + '>', 'g');
  function boLoiChu(t) { return t.replace(RE_CHU, ''); }
  function sach(t) { return boLoiChu(boKhoiNay(t)); }

  function soiBanEm() {
    var src = D.documentElement.innerHTML;
    var m = src.match(/thaycong\.com\/(hoc-[a-z0-9-]+)/i);
    if (!m) { ve('tkEm', 'chua', 'Bản học sinh', 'không thấy địa chỉ bản em trong deck'); return; }
    var u = 'https://ieltsonline.uk/' + m[1] + '.html?cb=' + Date.now();
    fetch(u).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (t0) {
      var t = sach(t0);
      var loi = [], nhac = [];
      /* ① cú pháp: biên dịch từng khối script mà KHÔNG chạy nó.
         ⚠ LỌC THEO `type`, đừng lọc theo nội dung. Bản đầu chỉ bỏ khối
         nào có chữ «__bundler» bên trong — mà kho ảnh của bundler là
         JSON thuần, không chứa chữ ấy, nên `new Function(json)` ném và
         thước báo «1 khối JS VỠ CÚ PHÁP · nút nộp sẽ chết». Không có
         khối nào vỡ cả. */
      var re = /<script([^>]*)>([\s\S]*?)<\/script>/gi, mm, vo = 0;
      while ((mm = re.exec(t))) {
        var thuoc = mm[1] || '', ruot = mm[2] || '';
        if (/\bsrc=/i.test(thuoc)) continue;
        var ty = (thuoc.match(/type=["']?([^"'\s>]+)/i) || [])[1] || '';
        if (ty && !/^(text\/javascript|application\/javascript|module)$/i.test(ty))
          continue;                       /* JSON, template… không phải JS */
        if (ruot.length < 20) continue;
        try { new Function(ruot); } catch (_) { vo++; }
      }
      if (vo) loi.push(vo + ' khối JS VỠ CÚ PHÁP — nút nộp sẽ chết');
      /* ② khoá gửi bài.
         ⚠ ĐỪNG ÁP KHUÔN TỔNG QUÁT LÊN TRANG PHÁT ÂM. Trang bài của hai
         khoá KHÁC KHUÔN: Tổng Quát để khoá ở thẻ meta `sb-key`, đánh số
         câu bằng `data-qn`, nút nộp tên `scSend`. Trang Phát Âm chép
         khoá thẳng vào mã (25 chuỗi JWT), đánh số câu bằng `data-cau`,
         và nút nộp mang tên khác. Bản đầu của phép này báo trang Phát Âm
         «THIẾU khoá · không nút nộp · 0 câu» — cả ba đều đúng về CHỮ và
         sai về NGHĨA. Nay nhận cả hai khuôn. */
      var coKhoa = t.indexOf('sb-key') >= 0 || /eyJ[A-Za-z0-9_\-]{30,}/.test(t);
      var coGoi = t.indexOf('rest/v1') >= 0;
      if (coGoi && !coKhoa) loi.push('THIẾU khoá máy chủ — em nộp không lên');
      /* ③ khoá nghe không bao giờ được lọt sang bản em */
      if (/KHOA_NGHE|khoa_nghe/.test(t)) loi.push('CÓ KHOÁ NGHE trong bản em — phải gỡ ngay');
      /* ④ số câu — ĐO CÙNG MỘT PHÉP Ở HAI BÊN. Bản đầu so «đếm chữ bên
         em» với «đếm DOM bên thầy» (52 với 43) rồi kêu lệch; hai con số
         ấy chưa bao giờ so được với nhau. Đo chữ cả hai thì 50 = 50. */
      var cauEm = (t.match(/data-qn=/g) || []).length
                || (t.match(/data-cau=/g) || []).length;
      var thay = sach(src);
      var cauThay = (thay.match(/data-qn=/g) || []).length
                 || (thay.match(/data-cau=/g) || []).length;
      if (cauEm && cauThay && cauEm !== cauThay)
        nhac.push('số câu lệch: bản em ' + cauEm + ' · deck thầy ' + cauThay);
      /* ⑤ nút nộp — chỉ đòi ở trang CÓ câu chấm điểm kiểu Tổng Quát.
         Trang Phát Âm nộp bằng khối khác, không có tên nút ấy. */
      if (t.indexOf('data-qn=') >= 0 && t.indexOf('scSend') < 0
          && t.indexOf('cSend') < 0)
        loi.push('không thấy nút nộp trong bản em');
      var dau = {}; (t.match(/VA-[A-Z0-9]+-\d\d-\d\d/g) || [])
        .forEach(function (x) { dau[x] = 1; });
      /* ==VA-DOSAU10-21-09== · MỐC THẦY CÓ MÀ EM THIẾU.
         Bản cũ chỉ ĐẾM dấu bản dựng bên em — một con số không trả lời
         được câu duy nhất đáng hỏi: bản vá hôm nay đã sang tới em chưa.
         19/09 đúng chỗ này: deck thầy và web đã vá VA-MENUCHU-15-09, còn
         95 file Zalo thì quên, và không phép đo nào kêu lên.
         ⚠ CHỈ NHẮC, KHÔNG TÔ ĐỎ. Nhiều bản vá CỐ Ý chỉ áp cho deck thầy
           (thanh công cụ, chip có mặt, chính khối 🩺 này) — tô đỏ mỗi lần
           là dạy thầy đọc lướt qua dòng đỏ. */
      var thieu = Object.keys((function () {
        var r = {};
        (sach(src).match(/VA-[A-Z0-9]+-\d\d-\d\d/g) || []).forEach(function (x) {
          if (!dau[x]) r[x] = 1;
        });
        return r;
      })());
      if (thieu.length)
        nhac.push('bản em thiếu ' + thieu.length + ' mốc của deck thầy (ví dụ: '
                  + thieu.sort().slice(0, 3).join(' · ') + ')');
      SO.emLoi = loi.length;
      ve('tkEm', loi.length ? 'xau' : 'ok',
         'Bản học sinh ' + m[1] + ' (đo trên chữ, không chạy trang)',
         (loi.length ? loi.join(' · ') : 'không thấy lỗi')
         + ' · ' + cauEm + ' câu · ' + Object.keys(dau).length + ' dấu bản dựng'
         + (nhac.length ? (' · ' + nhac.join(' · ')) : ''));
    }).catch(function (e) {
      ve('tkEm', 'chua', 'Bản học sinh',
         'chưa tải được (' + String(e && e.message || e).slice(0, 40)
         + ') — cần mạng, và bản ấy phải đã đưa lên web');
    });
  }

  /* ══ BẢN DỰ PHÒNG (lam-*.html) ══════════════════════════════════════
     ==VA-SOIDP-26-09==  Thầy 26/09: «mỗi lần soi sẽ soi deck thầy, deck học
     sinh chính, và deck dự phòng luôn». Bản dự phòng sinh TỪ trang học
     (sinh_lam_nhe.py) — đổi `hoc-` thành `lam-` là ra, một-một (đo 248/248).
     Đo trên CHỮ bản đang chạy trên mạng, như dòng bản học sinh.
     ⚠ KHÔNG so số câu bằng nhau: bản dự phòng CỐ Ý bỏ hàng T/F trong và phần
       ngoài phần chính. Thứ đo được là CÂU LẠ — câu bản dự phòng có mà deck
       thầy không có (đo 26/09: 0/248), tức sinh từ bản cũ hay của bài khác. */
  function soiDuPhong() {
    var src = D.documentElement.innerHTML;
    var e0 = D.getElementById('tkDp');
    var m = src.match(/thaycong\.com\/hoc-((?:a1|a2|b1)[a-z0-9-]*)/i);
    if (!m) {                       /* khoá Phát Âm · bài thử: không có bản dự phòng */
      if (e0 && e0.parentNode) e0.parentNode.removeChild(e0);
      SO.dpLoi = undefined; capTieuDe(); return;
    }
    var ten = 'lam-' + m[1].toLowerCase();
    fetch('https://ieltsonline.uk/' + ten + '.html?cb=' + Date.now()).then(function (r) {
      if (r.status === 404) { var e404 = new Error('HTTP 404'); e404.mat = 1; throw e404; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (t0) {
      var t = sach(t0), loi = [], nhac = [];
      var re = /<script([^>]*)>([\s\S]*?)<\/script>/gi, mm, vo = 0;
      while ((mm = re.exec(t))) {
        var thuoc = mm[1] || '', ruot = mm[2] || '';
        if (/\bsrc=/i.test(thuoc)) continue;
        var ty = (thuoc.match(/type=["']?([^"'\s>]+)/i) || [])[1] || '';
        if (ty && !/^(text\/javascript|application\/javascript|module)$/i.test(ty)) continue;
        if (ruot.length < 20) continue;
        try { new Function(ruot); } catch (_) { vo++; }
      }
      if (vo) loi.push(vo + ' khối JS VỠ CÚ PHÁP — cả trang chết, em không nộp được');
      var coKhoa = t.indexOf('sb-key') >= 0 || /eyJ[A-Za-z0-9_\-]{30,}/.test(t);
      if (t.indexOf('rest/v1') < 0) loi.push('không gọi máy chủ — bài em làm không lên');
      else if (!coKhoa) loi.push('THIẾU khoá máy chủ — em nộp không lên');
      if (/KHOA_NGHE|khoa_nghe/.test(t)) loi.push('CÓ KHOÁ NGHE trong bản dự phòng — phải gỡ ngay');
      if (!/class=["']nop\b/.test(t)) loi.push('không thấy nút 📤 Nộp');
      var ma = (t.match(/var MA = '([^']+)'/) || [])[1] || '';
      var bai = ((D.body && D.body.getAttribute('data-lesson')) || '').trim();
      if (ma && bai && ma !== bai) loi.push('là trang của bài ' + ma + ', không phải ' + bai);
      /* ==VA-TUKIEMDEM-26-09== ⚠ BỎ data-qn TRÊN HÀNG .tfrow — hàng T/F trong khung .qitem mang mã riêng (95–97) mà
         khoaQ() NÂNG lên mã khung (29–31) lúc nộp. Trước đây «xanh» chỉ vì mã ấy TRÙNG mã câu Extra 9x của deck thầy;
         LS Ch1 L1 rút Extra còn 86–91 là lộ «3 câu lạ» (26/09 22:13). */
      function cau(x) {
        var r = {}, q, rq = /<[^>]*?data-qn=\\?["']([\w.-]+)[^>]*>/g;
        while ((q = rq.exec(x))) { if (/\btfrow\b/.test(q[0])) continue; r[q[1]] = 1; }
        return r;
      }
      var dp = cau(t), th = cau(sach(src)), la = [];
      Object.keys(dp).forEach(function (k) { if (!th[k]) la.push(k); });
      if (la.length && Object.keys(th).length)
        loi.push(la.length + ' câu deck thầy KHÔNG có (vd: ' + la.slice(0, 4).join(', ')
                 + ') — sinh lại: sinh_lam_nhe.py --bai');
      nhac.push(Object.keys(dp).length + ' câu (deck thầy ' + Object.keys(th).length + ')');
      SO.dpLoi = loi.length;
      ve('tkDp', loi.length ? 'xau' : 'ok', 'Bản dự phòng ' + ten + ' (đo trên chữ, không chạy trang)',
         (loi.length ? loi.join(' · ') : 'không thấy lỗi') + ' · ' + nhac.join(' · '));
    }).catch(function (e) {
      if (e && e.mat) {
        SO.dpLoi = 1;
        ve('tkDp', 'xau', 'Bản dự phòng ' + ten,
           'KHÔNG CÓ trên web (HTTP 404) — link/QR dự phòng chết; sinh rồi bấm DUA WEB LEN');
        return;
      }
      ve('tkDp', 'chua', 'Bản dự phòng ' + ten,
         'chưa tải được (' + String(e && e.message || e).slice(0, 40) + ') — cần mạng');
    });
  }

  /* ══ BÀI NÓI TẠI LỚP: trang em trên mạng có đúng bản 🎙 chia theo slide ══
     ==VA-TUKIEMTHU-27-09==
     Thầy 27/09 (ảnh tấm phủ «Bài nói của lớp · cả lớp · bài A2LSC1L3 · Chưa em nào nộp»): «tôi thử nộp bài thu
     âm mà vẫn không lên deck thầy». Hai lỗ: nút nổi 🎤 hỏi ô bài về nhà (vá VA-CHOTHUOC ở deck), và trang em
     TRÊN MẠNG chưa lên bản chia slide → em nộp vào ô <bài>-LOP, 📥 hỏi <bài>-LOP-S<n> nên không thấy.
     Deck: GỌI THỬ thứ cần có (nút 📥, __ngheNoi.nap, __choThuGvBat) — không đếm dấu.
     Trang em: đọc CHỮ THÔ bản trên mạng (không qua sach() — mốc nằm trong lời chú) tìm ba mốc của đợt 🎙.
     ⚠ Mốc chỉ nói «bản trên mạng MỚI/CŨ», không nói em nộp được — nộp được hay không thì thử bằng máy em. */
  function soiThuSlide() {
    var e0 = D.getElementById('tkThu');
    var bo = function () { if (e0 && e0.parentNode) e0.parentNode.removeChild(e0);
      var e1 = D.getElementById('tkNgheLai'); if (e1 && e1.parentNode) e1.parentNode.removeChild(e1); capTieuDe(); };   /* ==VA-TUKIEMNOI-27-09== */
    if (!D.getElementById('cThuDs') && !W.__choThuGvBat) { bo(); return; }   /* deck chưa có nút 🎙 (A1 · B1 · Phát Âm) */
    var loiD = [], N = W.__ngheNoi;
    if (!D.getElementById('cThuDs')) loiD.push('thiếu nút 📥');
    if (!N || typeof N.nap !== 'function' || typeof N.man !== 'function') loiD.push('thiếu khối nghe bài nói — 📥 không mở được');
    else if (typeof N.coKhoa === 'function' && !N.coKhoa()) loiD.push('chưa dán khoá nghe (DAN KHOA NGHE)');
    if (typeof W.__choThuGvBat !== 'function') loiD.push('thiếu nút 🎙');
    var src = D.documentElement.innerHTML;
    var m = src.match(/thaycong\.com\/hoc-((?:a1|a2|b1)[a-z0-9-]*)/i);
    if (!m) { ve('tkThu', loiD.length ? 'xau' : 'chua', 'Bài nói tại lớp (🎙 · 📥)', (loiD.length ? loiD.join(' · ') + ' · ' : '') + 'không thấy link trang em để đo');
      ve('tkNgheLai', 'chua', 'Em nghe lại bài vừa thu', 'không thấy link trang em để đo'); return; }
    var ten = 'hoc-' + m[1].toLowerCase();
    fetch('https://ieltsonline.uk/' + ten + '.html?cb=' + Date.now()).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (t) {
      var can = { 'VA-CHOTHU-27-09': 'không có ô thu 🎙', 'VA-CHOTHUTAT-27-09': 'tắt 🎙 không gỡ nút', 'VA-CHOTHUSLIDE-27-09': 'bài nộp không mang số slide — 📥 không thấy' };
      var thieu = Object.keys(can).filter(function (k) { return t.indexOf(k) < 0; });
      var loi = loiD.slice();
      if (thieu.length) loi.push('trang em TRÊN MẠNG còn bản cũ (' + thieu.map(function (k) { return can[k]; }).join(' · ') + ') — bấm DUA WEB LEN');
      ve('tkThu', loi.length ? 'xau' : 'ok', 'Bài nói tại lớp: ' + ten + ' ↔ deck',
         loi.length ? loi.join(' · ') : 'trang em đúng bản chia slide · deck có 🎙 📥');
      /* ==VA-TUKIEMNOI-27-09== thầy 27/09 «thu trên điện thoại nghe lại tiếng nó bị dừng liên tục»: khối canh thanh nghe trong gói
         dừng MỌI <audio> mỗi lần DOM đổi. Trang có ô thu mà còn lượt dừng-mọi-audio (chưa loại audio[data-tn]) → ĐỎ. Đo CHỮ bản trên mạng. */
      var coThu = t.indexOf('VA-THUNOI2-15-09') >= 0, dungHet = t.split("querySelectorAll('audio'), function(a){ try{ a.pause(); }catch(_){} }").length - 1;
      if (!coThu) ve('tkNgheLai', 'chua', 'Em nghe lại bài vừa thu', 'trang ' + ten + ' không có ô thu');
      else ve('tkNgheLai', dungHet ? 'xau' : 'ok', 'Em nghe lại bài vừa thu: ' + ten,
        dungHet ? (dungHet + ' chỗ trang DỪNG MỌI tiếng khi đổi — bài em thu nghe 1–2 giây rồi đứng (vá VA-NGHELIEN2 rồi bấm DUA WEB LEN)')
                : 'trang chừa tiếng bài thu (audio[data-tn]) ra khỏi lượt dừng');
    }).catch(function (e) {
      ve('tkNgheLai', 'chua', 'Em nghe lại bài vừa thu: ' + ten, 'chưa tải được trang em — cần mạng');   /* ==VA-TUKIEMNOI-27-09== */
      ve('tkThu', loiD.length ? 'xau' : 'chua', 'Bài nói tại lớp: ' + ten,
         (loiD.length ? loiD.join(' · ') + ' · ' : '') + 'chưa tải được trang em (' + String(e && e.message || e).slice(0, 40) + ') — cần mạng');
    });
  }

  /* ══ BẢY LỖI THẦY BẮT 29/09 ════════════════════════════════════════════
     ==VA-TUKIEM29-29-09== thầy 29/09: «đưa các lỗi lúc nãy vào nút kiểm tra lỗi luôn nhé. tôi bấm mà không phát hiện.»
     Nguồn: sổ LOI CAN THEM VAO NUT SOI mục 29/09. Deck: GỌI THẬT hàm (vẽ ô 📊 · __dapLo · danh sách lớp so máy chủ).
     Trang em: đọc CHỮ bản TRÊN MẠNG (chính thứ em đang mở) tìm đúng đoạn mã của từng bản vá — còn bản cũ là ĐỎ «bấm DUA WEB LEN».
     ⚠ Chữ có mặt chỉ nói «bản trên mạng mới/cũ», không nói máy em chạy đúng — đúng hay không thì thử bằng máy em (hồ sơ THỬ 1). */
  function soi29() {
    var MA = ((D.body && D.body.getAttribute('data-lesson')) || '').trim();
    var bo = function (id) { var e = D.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); capTieuDe(); };
    /* ① ô 📊 — vẽ thật bằng hàm của tấm phủ */
    var TD = W.__tienDoTruoc;
    /* ==VA-TUKIEMGIA3-31-12== lớp A0 không có ô 📚 (bt_buoi_ct) nên không có gì để lẫn */
    if (/^A0/.test(MA) || !TD || typeof TD.ve !== 'function' || typeof TD.tinh !== 'function') bo('tk29a');
    else {
      try {
        var h = TD.ve([{ kq: TD.tinh([{ id: 'a', name: 'An' }, { id: 'b', name: 'Bình' }], [], MA, null), khung: null }]);
        var l1 = [];
        if (/Còn dở|Chưa làm|Bài tập của lớp/.test(h)) l1.push('ô 📊 còn nhãn «Còn dở / Chưa làm / Bài tập của lớp» trùng ô 📚 (vá VA-TDNHAN · VA-TPANH)');
        if (/data-td="dang"/.test(h)) l1.push('dòng «0 bạn» vẫn hiện');
        ve('tk29a', l1.length ? 'xau' : 'ok', '🔁 tấm phủ: ô 📊 không lẫn nhãn với ô 📚', l1.join(' · ') || 'nhãn riêng · dòng bằng 0 ẩn');
      } catch (e) { ve('tk29a', 'chua', '🔁 tấm phủ: ô 📊', 'gọi hàm vẽ lỗi: ' + String(e && e.message || e).slice(0, 50)); }
    }
    /* ② công bố theo buổi */
    if (typeof W.__dapLo !== 'function') bo('tk29b');
    else {
      var mk = ''; try { mk = sessionStorage.getItem('live:mark:' + MA) || ''; } catch (_) {}
      var dl = null; try { dl = W.__dapLo(); } catch (_) {}
      if (!mk) ve('tk29b', 'chua', 'Công bố đáp án theo buổi', 'chưa bấm ▶ Bắt đầu buổi — chưa đo được');
      else ve('tk29b', (Array.isArray(dl) && /^m:/.test(String(dl[0]))) ? 'ok' : 'xau', 'Công bố đáp án theo buổi',
        (Array.isArray(dl) && /^m:/.test(String(dl[0]))) ? 'dòng chiếu mang mốc buổi — máy em về trắng khi bấm ▶'
          : 'dòng chiếu KHÔNG mang mốc buổi — máy em giữ công bố từ buổi trước, số câu xanh sẵn (vá VA-DAPLOLOP)');
    }
    /* ③ bạn thử ↔ danh sách lớp của deck */
    var lop = ''; try { lop = localStorage.getItem('chieu:lop:' + MA) || ''; } catch (_) {}
    var G = null; try { G = W.__nopGop && W.__nopGop(); } catch (_) {}
    if (typeof W.__nopGop !== 'function') bo('tk29c');
    else if (!lop || !G || !G.hs) ve('tk29c', 'chua', 'Bạn thử không thành «em chưa xếp đội»', 'deck chưa chọn lớp / chưa đọc danh sách lớp');
    else {
      var k = khoaSB();
      fetch('https://cshembjlifvknhsmucdz.supabase.co/rest/v1/students?class_id=eq.' + encodeURIComponent(lop)
          + '&guest=is.true&team=is.null&active=not.is.false&select=id,name', { headers: { apikey: k, Authorization: 'Bearer ' + k } })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (ds) {
          var co = {}; (G.hs || []).forEach(function (x) { if (x && x.id != null) co[String(x.id)] = 1; });
          var lot = (ds || []).filter(function (x) { return co[String(x.id)]; }).map(function (x) { return x.name; });
          ve('tk29c', lot.length ? 'xau' : 'ok', 'Bạn thử không thành «em chưa xếp đội» · lớp ' + lop,
            lot.length ? lot.join(', ') + ' (hồ sơ thử chưa đội) lọt vào danh sách lớp của deck → «⚠ chưa xếp đội» (vá VA-BANTHUDECK)'
                       : ((ds || []).length ? (ds || []).length + ' hồ sơ thử đang TẮT tính điểm — không lọt vào danh sách lớp' : 'lớp không có hồ sơ thử chưa đội'));
        })['catch'](function (e) { ve('tk29c', 'chua', 'Bạn thử không thành «em chưa xếp đội»', 'chưa hỏi được máy chủ — ' + String(e && e.message || e).slice(0, 40)); });
    }
    /* ④–⑦ trang em trên mạng */
    var m = D.documentElement.innerHTML.match(/thaycong\.com\/hoc-((?:a1|a2|b1)[a-z0-9-]*)/i);
    var EM = ['tk29d', 'tk29e', 'tk29f', 'tk29g'];
    if (!m) { EM.forEach(function (id) { ve(id, 'chua', D.getElementById(id) ? D.getElementById(id).textContent.replace(/^… /, '').replace(/đang.*$/, '') : id, 'không thấy link trang em để đo'); }); return; }
    var ten = 'hoc-' + m[1].toLowerCase();
    fetch('https://ieltsonline.uk/' + ten + '.html?cb=' + Date.now()).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.text();
    }).then(function (t) {
      var moi = function (id, nhan, can, vi) {
        var thieu = can.filter(function (c) { return t.indexOf(c[0]) < 0; }).map(function (c) { return c[1]; });
        ve(id, thieu.length ? 'xau' : 'ok', nhan + ' · ' + ten, thieu.length ? 'bản trên mạng còn cũ: ' + thieu.join(' · ') + ' — bấm DUA WEB LEN' : vi);
      };
      moi('tk29d', 'Hộp đăng nhập', [["['dnTen', {", 'ô tên-đăng-nhập ẩn hiện thành ô trống (VA-DNAN)'],
        ["localStorage.removeItem('stu:openmode')", 'lớp đóng mở ra ô «Tên của em» (VA-COMO)']], 'không ô trống lạ · lớp đóng mở ra ô PIN');
      if (t.indexOf('VA-CONGLO-27-09') < 0) bo('tk29e');
      else moi('tk29e', 'Số câu xanh / khoá', [["'hs:daplo:' + bai() + ':' + lopEm()", 'sổ công bố không theo lớp (VA-DAPLOLOP)'],
        ["q.indexOf('m:') === 0", 'không về trắng khi bấm ▶ Bắt đầu buổi'], ['W.__khoaLo = {', 'công bố rồi em vẫn chọn lại / nộp lại được (VA-KHOALO)'],
        ["typeof W.__dangLuyenLai === 'function' ? W.__dangLuyenLai()", 'khoá công bố KHÔNG BAO GIỜ bật (coi __dangLuyenLai là cờ — lỗi 19:09)'],
        ['#cSend, #stuCodeOnline', 'nút 📤 Nộp bài không bị chặn khi đã công bố']],  /* ==VA-TUKIEM29B-29-09== */
        'xanh chỉ khi thầy công bố cho lớp mình, buổi này · công bố thì khoá');
      if (t.indexOf('/* ==VA-LAMLAITRUOC-29-09==') < 0 && !/hoc-a2-/.test(ten)) bo('tk29f');
      else moi('tk29f', 'Làm lại câu sai trên lớp', [['W.__onTruocAp = ap;', 'không tự sang trang làm lại khi thầy mở 🔁'],
        ['W.__onTruocAp(dong.items', 'đồng bộ slide không gọi tự sang/tự về'], ["q.get('onlop') === '1'", 'lượt làm lại trên lớp bị tính bài tập về nhà (VA-ONLOPKHONGBT)']],
        'tự sang/tự về · nhãn -ON không tính bài tập về nhà');
      if (t.indexOf('n4Nho') < 0) bo('tk29g');
      else moi('tk29g', 'Slide Nói: từ khoá bước 2', [['nhodinh-css', 'hộp từ khoá trôi khuất khi cuộn (VA-NHODINH)']], 'đứng yên dưới dải bước');
    })['catch'](function (e) {
      EM.forEach(function (id) { if (D.getElementById(id)) ve(id, 'chua', 'Trang em ' + ten, 'chưa tải được — cần mạng (' + String(e && e.message || e).slice(0, 30) + ')'); });
    });
  }

  /* ══ LỖI THẦY BẮT 02–03/10 ═══════════════════════════════════════════
     ==VA-SOIMOI-03-10== thầy 03/10: «cập nhật các lỗi mới nhất vào nút soi lỗi». Nguồn: sổ LOI CAN THEM VAO NUT SOI mục 02/10–03/10.
     Deck: đo DOM ĐANG SỐNG / GỌI THẬT hàm (khung ôn 🔁). Trang em: tải bản TRÊN MẠNG, mở gói (JSON.parse template) rồi đọc DOM bằng
     DOMParser — KHÔNG chạy trang em. Phần dò chữ chỉ nói «bản trên mạng mới/cũ», đúng như dòng bản học sinh.
     Không gửi gì, không ghi gì (luật CHỈ ĐỌC của bảng này). */
  function chuHien(goc) {
    /* chữ em NHÌN THẤY: ô chọn / ô gõ = «___» (như bộ bóc đề), bỏ script/style/option */
    var ra = '';
    (function di(n) {
      if (n.nodeType === 3) { ra += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      var t = String(n.tagName || '').toLowerCase();
      if (t === 'script' || t === 'style' || t === 'template' || t === 'option' || t === 'textarea' || t === 'noscript') return;
      if (t === 'select' || t === 'input') { ra += '___'; return; }
      if ((n.hasAttribute && n.hasAttribute('data-kh')) || /(^| )(spO|blank|ghO)( |$)/.test(n.className || '')) { ra += '___'; return; }   /* ==VA-SOIPHAYO-31-12== chỗ trống vẽ bằng <u data-kh> / <span class=spO> cũng là «___», không phải dấu cách */
      for (var c = n.firstChild; c; c = c.nextSibling) di(c);
    })(goc);
    return ra.replace(/\s+/g, ' ');
  }
  function loiQopt(goc) {
    /* lỗi 03/10 (hoc-a2-c1l2 · luyện lại · Câu 17): .qopt là inline-flex — chữ trần NGANG HÀNG một thẻ con (<b>,</b>) thành cột riêng.
       Đúng: có thẻ con thì mọi chữ nằm trong MỘT khối bọc (.qtx). */
    /* Chỉ ô ĐANG là flex mới vỡ: deck thầy (.qopt.inline inline-block) không vỡ — hỏi getComputedStyle trên DOM sống.
       DOM đọc từ bản em trên mạng (DOMParser) không có kiểu tính sẵn → coi là flex: trang em ép
       «body.student #page section.slide .qopt{display:inline-flex !important}» cho MỌI ô (đo 03/10). */
    var W2 = goc.defaultView || (goc.ownerDocument && goc.ownerDocument.defaultView) || null;
    var laFlex = function (q) {
      if (!W2 || !W2.getComputedStyle) return true;
      try { return String(W2.getComputedStyle(q).display || '').indexOf('flex') >= 0; } catch (_) { return true; }
    };
    var ra = [];
    [].forEach.call(goc.querySelectorAll('.qopt'), function (q) {
      if (!laFlex(q)) return;
      var con = false, tran = false;
      for (var c = q.firstChild; c; c = c.nextSibling) {
        /* thẻ nghĩa Việt .vi («main opinion · ý chính») là mẩu riêng CÓ CHỦ Ý — không tính là thẻ con làm vỡ chữ */
        if (c.nodeType === 1 && !(c.classList && (c.classList.contains('vi') || c.classList.contains('nDai')))) con = true;
        else if (c.nodeType === 3 && /\S/.test(c.nodeValue)) tran = true;
      }
      if (con && tran) ra.push(String(q.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40));
    });
    return ra;
  }
  function loiPhay(goc) {
    /* lỗi 03/10 (khung ôn 🔁 · «e-payments , he’ll»): dấu cách trước dấu phẩy, ngay sau chữ/số/___/nháy-ngoặc đóng.
       «Punctuation: , and» và «While X … , Y» là chữ thật — không khớp luật này (trước phẩy là «:» / «…»). */
    var ra = {}, re = /.{0,24}[A-Za-z0-9_’”)\]] +,.{0,8}/g;
    [].forEach.call(goc.querySelectorAll('section'), function (s) {
      if (s.querySelector('section')) return;          /* chỉ section lá — khỏi đếm hai lần */
      var t = chuHien(s), m;
      while ((m = re.exec(t))) ra[m[0].trim()] = 1;
    });
    return Object.keys(ra);
  }
  function domTrang(t) {
    var M = '<script type=' + '"__bundler/template">', i = t.indexOf(M), h = t;
    if (i >= 0) {
      var a = i + M.length, b = t.indexOf('<\/script>', a);
      if (b > a) { try { h = JSON.parse(t.slice(a, b)); } catch (_) { h = t; } }
    }
    return new DOMParser().parseFromString(String(h), 'text/html');
  }
  /* ══ LỖI THẦY BẮT 06/10 ══ ==VA-SOI0610-06-10== — CHỈ ĐỌC ══════════
     ① khoá công bố MÃI (máy em hôm sau vẫn không chọn được) ② chữ câu hỏi nhỏ hơn lựa chọn ③ neo chỉ lời ④ trang em trên mạng. */
  function soi0610() {
    var bo = function (id) { var e = D.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); capTieuDe(); };
    var ngan = function (ds) { return ds.slice(0, 3).join(' · ') + (ds.length > 3 ? ' … (+' + (ds.length - 3) + ')' : ''); };
    /* ① GỌI THẬT __dapLo — phải mang «d:» (câu đang hiện đáp án) */
    if (typeof W.__dapLo !== 'function') bo('tk06Dang');
    else {
      var a = []; try { a = W.__dapLo() || []; } catch (_) {}
      var coD = typeof W.__dapDang === 'function' && [].some.call(a, function (q) { return String(q).indexOf('d:') === 0; });
      var dg = []; try { dg = coD ? W.__dapDang() : []; } catch (_) {}
      ve('tk06Dang', coD ? 'ok' : 'xau', 'Công bố đáp án: chỉ khoá câu ĐANG hiện đáp án',
         coD ? 'deck gửi kèm câu đang hiện đáp án — thầy tắt 🔑 / sang slide khác / hết buổi là em làm và nộp được' + (dg.length ? ' · đang hiện: mã ' + dg.join(', ') : '')
             : 'deck cũ: chỉ gửi sổ tích luỹ → câu đã công bố bị khoá MÃI, hôm sau em mở bài vẫn không chọn được (thiếu VA-KHOADANG-06-10)');
    }
    /* ② kiểu tính trên DOM sống: .qt nhỏ hơn .qopt cùng câu */
    var nho = {}, demQ = 0;
    [].forEach.call(D.querySelectorAll('section.slide .rqs .qitem'), function (q) {
      var t = q.querySelector('.qt'), o = q.querySelector('.qopt');
      if (!t || !o) return;
      demQ++;
      var ft = 0, fo = 0;
      try { ft = parseFloat(W.getComputedStyle(t).fontSize) || 0; fo = parseFloat(W.getComputedStyle(o).fontSize) || 0; } catch (_) {}
      if (ft && fo && ft + 0.5 < fo) {
        var s = q.closest('section.slide'), nh = (s && s.getAttribute('data-label')) || 'slide ?';
        if (!nho[nh]) nho[nh] = 'câu ' + Math.round(ft * 10) / 10 + 'px < lựa chọn ' + Math.round(fo * 10) / 10 + 'px';
      }
    });
    var dsNho = Object.keys(nho).map(function (k) { return k + ': ' + nho[k]; });
    if (!demQ) bo('tk06Qt');
    else ve('tk06Qt', dsNho.length ? 'xau' : 'ok', 'Chữ câu hỏi không nhỏ hơn chữ lựa chọn',
            dsNho.length ? dsNho.length + ' slide: ' + ngan(dsNho) + ' (thiếu VA-QTTO-06-10)' : demQ + ' câu: chữ câu hỏi ≥ chữ lựa chọn');
    /* ③ neo chỉ lời: số dòng có thật · dòng của cụm đáp án nằm trong neo */
    var nl = D.querySelectorAll('#script p').length, cau = D.querySelectorAll('[data-loi]'), hong = [];
    if (!cau.length) bo('tk06Neo');
    else {
      [].forEach.call(cau, function (k) {
        var so = String(k.getAttribute('data-loi') || '').split(',').map(function (x) { return parseInt(x, 10); });
        var qn = (k.querySelector('.qno') || {}).textContent || k.getAttribute('data-qn') || '?';
        var sai = so.filter(function (x) { return !(x >= 1 && x <= nl); });
        if (sai.length) { hong.push('câu ' + String(qn).trim() + ' trỏ dòng ' + sai.join(',') + ' (lời thoại có ' + nl + ' dòng)'); return; }
        String(k.getAttribute('data-cum') || '').split('|').forEach(function (c) {
          var d = parseInt(c, 10);
          if (c && !isNaN(d) && so.indexOf(d) < 0) hong.push('câu ' + String(qn).trim() + ': cụm đáp án ở dòng ' + d + ' nằm ngoài neo ' + so.join(','));
        });
      });
      ve('tk06Neo', hong.length ? 'xau' : 'ok', 'Chỉ đáp án bài nghe: neo trỏ đúng dòng lời thoại',
         hong.length ? ngan(hong) : cau.length + ' câu: mọi neo trỏ vào dòng có thật · cụm đáp án nằm trong neo');
    }
    /* ⑤ ==VA-SOI0610B-06-10== viên 🏆 Top tháng ↔ thẻ QR / chip 👥 — hình học trên màn THẬT */
    var hb = D.getElementById('hbtDeck');
    if (!hb) bo('tk06Top');
    else {
      var hopR = function (e) {
        if (!e) return null;
        var cs = W.getComputedStyle ? W.getComputedStyle(e) : null;
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return null;
        var r = e.getBoundingClientRect(); return (r && r.width > 0 && r.height > 0) ? r : null;
      };
      var rh = hopR(hb);
      if (!rh) ve('tk06Top', 'chua', 'Viên 🏆 Top tháng không bị thẻ QR / chip 👥 đè', 'viên đang ẩn (chỉ hiện ở slide đầu, khi lớp đã có điểm) — về slide 1 rồi bấm 🩺 lại');
      else {
        var de = [];
        [['qrHop', 'thẻ QR'], ['coMatNut', 'chip 👥']].forEach(function (c) {
          var r = hopR(D.getElementById(c[0])); if (!r) return;
          var x = Math.min(r.right, rh.right) - Math.max(r.left, rh.left), y = Math.min(r.bottom, rh.bottom) - Math.max(r.top, rh.top);
          if (x > 1 && y > 1) de.push(c[1] + ' đè ' + Math.round(x) + '×' + Math.round(y) + 'px');
        });
        ve('tk06Top', de.length ? 'xau' : 'ok', 'Viên 🏆 Top tháng không bị thẻ QR / chip 👥 đè',
           de.length ? de.join(' · ') + ' — viên không tự tụt xuống (thiếu bản né 06/10 trong khối Top tháng)' : 'tách nhau (viên tự tụt xuống dưới thẻ QR khi thẻ mở)');
      }
    }
    /* ④ trang em TRÊN MẠNG — dò chữ (bản mới/cũ) */
    var m = D.documentElement.innerHTML.match(/thaycong\.com\/hoc-((?:a1|a2|b1)[a-z0-9-]*)/i);
    if (!m) { bo('tk06Em'); return; }
    var ten = 'hoc-' + m[1].toLowerCase();
    fetch('https://ieltsonline.uk/' + ten + '.html?cb=' + Date.now()).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.text();
    }).then(function (t) {
      if (t.indexOf('VA-KHOALO-29-09') < 0) { bo('tk06Em'); return; }
      var can = [["q.indexOf('d:') === 0", 'khoá theo sổ tích luỹ — câu đã công bố khoá MÃI, hôm sau vẫn không chọn được'],
                 ['Thầy đang công bố đáp án câu này', 'bấm câu đang khoá không có lời báo — em tưởng máy hỏng']];
      var th = can.filter(function (c) { return t.indexOf(c[0]) < 0; }).map(function (c) { return c[1]; });
      ve('tk06Em', th.length ? 'xau' : 'ok', 'Trang em: thầy tắt đáp án là em làm và nộp được · ' + ten,
         th.length ? 'bản trên mạng còn cũ: ' + th.join(' · ') + ' — bấm DUA WEB LEN' : 'khoá chỉ khi thầy đang hiện đáp án · có lời báo 🔒');
    })['catch'](function (e) {
      if (D.getElementById('tk06Em')) ve('tk06Em', 'chua', 'Trang em ' + ten, 'chưa tải được — cần mạng (' + String(e && e.message || e).slice(0, 30) + ')');
    });
  }

  function soiMoi() {
    var bo = function (id) { var e = D.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); capTieuDe(); };
    var ngan = function (ds) { return ds.slice(0, 2).map(function (x) { return '«' + x + '»'; }).join(' · ') + (ds.length > 2 ? ' …' : ''); };
    /* ① khung ôn 🔁 tự đếm lại — GỌI THẬT hàm đếm của khối trên một bộ bài nộp giả */
    if (!W.__onTruoc && !D.getElementById('onTruoc')) bo('tkMoiOn');
    else {
      var T = W.__onBaiTuoi, l1 = [];
      if (!T || typeof T.dem !== 'function' || typeof T.tick !== 'function')
        l1.push('khung ôn KHÔNG tự đếm lại — «x/y wrong» nạp một lần lúc bấm 🔁, em làm lại / nộp lại không đổi số (thiếu khối khung ôn tươi 03/10)');
      else {
        try {
          var nop = [
            { student_id: 'a', created_at: '2026-10-03T09:00:00Z', items: [{ q: '4', ok: false }, { q: '17', ok: false }] },
            { student_id: 'a', created_at: '2026-10-03T09:05:00Z', items: [{ q: '4', ok: true }] },
            { student_id: 'b', created_at: '2026-10-03T09:01:00Z', items: '[{"q":"4","ok":false}]' },
            { student_id: 'thu', created_at: '2026-10-03T09:02:00Z', items: [{ q: '4', ok: false }] }];
          var kq = T.dem(nop, { '4': 1, '17': 1 }, function (s) { return s === 'a' || s === 'b'; });
          var c4 = kq && kq.cau && kq.cau['4'], c17 = kq && kq.cau && kq.cau['17'];
          if (!c4 || c4.so_lam !== 2 || c4.so_sai !== 1) l1.push('câu 4 đếm ra ' + (c4 ? c4.so_sai + '/' + c4.so_lam : '?') + ' (đúng: 1/2 — lấy lần nộp MỚI NHẤT mỗi em, bỏ bạn thử chưa đội)');
          if (!c17 || c17.so_lam !== 1 || c17.so_sai !== 1) l1.push('câu 17 đếm ra ' + (c17 ? c17.so_sai + '/' + c17.so_lam : '?') + ' (đúng: 1/1)');
          var th = String(T.tick);
          if (th.indexOf("'-ON") < 0) l1.push('không hỏi lượt làm lại TRÊN LỚP (nhãn -ON)');
          if (th.indexOf("'-NHA") < 0) l1.push('không hỏi lượt ở nhà (nhãn -NHA)');
        } catch (e) { l1.push('gọi hàm đếm lỗi: ' + String(e && e.message || e).slice(0, 50)); }
      }
      ve('tkMoiOn', l1.length ? 'xau' : 'ok', 'Khung ôn 🔁: «x/y wrong» tươi theo bài nộp mới',
         l1.length ? l1.join(' · ') : 'gọi thử hàm đếm: lần nộp mới nhất mỗi em · bỏ bạn thử chưa đội · hỏi cả -ON / -NHA');
    }
    /* ② chip 👥 ↔ thẻ QR — hình học trên màn THẬT */
    var cm = D.getElementById('coMatNut'), qr = D.getElementById('qrHop');
    if (!cm || !qr) bo('tkMoiQr');
    else {
      var hop = function (e) {
        var cs = W.getComputedStyle ? W.getComputedStyle(e) : null;
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return null;
        var r = e.getBoundingClientRect();
        return (r && r.width > 0 && r.height > 0) ? r : null;
      };
      var ra = hop(cm), rb = hop(qr);
      if (!ra || !rb) ve('tkMoiQr', 'chua', 'Chip 👥 không bị thẻ QR che', (!ra ? 'chip 👥 đang ẩn' : 'thẻ QR đang ẩn') + ' — chưa đo được (hiện cả hai rồi bấm 🩺 lại)');
      else {
        var x = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), y = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        ve('tkMoiQr', (x > 1 && y > 1) ? 'xau' : 'ok', 'Chip 👥 không bị thẻ QR che',
           (x > 1 && y > 1) ? 'thẻ QR đè lên chip 👥 ' + Math.round(x) + '×' + Math.round(y) + 'px — thầy không bấm được nút cả lớp' : 'tách nhau');
      }
    }
    /* ③ 🔑 từng câu: ô đang cất không được lộ đáp án */
    var src = sach(D.documentElement.innerHTML);
    if (src.indexOf('x-data-a') < 0 || D.querySelector('deck-stage')) bo('tkMoiKey');   /* ==VA-TUKIEMGIA3-31-12== */
    else ve('tkMoiKey', /\.gap\[x-data-a\]\s*\+\s*b\.gapkey/.test(src) ? 'ok' : 'xau', '🔑 từng câu: câu chưa bấm không lộ đáp án',
            /\.gap\[x-data-a\]\s*\+\s*b\.gapkey/.test(src) ? 'có luật ẩn đáp án sau ô đang cất'
              : 'THIẾU luật ẩn đáp án sau ô đang cất — bấm 🔑 câu 1 là lộ đáp án cả slide');
    /* ④⑤ phương án vỡ cột · dấu cách trước phẩy — deck (DOM sống) + trang em (DOM đọc từ bản trên mạng) */
    var qD = loiQopt(D), pD = loiPhay(D);
    var m = D.documentElement.innerHTML.match(/thaycong\.com\/hoc-((?:a1|a2|b1)[a-z0-9-]*)/i);
    var EM = ['tkMoiNopLai', 'tkMoiNghe', 'tkMoiGap'];
    var veHai = function (qE, pE, chuEm) {
      ve('tkMoiQopt', (qD.length || (qE && qE.length)) ? 'xau' : 'ok', 'Phương án trắc nghiệm không vỡ cột',
         (qD.length ? 'deck ' + qD.length + ' phương án có chữ trần cạnh thẻ con: ' + ngan(qD) + ' · ' : 'deck 0 · ')
         + (qE ? (qE.length ? 'trang em ' + qE.length + ': ' + ngan(qE) + ' — điện thoại vỡ thành nhiều cột' : 'trang em 0') : chuEm));
      ve('tkMoiPhay', (pD.length || (pE && pE.length)) ? 'xau' : 'ok', 'Không có dấu cách trước dấu phẩy',
         (pD.length ? 'deck ' + pD.length + ': ' + ngan(pD) + ' · ' : 'deck 0 · ')
         + (pE ? (pE.length ? 'trang em ' + pE.length + ': ' + ngan(pE) : 'trang em 0') : chuEm));
    };
    if (!m) { veHai(null, null, 'không thấy link trang em'); EM.forEach(bo); return; }
    var ten = 'hoc-' + m[1].toLowerCase();
    fetch('https://ieltsonline.uk/' + ten + '.html?cb=' + Date.now()).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.text();
    }).then(function (t0) {
      var t = sach(t0), dE = null;
      try { dE = domTrang(t); } catch (_) {}
      veHai(dE ? loiQopt(dE) : null, dE ? loiPhay(dE) : null, 'trang em: không mở được gói');
      var thieu = function (id, nhan, can, vi) {
        var tt = can.filter(function (c) { return t.indexOf(c[0]) < 0; }).map(function (c) { return c[1]; });
        ve(id, tt.length ? 'xau' : 'ok', nhan + ' · ' + ten, tt.length ? 'bản trên mạng còn cũ: ' + tt.join(' · ') + ' — bấm DUA WEB LEN' : vi);
      };
      if (t.indexOf('__dangLuyenLai') < 0) bo('tkMoiNopLai');
      else thieu('tkMoiNopLai', 'Trang em: luyện lại 🔁 xong TỰ NỘP', [['W.__nopLamLai = { gui: gui', 'xong luyện lại không tự nộp — bài làm lại không lên máy chủ'],
        ['window.__nhanNop ? window.__nhanNop(STU_LESSON)', 'nút 📤 không đổi nhãn -ON cho lượt làm lại']], 'xong lượt luyện → tự gửi một bài nhãn -ON');
      /* VA-TUKIEMNGHE-08-10: trang không có 🎧 nghe lại (bài ĐỌC) thì không soi — trước đây báo «bản trên mạng còn cũ» oan cho 128 trang */
      if (t.indexOf('__chiLoi') < 0 || t.indexOf('function ngheLai(') < 0) bo('tkMoiNghe');
      else thieu('tkMoiNghe', 'Trang em: nút 🎧 nghe lại tới đúng chỗ', [['nguon = ss[j]', 'slide không có máy nghe → 🎧 phát từ ĐẦU bài (không mượn máy nghe slide trước)'],
        ["setAttribute('data-nghe-muon'", '🎧 mượn máy nghe bị dừng ngay sau khi phát («Không mở được audio/…»)'],
        ["hasAttribute('data-nghe-muon')", 'thanh nghe dừng tiếng ở slide mượn máy nghe']], 'mượn máy nghe slide trước · không bị dừng');
      if (!/select\.gap\s*\{/.test(t)) bo('tkMoiGap');
      else {
        var cu = /select\.gap\s*\{[^}]*min-width:\s*11em/.test(t);
        ve('tkMoiGap', cu ? 'xau' : 'ok', 'Trang em: ô chọn từ không tràn mép điện thoại · ' + ten,
           cu ? 'ô chọn còn min-width:11em — điện thoại hẹp bị đẩy tràn mép phải (cần min(11em,100%)) — bấm DUA WEB LEN' : 'ô chọn co theo bề ngang hàng câu');
      }
    })['catch'](function (e) {
      veHai(null, null, 'trang em chưa tải được — cần mạng');
      EM.forEach(function (id) { if (D.getElementById(id)) ve(id, 'chua', 'Trang em ' + ten, 'chưa tải được — cần mạng (' + String(e && e.message || e).slice(0, 30) + ')'); });
    });
  }

  /* ══ ĐÁP ÁN DECK ↔ ĐÁP ÁN TRANG EM CHẤM (khoá Phát Âm) ════════════════
     ==VA-SOIDAPAN-04-10== Thầy 04/10 (deck ɪə/eə, Game 4 «fear or fair»): biểu đồ deck «fear ✓»
     mà thanh «0% đúng», bảng cộng 0 — «những lỗi này quan trọng, khi bấm nút soi phải soi ra».
     Deck chấm biểu đồ theo ô [data-answer] của slide; MÁY EM chấm right_cnt theo bảng đáp án
     nhúng trong trang hoc-<cặp>.html (QG: Game · Q: phần A·C·D). Hai bảng lệch là em chọn đúng
     mà bị chấm sai — không màn nào báo. Phép này đọc khoá của CHÍNH deck đang mở (DOM sống),
     tải trang em bản ĐANG TRÊN MẠNG (chỉ đọc chữ, không chạy), so từng câu.
     ⚠ Không có mạng → «chưa kiểm được» (vàng), không đỏ. Deck không có slide Game/Trắc nghiệm
       hay không có link trang em (deck 4 Âm, khoá Tổng Quát) → bỏ dòng.
     ⚠ Tên bảng dựng bằng phép cộng chuỗi: khối này cũng nằm trong trang em — viết liền chữ thì
       indexOf bắt nhầm vào chính lời chú/mã của khối thay vì bảng thật. */
  function khoaDeckPA() {
    var r = { G: {}, P: {}, soG: 0, soP: 0 };
    [].forEach.call(D.querySelectorAll('section[data-label]'), function (sec) {
      var lab = sec.getAttribute('data-label') || '';
      var g = /Game (\d+)\/5/.exec(lab), p = /Trắc nghiệm ([A-Z])\b/.exec(lab);
      if (!g && !p) return;
      var ans = [].map.call(sec.querySelectorAll('[data-answer]'), function (e) {
        return (e.textContent || '').replace(/\s+/g, ' ').trim();
      });
      if (!ans.length) return;   /* trang EM cũng có slide Game nhưng không có ô đáp án — đừng so nó với chính nó */
      if (g) {
        var the = sec.querySelector('[data-card]'), tu = [];
        if (the) [].forEach.call(the.children, function (c) { tu.push((c.textContent || '').trim()); });
        var i = tu.indexOf('or');
        r.G[+g[1]] = { ans: ans[0] || '', opts: i > 0 ? [tu[i - 1], tu[i + 1]] : null }; r.soG++;
      } else { r.P[p[1]] = ans; r.soP += ans.length; }
    });
    return r;
  }
  function bangTrangEm(t, ten) {
    var dau = 'var ' + ten + ' = [{"', i = t.indexOf(dau);
    if (i < 0) return null;
    var j = t.indexOf('];', i);
    try { return JSON.parse(t.slice(i + dau.length - 3, j + 1)); } catch (_) { return null; }
  }
  function soDapAn(dk, QG, Q) {
    var lech = [], so = 0, tron = function (a) { return (a || []).slice().sort().join('/'); };
    Object.keys(dk.G).forEach(function (k) {
      var d = dk.G[k], q = null;
      (QG || []).forEach(function (x) { if (+x.so === +k) q = x; });
      so++;
      if (!q) { lech.push('Game ' + k + ': trang em không có câu này'); return; }
      if (q.ans !== d.ans) lech.push('Game ' + k + ': deck «' + d.ans + '» · trang em chấm «' + q.ans + '»');
      else if (d.opts && tron(q.opts) !== tron(d.opts))
        lech.push('Game ' + k + ': thẻ deck ' + d.opts.join('/') + ' · trang em ' + (q.opts || []).join('/'));
    });
    Object.keys(dk.P).forEach(function (P) {
      var em = (Q || []).filter(function (x) { return x.part === P; });
      dk.P[P].forEach(function (a, n) {
        so++;
        var q = em[n];
        if (!q) lech.push(P + (n + 1) + ': trang em không có câu này');
        else if (q.ans !== a) lech.push(P + (n + 1) + ': deck «' + a + '» · trang em chấm «' + q.ans + '»');
      });
    });
    return { lech: lech, so: so };
  }
  function soiDapAn() {
    var ID = 'tkDapAn', TEN = 'Đáp án deck = đáp án trang em chấm (Game · A·C·D)';
    var bo = function () { var e = D.getElementById(ID); if (e && e.parentNode) e.parentNode.removeChild(e); capTieuDe(); };
    var m = sach(D.documentElement.innerHTML).match(/thaycong\.com\/(hoc-[a-z]+-[a-z]+)\b/i);
    var dk = khoaDeckPA();
    if (!m || /^hoc-(a1|a2|b1)-/i.test(m[1]) || !(dk.soG + dk.soP)) { bo(); return; }
    var ten = m[1].toLowerCase();
    fetch('https://ieltsonline.uk/' + ten + '.html?cb=' + Date.now()).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.text();
    }).then(function (t0) {
      var QG = bangTrangEm(t0, 'QG'), Q = bangTrangEm(t0, 'Q');
      if (!QG && !Q) { ve(ID, 'chua', TEN + ' · ' + ten, 'trang em không có bảng đáp án đọc được — chưa kiểm được'); return; }
      var kq = soDapAn(dk, QG, Q);
      ve(ID, kq.lech.length ? 'xau' : 'ok', TEN + ' · ' + ten,
         kq.lech.length
           ? kq.lech.length + '/' + kq.so + ' câu LỆCH: ' + kq.lech.slice(0, 5).join(' · ') + (kq.lech.length > 5 ? ' …' : '')
             + ' — em chọn đúng theo deck sẽ bị chấm sai, điểm đội thiếu. Sửa trang em (hoc + Zalo) theo deck rồi bấm DUA WEB LEN'
           : kq.so + ' câu khớp (' + dk.soG + ' Game · ' + dk.soP + ' câu A·C·D) — bản trang em đang trên mạng');
    })['catch'](function (e) {
      ve(ID, 'chua', TEN, 'không kiểm được — cần mạng tới thaycong.com (' + String(e && e.message || e).slice(0, 40) + ')');
    });
  }

  /* ══ NÚT ⊘ BÀI NÓI · Ô LỚP CẬP NHẬT ĐƯỢC ══════════════════════════════
     ==VA-TUKIEMNOI-27-09== thầy 27/09 (A2 LS Ch1 L2): hai nút «⊘ Không tính» một hàng · «Bài nói ô lớp chưa cập nhật điểm» nhắc mãi
     vì không có nút nào chốt ô lớp. GỌI THỬ HÀM thật: dựng một hàng giả mang sẵn nút ⊘ đời cũ, gọi __noiThu.gatO → phải còn ĐÚNG MỘT
     nút; và __noiThu phải có veLop + bamSlide (nút «Cập nhật điểm ô lớp»). Thêm: mã veVao không còn nút ⊘ cũ chạy SAU nút mới. */
  function soiOLop() {
    var e0 = D.getElementById('tkOLop'), T = W.__noiThu;
    if (!T || typeof T.gatO !== 'function') { if (e0 && e0.parentNode) e0.parentNode.removeChild(e0); capTieuDe(); return; }
    var loi = [], MA = ((D.body && D.body.getAttribute('data-lesson')) || '').trim();
    try {
      var h = D.createElement('div'); h.className = 'nnEm';
      var cu = D.createElement('button'); cu.textContent = '⊘ Không tính'; h.appendChild(cu);
      T.gatO(h, { bai: MA + '-LOP', em: '__tukiem__', luc: new Date().toISOString() });
      var n = [].filter.call(h.querySelectorAll('button'), function (b) { return /Không tính|Tính lại/.test(b.textContent || ''); }).length;
      if (n !== 1) loi.push(n + ' nút ⊘ trên một hàng (phải 1)');
    } catch (e) { loi.push('gọi gatO lỗi: ' + String(e && e.message || e).slice(0, 40)); }
    if (typeof T.veLop !== 'function' || typeof T.bamSlide !== 'function') loi.push('không có nút «Cập nhật điểm ô lớp» — bài ô lớp sẽ nhắc «chưa cập nhật» mãi');
    var src = sach(D.documentElement.innerHTML);
    if (/\/-LOP\$\/\.test\(String\(d\.bai \|\| ''\)\) && W\.__diemNoi\) \{/.test(src)) loi.push('nút ⊘ đời cũ vẫn chạy sau nút mới (thiếu «&& !W.__noiThu»)');
    ve('tkOLop', loi.length ? 'xau' : 'ok', 'Nút ⊘ bài nói · ô lớp', loi.length ? loi.join(' · ') : 'một nút ⊘ mỗi hàng · có nút cập nhật ô lớp');
  }

  /* ══ TRANG TIẾN BỘ + ĐƯỜNG VÀO BÀI TỪ TIẾN BỘ ═══════════════════════════
     ==VA-TUKIEMTB-28-09== Thầy 28/09: «cân nhắc thêm các lỗi trên trang tiến bộ vào danh sách lỗi cần soi ở nút soi» → «cứ thêm».
     Trang tiến bộ + trang em là trang KHÁC deck → tải CHỮ bản trên mạng, cắt đúng khối rồi GỌI THỬ trên đồ giả (không đếm dấu):
      · T1 tkTbExtra: khối VA-EXTRASACH của trang em — chạy với hash #extra + phiên luyện giả → phiên phải bị xoá; hash #14 → phải còn.
      · T2 tkTbDoiEm: khối VA-TBDOIEM2 của tien-bo.html — chạy trên <h1> giả + ?ma= hợp lệ → máy nhớ em + tên có ▾.
      · T4 tkTbNut: link bài dựng từ tien-bo phải mang «?ma=…&nha=1» (đo trên CHỮ: công thức đuôi link).
     ⚠ Chạy khối lạ trong new Function với đồ giả truyền vào — không đụng localStorage / DOM thật của deck (luật CHỈ ĐỌC). */
  function catKhoi(t, dau) {
    var i = t.indexOf(dau); if (i < 0) return '';
    var a = t.lastIndexOf('<script>', i), b = t.indexOf('<\/script>', i);   /* ⚠ viết '<\/' — thẻ đóng script viết liền trong khối này cắt ngang thẻ script của deck (28/09 deck trắng lỗi replaceWith) */
    return (a >= 0 && b > i) ? t.slice(a + 8, b) : '';
  }
  function khoGia(dau) {
    var m = {}; Object.keys(dau || {}).forEach(function (k) { m[k] = String(dau[k]); });
    return { getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
             setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; }, _m: m };
  }
  function soiTienBo() {
    var bo = function () { ['tkTbExtra', 'tkTbDoiEm', 'tkTbNut'].forEach(function (id) {
      var e = D.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); }); capTieuDe(); };
    var src = D.documentElement.innerHTML;
    var m = src.match(/thaycong\.com\/hoc-((?:a1|a2|b1)[a-z0-9-]*)/i);
    if (!m) { bo(); return; }                        /* Phát Âm · bài thử: không có đường tiến bộ Tổng Quát */
    var ten = 'hoc-' + m[1].toLowerCase(), cb = '?cb=' + Date.now();
    var tai = function (u) { return fetch('https://ieltsonline.uk/' + u + cb).then(function (r) { if (!r.ok) throw new Error(u + ' HTTP ' + r.status); return r.text(); }); };
    tai(ten + '.html').then(function (t) {
      var body = catKhoi(t, '/* ==VA-EXTRASACH-28-09==');
      if (!body) { ve('tkTbExtra', 'xau', '«Làm phần Extra»: ' + ten, 'trang em TRÊN MẠNG chưa có bản sửa (bấm «Làm Extra» có thể bị kéo về câu luyện ở slide nghe) — bấm DUA WEB LEN'); return; }
      var les = (t.match(/data-lesson=\\?"([A-Z0-9-]+)\\?"/) || [])[1] || '';
      var k = 'luyen:tq:' + les, loi = [];
      var l1 = khoGia({}); l1.setItem(k, '{"v":2}'); new Function('location', 'localStorage', body)({ hash: '#extra' }, l1);
      if (l1.getItem(k) !== null) loi.push('mở bằng #extra mà phiên luyện cũ VẪN CÒN — em sẽ bị kéo về câu luyện');
      var l2 = khoGia({}); l2.setItem(k, '{"v":2}'); new Function('location', 'localStorage', body)({ hash: '#14' }, l2);
      if (l2.getItem(k) === null) loi.push('tải lại giữa phiên luyện (#số) cũng xoá phiên — mất «giữ phiên»');
      if (!les) loi.push('không đọc được mã bài (data-lesson) của trang em');
      ve('tkTbExtra', loi.length ? 'xau' : 'ok', '«Làm phần Extra»: ' + ten + ' (chạy thử khối trên đồ giả)',
         loi.length ? loi.join(' · ') : '#extra bỏ phiên luyện cũ của đúng bài ' + les + ' · tải lại (#số) vẫn giữ phiên');
    }).catch(function (e) { ve('tkTbExtra', 'chua', '«Làm phần Extra»', 'chưa tải được trang em (' + String(e && e.message || e).slice(0, 40) + ') — cần mạng'); });
    tai('tien-bo.html').then(function (t) {
      /* T2 */
      var body = catKhoi(t, '/* ==VA-TBDOIEM-28-09==');
      if (!body || body.indexOf('VA-TBDOIEM2') < 0) ve('tkTbDoiEm', 'xau', 'Trang tiến bộ: chạm tên để đổi em', 'tien-bo.html TRÊN MẠNG chưa có bản đổi em / nhớ em (VA-TBDOIEM2) — bấm DUA WEB LEN');
      else {
        try {
          var doc = new DOMParser().parseFromString('<!doctype html><body><h1>Em Thử Nghiệm<\/h1><\/body>', 'text/html');
          var gW = {}, ls = khoGia({}), MA = 'tukiemtukiemtukiemtuki';
          new Function('window', 'document', 'localStorage', 'location', 'setInterval', body)(gW, doc, ls, { search: '?ma=' + MA }, function () {});
          if (gW.__tbDoiEm) { gW.__tbDoiEm.danh(); gW.__tbDoiEm.danh(); }
          var ds = []; try { ds = JSON.parse(ls.getItem('app.ds') || '[]'); } catch (_) {}
          var h = doc.querySelector('h1'), loi = [];
          if (!gW.__tbDoiEm) loi.push('khối không mở cửa __tbDoiEm');
          if (!ds.some(function (x) { return x && x.ma === MA && x.ten === 'Em Thử Nghiệm'; })) loi.push('mở tiến bộ mà máy KHÔNG nhớ em (web không lưu được nhiều em)');
          if (!h || h.getAttribute('data-doiem') !== '1') loi.push('tên em không có ▾ / chạm không đổi được em');
          ve('tkTbDoiEm', loi.length ? 'xau' : 'ok', 'Trang tiến bộ: chạm tên để đổi em (chạy thử khối trên đồ giả)',
             loi.length ? loi.join(' · ') : 'mở tiến bộ → máy nhớ em (tên đầy đủ) · tên có ▾ để đổi em');
        } catch (e2) { ve('tkTbDoiEm', 'xau', 'Trang tiến bộ: chạm tên để đổi em', 'khối nổ khi chạy thử: ' + String(e2 && e2.message || e2).slice(0, 60)); }
      }
      /* T4 */
      var co = /duoi\s*=\s*'\?ma='\s*\+\s*encodeURIComponent\(ma\)\s*\+\s*'&nha=1'/.test(t);
      ve('tkTbNut', co ? 'ok' : 'xau', 'Trang tiến bộ: nút ôn mở bài đúng em, chế độ ở nhà (đo trên chữ)',
         co ? 'link bài mang ?ma=<mã em>&nha=1 — em vào đúng hồ sơ, lượt ở nhà không lẫn điểm lớp'
            : 'KHÔNG thấy công thức đuôi «?ma=…&nha=1» — nút ôn có thể mở bài sai em hoặc tính vào điểm lớp');
    }).catch(function (e) {
      ve('tkTbDoiEm', 'chua', 'Trang tiến bộ: chạm tên để đổi em', 'chưa tải được tien-bo.html (' + String(e && e.message || e).slice(0, 40) + ') — cần mạng');
      ve('tkTbNut', 'chua', 'Trang tiến bộ: nút ôn mở bài đúng em', 'chưa tải được tien-bo.html — cần mạng');
    });
  }

  W.__tuKiemChay = chay;

  /* ── lối vào ──────────────────────────────────────────────────────
     Deck thầy: nút 🩺 cạnh ⚙️ trên thanh dưới.
     Bản học sinh: KHÔNG thêm nút nào em nhìn thấy — chỉ phím tắt
     Ctrl+Alt+K, hoặc thêm ?kiem=1 vào địa chỉ. Một cái nút lạ trước mặt
     em là một câu hỏi thầy phải trả lời giữa buổi. */

  /* ══ ĐO SÂU — CHUỘT PHẢI VÀO NÚT 🩺 ══════════════════════════════════
     ==VA-DOSAU-21-09==  Thầy 21/09: *"giờ làm chế độ đo sâu giúp tôi nhé.
     Có thể đo từ deck thầy bằng cách chuột phải vào nút đo hay cơ chế nào
     đó tương tự."* · *"đo cả deck thầy và bản web học sinh bằng 1 lần bấm
     nhé"* · *"cố gắng tái hiện mọi thao tác của học sinh trong 1 buổi học
     nhé"* · *"và của thầy nữa"*.

     Bảng 🩺 thường CHỈ ĐỌC, nên nó mù trước họ lỗi nặng nhất của sổ tay —
     «NÚT CÂM» (~13 mục): cú bấm bị nuốt ở window-capture, `innerHTML = h`
     xoá mất thẻ đang mở, tay nghe gắn vào thẻ đã bị dựng lại. Muốn biết
     một nút có ai nghe không thì phải BẤM THỬ.

     ⚠ VÌ SAO TÁCH KHỎI NÚT THƯỜNG: bấm thử có tác dụng phụ — mở menu, đổi
       slide, chọn đáp án. Giữa buổi dạy mà bảng tự bấm loạn thì tệ hơn cái
       lỗi nó đi tìm. Nên: CHUỘT PHẢI + xác nhận, thầy chủ động chọn lúc.

     ━━ BỐN LỚP CHẮN, dựng trước khi bắn cú bấm nào ━━━━━━━━━━━━━━━━━━━━
       ① DANH SÁCH CẤM — không bao giờ bấm nút xoá / đăng xuất / thoát;
       ② KHOÁ ĐƯỜNG GỬI — `fetch` và `XMLHttpRequest.send` bị nuốt; không
         một byte nào rời máy, nên bấm NỘP cũng không sinh bài rác trên
         Supabase. Đếm số lần bị chặn rồi báo ra — đó chính là phép đo
         «nút nộp có chạy tới bước gửi không»;
       ③ KHOÁ SỔ — `localStorage.setItem` / `sessionStorage.setItem` bị
         nuốt, nên không cú bấm nào để lại dấu trên máy thầy;
       ④ TRẢ LẠI NGUYÊN TRẠNG — gỡ mọi lớp chắn trong `finally`, bấm
         Escape đóng thứ vừa mở, và quay về ĐÚNG SLIDE ban đầu.

     ━━ KỊCH BẢN MỘT BUỔI HỌC ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     Bên nào cũng chạy đúng một mạch `kichBan()`; khác nhau ở chỗ trang ấy
     có gì. Thầy: đi hết slide · bấm mọi nút trên thanh và trong slide. Em:
     chọn đáp án mọi câu · bấm nộp · xem phiếu. Cái nào trang không có thì
     ghi «chưa đo được», không kêu. */

  var CAM_BAM = /xoá|xoa|delete|đăng xuất|logout|thoát|reset/i;

  function daoDuoc(e) {
    if (!e || e.disabled) return false;
    var t = (e.textContent || '') + ' ' + (e.getAttribute('title') || '')
          + ' ' + (e.id || '') + ' ' + (e.className || '');
    if (CAM_BAM.test(t)) return false;
    if (e.closest && e.closest('#tkHop')) return false;   /* bảng của chính mình */
    /* ==VA-TUKIEMTUTHAY-03-10== nút ⚙ thu/mở hàng ô chọn trên slide 👑 Lesson champion (.btAn/.btLoc) CỐ Ý vẽ lại chính nó —
       thầy 03/10 nhận dòng đỏ «thẻ BIẾN MẤT … 👑 Lesson cham·⚙» là báo oan. Không bấm thử hai nút ấy. */
    if (e.closest && e.closest('.btAn, .btLoc, .btXin')) return false;   /* VA-TUKIEMXIN-11-10 · nút 🙋 Xin thầy gia hạn CỐ Ý đổi thành ô nhắn — báo oan «thẻ BIẾN MẤT» 11/10 */
    return e.offsetParent !== null;
  }

  function chanTam() {
    /* trả về {go, so} — LUÔN gọi go() trong finally */
    var f = W.fetch;
    var x = W.XMLHttpRequest && W.XMLHttpRequest.prototype.send;
    var l = W.localStorage && W.localStorage.setItem;
    var s2 = W.sessionStorage && W.sessionStorage.setItem;
    var demGui = 0, demGhi = 0;
    try {
      W.fetch = function () { demGui++;
        return Promise.reject(new Error('do sau: da chan')); };
    } catch (_) {}
    try { W.XMLHttpRequest.prototype.send = function () { demGui++; }; } catch (_) {}
    try { W.localStorage.setItem = function () { demGhi++; }; } catch (_) {}
    try { W.sessionStorage.setItem = function () { demGhi++; }; } catch (_) {}
    return {
      go: function () {
        try { W.fetch = f; } catch (_) {}
        try { if (x) W.XMLHttpRequest.prototype.send = x; } catch (_) {}
        try { if (l) W.localStorage.setItem = l; } catch (_) {}
        try { if (s2) W.sessionStorage.setItem = s2; } catch (_) {}
      },
      so: function () { return { gui: demGui, ghi: demGhi }; }
    };
  }

  function bamThu(e) {
    /* {phanUng, con} — trang CÓ ĐỔI GÌ sau cú bấm không, và thẻ CÒN
       trong DOM không.

       ⚠ ĐỪNG ĐO BẰNG «CÚ BẤM CÓ TỚI document KHÔNG». Deck của nhà CỐ Ý
         nuốt cú bấm ở window-capture (khối chặn điều hướng), nên mồi
         đặt ở bubble không bao giờ nhận được — 11:11 ngày 21/09 thầy
         nhận «89/158 nút CÂM», trong đó có cả nút ⏸ thầy bấm hằng ngày.
         Tay nghe thật của nút nằm TRÊN CHÍNH NÓ hoặc ở capture, chạy
         trước khối chặn; chỉ cái mồi của ta là không thấy gì.
       ⚠ Và «không phản ứng» KHÔNG bị tính là hỏng (nút phát tiếng chẳng
         đổi gì trong DOM). Chỉ THẺ BIẾN MẤT mới là dấu hiệu chắc — đó
         đúng là bẫy `innerHTML = h` đã nuốt cái <select> đang mở. */
    var doi = 0;
    var qs = null;
    try {
      qs = new W.MutationObserver(function (m) { doi += m.length; });
      qs.observe(D.body, { childList: true, subtree: true, attributes: true });
    } catch (_) {}
    try {
      ['pointerdown', 'mousedown', 'mouseup', 'click'].forEach(function (t) {
        var ev;
        try {
          ev = new W.MouseEvent(t, { bubbles: true, cancelable: true,
                                     view: W, button: 0 });
        } catch (_) {
          ev = D.createEvent('MouseEvents'); ev.initEvent(t, true, true);
        }
        e.dispatchEvent(ev);
      });
    } catch (_) {}
    /* ⚠ MutationObserver GIAO SỔ KHÔNG ĐỒNG BỘ — và disconnect() BỎ
         LUÔN sổ đang chờ. Bản đầu đọc `doi` ngay sau khi bấm, nên `doi`
         LUÔN bằng 0 và mọi nút đều bị coi là câm. Dòng đỏ «nút nộp —
         bấm xong KHÔNG có gì đổi» ở bảng 12:58 ngày 21/09 là do đây:
         đo trên trang thật thì cú bấm ấy sinh 10–18 thay đổi.
         takeRecords() lấy sổ đang chờ NGAY, đồng bộ — phải gọi TRƯỚC
         disconnect(). */
    try { if (qs) doi += qs.takeRecords().length; } catch (_) {}
    try { if (qs) qs.disconnect(); } catch (_) {}
    var con = D.body.contains(e);
    /* ==VA-TUKIEMVELAI-04-10== NÚT data-act ĐƯỢC VẼ LẠI ≠ BIẾN MẤT. Bảng điểm deck Phát Âm (R2 · Bảng điểm)
       tự vẽ lại bằng innerHTML mỗi 10 giây và sau mỗi cú bấm; tay nghe đặt ở document (capture) theo data-act,
       nên nút mới y hệt vẫn bấm được. Thầy 04/10 nhận «5 thẻ BIẾN MẤT … Đổi lớp · ⏱ · 📺 · ⚙ · 📤» là báo oan.
       Chỉ tha cho <button> có data-act khi trang còn một nút CÙNG data-act; <select> đang mở bị nuốt vẫn là lỗi thật. */
    if (!con && e.tagName === 'BUTTON' && e.getAttribute('data-act')) {
      try {
        var a = e.getAttribute('data-act').replace(/["\\]/g, '');
        if (D.querySelector('button[data-act="' + a + '"]')) con = true;
      } catch (_) {}
    }
    return { phanUng: doi > 0, con: con };
  }

  function nhanPhim(k) {
    /* ==VA-TUKIEM10-23-09== ⚠ DECK NUỐT LỆNH ĐỔI SLIDE 350 ms SAU MỘT CÚ
       BẤM (`show()`: «if (__uiClickAt && now − __uiClickAt < 350) return»
       — chống bấm đúp). Lượt đi bấm thử nút rồi nhấn mũi tên NGAY, nên
       slide không đổi, vòng lặp tưởng đã quay lại, và DỪNG ở slide đầu:
       đo trên deck A2 LS Ch1 L2 23/09 — «Đi hết 23 slide» mà chỉ bấm được
       1 nút, «42 ô câu hỏi mà không slide nào hiện câu nào». Xoá dấu ấy
       trước mỗi phím thì đi đủ 23 slide · 103 nút · 42/42 câu. */
    try { W.__uiClickAt = 0; } catch (_) {}
    try {
      D.dispatchEvent(new W.KeyboardEvent('keydown',
        { key: k, bubbles: true, cancelable: true }));
    } catch (_) {}
  }

  function nhan(sec) {
    return String((sec && sec.getAttribute && sec.getAttribute('data-label'))
                  || '?').slice(0, 14);
  }

  /* ── một mạch kịch bản, chạy được ở CẢ HAI bên ────────────────────── */
  function kichBan() {
    var ra = [], loiJS = [];
    function batLoi(e) { loiJS.push(String((e && e.message) || e)); }
    W.addEventListener('error', batLoi, true);

    /* ① đi hết mọi slide — thao tác thầy làm nhiều nhất trong buổi */
    /* ⚠ BÀI CỦA NHÀ CÓ BỐN DẠNG Ô ĐÁP ÁN, KHÔNG PHẢI MỘT. Bản đầu chỉ
       biết `.qopt/[data-tu]/radio`, nên slide «✍ Vocabulary review»
       (6 câu kéo chữ) bị báo «0/6 câu, không ô nào nhận được cú bấm»
       trong khi em vẫn làm được — đo trên trang thật 21/09. Ba dạng còn
       lại: select.gap (chọn từ), input.gap (điền chữ), và .blank[data-w]
       (bấm chip rồi bấm chỗ trống).
       ⚠ Và xác nhận bằng DẤU VẾT THẬT — ô có đổi giá trị / lên class
         filled — chứ không phải bằng «ta đã bấm». */
    function traLoiThu(q) {
      /* ==VA-TUKIEMC3L3-11-12== Word Hunt: ô .gap ẩn + readonly, em trả lời bằng CHẠM CHỮ và chỉ khi thầy đang mở câu (conGio)
         → ngoài giờ không máy nào trả lời được. Không tính vào mẫu số (A2 RW Ch3 L3 «17/18» 11/12: câu hỏng là Word Hunt q120). */
      if (q.closest && q.closest('.dictSlide[data-dict-kieu="tim"]') && /\bdictRow\b/.test(q.className || '')) return 'game';
      /* ==VA-TFBTN-24-09== BIẾT Ô ĐÚNG/SAI, VÀ NỚI LÊN CHA KHI ĐỀ Ở NGOÀI Ô.
         Bản cũ chỉ soi bốn dạng ô TRONG q, mà câu True-False của nhà
         dùng .tfbtn trong .tfrow — ô trả lời THẬT (tay nghe gắn .sel,
         máy chấm đọc .tfbtn.sel so với data-ans). Đo 24/09: 721 câu
         bị báo «không nhận được câu trả lời» oan trên 116 deck. */
      var OO = '.qopt,.tfbtn,[data-tu],input[type=radio],select,input,.blank';
      if (!q.querySelector(OO) && q.parentElement) {
        var up = q.parentElement, n3 = 0;
        while (up && n3 < 3) {
          /* ⚠ ĐỪNG nới qua câu khác: cha trùm hai [data-qn] thì ô nó
             thấy có thể là ô của câu bên cạnh. */
          if (up.querySelectorAll('[data-qn]').length > 1) break;
          if (up.querySelector(OO)) { q = up; break; }
          up = up.parentElement; n3++;
        }
      }
      var coO = !!q.querySelector(OO);
      var o = q.querySelector('.qopt,.tfbtn,[data-tu],input[type=radio]');
      if (o && daoDuoc(o)) { bamThu(o); return true; }
      var se = q.querySelector('select');
      if (se && daoDuoc(se)) {
        for (var i = 0; i < se.options.length; i++) {
          if (se.options[i].value) { se.selectedIndex = i; break; }
        }
        try { se.dispatchEvent(new W.Event('change', { bubbles: true })); }
        catch (_) {}
        return !!se.value;
      }
      var ip = q.querySelector('input[type=text],input:not([type]),input.gap');
      if (ip && daoDuoc(ip)) {
        ip.value = 'x';
        try { ip.dispatchEvent(new W.Event('input', { bubbles: true })); }
        catch (_) {}
        return ip.value === 'x';
      }
      var bl = q.querySelector('.blank');
      if (bl && daoDuoc(bl)) {
        var tu = (bl.getAttribute('data-w') || '').trim();
        var san2 = q.closest ? q.closest('section') : null;
        var ds2 = san2 ? [].slice.call(san2.querySelectorAll('.chip')) : [];
        var ch = null;
        for (var k = 0; k < ds2.length; k++) {
          if ((ds2[k].textContent || '').trim() === tu) { ch = ds2[k]; break; }
        }
        if (!ch) ch = ds2[0];
        if (ch && daoDuoc(ch)) {
          bamThu(ch); bamThu(bl);
          return /filled/.test(bl.className)
                 || (bl.textContent || '').indexOf('___') < 0;
        }
      }
      /* không có ô nào ở đâu cả → CÂU TỰ LUẬN. Đếm nó là câu hỏng
         thì mọi câu thảo luận đỏ vĩnh viễn. */
      return coO ? false : 'tu';
    }
    /* ==VA-TUKIEMDEM-26-09== ⚠ ĐỪNG ĐẾM BẢN CHÉP TRONG HỘP 📖. Tới slide có data-cumnguon, trang em chép slide nguồn
       vào #cumThan thành <section class="cumNoiDung" data-label=…> — 22:13 26/09 A2 LS Ch1 L1 báo «20/21» vì thế. */
    var sl = [].filter.call(D.querySelectorAll('section[data-label]'), function (s) {
      return !/\bcumNoiDung\b/.test(s.className || '') && !(s.closest && s.closest('#cumThan'));
    });
    var dau = D.querySelector('section.slide.on');
    var bam = 0, im = 0, mat = [], daTraLoi = 0, tongCau = 0, tuLuan = 0, game = 0, khong = [];   /* VA-TUKIEMC3L3-11-12 */
    /* ⚠ PHẢI VỀ SLIDE ĐẦU TRƯỚC KHI ĐI. Trang em NHỚ slide lần trước —
       14:21 ngày 21/09 nó mở sẵn ở slide 25 (slide cuối), nên 25 lần
       ArrowRight không đi đâu cả: cả lượt đi chỉ đứng ở một slide, và
       slide ấy không có nút nào khớp danh sách → «trang này không có
       nút nào» trong khi trang có 200 nút. */
    for (var v = 0; v < sl.length + 2; v++) {
      var t0 = D.querySelector('section.slide.on');
      nhanPhim('ArrowLeft');
      if (D.querySelector('section.slide.on') === t0) break;
    }
    /* ⚠ MỖI SLIDE ĐO ĐÚNG MỘT LẦN. Nếu phím mũi tên không đổi slide
       (trang không nghe phím, hay đã tới cuối) thì vòng lặp đứng nguyên
       một chỗ và đếm cùng mấy câu ấy nhiều lần — bài kiểm ⑲b bắt được
       «6/6» cho một slide chỉ có 3 câu. Thấy quay lại slide đã đo thì
       DỪNG, đừng đếm thêm. */
    var daDi = [];
    for (var i = 0; i < sl.length && i < 60; i++) {
      var nay = D.querySelector('section.slide.on') || sl[i];
      if (daDi.indexOf(nay) >= 0) break;
      daDi.push(nay);
      /* ② mọi nút trên slide ấy: bấm thử.
         ⚠ .chip và .blank cũng là thứ em chạm vào (bài kéo chữ) — thiếu
           hai cái này thì slide Vocabulary review trông như không có gì. */
      var ds = [].slice.call(nay.querySelectorAll(
        'button,[role="button"],select,.g-chon,[data-act],.qopt,[data-tu],'
        + '.chip,.blank'))
        .filter(daoDuoc).filter(function (x) { return !(x.closest && x.closest('[data-toi-nhan]')); }).slice(0, 12);   /* ==VA-TUKIEMGIA-29-12== nút chuyển slide: không bấm thử */
      for (var j = 0; j < ds.length; j++) {
        var r = bamThu(ds[j]);
        bam++;
        var ten = (ds[j].textContent || ds[j].id || ds[j].tagName)
                    .trim().slice(0, 12) || '(trong)';
        if (!r.con) mat.push(nhan(nay) + '·' + ten);
        else if (!r.phanUng) im++;
        /* ==VA-TUKIEMGIA2-31-12== nút bấm vào là sang slide khác (thẻ bước ②③): quay về slide đang đo */
        for (var qv = 0; qv < sl.length + 2; qv++) { var dg = D.querySelector('section.slide.on'); if (!dg || dg === nay) break; nhanPhim(sl.indexOf(dg) > sl.indexOf(nay) ? 'ArrowLeft' : 'ArrowRight'); if (D.querySelector('section.slide.on') === dg) break; }
      }
      /* ③ EM LÀM BÀI — TRẢ LỜI NGAY TRÊN SLIDE ĐANG MỞ, TRONG LƯỢT ĐI.
         ⚠ Đo ở cuối lượt thì chỉ còn slide cuối; 11:21 bản đếm cả deck
           ra «0/43 câu» vì slide ẩn có offsetParent null, còn bản đếm
           «slide đang mở» thì chỉ hỏi được 6 câu trên 49. Một buổi học
           thật là em trả lời MỌI câu, nên đo trong lượt đi mới đúng. */
      var qs2 = [].slice.call(nay.querySelectorAll('[data-qn]'))
        .filter(function (q) { return q.offsetParent !== null; });
      for (var m2 = 0; m2 < qs2.length; m2++) {
        var r2 = traLoiThu(qs2[m2]);
        if (r2 === 'tu') { tuLuan++; continue; }
        if (r2 === 'game') { game++; continue; }   /* VA-TUKIEMC3L3-11-12 */
        tongCau++;
        if (r2) daTraLoi++;
        else if (khong.length < 6) khong.push(nhan(nay) + ' câu ' + (qs2[m2].getAttribute('data-qn') || '?'));   /* VA-TUKIEMC3L3-11-12 nói câu NÀO */
      }
      nhanPhim('ArrowRight');
      if (D.querySelector('section.slide.on') === nay) { nhanPhim('Escape'); nhanPhim('ArrowRight'); }   /* ==VA-TUKIEMGIA2-31-12B== màn phủ kín đang mở giữ phím mũi tên: Esc rồi đi tiếp */
    }
    /* ==VA-TUKIEM10-23-09== nói THẬT số slide đã đi — dòng cũ in
       «Đi hết 23 slide» trong khi lượt đi đứng yên ở slide đầu. */
    if (daDi.length < sl.length) {
      ra.push({ ten: 'Đi hết các slide', tt: 'chua',
        vi: 'chỉ đi được ' + daDi.length + '/' + sl.length + ' slide — phím '
          + 'mũi tên không đổi slide nữa; các dòng «em trả lời», «bấm thử» '
          + 'dưới đây chỉ nói về ' + daDi.length + ' slide ấy' });
    }
    ra.push(bam
      ? { ten: 'Đi ' + daDi.length + '/' + sl.length + ' slide, bấm thử ' + bam + ' nút',
          tt: mat.length ? 'xau' : 'ok',
          vi: mat.length
            ? (mat.length + ' thẻ BIẾN MẤT sau cú bấm (bẫy innerHTML): '
               + mat.slice(0, 5).join(' · '))
            : (bam - im) + '/' + bam + ' nút làm trang đổi gì đó ngay; '
              + im + ' nút không đổi gì thấy được (nút phát tiếng, nút '
              + 'ghi ngầm… đều thế — KHÔNG phải lỗi)' }
      : { ten: 'Bấm thử các nút', tt: 'chua', vi: 'trang này không có nút nào' });

    /* ③ EM LÀM BÀI: chọn một đáp án cho mỗi câu */
    /* ⚠ ĐẾM TRÊN SLIDE ĐANG MỞ, ĐỪNG ĐẾM CẢ DECK. Deck chỉ hiện MỘT
       slide; 43 câu của bài nằm rải các slide đang ẩn nên `offsetParent`
       của chúng là null và `daoDuoc()` trả false — bảng 11:21 ngày 21/09
       báo «0/43 câu, không ô đáp án nào nhận được cú bấm» trong khi
       chẳng ô nào hỏng. Kịch bản đã đi hết slide ở bước ① rồi, nên ở đây
       chỉ hỏi về chỗ ĐANG NHÌN THẤY. */
    var het = D.querySelectorAll('[data-qn]').length;
    if (tongCau) {
      ra.push({ ten: 'Em trả lời ' + daTraLoi + '/' + tongCau
                     + ' câu (đi hết mọi slide)',
        tt: daTraLoi === tongCau ? 'ok' : 'xau',
        vi: daTraLoi === tongCau
          ? ('câu nào cũng trả lời được (bài khai ' + het + ' ô câu hỏi'
             + (tuLuan ? ' · ' + tuLuan + ' câu tự luận, không có ô chọn là đúng' : '')
             + (game ? ' · ' + game + ' câu Word Hunt (chạm chữ khi thầy mở câu) không tính' : '')
             + ')')
          : ((tongCau - daTraLoi) + ' câu KHÔNG nhận được câu trả lời: ' + khong.join(' · ') + ' — '
             + 'xem lại ô đáp án của mấy câu ấy'
             + (game ? ' (' + game + ' câu Word Hunt — chạm chữ khi thầy mở câu — không tính)' : '')
             + (tuLuan ? ' (' + tuLuan + ' câu tự luận đã bỏ khỏi mẫu số)' : '')) });
    } else if (het) {
      ra.push({ ten: 'Em trả lời các câu', tt: 'chua',
        vi: 'bài khai ' + het + ' ô câu hỏi mà không slide nào hiện ra câu '
          + 'nào — nghi ô câu hỏi bị ẩn hết' });
    }

    /* ④ EM BẤM NỘP — đường gửi đã bị khoá nên không sinh bài rác.
       Phép đo ở đây là: nút nộp có CHẠY TỚI bước gửi không. */
    var nop = D.querySelector('.scSend,[data-nop],#nutNop,button[data-act="nop"]');
    if (nop && daoDuoc(nop)) {
      var rn = bamThu(nop);
      /* Nút nộp mà bấm xong KHÔNG đổi gì trên màn là đáng ngờ thật: nó
         phải đổi chữ, mở hộp, hoặc ít nhất khoá chính nó lại. */
      ra.push({ ten: 'Em bấm NỘP BÀI', tt: (rn.phanUng && rn.con) ? 'ok' : 'xau',
        vi: !rn.con ? 'nút nộp BIẾN MẤT sau cú bấm'
          : rn.phanUng ? 'nút nộp có phản ứng (đường gửi đang bị khoá nên '
                       + 'không có bài rác nào lên máy chủ)'
                       : 'bấm xong KHÔNG có gì đổi trên màn — nghi nút chết' });
    } else {
      ra.push({ ten: 'Nút nộp bài', tt: 'chua',
        vi: 'trang này không có nút nộp' });
    }

    /* ⑤ lỗi JS nổi lên trong suốt kịch bản */
    W.removeEventListener('error', batLoi, true);
    ra.push({ ten: 'Không lỗi JS nào nổi lên khi thao tác',
      tt: loiJS.length ? 'xau' : 'ok',
      vi: loiJS.length ? (loiJS.length + ' lỗi: ' + loiJS.slice(0, 3).join(' · '))
                       : 'chạy hết kịch bản, không lỗi nào' });

    /* ⑥ trả lại slide ban đầu */
    try {
      if (dau) {
        for (var k = 0; k < sl.length + 2; k++) {
          if (D.querySelector('section.slide.on') === dau) break;
          nhanPhim('ArrowLeft');
        }
      }
    } catch (_) {}
    nhanPhim('Escape');
    return ra;
  }

  /* chạy kịch bản có đủ lớp chắn — dùng cho CẢ deck thầy lẫn bản em */
  function doSauLang() {
    var ch = chanTam();
    var ra;
    try { ra = kichBan(); }
    catch (e) { ra = [{ ten: 'Đo sâu', tt: 'chua', vi: 'lỗi: ' + e.message }]; }
    finally { ch.go(); }
    var so = ch.so();
    ra.push({ ten: 'Không gì rời khỏi máy trong lúc đo', tt: 'ok',
      vi: 'đã chặn ' + so.gui + ' lời gọi mạng và ' + so.ghi
        + ' lần ghi vào máy' });
    return ra;
  }
  W.__tuKiemSauLang = doSauLang;

  /* ── bản em: mở tab rồi nhờ nó tự đo, trả kết quả qua postMessage ─── */
  function doSauBanEm(xong) {
    var m = D.documentElement.innerHTML.match(/thaycong\.com\/(hoc-[a-z0-9-]+)/i);
    if (!m) { xong([{ ten: 'Bản học sinh', tt: 'chua',
      vi: 'không thấy địa chỉ bản em trong deck' }]); return; }
    var u = 'https://ieltsonline.uk/' + m[1] + '.html?dosau=1&cb=' + Date.now();
    var w2;
    try { w2 = W.open(u, '_blank'); } catch (_) {}
    if (!w2) { xong([{ ten: 'Bản học sinh', tt: 'chua',
      vi: 'trình duyệt chặn mở tab — cho phép popup rồi bấm lại' }]); return; }
    var da = false;
    function nhanTin(ev) {
      if (!ev.data || ev.data.tuKiem !== 'ketqua') return;
      da = true;
      W.removeEventListener('message', nhanTin);
      try { w2.close(); } catch (_) {}
      xong((ev.data.ds || []).map(function (x) {
        return { ten: 'EM · ' + x.ten, tt: x.tt, vi: x.vi };
      }));
    }
    W.addEventListener('message', nhanTin);
    var gui = setInterval(function () {
      try { w2.postMessage({ tuKiem: 'dosau' }, 'https://ieltsonline.uk'); }
      catch (_) {}
    }, 700);
    setTimeout(function () {
      clearInterval(gui);
      if (da) return;
      W.removeEventListener('message', nhanTin);
      xong([{ ten: 'Bản học sinh', tt: 'chua',
        vi: 'bản em không trả lời trong 25 giây — trang đã lên mạng chưa?' }]);
    }, 25000);
  }

  function veThem(ds) {
    var h = D.getElementById('tkHop');
    if (!h) return;
    var h3 = h.querySelector('h3');
    ds.forEach(function (x) {
      var d = D.createElement('div');
      d.className = 'd ' + x.tt;
      d.innerHTML = (x.tt === 'ok' ? '✓ ' : x.tt === 'xau' ? '✗ ' : '… ')
        + '🔬 ' + x.ten + '<span class="vi">'
        + String(x.vi || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
        + '</span>';
      if (h3 && h3.nextSibling) h.insertBefore(d, h3.nextSibling);
      else h.appendChild(d);
    });
    capTieuDe();
  }

  function doSau() {
    if (!W.confirm('ĐO SÂU sẽ TÁI HIỆN MỘT BUỔI HỌC: đi hết các slide, bấm '
        + 'thử mọi nút, chọn đáp án, bấm nộp — trên deck này VÀ trên bản '
        + 'web của em.\n\nMọi đường gửi và mọi chỗ ghi đều bị khoá trong '
        + 'lúc đo, nên không có bài rác nào lên máy chủ.\n\nNên làm NGOÀI '
        + 'giờ dạy. Đo bây giờ?')) return;
    /* ⚠ CHỈ VẼ BẢNG MỘT LẦN. Bản đầu gọi `chay()` lần thứ hai sau khi đo
       xong deck — và lần vẽ ấy XOÁ SẠCH mọi dòng 🔬 đã thêm, trong đó có
       dòng «đang đo bản học sinh». Thầy bấm lúc 11:30 rồi chụp bảng: sạch
       hết dòng đỏ, nhưng cũng không còn dấu vết nào của phần EM, nên
       không biết là đang chờ hay đã hỏng. Nay vẽ MỘT lần rồi chỉ thêm. */
    chay();
    var cua = doSauLang().map(function (x) {
      return { ten: 'THẦY · ' + x.ten, tt: x.tt, vi: x.vi };
    });
    veThem(cua);
    veThem([{ ten: 'EM · đang mở bản học sinh…', tt: 'chua',
      vi: 'tab mới vừa mở; chờ tối đa 25 giây rồi dòng này sẽ đổi thành '
        + 'kết quả — nếu trình duyệt hỏi, cho phép mở cửa sổ bật lên' }]);
    doSauBanEm(function (ds) {
      /* thay dòng chờ bằng kết quả thật, đừng để hai dòng chồng nhau */
      var h = D.getElementById('tkHop');
      if (h) {
        [].forEach.call(h.querySelectorAll('.d'), function (d) {
          if (/EM · đang mở/.test(d.textContent || '')) d.remove();
        });
      }
      veThem(ds);
    });
  }

  W.__tuKiemSau = doSau;

  function gan() {
    var ti = D.title || '';
    /* ⚠ BẢN HỌC SINH PHẢI ĐƯỢC LOẠI TRƯỚC. Deck Phát Âm bản em mang
       title «… · bản học sinh» và vẫn có đủ mọi dấu hiệu khác của deck
       thầy (sbBoard, engine của deck…), nên nếu hỏi «có phải bản thầy»
       trước thì em cũng thấy nút. */
    /* ==VA-TUKIEM10-23-09== ⚠ ĐỌC CẢ TÊN FILE, KHÔNG CHỈ TIÊU ĐỀ. Deck B1
       mang tiêu đề «B1 · Topic 4 · Part 2 · Lesson 1 · …» — không chữ nào
       khớp «Ban thay/offline/online», cũng không có #locMoc → cả 112 deck
       B1 CHƯA TỪNG hiện nút 🩺 (đo 23/09, bài kiểm bundler ③ đỏ). Tên file
       thì luôn nói thật: «… - Ban thay (offline).html» / «… - Ban hoc sinh
       (gui Zalo).html». */
    var duong = '';
    try { duong = decodeURIComponent(W.location.pathname || ''); } catch (_) {}
    if (/bản học sinh|Hoc Sinh|Student/i.test(ti) || /Ban hoc sinh/i.test(duong)) return;
    var laThay = /Ban thay|Ban Giao Vien|offline|online|Webinar/i.test(ti)
              || /Ban thay/i.test(duong)
              || !!D.getElementById('locMoc');
    if (!laThay) return;
    if (D.getElementById('tkNut')) return;
    /* chỗ đặt: cạnh ⚙️ nếu có, không thì cuối thanh công cụ */
    var set = D.getElementById('cSet');
    var thanh = set ? set.parentNode : D.getElementById('ctrl');
    if (!thanh) {
      /* Deck Phát Âm KHÔNG có thanh công cụ nào — nội dung do component
         dựng, các khối vá trước đều tự treo nút nổi. Làm theo lối ấy:
         một nút nhỏ góc trái dưới, mờ, không chen vào chỗ nào đang dùng
         (góc phải dưới đã có hai nút của khối khác). */
      var f = D.createElement('button');
      f.id = 'tkNut'; f.type = 'button';
      f.title = 'Tự kiểm — soi các lỗi hay gặp, chỉ ĐỌC, không sửa gì';
      f.textContent = '🩺';
      /* ==VA-TUKIEMGIA3-31-12== dời xuống dưới «📋 Phiếu lớp», trước đây hai nút chồng nhau */
      f.style.cssText = 'position:fixed;left:8px;top:60px;z-index:2147483500;'
        + 'width:38px;height:38px;border-radius:50%;border:1px solid #2b6a58;'
        + 'background:rgba(11,58,52,.55);color:#eaf6f2;font-size:18px;'
        + 'cursor:pointer;opacity:.45;line-height:1';
      f.addEventListener('mouseenter', function () { f.style.opacity = '1'; });
      f.addEventListener('mouseleave', function () { f.style.opacity = '.45'; });
      f.addEventListener('click', function (e) { e.stopPropagation(); chay(); });
      f.addEventListener('contextmenu', function (e) {
        e.preventDefault(); e.stopPropagation(); doSau();
      });
      f.title += ' · chuột phải: ĐO SÂU (bấm thử các nút)';
      (D.body || D.documentElement).appendChild(f);
      return;
    }
    var b = D.createElement('button');
    b.id = 'tkNut'; b.type = 'button';
    b.className = set ? set.className : 'cbtn';
    b.title = 'Tự kiểm — soi các lỗi hay gặp, chỉ ĐỌC, không sửa gì';
    b.textContent = '🩺';
    b.addEventListener('click', function (e) { e.stopPropagation(); chay(); });
    b.addEventListener('contextmenu', function (e) {
      e.preventDefault(); e.stopPropagation(); doSau();
    });
    b.title += ' · chuột phải: ĐO SÂU (bấm thử các nút)';
    if (set) thanh.insertBefore(b, set); else thanh.appendChild(b);
  }

  try {
    D.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.altKey && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault(); chay();
      }
    });
    if (/[?&]kiem=1/.test(location.search)) setTimeout(chay, 1200);
  } catch (_) {}

  /* ⚠ GẮN NÚT PHẢI KIÊN TRÌ, KHÔNG GẮN MỘT LẦN RỒI THÔI.
     Deck thầy dựng nội dung bằng bundler (`replaceWith` cả tài liệu), nên
     lúc khối này chạy thì thanh công cụ CHƯA CÓ — và sau khi có, cú gắn
     một lần lúc DOMContentLoaded cũng đã bị thay sạch. Thầy 20/09 mở deck
     và báo «không thấy» đúng vì thế.
     Thử lại mỗi 700 ms, tối đa 30 lần (21 giây), dừng ngay khi gắn được.
     Rẻ, và không có cách nào biết trước bundler dựng xong lúc nào. */
  var lan = 0;
  var nhip = setInterval(function () {
    lan++;
    gan();
    if (D.getElementById('tkNut') || lan > 30) clearInterval(nhip);
  }, 700);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', gan);
  else gan();
})();

/* VA-TFBTN-24-09 */
