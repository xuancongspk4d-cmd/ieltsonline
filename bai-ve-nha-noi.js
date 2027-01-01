/* ==VA-BAIVENHA2-14-11== · máy thu bài nói của trang bài về nhà — CHÉP NGUYÊN VĂN từ trang học bằng sinh_noi_nha.py, ĐỪNG sửa tay ở đây.
   Khối: VA-THUNOI2-15-09 · VA-NXEM-26-09 · VA-THUDINH-16-09 */

/* VA-THUNOI2-15-09 · khối thu bài nói.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/thunoi_a2.js
   Sửa ở nguồn rồi chạy lại va_thunoi.py. */
/* thunoi_a2.js — VA-THUNOI2-15-09 · khối THU BÀI NÓI cho trang bài của em
 *
 * Chèn ở VÙNG NGOÀI của hoc-a2-*.html, KHÔNG đụng chuỗi __bundler/template.
 * Nó gắn khối thu vào NEO #oThuNoi — ô rỗng nằm trong "📚 Bài tập về nhà ·
 * bắt buộc ⭐" do va_baitapnoi.py đặt. Không có neo thì không gắn gì.
 *
 * ═══ SỐ ĐO THẬT, ĐỪNG ĐOÁN LẠI (15/09, ba máy) ═══════════════════════════
 *   Android Chrome 152   webm/opus  16 kbps thật  → 117 KB/phút
 *   iPhone Chrome 153    webm/opus  51 kbps thật  → 375 KB/phút
 *   iPhone Zalo iOS 18.7 webm/opus  50 kbps thật  → 369 KB/phút
 *   mp4/AAC trên iOS: 1362 KB/phút — nặng gấp gần 4 lần. KHÔNG ưu tiên mp4.
 * ⚠ `audioBitsPerSecond` là LỜI ĐỀ NGHỊ, không phải mệnh lệnh: iOS nhân lên
 *   ~3×, Android nghe răm rắp. Ép 8 kbps để iOS về 167 thì Android tụt còn
 *   5 kbps — méo tiếng. Giữ 24 000.
 *
 * ⚠ CẦN SECURE CONTEXT. `file://` KHÔNG phải secure → getUserMedia ném
 *   NotSupportedError. Nghĩa là bản gửi Zalo mở thẳng từ máy sẽ KHÔNG thu
 *   được, và khối này phải nói ra điều đó thay vì im lặng hỏng.
 */
