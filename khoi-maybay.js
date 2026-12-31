/* ==VA-MAYBAYGIAY-24-12== MÁY BAY GIẤY: trả lời sao cho cuộc trò chuyện còn bay — A2 LS Ch4 L4 slide «Speak 3/3 · Reply politely» (BẢN THỬ, chờ thầy duyệt).
   Bài dạy chín quy tắc thảo luận trên mạng và sáu câu lịch sự. Em chọn một bài đăng, gấp máy bay bằng ba nếp: mở lời · ý của em · câu hỏi, rồi phóng.
   Mở lời cộc lốc → tờ giấy vò nát rơi NGAY, bạn đóng cửa sổ, em thử lại (quy tắc 4). Đủ ba nếp → máy bay tới, bạn trả lời đúng câu em hỏi.
   Chỉ câu lịch sự mới chia sẻ được lên bầu trời của lớp; em đọc to, cả lớp trả lời CÂU HỎI của bạn trong chat. Hình tự vẽ bằng SVG. Không chấm điểm. */
(function (D, W) {
  if (W.__mayBay) return;
  var BAI = {
    game: { ai: 'Huy', toc: '#2c3e63', ao: '#3f7fd0', post: 'Video games are a waste of time.', dong: ['homework is more important', 'we should play outside more'], khac: ['some games teach us new words', 'games help me relax after school'],
      hoi: [['What do you think about word games?', 'Word games? Good idea! I like them.'], ['What do you do after school?', 'After school? I play football with my brother.']] },
    book: { ai: 'Mai', toc: '#5a2f1c', ao: '#d9608a', dai: 1, post: 'We don’t need paper books anymore.', dong: ['phones are easier to carry', 'we can find any story online'], khac: ['paper books are better for my eyes', 'it’s good to write notes in a paper book'],
      hoi: [['What do you think about old storybooks?', 'Oh, I love old storybooks! Maybe I need some paper books.'], ['Where do you read stories?', 'On my phone, on the bus! It has all my stories.']] },
    early: { ai: 'Nam', toc: '#23211f', ao: '#e08a2c', post: 'Students should get up at 5 a.m. every day.', dong: ['the morning is a quiet time to study', 'we can do some exercise before school'], khac: ['we need eight hours of sleep', 'some students study late at night'],
      hoi: [['What do you think about 6 a.m.?', '6 a.m.? That’s a good idea too!'], ['What time do you go to bed?', 'At 9 p.m., so I’m never late for school.']] }
  };
  var MO = { point: ['That’s a good point, but', 'khac'], wrong: ['You’re wrong!', 'khac', 1], agree: ['I agree with you, and I think', 'dong'] };
  var GIAY = ['#ffffff', '#ffe58a', '#b9f0d2', '#ffc4cf', '#c5dcff'], NEP = ['#12a08a', '#e08600', '#d0407c'], DEM = ['#d9f7f0', '#ffefcf', '#ffe0ec'];
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').split('"').join('&quot;'); }
  function hoa(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function yDs(v) { return BAI[v.bai][MO[v.mo][1]]; }
  function y(v) { return typeof v.y === 'string' ? v.y.trim().replace(/[.!?\s]+$/, '') : yDs(v)[v.y]; }
  function coY(v) { return typeof v.y === 'string' ? v.y.trim().length > 3 : v.y != null; }
  /* ba phần của câu trả lời */
  /* ==VA-MAYBAYHOI-29-12== em tự gõ câu hỏi */
  function coH(v) { return v.hoi === 0 || v.hoi === 1 || (typeof v.hoi === 'string' && v.hoi.trim().length > 3); }
  function dapH(v) { return typeof v.hoi === 'string' ? 'Good question! Let me think …' : BAI[v.bai].hoi[v.hoi][1]; }
  function phan(v) { var m = MO[v.mo], t = coY(v) ? y(v) : ''; return [m[0], v.y === '🤫' ? '🤫 …' : t ? (m[2] || /[!.?]$/.test(m[0]) ? hoa(t) : t) + '.' : '', v.hoi === '🤫' ? '🤫 …?' : !coH(v) ? '' : typeof v.hoi === 'string' ? hoa(v.hoi.trim().replace(/[.!?\s]+$/, '')) + '?' : BAI[v.bai].hoi[v.hoi][0]]; }

  /* ───────────── HÌNH: kiểu giấy cắt ───────────── */
  function net(d, m, w) { return '<path d="' + d + '" fill="none" stroke="' + m + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function mat(b, x, y, s, vui) {   /* mặt bạn: vui 1 cười · 0 bình thường · -1 buồn */
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-30 46Q-28 22 0 22T30 46Z" fill="' + b.ao + '"/>' + (b.dai ? '<path d="M-24 2C-30 30-22 38-16 38L16 38C22 38 30 30 24 2Z" fill="' + b.toc + '"/>' : '') + '<rect x="-6" y="14" width="12" height="13" fill="#efb88c"/><circle r="21" fill="#ffd2a6"/>'
      + (b.dai ? '<path d="M-23 4C-26-28 26-28 23 4C18-8 8-12-2-13C-10-12-18-6-23 4Z" fill="' + b.toc + '"/>' : '<path d="M-22-2C-26-30 26-30 22-2C16-12 12-13 6-12C-4-10-14-13-22-2Z" fill="' + b.toc + '"/>')
      + '<circle cx="-8" cy="1" r="2.6" fill="#2a1a12"/><circle cx="8" cy="1" r="2.6" fill="#2a1a12"/>' + (vui > 0 ? '<path d="M-9 8Q0 19 9 8Z" fill="#b5382c"/>' : net(vui < 0 ? 'M-7 13Q0 6 7 13' : 'M-6 10H6', '#8a3a22', 2.6)) + '<circle cx="-13" cy="8" r="3.4" fill="#ff9d86" opacity=".6"/><circle cx="13" cy="8" r="3.4" fill="#ff9d86" opacity=".6"/></g>';
  }
  function nha(x, y, s, than, mai, trong, dong) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" filter="url(#mbBong)"><rect x="-74" y="-118" width="148" height="118" rx="4" fill="' + than + '"/><path d="M-92-112L0-182L92-112Z" fill="' + mai + '"/><rect x="38" y="-172" width="18" height="40" fill="' + mai + '"/><rect x="-46" y="-98" width="92" height="76" rx="6" fill="#fffaf0"/><rect x="-40" y="-92" width="80" height="64" rx="3" fill="#bfe3f2"/><svg x="-40" y="-92" width="80" height="64" viewBox="-40 -30 80 64">' + trong + '</svg>'
      + (dong ? '<g class="mbCua"><rect x="-41" y="-93" width="41" height="66" fill="' + mai + '"/><rect x="0" y="-93" width="41" height="66" fill="' + mai + '"/>' + net('M-34-78H-8M-34-66H-8M-34-54H-8M-34-42H-8M8-78H34M8-66H34M8-54H34M8-42H34', 'rgba(255,255,255,.4)', 2.4) + '</g>' : '') + '<rect x="-50" y="-26" width="100" height="8" rx="2" fill="#fff"/><g fill="#e2574c"><circle cx="-34" cy="-29" r="5"/><circle cx="-18" cy="-31" r="5"/></g><g fill="#ffd257"><circle cx="20" cy="-31" r="5"/><circle cx="35" cy="-29" r="5"/></g></g>';
  }
  function may(x, y, s, c) { return '<g class="' + (c || '') + '"><path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-60 0C-78-2-78-26-58-26C-54-50-20-54-10-36C2-56 38-50 38-26C58-32 70-4 52 0Z" fill="#fff" filter="url(#mbBong)"/></g>'; }
  function toi(h, k) { var n = parseInt(h.slice(1), 16), f = function (a) { return Math.round(((n >> a) & 255) * k); }; return 'rgb(' + f(16) + ',' + f(8) + ',' + f(0) + ')'; }
  /* tờ giấy qua từng nếp gấp: 0 phẳng · 1 gập hai góc · 2 gập thon · 3 máy bay */
  function giay(n, m, sao) {
    var a = m, b = toi(m, .86), c = toi(m, .72), vach = '';
    if (n >= 3) return '<g><path d="M86-22L-78-40L-36-4Z" fill="' + a + '"/><path d="M86-22L-36-4L-30 34Z" fill="' + c + '"/><path d="M86-22L-10 2L10 46Z" fill="' + b + '"/>' + net('M-60-36L40-24', NEP[0], 5) + net('M-46-24L34-22', NEP[1], 5) + (sao === false ? '' : net('M14 32L54 4', NEP[2], 5)) + '</g>';
    var ch = [['M-40-50H40M-40-38H22', 0], ['M-40-14H40M-40-2H14', 1], ['M-40 22H40M-40 34H-2', 2]];
    if (n === 0) return '<g><rect x="-58" y="-76" width="116" height="152" rx="3" fill="' + a + '"/>' + ch.map(function (x) { return net(x[0], 'rgba(60,70,90,.18)', 5); }).join('') + '</g>';
    if (n === 1) return '<g><path d="M-58-18L0-76L58-18V76H-58Z" fill="' + a + '"/><path d="M0-76L58-18H4Z" fill="' + b + '"/><path d="M0-76L-58-18H-4Z" fill="' + c + '"/>' + net('M-38 0H38M-38 12H20', NEP[0], 6) + net('M-38 34H38M-38 46H10', 'rgba(60,70,90,.18)', 5) + '</g>';
    return '<g><path d="M0-78L36-2V76H-36V-2Z" fill="' + a + '"/><path d="M0-78L36-2L30 30L0-40Z" fill="' + b + '"/><path d="M0-78L-36-2L-30 30L0-40Z" fill="' + c + '"/>' + net('M-22 40H22', NEP[0], 6) + net('M-22 56H22', NEP[1], 6) + '</g>';
  }
  function vo(m) { return '<path d="M-24-6L-14-24L6-26L22-14L26 6L14 24L-8 26L-24 12Z" fill="' + toi(m, .92) + '"/>' + net('M-14-24L-4-4L-24 12M6-26L-4-4L26 6M-4-4L-8 26M-4-4L14 24', toi(m, .66), 2.4); }
  var stt = 0;
  function troi(cao) {   /* nền trời giấy cắt, dùng chung cho cảnh bay và bầu trời của lớp */
    var g = 'mbG' + (++stt);
    return '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ee"/><stop offset=".62" stop-color="#d8f0f2"/><stop offset="1" stop-color="#fff1d2"/></linearGradient><filter id="mbBong" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="3.4" flood-color="#23455c" flood-opacity=".26"/></filter></defs><rect width="100%" height="' + cao + '" fill="url(#' + g + ')"/>';
  }
  /* cảnh bay 640 × 360: v đang ở nếp n; kq '' | 'roi' | 'tiep' (đã bay xong) */
  function canh(v, n, kq) {
    var b = BAI[v.bai] || BAI.game, m = GIAY[v.mau || 0];
    return '<svg class="mbSvg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="paper plane">' + troi(360) + '<circle cx="330" cy="62" r="34" fill="#ffd76a" filter="url(#mbBong)"/>' + may(196, 86, .8, 'mbMay') + may(446, 118, .62, 'mbMay2')
      + '<path d="M0 262Q150 206 320 256T640 236V360H0Z" fill="#a9dfc0" filter="url(#mbBong)"/><path d="M0 306Q170 262 340 302T640 290V360H0Z" fill="#6cc095" filter="url(#mbBong)"/>'
      + (n >= 3 && !kq ? net('M150 214C240 60 400 50 500 196', '#fff', 4).replace('/>', ' stroke-dasharray="2 13" opacity=".9"/>') : '')
      + nha(92, 326, .86, '#f7c77e', '#d8653c', '<g><circle cy="6" r="21" fill="#ffd2a6"/><path d="M-24 40Q-22 26 0 26T24 40Z" fill="#7a5bd0"/><path d="M-22 4C-24-24 24-24 22 4C12-8-8-10-22 4Z" fill="#3a2418"/><circle cx="-7" cy="8" r="2.4" fill="#2a1a12"/><circle cx="7" cy="8" r="2.4" fill="#2a1a12"/>' + net('M-6 15Q0 20 6 15', '#8a3a22', 2.4) + '</g>')
      + nha(556, 322, .9, '#8cc3ea', '#3c68a8', mat(b, 0, 4, .86, kq === 'tiep' ? 1 : kq === 'roi' ? -1 : 0), kq === 'roi')
      + '<text x="92" y="348" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="19" fill="#17503a">You</text><text x="556" y="348" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="19" fill="#17503a">' + b.ai + '</text>'
      + '<g class="mbBayGiay" transform="' + (kq === 'roi' ? 'translate(330 312)' : kq ? 'translate(498 232) rotate(14) scale(.58)' : n >= 3 ? 'translate(186 190) rotate(-24) scale(.92)' : 'translate(' + (n ? 300 : 300) + ' 196) scale(1.05)') + '"><g filter="url(#mbBong)">' + (kq === 'roi' ? vo(m) : '<g class="' + (n >= 3 ? 'mbLuot' : 'mbNhip') + '">' + giay(n, m, v.hoi != null) + '</g>') + '</g></g></svg>';
  }
  W.__mayBay = { BAI: BAI, MO: MO, GIAY: GIAY, NEP: NEP, DEM: DEM, esc: esc, phan: phan, yDs: yDs, coY: coY, canh: canh, coH: coH, dapH: dapH, giay: giay, vo: vo, mat: mat, troi: troi, may: may };
})(document, window);
/* ==VA-MAYBAYKHUNG-24-12== khung bấm của máy bay giấy: trang em (chọn bài đăng → ba nếp gấp → gửi: năm lần chạm) và màn thầy (bầu trời của lớp → mở từng lá thư).
   P.gan(goc, { gv, ds: () => [{ id, ten, v }], gui: (v, xong), toi, doc: (chữ, nút, xong) }) */
(function (D, W) {
  var P = W.__mayBay; if (!P || P.gan) return;
  var esc = P.esc, HOI = ['', 'How do you start?', 'What is your idea?', 'Ask a question.', 'Say it. Then send it.'];
  function css() {
    if (D.getElementById('mbCss')) return;
    var s = D.createElement('style'); s.id = 'mbCss';
    s.textContent = [
      '.mbHop{position:relative;height:100%;overflow:auto;-webkit-overflow-scrolling:touch;background:#eef7f6;color:#17323d;font:500 17px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}.mbHop *{box-sizing:border-box}.mbHop button{font-family:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '.mbDau{display:flex;gap:8px;padding:10px 12px 8px;align-items:center}.mbTab{flex:1;height:44px;border:0;border-radius:12px;background:#d5e8ea;font-size:16px;font-weight:800}.mbTab.on{background:#17697f;color:#fff}.mbTab[disabled]{opacity:.45;cursor:default}',
      '.mbPost{display:flex;gap:11px;align-items:flex-start;margin:0 12px 10px}.mbPost svg{flex:none;width:46px;height:46px;border-radius:50%;background:#cfe9f3}.mbPost div{flex:1;padding:9px 14px 10px;border-radius:4px 16px 16px 16px;background:#fff;box-shadow:0 2px 7px rgba(30,70,90,.13);font-size:18px;font-weight:600;line-height:1.35}.mbPost small{display:block;font-size:14px;font-weight:700;color:#4b7280}',
      '.mbCanh{position:relative;margin:0 12px;border-radius:14px;overflow:hidden;box-shadow:0 5px 18px rgba(30,70,90,.2)}.mbSvg{display:block;width:100%;height:auto}.mbNoi{position:absolute;right:10px;top:10px;max-width:66%;padding:10px 14px;border-radius:16px 16px 4px 16px;background:#fff;box-shadow:0 5px 16px rgba(20,60,80,.28);font-size:16.5px;font-weight:700;line-height:1.35;animation:mbLen .35s ease-out}.mbNoi.xau{background:#ffe3dd;color:#8f2416}',
      /* lá thư ba màu */
      '.mbThu{margin:10px 12px 0;padding:11px 14px;border-radius:14px;background:#fff;box-shadow:0 2px 9px rgba(30,70,90,.13);font-size:19px;font-weight:600;line-height:1.55}.mbThu span{padding:2px 6px;border-radius:7px;-webkit-box-decoration-break:clone;box-decoration-break:clone}.mbThu i{font-style:normal;opacity:.42}',
      '.mbHoi{display:flex;align-items:center;gap:9px;margin:13px 14px 9px;font-size:21px;font-weight:800;line-height:1.25}.mbHoi i{flex:none;width:30px;height:30px;border-radius:50%;color:#fff;font:800 17px/30px system-ui,sans-serif;text-align:center}.mbHoi span{flex:1}.mbHoi button{flex:none;height:44px;padding:0 12px;border:0;border-radius:10px;background:transparent;color:#17697f;font-size:16px;font-weight:700}.mbDs{display:grid;grid-template-columns:minmax(0,1fr);gap:9px;padding:0 12px 14px}.mbCau{display:block;width:100%;min-height:52px;padding:10px 15px;border:2px solid transparent;border-radius:14px;background:#fff;box-shadow:0 2px 7px rgba(30,70,90,.13);font-size:18px;font-weight:700;line-height:1.3;text-align:left}.mbCau.on{border-color:currentColor}.mbCau:active{transform:scale(.985)}',
      '.mbViet{display:flex;gap:8px}.mbViet input{flex:1;min-width:0;height:52px;padding:0 14px;border:2px solid #a9c4c9;border-radius:14px;background:#fff;color:#17323d;font:600 18px system-ui,sans-serif}.mbTu{color:#17697f;background:transparent;box-shadow:inset 0 0 0 1.5px #a9c4c9}.mbViet button{flex:none;width:66px;border:0;border-radius:14px;background:#17697f;color:#fff;font-size:17px;font-weight:800}',
      '.mbHang{display:flex;gap:9px;margin:12px 12px 0}.mbNut{flex:1;min-height:52px;padding:8px 12px;border:2px solid #17697f;border-radius:99px;background:transparent;font-size:17px;font-weight:800}.mbNut.chinh{border:0;background:#e2574c;color:#fff;font-size:19px}.mbNut.xanh{border:0;background:#17697f;color:#fff}.mbNut[disabled]{opacity:.45;cursor:default}.mbMau{display:flex;gap:10px;justify-content:center;align-items:center;margin:12px 12px 0;font-weight:700}.mbMau button{width:36px;height:36px;border-radius:50%;border:2px solid #a9c4c9}.mbMau button.on{border:4px solid #17697f}.mbBao{min-height:1.4em;margin:10px 14px 16px;text-align:center;font-weight:800;color:#17697f}.mbBao.xau{color:#b8321f}',
      /* bầu trời của lớp */
      '.mbTroi{position:relative;margin:0 12px 14px;border-radius:16px;overflow:hidden;min-height:560px;background:linear-gradient(#8fd0ee,#d8f0f2 62%,#fff1d2)}.mbTroi>svg.nen{position:absolute;left:0;top:0;width:100%;height:100%}.mbBay{position:absolute;width:44%;padding:0;border:0;background:transparent;text-align:center}.mbBay svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 7px 5px rgba(30,70,90,.24))}.mbBay b{display:inline-block;margin-top:2px;padding:3px 12px 4px;border-radius:99px;background:#fff;font-size:15px;box-shadow:0 2px 6px rgba(30,70,90,.2)}.mbBay.toi b{background:#17697f;color:#fff}',
      /* màn ngang (laptop của em, máy thầy): hai cột, một màn là đủ, không cuộn */
      '.mbHop.rong{display:flex;flex-direction:column;padding:0 max(24px,calc(50% - 590px)) 14px}.mbHop.rong>.mbHai{margin:auto 0}.mbHop.rong>.mbBa{margin:0 0 auto}.mbHop.rong>.mbHoi1{margin:auto 0 0}.mbHop.vua>div{max-width:560px;margin-left:auto;margin-right:auto}.rong .mbDau{padding-left:0}.rong .mbTab{flex:none;padding:0 26px;font-size:18px}.rong .mbHoi1{font-size:34px}.rong .mbBa{padding-top:22px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.rong .mbBa .mbCau{display:block!important;padding:24px 20px 26px;text-align:center;font-size:24px}.rong .mbBa .mbCau>span:first-child{width:112px!important;height:112px!important;margin:0 auto 14px}.rong .mbBa small{font-size:17px!important;margin-bottom:4px}',
      '.rong .mbHai{display:grid;grid-template-columns:47fr 53fr;gap:28px;padding-top:8px;align-items:start}.rong .mbPost{margin:0 0 14px}.rong .mbPost svg{width:62px;height:62px}.rong .mbPost div{font-size:22px}.rong .mbCanh,.rong .mbThu,.rong .mbHang{margin-left:0;margin-right:0}.rong .mbThu:first-child{margin-top:0}.rong .mbHoi{margin:16px 2px 12px;font-size:26px}.rong .mbHoi:first-child{margin-top:4px}.rong .mbHoi i{width:38px;height:38px;font-size:21px;line-height:38px}.rong .mbHoi button{font-size:18px}.rong .mbDs{padding:0 0 10px;gap:10px}.rong .mbCau{font-size:22px;min-height:62px}.rong .mbViet input{font-size:20px}.rong .mbThu{font-size:25px;padding:14px 18px}.rong .mbNut{min-height:58px;font-size:20px}.rong .mbBao{font-size:20px;margin:16px 0}.rong .mbNoi{font-size:20px}.rong .mbTroi{margin:0 0 14px;height:auto!important;min-height:0;aspect-ratio:1200/540;max-height:calc(100% - 84px)}.rong .mbTroi .mbBay{width:15.4%}.rong .mbBay b{font-size:17px}',
      '.mbHop.gv{display:flex;flex-direction:column;font-size:22px}.gv .mbDau{flex:none}.gv .mbTroi{flex:none}.gv>.mbLa{margin:auto 0}.gv .mbDau{padding:18px 30px 10px}.gv .mbDau h3{flex:1;margin:0;font-size:32px;font-weight:800}.gv .mbDau h3 small{margin-left:14px;font-size:20px;font-weight:600;opacity:.7}.gv .mbTab{flex:none;height:46px;padding:0 20px;font-size:18px}.gv .mbTroi{margin:0 30px;min-height:0;height:564px}.gv .mbBay{width:15.4%}.gv .mbBay b{font-size:20px;padding:4px 16px 5px}',
      '.gv .mbLa{display:grid;grid-template-columns:44fr 56fr;gap:28px;padding:4px 30px 20px;align-items:start}.gv .mbLa .mbCanh{margin:0}.gv .mbPost{margin:0 0 16px}.gv .mbPost svg{width:74px;height:74px}.gv .mbPost div{font-size:27px;padding:14px 20px 16px}.gv .mbPost small{font-size:19px}.gv .mbThu{margin:0;padding:20px 24px;font-size:33px;line-height:1.6;border-radius:18px}.gv .mbViec{margin-top:18px;padding:15px 20px;border-radius:16px;background:#17697f;color:#fff;font-size:26px;font-weight:800;line-height:1.35}.gv .mbViec small{display:block;font-size:19px;font-weight:600;opacity:.85}.gv .mbHang{margin:16px 0 0}.gv .mbNut{min-height:56px;font-size:20px}.gv .mbNoi{font-size:20px}',
      '@keyframes mbLen{from{transform:translateY(10px) scale(.95);opacity:0}}@media (prefers-reduced-motion:no-preference){.mbNhip{animation:mbNhip 2.6s ease-in-out infinite}.mbLuot{animation:mbLuot 2.2s ease-in-out infinite}.mbMay{animation:mbTroiMay 16s ease-in-out infinite alternate}.mbMay2{animation:mbTroiMay 11s ease-in-out infinite alternate-reverse}.mbBay svg{animation:mbNoi 4s ease-in-out infinite alternate}.mbCua{animation:mbLen .3s}}@keyframes mbNhip{0%,100%{transform:translateY(0) rotate(-1.4deg)}50%{transform:translateY(-6px) rotate(1.6deg)}}@keyframes mbLuot{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(3deg)}}@keyframes mbTroiMay{from{transform:translateX(-18px)}to{transform:translateX(26px)}}@keyframes mbNoi{from{transform:translateY(-6px) rotate(-3deg)}to{transform:translateY(8px) rotate(3deg)}}'
    ].join('');
    (D.head || D.documentElement).appendChild(s);
  }
  W.__sangTaoKho = W.__sangTaoKho || {};
  P.gan = function (goc, c) {
    css();
    var gv = !!c.gv, v = { bai: '', mo: '', y: null, hoi: null, mau: 0 }, b = 0, kq = '', bay = false, tab = gv ? 'lop' : 'toi', xem = null, gui = '', bao = '', noi = false, go = false;
    if (c.nho && P.BAI[c.nho.bai] && P.MO[c.nho.mo] && !P.MO[c.nho.mo][2]) { for (var q in v) if (c.nho[q] != null) v[q] = c.nho[q]; b = !P.coY(v) ? 2 : v.hoi == null ? 3 : 4; if (c.daNop && b === 4) { gui = dau(); kq = 'tiep'; } }
    function rong() { return !gv && goc.clientWidth >= 700 && goc.clientWidth > goc.clientHeight; }
    function dau() { return JSON.stringify([v.bai, v.mo, v.y, v.hoi, v.mau]); }
    function avatar(k, vui) { return '<svg viewBox="-34 -30 68 68" aria-hidden="true">' + P.mat(P.BAI[k], 0, 4, 1, vui || 0) + '</svg>'; }
    function post(k) { var x = P.BAI[k]; return '<div class="mbPost">' + avatar(k) + '<div><small>' + x.ai + '</small>' + esc(x.post) + '</div></div>'; }
    function thu(w) { return '<div class="mbThu">' + P.phan(w).map(function (t, i) { var xau = !i && P.MO[w.mo][2]; return t ? '<span style="background:' + (xau ? '#ffdcd3' : P.DEM[i]) + ';color:' + (xau ? '#a02a17' : ['#0a6153', '#8a5000', '#9a1f55'][i]) + '">' + esc(t) + '</span>' : ''; }).join(' ') + '</div>'; }
    function dauTrang() {
      var n = c.ds().length;
      if (gv) return '<div class="mbDau"><h3>✈️ ' + (xem ? esc(xem.ten) + '’s reply' : 'Class replies<small>' + n + (n === 1 ? ' reply' : ' replies') + '</small>') + '</h3>' + (xem ? '<button type="button" class="mbTab" data-v="troi">☁ All replies</button><button type="button" class="mbTab on" data-v="ke">Next reply ▸</button>' : '') + '</div>';
      return '<div class="mbDau"><button type="button" class="mbTab' + (tab === 'toi' ? ' on' : '') + '" data-v="toi">✈️ My reply</button><button type="button" class="mbTab' + (tab === 'lop' ? ' on' : '') + '" data-v="lop"' + (gui ? '' : ' disabled') + '>👀 Class' + (gui && n ? ' (' + n + ')' : '') + '</button></div>';
    }
    function troi() {   /* rải máy bay theo hàng so le, không đè nhau */
      var rg = gv || rong(), ds = c.ds(), cot = rg ? (ds.length > 10 ? 5 : ds.length > 6 ? 4 : 3) : 2, hang = Math.ceil(ds.length / cot), cao = rg ? 564 : Math.max(560, hang * 138 + 70);
      return '<div class="mbTroi"' + (rg ? '' : ' style="height:' + cao + 'px"') + '><svg class="nen" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + P.troi(560) + '<circle cx="1050" cy="86" r="52" fill="#ffd76a" filter="url(#mbBong)"/>' + P.may(210, 130, 1.5, 'mbMay') + P.may(690, 92, 1.1, 'mbMay2') + P.may(980, 300, 1.7, 'mbMay') + P.may(420, 380, 1.3, 'mbMay2') + '<path d="M0 500Q300 420 640 492T1200 470V560H0Z" fill="#a9dfc0" filter="url(#mbBong)"/><path d="M0 536Q320 480 660 532T1200 518V560H0Z" fill="#6cc095" filter="url(#mbBong)"/></svg>'
        + ds.map(function (x, i) {
          var h = Math.floor(i / cot), k = i % cot, l = (k + .5) / cot * 100 + (h % 2 ? 3 : -3) + ((i * 37) % 5 - 2), t = (h + .5) / Math.max(hang, rg ? 2 : 1) * (rg ? 84 : 88) + (rg ? ((i * 53) % 7 - 3) + (k % 2 ? 3 : -1) : 2 + (k % 2 ? 2.4 : 0));
          l = Math.max(rg ? 8.2 : 22.5, Math.min(rg ? 91.8 : 77.5, l)); return '<button type="button" class="mbBay' + (x.id === c.toi ? ' toi' : '') + '" data-xem="' + esc(x.id) + '" style="left:' + l.toFixed(1) + '%;top:' + t.toFixed(1) + '%;transform:translate(-50%,-50%)"><svg viewBox="-90 -56 184 108" style="animation-delay:-' + (i * .7 % 4).toFixed(1) + 's">' + P.giay(3, P.GIAY[x.v.mau || 0]) + '</svg><b>' + esc(x.ten) + '</b></button>';
        }).join('') + '</div>';
    }
    function la(x) {
      var w = x.v, k = P.BAI[w.bai], h = '<div class="mbCanh">' + P.canh(w, 3, 'tiep') + (noi ? '<div class="mbNoi">' + esc(P.dapH(w)) + '</div>' : '') + '</div>';
      var p = post(w.bai) + thu(w), viec = '<div class="mbViec">💬 Answer ' + esc(x.ten) + '’s question in the chat.<small>' + esc(x.ten) + ' reads the reply aloud first. Everyone listens for the question.</small></div>';
      var nut = '<div class="mbHang"><button type="button" class="mbNut" data-v="doc">🔊 Listen</button><button type="button" class="mbNut xanh" data-v="noi"' + (noi ? ' disabled' : '') + '>What does ' + k.ai + ' say?</button></div>';
      return gv ? '<div class="mbLa"><div>' + h + nut + '</div><div>' + p + viec + '</div></div>' : rong() ? '<div class="mbHai"><div>' + h + '</div><div>' + p + nut + '</div></div>' : p + '<div style="height:10px"></div>' + h + nut + '<div class="mbBao"></div>';
    }
    /* câu hỏi của màn: số tròn cùng màu với phần câu sắp ghép, bên phải là nút lùi một bước */
    function hoi() { return '<div class="mbHoi">' + (b < 4 ? '<i style="background:' + P.NEP[b - 1] + '">' + b + '</i>' : '') + '<span>' + HOI[b] + '</span><button type="button" data-v="lui">‹ Back</button></div>'; }
    function nutCau(t, k, g, on, them) { return '<button type="button" class="mbCau' + (on ? ' on' : '') + (them || '') + '" data-k="' + k + '" data-g="' + g + '">' + esc(t) + '</button>'; }
    function chon() {
      if (b === 1) return '<div class="mbDs">' + Object.keys(P.MO).map(function (k) { return nutCau(P.MO[k][0] + (/[!.?]$/.test(P.MO[k][0]) ? '' : ' …'), 'mo', k, v.mo === k); }).join('') + '</div>';
      if (b === 2) return '<div class="mbDs">' + P.yDs(v).map(function (t, i) { return nutCau('… ' + t + '.', 'y', i, v.y === i); }).join('') + (go || typeof v.y === 'string' ? '<div class="mbViet"><input type="text" maxlength="70" placeholder="… my idea" value="' + (typeof v.y === 'string' ? esc(v.y) : '') + '"><button type="button" data-v="viet">OK</button></div>' : '<button type="button" class="mbCau mbTu" data-v="tu">✏️ My own idea</button>') + '</div>';
      return '<div class="mbDs">' + P.BAI[v.bai].hoi.map(function (h, i) { return nutCau(h[0], 'hoi', i, v.hoi === i); }).join('') + (go || typeof v.hoi === 'string' ? '<div class="mbViet"><input type="text" maxlength="70" placeholder="My question …?" value="' + (typeof v.hoi === 'string' ? esc(v.hoi) : '') + '"><button type="button" data-v="viet">OK</button></div>' : '<button type="button" class="mbCau mbTu" data-v="tu">✏️ My own question</button>') + '</div>';
    }
    function ve() {
      if (c.luu && !gv) c.luu(v);
      var h = dauTrang();
      if (xem) h += la(xem);
      else if (tab === 'lop') h += troi();
      else if (b === 0) h += '<div class="mbHoi mbHoi1">Choose a post and answer it.</div><div class="mbDs mbBa">' + Object.keys(P.BAI).filter(function (k) { return k !== 'game'; }).map(function (k) { return '<button type="button" class="mbCau" data-k="bai" data-g="' + k + '" style="display:flex;gap:12px;align-items:center"><span style="flex:none;width:58px;height:58px;border-radius:50%;overflow:hidden;background:#cfe9f3;display:block">' + avatar(k) + '</span><span><small style="display:block;font-size:14px;color:#4b7280">' + P.BAI[k].ai + '</small>' + esc(P.BAI[k].post) + '</span></button>'; }).join('') + '</div>';
      else {
        var n = b === 4 || kq === 'tiep' ? 3 : b - 1, ai = P.BAI[v.bai].ai;
        h += '<div class="mbHai"><div>' + post(v.bai) + '<div class="mbCanh">' + P.canh(v, n, kq) + (kq ? '<div class="mbNoi' + (kq === 'roi' ? ' xau' : '') + '">' + (kq === 'roi' ? '🚪 ' + ai + ' left the chat.' : esc(P.dapH(v))) + '</div>' : '') + '</div></div><div>' + (v.mo ? thu(v) : '');
        if (kq === 'roi') h += '<div class="mbBao xau">Be kind when you disagree.</div><div class="mbHang"><button type="button" class="mbNut chinh" data-v="thulai">↺ Try again</button></div>';
        else if (kq === 'tiep') h += '<div class="mbBao">' + (bao || (c.thu ? ai + ' answers. The chat keeps going!' : gui === dau() ? (c.lop ? '✓ Sent. Now look at your teacher’s screen.' : '✓ Sent to your class.') : '⏳ …')) + '</div><div class="mbHang">' + (c.lop && gui === dau() ? '' : c.thu ? '<button type="button" class="mbNut" data-v="lai">↺ Try again</button>' : gui === dau() ? '<button type="button" class="mbNut" data-v="lop">👀 See the class</button>' : '<button type="button" class="mbNut chinh" data-v="gui">📤 Send again</button>') + '</div>';
        else if (b === 4) h += hoi() + '<div class="mbHang" style="margin-top:4px"><button type="button" class="mbNut" data-v="doc">🔊 Listen</button><button type="button" class="mbNut chinh" data-v="phong"' + (bay ? ' disabled' : '') + '>✈️ Send it!</button></div>';
        else h += hoi() + chon();
        h += '</div></div>';
      }
      var to = rong() ? Math.max(1, Math.min(1.6, goc.clientWidth / 1240, goc.clientHeight / 560)) : 1;
      goc.innerHTML = '<div class="mbHop' + (gv ? ' gv' : rong() ? ' rong' : goc.clientWidth >= 600 ? ' vua' : '') + '"' + (to > 1 ? ' style="zoom:' + to.toFixed(3) + '"' : '') + '>' + h + '</div>';
      var i = goc.querySelector('.mbViet input'); if (i) i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); viet(); } });
    }
    function chiaSe() { c.gui(JSON.parse(JSON.stringify(v)), function (loi) { if (loi) { gui = ''; bao = loi; } else { gui = dau(); bao = ''; } ve(); }); }
    function viet() { var i = goc.querySelector('.mbViet input'), t = i ? i.value.replace(/\s+/g, ' ').trim() : ''; if (t.length < 4) { if (i) i.focus(); return; } if (b === 3) v.hoi = t; else v.y = t; go = false; b = v.hoi != null ? 4 : 3; kq = ''; ve(); cuon(); }
    function cuon() { var h = goc.querySelector('.mbHop'); if (h) h.scrollTop = 0; }
    /* đường bay: từ cửa sổ của em sang cửa sổ của bạn */
    function phong() {
      if (bay) return; bay = true; ve();
      var g = goc.querySelector('.mbBayGiay'), t0 = 0, dai = 2000, xong = false;
      function het() { if (xong) return; xong = true; bay = false; kq = 'tiep'; if (!c.thu) gui = dau(); ve(); if (!c.thu) chiaSe(); }
      function diem(t) { var u = 1 - t; return [u * u * u * 186 + 3 * u * u * t * 270 + 3 * u * t * t * 400 + t * t * t * 492, u * u * u * 190 + 3 * u * u * t * 30 + 3 * u * t * t * 40 + t * t * t * 214]; }
      function nhip(n) {
        if (xong || !g || !g.isConnected) return; if (!t0) t0 = n; var t = Math.min(1, (n - t0) / dai), q = t * t * (3 - 2 * t), a = diem(q), r = diem(Math.min(1, q + .01));
        g.setAttribute('transform', 'translate(' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ') rotate(' + (Math.atan2(r[1] - a[1], r[0] - a[0]) * 57.3 + 8).toFixed(1) + ') scale(' + (.92 - .32 * q).toFixed(2) + ')');
        if (t < 1) W.requestAnimationFrame(nhip); else het();
      }
      W.requestAnimationFrame(nhip); setTimeout(het, dai + 900);
    }
    /* mở lời cộc lốc: tờ giấy vò lại rồi rơi ngay, bạn đóng cửa sổ */
    function roi() {
      bay = true; ve();
      var g = goc.querySelector('.mbBayGiay'), t0 = 0, xong = false;
      function het() { if (xong) return; xong = true; bay = false; kq = 'roi'; ve(); }
      function nhip(n) {
        if (xong || !g || !g.isConnected) return; if (!t0) t0 = n; var t = Math.min(1, (n - t0) / 1100), x = Math.max(0, (t - .28) / .72);
        if (t > .22 && !g.__vo) { g.__vo = 1; g.innerHTML = P.vo(P.GIAY[v.mau || 0]); }
        g.setAttribute('transform', 'translate(' + (300 + 30 * x).toFixed(1) + ' ' + (196 + 116 * x * x).toFixed(1) + ') rotate(' + (x * 420).toFixed(0) + ') scale(' + (g.__vo ? 1 : 1.05 - .5 * t).toFixed(2) + ')');
        if (t < 1) W.requestAnimationFrame(nhip); else het();
      }
      W.requestAnimationFrame(nhip); setTimeout(het, 1900);
    }
    goc.addEventListener('click', function (e) {
      var n = e.target.closest && e.target.closest('button'); if (!n || n.disabled || !goc.contains(n) || bay) return;
      var k = n.getAttribute('data-k'), g = n.getAttribute('data-g'), w;
      if (n.hasAttribute('data-xem')) { k = n.getAttribute('data-xem'); xem = c.ds().filter(function (x) { return x.id === k; })[0]; noi = false; ve(); cuon(); return; }
      if (k) {
        if (k === 'bai') { v = { bai: g, mo: '', y: null, hoi: null, mau: (v.mau + 1) % P.GIAY.length }; b = 1; }
        else if (k === 'mo') {
          w = P.MO[v.mo] && P.MO[v.mo][1] === P.MO[g][1]; v.mo = g; if (P.MO[g][2]) { roi(); return; }
          if (typeof v.y !== 'string' && !w) v.y = null; b = !P.coY(v) ? 2 : v.hoi == null ? 3 : 4;
        } else { v[k] = +g; go = false; b = k === 'y' && v.hoi == null ? 3 : 4; }
        kq = ''; bao = ''; ve(); cuon(); return;
      }
      switch (n.getAttribute('data-v')) {
        case 'toi': case 'lop': xem = null; tab = n.getAttribute('data-v'); if (tab === 'toi' && kq === 'tiep') { b = 0; kq = ''; } break;
        case 'troi': xem = null; break;
        case 'ke': var ds = c.ds(), dang = xem.id; xem = ds[(ds.map(function (x) { return x.id; }).indexOf(dang) + 1) % ds.length]; noi = false; break;
        case 'viet': viet(); return;
        case 'tu': go = true; ve(); w = goc.querySelector('.mbViet input'); if (w) w.focus(); return;
        case 'lui': b--; kq = ''; go = false; break;
        case 'thulai': v.mo = ''; b = 1; kq = ''; break;
        case 'phong': phong(); return;
        case 'noi': noi = true; break;
        case 'doc': c.doc(P.phan(xem ? xem.v : v).join(' '), n, function () {}); return;
        case 'lai': b = 0; kq = ''; break;
        case 'gui': bao = '⏳ …'; ve(); chiaSe(); return;
        default: return;
      }
      ve(); cuon();
    });
    var cu = rong(), doi = function () { if (rong() !== cu && !bay) { cu = rong(); ve(); } }; W.addEventListener('resize', doi);
    ve();
    return { ve: ve, dong: function () { W.removeEventListener('resize', doi); }, moi: function () { if (!xem && tab === 'lop') ve(); }, mo: function (id, l) { xem = c.ds().filter(function (x) { return x.id === id; })[0]; noi = !!l; ve(); } };
  };
  W.__sangTaoKho.maybay = { gan: P.gan, hinh: function () { css(); return '<div class="mbCanh" style="margin:0">' + P.canh({ bai: 'game', mo: 'point', y: 0, hoi: 0, mau: 1 }, 3, '') + '</div>'; }, em: '✈️ Make my reply', gv: '👀 Class replies', thu: '✈️ Try it', nen: '#eef7f6', che: function (v) { return { bai: v.bai, mo: v.mo, y: typeof v.y === 'string' ? '🤫' : v.y, hoi: typeof v.hoi === 'string' ? '🤫' : v.hoi, mau: v.mau }; }, chu: function (v) { return P.phan(v).filter(Boolean).join(' '); }, ok: function (v) { return !!(P.BAI[v.bai] && P.MO[v.mo] && !P.MO[v.mo][2] && P.coY(v) && P.coH(v) && (typeof v.y !== 'string' || v.y.length <= 70) && (typeof v.hoi !== 'string' || v.hoi.length <= 70)); } };
})(document, window);
/* ==VA-SANGTAO-24-12== khung chung của các hoạt động sáng tạo (rạp bóng, máy bay giấy …): nút trên slide · mở kín màn · nhớ bài đang làm · chia sẻ · màn thầy thấy cả lớp.
   Slide có <div data-sangtao="rapbong" data-o="S17R"></div> thì khung tự gắn nút. Hoạt động tự khai vào W.__sangTaoKho[mã] = { gan, em, gv, thu, nen, chu(v), ok(v), che(v) }.
   Chia sẻ = một dòng submissions lesson BOARD-<bài>-VIETO, ĐÚNG đường ô viết ✍ và ngân sách (VA-NGANSACH-23-12): bảng điểm, tiến bộ, học bổng đều bỏ qua; không cần SQL.
     items[0] = { q:'viet', loai:'o', o:<mã ô>, nhan, doan:<câu của em>, tu, ten, ma, st:{ k:<mã hoạt động>, v:<lựa chọn> } }
     ma = mã ngẫu nhiên của máy em: máy bạn chỉ đọc cột items, không xin student_id. Không chấm điểm. */
