/* ==VA-TINLUA-24-12== TIN NHẮN LẠ: chạm chỗ nguy hiểm, chọn nên làm gì, thành một lời khuyên trọn ba câu — A2 RW Ch2 L4 slide «Your ideas · keep your account safe» (BẢN THỬ, chờ thầy duyệt).
   Bài đọc của buổi ấy: Nam bấm link lạ, gõ mật khẩu, hôm sau mất tài khoản. Em giúp Nam xem ba tin mới. Khung câu đúng khung slide: This message isn’t safe because … Don’t … You can …
   Chọn việc nguy hiểm → thấy ngay chuyện «hôm sau». Không có ô gõ mật khẩu, không có đường link thật. Hình tự vẽ bằng SVG. Không chấm điểm. */
(function (D, W) {
  if (W.__tinLua) return;
  var TIN = {
    game: { so: 1, ten: 'A game', tu: 'Game Support', hinh: '🎮', mau: '#4b6bd6', cau: ['Your account is locked.', 'Tap here now!', 'Thank you for playing.'], nguy: 1, vi: 'it has a strange link', dung: 'tap the link',
      lam: [['Tap the link', 'Nam can’t log in. All his items are gone.'], ['Open the game yourself', 0], ['Tell a parent', 0]], cam: 'My account is fine!' },
    qua: { so: 2, ten: 'A prize', tu: 'Unknown number', hinh: '🎁', mau: '#d0407c', cau: ['Hello!', 'You won a phone!', 'Send your password today.'], nguy: 2, vi: 'it asks for your password', dung: 'send your password',
      lam: [['Delete the message', 0], ['Send your password', 'Someone is using Nam’s account.'], ['Tell a parent', 0]], cam: 'I won’t send it!' },
    hoho: { so: 3, ten: 'A cousin?', tu: 'New number', hinh: '👤', mau: '#0f8f7c', cau: ['Please send me money today.', 'I lost my phone.', 'It’s me, your cousin.'], nguy: 0, vi: 'it asks for money', dung: 'send any money',
      lam: [['Call your cousin’s old number', 0], ['Ask your parents first', 0], ['Send some money', 'The money is gone. It wasn’t Nam’s cousin.']], cam: 'My cousin didn’t write it!' }
  };
  var MAU = ['#c2372a', '#b06a00', '#0a6153'], DEM = ['#ffe3dd', '#ffefcf', '#d9f7f0'];
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').split('"').join('&quot;'); }
  function thap(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  /* ba câu của lời khuyên */
  function phan(v) { var k = TIN[v.tin]; return [v.thay ? 'This message isn’t safe because ' + k.vi + '.' : '', v.thay ? 'Don’t ' + k.dung + '.' : '', v.lam != null && !k.lam[v.lam][1] ? 'You can ' + thap(k.lam[v.lam][0]) + '.' : '']; }
  function net(d, m, w) { return '<path d="' + d + '" fill="none" stroke="' + m + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* Nam: vui 1 · thường 0 · lo -1 */
  function nam(vui) {
    return '<svg viewBox="-44 -40 88 88" aria-hidden="true"><circle r="44" cy="4" fill="#cfe9f3"/><path d="M-32 48Q-30 24 0 24T32 48Z" fill="#e08a2c"/><rect x="-6" y="15" width="12" height="14" fill="#efb88c"/><circle r="23" fill="#ffd2a6"/><path d="M-24-2C-28-32 28-32 24-2C18-13 13-14 7-13C-4-11-15-14-24-2Z" fill="#23211f"/>'
      + (vui < 0 ? net('M-14-4L-5-8M14-4L5-8', '#23211f', 2.4) : '') + '<circle cx="-8.500" cy="2" r="2.800" fill="#2a1a12"/><circle cx="8.500" cy="2" r="2.800" fill="#2a1a12"/>' + (vui > 0 ? '<path d="M-10 9Q0 21 10 9Z" fill="#b5382c"/>' : net(vui < 0 ? 'M-8 15Q0 7 8 15' : 'M-6 12H6', '#8a3a22', 2.800)) + '<circle cx="-14" cy="9" r="3.600" fill="#ff9d86" opacity=".6"/><circle cx="14" cy="9" r="3.600" fill="#ff9d86" opacity=".6"/></svg>';
  }
  function khien() { return '<svg viewBox="-50 -56 100 116" aria-hidden="true"><path d="M0-52L42-36V-2C42 28 22 46 0 56C-22 46-42 28-42-2V-36Z" fill="#12a08a"/><path d="M0-52L42-36V-2C42 28 22 46 0 56Z" fill="#0d8674"/>' + net('M-18 2L-4 17L22-15', '#fff', 10) + '</svg>'; }
  function khoa() { return '<svg viewBox="-50 -56 100 116" aria-hidden="true">' + net('M-20-8V-24A20 20 0 0 1 20-24V-8', '#8b93a5', 10) + '<rect x="-34" y="-10" width="68" height="56" rx="9" fill="#e2574c"/><circle cy="12" r="8" fill="#fff"/>' + net('M0 14V28', '#fff', 6) + '</svg>'; }
  W.__tinLua = { TIN: TIN, MAU: MAU, DEM: DEM, esc: esc, phan: phan, nam: nam, khien: khien, khoa: khoa };
})(document, window);
/* ==VA-TINLUAKHUNG-24-12== khung bấm của «tin nhắn lạ»: trang em (mở một tin → chạm chỗ nguy hiểm → chọn nên làm gì → gửi: bốn lần chạm) và màn thầy (bảng lời khuyên của lớp → mở từng lời).
   P.gan(goc, { gv, thu, lop, ds: () => [{ id, ten, v }], gui: (v, xong), toi, doc: (chữ, nút, xong), nho, daNop, luu }) · cùng khuôn với maybay_khung.js */
(function (D, W) {
  var P = W.__tinLua; if (!P || P.gan) return;
  var esc = P.esc, HOI = ['', 'Tap the dangerous part.', 'What can Nam do?', 'Say it. Then send it.'];
  function css() {
    if (D.getElementById('tlCss')) return;
    var s = D.createElement('style'); s.id = 'tlCss';
    s.textContent = [
      '.tlHop{position:relative;height:100%;overflow:auto;-webkit-overflow-scrolling:touch;background:#f3f1ec;color:#17323d;font:500 17px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}.tlHop *{box-sizing:border-box}.tlHop button{font-family:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.tlHop.vua>div{max-width:560px;margin-left:auto;margin-right:auto}',
      '.tlDau{display:flex;gap:8px;padding:10px 12px 8px;align-items:center}.tlTab{flex:1;height:44px;border:0;border-radius:12px;background:#e2ded3;font-size:16px;font-weight:800}.tlTab.on{background:#17697f;color:#fff}.tlTab[disabled]{opacity:.45;cursor:default}',
      /* Nam và lời Nam nói */
      '.tlNam{display:flex;gap:10px;align-items:center;margin:2px 12px 10px}.tlNam svg{flex:none;width:58px;height:58px}.tlNam div{padding:9px 14px 10px;border-radius:16px 16px 16px 4px;background:#fff;box-shadow:0 2px 7px rgba(40,50,60,.12);font-size:18px;font-weight:700;line-height:1.3}',
      /* chiếc điện thoại mang tin nhắn */
      '.tlMay{position:relative;margin:0 12px;padding:12px 12px 14px;border-radius:26px;background:#20242e;box-shadow:0 8px 22px rgba(30,30,50,.25)}.tlMay>div{padding:12px 12px 14px;border-radius:17px;background:#eef2f7}.tlTu{display:flex;gap:10px;align-items:center;margin-bottom:10px;font-size:16px;font-weight:800}.tlTu i{flex:none;width:36px;height:36px;border-radius:50%;color:#fff;font:400 20px/36px system-ui,sans-serif;text-align:center}.tlTu small{margin-left:auto;font-size:13.5px;font-weight:600;color:#6a7480}',
      '.tlDoan{display:flex;flex-direction:column;align-items:flex-start;gap:8px}.tlDoan button,.tlDoan span{display:block;width:fit-content;max-width:100%;min-height:46px;padding:10px 15px;border:2px solid transparent;border-radius:16px 16px 16px 5px;background:#fff;font-size:18.5px;font-weight:700;line-height:1.3;text-align:left;box-shadow:0 1px 4px rgba(40,50,70,.16)}.tlDoan button:active{transform:scale(.98)}.tlDoan .duoc{border-color:#9fd8c9;color:#4d7a70;box-shadow:none}.tlDoan .nguy{border-color:#e2574c;background:#ffe3dd;color:#a3271a;animation:tlRung .4s}.tlDoan em{margin-left:8px;font-style:normal;font-size:15px}',
      '.tlSau{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 4px;text-align:center;font-size:19px;font-weight:700;line-height:1.35;animation:tlLen .35s ease-out}.tlSau svg{width:74px;height:86px}.tlSau small{font-size:15px;font-weight:800;letter-spacing:.04em;color:#8a4a3f}.tlSau.tot small{color:#0a6153}',
      '.tlThu{margin:12px 12px 0;padding:11px 14px;border-radius:14px;background:#fff;box-shadow:0 2px 9px rgba(40,50,60,.12);font-size:19px;font-weight:600;line-height:1.55}.tlThu span{padding:2px 6px;border-radius:7px;-webkit-box-decoration-break:clone;box-decoration-break:clone}',
      '.tlHoi{display:flex;align-items:center;gap:9px;margin:13px 14px 9px;font-size:21px;font-weight:800;line-height:1.25}.tlHoi i{flex:none;width:30px;height:30px;border-radius:50%;color:#fff;font:800 17px/30px system-ui,sans-serif;text-align:center}.tlHoi span{flex:1}.tlHoi button{flex:none;height:44px;padding:0 12px;border:0;border-radius:10px;background:transparent;color:#17697f;font-size:16px;font-weight:700}.tlDs{display:grid;grid-template-columns:minmax(0,1fr);gap:9px;padding:0 12px 14px}.tlCau{display:block;width:100%;min-height:52px;padding:10px 15px;border:2px solid transparent;border-radius:14px;background:#fff;box-shadow:0 2px 7px rgba(40,50,60,.12);font-size:18px;font-weight:700;line-height:1.3;text-align:left}.tlCau:active{transform:scale(.985)}',
      '.tlHang{display:flex;gap:9px;margin:12px 12px 0}.tlNut{flex:1;min-height:52px;padding:8px 12px;border:2px solid #17697f;border-radius:99px;background:transparent;font-size:17px;font-weight:800}.tlNut.chinh{border:0;background:#e2574c;color:#fff;font-size:19px}.tlNut.xanh{border:0;background:#17697f;color:#fff}.tlNut[disabled]{opacity:.45;cursor:default}.tlBao{min-height:1.4em;margin:12px 14px 14px;text-align:center;font-weight:800;color:#17697f}',
      /* bảng lời khuyên của lớp */
      '.tlTuong{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:4px 12px 16px}.tlThe{padding:14px 8px 12px;border:0;border-radius:18px;background:#fff;box-shadow:0 3px 10px rgba(40,50,60,.14);text-align:center;font-size:16px;font-weight:800}.tlThe svg{display:block;width:62px;height:72px;margin:0 auto 6px}.tlThe.toi{box-shadow:inset 0 0 0 3px #17697f,0 3px 10px rgba(40,50,60,.14)}',
      /* màn ngang: hai cột, một màn là đủ */
      '.tlHop.rong{display:flex;flex-direction:column;padding:0 max(24px,calc(50% - 590px)) 14px}.rong .tlDau{padding-left:0}.rong .tlTab{flex:none;padding:0 26px;font-size:18px}.tlHop.rong>.tlHai{margin:auto 0}.tlHop.rong>.tlHoi1{margin:auto 0 0;font-size:34px}.tlHop.rong>.tlBa{margin:0 0 auto}.rong .tlBa{padding:22px 0 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.rong .tlBa .tlCau{padding:26px 20px;text-align:center;font-size:25px}.rong .tlBa .tlCau .tlBieu{display:block;margin:0 auto 12px;width:84px;height:84px;font-size:44px;line-height:84px}.rong .tlBa small{font-size:18px}',
      '.rong .tlHai{display:grid;grid-template-columns:44fr 56fr;gap:30px;align-items:start}.rong .tlNam{margin:0 0 12px}.rong .tlNam svg{width:74px;height:74px}.rong .tlNam div{font-size:22px}.rong .tlMay{margin:0}.rong .tlDoan button,.rong .tlDoan span{font-size:22px;min-height:54px}.rong .tlThu,.rong .tlHang{margin-left:0;margin-right:0}.rong .tlThu:first-child{margin-top:0}.rong .tlThu{font-size:24px;padding:14px 18px}.rong .tlHoi{margin:16px 2px 12px;font-size:27px}.rong .tlHoi:first-child{margin-top:4px}.rong .tlHoi i{width:38px;height:38px;font-size:21px;line-height:38px}.rong .tlHoi button{font-size:18px}.rong .tlDs{padding:0 0 10px;gap:11px}.rong .tlCau{font-size:22px;min-height:62px}.rong .tlNut{min-height:58px;font-size:20px}.rong .tlBao{font-size:20px}.rong .tlTuong{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;padding:8px 0}',
      /* màn thầy */
      '.tlHop.gv{display:flex;flex-direction:column;font-size:22px}.gv .tlDau{flex:none;padding:18px 30px 10px}.gv .tlDau h3{flex:1;margin:0;font-size:32px;font-weight:800}.gv .tlDau h3 small{margin-left:14px;font-size:20px;font-weight:600;opacity:.7}.gv .tlTab{flex:none;height:46px;padding:0 20px;font-size:18px}.gv .tlTuong{grid-template-columns:repeat(6,minmax(0,1fr));gap:18px;padding:10px 30px}.gv .tlThe{padding:18px 8px 16px;font-size:21px}.gv .tlThe svg{width:84px;height:98px}.gv>.tlLa{margin:auto 0}.gv .tlLa{padding:0 30px}.gv .tlThu{margin:0;padding:22px 26px;font-size:34px;line-height:1.6;border-radius:18px}.gv .tlViec{margin:18px 0 14px;font-size:28px;font-weight:800}.gv .tlBaMay{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.gv .tlMay{margin:0;padding:8px;border-radius:22px;transition:opacity .3s}.gv .tlMay.mo{opacity:.28}.gv .tlMay.trung{box-shadow:0 0 0 6px #ffb53d}.gv .tlTu{font-size:19px}.gv .tlTu b{margin-left:auto;width:38px;height:38px;border-radius:50%;background:#20242e;color:#fff;font-size:22px;line-height:38px;text-align:center}.gv .tlDoan span{font-size:19px;min-height:0;padding:8px 13px}.gv .tlHang{margin:16px 0 0;justify-content:center}.gv .tlNut{flex:0 1 330px;min-height:56px;font-size:20px}',
      '.tlHinh{display:grid;grid-template-columns:1fr;gap:12px;color:#17323d;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.tlHinh .tlMay{margin:0;padding:8px;border-radius:20px}.tlHinh .tlMay>div{padding:9px 12px 11px;border-radius:13px}.tlHinh .tlTu{margin-bottom:7px;font-size:20px}.tlHinh .tlTu b{margin-left:auto;width:36px;height:36px;border-radius:50%;background:#ffcf74;color:#2a1306;font-size:22px;line-height:36px;text-align:center}.tlHinh .tlDoan{flex-direction:row;flex-wrap:wrap;gap:7px}.tlHinh .tlDoan span{min-height:0;padding:6px 12px;font-size:21px}',
      '@keyframes tlLen{from{transform:translateY(10px);opacity:0}}@keyframes tlRung{25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}@media (prefers-reduced-motion:reduce){.tlSau,.tlDoan .nguy{animation:none}}'
    ].join('');
    (D.head || D.documentElement).appendChild(s);
  }
  function may(k, ruot, lop) { return '<div class="tlMay' + (lop || '') + '"><div>' + '<div class="tlTu"><i style="background:' + k.mau + '">' + k.hinh + '</i>' + esc(k.tu) + (lop == null ? '<small>now</small>' : '<b>' + k.so + '</b>') + '</div>' + ruot + '</div></div>'; }
  P.gan = function (goc, c) {
    css();
    var gv = !!c.gv, v = { tin: '', thay: 0, lam: null }, b = 0, thu = {}, kq = '', nhipCv = 0, tab = gv ? 'lop' : 'toi', xem = null, gui = '', bao = '', lo = false;
    if (c.nho && P.TIN[c.nho.tin] && c.nho.thay && c.nho.lam != null && P.TIN[c.nho.tin].lam[c.nho.lam] && !P.TIN[c.nho.tin].lam[c.nho.lam][1]) { v = { tin: c.nho.tin, thay: 1, lam: c.nho.lam }; b = 3; if (c.daNop) { gui = dau(); kq = 'tiep'; } }
    function dau() { return JSON.stringify([v.tin, v.lam]); }
    function rong() { return !gv && goc.clientWidth >= 700 && goc.clientWidth > goc.clientHeight; }
    function thuHtml(w) { return '<div class="tlThu">' + P.phan(w).map(function (t, i) { return t ? '<span style="background:' + P.DEM[i] + ';color:' + P.MAU[i] + '">' + esc(t) + '</span>' : ''; }).join(' ') + '</div>'; }
    function dauTrang() {
      var n = c.ds().length;
      if (gv) return '<div class="tlDau"><h3>🛡️ ' + (xem ? esc(xem.ten) + '’s advice' : 'Our safety wall<small>' + n + (n === 1 ? ' message' : ' messages') + '</small>') + '</h3>' + (xem ? '<button type="button" class="tlTab" data-v="tuong">All</button><button type="button" class="tlTab on" data-v="ke">Next ▸</button>' : '') + '</div>';
      return '<div class="tlDau"><button type="button" class="tlTab' + (tab === 'toi' ? ' on' : '') + '" data-v="toi">🛡️ My advice</button><button type="button" class="tlTab' + (tab === 'lop' ? ' on' : '') + '" data-v="lop"' + (gui ? '' : ' disabled') + '>👀 Class' + (gui && n ? ' (' + n + ')' : '') + '</button></div>';
    }
    function tuong() { return '<div class="tlTuong">' + c.ds().map(function (x) { return '<button type="button" class="tlThe' + (x.id === c.toi ? ' toi' : '') + '" data-xem="' + esc(x.id) + '">' + P.khien() + esc(x.ten) + '</button>'; }).join('') + '</div>'; }
    function doan(k, kieu) { return '<div class="tlDoan">' + k.cau.map(function (t, i) { return kieu === 'bam' ? '<button type="button" data-d="' + i + '" class="' + (thu[i] ? 'duoc' : '') + '"' + (thu[i] ? ' disabled' : '') + '>' + esc(t) + (thu[i] ? '<em>OK</em>' : '') + '</button>' : '<span class="' + (kieu !== 'tron' && i === k.nguy ? 'nguy' : '') + '">' + esc(t) + '</span>'; }).join('') + '</div>'; }
    /* màn thầy: em đọc lời khuyên, cả lớp đoán tin nào */
    function la(x) {
      var k = P.TIN[x.v.tin], K = Object.keys(P.TIN);
      if (!gv) return '<div class="tlHai"><div>' + may(k, doan(k, 'xem')) + '</div><div>' + thuHtml(x.v) + '<div class="tlHang"><button type="button" class="tlNut" data-v="doc">🔊 Listen</button></div></div></div>';
      return '<div class="tlLa">' + thuHtml(x.v) + '<div class="tlViec">👂 Which message is it? Tap 1, 2 or 3. <b class="tlDem"></b></div><div class="tlBaMay">' + K.map(function (i) { return may(P.TIN[i], doan(P.TIN[i], lo && i === x.v.tin ? 'xem' : 'tron'), lo ? (i === x.v.tin ? ' trung' : ' mo') : ''); }).join('') + '</div><div class="tlHang"><button type="button" class="tlNut" data-v="doc">🔊 Listen</button><button type="button" class="tlNut xanh" data-v="lo"' + (lo ? ' disabled' : '') + '>Show the message</button></div></div>';
    }
    /* ==VA-X2N8-30-12== câu 👂 của slide nằm dưới bức tường nên thầy không bấm tới: mở một tấm khiên là hỏi lượt mới, «Show the message» là hiện số bạn, rời tường là đóng. Máy em đã gửi bài thì màn giúp Nam tự đóng để em thấy câu hỏi. */
    function kh() { return D.querySelector('section.slide.on [data-tt-truoc] [data-chonvong]'); }
    function bamKh(q) { var g = kh(), n = g && g.querySelector(q); if (n) n.click(); }
    function dongKh() { var g = kh(); return !g || g.classList.contains('cvDong'); }
    function hoiLop() { if (!gv || !kh()) return; bamKh('[data-cvvong]'); if (dongKh()) bamKh('[data-cvgap]'); }
    function thoiHoi() { if (gv && !dongKh()) bamKh('[data-cvgap]'); }
    function demKh() { var g = kh(), o = goc.querySelector('.tlDem'); if (!g || !o) return; var t = (g.querySelector('[data-cvdem]') || {}).textContent || ''; if (lo) t = [].map.call(g.querySelectorAll('.cvO'), function (x) { return x.getAttribute('data-v') + ' ' + (x.querySelector('.cvSo') || {}).textContent; }).join(' · '); if (o.textContent !== t) o.textContent = t; }
    function doiEm() { var g = kh(); if (c.lop && gui && gui === dau() && g && g.style.display !== 'none') { W.__sangTao.dong(); setTimeout(function () { g.scrollIntoView({ block: 'center' }); }, 250); } }
    nhipCv = setInterval(gv ? demKh : doiEm, 400);
    function hoi() { return '<div class="tlHoi">' + (b < 3 ? '<i style="background:' + (b === 1 ? '#c2372a' : '#0f8f7c') + '">' + b + '</i>' : '') + '<span>' + HOI[b] + '</span><button type="button" data-v="lui">‹ Back</button></div>'; }
    function namNoi(vui, t) { return '<div class="tlNam">' + P.nam(vui) + '<div>' + esc(t) + '</div></div>'; }
    function ve() {
      if (c.luu && !gv) c.luu(v);
      var h = dauTrang(), k = P.TIN[v.tin];
      if (xem) h += la(xem);
      else if (tab === 'lop') h += tuong();
      else if (b === 0) h += '<div class="tlHoi tlHoi1"><span>Open a message. Help Nam stay safe.</span></div><div class="tlDs tlBa">' + Object.keys(P.TIN).map(function (i) { var x = P.TIN[i]; return '<button type="button" class="tlCau" data-t="' + i + '"><span class="tlBieu" style="display:inline-block;vertical-align:middle;margin-right:12px;width:48px;height:48px;border-radius:50%;background:' + x.mau + ';font-size:26px;line-height:48px;text-align:center">' + x.hinh + '</span>' + esc(x.ten) + '</button>'; }).join('') + '</div>';
      else {
        var t = kq === 'hong' ? '<div class="tlSau">' + P.khoa() + '<small>THE NEXT DAY</small>' + esc(k.lam[v.lam][1]) + '</div>' : kq === 'tiep' ? '<div class="tlSau tot">' + P.khien() + '<small>SAFE</small>' + esc(k.cam) + '</div>' : doan(k, b === 1 ? 'bam' : 'xem');
        h += '<div class="tlHai"><div>' + namNoi(kq === 'hong' ? -1 : kq === 'tiep' ? 1 : 0, kq === 'hong' ? 'Oh no!' : kq === 'tiep' ? 'Thank you!' : 'Is this message safe?') + may(k, t) + '</div><div>' + (v.thay ? thuHtml(kq === 'hong' ? { tin: v.tin, thay: 1, lam: null } : v) : '');
        if (kq === 'hong') h += '<div class="tlHang"><button type="button" class="tlNut chinh" data-v="thulai">↺ Try again</button></div>';
        else if (kq === 'tiep') h += '<div class="tlBao">' + (bao || (c.thu ? 'Nam is safe.' : gui === dau() ? (c.lop ? '✓ Sent. Now look at your teacher’s screen.' : '✓ Sent to your class.') : '⏳ …')) + '</div><div class="tlHang">' + (c.lop && gui === dau() ? '' : c.thu ? '<button type="button" class="tlNut" data-v="lai">↺ Try again</button>' : gui === dau() ? '<button type="button" class="tlNut" data-v="lop">👀 See the class</button>' : '<button type="button" class="tlNut chinh" data-v="gui">📤 Send again</button>') + '</div>';
        else if (b === 3) h += hoi() + '<div class="tlHang" style="margin-top:4px"><button type="button" class="tlNut" data-v="doc">🔊 Listen</button><button type="button" class="tlNut chinh" data-v="xong">🛡️ Send it!</button></div>';
        else h += hoi() + (b === 2 ? '<div class="tlDs">' + k.lam.map(function (x, i) { return '<button type="button" class="tlCau" data-l="' + i + '">' + esc(x[0]) + '.</button>'; }).join('') + '</div>' : '');
        h += '</div></div>';
      }
      var to = rong() ? Math.max(1, Math.min(1.6, goc.clientWidth / 1240, goc.clientHeight / 560)) : 1;
      goc.innerHTML = '<div class="tlHop' + (gv ? ' gv' : rong() ? ' rong' : goc.clientWidth >= 600 ? ' vua' : '') + '"' + (to > 1 ? ' style="zoom:' + to.toFixed(3) + '"' : '') + '>' + h + '</div>';
    }
    function cuon() { var h = goc.querySelector('.tlHop'); if (h) h.scrollTop = 0; }
    function chiaSe() { c.gui(JSON.parse(JSON.stringify(v)), function (loi) { if (loi) { gui = ''; bao = loi; } else { gui = dau(); bao = ''; } ve(); }); }
    goc.addEventListener('click', function (e) {
      var n = e.target.closest && e.target.closest('button'); if (!n || n.disabled || !goc.contains(n)) return; var k, i;
      if (n.hasAttribute('data-xem')) { k = n.getAttribute('data-xem'); xem = c.ds().filter(function (x) { return x.id === k; })[0]; lo = false; ve(); cuon(); hoiLop(); return; }
      if (n.hasAttribute('data-t')) { v = { tin: n.getAttribute('data-t'), thay: 0, lam: null }; thu = {}; b = 1; kq = ''; bao = ''; ve(); cuon(); return; }
      if (n.hasAttribute('data-d')) { i = +n.getAttribute('data-d'); if (i === P.TIN[v.tin].nguy) { v.thay = 1; b = 2; } else thu[i] = 1; ve(); return; }
      if (n.hasAttribute('data-l')) { v.lam = +n.getAttribute('data-l'); if (P.TIN[v.tin].lam[v.lam][1]) kq = 'hong'; else b = 3; ve(); cuon(); return; }
      switch (n.getAttribute('data-v')) {
        case 'toi': case 'lop': xem = null; tab = n.getAttribute('data-v'); if (tab === 'toi' && kq === 'tiep') { b = 0; kq = ''; } break;
        case 'tuong': xem = null; thoiHoi(); break;
        case 'ke': var L = c.ds(), dang = xem.id; xem = L[(L.map(function (x) { return x.id; }).indexOf(dang) + 1) % L.length]; lo = false; hoiLop(); break;
        case 'lo': lo = true; bamKh('[data-cvmo]'); break;
        case 'lui': b--; kq = ''; if (b < 2) { v.thay = 0; thu = {}; } v.lam = null; break;
        case 'thulai': v.lam = null; b = 2; kq = ''; break;
        case 'lai': b = 0; kq = ''; break;
        case 'doc': c.doc(P.phan(xem ? xem.v : v).join(' '), n, function () {}); return;
        case 'xong': kq = 'tiep'; bao = ''; if (!c.thu) gui = dau(); ve(); cuon(); if (!c.thu) chiaSe(); return;
        case 'gui': bao = '⏳ …'; ve(); chiaSe(); return;
        default: return;
      }
      ve(); cuon();
    });
    var cu = rong(), doi = function () { if (rong() !== cu) { cu = rong(); ve(); } }; W.addEventListener('resize', doi);
    ve();
    return { ve: ve, dong: function () { clearInterval(nhipCv); thoiHoi(); W.removeEventListener('resize', doi); }, moi: function () { if (!xem && tab === 'lop') ve(); }, mo: function (id, l) { xem = c.ds().filter(function (x) { return x.id === id; })[0]; lo = !!l; ve(); } };
  };
  W.__sangTaoKho = W.__sangTaoKho || {};
  W.__sangTaoKho.tinlua = { gan: P.gan, hinh: function () { css(); return '<div class="tlHinh">' + Object.keys(P.TIN).map(function (i) { var k = P.TIN[i]; return may(k, '<div class="tlDoan">' + k.cau.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>', ''); }).join('') + '</div>'; }, em: '🛡️ Help Nam', gv: '👀 Our safety wall', thu: '🛡️ Try it', nen: '#f3f1ec', chu: function (v) { return P.phan(v).join(' '); }, ok: function (v) { var k = P.TIN[v.tin]; return !!(k && v.thay && v.lam != null && k.lam[v.lam] && !k.lam[v.lam][1]); } };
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
