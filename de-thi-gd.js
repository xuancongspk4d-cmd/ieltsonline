/* ==VA-DETHIGD-07-10== Giao diện trang Đề ôn theo kì (de-thi.html) — CHỈ trình bày, không đổi câu hỏi, đáp án hay cách chấm.
   Nạp sau script chính của de-thi.html (thẻ <script src="de-thi-gd.js"> do de_thi_ky.trang() chèn). Script chính dựng đề vào #de;
   file này chờ đề dựng xong rồi:
   ① gọn phần đầu (hàng nút lớp / kì / đề cuộn ngang) · ② tách lời dặn «— chọn…» và gợi ý tiếng Việt khỏi câu tiếng Anh, xuống dòng nhỏ
   ③ phương án ngắn xếp 2 cột cả trên điện thoại · ④ nút «📖 Xem lại bài đọc» ở từng câu đọc hiểu (mở đoạn văn dưới đáy màn)
   ⑤ phần Viết: không để chữ hoa đầu câu lộ từ đứng đầu · ⑥ tự lưu bài trên máy (tải lại trang không mất)
   ⑦ nộp khi còn câu bỏ trống thì nhắc ngay trên trang (không hộp thoại) · ⑧ sau khi nộp: khoá chọn, điểm từng phần,
   «Chỉ xem câu sai», «Làm lại đề», bỏ bước lời giải chung chung. */