(function (D, W) {
  if (W.__sangTao) return;
  var SB = 'https://cshembjlifvknhsmucdz.supabase.co', hop = null, ctrl = null, the = null, ds = [], nhip = 0, lanTai = 0, loiLop = '';
  function GV() { return !!D.getElementById('deck'); }
  function hd(e) { return e && (W.__sangTaoKho || {})[e.getAttribute('data-sangtao')]; }
  function key() { var m = D.querySelector('meta[name=sb-key]'); return (m && m.content) || W.__SB_KEY || ''; }
  function bai() { return String((D.body && D.body.getAttribute('data-lesson')) || '').trim().toUpperCase().replace(/-NHA$/, ''); }
  function lay(k) { var v = ''; try { v = sessionStorage.getItem(k) || ''; } catch (e) {} if (!v) { try { v = localStorage.getItem(k) || ''; } catch (e) {} } return v; }
  function em() { return { id: lay('stu:id'), lop: lay('stu:class'), ten: lay('stu:name') }; }
  function lopGv() { try { return localStorage.getItem('chieu:lop:' + bai()) || W.__lvsClass || ''; } catch (e) { return W.__lvsClass || ''; } }
  function kho(e) { var m = em(); return 'sangtao:' + bai() + ':' + e.getAttribute('data-sangtao') + ':' + (GV() ? 'gv' : (m.lop || 'chua') + ':' + (m.id || 'chua')); }
  function nho(e) { try { return JSON.parse(localStorage.getItem(kho(e)) || '{}') || {}; } catch (x) { return {}; } }
  function luu(e, o) { try { localStorage.setItem(kho(e), JSON.stringify(o)); } catch (x) {} }
  function ngan(t) { return String(t || '').trim().split(/\s+/).slice(-2).join(' '); }
  function hs() { try { var g = W.__nopGop && W.__nopGop(); return ((g && g.hs) || []).filter(function (s) { return s && s.id; }); } catch (e) { return []; } }
  /* mỗi em bản MỚI NHẤT (rows mới → cũ), đúng hoạt động, đúng ô, còn đọc được */
  /* máy bạn KHÔNG thấy chữ em tự gõ (H.che): chữ tự do chỉ hiện trên màn thầy, lúc thầy mở vở ấy */
  function loc(rows, e, theoMa, toi) {
    var da = {}, r = [], k = e.getAttribute('data-sangtao'), o = e.getAttribute('data-o'), H = hd(e);
    (rows || []).forEach(function (x) {
      var it = x.items; if (typeof it === 'string') { try { it = JSON.parse(it); } catch (z) { it = []; } }
      it = (it || [])[0] || {}; var ai = theoMa ? it.ma : x.student_id, ok = false;
      if (!it.st || it.st.k !== k || String(it.o || '') !== o || !ai || da[ai]) return;
      try { ok = !!H.ok(it.st.v); } catch (z) {} if (!ok) return;
      da[ai] = 1; r.push({ id: String(ai), ten: ngan(String(it.ten || '').slice(0, 40)) || '…', v: theoMa && ai !== toi && H.che ? H.che(it.st.v) : it.st.v, t: x.created_at });
    });
    return r;
  }
  function tai() {
    if (!the) return;
    var gv = GV(), lop = gv ? lopGv() : em().lop, k = key(), my = ++lanTai, tu = Date.now() - 14 * 86400000, e = the;
    if (!lop || !k) { loiLop = gv ? 'Bấm 📡 Chiếu (nhập mã lớp) trước nhé.' : 'Em vào lớp trước nhé.'; bao(); return; }
    if (gv) { try { var c = W.__locNop && W.__locNop.cutoff && W.__locNop.cutoff(); tu = typeof c === 'number' ? c : (c ? Date.parse(c) || 0 : 0); } catch (x) {} }
    W.fetch(SB + '/rest/v1/submissions?class_id=eq.' + encodeURIComponent(lop) + '&lesson=eq.' + encodeURIComponent('BOARD-' + bai() + '-VIETO') + (tu ? '&created_at=gte.' + encodeURIComponent(new Date(tu).toISOString()) : '')
      + '&select=' + (gv ? 'student_id,' : '') + 'items,created_at&order=created_at.desc&limit=300', { headers: { apikey: k, Authorization: 'Bearer ' + k } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        if (my < tai.xong || !the || e !== the) return; tai.xong = my; loiLop = '';
        var toi = gv ? '' : nho(e).ma, moi = loc(d, e, !gv, toi), tl = {};
        if (gv) hs().forEach(function (s) { tl[s.id] = s; });
        moi.forEach(function (x) { var s = tl[x.id]; if (s) x.ten = ngan(s.name) || x.ten; });
        moi.sort(function (a, b) { return (b.id === toi) - (a.id === toi) || (Date.parse(a.t) - Date.parse(b.t)); });
        var dau = function (L) { return L.map(function (x) { return x.id + JSON.stringify(x.v); }).join('|'); }, khac = dau(moi) !== dau(ds); ds = moi;
        if (ctrl && khac) ctrl.moi(); bao(); demNut();
      })['catch'](function () { if (my < tai.xong) return; loiLop = '⚠ Mất mạng — đang thử lại…'; bao(); });
  }
  function bao() { var o = hop && hop.querySelector('#stBao'); if (o) { o.textContent = loiLop; o.style.display = loiLop ? '' : 'none'; } }
  function demNut() { var b = the && the.querySelector('.stDem'); if (b) b.textContent = ds.length ? ' · ' + ds.length : ''; }
  function gui(v, xong) {
    var e = the, m = em(), k = key(), H = hd(e), t = H.chu(v), n = nho(e);
    if (GV()) return xong('👀 Try it · not sent');
    if (!m.id || !m.lop) return xong('⚠ Em bấm ✕, vào lớp (👩‍🎓 Vào lớp) rồi chia sẻ lại nhé.');
    if (!k) return xong('⚠ Thiếu khoá — nhắc thầy nhé.');
    if (!n.ma) n.ma = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3);
    n.v = v; luu(e, n);
    W.fetch(SB + '/rest/v1/submissions', { method: 'POST', headers: { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ student_id: m.id, class_id: m.lop, lesson: 'BOARD-' + bai() + '-VIETO', right_cnt: 0, total_cnt: 0, blank_cnt: 0, source: 'api',
        items: [{ q: 'viet', loai: 'o', o: e.getAttribute('data-o'), nhan: ((e.closest('section') || e).getAttribute('data-label')) || '', doan: t, tu: t.split(/\s+/).length, ten: ngan(m.ten), ma: n.ma, st: { k: e.getAttribute('data-sangtao'), v: v } }] }) })
      .then(function (r) {
        if (r.ok) { n.nop = 1; luu(e, n); ds = [{ id: n.ma, ten: ngan(m.ten) || 'You', v: v, t: new Date().toISOString() }].concat(ds.filter(function (x) { return x.id !== n.ma; })); xong(''); veNut(); setTimeout(tai, 900); return; }
        return r.text().then(function (x) { xong(/23503|22P02|foreign key|invalid input syntax for type uuid/i.test(x) ? '👋 Thầy vừa cập nhật lớp — em vào lớp lại (👩‍🎓) rồi chia sẻ nhé.' : '⚠ Chưa gửi được (lỗi ' + r.status + ') — bấm lại nhé.'); });
      })['catch'](function () { xong('⚠ Mất mạng — bấm lại khi có mạng nhé.'); });
  }
  function doc(t, n, xong) {
    var da = false, x = function () { if (!da) { da = true; if (xong) xong(); } };
    function may() { try { W.speechSynthesis.cancel(); var u = new W.SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .92; u.onend = x; u.onerror = x; W.speechSynthesis.speak(u); } catch (e) { x(); } }
    if (W.__azDoc) { W.__azDoc(t, n || D.createElement('button'), may); } else may();
    setTimeout(x, 1500 + t.length * 85);   /* giọng Azure không báo lúc đọc xong: ước theo độ dài câu */
  }
  function css() {
    if (D.getElementById('stCss')) return;
    var s = D.createElement('style'); s.id = 'stCss';
    s.textContent = '.stNut{display:inline-block;margin:10px 10px 4px 0;padding:12px 24px;min-height:50px;border:0;border-radius:99px;background:#ffcf74;color:#2a1306;font:800 19px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer}.stNut.phu{background:transparent;color:inherit;box-shadow:inset 0 0 0 2px currentColor}#deck .stNut{font-size:27px;padding:14px 30px}.stCuaEm{margin-top:8px}.stCuaEm:empty{display:none}'
      + '#stHop{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483600;background:#0c0705;overflow:hidden}#stGoc{position:absolute;left:0;top:0;right:0;bottom:0}#stHop.gv #stGoc,#stHop.thu #stGoc{right:auto;bottom:auto;width:1280px;height:660px;transform-origin:0 0}'
      + '#stDong{position:absolute;right:10px;top:calc(10px + env(safe-area-inset-top,0px));z-index:5;width:44px;height:44px;border-radius:12px;border:1.5px solid rgba(255,255,255,.55);background:rgba(20,20,24,.55);color:#fff;font:800 20px system-ui,sans-serif;cursor:pointer}#stHop .rbDau,#stHop .mbDau{padding-right:64px;padding-top:calc(10px + env(safe-area-inset-top,0px))}#stHop.gv .rbDau,#stHop.gv .mbDau{padding-right:96px;padding-top:18px}#stHop.gv #stDong{right:18px;top:16px;width:52px;height:52px;font-size:24px}'
      + '#stBao{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:6;padding:9px 18px;border-radius:99px;background:#2a1306;color:#ffe9b8;font:700 16px system-ui,sans-serif;max-width:92%;text-align:center}';
    (D.head || D.documentElement).appendChild(s);
  }
  function co() { if (!hop || !/\b(gv|thu)\b/.test(hop.className)) return; var g = hop.querySelector('#stGoc'), k = Math.min(hop.clientWidth / 1280, hop.clientHeight / 660); g.style.transform = 'translate(' + (hop.clientWidth - 1280 * k) / 2 + 'px,' + (hop.clientHeight - 660 * k) / 2 + 'px) scale(' + k + ')'; }
  function mo(e, x) {
    dong(); css(); the = e; var H = hd(e), gv = GV() && x !== 'toi', n = nho(e); ds = []; loiLop = '';
    hop = D.createElement('div'); hop.id = 'stHop'; hop.className = gv ? 'gv' : GV() ? 'thu' : ''; hop.style.background = H.nen || ''; hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true');
    hop.innerHTML = '<div id="stGoc"></div><button type="button" id="stDong" aria-label="Close">✕</button><div id="stBao" style="display:none"></div>';
    D.body.appendChild(hop); co();
    if (!GV()) { try { W.history.pushState({ stHop: 1 }, ''); } catch (z) {} }
    ['pointerdown', 'pointerup', 'touchstart', 'touchmove', 'wheel', 'mousedown', 'keyup', 'keypress'].forEach(function (k) { hop.addEventListener(k, function (z) { z.stopPropagation(); }, { passive: true }); });
    hop.addEventListener('click', function (z) { z.stopPropagation(); if (z.target.id === 'stDong') dong(); });
    ctrl = H.gan(hop.querySelector('#stGoc'), { gv: gv, thu: GV() && !gv, lop: !GV() && !/[?&]nha=1/.test(W.location.search), ds: function () { return ds; }, toi: n.ma || 'z', doc: doc, gui: gui, nho: GV() ? null : n.v, daNop: !!n.nop && !GV(), luu: function (v) { if (GV()) return; var o = nho(e); o.v = v; luu(e, o); } });
    tai(); nhip = setInterval(function () { var s = the && the.closest('section'); if (!the || (s && !s.classList.contains('on') && W.getComputedStyle(s).display === 'none')) return dong(); tai(); }, 6000);
  }
  function dong(tuLui) {
    clearInterval(nhip); tai.xong = ++lanTai; if (!hop) return; if (ctrl && ctrl.dong) ctrl.dong(); hop.remove(); hop = null; ctrl = null; try { if (W.__azDung) W.__azDung(); } catch (e) {} veNut();
    try { if (tuLui !== true && W.history.state && W.history.state.stHop) W.history.back(); } catch (e) {}
  }
  function veNut() {
    [].forEach.call(D.querySelectorAll('[data-sangtao]'), function (e) {
      var H = hd(e); if (!H || GV()) return; var n = nho(e), c = e.querySelector('.stCuaEm'), b = e.querySelector('.stNut'), co = false; try { co = !!(n.v && H.ok(n.v)); } catch (x) {}
      if (c) c.textContent = co ? H.chu(n.v) : ''; if (b) b.textContent = n.nop && co ? '✓ Shared · See the class' : co ? H.em + ' · not shared yet' : H.em;
    });
  }
  function gan() {
    [].forEach.call(D.querySelectorAll('[data-sthinh]:empty'), function (e) { var H = (W.__sangTaoKho || {})[e.getAttribute('data-sthinh')]; if (H && H.hinh) e.innerHTML = H.hinh(); });   /* hình minh hoạ đứng trên slide */
    [].forEach.call(D.querySelectorAll('[data-sangtao]'), function (e) {
      var H = hd(e); if (!H || e.querySelector('.stNut')) return; css(); var h = D.createElement('div');
      h.innerHTML = GV() ? '<button type="button" class="stNut" data-st="lop">' + H.gv + '<span class="stDem"></span></button><button type="button" class="stNut phu" data-st="toi">' + H.thu + '</button>' : '<button type="button" class="stNut" data-st="toi">' + H.em + '</button><div class="stCuaEm"></div>';
      e.appendChild(h); e.classList.add('stCo'); veNut();
    });
  }
  D.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('.stNut') : null; if (!b) return; e.preventDefault(); e.stopPropagation(); mo(b.closest('[data-sangtao]'), b.getAttribute('data-st')); }, true);
  W.addEventListener('popstate', function () { if (hop) dong(true); }); W.addEventListener('resize', co);
  W.addEventListener('keydown', function (e) {
    if (!hop) return; var go = e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if (e.key === 'Escape') { dong(); e.preventDefault(); e.stopImmediatePropagation(); } else if (!go && (/^(Arrow|Page|Home|End)/.test(e.key) || (e.key === ' ' && !(e.target && e.target.tagName === 'BUTTON')))) e.stopImmediatePropagation();
  }, true);
  W.__sangTao = { mo: mo, dong: dong, loc: loc, dangMo: function () { return !!hop; } };
  gan(); setInterval(gan, 1000);
})(document, window);