(function (W, D) {
  'use strict';
  if (W.__thuNoi) return;

  var WORKER = 'https://nop-bai-noi.xuancongspk4d.workers.dev/';
  var DINH_DANG = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus',
                   'audio/mp4;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/aac'];
  var BITRATE = 24000;
  /* VA-THU2PHUT-16-09 · thầy 16/09: «giới hạn thu âm tối đa 2 phút».
     Worker chặn ở 200 giây; đây là 120 — CHẶT HƠN máy chủ, nên không
     bài nào bị máy chủ từ chối vì quá dài. Nới lên thì phải nới cả
     TRAN_GIAY của Worker, không thì em nói xong mới biết bài bị loại. */
  var TRAN_GIAY = 120;

  /* ══ VA-HAIKHO-21-09 · DANH TÍNH EM NẰM Ở HAI KHO KHÁC NHAU ═════════
     Thầy 21/09 gửi ảnh: thanh dưới ghi «A2 THU · học sinh · b18/09-21:30»
     — tức em ĐÃ vào lớp — mà slide bài nói vẫn hiện hộp chờ «em vào lớp
     ở đầu trang trước đã».
     Đo trên nguyên văn `site/`: 270 trang ghi `localStorage.setItem('stu:id')`,
     249 trang ghi `sessionStorage.setItem('stu:id')`. Riêng
     `hoc-a2-thu.html` ghi ĐÚNG sessionStorage và KHÔNG có một chỗ
     localStorage nào — nên khối thu hỏi một ngăn tủ chưa ai bỏ gì vào,
     và nó im lặng đúng như khi em chưa vào lớp thật.
     ⚠ ĐỌC CẢ HAI, session TRƯỚC (đời mã mới hơn), rồi tới local. Đừng
       đổi hẳn sang session: 270 trang kia sẽ mù ngược lại. */
  function _kho(k) {
    try { var v = W.sessionStorage && W.sessionStorage.getItem(k); if (v) return String(v); } catch (e) {}
    try { var u = W.localStorage && W.localStorage.getItem(k); if (u) return String(u); } catch (e) {}
    return '';
  }
  function em() { return _kho('stu:id'); }
  function lop() { return _kho('stu:class'); }
  function bai() {
    try { return String((D.body && D.body.getAttribute('data-lesson')) || '').trim().toUpperCase(); }
    catch (e) { return ''; }
  }

  /* ⚠ 15/09 · THÔI DÒ NHÃN SLIDE. Bản đầu bắt /🎤 Speak|Nói theo cặp/ và
     gắn trúng slide "Nói theo cặp · A–B" — slide ấy ghi rõ *Notes for
     discussion · not graded*, *Đủ ba bước = +1 cho đội*: hoạt động nói TẠI
     LỚP, chấm điểm đội. Bài nói về nhà là việc khác hẳn.
     LUẬT: gắn vào chỗ trùng VIỆC, không phải trùng TỪ KHOÁ.
     Nay chỗ gắn do người soạn đề chỉ đích danh: một ô rỗng #oThuNoi nằm
     trong "📚 Bài tập về nhà · bắt buộc ⭐" (va_baitapnoi.py đặt).
     Không thấy neo → KHÔNG GẮN GÌ. Lối lui phải đỡ về phía an toàn: thà
     thiếu nút còn hơn mọc nút ở một slide không ai bảo nói. */
  /* ⚠ VA-NOILOP-16-09 · NAY CÓ HAI Ô THU, và chúng KHÔNG cùng một mã ô.
     Thầy 16/09: *"bài nói ở slide nào thì danh sách chỉ hiện trên slide đó"*
     và *"trên lớp mỗi bài nộp là 1 điểm"*. Hai ô thu:

        #oThuNoi     — bài nói VỀ NHÀ, mã ô = <mã bài>
        #oThuNoiLop  — bài nói TẠI LỚP, mã ô = <mã bài>-LOP

     Mã ô đi thẳng vào trường `bai` gửi lên Worker, và Worker cất theo
     `lớp/mã ô/…` trên R2. Nhờ vậy deck thầy hỏi đúng ô nào thì ra đúng danh
     sách ô ấy — KHÔNG phải sửa một dòng nào của Worker.

     ⚠ Mã ô đọc từ thuộc tính `data-o` của chính cái neo, KHÔNG đoán theo id.
       Người soạn đề chỉ đích danh; mai có ô thứ ba thì chỉ thêm một neo. */
  function maODe(o) {
    var m = String((o && o.getAttribute && o.getAttribute('data-o')) || '').trim();
    return m || bai();
  }
  function oNeo() {
    var ra = [];
    ['oThuNoi', 'oThuNoiLop'].forEach(function (id) {
      var o = D.getElementById(id);
      if (o) ra.push(o);
    });
    /* ==VA-CHOTHU-27-09== neo thầy MỞ từ deck (nút 🎙) — .oThuNoiThem, data-o = <bài>-LOP[-C<k>] */
    [].forEach.call(D.querySelectorAll('.oThuNoiThem'), function (o) { ra.push(o); });
    return ra;
  }


  function kieuDung() {
    if (!W.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
    for (var i = 0; i < DINH_DANG.length; i++)
      if (MediaRecorder.isTypeSupported(DINH_DANG[i])) return DINH_DANG[i];
    return '';
  }

  function duoiTu(k) {
    k = String(k || '').toLowerCase();
    if (k.indexOf('webm') >= 0) return 'webm';
    if (k.indexOf('ogg') >= 0) return 'ogg';
    return 'm4a';
  }

  function gan(sc) {
    /* ══ VA-NEOCHASC-21-09 · `sc` LÀ CÁI NEO, KHÔNG PHẢI <section> ══════
       oNeo() trả về `#oThuNoi` / `#oThuNoiLop` — một thẻ RỖNG đặt ở cuối
       slide. Tên biến `sc` gợi "section" và tôi đã tin cái tên ấy khi
       viết VA-NOICAU3: `sc.querySelectorAll('.ytNoi')` ra 0 (ba câu là
       ANH EM của neo, không phải con), nên nhánh "mỗi câu một nút" không
       bao giờ vào, và hộp rơi xuống appendChild ở cuối slide — đúng chỗ
       thầy gọi là "vị trí cũ" (21/09).
       Đo: cả hai slide có 3 `.ytNoi` trong section · 0 trong neo · neo
       dài 0 ký tự.
       ⚠ CHỐT CHỐNG NHÂN BẢN CŨNG PHẢI SOI Ở SECTION. Hộp nay chèn cạnh
         từng câu (ngoài neo), nên soi trong neo sẽ thấy trống và nhịp
         chạy lại (10 nhịp × 600 ms) sẽ dựng thêm 3 hộp mỗi nhịp. */
    var vung = (sc.closest && sc.closest('section')) || sc;
    if (vung.querySelector('.thuNoi') || vung.querySelector('.thuNoiCho')) return;
    /* VA-CHOVAOLOP-18-09 · chưa vào lớp thì KHÔNG dựng nút. Xem choVaoLop. */
    /* VA-CHOVAOLOP2-18-09 · BỌC LẠI. Bản 18/09 đầu gọi thẳng, và `t_thunoi`
       chốt ⑨ đỏ: nút 🔊 câu mẫu KHÔNG mọc nữa. Vì `gan` chạy trong
       `ds.forEach(gan)` — nó ném thì `chay()` chết ngay đó, không bao giờ
       tới `nutMauHet()`. Một khối phụ giết khối chính. Hỏng hộp chờ thì
       thà thiếu hộp chờ, đừng mất nút nghe của cả bài. */
    if (!em() || !lop()) {
      try { choVaoLop(sc); ngheVaoLop(); } catch (e) {}
      return;
    }
    var maO = maODe(sc);   /* VA-NOILOP-16-09 · mỗi ô thu một mã ô */
    /* ==VA-NOICAU3-21-09== MỖI CÂU MỘT NÚT THU, MỖI CÂU MỘT BÀI NỘP.
       Thầy 21/09: «thêm 1 nút thu cho mỗi câu nhé» + chọn «mỗi câu một
       bài nộp riêng». Vì sao đáng làm: em làm 1–2 câu ở lớp rồi về nhà
       thu nốt câu còn thiếu — một ô thu chung thì muốn thêm câu 3 phải
       thu lại cả ba.
       ⚠ CHỈ ĐỔI GIÁ TRỊ trường `bai` (thêm hậu tố -C1/-C2/-C3), KHÔNG
         đổi TÊN trường nào: năm tên trường phải khớp worker.js từng chữ,
         nên worker không phải sửa gì.
       ⚠ MỘT MICRO, BA HỘP. Hộp nào đang thu thì khoá nút của hai hộp kia
         — hai MediaRecorder cùng chạy là hai bài nộp cùng một giọng, và
         em không biết bài nào vào đâu. */
    var cauY = [].slice.call(vung.querySelectorAll('.ytNoi'))
      .filter(function (o) { return (o.textContent || '').trim(); });
    /* ==VA-NOIBATBUOC-22-12== bài BẮT BUỘC có ô thu riêng, mã = <BÀI> (không -C<n>); các câu .ytNoi là luyện thêm */
    var bbT = vung.querySelector('.ytBatBuoc');
    if (bbT) dungHop(sc, maO, bbT, 0);
    if (cauY.length > 1) {
      cauY.forEach(function (o, i) {
        dungHop(sc, maO + '-C' + (i + 1), cuoiCum(o), i + 1);
      });
      return;
    }
    if (!bbT) dungHop(sc, maO, null, 0);
  }

  /* ══ VA-CHUANBITRUOC-22-09 · Ô THU ĐỨNG SAU PHẦN CHUẨN BỊ ═══════════
     ChatGPT soi 22/09 (thầy chuyển về): «khung thu âm xuất hiện quá sớm,
     đẩy phần chuẩn bị xuống dưới — em dễ bấm thu trước khi nhìn thấy phần
     hỗ trợ». Đúng: bản VA-NOICAU3 chèn hộp NGAY SAU `.ytNoi`, nên thứ tự
     thành câu hỏi → THU → gợi ý → mẫu.
     Nay hộp chèn sau phần tử CUỐI của cụm: câu hỏi + mọi `.ytGoi` dính
     ngay sau nó.
     ⚠ CHỈ NUỐT `.ytGoi`, đừng nuốt tới phần tử khác. Nuốt bừa là đẩy ô
       thu của câu ① xuống dưới câu ②, và em thu câu này nộp vào câu kia. */
  function cuoiCum(o) {
    var cuoi = o;
    var ke = o.nextElementSibling;
    while (ke && ke.classList && (ke.classList.contains('ytGoi') || ke.classList.contains('tnMauC1'))) {   /* + VA-MAUCAU1-25-09 */
      cuoi = ke;
      ke = ke.nextElementSibling;
    }
    return cuoi;
  }

  /* ==VA-NOICAU3-21-09== khoá/mở nút thu của các hộp KHÁC trong slide.
     ⚠ Chỉ đụng thuộc tính `disabled` của nút — KHÔNG ghi chữ, không đổi
       class, không đụng hộp đang thu. Ghi đè chữ của hộp khác là giành ô
       của khối khác, đúng cái nết đã làm drop-down chập chờn. */
  function khoaCheo(hopMinh, khoa) {
    var sc = hopMinh.closest ? hopMinh.closest('section') : null;
    if (!sc) return;
    [].slice.call(sc.querySelectorAll('.thuNoi')).forEach(function (h) {
      if (h === hopMinh) return;
      var n = h.querySelector('.tnThu');
      if (n) n.disabled = !!khoa;
    });
  }

  function dungHop(sc, maO, sauThe, soCau) {
    var hop = D.createElement('div');
    hop.className = 'thuNoi';
    hop.style.cssText = 'margin-top:1.4rem;padding:1rem 1.1rem;border:2px solid rgba(255,138,92,.55);'
      + 'border-radius:16px;background:rgba(255,138,92,.10)';
    hop.innerHTML =
      '<div style="font-size:1.6rem;font-weight:800;margin-bottom:.5rem">'
      + (soCau ? ('🎙 Câu ' + soCau + ' — thu rồi nộp')
         : (/-LOP$/.test(maO) ? '🏫 Thu ngay tại lớp rồi nộp cho thầy'
                              : '🎙 Thu bài nói rồi nộp cho thầy')) + '</div>'
      + '<div class="tnLoi" style="font-size:1.25rem;line-height:1.5"></div>'
      + '<div class="tnNut" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:.6rem">'
      + '<button class="tnThu" style="font:inherit;font-size:1.35rem;padding:10px 18px;'
      + 'border-radius:12px;border:2px solid #ff8a5c;background:#ff8a5c;color:#2a1207;'
      + 'font-weight:800;cursor:pointer;min-height:48px">🎙 Bấm để thu</button>'
      /* Thầy 15/09: "nhớ cho phép tạm dừng lúc đang thu nữa nhé."
         ⚠ Nút ẩn sẵn: chỉ hiện khi máy THẬT SỰ có MediaRecorder.pause. Máy
           không có mà vẫn bày nút ra là hứa một thứ không làm được. */
      + '<button class="tnDung" hidden style="font:inherit;font-size:1.35rem;'
      + 'padding:10px 16px;border-radius:12px;border:2px solid rgba(255,138,92,.85);'
      + 'background:transparent;color:inherit;font-weight:700;cursor:pointer;'
      + 'min-height:48px">⏸ Tạm dừng</button>'
      + '<span class="tnDem" style="font-size:1.35rem;font-variant-numeric:tabular-nums"></span>'
      + '</div>'
      + '<div class="tnNghe" style="margin-top:.6rem"></div>';
    /* gắn NGAY DƯỚI câu của nó, đừng dồn cả ba xuống cuối slide —
       em phải thấy nút nằm cạnh đúng câu mình đang trả lời. */
    if (sauThe && sauThe.parentNode) {
      sauThe.parentNode.insertBefore(hop, sauThe.nextSibling);
    } else {
      sc.appendChild(hop);
    }
    hop.setAttribute('data-o', maO);   /* ==VA-NXEM-26-09== ô này của bài/câu nào — khối nhận xét của thầy đọc */
    noiNut(hop, maO, soCau);
  }

  /* ⚠ maO đi kèm từng ô thu. Dùng `bai()` ở đây là hai ô cùng nộp vào
     một chỗ, và danh sách bài thu tại lớp lẫn với bài về nhà. */
  /* soCau: VA-TENNUT-22-09 — cần để đặt tên nút «Nộp câu N». Truyền hẳn
     vào chứ đừng đọc từ closure của dungHop: noiNut là hàm anh em, không
     phải hàm lồng, nên ở đó `soCau` là biến KHÔNG TỒN TẠI và cả khối thu
     chết câm ngay cú bấm đầu. */
  function noiNut(hop, maO, soCau) {
    var oLoi = hop.querySelector('.tnLoi'), nut = hop.querySelector('.tnThu');
    var oDem = hop.querySelector('.tnDem'), oNghe = hop.querySelector('.tnNghe');
    var nDung = hop.querySelector('.tnDung');
    var mr = null, cuc = [], batDau = 0, nhip = null, bCu = null, giayCuoi = 0, duong = null;
    /* ⚠ Đồng hồ phải đếm THỜI GIAN THU THẬT, không đếm thời gian trôi: em
       tạm dừng ba phút rồi nói tiếp thì bài vẫn chỉ dài mấy chục giây. Trần
       TRAN_GIAY cũng phải hiểu như thế, không thì em bị cắt oan. */
    var dungTong = 0, dungTu = 0;
    function giayThu() {
      var d = dungTong + (dungTu ? (Date.now() - dungTu) : 0);
      return (Date.now() - batDau - d) / 1000;
    }

    function bao(t, xau) {
      oLoi.innerHTML = t ? '<span style="' + (xau ? 'color:#ffb4a2;font-weight:700' : '') + '">'
        + t + '</span>' : '';
    }
    /* ⚠ NÓI RA LÝ DO, ĐỪNG IM LẶNG HỎNG. Ba cảnh dưới đây em gặp thật, và
       mỗi cảnh cần một câu khác nhau — gộp thành "không thu được" là em
       không biết phải làm gì. */
    if (!W.isSecureContext) {
      bao('Máy không cho thu ở đây. Em mở bài bằng <b>đường web thaycong.com</b> '
        + '(mở file tải về thì trình duyệt chặn micro).', 1);
      nut.disabled = true; return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !kieuDung()) {
      bao('Trình duyệt này chưa thu âm được. Em thử mở bằng <b>Chrome</b> hoặc '
        + '<b>Safari</b> bản mới.', 1);
      nut.disabled = true; return;
    }
    if (!em() || !lop()) {
      bao('Em <b>vào lớp</b> ở đầu trang trước đã, rồi mới thu được nhé.', 1);
      nut.disabled = true; return;
    }
    bao('Sẵn sàng thì bấm nút nhé.');

    /* VA-DONGHODUNG-16-09 · thầy 16/09: «bấm dừng rồi mà giây vẫn nhảy».
       Máy đã dừng thì ĐỪNG vẽ nữa — một nhịp còn sót (hay nhịp của ô thu
       ở slide kia) vẫn làm đồng hồ chạy tiếp, và em tưởng còn đang thu.
       `ep` là lối duy nhất để GHIM con số cuối lúc dừng. */
    function veDem(g, ep) {
      if (!ep && mr && mr.state === 'inactive') return;
      var p = Math.floor(g / 60), s = Math.floor(g % 60);
      oDem.textContent = p + ':' + (s < 10 ? '0' : '') + s
        + (g > TRAN_GIAY - 20 ? '  ⚠ sắp hết' : '');
    }

    nut.addEventListener('click', function (ev) {
      ev.stopPropagation();          /* trang nghe click để chuyển slide */
      /* ══ VA-DUNGHAN-18-09 · BẤM DỪNG THÌ PHẢI DỪNG ════════════════
         Bản soi 18/09 (F09): bản cũ chỉ nhận `recording`. Đang TẠM DỪNG mà
         bấm nút này thì cú bấm rơi xuống nhánh BẮT ĐẦU bên dưới — dựng
         recorder mới, `cuc = []`, bản thu của em biến mất không một lời báo.
         Mà chính nút tạm dừng vừa đổi lời nút này thành «⏹ Dừng hẳn», tức
         em bấm đúng cái máy bảo bấm.
         ⚠ Paused thì RESUME rồi mới stop: stop() từ paused đúng chuẩn,
           nhưng vài máy Android trả bản thu cụt vì cục dữ liệu cuối chưa
           kịp đẩy ra. Resume hỏng thì vẫn stop — hai try riêng. */
      if (mr && (mr.state === 'recording' || mr.state === 'paused')) {
        if (mr.state === 'paused') {
          try { mr.resume(); } catch (e) {}
          if (dungTu) { dungTong += Date.now() - dungTu; dungTu = 0; }
        }
        try { mr.stop(); } catch (e) {}
        return;
      }
      /* ══ VA-THUTHANG-16-09 · THẦY CHỐT: «đâu cần nối gì đâu. Có tiếng
         nào thu tiếng đó là được.» — bỏ bàn trộn, thu THẲNG từ mic.
         ⚠ Nhưng phải TẮT ba bộ xử lý của điện thoại, không thì không ăn
           thua: `echoCancellation` được sinh ra để CẮT ĐÚNG tiếng loa của
           chính máy khỏi bản thu — đó là lý do bản gốc phải dựng bàn trộn.
           Tắt nó thì loa phát gì mic hứng nấy, đúng ý thầy.
         ⚠ `autoGainControl` tắt luôn: chính nó làm giọng người to vống lên
           còn tiếng loa thì nhỏ — cái chênh thầy gặp lúc 13:00.
         ⚠ Máy nào không nhận ba khoá này thì trình duyệt bỏ qua, vẫn thu
           được — chỉ là tiếng loa có thể bị khử như cũ. */
      navigator.mediaDevices.getUserMedia({ audio: {
        echoCancellation: false, noiseSuppression: false, autoGainControl: false
      } })['catch'](function () {
        return navigator.mediaDevices.getUserMedia({ audio: true });
      }).then(function (dong) {
        cuc = [];
        /* Mở bàn trộn TRƯỚC khi dựng MediaRecorder: thu từ đích của bàn trộn
           thì tiếng câu hỏi em bấm giữa chừng cũng vào bài thu. Không mở được
           thì thu thẳng mic như trước — em vẫn nộp được bài. */
        TRON = moTron(dong);
        var nguon = TRON ? TRON.dich.stream : dong;
        var kieu = kieuDung(), opt = { mimeType: kieu };
        try { opt.audioBitsPerSecond = BITRATE; } catch (e) {}
        try { mr = new MediaRecorder(nguon, opt); }
        catch (e) {
          /* ⚠ tật của iPhone: isTypeSupported nói CÓ mà dựng vẫn ném lỗi.
             Lui về không đặt gì, để máy tự chọn. */
          try { mr = new MediaRecorder(nguon); kieu = mr.mimeType || kieu; }
          catch (e2) { bao('Máy từ chối micro: ' + (e2.name || e2.message), 1); return; }
        }
        mr.ondataavailable = function (e) { if (e.data && e.data.size) cuc.push(e.data); };
        mr.onstop = function () {
          khoaCheo(hop, 0);        /* ==VA-NOICAU3-21-09== mở khoá chéo */
          clearInterval(nhip); nhip = null;
          dongTron();
          dong.getTracks().forEach(function (t) { t.stop(); });
          giayCuoi = Math.round(giayThu());
          veDem(giayCuoi, 1);      /* ghim con số cuối, rồi đứng yên */
          var k2 = mr.mimeType || kieu;
          bCu = new Blob(cuc, { type: k2 });
          var _cuaAz = (W.__tnDang && W.__tnDang.cua) || []; W.__tnDang = null;   /* VA-NOIAZ-19-10 */
          bayNghe(_cuaAz); luuCho();   /* VA-X2W15-31-12 */
        };
        mr.start();
        batDau = Date.now(); veDem(0);
        W.__tnDang = { giay: giayThu, cua: [] };   /* ==VA-NOIAZ-19-10== khoảng câu hỏi 🔊 theo đồng hồ thu */
        nhip = setInterval(function () {
          if (dungTu) return;            /* đang tạm dừng: đồng hồ đứng yên */
          var g = giayThu();
          veDem(g);
          /* ⚠ Worker chặn quá 200 giây. Tự dừng để em khỏi nói xong mới biết
             bài bị từ chối. */
          if (g >= TRAN_GIAY) { try { mr.stop(); } catch (e) {} }
        }, 250);
        nut.textContent = '⏹ Đang thu — bấm để dừng';
        /* ==VA-NOICAU3-21-09== MỘT MICRO, NHIỀU HỘP → KHOÁ CHÉO.
           Slide bài nói nay có ba hộp thu (mỗi câu một hộp). Em bấm thu
           hộp 2 trong lúc hộp 1 đang chạy là hai MediaRecorder cùng ăn
           một micro: hai bài nộp cùng một giọng, và em không biết bài
           nào vào câu nào. Khoá nút của các hộp KHÁC trong cùng slide. */
        khoaCheo(hop, 1);
        /* chỉ bày nút tạm dừng khi máy có thật */
        dungTong = 0; dungTu = 0;
        if (nDung && mr.pause && mr.resume) {
          nDung.hidden = false; nDung.textContent = '⏸ Tạm dừng';
        }
        bao(TRON
          ? 'Đang thu… bấm 🔊 nghe câu hỏi (câu hỏi vào luôn bài thu), '
            + 'rồi nói câu trả lời. Xong bấm nút để dừng.'
          : 'Đang thu… nói xong bấm nút để dừng. '
            + '(Máy này không ghép được câu hỏi vào bài thu.)');
      }).catch(function (e) {
        bao('Chưa bật được micro: ' + (e && (e.name || e.message))
          + '. Em bấm <b>Cho phép</b> khi trình duyệt hỏi nhé.', 1);
      });
    });

    /* ── TẠM DỪNG (thầy 15/09) ────────────────────────────────────────
       ⚠ Tạm dừng KHÔNG phải dừng hẳn: cuc[] giữ nguyên, thu tiếp là nối vào
         cùng một bài. Bấm nhầm "dừng hẳn" rồi mới biết thì em phải thu lại
         từ đầu — nên hai nút phải nói rõ ai làm việc gì.
       ⚠ Đang tạm dừng mà bấm 🔊 thì tiếng câu hỏi KHÔNG vào bài (máy đang
         không ghi). Nói ra, đừng để em tưởng đã ghi được. */
    if (nDung) {
      nDung.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (!mr) return;
        if (mr.state === 'recording') {
          try { mr.pause(); } catch (e) { return; }
          dungTu = Date.now();
          nDung.textContent = '▶ Thu tiếp';
          /* VA-NUTNOIDUNG-16-09 · thầy 16/09: «đang tạm dừng mà nó vẫn ghi
             đang thu». Nút CHÍNH cũng phải đổi lời — không thì màn nói một
             đằng máy làm một nẻo, và em tưởng mình vẫn đang nói vào bài. */
          nut.textContent = '⏹ Dừng hẳn';
          /* ⚠ Câu này phải KHÁC câu của nhánh giọng máy: hai chỗ dùng chung
             một chuỗi thì bẻ mất một chỗ mà bài kiểm vẫn xanh. */
          bao('Đang TẠM DỪNG — bấm <b>▶ Thu tiếp</b> để nói tiếp. '
            + 'Lúc tạm dừng, bấm 🔊 thì câu hỏi không được ghi vào bài.');
        } else if (mr.state === 'paused') {
          try { mr.resume(); } catch (e) { return; }
          if (dungTu) { dungTong += Date.now() - dungTu; dungTu = 0; }
          nDung.textContent = '⏸ Tạm dừng';
          nut.textContent = '⏹ Đang thu — bấm để dừng';   /* VA-NUTNOIDUNG-16-09 */
          bao('Đang thu tiếp… xong bấm <b>⏹</b> để dừng hẳn.');
        }
      });
    }

    function bayNghe(_cuaAz, cu) {   /* VA-X2W15-31-12: dời nguyên khối từ onstop ra đây để dùng lại khi mở lại trang */
          nut.textContent = '🎙 Thu lại';
          if (nDung) { nDung.hidden = true; nDung.textContent = '⏸ Tạm dừng'; }
          dungTu = 0;
          oNghe.innerHTML = '';
          var a = D.createElement('audio');
          a.controls = true; a.style.width = '100%';
          /* VA-NGHELIEN-15-09 · dấu để hai khối canh thanh nghe trong gói BỎ QUA
             thẻ này. Không có dấu thì mỗi nhịp MutationObserver của trang lại
             pause() nó một lần — em nghe được 1–2 giây rồi đứng (thầy 15/09). */
          a.setAttribute('data-tn', '1');
          /* VA-NGHELAIIOS-18-09 · Safari không đọc được độ dài của
             blob ghi từ MediaRecorder (thanh nghe hiện 00:00 rồi
             dừng sớm). napNgheLai lo việc ấy. */
          napNgheLai(a, bCu);
          oNghe.appendChild(a);
          var gui = D.createElement('button');
          gui.className = 'tnNop';
          /* VA-TENNUT-22-09 · ChatGPT 22/09: có nút «Nộp bài nói» trong
             câu 1 và nút «Nộp bài» ở thanh dưới, em không biết khác nhau
             thế nào. Đặt tên theo PHẠM VI: nút của câu nào nói rõ câu ấy. */
          gui.textContent = soCau ? ('📤 Nộp câu ' + soCau) : '📤 Nộp bài nói';
          gui.style.cssText = 'font:inherit;font-size:1.35rem;padding:10px 18px;margin-top:.5rem;'
            + 'border-radius:12px;border:2px solid #3ee8d3;background:#3ee8d3;color:#062b26;'
            + 'font-weight:800;cursor:pointer;min-height:48px';
          gui.addEventListener('click', function (e2) { e2.stopPropagation(); nop(gui); });
          oNghe.appendChild(gui);
          /* VA-TOINUTNOP-16-09 · thầy 16/09: «khi học sinh thu xong dừng
             thì đưa về màn hình này để học sinh thấy nút nộp». Thu xong mà
             nút nộp nằm ngoài khung nhìn là em tưởng chưa xong. */
          if (!cu) try { gui.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
          catch (e3) { try { gui.scrollIntoView(); } catch (e4) {} }
          /* ==VA-TENNUT2-25-09== · lời nhắc gọi ĐÚNG tên nút vừa dựng («Nộp câu N» từ VA-TENNUT-22-09) */
          bao('Nghe lại đi. Ưng rồi thì bấm <b>' + (soCau ? 'Nộp câu ' + soCau : 'Nộp bài nói') + '</b>. '
            + Math.round(bCu.size / 1024) + ' KB · ' + giayCuoi + ' giây.');
          /* ==VA-NOIAZ-19-10== máy chấm Azure: điểm hiện ngay, giữ lượt cao nhất để nộp */
          try { if (!cu && W.__noiAz) W.__noiAz.xong({ hop: hop, blob: bCu, giay: giayCuoi, cua: _cuaAz, oNghe: oNghe }); } catch (eAz) {}
    }
    /* ==VA-X2W15-31-12== bài thu xong chưa nộp nằm trong bộ nhớ của trang: điện thoại tắt trang (đang mở Zoom, hết bộ nhớ) là mất. Cất bản thu trên máy em theo mã em và mã ô,
       mở lại trang thì hiện lại; nộp xong thì xoá, quá 3 giờ thì tự xoá. Máy đầy thì thôi, em vẫn nộp như thường. */
    function khoaCho() { return 'noi:cho:' + (maO || bai()) + ':' + em(); }
    function boCho() { try { W.localStorage.removeItem(khoaCho()); } catch (e) {} }
    function luuCho() {
      try { var r = new W.FileReader(), b = bCu, g = giayCuoi, k = khoaCho();
        r.onload = function () { if (b !== bCu) return; try { W.localStorage.setItem(k, JSON.stringify({ g: g, l: Date.now(), d: r.result })); } catch (e) { boCho(); } };
        r.readAsDataURL(b); } catch (e) {}
    }
    (function () {
      try {
        var i, k, x, L = W.localStorage;
        for (i = L.length - 1; i >= 0; i--) { k = L.key(i) || ''; if (k.indexOf('noi:cho:') && k.indexOf('noi:o:')) continue; try { x = JSON.parse(L.getItem(k)); } catch (e) { x = null; } if (!x || Date.now() - x.l > 10800000) L.removeItem(k); }
        x = JSON.parse(L.getItem(khoaCho()) || 'null'); if (!x || !x.d) return;
        var m = /^data:(.*);base64,/.exec(x.d), s = W.atob(x.d.slice(m[0].length)), u = new Uint8Array(s.length);
        for (i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
        bCu = new Blob([u], { type: m[1] }); giayCuoi = x.g; veDem(giayCuoi, 1); bayNghe([], 1);
        var d = new Date(x.l); bao('Bài em thu lúc ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2) + ' <b>còn đây, chưa nộp</b>. Nghe lại rồi bấm <b>' + (soCau ? 'Nộp câu ' + soCau : 'Nộp bài nói') + '</b>.');
      } catch (e) {}
    })();

    function nop(gui) {
      if (!bCu) return;
      try { var _tAz = W.__noiAz && W.__noiAz.chon(hop); if (_tAz) { bCu = _tAz.blob; giayCuoi = _tAz.giay; } } catch (eAz) {}   /* VA-NOIAZ-19-10: nộp lượt cao nhất */
      gui.disabled = true; bao('Đang gửi ' + Math.round(bCu.size / 1024) + ' KB…');
      var g = new FormData();
      /* ⚠ năm tên trường phải khớp worker.js từng chữ */
      g.append('file', bCu, 'bainoi.' + duoiTu(bCu.type));
      g.append('lop', lop());
      g.append('bai', maO || bai());
      g.append('em', em());
      g.append('giay', String(giayCuoi || 0));
      try { if (_tAz && _tAz.chi) g.append('diem', _tAz.chi); } catch (eAz) {}
        /* ==VA-LOINOI-21-10== gửi kèm bản chép lời (cắt 1200: customMetadata của R2 chỉ chứa 2048 byte cho tất cả). Không nghe ra thì KHÔNG gửi gì. */
        try { if (_tAz && _tAz.nghe) g.append('loi', String(_tAz.nghe).slice(0, 1200)); } catch (eL) {}   /* ==VA-NOIAZ2-19-10== điểm máy của lượt được nộp */
      W.fetch(WORKER, { method: 'POST', body: g }).then(function (r) {
        return r.text().then(function (t) { return { ma: r.status, t: t }; });
      }).then(function (k) {
        var j = null; try { j = JSON.parse(k.t); } catch (e) {}
        if (k.ma === 200 && j && j.ok) {
          duong = j.duong; boCho();   /* VA-X2W15-31-12 */
          try { localStorage.setItem('noi:bb:' + em() + ':' + (maO || bai()), String(Date.now())); khungBB(); } catch (eBB) {}   /* ==VA-NOIBATBUOC-22-12== */
          try { localStorage.setItem('noi:nopluc:' + (maO || bai()), String(Date.now())); } catch (eNL) {}   /* ==VA-CHAMLAI2-30-10== em đã nộp bản mới */
          /* ⚠ sổ trượt mà TIẾNG ĐÃ CẤT thì vẫn là nộp XONG. Báo hỏng ở đây
             là bắt em thu lại một bài đã tới nơi. */
          bao('✅ <b>Đã nộp</b> — thầy sẽ nghe và chấm. Em nộp lại được, thầy lấy bản mới nhất.');
          gui.textContent = '✅ Đã nộp';
        } else {
          gui.disabled = false;
          bao('Chưa nộp được (' + ((j && j.loi) || ('HTTP ' + k.ma)) + '). Em thử lại nhé.', 1);
        }
      }).catch(function (e) {
        gui.disabled = false;
        bao('Mạng trục trặc, chưa gửi được. Em thử lại nhé.', 1);
      });
    }
  }

  /* ── nút 🔊 nghe câu mẫu ────────────────────────────────────────────
     Tiếng thật: audio/noimau/<mã bài thường>.mp3 (thầy sinh bằng
     ElevenLabs rồi bấm TAI TIENG LEN R2). Chưa có thì đọc bằng giọng máy
     của trình duyệt — y như nếp nút 🔊 từ vựng (VA-GIONGWEB-06-09).
     ⚠ KHÔNG im lặng khi hỏng: file 0 byte / mạng rớt vẫn phải ra tiếng. */
  /* ── BÀN TRỘN: thu cả CÂU HỎI lẫn CÂU TRẢ LỜI vào một file ─────────
     Thầy 15/09: "Học sinh bấm nút thu âm, rồi bấm loa play câu hỏi rồi mới
     trả lời. Lúc thu âm là thu luôn phần tiếng trước đó."

     ⚠ KHÔNG làm bằng cách để loa kêu cho mic nghe. Điện thoại tự khử tiếng
       vọng nên nó cắt đúng tiếng loa khỏi bản thu, và em đeo tai nghe thì
       mic chẳng nghe thấy gì. Trộn ở TẦNG TÍN HIỆU: mic và tiếng câu hỏi
       cùng đổ vào một MediaStreamDestination, MediaRecorder thu cái đích ấy.

     ⚠ Đo trên máy thầy 15/09 (trang do-tron-tieng.html): lấy được file tiếng
       từ audio.thaycong.com (CORS mở) · thu ra 115 KB / 8 giây / webm-opus.
       Hai số ấy là lý do dám ship đường này.

     ⚠ Thẻ audio phải có crossOrigin TRƯỚC khi đặt src, không thì Web Audio
       coi nó là "bẩn" và trộn ra im lặng — hỏng mà không báo một tiếng.
     ⚠ Máy nào không dựng được bàn trộn thì LUI VỀ thu mic như cũ, và nói ra
       (bao()) là bài thu sẽ không có câu hỏi. Đừng im. */
  var TRON = null;      /* { ctx, dich } khi đang thu và trộn được */

  /* VA-THUTHANG-16-09 · BÀN TRỘN ĐÃ NGHỈ. Thầy 16/09: «tôi không cần bạn
     nối gì ở đây hết». Trả null là mọi đường phát tiếng tự về đường thẻ
     <audio> thường — loa kêu, mic hứng, hết chỗ cho lỗi nối.
     ⚠ GIỮ nguyên hàm (không xoá) để mã gọi nó không phải đổi, và để ngày
       nào cần trộn lại thì chỉ việc bỏ dòng return này. */
  function moTron(dongMic) {
    return null;
    /* eslint-disable no-unreachable */
    var AC = W.AudioContext || W.webkitAudioContext;
    if (!AC) return null;
    try {
      var ctx = new AC();
      if (ctx.state === 'suspended' && ctx.resume) { try { ctx.resume(); } catch (e) {} }
      var dich = ctx.createMediaStreamDestination();
      /* VA-CHANDINH-16-09 · thầy 16/09: «tiếng phần câu hỏi bị hỏng khi
         thu». HỎNG chứ không phải nhỏ — đó là VỠ TIẾNG (clipping): bản vá
         trước nhân câu hỏi lên 2.2 mà đường vào bài thu không có gì chặn
         đỉnh, hai nguồn cộng lại vượt ngưỡng là méo.
         → Một BỘ CHẶN ĐỈNH đứng trước cửa vào bài thu; mic và câu hỏi đều
           đi qua nó. Nay nâng được mà không vỡ.
         ⚠ Chặn đỉnh KHÔNG phải cái cớ để nâng bừa: nâng quá thì tiếng bị
           ghì liên tục, nghe ngột. Vì thế hệ số hạ 2.2 → 1.6. */
      var lim = ctx.createDynamicsCompressor();
      try {
        lim.threshold.value = -8; lim.knee.value = 0; lim.ratio.value = 20;
        lim.attack.value = 0.003; lim.release.value = 0.25;
      } catch (e) {}
      lim.connect(dich);
      ctx.createMediaStreamSource(dongMic).connect(lim);
      /* ══ VA-NOISOM-16-09 · NỐI TRƯỚC KHI GHI, ĐỪNG NỐI GIỮA CHỪNG ═════
         Thầy 16/09, lần thứ năm: «5 giây đầu im lặng», «vẫn vậy».
         Khác biệt CUỐI CÙNG giữa trang bài và trang đo `do-tron-tieng.html`
         (trang ĐÃ CHẠY ĐƯỢC trên chính máy thầy) không phải buffer hay
         thẻ audio — mà là THỜI ĐIỂM NỐI:
           · trang đo: dựng thẻ + createMediaElementSource NGAY ở đây,
             TRƯỚC mr.start();
           · trang bài: nối lúc em BẤM 🔊, tức SAU khi máy đã ghi.
         Nối một nhánh mới vào đồ thị khi MediaRecorder đang ghi từ
         dich.stream thì trên máy Android nhánh ấy vào muộn — đúng mấy giây
         im đầu bản thu.
         → Dựng SẴN một thẻ dùng chung ở đây. Lúc bấm chỉ đổi src rồi play,
           KHÔNG đụng đồ thị nữa.
         ⚠ crossOrigin phải đặt TRƯỚC src, không thì Web Audio coi thẻ là
           «bẩn» và trộn ra im lặng — lời chú cũ của chính trang đo. */
      var the = null;
      try {
        the = new W.Audio();
        the.crossOrigin = 'anonymous';
        var ngT = ctx.createMediaElementSource(the);
        var toT = ctx.createGain();
        toT.gain.value = +(W.__tnAmCauHoi || 1.6);
        ngT.connect(toT); toT.connect(lim);      /* → vào bài thu */
        ngT.connect(ctx.destination);            /* → ra loa, mức gốc */
      } catch (e) { the = null; }
      return { ctx: ctx, dich: dich, lim: lim, the: the };
    } catch (e) { return null; }
  }

  function dongTron() {
    if (TRON && TRON.ctx && TRON.ctx.close) { try { TRON.ctx.close(); } catch (e) {} }
    TRON = null;
  }

  /* Phát một file tiếng. Đang thu + trộn được → đi qua bàn trộn để tiếng ấy
     VÀO LUÔN bài thu; ngoài lúc thu thì phát bình thường.
     Trả về false nếu không phát được, để nơi gọi lui về giọng máy. */
  /* VA-THATHONMAY-16-09 · thầy 16/09: «lúc đang thu nó ra giọng máy».
     Đường qua bàn trộn cần crossOrigin + Web Audio; máy nào tắc đường ấy
     là rơi thẳng xuống giọng máy. `boTron` cho nơi gọi THỬ LẠI bằng đường
     thường: em vẫn nghe GIỌNG THẬT, chỉ là câu hỏi không vào bài thu —
     đổi một thứ nhỏ lấy một thứ lớn, và nói ra chứ không giấu. */
  /* ══ VA-BUFFERTRON-16-09 · ĐANG THU thì phát bằng ĐƯỜNG BUFFER ═══════
     Thầy 16/09: «thu âm xong giọng câu hỏi không thu lọt» — mà «thử ở
     trang đo thì vẫn ổn». Đó là bằng chứng sống: trang
     `do-tron-tieng.html` dùng fetch + decodeAudioData (đường BUFFER),
     còn trang bài dùng thẻ <audio> + crossOrigin +
     createMediaElementSource. Trên máy thầy đường thẻ không vào được
     bài thu; đường buffer thì vào.
     → Đang thu: đi đường buffer. Ngoài lúc thu: vẫn thẻ <audio> cho nhẹ
       (khỏi tải trọn file mới nghe được).
     ⚠ Nhớ buffer theo url: bấm lại câu ấy khỏi tải lại, và mức âm giữa
       các lần bấm mới đều nhau (thầy 16/09: «câu đầu nhỏ, câu sau rất
       to»).
     ⚠ RA LOA KHÔNG qua gain — chỉ nhánh vào bài thu mới nâng. Nâng cả
       hai là em chói tai ngay bên tai mình. */
  var boNhoTieng = {}, ctxNap = null, dangNap = {};
  /* ══ VA-NAPSAN-16-09 · NẠP SẴN, ĐỪNG ĐỂ EM CHỜ ══════════════════════
     Thầy 16/09: «5 giây đầu im lặng mặc dù tôi có bật tiếng trong câu
     hỏi» · «mấy giây đầu của câu hỏi kiểu như bị gỡ mất».
     KHÔNG có giây nào bị gỡ. Đó là thời gian TẢI + GIẢI MÃ file trên
     mạng di động: bấm 🔊 xong, máy mới đi lấy file, mấy giây sau mới
     phát — nên đầu bản thu là im lặng thật.
     → Nạp sẵn NGAY KHI DỰNG NÚT (slide mở là tải), để lúc bấm là phát
       liền. Chưa nạp xong mà em đã bấm thì đi đường thẻ <audio> cho
       NGHE NGAY — thà thiếu trong bài thu còn hơn bắt em đứng chờ. */
  function napTruoc(url) {
    if (!url || boNhoTieng[url] || dangNap[url] || !W.fetch) return;
    var AC = W.AudioContext || W.webkitAudioContext;
    if (!AC) return;
    try { ctxNap = ctxNap || new AC(); } catch (e) { return; }
    dangNap[url] = 1;
    W.fetch(url, { mode: 'cors' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.arrayBuffer();
    }).then(function (b) {
      return ctxNap.decodeAudioData(b.slice(0));
    }).then(function (buf) {
      boNhoTieng[url] = buf; dangNap[url] = 0;
    })['catch'](function () { dangNap[url] = 0; });
  }

  /* VA-NOISOM-16-09 · phát bằng THẺ ĐÃ NỐI SẴN từ lúc bắt đầu thu.
     Không dựng node mới, không đụng đồ thị giữa chừng. */
  function phatTron(url, hong) {
    if (!TRON || !TRON.the) return false;
    try {
      var a = TRON.the;
      a.onerror = function () { if (hong) hong(); };
      a.src = url;
      var p = a.play();
      if (p && p['catch']) p['catch'](function () { if (hong) hong(); });
      return true;
    } catch (e) { return false; }
  }

  /* ==VA-NOIAZ-19-10== ghi khoảng ĐANG PHÁT câu hỏi (thẻ <audio> hoặc giọng máy) theo đồng hồ thu → máy chấm cắt bỏ trước khi chấm */
  function tnGhiCua(a) {
    var d = W.__tnDang; if (!d || !a || !a.addEventListener) return;
    var s = null, bd = function () { if (W.__tnDang === d && s === null) s = d.giay(); },
        het = function () { if (s !== null && W.__tnDang === d) { d.cua.push([s, d.giay()]); } s = null; };
    a.addEventListener('playing', bd); a.addEventListener('start', bd);
    a.addEventListener('ended', het); a.addEventListener('pause', het); a.addEventListener('end', het); a.addEventListener('error', het);
  }
  W.__tnGhiCua = tnGhiCua;
  function phatTieng(url, xong, hong, boTron) {
    var dungTron = TRON && !boTron;
    /* đang thu → đường buffer trước; hỏng thì hong() đưa về đường thẻ */
    if (dungTron && phatTron(url, hong)) return true;
    dungTron = false;
    var a;
    try {
      a = new W.Audio();
      if (dungTron) a.crossOrigin = 'anonymous';   /* phải đặt TRƯỚC src */
      a.src = url;
    } catch (e) { return false; }
    if (dungTron) {
      try {
        /* VA-AMCAUHOI-16-09 · thầy 16/09: «thu cả giọng phát trên điện
           thoại lẫn giọng tôi thì phần trên điện thoại nghe không rõ».
           Vì sao: mic của điện thoại có TỰ ĐỘNG CHỈNH ÂM (AGC) nên giọng
           người được kéo to lên, còn file mp3 đi thẳng vào bàn trộn ở
           đúng mức gốc — hai nguồn vào chung một bài mà một bên được
           khuếch đại, một bên không.
           → Nâng RIÊNG nhánh VÀO BÀI THU. Nhánh RA LOA giữ nguyên mức,
             không thì em nghe chói tai ngay bên tai mình.
           ⚠ Con số 2.2 là điểm khởi đầu, KHÔNG phải số đo. Chỉnh được
             bằng window.__tnAmCauHoi (gõ trong Console) rồi báo lại —
             quá to là méo tiếng, cũng hỏng như quá nhỏ. */
        var ng = TRON.ctx.createMediaElementSource(a);
        var to = TRON.ctx.createGain();
        to.gain.value = +(W.__tnAmCauHoi || 1.6);
        ng.connect(to);
        to.connect(TRON.lim || TRON.dich);  /* → qua bộ chặn đỉnh rồi vào bài */
        ng.connect(TRON.ctx.destination);   /* → ra loa, giữ nguyên mức */
      } catch (e) {
        /* nối không được thì vẫn để em nghe, chỉ là bài thu thiếu câu hỏi */
        /* ⚠ Câu này phải KHÁC câu báo lúc bắt đầu thu. 15/09 hai chỗ dùng
           chung một câu, nên phép bẻ xoá chỗ này mà bài kiểm vẫn xanh — chuỗi
           còn ở chỗ kia. Hai việc khác nhau thì nói hai câu khác nhau. */
        nhanNoi('Không nối được câu hỏi vào bài thu trên máy này — em cứ nói, '
          + 'thầy vẫn nghe được câu trả lời.');   /* ==VA-BAONHAN-06-10== bao() là hàm cục bộ của noiNut */
      }
    }
    a.onerror = function () { if (hong) hong(); };
    if (xong) a.onended = xong;
    tnGhiCua(a);   /* VA-NOIAZ-19-10 */
    var p = a.play();
    if (p && p['catch']) p['catch'](function () { if (hong) hong(); });
    return true;
  }

  /* ⚠ VA-BAOTHIEU-16-09 · `bao()` là hàm CỤC BỘ của noiNut(); veLoa nằm
     NGOÀI nên gọi thẳng là ReferenceError — và bundle chết, cả khối ngừng
     chạy (thầy bắt 16/09: «[bundle] Uncaught ReferenceError: bao is not
     defined»). Lối nhắn riêng: tự tìm ô lời của ô thu trên slide đang mở. */
  function nhanNoi(t) {
    try {
      var s = D.querySelector('section.slide.on') || D;
      var o = s.querySelector('.thuNoi .tnLoi');
      if (o) o.innerHTML = '<span style="color:#ffb4a2;font-weight:700">'
        + t + '<\/span>';
    } catch (e) {}
  }

  /* Dựng MỘT nút loa. Dùng chung cho câu mẫu và cho từng ý — hai chỗ cùng
     một việc thì đừng viết hai lần, sửa một chỗ là chỗ kia lạc hậu. */
  /* ==VA-TIENGKHOP-25-09== · băm CHỮ câu hỏi → địa chỉ mp3 đổi khi chữ đổi. Dùng đúng hàm của trang
     (W.__bamChu, VA-BAMCHU-23-09) nếu có, không thì cùng công thức ấy — hai nơi ra cùng một số. */
  function bamChuY(s) {
    if (W.__bamChu) return W.__bamChu(s);
    s = String(s || '').replace(/\s+/g, ' ').trim();
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function veLoa(o, lop, cau, duoi, nhac, tenRieng) {
    if (!o || o.querySelector('.' + lop)) return 0;
    if (!cau) return 0;
    var b = D.createElement('button');
    b.className = lop;
    b.type = 'button';
    b.title = nhac;
    b.textContent = '\ud83d\udd0a';
    /* Thầy 15/09, hai nhịp: "bỏ các khung xung quanh nút loa cho gọn rồi
       phóng nút loa lên cho vừa 1 dòng" → rồi "để cái hộp mà làm nhỏ lại
       cũng được nhé. vậy sẽ rõ hơn."
       → GIỮ hộp, nhưng hộp ÔM SÁT cái loa: viền mảnh, bo nhỏ, padding mỏng.
       ⚠ line-height:1 + vertical-align:middle để cái loa to mà KHÔNG đội dòng
         chữ lên — "vừa 1 dòng" nghĩa là dòng ý không cao thêm.
       ⚠ Hộp nhỏ nhưng VÙNG CHẠM phải còn: min 2.4rem mỗi chiều. Ngón tay em
         không nhỏ đi theo cái viền. */
    b.style.cssText = 'font:inherit;font-size:2rem;line-height:1;margin-left:.45rem;'
      + 'padding:.15rem .4rem;border:1.5px solid rgba(255,215,122,.65);'
      + 'border-radius:.55rem;background:transparent;color:inherit;cursor:pointer;'
      + 'min-height:2.4rem;min-width:2.4rem;vertical-align:middle';
    b.addEventListener('click', function (e) {
      e.stopPropagation();          /* trang nghe click để chuyển slide */
      /* VA-TIENGNHA-16-09 · slide nào có data-tieng thì dùng mã ấy — bài về
         nhà khác bài trên lớp nên phải có bộ tiếng riêng. */
      var ten = String(tenRieng || bai()).toLowerCase();
      /* VA-THATHONMAY-16-09 · HAI lần thử trên CÙNG một file: qua bàn trộn
         trước (câu hỏi vào được bài thu), tắc thì đường thường (vẫn giọng
         thật). Giọng máy là bậc CUỐI, không phải bậc thứ hai. */
      /* ==VA-TIENGKHOP-25-09== · thầy 25/09: «tiếng và chữ trên slide đang lệch». Đo: 54/54 dòng câu
         hỏi KHỚP sổ chữ đã sinh (_da-sinh.json) — file trên máy đúng. Lệch là do BỘ ĐỆM: tên file
         không đổi khi chữ đổi (22/09 đổi đề), R2 + trình duyệt giữ bản cũ tới 7 ngày. Câu mẫu slide
         Nói đã chữa cách này từ 23/09 (VA-BAMCHU); nút 🔊 của bài nói về nhà thì chưa.
         → gắn ?t=<băm của CHỮ> vào địa chỉ, gốc tuyệt đối trước (đường tương đối đi qua 301). */
      var _u = ten ? ('https://audio.thaycong.com/noimau/' + ten + duoi + '.mp3?t=' + bamChuY(cau)) : '';
      var vb = _u ? [[_u, 0], [_u, 1], [_u.replace('https://audio.thaycong.com/', 'audio/'), 1]] : [];
      var vi = 0;
      (function thu() {
        if (vi >= vb.length) {
          /* ⚠ Giọng máy KHÔNG đi qua bàn trộn được — nó phát thẳng ra loa.
             Nên khi ĐANG THU mà phải lui về giọng máy thì nói thật: bài thu
             sẽ không có câu hỏi. Im lặng ở đây là để em tin nhầm. */
          if (TRON) nhanNoi('Bài này chưa có tiếng câu hỏi nên máy đọc tạm — '
            + 'phần đọc ấy KHÔNG vào bài thu.', 1);
          try {
            var u = new W.SpeechSynthesisUtterance(cau); tnGhiCua(u);   /* VA-NOIAZ-19-10 */
            u.lang = 'en-US'; u.rate = 0.9;
            W.speechSynthesis.cancel(); W.speechSynthesis.speak(u);
          } catch (x) {}
          return;
        }
        var cap = vb[vi]; vi++;
        var roi = false;
        function hong() { if (roi) return; roi = true; thu(); }
        /* lần thử thứ hai (bỏ trộn) thì nói thật: câu hỏi KHÔNG vào bài */
        if (cap[1] && TRON) nhanNoi('Máy này không ghép được câu hỏi vào bài '
          + 'thu — em vẫn nghe được câu hỏi, cứ nói câu trả lời bình thường.');
        if (!phatTieng(cap[0], null, hong, cap[1])) hong();
      })();
    });
    /* VA-NAPSAN-16-09 · slide mở là tải sẵn, bấm mới kịp phát liền */
    try {
      var _t0 = String(tenRieng || bai()).toLowerCase();
      if (_t0) napTruoc('https://audio.thaycong.com/noimau/' + _t0 + duoi + '.mp3?t=' + bamChuY(cau));   /* ==VA-TIENGKHOP-25-09== */
    } catch (e) {}
    o.appendChild(b);
    return 1;
  }

  function nutMau() {
    var o = D.querySelector('.cauNoiMau');
    if (!o) return 0;
    var cau = String(o.textContent || '').replace(/[\u201c\u201d"]/g, '').trim();
    return veLoa(o, 'tnLoa', cau, '', 'Nghe c\u00e2u m\u1eabu');
  }

  /* ── nút 🔊 cho TỪNG Ý ──────────────────────────────────────────────
     Thầy 15/09: "Tạo thêm tiếng ElevenLabs cho câu hỏi nữa nhé. Mỗi câu 1
     file tiếng." → audio/noimau/<mã>-y1.mp3 · -y2 · -y3.
     ⚠ Số thứ tự lấy theo VỊ TRÍ dòng ý trên slide, đúng thứ tự DE['y'] của
       va_baitapnoi.py. Đổi thứ tự ý mà không sinh lại tiếng thì bấm ý ①
       nghe ra câu ②.
     ⚠ Bỏ ký tự ①②③ ở đầu dòng trước khi đưa cho giọng máy đọc — không thì
       máy đọc luôn cả tên ký tự ấy. */
  function nutY() {
    /* VA-TIENGNHA-16-09 · ĐẾM TRONG PHẠM VI SLIDE. Quét cả trang thì từ
       hôm có hai slide nói, ba dòng của slide thứ hai thành -y4/-y5/-y6
       (không có file → giọng máy) mà nhìn mã chẳng thấy gì sai. */
    var ds = [];
    [].slice.call(D.querySelectorAll('section.slide')).forEach(function (sc) {
      var t = sc.getAttribute('data-tieng') || '';
      [].slice.call(sc.querySelectorAll('.ytNoi')).forEach(function (o, k) {
        o.__tn = t; o.__k = k; ds.push(o);
      });
    });
    var n = 0;
    ds.forEach(function (o, k) {
      var cau = String(o.textContent || '')
        .replace(/^[\u2460-\u2468]\s*/, '').replace(/[\u201c\u201d"]/g, '').trim();
      n += veLoa(o, 'tnLoaY', cau, '-y' + (o.__k + 1),
                 'Nghe c\u00e2u h\u1ecfi ' + (o.__k + 1), o.__tn);
    });
    return n;
  }

  /* ══ Ô GHI CHÚ · VA-NOILOP-16-09 ══════════════════════════════════════
     Thầy 16/09: *"với mỗi câu hỏi bài nói tạo 1 ô để học sinh take notes
     trước khi bắt đầu nói nhé. Giới hạn số từ được phép viết."*

     ⚠ TRẦN LÀ ĐỂ Ô NÀY LÀ GHI CHÚ, không thành bài viết đọc lên. Cắt ở
       TỪ, không cắt ở ký tự: "20 từ" là điều em hiểu được, "220 ký tự" thì
       không. `maxlength` trên thẻ chỉ là lưới thứ hai chống dán cả trang.
     ⚠ CẮT Ở CUỐI, KHÔNG XOÁ TỪ ĐẦU. Em gõ tới từ thứ 21 thì giữ 20 từ đầu
       — xoá ngược lại là nuốt mất chính cái em vừa nghĩ ra.
     ⚠ Ghi chú Ở LẠI TRONG MÁY EM. Không gửi Supabase, không gửi R2. Nháp
       của trẻ không phải thứ cần cất lên máy chủ. */
  var TRAN_TU = 20;

  function demTu(t) {
    var a = String(t || '').trim();
    return a ? a.split(/\s+/).length : 0;
  }
  function catTu(t, tran) {
    var a = String(t || '').split(/(\s+)/);   /* giữ cả khoảng trắng */
    var n = 0, ra = '';
    for (var i = 0; i < a.length; i++) {
      if (/^\s*$/.test(a[i])) { ra += a[i]; continue; }
      if (n >= tran) break;
      ra += a[i]; n++;
    }
    return ra;
  }
  function khoaGhi(k) { return 'noi:ghi:' + bai() + ':' + k; }

  function oGhiChu() {
    var ds = [].slice.call(D.querySelectorAll('textarea.ghiNoi'));
    var n = 0;
    ds.forEach(function (o) {
      if (o.__daNoi) return;
      o.__daNoi = 1; n++;
      var k = o.getAttribute('data-k') || '0';
      var dem = o.parentNode && o.parentNode.querySelector('.ghiDem');
      try {
        var cu = localStorage.getItem(khoaGhi(k));
        if (cu) o.value = cu;
      } catch (_) {}
      function ve() {
        var s = demTu(o.value);
        if (s > TRAN_TU) {
          var vt = o.selectionStart;
          o.value = catTu(o.value, TRAN_TU);
          try { o.setSelectionRange(Math.min(vt, o.value.length), Math.min(vt, o.value.length)); } catch (_) {}
          s = demTu(o.value);
        }
        if (dem) {
          dem.textContent = s + '/' + TRAN_TU + ' từ'
            + (s >= TRAN_TU ? ' · đủ rồi, nói đi nhé' : '');
          dem.style.opacity = s >= TRAN_TU ? '1' : '.65';
        }
        try { localStorage.setItem(khoaGhi(k), o.value); } catch (_) {}
      }
      o.addEventListener('input', ve);
      /* trang nghe phím để chuyển slide — đừng để em gõ chữ mà trang nhảy */
      o.addEventListener('keydown', function (e) { e.stopPropagation(); });
      o.addEventListener('click', function (e) { e.stopPropagation(); });
      ve();
    });
    return n;
  }

  /* Nút 🔊 cho câu trả lời mẫu nằm TRONG thẻ câu ① (VA-NOILOP-16-09).
     `nutMau()` cũ chỉ tìm MỘT `.cauNoiMau` bằng querySelector; nay có thể có
     hai slide cùng mang lớp ấy (nói tại lớp · nói về nhà), nên phải quét hết
     — sót một cái là một slide có câu mẫu mà không nghe được. */
  function nutMauHet() {
    /* VA-TIENGNHA-16-09 · mỗi slide một câu mẫu RIÊNG. Quét cả trang thì
       hai ô .cauNoiMau cùng trỏ MỘT file — câu mẫu bài về nhà phát ra câu
       của bài tại lớp. */
    var ds = [];
    [].slice.call(D.querySelectorAll('section.slide')).forEach(function (sc) {
      var t = sc.getAttribute('data-tieng') || '';
      [].slice.call(sc.querySelectorAll('.cauNoiMau')).forEach(function (o) {
        o.__tn = t; ds.push(o);
      });
    });
    var n = 0;
    ds.forEach(function (o) {
      var cau = String(o.textContent || '').replace(/[“”"]/g, '').trim();
      n += veLoa(o, 'tnLoa', cau, '', 'Nghe câu mẫu', o.__tn);
    });
    return n;
  }

  /* ══ VA-CHOVAOLOP-18-09 · CHƯA VÀO LỚP THÌ ĐỪNG BÀY NÚT ═══════════════
     Thầy 18/09: «nút thu âm hiện ra khi học sinh chưa nhập tên».
     Bản cũ dựng nút rồi tắt bằng `nut.disabled`. Trên điện thoại, nút cam
     to hơn dòng nhắc rất nhiều, nên cái em thấy là "máy hỏng".
     ⚠ Ẩn thì phải HIỆN LẠI được, không thì em nhập tên xong vẫn không có
       nút và phải tải lại trang. */
  function choVaoLop(sc) {
    var h = D.createElement('div');
    h.className = 'thuNoiCho';
    h.style.cssText = 'margin-top:1.4rem;padding:.9rem 1.1rem;border:2px dashed '
      + 'rgba(255,138,92,.5);border-radius:16px;background:rgba(255,138,92,.06);'
      + 'font-size:1.25rem;line-height:1.5';
    h.innerHTML = '\ud83c\udf99\ufe0f <b>Bài nói</b> — em <b>vào lớp</b> ở đầu '
      + 'trang trước đã, rồi nút thu sẽ hiện ra ngay đây.';
    sc.appendChild(h);
  }

  var daNgheVao = false;
  function ngheVaoLop() {
    if (daNgheVao) return;
    daNgheVao = true;
    /* Nghe ở cú BẤM, KHÔNG dựng nhịp nền. Và hẹn 300 ms: cú bấm "Vào lớp"
       ghi localStorage trong handler của trang, kiểm ngay là đọc phải giá
       trị cũ. Chỉ hẹn khi còn hộp chờ, nên bấm chuyển slide không tốn gì. */
    D.addEventListener('click', function () {
      if (!D.querySelector('.thuNoiCho')) return;
      W.setTimeout(function () {
        if (!em() || !lop()) return;
        var ds = D.querySelectorAll('.thuNoiCho'), i;
        if (!ds.length) return;
        for (i = 0; i < ds.length; i++) ds[i].parentNode.removeChild(ds[i]);
        chay();
      }, 300);
    });
    /* ==VA-CHOVAOTU-26-09== · link ôn ở nhà TỰ vào lớp (tuVaoTuLink, bất đồng bộ) mà không có cú bấm nào → hộp chờ kẹt.
       Nhịp 1,5 s: không còn hộp chờ thì thoát ngay; có hộp mà em đã vào lớp thì gỡ + dựng ô thu, y đường cú bấm. */
    W.setInterval(function () {
      if (!D.querySelector('.thuNoiCho') || !em() || !lop()) return;
      var ds = D.querySelectorAll('.thuNoiCho'), i;
      for (i = 0; i < ds.length; i++) ds[i].parentNode.removeChild(ds[i]);
      chay();
    }, 1500);
  }

  /* ══ VA-NGHELAIIOS-18-09 · NGHE LẠI ĐƯỢC TRỌN BÀI TRÊN iPHONE ════════
     Thầy 18/09: «thu âm xong chỉ nghe được 5s trong khi bài thu 26s».
     Đo: 15 KB/12 giây và 31 KB/26 giây — tỉ lệ KB mỗi giây không đổi, nên
     file CÓ đủ dữ liệu; hỏng ở khâu phát. Thanh nghe hiện tổng thời lượng
     00:00 — Safari không biết bài dài bao nhiêu nên không tua được.
     ⚠ Chỉ đụng đường NGHE LẠI. Bài nộp vẫn là chính bCu, không đổi byte
       nào — bản vá này không được phép chạm vào đường chấm điểm. */
  function napNgheLai(a, b) {
    var xong = false;
    a.addEventListener('loadedmetadata', function () {
      var d = a.duration;
      if (d && isFinite(d) && d > 0) return;
      /* Không biết độ dài → nhảy tới một mốc rất xa để ép đọc hết file,
         rồi quay về 0. Bỏ `try` là máy nào chặn seek sẽ ném ra giữa chừng
         và em mất luôn thanh nghe. */
      try {
        a.currentTime = 1e6;
        a.addEventListener('timeupdate', function h() {
          a.removeEventListener('timeupdate', h);
          try { a.currentTime = 0; } catch (e) {}
        });
      } catch (e) {}
    });
    function lui() {
      if (xong) return;
      xong = true;
      try { a.src = URL.createObjectURL(b); } catch (e) {}
    }
    try {
      var r = new W.FileReader();
      r.onload = function () {
        if (xong) return;
        xong = true;
        a.src = r.result;
      };
      r.onerror = lui;
      r.readAsDataURL(b);
    } catch (e) { lui(); }
  }

  /* ==VA-DANNOI-25-09== · thầy 25/09 (soi slide bài nói về nhà):
     ① dặn LOA NGOÀI ngay trên slide — thu thẳng từ mic (luật 16/09), đeo tai nghe là bản thu
        mất câu hỏi; và nói bước cuối «bấm 📤 Nộp câu». Chữ này là việc phải làm → LUÔN hiện.
     ② gợi ý tiếng Việt (💡 dưới từng câu · dòng 🎯) thành lớp `vi` — trang đã có công tắc
        ⚙ «Tiếng Việt», mặc định TẮT (VA-VIMACDINH-11-09): em muốn thì bật.
     ③ trên slide có ô thu, nút «📤 Nộp bài» ở thanh dưới (nộp TRẮC NGHIỆM) đổi chữ thành
        «📤 Nộp bài tập» — hai nút «Nộp» cạnh nhau là em bấm nhầm. Rời slide thì trả chữ cũ. */
  function danNoi() {
    [].slice.call(D.querySelectorAll('section.slide')).forEach(function (sc) {
      if (!sc.querySelector('.ytNoi')) return;
      [].slice.call(sc.querySelectorAll('.ytGoi')).forEach(function (x) { x.classList.add('vi'); });
      [].slice.call(sc.querySelectorAll('.sub')).forEach(function (x) {
        if (/^\s*🎯/.test(x.textContent || '')) x.classList.add('vi');
      });
      if (sc.querySelector('.tnDan') || !sc.querySelector('.thuNoi, .thuNoiCho')) return;   /* chưa vào lớp cũng dặn */
      var y0 = sc.querySelector('.ytNoi');
      var dan = D.createElement('div');
      dan.className = 'tnDan';
      dan.style.cssText = 'margin:.4rem 0 .6rem;padding:.45rem .7rem;border-radius:.6rem;'
        + 'background:rgba(62,232,211,.12);border:1px solid rgba(62,232,211,.5);font-size:1.35rem;line-height:1.4';
      dan.innerHTML = '🔈 Bật <b>loa ngoài</b>, đừng đeo tai nghe — để bản thu có cả câu hỏi. '
        + 'Thu xong, nghe lại rồi bấm <b>📤 Nộp câu</b> của từng câu.';
      var kh = y0 ? (y0.closest('.card') || y0) : null;
      if (kh && kh.parentNode) kh.parentNode.insertBefore(dan, kh);
    });
  }
  /* ⚠ Chỉ đổi khi nút đang mang ĐÚNG chữ gốc (và chỉ trả lại khi đang mang chữ mình đặt): nút
       này còn tự đổi chữ lúc gửi / đã nộp — ghi đè bừa là xoá mất trạng thái ấy. */
  function nutNopDuoi() {
    var b = D.getElementById('cSend');
    if (!b) return;
    var on = D.querySelector('section.slide.on');
    var coThu = !!(on && on.querySelector('.thuNoi'));
    var t = String(b.textContent || '').trim();
    if (coThu && t === '📤 Nộp bài') b.textContent = '📤 Nộp bài tập';
    else if (!coThu && t === '📤 Nộp bài tập') b.textContent = '📤 Nộp bài';
  }
  try { D.addEventListener('slidedoi', function () { setTimeout(nutNopDuoi, 0); }); } catch (e) {}
  /* ==VA-MAUCAU1-25-09== · thầy 25/09: «sample answer của câu 1 nên để dưới câu 1».
     Đo: 17/17 trang, câu mẫu trả lời câu ① mà đứng sau cả ba câu hỏi (và sau ô thu câu ③).
     → Dời dòng 💬 + ô `.cauNoiMau` (c1l2: cả khối <details> chứa nó) vào NGAY SAU câu ① (sau gợi ý
       .ytGoi của nó), gói trong `.tnMauC1`. cuoiCum() nuốt cả `.tnMauC1` nên ô thu câu ① đứng SAU mẫu
       (luật VA-CHUANBITRUOC: chuẩn bị trước, thu sau). Chạy TRƯỚC gan(); chạy lại thì không làm gì.
     ⚠ Dời phần tử có sẵn, không chép — nút 🔊 câu mẫu (nutMauHet) vẫn bám đúng ô ấy. */
  function mauDuoiCau1() {
    [].slice.call(D.querySelectorAll('section.slide')).forEach(function (sc) {
      if (sc.querySelector('.tnMauC1')) return;
      var q1 = sc.querySelector('.ytNoi'), m = sc.querySelector('.cauNoiMau');
      if (!q1 || !m) return;
      var ds = [];
      var dt = m.closest ? m.closest('details') : null;
      if (dt && sc.contains(dt)) ds.push(dt);
      else {
        var nhan = m.previousElementSibling;
        if (nhan && /💬/.test(nhan.textContent || '') && !nhan.querySelector('.ytNoi')) ds.push(nhan);
        ds.push(m);
      }
      if (ds[0].compareDocumentPosition(q1) & 4) return;   /* mẫu đang đứng TRƯỚC câu ① — để yên */
      var cuoi = q1, ke = q1.nextElementSibling;
      while (ke && ke.classList && ke.classList.contains('ytGoi')) { cuoi = ke; ke = ke.nextElementSibling; }
      var g = D.createElement('div');
      g.className = 'tnMauC1';
      g.style.cssText = 'margin:.35rem 0 .2rem 1.6rem';
      ds.forEach(function (x) { g.appendChild(x); });
      cuoi.parentNode.insertBefore(g, cuoi.nextSibling);
    });
  }
  /* ==VA-NOIBATBUOC-22-12== khung câu của bài bắt buộc: điền bài em soạn ở slide Prepare (localStorage <data-khung>:<mã em>) + dòng đã nộp */
  function khungBB() {
    [].slice.call(D.querySelectorAll('.ytBatBuoc')).forEach(function (b) {
      var s = null, t = 0;
      try { s = JSON.parse(localStorage.getItem(b.getAttribute('data-khung') + ':' + (em() || 'x')) || 'null'); } catch (e) {}
      if (s) [].slice.call(b.querySelectorAll('[data-kh]')).forEach(function (o) {
        var k = o.getAttribute('data-kh'), v = String(s[k] || '');
        if (!v) v = o.getAttribute('data-mac') || '\u00a0';   /* ==VA-NOIBATBUOC2-22-12== */
        if (o.textContent !== v) o.textContent = v;
        o.classList.toggle('bbCo', !!s[k]);
      });
      try { t = +localStorage.getItem('noi:bb:' + em() + ':' + bai()) || 0; } catch (e) {}
      var tt = b.querySelector('.bbTt'), d = new Date(t), h = function (n) { return (n < 10 ? '0' : '') + n; };
      if (tt && t) { tt.classList.add('bbXong'); tt.textContent = '✅ Đã nộp ' + h(d.getHours()) + ':' + h(d.getMinutes()) + ' ngày ' + d.getDate() + '/' + (d.getMonth() + 1); }
    });
  }
  try { D.addEventListener('slidedoi', function () { setTimeout(khungBB, 0); }); } catch (e) {}
  function chay() {
    try { mauDuoiCau1(); } catch (e) {}   /* ==VA-MAUCAU1-25-09== trước gan() */
    var ds = oNeo();
    ds.forEach(gan);
    try { khungBB(); } catch (e) {}   /* ==VA-NOIBATBUOC-22-12== */
    nutMauHet();
    nutY();
    oGhiChu();
    try { danNoi(); nutNopDuoi(); } catch (e) {}   /* ==VA-DANNOI-25-09== */
    return ds.length;
  }

  /* ==VA-X2V9-31-12== đổi slide thì bài em đang nghe lại phải dừng: thẻ nghe nằm ở slide cũ, em không còn nút để tắt mà thầy đã giảng tiếp */
  try { D.addEventListener('slidedoi', function () { setTimeout(function () {
    [].forEach.call(D.querySelectorAll('audio[data-tn]'), function (a) { var s = a.closest('section.slide'); if (s && !s.classList.contains('on') && !a.paused) a.pause(); });
  }, 60); }); } catch (e) {}
  W.__thuNoi = { chay: chay, oNeo: oNeo, nutMau: nutMau, nutY: nutY,
               moTron: moTron, phatTieng: phatTieng, moc: 'VA-THUNOI2-15-09' };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', chay);
  else chay();
  /* slide dựng muộn (engine bundler) — thử lại vài nhịp rồi thôi, KHÔNG
     chạy mãi: trang của em không cần một vòng lặp sống suốt buổi. */
  var con = 10;
  var lai = W.setInterval(function () { if (chay() || --con <= 0) W.clearInterval(lai); }, 600);
})(typeof window !== 'undefined' ? window : globalThis,
   typeof document !== 'undefined' ? document : {});

;

/* ==VA-NXEM-26-09== · EM THẤY ĐIỂM + NHẬN XÉT CỦA THẦY dưới ô thu bài nói (thầy 26/09 «nhận xét bằng chữ hoặc tiếng»).
   Vùng thường, ngoài gói: mọi lần tìm phần tử đều hỏi `document` mới. Chỉ đọc dòng NOICHAM của CHÍNH em (khoá anon). */
(function () {
  var W = window;
  if (W.__nxEm) return; W.__nxEm = 1;
  var SB = 'https://cshembjlifvknhsmucdz.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var WORKER = 'https://nop-bai-noi.xuancongspk4d.workers.dev';
  var TC = [['tt', 'Trôi chảy'], ['pa', 'Phát âm'], ['tv', 'Từ vựng & ngữ pháp'], ['dy', 'Đúng ý']];
  function kho(k) {
    try { var v = W.sessionStorage.getItem(k); if (v) return v; } catch (e) {}
    try { return W.localStorage.getItem(k) || ''; } catch (e) { return ''; }
  }
  function thoat(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function so(x) { return String(Math.round(Number(x) * 10) / 10).replace('.', ','); }
  var bang = null, luc = 0, dang = false, cuaAi = '';
  function doc() {
    var em = kho('stu:id'), lop = kho('stu:class');
    if (!em || !lop) return;
    if (cuaAi !== em + '|' + lop) { bang = null; luc = 0; cuaAi = em + '|' + lop; }
    if (dang || (bang && Date.now() - luc < 60000)) return;
    dang = true;
    fetch(SB + '/rest/v1/submissions?student_id=eq.' + encodeURIComponent(em) + '&class_id=eq.' + encodeURIComponent(lop)
        + '&lesson=like.' + encodeURIComponent('NOICHAM-*') + '&select=lesson,right_cnt,items,created_at&order=created_at.desc&limit=200',
        { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var b = {};
        (rows || []).forEach(function (x) { var k = String(x.lesson || '').replace(/^NOICHAM-/, ''); if (!b[k]) b[k] = x; });
        bang = b; luc = Date.now(); dang = false; ve();
      }).catch(function () { dang = false; luc = Date.now(); bang = bang || {}; });
  }
  function nghe(k, nut) {
    var cu = nut.textContent; nut.disabled = true; nut.textContent = '… đang tải';
    fetch(WORKER + '/nghenx', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k: k }) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); })
      .then(function (b) {
        var a = new Audio(URL.createObjectURL(b)); a.play();
        nut.disabled = false; nut.textContent = cu;
      }).catch(function () { nut.disabled = false; nut.textContent = '⚠ chưa nghe được — bấm lại'; });
  }
  function ve() {
    if (!bang) return;
    [].forEach.call(document.querySelectorAll('.thuNoi[data-o]'), function (hop) {
      var ma = hop.getAttribute('data-o'), c = bang[ma], o = hop.querySelector('.tnCham');
      if (!c) { if (o) o.remove(); return; }
      var it = (c.items && c.items[0]) || {};
      /* ==VA-CHAMLAI2-30-10== lượt «⊘ Không tính» → chưa tính điểm; em nộp bản mới sau lượt ấy → chờ thầy chấm lại */
      var kt = !!it.khong_tinh || /^⊘/.test(String(it.nx || '')), nopLuc = 0;
      try { nopLuc = Number(localStorage.getItem('noi:nopluc:' + ma) || 0); } catch (eNL) {}
      var daNopLai = kt && nopLuc > (Date.parse(c.created_at) || 0);
      var dau = c.created_at + '|' + (it.am || '') + '|' + (kt ? (daNopLai ? 'nl' : 'kt') : '');
      if (o && o.getAttribute('data-dau') === dau) return;
      if (!o) { o = document.createElement('div'); o.className = 'tnCham'; hop.appendChild(o); }
      o.setAttribute('data-dau', dau);
      o.style.cssText = 'margin-top:.8rem;padding:.8rem 1rem;border-radius:12px;background:rgba(95,214,168,.12);'
        + 'border:1.5px solid rgba(95,214,168,.55);font-size:1.25rem;line-height:1.5';
      var diem = it.diem != null ? it.diem : c.right_cnt, tc = it.tc || null;
      if (daNopLai) { o.innerHTML = '<div style="font-weight:800">📤 Em đã nộp lại — chờ thầy chấm bản mới.</div>'; return; }
      o.innerHTML = (kt ? '<div style="font-weight:800">⊘ Bài này chưa tính điểm — em thu lại ở chỗ yên tĩnh rồi nộp lại nhé.</div>'
                        : '<div style="font-weight:800">👩‍🏫 Thầy đã chấm: ' + so(diem) + '/10</div>')
        + (tc ? '<div style="opacity:.85;font-size:1.1rem">' + TC.map(function (t) { return t[1] + ' ' + (tc[t[0]] != null ? so(tc[t[0]]) : '–'); }).join(' · ') + '</div>' : '')
        + (it.nx ? '<div style="margin-top:.3rem;white-space:pre-line">💬 ' + thoat(it.nx) + '</div>' : '')
        + (it.am ? '<button type="button" class="tnNgheNx" style="margin-top:.5rem;font:inherit;font-weight:800;padding:8px 14px;'
          + 'border-radius:10px;border:2px solid #5fd6a8;background:#5fd6a8;color:#06231f;cursor:pointer;min-height:44px">▶ Nghe lời thầy nhận xét</button>' : '');
      var n = o.querySelector('.tnNgheNx');
      if (n) n.addEventListener('click', function () { nghe(it.am, n); });
    });
  }
  setInterval(function () { if (document.querySelector('.thuNoi[data-o]')) { doc(); ve(); } }, 4000);
  W.__nxEmDoc = function () { luc = 0; doc(); };
})();

;

/* ═══ VA-THUDINH-16-09 · HAI NÚT THU DÍNH ĐÁY MÀN ════════════════════════
   Thầy 16/09: "cố định 2 nút thu và tạm dừng… để học sinh không phải kéo
   xuống dưới kiếm nó khi cần thu", và "bỏ phiếu tổng kết khỏi trang thu".

   ⚠ BẢN ĐẦU DÙNG position:fixed TRÊN CỤM NÚT GỐC — VÀ KHÔNG ĂN. Thầy báo
     "vẫn chạy lên xuống theo phần còn lại của slide". Đo trên chính trang
     thật: section.slide có `transform: matrix(1,0,0,1,0,0)` (hiệu ứng vào
     slide). Transform — kể cả ma trận ĐƠN VỊ, không dời đi đâu cả — biến
     phần tử thành khung neo cho position:fixed. Nên "fixed" ấy dính vào
     SLIDE chứ không dính vào màn hình.
   ⚠ Chữa bằng BẢN SOI đặt thẳng trong <body> (ngoài mọi transform), soi
     nguyên chữ và trạng thái của nút gốc, và bắn cú bấm ngược về nút gốc —
     cùng lối với chip Vào lớp (VA-NUTVAOLOP-16-09). KHÔNG bê node gốc đi:
     noiNut() giữ tham chiếu tới .tnThu / .tnDung / .tnDem từ lúc dựng hộp.
   ⚠ Nhịp soi 200ms vì đồng hồ đếm giây — soi thưa hơn là thanh nói dối. */
(function(){
  var W = window, D = document;
  if (W.__thuDinh) return; W.__thuDinh = 1;

  function cao(e){ return e ? (e.offsetHeight || 0) : 0; }

  function thanh(){
    var b = D.getElementById('tnBar');
    if (b) return b;
    b = D.createElement('div');
    b.id = 'tnBar';
    /* ⚠ Dựng từng phần tử, KHÔNG dùng innerHTML: khối này phải đo được
       bằng DOM giả (bài kiểm chạy thật rồi bấm thử), mà DOM giả không
       phân tích chuỗi HTML. Dựng tay cũng rõ hơn khi đọc lại. */
    ['tnBThu', 'tnBDung'].forEach(function(lop){
      var n = D.createElement('button');
      n.type = 'button'; n.className = lop;
      b.appendChild(n);
    });
    var dm = D.createElement('span'); dm.className = 'tnBDem';
    b.appendChild(dm);
    D.body.appendChild(b);
    return b;
  }
  /* Bắn cú bấm NGƯỢC về nút gốc: mọi luật thu/dừng/nộp vẫn nằm một chỗ. */
  function noi(soi, goc){
    soi.addEventListener('click', function(ev){
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var g = goc(); if (!g || g.disabled) return;
      g.dispatchEvent(new W.MouseEvent('click', { bubbles: true }));
    });
  }
  function chep(soi, g){
    if (!g || g.hidden || g.style.display === 'none'){
      if (soi.style.display !== 'none') soi.style.display = 'none';
      return;
    }
    if (soi.style.display === 'none') soi.style.display = '';
    if (soi.textContent !== g.textContent) soi.textContent = g.textContent;
    if (soi.disabled !== !!g.disabled) soi.disabled = !!g.disabled;
    /* chép cả diện mạo để em thấy ĐÚNG cái nút mình vẫn bấm */
    var css = g.getAttribute('style') || '';
    if (soi.getAttribute('style') !== css) soi.setAttribute('style', css);
  }

  var hopNay = null;
  function goc(lop){ return hopNay ? hopNay.querySelector(lop) : null; }

  function nhip(){
    var s = D.querySelector('section.slide.on');
    /* ══ VA-DAYMOTHOP-21-09 · SLIDE NHIỀU CÂU THÌ TẮT THANH ĐÁY ════════
       Thanh này dựng 16/09 cho MỘT ô thu mỗi slide. Từ VA-NOICAU3 (21/09)
       mỗi câu có một hộp riêng, và thanh cũ chặn đúng thứ nó sinh ra để
       giúp: CSS `body.tnDang … .thuNoi .tnNut{visibility:hidden}` ẩn nút
       của MỌI hộp, còn `s.querySelector('.thuNoi')` chỉ soi hộp ĐẦU —
       nên Câu 2 và Câu 3 không còn nút nào bấm được (thầy 21/09).
       Thầy chốt: slide nhiều câu thì bỏ thanh đáy, vì nút đã nằm ngay
       dưới từng câu — em không phải kéo đi tìm, tức lý do thanh đáy tồn
       tại đã được giải quyết bằng cách khác.
       ⚠ ĐẾM TRÊN SLIDE ĐANG CHIẾU, không đếm cả trang: trang có hai
         slide bài nói, và đếm toàn trang thì slide một câu cũng mất
         thanh đáy. */
    var hopHien = s ? [].filter.call(s.querySelectorAll('.thuNoi'), function(x){ return !x.closest('details:not([open])'); }) : [];   /* ==VA-NOIBATBUOC-22-12== */
    var soHop = hopHien.length;
    hopNay = soHop === 1 ? hopHien[0] : null;
    var dang = !!(hopNay && hopNay.querySelector('.tnNut'));

    if (D.body.classList.contains('tnDang') !== dang)
      D.body.classList.toggle('tnDang', dang);
    if (!dang) return;

    var b = thanh();
    if (!b.__noi){
      b.__noi = 1;
      noi(b.querySelector('.tnBThu'), function(){ return goc('.tnThu'); });
      noi(b.querySelector('.tnBDung'), function(){ return goc('.tnDung'); });
    }
    chep(b.querySelector('.tnBThu'), goc('.tnThu'));
    chep(b.querySelector('.tnBDung'), goc('.tnDung'));
    var dem = goc('.tnDem'), sDem = b.querySelector('.tnBDem');
    var t = dem ? (dem.textContent || '') : '';
    if (sDem.textContent !== t) sDem.textContent = t;

    /* đáy: ngay TRÊN thanh #nav — đo lúc chạy, đừng viết cứng con số */
    var d = cao(D.getElementById('nav'));
    if (!(d >= 0 && d <= 260)) d = 76;       /* số vô lý là tin về dụng cụ đo */
    var v = (d + 8) + 'px';
    if (D.documentElement.style.getPropertyValue('--tnDay') !== v)
      D.documentElement.style.setProperty('--tnDay', v);
  }

  setInterval(nhip, 200);
  if (D.readyState !== 'loading') nhip();
  else D.addEventListener('DOMContentLoaded', nhip);
})();