(function () {
  'use strict';
  var w = document.getElementById('de');
  if (!w || window.__dethiGD) return;
  window.__dethiGD = 1;
  var Q = location.search || '';
  var lop = (/[?&]lop=([0-9]{1,2})/.exec(Q) || [])[1] || '';
  var ky = (/[?&]ky=(gk1|ck1|gk2|ck2)/.exec(Q) || [])[1] || 'gk1';
  var de = /[?&]de=2(?:&|$)/.test(Q) ? 2 : 1;
  var KEY = 'dethi.bai.' + lop + '.' + ky + '.' + de;

  var css = [
    '.nav{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;padding:2px 0 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.nav::-webkit-scrollbar{display:none}',
    '.nav a{flex:0 0 auto;margin:0;padding:6px 14px;font-size:15px}',
    '.u{font-size:14px}',
    '.goiy{display:block;margin-top:4px;font-size:15px;font-weight:400;color:#aac0b4;font-style:italic}',
    '@media(min-width:361px) and (max-width:520px){#de .pa.ngan{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}',   /* ==VA-DETHIGD3-09-10== ≤360px: một cột */
    '#de .pa{grid-template-columns:minmax(0,1fr)}@media(min-width:521px){#de .pa{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}#de .pa label{min-width:0;overflow-wrap:anywhere}#de .pa label > b{flex:0 0 auto;white-space:nowrap;overflow-wrap:normal}/* VA-XEMDOC10-11-10 · «A.» không bị bẻ đôi */#de .c,#de .doan{overflow-wrap:anywhere}',
    '.xemdoc{float:right;margin:-2px 0 4px 8px;font:inherit;font-size:13px;padding:4px 10px;border-radius:14px;border:1px solid #7ef0a5;background:transparent;color:#7ef0a5;cursor:pointer}',
    '#gdDoc{position:fixed;left:0;right:0;bottom:0;max-height:62vh;overflow:auto;z-index:30;background:#1f3329;border-top:2px solid #ecd386;',
    'border-radius:16px 16px 0 0;padding:12px 16px 18px;box-shadow:0 -10px 30px rgba(0,0,0,.5);display:none}',
    '#gdDoc.mo{display:block}#gdDoc .dau{display:flex;justify-content:space-between;align-items:center;gap:8px;position:sticky;top:-12px;',
    'background:#1f3329;padding:6px 0 8px;color:#ecd386;font-weight:700;font-size:15px}',
    '#gdDoc .dau button{white-space:nowrap;flex:0 0 auto;font:inherit;font-size:14px;padding:5px 12px;border-radius:14px;border:0;background:#ecd386;color:#14211c;cursor:pointer}',
    '#gdDoc .nd{white-space:pre-wrap;line-height:1.7;max-width:760px;margin:0 auto}',
    '.gdNhac{margin-top:12px;padding:12px 14px;border-radius:12px;border:2px solid #f5b971;background:#2b2a1d;line-height:1.6}',
    '.gdNhac button,.gdNut button{font:inherit;font-weight:700;margin:8px 8px 0 0;padding:8px 16px;border-radius:20px;border:2px solid #ecd386;background:transparent;color:#ecd386;cursor:pointer}',
    '.gdNhac button.chinh,.gdNut button.chinh{background:#ecd386;color:#14211c}',
    '.gdPhan{display:grid;grid-template-columns:1fr auto;gap:4px 14px;margin:8px 0 4px;padding:10px 14px;border-radius:12px;background:#1f3329;color:#f5f0e1;font-size:15px}',
    '.gdPhan b{color:#7ef0a5}',
    '#de.chisai .c.xong.gdDung{display:none}',
    '.gdKhoa .pa label{cursor:default}',
    /* ==VA-DETHIGD2-09-10== ChatGPT soi trình bày 09/10 — đợt nhỏ (thầy chọn): đầu trang gọn · lời giải gập · điểm trung tính · ô đã chọn nổi */
    '#de:not(.gdKhoa) .pa label:has(input:checked){border-color:#ecd386;background:#2f4a3c}',
    '#de:not(.gdKhoa) .c>.u{display:none}',
    '#kq{color:#f5f0e1}#kq small{display:block;font-size:16px;font-weight:600;color:#aac0b4;margin-top:4px}',
    '.gi{font-size:16px}.gi details{margin-top:6px}.gi summary{cursor:pointer;color:#7ef0a5;font-weight:600}',
    '#de:not(.gdKhoa) .vt .kq{border-color:#6f9c86}#de .vt .kq:empty::before{content:"Câu của em sẽ hiện ở đây";color:#8aa598;font-size:14px}',
    '#de .vt .tu button{min-width:44px;min-height:44px}#de .vt .tu button[disabled]{opacity:.45}',
    '#de.gdKhoa .nghe.xong .thoai:not(.mo){display:none}.xemthoai{font:inherit;font-size:14px;margin:6px 0;padding:5px 12px;border-radius:14px;border:1px solid #7ef0a5;background:transparent;color:#7ef0a5;cursor:pointer}',
    '.xemdoc,.xemthoai,#gdDoc .dau button{min-height:44px}#gio{background:#14211c}',
    'body.gdGon .nav{display:none}.gdDoi{font:inherit;font-size:14px;margin:0 0 8px;padding:6px 14px;border-radius:16px;border:1px solid #ecd386;background:transparent;color:#ecd386;cursor:pointer}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ① hàng nút: kéo nút đang chọn vào giữa (không cuộn trang) */
  function giuaNut() {
    document.querySelectorAll('.nav').forEach(function (n) {
      var a = n.querySelector('a.on'); if (!a) return;
      n.scrollLeft = Math.max(0, a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2);
    });
  }
  /* chân trang: lớp 10–12 cũng vào ôn được (đúng như bài nhắc Zoom) */
  if (+lop >= 10) {
    var cta = document.querySelector('.cta');
    if (cta) cta.innerHTML = cta.innerHTML.replace('(lớp 6–9)', '(lớp 6–9; lớp 10–12 vào ôn lại cũng được)');
  }

  var luu = { mc: {}, vt: {} }, dangKhoiPhuc = false;
  function ghi() { try { localStorage.setItem(KEY, JSON.stringify(luu)); } catch (e) {} }
  function doc() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }

  var COCHU = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i;
  var DAU_CAU = { the:1, a:1, an:1, my:1, your:1, his:1, her:1, its:1, our:1, their:1, this:1, that:1, these:1, those:1, it:1, he:1,
    she:1, we:1, they:1, you:1, there:1, here:1, what:1, where:1, when:1, why:1, how:1, who:1, which:1, do:1, does:1, did:1, is:1,
    are:1, was:1, were:1, can:1, could:1, will:1, would:1, should:1, must:1, have:1, has:1, had:1, let:1, "let's":1, please:1,
    some:1, many:1, most:1, all:1, every:1, each:1, sometimes:1, usually:1, always:1, often:1, never:1, last:1, next:1,
    yesterday:1, today:1, tomorrow:1, in:1, on:1, at:1, after:1, before:1, if:1, because:1, although:1, people:1, students:1,
    young:1, playing:1, eating:1, doing:1, reading:1, going:1, learning:1, living:1, being:1, not:1, no:1, one:1, two:1, both:1, mum:1, dad:1 };

  function tachGoiY(c) {
    /* phần đề nằm giữa <b class="s"> và .pa */
    var s = c.querySelector('b.s'), pa = c.querySelector('.pa'); if (!s || !pa || c.querySelector('.goiy')) return;
    var span = document.createElement('span'), n = s.nextSibling;
    while (n && n !== pa) { var k = n.nextSibling; span.appendChild(n); n = k; }
    var h = span.innerHTML, chinh = h, goi = '';
    var m = /^([\s\S]*?)\s+—\s+([Cc]họn\b[\s\S]*)$/.exec(h);
    if (m) {
      chinh = m[1];
      var ng = /\(([^()]*)\)\.?\s*$/.exec(m[2]);
      goi = ng ? '(' + ng[1] + ')' : m[2].charAt(0).toUpperCase() + m[2].slice(1);
    } else if (/___/.test(h)) {
      var m2 = /^([\s\S]*?[.?!])\s+—\s+([\s\S]+)$/.exec(h) || /^([\s\S]*?___[\s\S]*?)\s+—\s+([\s\S]+)$/.exec(h);
      if (m2 && COCHU.test(m2[2]) && !COCHU.test(m2[1].replace(/<[^>]+>/g, ''))) { chinh = m2[1]; goi = m2[2]; }
      else {
        var m3 = /^([\s\S]*?)\s*(\([^()]*\))\.?\s*$/.exec(h);
        if (m3 && COCHU.test(m3[2]) && !COCHU.test(m3[1].replace(/<[^>]+>/g, ''))) { chinh = m3[1]; goi = m3[2]; }
      }
    }
    span.innerHTML = ' ' + chinh.trim() + (goi ? '<span class="goiy">' + goi.trim() + '</span>' : '');
    c.insertBefore(span, pa);
  }

  function chuThuong(k) {
    k.querySelectorAll('.tu button, .kq button').forEach(function (b) {
      var t = b.textContent;
      if (t !== 'I' && DAU_CAU[t.toLowerCase()] && t.charAt(0) !== t.charAt(0).toLowerCase()) b.textContent = t.toLowerCase();
    });
  }

  function so(c) { var s = c.querySelector('b.s'); return s ? parseInt(s.textContent, 10) : 0; }
  function chuaTrong() {   /* ==VA-DETHIGD3-09-10== «Chưa làm» sau nộp = trống HẲN (ghép dở tính Sai) */
    var r = 0;
    w.querySelectorAll('.c').forEach(function (c) {
      if (c.classList.contains('vt')) { if (!c.querySelector('.tu button[disabled]')) r++; }
      else if (!c.querySelector('input:checked')) r++;
    });
    return r;
  }
  function chuaLam() {
    var r = [];
    w.querySelectorAll('.c').forEach(function (c) {
      if (c.classList.contains('vt')) { var t = c.querySelectorAll('.tu button').length, d = c.querySelectorAll('.tu button[disabled]').length; if (d < t) r.push(so(c)); }
      else if (!c.querySelector('input:checked')) r.push(so(c));
    });
    return r;
  }

  function khoiDong() {
    if (w.__gd || !w.querySelector('#cham')) return;
    w.__gd = 1;
    giuaNut();
    dauGon();   /* ==VA-DETHIGD2-09-10== */
    var the = Array.prototype.slice.call(w.querySelectorAll('.c'));

    /* ②③ */
    the.forEach(function (c) {
      if (c.classList.contains('vt')) return;
      tachGoiY(c);
      var pa = c.querySelector('.pa'), dai = 0;
      pa.querySelectorAll('label').forEach(function (l) { dai = Math.max(dai, l.textContent.trim().length); });
      if (dai <= 20) pa.classList.add('ngan');
    });

    /* ④ đọc hiểu: gắn nút cho các câu đứng sau một .doan, tới hết phần IV */
    var hop = document.createElement('div'); hop.id = 'gdDoc';
    hop.innerHTML = '<div class="dau"><span></span><button type="button">Đóng ✕</button></div><div class="nd"></div>';
    document.body.appendChild(hop);
    hop.querySelector('button').onclick = function () { hop.classList.remove('mo'); };
    (function (hop) { /* ==VA-KEODOC-11-10== giữ dòng tiêu đề kéo lên/xuống chỉnh cao thấp khung bài đọc (va_keodoc.py) */
      if (hop.__keo) return; hop.__keo = 1;
      var st = document.createElement('style');
      st.textContent = '#gdDoc .dau{position:sticky;top:-12px;z-index:1;background:#1f3329;padding-top:14px;touch-action:none;cursor:ns-resize;user-select:none;-webkit-user-select:none}'
        + '#gdDoc .dau .keo{position:absolute;left:50%;top:3px;width:46px;height:5px;margin-left:-23px;border-radius:3px;background:#ecd386;opacity:.75;pointer-events:none}'
        + '#gdDoc .dau button{cursor:pointer}';
      document.head.appendChild(st);
      var dau = hop.querySelector('.dau'), K = 'gdDoc.cao', y0 = 0, h0 = 0, dang = false;
      var g = document.createElement('span'); g.className = 'keo'; dau.appendChild(g);
      dau.title = 'Giữ và kéo lên / xuống để chỉnh độ cao bài đọc';
      function dat(h) {
        var H = window.innerHeight || 700; h = Math.max(H * 0.2, Math.min(H * 0.9, h));
        hop.style.height = h + 'px'; hop.style.maxHeight = h + 'px'; return h;
      }
      try { var c = +localStorage.getItem(K); if (c) dat(c); } catch (e) {}
      dau.addEventListener('pointerdown', function (e) {
        if (e.target.closest && e.target.closest('button')) return;
        dang = true; y0 = e.clientY; h0 = hop.getBoundingClientRect().height;
        try { if (dau.setPointerCapture && e.pointerId !== undefined) dau.setPointerCapture(e.pointerId); } catch (x) {}
        e.preventDefault();
      });
      function di(e) { if (!dang) return; dat(h0 + (y0 - e.clientY)); e.preventDefault(); }
      function tha() {
        if (!dang) return; dang = false;
        try { localStorage.setItem(K, String(Math.round(parseFloat(hop.style.height) || 0))); } catch (e) {}
      }
      dau.addEventListener('pointermove', di);
      document.addEventListener('pointermove', di, { passive: false });
      document.addEventListener('pointerup', tha); document.addEventListener('pointercancel', tha);
    })(hop);
    var doan = null, ten = '';
    Array.prototype.forEach.call(w.children, function (e) {
      if (e.tagName === 'H2') { doan = null; return; }
      if (e.classList.contains('u') && e.nextElementSibling && e.nextElementSibling.classList.contains('doan')) { ten = e.textContent; return; }
      if (e.classList.contains('doan')) { doan = e; return; }
      if (doan && e.classList.contains('c') && !e.classList.contains('vt')) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'xemdoc'; b.textContent = '📖 Xem lại bài đọc';
        var d = doan, t = ten;
        b.onclick = function () { hop.querySelector('.dau span').textContent = t; hop.querySelector('.nd').textContent = d.textContent; hop.classList.add('mo'); hop.scrollTop = 0; };
        e.insertBefore(b, e.firstChild);
      }
    });

    /* ⑤⑥ phần Viết + tự lưu */
    the.forEach(function (c) { if (c.classList.contains('vt')) chuThuong(c); });
    w.addEventListener('change', function (e) {
      var i = e.target && e.target.name && /^c(\d+)$/.exec(e.target.name); if (!i) return;
      luu.mc[i[1]] = +e.target.value; ghi();
    });
    w.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.vt button'); if (!b) return;
      var k = b.closest('.vt'); if (k.classList.contains('xong')) return;
      if (!dangKhoiPhuc) {
        var i = k.getAttribute('data-v'), a = luu.vt[i] || (luu.vt[i] = []);
        if (b.hasAttribute('data-j')) a.push(+b.getAttribute('data-j')); else a.splice(+b.getAttribute('data-n'), 1);
        ghi();
      }
      chuThuong(k);
    });
    var cu = doc();
    if (cu) {
      Object.keys(cu.mc || {}).forEach(function (i) {
        var r = w.querySelector('input[name="c' + i + '"][value="' + cu.mc[i] + '"]'); if (r) { r.checked = true; luu.mc[i] = cu.mc[i]; }
      });
      dangKhoiPhuc = true;
      Object.keys(cu.vt || {}).forEach(function (i) {
        var k = w.querySelector('.vt[data-v="' + i + '"]'); if (!k) return;
        (cu.vt[i] || []).forEach(function (j) { var b = k.querySelector('.tu button[data-j="' + j + '"]'); if (b && !b.disabled) b.click(); });
        luu.vt[i] = (cu.vt[i] || []).slice();
      });
      dangKhoiPhuc = false;
      var n = Object.keys(luu.mc).length + Object.keys(luu.vt).filter(function (i) { return luu.vt[i].length; }).length;
      if (n) {
        var bao = document.createElement('div'); bao.className = 'gdNhac';
        bao.innerHTML = '💾 Đã mở lại bài em đang làm dở trên máy này (' + n + ' câu). <br><button type="button">Xoá, làm từ đầu</button>';
        bao.querySelector('button').onclick = lamLai;
        var gio = document.getElementById('gio'); gio.parentNode.insertBefore(bao, gio.nextSibling);
      }
    }

    /* ⑦ nhắc câu bỏ trống — chặn ở pha bắt (capture) trước onclick của nút Nộp */
    var nut = document.getElementById('cham'), choPhep = false, nhac = null;
    var daNopCu = !!(cu && cu.nop);   /* ==VA-DETHIGD3-09-10== bài đã nộp: tải lại vẫn khoá + hiện kết quả */
    w.addEventListener('click', function (e) {
      if (e.target !== nut) return;
      if (w.__daNop) { e.stopPropagation(); return; }
      var thieu = chuaLam();
      if (thieu.length && !choPhep) {
        e.stopPropagation();
        if (!nhac) { nhac = document.createElement('div'); nhac.className = 'gdNhac'; nut.parentNode.insertBefore(nhac, nut.nextSibling); }
        nhac.innerHTML = '⚠️ Em còn <b>' + thieu.length + ' câu</b> chưa hoàn thành: câu ' + thieu.slice(0, 12).join(', ') + (thieu.length > 12 ? '…' : '') +
          '.<br><button type="button" class="chinh" data-x="tiep">Làm tiếp câu ' + thieu[0] + '</button><button type="button" data-x="nop">Vẫn nộp bài</button>';
        nhac.querySelector('[data-x=tiep]').onclick = function () {
          var c = Array.prototype.filter.call(w.querySelectorAll('.c'), function (c) { return so(c) === thieu[0]; })[0];
          if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
        nhac.querySelector('[data-x=nop]').onclick = function () { choPhep = true; nut.click(); };
        return;
      }
      setTimeout(sauNop, 30);
    }, true);
    if (daNopCu) { w.querySelectorAll('.gdNhac').forEach(function (x) { x.remove(); }); luu.nop = 1; choPhep = true; nut.click(); }
  }

  /* ==VA-DETHIGD2-09-10== đầu trang: tiêu đề ngắn + ba hàng nút gập sau một nút «Đổi lớp / kì / đề» */
  function dauGon() {
    var TEN = { gk1: 'Giữa kì I', ck1: 'Cuối kì I', gk2: 'Giữa kì II', ck2: 'Cuối kì II' };
    var t = document.getElementById('tieude'), p = document.getElementById('phu'); if (!t || !p || !lop) return;
    var u = (/Unit [0-9]+[–-][0-9]+/.exec(p.textContent) || [''])[0];
    t.textContent = 'Tiếng Anh ' + lop + ' · ' + TEN[ky];
    p.textContent = 'Đề ' + de + ' · 40 câu · 10 điểm' + (u ? ' · ' + u : '') + ' · 45\u00a0phút\u00a0gợi\u00a0ý';   /* ==VA-DETHIGD4-09-10== cụm không tách dòng */
    if (document.querySelector('.gdDoi')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gdDoi'; b.textContent = '⇄ Đổi lớp / kì / đề';
    b.onclick = function () { var g = document.body.classList.toggle('gdGon'); b.textContent = g ? '⇄ Đổi lớp / kì / đề' : '▴ Thu gọn'; if (!g) giuaNut(); };
    var n = document.getElementById('lop'); n.parentNode.insertBefore(b, n);
    document.body.classList.add('gdGon');
  }
  function lamLai() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  }

  /* ⑧ */
  function sauNop() {
    w.__daNop = 1;
    w.querySelectorAll('.gdNhac').forEach(function (x) { x.remove(); });
    w.classList.add('gdKhoa');
    w.querySelectorAll('.c input').forEach(function (i) { i.disabled = true; });
    var nut = document.getElementById('cham'); nut.disabled = true; nut.style.display = 'none';
    var CHUNG = /^(Đọc cả câu trước khi chọn đáp án|Cả bốn phương án đều là từ vựng)/;
    w.querySelectorAll('.gi li').forEach(function (li) { if (CHUNG.test(li.textContent.trim())) li.remove(); });
    /* ==VA-DETHIGD2-09-10== lời giải từng bước gập lại; lời thoại sau nút */
    w.querySelectorAll('.gi ol').forEach(function (ol) {
      if (!ol.children.length) { ol.remove(); return; }
      var d = document.createElement('details'), sm = document.createElement('summary'); sm.textContent = 'Xem giải thích';
      ol.parentNode.insertBefore(d, ol); d.appendChild(sm); d.appendChild(ol);
    });
    w.querySelectorAll('.nghe .thoai').forEach(function (t) {
      if (t.previousElementSibling && t.previousElementSibling.className === 'xemthoai') return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'xemthoai'; b.textContent = '📜 Xem lời thoại';
      b.onclick = function () { var m = t.classList.toggle('mo'); b.textContent = m ? '📜 Ẩn lời thoại' : '📜 Xem lời thoại'; };
      t.parentNode.insertBefore(b, t);
    });
    var trong = chuaTrong();
    if (!luu.nop) { luu.nop = 1; ghi(); }
    var phan = [], cur = null;
    Array.prototype.forEach.call(w.querySelectorAll('h2, .c'), function (e) {
      if (e.tagName === 'H2') { cur = { ten: e.textContent.replace(/\s*\(\d+ câu\)\s*$/, ''), dung: 0, tong: 0 }; phan.push(cur); return; }
      if (!cur) return;
      var ok = e.classList.contains('vt') ? e.classList.contains('dung') : !!e.querySelector('label.dung input:checked');
      cur.tong++; if (ok) cur.dung++;
      e.classList.add(ok ? 'gdDung' : 'gdSai');
    });
    var tongD = 0, tongC = 0; phan.forEach(function (p) { tongD += p.dung; tongC += p.tong; });
    var kq0 = document.getElementById('kq');
    if (kq0 && !kq0.querySelector('small')) kq0.insertAdjacentHTML('beforeend', '<small>Đúng ' + tongD + ' · Sai ' + (tongC - tongD - trong) + ' · Chưa làm ' + trong + '</small>');
    var kqp = document.getElementById('kqp');
    kqp.innerHTML = '<div class="gdPhan"><span><i>Số câu đúng từng phần</i></span><b></b>' + phan.map(function (p) { return '<span>' + p.ten + '</span><b>' + p.dung + '/' + p.tong + ' câu</b>'; }).join('') + '</div>' +
      '<div class="gdNut"><button type="button" class="chinh" data-x="sai">🔎 Chỉ xem câu sai / chưa làm</button><button type="button" data-x="lai">↺ Làm lại đề</button></div>';
    var bs = kqp.querySelector('[data-x=sai]');
    bs.onclick = function () {
      var on = w.classList.toggle('chisai');
      bs.textContent = on ? '📋 Xem tất cả câu' : '🔎 Chỉ xem câu sai';
      var s = w.querySelector('.c.gdSai'), g = document.getElementById('gio');
      if (on && s) window.scrollTo({ top: s.getBoundingClientRect().top + window.pageYOffset - g.offsetHeight - 12, behavior: 'smooth' });
    };
    kqp.querySelector('[data-x=lai]').onclick = lamLai;
    /* kết quả + bảng điểm lên đầu trang để em thấy ngay */
    var kq = document.getElementById('kq'), gio = document.getElementById('gio');
    gio.parentNode.insertBefore(kq, gio.nextSibling); kq.parentNode.insertBefore(kqp, kq.nextSibling);
    gio.textContent = '✅ Đã nộp bài · xem điểm và lời giải bên dưới';
    var y = kq.getBoundingClientRect().top + window.pageYOffset - gio.offsetHeight - 12;
    setTimeout(function () { window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }, 60);
  }

  new MutationObserver(khoiDong).observe(w, { childList: true });
  khoiDong();
  window.addEventListener('load', giuaNut);
})();
