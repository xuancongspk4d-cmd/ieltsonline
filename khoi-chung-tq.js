/* ==VA-KHOICHUNG-23-11== site/khoi-chung-tq.js — KHỐI DÙNG CHUNG cho trang bài A1 · A2 · B1 · GIA (nếp 23/11: khối mới cho nhiều trang → file chung).
   Sinh bằng _Chung/ma nguon (deck Tong Quat)/va_tratu_that.py từ: khoi_nhiptieng.js, khoi_tochu.js, khoi_hocnoi.js, khoi_tratu.js, khoi_buoctoi.js, khoi_navgon.js, khoi_visaoa1.js, khoi_chilink.js, khoi_tudinha.js, khoi_lbmach.js, khoi_nopmot.js, khoi_dangnop.js, khoi_mangem.js, khoi_giu402.js, khoi_ngheca2.js, khoi_onote.js, khoi_vietgio.js, khoi_vieto.js, khoi_dictation.js, khoi_nguonsai.js, khoi_goichu.js, khoi_giachoi.js, khoi_n4thu.js, khoi_t08.js, khoi_vongtoi.js, khoi_giokhoa.js, khoi_gapmo.js, khoi_imting.js, khoi_dtgon.js, khoi_dtkhuon.js, khoi_khoatscb.js, khoi_whcuon.js, khoi_ghinghe.js, khoi_theonutrong.js, khoi_dictghi.js, khoi_ttnav.js, khoi_giakhuon.js, khoi_spohien.js, khoi_nhamau.js, khoi_giuqn.js, khoi_dongphu.js, khoi_kiemcau.js, khoi_kiemngu.js, khoi_gialuoi.js, khoi_a2luoi.js, khoi_nghecau.js, khoi_nghedungcau.js, khoi_lamwh.js, khoi_dictnghia.js, khoi_tfgon.js, khoi_dtnoigon.js, khoi_dvdt.js, khoi_chipbar.js, khoi_gianha.js, khoi_kdchat.js, khoi_annoi.js, khoi_sayvang.js, khoi_vuangay.js, khoi_dictcuon.js, khoi_pollchu.js, khoi_bieudodu.js, khoi_phongto.js, khoi_nhanextra.js, khoi_extranha.js, khoi_laisai.js, khoi_extraso.js, khoi_nutnha.js, khoi_nhanghe.js, khoi_venha.js, khoi_nhacsotu.js, khoi_osoat.js, khoi_giaodienem.js, khoi_dapnha.js, khoi_soatbai.js, khoi_otich.js, khoi_manrong.js, khoi_docrong.js, khoi_luoirong.js, khoi_bialaptop.js, khoi_dienthoai.js, khoi_anhdoan.js, khoi_godungtu.js, khoi_onhaem.js, khoi_thanhbuocb1.js, khoi_phieuso.js, khoi_duetdt.js, khoi_goiycuon.js, khoi_mannho.js, khoi_duoitu.js, khoi_detu.js, khoi_nuaman.js, khoi_nhetai.js, khoi_gotiep.js, khoi_nhadung.js, khoi_kieuvo.js, khoi_bangluat.js, khoi_odien.js, khoi_lamhoc.js, khoi_chamhinh.js, khoi_toidoan.js, khoi_khaythe.js, khoi_banggt.js, khoi_nhabannhe.js, khoi_nhacrieng.js, khoi_lambu.js, khoi_dictlam.js, khoi_theothay.js, khoi_ansoan.js, khoi_vebainha.js, khoi_manho.js, khoi_maycuhop.js — đừng sửa tay file trong site/. */
/* ── khoi_nhiptieng.js ── */
/* ==VA-NHIPTIENG-30-12== chữ sáng theo tiếng trên máy em không nhảy cóc nữa. Khối VA-NHIP-12-08 ở đầu trang em dồn MỌI vòng dưới 500 ms về 900 ms để hết nhấp nháy bố cục;
   vòng đọc giờ của tiếng (60 tới 120 ms) bị dồn theo, nên chữ vàng bỏ qua ba, bốn từ rồi mới sáng, và câu có mốc dừng thì phát lố thêm.
   Khối này chạy trước khi trang bung ra (tệp chung có defer): vòng nào ĐỌC currentTime thì giữ nhịp gốc, mọi vòng khác vẫn theo VA-NHIP y như cũ. Không sửa trang nào. */
(function (W) {
  if (!W || W.__nhipTieng) return; W.__nhipTieng = 1;
  try {
    var goc = W.setInterval, hien = goc;
    function boc(f) {   /* mỗi lần có khối gán lại setInterval thì bọc đúng hàm ấy: vòng tiếng đi thẳng hàm gốc, vòng khác đi hàm vừa gán */
      return function (fn, ms) {
        if (typeof fn === 'function' && ms > 0 && ms < 500 && /currentTime/.test(Function.prototype.toString.call(fn))) return goc.call(W, fn, ms);
        return f.apply(W, arguments);
      };
    }
    Object.defineProperty(W, 'setInterval', { configurable: true, enumerable: true, get: function () { return hien; }, set: function (f) { hien = typeof f === 'function' ? boc(f) : f; } });
  } catch (e) {}
})(typeof window !== 'undefined' ? window : null);

/* ── khoi_tochu.js ── */
/* ==VA-TOCHU-22-12== hai việc cho ba slide nói (A2 LS L2), thầy 22/12:
   ① «tô sáng từng chữ khi đọc»: khung [data-tc="<tên file mp3>"] có các chữ .tcW[data-w0][data-w1] (mốc căn âm thật) → chữ đang đọc sáng vàng, dù phát bằng nút nào.
      Chỉ đọc currentTime (bọc HTMLMediaElement.play để biết máy nào đang phát), không điều khiển tiếng. Khung đang đọc mang lớp .tcDoc (câu mẫu đang ẩn thì tạm hiện).
   ② «cho phép bấm learn / prepare / speak để chuyển slide»: gắn data-buoc-toi cho .spStep .st của slide «Speaking n/3» — khối VA-BUOCTOI lo phần chuyển.
   Deck nhúng nguyên khối; trang em qua site/khoi-chung-tq.js. Chỉ bài A2LSC?L2. */
(function () {
  var D = document, W = window; if (W.__toChu) return; W.__toChu = 1;
  var au = null, h = 0;
  function ten(a) { return decodeURIComponent(String((a && (a.currentSrc || a.src)) || '').split(/[?#]/)[0].split('/').pop()); }
  function sach() { [].forEach.call(D.querySelectorAll('.tcNay'), function (x) { x.classList.remove('tcNay'); }); [].forEach.call(D.querySelectorAll('.tcDoc'), function (x) { x.classList.remove('tcDoc'); }); }
  function nhip() {
    if (!au || au.paused || au.ended) { clearInterval(h); h = 0; sach(); return; }
    var f = ten(au), t = au.currentTime;
    [].forEach.call(D.querySelectorAll('[data-tc]'), function (k) {
      var dung = k.getAttribute('data-tc') === f; if (k.classList.contains('tcDoc') !== dung) k.classList.toggle('tcDoc', dung);
      if (!dung) return; var ws = k.querySelectorAll('.tcW'), chon = -1;
      for (var i = 0; i < ws.length; i++) if (t + .04 >= +ws[i].getAttribute('data-w0')) chon = i;
      if (chon >= 0 && t > +ws[chon].getAttribute('data-w1') + .35) chon = -1;
      for (i = 0; i < ws.length; i++) if (ws[i].classList.contains('tcNay') !== (i === chon)) ws[i].classList.toggle('tcNay', i === chon);
    });
  }
  var P = HTMLMediaElement.prototype, cu = P.play;
  P.play = function () { try { if (D.querySelector('[data-tc="' + ten(this).replace(/["\\]/g, '') + '"]')) { au = this; if (!h) h = setInterval(nhip, 50); } } catch (e) {} return cu.apply(this, arguments); };
  function gan() {
    var b = D.body && D.body.getAttribute('data-lesson'); if (!/^A2LSC\dL2/i.test(String(b || ''))) return false;
    var ss = [].slice.call(D.querySelectorAll('section.slide')), dich = {}; if (!ss.length) return false;
    ss.forEach(function (s, i) { var m = /Speaking ([123])\/3/.exec(s.getAttribute('data-label') || ''); if (m) dich[m[1]] = i + 1; });
    if (!dich[1] || !dich[2] || !dich[3]) return false;
    ss.forEach(function (s) { if (!/Speaking [123]\/3/.test(s.getAttribute('data-label') || '')) return;
      [].forEach.call(s.querySelectorAll('.spStep .st'), function (x, i) { if (i < 3) { x.setAttribute('data-buoc-toi', dich[i + 1]); x.setAttribute('role', 'button'); x.style.cursor = 'pointer'; x.title = 'Go to this step'; } }); });
    if (!D.getElementById('VA-TOCHU-css')) { var st = D.createElement('style'); st.id = 'VA-TOCHU-css';
      st.textContent = 'section.slide .tcW{border-radius:.18em;transition:none !important}section.slide .tcW.tcNay{background:#ffd77a !important;color:#132030 !important;box-shadow:0 0 0 .08em #ffd77a}section.slide .skHang.tcDoc{background:rgba(255,215,122,.14)}'
        + 'section.slide .skHang.tcDoc .skChu{color:inherit !important;border-bottom:0 !important;line-height:inherit !important}section.slide .skHang.tcDoc .lkCho{display:none}section.slide .hgBang.tcDoc .hgVd{display:inline}section.slide .hgBang.tcDoc .hgKh{display:none}'
        + 'section.slide .spStep .st[data-buoc-toi]:hover{filter:brightness(1.25)}'; (D.head || D.documentElement).appendChild(st); }
    return true;
  }
  var n = 0, g = setInterval(function () { n++; if (gan() || n > 120) { clearInterval(g); setTimeout(gan, 1500); } }, 250);
})();

/* ── khoi_hocnoi.js ── */
/* ==VA-HOCNOICHUNG-22-12== ba slide nói Learn → Prepare → Speak (khuôn chung, mẫu gốc A2 LS Ch4 L2 · VA-HOCNOI-22-12): em chọn chủ đề, chỉ gõ chỗ trống;
   bài soạn ở slide «prepare» tự hiện ở slide «speak» theo 3 mức 📖 Full sentences · 💡 Keywords · 🎤 Speak freely.
   Nội dung mỗi bài: <script type="application/json" class="hgCfg"> trong slide «prepare» (va_hocnoi_lan.py sinh). Bài soạn giữ ở sessionStorage, KHÔNG gửi đi, không chấm.
   Trang em: nằm trong site/khoi-chung-tq.js (chạy TRƯỚC khi bundler dựng trang → chờ .hgCfg xuất hiện). Deck: nhúng nguyên khối. */
(function () {
  var D = document, W = window; if (W.__hocNoiChung) return; W.__hocNoiChung = 1;
  var C = null, K = '', S = {}, MUC = 1;
  function q(s) { return [].slice.call(D.querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gon(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^\s+|[\s.!?,;]+$/g, ''); }
  function thuong(s, truoc) { return truoc && !/[.?!]\s*$/.test(truoc) ? s.replace(/^(It|The|They|There|This|My|You|We|He|She|A|An|In|At|On|For)\b/, function (x) { return x.toLowerCase(); }) : s; }
  function de() { return C.topics.filter(function (t) { return t.k === S._k; })[0] || null; }
  function khung() { var t = de(); return C.frames[(t && t.frame) || 0]; }
  function gt(seg) { var t = de(); return seg.co ? (t && t.fill && t.fill[seg.k]) || '' : gon(S[seg.k]); }
  function can() { var r = []; khung().forEach(function (d) { d.seg.forEach(function (s) { if (s.k && !s.co) r.push(s.k); }); }); return r; }
  function cau(d, html) {
    var ra = '';
    d.seg.forEach(function (s) { if (typeof s === 'string') { ra += html ? '<b>' + esc(s) + '</b>' : s; return; }
      var v = thuong(gt(s), ra.replace(/<[^>]+>/g, '')); ra += v ? (html ? esc(v) : v) : (html ? '<span class="hgTrong">&nbsp;</span>' : '___'); });
    return ra;
  }
  function ca() { return can().some(function (k) { return gon(S[k]); }) && de() ? khung().map(function (d) { return cau(d, 0); }).filter(function (x) { return x.indexOf('___') < 0; }).join(' ') : ''; }
  function luu() { try { sessionStorage.setItem(K, JSON.stringify(S)); } catch (e) {}
    /* ==VA-NOIBATBUOC2-22-12== bản sạch cho slide «Bài nói về nhà» (còn sau khi tắt máy), riêng từng em; khung phụ (Ch3 chuyện cổ) không cất */
    try { var t = de(), o = {}; if (!t || t.frame || !can().some(function (k) { return gon(S[k]); })) return;
      khung().forEach(function (d) { var ra = ''; d.seg.forEach(function (s) { if (typeof s === 'string') { ra += s; return; } var v = thuong(gt(s), ra); ra += v || '_'; if (v) o[s.k] = v; }); });
      localStorage.setItem('hn:' + C.id + ':' + (sessionStorage.getItem('stu:id') || localStorage.getItem('stu:id') || 'x'), JSON.stringify(o)); } catch (e) {} }
  function veKhung() {   /* dựng lại ô gõ khi đổi khung (chủ đề khác khung) */
    var t = de(), f = String((t && t.frame) || 0);
    q('.hgKhung').forEach(function (x) { if (x.__f === f + S._k) return; x.__f = f + S._k;
      x.innerHTML = khung().map(function (d) { return '<div class="hgD">' + d.seg.map(function (s, i) {
        if (typeof s === 'string') return '<b' + (s === '.' && i && !d.seg[i - 1].co ? ' class="hgCham"' : '') + '>' + esc(s) + '</b>';
        if (s.co) return '<span class="hgCo">' + esc(gt(s) || '…') + '</span>';
        return '<input class="hgO" data-hgo="' + s.k + '" data-khong-giu="1" maxlength="90" autocomplete="off" autocapitalize="none" style="flex-grow:' + (s.r || 3) + '" placeholder="' + esc((t && t.ph && t.ph[s.k]) || s.p || '…') + '">'; }).join('') + '</div>'; }).join(''); });
  }
  function xem() {
    var h = '';
    if (MUC === 1) h = khung().map(function (d) { return '<div>' + cau(d, 1) + '</div>'; }).join('');
    else if (MUC === 2) h = khung().map(function (d) { var v = d.seg.filter(function (s) { return s.k; }).map(function (s) { return esc(gt(s)) || '<span class="hgTrong">&nbsp;</span>'; });
      return '<div><b>' + esc(d.kw || d.nhan) + '</b>' + (v.length ? ' → ' + v.join(' · ') : '') + '</div>'; }).join('');
    else h = '<div>' + ((de() || {}).ic || '💬') + ' ' + khung().map(function (d) { return esc(d.nhan); }).join(' → ') + '</div><small>It is OK to use different words.</small>';
    q('.hgXem').forEach(function (x) { if (x.__h !== h) { x.__h = h; x.innerHTML = h; } });
    q('.hgThe').forEach(function (x) { x.classList.toggle('hgOn', +x.getAttribute('data-v') === MUC); });
  }
  function goi() { q('.hgGoi').forEach(function (g) { if (g.hidden) return; var t = de(), h = !t ? '<span>Choose a topic first.</span>' : t.ideas.map(function (x) { return '<button type="button" data-hg="y"' + (x[0].split('|').some(function (k) { return gon(S[k]) === x[1]; }) ? ' class="hgOn"' : '') + ' data-k="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + (t.nhac ? '<span class="hgNhac">💡 ' + esc(t.nhac) + '</span>' : '');
    if (g.__h !== h) { g.__h = h; g.innerHTML = h; } }); }
  function ve(bo) {
    if (!C) return; veKhung();
    q('.hgNut').forEach(function (b) { b.classList.toggle('hgOn', b.getAttribute('data-v') === S._k); });
    q('.hgO').forEach(function (o) { var v = S[o.getAttribute('data-hgo')] || ''; if (o !== bo && o.value !== v) o.value = v; });
    var c = can(), n = c.filter(function (k) { return gon(S[k]); }).length, du = !!de() && n === c.length;
    q('.hgDem').forEach(function (x) { x.textContent = du ? '✅ Ready to speak!' : n + '/' + c.length + ' done'; x.classList.toggle('hgDu', du); });
    var v = ca(); q('.hgGiau textarea').forEach(function (t) { if (t.value !== v) { t.value = v; try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} } });
    goi(); xem(); luu();
  }
  function may(v) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(v); u.lang = 'en-US'; u.rate = .9; speechSynthesis.speak(u); } catch (e) {} }
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-hg]') : null; if (!b || !C) return; e.preventDefault(); e.stopPropagation();
    var n = b.getAttribute('data-hg'), s = b.closest('section');
    if (n === 'chu') {   /* hgBoChon: bấm lại là bỏ chọn; gợi ý của chủ đề cũ tự xoá, chữ em tự gõ giữ nguyên */
      var cu = de(); S._k = S._k === b.getAttribute('data-v') ? '' : b.getAttribute('data-v');
      if (cu && S._k) cu.ideas.forEach(function (x) { x[0].split('|').forEach(function (k) { if (gon(S[k]) === x[1]) S[k] = ''; }); }); }
    else if (n === 'muc') MUC = +b.getAttribute('data-v');
    else if (n === 'goi') { var g = s.querySelector('.hgGoi'); g.hidden = !g.hidden; }
    else if (n === 'thu') { var t = s.querySelector('.hgThu'); t.hidden = !t.hidden; }
    else if (n === 'mau') { var m = s.classList.toggle('hgMau'); b.textContent = m ? '👁 Hide example' : '👁 Show example'; }
    else if (n === 'y') { var ks = b.getAttribute('data-k').split('|'), x = b.textContent; var da = ks.filter(function (z) { return gon(S[z]) === x; })[0]; if (da) { S[da] = ''; ve(); return; } var k = ks.filter(function (z) { return !gon(S[z]); })[0] || ks[ks.length - 1]; S[k] = x; }
    else if (n === 'nghe') { var v = ca(); if (v) { if (W.__azDoc) W.__azDoc(v, b, function () { may(v); }); else may(v); } }
    ve();
  }, true);
  D.addEventListener('input', function (e) { var o = e.target; if (!C || !o || !o.getAttribute || !o.getAttribute('data-hgo')) return; S[o.getAttribute('data-hgo')] = o.value; ve(o); }, true);
  W.addEventListener('keydown', function (e) { if (e.target && e.target.getAttribute && e.target.getAttribute('data-hgo')) e.stopImmediatePropagation(); }, true);
  var P = 'section.slide ', u = function (n) { return 'calc(' + n + '*var(--hgu))'; };
  function css() {
    if (D.getElementById('VA-HOCNOICHUNG-css')) return;
    var deck = !!D.getElementById('deck'), r = [
      ['.hgVi', 'font-size:' + u(26) + ';line-height:1.35;color:#EAF1F7;margin-top:' + u(8)],
      ['.hgBang', 'margin-top:' + u(16) + ';border:1px solid rgba(255,255,255,.16);border-radius:16px;background:rgba(255,255,255,.05);overflow:hidden'],
      ['.hgHang', 'display:grid;grid-template-columns:' + (deck ? '300px' : u(200)) + ' minmax(0,1fr);align-items:center;gap:' + u(16) + ';padding:' + u(12) + ' ' + u(24) + ';border-top:1px solid rgba(255,255,255,.1)'], ['.hgHang:first-child', 'border-top:0'],
      ['.hgNh', 'font-size:' + u(29) + ';font-weight:700;color:#EAF1F7'], ['.hgNh em', 'display:block;font-style:normal;font-weight:500;font-size:.8em;opacity:1;color:#D9E4EE'],
      ['.hgCau', 'font-size:' + u(37) + ';line-height:1.35;font-weight:600;color:#F3F5F7'], ['.hgCau b', 'color:#ffd77a'], ['.hgVd', 'display:none'],
      ['.hgTrong', 'display:inline-block;min-width:' + u(110) + ';border-bottom:3px solid #ffd77a;margin:0 .2em'],
      ['.hgHangNut', 'display:flex;flex-wrap:wrap;align-items:center;gap:' + u(14) + ';margin-top:' + u(14)], ['.hgHangNut .tbtn', 'font-size:' + u(31) + ';padding:' + u(9) + ' ' + u(22)],
      ['.hgChon', 'display:flex;flex-wrap:wrap;gap:' + u(12) + ';margin-top:' + u(14)],
      ['.hgNut', 'cursor:pointer;font:inherit;font-size:' + u(30) + ';font-weight:700;color:#DCE5EE;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.24);border-radius:14px;padding:' + u(9) + ' ' + u(20)], ['.hgNut.hgOn', 'background:#ffd77a;border-color:#ffd77a;color:#132030'],
      ['.hgKhung', 'margin-top:' + u(14) + ';padding:' + u(10) + ' ' + u(24) + ';border-radius:16px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#F8FAFC;font-size:' + u(34) + ';font-weight:600'],
      ['.hgD', 'display:flex;flex-wrap:wrap;align-items:baseline;gap:.1em .3em;padding:' + u(5) + ' 0'], ['.hgD b', 'color:#ffd77a;font-weight:800;white-space:pre-wrap'], ['.hgCo', 'color:#F8FAFC;font-weight:700'],
      ['.hgO', 'flex:1 1 5em;min-width:4.5em;max-width:100%;box-sizing:border-box;font:inherit;font-weight:600;color:#F8FAFC;background:#1D2D40;border:0;border-bottom:3px solid #ffd77a;border-radius:8px 8px 0 0;padding:.03em .35em;outline:none'],
      ['.hgO::placeholder', 'color:#B9C8D8;font-weight:500;font-size:.78em;opacity:1'], ['.hgO:focus', 'background:#24384f'],
      ['.hgDem', 'font-size:' + u(31) + ';font-weight:800;color:#EAF1F7'], ['.hgDem.hgDu', 'color:#9fe8b6'],
      ['.hgGoi', 'display:flex;flex-wrap:wrap;align-items:center;gap:' + u(10) + ';margin-top:' + u(12)], ['.hgGoi button', 'cursor:pointer;font:inherit;font-size:' + u(30) + ';color:#F3F5F7;background:#34506B;border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:' + u(5) + ' ' + u(18)], ['.hgGoi button.hgOn', 'background:#ffd77a;border-color:#ffd77a;color:#132030;font-weight:700'], ['.hgGoi span', 'font-size:' + u(29) + ';color:#ffd77a'],
      ['.hgNhac', 'flex:1 1 100%'], ['.hgBa', 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:' + u(16) + ';margin-top:' + u(14)],
      ['.hgThe', 'box-sizing:border-box;cursor:pointer;background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.16);border-radius:14px;padding:' + u(10) + ' ' + u(20) + ';font-size:' + u(32) + ';font-weight:800;color:#ffd77a'], ['.hgThe small', 'display:block;font-size:.8em;font-weight:500;color:#DCE5EE'],
      ['.hgThe2', 'color:#7dd3fc'], ['.hgThe3', 'color:#9fe8b6'], ['.hgThe.hgOn', 'border-color:currentColor;background:rgba(255,255,255,.13)'],
      ['.hgXem', 'font-size:' + u(37) + ';font-weight:700;line-height:1.42;color:#F8FAFC;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:' + u(12) + ' ' + u(24) + ';margin-top:' + u(14)], ['.hgXem b', 'color:#ffd77a'], ['.hgXem small', 'display:block;font-size:.66em;font-weight:600;color:#EAF1F7'],
      ['.hgTai', 'font-size:' + u(33) + ';font-weight:700;color:#d9c2ff;margin-top:' + u(14)], ['.hgTai b', 'color:#F8FAFC'],
      ['.hgThu', 'border:2px solid rgba(255,215,122,.55);background:rgba(255,215,122,.09);border-radius:14px;padding:' + u(12) + ' ' + u(24) + ';margin-top:' + u(10) + ';font-size:' + u(35) + ';font-weight:700;color:#F8FAFC'], ['.hgThu i', 'display:block;font-style:normal;font-weight:600;color:#ffd77a']];
    var s = ':root{--hgu:' + (deck ? '1px' : 'min(.0625rem,1px)') + '}' + r.map(function (x) { return P + x[0] + '{' + x[1] + '}'; }).join('')
      + P + '[data-hg="thu"].tbtn{align-self:flex-start;width:auto;margin-top:' + u(14) + ';font-size:' + u(28) + ';padding:' + u(8) + ' ' + u(20) + '}'
      + P + '.hgGoi[hidden],' + P + '.hgThu[hidden]{display:none !important}section.slide.hgMau .hgVd{display:inline}section.slide.hgMau .hgKh{display:none}section.slide:has(.hgThu:not([hidden])) .hgBa{display:none}';
    var pp = function (a, b) { return a.map(function (x) { return '.paper ' + P + x; }).join(',') + '{' + b + '}'; };
    s += pp(['.hgBang', '.hgKhung', '.hgXem', '.hgThe', '.hgThu'], 'background:rgba(0,0,0,.03);border-color:rgba(0,0,0,.16)') + pp(['.hgCau', '.hgKhung', '.hgXem', '.hgThu', '.hgCo', '.hgTai b', '.hgThe small'], 'color:#1a1a1a') + pp(['.hgCau b', '.hgD b', '.hgXem b', '.hgThe1', '.hgThu i', '.hgGoi span'], 'color:#8a5a00')
      + pp(['.hgNh', '.hgNh em', '.hgVi', '.hgDem'], 'color:#33475b') + pp(['.hgO'], 'background:#fff;color:#1a1a1a') + pp(['.hgNut', '.hgGoi button'], 'color:#1a1a1a;background:#eef1f4;border-color:rgba(0,0,0,.2)') + pp(['.hgNut.hgOn'], 'background:#ffd77a') + pp(['.hgThe2'], 'color:#075985') + pp(['.hgThe3', '.hgDem.hgDu'], 'color:#0d7a4a') + pp(['.hgTai'], 'color:#5b3aa6');
    if (!deck) s += '@media (max-width:700px){' + [['.hgVi', 'font-size:1.7rem;margin:0 0 .3rem'], ['.hgHang', 'grid-template-columns:1fr;gap:.1rem;padding:.8rem 1.2rem'], ['.hgNh', 'font-size:1.6rem'], ['.hgNh em', 'display:inline;margin-left:.5rem'], ['.hgCau', 'font-size:2rem'], ['.hgHangNut .tbtn', 'font-size:1.8rem;padding:.5rem 1.1rem'], ['.hgChon', 'gap:.6rem'], ['.hgNut', 'font-size:1.7rem;padding:.55rem 1rem'],
      ['.hgKhung', 'font-size:1.9rem;padding:.7rem 1.1rem'], ['.hgDem', 'font-size:1.8rem'], ['.hgGoi button', 'font-size:1.8rem;padding:.5rem 1.1rem'], ['.hgGoi span', 'font-size:1.7rem'], ['.hgBa', 'gap:.6rem'], ['.hgThe', 'font-size:1.6rem;line-height:1.25;padding:.7rem .8rem'], ['.hgThe small', 'display:none'], ['.hgIc', 'display:block'], ['.hgGiau', 'height:9rem;display:block !important;visibility:hidden;overflow:hidden'], ['.hgCham', 'display:none'], ['.hgXem', 'font-size:2rem;padding:.8rem 1.2rem'], ['.hgTai', 'font-size:1.8rem']]
      .map(function (x) { return 'html body #page ' + P + x[0] + '{' + x[1] + '}'; }).join('') + '}';
    var st = D.createElement('style'); st.id = 'VA-HOCNOICHUNG-css'; st.textContent = s; (D.head || D.documentElement).appendChild(st);
  }
  function mo() {
    var c = D.querySelector('script.hgCfg'); if (!c) return false;
    if (!C) { try { C = JSON.parse(c.textContent); } catch (e) { return false; } K = 'hg:' + C.id; try { S = JSON.parse(sessionStorage.getItem(K) || '{}') || {}; } catch (e) { S = {}; } }
    css(); ve(); return true;
  }
  var n = 0, h = setInterval(function () { n++; if (mo() || n > 120) { clearInterval(h); setTimeout(function () { if (C) { css(); ve(); } }, 1500); } }, 250);
  W.__hocNoiTest = { cau: function () { return ca(); }, dat: function (k, o) { S._k = k; for (var x in o) S[x] = o[x]; ve(); } };   /* cửa cho bài kiểm */
})();

/* ── khoi_tratu.js ── */
/* ==VA-TRATU-23-11== 📖 TRA TỪ ngay trong trang bài (bản THỬ) — thầy 23/11: «nếu cho học sinh cài từ điển kiểu giống vậy … có nên làm không» → «làm thử nhé» (nhánh thử).
   Em bấm nút «📖 Tra từ» (bật) → chạm một từ trong bài: hiện ô nhỏ (từ · phiên âm · nghĩa Việt · 🔊). Bấm nút lần nữa = tắt, trang chạy y như cũ.
   · Nguồn nghĩa: site/tu-dien-tra.json (sinh_tu_dien_tra.py · VA-TUDIENTRA-23-11: thẻ khoá A1·A2·B1 + từ SGK + nghĩa máy soạn cho mọi từ còn thiếu
     trong 250 trang hoc-*, phủ ~96% chữ tiếng Anh) — tải MỘT lần lúc em bật nút lần đầu. Thầy 23/11: «10 từ mà 7 từ không tra được thì em sẽ không tra nữa».
   · Tra được cả CHỮ CÂU HỎI (thầy 23/11); phương án A/B/C tra được VÀ vẫn chọn được (không chặn cú chạm); ô gõ, nút, link không tra. Game 🔗 Nối từ: cấm.
   · Đang bật thì chạm chữ chỉ để tra (chặn ở pha capture), nên không vô tình tua tiếng / chọn đáp án.
   · Sổ tra: từ em chạm (có/không có trong kho) gom lại, gửi mỗi 60 giây / khi rời trang vào submissions lesson BOARD-<mã bài>-TRA
     (nhãn BOARD- không bao giờ vào điểm). Chưa vào lớp (chưa có stu:id) thì không gửi. */
(function(){
  if (window.__traTu) return; window.__traTu = 1;
  var D = document, W = window;
  var KG = {};   /* ==VA-TRACUMKQ1-29-11== cụm KHÔNG tự ghép (json trường kg): «stand for hours» ≠ «là viết tắt của», «hand in your pocket» ≠ «nộp bài» */
  var TD = null, DANG_TAI = false, LOI_TAI = false;   /* VA-TRATUSOI-24-11: tải hỏng → LOI_TAI (không giả là «kho rỗng»), chạm lại thì thử tải lại */   /* khoá viết thường → [chữ hiện, nghĩa Việt, IPA, giải nghĩa Anh, nguồn 0 thẻ khoá · 1 SGK · 2 máy soạn] */
  function taiTD(){ if (TD || DANG_TAI) return; DANG_TAI = true;
    LOI_TAI = false;
    fetch('/tu-dien-tra.json').then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(function(j){ if (!j || !j.td) throw new Error('rong'); TD = j.td; taiNC(); KG = {}; (j.kg || []).forEach(function(x){ KG[x] = 1; }); DANG_TAI = false; ve(); })['catch'](function(){ DANG_TAI = false; LOI_TAI = true; ve(); }); }
  var SB = 'https://cshembjlifvknhsmucdz.supabase.co', K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var BAT = false, HANG = [];
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css(){
    if (D.getElementById('ttCss')) return;
    var st = D.createElement('style'); st.id = 'ttCss';
    st.textContent = '#ttNut{position:fixed;left:8px;bottom:78px;z-index:2147483000;padding:4px 10px;min-height:34px;border-radius:999px;border:1.5px solid rgba(248,201,92,.7);background:rgba(16,30,52,.92);color:#ffe08a;font:800 15px system-ui,sans-serif;opacity:.92;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35)}'
      + '#ttNut.on{background:#f8c95c;color:#1d1400}'
      + '#ttO{position:fixed;left:50%;bottom:130px;transform:translateX(-50%);z-index:2147483001;width:min(92vw,420px);padding:14px 16px 12px;border-radius:16px;background:#fffdf7;color:#1d1a14;box-shadow:0 10px 32px rgba(0,0,0,.45);font:15px/1.45 system-ui,sans-serif}'
      + '#ttO .ttW{font-size:22px;font-weight:800;margin-right:8px}#ttO .ttI{color:#6b5a2e}#ttO .ttV{font-size:17px;font-weight:700;color:#0b5d3b;margin-top:4px}#ttO .ttE{font-size:13.5px;color:#555;margin-top:2px}'
      + '#ttO .ttX{position:absolute;top:6px;right:8px;border:0;background:transparent;font-size:20px;cursor:pointer;color:#555}#ttO .ttL{margin-left:4px;border:0;background:#f1e6c6;border-radius:999px;padding:3px 10px;font-size:16px;cursor:pointer}'
      + '#ttO .ttN{margin-top:4px}#ttO .ttN>div{font-size:16px;font-weight:700;color:#0b5d3b;line-height:1.35;margin-top:3px}#ttO .ttN .ttB{font-size:14px;font-weight:700;color:#6b4e00}'   /* VA-DANGHIA-29-11 */
      + '#ttO .ttLo{display:inline-block;font-size:12px;font-weight:700;color:#6b4e00;background:#f3e6c2;border-radius:6px;padding:1px 6px;margin-right:6px;vertical-align:1px;white-space:nowrap}'
      + '#ttO .ttK{color:#7a6a4a;font-size:14px}.ttHint{position:fixed;left:10px;bottom:122px;z-index:2147483000;font:600 12.5px system-ui;color:#ffe08a;background:rgba(16,30,52,.85);padding:3px 9px;border-radius:8px}';
    D.head.appendChild(st);
  }
  function nut(){
    var n = D.getElementById('ttNut');
    if (!n){ css(); n = D.createElement('button'); n.type = 'button'; n.id = 'ttNut';
      n.addEventListener('click', function(e){ e.stopPropagation(); BAT = !BAT; if (BAT) taiTD(); ve(); if (!BAT) dong(); }); D.body.appendChild(n); }
    return n;
  }
  function ve(){
    var n = nut(); n.classList.toggle('on', BAT); /* ==VA-TRANHO-02-12== nút thu nhỏ (thầy 02/12: «Tra từ» che lời nhắc cuối slide) — chỉ biểu tượng; chữ trạng thái dời vào ô nhắc */
    n.textContent = BAT ? (TD ? '📖 ✓' : (LOI_TAI ? '📖 ⚠' : '📖 …')) : '📖'; n.title = BAT ? 'Tra từ: đang bật — bấm để tắt' : 'Tra từ — bấm để bật, rồi chạm một từ'; n.setAttribute('aria-label', n.title);
    var h = D.getElementById('ttHint');
    if (BAT && !h){ h = D.createElement('div'); h.id = 'ttHint'; h.className = 'ttHint'; D.body.appendChild(h); }
    if (h) h.textContent = TD ? 'Chạm vào một từ để tra' : (LOI_TAI ? 'Chưa tải được từ điển — chạm chữ để thử lại' : 'Đang tải từ điển…');   /* VA-TRANHO-02-12 */
    if (!BAT && h) h.remove();
  }
  function dong(){ var o = D.getElementById('ttO'); if (o) o.remove(); }
  function slug(w){ return String(w).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }
  var AU = null;
  function nghe(w){
    try { if (AU) AU.pause(); AU = new Audio('https://audio.thaycong.com/us_' + slug(w) + '.mp3'); AU.onerror = function(){ may(w); }; AU.play()['catch'](function(){ may(w); }); } catch (_) { may(w); } }
  function may(w){ try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  /* tìm từ: nguyên dạng → bỏ đuôi -s/-es/-ies/-ed/-ied/-ing (cả phụ âm đôi, cả -e) */
  var NGOAI = { using: 'use', uses: 'use', used: 'use', dying: 'die', lying: 'lie', tying: 'tie', dies: 'die', lies: 'lie', ties: 'tie', died: 'die', lied: 'lie', tied: 'tie',
    goes: 'go', going: 'go', gone: 'go', does: 'do', doing: 'do', done: 'do', did: 'do', being: 'be', been: 'be', am: 'be', is: 'be' };   /* VA-TRATUSOI2-24-11 (Gemini): go/do/be 2 chữ — being → «bee», doing → «doe» là tra nhầm */   /* VA-TRATUSOI-24-11: bỏ đuôi máy móc ra nhầm (using → us, dying → dye) */
  function goc(w){
    var a = [w], m;
    var ng = NGOAI[w]; if (ng) a.push(ng);
    /* VA-TRATUSOI2-24-11 (Gemini): luật chính tả — gốc dạng phụ âm·nguyên âm·phụ âm (hat, car, not, scar) mà KHÔNG gấp đôi phụ âm thì gốc thật có «e»
       (hated → hate, cared → care, noted → note); còn lại gốc trần trước (worked → work, singing → sing). -s thử trước -es (hates → hate, không «hat»). */
    var cvc = function(x){ return /(^|[^aeiou])[aeiou][^aeiouwxy]$/.test(x); };
    var hai = function(g){ if (cvc(g)) a.push(g + 'e', g); else a.push(g, g + 'e'); };
    if (/ies$/.test(w)) a.push(w.slice(0, -3) + 'y');
    if (/s$/.test(w)) a.push(w.slice(0, -1));
    if (/es$/.test(w)) a.push(w.slice(0, -2));
    if (/ied$/.test(w)) a.push(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)){ hai(w.slice(0, -2)); if ((m = /(.)\1ed$/.exec(w))) a.push(w.slice(0, -3)); }
    if (/ing$/.test(w)){ hai(w.slice(0, -3)); if ((m = /(.)\1ing$/.exec(w))) a.push(w.slice(0, -4)); }
    if (/'s$/.test(w)) a.push(w.slice(0, -2));
    return a.filter(function(x, i){ return i === 0 || x === ng || x.length >= 3; });   /* VA-TRATUSOI-24-11: gốc 1–2 chữ cái gần như luôn là tra nhầm (trừ bảng NGOAI) */
  }
  /* ==VA-TRACUM-29-11== thầy 29/11: «present» trong «present simple» ra «trình bày» → tra CỤM trước chữ lẻ, mỗi chữ trong cụm thử cả dạng gốc
     (looked after → look after · is/'m/are going to → be going to). Cụm dài nhất có chứa chữ được chạm thắng. */
  var BE = /^(am|is|are|was|were|be|been|being)$|'(m|re|s)$/;
  /* VA-TRACUMKQ1-29-11: động từ BẤT QUY TẮC trong cụm (came out → come out · ran out → run out) — chỉ dùng khi ghép CỤM, chữ lẻ vẫn tra như cũ */
  var BQT = { came: 'come', ran: 'run', went: 'go', gone: 'go', took: 'take', taken: 'take', got: 'get', gotten: 'get', gave: 'give', given: 'give',
    stood: 'stand', made: 'make', found: 'find', brought: 'bring', broke: 'break', broken: 'break', fell: 'fall', fallen: 'fall', held: 'hold',
    kept: 'keep', left: 'leave', sat: 'sit', woke: 'wake', woken: 'wake', grew: 'grow', grown: 'grow', threw: 'throw', thrown: 'throw',
    wrote: 'write', written: 'write', ate: 'eat', eaten: 'eat', saw: 'see', seen: 'see', told: 'tell', thought: 'think', caught: 'catch',
    paid: 'pay', drove: 'drive', driven: 'drive', rode: 'ride', began: 'begin', begun: 'begin', blew: 'blow', flew: 'fly', hung: 'hang',
    led: 'lead', met: 'meet', sold: 'sell', sent: 'send', spoke: 'speak', spoken: 'speak', wore: 'wear', worn: 'wear', won: 'win',
    lost: 'lose', fought: 'fight', bought: 'buy', heard: 'hear', laid: 'lay', said: 'say', shook: 'shake', stuck: 'stick', tore: 'tear', torn: 'tear' };
  function bienThe(ws){ var r = [ws.join(' ')];
    for (var i = 0; i < ws.length; i++) { var gs = BE.test(ws[i]) ? ['be'] : (BQT[ws[i]] ? [BQT[ws[i]]] : goc(ws[i]).slice(1));
      for (var j = 0; j < gs.length; j++) { if (gs[j] === ws[i]) continue; var x = ws.slice(); x[i] = gs[j]; r.push(x.join(' ')); } }
    return r; }
  function tim(w, truoc, sau, tr2, sa2){
    var c = [], T = tr2 || (truoc ? [truoc] : []), S = sa2 || (sau ? [sau] : []);   /* VA-TRATUSOI-24-11: cụm tới 4 chữ (drink warm water…), dài trước */
    for (var n = 4; n >= 2; n--) for (var tr = Math.min(n - 1, T.length); tr >= 0; tr--) { var sa = n - 1 - tr; if (sa > S.length) continue;
      c = c.concat(bienThe(T.slice(T.length - tr).concat([w], S.slice(0, sa)))); }
    if (!TD) return null;
    for (var i = 0; i < c.length; i++) {
      if (KG[c[i]]) { var tb = theBai(c[i]); if (tb) return TD[c[i]] || tb; continue; }   /* VA-TRACUMKQ1-29-11: cụm bị chặn chỉ ghép khi bài đang dạy nó (có thẻ) */
      if (TD[c[i]]) return TD[c[i]]; }
    var g = goc(w); for (var j = 0; j < g.length; j++) if (TD[g[j]]) return TD[g[j]];
    return null;
  }
  function theBai(k){   /* VA-TRACUMKQ1-29-11: thẻ từ vựng của chính trang mang cụm k → [chữ, nghĩa thẻ, '', '', 0] */
    var ds = D.querySelectorAll('.vcard[data-w]');
    for (var i = 0; i < ds.length; i++) if (String(ds[i].getAttribute('data-w')).toLowerCase().trim() === k) return [k, ds[i].getAttribute('data-vi') || '', '', '', 0];
    return null; }
  /* ==VA-TRACUM-29-11== chữ bên cạnh có thể ở NÚT CHỮ KHÁC cùng câu (<b>present</b> simple) → gom chữ của cả khối, chỉ qua phần tử inline */
  var INL = /^(B|I|EM|STRONG|SPAN|U|MARK|A|SMALL|SUP|SUB|FONT|CODE|S|Q|CITE|ABBR|TIME|INS|DEL)$/;
  function laInline(el){ if (!el || el.nodeType !== 1) return false;
    try { var ds = (W.getComputedStyle(el) || {}).display || ''; if (ds) return /^(inline|contents)/.test(ds); } catch (_) {}
    return INL.test(el.tagName); }
  function khoiChu(node){
    var b = node.parentNode; while (b && b !== D.body && laInline(b)) b = b.parentNode; if (!b || !D.createTreeWalker) return null;
    var s = '', o = -1, it = D.createTreeWalker(b, 4, null), n;
    while ((n = it.nextNode())) {
      var p = n.parentNode, ok = true;
      while (p && p !== b) { if (!laInline(p) || /^(SCRIPT|STYLE|BUTTON|TEXTAREA|SELECT|OPTION)$/.test(p.tagName)) { ok = false; break; } p = p.parentNode; }
      if (!ok) continue;
      if (n === node) o = s.length;
      s += n.textContent;
      if (o >= 0 && s.length > o + 400) break;
    }
    return o < 0 ? null : { s: s, o: o };
  }
  function chuTai(x, y){
    var r = null, node, off;
    if (D.caretRangeFromPoint){ r = D.caretRangeFromPoint(x, y); if (r){ node = r.startContainer; off = r.startOffset; } }
    else if (D.caretPositionFromPoint){ var p = D.caretPositionFromPoint(x, y); if (p){ node = p.offsetNode; off = p.offset; } }
    if (!node || node.nodeType !== 3) return null;
    var t = node.textContent, re = /[A-Za-z'’-]/, a = off, b = off;
    while (a > 0 && re.test(t[a - 1])) a--;
    while (b < t.length && re.test(t[b])) b++;
    var w = t.slice(a, b).replace(/’/g, "'").replace(/^['-]+|['-]+$/g, '');
    if (!w || !/[A-Za-z]/.test(w)) return null;
    var cl = function(x){ return x.toLowerCase().replace(/’/g, "'").replace(/^['-]+|['-]+$/g, ''); };   /* VA-TRATUSOI2-24-11: cụm trong ngoặc 'drink warm water' */
    var K = khoiChu(node), bs = K ? K.s : t, ba = K ? K.o + a : a, bb = K ? K.o + b : b;   /* VA-TRACUM-29-11 */
    var tr2 = ((bs.slice(Math.max(0, ba - 200), ba).match(/((?:[A-Za-z'’-]+\s+){0,3})$/) || [])[1] || '').trim().split(/\s+/).filter(Boolean).map(cl).slice(-3);
    var sa2 = ((bs.slice(bb, bb + 200).match(/^((?:\s+[A-Za-z'’-]+){0,3})/) || [])[1] || '').trim().split(/\s+/).filter(Boolean).map(cl).slice(0, 3);
    var ca = bs.slice(0, ba).search(/[^.!?]*$/), cb = bs.slice(bb).search(/[.!?]/), cau = bs.slice(ca, cb < 0 ? bs.length : bb + cb + 1);   /* ==VA-NGHIACAU-10-12== câu chứa chữ em chạm */
    return { cau: cau, vi: /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(t), w: w, truoc: tr2.length ? tr2[tr2.length - 1] : '', sau: sa2.length ? sa2[0] : '', tr2: tr2, sa2: sa2 };
  }
  var CAM = 'input, textarea, select, button, a, label, [contenteditable], #ttO, #ttNut, .qno, .gap, .blank, .gapkey, #ntSlide, .ntThe';   /* VA-TRATUCAU-23-11: thầy «cho phép em tra nghĩa trong câu hỏi luôn» — tra được CHỮ CÂU HỎI; phương án / ô gõ / nút vẫn bấm chọn như thường (không bị chặn). Game Nối từ vẫn cấm. */
  function maBai(){ return (D.body && D.body.getAttribute('data-lesson')) || ''; }
  /* VA-TRATUSOI-24-11: ghi DANH TÍNH lúc tra (đổi người trước 60 giây không gán lượt của A cho B) · gửi hỏng thì trả lượt về hàng (không mất) */
  function ai(){ var id = null, lop = null; try { id = localStorage.getItem('stu:id'); lop = localStorage.getItem('stu:class'); } catch (_) {} return { id: id, lop: lop, bai: maBai() }; }
  function ghi(w, co){ var a = ai(); if (!a.id || !a.lop || !a.bai) return;
    HANG.push({ q: 'tra', w: String(w).slice(0, 40), co: co, s: (D.getElementById('cur') || {}).textContent || '', _ai: a.id + '|' + a.lop + '|' + a.bai }); if (HANG.length > 60) HANG.shift(); }
  var DANG_GUI = 0;   /* VA-TRATUSOI2-24-11: bộ đếm — nhiều danh tính gửi song song */
  function gui(){
    if (!HANG.length || DANG_GUI > 0) return;
    var nhom = {}, it = HANG.splice(0, HANG.length);
    it.forEach(function(x){ (nhom[x._ai] = nhom[x._ai] || []).push(x); });
    Object.keys(nhom).forEach(function(k){
      var p = k.split('|'), ds = nhom[k], sach = ds.map(function(x){ return { q: x.q, w: x.w, co: x.co, s: x.s }; });
      var an = D.hidden;   /* gửi lúc rời trang (keepalive): lỗi mạng có thể là máy chủ ĐÃ ghi mà trình duyệt không đọc được trả lời → không trả lô (tránh gửi trùng) */
      function tra(){ HANG = ds.concat(HANG).slice(-60); }
      try { DANG_GUI++; fetch(SB + '/rest/v1/submissions', { method: 'POST', keepalive: true, headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ student_id: p[0], class_id: p[1], lesson: 'BOARD-' + p[2] + '-TRA', right_cnt: 0, total_cnt: 0, blank_cnt: 0, items: sach, source: 'tratu' }) })
        .then(function(r){ DANG_GUI--; if (!r.ok) tra(); })['catch'](function(){ DANG_GUI--; if (!an) tra(); }); } catch (_) { DANG_GUI = Math.max(0, DANG_GUI - 1); tra(); }
    });
  }
  setInterval(gui, 60000);
  D.addEventListener('visibilitychange', function(){ if (D.hidden) gui(); });
  D.addEventListener('click', function(e){
    if (!BAT) return;
    var t = e.target;
    if (t && t.closest && t.closest('#ttO, #ttNut')) return;
    if (t && t.closest && t.closest(CAM)) { dong(); return; }
    if (W.__traTuChi && !(t && t.closest && t.closest(W.__traTuChi))) return;   /* VA-TRATUOT-23-11: trang đặt vùng cho phép (vd Ôn trường: chỉ bài đọc + lời thoại) */
    var c = chuTai(e.clientX, e.clientY); if (!c) return;
    /* VA-TRATUCAU-23-11 · thầy: «đừng kiểu bấm vào đáp án a b c nó chỉ tra từ thôi nhưng không chọn được» + «các lựa chọn a b c cho phép em tra từ luôn»
       → chạm PHƯƠNG ÁN (.qopt): KHÔNG chặn — đáp án vẫn được chọn như thường, ô nghĩa hiện thêm. Chỗ khác: chặn (chạm chữ chỉ để tra). */
    var laPA = !!(t && t.closest && t.closest('.qopt'));
    if (!laPA) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
    if (!TD && !LOI_TAI) { dong(); css(); var o2 = D.createElement('div'); o2.id = 'ttO';   /* VA-TRATUSOI2-24-11: đang tải lần đầu — báo, đừng im */
      o2.innerHTML = '<button type="button" class="ttX" aria-label="Đóng">✕</button><div class="ttK">Đang tải từ điển — em đợi 2 giây rồi chạm lại nhé.</div>';
      o2.addEventListener('click', function(ev){ ev.stopPropagation(); if (ev.target.closest('.ttX')) dong(); }); D.body.appendChild(o2); return; }
    if (!TD) { if (LOI_TAI) { taiTD(); dong(); css(); var o1 = D.createElement('div'); o1.id = 'ttO';
        o1.innerHTML = '<button type="button" class="ttX" aria-label="Đóng">✕</button><div class="ttK">Chưa tải được từ điển — đang thử lại, em chạm lại sau vài giây nhé.</div>';
        o1.addEventListener('click', function(ev){ ev.stopPropagation(); if (ev.target.closest('.ttX')) dong(); }); D.body.appendChild(o1); } return; }
    var k = tim(c.w.toLowerCase(), c.truoc, c.sau, c.tr2, c.sa2);
    if (!k && c.vi) { dong(); return; }
    var kh = khoaCau(t, c, k);
    if (kh) { ghi(c.w.toLowerCase(), 'khoa'); dong(); css(); var o0 = D.createElement('div'); o0.id = 'ttO';
      o0.innerHTML = '<button type="button" class="ttX" aria-label="Đóng">✕</button><div class="ttK">🔒 ' + kh + '</div>';
      o0.addEventListener('click', function(ev){ ev.stopPropagation(); if (ev.target.closest('.ttX')) dong(); }); D.body.appendChild(o0); return; }   /* chữ trong dòng tiếng Việt (âm không dấu) — không báo «chưa có» */
    ghi(k ? k[0] : c.w.toLowerCase(), !!k);
    var dn = danhNghia(k, c), bai = dn ? nghiaBai(k) : '';   /* ==VA-DANGHIA-29-11== */
    dong(); css();
    var o = D.createElement('div'); o.id = 'ttO';
    o.innerHTML = '<button type="button" class="ttX" aria-label="Đóng">✕</button>'
      + (k && String(k[0]).toLowerCase() !== c.w.toLowerCase() && String(k[0]).split(' ').length === 1 ? '<div class="ttK">' + esc(c.w) + ' → ' + esc(k[0]) + '</div>' : '')   /* VA-TRATUSOI-24-11: không âm thầm đổi chữ em chạm */
      + (k ? '<div><span class="ttW">' + esc(k[0]) + '</span><span class="ttI">' + esc(k[2] || '') + '</span><button type="button" class="ttL" aria-label="Nghe">🔊</button></div>'
           + (dn ? '<div class="ttN">' + (bai ? '<div class="ttB">📌 Trong bài: ' + esc(bai) + '</div>' : '')
                 + dn.map(function(x){ return '<div><span class="ttLo">' + esc(x[0]) + '</span>' + esc(x[1]) + (x[2] ? '<div class="ttE">' + esc(x[2]) + '</div>' : '') + '</div>'; }).join('')
                 + (!dn.some(function(x){ return x[2]; }) && k[3] ? '<div class="ttE">' + esc(k[3]) + '</div>' : '') + '</div>'   /* ==VA-GIAINGHIAANH-09-12== nghĩa Anh từng nghĩa (hoặc chung) dưới nghĩa Việt */
              : '<div class="ttV">' + esc(k[1] || '') + '</div>' + (k[3] ? '<div class="ttE">' + esc(k[3]) + '</div>' : ''))
         : '<div><span class="ttW">' + esc(c.w) + '</span><button type="button" class="ttL" aria-label="Nghe">🔊</button></div><div class="ttK">Từ này chưa có trong từ điển của khoá — em hỏi thầy nhé.</div>');
    o.addEventListener('click', function(ev){ ev.stopPropagation(); var b = ev.target.closest('button'); if (!b) return;
      if (b.classList.contains('ttX')) dong(); else if (b.classList.contains('ttL')) nghe(k ? k[0] : c.w); });
    D.body.appendChild(o);
  }, true);
  /* ==VA-TRATUKHOA-23-11== thầy 23/11: chặn tra ở CÂU HỎI NGHĨA TỪ (kiểu «treasure nghĩa là gì?») — tự nhận, không phải đánh dấu từng câu trên 500 trang:
     trong một câu chấm ([data-qn] · .qitem · .crow · .tfrow):
     ① slide nhãn từ vựng (Vocabulary / Từ vựng / meaning / nghĩa) hoặc phương án có chữ Việt (chọn nghĩa Việt) → khoá CẢ câu;
     ② còn lại: từ chạm là TỪ TRÊN THẺ của chính bài (.vcard[data-w]) → khoá TỪ ấy (câu đang kiểm từ vừa học). Chữ khác vẫn tra được.
     Chạm phương án vẫn CHỌN được (không chặn cú chạm) — chỉ ô nghĩa đổi thành lời nhắc. */
  var VI_RE = /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i, NHAN_TV = /vocab|từ vựng|tu vung|meaning|nghĩa/i;   /* bỏ «word»: bắt nhầm «which wh-word?» (câu ngữ pháp) — đo 23/11 */
  function theTu(){ var o = {}; [].forEach.call(D.querySelectorAll('.vcard[data-w]'), function(e){ o[String(e.getAttribute('data-w')).toLowerCase().trim()] = 1; }); return o; }
  /* VA-TRATUSOI-24-11: lời «làm xong rồi tra» phải THẬT — câu đã nằm trong bài nộp (hs:danop:<bài>, cổng của chỉ chỗ đáp án) hoặc bản thầy (body.ans) thì mở.
     Câu kiểm nghĩa bằng định nghĩa tiếng Anh mà máy không tự nhận ra → trang gắn data-khoatra lên khung câu. */
  function daNop(cau){
    if (D.body && D.body.classList.contains('ans')) return true;
    var q = cau.getAttribute('data-qn') || ((cau.closest('[data-qn]') || {}).getAttribute ? cau.closest('[data-qn]').getAttribute('data-qn') : '');
    if (!q) return false;
    try { var ds = JSON.parse(localStorage.getItem('hs:danop:' + maBai()) || '[]'); return Array.isArray(ds) && ds.map(String).indexOf(String(q)) >= 0; } catch (_) { return false; }
  }
  function khoaCau(t, c, k){
    var cau = t && t.closest && t.closest('[data-qn], .qitem, .crow, .tfrow, [data-khoatra]'); if (!cau) return '';
    if (daNop(cau)) return '';
    var duoc = typeof W.__ghiNop === 'function' && !!(cau.getAttribute('data-qn') || cau.closest('[data-qn]')), hen = duoc ? ' Nộp câu này rồi tra được.' : '';
    var sc = cau.closest('section'), nhan = sc ? (sc.getAttribute('data-label') || '') : '';
    var paVi = [].some.call(cau.querySelectorAll('.qopt'), function(x){ return VI_RE.test(x.textContent || ''); });
    if (NHAN_TV.test(nhan) || paVi || cau.closest('[data-khoatra]')) return 'Câu này đang kiểm nghĩa từ nên tạm khoá tra ở đây — em tự nghĩ trước nhé.' + hen;
    var the = theTu(), w = c.w.toLowerCase(), ds = [w, c.truoc ? c.truoc + ' ' + w : '', c.sau ? w + ' ' + c.sau : ''].concat(goc(w));
    if (k) ds.push(String(k[0]).toLowerCase());
    for (var i = 0; i < ds.length; i++) if (ds[i] && the[ds[i]]) return '«' + esc(c.w) + '» là từ vừa học trong bài — tạm khoá tra ở câu này, em tự nhớ nhé.' + hen;
    return '';
  }
  /* ==VA-DANGHIA-29-11== từ đa nghĩa: phần tử thứ 6 của mục = [[loại, nghĩa], …] (hay gặp nhất trước). Chỉ cho CHỮ LẺ (cụm đã có nghĩa riêng).
     Chữ chạm dạng -ed/-ing khác gốc, hoặc đứng sau to / can / will / should… → nghĩa động từ lên đầu (vẫn hiện đủ). */
  var TRUOC_DT = /^(to|can|could|will|would|shall|should|must|may|might|don't|doesn't|didn't|won't|can't|cannot|let's)$/;
  function danhNghia(k, c){
    if (!k || !Array.isArray(k[5]) || !k[5].length || String(k[0]).trim().split(/\s+/).length > 1) return null;
    var ds = k[5].filter(function(x){ return Array.isArray(x) && x.length >= 2 && x[1]; }).map(function(x){ return [String(x[0]), String(x[1]), x[2] ? String(x[2]) : '']; });   /* VA-GIAINGHIAANH-09-12 */
    if (!ds.length) return null;
    var w = c.w.toLowerCase(), dt = (w !== String(k[0]).toLowerCase() && /(ed|ing)$/.test(w)) || TRUOC_DT.test(c.truoc || '');
    var goc0 = ds.slice();
    if (dt) ds = ds.filter(function(x){ return x[0] === 'động từ'; }).concat(ds.filter(function(x){ return x[0] !== 'động từ'; }));
    /* ==VA-NGHIACAU-10-12== thầy 10/12 «dữ liệu này là để cung cấp nghĩa sát với ngữ cảnh»: câu em đang đọc có trong sổ tu-nghia-cau.json
       (đo sẵn từ loại của từ trong ĐÚNG câu ấy trên bài) → đưa nghĩa hợp ngữ cảnh lên đầu. Không có trong sổ → giữ cách cũ. */
    try { var m = NC && NC[String(k[0]).toLowerCase()];
      if (m && c.cau) { var h = ',' + m + ',', g = ',' + bamCau(c.cau) + ':', i = h.indexOf(g);
        if (i >= 0) { var x = goc0[+h.slice(i + g.length).split(',')[0]]; if (x) ds = [x].concat(ds.filter(function(y){ return y !== x; })); } } } catch (_) {}
    return ds;
  }
  var NC = null, NC_TAI = false;   /* VA-NGHIACAU-10-12: sổ nghĩa theo câu — tải sau từ điển, lỗi thì thôi */
  function taiNC(){ if (NC_TAI) return; NC_TAI = true; try { fetch('tu-nghia-cau.json').then(function(r){ return r.ok ? r.json() : null; }).then(function(j){ if (j && j.m) NC = j.m; })['catch'](function(){}); } catch (_) {} }
  function bamCau(s){ s = String(s).toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
    var b = W.TextEncoder ? new W.TextEncoder().encode(s) : unescape(encodeURIComponent(s)).split('').map(function(ch){ return ch.charCodeAt(0); }), h = 0x811c9dc5;
    for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
  function nghiaBai(k){   /* nghĩa trên THẺ TỪ VỰNG của chính trang này (nếu có) — nghĩa của bài đang học */
    var w = String(k[0]).toLowerCase().trim(), ds = D.querySelectorAll('.vcard[data-w][data-vi]');
    for (var i = 0; i < ds.length; i++) if (String(ds[i].getAttribute('data-w')).toLowerCase().trim() === w) return ds[i].getAttribute('data-vi') || '';
    return '';
  }
  function gan(){ if (!D.body) return setTimeout(gan, 300); nut(); ve(); }
  function coVung(){ if (!W.__traTuChi) return true; var ds = D.querySelectorAll(W.__traTuChi);
    for (var i = 0; i < ds.length; i++) if (ds[i].offsetParent !== null) return true; return false; }
  /* ==VA-TRATUDN-29-11== thầy 29/11: nút đè ô dán link tiến bộ ở màn ĐĂNG NHẬP → «Gỡ nút này ở chế độ đăng nhập».
     Đang đăng nhập = #stuName.on / #stuCode.on (trang bài A1·A2·B1, không bị CSS ẩn) · có #giaMa (GIA) · ô dán link đang được chạm (lam-*). */
  var O_DAN = '[data-chilink="o"], [data-danmo="o"], #giaMaO';
  function dangNhap(){
    var ds = ['stuName', 'stuCode', 'giaMa'];
    for (var i = 0; i < ds.length; i++) { var g = D.getElementById(ds[i]); if (!g) continue;
      if (ds[i] !== 'giaMa' && !g.classList.contains('on')) continue;
      try { if ((W.getComputedStyle(g) || {}).display === 'none') continue; } catch (_) {}
      return true; }
    var a = D.activeElement; try { if (a && a.matches && a.matches(O_DAN)) return true; } catch (_) {}
    return false; }
  /* ==VA-TRATUNT-02-12== thầy 02/12 (ảnh slide 6/21 «🔗 Nối từ với nghĩa», nút đè «▶ Bắt đầu»): «bỏ nút tra từ khỏi tất cả các slide game nối từ».
     Slide game nối từ = section đang mở có id ntSlide / data-nt-moi (khuôn game nối từ) → ẩn nút, tắt tra. */
  function slideGame(){ var s = D.querySelector('section.slide.on');
    /* ==VA-WHVUA-23-12== thầy 23/12 (Word Hunt A2 RW Ch1 L4): «bỏ luôn từ điển khỏi phần game này nhé». Bản đầu chỉ bài ấy; thầy duyệt 23/12 21:03 → mọi bài. */
    if (s && s.classList.contains('dictSlide') && s.getAttribute('data-dict-kieu') === 'tim') return true;
    return !!(s && (s.id === 'ntSlide' || s.hasAttribute('data-nt-moi'))); }
  function capNhat(){ if (!D.body) return; if (!D.getElementById('ttNut')) { nut(); ve(); }
    var n = D.getElementById('ttNut'), co = coVung() && !dangNhap() && !slideGame();   /* VA-TRATUOT-23-11: trang có vùng cho phép mà vùng ấy chưa mở → ẩn nút, tắt tra */
    if (n && (n.style.display === 'none') === co) { n.style.display = co ? '' : 'none'; if (!co && BAT) { BAT = false; ve(); dong(); } } }
  gan(); setInterval(capNhat, 1500);   /* trang dựng lại thì gắn lại nút */
  var _hen = 0; function henCN(){ if (_hen) return; _hen = (W.requestAnimationFrame || setTimeout)(function(){ _hen = 0; capNhat(); }); }
  D.addEventListener('focusin', henCN, true); D.addEventListener('focusout', function(){ setTimeout(capNhat, 0); }, true);
  try { new MutationObserver(function(ms){ for (var i = 0; i < ms.length; i++) { var m = ms[i], t = m.target;
      if (m.type === 'attributes' ? (t.id === 'stuName' || t.id === 'stuCode' || t.tagName === 'SECTION') : (t === D.body)) { henCN(); return; } } })
    .observe(D, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); } catch (_) {}   /* ==VA-RAOHTML5-19-12== */
  capNhat();
  W.__traTu = { tai: taiTD, td: function(){ return TD; },   /* ==VA-DICTNGHIA-09-12== khối nghĩa đáp án Dictation gọi tải + đọc từ điển */
                dangNhap: dangNhap, capNhat: capNhat, tim: tim, goc: goc, danhNghia: danhNghia, khoiChu: khoiChu, bamCau: bamCau, nc: function(m){ NC = m; }, chuTai: chuTai, so: function(){ return TD ? Object.keys(TD).length : 0; }, hang: function(){ return HANG.slice(); }, gui: gui, nap: function(o, kg){ TD = o; KG = {}; (kg || []).forEach(function(x){ KG[x] = 1; }); ve(); } };   /* bài kiểm */
})();

/* ── khoi_buoctoi.js ── */
/* ==VA-BUOCTOI2-23-11== bấm ô bước «1 · model / 2 · prepare / 3 · answer / 4 · check» của phần nói 4 bước → tới slide của bước ấy.
   Mang từ VA-BUOCTOI-21-11 (A2 LS L1 Ch3–Ch8) sang khuôn .vaNoi4B (nút [data-n4-tab] mang data-buoc-toi="<số slide>").
   Deck thầy: window.__denSlide(i) (đặt __uiClickAt = 0 trước — cú bấm trong slide làm show() bỏ qua 350 ms); trang em: #N + hashchange.
   Bắt ở pha capture trên document: khung .vaNoi4B chặn click ở pha nổi (stopPropagation) nên phải bắt trước nó.
   Con trỏ tay: máy phần nói đặt style.cursor = 'default' cho nút tab lúc gắn → khi rê chuột vào ô có data-buoc-toi thì đặt lại 'pointer'.
   Dùng chung khoá window.__buocToi với VA-BUOCTOI-21-11: trang nào đã có khối cũ thì khối này không chạy lại phần bấm. */
(function(){
  var W = window, D = document;
  if (!W.__buocToiTay) {
    W.__buocToiTay = 1;
    D.addEventListener('mouseover', function(e){
      var b = e.target && e.target.closest ? e.target.closest('[data-buoc-toi]') : null;
      if (b && b.style.cursor !== 'pointer') b.style.cursor = 'pointer';
    }, true);
  }
  if (W.__buocToi) return; W.__buocToi = 1;
  D.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('[data-buoc-toi]') : null;
    if (!b) return;
    var k = parseInt(b.getAttribute('data-buoc-toi'), 10); if (!(k >= 1)) return;
    e.preventDefault(); e.stopPropagation();
    if (typeof W.__denSlide === 'function') { W.__uiClickAt = 0; W.__denSlide(k - 1); return; }
    try { location.hash = '#' + k; W.dispatchEvent(new HashChangeEvent('hashchange')); } catch (_) {}
  }, true);
})();

/* ── khoi_navgon.js ── */
/* ==VA-NAVGON-23-11== thanh dưới trang bài (điện thoại): nút «📤 Nộp bài» không tràn mép phải + nút theo thầy / tự đi khác nhau RÕ.
   Thầy 23/11 (ảnh điện thoại hoc-grammar-02, khoanh thanh 🔗 ‹ 5/18 › ⚙ 📤 Nộp bài): «nút nộp bài bị tràn và nút theo thầy/tự đi ở 2 chế độ không khác
   nhau lắm nên học trò sẽ không biết nó là gì».
   Gốc lỗi (đo trên trang): luật VA-TUONGPHAN-19-10 thu nút #theoNut về biểu tượng ::before '🔗' cho CẢ «theo thầy» lẫn «tự đi» (chỉ «khoá» đổi 🔒) →
   hai chế độ cùng một hình. Màn ~350px: 🔗46 + ‹56 + trang + ›56 + ⚙ + Nộp bài ≈ 380px → Nộp bài lòi ra ngoài.
   Sửa (chỉ CSS, chỉ màn ≤ 430px, chỉ body.student): nút chế độ = biểu tượng + chữ nhỏ bên dưới — «🔗 / theo thầy» nền xanh ngọc · «🔓 / tự đi» viền vàng
   nét đứt · «🔒 / thầy khoá»; bộ chọn viết «#nav#nav» để thắng các luật !important cũ của trang (đo 23/11: luật cùng độ ưu tiên nằm sau trong trang thắng); ‹ › gọn 38px, ⚙ 40px, Nộp bài chữ 13px. data-tt do ttTheo() sẵn có của trang gắn (theo · tudi · khoa). */
(function () {
  var D = document, CSS =
    '@media (max-width:430px){' +
    'html body.student #nav#nav{gap:3px !important;padding-left:6px !important;padding-right:6px !important;}' +
    'html body.student #nav#nav #cL,html body.student #nav#nav #cR{min-width:38px !important;width:38px !important;padding:0 !important;flex:0 0 38px !important;}' +
    'html body.student #nav#nav #cSet{min-width:40px !important;width:40px !important;padding:0 !important;flex:0 0 40px !important;}' +
    'html body.student #nav#nav .pg{font-size:14px !important;padding:0 2px !important;}' +
    'html body.student #nav#nav #cSend{font-size:13px !important;padding:0 8px !important;}' +
    'html body.student #nav#nav #theoNut{min-width:52px !important;width:52px !important;flex:0 0 52px !important;display:flex !important;flex-direction:column !important;' +
      'align-items:center !important;justify-content:center !important;line-height:1 !important;border-radius:12px !important;}' +
    'html body.student #nav#nav #theoNut::before{font-size:18px !important;}' +
    'html body.student #nav#nav #theoNut::after{content:"theo thầy";display:block;font-size:9.5px;font-weight:800;margin-top:3px;letter-spacing:0;white-space:nowrap;}' +
    'html body.student #nav#nav #theoNut:not([data-tt="tudi"]):not([data-tt="khoa"]){background:#0e5f57 !important;border:2px solid #3ee8d3 !important;color:#c9fff7 !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="tudi"]{background:rgba(244,192,79,.12) !important;border:2px dashed #f4c04f !important;color:#ffe08a !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="tudi"]::before{content:"🔓" !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="tudi"]::after{content:"tự đi";}' +
    'html body.student #nav#nav #theoNut[data-tt="khoa"]::after{content:"thầy khoá";}' +
    '}' +
    /* ==VA-NOPPHAN-22-12== ở nhà nút dài hơn: «📤 Nộp phần này» + dấu ✓ cạnh số trang → tràn 12–32px ở màn 360/375 (đo 22/12) → cho xuống hai dòng, trần 97px */
    '@media (max-width:400px){html body.student #nav#nav #cSend{white-space:normal !important;max-width:97px !important;min-width:0 !important;line-height:1.15 !important;}}' +
    /* màn rất hẹp (≤ 345px, đo 23/11: 320px vẫn tràn 31px) → nút nộp chỉ còn «📤 Nộp», nút chế độ 46px */
    '@media (max-width:345px){html body.student #nav#nav{gap:2px !important;padding-left:4px !important;padding-right:4px !important;}' +
    'html body.student #nav#nav #theoNut{min-width:46px !important;width:46px !important;flex:0 0 46px !important;}' +
    'html body.student #nav#nav #cSend{font-size:0 !important;padding:0 8px !important;}' +
    'html body.student #nav#nav #cSend::before{content:"📤 Nộp";font-size:13px;}}';
  /* trang bài là gói bundler: tải xong nó thay cả documentElement → thẻ style gắn sớm có thể mất → dò lại mỗi 1,5 giây (như khối Tra từ) */
  function gan() { if (D.getElementById('cssNavGon')) return; var c = D.createElement('style'); c.id = 'cssNavGon'; c.textContent = CSS; (D.head || D.documentElement).appendChild(c); }
  gan(); setInterval(gan, 1500);
})();

/* ── khoi_visaoa1.js ── */
/* ==VA-VISAOA1-24-11== «💡 VÌ SAO?» CHO TRANG BÀI A1 — phần MÃ (dùng chung), phần DỮ LIỆU nướng riêng vào từng trang.
   Thầy 24/11: «làm thử 1 chương trước xong cho soi nhé» — lời giải A1 Chương 1 (8 bài).
   · Dữ liệu: mỗi trang hoc-a1-* có lời giải mang một khối nhỏ `window.__VISAO_A1 = {bai, cau:{khoá:{…}}}` đứng NGAY TRƯỚC dòng nạp
     file chung (nướng bằng _Chung/ma nguon (deck Tong Quat)/va_visao_a1.py từ Khoa A1/6 - Du Lieu Lop/loi-giai-a1-*.json).
     Trang không có khối ấy (A2 · B1 · GIA · bài A1 chưa soạn) → mã này KHÔNG làm gì.
   · Khác khối A2 (VA-VISAOWEB-03-09, chỉ biết .qopt): A1 có cả ô điền .gap[data-a] và ô xếp chữ .blank[data-w].
     Khoá câu: «data-q» cho câu chọn; «c<số câu>» cho ô điền / xếp chữ (ô ấy không có data-q; data-qn có chỗ thiếu, có chỗ một
     khung ôm hai ô — đo 24/11 RW Ch1 L3 câu 13–16). Số câu → ô: ô chấm ĐẦU TIÊN đứng sau <span class="qno"> trong cùng slide.
     va_visao_a1.py chặn lúc dựng: khoá nào không tìm ra ô, hoặc đáp án lời giải ≠ đáp án máy chấm hiện tại → không ghi trang.
   · Cổng y A2 (thầy chốt 03/09): ở nhà (?nha=1) · làm hết các câu có lời giải trên slide · đã bấm 📤 Nộp bài. */
(function () {
  if (window.__viSaoA1) return;
  var DL = window.__VISAO_A1;
  if (!DL || !DL.cau || window.__viSaoWeb) return;
  window.__viSaoA1 = 1;
  var VI = DL.cau, D = document;

  function norm(t){ return String(t||'').trim().toLowerCase().replace(/[‘’ʼ´`]/g,"'").replace(/[.,!?;:]+$/,'').replace(/\s+/g,' ').trim(); }

  /* ── bản đồ khoá → ô chấm, dựng lại mỗi lượt (bundler thay cây DOM lúc nạp) ── */
  function banDo() {
    var m = {};
    [].forEach.call(D.querySelectorAll('#page section.slide'), function (sec) {
      var cur = null, xong = {};
      [].forEach.call(sec.querySelectorAll('.qno, .qopt[data-q], .gap[data-a], .blank[data-w]'), function (e) {
        if (e.classList.contains('qno')) { cur = e; return; }
        if (!cur) return;
        var so = (cur.textContent || '').trim();
        if (xong[so]) return;
        var k, loai, os = null;
        if (e.classList.contains('qopt')) {
          var q = e.getAttribute('data-q');
          os = sec.querySelectorAll('.qopt[data-q="' + q + '"]');
          if ([].some.call(os, function (o) { return o.hasAttribute('data-nocham'); })) return;
          k = q; loai = 'chon';
        } else { k = 'c' + so; loai = e.classList.contains('gap') ? 'dien' : 'xep'; }
        xong[so] = 1;
        if (VI[k] && !m[k]) m[k] = { el: e, os: os, loai: loai, sec: sec, qno: cur };
      });
    });
    return m;
  }
  var BD = {};
  function o(k) { return BD[k] || null; }

  function daLam(k) {
    var x = o(k); if (!x) return false;
    if (x.loai === 'chon') return [].some.call(x.os, function (y) { return y.classList.contains('sel'); });
    if (x.loai === 'dien') return !!String(x.el.value || '').trim();
    return !!x.el.getAttribute('data-placed');
  }
  /* true / false / null (= bỏ trống) — chấm y luật trang (collectAll · __chamNhom) */
  function dung(k) {
    var x = o(k); if (!x) return null;
    if (x.loai === 'chon') {
      try {
        if (typeof window.__chamNhom === 'function') {
          var kq = window.__chamNhom(x.os);
          if (kq === 'chua' || kq === 'khong') return null;
          return kq === 'dung';
        }
      } catch (_) {}
      var c = [].filter.call(x.os, function (y) { return y.classList.contains('sel'); })[0];
      return c ? c.hasAttribute('data-ok') : null;
    }
    if (x.loai === 'dien') {
      var v = String(x.el.value || '').trim(); if (!v) return null;
      return (x.el.getAttribute('data-a') || '').split('|').map(norm).indexOf(norm(v)) > -1;
    }
    var p = x.el.getAttribute('data-placed'); if (!p) return null;
    return norm(p) === norm(x.el.getAttribute('data-w'));
  }
  function cungSlide(k) {
    var x = o(k); if (!x) return [k];
    return Object.keys(BD).filter(function (m) { return BD[m].sec === x.sec; });
  }
  function xongSlide(k) {
    var ds = cungSlide(k);
    for (var i = 0; i < ds.length; i++) if (!daLam(ds[i])) return false;
    return ds.length > 0;
  }
  function maBai() { return (D.body && D.body.getAttribute('data-lesson')) || ''; }
  function oNha() {
    try { if (window.__oNha) return true; } catch (_) {}
    try { if (/[?&]nha=1/.test(location.search || '')) return true; } catch (_) {}
    return false;
  }
  function daBamNop() {
    try { var v = localStorage.getItem('hs:danop:' + maBai()); return !!v && v !== '[]'; } catch (_) { return false; }
  }
  /* ==VA-VISAONGHE-28-11== bài có cổng nghe (data-nghe-nhom, khoi_ngheca2): câu trong dải nghe chỉ mở khi cổng mở —
     không mở lời giải Listen 1 trước khi em nộp Listen 2 (trước đây chỉ chặn bằng dữ liệu). */
  function qnCua(k) {
    var x = o(k), e = x && (x.el || (x.os && x.os[0]));
    var c = e && e.closest && e.closest('[data-qn]');
    if (c) return c.getAttribute('data-qn');
    var m = /^[qc](\d+)$/.exec(k); return m ? m[1] : null;
  }
  function ngheMo(k) {
    try {
      var G = window.__ngheCa2; if (!G || typeof G.moCau !== 'function') return true;
      var q = qnCua(k); return q == null || G.moCau(q);
    } catch (_) { return true; }
  }
  function moDuoc(k) {
    if (!oNha()) return false;
    if (!ngheMo(k)) return false;
    try { if (D.body.classList.contains('ans')) return true; } catch (_) {}
    try { if (typeof window.__dangLuyenLai === 'function' && window.__dangLuyenLai()) return true; } catch (_) {}
    return daBamNop() && xongSlide(k);
  }

  var hop = null;
  function dong() { if (hop) { hop.remove(); hop = null; } }
  function moHop(noi) {
    dong();
    hop = D.createElement('div');
    hop.setAttribute('data-visao-hop', '1');
    hop.style.cssText = 'position:fixed;inset:6% 5%;z-index:2147483600;overflow:auto;'
      + 'background:rgba(14,26,42,.985);border:3px solid #3ee8d3;border-radius:22px;'
      + 'padding:20px 22px;color:#eaf6ff;font:17px/1.6 Calibri,Arial,sans-serif;'
      + 'box-shadow:0 24px 70px rgba(0,0,0,.6)';
    hop.innerHTML = noi
      + '<button data-visao-dong="1" style="display:block;width:100%;margin-top:18px;'
      + 'padding:11px 16px;border-radius:999px;border:2px solid rgba(255,255,255,.35);'
      + 'background:transparent;color:#eaf6ff;font:900 17px Calibri,Arial,sans-serif;'
      + 'cursor:pointer">✕ Đóng</button>';
    hop.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (ev.target.closest('[data-visao-dong]')) dong();
    });
    D.body.appendChild(hop);
  }
  function chuThe(t) {
    return '<span style="display:inline-block;margin:2px 6px 2px 0;padding:4px 12px;'
      + 'border-radius:999px;background:rgba(62,232,211,.16);border:1px solid #3ee8d3;'
      + 'color:#3ee8d3;line-height:1.25"><b style="font-size:15px">' + t.en + '</b>'
      + '<span style="display:block;font-size:12px;opacity:.85">' + t.vi + '</span></span>';
  }
  function nhan(k) {
    var x = o(k);
    if (x && x.loai === 'dien') return 'Em viết';
    if (x && x.loai === 'xep') return 'Em đặt';
    return '';
  }
  function emLam(k) {
    var x = o(k); if (!x) return '';
    if (x.loai === 'dien') return String(x.el.value || '').trim();
    if (x.loai === 'xep') return x.el.getAttribute('data-placed') || '';
    return '';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function nhac(k) {
    if (oNha() && !ngheMo(k)) {
      var laDoc = /RW/.test(maBai());   /* VA-NHACDOC-24-12: bài ĐỌC (B1 RW Midterm, Final) mà máy lại nhắc «phần nghe» (#389 ②, thầy duyệt 24/12) */
      moHop('<div style="text-align:center;font-size:44px">' + (laDoc ? '📖' : '🎧') + '</div>'
        + '<div style="text-align:center;font-size:22px;font-weight:800;margin-top:6px">Em nộp đủ các phần ' + (laDoc ? 'của bài đọc' : 'nghe') + ' đã nhé</div>'
        + '<div style="text-align:center;color:#9fc4bd;margin-top:8px">Nộp hết các phần của bài ' + (laDoc ? 'đọc' : 'nghe') + ' này rồi lời giải mới mở.</div>');
      return;
    }
    var thieu = !xongSlide(k);
    moHop('<div style="text-align:center;font-size:44px">' + (thieu ? '✍' : '📤') + '</div>'
      + '<div style="text-align:center;font-size:22px;font-weight:800;margin-top:6px">'
      + (thieu ? 'Em làm hết các câu trong phần này đã nhé' : 'Em bấm 📤 Nộp bài rồi xem nhé') + '</div>'
      + '<div style="text-align:center;color:#9fc4bd;margin-top:8px">'
      + (thieu ? 'Làm xong cả phần rồi bấm 📤 Nộp bài — lúc đó thầy mở lời giải cho em.' : 'Nộp xong là xem được ngay.') + '</div>');
  }

  function moCau(k) {
    BD = banDo();
    var v = VI[k]; if (!v) return;
    if (!moDuoc(k)) { nhac(k); return; }
    var kq = dung(k);
    if (kq === null) {
      moHop('<div style="text-align:center;font-size:44px">⭕</div>'
        + '<div style="text-align:center;font-size:22px;font-weight:800;margin-top:6px">Câu này em bỏ trống</div>'
        + '<div style="text-align:center;color:#9fc4bd;margin-top:8px">Em thử làm câu này rồi xem lời giải nhé.</div>');
      return;
    }
    var vi = (nhan(k) && !kq) ? '<div style="margin-bottom:6px;color:#f8c95c">' + nhan(k) + ': <b>' + esc(emLam(k)) + '</b></div>' : '';
    var bc = v.bang_chung ? '<div style="margin:0 0 14px;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.06);'
      + 'border-left:4px solid #3ee8d3"><div style="font-size:14px;color:#9fc4bd;font-weight:800">' + (v.nguon || '📘 Trên slide') + '</div>'
      + '<i>«' + v.bang_chung + '»</i></div>' : '';
    moHop(
      '<div style="font-size:15px;letter-spacing:.12em;text-transform:uppercase;'
      + 'color:' + (kq ? '#4fdd80' : '#f8c95c') + ';font-weight:800">'
      + (kq ? '✓ Em làm đúng câu này' : '✗ Câu này em làm chưa đúng') + '</div>'
      + '<div style="font-size:21px;font-weight:800;margin:10px 0 4px">' + v.cau + '</div>'
      + vi
      + '<div style="margin-bottom:12px">Đáp án: <b style="color:#4fdd80">' + v.dung + '</b></div>'
      + '<div style="margin-bottom:12px">' + chuThe(v.the) + '</div>'
      + bc
      + '<div style="font-weight:800;color:#3ee8d3;margin-bottom:6px">Nghĩ theo từng bước</div>'
      + v.buoc.map(function (b, i) { return '<div style="margin:6px 0 6px 4px"><b>' + (i + 1) + '.</b> ' + b + '</div>'; }).join('')
      + '<div style="margin-top:16px;padding:12px 14px;border-radius:14px;'
      + 'background:rgba(248,201,92,.10);border:1px solid rgba(248,201,92,.5)">'
      + '<div style="font-weight:800;color:#f8c95c;margin-bottom:5px">'
      + (v.nhieu ? ((o(k) && o(k).loai !== 'chon') ? 'Dễ nhầm: “' + v.nhieu + '”' : 'Vì sao nhiều em chọn “' + v.nhieu + '”?') : 'Em thường hụt ở đâu?')   /* VA-SOILGB1C1-28-11: ô gõ — «Dễ nhầm», máy không biết em gõ gì */
      + '</div>' + v.vi_sao_sai + '</div>');
  }

  function moPhieu(k0) {
    BD = banDo();
    var theo = {}, chuaLam = 0, mo = 0;
    cungSlide(k0).forEach(function (k) {
      if (!moDuoc(k)) return;
      mo++;
      var kq = dung(k);
      if (kq === null) { chuaLam++; return; }
      var t = VI[k].the.en + ' · ' + VI[k].the.vi;
      if (!theo[t]) theo[t] = { dung: 0, sai: 0 };
      theo[t][kq ? 'dung' : 'sai']++;
    });
    if (!mo) { nhac(k0); return; }
    var ten = Object.keys(theo);
    if (!ten.length) {
      moHop('<div style="text-align:center;font-size:44px">⭕</div><div style="text-align:center;font-size:22px;font-weight:800;margin-top:6px">Phần này em bỏ trống hết</div>');
      return;
    }
    ten.sort(function (a, b) { return theo[b].sai - theo[a].sai; });
    var than = '<div style="text-align:center;font-size:44px">📊</div>'
      + '<div style="text-align:center;font-size:24px;font-weight:800;color:#3ee8d3;margin:4px 0 14px">Em hụt ở đâu?</div>';
    ten.forEach(function (t) {
      var x = theo[t], tong = x.dung + x.sai;
      var mau = x.sai === 0 ? '#4fdd80' : (x.sai >= x.dung ? '#ff7a59' : '#f8c95c');
      than += '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-weight:700">'
        + '<span>' + t + '</span><span style="color:' + mau + '">' + x.dung + '/' + tong + '</span></div>'
        + '<div style="height:9px;border-radius:99px;background:rgba(255,255,255,.12);margin-top:5px;overflow:hidden">'
        + '<div style="height:100%;width:' + Math.round(x.dung * 100 / tong) + '%;background:' + mau + '"></div></div></div>';
    });
    var yeu = ten.filter(function (t) { return theo[t].sai > 0; });
    than += '<div style="margin-top:16px;padding:12px 14px;border-radius:14px;background:rgba(62,232,211,.10);border:1px solid rgba(62,232,211,.45)">'
      + (yeu.length ? 'Chỗ cần luyện thêm: <b>' + yeu[0] + '</b>. Bấm 💡 ở từng câu sai để xem vì sao nhé.'
                    : 'Các câu đều đúng — em nắm chắc phần này rồi.') + '</div>';
    if (chuaLam) than += '<div style="margin-top:10px;color:#9fc4bd;text-align:center">Còn <b>' + chuaLam + '</b> câu em chưa làm.</div>';
    moHop(than);
  }

  function dungNut() {
    if (!oNha()) return;                       /* trên lớp: không mọc gì */
    BD = banDo();
    var secs = [];
    Object.keys(BD).forEach(function (k) {
      var x = BD[k];
      if (secs.indexOf(x.sec) < 0) secs.push(x.sec);
      if (D.querySelector('[data-visao-a1="' + k + '"]')) return;
      var b = D.createElement('button');
      b.type = 'button';
      b.setAttribute('data-visao-a1', k);
      b.textContent = '💡';
      b.title = 'Vì sao? (mở sau khi em nộp bài)';
      b.style.cssText = 'margin-left:8px;border-radius:999px;width:34px;height:34px;padding:0;'
        + 'border:2px solid rgba(62,232,211,.55);background:rgba(62,232,211,.12);'
        + 'color:#3ee8d3;font-size:16px;cursor:pointer;vertical-align:middle';
      if (x.loai === 'chon') {
        /* như khối A2 (chạy từ 03/09): gắn vào CHA của ô chọn (.qitem / .tfwrap), không chen vào .qt — chữ câu hỏi giữ sạch */
        (x.el.closest('.crow') || x.el.parentNode).appendChild(b);
      } else {
        var sau = x.el.nextSibling;
        if (sau && sau.classList && sau.classList.contains('gapwarn')) sau = sau.nextSibling;
        x.el.parentNode.insertBefore(b, sau);
      }
    });
    secs.forEach(function (sec) {
      if (sec.querySelector('[data-visao-a1-phieu]')) return;
      var k0 = Object.keys(BD).filter(function (k) { return BD[k].sec === sec; })[0];
      var p = D.createElement('button');
      p.type = 'button';
      p.setAttribute('data-visao-a1-phieu', k0);
      p.textContent = '📊 Em hụt ở đâu?';
      p.style.cssText = 'margin-top:12px;padding:9px 18px;border-radius:999px;border:2px solid #3ee8d3;'
        + 'background:rgba(62,232,211,.14);color:#3ee8d3;font:800 17px Calibri,Arial,sans-serif;cursor:pointer';
      sec.appendChild(p);
    });
    /* ==VA-PHIEUCHUANOP-27-12== «📊 Em hụt ở đâu?» chỉ hiện khi phần ấy đã nộp, y trang A2 (VA-HSDOT1 ③): trước đó bấm vào cũng chỉ ra lời nhắc */
    [].forEach.call(D.querySelectorAll('[data-visao-a1-phieu]'), function (p) {
      var hien = nopPhan(p.getAttribute('data-visao-a1-phieu')); if ((p.style.display === 'none') === hien) p.style.display = hien ? '' : 'none';
    });
  }
  function nopPhan(k0) {   /* có câu nào của phần này trong bài đã nộp, hay lời giải đang mở (thầy mở đáp án, em đang luyện lại) */
    var ds = cungSlide(k0), a = null; if (ds.some(moDuoc)) return true;
    try { a = JSON.parse(localStorage.getItem('hs:danop:' + maBai()) || '[]'); } catch (_) { return true; }
    if (!Array.isArray(a)) return true; a = a.map(String);
    return ds.some(function (k) { var q = qnCua(k); return q != null && a.indexOf(String(q)) >= 0; });
  }

  D.addEventListener('click', function (ev) {
    if (!ev.target || !ev.target.closest) return;
    var b = ev.target.closest('[data-visao-a1]');
    if (b) { ev.stopPropagation(); ev.preventDefault(); moCau(b.getAttribute('data-visao-a1')); return; }
    var q = ev.target.closest('[data-visao-a1-phieu]');
    if (q) { ev.stopPropagation(); moPhieu(q.getAttribute('data-visao-a1-phieu')); }
  }, true);

  dungNut();
  setInterval(dungNut, 1000);
  window.__viSaoA1Thu = { moCau: moCau, moPhieu: moPhieu, dung: dung, moDuoc: moDuoc, oNha: oNha, daBamNop: daBamNop,
                          xongSlide: xongSlide, cungSlide: cungSlide, dungNut: dungNut, banDo: function () { return BD = banDo(); }, VI: VI };
})();

/* ── khoi_chilink.js ── */
/* ==VA-CHILINK-25-11== CHỈ LINK TIẾN BỘ — thầy 25/11: «bỏ luôn mã 6 ký tự chỉ cần link tiến bộ là thứ duy nhất để đăng nhập và để vào bài học.
   Chưa có thì vào đăng ký để nhập email và tên học sinh vào tạo.» · «Ô đăng nhập bỏ luôn mã lớp và mã pin, chỉ dùng trang tiến bộ thôi.»
   Khối CHỈ ĐỔI GIAO DIỆN cửa vào bài: ẨN (không xoá) ô mã lớp · PIN · mã 6 ký tự, hiện MỘT ô «dán link tiến bộ» + «Chưa có link? 👪 Đăng ký»
   + «Không có email / mất link: nhắn thầy Zalo». Mã cũ của trang vẫn nằm nguyên (ẩn) — máy đã nhớ em vẫn vào thẳng như cũ.
   Chạy trên: trang bài A1/A2/B1 (#stuName) · GIA (#giaMa) · lam-* (#vao) · mp-* (#mpMa) · chia-nhanh (#man) · vao-lop · vao-hoc.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_chilink.js → ghép vào site/khoi-chung-tq.js (va_tratu_that.py) và site/khoi-chilink.js (va_chilink.py).
   Lối dự phòng của THẦY (không in cho học sinh): mở trang với ?malop=1 → tab ấy hiện lại cách cũ (mã lớp + PIN / mã 6 ký tự). */
(function(){
  var W = window, D = document;
  if (W.__chiLink) return; W.__chiLink = 1;
  /* ==VA-CHILINKGPT-25-11== A5: tham số ?malop=1 trên URL luôn thắng, kể cả khi không ghi được sessionStorage */
  var _cu = /[?&]malop=1(&|$)/.test(location.search);
  try { if (_cu) sessionStorage.setItem('chilink:cu', '1'); else _cu = sessionStorage.getItem('chilink:cu') === '1'; } catch (e) {}
  if (_cu) return;
  var SBU = 'https://cshembjlifvknhsmucdz.supabase.co', SK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var ZALO = '0982 830 711', ZALO_URL = 'https://zalo.me/0982830711', DK = '/diem-danh.html#dangky';
  /* ==VA-NHOLINK-28-11== MÁY TỰ NHỚ LINK TIẾN BỘ — thầy 28/11: «mỗi lần tôi mở thấy phải nhập, nếu nhớ rồi thì tốt».
     Đo 28/11 trên Chrome của thầy: thaycong.com còn nhớ em (stu:id), nhưng bản thử còn vé mà mất stu:id → hiện ô dán link; vé hết hạn → /vao-lop
     cũng bắt dán lại. Máy chỉ nhớ hồ sơ (stu:id), KHÔNG nhớ chính cái link. Nay: cất mã xem; trang bài thiếu hồ sơ / cổng vé → tự mở lại bằng mã cất.
     ==VA-NHOLINK2-28-11== sửa theo ChatGPT soi 1 (đo lại: _Chung/GUI CHATGPT SOI - Dictation, o viet, nho link (28-11)/DO LAI 1 - nho link (28-11).md):
     N1 chỉ cất khi CHÍNH mã trên URL được máy chủ xác nhận (rpc vao_lop_ma — chỉ ĐỌC, cùng hàm trang bài dùng để vào lớp) — không suy từ stu:id cũ;
        cất {ma, id, lop, ten}. N2 nghe «Đổi người» TRƯỚC mọi nhánh điều hướng; bấm là huỷ lượt chờ + quên mã. N3 chốt chống vòng lặp theo ĐỢT
        (mã + trang đích) trong sessionStorage, xoá khi xác nhận thành công → mất hồ sơ lần nữa trong cùng tab vẫn tự vào được. N4 chỉ quên khi
        máy chủ trả RỖNG (mã không còn hợp lệ); lỗi mạng/HTTP giữ mã + báo «Chưa kết nối được…». N5 hộp «Đổi em» (#whoStep1) và /vao-lop hiện
        «Máy đang nhớ link của: <tên>» + nút «Quên link trên máy này» + ô «Máy dùng chung — chỉ nhớ trong phiên này» (cất ở sessionStorage). */
  var NHO = 'chilink:ma', CHUNG = 'chilink:chung', DOT = 'chilink:dot:', RE_MA = /^[A-Za-z0-9_-]{16,40}$/;
  function _st(k){ try { return k === 's' ? W.sessionStorage : W.localStorage; } catch (e) { return null; } }
  function _get(st, k){ try { return st ? st.getItem(k) : null; } catch (e) { return null; } }
  function _set(st, k, v){ try { if (!st) return; if (v === null) st.removeItem(k); else st.setItem(k, v); } catch (e) {} }
  function _laChung(){ return _get(_st('l'), CHUNG) === '1'; }
  function _docNho(){
    var raw = _get(_st('s'), NHO) || (_laChung() ? null : _get(_st('l'), NHO)); if (!raw) return null;
    try { var o = JSON.parse(raw); if (o && RE_MA.test(o.ma || '')) return o; } catch (e) {}
    return RE_MA.test(raw) ? { ma: raw } : null;   /* dạng chuỗi trần của bản 1 (VA-NHOLINK-28-11) */
  }
  function _ghiNho(o){
    var v = JSON.stringify(o);
    if (_laChung()) { _set(_st('s'), NHO, v); _set(_st('l'), NHO, null); } else { _set(_st('l'), NHO, v); _set(_st('s'), NHO, null); }
  }
  function _xoaDot(){ var s = _st('s'); if (!s) return; try { for (var i = s.length - 1; i >= 0; i--) { var k = s.key(i); if (k && k.indexOf(DOT) === 0) s.removeItem(k); } } catch (e) {} }
  function _coDot(ma){ var s = _st('s'); if (!s) return false; try { for (var i = 0; i < s.length; i++) { var k = s.key(i); if (k && k.indexOf(DOT + ma + '|') === 0) return true; } } catch (e) {} return false; }
  function _quen(){ _set(_st('l'), NHO, null); _set(_st('s'), NHO, null); _xoaDot(); }
  /* ==VA-LINKTHUNHO-01-12== link thử chung A2 (SQL 487/488: «THỬ 1/2 A2-99999» → máy chủ trả «THỬ n <lớp đang Chiếu>») — thầy 01/12:
     «cho phép nhớ link đó cho tất cả các lớp». Link đã nhớ mang tên «THỬ n A2-xxxxx» → không chặn vì khác lớp, và mỗi phiên mở lại MỘT lần
     bằng link ấy (kể cả khi máy còn hồ sơ) để máy chủ chọn lại lớp đang Chiếu. Em thật không mang tên này → không đổi gì. */
  function _laThu(t){ return /^THỬ [12] A2-\d{5}$/.test(String(t || '')); }
  /* ==VA-LINKTHUTHEO-01-12== máy THỬ đi theo lớp đang Chiếu (đặt SỚM: nhánh «mở lại bằng link» bên dưới return khỏi khối) — thầy 01/12: «vẫn chưa đổi lớp theo lớp đang chiếu» (đổi lớp Chiếu trên deck khi trang
     em đang mở). Chỉ máy đang mang hồ sơ «THỬ 1/2 A2-…» và có link thử đã nhớ: mỗi 15 giây (trang đang hiện) hỏi vao_lop_ma(link) — máy chủ trả
     THỬ n của lớp A2 đang Chiếu (SQL 488/489); khác lớp đang mang → ghi hồ sơ mới, tải lại với ?lop= của lớp mới (bỏ ?ma=). Em thật: không chạy. */
  (function(){
    function hoi(){
      try {
        if (!_tb || D.hidden) return;
        var ten = _get(_st('s'), 'stu:name') || _get(_st('l'), 'stu:name') || ''; if (!_laThu(ten)) return;
        var o = _docNho(); if (!o || !o.ma) return;
        rpc('vao_lop_ma', { p_ma: o.ma }).then(function(x){
          var e = x && x.st === 200 && x.j && x.j[0]; if (!e || !_laThu(e.name)) return;
          var cur = String(_get(_st('s'), 'stu:class') || _get(_st('l'), 'stu:class') || '').toUpperCase(), moi = String(e.class_id || '').toUpperCase();
          if (!/^A2-\d{5}$/.test(moi) || moi === cur) return;
          ['l', 's'].forEach(function(kk){ var st = _st(kk); _set(st, 'stu:id', String(e.id)); _set(st, 'stu:name', String(e.name)); _set(st, 'stu:class', moi); _set(st, 'stu:team', e.team ? String(e.team) : null); });
          _ghiNho({ ma: o.ma, id: String(e.id), lop: moi, ten: String(e.name), t: Date.now() });
          var q = new URLSearchParams(location.search); q['delete']('ma'); q.set('lop', moi.slice(-5));
          var u = location.pathname + '?' + q.toString() + location.hash;
          if (typeof W.__chiLinkNav === 'function') W.__chiLinkNav(u); else location.replace(u);
        }, function(){});
      } catch (e) {}
    }
    setTimeout(hoi, W.__thuTheoDau || 4000); setInterval(hoi, W.__thuTheoMs || 15000);
  })();
  var _huy = false;   /* N2: bấm đổi người / quên → mọi lượt xác thực đang chờ không được cất nữa */
  D.addEventListener('click', function(e){
    var t = e.target && e.target.closest ? e.target.closest('#whoKhac,#whoXoa,[data-nholink="quen"]') : null;
    if (!t) return;
    _huy = true; _quen(); setTimeout(nhoUI, 0);
  }, true);
  D.addEventListener('change', function(e){
    var t = e.target; if (!t || t.getAttribute('data-nholink') !== 'chung') return;
    var o = _docNho(); _set(_st('l'), CHUNG, t.checked ? '1' : null); if (o) _ghiNho(o);
  }, true);
  function _bao(chu){
    if (!D.body || D.querySelector('[data-nholink="bao"]')) return;
    var d = D.createElement('div'); d.setAttribute('data-nholink', 'bao'); d.setAttribute('role', 'status'); d.textContent = chu;
    d.style.cssText = 'position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:99999;max-width:92vw;padding:10px 14px;border-radius:12px;background:#3a2a12;color:#ffe2a8;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35)';
    D.body.appendChild(d); setTimeout(function(){ if (d.parentNode) d.parentNode.removeChild(d); }, 9000);
  }
  function _xacThuc(ma){   /* N1 · N4: hỏi CHÍNH mã ấy. Mảng có em = hợp lệ · mảng rỗng = máy chủ nói không hợp lệ · lỗi HTTP/mạng = chưa biết */
    var f = W.__nhoLinkFetch || W.fetch;
    if (typeof f !== 'function') return Promise.resolve({ mang: true });
    return f(SBU + '/rest/v1/rpc/vao_lop_ma', { method: 'POST', headers: { apikey: SK, Authorization: 'Bearer ' + SK, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_ma: ma }) })
      .then(function(r){ if (!r || !r.ok) return { mang: true };
        return r.json().then(function(j){ return (Array.isArray(j) && j.length && j[0] && j[0].id) ? { em: j[0] } : (Array.isArray(j) ? { sai: true } : { mang: true }); }, function(){ return { mang: true }; }); },
            function(){ return { mang: true }; });
  }
  var _maUrl = (/[?&]ma=([A-Za-z0-9_-]{16,40})(?:&|$)/.exec(location.search) || [])[1] || '';
  var _tb = /^\/hoc-(a0|a1|a2|b1)-/i.test(location.pathname) /* ==VA-A0LINK-31-12== thêm a0: nhớ link, buổi sau tự vào */   /* chỉ trang bài A1/A2/B1 (đăng nhập bằng stu:id + ?ma=); GIA · lam có cửa vào riêng — chưa đo, không đụng */, _vl = /^\/vao-lop/.test(location.pathname);
  /* ==VA-LOPLINKTQ-29-11== LỚP TRÊN LINK THẮNG LINK / HỒ SƠ MÁY ĐÃ NHỚ (thầy 29/11, lớp A2-26111 khai giảng 30/11 · va_loplinktq.py).
     QR deck mang ?lop=<5 số> của lớp đang chiếu. Trang bài: khối đầu trang VA-LOPQUET đã bỏ hồ sơ lớp cũ, nhưng nhánh «tự mở lại bằng link
     đã nhớ» bên dưới lại đưa em CŨ (anh chị lớp khác · link lớp miễn phí) trở về → lớp trên link khác lớp của link đã nhớ thì KHÔNG tự vào,
     hiện lời nhắn để em dán link của mình. /vao-lop: đọc lớp trong ?sau=. lam-*: hồ sơ máy khác lớp → bỏ, tải lại một lần.
     Link mang ?ma= → mã quyết (như cũ). Không ?lop= / cùng lớp / link đã nhớ không ghi lớp → như cũ. Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_loplinktq.js */
  (function(){ try {
    var q0 = location.search, duong = location.pathname, sau0 = '';
    if (_vl) { try { sau0 = new URLSearchParams(location.search).get('sau') || ''; } catch (e) { sau0 = ''; }
      duong = sau0.split('?')[0]; q0 = sau0.indexOf('?') >= 0 ? '?' + sau0.split('?').slice(1).join('?') : ''; }
    var mk = /^\/(hoc|lam)-(a0|a1|a2|b1)-/i.exec(duong); if (!mk) return;   /* VA-A0LINK-31-12: + a0 */
    if (/[?&]ma=/.test(q0) || _maUrl) return;   /* link tiến bộ (?ma=): mã quyết */
    var so = (/[?&]lop=([^&#]*)/.exec(q0) || [])[1] || ''; try { so = decodeURIComponent(so); } catch (e) {}
    so = so.replace(/\D/g, ''); if (so.length < 5) return;
    var lopL = mk[2].toUpperCase() + '-' + so.slice(-5);   /* 5 số CUỐI — cùng quy ước VA-LOPQUET5 */
    var o = _docNho();
    if (o && o.lop && !_laThu(o.ten) && String(o.lop).toUpperCase() !== lopL) W.__lopLechTQ = { ten: o.ten || '', lop: String(o.lop), moi: lopL };
    if (mk[1].toLowerCase() === 'lam' && !_vl) {
      var sid = _get(_st('l'), 'stu:id'), sc = String(_get(_st('l'), 'stu:class') || '');
      if (sid && sc && sc.toUpperCase() !== lopL) {
        var tenL = _get(_st('l'), 'stu:name') || '';
        ['stu:id', 'stu:name', 'stu:team', 'stu:class'].forEach(function(k){ _set(_st('l'), k, null); _set(_st('s'), k, null); });
        _set(_st('l'), 'stu:class', lopL);
        _set(_st('s'), 'loplink:bao', JSON.stringify({ ten: tenL, lop: sc, moi: lopL }));
        var u = location.pathname + location.search + location.hash;
        if (typeof W.__chiLinkNav === 'function') W.__chiLinkNav(u); else location.replace(u);
        W.__lopLechTQ = { ten: tenL, lop: sc, moi: lopL, tai: 1 }; return;
      }
    }
    var bb = _get(_st('s'), 'loplink:bao');
    if (bb) { _set(_st('s'), 'loplink:bao', null); try { bb = JSON.parse(bb); if (bb && bb.moi === lopL && !W.__lopLechTQ) W.__lopLechTQ = bb; } catch (e) {} }
  } catch (e) {} })();
  /* ==/VA-LOPLINKTQ== */
  if (_tb || _vl) {
    if (_maUrl) {
      var _tuVao = _coDot(_maUrl);
      W.__nhoLinkCho = _xacThuc(_maUrl).then(function(k){
        if (_huy) return 'huy';
        if (k.em) { _ghiNho({ ma: _maUrl, id: String(k.em.id), lop: String(k.em.class_id || ''), ten: String(k.em.name || ''), t: Date.now() }); _xoaDot(); nhoUI();
          /* ==VA-LINKTHUQR-01-12== link thử chung vào lớp ≠ lớp trên QR (?lop=) → hỏi máy chủ hồ sơ THỬ n của ĐÚNG lớp QR (SQL 489), ghi vào máy
             rồi tải lại trang KHÔNG kèm ?ma= (kèm ?ma= thì trang lại vào theo lớp đang Chiếu). Mỗi phiên một lần cho mỗi lớp. Em thật không qua nhánh này. */
          try {
            var _soQ = ((/[?&]lop=([^&#]*)/.exec(location.search) || [])[1] || '').replace(/\D/g, '').slice(-5), _lopQ = 'A2-' + _soQ;
            if (_tb && _laThu(k.em.name) && _soQ.length === 5 && String(k.em.class_id || '').toUpperCase() !== _lopQ && _get(_st('s'), 'thuqr:' + _lopQ) !== '1') {
              _set(_st('s'), 'thuqr:' + _lopQ, '1');
              return rpc('vao_lop_ma_lop', { p_ma: _maUrl, p_lop: _lopQ }).then(function(x){
                var e = x && x.st === 200 && x.j && x.j[0]; if (!e || String(e.class_id).toUpperCase() !== _lopQ) return 'cat';
                ['l', 's'].forEach(function(kk){ var st = _st(kk); _set(st, 'stu:id', String(e.id)); _set(st, 'stu:name', String(e.name)); _set(st, 'stu:class', String(e.class_id)); _set(st, 'stu:team', e.team ? String(e.team) : null); });
                _ghiNho({ ma: _maUrl, id: String(e.id), lop: String(e.class_id), ten: String(e.name), t: Date.now() });
                var q = new URLSearchParams(location.search); q['delete']('ma'); var u = location.pathname + '?' + q.toString() + location.hash;
                if (typeof W.__chiLinkNav === 'function') W.__chiLinkNav(u); else location.replace(u);
                return 'doilop';
              }, function(){ return 'cat'; });
            }
          } catch (e) {}
          return 'cat'; }
        if (k.sai) { var c = _docNho(); if (c && c.ma === _maUrl) _quen(); nhoUI(); return 'sai'; }
        if (_tuVao) _bao('Chưa kết nối được. Máy vẫn nhớ link của em; em có thể thử lại.');
        return 'mang';
      });
    } else {
      var _o = _docNho();
      var _coHS = !!(_get(_st('l'), 'stu:id') || _get(_st('s'), 'stu:id'));
      var _dich = location.pathname + (_vl ? '|' + ((/[?&]sau=([^&#]*)/.exec(location.search) || [])[1] || '') : '');
      var _kd = _o ? DOT + _o.ma + '|' + _dich : '';
      if (_o && (_vl || !_coHS || _laThu(_o.ten)) && !W.__lopLechTQ && _get(_st('s'), _kd) !== '1') { _set(_st('s'), _kd, '1'); moLaiVoiMa(_o.ma); return; }
    }
  }
  /* N5: hộp «Đổi em» trên trang bài (#whoStep1) và form /vao-lop — cho biết máy đang nhớ link của ai + nút quên + chế độ máy dùng chung */
  function nhoUI(){
    var o = _docNho();
    var box = _vl ? D.getElementById('f') : (_tb ? D.getElementById('whoStep1') : null);
    if (!box) return;
    var cu = box.querySelector('[data-nholink="hop"]');
    if (!o) { if (cu) cu.parentNode.removeChild(cu); return; }
    if (cu) { var bb = cu.querySelector('b'); if (bb) bb.textContent = o.ten || 'em đã vào lần trước'; return; }
    var d = D.createElement('div'); d.setAttribute('data-nholink', 'hop');
    d.style.cssText = 'margin:12px 0 0;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.07);font:500 14.5px/1.5 system-ui,Segoe UI,Arial,sans-serif;text-align:left';
    d.innerHTML = '🔗 Máy đang nhớ link của: <b></b><br>'
      + '<button type="button" data-nholink="quen" style="margin:6px 0 4px;padding:7px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:transparent;color:inherit;font:700 14px system-ui,sans-serif;cursor:pointer">Quên link trên máy này</button><br>'
      + '<label style="cursor:pointer"><input type="checkbox" data-nholink="chung"> Máy dùng chung — chỉ nhớ trong phiên này</label>';
    d.querySelector('b').textContent = o.ten || 'em đã vào lần trước';
    d.querySelector('[data-nholink="chung"]').checked = _laChung();
    box.appendChild(d);
  }
  /* ==VA-CHILINKGEM-25-11== Gemini soi: không hứa «có link ngay» — đăng ký phải nhập mã gửi về email; việc của bố mẹ, không phải của em */
  /* VA-CHILINKGPT (c): bớt chữ — các bước xác nhận email để ở trang đăng ký */
  var CUOI = 'Chưa có link? Nhờ bố mẹ <a href="' + DK + '" target="_blank" rel="noopener" style="color:#f8c95c;font-weight:800">👪 Tạo link miễn phí</a> bằng email.'   /* ==VA-NHANTAOLINK-25-11== */
    + '<br>Mất link / không có email: Zalo <a href="' + ZALO_URL + '" target="_blank" rel="noopener" style="color:#f8c95c;font-weight:800">' + ZALO + '</a>.';
  var SAI = 'Link chưa đúng. Em dán nguyên link thầy hoặc bố mẹ gửi.';
  /* ==VA-VAOLOPTRAPHI-26-11== thầy 26/11: «các lớp trả phí không được vào bằng link tiến bộ tự tạo». Link tự tạo bằng email = lớp miễn phí
     PA-99999 (SQL 431) — cổng vé (_worker.js) đã chặn vì trang hoc|lam-a1|a2|b1 cần lớp A1-/A2-/B1-. Ở cửa vào bài khoá trả phí thì
     KHÔNG mời «Tạo link miễn phí» nữa; nói rõ link do thầy gửi. Trang miễn phí (GIA, mp-*, chia-nhanh, vao-hoc) giữ lời cũ. */
  var _sauTP = ''; try { _sauTP = new URLSearchParams(location.search).get('sau') || ''; } catch (e) {}
  var TRAPHI = /^\/(hoc|lam)-(a0|a1|a2|b1)-/i.test(location.pathname) || (/^\/vao-lop/.test(location.pathname) && /^\/(hoc|lam)-(a1|a2|b1)-/i.test(_sauTP));
  if (TRAPHI) CUOI = 'Bài này dành cho học sinh <b>lớp trả phí</b>: dùng link tiến bộ <b>thầy gửi</b> cho em (link tự tạo bằng email không vào được).'
    + '<br>Mất link: Zalo <a href="' + ZALO_URL + '" target="_blank" rel="noopener" style="color:#f8c95c;font-weight:800">' + ZALO + '</a>.';
   /* VA-CHILINKGEM: không vòng tròn · VA-CHILINKGPT: ngắn */

  /* mã xem trong link tiến bộ (…tien-bo…?ma=XXXX) hoặc mã trần 16–40 ký tự */
  function layMa(t){
    t = String(t || '').trim(); var m = /[?&](?:ma|xem)=([A-Za-z0-9_-]{16,40})/.exec(t);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{16,40}$/.test(t) ? t : '';
  }
  W.__chiLinkLayMa = layMa;
  function css(){
    if (D.getElementById('chiLinkCss') || !(D.head || D.documentElement)) return;
    var st = D.createElement('style'); st.id = 'chiLinkCss';
    /* ==VA-LINKTHUDAN-01-12== ẩn cả nút cũ «📋 Dán link tiến bộ & vào học» (VA-DANMO, đọc bộ nhớ tạm rồi đổi địa chỉ — không hẹn giờ, cùng địa chỉ thì
       không tải lại → đứng «⏳ Đang vào…» mãi; thầy 01/12 gặp trên điện thoại). Còn MỘT đường: ô dán link + «Vào ▸» (có hẹn 8 giây, cùng địa chỉ thì tải lại). */
    st.textContent = '#stuName .clsWrap,#stuName #stuPinIn,#stuName [data-danmo="g"],#stuName [data-danmo="1"]{display:none!important}'
      + '#stuName[data-chilink-an] #stuNameIn,#stuName[data-chilink-an] #stuNameGo{display:none!important}'
      + '[data-chilink="an"]{display:none!important}'
      + '[data-chilink="cuoi"]{margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.07);font:500 14.5px/1.5 system-ui,Segoe UI,Arial,sans-serif;text-align:left}'
      + 'input[data-chilink="o"]{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:14px 12px;border-radius:12px;border:2px dashed #f8c95c;background:rgba(248,201,92,.1);color:inherit;font:700 16px system-ui,sans-serif;letter-spacing:0;text-transform:none}'
      + '[data-chilink="bao"]{min-height:20px;font:600 14px/1.4 system-ui,sans-serif;color:#ffb4a2}'
      + '[data-chilink="vao"]{display:inline-block;margin:0 0 6px;padding:9px 16px;border-radius:10px;border:0;background:#f8c95c;color:#1d1400;font:800 15px system-ui,sans-serif;cursor:pointer}'   /* đặt TRƯỚC luật ẩn: jsdom không xét !important theo thứ tự */
      + '#stuName:not([data-chilink-an]) [data-chilink="o"],#stuName:not([data-chilink-an]) [data-chilink="bao"],#stuName:not([data-chilink-an]) [data-chilink="cuoi"],#stuName:not([data-chilink-an]) [data-chilink="vao"]{display:none!important}';   /* VA-CHILINKGEM (a1) */
    (D.head || D.documentElement).appendChild(st);
  }
  function cuoi(cha, truoc){
    if (!cha || cha.querySelector('[data-chilink="cuoi"]')) return;
    var c = D.createElement('div'); c.setAttribute('data-chilink', 'cuoi'); c.innerHTML = CUOI;
    if (truoc && truoc.parentNode === cha) cha.insertBefore(c, truoc); else cha.appendChild(c);
  }
  /* ô dán link: dán xong (input/paste) là gọi khi(ma, chữ) — chữ sai thì báo dưới ô */
  function oDan(cha, sau, khi, goiY){
    var o = cha.querySelector('input[data-chilink="o"]'); if (o) return o;
    o = D.createElement('input'); o.setAttribute('data-chilink', 'o'); o.type = 'text';
    o.setAttribute('autocomplete', 'off'); o.setAttribute('inputmode', 'url'); o.setAttribute('autocapitalize', 'off'); o.setAttribute('spellcheck', 'false');
    o.placeholder = goiY || '👇 Bấm giữ ô → Dán link tiến bộ';   /* VA-CHILINKGEM3 (c) */
    var b = D.createElement('div'); b.setAttribute('data-chilink', 'bao');
    var dang = false, luot = 0, vDang = '', hen = null;   /* VA-CHILINKGPT A1: số lượt — chỉ lượt mới nhất được ghi/bấm/chuyển trang */
    var thu = function(){ setTimeout(function(){
      var v = String(o.value || '').trim(); if (dang && v === vDang) return;
      if (!v) { if (bam) { b.style.color = '#ffb4a2'; b.textContent = 'Em dán link tiến bộ vào ô trước nhé.'; } return; }   /* VA-CHILINKGEM: bấm «Vào ▸» khi ô trống */
      var ma = layMa(v);
      if (ma) { var my = ++luot; dang = true; vDang = v; b.style.color = '#f8c95c'; b.textContent = '⏳ Đang vào…';
        var con = function(){ return my === luot; };
        if (hen) clearTimeout(hen);
        hen = setTimeout(function(){ if (con() && dang) { luot++; dang = false; vDang = ''; b.style.color = '#ffb4a2'; b.textContent = 'Chưa vào được. Bấm «Vào ▸» để thử lại.'; } }, 8000);   /* VA-CHILINKGEM (a2) · GPT A1: hết giờ thì lượt này hết hiệu lực */
        khi(ma, v, function(loi){ if (!con()) return; dang = false; vDang = ''; if (hen) clearTimeout(hen); b.style.color = '#ffb4a2'; b.textContent = loi || SAI; }, con,
            function(){ if (!con()) return; dang = false; vDang = ''; if (hen) clearTimeout(hen); b.textContent = ''; }); }   /* ==VA-CHILINKGEM3-25-11== xong(): huỷ hẹn giờ khi đã vào */
      else if (dang) { luot++; dang = false; vDang = ''; if (hen) clearTimeout(hen); b.style.color = '#ffb4a2'; b.textContent = SAI; }   /* VA-CHILINKGEM3: chữ khác khi đang chạy → huỷ lượt cũ */
      else if (v.length >= 6) { b.style.color = '#ffb4a2'; b.textContent = SAI; }
      else if (bam) { b.style.color = '#ffb4a2'; b.textContent = SAI; }
    }, 60); };
    var bam = false, nv = D.createElement('button'); nv.type = 'button'; nv.setAttribute('data-chilink', 'vao'); nv.textContent = 'Vào ▸';   /* VA-CHILINKGEM (a2): Zalo đôi khi không báo sự kiện dán */
    nv.addEventListener('click', function(){ bam = true; thu(); setTimeout(function(){ bam = false; }, 200); });
    o.addEventListener('input', thu); o.addEventListener('paste', thu);
    o.addEventListener('keydown', function(e){ if (e.key === 'Enter') thu(); });
    if (sau && sau.parentNode === cha) { cha.insertBefore(o, sau.nextSibling); cha.insertBefore(nv, o.nextSibling); cha.insertBefore(b, nv.nextSibling); }
    else { cha.appendChild(o); cha.appendChild(nv); cha.appendChild(b); }
    return o;
  }
  function moLaiVoiMa(ma){   /* tải lại đúng trang này với ?ma=<mã xem> — đường vaoBangMa / MAXEM sẵn có của trang */
    var q; try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
    var tim = q ? (q['delete']('malop'), q.set('ma', ma), '?' + q.toString()) : '?ma=' + encodeURIComponent(ma);
    try { sessionStorage.removeItem('vbm:lai'); } catch (e) {}
    var u = location.pathname + tim + location.hash;
    if (typeof W.__chiLinkNav === 'function') W.__chiLinkNav(u);
    else if (u === location.pathname + location.search + location.hash) location.reload();   /* VA-CHILINKGEM (a2): cùng địa chỉ (có #…) thì href không tải lại */
    else location.href = u;   /* __chiLinkNav: móc cho bài kiểm t_chilink.js */
  }
  function rpc(ten, than){
    return fetch(SBU + '/rest/v1/rpc/' + ten, { method: 'POST', headers: { apikey: SK, Authorization: 'Bearer ' + SK, 'Content-Type': 'application/json' }, body: JSON.stringify(than || {}) })
      .then(function(r){ return r.json()['catch'](function(){ return null; }).then(function(j){ return { st: r.status, j: j }; }); });
  }
  function anNut(n){ if (n && n.getAttribute('data-chilink') !== 'an') n.setAttribute('data-chilink', 'an'); }
  function datHtml(el, h){ if (el && el.innerHTML !== h) el.innerHTML = h; }

  /* ① trang bài A1/A2/B1 — hộp #stuName (mã lớp + PIN). «✏️ Sửa tên» vẫn dùng ô tên như cũ. */
  var suaTen = false;
  D.addEventListener('click', function(e){
    var t = e.target && e.target.closest ? e.target.closest('#whoSua,#whoKhac,#whoXoa,#whoGiu') : null;
    if (t) suaTen = (t.id === 'whoSua');
  }, true);
  function stuName(){
    var g = D.getElementById('stuName'), box = g && g.querySelector('.box'); if (!box || !box.querySelector('.clsWrap')) return;
    if (!g.classList.contains('on')) suaTen = false;
    if (suaTen) g.removeAttribute('data-chilink-an'); else if (!g.hasAttribute('data-chilink-an')) g.setAttribute('data-chilink-an', '1');
    var p = box.querySelector(':scope > p');
    if (suaTen) { if (p && (p.innerHTML.indexOf('link tiến bộ</b> vào ô dưới') >= 0 || /mã lớp|PIN/.test(p.textContent || ''))) p.textContent = 'Em sửa lại họ tên cho đúng rồi bấm nút bên dưới nhé.'; return; }   /* VA-CHILINKGEM (a1): lời «dán link» không hợp lúc sửa tên (lời gốc của trang nói mã lớp + PIN — cũng không hợp) */
    datHtml(p, 'Dán <b>link tiến bộ</b> vào ô dưới để vào bài.<br><span style="opacity:.75">Dùng chung máy: mỗi bạn dán link của mình.</span>');   /* VA-CHILINKGEM3 (c) */
    var nut = box.querySelector('button[data-danmo="1"]');
    if (nut && nut.style.display !== 'none') nut.style.display = 'none';   /* VA-LINKTHUDAN-01-12: nút có display:block viết thẳng trong thẻ — CSS !important chưa chắc thắng ở mọi máy, ẩn thẳng */
    /* ==VA-A0LINK-31-12== trang A0 không qua cổng vé (_worker.js) như A1/A2/B1: link anh chị, link miễn phí từng vào thẳng, bài nộp sang tên khác mà không ai hay;
       link thiếu chữ thì trang chỉ tải lại, không báo gì. Hỏi máy chủ mã ấy TRƯỚC khi vào. Chỉ chặn khi link mang ?lop= (QR trên lớp); ở nhà như cũ.
       Khác lớp nhưng cùng A0 (học bù) vẫn vào. */
    oDan(box, nut || box.querySelector('h3'), function(ma, tho, loi, song){
      if (!/^\/hoc-a0-/i.test(location.pathname)) { moLaiVoiMa(ma); return; }
      _xacThuc(ma).then(function(k){
        if (song && !song()) return;
        if (k.mang) { loi('Mạng đang chập, link của em không sai. Em bấm «Vào ▸» lại nhé.'); return; }
        if (k.sai) { loi('Link bị thiếu chữ. Em mở lại tin nhắn có link, chép cả link rồi dán lại. Vẫn không được: Zalo thầy ' + ZALO + '.'); return; }
        var lop = String(k.em.class_id || '');
        if (/[?&]lop=/.test(location.search) && !/^A0-/i.test(lop) && !_laThu(k.em.name)) {
          loi(/^PA-/i.test(lop) ? 'Đây là link tự tạo miễn phí, chưa vào được lớp này. Em dán link thầy gửi. Chưa có: Zalo thầy ' + ZALO + '.'
                                : 'Đây là link của ' + (k.em.name || 'bạn khác') + ', lớp ' + lop + '. Em dán link của chính em nhé.'); return; }
        moLaiVoiMa(ma);
      });
    });
    var msg = D.getElementById('stuLoginMsg');
    if (msg && /họ tên|mã lớp|PIN|Mã lớp/.test(msg.textContent || '')) msg.textContent = '';
    if (msg && /^Chưa thấy link tiến bộ\. Mở trang tiến bộ/.test(msg.textContent || '')) msg.textContent = SAI;   /* VA-CHILINKGEM (a6): lời vòng tròn của nút 📋 cũ */   /* lời của đường cũ (lớp mở · PIN) không còn hợp */
    cuoi(box, null);
  }

  /* ② GIA (lớp Chủ Nhật) — màn #giaMa: ô vẫn nhận link (gia_ma_tu_xem) → đổi chữ cho chỉ còn link */
  var GIA_BAO = { 'Mã vào lớp không còn hợp lệ. Em nhập lại mã nhé.': 'Link chưa vào được lớp. Em dán lại link tiến bộ nhé.',
                  'Em cần nhập mã vào lớp trước khi nộp bài.': 'Em cần dán link tiến bộ để vào lớp trước khi nộp bài.',
                  'Mã trong link chưa đúng. Em nhập lại mã bố mẹ gửi nhé.': 'Link chưa đúng. Em dán lại link tiến bộ nhé.',
                  'Mã chưa đúng — em xem lại nhé.': 'Link chưa đúng — em dán lại nguyên link tiến bộ nhé.',
                  'Mã chưa đúng — em xem lại mã bố mẹ gửi nhé.': 'Link chưa đúng — em dán lại nguyên link tiến bộ nhé.',
                  'Link tiến bộ chưa vào được lớp này. Em nhập mã vào lớp 6 ký tự nhé.': 'Link tiến bộ chưa vào được lớp này. Em nhắn thầy qua Zalo ' + ZALO + ' nhé.',
                  'Mã gồm đúng 6 ký tự nhé.': SAI };
  function doiBao(el){ if (!el) return; var t = String(el.textContent || '').trim(); if (GIA_BAO[t]) el.textContent = GIA_BAO[t]; else if (/^Đây là số lớp/.test(t)) el.textContent = SAI; }
  function gia(){
    var v = D.getElementById('giaMa'), o = D.getElementById('giaMaO'); if (!v || !o) return;
    doiBao(D.getElementById('giaMaB'));
    if (o.getAttribute('data-chilink') === 'gia') return;
    o.setAttribute('data-chilink', 'gia');
    o.placeholder = '👇 Bấm giữ → «Dán» link tiến bộ';
    o.style.fontSize = '16px'; o.style.letterSpacing = '0'; o.style.textTransform = 'none';
    [].forEach.call(v.querySelectorAll('div'), function(d){
      var t = d.textContent || '';
      if (/^Dán link tiến bộ của em \(bấm/.test(t)) d.innerHTML = 'Dán <b>link tiến bộ</b> của em vào ô dưới (bấm giữ ô → «Dán») là vào lớp.';
      else if (/^Đổi điện thoại hoặc máy tính\?/.test(t)) d.textContent = 'Đổi điện thoại hoặc máy tính? Em dán lại đúng link tiến bộ của mình.';
      else if (/^Chưa có (mã|link)\?/.test(t) && !d.querySelector('div')) { d.setAttribute('data-chilink', 'cuoi'); d.innerHTML = CUOI; }
    });
    var nut = D.getElementById('giaMaV');
    var chan = function(e){
      var t = String(o.value || '').trim();
      if (!t) { e.stopImmediatePropagation(); e.preventDefault(); var b0 = D.getElementById('giaMaB'); if (b0) { b0.style.color = '#ffb4a2'; b0.textContent = 'Em dán link tiến bộ vào ô trước nhé.'; } return; }   /* ==VA-GEMTHUVAI-25-11== ③ ô trống */
      if (t && !layMa(t) && !/^[A-Za-z0-9]{6}$/.test(t)) { e.stopImmediatePropagation(); e.preventDefault(); var b = D.getElementById('giaMaB'); if (b) { b.style.color = '#ffb4a2'; b.textContent = SAI; } }
    };
    if (nut) nut.addEventListener('click', chan, true);
    o.addEventListener('keydown', function(e){ if (e.key === 'Enter') chan(e); }, true);
    var tu = function(){ setTimeout(function(){ if (layMa(o.value) && nut && !nut.disabled) nut.click(); }, 80); };   /* dán link là tự vào */
    o.addEventListener('paste', tu); o.addEventListener('input', tu);
  }

  /* ③ lam-* (trang dự phòng) — khung #vao «Mã lớp + PIN» → ô dán link (trang nhận ?ma= sẵn, rpc vao_lop_ma) */
  function lam(){
    var v = D.getElementById('vao'), lop = D.getElementById('vaoLop'); if (!v || !lop || v.querySelector('[data-chilink="o"]')) return;
    var vi = v.querySelector('.vi'); if (!vi) return;
    vi.innerHTML = 'Dán <b>link tiến bộ</b> để thầy nhận bài. Chưa dán vẫn làm được nhưng thầy không nhận.';   /* VA-CHILINKGEM3 (c) */
    var an = D.createElement('span'); an.setAttribute('data-chilink', 'an');
    while (vi.nextSibling) an.appendChild(vi.nextSibling);   /* Mã lớp · PIN · Vào lớp: giữ nguyên (ẩn), mã cũ vẫn tìm thấy id */
    v.appendChild(an);
    oDan(v, an, function(ma){ moLaiVoiMa(ma); });
    cuoi(v, null);
  }

  /* ④ mp-* (Phát âm Chủ Nhật) — màn #mpMa mã 6 ký tự → dán link: gia_ma_tu_xem (link → mã của em, SQL 333/407) rồi đi đúng đường mp_vao cũ */
  function mp(){
    var v = D.getElementById('mpMa'), o = D.getElementById('mpMaO'), nut = D.getElementById('mpMaV'); if (!v || !o || !nut || v.querySelector('[data-chilink="o"]')) return;
    var the = o.parentNode;
    [].forEach.call(the.querySelectorAll(':scope > div'), function(d){
      var t = d.textContent || '';
      if (/^🔑 Nhập mã vào lớp/.test(t)) d.textContent = '🔗 Dán link tiến bộ để vào lớp';
      else if (/^Mã gồm 6 ký tự/.test(t)) d.innerHTML = 'Dán <b>link tiến bộ</b> của em vào ô dưới (bấm giữ ô → «Dán»).';
      else if (/^Chưa có mã\?/.test(t)) { d.setAttribute('data-chilink', 'cuoi'); d.innerHTML = CUOI; }
    });
    anNut(o); anNut(nut);
    oDan(the, nut, function(ma, tho, loi, song, xong){ song = song || function(){ return true; }; xong = xong || function(){};
      rpc('gia_ma_tu_xem', { p_xem: ma }).then(function(r){
        var j = r.j || {};
        if (!song()) return;   /* VA-CHILINKGPT A1: phản hồi của lượt cũ — không ghi ô ẩn, không bấm nút */
        if (r.st === 200 && j.ma) { xong(); o.value = String(j.ma); nut.click(); }   /* VA-CHILINKGEM3: huỷ hẹn giờ 8 s */
        else loi(j.loi === 'cho' ? 'Thử nhiều lần quá — em chờ 10 phút rồi dán lại nhé.' : 'Link này chưa vào được lớp. Em nhắn thầy qua Zalo ' + ZALO + ' nhé.');
      }, function(){ loi('Mạng chập — em dán lại nhé.'); });
    });
  }

  /* ⑤ chia-nhanh (game GIA) — màn #man có ô #oMa (đã nhận link) → đổi chữ */
  function chia(){
    var o = D.getElementById('oMa'), m = D.getElementById('man'); if (!o || !m) return;
    doiBao(D.getElementById('baoMa'));
    if (o.getAttribute('data-chilink') === 'chia') return;
    o.setAttribute('data-chilink', 'chia'); o.placeholder = '👇 Bấm giữ → «Dán» link tiến bộ';
    /* VA-CHILINKGEM (a3): như gia() — chữ link vừa ô, không tự viết hoa; dán link là tự vào; chữ lạ báo ngay */
    o.style.fontSize = '16px'; o.style.textAlign = 'left'; o.style.letterSpacing = '0'; o.style.textTransform = 'none'; o.setAttribute('autocapitalize', 'off'); o.setAttribute('spellcheck', 'false');
    var bMa = D.getElementById('bMa');
    var chanC = function(e){ var t = String(o.value || '').trim();
      if (t && !layMa(t) && !/^[A-Za-z0-9]{6}$/.test(t)) { e.stopImmediatePropagation(); e.preventDefault(); var bb = D.getElementById('baoMa'); if (bb) bb.textContent = SAI; } };
    if (bMa) bMa.addEventListener('click', chanC, true);
    o.addEventListener('keydown', function(e){ if (e.key === 'Enter') chanC(e); }, true);
    var tuC = function(){ setTimeout(function(){ if (layMa(o.value) && bMa && !bMa.disabled) bMa.click(); }, 80); };
    o.addEventListener('paste', tuC); o.addEventListener('input', tuC);
    var the = o.parentNode;
    [].forEach.call(the.querySelectorAll(':scope > div'), function(d){
      var t = d.textContent || '';
      if (/^🔑 Nhập mã vào lớp/.test(t)) d.textContent = '🔗 Dán link tiến bộ để lưu kết quả';
      else if (/^Mã 6 ký tự bố mẹ nhận/.test(t)) d.innerHTML = 'Dán <b>link tiến bộ</b> của em vào ô (bấm giữ ô → «Dán»).';
    });
    cuoi(the, null);
  }

  /* ⑥ vao-lop (cổng vé trang bài A1/A2/B1) — ẩn form mã lớp + PIN; dán link → ?ma= (VA-VEMAXEM: cap_ve_ma) */
  function vaoLop(){
    var f = D.getElementById('f'), loi = D.getElementById('loiMo'); if (!f || !loi || !D.getElementById('khoa') || f.getAttribute('data-chilink') === 'an') return;
    anNut(f); anNut(D.querySelector('[data-danmo="g"]'));
    loi.innerHTML = 'Dán <b>link tiến bộ</b> để vào bài (máy tự nhớ cho lần sau).';   /* VA-CHILINKGEM3 (c) */
    var nho = D.querySelector('main .nho'); if (nho) anNut(nho);
    var nut = D.querySelector('button[data-danmo="1"]');
    oDan(f.parentNode, nut || loi, function(ma){ moLaiVoiMa(ma); });
    cuoi(f.parentNode, nho);
  }

  /* ⑦ vao-hoc (cửa vào lớp tối Chủ Nhật) — bỏ «② mã lớp + PIN», ô ① chỉ còn link */
  function vaoHoc(){
    var k = D.getElementById('khung'), o1 = D.getElementById('o1'), oLop = D.getElementById('oLop'); if (!k || !o1 || !oLop || o1.getAttribute('data-chilink') === 'vh') return;
    o1.setAttribute('data-chilink', 'vh'); o1.placeholder = '👇 Bấm giữ → «Dán» link tiến bộ';
    [].forEach.call(k.querySelectorAll('.tt,.mo'), function(d){
      var t = d.textContent || '';
      if (/^Em vào bằng cách nào/.test(t)) d.textContent = 'Em dán link tiến bộ để vào lớp:';
      else if (/^① Dán link tiến bộ/.test(t)) d.innerHTML = 'Dán <b>link tiến bộ</b> của em (bấm giữ ô → «Dán»), rồi bấm «Vào lớp».';
      else if (/^② Học sinh lớp trả phí/.test(t)) anNut(d);
    });
    anNut(oLop.parentNode);
    var vao = D.getElementById('vao');
    if (vao) vao.addEventListener('click', function(e){
      var t = String(o1.value || '').trim();
      if (!t || (!layMa(t) && !/^[A-Za-z0-9]{6}$/.test(t.replace(/[\s.-]+/g, '')))) { e.stopImmediatePropagation(); e.preventDefault(); var l = D.getElementById('loi'); if (l) l.textContent = t ? SAI : 'Em dán link tiến bộ vào ô trước nhé.'; }
    }, true);
    cuoi(k.querySelector('.the') || k, null);
  }

  /* ==VA-LOPLINKTQ-29-11== lời nhắn «Máy đang nhớ bạn X của lớp Y — link này của lớp Z» ngay trên ô dán link (trang bài · /vao-lop · lam-*) */
  W.__lopBao = function(){
    var x = W.__lopLechTQ; if (!x || x.tai || !D.body || D.querySelector('[data-loplink="bao"]')) return;
    var cho = null, truoc = null, g = D.getElementById('stuName'), lm = D.getElementById('loiMo'), v = D.getElementById('vao');
    if (g && g.querySelector('.box')) { cho = g.querySelector('.box'); truoc = cho.querySelector('[data-chilink="o"]') || cho.firstChild; }
    else if (_vl && lm && lm.parentNode) { cho = lm.parentNode; truoc = lm.nextSibling; }
    else if (v && v.parentNode) { cho = v; truoc = v.firstChild; }
    if (!cho) return;
    var d = D.createElement('div'); d.setAttribute('data-loplink', 'bao'); d.setAttribute('role', 'alert');
    d.style.cssText = 'margin:8px 0 10px;padding:10px 12px;border-radius:12px;background:rgba(248,201,92,.16);border:1px solid rgba(248,201,92,.55);font:600 14.5px/1.5 system-ui,Segoe UI,Arial,sans-serif;text-align:left';
    var b = function(t){ var e = D.createElement('b'); e.textContent = t; return e; }, t = function(s){ return D.createTextNode(s); };
    d.appendChild(t('⚠ Máy đang nhớ ' + (x.ten ? 'bạn ' : 'một bạn ')));
    if (x.ten) d.appendChild(b(x.ten));
    d.appendChild(t(' của lớp ')); d.appendChild(b(x.lop)); d.appendChild(t(' — link này của lớp ')); d.appendChild(b(x.moi));
    d.appendChild(t('. Em học lớp ' + x.moi + ' thì dán link tiến bộ CỦA EM vào ô dưới.'));
    if (truoc && truoc.parentNode === cho) cho.insertBefore(d, truoc); else cho.insertBefore(d, cho.firstChild);
  };
  /* ==/VA-LOPLINKTQ== */
  function canh(){ try { css(); stuName(); gia(); lam(); mp(); chia(); vaoLop(); vaoHoc(); nhoUI(); if (W.__lopBao) W.__lopBao(); } catch (e) {} }   /* nhoUI: VA-NHOLINK2-28-11 */
  /* trang bài dựng lại documentElement sau khi tải (bundler) → canh lại định kỳ, như các khối DANMO / MPMA */
  canh(); setInterval(canh, 700);
  /* ==VA-THUVAI-25-11== ③ trang dựng DOM xong là đổi ngay (trước: chờ nhịp 700 ms → form mã/PIN cũ còn nhận thao tác) — 10 giây đầu, gộp theo khung hình */
  try { var _hen = 0, _mo = new MutationObserver(function(){ if (_hen) return; _hen = requestAnimationFrame(function(){ _hen = 0; canh(); }); });
    _mo.observe(D, { childList: true, subtree: true });   /* ==VA-RAOHTML5-19-12== */ setTimeout(function(){ _mo.disconnect(); }, 10000); } catch (e) {}
  W.__chiLinkCanh = canh;
})();

/* ── khoi_tudinha.js ── */
/* ==VA-TUDINHA-25-11== Ở NHÀ mặc định «🔓 Tự đi», ở lớp mặc định «🔗 Theo thầy» — thầy 25/11: «em mở deck ở nhà thì chế độ mặc định là tự đi nhé. ở lớp thì mặc định là theo thầy.»
   Trang bài A1/A2/B1/GIA (khối SYNC dungTheoThay: var bat = true): ở nhà (?nha=1 · window.__oNha) thầy đã không kéo slide (nhay() return) nhưng NÚT vẫn ghi «Theo thầy».
   Khối này: ở nhà, khi nút #theoNut hiện «Theo thầy» (không khoá) → bấm hộ MỘT lần cho thành «Tự đi» (trạng thái thật của khối SYNC đổi theo, em bấm lại vẫn được).
   Ở lớp: không làm gì. Phát Âm (mp-* · hoc-<cặp>) đã tự đi ở nhà từ VA-NHAGON-19-08 — khối không đụng (không có #theoNut).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_tudinha.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function(){
  var W = window, D = document;
  if (W.__tuDiNha) return; W.__tuDiNha = 1;
  var nha = false; try { nha = W.__oNha === true || new URLSearchParams(location.search).get('nha') === '1'; } catch (e) {}
  if (!nha) return;
  var lan = 0, xong = false;
  var t = setInterval(function(){
    lan++;
    var n = D.getElementById('theoNut');
    if (n && !xong){
      var c = n.textContent || '';
      if (/Theo thầy/.test(c) && !/khoá/.test(c)) { xong = true; try { n.click(); } catch (e) {} }
      else if (/Tự đi/.test(c)) xong = true;
    }
    if (xong || lan > 40) clearInterval(t);
  }, 300);
  W.__tuDiNhaTT = function(){ return { nha: nha, xong: xong }; };   /* bài kiểm */
})();

/* ── khoi_lbmach.js ── */
/* ==VA-LBMACH-25-11== ==VA-LBMACH2-25-12== HỘP MÁCH của chế độ luyện lại («🔁 Chế độ luyện lại · N câu. Chọn lại rồi bấm ✅…») bị BÓP thành cột 60 px trên điện thoại khi học Ở NHÀ.
   Thầy 25/11 (ảnh GIA 01 ?nha=1, khoanh hộp chữ dọc từng chữ một): «phần này đang bị lỗi».
   Đo: luật ⑤ của trang bài (@media ≤767px: «html.hsONha body [data-lb-tren]{ right:6px !important; bottom:calc(70px…) !important; width:60px; height:54px; font-size:12px … }»)
   viết cho NÚT phiếu nhưng bắt MỌI phần tử [data-lb-tren] — kể cả hộp mách (inline left:50% + translateX, không có width) → rộng 60 px, chữ 12 px, đè lên thanh luyện.
   Sửa ở file chung (không vá 270 trang): chừa riêng hộp mách (nhận bằng inline «left:50%» — trình duyệt viết lại thành «left: 50%», nên bắt CẢ HAI) — full ngang, chữ 15 px, nằm TRÊN thanh luyện.
   BẢN 2 (25/12): bản 1 chèn <style> MỘT lần lúc file chung chạy; ngay sau đó trang bài dựng lại cả cây DOM nên <style> ấy mất, hộp vẫn là cột 60 px ở MỌI trang A1, A2, B1, GIA (đo csmat.mjs 25/12:
   trong 82–91 <style> file chung chèn, đúng một cái này mất). Nay soát lại mỗi giây rưỡi như các khối khác. Thanh nút của chế độ luyện (data-luyen-thanh) không đụng.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_lbmach.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function(){
  var W = window, D = document;
  if (W.__lbMach) return; W.__lbMach = 'VA-LBMACH2-25-12';
  function gan(){
    if (D.getElementById('lbMachCss')) return;
    var st = D.createElement('style'), H = ':not([data-luyen-thanh])'; st.id = 'lbMachCss';
    st.textContent = '@media (max-width:767px){html.hsONha body [data-lb-tren]' + H + '[style*="left:50%"],html.hsONha body [data-lb-tren]' + H + '[style*="left: 50%"]{left:10px!important;right:10px!important;transform:none!important;'
      + 'width:auto!important;height:auto!important;max-width:none!important;padding:10px 8px 10px 14px!important;font-size:15px!important;line-height:1.45!important;'
      + 'white-space:normal!important;border-radius:14px!important;bottom:calc(150px + env(safe-area-inset-bottom))!important}}';
    (D.head || D.documentElement).appendChild(st);
  }
  gan(); setInterval(gan, 1500);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', gan);
})();

/* ── khoi_nopmot.js ── */
/* ==VA-NOPMOTSLIDE-26-11== BẤM NỘP Ở SLIDE NÀO THÌ CHỈ GỬI + CHỈ GHI «ĐÃ NỘP» CÂU CỦA SLIDE ẤY. Thầy đồng ý 26/11: «Sửa: chỉ gửi câu slide đang nộp».
   Lỗi (đo trên hoc-b1-c4l4): em làm câu slide 7 nhưng chưa nộp slide 7, rồi bấm 📤 ở slide 6 → collectAll() quét MỌI slide nên bài gửi đi mang cả câu
   slide 7, và window.__ghiNop (VA-NOPCAU-26-08) ghi mọi [data-qn] đã làm vào hs:danop:<bài> → lời giải / Script (VA-KHOATS) / chỉ chỗ / 🎧 của slide 7 mở luôn.
   collectAll/stuSubmit nằm kín trong closure của trang (310 trang hoc-a1/a2/b1/grammar) → không ghi đè được từ đây. Hai chỗ chặn:
     ① bọc window.fetch: POST /rest/v1/submissions trong 60 giây sau cú bấm .scSend (không phải poll / BOARD- / GAME-) → lọc items còn câu của
        SLIDE LÚC BẤM (khoá q = data-qn trong slide, hoặc khoá dự phòng «<số slide>.<n>»), tính lại right_cnt / total_cnt / blank_cnt y luật collectAll.
     ② bọc window.__ghiNop: sổ đã-nộp = sổ CŨ ∪ (câu đã làm ∩ câu của slide lúc bấm). Phải nằm TRONG lớp bọc của VA-NGHECA2 (khoi_ngheca2.js gọi __nopMot.boc()
        trước khi bọc) để sổ hai phần nghe chỉ nhận câu thật sự vừa nộp.
   Không lọc (giữ «nộp cả bài» như cũ) khi: slide lúc bấm không có câu nào ([data-qn]) · đang luyện lại (__dangLuyenLai) · trang không có __ghiNop (lam-*).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_nopmot.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_nopmotslide.js */
(function(){
  var W = window, D = document;
  if (W.__nopMot) return;
  var BAN = 'VA-NOPMOTSLIDE-26-11', HAN = 60000;
  var luc = 0, slNop = null;
  function bai(){ try { return (D.body && D.body.getAttribute('data-lesson')) || 'bai'; } catch (e) { return 'bai'; } }
  function slides(){ return [].slice.call(D.querySelectorAll('#page section.slide')); }
  function slideOn(){ return D.querySelector('#page section.slide.on'); }
  function luyen(){ try { return typeof W.__dangLuyenLai === 'function' && !!W.__dangLuyenLai(); } catch (e) { return false; } }
  function slideNop(){ return (slNop && (Date.now() - luc) < HAN && slNop.isConnected) ? slNop : slideOn(); }
  function qnCua(sc){ var o = []; if (sc) [].forEach.call(sc.querySelectorAll('[data-qn]'), function(k){ var q = String(k.getAttribute('data-qn') || ''); if (q && o.indexOf(q) < 0) o.push(q); }); return o; }
  function dangLoc(){ return typeof W.__ghiNop === 'function' && !luyen(); }

  /* nhớ slide ngay lúc bấm (pha bắt — trước ô xác nhận VA-NOPXN và trước bộ nộp của trang) */
  W.addEventListener('click', function(e){
    var b = e.target && e.target.closest && e.target.closest('.scSend'); if (!b) return;
    luc = Date.now(); slNop = slideOn();
  }, true);

  /* ① lọc bài gửi đi */
  function locItems(items){
    var sc = slideNop(); if (!sc) return null;
    var qs = qnCua(sc); if (!qs.length) return null;
    var vt = slides().indexOf(sc), tien = vt >= 0 ? (vt + 1) + '.' : null;
    var giu = items.filter(function(it){
      if (!it) return false;
      var q = String(it.q == null ? '' : it.q);
      return qs.indexOf(q) >= 0 || (tien && q.indexOf(tien) === 0 && !/^\d+$/.test(q));
    });
    return giu.length ? giu : null;
  }
  function locBody(body){
    if (typeof body !== 'string' || (Date.now() - luc) > HAN || !dangLoc()) return body;
    var o; try { o = JSON.parse(body); } catch (e) { return body; }
    if (!o || !Array.isArray(o.items) || !o.items.length) return body;
    if (/^(BOARD|GAME)-/.test(String(o.lesson || ''))) return body;
    if (o.items.some(function(it){ return it && (it.q === 'poll' || it.q === 'here'); })) return body;
    var giu = locItems(o.items); if (!giu || giu.length === o.items.length) return body;
    o.items = giu;
    o.right_cnt = giu.filter(function(it){ return it.ok === true; }).length;
    o.total_cnt = giu.filter(function(it){ return it.t !== 'W'; }).length;
    o.blank_cnt = giu.filter(function(it){ return it.ok === null; }).length;
    return JSON.stringify(o);
  }
  var f0 = W.fetch;
  if (typeof f0 === 'function') {
    var g = function(input, init){
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (init && /\/rest\/v1\/submissions(\?|$)/.test(url) && String(init.method || '').toUpperCase() === 'POST') {
          var nb = locBody(init.body);
          if (nb !== init.body) { var c = {}; for (var k in init) c[k] = init[k]; c.body = nb; init = c; }
        }
      } catch (e) {}
      return f0.apply(this, [input, init].concat([].slice.call(arguments, 2)));
    };
    g.__nopMot = 1; W.fetch = g;
  }

  /* ② lọc sổ đã-nộp */
  function dsCu(){
    try { var x = localStorage.getItem('hs:danop:' + bai()); if (!x || x.charAt(0) !== '[') return []; var a = JSON.parse(x); return Array.isArray(a) ? a.map(String) : []; }
    catch (e) { return []; }
  }
  function boc(){
    var f = W.__ghiNop;
    if (typeof f !== 'function' || f.__nopMot || f.__ngheBoc) return;
    var h = function(){
      var truoc = dsCu();
      var ds = f.apply(this, arguments);
      try {
        if (!Array.isArray(ds) || luyen()) return ds;
        var qs = qnCua(slideNop()); if (!qs.length) return ds;           /* slide không có câu → nộp cả bài như cũ */
        var moi = truoc.slice();
        ds.map(String).forEach(function(q){ if (qs.indexOf(q) >= 0 && moi.indexOf(q) < 0) moi.push(q); });
        localStorage.setItem('hs:danop:' + bai(), JSON.stringify(moi));
        return moi;
      } catch (e) { return ds; }
    };
    for (var k in f) { try { if (f.hasOwnProperty(k)) h[k] = f[k]; } catch (e) {} }
    h.__nopMot = 1; W.__ghiNop = h;
  }
  W.__nopMot = { ban: BAN, boc: boc, locBody: locBody };
  boc();
  var lan = 0, t = setInterval(function(){ lan++; boc(); if ((W.__ghiNop && W.__ghiNop.__nopMot) || lan > 30) clearInterval(t); }, 500);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boc);
})();

/* ── khoi_dangnop.js ── */
/* ==VA-DANGNOP-24-12== NÚT 📤 NỘP KHÔNG KẸT CHỮ, KHÔNG GỬI TRÙNG (việc 1, thấy lúc chạy thử nguyên buổi, đo bằng suco5.mjs trên trang thật)
   Mã nộp trong trang làm: old = chữ trên nút lúc bấm → «⏳ Đang nộp…» → «✓ Đã nộp · 3/3 phần này» → 3,5 giây sau trả lại old. Hai chỗ hỏng:
     ① em nộp slide này rồi sang ngay slide sau nộp tiếp: old đã là «✓ Đã nộp · 3/3 phần này», nên chữ ấy ĐỨNG MÃI. Tới slide chưa nộp nút vẫn ghi «Đã nộp», em bỏ qua, thầy thiếu bài.
     ② mạng chậm, em sốt ruột bấm nữa: mỗi lần bấm là một dòng gửi thêm, và nút kẹt mãi ở «⏳ Đang nộp…», em tưởng nộp không được.
   Nay: slide này đang gửi thì cú bấm sau không gửi thêm, hiện «Bài đang gửi…»; quá 15 giây chưa xong thì cho bấm lại; sang slide khác bấm Nộp thì vẫn gửi ngay · trước khi gửi, nút được trả về chữ gốc · sang slide khác thì chữ «Đã nộp» của slide trước không theo sang.
   Không đụng mã nộp, hộp hỏi lại (VA-NOPXACNHAN), lọc câu theo slide (VA-NOPMOTSLIDE), luyện lại (VA-NOPLAMLAI: nút.click() vẫn đi qua như thường).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_dangnop.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D, W) {
  if (W.__dangNop) return; W.__dangNop = 1;
  var HAN = 15000, luc = 0, goc = '', slide = null, daXem = null, tu = 0;
  function chu(b) { return String(b.textContent || '').trim(); }
  function trang(b) { return /Đang nộp|Đã nộp/.test(chu(b)); }
  function on() { return D.querySelector('#page section.slide.on'); }
  function bao(t) { var o = D.getElementById('toast'); if (!o) return; o.__luyen = 0; o.textContent = t; o.classList.add('on'); clearTimeout(o.__t); o.__t = setTimeout(function () { o.classList.remove('on'); }, 3000); }
  W.addEventListener('click', function (e) {   /* chạy sau hộp hỏi lại, trước mã nộp của trang */
    var b = e.target && e.target.closest && e.target.closest('.scSend'); if (!b) return;
    if (/Đang nộp/.test(chu(b)) && on() === slide && Date.now() - luc < HAN) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); bao('⏳ Bài đang gửi, em đợi vài giây nhé.'); return; }
    if (trang(b)) b.textContent = goc || '📤 Nộp bài'; else goc = b.textContent;
    luc = Date.now(); slide = on();
  }, true);
  function gon(b) { var m = /^✓ Đã nộp · (\d+\/\d+) phần này$/.exec(chu(b)); if (m) b.textContent = '✓ Đã nộp · ' + m[1]; }   /* nút trên điện thoại rộng 97px: bốn chữ «3/3 phần này» xuống ba dòng, dòng cuối bị cắt */
  setInterval(function () {
    var b = D.getElementById('cSend'), n = Date.now(); if (!b) return;
    if (b !== daXem && W.MutationObserver) { daXem = b; new MutationObserver(function () { gon(b); }).observe(b, { childList: true, characterData: true, subtree: true }); }
    if (!trang(b)) { goc = b.textContent; tu = 0; return; }
    if (!/^✓ Đã nộp/.test(chu(b))) { tu = 0; return; }
    if (!tu) tu = n;
    if (n - tu > 1200 && slide && on() !== slide && goc) { b.textContent = goc; tu = 0; }   /* đợi 1,2 giây: sổ «slide đã nộp» và luyện lại dò chữ «Đã nộp» trên nút mỗi 0,4 giây */
  }, 400);
})(document, window);

/* ── khoi_mangem.js ── */
/* ==VA-MANGEM-25-12== mạng của EM rớt hay chậm giữa buổi: máy em nói thật (việc 1, gói 100 · CHỜ THẦY DUYỆT) · khối chung trang em (lớp, nhà, trang làm, lớp Chủ Nhật)
   Đo (suco_moi.py SC17–SC21, máy chủ giả): ① mất mạng thì em đứng yên ở slide cũ, không chữ nào báo ② bấm Nộp lúc ấy thì hộp «📤 Mã bài làm» đầy chữ mã che kín màn, trong khi hàng chờ
   (VA-HANGCHONOP-09-12) đã giữ bài và sẽ tự gửi; có mạng lại hộp vẫn che ③ có mạng lại rồi bài chờ tới một phút mới đi ④ dòng «✓ Đã nộp» hiện 1,2 giây sau cú bấm, chưa cần biết bài đã tới chưa.
   ⑤ lớp Chủ Nhật nộp bằng mã (mp_nop) thì hàng chờ không giữ: máy vừa ghi «Chưa gửi được» vừa ghi «✓ Đã nộp», có mạng lại không tự gửi, em tưởng xong rồi.
   Sửa: ① ba lượt hỏi máy chủ liền nhau đều hỏng, từ 4 giây → viên «📶 Mất mạng, đang nối lại…» góc phải trên; có mạng thì «✅ Có mạng lại» 2,5 giây ② hàng chờ ĐÃ giữ bài thì giấu hộp mã
   (máy chặn bộ nhớ, không giữ được bài → hộp mã vẫn hiện như cũ) ③ có mạng lại là gọi hàng chờ gửi ngay ④ còn đang gửi thì «⏳ Mạng chậm, bài đang gửi…», tới nơi mới «✓ Đã nộp», hỏng thì bỏ dòng ấy
   ⑤ lớp Chủ Nhật: trang còn mở thì khối này giữ lượt nộp hỏng vì mạng, có mạng lại là gửi qua đúng đường cũ của trang.
   ⑥ trang Phát Âm (hoc-<cặp âm>, mp-*): phiếu «📨 Phần A · đã nộp · bài đã đến tay thầy» mở TRƯỚC khi máy chủ nhận bài; rớt mạng thì phiếu ấy vẫn đứng che màn, em tin là xong.
   Sửa: đang gửi thì phiếu ghi «đang gửi», hỏng thì «chưa gửi được · bài đã giữ trên máy, có mạng là tự gửi», bài tới nơi mới trở lại «đã nộp · bài đã đến tay thầy».
   Chỉ nhìn lời gọi tới supabase, không đổi kết quả trả về cho ai, không đụng câu, khoá, điểm. */
(function () {
  var W = window, D = document, goc = W.fetch;
  if (W.__mangEm || typeof goc !== 'function') return; W.__mangEm = 1;
  var loi = 0, dau = 0, cuoi = 0, mat = false, vien = null, hen = 0, gui = 0, treo = [], dangTreo = false, luotTreo = 0, moTreo = 0, cho = 0, cauCu = '', DANG = '⏳ Mạng chậm, bài đang gửi…';
  function o(id) { return D.getElementById(id); }
  function hang() { try { return W.__hangChoNopXem ? W.__hangChoNopXem().length : 0; } catch (e) { return 0; } }
  function ve(chu, nen) {
    if (!D.body) return;
    if (!vien || !D.body.contains(vien)) {
      var st = D.createElement('style'); st.textContent = '#stuCode.meGiu{display:none!important}'; D.body.appendChild(st);
      vien = D.createElement('div'); vien.id = 'mangEm'; vien.setAttribute('role', 'status');
      vien.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 9px);right:8px;z-index:2147481000;max-width:62vw;box-sizing:border-box;padding:7px 12px;border-radius:999px;font:700 14px/1.3 system-ui,sans-serif;color:#fff;text-align:center;pointer-events:none;box-shadow:0 3px 12px rgba(0,0,0,.35);display:none';
      if (D.querySelector('deck-stage')) { vien.style.top = 'calc(env(safe-area-inset-top,0px) + 50px)'; vien.style.right = 'auto'; vien.style.left = '12px'; }   /* trang Phát Âm: góc phải trên là nút «Theo thầy» */
      D.body.appendChild(vien);
    }
    if (!chu) { vien.style.display = 'none'; return; }
    if (vien.textContent !== chu) vien.textContent = chu;
    vien.style.background = nen; vien.style.display = 'block';
  }
  function hong() { cuoi = Date.now(); if (!loi) dau = cuoi; loi++; if (loi >= 3 && cuoi - dau >= 4000) vao(); }
  function vao() { if (mat) return; mat = true; clearTimeout(hen); nhip(); }
  function ra() {
    loi = 0; if (!mat) return; mat = false;
    ve('✅ Có mạng lại', '#1f6b3a'); clearTimeout(hen); hen = setTimeout(ve, 2500);
    if (hang() && W.__hangChoNopGui) setTimeout(W.__hangChoNopGui, 300);
    if (treo.length) setTimeout(guiTreo, 300);
  }
  /* ==VA-MANGEM3-25-12== lớp Chủ Nhật: bài chờ cất vào localStorage theo từng em, tải lại trang hay điện thoại tự đóng tab vẫn còn (ba ngày);
     máy chủ trục trặc (5xx, 402, 408, 429) cũng cất, thử lại sau 8, 16, 30 giây… Em tự bấm Nộp lại mà tới nơi thì bỏ bản chờ của đúng phần ấy. */
  function soTreo() { var h = ''; try { h = sessionStorage.getItem('gia:hs') || ''; } catch (e) {} return h ? 'giaTreo:' + h : ''; }
  function catTreo() { var k = soTreo(); if (!k) return; try { if (treo.length) localStorage.setItem(k, JSON.stringify(treo.map(function (x) { return { u: x.u, b: x.o.body, luc: x.luc }; }))); else localStorage.removeItem(k); } catch (e) {} }
  function docTreo() {
    var k = soTreo(), a = []; if (!k) return; try { a = JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) {}
    a.forEach(function (x) { if (x && x.u && typeof x.b === 'string' && Date.now() - x.luc < 2592e5 && !treo.some(function (y) { return y.o.body === x.b; })) treo.push({ u: x.u, o: { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: x.b }, luc: x.luc }); });
    catTreo(); if (treo.length) { luotTreo = 0; moTreo = Date.now() + 1000; }
  }
  function phan(b) { try { var g = JSON.parse(b); g = Array.isArray(g) ? g[0] : g; return g.lesson + '|' + (g.items || []).map(function (i) { return i.q || i.i || ''; }).join(','); } catch (e) { return b; } }
  function giuTreo(u, op, mang) {
    try { if (W.__nopMot && W.__nopMot.locBody) { var lb = W.__nopMot.locBody(op.body); if (lb !== op.body) { var c = {}; for (var k in op) c[k] = op[k]; c.body = lb; op = c; } } } catch (e) {}   /* cất đúng câu của slide vừa bấm Nộp (khoi_nopmot chỉ nhớ slide ấy 60 giây) */
    var p = phan(op.body); treo = treo.filter(function (x) { return phan(x.o.body) !== p; }); treo.push({ u: u, o: op, luc: Date.now() }); if (treo.length > 12) treo.shift(); catTreo();
    moTreo = Date.now() + [8000, 16000, 30000][Math.min(luotTreo, 2)]; luotTreo++;
    var b = o('giaBao'); if (b) b.textContent = mang ? '📶 Mất mạng. Bài của em đã giữ trên máy này, có mạng là tự gửi.' : '📶 Máy chủ đang trục trặc. Bài của em đã giữ trên máy này và sẽ tự gửi lại. Em cứ học tiếp nhé.';
  }
  function guiTreo() {   /* gửi lại từng lượt đã hỏng, đúng thứ tự em nộp */
    var x = treo[0]; if (!x || dangTreo) return; dangTreo = true;
    W.fetch(x.u, x.o).then(function (r) {
      dangTreo = false; if (!r) return;
      if (!r.ok) { if (r.status < 500 && r.status !== 402 && r.status !== 408 && r.status !== 429 && r.status !== 401 && r.status !== 409) { treo = treo.filter(function (y) { return y !== x; }); catTreo(); } return; }   /* máy chủ từ chối hẳn: gửi nữa cũng vô ích */
      luotTreo = 0; ve('✅ Đã gửi bài còn giữ trên máy', '#1f6b3a'); clearTimeout(hen); hen = setTimeout(ve, 5000); setTimeout(guiTreo, 200);
    }, function () { dangTreo = false; });
  }
  function nhip() {
    if (treo.length && !mat && !dangTreo && Date.now() > moTreo) { moTreo = Date.now() + 30000; guiTreo(); }
    if (cho && !hang() && /^✅/.test((o('hangChoNopBao') || {}).textContent || '')) phieuPA('xong');   /* hàng chờ báo đã gửi xong */
    if (!mat) return;
    if (Date.now() - cuoi > 15000 && navigator.onLine !== false) { mat = false; loi = 0; ve(); return; }   /* trang không hỏi máy chủ đều đặn (ở nhà): đừng để viên đứng mãi */
    ve(hang() ? '📶 Mất mạng · đã giữ bài em' : treo.length ? '📶 Mất mạng · sẽ tự gửi bài' : '📶 Mất mạng, đang nối lại…', '#8a4b00');
  }
  function toast() { var t = o('toast'); return t && t.classList.contains('on') ? t : null; }
  /* cú nộp hỏng: giấu hộp mã khi hàng chờ đã giữ bài (giữ lớp «on» 2,2 giây: các khối khác nhìn lớp ấy mà biết bài CHƯA đi), và bỏ dòng «✓ Đã nộp».
     Dùng chuỗi setTimeout: trang em nâng mọi setInterval dưới 500 ms lên 900 ms (VA-NHIP-12-08). */
  function nopHong() {
    var het = Date.now() + 2200;
    (function soi() {
      var c = o('stuCode'), t = toast(); ve0();
      if (c && c.classList.contains('on') && hang()) c.classList.add('meGiu');
      if (t && /^(✓ Đã nộp|⏳ Mạng chậm)/.test(t.textContent)) t.classList.remove('on');
      if (Date.now() < het) { setTimeout(soi, 60); return; }
      if (c && c.classList.contains('meGiu')) { c.classList.remove('on'); c.classList.remove('meGiu'); try { localStorage.removeItem('hs3:MAU-HS:treo'); } catch (e) {} }   /* sổ treo đời cũ: nút «Nộp lại bài đã lưu» đã bỏ từ 13/08 mà dòng nhắc bấm nó vẫn hiện */
    })();
  }
  /* ⑥ phiếu nộp của trang Phát Âm */
  function phieuPA(k) {
    var giu = k === 'hong' && hang() > 0; cho = giu ? 1 : 0;
    [].forEach.call(D.querySelectorAll('[data-lb-tren="1"]'), function (p) {
      var t = p.children[1], c = p.children[2]; if (!t || !c) return;
      if (!c.__goc) { if (!/đến tay thầy/.test(c.textContent)) return; c.__goc = c.textContent; t.__goc = t.textContent; }
      if (k === 'xong') { if (!c.__cho) return; c.__cho = 0; t.textContent = t.__goc; c.textContent = c.__goc; return; }
      c.__cho = 1; t.textContent = t.__goc.replace('đã nộp', k === 'cho' ? 'đang gửi' : 'chưa gửi được');
      c.textContent = k === 'cho' ? '⏳ đang gửi cho thầy…' : giu ? '📶 Mất mạng · bài đã giữ trên máy em, có mạng là tự gửi' : '📶 Mất mạng · có mạng thì em bấm Nộp lại nhé';
    });
    if (k === 'hong' && giu) [].forEach.call(D.querySelectorAll('div,span'), function (e) { if (!e.children.length && /^⚠ Mất mạng nên chưa gửi được/.test(e.textContent)) e.textContent = '📶 Mất mạng · có mạng là bài tự gửi'; });
  }
  function ve0() { if (!vien || !D.body.contains(vien)) ve(); }
  /* đang gửi: dòng «✓ Đã nộp» hiện sớm thì đổi thành «đang gửi» cho tới khi bài tới nơi */
  function dangGui() { if (!gui) return; var t = toast(); if (t && /^✓ Đã nộp/.test(t.textContent)) { cauCu = t.textContent; t.textContent = DANG; clearTimeout(t.__pt); } setTimeout(dangGui, 80); }
  function guiXong(ok) {
    gui = Math.max(0, gui - 1); if (gui) return;
    var t = toast(); if (t && t.textContent === DANG) { if (ok) { t.textContent = cauCu; t.__pt = setTimeout(function () { t.classList.remove('on'); }, 4200); } else t.classList.remove('on'); }
  }
  W.fetch = function (u, op) {
    var p = goc.apply(this, arguments), l = String((u && u.url) || u || '');
    if (!/supabase\.co/.test(l)) return p;
    var nop = op && /post/i.test(op.method || '') && /\/submissions(\?|$)/.test(l) && !/"lesson":"(BOARD|GAME)-/.test(String(op.body || ''));
    if (nop) { phieuPA('cho'); if (!gui++) dangGui(); }
    p.then(function (r) {
      var g = W.__giaNopCuoi, dut = nop && r && !r.ok && g && g.loi === 'mang';   /* lớp Chủ Nhật: rớt mạng mà vẫn trả về một Response 503 */
      var truc = nop && r && !dut && g && (r.status >= 500 || r.status === 402 || r.status === 408 || r.status === 429);
      if (dut) { hong(); giuTreo(u, op, true); } else { if (truc) giuTreo(u, op, false); else if (nop && r && r.ok && g && treo.length) { var ob = op.body; try { ob = W.__nopMot.locBody(ob); } catch (e) {} var ph = phan(ob); treo = treo.filter(function (x) { return phan(x.o.body) !== ph; }); catTreo(); moTreo = Date.now() + 800; } ra(); }
      if (nop) { guiXong(r && r.ok); if (r && r.ok) phieuPA('xong'); else nopHong(); }
    }, function (e) { if (nop) { guiXong(false); nopHong(); setTimeout(function () { phieuPA('hong'); }, 60); } if (e && e.name === 'AbortError') return; hong(); });
    return p;
  };
  for (var k in goc) try { W.fetch[k] = goc[k]; } catch (e) {}
  W.addEventListener('offline', function () { cuoi = Date.now(); vao(); });
  W.addEventListener('online', function () { setTimeout(ra, 1500); });
  setInterval(nhip, 500);
  setTimeout(docTreo, 3500);
})();

/* ── khoi_giu402.js ── */
/* ==VA-GIU402-25-12== máy chủ chặn vì vượt gói (mã 402): giữ bài em trên máy, mở lại thì tự gửi (việc 1, gói L1 · CHỜ THẦY DUYỆT) · khối chung trang em
   Đo (suco_moi.py SC25, dbg3): hàng chờ ở đầu trang (VA-HANGCHONOP-09-12) giữ bài khi mất mạng, 5xx, 408, 429 nhưng BỎ 402. Em bấm Nộp: hộp mã mở ra, không chữ nào nói vì sao; gói mở lại 45 giây sau vẫn 0 bài tới thầy.
   Sửa: 402 thì cất vào sổ riêng «hangCho402» (hàng chờ đời cũ gặp 402 lúc gửi lại sẽ xoá bài, nên không cất vào đó ngay). Thấy máy chủ trả lời được thì chuyển sang hàng chờ cũ và gọi nó gửi.
   Không đổi kết quả trả về cho ai, không đụng câu, khoá, điểm. */
(function () {
  var W = window, D = document, goc = W.fetch, SO = 'hangCho402', CU = 'hangChoNop';
  if (W.__giu402 || typeof goc !== 'function') return; W.__giu402 = 1;
  function doc(k) { try { var a = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function luu(k, a) { try { if (a.length) localStorage.setItem(k, JSON.stringify(a)); else localStorage.removeItem(k); return true; } catch (e) { return false; } }
  function dau(h) { var r = {}; try { if (h && typeof h.forEach === 'function' && !Array.isArray(h)) h.forEach(function (v, k) { r[k] = v; }); else if (Array.isArray(h)) h.forEach(function (p) { r[p[0]] = p[1]; }); else for (var k in h || {}) r[k] = h[k]; } catch (e) {} return r; }
  function giuDuoc(b) { try { var g = JSON.parse(b), i = g && g.items; return !!g && !Array.isArray(g) && b.length < 300000 && !/^(BOARD|GAME)-/.test(String(g.lesson || '')) && !(Array.isArray(i) && i[0] && (i[0].q === 'poll' || i[0].q === 'here')); } catch (e) { return false; } }
  var hop = null, hen = 0;
  function bao(chu, nen) {
    if (!D.body) return;
    if (!hop) { hop = D.createElement('div'); hop.id = 'giu402'; hop.setAttribute('role', 'status'); hop.style.cssText = 'position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:2147482000;width:max-content;max-width:92vw;box-sizing:border-box;padding:12px 16px;border-radius:12px;font:600 15px/1.4 system-ui,sans-serif;color:#fff;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.35)'; D.body.appendChild(hop); }
    hop.style.background = nen; hop.textContent = chu; hop.style.display = 'block'; clearTimeout(hen); hen = setTimeout(function () { hop.style.display = 'none'; }, 9000);
  }
  /* ==VA-MANGEM3-25-12== cất đúng câu của slide vừa bấm Nộp: khoi_nopmot cắt ở lớp trong, tới đây bài còn nguyên cả trang */
  function gon(o) { try { var b = W.__nopMot.locBody(o.body); if (b !== o.body) { var c = {}; for (var k in o) c[k] = o[k]; c.body = b; return c; } } catch (e) {} return o; }
  function giu(u, o) {
    var a = doc(SO); if (!a.some(function (x) { return x.b === o.body; })) { a.push({ luc: Date.now(), u: u, h: dau(o.headers), b: o.body, n: 0 }); if (a.length > 40) a.shift(); }
    if (!luu(SO, a)) return;   /* máy chặn bộ nhớ: để hộp mã đời cũ hiện như trước */
    bao('📥 Máy chủ đang nghỉ. Bài của em đã giữ trên máy này, máy chủ chạy lại thì tự gửi. Em cứ học tiếp nhé.', '#7a4b00');
    var het = Date.now() + 2200; (function soi() { var c = D.getElementById('stuCode'); if (c && c.classList.contains('on')) c.classList.remove('on'); if (Date.now() < het) setTimeout(soi, 60); })();
  }
  function chuyen() {   /* máy chủ đã trả lời: đưa bài sang hàng chờ cũ, nó gửi lần lượt và báo «Đã gửi xong» */
    var a = doc(SO); if (!a.length || !W.__hangChoNopGui) return;
    var c = doc(CU); a.forEach(function (x) { if (!c.some(function (y) { return y.b === x.b; })) c.push(x); });
    if (luu(CU, c)) { luu(SO, []); setTimeout(W.__hangChoNopGui, 300); }
  }
  W.fetch = function (u, op) {
    var p = goc.apply(this, arguments), l = String((u && u.url) || u || '');
    if (!/supabase\.co/.test(l)) return p;
    p.then(function (r) {
      if (!r) return;
      if (r.status === 402) { if (op && typeof op.body === 'string' && /post/i.test(op.method || '') && /\/rest\/v1\/submissions(\?|$)/.test(l) && giuDuoc(op.body) && !W.__giaNopCuoi) giu(l, gon(op)); }
      else if (r.ok) chuyen();
    }, function () {});
    return p;
  };
  for (var k in goc) try { W.fetch[k] = goc[k]; } catch (e) {}
  W.__giu402Xem = function () { return doc(SO); };
})();

/* ── khoi_ngheca2.js ── */
/* ==VA-NGHECA2-25-11== HAI PHẦN NGHE NỐI NHAU → MỘT CỔNG MỞ CHỮA. ChatGPT soi bài thử B1 LS Ch1 L1 (25/11, mục 3): nộp riêng Listen 1 (câu 4–8)
   là đã mở được chỉ chỗ / nghe bằng chứng / luyện lại / đúng-sai cho câu 4–8 — lộ bài cho Listen 2 (câu 9–14, cùng một bài nghe).
   Luật: trang có <body data-nghe-nhom="4-14"> (nhiều dải: "4-14;20-25") → câu trong dải CHỈ mở khi CẢ dải đã nằm trong bài nộp
   (mọi slide chứa câu của dải đã được nộp thành công, hoặc mọi câu của dải có trong bài nộp). Mở rồi thì giữ (ôn lại sau đó vẫn được).
   Cách làm — chặn TỪ GỐC, không vá từng cửa:
     ① bọc window.__ghiNop (VA-NOPCAU-26-08, chỉ gọi khi nộp THÀNH CÔNG / chép mã): dải chưa đủ thì câu của dải KHÔNG được ghi vào
        hs:danop:<bài> → mọi cửa đọc sổ ấy tự khoá theo: chỉ chỗ (VA-CHICHO · VA-CHILOI moChoCau), 🎧 nghe lại theo cổng nộp (VA-CONGLO.nop),
        khoá Script (VA-KHOATS), tô lại phần đã nộp ở nhà (VA-HSDOT2 ④).
     ② cửa không đọc sổ: __phieuTQPhan (chữ «Đã nộp r/t» + lời mời luyện lại) · __moLuyenLai · __moPhieuTong/__phieuTQMo · nút Phiếu/Luyện
        → chặn khi dải chưa mở mà em đã làm câu trong dải. Dấu đúng/sai + «✓ Đáp án» ở nhà (VA-NHAKQ) · 🎧/📍 cuối câu: giấu bằng CSS và gỡ.
   Không có data-nghe-nhom → KHÔNG làm gì (dừng dò sau 30 giây). Deck thầy không nạp file này (luôn mở cho thầy).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_ngheca2.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_ngheca2.js */
(function(){
  var W = window, D = document;
  if (W.__ngheCa2) return;
  var BAN = 'VA-NGHECA2-25-11';
  function attr(){ try { return (D.body && D.body.getAttribute('data-nghe-nhom')) || ''; } catch (e) { return ''; } }
  function bai(){ try { return (D.body && D.body.getAttribute('data-lesson')) || 'bai'; } catch (e) { return 'bai'; } }
  function dai(){                                   /* "4-14;20-25" → [[4..14],[20..25]] (chuỗi số câu) */
    var out = [];
    String(attr()).split(/[;,]/).forEach(function(p){
      var m = /^\s*(\d+)\s*[-–]\s*(\d+)\s*$/.exec(p); if (!m) return;
      var a = +m[1], b = +m[2], ds = []; if (b < a) return;
      for (var i = a; i <= b; i++) ds.push(String(i));
      out.push(ds);
    });
    return out;
  }
  function khoaSo(){ return 'hs:nghenop:' + bai(); }
  function docSo(){ try { var x = JSON.parse(localStorage.getItem(khoaSo()) || 'null'); if (x && Array.isArray(x.q) && Array.isArray(x.mo)) return x; } catch (e) {} return { q: [], mo: [] }; }
  function ghiSo(x){ try { localStorage.setItem(khoaSo(), JSON.stringify(x)); } catch (e) {} }
  function moDai(i){ return docSo().mo.indexOf(i) >= 0; }
  function daiCua(qn){ var ds = dai(); qn = String(qn); for (var i = 0; i < ds.length; i++) if (ds[i].indexOf(qn) >= 0) return i; return -1; }
  function moCau(qn){ var i = daiCua(qn); return i < 0 || moDai(i); }
  function moHet(){ var ds = dai(); for (var i = 0; i < ds.length; i++) if (!moDai(i)) return false; return true; }
  function slideOn(){ return D.querySelector('#page section.slide.on') || D.querySelector('section.slide.on'); }
  function qnCua(sec){ return sec ? [].map.call(sec.querySelectorAll('[data-qn]'), function(k){ return String(k.getAttribute('data-qn')); }) : []; }
  function daLam(kh){
    try {
      if (kh.querySelector('.qopt.sel, .tfbtn.sel, .blank.filled')) return true;
      return [].some.call(kh.querySelectorAll('.gap, .win'), function(o){ return o.tagName === 'SELECT' ? o.selectedIndex > 0 : String(o.value || '').trim() !== ''; });
    } catch (e) { return false; }
  }
  /* em đã chạm vào dải chưa mở nào chưa (đang ở giữa lượt làm đầu) */
  function dangLamDo(){
    var ds = dai();
    for (var i = 0; i < ds.length; i++) {
      if (moDai(i)) continue;
      for (var k = 0; k < ds[i].length; k++) {
        var kh = D.querySelector('[data-qn="' + ds[i][k] + '"]');
        if (kh && daLam(kh)) return true;
      }
      var sc = slideOn(); if (sc && qnCua(sc).some(function(q){ return ds[i].indexOf(q) >= 0; })) return true;
    }
    return false;
  }
  function chuDai(){                                 /* «câu 4–8 và 9–14» theo slide */
    var out = [];
    dai().forEach(function(d, i){
      if (moDai(i)) return;
      [].forEach.call(D.querySelectorAll('section.slide'), function(sc){
        var so = qnCua(sc).filter(function(q){ return d.indexOf(q) >= 0; }).map(Number);
        if (so.length) out.push(Math.min.apply(null, so) + (so.length > 1 ? '–' + Math.max.apply(null, so) : ''));
      });
    });
    return out;
  }
  /* ==VA-NGHECALOI-28-11== LỜI BÁO ĐÚNG THEO CỔNG. Tới 28/11 mọi cổng đều báo «Nộp cả hai phần nghe…» — sai ở bài ôn Midterm/Final
     (cổng 1-20 = 4 slide, RW là bài ĐỌC không có nghe/Script) và ở cổng một slide (LS Ch1 L2 «1-7»). Đo trên trang thật (21 trang B1 có
     data-nghe-nhom): «4-14»/«1-11» = 2 slide 🎧 · «1-7» = 1 slide 🎧 · «1-20» = 4 slide (LS: Recording A/B · RW: Text A/B, không .aud).
     Kiểu cổng đọc từ CHÍNH trang: số slide chứa câu của dải + slide có .aud/audio không + mã bài đuôi MID/FIN.
       thi  (MID/FIN hoặc ≥ 3 slide) → «Nộp đủ N câu chính để mở lời giải và chỉ chỗ» (không nói nghe/Script — RW không có)
       hai  (2 slide)                → «Nộp cả hai phần nghe (câu a–b và c–d)…» (lời cũ; slide không có tiếng thì «cả hai phần»)
       mot  (1 slide)                → «Nộp phần nghe (câu a–b)…»
     Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_ngheca2loi.js */
  function kieuDai(i){
    var d = dai()[i] || [], so = 0, nghe = false;
    [].forEach.call(D.querySelectorAll('section.slide'), function(sc){
      if (!qnCua(sc).some(function(q){ return d.indexOf(q) >= 0; })) return;
      so++;
      if (sc.querySelector('.aud, audio')) nghe = true;
    });
    var thi = /(MID|FIN)$/i.test(String(bai()).trim());
    return { kieu: (thi || so >= 3) ? 'thi' : (so === 2 ? 'hai' : 'mot'), n: d.length, so: so, nghe: nghe };
  }
  function daiDong(){ var ds = dai(); for (var i = 0; i < ds.length; i++) if (!moDai(i)) return i; return 0; }
  function chuBao(){
    var k = kieuDai(daiDong()), c = chuDai(), cau = '(câu ' + (c.length ? c.join(' và ') : '') + ')';
    if (k.kieu === 'thi') return '🔒 Nộp đủ ' + k.n + ' câu chính để mở lời giải và chỉ chỗ nhé.'
      + ' · Explanations and answer locations unlock after you submit all ' + k.n + ' main questions.';
    if (k.kieu === 'hai') return '🔒 Nộp cả hai phần' + (k.nghe ? ' nghe ' : ' ') + cau + ' rồi mới xem đáp án, lời giải, chỉ chỗ và luyện lại nhé.'
      + ' · Answers and explanations unlock after you submit both ' + (k.nghe ? 'listening ' : '') + 'tasks.';
    return '🔒 Nộp ' + (k.nghe ? 'phần nghe ' : 'phần này ') + cau + ' rồi mới xem đáp án, lời giải, chỉ chỗ và luyện lại nhé.'
      + ' · Answers and explanations unlock after you submit ' + (k.nghe ? 'the listening task.' : 'this part.');
  }
  function chuToast(){
    var k = kieuDai(daiDong());
    if (k.kieu === 'thi') return '📤 Thầy đã nhận phần này. Lời giải và chỉ chỗ mở khi em nộp đủ ' + k.n + ' câu chính.';
    if (k.kieu === 'hai') return '📤 Thầy đã nhận phần này. Đáp án và lời giải mở sau khi em nộp cả hai phần' + (k.nghe ? ' nghe.' : '.');
    return '📤 Thầy đã nhận phần này. Đáp án và lời giải mở sau khi em nộp ' + (k.nghe ? 'phần nghe.' : 'phần này.');
  }
  var BAO_HEN = 0;
  function bao(){
    var o = D.getElementById('ngheCa2Bao');
    if (!o) {
      o = D.createElement('div'); o.id = 'ngheCa2Bao'; o.setAttribute('role', 'status');
      o.style.cssText = 'position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:2147483600;max-width:92vw;'
        + 'background:#2a2105;color:#f8c95c;border:2px solid rgba(248,201,92,.7);border-radius:14px;padding:10px 16px;'
        + 'font:600 16px/1.4 -apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.45);text-align:center;display:none';
      o.addEventListener('click', function(){ o.style.display = 'none'; });
      D.body.appendChild(o);
    }
    o.textContent = chuBao();   /* ==VA-NGHECALOI-28-11== lời theo kiểu cổng */
    o.style.display = 'block'; clearTimeout(BAO_HEN);
    BAO_HEN = setTimeout(function(){ o.style.display = 'none'; }, 4200);
  }

  /* ① lọc sổ đã-nộp ngay lúc nộp thành công */
  function loc(ds, moi){
    if (!Array.isArray(ds)) return ds;
    ds = ds.map(String);
    var so = moi ? { q: [], mo: [] } : docSo(), sc = slideOn(), qs = qnCua(sc), bo = [], them = false;
    dai().forEach(function(d, i){
      if (so.mo.indexOf(i) >= 0) return;
      ds.forEach(function(q){ if (d.indexOf(q) >= 0 && so.q.indexOf(q) < 0) so.q.push(q); });
      if (qs.some(function(q){ return d.indexOf(q) >= 0; }))          /* slide vừa nộp thành công: mọi câu của nó (kể cả câu bỏ trống) đã nộp */
        qs.forEach(function(q){ if (d.indexOf(q) >= 0 && so.q.indexOf(q) < 0) so.q.push(q); });
      if (d.every(function(q){ return so.q.indexOf(q) >= 0; })) {
        so.mo.push(i);
        /* VA-NOPMOTSLIDE-26-11: lớp lọc «chỉ câu slide đang nộp» không còn đưa câu phần nghe TRƯỚC vào ds → dải vừa mở thì trả lại đủ câu đã nộp của dải */
        d.forEach(function(q){ var kq = D.querySelector('[data-qn="' + q + '"]'); if (so.q.indexOf(q) >= 0 && ds.indexOf(q) < 0 && kq && daLam(kq)) { ds.push(q); them = true; } });   /* câu bỏ trống vẫn khoá như cũ */
      }
      else bo = bo.concat(d);
    });
    ghiSo(so);
    if (!bo.length) { if (them) { try { localStorage.setItem('hs:danop:' + bai(), JSON.stringify(ds)); } catch (e) {} } return ds; }
    var con = ds.filter(function(q){ return bo.indexOf(q) < 0; });
    try { localStorage.setItem('hs:danop:' + bai(), JSON.stringify(con)); } catch (e) {}
    return con;
  }
  function chep(g, f, dau){ for (var k in f) { try { if (f.hasOwnProperty(k)) g[k] = f[k]; } catch (e) {} } g[dau] = 1; return g; }
  function boc(){
    try { if (W.__nopMot && W.__nopMot.boc) W.__nopMot.boc(); } catch (e) {}   /* VA-NOPMOTSLIDE-26-11: lớp lọc «chỉ câu slide đang nộp» phải nằm TRONG lớp này */
    var f = W.__ghiNop;
    if (typeof f === 'function' && !f.__ngheBoc) {
      W.__ghiNop = chep(function(){
        var truoc = null; try { truoc = localStorage.getItem('hs:danop:' + bai()); } catch (e) {}
        var ds = f.apply(this, arguments);
        try { return loc(ds, truoc === null); } catch (e) { return ds; }   /* sổ đã-nộp vừa bị xoá (đổi em, VA-XOACONOP) → sổ dải cũng về trắng */
      }, f, '__ngheBoc');
    }
    var p = W.__phieuTQPhan;
    if (typeof p === 'function' && !p.__ngheBoc) {
      W.__phieuTQPhan = chep(function(){
        var r = p.apply(this, arguments), sc = slideOn();
        if (r && sc && qnCua(sc).some(function(q){ return !moCau(q); })) return { r: 0, t: 0, ten: r.ten || '' };   /* không «Đã nộp r/t», không mời luyện lại */
        return r;
      }, p, '__ngheBoc');
    }
    ['__moLuyenLai', '__moPhieuTong', '__phieuTQMo'].forEach(function(ten){
      var m = W[ten];
      if (typeof m === 'function' && !m.__ngheBoc) {
        W[ten] = chep(function(){ if (!moHet() && dangLamDo()) { bao(); return true; } return m.apply(this, arguments); }, m, '__ngheBoc');
      }
    });
  }
  /* ② giấu + gỡ dấu đúng/sai, đáp án, nút 🎧/📍 trên slide của dải chưa mở */
  function quet(){
    var ds = dai(), dong = [];
    ds.forEach(function(d, i){ if (!moDai(i)) dong = dong.concat(d); });
    var co = false;
    [].forEach.call(D.querySelectorAll('section.slide'), function(sc){
      var cho = dong.length && qnCua(sc).some(function(q){ return dong.indexOf(q) >= 0; });
      if (cho) {
        co = true;
        if (!sc.hasAttribute('data-nghe-cho')) sc.setAttribute('data-nghe-cho', '1');
        [].forEach.call(sc.querySelectorAll('.sc-ok, .sc-no'), function(x){ x.classList.remove('sc-ok', 'sc-no'); });
        [].forEach.call(sc.querySelectorAll('.nhaDung'), function(x){ x.classList.remove('nhaDung'); });
        [].forEach.call(sc.querySelectorAll('.nhaDap, .ngheLaiNut, .vungNut'), function(x){ if (x.parentNode) x.parentNode.removeChild(x); });
      } else if (sc.hasAttribute('data-nghe-cho')) sc.removeAttribute('data-nghe-cho');
    });
    try { D.body.classList.toggle('ngheCho', co); } catch (e) {}
  }
  function css(){
    if (D.getElementById('ngheCa2Css') && D.getElementById('ngheCa2Css').isConnected) return;
    var st = D.createElement('style'); st.id = 'ngheCa2Css';
    st.textContent = 'html body.ngheCho section.slide[data-nghe-cho] .sc-ok,html body.ngheCho section.slide[data-nghe-cho] .sc-no,'
      + 'html body.ngheCho section.slide[data-nghe-cho] .nhaDung{outline:none!important}'
      + 'html body.ngheCho section.slide[data-nghe-cho] .nhaDap,html body.ngheCho section.slide[data-nghe-cho] .ngheLaiNut,'
      + 'html body.ngheCho section.slide[data-nghe-cho] .vungNut,html body.ngheCho section.slide[data-nghe-cho] .scScore{display:none!important}';
    (D.head || D.documentElement).appendChild(st);
  }
  function chan(e){
    if (!attr() || moHet()) return;
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    var nut = t.closest('.ngheLaiNut, .vungNut');
    if (nut && nut.closest('section.slide[data-nghe-cho]')) { e.preventDefault(); e.stopImmediatePropagation(); if (e.type === 'click') bao(); return; }
    var b = t.closest('button, a');
    if (b && dangLamDo() && (/Phiếu tổng kết|Luyện \d+ câu|Làm lại các câu em làm sai/.test(b.textContent || '') || b.getAttribute('data-btvn') === 'lai')) {
      e.preventDefault(); e.stopImmediatePropagation(); if (e.type === 'click') bao();
    }
  }
  var toastXem = null;
  function xemToast(){
    var d = D.getElementById('toast'); if (!d || d === toastXem) return; toastXem = d;
    try {
      new MutationObserver(function(){
        if (!attr() || moHet()) return;
        var sc = slideOn(); if (!sc || !sc.hasAttribute('data-nghe-cho')) return;
        if (/^Phần này: \d+\/\d+ câu đúng|^🔁 Còn \d+ câu/.test(d.textContent || ''))
          d.textContent = chuToast();   /* ==VA-NGHECALOI-28-11== */
      }).observe(d, { childList: true, characterData: true, subtree: true });
    } catch (e) {}
  }
  var bat = false;
  function nhip(){ if (!attr()) return false; if (!bat) { bat = true; W.addEventListener('click', chan, true); W.addEventListener('pointerdown', chan, true); } css(); boc(); quet(); xemToast(); return true; }
  W.__ngheCa2 = { ban: BAN, dai: dai, moCau: moCau, moHet: moHet, so: docSo, loc: loc, nhip: nhip, quet: quet, kieu: kieuDai, chuBao: chuBao, chuToast: chuToast, bao: bao };
  var lan = 0, timer = setInterval(function(){
    lan++;
    if (nhip()) return;
    if (lan > 30 && !bat) clearInterval(timer);       /* trang không có dải nghe nối nhau → thôi dò, không làm gì */
  }, 1000);
  W.addEventListener('click', function(e){
    if (!bat || !e.target || !e.target.closest || !e.target.closest('.scSend')) return;
    [600, 1600, 3000].forEach(function(ms){ setTimeout(function(){ try { boc(); quet(); } catch (x) {} }, ms); });
  }, true);
  if (D.readyState !== 'loading') nhip(); else D.addEventListener('DOMContentLoaded', nhip);
})();

/* ── khoi_onote.js ── */
/* ==VA-ONOTE-27-11== Ô GHI CHÚ (thẻ chứa textarea.winTu) — MỘT BỘ MÀU XANH XÁM cho mọi khung, khoá A1 · A2 · B1 (A1/B1 thầy «áp nhé» 27/11). Thầy 27/11 (ChatGPT đề nghị, thầy chốt):
   «tất cả ô cùng một màu xanh xám, bỏ nền xanh lá, vàng và tím riêng» · nền khung #293B50 · viền 1px #52657A · ô nhập #1D2D40 ·
   tiêu đề + chữ gõ #F3F5F7 · chữ gợi ý #B8C5D2 · viền ô ĐANG NHẬP #E7C568 · màu đặc, không bóng, không phát sáng.
   Nguồn CSS dùng chung với deck thầy: va_onote.py (CSS) — sửa ở đó rồi chạy lại cả hai. Chỉ chạy trên trang <body data-lesson="A1…|A2…|B1…"> (không GIA). */
(function(){
  if (window.__oNote) return; window.__oNote = 1;
  var D = document;
  function lam(){
    var b = D.body; if (!b || !/^(A1|A2|B1)/.test(b.getAttribute('data-lesson') || '') || D.getElementById('VA-ONOTE-27-11-css')) return;
    var s = D.createElement('style'); s.id = 'VA-ONOTE-27-11-css';
    s.textContent = /*CSS-DAU*/'section.slide .card:has(textarea.winTu):not(:has(.card)){ background:#293B50 !important; background-image:none !important; border:1px solid #52657A !important; box-shadow:none !important; }'
      + ' section.slide .card:has(textarea.winTu):not(:has(.card)) > .sub, section.slide .card:has(textarea.winTu):not(:has(.card)) > .sub b{ color:#F3F5F7 !important; text-shadow:none !important; }'
      + ' section.slide textarea.win.winTu{ background:#1D2D40 !important; border:1px solid #52657A !important; color:#F3F5F7 !important; box-shadow:none !important; }'
      + ' section.slide textarea.win.winTu::placeholder{ color:#B8C5D2 !important; opacity:1 !important; }'
      + ' section.slide textarea.win.winTu:focus{ border-color:#E7C568 !important; background:#1D2D40 !important; outline:none !important; }'/*CSS-CUOI*/;
    (D.head || D.documentElement).appendChild(s);
  }
  if (D.readyState !== 'loading') lam(); else D.addEventListener('DOMContentLoaded', lam);
  window.addEventListener('load', lam); setInterval(lam, 1500);   /* ==VA-ONOTE2-22-12== bundler thay cả <html> → style mất; soi lại, thiếu thì gắn */
})();

/* ── khoi_vietgio.js ── */
/* ==VA-B1VIETGIO-27-11== Ô VIẾT HẸN GIỜ GIẤU ĐỀ — Bài tập về nhà B1 LS Midterm (thầy chốt 27/11, mục 6 · GHI CHU CHO PHIEN B1 Midterm mục 2).
   Tự kích hoạt khi trang có phần tử mốc  <div data-vietgio="b1-mid-ls" data-phut="25">…chữ dự phòng…</div>  (không có mốc → không làm gì).
   · Trang KHÔNG chứa đề. Mở trang / F5 → rpc vgio_xem_em (không ghi giờ, không trả đề nếu chưa bắt đầu). Em bấm «Bắt đầu <data-phut> phút» rồi
     «Bắt đầu ngay» → rpc vgio_bat_dau: máy chủ GHI giờ bắt đầu rồi mới trả đề (SQL 455, bảng vgio_de khoá RLS).
   · Đồng hồ tính theo han + bay_gio của MÁY CHỦ (lech = giờ máy chủ − giờ máy em lúc nhận) → F5 / đóng tab / chỉnh giờ máy không làm lại từ đầu.
   · Gõ → lưu nháp lên máy chủ (ngừng gõ 3 giây, và mỗi 30 giây) + bản dự phòng localStorage. 0:00 → khoá ô, tự nộp (p_het_gio).
     Máy chủ nhận thêm 90 giây; quá nữa nó tự khoá bản nháp cuối. Nộp rồi → chỉ đọc, không sửa.
   · Nhận em như trang bài: stu:id + stu:class (sessionStorage trước, localStorage sau) — đặt bởi link tiến bộ / vào lớp.
   · Ô gõ mang data-khong-giu (VA-GIUVIET không chép vào sổ riêng), không có class win/gap/qitem, không data-qn → nộp bài thường / khoá lộ không đụng.
   ==VA-VIETGIOPHUT-24-12== em chưa đăng nhập cũng thấy đúng số phút của bài (trước ghi cứng 25; B2 Midterm 30, Final 40 — phiên B2 báo 23/12).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_vietgio.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_vietgio.js */
(function(){
  var W = window, D = document;
  if (W.__vietGio) return;
  var BAN = 'VA-B1VIETGIO-27-11';
  var SBU = 'https://cshembjlifvknhsmucdz.supabase.co', SK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var DS = [];
  function bay(){ return typeof W.__vgNow === 'function' ? W.__vgNow() : Date.now(); }
  function lay(k){ var v = ''; try { v = sessionStorage.getItem(k) || ''; } catch (e) {} if (!v) { try { v = localStorage.getItem(k) || ''; } catch (e) {} } return v; }
  function em(){ return { id: lay('stu:id'), lop: lay('stu:class') }; }
  function dem(t){ t = String(t || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function hai(n){ return (n < 10 ? '0' : '') + n; }
  function gioPhut(s){ var d = new Date(s); return isNaN(d) ? '' : hai(d.getHours()) + ':' + hai(d.getMinutes()); }
  function rpc(ten, body){
    return W.fetch(SBU + '/rest/v1/rpc/' + ten, { method: 'POST',
      headers: { apikey: SK, Authorization: 'Bearer ' + SK, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function css(){
    if (D.getElementById('vgCss')) return;
    var s = D.createElement('style'); s.id = 'vgCss';
    s.textContent = '.vgHop{max-width:760px;margin:10px auto;padding:14px 16px;border-radius:14px;background:#fffdf6;color:#14213d;border:2px solid #f8c95c;text-align:left;font-size:17px;line-height:1.5}'
      + '.vgHop .vgDe{background:#eef3ff;border-left:5px solid #1d3f86;padding:10px 12px;border-radius:8px;margin:8px 0;font-weight:600}'
      + '.vgHop textarea.vgViet{width:100%;min-height:220px;box-sizing:border-box;font:inherit;font-size:17px;padding:10px;border-radius:10px;border:1px solid #c9d2e3;background:#fff;color:#14213d}'
      + '.vgHop textarea.vgViet[readonly]{background:#f3f4f7}'
      + '.vgHop .vgThanh{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0}'
      + '.vgHop .vgDong{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;color:#1d3f86}'
      + '.vgHop .vgDong.gap{color:#c0392b}'
      + '.vgHop button{font:inherit;font-weight:700;padding:9px 16px;border-radius:10px;border:1px solid #c9d2e3;background:#fff;color:#14213d;cursor:pointer;min-height:42px}'
      + '.vgHop button.vgChinh{background:#f8c95c;border-color:#f8c95c;color:#241a02}'
      + '.vgHop button:disabled{opacity:.5;cursor:default}'
      + '.vgHop .vgNho{font-size:14px;color:#5c6980}'
      + '.vgHop .vgXau{color:#c0392b;font-weight:700}';
    (D.head || D.documentElement).appendChild(s);
  }

  function gan(el){
    if (el.__vg && el.__vg.el === el && el.isConnected !== false && el.querySelector('.vgHop')) return;
    var bai = String(el.getAttribute('data-vietgio') || '').trim().toLowerCase();
    if (!/^[a-z0-9-]{3,40}$/.test(bai)) return;
    css();
    var st = { el: el, bai: bai, phut: +(el.getAttribute('data-phut') || 25) || 25, lech: 0, han: 0, nop: false, de: '',
               hen: null, henLuu: null, dangNop: false, banLuu: null, sua: false };
    el.__vg = st; DS.push(st);
    el.setAttribute('data-vg-ban', BAN);
    var hop = D.createElement('div'); hop.className = 'vgHop';
    el.innerHTML = ''; el.appendChild(hop); st.hop = hop;
    xem(st);
  }
  function khoaDuPhong(st){ var e = em(); return 'vietgio:' + st.bai + ':' + e.id; }
  function ve(st, html){ st.hop.innerHTML = html; }
  function loiVe(st, t){
    ve(st, '<div class="vgXau"></div><div class="vgThanh"><button type="button" class="vgLai">↻ Thử lại</button></div>');
    st.hop.querySelector('.vgXau').textContent = t;
    st.hop.querySelector('.vgLai').onclick = function(){ xem(st); };
  }
  function xem(st){
    var e = em();
    if (!e.id || !e.lop) {
      ve(st, '<p><b>✍ Bài viết ' + st.phut + ' phút</b></p><p>Em vào bài bằng <b>link tiến bộ</b> trước (ô ở đầu trang), rồi quay lại slide này.</p>'
        + '<div class="vgThanh"><button type="button" class="vgLai">↻ Em đã vào rồi</button></div>');
      st.hop.querySelector('.vgLai').onclick = function(){ xem(st); };
      return;
    }
    ve(st, '<p class="vgNho">Đang kiểm tra…</p>');
    rpc('vgio_xem_em', { p_bai: st.bai, p_student: e.id, p_class: e.lop }).then(function(k){ nhan(st, k); },
      function(){ loiVe(st, 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi bấm Thử lại.'); });
  }
  function nhan(st, k){
    if (!k || k.ok === false && !k.da_bat_dau) {
      var vi = k && k.vi;
      if (vi === 'chua_vao_lop') return loiVe(st, 'Máy chưa nhận ra em trong lớp. Em mở lại bằng link tiến bộ của em rồi Thử lại.');
      if (vi === 'chua_mo') return loiVe(st, 'Thầy chưa mở bài viết này.');
      return loiVe(st, 'Chưa có bài viết này trên máy chủ (' + (vi || '?') + ').');
    }
    if (k.bay_gio) st.lech = new Date(k.bay_gio).getTime() - bay();
    if (!k.da_bat_dau) return veChua(st, k);
    st.de = k.de || ''; st.han = new Date(k.han).getTime();
    if (k.da_nop) return veXong(st, k);
    veLam(st, k);
  }
  function veChua(st, k){
    var p = k.phut || st.phut;
    ve(st, '<p><b>✍ Bài viết ' + p + ' phút</b> — làm <b>một lần</b>. Em chỉ thấy đề khi đồng hồ bắt đầu chạy.</p>'
      + '<div class="vgThanh"><button type="button" class="vgChinh vgMo">⏱ Bắt đầu ' + p + ' phút</button></div><div class="vgHoi"></div>');
    st.hop.querySelector('.vgMo').onclick = function(){
      var h = st.hop.querySelector('.vgHoi');
      h.innerHTML = '<p class="vgXau">Đồng hồ chạy ngay khi bấm và KHÔNG dừng được, kể cả khi em tắt trang. Hết giờ máy tự nộp.</p>'
        + '<div class="vgThanh"><button type="button" class="vgChinh vgDi">Bắt đầu ngay</button><button type="button" class="vgThoi">Để sau</button></div>';
      h.querySelector('.vgThoi').onclick = function(){ h.innerHTML = ''; };
      h.querySelector('.vgDi').onclick = function(){ batDau(st, this); };
    };
  }
  function batDau(st, nut){
    var e = em(); nut.disabled = true;
    rpc('vgio_bat_dau', { p_bai: st.bai, p_student: e.id, p_class: e.lop }).then(function(k){ nhan(st, k); },
      function(){ nut.disabled = false; loiVe(st, 'Chưa bắt đầu được (mạng). Bấm Thử lại — nếu đồng hồ đã chạy, trang sẽ mở tiếp đúng chỗ.'); });
  }
  function con(st){ return st.han - (bay() + st.lech); }
  function veLam(st, k){
    ve(st, '<div class="vgThanh"><span class="vgDong">--:--</span><span class="vgNho">còn lại · hết giờ máy tự nộp</span></div>'
      + '<div class="vgDe"></div>'
      + '<textarea class="vgViet" data-khong-giu="1" spellcheck="false" autocomplete="off" placeholder="Write here…"></textarea>'
      + '<div class="vgThanh"><span class="vgSo">0 từ</span><span class="vgNho vgLuu"></span></div>'
      + '<div class="vgThanh"><button type="button" class="vgChinh vgNop">📤 Nộp bài</button></div><div class="vgHoi"></div>');
    st.hop.querySelector('.vgDe').textContent = st.de;
    var o = st.hop.querySelector('.vgViet'); st.o = o;
    var txt = k.bai_viet || '';
    try { var dp = JSON.parse(localStorage.getItem(khoaDuPhong(st)) || 'null');
      if (dp && typeof dp.t === 'string' && dp.t.length > txt.length && dp.han === k.han) txt = dp.t; } catch (e) {}
    o.value = txt; st.banLuu = k.bai_viet || ''; st.hanChu = k.han;
    soTu(st);
    o.addEventListener('input', function(){
      soTu(st); st.sua = true;
      try { localStorage.setItem(khoaDuPhong(st), JSON.stringify({ t: o.value, han: st.hanChu })); } catch (e) {}
      if (st.henLuu) W.clearTimeout(st.henLuu);
      st.henLuu = W.setTimeout(function(){ luu(st, false, false); }, 3000);
    });
    st.hop.querySelector('.vgNop').onclick = function(){
      var h = st.hop.querySelector('.vgHoi');
      h.innerHTML = '<p class="vgXau">Nộp xong là KHÔNG sửa được nữa.</p><div class="vgThanh"><button type="button" class="vgChinh vgChac">Nộp</button><button type="button" class="vgThoi">Viết tiếp</button></div>';
      h.querySelector('.vgThoi').onclick = function(){ h.innerHTML = ''; };
      h.querySelector('.vgChac').onclick = function(){ this.disabled = true; luu(st, true, false); };
    };
    if (txt !== st.banLuu) luu(st, false, false);
    if (st.hen) W.clearInterval(st.hen);
    st.dem30 = 0;
    st.hen = W.setInterval(function(){ nhip(st); }, 1000);
    nhip(st);
  }
  function soTu(st){ var s = st.hop.querySelector('.vgSo'); if (s && st.o) s.textContent = dem(st.o.value) + ' từ'; }
  function nhip(st){
    if (st.nop) return;
    var c = con(st), d = st.hop.querySelector('.vgDong');
    if (c <= 0) {
      if (d) d.textContent = '0:00';
      if (st.o) st.o.readOnly = true;
      if (!st.dangNop) luu(st, true, true);
      return;
    }
    var s = Math.ceil(c / 1000);
    if (d) { d.textContent = Math.floor(s / 60) + ':' + hai(s % 60); d.classList.toggle('gap', s <= 300); }
    st.dem30 = (st.dem30 || 0) + 1;
    if (st.dem30 >= 30) { st.dem30 = 0; if (st.o && st.o.value !== st.banLuu) luu(st, false, false); }
  }
  function luu(st, nop, hetGio){
    if (st.nop || !st.o) return Promise.resolve();
    if (nop) { st.dangNop = true; if (st.henLuu) { W.clearTimeout(st.henLuu); st.henLuu = null; } }
    var e = em(), t = st.o.value, b = st.hop.querySelector('.vgLuu');
    return rpc('vgio_luu', { p_bai: st.bai, p_student: e.id, p_class: e.lop, p_bai_viet: t, p_nop: !!nop, p_het_gio: !!hetGio }).then(function(k){
      if (k && k.bay_gio) st.lech = new Date(k.bay_gio).getTime() - bay();
      if (k && k.da_nop) return veXong(st, k);
      if (k && k.ok === false) { st.dangNop = false; return loiVe(st, 'Máy chủ chưa nhận (' + (k.vi || '?') + ').'); }
      st.banLuu = t; st.dangNop = false;
      if (b) b.textContent = '✓ đã lưu ' + gioPhut(k && k.luu_luc || new Date(bay()).toISOString());
    }, function(){
      if (b) b.textContent = '⚠ chưa lưu được (mạng) — máy thử lại';
      if (nop) W.setTimeout(function(){ st.dangNop = false; if (hetGio) nhip(st); else luu(st, true, false); }, 5000);
    });
  }
  function veXong(st, k){
    st.nop = true; st.dangNop = false;
    if (st.hen) { W.clearInterval(st.hen); st.hen = null; }
    if (st.henLuu) { W.clearTimeout(st.henLuu); st.henLuu = null; }
    try { localStorage.removeItem(khoaDuPhong(st)); } catch (e) {}
    var cach = k.cach_nop === 'em_bam' ? 'em bấm nộp' : (k.cach_nop === 'het_gio' ? 'tự nộp khi hết giờ' : 'máy chủ khoá khi hết giờ (bản lưu cuối)');
    ve(st, '<p><b>✅ Đã nộp lúc ' + gioPhut(k.nop_luc) + '</b> · <span class="vgSo"></span> · ' + cach + '. Bài không sửa được nữa — buổi Đọc–Viết thầy sẽ hỏi em về bài này.</p>'
      + '<div class="vgDe"></div><textarea class="vgViet" data-khong-giu="1" readonly></textarea>');
    st.hop.querySelector('.vgDe').textContent = k.de || st.de;
    st.o = st.hop.querySelector('.vgViet'); st.o.value = k.bai_viet || '';
    st.hop.querySelector('.vgSo').textContent = (k.so_tu != null ? k.so_tu : dem(k.bai_viet)) + ' từ';
  }

  function quet(){ [].forEach.call(D.querySelectorAll('[data-vietgio]'), gan); }
  W.__vietGio = { ban: BAN, quet: quet, ds: DS };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', quet); else quet();
  /* trang bài dựng lại DOM (bundler / chuyển slide) → mốc có thể sinh sau: canh bằng MutationObserver + nhịp 2 giây (rẻ: một querySelectorAll) */
  try { new MutationObserver(function(){ if (D.querySelector('[data-vietgio]:not([data-vg-ban])')) quet(); }).observe(D, { childList: true, subtree: true }); } catch (e) {}
  W.setInterval(function(){ if (D.querySelector('[data-vietgio]:not([data-vg-ban])')) quet(); }, 2000);
})();

/* ── khoi_vieto.js ── */
/* ==VA-NOPVIET-28-11== Ô VIẾT TẠI LỚP do thầy bật (trang em) — thầy 28/11: «2 nút để học sinh có thể nộp bài viết tương tự như cách học sinh
   nộp bài nói hiện tại: 1 nút để bật ô viết trên deck học sinh và 1 nút để xem bài viết học sinh nộp».
   · Thầy bấm ✍ trên deck → dòng chiếu (BOARD-<bài>-SLIDE, items[0].viet = {n, ma, nhan}) → trang gọi W.__choViet(o) (một dòng móc trong khối
     đọc dòng chiếu của trang, cạnh móc ô thu bài nói). Không có dòng móc / không có viet → khối này nằm im.
   · Ô viết dựng ở cuối slide ấy (tìm theo data-label, lùi về vị trí n): ô gõ + đếm chữ + nút 📤 Nộp. Nháp lưu máy (theo bài · ô · em).
   · Nộp = một dòng submissions lesson 'BOARD-<bài>-VIETO', right_cnt 0 (đúng khuôn nút nộp bài viết đang chạy của trang): tiền tố BOARD- →
     bảng điểm · trang tiến bộ · học bổng đều bỏ qua (chúng lọc theo mã bài / nhãn -VIETNHA riêng). items[0] = {q:'viet', loai:'o', o:<mã ô>,
     nhan, doan, tu}. Mã ô = data-othu của slide (deck gửi o.ma), giống bài nói tại lớp.
   · Thầy tắt ✍: ô chưa gõ gì thì gỡ; đã gõ mà chưa nộp bản mới nhất thì GIỮ để em nộp nốt (bỏ «đang mở»).
   · Ô gõ mang data-khong-giu, không class win/gap/qitem, không data-qn → nộp bài thường và khoá lộ đáp án không đụng.
   ==VA-NOPVIET2-28-11== sửa theo ChatGPT soi 1 (DO LAI 1 - o viet): V3 em sửa trong lúc đang gửi → không báo nhầm «đã nộp bản mới» ·
     V4 nháp/dấu nộp theo bài + ô + LỚP + em; ô dựng cho em A thì máy đổi sang em B không nộp được dưới tên B · V7 lời nhắc vào lớp bằng link
     tiến bộ, «Đã gửi bài lúc …», đếm «từ», dấu nộp có NGÀY (hôm khác thì ghi ngày).
   ==VA-GOIYBAT-30-11== GỢI Ý mặc định TẮT (thầy 30/11: «Mặc định tắt gợi ý» · «Nếu thầy bật gợi ý thì bật cả trên deck giáo viên lẫn học sinh»):
     gợi ý = .goiY (mọi slide) + .bigq ở slide có ô ghi chú textarea.winTu. Trên lớp: theo thầy (viet.goiy trên dòng chiếu; viet chỉ có goiy thì
     không dựng ô viết). Ở nhà (?nha=1): nút «💡 Gợi ý» cạnh 🧹 Xoá ghi chú, em tự bật — một trạng thái cho mọi slide.
   ==VA-VIETLUON-14-12== slide có data-viet-luon="<mã ô>" → ô viết luôn sẵn (không chờ ✍).
   ==VA-NOPTAICHO-27-12== thầy 27/12 «bài hôm qua tôi dạy có ô viết nhưng không có nút nộp» (A2 LS Ch4 L3 slide 12: thầy bấm ✍ đẻ thêm ô thứ hai, bảo em chép câu
     từ ô trên dán xuống ô dưới, mất 3 phút, 2 em nộp được). Slide có ô viết sẵn (textarea.win) mà không có câu chấm và chưa có nút 📤 nào → dưới ô có «📤 Nộp cho thầy»
     = bấm nút vàng «📤 Nộp bài» (một đường nộp duy nhất; câu viết đi trong items t:W, deck đọc ở 📝). Thầy bấm ✍ ở slide ấy → chỉ nhắc và chỉ tới ô sẵn, không dựng ô thứ hai.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_vieto.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_nopviet.js */
(function(){
  var W = window, D = document;
  if (W.__choViet) return;
  var SBU = 'https://cshembjlifvknhsmucdz.supabase.co';
  var cur = null;
  function key(){ var m = D.querySelector('meta[name="sb-key"]'); return (m && m.content) || W.__SB_KEY || ''; }
  function bai(){ return String((D.body && D.body.getAttribute('data-lesson')) || '').trim().toUpperCase().replace(/-NHA$/, ''); }
  function lay(k){ var v = ''; try { v = sessionStorage.getItem(k) || ''; } catch (e) {} if (!v) { try { v = localStorage.getItem(k) || ''; } catch (e) {} } return v; }
  function em(){ return { id: lay('stu:id'), lop: lay('stu:class') }; }
  function luu(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function dem(t){ t = String(t || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function hai(n){ return (n < 10 ? '0' : '') + n; }
  function gio(){ var d = new Date(); return hai(d.getHours()) + ':' + hai(d.getMinutes()); }
  function ngay(){ var d = new Date(); return d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate()); }
  function dauNop(v){                                   /* «YYYY-MM-DD HH:MM|bài» (mới) · «HH:MM|bài» (bản đầu, coi là không rõ ngày) */
    v = String(v || ''); var p = v.indexOf('|'), dau = p > 0 ? v.slice(0, p) : '', m = /^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)$/.exec(dau);
    var chu = '✓ Đã gửi bài ' + (m ? ((m[1] + '-' + m[2] + '-' + m[3]) === ngay() ? 'lúc ' + m[4] : 'ngày ' + m[3] + '/' + m[2] + ' lúc ' + m[4]) : 'hôm trước') + ' — em có thể sửa rồi nộp lại.';
    return { chu: chu, bai: p > 0 ? v.slice(p + 1) : '' };
  }
  function slides(){ return [].slice.call(D.querySelectorAll('#page section.slide')); }
  function timSec(o){
    var ds = slides(), i;
    if (o && o.nhan) for (i = 0; i < ds.length; i++) if ((ds[i].getAttribute('data-label') || '') === o.nhan) return { sc: ds[i], i: i };
    i = +(o && o.n); return (i >= 0 && ds[i]) ? { sc: ds[i], i: i } : null;
  }
  function css(){
    if (D.getElementById('voCss')) return;
    var st = D.createElement('style'); st.id = 'voCss';
    st.textContent = 'html body .voHop{margin-top:1rem;border:2px solid rgba(62,232,211,.6);border-radius:1rem;padding:.875rem 1.125rem;background:rgba(62,232,211,.06);}'
      + 'html body .voHop.voGon textarea,html body .voHop.voGon .voChip,html body .voHop.voGon .ghNghe{display:none!important;}html body .voHop.voGon{margin-top:.6rem;}'
      + 'html body textarea.voCau{display:block;width:100%;box-sizing:border-box;margin-top:.6rem;font:inherit;font-size:2.1rem;line-height:1.45;border-radius:.75rem;padding:.5rem .75rem;min-height:2.6em;}'   /* VA-VIETLUON7 */
      + 'html body .voDau{font-weight:800;font-size:1.375rem;margin-bottom:.4rem;}'
      + 'html body .voHop textarea{display:block;width:100%;box-sizing:border-box;min-height:9rem;font:inherit;font-size:1.25rem;line-height:1.5;border-radius:.75rem;padding:.625rem .75rem;background:rgba(255,255,255,.06);color:inherit;border:1px solid rgba(255,255,255,.3);}'
      + 'html body .voDuoi{display:flex;flex-wrap:wrap;gap:.625rem;align-items:center;margin-top:.6rem;}'
      + 'html body .voNut{cursor:pointer;border:none;border-radius:999px;padding:.625rem 1.25rem;font-weight:800;font-size:1.25rem;background:var(--teal,#3ee8d3);color:#06332c;}'
      + 'html body .voNut[disabled]{opacity:.55;cursor:default;}'
      + 'html body .voDem{font-size:1.0625rem;opacity:.85;} html body .voBao{font-size:1.125rem;color:var(--amber,#f8c95c);}'
      + 'html body #voBaoNoi{position:fixed;left:50%;transform:translateX(-50%);bottom:5.5rem;z-index:9990;display:none;background:#0b241e;color:#e7f6f0;border:2px solid #3ee8d3;border-radius:999px;padding:.5rem .9rem;font-weight:700;font-size:1.0625rem;box-shadow:0 4px 14px rgba(0,0,0,.45);}'
      + 'html body #voBaoNoi button{margin-left:.5rem;cursor:pointer;border:none;border-radius:999px;padding:.25rem .7rem;font-weight:800;background:#3ee8d3;color:#06332c;}'
      + 'html body #voBaoNoi button.x{background:transparent;color:#e7f6f0;border:1px solid rgba(255,255,255,.4);}'
      /* ==VA-VIETCO-21-12== thầy 21/12 «hơi nhỏ · đồng nhất với các slide A2 khác» (chữ thân slide đọc 19.5px): slide ô viết SẴN — ô viết 19.5px (thắng luật chung «body.student #page section.slide .note textarea{1.5rem!important}»), Quick checks 17px, Listen/Check grammar/Nộp 18px, đếm 15px. */
      + 'html body #page section.slide[data-viet-luon] .note textarea.voCau,html body #page section.slide[data-viet-luon] .voHop textarea{font-size:1.95rem!important;line-height:1.45!important;}'
      + 'html body #page section.slide[data-viet-luon] .kcTieu,html body #page section.slide[data-viet-luon] .tk{font-size:1.7rem!important;}html body #page section.slide[data-viet-luon] .kcNghe,html body #page section.slide[data-viet-luon] .kngNut,html body #page section.slide[data-viet-luon] .voNut{font-size:1.8rem!important;}html body #page section.slide[data-viet-luon] .voDem{font-size:1.5rem!important;}';
    (D.head || D.documentElement).appendChild(st);
  }
  function khEm(me){ return (me.lop || 'chua') + ':' + (me.id || 'chua'); }
  function kh(ma, me){ return 'vieto:' + bai() + ':' + ma + ':' + khEm(me || em()); }   /* VA-NOPVIET2 · V4: theo bài + ô + lớp + em */
  function gui(h){
    var me = em(), ta = h.querySelector('textarea'), bao = h.querySelector('.voBao'), nut = h.querySelector('.voNut');
    var t = String(ta.value || '').trim(), ma = h.getAttribute('data-o');
    if (!t) { bao.textContent = '⚠ Viết bài trước đã nhé.'; return Promise.resolve(false); }
    if (t.length > 3000) { bao.textContent = '⚠ Bài dài quá 3000 ký tự — em rút gọn rồi nộp.'; return Promise.resolve(false); }
    if (!me.id || !me.lop) { bao.textContent = '⚠ Em vào lớp bằng link tiến bộ trước, rồi bấm nộp lại nhé.'; return Promise.resolve(false); }
    if ((h.getAttribute('data-em') || '') !== khEm(me)) { bao.textContent = '⚠ Máy vừa đổi sang bạn khác — ô này đang là bài của bạn trước. Em tải lại trang rồi viết bài của em nhé.'; return Promise.resolve(false); }
    var k0 = kh(ma, me);                                  /* khoá của CHÍNH yêu cầu này — không đọc lại danh tính lúc trả lời về */
    if (!key()) { bao.textContent = '⚠ Thiếu khoá — nhắc thầy nhé.'; return Promise.resolve(false); }
    nut.disabled = true; bao.textContent = '⏳ Đang gửi…';
    return W.fetch(SBU + '/rest/v1/submissions', {
      method: 'POST',
      headers: { apikey: key(), Authorization: 'Bearer ' + key(), 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ student_id: me.id, class_id: me.lop, lesson: 'BOARD-' + bai() + '-VIETO', right_cnt: 0, total_cnt: 0, blank_cnt: 0,
        items: [{ q: 'viet', loai: 'o', o: ma, nhan: h.getAttribute('data-nhan') || '', doan: t, tu: dem(t) }], source: 'api' })
    }).then(function(r){
      nut.disabled = false;
      if (r.ok) {
        luu(k0 + ':nop', ngay() + ' ' + gio() + '|' + t);
        if (String(ta.value || '').trim() !== t) { h.setAttribute('data-sua', '1'); bao.textContent = 'Đã gửi bản trước. Em vừa sửa — bấm nộp lại để gửi bản mới.'; return true; }   /* VA-NOPVIET2 · V3 */
        h.removeAttribute('data-sua'); bao.textContent = '✓ Đã gửi bài lúc ' + gio() + ' — em có thể sửa rồi nộp lại.'; return true;
      }
      return r.text().then(function(x){
        if (/23503|22P02|foreign key|invalid input syntax for type uuid/i.test(x)) bao.textContent = '👋 Thầy vừa cập nhật lớp — em vào lớp lại (👩‍🎓), rồi bấm nộp.';
        else bao.textContent = '⚠ Chưa gửi được (lỗi ' + r.status + ') — bấm nộp lại nhé.';
        return false;
      });
    })['catch'](function(){ nut.disabled = false; bao.textContent = '⚠ Mất mạng — bài vẫn còn trên máy, có mạng thì bấm nộp lại.'; return false; });
  }
  function dung(f, ma, nhan){
    css();
    var me = em(), h = D.createElement('div'); h.className = 'voHop'; h.setAttribute('data-o', ma); h.setAttribute('data-nhan', nhan || ''); h.setAttribute('data-em', khEm(me));
    h.innerHTML = '<div class="voDau">✍ Thầy mở ô viết — viết câu trả lời của em ở đây rồi bấm nộp</div>'
      + '<textarea data-khong-giu="1" placeholder="Write your answer here…"></textarea>'
      + '<div class="voDuoi"><button type="button" class="voNut">📤 Nộp bài viết</button><span class="voDem">0 từ</span><span class="voBao"></span></div>';
    f.sc.appendChild(h);
    var ta = h.querySelector('textarea'), dm = h.querySelector('.voDem'), bao = h.querySelector('.voBao');
    var kd = kh(ma, me);
    ta.value = layNhap(kd, '', ma);
    function demLai(){ dm.textContent = dem(ta.value) + ' từ'; }
    var da = lay(kd + ':nop');
    if (da) { var dn = dauNop(da); bao.textContent = dn.chu; if (dn.bai !== String(ta.value).trim()) h.setAttribute('data-sua', '1'); }
    ta.addEventListener('input', function(){ luu(kd, ta.value); demLai(); if (/^✓ Đã gửi/.test(bao.textContent)) bao.textContent = '✎ Em đã sửa sau lần nộp — bấm nộp lại để gửi bản mới.'; h.setAttribute('data-sua', '1'); });
    var nut = h.querySelector('.voNut');
    function chan(ev){ ev.stopPropagation(); }
    ['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(function(e){ h.addEventListener(e, chan); });
    nut.addEventListener('click', function(ev){ ev.preventDefault(); ev.stopPropagation(); gui(h); });
    demLai();
    return h;
  }
  function baoNoi(f, h){
    css();
    var b = D.getElementById('voBaoNoi');
    if (!b) { b = D.createElement('div'); b.id = 'voBaoNoi'; b.setAttribute('role', 'status'); D.body.appendChild(b); }
    b.innerHTML = '✍ Thầy mở ô viết<button type="button">Tới ô viết ›</button><button type="button" class="x" aria-label="Đóng">✕</button>';
    b.querySelector('button').onclick = function(){
      try { W.location.hash = '#' + (f.i + 1); W.dispatchEvent(new W.HashChangeEvent('hashchange')); } catch (e) {}
      setTimeout(function(){ try { h.scrollIntoView({ block: 'center' }); h.querySelector('textarea').focus({ preventScroll: true }); } catch (e) {} }, 300);
    };
    b.querySelector('.x').onclick = function(){ b.style.display = 'none'; };
    b.style.display = 'block';
  }
  function tat(){
    var b = D.getElementById('voBaoNoi'); if (b) b.style.display = 'none';
    [].forEach.call(D.querySelectorAll('.voHop'), function(h){
      if (h.hasAttribute('data-luon')) { var d0 = h.querySelector('.voDau'); if (d0) d0.textContent = LUON_DAU; return; }   /* VA-VIETLUON-14-12: ô luôn mở của slide → không gỡ */
      var t = String((h.querySelector('textarea') || {}).value || '').trim();
      if (!t) { h.remove(); return; }
      var d = h.querySelector('.voDau'); if (d) d.textContent = '✍ Ô viết của em (thầy đã đóng ô — em vẫn nộp được bản đang viết)';
    });
  }
  function mo(o){
    var f = timSec(o); if (!f) return;
    var ma = 'S' + ((+o.ma > 0) ? +o.ma : ((+o.n || 0) + 1));
    var h = f.sc.querySelector('.voHop[data-o="' + ma + '"]');
    if (h && (h.getAttribute('data-em') || '') !== khEm(em())) { h.remove(); h = null; }   /* VA-NOPVIET2 · V4: máy đã đổi người → dựng lại từ nháp của ĐÚNG em */
    if (!h && !f.sc.hasAttribute('data-viet-luon')) { var ncT = oSan(f.sc); if (ncT) { var ncH = nopCho(f.sc, 1); if (ncH) { ncH.setAttribute('data-thay', '1'); baoNoi(f, ncT.parentNode); return; } } }   /* ==VA-NOPTAICHO-27-12== */
    if (!h) h = dung(f, ma, f.sc.getAttribute('data-label') || '');
    else { var d = h.querySelector('.voDau'); if (d) d.textContent = '✍ Thầy mở ô viết — viết câu trả lời của em ở đây rồi bấm nộp'; }
    baoNoi(f, h);
  }
  /* == GỢI Ý (VA-GOIYBAT-30-11) ── */
  var goiy = 0, thayGoiY = null;   /* VA-GOIYEM-20-12 */
  function oNha(){ try { return !!W.__oNha || /[?&]nha=1/.test(W.location.search); } catch (e) { return false; } }
  function cssGoiY(){
    if (D.getElementById('goiYCss')) return;
    var st = D.createElement('style'); st.id = 'goiYCss';
    /* ==VA-GIAGOIY-05-12== GIA: chữ trong ngoặc ở Practice B (.goiY) là TỪ GỐC phải dùng, không phải gợi ý → trang hoc-grammar không ẩn (ChatGPT GIAT1 G09) */
    st.textContent = (/grammar/.test(location.pathname || '') ? '' : 'body:not(.goiYBat) section.slide .goiY, ') + 'body:not(.goiYBat) section.coGhi .bigq{display:none !important;}'
      + 'html body button.goiYNut{cursor:pointer;margin:0 0 0 .6em;padding:.3rem .9rem;border-radius:999px;font:inherit;font-size:1.25rem;border:1px dashed rgba(248,201,92,.7);background:rgba(248,201,92,.08);color:inherit;vertical-align:middle;}'
      + 'html body.goiYBat button.goiYNut{background:#f8c95c;color:#3a2a00;border-style:solid;font-weight:700;}';
    (D.head || D.documentElement).appendChild(st);
  }
  function veGoiY(){
    try { D.body.classList.toggle('goiYBat', !!goiy); } catch (e) {}
    [].forEach.call(D.querySelectorAll('button.goiYNut'), function(b){ b.textContent = goiy ? '💡 Gợi ý: đang bật' : '💡 Gợi ý'; });
  }
  /* ==VA-VIETLUON-14-12== thầy 14/12 (A2 RW Ch1 L1 slide 13 «Use the text»: «tôi chưa thấy chỗ nào để học sinh viết cả»): slide mang
     data-viet-luon="<mã ô>" (= data-othu của slide trên deck) có SẴN ô viết + 📤 Nộp bài viết, không cần thầy bấm ✍. Cùng mã ô với ✍ (S<mã>)
     → bài về đúng bảng 📝 của slide ấy trên deck; thầy bấm ✍ rồi tắt cũng không gỡ ô. Slide không có thuộc tính → không đổi gì. */
  var LUON_DAU = '✍ Write here, then tap 📤 Nộp bài viết.';   /* VA-VIETLUON5-14-12 (ChatGPT soi lượt 3 HS-02): lời ngắn, một chỗ duy nhất ngay trên ô */
  /* ==VA-VIETLUON7-14-12== thầy 14/12: «mỗi câu nên có 1 ô cho học sinh viết. Vì nếu để ô viết ở dưới thì khi viết học sinh sẽ không thấy gợi ý.
     Và em làm chưa xong sẽ ngại nộp.» → slide có thẻ câu (.utThe · .utThem): mỗi thẻ một ô viết NGAY DƯỚI câu + chip (Quick checks + 🔍 Check grammar
     từng ô); ô lớn cũ ẩn đi, tự GỘP các câu đã viết (mỗi câu một dòng) → nút 📤 dưới cùng nộp y khuôn cũ (cùng mã ô, cùng bảng 📝 của thầy).
     Nộp khi chưa xong vẫn được, sửa rồi nộp lại bản mới. Nháp từng ô giữ trên máy (khoá …:c<i>). */
  var LUON_GON = '📤 Viết xong câu nào nộp câu đó cũng được — sửa rồi nộp lại bản mới.';
  function cauO(sc, h, ta, ds, ma){
    h.classList.add('voGon');
    var k0 = kh(ma, em()), chu = sc.getAttribute('data-kngchude') || ((sc.querySelector('h2') || {}).textContent || '');
    function gop(){
      var v = ds.map(function (c) { var o = c.__voCau; return o ? String(o.value || '').trim() : ''; }).filter(Boolean).join('\n');
      if (ta.value !== v) { ta.value = v; try { ta.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }
    }
    var dmC = h.querySelector('.voDem');   /* VA-VIETGON2-21-12 D: «0 từ» → «Đã viết n/N câu» */
    function demCau(){ if (!dmC) return; var n = 0, N = 0; ds.forEach(function (c) { var m = +c.getAttribute('data-socau') || 1, v = c.__voCau ? String(c.__voCau.value || '').trim() : ''; N += m; if (v) n += m < 2 ? 1 : Math.min(m, v.split(/[.!?]+(?:\s+|$)|\n+/).filter(function (x) { return x.trim(); }).length || 1); }); /* ==VA-M5-25-12== thẻ đòi hai câu đếm hai */ var s = 'Đã viết ' + n + '/' + N + ' câu'; if (dmC.textContent !== s) dmC.textContent = s; }
    if (!ta.__demCau) { ta.__demCau = 1; ta.addEventListener('input', function () { demCau(); }); }
    var moi = 0;
    ds.forEach(function (c, i) {
      if (c.__voCau && c.__voCau.isConnected) return;
      var o = D.createElement('textarea'); o.className = 'voCau'; o.rows = 2; o.setAttribute('data-khong-giu', '1');
      var bg = c.querySelector('.big') || c, cau = '';
      [].forEach.call(bg.childNodes, function (n) { cau += (n.nodeType === 3) ? n.textContent : (n.classList && n.classList.contains('spO') ? ' … ' : (n.classList && (n.classList.contains('utSo')) ? '' : n.textContent)); });
      o.placeholder = 'Write the whole sentence here…';   /* ==VA-VIETGON2-21-12== C (soi 21/12): câu khung đã in ngay trên ô → gợi ý không lặp lại câu */
      o.setAttribute('data-kiemcau', 'hoa,cham'); o.setAttribute('data-kiemngu', chu);
      o.value = layNhap(k0, ':c' + i, ma);
      ['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(function (e) { o.addEventListener(e, function (ev) { ev.stopPropagation(); }); });
      o.addEventListener('input', function () { luu(k0 + ':c' + i, o.value); gop(); });
      if (c.classList.contains('utThem')) c.insertAdjacentElement('afterend', o); else c.appendChild(o);
      c.__voCau = o; moi = 1;
    });
    if (moi) {
      var trong = ds.every(function (c) { return !String(c.__voCau.value || '').trim(); });
      if (trong && String(ta.value || '').trim()) { ds[0].__voCau.value = ta.value; luu(k0 + ':c0', ta.value); }   /* nháp cũ (một ô) → ô câu 1 */
      else if (!trong) gop();
    }
    demCau();
  }
  /* ==VA-VIETLUON9-14-12== (VA-USETEXTLAN) slide «✍ Use the text» khác (không data-viet-luon): «🔑 Sample answer» (.rev.utHelp) hiện trên trang em
     SAU khi em đã nộp bài (sổ hs:danop:<bài> có câu, hoặc ô ✍ của slide đã gửi) — trước đó ẩn, để em tự viết. */
  function mauSau(){
    [].forEach.call(D.querySelectorAll('#page section.slide:not([data-viet-luon]) .rev.utHelp'), function (rv) {
      var sc = rv.closest('section'), da = false;
      try { var x = JSON.parse(lay('hs:danop:' + bai()) || '[]'); da = Array.isArray(x) ? x.length > 0 : !!x; } catch (e) { da = !!lay('hs:danop:' + bai()); }
      if (!da) [].forEach.call(sc.querySelectorAll('.voHop[data-o]'), function (h) { if (lay(kh(h.getAttribute('data-o'), em()) + ':nop')) da = true; });
      if (rv.classList.contains('on') !== da) rv.classList.toggle('on', da);
    });
  }
  /* ==VA-VIETDOIEM-24-12== em mở trang rồi MỚI vào lớp: ô nộp được dựng lại theo em mới mà ô từng câu (.voCau) vẫn nối vào ô nộp cũ → gõ đủ câu mà 📤 báo «Viết bài trước đã nhé».
     Gỡ ô từng câu để dựng lại; nháp gõ lúc chưa vào lớp chuyển sang em vừa vào (em ấy chưa có nháp ở ô này). Nháp của em khác vẫn không hiện, như VA-NOPVIET2 V4. */
  function boCau(sc){ [].forEach.call(sc.querySelectorAll('textarea.voCau'), function (o) { var p = o.nextElementSibling; if (p && p.classList && p.classList.contains('kcDong')) p.remove(); o.remove(); }); [].forEach.call(sc.querySelectorAll('.utThe, .utThem'), function (c) { c.__voCau = null; }); }
  function layNhap(k, duoi, ma){ var v = lay(k + duoi); if (v || !em().id) return v; var a = kh(ma, {}) + duoi; v = lay(a); if (v) { luu(k + duoi, v); luu(a, null); try { sessionStorage.removeItem(a); } catch (e) {} } return v; }
  function luon(){
    [].forEach.call(D.querySelectorAll('#page section.slide[data-viet-luon]'), function(sc){
      var ma = 'S' + (+sc.getAttribute('data-viet-luon') || 0); if (ma === 'S0') return;
      var h = sc.querySelector('.voHop[data-o="' + ma + '"]');
      if (h && (h.getAttribute('data-em') || '') !== khEm(em())) { h.remove(); h = null; boCau(sc); }   /* VA-VIETDOIEM-24-12 */
      if (!h) { h = dung({ sc: sc, i: slides().indexOf(sc) }, ma, sc.getAttribute('data-label') || ''); h.setAttribute('data-luon', '1'); }
      else if (!h.hasAttribute('data-luon')) h.setAttribute('data-luon', '1');
      var dsC = [].slice.call(sc.querySelectorAll('.utThe, .utThem')), gon = dsC.length > 0;   /* VA-VIETLUON7: slide có thẻ câu → mỗi câu MỘT ô ngay dưới câu */
      var d = h.querySelector('.voDau'), dauC = gon ? LUON_GON : LUON_DAU; if (d && d.textContent !== dauC) d.textContent = dauC;   /* VA-VIETLUON2: đầu ô luôn là lời của ô sẵn (bản 1 giữ nhầm «Thầy mở ô viết») */
      var ta = h.querySelector('textarea'), g = sc.getAttribute('data-viet-goi'); if (ta && g && ta.placeholder !== g) ta.placeholder = g;
      /* VA-VIETLUON3 (Gemini soi 14/12: split-attention trên điện thoại — khung + chip trôi khỏi màn khi gõ): data-viet-chip → một dòng chip gọn ngay trên ô */
      var cp = sc.getAttribute('data-viet-chip'), cd = h.querySelector('.voChip');
      if (cp && !cd && ta && !gon) { cd = D.createElement('div'); cd.className = 'voChip'; ta.parentNode.insertBefore(cd, ta); }
      /* ==VA-VIETLUON5-14-12== ChatGPT soi lượt 3: HS-03 chip 15px, mỗi nhóm («|») một dòng · HS-05 🔊 Listen về CÙNG hàng, SAU nút 📤 · HS-01 đệm dưới để nút nộp cuộn lên khỏi thanh dưới */
      if (cd) {
        cd.style.cssText = 'font-size:1.9rem;font-weight:600;opacity:.95;margin:.4rem 0 .5rem;line-height:1.45;';   /* VA-VIETLUON6: thầy 14/12 «cỡ chữ hơi nhỏ» 1.5 → 1.9rem */
        var hc = (cp || '').split('|').map(function (x) { return String(x).trim().replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/^([^:]{1,12}:)/, '<b>$1</b>'); }).join('<br>');
        if (cd.getAttribute('data-hc') !== hc) { cd.innerHTML = hc; cd.setAttribute('data-hc', hc); }
      }
      var gn = h.querySelector('.ghNghe'), vn = h.querySelector('.voNut');
      if (gn && ta && ta.hasAttribute('data-kiemcau')) { gn.remove(); gn = null; }   /* VA-VIETLUON6: hàng Quick checks đã có 🔊 Listen riêng → bỏ nút trùng */
      if (gn && vn && vn.nextElementSibling !== gn) { vn.insertAdjacentElement('afterend', gn); gn.style.margin = '0 0 0 .6rem'; }
      if (h.style.marginBottom !== '15rem') h.style.marginBottom = '15rem';   /* VA-VIETGON2-21-12 A: 9rem (90px) < nút 📖 nổi (đáy 78–112px) → hàng 📤 bị đè */
      /* ==VA-VIETLUON6-14-12== thầy 14/12 (ảnh S13 trang em): «cỡ chữ hơi nhỏ, nâng lên xíu · chưa thấy có nút chấm ngữ pháp».
         Đầu ô 1.375 → 2rem · ô viết gắn data-kiemcau (hàng Quick checks: Capital letter · Period · 🔊 Listen — khoi_kiemcau, chữ ô 2.3rem)
         + data-kiemngu (nút 🔍 Check grammar — khoi_kiemngu, chủ đề = data-kngchude của slide hoặc tiêu đề). */
      var d6 = h.querySelector('.voDau'); if (d6 && d6.style.fontSize !== '2rem') d6.style.fontSize = '2rem';
      if (gon && ta) cauO(sc, h, ta, dsC, ma);
      /* ==VA-VIETLUON8-14-12== thầy 14/12: câu trả lời mẫu (.rev.utHelp «🔑 Sample answer») không nằm trong 💡 gợi ý → trang em hiện SAU khi em đã nộp bài viết */
      var rv = sc.querySelector('.rev.utHelp'); if (rv) { var daNop = !!lay(kh(ma, em()) + ':nop'); if (rv.classList.contains('on') !== daNop) rv.classList.toggle('on', daNop); }
      if (ta && !gon && !ta.hasAttribute('data-kiemcau')) { ta.setAttribute('data-kiemcau', 'hoa,cham'); ta.setAttribute('data-kiemngu', sc.getAttribute('data-kngchude') || ((sc.querySelector('h2') || {}).textContent || sc.getAttribute('data-label') || '')); }
      if (ta && !ta.__vl5) { ta.__vl5 = 1; ta.addEventListener('focus', function () { setTimeout(function () { try { var vd = h.querySelector('.voDuoi'); if (vd) vd.scrollIntoView({ block: 'center' }); } catch (e) {} }, 450); }); }   /* HS-01: bàn phím mở → nút nộp vẫn trong tầm */
    });
  }
  /* ==VA-VIETLUON4-14-12== ChatGPT + Gemini soi 14/12: hai nút «📤 Nộp bài viết» (xanh, trong ô) và «📤 Nộp bài» (#cSend, vàng, thanh dưới) dễ nhầm;
     thầy «làm việc thứ 2 luôn nhé». Ở slide có ô viết sẵn (data-viet-luon) đang mở: nút vàng mờ đi; em lỡ bấm → không nộp bài chung, chỉ cuộn tới
     ô viết + nhắc bấm nút xanh. Rời slide → nút vàng như cũ. */
  function nutVang(){
    var b = D.getElementById('cSend'); if (!b) return;
    var sc = D.querySelector('#page section.slide.on[data-viet-luon]'), mo = !!sc;
    if (mo === !!b.__vlMo) return; b.__vlMo = mo;
    b.style.opacity = mo ? '.35' : ''; b.setAttribute('aria-disabled', mo ? 'true' : 'false');
    if (mo) { if (!b.__vlTitle) b.__vlTitle = b.title || ''; b.title = 'Slide này: bấm nút XANH «📤 Nộp bài viết» trong ô viết'; } else b.title = b.__vlTitle || '';
  }
  D.addEventListener('click', function(ev){
    var b = ev.target && ev.target.closest ? ev.target.closest('#cSend') : null; if (!b || !b.__vlMo) return;
    var sc = D.querySelector('#page section.slide.on[data-viet-luon]'); if (!sc) return;
    ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    var h = sc.querySelector('.voHop'); if (!h) return;
    try { h.scrollIntoView({ block: 'center' }); } catch (e) {}
    var bao = h.querySelector('.voBao'); if (bao) bao.textContent = '👉 Slide này nộp bằng nút XANH «📤 Nộp bài viết» ngay dưới ô.';
    h.style.boxShadow = '0 0 0 3px #3ee8d3'; setTimeout(function(){ h.style.boxShadow = ''; }, 1500);
  }, true);
  setInterval(function(){ try { nutVang(); } catch (e) {} }, 400);
  /* ==VA-NOPTAICHO-27-12== */
  function oSan(sc){ var T = [].filter.call(sc.querySelectorAll('textarea.win'), function(x){ return !x.closest('.voHop') && !x.readOnly && !x.disabled; }), H = T.filter(function(x){ for (; x && x !== sc; x = x.parentNode) { var c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden') return false; } return true; }); return H[H.length - 1] || T[T.length - 1] || null; }   /* ==VA-X2P2-30-12== ô cuối ĐANG HIỆN: ô trong phần thầy chưa mở không kéo mất nút */
  function cssNop(){
    if (D.getElementById('ncCss')) return;
    var st = D.createElement('style'); st.id = 'ncCss';
    st.textContent = 'html body .nopCho{display:flex;align-items:center;flex-wrap:wrap;gap:.5em .9em;margin:.6em 0 .2em;font-weight:700;}'
      + 'html body .nopCho button{font:inherit;font-weight:800;cursor:pointer;border:0;border-radius:999px;background:#ffd166;color:#1b2433;padding:.45em 1.2em;min-height:2.6em;}'
      + 'html body .nopCho button[disabled]{opacity:.6;cursor:default;}html body .nopCho .ncBao{color:#7ff3e4;}html body .nopCho .ncBao.ko{color:#ffd166;}'
      + 'html body .nopCho[data-thay] button{box-shadow:0 0 0 3px #3ee8d3;}';
    (D.head || D.documentElement).appendChild(st);
  }
  function nopCho(sc, ep){
    var co = sc.querySelector('.nopCho'), T = oSan(sc), an = T; if (!T) return null;
    for (; an && an !== sc; an = an.parentNode) if (getComputedStyle(an).display === 'none' || getComputedStyle(an).visibility === 'hidden') { if (co) co.remove(); return null; }   /* ô ẩn (slide nói theo khung): không có chỗ gõ thì không có nút */
    if (co && !ep && !co.hasAttribute('data-thay') && sc.querySelector('.gnSend')) { co.remove(); return null; }   /* ==VA-HAIGUI-29-12== slide có «Send to teacher» riêng: một nút là đủ, kể cả lúc nút ấy đang ghi «✓ Sent» */
    if (!co) {
      if (!D.getElementById('cSend')) return null;
      if (!ep && (sc.querySelector('[data-qn],.gap,.qopt,.blank,.tfrow,.gnSend') || [].some.call(sc.querySelectorAll('button'), function(b){ return /📤/.test(b.textContent || ''); }))) return null;
      cssNop();
      var k = T, n; while ((n = k.nextElementSibling) && /kcDong|kngKq|kngHop/.test(String(n.className))) k = n;
      co = D.createElement('div'); co.className = 'nopCho'; co.innerHTML = '<button type="button">📤 Nộp cho thầy</button><span class="ncBao" role="status"></span>';
      k.parentNode.insertBefore(co, k.nextSibling);
      ['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(function(e){ co.addEventListener(e, function(ev){ ev.stopPropagation(); }); });
      co.firstChild.addEventListener('click', function(ev){ ev.preventDefault(); ev.stopPropagation(); guiCho(sc, co); });
    } else if (co.__o && co.__o !== T && !co.firstChild.disabled) { var k2 = T, n2; while ((n2 = k2.nextElementSibling) && /kcDong|kngKq|kngHop/.test(String(n2.className))) k2 = n2; k2.parentNode.insertBefore(co, k2.nextSibling); }   /* VA-X2P2: thầy mở, đóng phần có ô viết thì nút đi theo ô cuối đang hiện */
    co.__o = T;
    var m = sc.querySelector('.kcDong button') || T, c = parseFloat(getComputedStyle(m).fontSize) || 16; c = Math.max(15, Math.round(c * 10) / 10) + 'px'; if (co.style.fontSize !== c) co.style.fontSize = c;
    return co;
  }
  function guiCho(sc, co){
    var b = co.firstChild, bao = co.lastChild, S = D.getElementById('cSend');
    function noi(t, ko){ bao.textContent = t; bao.className = 'ncBao' + (ko ? ' ko' : ''); }
    if (![].some.call(sc.querySelectorAll('textarea.win'), function(x){ return String(x.value || '').trim(); })) { noi('Em viết trước đã nhé.', 1); return; }
    if (!S) { noi('Em bấm 📤 Nộp bài ở cuối màn nhé.', 1); return; }
    b.disabled = true; noi('Đang gửi…'); co.removeAttribute('data-thay'); var bn = D.getElementById('voBaoNoi'); if (bn) bn.style.display = 'none'; S.click();
    var han = 40, q = setInterval(function(){
      var chu = String(S.textContent || ''), ma = D.getElementById('stuCode'), vao = D.getElementById('stuName'), tG = D.getElementById('toast'), het = tG && tG.classList.contains('on') && /Hết giờ/.test(tG.textContent || '');
      if (/✓/.test(chu)) noi('✓ Đã gửi lúc ' + gio() + '. Sửa rồi gửi lại được.');
      else if (het) noi('Thầy đã khoá nộp. Chờ thầy mở lại nhé.', 1);
      else if (vao && vao.classList.contains('on')) noi('Em vào lớp trước, rồi bấm nộp lại.', 1);
      else if (ma && ma.classList.contains('on')) noi('Chưa gửi được. Có mạng thì bấm lại.', 1);
      else if (--han > 0) return; else noi('Chưa thấy gửi xong. Em bấm lại nhé.', 1);
      clearInterval(q); b.disabled = false;
    }, 250);
  }
  function nopTaiCho(){
    if (!/^((A1|A2|B1)(LS|RW)C\d+L\d+|A2(LS|RW)(MID|FIN))$/.test(bai())) return;                       /* bài học A1, A2, B1; ==VA-NOPON-27-12== thêm bốn bài ôn A2 (mục 259) */
    [].forEach.call(D.querySelectorAll('#page section.slide:not([data-viet-luon])'), function(sc){ if (sc.querySelector('textarea.win')) nopCho(sc, 0); });
  }
  function danhDau(){
    if (!D.body) return;
    try { luon(); } catch (e) {}
    try { nopTaiCho(); } catch (e) {}
    try { mauSau(); } catch (e) {}
    cssGoiY(); cssPhong();
    var nha = oNha();
    [].forEach.call(D.querySelectorAll('#page section.slide, section.slide'), function(sc){
      var co = !!sc.querySelector('textarea.winTu');
      sc.classList.toggle('coGhi', co);
      if (sc.querySelector('button.goiYNut')) return;   /* ==VA-GOIYEM-20-12== thầy 20/12: trên lớp em cũng có nút tự bật (trước: chỉ ?nha=1) */
      if (!(co ? sc.querySelector('.goiY, .bigq') : sc.querySelector('.goiY'))) return;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'goiYNut';
      b.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
      b.addEventListener('click', function(ev){ ev.preventDefault(); ev.stopPropagation(); goiy = goiy ? 0 : 1; if (oNha()) luu('goiy:nha:' + bai(), goiy ? '1' : null); veGoiY(); });
      var x = sc.querySelector('[data-ghi-xoa]'), n = sc.querySelector('.note'), uk = sc.querySelector('.uwKhung');
      /* VA-GOIYEM-20-12: slide «✍ Use what you heard» (.uwThe): cột «Need ideas?» ẩn cả khi gợi ý tắt → nút đặt cuối hàng «Choose:» để luôn bấm được */
      if (uk) uk.appendChild(b); else if (x && x.parentNode) x.parentNode.insertBefore(b, x.nextSibling); else if (n) n.appendChild(b);
      else {   /* ==VA-GOIYCHO-24-12== không có khung ghi chú: nút đứng đúng chỗ gợi ý đang giấu (trước: nằm trên cả nhãn slide, em không biết nó thuộc về đâu) */
        var g = sc.querySelector('.goiY'), h = sc.querySelector('h2'); b.style.margin = '.6rem 0 0'; b.style.alignSelf = 'flex-start';
        if (g && g.parentNode === sc) sc.insertBefore(b, g); else if (h && h.parentNode === sc) sc.insertBefore(b, h.nextSibling); else sc.insertBefore(b, sc.firstChild);
      }
    });
    veGoiY();
  }
  /* == PHÓNG ẢNH (VA-PHONGANH-30-11 · thầy 30/11: «cho phép bấm vào để phóng ảnh này to lên nhé. Hiện tại điện thoại trong hình khá nhỏ») ──
     Ảnh ở slide có ô ghi chú (section.coGhi): bấm → lớp phủ toàn màn, bấm lần nữa / ✕ / Esc để đóng. */
  var paGan = 0;
  function cssPhong(){
    if (D.getElementById('paCss')) return;
    var st = D.createElement('style'); st.id = 'paCss';
    st.textContent = 'section.coGhi img{cursor:zoom-in;}@supports (-webkit-touch-callout:none){section.coGhi img{cursor:pointer;}}'   /* ==VA-IPHONECHAM-24-12== iPhone chỉ bắn click ở chỗ có cursor:pointer (người nghe nằm ở document) */
      + '#paPhu{position:fixed;inset:0;z-index:10050;background:rgba(5,12,20,.93);display:flex;align-items:center;justify-content:center;cursor:zoom-out;}'
      + '#paPhu img{max-width:96vw;max-height:92vh;object-fit:contain;border-radius:12px;background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.6);}'
      + '#paPhu button{position:fixed;top:16px;right:20px;font-size:26px;cursor:pointer;background:rgba(0,0,0,.4);color:#fff;border:2px solid #fff;border-radius:999px;padding:2px 14px;}';
    (D.head || D.documentElement).appendChild(st);
  }
  function phongAnh(){
    cssPhong(); if (paGan) return; paGan = 1;   /* trang em: bộ dựng trang có thể thay <head> sau khi khối chạy → danhDau() gắn lại CSS mỗi nhịp */
    function dong(){ var o = D.getElementById('paPhu'); if (o) o.remove(); }
    D.addEventListener('click', function (ev) {
      var t = ev.target; if (!t || t.tagName !== 'IMG' || !t.closest) return;
      if (!t.closest('section.coGhi') || t.closest('button, a, #paPhu, .rws-bar, #nav')) return;
      ev.preventDefault(); ev.stopPropagation(); dong();
      var o = D.createElement('div'); o.id = 'paPhu';
      var im = D.createElement('img'); im.src = t.currentSrc || t.src; im.alt = t.alt || '';
      var x = D.createElement('button'); x.type = 'button'; x.textContent = '✕';
      o.appendChild(im); o.appendChild(x);
      ['pointerdown', 'mousedown', 'touchstart', 'wheel'].forEach(function (e) { o.addEventListener(e, function (v) { v.stopPropagation(); }); });
      o.addEventListener('click', function (v) { v.preventDefault(); v.stopPropagation(); dong(); });
      D.body.appendChild(o);
    }, true);
    D.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && D.getElementById('paPhu')) { ev.stopPropagation(); dong(); } }, true);
  }
  function khoiGoiY(){
    cssGoiY();
    if (oNha()) goiy = lay('goiy:nha:' + bai()) === '1' ? 1 : 0;
    danhDau(); setInterval(danhDau, 2000); phongAnh();
  }
  if (D.readyState !== 'loading') khoiGoiY(); else D.addEventListener('DOMContentLoaded', khoiGoiY);
  W.__choViet = function(o){
    /* VA-GOIYEM-20-12: theo thầy chỉ lúc thầy ĐỔI trạng thái (bật → em bật theo; tắt → tắt theo); giữa hai lần đổi, em tự bật/tắt bằng nút được
       — thầy quên bật thì em vẫn tự mở xem. (Trước: mỗi nhịp dòng chiếu ép lại trạng thái thầy → em không tự bật được.) */
    if (!oNha()) { var g = (o && o.goiy) ? 1 : 0; if (g !== thayGoiY) { thayGoiY = g; if (g !== goiy) { goiy = g; veGoiY(); } } }
    if (o && !(o.nhan || o.n != null)) o = null;           /* dòng chiếu chỉ mang goiy → không có ô viết */
    var s = o ? JSON.stringify([o.nhan || '', o.n, o.ma || 0]) : '';
    if (s === cur) return; cur = s;
    if (!o) tat(); else mo(o);
  };
  W.__choVietCua = { gui: gui, dem: dem, dauNop: dauNop, ban: 'VA-NOPVIET2-28-11', goiy: function(){ return !!goiy; }, danhDau: danhDau };
})();

/* ── khoi_dictation.js ── */
/* ==VA-DICTATION-28-11== GAME DICTATION cuối buổi (bài LS) — nghe một câu đã học 2 lần → 15 giây điền từ còn thiếu.
   Thầy chốt 28/11: cuối buổi (hết giờ thì bỏ qua — slide tách rời, không chặn gì) · 2 đội · 2 vòng × 5 câu · phát 2 lần · 15 giây.
   Ở nhà (?nha=1) cùng slide là Extra: Vòng 1 bắt buộc · Vòng 2 tự chọn; nút ▶ ×2 cạnh từng câu cho em tự nghe.
   Chỉ chạy khi trang có <section class="… dictSlide" data-dict-src="audio/…mp3" data-dict-r2="https://audio.thaycong.com/…">.
   Mỗi câu: <div class="dictRow" data-dt-a="giây đầu" data-dt-b="giây cuối"> … <input class="gap" data-a="…"> … </div> (chấm bằng bộ chấm
   sẵn có của trang — khối này KHÔNG chấm, chỉ phát tiếng + đếm giờ + mở đáp án cho thầy).
   Máy thầy (deck mở file://) hiện thanh điều khiển .dictBar; trang em trên lớp ẩn nút nghe (em nghe tiếng thầy phát qua Zoom).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_dictation.js — ghép vào site/khoi-chung-tq.js (va_tratu_that.py) · deck thầy chép nguyên khối.
   ==VA-DICTSUA1-28-11== sửa theo ChatGPT soi 1 (đo lại trên chính mã cũ, xem DO LAI 1 - dictation): D1 dừng rồi tiếng vẫn phát lại (timeout nghỉ
   700 ms không lưu) → MỘT phiên phát có mã lượt; dừng = huỷ mọi interval + timeout + listener đang chờ, callback cũ tự bỏ · bấm «Phát câu tiếp»
   hai lần trong 600 ms chỉ tính một · D2 đổi slide (mất class «on» — cả deck show() lẫn trang hien(); trang còn phát «slidedoi») → dừng ngay;
   play() bị từ chối / cả hai nguồn tiếng hỏng / tiếng đứng yên quá 8 giây → báo «Chưa phát được tiếng…», KHÔNG đếm 15 giây.
   ==VA-DICTSONG-28-11== ĐỒNG BỘ CẢ LỚP theo khuôn game GIA «chơi cùng thầy» (thầy 28/11: «tương tự game trong bài GIA. Mỗi lượt làm 1 câu
   duy nhất. Và đồng bộ cả lớp … tự động phát sau 3 giây đếm ngược. Học trò cũng có thể bấm nghe trên điện thoại … tôi sẽ chia sẻ tiếng trên
   zoom»). GIA: deck đăng trạng thái (từ thứ mấy · giờ bắt đầu · đã công bố) lên một dòng Supabase, máy em hỏi mỗi giây, chỉ hiện ĐÚNG từ ấy,
   hết giờ / công bố thì khoá ô. Ở đây trạng thái đi nhờ CHÍNH dòng chiếu BOARD-<bài>-SLIDE (trường items[0].dict — máy em đã hỏi 1,2 giây/lần),
   không thêm nhãn: W.__dictGui = {q: data-qn câu, n, tong, k, ph: 'dem'|'phat'|'lam'|'het'|'loi', t, tg, xem} · trang gọi W.__choDict(dict).
   Deck: ▶ = tô câu (ẩn 4 câu kia) → ⏳ 3·2·1 → tự phát 2 lần (thầy chia sẻ tiếng Zoom) → ⏱ 15 → «Hết giờ»; 🔑 = công bố đáp án câu ấy;
   ▶ khi đã hết vòng = hiện lại cả 5 câu để chữa. Máy em (trên lớp): chỉ hiện câu thầy đang mở, đếm 3 rồi «🎧 nghe thầy phát», ⏱ 15 theo
   thầy, nút ▶ ×2 để tự nghe lại trên máy; hết giờ / công bố → ô khoá (readOnly, chữ đã gõ vẫn nộp được); em nộp bằng 📤 như mọi slide.
   ==VA-DICTGEM-28-11== áp góp ý Gemini (KET QUA SOI - Gemini game dictation, đo lại ở DO LAI - Gemini game dictation): deck — nhãn «Đang chơi: n/5»
   (cũ «Câu tiếp: n+1/5» trong lúc lớp còn làm câu n) · nút ▶ sau câu 5 thành «📋 Show all 5 questions» · ẩn .dictGhi + ▶ ×2 khi đang chơi · câu đang
   chơi 34px; máy em — dòng .dictEm một dòng «Lượt n/5 · …», cỡ nhỏ trên điện thoại, đồng bộ thì ẩn .vi + .dictGhi, câu 18px + [số][▶ ×2] hàng
   riêng ≤ 600px; xong vòng → khoá cả 5 ô; ở nhà ẩn .vi (dòng 15 giây).
   ==VA-DICTKQ2-28-11== thầy chốt 28/11 sau Gemini soi lần 2 (chọn ①②③④ + tên tách đội): ① máy em sau 🔑 / hết vòng tự so data-a
   (cùng luật chuẩn hoá norm() của trang) → «✓ Đúng rồi!» / «✗ Chưa đúng — Đáp án: …» · ② deck: đang gõ chỉ hiện «📥 đã gửi» + «Đã gửi: 🦁 · 🐬»,
   hết giờ / 🔑 mới hiện «✅ n bạn đúng» + «Đúng: 🦁 a/b bạn · 🐬 c/d bạn» · tên em đúng tách hai dòng theo đội (≤ 15 tên), còn đúng 1 em sai → «🎉 8/9 bạn đúng!» ·
   ③ khối 🏁: % đội kèm «(19/22 câu đã gửi)», xếp hạng gom 3 mốc điểm cao nhất, không chiếu em 0 câu đúng · ④ nút «🏆 Add round points» trong 🏁
   bấm hộ ĐÚNG nút ⬆ của dải (#chotPhan, cùng công thức, tới khi bậc 3) · dải: «Lượt n/5 (Câu N): …».
   ==VA-DICTDUNG-28-11== thầy 28/11: «thêm nút trên deck giáo viên để bắt đầu và tạm dừng giống trong GIA» · «tiếng bắt đầu chạy là không có cách
   nào để dừng». Nút «⏸ Pause» / «▶ Resume» trên thanh deck: dừng ĐÚNG chỗ (đếm 3 · tiếng đang phát · nghỉ giữa 2 lần · đếm giờ làm),
   bấm lại chạy tiếp từ chỗ ấy. Máy em: dòng chiếu mang dung:1 → «⏸ Thầy tạm dừng»; tiếp tục thì t/tg lùi đúng bằng thời gian dừng.
   ==VA-DICTCHINH-28-11== thầy 28/11 (ảnh thanh 5 nút): «vẫn còn nhiều chỗ khó hiểu» → chọn «một nút chính theo bước» (như GIA). Deck chỉ còn MỘT nút to
   tự đổi chữ theo việc kế tiếp: «▶ Start question 1/5» → «⏸ Tạm dừng / ▶ Tiếp tục» → «🔑 Show answer câu 1» → «▶ Go to question 2/5» … → «📋 See round results»;
   hai nút phụ nhỏ «🔁 Replay» · «↺ Restart round» (bấm 2 lần mới chạy). Nút chính chỉ BẤM HỘ các nút cũ (đã ẩn) — một đường xử lý.
   ==VA-DICTTUDONG-29-11== thầy 29/11 (ảnh câu 21 «Hết giờ»): «đáp án chưa được tô sáng. Tự động hiện đáp án và tự động chuyển qua câu kế tiếp nhé —
   tương tự game phần GIA». Deck: hết giờ → 1 giây sau TỰ mở đáp án (máy em báo ✓/✗) → 6 giây sau TỰ sang câu kế (đếm ⏳ 3 rồi phát); sau câu 5 tự
   «📋 See round results». Trong lúc chờ, nút chính = «⏸ Dừng tự chuyển · N» (bấm = đứng lại để chữa, rồi bấm «▶ Go to question …» như cũ).
   ==VA-DICTBOQUA-29-11== thầy 29/11 (ảnh câu 21 đang ⏱ 6): «thêm nút để chuyển tới câu tiếp theo nếu muốn» → nút phụ «⏭ Next question» (sau câu 5:
   «⏭ Xem kết quả») sáng khi đang có câu: bấm là sang NGAY (bỏ phần còn lại của câu đang chơi; máy em tự gửi chữ đã gõ như khi thầy sang câu).
   ==VA-DICTTU-29-11== thầy 29/11: «cho tô sáng từng chữ trong câu nhé» — đang phát câu (deck phát cho cả lớp · máy em bấm ▶ ×2) thì chữ nào đã đọc tới
   sáng vàng, chữ đang đọc sáng đậm; tới chỗ trống thì Ô TRỐNG sáng viền (KHÔNG lộ đáp án). Mốc chữ: data-tu="đầu:cuối,…" trên dòng câu (căn âm thật
   của bài, va_dicttu.py — 28 bài mới); không có thì chia đều theo độ dài chữ trong [giây đầu, giây cuối] (Ch5: tiếng a2-c5t-* chưa có căn âm).
   ==VA-DICTZOOM-29-11== thầy 29/11 (nhận xét ảnh hết vòng, chiếu qua Zoom cho em xem điện thoại): ① hàng câu dùng hết bề ngang, chữ to hơn (câu dài
   tự xuống dòng) ② phần đầu gọn (tiêu đề nhỏ lại, ít khoảng trống) ③ số cuối hàng ghi rõ «Đúng: 1/2 em · 🦁 0 · 🐬 1», không ✅ đứng riêng ④ khối kết
   thúc: «🐬 Cá heo: đúng 2/4 lượt trả lời đã gửi — 50%», đội chưa gửi «Chưa có bài gửi», em «đúng 2/5 câu trong vòng» ⑤ hết vòng chỉ MỘT thông báo
   «🏁 Đã kết thúc vòng N» (ẩn nút chính, ô đếm, nút phụ trừ «↺ Restart round»; bỏ viền câu cuối), dòng công thức điểm gập sau «ⓘ Cách tính điểm».
   ==VA-FLASHDOC-29-11== thầy 29/11 chọn game A cho bài RW: «⚡ Flash Reading» — CÙNG khối này, slide mang data-dict-kieu="doc": thay vì phát tiếng,
   câu hiện ĐỦ CHỮ trong data-doc-giay giây (mặc định 4; chữ chạy sáng như karaoke) rồi ẩn 1 từ → em điền trong số giây ⚙. Máy em (theo thầy) cũng hiện đủ
   câu trong pha ấy; ở nhà nút «👁 4s» cho em tự xem lại câu. Mọi thứ khác (gửi từng câu, tự hiện đáp án, tự sang câu, điểm, ⏸, ⏭) y như Dictation.
   ==VA-WORDHUNT-29-11== thầy 29/11: «flash reading có vẻ không thú vị lắm. Tạo phần game bắt em scan tìm 1 từ trong bài đọc rồi tap nó trong 10–15 giây» →
   slide data-dict-kieu="tim" «🔎 Word Hunt»: mỗi lượt một yêu cầu (vòng 1: chính từ ấy · vòng 2: nghĩa tiếng Anh của từ xanh), bài đọc nằm ngay dưới
   (mỗi chữ là span.wh). Máy em CHẠM một chữ → chữ ấy vào ô (input.gap, không gõ) và GỬI NGAY (một lần). Giờ = số giây ⚙ + 5 (mặc định 15). Hết giờ: tự hiện
   đáp án = mọi chỗ có từ ấy trong bài sáng vàng (chữ em chạm sai đỏ) rồi tự sang câu — y Dictation. Ở nhà: chạm dòng yêu cầu để chọn, rồi chạm chữ.
   Đáp án mở ra: TÔ SÁNG ngay trong chỗ trống (deck ẩn ô trống, chữ đáp án nền vàng cùng cỡ câu; máy em giữ ô em gõ, đáp án tô sáng bên cạnh).
   ==VA-DICTGIA-28-11== thầy chốt 28/11 sau Gemini soi («1. có 2. có 3 làm giống GIA b. 4. Cộng đều theo câu đúng 5. có»):
   ① câu điền 2 từ (ô .gap[data-max="2"]) có 20 giây thay 15 — deck đếm ⏱ 20, trạng thái gửi máy em mang g:20, máy em đếm/khoá theo g ·
   ② máy em TRÊN LỚP (theo dòng chiếu): nút ▶ ×2 mờ + khoá trong pha ⏳ đếm 3 giây và pha thầy đang phát (ph dem|phat); mở lại ở pha
     lam / het / loi / đáp án / xong vòng. Ở nhà và deck thầy không khoá ·
   ③ NỘP KIỂU GIA: mỗi câu em bấm Enter hoặc nút «Gửi» → gửi NGAY câu ấy; hết giờ / thầy mở đáp án / thầy sang câu khác → máy tự gửi
     chữ đã gõ (ô trống thì thôi). Mỗi câu gửi MỘT lần (gửi xong ô khoá); lỗi mạng → «⚠ Chưa gửi được — bấm ↻ Send again». Đường gửi là
     CHÍNH nút 📤 của trang (.scSend → stuSubmit; VA-NOPMOTSLIDE lọc còn câu của slide) — không nhãn mới, không bảng mới, điểm đội như
     mọi câu (luật gom «lần gần nhất của TỪNG PHẦN»: lượt sau mang đủ các câu đã gửi trước nên không lệch). Biết gửi được hay không bằng
     cách nghe đúng lời đáp của POST /rest/v1/submissions (bọc fetch chỉ để NGHE, không sửa body). Toast «luyện lại» của nút 📤 bị tắt
     trong lúc gửi từng câu (giữa game nó vô nghĩa). Dòng trạng thái trên lớp bỏ chữ «bấm 📤 Nộp bài». Ở nhà giữ nguyên nút 📤.
   ==VA-DICTKQ-28-11== kết quả TỪNG CÂU trên deck thầy kiểu GIA (ô bên phải câu đang chơi · chip mỗi câu + xếp hạng khi hết vòng ·
     dải 4 bậc và bảng bài nộp nói theo câu) — xem khối cuối file. */
(function (W, D) {
  if (W.__dictOn) return; W.__dictOn = 1;
  var LAN = 2, GIAY = 10, GIAY2 = 10,   /* ==VA-DICTGIAY-29-11== thầy 29/11: «nghe 2 lần nên chỉ 10 giây» → «thôi để 10s cả 2 vòng» (cũ: 15 · câu 2 từ 20) */
      NGHI = 700, CHO = 8000, CHAN = 600, DEM3 = 3, HAN_GUI = 12000;
  /* ==VA-DICTGIAYSET-29-11== thầy 29/11: «đưa vào setting để tôi đổi số giây — lớp giỏi 5s, lớp yếu 15s». Hàng «🎧 Dictation · giây mỗi câu» trong
     ⚙ Settings (#setpanel) của deck: 5 · 10 · 15 · 20, nhớ trên máy thầy (localStorage dict:giay), mặc định 10. Máy em đếm theo g thầy gửi. */
  function giayChon() { var g = 0; try { g = parseInt(W.localStorage.getItem('dict:giay'), 10); } catch (e) {} return (g >= 5 && g <= 30) ? g : GIAY; }
  function hangGiay() {
    if (!laThay()) return true;
    var sp = D.getElementById('setpanel'); if (!sp) return false;
    var row = D.getElementById('dictGiayRow');
    if (!row) {
      row = D.createElement('div'); row.className = 'row'; row.id = 'dictGiayRow';
      var b = D.createElement('b'); b.textContent = '🎧 Dictation · seconds per question'; row.appendChild(b);
      [5, 10, 15, 20].forEach(function (g) { var n = D.createElement('button'); n.type = 'button'; n.className = 'dictGiayNut'; n.setAttribute('data-g', g); n.textContent = g + 's'; row.appendChild(n); });
      sp.appendChild(row);
    }
    var cur = giayChon();
    [].forEach.call(row.querySelectorAll('.dictGiayNut'), function (n) { n.classList.toggle('on', +n.getAttribute('data-g') === cur); });
    return true;
  }
  D.addEventListener('click', function (e) {
    var n = e.target && e.target.closest ? e.target.closest('.dictGiayNut') : null; if (!n) return;
    e.preventDefault(); e.stopPropagation();
    try { W.localStorage.setItem('dict:giay', String(+n.getAttribute('data-g'))); } catch (e2) {}
    hangGiay();
  }, true);
  (function () { var k = 0, h = setInterval(function () { if (hangGiay() || ++k > 40) clearInterval(h); }, 500); })();
  function giayCua(row) { var sl = row && row.closest && row.closest('.dictSlide'); return (laTim(sl) && /Round 2/.test(sl.getAttribute('data-label') || '')) ? giayChon() + 5 : giayChon(); }   /* ==VA-WHSOI2-29-11== thầy chốt (Gemini soi): Word Hunt vòng 1 = số giây ⚙ (mặc định 10), vòng 2 = ⚙ + 5 */   /* VA-WORDHUNT · tìm chữ: thêm 5 giây */   /* VA-DICTGIAYSET · số giây thầy chọn trong ⚙ (mặc định 10, cả 2 vòng) */
  function giayCua_cu(row) { var sl = row && row.closest && row.closest('.dictSlide'); return sl && /Round 2/.test(sl.getAttribute('data-label') || '') ? GIAY2 : GIAY; }   /* VA-DICTGIAY · cả 2 vòng 10 giây (giữ nhánh theo vòng để chỉnh riêng sau này) */
  function giayO(o) { var g = parseInt(o && o.g, 10); return (g >= 5 && g <= 30) ? g : GIAY; }                             /* dữ liệu ngoài → ép số, chặn khoảng */
  var LOI = 'Chưa phát được tiếng. Kiểm tra mạng rồi bấm nghe lại.';
  var A = null, phien = 0, tick = null, dem = null, hen = [], cho = null, dangSl = null, chanT = null;
  var TAM = 0, tamLuc = 0, tamChu = '';
  var TUDO = null, MO_SAU = 1000, SANG_SAU = 6000;   /* VA-DICTTUDONG · {sl, den} đang chờ tự sang câu kế */   /* VA-DICTDUNG · đang tạm dừng · lúc bấm dừng · chữ ô đếm trước khi dừng */
  function laNha() { try { return new URLSearchParams(location.search).get('nha') === '1'; } catch (e) { return false; } }
  /* ==VA-DICTTHAY-28-11== thầy 28/11 (ảnh deck LS Ch5 L2 slide 23): «nút play biến mất» — deck không mở bằng file:// (máy chủ nhỏ localhost…)
     nên laThay() cũ ra false, thanh ▶ Phát câu tiếp bị ẩn. Nay: KHÔNG phải trang công khai (thaycong.com · *.pages.dev · ieltsonline.uk) = máy thầy. */
  function laThay() { var h = location.hostname || ''; return location.protocol === 'file:' || !/(^|\.)thaycong\.com$|\.pages\.dev$|(^|\.)ieltsonline\.uk$/.test(h) || !!(D.body && D.body.classList.contains('ans')); }
  function cssChung() {            /* VA-DICTGEM · deck + trang em */
    if (!D.head && !D.documentElement) return;
    if (D.getElementById('dictGemCss')) return;
    var st = D.createElement('style'); st.id = 'dictGemCss';
    st.textContent = '.dictSlide .dictRow{font-size:25px;line-height:1.5}.dictSlide .dictDau{display:inline}'
      + '.dictSlide.dictThay .dictGhi{display:none !important}'
      + '.dictSlide.dictThay.dictMot .dictNghe{display:none !important}'
      + '.dictSlide.dictThay.dictMot .dictRow.dictDang{font-size:38px;padding:16px 20px}'
      + '.dictSlide.dictThay .grid{max-width:none !important}.dictSlide.dictThay .dictRow{font-size:30px !important;line-height:1.45}'   /* VA-DICTZOOM ① */
      + '.dictSlide.dictThay h2{font-size:42px !important;margin:2px 0 8px !important}.dictSlide.dictThay .kick{margin-bottom:6px !important}.dictSlide.dictThay .vi{display:none !important}'   /* VA-DICTZOOM ② */
      + '.dictSlide.dictThay.dictXong .dictChinh,.dictSlide.dictThay.dictXong .dictDem,.dictSlide.dictThay.dictXong .dictPhuLai,.dictSlide.dictThay.dictXong .dictPhuTiep{display:none !important}'   /* VA-DICTZOOM ⑤ */
      + '.dictSlide.dictThay .dictBar>.dictTiep,.dictSlide.dictThay .dictBar>.dictDung,.dictSlide.dictThay .dictBar>.dictKey,.dictSlide.dictThay .dictBar>.dictLaiCau,.dictSlide.dictThay .dictBar>.dictLai,.dictSlide.dictThay .dictBar>.dictSo{display:none !important}'   /* VA-DICTCHINH */
      + '.dictSlide .dictChinh{font:inherit;font-size:24px;font-weight:800;padding:8px 26px;border-radius:999px;border:2px solid #f8c95c;background:#f8c95c;color:#3b2a05;cursor:pointer;min-width:260px}'
      + '.dictSlide .dictChinh.dcChay{background:#fff4d6;color:#7a4f00}.dictSlide .dictChinh.dcKey{background:#a7f0b8;border-color:#a7f0b8;color:#0d3b1f}.dictSlide .dictChinh[disabled]{opacity:.55;cursor:default}'
      + '.dictSlide .dictPhu{font:inherit;font-size:15px;font-weight:700;padding:4px 12px;border-radius:999px;border:1px solid rgba(207,233,228,.45);background:transparent;color:#cfe9e4;cursor:pointer;margin-left:6px}.dictSlide .dictPhu[disabled]{opacity:.35;cursor:default}'
      + '#dictGiayRow{display:flex !important;flex-wrap:wrap;align-items:center;gap:6px}#dictGiayRow b{flex:1 0 100%;white-space:nowrap}'
      + '#dictGiayRow .dictGiayNut{flex:1 1 0;min-width:0;padding:4px 6px}#dictGiayRow .dictGiayNut.on{background:#f8c95c;color:#3b2a05;border-color:#f8c95c;font-weight:800}'   /* VA-DICTGIAYSET */
      + '#setpanel{max-height:calc(100vh - 96px) !important;overflow-y:auto !important;overscroll-behavior:contain}'   /* ==VA-SETCUON-29-11== thầy: «phần setting cho phép kéo lên xuống để xem hết» */
      /* VA-DICTTUSANG-29-11 thầy: «tương phản vẫn kém» → «xem cách tô sáng transcript trong phần nghe rồi làm tương tự» = khuôn VA-KARANGHE-23-09:
         CHỈ chữ đang đọc sáng — nền #ffd77a, chữ #1a1a1a, bo 4px; chữ đã đọc trở lại bình thường. Ô trống tới lượt: nền vàng y vậy. */
      + '.dictSlide .dw{border-radius:4px;transition:background .08s}.dictSlide .dw.dwDang{background:#ffd77a;color:#1a1a1a !important}'
      + '.dictSlide input.gap.gapDang{background:#ffd77a !important;box-shadow:0 0 0 2px #ffd77a}'   /* VA-DICTTU */
      + '.dictSlide[data-dict-kieu="tim"] .whDoan{margin-top:10px;padding:12px 16px;border-radius:14px;background:rgba(0,0,0,.2);font-size:22px;line-height:1.65;max-height:58vh;overflow:auto}'
      + '.dictSlide[data-dict-kieu="tim"] .whDoan p{margin:0 0 8px}.dictSlide .wh{cursor:pointer;border-radius:4px;padding:0 1px}'
      + '.dictSlide .wh.whChon{background:#8fd3ff;color:#06263a}.dictSlide .wh.whDung{background:#ffd77a;color:#1a1a1a}.dictSlide .wh.whChon.whSai{background:#ff9b8a;color:#2a0600}'
      + '.dictSlide[data-dict-kieu="tim"] input.gap{pointer-events:none}.dictSlide[data-dict-kieu="tim"] .dictPhuLai{display:none !important}'
      + '.dictSlide[data-dict-kieu="tim"] .whDich{color:#fbe7b0;font-weight:900}.dictSlide.dictNha .dictRow.timChon{outline:3px solid #8fd3ff}.dictSlide .whBao{font-weight:700;color:#9fe8d8;min-height:1.3em}'
      + '.dictSlide.dictThay[data-dict-kieu="tim"] .whDoan{font-size:24px;max-height:46vh}'   /* VA-WORDHUNT */
      + '.dictSlide .dictRow.docLo input.gap{display:none !important}.dictSlide .dictRow.docLo .gapkey{display:inline !important;opacity:1 !important;font-size:1em !important;color:inherit !important;background:none !important;border:0 !important;padding:0 !important;margin:0 .25em !important}'   /* VA-FLASHDOC · câu đủ chữ */
      + '.dictSlide .dictRow.docLo .gapkey.dwDang{background:#ffd77a !important;color:#1a1a1a !important;border-radius:4px}'
      + '.dictSlide .dictRow.dictMo .gapkey{display:inline-block !important;opacity:1 !important;font-size:1em !important;font-weight:800 !important;color:#fbe7b0 !important;background:rgba(248,201,92,.24);border:2px solid #f8c95c;border-radius:10px;padding:0 12px;margin:0 6px;line-height:1.3;vertical-align:baseline}'
      + '.dictSlide.dictThay .dictRow.dictMo input.gap{display:none !important}'   /* VA-DICTTUDONG · đáp án tô sáng ngay chỗ trống */
      + '.dictSlide .dictDung.dictTam{background:#f8c95c !important;color:#3b2a05 !important;border-color:#f8c95c !important}.dictSlide .dictDung[disabled]{opacity:.45;cursor:default}'   /* VA-DICTDUNG */
      + '.dictSlide.dictMot:not(.dictThay) .vi,.dictSlide.dictMot:not(.dictThay) .dictGhi{display:none !important}'
      + '.dictSlide.dictNha .vi{display:none !important}'
      + '.dictSlide .dictEm b{font-size:1.45em}'
      + '@media (max-width:600px){.dictSlide .dictRow{font-size:18px !important;line-height:1.65}'
      + '.dictSlide .dictRow .dictDau{display:flex;flex:0 0 100%;width:100%;align-items:center;gap:8px;margin-bottom:6px}'
      + '.dictSlide .dictNghe{min-height:36px;padding:4px 14px}.dictSlide .dictEm{font-size:1.1rem !important}}';
    (D.head || D.documentElement).appendChild(st);
  }
  /* ==VA-DICTDUNG-28-11== ⏸ Tạm dừng / ▶ Tiếp tục — dừng đúng chỗ, chạy tiếp từ chỗ ấy */
  function veNutDung() {
    var bs = D.querySelectorAll('.dictDung');
    for (var i = 0; i < bs.length; i++) {
      var sl = bs[i].closest('.dictSlide'), chay = !!(dangSl && dangSl === sl);
      bs[i].textContent = TAM && chay ? '▶ Resume' : '⏸ Pause';
      bs[i].disabled = !chay; bs[i].classList.toggle('dictTam', !!(TAM && chay));
    }
  }
  function tamDung(sl) {
    if (!dangSl || dangSl !== sl) { veNutDung(); return; }
    var od = sl.querySelector('.dictDem');
    if (!TAM) {
      TAM = 1; tamLuc = Date.now();
      if (A) { try { A.pause(); } catch (e) {} }
      if (od) { tamChu = od.textContent; od.textContent = '⏸ ' + (tamChu || 'Paused'); }
      if (laThay() && W.__dictGui && !W.__dictGui.xong) gui(Object.assign({}, W.__dictGui, { dung: 1 }));
    } else {
      var d = Date.now() - tamLuc; TAM = 0;
      if (od && /^⏸ /.test(od.textContent)) od.textContent = tamChu;
      var g = W.__dictGui;
      if (laThay() && g && !g.xong) { var o2 = Object.assign({}, g); delete o2.dung; if (o2.t) o2.t += d; if (o2.tg) o2.tg += d; gui(o2); }
      if (A && tick) { try { var p = A.play(); if (p && p.then) p.then(null, function () {}); } catch (e) {} }   /* đang giữa lần phát → phát tiếp từ chỗ dừng */
    }
    veNutDung();
  }
  /* ==VA-DICTTUDONG-29-11== hết giờ → tự mở đáp án → tự sang câu kế (như game GIA) */
  /* ==VA-DICTROI-29-11== (phiên soi độc lập, VA-NOTEDICT-29-11): hết giờ thì demGio bỏ dangSl rồi mới hẹn tự mở đáp án / tự sang câu → thầy sang slide khác
     trong ~7 giây ấy thì bộ theo dõi đổi slide (chỉ nhìn dangSl) không dừng gì: deck vẫn phát câu sau, kêu tích, gửi câu mới cho máy em. Nay: CHO_SL giữ dấu
     slide có hẹn giờ tự động; theo dõi đổi slide nhìn cả CHO_SL; mỗi hẹn giờ kiểm «slide còn đang chiếu không» trước khi chạy. */
  var CHO_SL = null;
  function conChieu(sl) { return !!(sl && sl.classList.contains('on')); }
  function tuDong(sl, row, my) {
    CHO_SL = sl;
    henGio(function () {
      if (my !== phien) return;
      if (!conChieu(sl)) { var s0 = sl; dungHet(); veDung(s0); return; }   /* VA-DICTROI */
      if (!row.classList.contains('dictMo')) { var k = sl.querySelector('.dictBar .dictKey'); if (k) k.click(); }
      TUDO = { sl: sl, den: Date.now() + SANG_SAU };
      var cho = function () {
        if (my !== phien || !TUDO || TUDO.sl !== sl) return;
        if (!conChieu(sl)) { var s1 = sl; dungHet(); veDung(s1); return; }   /* VA-DICTROI */
        if (Date.now() < TUDO.den) { henGio(cho, 250); return; }
        TUDO = null; CHO_SL = null; var t = sl.querySelector('.dictBar .dictTiep'); if (t) t.click();
      };
      henGio(cho, 250);
    }, MO_SAU);
  }
  /* ==VA-WORDHUNT-29-11== chạm chữ trong bài đọc */
  function chuWh(w) { return String(w.textContent || '').replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''); }
  D.addEventListener('click', function (e) {
    if (laThay()) return;
    var r = e.target && e.target.closest ? e.target.closest('.dictSlide .dictRow') : null;
    if (r && laNha() && laTim(r.closest('.dictSlide'))) { var s0 = r.closest('.dictSlide'); [].forEach.call(s0.querySelectorAll('.dictRow.timChon'), function (x) { x.classList.remove('timChon'); }); r.classList.add('timChon'); return; }
    var w = e.target && e.target.closest ? e.target.closest('.dictSlide .wh') : null; if (!w) return;
    var sl = w.closest('.dictSlide'); if (!laTim(sl)) return;
    e.preventDefault();
    var row = laNha() ? sl.querySelector('.dictRow.timChon') : sl.querySelector('.dictRow.dictDang');
    var bao = sl.querySelector('.whBao');
    if (!row) { if (bao) bao.textContent = laNha() ? '👆 Chạm một dòng yêu cầu trước, rồi chạm chữ trong bài.' : '⏳ Chờ thầy mở câu…'; return; }
    if (!laNha() && (!conGio(row) || daGui(row))) return;   /* trên lớp: chỉ trong giờ, mỗi câu một lần */
    var ex = w.closest('.whDoan'); if (ex && ex.getAttribute('data-qn') && ex.getAttribute('data-qn') !== row.getAttribute('data-qn')) return;   /* VA-WHGON · chỉ đoạn của câu đang chơi */
    var g = row.querySelector('input.gap'); if (!g) return;
    if (!laNha()) { var oS = curSong ? JSON.parse(curSong) : null, goc = (oS && oS.tg && Math.abs(Date.now() - oS.tg) < 10000) ? oS.tg : nhanLuc;   /* VA-WHGON · giây từ lúc câu mở (cùng gốc với đồng hồ em thấy) */
      if (LAM_LUC && LAM_LUC.q === row.getAttribute('data-qn')) goc = LAM_LUC.t;   /* ==VA-WHSOI1-29-11== Gemini E1: đo từ lúc câu HIỆN trên máy em (miễn lệch giờ máy) */
      WHMS[row.getAttribute('data-qn')] = Math.max(0, Math.round(Date.now() - goc)); row.setAttribute('data-ms', WHMS[row.getAttribute('data-qn')]); }
    g.value = chuWh(w);
    [].forEach.call(sl.querySelectorAll('.wh.whChon'), function (x) { if (x._qn === row.getAttribute('data-qn')) x.classList.remove('whChon'); });
    w.classList.add('whChon'); w._qn = row.getAttribute('data-qn'); row._whChon = w;
    if (bao) bao.textContent = laNha() ? '✋ Em chọn: ' + g.value : '✋ Đã chọn: ' + g.value + ' (⚡ ' + (WHMS[row.getAttribute('data-qn')] / 1000).toFixed(1).replace('.', ',') + 's) — chờ hết giờ';   /* VA-WHSOI1 · Gemini F3 */
    if (!laNha()) guiCau(row, false);
    else { var rsN = [].slice.call(sl.querySelectorAll('.dictRow')), iN = rsN.indexOf(row);   /* VA-WHGON · ở nhà: chạm xong tự sang từ kế */
      if (iN >= 0 && iN < rsN.length - 1) setTimeout(function () { if (!row.classList.contains('timChon')) return; row.classList.remove('timChon'); rsN[iN + 1].classList.add('timChon'); if (bao) bao.textContent = ''; whVe(); }, 900); }
  }, true);
  /* ==VA-WHGON-29-11== thầy 29/11: «một lần hiện 1 từ · chưa bấm bắt đầu thì ẩn từ cần tìm · bỏ ô gõ · đoạn văn ngắn, dễ đọc nhất · nhanh nhất điểm cao hơn,
     xếp hạng tính điểm giống game Nối từ». Mỗi dòng yêu cầu có đoạn trích riêng .whDoan[data-qn] (va_wordhunt_gon.py). Chỉ dòng + đoạn của câu ĐANG chơi hiện;
     chưa bắt đầu → cả hai ẩn, thay bằng .whCho; hết vòng (deck dictXong) → hiện lại 5 dòng để chữa. Ở nhà: một dòng một lần (‹ n/5 ›), chạm xong tự sang từ kế.
     Máy em ghi số mili-giây từ lúc câu mở tới lúc chạm (WHMS) và gắn «ms» vào câu ấy trong lượt nộp (bocFetch) → deck xếp hạng: đúng nhiều câu hơn trên, bằng
     thì tổng giây ít hơn; điểm = thang Nối từ (hạng 1 = 10, bớt 1 mỗi hạng, sàn 5) → «🏆 Add round points» chụp ảnh điểm (W.__whThiDua, tinh() đọc). */
  var WHMS = {}, LAM_LUC = null;
  function cssWh() {
    if (D.getElementById('whGonCss') || !(D.head || D.documentElement)) return;
    var st = D.createElement('style'); st.id = 'whGonCss';
    var T = '.dictSlide[data-dict-kieu="tim"]';
    st.textContent = T + ' input.gap,' + T + ' .dictGui,' + T + ' .dictNghe,' + T + ' .dictPhuLai{display:none !important}'
      + T + ':not(.dictMot):not(.dictXong):not(.dictNha) .dictRow{display:none !important}'
      + T + '.dictNha .dictRow:not(.timChon){display:none !important}'
      + T + ' .whDoan{display:none !important}' + T + ' .whDoan.whHien{display:block !important}'
      + T + ' .whCho{display:none;margin:14px 0;padding:18px;border-radius:14px;border:2px dashed rgba(248,201,92,.6);color:#fbe7b0;font-size:22px;font-weight:800;text-align:center}'
      + T + ' .whCho.on{display:block}'
      + T + ' .dictRow{font-size:24px;line-height:1.35;padding:10px 16px}' + T + ' .gapkey{margin-left:10px}'
      /* đoạn văn dễ đọc: giấy sáng, chữ đậm màu, dòng thưa, bề ngang vừa mắt (~60 ký tự) — chữ to vừa, không nhảy cỡ theo khuôn p của slide */
      + T + ' .whDoan{margin:12px auto 0 !important;max-width:36em;max-height:none !important;overflow:visible !important;padding:16px 20px !important;border-radius:16px !important;'
      + 'background:#fbf6e9 !important;color:#1f2a30 !important;box-shadow:0 2px 10px rgba(0,0,0,.25);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important;'
      + 'font-size:21px !important;line-height:1.8 !important;letter-spacing:.01em;word-spacing:.06em;text-align:left}'
      + T + ' .whDoan p{margin:0 !important;font:inherit !important;color:inherit !important;max-width:none !important}'
      + T + ' .wh{display:inline-block;padding:0 3px;margin:0 -1px;border-radius:6px;color:#1f2a30}'
      + T + ' .wh.whChon{background:#5ab4f0;color:#04213a}' + T + ' .wh.whDung{background:#ffc93c;color:#1a1a1a;box-shadow:0 0 0 2px #e0a800}' + T + ' .wh.whChon.whSai{background:#ff8f7d;color:#2a0600}'
      + T + '.dictThay .whDoan{font-size:34px !important;line-height:1.75 !important;max-width:30em}' + T + '.dictThay .dictRow.dictDang{font-size:40px}'
      + T + ' .whNha{display:none}' + T + '.dictNha .whNha{display:flex;gap:10px;align-items:center;justify-content:center;margin:8px 0;font-size:18px;font-weight:800;color:#cfe9e4}'
      + T + ' .whNha button{font:inherit;padding:6px 16px;border-radius:999px;border:1px solid rgba(207,233,228,.5);background:transparent;color:inherit;cursor:pointer}' + T + ' .whNha button[disabled]{opacity:.3}'
      + T + ' .dkNhanh{display:block;font-size:19px;color:#ffe08a;margin-top:6px}'
      + '.dictSlide .dictBar .whCongNut{font:inherit;font-size:20px;font-weight:800;padding:6px 18px;margin-left:6px;border-radius:999px;border:2px solid #f8c95c;background:rgba(248,201,92,.16);color:#fbe7b0;cursor:pointer}.dictSlide .dictBar .whCongNut[disabled]{opacity:.45}'
      /* ==VA-WHCODINH-29-11== thầy 29/11 (ảnh deck câu 26 + ảnh điện thoại): «đưa phần này ra khỏi ô từ nhé. cố định từ cần tìm lại.»
         · deck: đang chơi chỉ còn MỘT dòng (4 dòng kia ẩn, như máy em); ô 📥/✅/⚡ ra khỏi dòng → dải .whKqO ngay dưới dòng, trên đoạn văn.
         · máy em: section.slide overflow:hidden nên sticky không bám → giữ dòng yêu cầu đứng yên bằng cách cho ĐOẠN VĂN tự cuộn bên trong
           (max-height theo chiều cao màn), ẩn tiêu đề/nhãn khi đang chơi, chữ 17px (Gemini soi 29/11 đề xuất 17px · dòng 1,65). */
      + T + '.dictMot .dictRow:not(.dictDang){display:none !important}' + T + ' .dictRow .dictKq{display:none !important}'
      + T + ' .whKqO{display:none}' + T + '.dictThay .whKqO.on{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 18px;margin:8px 0 0;padding:8px 16px;border-radius:12px;'
      + 'border:2px solid rgba(143,201,193,.55);background:rgba(13,47,39,.85);font-size:24px;line-height:1.35;color:#cfe9e4}'
      + T + ' .whKqO br{display:none}' + T + ' .whKqO .dkTen,' + T + ' .whKqO .dkNhanh{display:inline;margin:0;font-size:22px}' + T + ' .whKqO .dkSo{font-size:1.15em}'
      + T + '.dictMot:not(.dictThay) h2,' + T + '.dictMot:not(.dictThay) .kick,' + T + '.dictMot:not(.dictThay) .zflag,' + T + '.dictNha h2,' + T + '.dictNha .kick{display:none !important}'
      + T + ':not(.dictThay) .whDoan.whHien{max-height:calc(var(--visH, 100svh) - var(--navh, 64px) - 250px);min-height:180px;overflow-y:auto !important;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}'
      + T + ':not(.dictThay) .dictRow{font-size:19px !important;padding:8px 12px !important}' + T + ':not(.dictThay) .whBao{font-size:16px;margin:4px 0 0}'
      + '@media (max-width:600px){' + T + ' .whDoan{font-size:17px !important;line-height:1.65 !important;padding:10px 12px !important}' + T + ' .dictRow{font-size:18px !important}}';
    (D.head || D.documentElement).appendChild(st);
  }
  function whVe() {
    var ds = D.querySelectorAll('.dictSlide[data-dict-kieu="tim"]'); if (!ds.length) return;
    cssWh();
    for (var i = 0; i < ds.length; i++) {
      var sl = ds[i], rs = sl.querySelectorAll('.dictRow'), q = null, nha = laNha();
      if (nha) {
        if (!sl.querySelector('.dictRow.timChon') && rs.length) rs[0].classList.add('timChon');
        var c = sl.querySelector('.dictRow.timChon'); q = c && c.getAttribute('data-qn');
        var nv = sl.querySelector('.whNha');
        if (!nv) { nv = D.createElement('div'); nv.className = 'whNha'; nv.innerHTML = '<button type="button" data-wh="-1">‹</button><span></span><button type="button" data-wh="1">›</button>';
          var gr = sl.querySelector('.grid'); if (gr && gr.parentNode) gr.parentNode.insertBefore(nv, gr); }
        var k = [].indexOf.call(rs, c), lb = nv.querySelector('span'), tx = 'Từ ' + (k + 1) + '/' + rs.length;
        if (lb.textContent !== tx) lb.textContent = tx;
        nv.querySelector('[data-wh="-1"]').disabled = k <= 0; nv.querySelector('[data-wh="1"]').disabled = k >= rs.length - 1;
      } else if (sl.classList.contains('dictMot')) { var dg = sl.querySelector('.dictRow.dictDang'); q = dg && dg.getAttribute('data-qn'); }
      var ex = sl.querySelectorAll('.whDoan');
      for (var j = 0; j < ex.length; j++) ex[j].classList.toggle('whHien', !!q && ex[j].getAttribute('data-qn') === q);
      var ch = sl.querySelector('.whCho'), choOn = !q && !nha && !sl.classList.contains('dictXong');
      if (ch) { var tc = laThay() ? 'Tap ▶ Start — the word to find appears here' : '⏳ Chờ thầy bắt đầu — từ cần tìm sẽ hiện ở đây'; if (ch.textContent !== tc) ch.textContent = tc; ch.classList.toggle('on', choOn); }
    }
  }
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.whNha [data-wh]') : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var sl = b.closest('.dictSlide'), rs = [].slice.call(sl.querySelectorAll('.dictRow')), c = sl.querySelector('.dictRow.timChon'), k = rs.indexOf(c) + (+b.getAttribute('data-wh'));
    if (k < 0 || k >= rs.length) return;
    if (c) c.classList.remove('timChon'); rs[k].classList.add('timChon'); var bo = sl.querySelector('.whBao'); if (bo) bo.textContent = ''; whVe();
  }, true);
  function toTim() {   /* câu đã mở đáp án → mọi chỗ có từ ấy trong bài sáng vàng · chữ em chạm sai đỏ */
    var ds = D.querySelectorAll('.dictSlide[data-dict-kieu="tim"]');
    for (var i = 0; i < ds.length; i++) {
      var sl = ds[i], mo = {}, chon = {}; if (!laThay() && !sl.classList.contains('on')) continue;   /* ==VA-WHNHE-24-12== slide đang đóng thì khỏi quét */
      [].forEach.call(sl.querySelectorAll('.dictRow'), function (r) {
        var a = String((r.querySelector('input.gap') || {}).getAttribute && r.querySelector('input.gap').getAttribute('data-a') || '').split('|')[0].toLowerCase();
        var hien = r.classList.contains('dictMo') && (!sl.classList.contains('dictMot') || r.classList.contains('dictDang'));
        if (hien && a) { mo[a] = 1; if (r._whChon) chon[r.getAttribute('data-qn')] = { w: r._whChon, a: a }; }
      });
      var dangQ = sl.classList.contains('dictMot') && sl.querySelector('.dictRow.dictDang') ? sl.querySelector('.dictRow.dictDang').getAttribute('data-qn') : null;
      var sai = []; Object.keys(chon).forEach(function (q) { var c = chon[q]; if (chuWh(c.w).toLowerCase() !== c.a) sai.push(c.w); });   /* VA-WHNHE: chỉ ghi chữ nào thật sự đổi */
      function dat(w, lop, co) { if (w.classList.contains(lop) !== co) w.classList.toggle(lop, co); }
      [].forEach.call(sl.querySelectorAll('.wh'), function (w) { dat(w, 'whDung', !!mo[chuWh(w).toLowerCase()]); dat(w, 'whSai', sai.indexOf(w) >= 0); if (dangQ && w._qn && w._qn !== dangQ) dat(w, 'whChon', false); });
    }
  }
  setInterval(function () { try { toTim(); } catch (e) {} try { whVe(); } catch (e2) {} }, 400);
  if (D.readyState !== 'loading') setTimeout(function () { try { whVe(); } catch (e) {} }, 0); else D.addEventListener('DOMContentLoaded', function () { try { whVe(); } catch (e) {} });
  /* ==VA-DICTCHINH-28-11== MỘT nút chính theo bước — bấm hộ nút cũ đã ẩn */
  function buocChinh(sl) {
    var r = rows(sl), n = r.length, i0 = sl._dictI || 0, mot = sl.classList.contains('dictMot'), row = sl.querySelector('.dictRow.dictDang');
    if (TUDO && TUDO.sl === sl) return ['⏸ Stop auto-next · ' + Math.max(0, Math.ceil((TUDO.den - Date.now()) / 1000)), 'dictTuDung', 'dcChay'];   /* VA-DICTTUDONG */
    if (dangSl && dangSl === sl) return TAM ? ['▶ Resume', 'dictDung', 'dcTam'] : ['⏸ Pause', 'dictDung', 'dcChay'];
    if (mot && row && !row.classList.contains('dictMo')) return ['🔑 Show answer · question ' + i0, 'dictKey', 'dcKey'];
    if (mot && row) return i0 < n ? ['▶ Go to question ' + (i0 + 1) + '/' + n, 'dictTiep', 'dcDi'] : ['📋 See round results', 'dictTiep', 'dcDi'];
    if (i0 >= n && n) return ['🏁 End of round', '', 'dcXong'];
    return [(i0 > 0 ? '▶ Go to question ' + (i0 + 1) : '▶ Start question 1') + '/' + n, 'dictTiep', 'dcDi'];   /* ==VA-X2S16-31-12== ② nhãn nói đúng câu sẽ mở */
  }
  function veChinh(sl) {
    var bar = sl.querySelector('.dictBar'); if (!bar) return;
    var c = bar.querySelector('.dictChinh');
    if (!c) {
      c = D.createElement('button'); c.type = 'button'; c.className = 'dictChinh'; bar.insertBefore(c, bar.firstChild);
      var p0 = D.createElement('button'); p0.type = 'button'; p0.className = 'dictPhu dictPhuTiep'; p0.textContent = '⏭ Next question'; bar.appendChild(p0);   /* VA-DICTBOQUA */
      var p1 = D.createElement('button'); p1.type = 'button'; p1.className = 'dictPhu dictPhuLai'; p1.textContent = '🔁 Replay';
      var p2 = D.createElement('button'); p2.type = 'button'; p2.className = 'dictPhu dictPhuVong'; p2.textContent = '↺ Restart round';
      bar.appendChild(p1); bar.appendChild(p2);
    }
    var b = buocChinh(sl);
    if (c.textContent !== b[0]) c.textContent = b[0];
    c.setAttribute('data-lam', b[1]); c.disabled = !b[1]; c.className = 'dictChinh ' + b[2];
    var row = sl.querySelector('.dictRow.dictDang'), pl = bar.querySelector('.dictPhuLai');
    if (pl) pl.disabled = !(sl.classList.contains('dictMot') && row && !(dangSl && dangSl === sl));
    var pt = bar.querySelector('.dictPhuTiep');   /* VA-DICTBOQUA */
    if (pt) { var nT = rows(sl).length, iT = sl._dictI || 0, chuT = iT < nT ? '⏭ Next question' : '⏭ See results';
      if (pt.textContent !== chuT) pt.textContent = chuT; pt.disabled = !(sl.classList.contains('dictMot') && row); }
  }
  function veChinhHet() { if (!laThay()) return; var ds = D.querySelectorAll('.dictSlide'); for (var i = 0; i < ds.length; i++) veChinh(ds[i]); }
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.dictChinh,.dictPhu') : null; if (!t || !laThay()) return;
    var sl = t.closest('.dictSlide'); if (!sl) return;
    e.preventDefault(); e.stopPropagation();
    var lam = '';
    if (t.classList.contains('dictChinh')) lam = t.getAttribute('data-lam') || '';
    if (lam === 'dictTuDung') { TUDO = null; veChinh(sl); return; }   /* VA-DICTTUDONG · đứng lại để chữa */
    else if (t.classList.contains('dictPhuLai')) lam = 'dictLaiCau';
    else if (t.classList.contains('dictPhuTiep')) { if (t.disabled) return; TUDO = null; lam = 'dictTiep'; }   /* VA-DICTBOQUA · sang ngay */
    else if (t.classList.contains('dictPhuVong')) {
      if (!t._hoi) { t._hoi = 1; t.textContent = '↺ Tap again to restart'; setTimeout(function () { t._hoi = 0; t.textContent = '↺ Restart round'; }, 3000); return; }
      t._hoi = 0; t.textContent = '↺ Restart round'; lam = 'dictLai';
    }
    var o = lam && sl.querySelector('.dictBar .' + lam); if (o) o.click();
    veChinh(sl);
  }, true);
  setInterval(veChinhHet, 300);
  function gan() {
    var ds = D.querySelectorAll('.dictSlide'), i;
    if (ds.length) cssChung();
    for (i = 0; i < ds.length; i++) {
      if (laThay()) { var bar = ds[i].querySelector('.dictBar'), tp = bar && bar.querySelector('.dictTiep');
        if (tp && !bar.querySelector('.dictDung')) { var bd = D.createElement('button'); bd.type = 'button'; bd.className = 'dictDung'; bd.textContent = '⏸ Pause'; bd.disabled = true; tp.parentNode.insertBefore(bd, tp.nextSibling); } }   /* VA-DICTDUNG */
      if (laThay()) { ds[i].classList.add('dictThay'); veChinh(ds[i]); }
      if (laNha()) ds[i].classList.add('dictNha');
      theoDoi(ds[i]);
    }
    return ds.length;
  }
  function au(sl) {
    if (A && A._sl === sl) return A;
    if (A) { try { A.pause(); } catch (e) {} }
    var ns = [sl.getAttribute('data-dict-src'), sl.getAttribute('data-dict-r2')].filter(Boolean), k = 0, x;
    x = A = new Audio(); x._sl = sl; x.preload = 'auto';
    x.addEventListener('error', function () {
      if (++k < ns.length) { x.src = ns[k]; if (x._doiNguon) x._doiNguon(); }
      else if (x._hong) x._hong();
    });
    x.src = ns[0] || '';
    return x;
  }
  function henGio(f, ms) { var h = setTimeout(f, ms); hen.push(h); return h; }
  function dungHet() {              /* huỷ SẠCH phiên đang chạy: callback nào của phiên cũ cũng tự bỏ vì phien đã đổi */
    phien++;
    if (tick) { clearInterval(tick); tick = null; }
    if (dem) { clearInterval(dem); dem = null; }
    while (hen.length) clearTimeout(hen.pop());
    if (A && cho) { try { A.removeEventListener('loadedmetadata', cho); } catch (e) {} }
    cho = null;
    if (A) { try { A.pause(); } catch (e) {} A._doiNguon = A._hong = null; }
    try { boTu(dangSl); } catch (eB) {}   /* VA-DICTTU · dừng/đổi câu → bỏ tô chữ */
    try { if (dangSl) [].forEach.call(dangSl.querySelectorAll('.dictRow.docLo'), function (x) { x.classList.remove('docLo'); }); } catch (eD) {}   /* VA-FLASHDOC */
    dangSl = null;
    TAM = 0; TUDO = null; CHO_SL = null; veNutDung();   /* VA-DICTDUNG · VA-DICTTUDONG: dừng/đổi slide/câu mới là bỏ lượt tự chuyển */
  }
  function baoLoi(sl) {
    var o = sl && sl.querySelector('.dictDem'); if (!o) return;
    o.textContent = LOI; o.classList.add('het', 'loi');
    if (laThay() && W.__dictGui) gui(Object.assign({}, W.__dictGui, { ph: 'loi' }));
  }
  function gui(o) {                 /* VA-DICTSONG · deck đăng trạng thái lên dòng chiếu (đi ngay, không chờ nhịp 25 giây) */
    W.__dictGui = o || null;
    try { if (W.__gvDangNgay) W.__gvDangNgay(); } catch (e) {}
  }
  /* ==VA-DICTTU-29-11== tô sáng từng chữ theo tiếng */
  function tuCua(row) {
    if (row._tu) return row._tu;
    var ds = [], bo = { dictDau: 1, gapkey: 1, dictKq: 1, dictPH: 1, dictGui: 1, dictGuiTT: 1 };
    var di = function (nut) {
      [].slice.call(nut.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var phan = c.nodeValue.split(/(\s+)/), f = D.createDocumentFragment();
          phan.forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w) || !/[A-Za-z0-9]/.test(w)) { f.appendChild(D.createTextNode(w)); return; }
            var sp = D.createElement('span'); sp.className = 'dw'; sp.textContent = w; f.appendChild(sp); ds.push({ el: sp });
          });
          c.parentNode.replaceChild(f, c);
        } else if (c.nodeType === 1) {
          var cl = (c.className && String(c.className).split(/\s+/)) || [];
          if (cl.some(function (k) { return bo[k]; })) return;
          if (c.tagName === 'INPUT') { var m = parseInt(c.getAttribute('data-max'), 10) || 1; for (var i = 0; i < m; i++) ds.push({ el: c, o: 1 }); return; }
          if (c.tagName === 'BUTTON') return;
          di(c);
        }
      });
    };
    di(row);
    var a = parseFloat(row.getAttribute('data-dt-a')), b = parseFloat(row.getAttribute('data-dt-b'));
    var tu = String(row.getAttribute('data-tu') || '').split(',').filter(Boolean).map(function (x) { var p = x.split(':'); return [parseFloat(p[0]), parseFloat(p[1])]; });
    if (tu.length === ds.length) ds.forEach(function (d, i) { d.w0 = tu[i][0]; d.w1 = tu[i][1]; });
    else {   /* chưa có căn âm → chia đều theo số chữ cái (bỏ 0,15 s đầu, 0,3 s cuối là khoảng đệm) */
      var a2 = a + 0.15, b2 = Math.max(a2 + 0.5, b - 0.3), dai = ds.map(function (d) { return d.o ? 6 : Math.max(2, (d.el.textContent || '').replace(/[^A-Za-z0-9]/g, '').length); });
      var tong = dai.reduce(function (x, y) { return x + y; }, 0) || 1, t = a2;
      ds.forEach(function (d, i) { d.w0 = t; t += (b2 - a2) * dai[i] / tong; d.w1 = t; });
    }
    row._tu = ds; return ds;
  }
  function toTu(row, t) {
    var ds = tuCua(row);
    for (var i = 0; i < ds.length; i++) {
      var d = ds[i], da = t >= d.w0, dang = da && t < d.w1 + 0.05;
      if (d.o) { var gk = d.el.nextElementSibling; if (gk && gk.classList.contains('gapkey')) gk.classList.toggle('dwDang', dang); d.el.classList.toggle('gapDang', dang); if (!dang && da) d.el.classList.add('gapDa'); if (!da) d.el.classList.remove('gapDa'); continue; }
      d.el.classList.toggle('dwDa', da); d.el.classList.toggle('dwDang', dang);
    }
  }
  function boTu(sl) {
    if (!sl) return;
    [].forEach.call(sl.querySelectorAll('.dw.dwDa,.dw.dwDang,input.gap.gapDang,input.gap.gapDa'), function (e) { e.classList.remove('dwDa', 'dwDang', 'gapDang', 'gapDa'); });
  }
  /* ==VA-FLASHDOC-29-11== */
  function laDoc(sl) { return !!(sl && sl.getAttribute('data-dict-kieu') === 'doc'); }
  function giayDoc(sl) { var g = parseFloat(sl && sl.getAttribute('data-doc-giay')); return g >= 1 && g <= 15 ? g : 4; }
  function flash(sl, row, xong) {
    dungHet();
    var my = phien, F = giayDoc(sl), goc = Date.now(), tre = 0;
    dangSl = sl; veNutDung(); row.classList.add('docLo');
    tick = setInterval(function () {
      if (my !== phien) return;
      if (TAM) { tre += 40; return; }
      var e = (Date.now() - goc - tre) / 1000;
      try { toTu(row, Math.min(e, F - 0.01)); } catch (eT) {}
      if (e >= F) {
        clearInterval(tick); tick = null; row.classList.remove('docLo'); boTu(sl);
        if (xong) xong(); else { dangSl = null; veNutDung(); }
      }
    }, 40);
  }
  function laTim(sl) { return !!(sl && sl.getAttribute('data-dict-kieu') === 'tim'); }   /* VA-WORDHUNT */
  /* ==VA-DICTCHAM-28-12== thầy 28/12: lần phát 2 chậm 0,8 (giữ cao độ) và hiện chữ cái đầu «c…». Chỉ A2, chỉ slide có tiếng. */
  function laCham(sl) { return !!sl && !laTim(sl) && !laDoc(sl) && /^(A[12]|B1)/.test((D.body && D.body.getAttribute('data-lesson')) || ''); }
  function goiChu(sl, row, co) {
    if (!row || !laCham(sl)) return;
    if (!D.getElementById('dictGoiCss')) {
      var st = D.createElement('style'); st.id = 'dictGoiCss';
      st.textContent = '.dictSlide .dictGoi{display:none;white-space:nowrap}.dictSlide .dictGoi.coGoi{display:inline}'
        + '.dictSlide .dictGoi::after{content:attr(data-goi);color:#FFD166;font-weight:800;margin-left:.35em}.dictSlide .dictMo .dictGoi{display:none !important}';
      (D.head || D.documentElement).appendChild(st);
    }
    [].forEach.call(row.querySelectorAll('input.gap[data-a]'), function (o) {
      var da = String(o.getAttribute('data-a') || '').split('|')[0].trim();
      if (!/^[a-z]/i.test(da)) return;                       /* đáp án là số: không gợi */
      /* chữ nằm ở ::after của một thẻ rỗng cạnh ô: không đụng placeholder (nút 💡 của thầy tự gỡ), không lọt vào chữ chạy theo tiếng */
      var s = o.nextElementSibling;
      if (!s || !s.classList.contains('dictGoi')) {
        if (!co) return;
        s = D.createElement('span'); s.className = 'dictGoi'; s.setAttribute('style', 'white-space:nowrap');   /* có style: trang em ẩn mọi span rỗng không style */
         o.parentNode.insertBefore(s, o.nextSibling);
        s.setAttribute('data-goi', '(' + da.split(/\s+/).map(function (w) { return w.charAt(0) + '…'; }).join(' ') + ')');
      }
      if (s.classList.contains('coGoi') !== co) s.classList.toggle('coGoi', co);
    });
  }
  function lanCham(sl, row, x, n, lan) {
    var ch = laCham(sl) && lan > 1 && n >= 2;
    try { x.preservesPitch = true; x.playbackRate = ch ? 0.8 : 1; } catch (e) {}
    if (lan > 1) goiChu(sl, row, ch);
    var g = W.__dictGui;                                     /* máy em trên lớp: báo đang phát lần 2 */
    if (ch && row && laThay() && g && g.ph === 'phat' && String(g.q) === row.getAttribute('data-qn')) gui(Object.assign({}, g, { lan: 2 }));
  }
  function chayCau(sl, row, lan, xong) { if (laTim(sl)) { if (xong) xong(); return; } if (laDoc(sl)) { flash(sl, row, xong); return; } var m = moi(row); phat(sl, m.a, m.b, lan, xong); }
  function phat(sl, a, b, lan, xong) {
    dungHet();
    var my = phien, x = au(sl), n = 0, daChay = false;
    dangSl = sl; veNutDung();
    var rowTu = null, rs0 = sl.querySelectorAll('.dictRow');   /* VA-DICTTU · dòng câu đang phát (theo giây đầu) */
    for (var q = 0; q < rs0.length; q++) if (Math.abs(parseFloat(rs0[q].getAttribute('data-dt-a')) - a) < 0.01) rowTu = rs0[q];
    function con() { return my === phien; }
    function hong() { if (!con()) return; dungHet(); baoLoi(sl); }
    function choSan(sau) {          /* đợi metadata, có giới hạn — không đợi mãi */
      if (x.readyState >= 1) { sau(); return; }
      cho = function () { try { x.removeEventListener('loadedmetadata', cho); } catch (e) {} cho = null; if (con()) sau(); };
      x.addEventListener('loadedmetadata', cho);
      henGio(function () { if (con() && cho) hong(); }, CHO);
    }
    function mot() {
      if (!con()) return;
      if (TAM) { henGio(mot, 250); return; }   /* VA-DICTDUNG · đang dừng giữa 2 lần phát → chờ */
      n++; daChay = true; lanCham(sl, rowTu, x, n, lan);   /* VA-DICTCHAM-28-12 */
      try { x.currentTime = a; } catch (e) {}
      var p; try { p = x.play(); } catch (e) { hong(); return; }
      if (p && p.then) p.then(null, function () { hong(); });
      var luc = 0, cu = -1;
      if (tick) clearInterval(tick);
      tick = setInterval(function () {
        if (!con()) return;
        if (TAM) { luc = 0; return; }             /* VA-DICTDUNG · tiếng đang dừng: không tính là «đứng yên», không kết thúc */
        if (rowTu) try { toTu(rowTu, x.currentTime); } catch (eT) {}   /* VA-DICTTU */
        if (x.currentTime >= b || x.ended) {
          clearInterval(tick); tick = null; try { x.pause(); } catch (e) {}
          if (n < lan) henGio(mot, NGHI); else if (xong) xong(); else { dangSl = null; veNutDung(); }   /* VA-DICTCHINH · phát lại xong → hết việc đang chạy */
          return;
        }
        if (x.currentTime !== cu) { cu = x.currentTime; luc = 0; }
        else if ((luc += 40) >= CHO) hong();            /* tiếng đứng yên quá 8 giây */
      }, 40);
    }
    x._hong = hong;
    x._doiNguon = function () {     /* nguồn 1 hỏng → nguồn 2: phát lại lần đang dở từ đầu câu */
      if (!con()) return;
      if (tick) { clearInterval(tick); tick = null; }
      if (daChay) n = Math.max(0, n - 1);
      choSan(mot);
    };
    choSan(mot);
  }
  /* ==VA-DICTTICH-29-11== thầy 29/11: «thêm tiếng vào đồng hồ đếm giây cho các phần game A2 tương tự bài GIA» — chép đúng VA-CHIATICK-22-11 của deck GIA:
     mỗi giây một tiếng «tích» (sóng vuông 900 Hz, 0,07 s); 3 giây cuối cao hơn + to hơn (1400 Hz). Chỉ máy THẦY kêu (thầy chia sẻ tiếng Zoom); tạm dừng thì im. */
  var acT = null;
  function tich(c) {
    if (!laThay()) return;
    W.__dictTich = (W.__dictTich || 0) + 1;   /* đếm cho bài kiểm (trước khi dò AudioContext) */
    try {
      var AC = W.AudioContext || W.webkitAudioContext; if (!AC) return;
      acT = acT || new AC(); if (acT.state === 'suspended') acT.resume();
      var o = acT.createOscillator(), gn = acT.createGain(), t = acT.currentTime, cuoi = c <= 3;
      o.type = 'square'; o.frequency.value = cuoi ? 1400 : 900; o.connect(gn); gn.connect(acT.destination);
      gn.gain.setValueAtTime(cuoi ? 0.18 : 0.09, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.07); o.start(t); o.stop(t + 0.08);
    } catch (e) {}
  }
  function caLopXong(sl) {
    if (!laThay()) return false;
    var row = sl.querySelector('.dictRow.dictDang'); if (!row) return false;
    var r = soCau(row.getAttribute('data-qn')); if (r.loi || !r.gui) return false;
    var mau = r.em;
    try { var td = W.__noiDiem && W.__noiDiem.tinhDoi && W.__noiDiem.tinhDoi(); if (td && !td.loi && td.coMat && td.mau) mau = Math.min(r.em, (+td.mau.L || 0) + (+td.mau.D || 0)); } catch (e) {}
    return r.gui >= mau;
  }
  function demGio(sl, hetGio, tong) {
    var o = sl.querySelector('.dictDem'), con = tong || GIAY, my = phien; if (!o) return;   /* VA-DICTGIA ① · 15 hoặc 20 */
    o.textContent = '⏱ ' + con; o.classList.remove('het', 'loi'); tich(con);   /* VA-DICTTICH */
    if (dem) clearInterval(dem);
    dem = setInterval(function () {
      if (my !== phien) { clearInterval(dem); dem = null; return; }
      if (TAM) return;                            /* VA-DICTDUNG */
      if (caLopXong(sl)) con = 1;    /* ==VA-WHSOI2-29-11== thầy chốt: cả lớp (em có mặt) đã gửi → tự hết giờ, mở đáp án ngay — Word Hunt VÀ Dictation (thầy: «phần nào hay áp dụng được cho cả dictation thì áp dụng luôn») */
      con--;
      if (con <= 0) { clearInterval(dem); dem = null; o.textContent = '⏰ Time’s up'; o.classList.add('het'); dangSl = null; veNutDung(); if (hetGio) hetGio(); return; }   /* VA-DICTDUNG · hết giờ → không còn gì để dừng */
      o.textContent = '⏱ ' + con; tich(con);   /* VA-DICTTICH */
    }, 1000);
  }
  /* D2 · đổi slide: slide đang phát mất class «on» → dừng (deck show() và trang hien() đều bật/tắt «on») */
  function theoDoi(sl) {
    if (sl._dictTheo || typeof MutationObserver === 'undefined') return;
    sl._dictTheo = 1;
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var cu = ' ' + (ms[i].oldValue || '') + ' ';
          if (cu.indexOf(' on ') >= 0 && !sl.classList.contains('on') && (dangSl === sl || CHO_SL === sl || (TUDO && TUDO.sl === sl))) { dungHet(); veDung(sl); return; }   /* VA-DICTROI: cả lúc đang chờ tự mở/tự sang */
        }
      }).observe(sl, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
    } catch (e) {}
  }
  function veDung(sl) { var o = sl && sl.querySelector('.dictDem'); if (o && !/Hết giờ|Chưa phát/.test(o.textContent)) o.textContent = ''; }
  D.addEventListener('slidedoi', function () { var s = dangSl || CHO_SL || (TUDO && TUDO.sl); if (s && !s.classList.contains('on')) { dungHet(); veDung(s); } });   /* VA-DICTROI */
  function rows(sl) { return sl.querySelectorAll('.dictRow'); }
  function veSo(sl) {              /* VA-DICTGEM · đang chơi thì nói ĐÚNG câu lớp đang làm; hết câu 5 thì nút ▶ = «📋 Show all 5 questions» */
    var r = rows(sl), i = sl._dictI || 0, o = sl.querySelector('.dictSo'), b = sl.querySelector('.dictTiep'), mot = sl.classList.contains('dictMot');
    if (o) o.textContent = (i >= r.length && !mot) ? 'Round done · ' + r.length + '/' + r.length : (mot && i > 0) ? 'Playing: ' + i + '/' + r.length : 'Next: ' + (i + 1) + '/' + r.length;
    if (b) b.textContent = i >= r.length ? '📋 Show all ' + r.length + ' questions' : '▶ Play next';
  }
  function moi(r) { return { a: parseFloat(r.getAttribute('data-dt-a')), b: parseFloat(r.getAttribute('data-dt-b')) }; }
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.dictTiep,.dictNghe,.dictKey,.dictLai,.dictLaiCau,.dictDung') : null;
    if (!t) return;
    var sl = t.closest('.dictSlide'); if (!sl) return;
    e.preventDefault(); gan();
    var r = rows(sl), i, row, m, od;
    if (t.classList.contains('dictDung')) { tamDung(sl); return; }   /* VA-DICTDUNG */
    if (t.classList.contains('dictNghe')) {
      if (sl.classList.contains('dictKhoaNghe') && !laThay() && !laNha()) return;   /* VA-DICTGIA ② · thầy đang đếm/phát → nút khoá */
      row = t.closest('.dictRow'); m = moi(row); od = sl.querySelector('.dictDem'); if (od && /Chưa phát/.test(od.textContent)) { od.textContent = ''; od.classList.remove('het', 'loi'); }
      chayCau(sl, row, LAN, null); return;   /* VA-FLASHDOC · bài đọc: xem lại câu N giây */
    }
    if (t.classList.contains('dictLai')) { dungHet(); sl._dictI = 0; sl.classList.remove('dictMot'); for (i = 0; i < r.length; i++) r[i].classList.remove('dictDang', 'dictMo'); var o0 = sl.querySelector('.dictDem'); if (o0) { o0.textContent = ''; o0.classList.remove('het', 'loi'); } veSo(sl); if (laThay()) gui(null); return; }
    if (t.classList.contains('dictKey')) {
      row = sl.querySelector('.dictRow.dictDang'); if (!row) return; row.classList.toggle('dictMo');
      if (laThay() && W.__dictGui && W.__dictGui.q === row.getAttribute('data-qn')) gui(Object.assign({}, W.__dictGui, { xem: row.classList.contains('dictMo') ? 1 : 0 }));
      return;
    }
    if (t.classList.contains('dictLaiCau')) {
      row = sl.querySelector('.dictRow.dictDang'); if (!row) return; m = moi(row);
      od = sl.querySelector('.dictDem'); if (od && /Chưa phát/.test(od.textContent)) { od.textContent = '🎧 ×1'; od.classList.remove('het', 'loi'); }
      chayCau(sl, row, 1, null); return;
    }
    /* .dictTiep · câu kế tiếp: tô câu → phát 2 lần → đếm 15 giây. Bấm lại trong 600 ms = bấm đúp → bỏ (không nhảy 2 câu, không 2 lượt) */
    if (chanT) return; chanT = setTimeout(function () { chanT = null; }, CHAN);
    i = sl._dictI || 0;
    if (i >= r.length) {            /* VA-DICTSONG · hết vòng: bấm ▶ lần nữa = hiện lại cả 5 câu để chữa (máy em cũng hiện) */
      dungHet(); boTu(sl); sl.classList.remove('dictMot'); veSo(sl);
      for (var x0 = 0; x0 < r.length; x0++) r[x0].classList.remove('dictDang');   /* VA-DICTZOOM ⑤ bỏ viền câu cuối */
      var od0 = sl.querySelector('.dictDem'); if (od0) { od0.textContent = ''; od0.classList.remove('het', 'loi'); }
      if (laThay()) gui({ q: null, xong: 1, tong: r.length, k: Date.now().toString(36) });
      return;
    }
    boTu(sl);   /* VA-DICTTU */
    for (var j = 0; j < r.length; j++) r[j].classList.remove('dictDang');
    row = r[i]; row.classList.add('dictDang'); sl._dictI = i + 1;
    sl.classList.add('dictMot');    /* VA-DICTSONG · mỗi lượt MỘT câu: 4 câu kia ẩn */
    veSo(sl);                       /* VA-DICTGEM · sau dictMot → «Đang chơi: n/5» */
    try { row.scrollIntoView({ block: 'nearest' }); } catch (e2) {}
    m = moi(row);
    /* VA-DICTSONG · ⏳ 3·2·1 rồi tự phát 2 lần → ⏱ 15. Mọi hẹn giờ thuộc phiên hiện tại: đổi slide / ↺ / ▶ khác là huỷ sạch. */
    dungHet(); dangSl = sl; veNutDung();
    var my = phien, con3 = DEM3, gocDang = { q: row.getAttribute('data-qn'), n: i + 1, tong: r.length, k: Date.now().toString(36), g: giayCua(row) };   /* VA-DICTGIA ① g = 15|20 */
    var ve3 = function () { if (od) { od.textContent = '⏳ ' + con3; od.classList.remove('het', 'loi'); } };
    od = sl.querySelector('.dictDem'); ve3();
    if (laThay()) gui(Object.assign({}, gocDang, { ph: 'dem', t: Date.now() }));
    var buoc = function () {
      if (my !== phien) return;
      if (TAM) { henGio(buoc, 250); return; }   /* VA-DICTDUNG */
      con3--;
      if (con3 > 0) { ve3(); henGio(buoc, 1000); return; }
      if (od) od.textContent = '🎧 ×' + LAN;
      if (laThay()) gui(Object.assign({}, gocDang, { ph: 'phat', t: Date.now() }));
      chayCau(sl, row, LAN, function () {
        if (laThay()) gui(Object.assign({}, gocDang, { ph: 'lam', tg: Date.now() }));
        demGio(sl, function () { if (laThay()) gui(Object.assign({}, gocDang, { ph: 'het', tg: (W.__dictGui && W.__dictGui.tg) || 0 })); if (laThay()) tuDong(sl, row, phien); }, gocDang.g);   /* phat() đã dungHet() (phien++) → lấy phiên HIỆN TẠI */
      });
    };
    henGio(buoc, 1000);
  }, true);
  var lan = 0, h = setInterval(function () { lan++; if (gan() || lan > 30) clearInterval(h); }, 1000);
  if (D.readyState !== 'loading') gan(); else D.addEventListener('DOMContentLoaded', gan);
  /* ── VA-DICTSONG · MÁY EM TRÊN LỚP: theo trạng thái thầy đăng trên dòng chiếu ───────────────────────────────────────────── */
  function cssSong() {
    if (D.getElementById('dictSongCss')) return;
    var st = D.createElement('style'); st.id = 'dictSongCss';
    st.textContent = '.dictSlide.dictMot .dictRow:not(.dictDang){display:none !important}'
      + '.dictSlide.dictMot .dictNghe{display:inline-block !important}'
      /* ==VA-DICTNGHE-28-11== thầy 28/11 (ảnh điện thoại): «vẫn chưa thấy nút play» — em ở chế độ «tự đi» / thầy chưa mở câu thì nút ▶ ×2 bị ẩn. Thầy chốt: «Học trò cũng có thể bấm nghe trên điện thoại nếu muốn» → luôn hiện. */
      + '.dictSlide .dictNghe{display:inline-block !important}'
      + '.dictSlide .dictEm{font-size:1.25rem;font-weight:800;color:#f8c95c;margin:.375rem 0;min-height:1.3em;line-height:1.35}'
      + '.dictSlide .dictEm.het{color:#ff9b8a}.dictSlide.dictThay .dictEm,.dictSlide.dictNha .dictEm{display:none}'
      /* VA-DICTGIA ② nút nghe khoá khi thầy đang đếm/phát · ③ nút Gửi + chữ trạng thái gửi của từng câu */
      + '.dictSlide.dictKhoaNghe .dictNghe{opacity:.35 !important;filter:grayscale(1);pointer-events:none;cursor:not-allowed}'
      + '.dictSlide .dictGui{margin-left:8px;padding:4px 16px;min-height:38px;border-radius:10px;border:0;background:#f8c95c;color:#1b1b1b;font:inherit;font-size:.8em;font-weight:800;cursor:pointer;vertical-align:middle}'
      + '.dictSlide .dictGui[disabled]{opacity:.6;cursor:default}'
      + '.dictSlide .dictGuiTT{margin-left:8px;font-size:.68em;font-weight:700;color:#9fe3b0}'
      + '.dictSlide .dictRow[data-dict-gui="loi"] .dictGuiTT{color:#ff9b8a}'
      + '.dictSlide:not(.dictMot) .dictGui,.dictSlide.dictThay .dictGui,.dictSlide.dictNha .dictGui,.dictSlide.dictThay .dictGuiTT,.dictSlide.dictNha .dictGuiTT{display:none !important}';
    (D.head || D.documentElement).appendChild(st);
  }
  /* ── VA-DICTGIA ③ · NỘP KIỂU GIA: mỗi câu gửi một lần, qua CHÍNH nút 📤 của trang ─────────────────────────────────────────── */
  var hang = [], dangGui = null;
  function coChu(row) { var g = row.querySelectorAll('input.gap'); for (var i = 0; i < g.length; i++) if ((g[i].value || '').trim()) return true; return false; }
  function nutGui(row) {
    var b = row.querySelector('.dictGui'); if (b) return b;
    b = D.createElement('button'); b.type = 'button'; b.className = 'dictGui'; b.textContent = 'Send';
    var t = D.createElement('span'); t.className = 'dictGuiTT'; t.setAttribute('aria-live', 'polite');
    row.appendChild(b); row.appendChild(t);
    return b;
  }
  /* ==VA-DICTKEO-07-12== thầy 07/12 (ảnh điện thoại): lượt mới ô gõ tự focus → bàn phím bật lên, câu bị cuộn chui dưới thanh tiếng cố định
     ở đầu trang (chỉ còn thấy ô gõ + «Send»). Đo vùng cố định ở đỉnh màn bằng elementsFromPoint rồi kéo hàng câu xuống ngay dưới nó,
     tính cả bàn phím (visualViewport). Không có vùng cố định / hàng đã nằm gọn trong màn → không làm gì. */
  function keoDuoiThanh(row) {
    try {
      if (!row || !row.getBoundingClientRect) return;
      var x = Math.round((W.innerWidth || 360) / 2), tren = 0, y;
      for (y = 2; y < (W.innerHeight || 600) * 0.6; y += 8) {
        var es = D.elementsFromPoint ? D.elementsFromPoint(x, y) : [], co = false;
        for (var k = 0; k < es.length && !co; k++) { for (var e = es[k]; e && e !== D.body && e.nodeType === 1; e = e.parentElement) {
          var ps = W.getComputedStyle(e).position; if (ps === 'fixed' || ps === 'sticky') { co = true; break; } } }
        if (co) tren = y; else break;
      }
      var vv = W.visualViewport, cao = vv ? vv.height + (vv.offsetTop || 0) : (W.innerHeight || 600), r = row.getBoundingClientRect(), d = 0;
      if (r.top < tren + 6) d = r.top - tren - 6;
      else if (r.bottom > cao - 6) d = Math.min(r.bottom - cao + 6, r.top - tren - 6);
      if (Math.abs(d) < 4) return;
      for (var p = row.parentElement; p && p !== D.body; p = p.parentElement) {
        var oy = W.getComputedStyle(p).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight + 4) { p.scrollTop += d; return; }
      }
      W.scrollBy(0, d);
    } catch (e9) {}
  }
  function ttGui(row, kieu, chu) {
    if (kieu) row.setAttribute('data-dict-gui', kieu); else row.removeAttribute('data-dict-gui');
    var b = nutGui(row), t = row.querySelector('.dictGuiTT');
    b.textContent = kieu === 'ok' ? '✓ Sent' : (kieu === 'dang' || kieu === 'cho') ? '⏳ Sending…' : kieu === 'loi' ? '↻ Send again' : 'Send';
    b.disabled = kieu === 'ok' || kieu === 'dang' || kieu === 'cho';
    if (t) t.textContent = kieu === 'ok' ? '' : (chu || '');   /* ==VA-DICTSENT1-07-12== thầy 07/12 «2 chữ sent hơi bị lặp»: nút đã ghi «✓ Sent» — dòng trạng thái bên cạnh để trống */
  }
  function daGui(row) { var k = row && row.getAttribute('data-dict-gui'); return k === 'ok' || k === 'dang' || k === 'cho'; }
  function tatToast() {             /* toast «🔁 Còn N câu chưa đúng … luyện lại» (nút 📤) và «✓ Đã nộp. Bấm vào 🔍 …» (VA-MACHCC, 1,2 giây sau cú bấm) — giữa game thì vô nghĩa; câu đã có «✓ Đã gửi» riêng */
    var t = D.getElementById('toast');
    if (t && (t.__luyen || /^✓ Đã nộp/.test(t.textContent || ''))) { t.classList.remove('on'); t.__luyen = 0; }
  }
  function bocFetch() {             /* chỉ NGHE lời đáp của POST bài nộp — không đổi gì của lượt gửi */
    var f0 = W.fetch; if (typeof f0 !== 'function' || f0.__dictGia) return;
    var g = function (input, init) {
      try {   /* ==VA-WHGON-29-11== gắn «ms» (mili-giây em chạm) vào câu Word Hunt trong lượt nộp — chỉ câu có trong WHMS, phần còn lại giữ nguyên từng ký tự */
        var u0 = typeof input === 'string' ? input : (input && input.url) || '';
        if (init && typeof init.body === 'string' && Object.keys(WHMS).length && /\/rest\/v1\/submissions(\?|$)/.test(u0) && String(init.method || '').toUpperCase() === 'POST' && /"items":/.test(init.body)) {
          var bo = JSON.parse(init.body), doi = 0;
          if (bo && bo.items && bo.items.forEach) bo.items.forEach(function (it) { if (it && WHMS[String(it.q)] != null) { it.ms = WHMS[String(it.q)]; doi = 1; } });
          if (doi) init = Object.assign({}, init, { body: JSON.stringify(bo) });
        }
      } catch (e0) {}
      var p = f0.call(this, input, init);
      try {
        var my = dangGui, url = typeof input === 'string' ? input : (input && input.url) || '', b = String((init && init.body) || '');
        if (my && !my.xong && init && /\/rest\/v1\/submissions(\?|$)/.test(url) && String(init.method || '').toUpperCase() === 'POST'
            && !/"lesson":"(BOARD|GAME)-/.test(b) && !/"q":"(here|poll)"/.test(b) && p && p.then) {
          p.then(function (r) { ketQua(my, !!(r && r.ok)); }, function () { ketQua(my, false); });
        }
      } catch (e) {}
      return p;
    };
    for (var k in f0) { try { if (f0.hasOwnProperty(k)) g[k] = f0[k]; } catch (e) {} }
    g.__dictGia = 1; W.fetch = g;
  }
  function conGio(row) {            /* câu này còn trong giờ làm không (theo trạng thái thầy đang đăng) */
    var o = curSong ? JSON.parse(curSong) : null;
    return !!(o && !o.xem && o.ph === 'lam' && String(o.q) === row.getAttribute('data-qn') && conLai(o.tg, giayO(o)) > 0);
  }
  function guiCau(row, tuDong) {
    if (!row || laThay() || laNha() || daGui(row)) return false;
    if (!coChu(row)) { if (!tuDong) ttGui(row, row.getAttribute('data-dict-gui') || '', 'Gõ từ còn thiếu trước đã.'); return false; }
    var id = null; try { id = W.localStorage.getItem('stu:id'); } catch (e) {}
    if (!id) { ttGui(row, 'loi', '⚠ Chưa vào lớp nên chưa gửi được.'); return false; }
    /* ==VA-DICTGIO-01-12== BỎ chặn theo đồng hồ lớp: game có đồng hồ RIÊNG từng câu. 01/12 (A2-26092, A2LSC3L4) đồng hồ của một phần TRƯỚC đã hết
       (dòng chiếu gio.het:1 nhắc mãi) → __hetGioLop = true → cả lớp chơi Dictation mà KHÔNG câu nào gửi đi, deck báo «Chưa có bài gửi». */
    khoaO(row, 1);                  /* mỗi câu một lần: gửi rồi thì ô khoá */
    ttGui(row, 'cho', '⏳ Sending…');
    hang.push(row); chay();
    return true;
  }
  function chay() {
    if (dangGui || !hang.length) return;
    var row = hang.shift(), sl = row.closest('.dictSlide');
    var nut = D.querySelector('#cSend.scSend') || D.querySelector('.scSend');
    if (!sl || !nut) { ttGui(row, 'loi', laTim(row.closest('.dictSlide')) ? '⚠ Chưa gửi được, có mạng máy tự gửi lại.' : '⚠ Chưa gửi được — bấm ↻ Send again.');   /* ==VA-X2S16-31-12== ⑥ */ setTimeout(chay, 0); return; }
    if (!sl.classList.contains('on')) {   /* VA-NOPMOTSLIDE lọc theo slide ĐANG MỞ — đứng slide khác thì câu này rơi khỏi lượt gửi */
      ttGui(row, 'loi', '⚠ Mở lại slide Dictation rồi bấm ↻ Send again.'); setTimeout(chay, 0); return;
    }
    bocFetch();
    ttGui(row, 'dang', '⏳ Sending…');
    var my = dangGui = { row: row, sl: sl, xong: 0 };
    my.hen = setTimeout(function () { ketQua(my, false); }, HAN_GUI);   /* nút 📤 không gửi gì (bị chặn) → báo lỗi, không treo */
    /* ==VA-DICTGIO-01-12== bộ nộp của trang cũng chặn khi __hetGioLop → tạm thả cờ ĐÚNG lúc bấm (đồng bộ), rồi trả lại như cũ */
    var giuGio = W.__hetGioLop; W.__hetGioLop = false;
    try { nut.click(); } catch (e) { ketQua(my, false); } finally { W.__hetGioLop = giuGio; }
    setTimeout(tatToast, 1300); setTimeout(tatToast, 1800);   /* toast VA-MACHCC bật 1,2 giây sau cú bấm, dù gửi được hay không */
  }
  function ketQua(my, ok) {
    if (my.xong) return; my.xong = 1; clearTimeout(my.hen); if (dangGui === my) dangGui = null;
    var row = my.row, i, rs;
    if (ok) {
      ttGui(row, 'ok', '✓ Sent');
      /* lượt này mang cả các câu đã khoá trước đó của slide → câu lỡ báo lỗi mà đã khoá + có chữ cũng coi như đã tới máy chủ */
      rs = my.sl.querySelectorAll('.dictRow[data-dict-gui="loi"]');
      for (i = 0; i < rs.length; i++) { var g0 = rs[i].querySelector('input.gap'); if (g0 && g0.readOnly && coChu(rs[i])) ttGui(rs[i], 'ok', '✓ Sent'); }
      tatToast(); setTimeout(tatToast, 0); setTimeout(tatToast, 400); setTimeout(tatToast, 1200);
    } else {
      ttGui(row, 'loi', laTim(row.closest('.dictSlide')) ? '⚠ Chưa gửi được, có mạng máy tự gửi lại.' : '⚠ Chưa gửi được — bấm ↻ Send again.');   /* ==VA-X2S16-31-12== ⑥ Word Hunt không có nút Send again; máy tự gửi lại khi có mạng */
      if (conGio(row)) khoaO(row, 0);       /* còn giờ thì cho sửa rồi gửi lại (như GIA trả chữ về ô) */
    }
    setTimeout(chay, 0);
  }
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || laThay() || laNha()) return;
    var g = e.target; if (!g || !g.matches || !g.matches('.dictSlide input.gap')) return;
    var sl = g.closest('.dictSlide'), row = g.closest('.dictRow');
    if (!sl || !sl.classList.contains('dictMot') || !row || !row.classList.contains('dictDang')) return;
    e.preventDefault(); e.stopPropagation();
    guiCau(row, false);
  }, true);
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.dictGui') : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    guiCau(b.closest('.dictRow'), false);
  }, true);
  var curSong = '', demEm = null, nhanLuc = 0;
  function emO(sl) {
    var o = sl.querySelector('.dictEm'); if (o) return o;
    o = D.createElement('div'); o.className = 'dictEm'; o.setAttribute('aria-live', 'polite');
    var g = sl.querySelector('.dictGhi') || sl.querySelector('.dictBar') || sl.querySelector('h2');
    if (g && g.parentNode) g.parentNode.insertBefore(o, g.nextSibling); else sl.appendChild(o);
    return o;
  }
  function conLai(moc, tong) {      /* giờ máy thầy có thể lệch máy em: lệch quá 10 giây thì đếm từ lúc máy em NHẬN tin (như GIA dùng thayLuc) */
    var goc = (moc && Math.abs(Date.now() - moc) < 10000) ? moc : nhanLuc;
    return Math.max(0, Math.ceil(tong - (Date.now() - goc) / 1000));
  }
  function khoaO(row, k) { var g = row && row.querySelectorAll('input.gap'); for (var i = 0; g && i < g.length; i++) g[i].readOnly = !!k; }
  /* ==VA-DICTKQ2-28-11== ① máy em tự so đáp án (data-a, luật norm() của trang) khi thầy mở 🔑 / hết vòng */
  function chuanDA(t) { return String(t || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); }
  function phanHoi(row, bat) {
    if (!row) return;
    var o = row.querySelector('.dictPH');
    if (!bat) { if (o) o.parentNode.removeChild(o); return; }
    var gs = row.querySelectorAll('input.gap[data-a]'); if (!gs.length) return;
    var dung = true, co = false, da = [];
    for (var i = 0; i < gs.length; i++) {
      var ks = String(gs[i].getAttribute('data-a') || '').split('|'), v = gs[i].value || '';
      da.push(ks[0]); if (v.trim()) co = true;
      if (ks.map(chuanDA).indexOf(chuanDA(v)) < 0) dung = false;
    }
    if (!o) { o = D.createElement('div'); o.className = 'dictPH'; o.setAttribute('aria-live', 'polite'); row.appendChild(o); }
    var h = dung ? '✓ Đúng rồi!' : (co ? '✗ Chưa đúng — Đáp án: ' : 'Đáp án: ') + '<b>' + esc(da.join(' · ')) + '</b>';
    o.className = 'dictPH ' + (dung ? 'dphOk' : 'dphSai');
    if (o.innerHTML !== h) o.innerHTML = h;
  }
  function cssPH() {
    if (D.getElementById('dictPHCss') || !(D.head || D.documentElement)) return;
    var st = D.createElement('style'); st.id = 'dictPHCss';
    /* ==VA-DICTPHSANG-29-11== thầy 29/11 (ảnh điện thoại): «cho phần đáp án này sáng hơn xíu — tương phản đang hơi kém» → chữ sáng trên nền tối */
    st.textContent = '.dictPH{clear:both;margin:8px 0 2px;padding:7px 14px;border-radius:12px;font-size:17px;line-height:1.4;font-weight:800}'
      + '.dictPH.dphOk{background:rgba(52,199,89,.22);color:#b9f6c8;border:2px solid #5fd987}'
      + '.dictPH.dphSai{background:rgba(255,99,82,.20);color:#ffd0c8;border:2px solid #ff8a7a}'
      + '.dictPH b{font-weight:900;color:#fff3c4;background:rgba(248,201,92,.25);padding:0 8px;border-radius:6px}';
    (D.head || D.documentElement).appendChild(st);
  }
  function choDict(o) {
    if (laThay() || laNha()) return;
    var s = o ? JSON.stringify(o) : '';
    if (s === curSong) return;
    var cu = curSong ? JSON.parse(curSong) : null; curSong = s; nhanLuc = Date.now();
    if (o && o.ph === 'lam' && !o.xem && (!LAM_LUC || LAM_LUC.q !== o.q || LAM_LUC.k !== o.k)) LAM_LUC = { q: String(o.q), k: o.k, t: nhanLuc };   /* VA-WHSOI1 · lúc câu mở trên máy em */
    if (o && o.dung && LAM_LUC && !LAM_LUC.dung) LAM_LUC.dung = nhanLuc;   /* thầy tạm dừng: giờ dừng không tính */
    if (o && !o.dung && LAM_LUC && LAM_LUC.dung) { LAM_LUC.t += nhanLuc - LAM_LUC.dung; LAM_LUC.dung = 0; }
    cssSong(); cssPH();
    if (demEm) { clearInterval(demEm); demEm = null; }
    var ds = D.querySelectorAll('.dictSlide'), i;
    var hangCu = function (q) { return q ? D.querySelector('.dictSlide .dictRow[data-qn="' + String(q).replace(/[^0-9A-Za-z._-]/g, '') + '"]') : null; };
    var khoaNghe = function (s, k) { s.classList.toggle('dictKhoaNghe', !!k); var nb = s.querySelectorAll('.dictNghe'); for (var x = 0; x < nb.length; x++) nb[x].disabled = !!k; };   /* VA-DICTGIA ② */
    for (i = 0; i < ds.length; i++) khoaNghe(ds[i], 0);
    if (cu && cu.q && (!o || o.xong || cu.q !== o.q || cu.k !== o.k)) guiCau(hangCu(cu.q), true);   /* VA-DICTGIA ③ · thầy sang câu khác / dừng → tự gửi câu cũ (nếu có chữ, chưa gửi) */
    if (!o) { for (i = 0; i < ds.length; i++) { ds[i].classList.remove('dictMot'); var e0 = ds[i].querySelector('.dictEm'); if (e0) e0.textContent = ''; } return; }
    if (o.xong) {
      /* VA-DICTGEM · D: xong vòng → khoá CẢ 5 ô của vòng ấy (em vào muộn không gõ bù lúc thầy chữa); chữ đã gõ vẫn nộp được */
      var slX = null, rq = cu && cu.q ? hangCu(cu.q) : null;
      if (rq) slX = rq.closest('.dictSlide'); else for (i = 0; i < ds.length; i++) if (ds[i].classList.contains('dictMot')) slX = ds[i];
      if (slX) { var rx = slX.querySelectorAll('.dictRow'); for (i = 0; i < rx.length; i++) { guiCau(rx[i], true); khoaO(rx[i], 1); phanHoi(rx[i], 1); } }   /* VA-DICTKQ2 ① hết vòng → mọi câu tự báo đúng/sai */   /* VA-DICTGIA ③ câu nào còn chữ chưa gửi → gửi nốt */
      for (i = 0; i < ds.length; i++) { ds[i].classList.remove('dictMot'); var e1 = ds[i].querySelector('.dictEm'); if (e1) { e1.textContent = '🏁 Xong vòng — xem đáp án trên màn thầy.'; e1.classList.remove('het'); } }
      return;
    }
    var row = hangCu(o.q);
    if (!row) return;
    var sl = row.closest('.dictSlide'), rs = sl.querySelectorAll('.dictRow');
    for (i = 0; i < ds.length; i++) if (ds[i] !== sl) ds[i].classList.remove('dictMot');
    sl.classList.add('dictMot');
    for (i = 0; i < rs.length; i++) rs[i].classList.toggle('dictDang', rs[i] === row);
    row.classList.toggle('dictMo', !!o.xem);
    if (laDoc(sl)) row.classList.toggle('docLo', o.ph === 'phat' && !o.xem && !o.dung);   /* VA-FLASHDOC · máy em hiện đủ câu khi thầy đang chiếu câu */
    var moiCau = !cu || cu.q !== o.q || cu.k !== o.k;
    if (moiCau) { var bCu = sl.querySelector('.whBao'); if (bCu) bCu.textContent = ''; }   /* ==VA-X2S16-31-12== ① lời báo của câu trước không ở lại câu mới */
    if (moiCau && dangSl && dangSl === sl) dungHet();          /* câu mới: tiếng em đang tự nghe của câu cũ dừng */
    /* VA-DICTGIA ③ · lượt MỚI của câu này (k khác — thầy ↺ chơi lại) → câu được gửi lại từ đầu */
    if (String(o.k || '') && row.getAttribute('data-dict-k') !== String(o.k)) {
      row.setAttribute('data-dict-k', String(o.k));
      if (row.getAttribute('data-dict-gui') !== 'dang' && row.getAttribute('data-dict-gui') !== 'cho') { ttGui(row, '', ''); khoaO(row, 0); }
    }
    nutGui(row);
    khoaNghe(sl, !o.xem && (o.ph === 'dem' || o.ph === 'phat'));   /* VA-DICTGIA ② */
    khoaO(row, o.xem || o.ph === 'het' || daGui(row));
    goiChu(sl, row, !o.xem && (+o.lan >= 2 || o.ph === 'lam' || o.ph === 'het'));   /* VA-DICTCHAM-28-12 */
    if (o.xem || o.ph === 'het') guiCau(row, true);             /* VA-DICTGIA ③ hết giờ / thầy mở đáp án → tự gửi chữ đã gõ */
    phanHoi(row, !!o.xem);                                      /* VA-DICTKQ2 ① chỉ SAU 🔑 — hết giờ mà chưa 🔑 thì chưa lộ */
    var e = emO(sl), dau = 'Lượt ' + (parseInt(o.n, 10) || '?') + '/' + (parseInt(o.tong, 10) || rs.length) + ' · ';   /* số ép kiểu — dòng chiếu là dữ liệu ngoài, chữ đi innerHTML */   /* VA-DICTGEM · «Lượt» — tránh đụng số huy hiệu câu (22–26) */
    var dat = function (h) { if (e.innerHTML !== h) e.innerHTML = h; };
    e.classList.toggle('het', o.ph === 'het' || o.ph === 'loi' || !!o.xem);
    var ve = function () {
      if (o.dung && !o.xem) { dat(dau + '⏸ Thầy tạm dừng — chờ chút nhé'); return true; }   /* VA-DICTDUNG · máy em: không đếm khi thầy dừng */
      if (o.xem) { dat(dau + '🔑 Đáp án đã mở — xem dưới câu'); return true; }
      if (o.ph === 'dem' && laTim(sl)) { var c4 = conLai(o.t, DEM3); dat(dau + '⏳ <b>' + Math.max(1, c4) + '</b>… chuẩn bị tìm từ!'); return c4 <= 0; }   /* ==VA-WHSOI1-29-11== Gemini F1: game đọc không «nghe» */
      if (o.ph === 'dem') { var c3 = conLai(o.t, DEM3); dat(c3 > 0 ? dau + '⏳ <b>' + c3 + '</b>… chuẩn bị nghe' : dau + '🎧 Đang nghe thầy phát (2 lần)'); return c3 <= 0; }
      if (o.ph === 'phat') { dat(dau + (laDoc(sl) ? '⚡ Đọc thật nhanh câu này — sắp ẩn 1 từ!' : '🎧 Đang nghe thầy phát (2 lần)')); return true; }
      if (o.ph === 'lam' && laTim(sl)) { var cT = conLai(o.tg, giayO(o)); if (cT <= 0) { khoaO(row, 1); e.classList.add('het'); dat(dau + '⏰ Time’s up'); return true; } dat(dau + '⏱ <b>' + cT + '</b>s — CHẠM từ đúng 👇'); return false; }   /* VA-WHSOI1 · Gemini F2: gọn một dòng trên 390px */   /* VA-WORDHUNT */
      if (o.ph === 'lam') { var c = conLai(o.tg, giayO(o)); if (c <= 0) { khoaO(row, 1); e.classList.add('het'); dat(dau + '⏰ Time’s up'); guiCau(row, true); return true; } dat(dau + '⏱ <b>' + c + '</b> giây — gõ rồi bấm Enter hoặc «Send»'); return false; }   /* VA-DICTGIA ①③ */
      if (o.ph === 'het') { dat(dau + '⏰ Time’s up'); return true; }
      if (o.ph === 'loi') { dat(dau + 'Máy thầy chưa phát được — bấm ▶ ×2'); return true; }
      return true;
    };
    if (!ve()) demEm = setInterval(function () { if (ve()) { clearInterval(demEm); demEm = null; } }, 250);
    if (moiCau && o.ph === 'dem') { var g = row.querySelector('input.gap'); try { if (g && !g.readOnly) g.focus({ preventScroll: true }); } catch (e3) {} }
    if (moiCau && o.ph === 'dem') { setTimeout(function () { keoDuoiThanh(row); }, 380); setTimeout(function () { keoDuoiThanh(row); }, 900); }   /* ==VA-DICTKEO-07-12== */
  }
  /* ── ==VA-DICTKQ-28-11== KẾT QUẢ TỪNG CÂU trên deck thầy (khuôn GIA VA-CNSONG) ─────────────────────────────────────────────────
     Thầy 28/11 (ảnh deck LS Ch5 L2 slide 24): «hiện kết quả đúng sai cho từng câu thay vì nguyên phần nhé. Làm tương tự như bài GIA hiện tại».
     GIA (deck GIA 02, khối VA-CNSONG) mỗi từ: «📥 N bạn đã nộp · ✅ M bạn đúng» cạnh đồng hồ; hết lượt: «🦁 X% đúng — 🐬 Y% đúng (tính trên
     số từ đã nộp)» + bảng xếp hạng 🥇🥈🥉 + nút cộng điểm đội. Ở đây:
     · ô .dictKq bên PHẢI câu đang chơi (chỗ trống thầy chỉ): 📥 đã gửi/quân số · ✅ đúng · 🦁 đúng/quân số · 🐬 đúng/quân số; thầy bấm 🔑
       thì thêm tên các em đúng. Hết vòng («📋 Show all 5 questions») mỗi câu một chip gọn «✅ 4/9 · 🦁 2 · 🐬 2» + khối .dictTong dưới 5 câu:
       % đúng hai đội + bảng xếp hạng d/5, và 5 đáp án mở luôn để chữa.
     · nguồn số = CHÍNH cửa W.__nopGop() (dòng bài nộp mà dải 4 bậc và 🏆 đang dùng) — không mở đường mạng thứ hai. Câu = data-qn của câu;
       «đã gửi» = có ô không trống (ok khác null); «đúng» = MỌI ô của câu ok:true (câu 2 từ phải đúng cả 2). Em chưa xếp đội / hồ sơ máy
       đứng ngoài, như dải 4 bậc.
     · đứng ở slide dictation thì vẽ lại mỗi giây và gọi lamMoi() mỗi 3 giây (nhịp sẵn có 8 giây quá chậm cho câu 15 giây; GIA hỏi 1,5 giây).
     · dải 4 bậc (VA-DAIPHAN): W.__dictDai → «🔎 Xem theo đội / 📊 % đúng» nói về CÂU đang chơi; W.__dictCongBo → slide dictation coi là
       «đã công bố» khi mọi câu đã mở 🔑 (hết vòng là mở cả 5) — cổng VA-CHOTPHAN3 vốn chỉ nhìn chế độ 🔑 chung của deck nên ⬆ khoá mãi.
       Bảng bài nộp (chip 🧾): W.__dictDong → mỗi em một dải «22✓ 23✗ 24·». Điểm đội KHÔNG đổi công thức: mỗi câu đúng cộng như nhau,
       thầy bấm ⬆ Cập nhật điểm ở dải khi xong vòng (vai «🏆 Cộng điểm đội lượt N» của GIA); dải nhắc «chưa cộng điểm» giữ nguyên. */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kqEm(dong, q) {          /* 0 chưa gửi · 1 sai · 2 đúng */
    var n = 0, co = 0, dung = 0, it = (dong && dong.items) || [];
    for (var i = 0; i < it.length; i++) {
      var x = it[i]; if (!x || String(x.q) !== String(q)) continue;
      n++; if (x.ok === null || x.ok === undefined) continue;
      co++; if (x.ok === true || x.ok === 'true') dung++;
    }
    return !co ? 0 : (dung === n ? 2 : 1);
  }
  /* ==VA-WHGON-29-11== Word Hunt: giây em chạm (item.ms) · xếp hạng vòng · ảnh chụp điểm khi thầy bấm 🏆 */
  function msEm(dong, q) {          /* mili-giây của câu q nếu em ĐÚNG và có ms hợp lệ, không thì null */
    var it = (dong && dong.items) || [];
    for (var i = 0; i < it.length; i++) { var x = it[i]; if (!x || String(x.q) !== String(q)) continue; if (!(x.ok === true || x.ok === 'true')) return null; var m = +x.ms; return (m >= 0 && m <= 60000) ? m : null; }
    return null;
  }
  function giayChu(ms) { return (Math.round(ms / 100) / 10).toFixed(1).replace('.', ','); }
  function hangTim(sl, ng) {        /* [{ten,t,id,d,ms,h,diem}] — đúng nhiều hơn trên; bằng thì tổng giây (0,1 s) ít hơn; cùng cả hai = cùng hạng */
    ng = ng || nguon(); if (ng.loi) return null;
    var qs = [].map.call(rows(sl), function (r) { return r.getAttribute('data-qn'); }), giay = (giayChon() + 5) * 1000, ds = [];
    ng.em.forEach(function (x) {
      var d = 0, ms = 0;
      qs.forEach(function (q) { if (kqEm(x.dong, q) === 2) { d++; var m = msEm(x.dong, q); ms += (m == null ? giay : m); } });
      if (d) ds.push({ ten: x.ten, t: x.t, id: x.id, d: d, ms: Math.round(ms / 100) * 100 });
    });
    ds.sort(function (a, b) { return b.d - a.d || a.ms - b.ms || String(a.ten).localeCompare(String(b.ten)); });
    ds.forEach(function (x, i) { x.h = (i && ds[i - 1].d === x.d && ds[i - 1].ms === x.ms) ? ds[i - 1].h : i + 1; x.diem = Math.max(5, 10 - (x.h - 1)); });
    return ds;
  }
  function nhanhNhat(q, ng) {       /* 3 bạn đúng nhanh nhất của một câu */
    ng = ng || nguon(); if (ng.loi) return [];
    var ds = [];
    ng.em.forEach(function (x) { var m = msEm(x.dong, q); if (m != null) ds.push({ ten: x.ten, t: x.t, ms: m }); });
    return ds.sort(function (a, b) { return a.ms - b.ms; }).slice(0, 3);
  }
  function khoaWh(p) { try { if (W.__noiDiem && W.__noiDiem.khoaBuoi) return W.__noiDiem.khoaBuoi('tq:whCong:' + p + ':'); } catch (e) {} var n = new Date(); return 'tq:whCong:' + p + ':' + n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate(); }
  function docWh(p) { try { var o = JSON.parse(W.localStorage.getItem(khoaWh(p)) || 'null'); return (o && o.diem) ? o : null; } catch (e) { return null; } }
  function chupWh(sl) {
    var p = phanSl(sl), ds = hangTim(sl); if (!p || !ds) return false;
    var d = {}; ds.forEach(function (x) { if (x.id) d[String(x.id)] = x.diem; });
    try { W.localStorage.setItem(khoaWh(p), JSON.stringify({ luc: Date.now(), diem: d })); } catch (e) { return false; }
    return true;
  }
  W.__whThiDua = {   /* tinh() của deck cộng diem(id) vào điểm đội (chia quân số), chỉ khi thầy đã bấm 🏆 ở ít nhất một vòng */
    co: function () { var ds = D.querySelectorAll('.dictSlide[data-dict-kieu="tim"]'); for (var i = 0; i < ds.length; i++) if (docWh(phanSl(ds[i]))) return true; return false; },
    diem: function (id) { var t = 0, ds = D.querySelectorAll('.dictSlide[data-dict-kieu="tim"]'); for (var i = 0; i < ds.length; i++) { var o = docWh(phanSl(ds[i])); if (o) t += +o.diem[String(id)] || 0; } return t; }
  };
  function nguon() {
    var g = W.__nopGop && W.__nopGop();
    if (!g) return { loi: 'deck thiếu cửa bài nộp' };
    if (!g.coLop) return { loi: 'bấm 📡 nhập mã lớp để xem kết quả' };
    if (g.loi) return { loi: String(g.loi) };
    if (!g.hs || !g.hs.length) return { loi: 'đang tải danh sách lớp…' };
    var may = (W.__phanCua && W.__phanCua.laHoSoMay) || function () { return false; };
    var em = [];
    g.hs.forEach(function (st) {
      if (!st || may(st.name)) return;
      var t = (st.team === 'L' || st.team === 'D') ? st.team : null; if (!t) return;
      em.push({ ten: st.name, t: t, id: st.id, dong: g.cua ? g.cua[st.id] : null });
    });
    return { em: em };
  }
  function soCau(q, ng) {
    ng = ng || nguon(); if (ng.loi) return ng;
    var r = { em: 0, gui: 0, dung: 0, doi: { L: { em: 0, gui: 0, dung: 0 }, D: { em: 0, gui: 0, dung: 0 } }, ten: [], tenD: [] };
    ng.em.forEach(function (x) {
      r.em++; r.doi[x.t].em++;
      var k = kqEm(x.dong, q); if (!k) return;
      r.gui++; r.doi[x.t].gui++;
      if (k === 2) { r.dung++; r.doi[x.t].dung++; r.ten.push(x.ten); r.tenD.push({ ten: x.ten, t: x.t }); }
    });
    return r;
  }
  function tongVong(sl, ng) {
    ng = ng || nguon(); if (ng.loi) return null;
    var qs = [].map.call(rows(sl), function (r) { return r.getAttribute('data-qn'); });
    var doi = { L: { gui: 0, dung: 0 }, D: { gui: 0, dung: 0 } }, bang = [];
    ng.em.forEach(function (x) {
      var d = 0, gu = 0;
      qs.forEach(function (q) { var k = kqEm(x.dong, q); if (k) { gu++; if (k === 2) d++; } });
      if (!gu) return;
      doi[x.t].gui += gu; doi[x.t].dung += d; bang.push({ ten: x.ten, t: x.t, d: d });
    });
    bang.sort(function (a, b) { return b.d - a.d || String(a.ten).localeCompare(String(b.ten)); });
    return { doi: doi, bang: bang, tong: qs.length };
  }
  function phanSl(sl) { if (!sl) return ''; var p = sl.getAttribute('data-sendno'); if (p) return p; var ds = [].slice.call(D.querySelectorAll('section.slide')), i = ds.indexOf(sl); return i >= 0 ? 'S' + (i + 1) : ''; }   /* VA-DICTKQ2 · khoá phần — y như phanCua() của dải 4 bậc */
  function pct(a, b) { return b ? Math.round(100 * a / b) + '%' : '—'; }
  function soQ(row) { var e = row && row.querySelector('.qno'); return e ? String(e.textContent || '').trim() : ''; }
  function cssKq() {
    if (D.getElementById('dictKqCss') || !(D.head || D.documentElement)) return;
    var st = D.createElement('style'); st.id = 'dictKqCss';
    st.textContent = '.dictSlide .dictKq,.dictSlide .dictTong{display:none}'
      + '.dictSlide.dictThay .dictKq{display:block;float:right;margin:2px 0 4px 18px;font-size:20px;line-height:1.35;color:#cfe9e4;text-align:right;white-space:nowrap}'
      + '.dictSlide.dictThay .dictKq.dkTo{font-size:26px;line-height:1.4;padding:8px 16px;border-radius:14px;border:2px solid rgba(143,201,193,.6);background:rgba(13,47,39,.88);text-align:left;white-space:normal;min-width:230px;max-width:360px}'
      + '.dictKq .dkSo{color:#fbe7b0;font-size:1.25em}.dictKq .dkDung{color:#a7f0b8}.dictKq .dkDoi{color:#cfe9e4}.dictKq .dkTen{display:block;font-size:17px;line-height:1.3;color:#9fe8d8;margin-top:6px}'
      + '.dictSlide.dictThay .dictTong{display:block;clear:both;margin-top:12px;padding:10px 16px;border-radius:14px;border:2px solid rgba(248,201,92,.55);background:rgba(13,47,39,.75);font-size:24px;color:#e8f6f3}'
      + '.dictTong .dkTieuDe{font-size:30px;font-weight:900;color:#fbe7b0;margin-bottom:4px}.dictTong .dkDoiDong{font-size:24px;line-height:1.45}'
      + '.dictTong .dkCT{margin:6px 0 2px;font:inherit;font-size:15px;padding:3px 12px;border-radius:999px;border:1px solid rgba(207,233,228,.45);background:transparent;color:#cfe9e4;cursor:pointer}'   /* VA-DICTZOOM */
      + '.dictTong small{font-size:16px;color:#9fe8d8}.dictTong .dkBang{margin-top:6px;font-size:21px;line-height:1.5}.dictTong .dkCong{margin-top:4px;font-size:17px;color:#9fe8d8}'
      + '.dictTong .dkCongNut{margin-top:8px;font-size:20px;font-weight:800;padding:6px 18px;border-radius:999px;border:2px solid #f8c95c;background:#f8c95c;color:#3b2a05;cursor:pointer}'
      + '.dictSlide.dictThay .dictTong{margin-top:6px;padding:6px 16px;font-size:20px}.dictTong .dkTieuDe{font-size:24px;margin-bottom:0}.dictTong .dkDoiDong{display:inline-block;margin-right:28px;font-size:21px;line-height:1.3}.dictTong .dkCT{margin:2px 0}.dictTong .dkBang{margin-top:2px;font-size:19px;line-height:1.35}.dictTong .dkCong{margin-top:2px}.dictTong .dkXem{display:inline-block;margin:2px 22px 0 0 !important;font-size:22px !important}.dictTong .dkCongNut{margin-top:4px;padding:4px 18px}'   /* ==VA-X2S17-31-12== ④ nút cộng điểm nằm trong màn */;   /* VA-DICTKQ2 ④ */
    (D.head || D.documentElement).appendChild(st);
  }
  var CT_MO = false;   /* VA-DICTZOOM ⑤ dòng công thức điểm gập/mở */
  D.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('.dkCT') : null; if (!t) return; e.preventDefault(); CT_MO = !CT_MO; try { veKq(); } catch (e2) {} }, true);
  function veKq() {
    if (!laThay()) return;
    var sl = D.querySelector('.dictSlide.on'); if (!sl) return;
    cssKq();
    var rs = rows(sl), mot = sl.classList.contains('dictMot'), i0 = sl._dictI || 0, xong = !mot && i0 >= rs.length && rs.length > 0, ng = nguon();
    sl.classList.toggle('dictXong', !!xong);   /* VA-DICTZOOM ⑤ */
    for (var i = 0; i < rs.length; i++) {
      var row = rs[i], o = row.querySelector('.dictKq'), h = '', r;
      var dang = mot && row.classList.contains('dictDang'), daChoi = !mot && i < i0;
      if (dang || daChoi) {
        r = soCau(row.getAttribute('data-qn'), ng);
        if (r.loi) h = dang ? '<i>' + esc(r.loi) + '</i>' : '';
        else if (dang) {
          /* ==VA-DICTKQ2-28-11== ② đang gõ: chỉ «đã gửi» · hết giờ / 🔑 mới hiện số đúng; tên em đúng (sau 🔑) tách hai dòng theo đội */
          var gd = W.__dictGui, moSo = row.classList.contains('dictMo') || !!(gd && String(gd.q) === row.getAttribute('data-qn') && (gd.ph === 'het' || gd.ph === 'loi'));
          h = '<b class="dkSo">📥 ' + r.gui + '/' + r.em + '</b> đã gửi<br>';
          if (!moSo) h += '<span class="dkDoi">Đã gửi: 🦁 ' + r.doi.L.gui + '/' + r.doi.L.em + ' · 🐬 ' + r.doi.D.gui + '/' + r.doi.D.em + '</span>';
          else {
            h += '<b class="dkSo dkDung">✅ ' + r.dung + '</b> bạn đúng<br>'
              + '<span class="dkDoi">Đúng: 🦁 ' + r.doi.L.dung + '/' + r.doi.L.em + ' bạn · 🐬 ' + r.doi.D.dung + '/' + r.doi.D.em + ' bạn</span>';
            if (laTim(sl)) { var nn = nhanhNhat(row.getAttribute('data-qn'), ng); if (nn.length) h += '<span class="dkNhanh">⚡ Nhanh nhất: ' + nn.map(function (x) { return (x.t === 'L' ? '🦁' : '🐬') + ' ' + esc(x.ten) + ' ' + giayChu(x.ms) + 's'; }).join(' · ') + '</span>'; }   /* VA-WHGON */
            if (row.classList.contains('dictMo') && r.ten.length) {
              if (r.dung >= 2 && r.em - r.dung === 1) h += '<span class="dkTen">🎉 ' + r.dung + '/' + r.em + ' bạn đúng!</span>';
              else {
                var tL = r.tenD.filter(function (x) { return x.t === 'L'; }), tD = r.tenD.filter(function (x) { return x.t === 'D'; }), con = 15;
                [['🦁', tL], ['🐬', tD]].forEach(function (p) {
                  if (!p[1].length) return;
                  var lay = p[1].slice(0, Math.max(0, con)); con -= lay.length;
                  if (lay.length) h += '<span class="dkTen">' + p[0] + ' ' + lay.map(function (x) { return esc(x.ten); }).join(' · ') + (p[1].length > lay.length ? ' …' : '') + '</span>';
                });
              }
            }
          }
        } else h = 'Đúng: ' + r.dung + '/' + r.em + ' em · 🦁 ' + r.doi.L.dung + ' · 🐬 ' + r.doi.D.dung;   /* VA-DICTZOOM ③ */
      }
      if (laTim(sl)) {   /* ==VA-WHCODINH-29-11== Word Hunt: số liệu câu đang chơi ra dải .whKqO dưới dòng, không nằm trong ô từ */
        if (dang) { var kO = sl.querySelector('.whKqO'); if (!kO) { kO = D.createElement('div'); kO.className = 'whKqO'; var gO = sl.querySelector('.grid'); if (gO && gO.parentNode) gO.parentNode.insertBefore(kO, gO.nextSibling); }
          var hO = h.replace(/<br>/g, ' '); kO.classList.toggle('on', !!hO); if (kO.innerHTML !== hO) kO.innerHTML = hO; }
        continue;
      }
      if (!o && !h) continue;
      if (!o) { o = D.createElement('span'); o.className = 'dictKq'; row.insertBefore(o, row.firstChild); }
      o.classList.toggle('dkTo', !!dang);
      o.style.display = h ? '' : 'none';
      if (o.innerHTML !== h) o.innerHTML = h;
    }
    if (laTim(sl) && !(mot && sl.querySelector('.dictRow.dictDang'))) { var kX = sl.querySelector('.whKqO'); if (kX) kX.classList.remove('on'); }   /* VA-WHCODINH · hết câu thì dải tắt */
    var tg = sl.querySelector('.dictTong'), ht = '', tv = xong ? tongVong(sl, ng) : null;
    if (tv) {
      /* ==VA-DICTKQ2-28-11== ③ % đội kèm số câu đúng/đã gửi · xếp hạng gom 3 mốc điểm cao nhất, không chiếu em 0 câu đúng · ④ nút 🏆 */
      /* VA-DICTZOOM ④⑤ */
      var vong = (/Round (\d)/.exec(sl.getAttribute('data-label') || '') || [0, ''])[1];
      var doiChu = function (k, ten) { var d = tv.doi[k]; return '<div class="dkDoiDong">' + ten + ': ' + (d.gui ? 'đúng <b>' + d.dung + '/' + d.gui + '</b> lượt trả lời đã gửi — <b>' + pct(d.dung, d.gui) + '</b>' : '<i>Chưa có bài gửi</i>') + '</div>'; };
      ht = '<div class="dkTieuDe">🏁 End of round ' + vong + '</div>' + doiChu('L', '🦁 Sư tử') + doiChu('D', '🐬 Cá heo')
         + '<button type="button" class="dkCT">ⓘ How points work</button>'
         + (CT_MO ? '<div class="dkCong">% tính trên số lượt trả lời các em đã gửi · điểm cộng vào bảng 🦁🐬 theo công thức chung (chia theo quân số đội) — mỗi câu đúng cộng như nhau.</div>' : '');
      if (laTim(sl)) {   /* ==VA-WHGON-29-11== xếp hạng tốc độ + điểm thang Nối từ */
        var ht2 = hangTim(sl, ng) || [], daCh = !!docWh(phanSl(sl));
        ht = ht.replace(/<button type="button" class="dkCT">[\s\S]*$/, '<button type="button" class="dkCT">ⓘ How points work</button>'
          + (CT_MO ? '<div class="dkCong">Xếp hạng: đúng nhiều câu hơn đứng trên; bằng nhau thì tổng giây ít hơn. Hai loại điểm: <b>điểm bài</b> +1 mỗi câu đúng (như mọi phần) · <b>thưởng tốc độ</b> #1 +10, mỗi hạng sau bớt 1, thấp nhất +5 (đúng ≥ 1 câu). Cả hai vào bảng 🦁🐬, chia quân số đội.</div>' : ''));
        ht += ht2.length ? '<div class="dkBang">' + ht2.filter(function (x) { return x.h <= 3; }).map(function (x) {   /* ==VA-WHSOI2-29-11== thầy chốt: Top 3 + dòng khen */
          return (x.h <= 3 ? ['', '🥇', '🥈', '🥉'][x.h] + ' ' : '') + '<b>#' + x.h + '</b> ' + (x.t === 'L' ? '🦁' : '🐬') + ' ' + esc(x.ten) + ' — ' + x.d + '/' + tv.tong + ' đúng · ' + giayChu(x.ms) + ' giây · <b>+' + x.diem + '</b>';
        }).join('<br>') + (function () { var con = ht2.filter(function (x) { return x.h > 3; }).length; return con ? '<br>👏 Và ' + con + ' bạn khác cũng góp điểm thưởng cho đội!' : ''; })() + '</div>' : '<div class="dkCong">Chưa bạn nào chạm đúng.</div>';
        var pk2 = phanSl(sl), bac2 = (pk2 && W.__daiBac) ? W.__daiBac(pk2) : 0;
        ht += (daCh && (bac2 >= 3 || !D.getElementById('chotPhan'))) ? '<div class="dkCong">✅ Round points added</div>' : '<button type="button" class="dkCongNut">🏆 Add round points</button>';
      } else {
      var moc = [], nhom = {};
      tv.bang.forEach(function (x) { if (x.d < 1) return; if (!nhom[x.d]) { nhom[x.d] = []; moc.push(x.d); } nhom[x.d].push(x); });
      moc = moc.slice(0, 3);
      if (moc.length) ht += '<div class="dkBang">' + moc.map(function (d, k) {
        var ds = nhom[d];
        return ['🥇', '🥈', '🥉'][k] + ' đúng <b>' + d + '/' + tv.tong + '</b> câu trong vòng: ' + ds.slice(0, 15).map(function (x) { return (x.t === 'L' ? '🦁' : '🐬') + ' ' + esc(x.ten); }).join(' · ') + (ds.length > 15 ? ' …' : '');
      }).join('<br>') + '</div>';
      var pk = phanSl(sl), bac = (pk && W.__daiBac) ? W.__daiBac(pk) : 0;
      ht += D.getElementById('chotPhan')
        ? (bac >= 3 ? '<div class="dkCong">✅ Round points added</div>' : '<button type="button" class="dkCongNut">🏆 Add round points</button>')
        : '<div class="dkCong">Điểm đội: bấm «⬆ Cập nhật điểm» ở dải phía dưới — mỗi câu đúng cộng như nhau.</div>';
      }
    }
    if (!tg && ht && rs.length) { tg = D.createElement('div'); tg.className = 'dictTong'; var kh = rs[rs.length - 1].parentNode; kh.parentNode.insertBefore(tg, kh.nextSibling); }
    if (tg) { tg.style.display = ht ? '' : 'none'; if (tg.innerHTML !== ht) tg.innerHTML = ht; }
  }
  var nhipKq = 0;
  setInterval(function () {
    if (!laThay() || !D.querySelector('.dictSlide.on')) return;
    try { veKq(); } catch (e) {}
    if (++nhipKq % 3 === 0) { var g = W.__nopGop && W.__nopGop(); if (g && g.lamMoi) try { g.lamMoi(); } catch (e2) {} }
  }, 1000);
  /* hết vòng («📋 Show all 5 questions») → mở đáp án cả 5 câu để chữa (và mở cổng ⬆ của dải); chạy SAU bộ bấm chính (capture) */
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.dictTiep') : null; if (!t || !laThay()) return;
    var sl = t.closest('.dictSlide'); if (!sl) return;
    setTimeout(function () {
      var rs = rows(sl);
      if (!sl.classList.contains('dictMot') && (sl._dictI || 0) >= rs.length) for (var i = 0; i < rs.length; i++) rs[i].classList.add('dictMo');
      try { veKq(); } catch (e2) {}
    }, 0);
  });
  D.addEventListener('click', function (e) {   /* ==VA-DICTKQ2-28-11== ④ 🏆 trong khối 🏁 = bấm hộ nút ⬆ Cập nhật điểm của dải (một công thức) */
    var t = e.target && e.target.closest ? e.target.closest('.dkCongNut,.whCongNut') : null; if (!t || !laThay()) return;
    e.preventDefault(); e.stopPropagation();
    var n = D.getElementById('chotPhan'), sl = t.closest('.dictSlide'), p = phanSl(sl);
    if (t.classList.contains('whCongNut')) {   /* ==VA-WHCONGBO-29-11== nút riêng trên thanh: chơi hết 5 câu là công bố được, không phải bấm 🔑 */
      if (!vongXong(sl)) return;
      [].forEach.call(rows(sl), function (r) { r.classList.add('dictMo'); });
    }
    if (laTim(sl)) {   /* ==VA-WHGON-29-11== chụp điểm xếp hạng TRƯỚC, rồi chốt phần như mọi phần, rồi đặt bảng = tinh() ngay (khỏi chờ nhịp 10 giây) */
      chupWh(sl);
      setTimeout(function () { try { if (typeof W.__a2Tinh === 'function' && typeof W.__datDiemDoi === 'function') { var tt = W.__a2Tinh(); if (tt && !tt.loi && tt.L && tt.D) W.__datDiemDoi(tt.L.diem || 0, tt.D.diem || 0); } } catch (e4) {} try { veKq(); } catch (e5) {} }, 300);
    }
    if (!n || !p) { t.disabled = true; return; }
    for (var k = 0; k < 3 && !(W.__daiBac && W.__daiBac(p) >= 3); k++) { try { n.click(); } catch (e2) {} }
    t.disabled = true; t.textContent = '⏳ adding…';
    setTimeout(function () { try { veKq(); } catch (e3) {} }, 600);
  });
  W.__dictDai = function (sec, b) {   /* dải 4 bậc: chữ của CÂU đang chơi (null → dải nói cả phần như cũ) */
    if (!sec || !sec.classList || !sec.classList.contains('dictSlide') || !sec.classList.contains('dictMot')) return null;
    var row = sec.querySelector('.dictRow.dictDang'); if (!row) return null;
    var r = soCau(row.getAttribute('data-qn')); if (r.loi) return null;
    var c = 'Lượt ' + ([].indexOf.call(rows(sec), row) + 1) + '/' + rows(sec).length + ' (Câu ' + soQ(row) + '): ' + r.gui + '/' + r.em + ' đã gửi';   /* VA-DICTKQ2 · khớp «Lượt n/5» máy em */
    if (b === 1) c += ' · 🦁 ' + r.doi.L.gui + ' · 🐬 ' + r.doi.D.gui + ' · ' + Math.max(0, r.em - r.gui) + ' chưa gửi';
    else if (b >= 2 && r.gui) c += ' · ' + Math.round(100 * r.dung / r.gui) + '% đúng';
    return c;
  };
  /* ==VA-WHCONGBO-29-11== thầy 29/11 (ảnh dải «Đã cập nhật điểm» + nút 🔑 thanh dưới): «nếu đáp án đã công bố sẵn thì không cần bấm công bố đáp án
     để công bố điểm. Thêm nút công bố điểm riêng tương tự game dictation». Game đã TỰ hiện đáp án từng câu → chơi hết cả vòng (không còn câu đang chạy)
     = đã công bố, dải ⬆ không đòi 🔑 chung nữa. Word Hunt có thêm nút «🏆 Công bố điểm» ngay trên thanh của slide. */
  function vongXong(sec) { var rs = sec ? rows(sec) : []; return rs.length > 0 && (sec._dictI || 0) >= rs.length && !(dangSl && dangSl === sec); }
  function veCongWh() {
    if (!laThay()) return;
    var ds = D.querySelectorAll('.dictSlide[data-dict-kieu="tim"]');
    for (var i = 0; i < ds.length; i++) {
      var sl = ds[i], bar = sl.querySelector('.dictBar'); if (!bar) continue;
      var b = bar.querySelector('.whCongNut');
      if (!b) { b = D.createElement('button'); b.type = 'button'; b.className = 'whCongNut'; bar.appendChild(b); }
      var p = phanSl(sl), da = !!docWh(p) && (!D.getElementById('chotPhan') || (W.__daiBac && W.__daiBac(p) >= 3)), xg = vongXong(sl);
      var c = da ? '✅ Points shown' : '🏆 Show points';
      if (b.textContent !== c) b.textContent = c;
      b.disabled = da || !xg; b.title = xg ? '' : 'Chơi hết 5 câu rồi mới công bố điểm';
    }
  }
  setInterval(function () { try { veCongWh(); } catch (e) {} }, 500);
  W.__dictCongBo = function (sec) {    /* cổng ⬆ của dải: mọi câu của slide đã mở 🔑 — hoặc đã chơi hết vòng (đáp án game tự hiện) */
    var rs = sec ? rows(sec) : [];
    if (!rs.length) return false;
    if (vongXong(sec)) return true;   /* VA-WHCONGBO */
    for (var i = 0; i < rs.length; i++) if (!rs[i].classList.contains('dictMo')) return false;
    return true;
  };
  W.__dictDong = function (dong) {     /* bảng bài nộp: dải từng câu của slide dictation đang mở */
    var sl = D.querySelector('.dictSlide.on'); if (!sl || !dong) return '';
    var rs = rows(sl), s = [];
    for (var i = 0; i < rs.length; i++) { var k = kqEm(dong, rs[i].getAttribute('data-qn')); s.push(esc(soQ(rs[i])) + (k === 2 ? '✓' : k === 1 ? '✗' : '·')); }
    return s.length ? ' <span style="font-size:13px;color:#cfe9e4">' + s.join(' ') + '</span>' : '';
  };
  W.__choDict = choDict;
  W.__dict = { phat: phat, gan: gan, dungHet: dungHet, choDict: choDict, gui: gui, LAN: LAN, GIAY: GIAY, GIAY2: GIAY2, CHO: CHO, LOI: LOI, DEM3: DEM3,
               giayCua: giayCua, guiCau: guiCau, tamDung: tamDung, buocChinh: buocChinh, veChinh: veChinh, tuDongDang: function () { return TUDO; }, tuCua: tuCua, toTu: toTu, whVe: whVe, hangTim: hangTim, nhanhNhat: nhanhNhat, msEm: msEm, chupWh: chupWh, WHMS: WHMS, flash: flash, laDoc: laDoc, laTim: laTim, toTim: toTim, giayChon: giayChon, hangGiay: hangGiay, SANG_SAU: SANG_SAU, MO_SAU: MO_SAU, coTam: function () { return TAM; }, HAN_GUI: HAN_GUI, kqEm: kqEm, soCau: soCau, veKq: veKq, vongXong: vongXong, veCongWh: veCongWh, phanHoi: phanHoi, chuanDA: chuanDA };   /* cửa cho bài kiểm node */
})(window, document);

/* ── khoi_nguonsai.js ── */
/* ==VA-NGUONSAI-22-12== Thầy 22/12: slide Dictation hiện thanh nguồn «📖 🎤 Bài nói về nhà · Mở» — nguồn TỰ DÒ (VA-CUMNGUON) lấy nhầm slide liền trước.
   Khối này gác ở cửa ra: hộp #cumHopNguon vừa mọc mà nguồn không phải slide DẠY (Skill · Grammar · Strategy…) hoặc slide đang xem là game nghe
   → đánh dấu data-cumnguon="—" (neo tay không khớp nhãn nào = không có nguồn) rồi gỡ hộp, trước khi trình duyệt vẽ. Nguồn NEO TAY không bao giờ bị đụng.
   Luật nguonTot() dùng chung với va_nguonsai.py (deck thầy) và t_nguonsai.js — sửa thì sửa ở đây, hai chỗ kia đọc từ file này. */
(function () {
  if (window.__nguonSai) return; window.__nguonSai = 1;
  var D = document;
  /*LUAT*/
  function nguonTot(T, S) {   /* T = nhãn slide câu hỏi · S = nhãn slide nguồn máy tự dò */
    T = String(T || ''); S = String(S || '').replace(/^(📖|🎧)\s+/, '');
    if (/Dictation|Word Hunt/i.test(T)) return false;
    if (/Mistake hunt/i.test(S)) return false;
    if (/Useful language/.test(T) && /Grammar/.test(S)) return false;
    if (/^\W*(Skill|Grammar|Strategy)\b/.test(S)) return true;
    if (/-ed adjectives|strategy · flashcards/i.test(S)) return true;
    if (/Buying online safely/.test(S) && /buying online/i.test(T)) return true;
    if (/advice/i.test(S) && /should/i.test(T)) return true;
    return false;
  }
  /*HETLUAT*/
  function soat() {
    var h = D.getElementById('cumHopNguon'); if (!h) return;
    if (!/^(A1|A2|B1|B2)(LS|RW)C\d/.test((D.body && D.body.getAttribute('data-lesson')) || '')) return;   /* 180 trang B1 cũ (OC/RD/WR): để yên */
    var s = h.closest('section'), n = h.querySelector('.cumNhan'); if (!s || !n || s.hasAttribute('data-cumnguon')) return;
    var S = n.textContent.replace(/^(📖|🎧)\s+/, '').trim();
    if ([].some.call(D.querySelectorAll('section[data-cumnguon]'), function (x) { var a = x.getAttribute('data-cumnguon'); return a !== '—' && S.indexOf(a) === 0; })) return;
    if (nguonTot(s.getAttribute('data-label'), S)) return;
    s.setAttribute('data-cumnguon', '—'); h.parentNode.removeChild(h);
  }
  new MutationObserver(soat).observe(document, { childList: true, subtree: true });
  soat();
})();

/* ── khoi_goichu.js ── */
/* ==VA-GOICHU-29-11== NÚT «🔤 GỢI Ý CHỮ» cho câu ĐIỀN TỪ (ô input.gap[data-a]) — thầy duyệt 29/11 («hợp lý nhé. làm theo gợi ý nhé»).
   Vì sao: báo cáo DO KHO A1-A2-B1 (29-11) — câu nghe điền từ A2 chỉ đúng 42.6% ngay lần đầu.
   Gợi ý 1 = chữ cái đầu + số ô chữ («c _ _ _ _ _ _ _» cho cashless) · Gợi ý 2 = thêm chữ cái cuối («c _ _ _ _ _ _ s»).
     Nhiều chữ: gợi ý từng chữ, giữ dấu ($ . , ' -), các chữ cách nhau bằng một khoảng rộng (U+2003). Số: chỉ hiện số ô. Nhiều khoá (a|b): khoá đầu.
   Trang em (hoc-* / lam-*): nút nhỏ 🔤 ngay sau ô, gợi ý chữ mờ ngay DƯỚI ô (không điền sẵn vào ô); ô đã chấm → ẩn cả nút lẫn gợi ý.
     Nút chỉ hiện khi: slide/phần có tiếng → tiếng của slide ấy đã phát ≥ 90% đoạn của nó (đo bằng các mốc currentTime đã đi qua, nên phát chậm 🐢
     hay tua đều tính đúng phần ĐÃ phát) · slide/phần không có tiếng → sau 60 giây ở slide ấy (lam-*: 60 giây từ lúc em chạm vào phần ấy).
     Bấm 1 = gợi ý 1, bấm 2 = gợi ý 2 (rồi dừng). KHÔNG trừ điểm. Mức đã dùng (0/1/2) của từng ô nhớ ở localStorage «goichu:<bài>» và đi kèm bài nộp
     thành trường «goi» trong TỪNG item t:'G' (POST /rest/v1/submissions — chỉ thêm khoá vào item, không thêm cột; hàm máy chủ đọc item theo tên khoá).
   Deck thầy (file:// …): MỘT nút «🔤 Gợi ý chữ» trên slide có ô điền — bấm 1 = gợi ý 1 cho mọi ô của slide trên màn chiếu, 2 = gợi ý 2, 3 = tắt.
     Không đồng bộ sang máy em.
   Không đụng ô của game cuối buổi (.dictSlide). Không trùng 💡 (tập trung đoạn / 💡 Hint từ loại có sẵn) — biểu tượng riêng 🔤.
   Bật theo khoá: KHOA_BAT (A2 · từ 14/12 thêm A1, B1). Muốn nút hiện ngay: HIEN_NGAY = true.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_goichu.js → site/khoi-chung-tq.js (va_tratu_that.py) · deck thầy: va_goichu_deck.py chép nguyên khối.
   Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_goichu.js · bộ bẻ be_ma_goichu.py */
(function (W, D) {
  if (W.__goiChu) return;
  var KHOA_BAT = ['A2', 'A1', 'B1', 'B2'];   /* khoá được bật — thầy 14/12 duyệt bật A1 + B1 */
  var HIEN_NGAY = false;          /* true = nút hiện ngay, không chờ lượt nghe đầu / 60 giây */
  var GIAY_DOC = 60, NGUONG_NGHE = 0.9, BAN = 'VA-GOICHU-29-11';
  var CHAM = ['sc-ok', 'sc-no', 'ok', 'bad', 'dung', 'sai'];

  function laThay() { var h = location.hostname || ''; return location.protocol === 'file:' || !/(^|\.)thaycong\.com$|\.pages\.dev$|(^|\.)ieltsonline\.uk$/.test(h) || !!(D.body && D.body.classList.contains('ans')); }
  function khoa() {
    var l = (D.body && D.body.getAttribute('data-lesson')) || '';
    var m = /^(A1|A2|B1|B2)/i.exec(l) || /^\s*(A1|A2|B1|B2)\b/i.exec(D.title || '');
    return m ? m[1].toUpperCase() : '';
  }
  function bat() { return KHOA_BAT.indexOf(khoa()) >= 0; }
  function bai() { return (D.body && D.body.getAttribute('data-lesson')) || (D.title || 'bai').slice(0, 60); }

  /* ── dạng gợi ý ── */
  var CHU = /[A-Za-z0-9À-ɏ]/, SO = /[0-9]/;
  function goiY(ans, muc) {
    var tu = String(ans || '').trim().split(/\s+/), ra = [];
    for (var w = 0; w < tu.length; w++) {
      var ch = Array.from ? Array.from(tu[w]) : tu[w].split(''), dau = -1, cuoi = -1, i;
      for (i = 0; i < ch.length; i++) if (CHU.test(ch[i])) { if (dau < 0) dau = i; cuoi = i; }
      var s = '', truocO = false;
      for (i = 0; i < ch.length; i++) {
        if (CHU.test(ch[i])) {
          var chuCai = !SO.test(ch[i]);
          var hien = chuCai && (i === dau || (muc >= 2 && i === cuoi));
          s += (truocO ? ' ' : '') + (hien ? ch[i] : '_'); truocO = true;
        } else { s += ch[i]; truocO = false; }
      }
      if (s) ra.push(s);
    }
    return ra.join(' ');
  }
  function khoaChinh(g) { return String(g.getAttribute('data-a') || '').split('|')[0].trim(); }

  /* ── khoá câu y như khoaQ() của trang (để khớp item gửi đi với ô) ── */
  function khoaQ(e) {
    var gh = e.closest('.qitem'), duPhong = gh ? (gh.getAttribute('data-qn') || '') : '';
    var k = e.closest('[data-qn]'), q = k ? (k.getAttribute('data-qn') || '') : '';
    try {
      var kh = e.closest('.qitem[data-qn]');
      if (kh && kh !== k) {
        var qn = kh.getAttribute('data-qn') || '';
        var n = kh.querySelectorAll('.gap[data-a]').length + kh.querySelectorAll('.blank[data-w]').length, nhom = {};
        [].forEach.call(kh.querySelectorAll('.qopt[data-q]'), function (o) { nhom[o.getAttribute('data-q')] = 1; });
        for (var x in nhom) if (nhom.hasOwnProperty(x)) n++;
        [].forEach.call(kh.querySelectorAll('.tfrow[data-ans]'), function (r) { if (!r.querySelector('.qopt[data-q]')) n++; });
        if (qn && n === 1) q = qn;
      }
    } catch (e2) {}
    return q || duPhong || '';
  }

  /* ── ô nào được gợi ý ── */
  function hop(g) { return g.matches && g.matches('input.gap[data-a]') && !g.closest('.dictSlide') && !!khoaChinh(g) && !!khung(g); }
  function khung(g) { return g.closest('#page section.slide') || g.closest('section.phan') || g.closest('section.slide'); }
  function laLam() { return !D.querySelector('#page section.slide') && !!D.querySelector('section.phan'); }

  /* ── mức đã dùng (trang em) ── */
  function soDoc() { try { return JSON.parse(W.localStorage.getItem('goichu:' + bai()) || '{}') || {}; } catch (e) { return {}; } }
  function soGhi(o) { try { W.localStorage.setItem('goichu:' + bai(), JSON.stringify(o)); } catch (e) {} }
  function mucCua(g) { var id = g.getAttribute('data-gc'); if (!id) return 0; var m = +(soDoc()[id] || 0); return m >= 2 ? 2 : (m >= 1 ? 1 : 0); }

  /* ── CSS ── */
  var CSS = '.gcNeo{position:relative;display:inline-block;width:0;height:0;vertical-align:baseline;overflow:visible}'
    + '.gcGoi{position:absolute;left:0;top:.5em;white-space:pre;font-size:.72em;line-height:1.2;opacity:.62;pointer-events:none;font-weight:600;letter-spacing:.02em;font-family:inherit}'
    + 'input.gap.gcCo{margin-bottom:1.3em!important}'
    + '.gcNut{display:none;font:inherit;font-size:.72em;line-height:1;cursor:pointer;margin:0 .15em;padding:.22em .32em;min-width:1.9em;min-height:1.9em;border-radius:.5em;'
    + 'border:1px solid rgba(244,192,79,.55);background:rgba(244,192,79,.12);color:inherit;vertical-align:middle;touch-action:manipulation}'
    + '.gcNut.gcHien{display:inline-block}.gcNut.gcHet{opacity:.45;cursor:default}'
    + '.gcThanh{margin:0 0 6px 0;grid-column:1/-1}.gcDeckNut{font:inherit;font-size:20px;font-weight:800;cursor:pointer;padding:5px 12px;border-radius:999px;'
    + 'border:2px solid rgba(244,192,79,.6);background:rgba(16,44,74,.85);color:#f4c04f}.gcDeckNut.on{background:#f4c04f;color:#10263f}';
  function datCss() {
    if (D.getElementById('VA-GOICHU-29-11-css')) return;
    var st = D.createElement('style'); st.id = 'VA-GOICHU-29-11-css'; st.textContent = CSS;
    (D.head || D.body || D.documentElement).appendChild(st);
  }

  /* ── gắn nút + chỗ gợi ý cho từng ô (trang em) ── */
  function gan(g, id) {
    g.setAttribute('data-gc', id);
    var neo = D.createElement('span'); neo.className = 'gcNeo'; neo.setAttribute('aria-hidden', 'true');
    var goi = D.createElement('span'); goi.className = 'gcGoi'; neo.appendChild(goi);
    g.parentNode.insertBefore(neo, g);
    var nut = D.createElement('button'); nut.type = 'button'; nut.className = 'gcNut'; nut.textContent = '🔤';
    nut.title = 'Gợi ý chữ (không trừ điểm)'; nut.setAttribute('aria-label', 'Gợi ý chữ');
    var sau = g;   /* đứng SAU .gapkey/.gapwarn liền ô — giữ luật CSS «.gap.toolong + .gapwarn» của trang */
    while (sau.nextSibling && sau.nextSibling === sau.nextElementSibling && /(^|\s)gap(key|warn)(\s|$)/.test(sau.nextSibling.className || '')) sau = sau.nextSibling;
    g.parentNode.insertBefore(nut, sau.nextSibling);
    g.__gcNeo = neo; g.__gcNut = nut; nut.__gcO = g;
  }
  function quet() {
    var tat = [].slice.call(D.querySelectorAll('input.gap[data-a]')), dem = {};
    tat.forEach(function (g) {
      if (!hop(g)) return;
      var q = khoaQ(g) || '?', n = dem[q] = (dem[q] || 0) + 1;
      if (!g.getAttribute('data-gc') || !g.__gcNut || !g.__gcNut.isConnected) {
        if (g.__gcNeo && g.__gcNeo.parentNode) g.__gcNeo.parentNode.removeChild(g.__gcNeo);
        if (g.__gcNut && g.__gcNut.parentNode) g.__gcNut.parentNode.removeChild(g.__gcNut);
        gan(g, q + '#' + n);
      }
    });
  }
  function daCham(g) {
    if (g.disabled) return true;
    for (var i = 0; i < CHAM.length; i++) if (g.classList.contains(CHAM[i])) return true;
    return false;
  }
  function coTieng(k) { return !!k.querySelector('.aud[data-file], audio'); }
  function san(k) {
    if (HIEN_NGAY) return true;
    if (!k) return false;
    return coTieng(k) ? !!k.__gcNghe : (k.__gcGiay || 0) >= GIAY_DOC;
  }
  function ve(g) {
    var nut = g.__gcNut, neo = g.__gcNeo; if (!nut || !neo) return;
    var hien = san(khung(g)) && !daCham(g), muc = mucCua(g);
    if (nut.classList.contains('gcHien') !== hien) nut.classList.toggle('gcHien', hien);
    if (nut.classList.contains('gcHet') !== (muc >= 2)) nut.classList.toggle('gcHet', muc >= 2);
    var t = (hien && muc > 0) ? goiY(khoaChinh(g), muc) : '';
    var goi = neo.firstChild; if (goi.textContent !== t) goi.textContent = t;
    if (g.classList.contains('gcCo') !== !!t) g.classList.toggle('gcCo', !!t);
  }
  function veHet() { [].forEach.call(D.querySelectorAll('input.gap[data-gc]'), ve); }

  /* ── đồng hồ: 1 giây/lần (không cần nhanh hơn) ── */
  var truoc = 0;
  function nhip() {
    if (!bat() || laThay()) return;
    datCss(); quet();
    var bay = Date.now(), dt = truoc ? (bay - truoc) / 1000 : 0; truoc = bay;
    var an = D.hidden || D.visibilityState === 'hidden';
    if (!laLam()) {
      var sl = D.querySelector('#page section.slide.on');
      if (sl && !an) { if (sl.__gcThay) sl.__gcGiay = (sl.__gcGiay || 0) + dt; sl.__gcThay = true; }
      [].forEach.call(D.querySelectorAll('#page section.slide'), function (s) { if (s !== sl) s.__gcThay = false; });
    } else {
      [].forEach.call(D.querySelectorAll('section.phan'), function (s) { if (s.__gcBatDau && !an) s.__gcGiay = (s.__gcGiay || 0) + dt; });
    }
    veHet();
  }
  /* lam-*: phần không có tiếng bắt đầu đếm khi em chạm vào phần ấy */
  function batDau(e) { var s = e.target && e.target.closest && e.target.closest('section.phan'); if (s && !s.__gcBatDau) s.__gcBatDau = Date.now(); }
  D.addEventListener('focusin', batDau, true);
  D.addEventListener('pointerdown', batDau, true);

  /* ── đo lượt nghe: mỗi giây tiếng ĐÃ phát đi qua là một ô; ≥ 90% ô của đoạn → đã nghe ── */
  function doan(b, au) {
    var a = parseFloat(b.getAttribute('data-a')), z = parseFloat(b.getAttribute('data-b'));
    if (!(z > (a || 0)) && b.hasAttribute('data-doan')) { var p = String(b.getAttribute('data-doan')).split('-'); a = parseFloat(p[0]); z = parseFloat(p[1]); }
    if (!(z > (a || 0))) { a = 0; z = au.duration; }
    return [a || 0, z];
  }
  function doanSrc(au) {
    var m = /#t=([\d.]+)(?:,([\d.]+))?/.exec(au.getAttribute('src') || au.currentSrc || '');
    var a = m ? parseFloat(m[1]) : 0, z = m && m[2] ? parseFloat(m[2]) : au.duration;
    return [a || 0, z];
  }
  function nghe(e) {
    var au = e.target; if (!au || au.tagName !== 'AUDIO' || !bat() || laThay()) return;
    var chu, k, r;
    if (au.id === 'au') {
      chu = D.querySelector('#page .aud.on[data-file]'); if (!chu) return;
      k = chu.closest('section.slide'); r = doan(chu, au);
    } else {
      k = au.closest('section.phan') || au.closest('section.slide'); if (!k) return; chu = au; r = doanSrc(au);
    }
    if (!k || !(r[1] > r[0]) || !isFinite(r[1])) return;
    var t = au.currentTime;
    if (!(e.type === 'ended' || !au.paused)) return;
    if (t < r[0] - 0.5 || t > r[1] + 0.5) return;
    var o = chu.__gcO2 || (chu.__gcO2 = {}), dau = Math.floor(r[0]), tong = Math.max(1, Math.ceil(r[1]) - dau);
    var i = Math.min(tong - 1, Math.max(0, Math.floor(t) - dau)); o[i] = 1;
    if (e.type === 'ended' && Math.abs(t - r[1]) < 1.5) o[tong - 1] = 1;
    var n = 0; for (var x in o) if (o.hasOwnProperty(x)) n++;
    if (n / tong >= NGUONG_NGHE && !k.__gcNghe) { k.__gcNghe = true; veHet(); }
  }
  D.addEventListener('timeupdate', nghe, true);
  D.addEventListener('ended', nghe, true);

  /* ── bấm nút ── */
  function chan(e) {
    var b = e.target && e.target.closest ? e.target.closest('.gcNut, .gcDeckNut') : null; if (!b) return null;
    e.stopPropagation(); if (e.type !== 'pointerdown' && e.type !== 'touchstart') e.preventDefault();
    return b;
  }
  ['pointerdown', 'mousedown', 'touchstart'].forEach(function (k) { D.addEventListener(k, chan, true); });
  D.addEventListener('click', function (e) {
    var b = chan(e); if (!b) return;
    if (b.classList.contains('gcDeckNut')) { bamDeck(b); return; }
    var g = b.__gcO; if (!g || daCham(g)) return;
    var so = soDoc(), id = g.getAttribute('data-gc'), m = +(so[id] || 0);
    if (m >= 2) return;
    so[id] = m + 1; soGhi(so); ve(g);
  }, true);

  /* ── ghi mức gợi ý vào bài nộp: thêm khoá «goi» vào item t:'G' của ô có gợi ý (không đổi khoá nào khác) ── */
  function ganGoi(body) {
    if (typeof body !== 'string') return body;
    var o; try { o = JSON.parse(body); } catch (e) { return body; }
    if (!o || !Array.isArray(o.items) || !o.items.length) return body;
    if (/^(BOARD|GAME)-/.test(String(o.lesson || ''))) return body;
    var goc = D.querySelector('#page') || D, ds = [].slice.call(goc.querySelectorAll('.gap[data-a]')), p = 0, doi = false;
    o.items.forEach(function (it) {
      if (!it || it.t !== 'G') return;
      for (var j = p; j < ds.length; j++) {
        if (khoaQ(ds[j]) === String(it.q == null ? '' : it.q)) {
          p = j + 1;
          if (ds[j].getAttribute('data-gc')) { it.goi = mucCua(ds[j]); doi = true; }
          return;
        }
      }
    });
    return doi ? JSON.stringify(o) : body;
  }
  var f0 = W.fetch;
  if (typeof f0 === 'function') {
    W.fetch = function (input, init) {
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (init && init.body && /\/rest\/v1\/submissions(\?|$)/.test(url) && String(init.method || 'GET').toUpperCase() === 'POST' && bat() && !laThay()) {
          var nb = ganGoi(init.body);
          if (nb !== init.body) { var i2 = {}; for (var k in init) if (init.hasOwnProperty(k)) i2[k] = init[k]; i2.body = nb; init = i2; }
        }
      } catch (e) {}
      return f0.call(this, input, init);
    };
  }

  /* ── deck thầy: một nút trên slide có ô điền, bấm 1 → gợi ý 1 · 2 → gợi ý 2 · 3 → tắt (chỉ màn chiếu) ── */
  var CHU_DECK = ['🔤 Gợi ý chữ', '🔤 Gợi ý 1', '🔤 Gợi ý 2'];
  function oSlide(sl) { return [].filter.call(sl.querySelectorAll('input.gap[data-a]'), hop); }
  function veDeck(sl) {
    var m = sl.__gcMuc || 0, b = sl.querySelector('.gcDeckNut');
    if (b) { if (b.textContent !== CHU_DECK[m]) b.textContent = CHU_DECK[m]; if (b.classList.contains('on') !== (m > 0)) b.classList.toggle('on', m > 0); }
    oSlide(sl).forEach(function (g) {
      var neo = g.previousSibling && g.previousSibling.className === 'gcNeo' ? g.previousSibling : null;
      if (!neo) { neo = D.createElement('span'); neo.className = 'gcNeo'; neo.setAttribute('aria-hidden', 'true'); neo.appendChild(D.createElement('span')).className = 'gcGoi'; g.parentNode.insertBefore(neo, g); }
      var t = m > 0 ? goiY(khoaChinh(g), m) : '';
      if (neo.firstChild.textContent !== t) neo.firstChild.textContent = t;
      if (g.classList.contains('gcCo') !== !!t) g.classList.toggle('gcCo', !!t);
    });
  }
  function bamDeck(b) { var sl = b.closest('section.slide'); if (!sl) return; sl.__gcMuc = ((sl.__gcMuc || 0) + 1) % 3; veDeck(sl); }
  function nhipDeck() {
    if (!bat() || !laThay()) return;
    datCss();
    var sl = D.querySelector('section.slide.on'); if (!sl || sl.querySelector('.gcDeckNut')) return;
    var os = oSlide(sl); if (!os.length) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'gcDeckNut rb'; b.textContent = CHU_DECK[0];
    b.title = 'Bấm 1: gợi ý chữ cái đầu · 2: thêm chữ cái cuối · 3: tắt (chỉ trên màn chiếu)';
    var bar = sl.querySelector('.rws-bar');
    if (bar) { var h = bar.querySelector('[data-vagy="hint"]') || bar.querySelector('[data-r="clear"]'); bar.insertBefore(b, h ? h.nextSibling : null); }
    else {
      var cho = os[0].closest('.qgroup') || os[0].closest('.qitem');
      if (cho && cho.parentNode) { var th = D.createElement('div'); th.className = 'gcThanh'; th.appendChild(b); cho.parentNode.insertBefore(th, cho); }
      else os[0].parentNode.insertBefore(b, os[0].nextSibling);
    }
    veDeck(sl);
  }

  W.__goiChu = { ban: BAN, goiY: goiY, ganGoi: ganGoi, nhip: nhip, nhipDeck: nhipDeck, mucCua: mucCua, KHOA_BAT: KHOA_BAT, GIAY_DOC: GIAY_DOC };
  setInterval(function () { try { nhip(); nhipDeck(); } catch (e) {} }, 1000);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { try { nhip(); nhipDeck(); } catch (e) {} });
  else { try { nhip(); nhipDeck(); } catch (e) {} }
})(window, document);

/* ── khoi_giachoi.js ── */
/* ==VA-GIACHOI-29-11== trang em GIA (hoc-grammar-NN): game «⚡ Chia nhanh» TỰ MỞ khi thầy bấm ▶ Bắt đầu — em không phải bấm «Play with your teacher».
   Thầy 29/11 (ảnh slide Quick V3 challenge trên điện thoại): «thầy bấm bắt đầu là game sẽ bắt đầu trên máy em chứ không cần em bấm play with your teacher.
   Đổi lại nút giúp tôi. Đang trong buổi học mà thầy chưa bấm bắt đầu thì khoá lại.»
   · Nút cũ (button.tbtn mở khung /chia-nhanh-NN?song=1&nhung=1) GIỮ NGUYÊN mã mở khung; khối này chỉ đổi chữ + khoá/mở + tự bấm hộ.
   · Trạng thái thầy: dòng mới nhất submissions lesson BOARD-GIANN-CHIA của lớp (gia:lop · stu:class · mặc định PA-99999) — cùng nguồn trang game đọc,
     cùng luật «còn sống» (songCon của chia-nhanh-NN.html). Chỉ hỏi khi slide game đang hiện (2 giây/lần).
   · Trên lớp (không ?nha=1): thầy chưa bắt đầu → nút KHOÁ «🔒 Chờ thầy bấm ▶ Bắt đầu…»; thầy bắt đầu → TỰ MỞ khung game (một lần mỗi phiên),
     nút thành «▶ Vào lại game» nếu em lỡ đóng. Ở nhà (?nha=1): nút «▶ Tự chơi» mở game tự chơi (không theo thầy). */
(function () {
  var W = window, D = document;
  if (W.__giaChoi) return; W.__giaChoi = 1;
  var SBU = 'https://cshembjlifvknhsmucdz.supabase.co', SK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var GIAY = 15, moPhien = {}, dangHoi = false, luc = 0;
  function laNha() { try { return new URLSearchParams(location.search).get('nha') === '1'; } catch (e) { return false; } }
  function lop() { var l = ''; try { l = localStorage.getItem('gia:lop') || localStorage.getItem('stu:class') || ''; } catch (e) {} return /^[A-Z0-9]+-\d{4,5}$/.test(l) ? l : 'PA-99999'; }
  function nut() {
    var bs = D.querySelectorAll('section.slide button.tbtn');
    for (var i = 0; i < bs.length; i++) { var o = bs[i].getAttribute('onclick') || ''; var m = /chia-nhanh-(\d{2})\?song=1/.exec(o); if (m) return { b: bs[i], so: m[1], sl: bs[i].closest('section.slide') }; }
    return null;
  }
  function con(s, it) {   /* chép luật songCon (chia-nhanh-NN.html, VA-CNKHOA-22-11) */
    var n = +it.n || 12, idx = +s.right_cnt, tuoi = Date.now() - Date.parse(s.created_at), t = +it.t || 0;
    if (!it.p || !(idx >= 0) || !(tuoi < 6 * 36e5)) return false;
    if (idx >= n) return false;   /* hết lượt: không tự mở nữa */
    if (it.dung || it.xem) return tuoi < 20 * 60000;
    return Math.abs(Date.now() - t) < (GIAY + 6 + 45) * 1000 || tuoi < (GIAY + 6 + 45) * 1000;
  }
  function dat(x, chu, khoa) {
    var b = x.b;
    if (!b._giaGoc) { b._giaGoc = b.getAttribute('onclick') || ''; }
    if (b.textContent !== chu) b.textContent = chu;
    b.disabled = !!khoa; b.style.opacity = khoa ? '.55' : ''; b.style.cursor = khoa ? 'not-allowed' : '';
  }
  function moKhung(x) { var dis = x.b.disabled; x.b.disabled = false; try { x.b.click(); } catch (e) {} x.b.disabled = dis; }
  function nhip() {
    var x = nut(); if (!x) return;
    if (laNha()) {   /* ở nhà: tự chơi (không theo thầy) */
      if (!x.b._giaNha) { x.b._giaNha = 1; x.b.setAttribute('onclick', (x.b.getAttribute('onclick') || '').replace('?song=1&amp;nhung=1', '?nhung=1').replace('?song=1&nhung=1', '?nhung=1')); }
      dat(x, '▶ Tự chơi', false); return;
    }
    if (!x.sl || !x.sl.classList.contains('on')) return;
    if (!x.b._giaDaDat) { x.b._giaDaDat = 1; dat(x, '🔒 Wait for your teacher to press ▶ Start…', true); }
    if (dangHoi || Date.now() - luc < 1800) return; dangHoi = true; luc = Date.now();
    fetch(SBU + '/rest/v1/submissions?class_id=eq.' + encodeURIComponent(lop()) + '&lesson=eq.BOARD-GIA' + x.so + '-CHIA&select=right_cnt,total_cnt,items,created_at&order=created_at.desc&limit=1',
      { headers: { apikey: SK, Authorization: 'Bearer ' + SK } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (d) {
        dangHoi = false;
        var s = d && d[0], it = (s && s.items && s.items[0]) || {};
        if (!s || !con(s, it)) { dat(x, '🔒 Wait for your teacher to press ▶ Start…', true); return; }
        dat(x, '▶ Vào lại game', false);
        var k = String(it.p);
        if (!moPhien[k] && !D.getElementById('cnPhu')) { moPhien[k] = 1; moKhung(x); }
      })['catch'](function () { dangHoi = false; });
  }
  setInterval(nhip, 500);
  W.__giaChoiNhip = nhip;   /* cho bài kiểm */
})();

/* ── khoi_n4thu.js ── */
/* ==VA-N4THU-01-12== slide nói «4 · check»: em NGHE LẠI bài vừa thu ở bước 3 rồi tự kiểm (thầy 01/12: «thay vì hiện ghi chú … cho hiện phần
   em thu âm ở phần trước. Cho em nghe lại rồi tự kiểm tra ở slide này»).
   Chỉ chạy khi trang có [data-n4-thu] (khung do va_noi4gon.py đặt vào thẻ 2 của slide 4/4). Nguồn tiếng: thẻ nghe lại audio[data-tn] mà ô thu
   (🎙 thầy mở, .oThuNoiThem — khối thu bài nói) dựng trong slide bước 3 ([data-n4-slide="2"]). Chỉ ĐỌC src của thẻ ấy, không đụng ô thu/nút nộp.
   Thẻ mới cũng mang data-tn="1" — không thì khối canh thanh nghe pause() nó mỗi nhịp (VA-NGHELIEN). */
(function (W, D) {
  'use strict';
  if (W.__n4Thu) return; W.__n4Thu = 1;
  function nguon() {
    var ra = [];
    [].forEach.call(D.querySelectorAll('[data-n4-slide="2"]'), function (b3) {
      var sc = b3.closest('section') || b3;
      [].forEach.call(sc.querySelectorAll('audio[data-tn]'), function (a) {
        var u = a.currentSrc || a.src || '';
        if (u && ra.indexOf(u) < 0) ra.push(u);
      });
    });
    return ra;
  }
  function ve() {
    var khung = D.querySelectorAll('[data-n4-thu]');
    if (!khung.length) return;
    var ds = nguon(), dau = ds.join('|');
    [].forEach.call(khung, function (k) {
      if (k.getAttribute('data-n4-thu-dau') === dau) return;      /* không đổi → để yên (đang nghe dở không bị dựng lại) */
      k.setAttribute('data-n4-thu-dau', dau);
      var co = k.querySelector('.n4ThuNghe'), trong = k.querySelector('.n4ThuTrong');
      if (co) co.remove();
      if (trong) trong.hidden = !!ds.length;
      if (!ds.length) return;
      var hop = D.createElement('div'); hop.className = 'n4ThuNghe';
      ds.forEach(function (u) {
        var a = D.createElement('audio');
        a.controls = true; a.preload = 'metadata'; a.setAttribute('data-tn', '1'); a.style.width = '100%'; a.src = u;
        hop.appendChild(a);
      });
      k.insertBefore(hop, k.firstChild);
    });
  }
  function chay() { try { ve(); } catch (e) {} }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', chay); else chay();
  setInterval(function () { if (!D.hidden) chay(); }, 1500);
})(window, document);

/* ── khoi_t08.js ── */
/* ==VA-T08HAIMAU-01-12== mẫu T08 slide đọc: khung bài đọc / khung câu hỏi hai màu nền (thầy góp 01/12). Chỉ trang bài A2 (body[data-lesson^="A2"]).
   CSS = va_t08haimau.CSS_W (bộ chọn trang em mạnh hơn luật có sẵn của trang) — sửa ở đó rồi chép lại vào đây. */
(function (D) {
  function dat() {
    if (D.getElementById('VA-T08HAIMAU-css')) return;
    var b = D.body; if (!b || !/^A2/i.test(b.getAttribute('data-lesson') || '')) return;
    var st = D.createElement('style'); st.id = 'VA-T08HAIMAU-css';
    st.textContent = "/* ==VA-T08HAIMAU-01-12== T08 hai màu khung */html body.student #page section.slide.rws:not(.lws):not(.vaT08) .rws-left{background:#22344b !important;border:1px solid rgba(255,255,255,.22) !important;}html body.student #page section.slide.rws:not(.lws):not(.vaT08) .rws-right{background:#173b44 !important;border:1px solid rgba(127,243,228,.5) !important;}html body.student #page section.slide.rws.paper:not(.lws):not(.vaT08) .rws-left{background:#fbf8f1 !important;border-color:#cfc7b6 !important;}html body.student #page section.slide.rws.paper:not(.lws):not(.vaT08) .rws-right{background:#eaf3f5 !important;border-color:#9fc3ca !important;}@media (max-width:820px){html body.student #page section.slide.rws:not(.lws):not(.vaT08) .rws-left{border-top:4px solid rgba(255,255,255,.35) !important;}html body.student #page section.slide.rws:not(.lws):not(.vaT08) .rws-right{border-top:4px solid #7ff3e4 !important;}html body.student #page section.slide.rws.paper:not(.lws):not(.vaT08) .rws-right{border-top-color:#3b9aa8 !important;}}";
    (D.head || D.documentElement).appendChild(st);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', dat); else dat();
  /* ==VA-T08CHENLAI-04-12== thầy 04/12 (ảnh điện thoại A2 RW Ch3 L1): bài đọc và câu hỏi vẫn CÙNG màu nền. Đo: trang gói dựng lại <head> sau khi
     file chung chạy → style chèn một lần bị mất (như VA-DTGON). Chèn lại khi load · 1,2 s · 4 s · mỗi khi <html> đổi con (head mới). */
  window.addEventListener('load', dat); setTimeout(dat, 1200); setTimeout(dat, 4000);
  try { var _moH = new MutationObserver(function(){ dat(); try { _moH.observe(D.documentElement, { childList: true }); } catch (e2) {} }); _moH.observe(D, { childList: true }); _moH.observe(D.documentElement, { childList: true }); } catch (e) {}   /* ==VA-RAOHTML5-19-12== */
})(document);

/* ── khoi_vongtoi.js ── */
/* ==VA-VONGTOI-01-12== hai nút «Round 1 · Round 2» trên slide game cuối buổi (🎧 Dictation · 🔎 Word Hunt): bấm → tới slide vòng kia.
   Thầy 01/12: «thêm nút để chuyển qua lại giữa 2 slide của 2 vòng game cả bài đọc lẫn bài nghe» · «dictation và word hunt».
   Nút mang data-toi-nhan="<data-label của slide đích>" — tìm slide theo NHÃN lúc bấm (trang em dời slide dictation trong giờ học, VA-DICTVITRI,
   nên số slide không cố định). Deck thầy: window.__denSlide(i) trên document.querySelectorAll('section.slide') (đặt __uiClickAt = 0 trước);
   trang em: #N trên '#page section.slide' + hashchange. Bắt ở pha capture (khối game có thể chặn click ở pha nổi). */
(function () {
  var W = window, D = document;
  if (W.__vongToi) return; W.__vongToi = 1;
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-toi-nhan]') : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var nhan = b.getAttribute('data-toi-nhan');
    var trang = !!D.getElementById('page') && typeof W.__denSlide !== 'function';
    var ds = [].slice.call(D.querySelectorAll(trang ? '#page section.slide' : 'section.slide'));
    var i = -1;
    for (var k = 0; k < ds.length; k++) if ((ds[k].getAttribute('data-label') || '') === nhan) { i = k; break; }
    if (i < 0) return;
    if (!trang) { W.__uiClickAt = 0; W.__denSlide(i); return; }
    try { location.hash = '#' + (i + 1); W.dispatchEvent(new HashChangeEvent('hashchange')); } catch (_) {}
  }, true);
})();

/* ── khoi_giokhoa.js ── */
/* ==VA-GIOKHOA-02-12== khoá «hết giờ» chỉ cai ĐÚNG slide đã bấm giờ — không khoá cả trang (trang em A1 · A2 · B1, file chung)
   Thầy 02/12: «Khi chơi game lại thì đồng hồ đếm lại từ đầu đúng ra phải tương đương với việc đồng hồ các bài khác đếm lại, học sinh vẫn nộp được …
   bấm bắt đầu buổi xong cho dù trước đó đồng hồ hết giờ … học sinh vẫn nộp được chứ.»
   Gốc (đo 01/12, A2-26092): thầy bấm ⏱ ở một slide, hết giờ → deck gửi mãi gio.het:1 (tới khi bấm giờ mới / ↺) → trang em đặt __hetGioLop = true cho
   MỌI slide → bộ nộp chặn cả game Dictation và mọi phần làm sau. Luật cũ (VA-GIONGOAI 27/08) cố ý giữ khoá khi thầy sang slide khác để em ngồi lại
   slide cũ không nộp muộn được — luật ấy vẫn giữ, nhưng CHỈ cho slide đã bấm giờ.
   Cách làm: khi đồng hồ đang chạy (chưa hết) và thầy ở đúng slide ấy (ng:0) → nhớ slide em đang mở = slide bấm giờ (theo mã lượt giờ).
   Thay cờ window.__hetGioLop bằng getter: trả true CHỈ KHI em đang ở slide bấm giờ của lượt ấy (chưa biết slide nào thì giữ luật cũ: khoá khi thầy
   còn ở slide ấy, thả khi thầy đã sang slide khác). Mọi mã cũ đọc/ghi cờ ấy không phải sửa. Ở nhà (?nha=1) trang tự không khoá như cũ. */
(function (W, D) {
  if (W.__gioKhoa) return; W.__gioKhoa = 1;
  var giaTri = !!W.__hetGioLop, slideGio = {};
  function dang() { var ds = D.querySelectorAll('#page section.slide'); for (var i = 0; i < ds.length; i++) if (ds[i].classList.contains('on')) return i; return -1; }
  try {
    Object.defineProperty(W, '__hetGioLop', {
      configurable: true,
      get: function () {
        if (!giaTri) return false;
        var g = W.__gioThay, ma = g && g.ma;
        if (ma && slideGio.hasOwnProperty(ma)) return dang() === slideGio[ma];
        return !W.__gioAn;
      },
      set: function (v) { giaTri = !!v; }
    });
  } catch (e) { return; }
  setInterval(function () {
    var g = W.__gioThay;
    if (g && g.ma && !g.het && !W.__gioAn) { var k = dang(); if (k >= 0) slideGio[g.ma] = k; }
  }, 300);
  W.__gioKhoaSlide = function () { return slideGio; };   /* để nút 🩺 / bài kiểm đọc */
})(window, document);

/* ── khoi_gapmo.js ── */
/* ==VA-GAPMO-02-12== · trang em: khối gập <details class="gmGoi" data-gm="…"> mở/gập THEO THẦY.
   Thầy 02/12: «thầy bấm trên deck thầy thì … cũng bung ra theo trên máy em. Mặc định để ẩn cho gọn.»
   Deck gửi danh sách khối đang mở trong trường gy.gm của dòng chiếu BOARD-…-SLIDE (khuôn VA-GOIYKW: «a,b»).
   Chỉ làm theo khi danh sách ĐỔI — giữa hai lần thầy bấm, em tự mở/gập được. Trang không có .gmGoi thì im. */
(function(){
  var W = window, D = document;
  if (W.__gapMoEm) return; W.__gapMoEm = 1;
  var cu = null;
  function ap(ds){
    var mo = {}; String(ds || '').split(',').forEach(function(k){ if (k) mo[k] = 1; });
    [].forEach.call(D.querySelectorAll('details.gmGoi[data-gm]'), function(d){ d.open = !!mo[d.getAttribute('data-gm')]; });
  }
  function boc(){
    var g = W.__goiYAp;
    if (!g || g.__gm || !D.querySelector('details.gmGoi')) return;
    var f = function(gy){
      try {
        if (gy && ('gm' in gy)) { var v = String(gy.gm || ''); if (v !== cu) { cu = v; ap(v); } }
      } catch (_){}
      return g.apply(this, arguments);
    };
    f.__gm = 1; if (g.__nl) f.__nl = 1; W.__goiYAp = f;
  }
  boc(); setInterval(boc, 1000);
})();

/* ── khoi_imting.js ── */
/* ==VA-IMTING-02-12== MÁY EM KHÔNG KÊU «ting» KHI ĐIỂM ĐỘI TĂNG.
   Thầy 02/12: «mỗi bạn nộp bài không những trên deck thầy có tiếng mà deck học sinh cũng có tiếng rất khó chịu».
   Nguồn tiếng: khối VA-TINGEM-28-08 trong từng trang (window.__keuTing) — khối đọc điểm đội gọi W.__keuTing(số điểm tăng) mỗi lần bạn khác nộp.
   File chung chạy (defer) SAU mọi khối trong trang → thay __keuTing bằng hàm im. Deck thầy vẫn kêu (không nạp file này). */
(function () {
  if (window.__imTing) return; window.__imTing = 1;
  window.__keuTing = function () { return 0; };
})();

/* ── khoi_dtgon.js ── */
/* ==VA-DTGON-04-12== ĐIỆN THOẠI: NÚT NỔI KHÔNG CHE CHỮ · THANH 4 BƯỚC NÓI KHÔNG GÃY CHỮ.
   Gemini soi LS Ch1 L1 · LS Ch3 L1–L3 (04/12, «nên sửa» — luật tràn/che): nút nổi «📋 Phiếu tổng kết» (button[data-lb-tren]) và
   «📖 Tra từ» (#ttNut) đè chữ câu hỏi ở mép dưới; thanh n4Tabs đè nhãn kick và bẻ chữ «prepar/e», «answe/r». Thầy 04/12: «làm ngay».
   Chỉ màn ≤ 700px, chỉ trang học (body.student): nút nổi gọn lại + slide có thêm khoảng đệm cuối để cuộn chữ lên khỏi nút;
   chữ trong ô bước không bẻ giữa từ, thanh bước cách nhãn trên 12px. Deck thầy không nạp file chung → không đổi. */
(function () {
  var D = document, CSS;
  /* ⚠ Trang gói (bundler) dựng lại <head> SAU khi file chung chạy → style chèn sớm bị mất (đo 04/12: ADDED rồi biến mất, không ai remove()).
     Nên chèn lại khi load + vài nhịp sau + mỗi khi <html> đổi con (head mới). */
  function them() {
    if (D.getElementById('dtGonCss')) return;
    var st = D.createElement('style'); st.id = 'dtGonCss'; st.textContent = CSS;
    (D.head || D.documentElement).appendChild(st);
  }
  CSS = '@media (max-width:700px){'
    + 'html body.student button[data-lb-tren]{padding:6px 12px !important;font-size:14px !important;bottom:74px !important;opacity:.92}'
    + 'html body.student #ttNut{padding:2px 8px !important;min-height:30px !important;font-size:13px !important;opacity:.85}'
    + 'html body.student #page section.slide{padding-bottom:150px !important}'
    + 'html body.student #page .n4Tabs{margin-top:12px !important}'
    /* ==VA-DTGON2-05-12== Gemini M3G1 (K08 H03–H06): nút Phiếu gọn nữa ở ≤430px («📋 Phiếu», ~90px thay ~160px) ·
       H05 ngân hàng từ (#chips) ghim dưới thanh nền 56px khi cuộn tới câu cuối — khỏi cuộn lên xuống mỗi lần chạm từ. */
    + 'html body.student #page section.slide #chips{position:sticky;top:58px;z-index:15;background:rgba(13,27,46,.97);padding:6px 0 8px;margin-left:-4px;margin-right:-4px;padding-left:4px;padding-right:4px;border-bottom:1px solid rgba(255,255,255,.12)}'
    + 'html body.student #page .n4Tabs button b{white-space:nowrap !important;word-break:normal !important;overflow-wrap:normal !important;hyphens:none !important;font-size:11.5px !important;letter-spacing:-.2px}'
    + '}'
    + '@media (max-width:430px){html body.student button[data-lb-tren]{font-size:0 !important;padding:7px 12px !important}'
    + 'html body.student button[data-lb-tren]::before{content:"📋 Phiếu";font-size:13px;font-weight:800}}';
  them();
  window.addEventListener('load', them);
  setTimeout(them, 1200); setTimeout(them, 4000);
  try { var _moH = new MutationObserver(function(){ them(); try { _moH.observe(D.documentElement, { childList: true }); } catch (e2) {} }); _moH.observe(D, { childList: true }); _moH.observe(D.documentElement, { childList: true }); } catch (e) {}   /* ==VA-RAOHTML5-19-12== */
})();

/* ── khoi_dtkhuon.js ── */
/* ==VA-DTKHUON-04-12== KHUÔN TRANG HỌC TRÊN ĐIỆN THOẠI / MÁY TÍNH BẢNG (kế hoạch sửa khuôn, mục A — thầy «làm nhé» 04/12).
   Đo bằng Playwright 390px + 820px trên 55 trang A2 + mẫu A1/B1 (04/12):
   · bảng số liệu tràn mép phải (A2 RW Ch3 L4 «Think visually · screen» r=492; RW Ch4 L4 Soft skill) → bảng cuộn ngang, không cắt
   · thẻ .card flex không xuống dòng → khối .sub tràn (A1 RW Ch1 L2 Grammar, B1 RD T4P1L1) → .card xuống dòng, con co lại
   · dấu bản dựng #banDung (absolute TRONG #nav, đáy 1px) đè viền dưới thanh điều hướng 390px (Gemini A2LSC1L3-L0005) → thành
     tab nhỏ có nền ngay TRÊN mép thanh (top:-15px); #nav #banDung để thắng luật !important sẵn có (2 id)
   · ảnh cao hơn cả màn ở máy tính bảng 820px (A2 LS Ch3 L1 «Predict · the picture» h=869) → trần 60vh + object-fit:contain = vẫn thấy ĐỦ ảnh (giữ ý thầy
     25/09 VA-ANHDU «để ảnh đầy đủ», chỉ nhỏ lại); #page#page để thắng luật VA-ANHDU (max-height:none, nằm sau, trong body).
     CHỈ ảnh của luật ấy — trần chung cho mọi img nới mất trần 11rem… của ảnh khác (đo: ảnh to ra 506px)
   Hai cột (twocol/grid) đo KHÔNG hẹp ở 390px → không đụng. Chỉ trang học (body.student); deck thầy không nạp file chung.
   Trang gói dựng lại <head> sau khi file chung chạy → chèn lại như khoi_dtgon (load · 1,2 s · 4 s · MutationObserver). */
/* ==VA-DTNENSAFE2-12-12== thầy 17:50 (ảnh Zalo, bản thử 1): nhãn hết bị che nhưng dải tối 104px trống — trình duyệt Zalo báo safe-area ~48px mà KHÔNG có gì đè.
   → dải 56px + #page 6px như cũ; chỉ khi TOÀN MÀN (html:fullscreen) mới cộng env(safe-area-inset-top). */
/* ==VA-DTNENSAFE-12-12== thầy 12/12 17:18 (ảnh điện thoại, A2 RW Ch3 L3 slide 2 mở từ Zalo): dải nền tối điện thoại cao
   env(safe-area-inset-top)+56px nhưng #page thật chỉ chừa 6px (luật 58px bị luật sau «:not(.coBar) #page 6px» đè, đo 17:2x) → máy có safe-area (trình duyệt trong Zalo, tai thỏ) dải che nhãn đầu slide
   («ROUND 0 · GETTING STARTED»). #page#page chừa env(safe-area-inset-top)+6px (máy thường không đổi: nhãn top 60; giả lập safe-area 48: 60 → 108 > dải 104). */
(function () {
  var D = document, CSS = "@media (max-width:700px){html body.student #page section.slide table{display:block !important;max-width:100% !important;overflow-x:auto !important;-webkit-overflow-scrolling:touch}html body.student #page section.slide .card{flex-wrap:wrap !important}html body.student #page section.slide .card>*{min-width:0 !important;max-width:100% !important}html body.student #nav #banDung{position:absolute !important;left:50% !important;transform:translateX(-50%) !important;bottom:auto !important;top:-15px !important;height:auto !important;line-height:13px !important;font-size:9px !important;padding:1px 8px !important;background:#0f2237 !important;border-radius:6px 6px 0 0 !important;margin:0 !important}}@media (max-width:1000px){html body.student #page#page section.slide .grid:has(.win) .card>img,html body.student #page#page section.slide .grid:has(.note) .card>img{max-height:60vh !important;object-fit:contain !important}}@media (max-width:430px){html body.student #nav #theoNut{font-size:0 !important;overflow:hidden}html body.student #nav #theoNut::before{content:'🔗' !important;font-size:19px !important;display:inline !important}}@media (max-width:700px){html body.student #page section.slide .qopt.inline{min-width:44px;justify-content:center}}html body.student.kbMo #page{padding-bottom:45vh !important}@media (max-width:700px){html body.student::before{content:'';position:fixed;left:0;right:0;top:0;height:56px;background:rgba(6,20,34,.96);border-bottom:1px solid rgba(255,255,255,.14);z-index:65;pointer-events:none}html body.student #page{padding-top:58px !important}html:fullscreen body.student::before{height:calc(env(safe-area-inset-top,0px) + 56px) !important}html:fullscreen body.student:not(.coBar) #page#page{padding-top:calc(env(safe-area-inset-top,0px) + 6px) !important}}@media (max-width:700px){html body.student #abar{z-index:66 !important}}@media (max-width:430px){html body.student #nav #cSend{font-size:14px !important;font-weight:800 !important;background:#f4c04f !important;color:#1a0a26 !important;border-color:#f4c04f !important}}@media (max-width:700px){html body.student:not(.kbMo) #page{padding-bottom:calc(var(--navh,64px) + 96px) !important}}html body.student.kbMo #ttNut{display:none !important}";
  function them() {
    if (D.getElementById('dtKhuonCss')) return;
    var st = D.createElement('style'); st.id = 'dtKhuonCss'; st.textContent = CSS;
    (D.head || D.documentElement).appendChild(st);
  }
  /* ==VA-DTGO-04-12== ChatGPT soi mẫu đợt 1 tin 2 (N03 G4): điện thoại mở bàn phím → thanh nghe cố định phủ đầu câu đang gõ.
     Lấy nét ô gõ (≤900px, trang học) → đo thanh cố định trên/dưới bằng elementFromPoint (không quét cả DOM), rồi cuộn để
     CẢ câu (.qitem/.crow/.qline/.tfrow) nằm giữa hai thanh; câu cao hơn chỗ trống thì giữ ô gõ thấy được. Đo lại khi bàn phím bật xong.
     (Gemini M1G1 N03) thêm: lúc đang gõ body.kbMo đệm đáy #page 45vh để ô ở CUỐI trang cũng cuộn lên được; ≤430px #theoNut gọn (A1 thiếu khối
     VA-NAVGON nên in «Theo thầy» hai lần); chip .qopt.inline rộng tối thiểu 44px (nút i–vi đo 36px).
     ==VA-DTNEN-05-12== (Gemini M1G1 D04 · thầy duyệt ảnh thử 05/12) ≤700px: thanh nền tối 56px phía trên (body::before, z 65 — dưới nút
     tròn bút/hoàn tác/tẩy z 9000 và «Vào lớp»), #page đệm trên 58px → chữ cuộn không lọt sau các nút nổi.
     ==VA-DTNENNGHE-12-12== (thầy 12/12 ảnh điện thoại «tối thui»): dải nền z 65 phủ nửa trên thanh nghe #abar (z 60) → ≤700px #abar z 66 (dải nằm dưới thanh).
     ==VA-DTGEM2-05-12== (Gemini M2G1) ≤430px nút «📤 Nộp bài» A1 vàng như A2/B1 (A1 thiếu luật VA-NAVGON) · ≤700px đệm đáy #page thêm 96px để
     câu cuối cuộn lên khỏi nút nổi «📋 Phiếu tổng kết» (đáy 74px) · đang gõ thì ẩn nút 📖 #ttNut (đè câu khi bàn phím mở). */
  function coDinh(el) { for (var k = 0; el && el !== D.body && k < 12; el = el.parentElement, k++) { var p = getComputedStyle(el).position; if (p === 'fixed' || p === 'sticky') return el; } return null; }
  function bien() {
    var vv = window.visualViewport, h = vv ? vv.height : innerHeight, w = innerWidth, tren = 0, duoi = h, seen = [];
    [2, 24, 48, 72, 96, 130].forEach(function (y) { var e = coDinh(D.elementFromPoint(w / 2, y)); if (e && seen.indexOf(e) < 0) { seen.push(e); var r = e.getBoundingClientRect(); if (r.bottom < h * .45) tren = Math.max(tren, r.bottom); } });
    [2, 24, 48, 72].forEach(function (d) { var e = coDinh(D.elementFromPoint(w / 2, h - d)); if (e && seen.indexOf(e) < 0) { seen.push(e); var r = e.getBoundingClientRect(); if (r.top > h * .55) duoi = Math.min(duoi, r.top); } });
    return [tren, duoi];
  }
  function cuon(el, dy) {
    for (var p = el.parentElement; p && p !== D.body; p = p.parentElement) { var o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 4) { p.scrollTop += dy; return; } }
    window.scrollBy(0, dy);
  }
  function dat(o) {
    if (!o || !D.body || !D.body.classList.contains('student') || innerWidth > 900 || !o.getBoundingClientRect) return;
    var cau = o.closest('.qitem,.crow,.qline,.tfrow') || o, b = bien(), r = cau.getBoundingClientRect(), ri = o.getBoundingClientRect(), dy = 0, cho = b[1] - b[0] - 16;
    if (r.height <= cho) { if (r.top < b[0] + 8) dy = r.top - b[0] - 8; else if (r.bottom > b[1] - 8) dy = r.bottom - b[1] + 8; }
    else { if (ri.top < b[0] + 8) dy = ri.top - b[0] - 8; else if (ri.bottom > b[1] - 8) dy = ri.bottom - b[1] + 8; }
    if (Math.abs(dy) > 2) cuon(cau, dy);
  }
  D.addEventListener('focusin', function (e) {
    var o = e.target; if (!o || !/^(INPUT|TEXTAREA|SELECT)$/.test(o.tagName) || !o.closest('section.slide')) return;
    if (innerWidth <= 900 && D.body && D.body.classList.contains('student') && o.tagName !== 'SELECT') { D.body.classList.add('kbMo'); o.addEventListener('blur', function bo() { o.removeEventListener('blur', bo); setTimeout(function () { if (!D.activeElement || !/^(INPUT|TEXTAREA)$/.test(D.activeElement.tagName)) D.body.classList.remove('kbMo'); }, 200); }); }
    setTimeout(function () { dat(o); }, 350);
    var vv = window.visualViewport; if (vv) { var mot = function () { vv.removeEventListener('resize', mot); setTimeout(function () { if (D.activeElement === o) dat(o); }, 120); }; vv.addEventListener('resize', mot); setTimeout(function () { vv.removeEventListener('resize', mot); }, 1500); }
  }, true);
  them();
  window.addEventListener('load', them);
  setTimeout(them, 1200); setTimeout(them, 4000);
  try { var _moH = new MutationObserver(function(){ them(); try { _moH.observe(D.documentElement, { childList: true }); } catch (e2) {} }); _moH.observe(D, { childList: true }); _moH.observe(D.documentElement, { childList: true }); } catch (e) {}   /* ==VA-RAOHTML5-19-12== */
})();

/* ── khoi_khoatscb.js ── */
/* ==VA-KHOATSCB-05-12== 📜 LỜI THOẠI BÀI NGHE: TRÊN LỚP khoá tới khi THẦY CÔNG BỐ đáp án · Ở NHÀ (?nha=1) khoá tới khi EM NỘP.
   Thầy chốt 05/12 (phiên soát A1 LS Ch1 L1: trang em không chặn nút Transcript — bấm là đọc được đáp án trước khi nghe):
   «Transcript → Khoá tới khi công bố».
   · Cửa chặn: nút #aTs (thanh nghe) và nút .aud[data-script] trên slide — bắt ở pha capture trên window, như VA-KHOATS-30-10.
   · Phần nghe = slide .lws (hoặc có .aud[data-script]) mang [data-qn], đứng TRƯỚC slide «Bài tập về nhà» (cùng luật VA-KHOATS).
   · TRÊN LỚP: mở khi MỌI slide nghe có ít nhất một câu thầy đã công bố (sổ W.__congLo.daLo — theo lớp + buổi, Bắt đầu buổi là trắng).
     Không có W.__congLo (trang cũ) → dùng luật nộp như ở nhà (không khoá chặt hơn khi không đo được công bố).
   · Ở NHÀ: mở khi MỌI slide nghe có ít nhất một câu trong bài nộp (hs:danop:<bài>) — cùng luật VA-KHOATS.
   · Luôn mở: máy thầy (body.ans) · bài không có slide nghe có câu · bảng lời thoại đang mở (để em bấm đóng).
   · Trang A2/B1 còn khối cũ VA-KHOATS-30-10 trong trang (khoá tới khi nộp, cả trên lớp): khối ấy chạy TRƯỚC; khối này chặn thêm
     điều kiện công bố. Trang A1 chưa có khối cũ → khối này lo cả hai.
   ==VA-KHOATSNHA-24-12== (#365 ①) BÀI NGHE Ở NHÀ khoá theo chính nó. Trước đây slide nghe đứng SAU «Bài tập về nhà» không được tính, nên
     lời thoại của nó mở sẵn từ đầu (A2 LS Ch2 L2, Ch4 L2, B2 LS Ch8 L3) hoặc mở ngay khi xong phần trên lớp (Ch2 L4, Ch3 L4, Ch4 L4, Ch5–Ch7 …).
     · Dòng thoại của một tệp tiếng ẩn tới khi MỌI slide nghe ở nhà dùng tệp ấy có câu trong bài nộp (hoặc thầy đã công bố).
     · Tệp dùng chung với slide nghe trên lớp: TRÊN LỚP vẫn mở theo công bố như cũ (thầy còn chữa bài); chỉ Ở NHÀ mới khoá lại.
     · Em bấm số câu đã nộp thì dòng chứa đáp án câu ấy (p.cl-hl) vẫn hiện. Không thêm thẻ <p> nào: data-loi đếm theo thứ tự <p>.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_khoatscb.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_khoatscb.js */
(function(){
  var W = window, D = document;
  if (W.__khoaTsCB) return;
  function bai(){ try { return (D.body && D.body.getAttribute('data-lesson')) || 'bai'; } catch (e) { return 'bai'; } }
  function oNha(){
    if (W.__oNha) return true;
    try { return new URLSearchParams(location.search).get('nha') === '1'; } catch (e) { return false; }
  }
  function thay(){ try { return D.body.classList.contains('ans'); } catch (e) { return false; } }
  function slideNghe(){
    var out = [], secs = [].slice.call(D.querySelectorAll('section.slide'));
    for (var i = 0; i < secs.length; i++) {
      var sc = secs[i];
      if (/Bài tập về nhà/.test(sc.getAttribute('data-label') || '')) break;
      if (!sc.classList.contains('lws') && !sc.querySelector('.aud[data-script]')) continue;
      if (sc.querySelector('[data-qn]')) out.push(sc);
    }
    return out;
  }
  function dsNop(){
    try { var x = localStorage.getItem('hs:danop:' + bai()); if (!x || x.charAt(0) !== '[') return []; var a = JSON.parse(x); return (a && a.length) ? a.map(String) : []; }
    catch (e) { return []; }
  }
  function qnCua(sc){ return [].map.call(sc.querySelectorAll('[data-qn]'), function(k){ return String(k.getAttribute('data-qn')); }); }
  function soCau(sc){
    var so = [].map.call(sc.querySelectorAll('.qno'), function(k){ return parseInt(k.textContent, 10); }).filter(function(n){ return n > 0; });
    return so.length ? Math.min.apply(null, so) + (so.length > 1 ? '–' + Math.max.apply(null, so) : '') : '';
  }
  function congBoCo(){ var c = W.__congLo; return !!(c && typeof c.daLo === 'function'); }
  function daCongBo(sc){
    var c = W.__congLo;
    return [].some.call(sc.querySelectorAll('[data-qn]'), function(k){ try { return !!c.daLo(k); } catch (e) { return false; } });
  }
  function daNop(sc, ds){ return qnCua(sc).some(function(q){ return ds.indexOf(q) >= 0; }); }
  /* trả danh sách slide nghe CÒN KHOÁ (rỗng = mở) */
  function conKhoa(){
    if (thay()) return [];
    var ss = slideNghe(); if (!ss.length) return [];
    if (oNha() || !congBoCo()) { var ds = dsNop(); return ss.filter(function(sc){ return !daNop(sc, ds); }); }
    return ss.filter(function(sc){ return !daCongBo(sc); });
  }
  function moDuoc(){ return conKhoa().length === 0; }
  /* ==VA-KHOATSNHA-24-12== */
  function tenTep(x){ return String(x || '').split('/').pop().replace(/[_-]cham(?=\.)/, '').replace(/\.[a-z0-9]+(\?.*)?$/i, ''); }
  function tepCua(sc){
    var r = [];
    [].forEach.call(sc.querySelectorAll('.aud[data-file]'), function(a){ var f = tenTep(a.getAttribute('data-file')); if (f && r.indexOf(f) < 0) r.push(f); });
    return r;
  }
  function ngheNha(){
    var out = [], nha = false;
    [].forEach.call(D.querySelectorAll('section.slide'), function(sc){
      if (/Bài tập về nhà/.test(sc.getAttribute('data-label') || '')) { nha = true; return; }
      if (nha && (sc.classList.contains('lws') || sc.querySelector('.aud[data-script]')) && sc.querySelector('[data-qn]')) out.push(sc);
    });
    return out;
  }
  function xong(sc, ds){ return daNop(sc, ds) || (congBoCo() && daCongBo(sc)); }
  /* {tệp: [slide nghe ở nhà chưa nộp]} — tệp nào có mặt ở đây thì dòng thoại của nó còn ẩn */
  function khoaTep(){
    var k = {}, nha = thay() ? [] : ngheNha(); if (!nha.length) return k;
    var ds = dsNop(), lop = {};
    if (!oNha()) slideNghe().forEach(function(sc){ tepCua(sc).forEach(function(f){ lop[f] = 1; }); });
    nha.forEach(function(sc){
      if (xong(sc, ds)) return;
      tepCua(sc).forEach(function(f){ if (!lop[f]) (k[f] = k[f] || []).push(sc); });
    });
    return k;
  }
  function loiNha(ss){
    var so = ss.map(soCau).filter(Boolean).join(', ');
    return so ? '🔒 Làm và nộp câu ' + so + ' rồi mới xem lời thoại nhé. · Submit Questions ' + so + ' first to see the script.'
              : '🔒 Nộp bài trước rồi mới xem lời thoại nhé. · Submit your answers first to see the script.';
  }
  var dauPhu = '';
  function phu(){
    var bang = D.getElementById('script'); if (!bang) return;
    var k = khoaTep(), dau = Object.keys(k).map(function(f){ return f + ':' + k[f].map(soCau).join('+'); }).join('|');
    if (dau === dauPhu) return;
    dauPhu = dau;
    [].forEach.call(bang.querySelectorAll('.tsKhoaBao'), function(b){ b.parentNode.removeChild(b); });
    if (!D.getElementById('tsKhoaCss')) {
      var c = D.createElement('style'); c.id = 'tsKhoaCss';
      c.textContent = '#script p.tsKhoa:not(.cl-hl){display:none !important}'
        + '#script .tsKhoaBao{margin:10px 0;padding:10px 14px;border-radius:10px;border:1px solid rgba(248,201,92,.6);background:#2a2105;color:#f8c95c;font-size:16px;line-height:1.4}';
      (D.head || D.documentElement).appendChild(c);
    }
    var co = {};
    [].forEach.call(bang.querySelectorAll('p[data-af]'), function(p){
      var af = p.getAttribute('data-af'), f = tenTep(af), kh = !!k[f];
      p.classList.toggle('tsKhoa', kh);
      if (!kh || co[f]) return;
      co[f] = 1;
      var b = D.createElement('div'); b.className = 'tsKhoaBao'; b.setAttribute('data-af', af); b.textContent = loiNha(k[f]);
      b.style.display = p.style.display;                       /* bảng đang lọc theo bản ghi khác (VA-LOCLOI) thì lời nhắc cũng ẩn theo */
      p.parentNode.insertBefore(b, p);
    });
  }
  /* slide nghe ở nhà mà nút này mở lời thoại; chưa nộp câu nào của slide ấy thì trả chính nó */
  function nhaKhoa(nut){
    if (thay()) return null;
    var sc = nut.id === 'aTs' ? D.querySelector('#page > section.slide.on') : nut.closest('section.slide');
    return sc && ngheNha().indexOf(sc) >= 0 && !xong(sc, dsNop()) ? sc : null;
  }
  function dangMo(){ var sc = D.getElementById('script'); return !!(sc && !sc.hasAttribute('hidden')); }
  function loi(){
    var k = conKhoa(), so = k.map(soCau).filter(Boolean).join(', ');
    if (oNha() || !congBoCo())
      return so ? '🔒 Làm và nộp câu ' + so + ' rồi mới xem lời thoại nhé. · Submit Questions ' + so + ' first to see the script.'
                : '🔒 Nộp bài trước rồi mới xem lời thoại nhé. · Submit your answers first to see the script.';
    return '🔒 Lời thoại mở sau khi thầy công bố đáp án' + (so ? ' câu ' + so : '') + '. · The script opens after your teacher shows the answers.';
  }
  var hen = 0;
  function bao(chu){
    var o = D.getElementById('khoaTsBao');
    if (!o) {
      o = D.createElement('div'); o.id = 'khoaTsBao';
      o.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;max-width:92vw;'
        + 'background:#2a2105;color:#f8c95c;border:1px solid rgba(248,201,92,.6);border-radius:12px;'
        + 'padding:10px 16px;font-size:16px;line-height:1.4;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.4)';
      D.body.appendChild(o);
    }
    o.textContent = chu || loi(); o.style.display = 'block';
    clearTimeout(hen); hen = setTimeout(function(){ o.style.display = 'none'; }, 2800);
  }
  function chan(e){
    var t = e.target && e.target.closest && e.target.closest('#aTs, .aud[data-script]');
    if (!t) return;
    phu();
    if (dangMo()) return;
    var nk = nhaKhoa(t);                                       /* VA-KHOATSNHA-24-12 */
    if (!nk && moDuoc()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.type === 'click') bao(nk ? loiNha([nk]) : '');
  }
  W.addEventListener('click', chan, true);
  W.addEventListener('pointerdown', chan, true);
  /* nút đang khoá thì mờ đi + 🔒 trong title (nhìn là biết, khỏi bấm thử) */
  function ve(){
    var khoaLop = !moDuoc();
    phu();
    [].forEach.call(D.querySelectorAll('#aTs, .aud[data-script]'), function(b){
      var nk = nhaKhoa(b), khoa = khoaLop || !!nk;             /* VA-KHOATSNHA-24-12 */
      b.style.opacity = khoa ? '.55' : '';
      if (khoa) b.setAttribute('title', '🔒 ' + (nk ? loiNha([nk]) : loi())); else if ((b.getAttribute('title') || '').indexOf('🔒') === 0) b.removeAttribute('title');
    });
  }
  setInterval(ve, 2000);
  if (D.readyState !== 'loading') setTimeout(ve, 300); else D.addEventListener('DOMContentLoaded', ve);
  W.__khoaTsCB = { moDuoc: moDuoc, conKhoa: conKhoa, loi: loi, khoaTep: khoaTep, phu: phu, ban: 'VA-KHOATSNHA-24-12' };
})();

/* ── khoi_whcuon.js ── */
/* ==VA-WHCUON-06-12== ==VA-WHCUON2-06-12== ==VA-WHCUON3-06-12== WORD HUNT trên máy em (điện thoại): dòng yêu cầu + đồng hồ ĐỨNG YÊN, chỉ BÀI ĐỌC cuộn bên trong.
   Thầy 06/12 (ảnh điện thoại A2 RW Ch3 L1 slide 15 · 21): «chạm giữa bài đọc không cho phép kéo lên xuống» · «cố định phần này lại đừng cho cuộn
   khuất mất nhé» (khoanh dòng yêu cầu 25) · «hiện đồng hồ đếm ngược trên deck học sinh nữa nhé».
   Đo (trình duyệt 375×812, câu 26 đang chơi): VA-WHCODINH-29-11 đặt trần chiều cao đoạn văn = màn − thanh dưới − 250px (đoán) → thực tế đoạn
   văn tràn 115px xuống dưới thanh dưới, CẢ TRANG phải cuộn (tài liệu 1280px trên màn 812) → dòng yêu cầu và dòng đồng hồ «Lượt N/5 · ⏱ …»
   (có sẵn, nằm trên cùng) bị cuộn khuất dưới thẻ tên; đoạn văn lại không tràn bên trong nên kéo trên nó không cuộn được gì.
   Chữa (chỉ máy em trên lớp, đang chơi một câu): mỗi 300ms ① kéo trang về để dòng đồng hồ nằm ngay dưới thẻ tên trên cùng (nếu có);
   ② đặt trần đoạn văn = mép trên thanh dưới − 34px (dấu bản dựng) − vị trí đoạn văn → cả slide vừa một màn, đoạn văn tự cuộn bên trong
   (kéo trên bài đọc = cuộn bài đọc), dòng yêu cầu không bao giờ khuất; ③ dòng đồng hồ to, màu vàng. Hết câu / rời slide → trả lại như cũ.
   Không đụng deck thầy (.dictThay), không đụng ở nhà (?nha=1 — không có lượt chơi đồng bộ). */
(function () {
  var W = window, D = document;
  if (W.__whCuon) return; W.__whCuon = 1;
  var st = D.createElement('style'); st.id = 'VA-WHCUON-06-12';
  st.textContent = '.dictSlide[data-dict-kieu="tim"].dictMot:not(.dictThay) .dictEm{font-size:20px !important;font-weight:800 !important;color:#ffd77a !important;margin:4px 0 6px !important;line-height:1.3 !important;}'
    + '.dictSlide[data-dict-kieu="tim"].dictMot:not(.dictThay) .dictEm b{font-size:1.35em;padding:0 .25em;border-radius:8px;background:rgba(255,215,122,.18);}'
    + '.dictSlide[data-dict-kieu="tim"].dictMot:not(.dictThay) .dictEm.het{color:#ffb4a8 !important;}'
    + '.dictSlide[data-dict-kieu="tim"] .whDoan.whCuon{overflow-y:auto !important;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain;}';
  (D.head || D.documentElement).appendChild(st);
  /* ==VA-WHVUA-23-12== «đưa find Apple Pay đặt cùng hàng với số 17 để tiết kiệm không gian nữa nhé»: số câu và «Find: …» chung một hàng. Bản đầu chỉ A2 RW Ch1 L4; thầy duyệt 23/12 21:03 (VIEC #315 d) → mọi bài */
  var st2 = D.createElement('style'); st2.id = 'VA-WHVUA-23-12';
  st2.textContent = 'html body.student .dictSlide[data-dict-kieu="tim"]:not(.dictThay) .dictRow .dictDau{display:inline-flex !important;width:auto !important;flex:none !important;margin:0 .15em 0 0 !important;vertical-align:middle}'
    + 'html body.student .dictSlide[data-dict-kieu="tim"].dictMot:not(.dictThay) .dictRow.dictDang{margin-top:4px !important;padding:6px 12px !important}'
    + 'html body.student .dictSlide[data-dict-kieu="tim"].dictMot:not(.dictThay) .dictEm{font-size:17px !important;white-space:nowrap;overflow:hidden}';   /* dòng đồng hồ gọn một hàng */
  /* VA-WHCUON2 (ChatGPT soi 06/12): KHÔNG kéo trang mỗi 300ms nữa — chỉ căn khi câu đổi / màn đổi cỡ và không lúc em đang chạm;
     trả lại ĐÚNG giá trị max/min-height cũ; màn quá thấp (ngang, bàn phím) → bỏ khung cuộn, để trang cuộn bình thường. */
  /* VA-WHCUON3 (Gemini soi 06/12): căn lại khi đổi CÂU (kể cả cùng đoạn văn) · màn thấp đã thử rồi thì không kéo lại mỗi nhịp · timer chạm không chồng nhau */
  var dangDat = null, cu = null, cham = false, tCham = 0, daCan = '';
  D.addEventListener('touchstart', function () { clearTimeout(tCham); cham = true; }, { passive: true, capture: true });
  D.addEventListener('touchend', function () { clearTimeout(tCham); tCham = setTimeout(function () { cham = false; }, 400); }, { passive: true, capture: true });
  D.addEventListener('touchcancel', function () { clearTimeout(tCham); cham = false; }, { passive: true, capture: true });
  function traLai() { if (dangDat) { var s0 = dangDat.style; s0.removeProperty('max-height'); s0.removeProperty('min-height');
      if (cu) { if (cu.mx) s0.setProperty('max-height', cu.mx, cu.mxp); if (cu.mn) s0.setProperty('min-height', cu.mn, cu.mnp); }
      s0.removeProperty('font-size'); s0.removeProperty('line-height');   /* VA-WHVUA */
      dangDat.classList.remove('whCuon'); dangDat = null; cu = null; } }
  function tren() {                                    /* mép dưới các thanh cố định trên cùng (thẻ tên em) */
    var m = 0;
    [].forEach.call(D.querySelectorAll('body > *, #stuBar, .stuChip, [class*="stu"]'), function (x) {
      try { var k = getComputedStyle(x); if (k.position !== 'fixed' && k.position !== 'sticky') return; var b = x.getBoundingClientRect(); if (b.top < 12 && b.height > 20 && b.height < 160 && b.bottom > m) m = b.bottom; } catch (e) {}
    });
    return m;
  }
  function duoi() {
    var n = D.querySelector('nav'), t = W.innerHeight;
    try { if (n && getComputedStyle(n).position === 'fixed') t = Math.min(t, n.getBoundingClientRect().top); } catch (e) {}
    return t - 34;
  }
  /* ==VA-WHVUA-23-12== thầy 23/12 (ảnh điện thoại A2 RW Ch1 L4, câu «transaction limit»): «tận dụng cả khoảng trống dưới này nữa nhé. Cần tìm chữ transaction limit nhưng nếu
     học sinh không cuộn sẽ không thấy vì nó bị che.» Đo trên máy thầy: dải đen trên cùng (body::before, 56px) không được tính → dòng đồng hồ trốn dưới dải ấy, và ô bài đọc hụt
     khoảng 110px phía dưới. Nay: ① tính cả dải đen, căn lại tối đa 4 lần mỗi câu; ② mỗi nhịp kéo ô bài đọc xuống sát thanh dưới (không cuộn trang); ③ đoạn trích còn dài hơn ô thì
     dãn dòng hẹp lại rồi giảm cỡ chữ từng nửa px (không dưới 15px) cho đến khi thấy ĐỦ CẢ ĐOẠN, khỏi cuộn. Thầy duyệt 23/12 21:03 → mọi bài. */
  var vuaKhoa = '', vuaKeo = 0, vuaH = 0;
  function trenThat() { var m = tren(); try { var g = getComputedStyle(D.body, '::before'), h = parseFloat(g.height) || 0; if (g.position === 'fixed' && (parseFloat(g.top) || 0) <= 0 && h < 160) m = Math.max(m, h); } catch (e) {} return m; }
  function duoiThat() { var t = duoi(), n = D.getElementById('ttNut'); try { if (n && getComputedStyle(n).position === 'fixed') { var b = n.getBoundingClientRect(); if (b.height && b.top > W.innerHeight / 2 && b.left < W.innerWidth / 2) t = Math.min(t, b.top + 4); } } catch (e) {} return t; }
  function vuaChu(d) {
    var k = d.style, f = 0; k.removeProperty('font-size'); k.removeProperty('line-height'); f = parseFloat(getComputedStyle(d).fontSize) || 17;
    function du() { return d.scrollHeight <= d.clientHeight + 1; }
    if (du()) return; k.setProperty('line-height', '1.5', 'important'); if (du()) return; k.setProperty('line-height', '1.42', 'important');
    while (!du() && f > 15) { f -= .5; k.setProperty('font-size', f + 'px', 'important'); }
  }
  function vua(s, d, khoa) {
    if (khoa !== vuaKhoa) { vuaKhoa = khoa; vuaKeo = 0; vuaH = 0; }
    if (cham) return;
    var e = s.querySelector('.dictEm') || s.querySelector('.dictRow.dictDang'), lech = e ? e.getBoundingClientRect().top - (trenThat() + 6) : 0;
    if (Math.abs(lech) > 3 && vuaKeo < 4) { vuaKeo++; var y0 = W.scrollY; W.scrollBy({ top: lech, left: 0, behavior: 'instant' }); if (Math.abs(W.scrollY - y0) > 1) vuaH = 0; else vuaKeo = 4; }   /* trang không kéo được nữa thì thôi, đừng thử lại mỗi nhịp */
    var h = Math.floor(duoiThat() - d.getBoundingClientRect().top);
    if (h < 160) { traLai(); daCan = khoa; return; }   /* đang chơi mà màn thấp đi (xoay ngang, bàn phím): trả khung, để trang cuộn bình thường */
    if (Math.abs(h - vuaH) < 4) return;
    vuaH = h; d.style.setProperty('min-height', '0px', 'important'); d.style.setProperty('max-height', h + 'px', 'important'); d.classList.add('whCuon'); vuaChu(d);
  }
  function nhip() {
    if (D.getElementById('deck')) return;
    if (D.body) [st, st2].forEach(function (x) { if (!D.getElementById(x.id)) (D.head || D.documentElement).appendChild(x); });   /* trang gói dựng lại <head> sau khi khối chạy → thẻ style mất, phải gắn lại */
    if (/[?&]nha=1/.test(location.search)) return;
    var s = D.querySelector('section.slide.on.dictSlide[data-dict-kieu="tim"].dictMot:not(.dictThay)');
    var d = s && s.querySelector('.whDoan.whHien');
    if (!d) { traLai(); daCan = ''; return; }
    if (dangDat && dangDat !== d) traLai();
    var q = s.querySelector('.dictRow.dictDang'), vh = W.visualViewport ? Math.round(W.visualViewport.height) : W.innerHeight;
    if (!d.__whId) d.__whId = 'd' + Math.random().toString(36).slice(2);
    var khoa = d.__whId + '|' + (q ? q.getAttribute('data-qn') : '') + '|' + Math.round(vh / 40);
    if (dangDat === d) { vua(s, d, khoa); return; }   /* VA-WHVUA: từ nhịp thứ hai của mỗi đoạn */
    if (khoa === daCan || cham) return;
    daCan = khoa;
    var e = s.querySelector('.dictEm') || s.querySelector('.dictRow.dictDang');
    if (e) { var lech = e.getBoundingClientRect().top - (tren() + 6); if (Math.abs(lech) > 3) W.scrollBy(0, lech); }
    var h = Math.floor(duoi() - d.getBoundingClientRect().top);
    if (h < 160) { traLai(); return; }   /* không đủ chỗ → trang cuộn bình thường (daCan đã ghi → không kéo lại tới khi câu/màn đổi) */
    if (dangDat !== d) cu = { mx: d.style.getPropertyValue('max-height'), mxp: d.style.getPropertyPriority('max-height'), mn: d.style.getPropertyValue('min-height'), mnp: d.style.getPropertyPriority('min-height') };
    d.classList.add('whCuon'); d.style.setProperty('min-height', '0px', 'important');
    d.style.setProperty('max-height', h + 'px', 'important');
    dangDat = d;
  }
  setInterval(nhip, 300);
})();

/* ── khoi_ghinghe.js ── */
/* ==VA-GHINGHE-06-12== ==VA-GIONGAZ2-06-12== Ô GHI CHÚ / Ô VIẾT ✍ của em: nút «🔊 Listen» nghe CHÍNH câu em vừa viết bằng giọng Mỹ (Ava, Azure) — trang bài A1 · A2 · B1.
   Thầy 06/12: «Tạm thời cứ cho giọng Mỹ các câu các em tạo hoặc phần nào cần thiết thôi» → soát: 696 ô ghi chú (textarea.winTu) trên 135 trang
   chưa có nút nghe nào → «làm 1 và 2 nhé».
   · mỗi textarea.winTu (và ô ✍ trong .voHop) có MỘT nút «🔊 Listen» ngay dưới; ô trống → «✍ Write first»; đọc tối đa 400 ký tự đầu.
   · giọng: window.__azDoc nếu trang đã có (khối VA-GIONGAZ), không thì khối này tự dựng bản y hệt (vé /aztoken của worker nop-bai-noi, giữ 8 phút;
     mp3 giữ theo câu) → lỗi / hết lượt / quá 6 giây → giọng máy Mỹ tốt nhất có trên máy.
   · BỎ QUA ô đã có nút nghe riêng trong slide (.utNghe · .tkNghe · .spCauNghe — A2 LS Ch1 L2 · Ch2 L2 · RW Ch3 L1), ô chỉ đọc, deck thầy.
   · nút không phải ô nhập (không vào sổ giữ bài, không vào bài nộp); chạm nút không lật slide (chặn pointerdown).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_ghinghe.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_ghinghe.js */
(function () {
  var W = window, D = document;
  if (W.__ghiNghe) return; W.__ghiNghe = 1;
  if (D.getElementById('deck')) return;
  /* ==VA-GIONGAZ2-06-12== cài ĐÈ __azDoc bằng bản 2 (chỉ lượt mới nhất phát · một yêu cầu vé dùng chung) — cả trang có khối VA-GIONGAZ cũ */
  (function () {
    var W = window; if (W.__azDoc && W.__azDoc.v2) return;
    var U = 'https://nop-bai-noi.xuancongspk4d.workers.dev/aztoken', K = 'az:ve', GIONG = 'en-US-AvaMultilingualNeural', dang = null, nho = {}, luot = 0, cho = null;
    function ve() {
      try { var o = JSON.parse(sessionStorage.getItem(K) || 'null'); if (o && o.t && o.h > Date.now()) return Promise.resolve(o); } catch (e) {}
      if (cho) return cho;
      var ac = W.AbortController ? new AbortController() : null, tg = setTimeout(function () { if (ac) ac.abort(); }, 5000);   /* VA-GIONGAZ3 (Gemini): vé treo không khoá Promise */
      cho = fetch(U, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}', signal: ac ? ac.signal : undefined }).then(function (r) { clearTimeout(tg); if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { cho = null; if (!j || !j.token) throw 0; var o = { t: j.token, r: j.region, h: Date.now() + 8 * 60000 }; try { sessionStorage.setItem(K, JSON.stringify(o)); } catch (e) {} return o; },
              function (e) { cho = null; throw e; });
      return cho;
    }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function dung() { try { if (dang) { dang.onerror = null; dang.pause(); } } catch (e) {} dang = null; try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }
    W.__azDoc = function (v, b, lui) {
      var my = ++luot, xong = false; dung();
      function lui1() { if (xong || my !== luot) return; xong = true; clearTimeout(het); lui(); }
      var het = setTimeout(lui1, 6000);
      function phat(url) {
        if (xong || my !== luot) return; xong = true; clearTimeout(het);
        try { var a = new Audio(url); dang = a; if (b) b.title = 'Voice: Ava (Azure)';
          a.onerror = function () { if (my === luot && dang === a) { dang = null; lui(); } };
          var p = a.play(); if (p && p.catch) p.catch(function () { if (my === luot && dang === a) { dang = null; lui(); } }); } catch (e) { lui(); }
      }
      if (nho[v]) { phat(nho[v]); return; }
      ve().then(function (o) {
        if (my !== luot) throw 0;
        return fetch('https://' + o.r + '.tts.speech.microsoft.com/cognitiveservices/v1', { method: 'POST',
          headers: { Authorization: 'Bearer ' + o.t, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3' },
          body: "<speak version='1.0' xml:lang='en-US'><voice name='" + GIONG + "'><prosody rate='-6%'>" + esc(String(v).slice(0, 400)) + '</prosody></voice></speak>' });
      }).then(function (r) { if (r.status === 401) { try { sessionStorage.removeItem(K); } catch (e) {} } if (!r.ok) throw 0; return r.blob(); })
        .then(function (bl) { if (!bl || bl.size < 1000) throw 0; var u = URL.createObjectURL(bl); nho[v] = u; phat(u); })
        ['catch'](function () { lui1(); });
    };
    W.__azDoc.v2 = 1; W.__azDung = dung;
  })();
  function may(v, b) {
    if (!W.speechSynthesis) { b.textContent = '⚠ No voice'; setTimeout(function () { b.textContent = '🔊 Listen'; }, 1600); return; }
    var vs = speechSynthesis.getVoices() || [], us = vs.filter(function (x) { return /en[-_]US/i.test(x.lang); }), uu = ['Natural', 'Online', 'Google US English', 'Samantha', 'Ava', 'Aria', 'Jenny'], g = null;
    for (var q = 0; q < uu.length && !g; q++) for (var r = 0; r < us.length; r++) if (us[r].name.indexOf(uu[q]) >= 0) { g = us[r]; break; }
    g = g || us[0] || null;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(v); u.lang = 'en-US'; if (g) u.voice = g; u.rate = 0.92; speechSynthesis.speak(u); } catch (e) {}
  }
  var st = D.createElement('style'); st.id = 'VA-GHINGHE-06-12';
  st.textContent = 'button.ghNghe{display:inline-block;margin:.4rem 0 .2rem;font:inherit;font-size:1.5rem;font-weight:700;cursor:pointer;padding:.25rem 1rem;border-radius:999px;'
    + 'border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:inherit;}.paper button.ghNghe{border-color:rgba(0,0,0,.25);background:rgba(0,0,0,.04);}'
    + '@media (max-width:700px){button.ghNghe{font-size:16px;padding:6px 16px;border-color:rgba(62,232,211,.6);background:rgba(62,232,211,.12);color:#3ee8d3;}}';
  (D.head || D.documentElement).appendChild(st);
  function gan() {
    /* ==VA-GHINGHE2-12-12== trang gói dựng lại <head> sau khi khối chạy → thẻ style mất, nút thành nút xám mặc định (thầy bắt 12/12, điện thoại). Gắn lại mỗi nhịp. */
    if (!D.getElementById('VA-GHINGHE-06-12')) (D.head || D.documentElement).appendChild(st);
    [].forEach.call(D.querySelectorAll('textarea.winTu, .voHop textarea'), function (ta) {
      if (ta.__ghN || ta.readOnly) return;
      var cha = ta.parentNode;   /* VA-GIONGAZ2 · ChatGPT soi: bỏ qua theo TỪNG Ô (ô có nút nghe riêng cạnh nó), không bỏ cả slide */
      if (cha && cha.querySelector('.utNghe, .tkNghe, .spCauNghe')) { ta.__ghN = 1; return; }
      ta.__ghN = 1;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'ghNghe'; b.textContent = '🔊 Listen'; b.title = 'Listen to your sentence';
      b.__ta = ta; ta.insertAdjacentElement('afterend', b);
    });
  }
  D.addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('button.ghNghe')) e.stopPropagation(); }, true);
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button.ghNghe') : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var v = String((b.__ta && b.__ta.value) || '').replace(/\s+/g, ' ').trim();
    if (!v) { b.textContent = '✍ Write first'; setTimeout(function () { b.textContent = '🔊 Listen'; }, 1500); return; }
    W.__azDoc(v, b, function () { may(v, b); });
  }, true);
  gan(); setInterval(gan, 1500);
})();

/* ── khoi_theonutrong.js ── */
/* ==VA-THEONUTRONG-06-12== nút chế độ #theoNut trên MÁY TÍNH / màn rộng (> 430px): hiện chữ «theo thầy · tự đi · thầy khoá» dưới biểu tượng như điện thoại.
   Thầy 06/12 (ảnh hoc-a2-c2l1 trên máy tính, khoanh nút 🔗): «sao không có chữ theo thầy nhỉ?» → «cho máy hiện chữ theo thầy như trên điện thoại nhé».
   Đo: VA-NAVGON-23-11 chỉ gắn ::after chữ trong @media (max-width:430px); màn rộng nút còn ::before '🔗' (font-size 0, rộng 46px) → không có chữ.
   Sửa (chỉ CSS, chỉ body.student, chỉ màn ≥ 431px): cùng kiểu cột biểu tượng + chữ nhỏ, rộng 66px; màu theo chế độ như điện thoại. */
(function () {
  var D = document, CSS =
    '@media (min-width:431px){' +
    'html body.student #nav#nav #theoNut{min-width:66px !important;width:66px !important;flex:0 0 66px !important;display:flex !important;flex-direction:column !important;' +
      'align-items:center !important;justify-content:center !important;line-height:1 !important;border-radius:12px !important;padding:4px 2px !important;}' +
    'html body.student #nav#nav #theoNut::before{font-size:20px !important;}' +
    'html body.student #nav#nav #theoNut::after{content:"theo thầy";display:block;font-size:11px;font-weight:800;margin-top:4px;letter-spacing:0;white-space:nowrap;}' +
    'html body.student #nav#nav #theoNut:not([data-tt="tudi"]):not([data-tt="khoa"]){background:#0e5f57 !important;border:2px solid #3ee8d3 !important;color:#c9fff7 !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="tudi"]{background:rgba(244,192,79,.12) !important;border:2px dashed #f4c04f !important;color:#ffe08a !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="tudi"]::before{content:"🔓" !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="tudi"]::after{content:"tự đi";}' +
    'html body.student #nav#nav #theoNut[data-tt="khoa"]::after{content:"thầy khoá";}' +
    /* ==VA-THEONUT2-15-12== thầy 15/12 (ảnh hoc-a1-c1l1, khung ~433px): nút hiện «🔗 Theo thầy» + «theo thầy» (lặp chữ), «15 / 18» và «Nộp bài» xuống 2 dòng.
       Đo 433 · 600 · 1280px trên trang A1/KD: chữ thật trong nút vẫn 13px và ::before KHÔNG có nội dung — giả định «font-size 0» của bản 06/12 chỉ đúng ở trang A2.
       Sửa: ẩn chữ thật (font-size 0), biểu tượng đặt bằng ::before (🔗 · 🔓 tự đi · 🔒 thầy khoá), số trang và nút Nộp không xuống dòng; 431–520px thu khe cho vừa. */
    'html body.student #nav#nav #theoNut{font-size:0 !important;}' +
    'html body.student #nav#nav #theoNut::before{content:"🔗";display:block !important;font-size:20px !important;}' +
    'html body.student #nav#nav #theoNut[data-tt="khoa"]::before{content:"🔒" !important;}' +
    'html body.student #nav#nav .pg{white-space:nowrap !important;}' +
    'html body.student #nav#nav #cSend{white-space:nowrap !important;}' +
    /* ==VA-NOPVANG-15-12== thầy 15/12: «nộp bài ở các khóa khác nền đang màu vàng» — điện thoại (≤ 430px, VA-NAVGON) nút Nộp vàng #f4c04f, màn rộng còn xanh nhạt → cho màn ≥ 431px cùng màu vàng */
    'html body.student #nav#nav #cSend{background:#f4c04f !important;color:#1a0a26 !important;border-color:#f4c04f !important;font-weight:800 !important;}' +
    '}' +
    '@media (min-width:431px) and (max-width:520px){' +
    'html body.student #nav#nav{gap:4px !important;padding-left:6px !important;padding-right:6px !important;}' +
    'html body.student #nav#nav #theoNut{width:58px !important;min-width:58px !important;flex:0 0 58px !important;}' +
    'html body.student #nav#nav .pg{font-size:14px !important;}' +
    'html body.student #nav#nav #cSend{font-size:12px !important;padding:0 6px !important;}' +
    /* ==VA-FSAN-15-12== thầy 15/12: «nút toàn màn hình không biết cần thiết không» — điện thoại (≤ 430px) vốn đã ẩn nút ⛶; khung 431–520px cũng ẩn cho thanh thoáng. Màn ≥ 521px (máy tính bảng, laptop) giữ nút. */
    'html body.student #nav#nav .fsBtn{display:none !important;}' +
    '}';
  function gan() { if (D.getElementById('cssTheoNutRong')) return; var c = D.createElement('style'); c.id = 'cssTheoNutRong'; c.textContent = CSS; (D.head || D.documentElement).appendChild(c); }
  gan(); setInterval(gan, 1500);
})();

/* ── khoi_dictghi.js ── */
/* ==VA-DICTGHI-06-12== khuôn Dictation trên TRANG EM (mọi bài A1 · A2 · B1 có .dictSlide): nói rõ vòng nào bắt buộc / tự chọn + bỏ mâu thuẫn «hết giờ» ↔ «không giới hạn».
   Soi slide R01 A2 LS Ch2 (ChatGPT 06/12, thầy «làm nhé» 10:20): (1) điện thoại chỉ thấy «End-of-lesson game · Dictation · Round n», dòng «📌 Bắt buộc ở nhà / ⭐ Tự chọn ở nhà»
   (.dictGhi) nằm DƯỚI thanh nút nên em không thấy vòng nào bắt buộc; (2) .vi ghi «điền 1 từ… trước khi hết giờ ⏱» trong khi .dictGhi ghi «không giới hạn thời gian».
   Sửa (chỉ trang em — body.student): dời .dictGhi lên ngay dưới tiêu đề; trang thiếu .dictGhi mà nhãn có «Round 1/2» thì tạo; bỏ cụm «trước khi hết giờ ⏱»
   ở .vi (lúc chơi trên lớp .vi đã ẩn theo VA-DICTSONG, đồng hồ hiện trên màn). Đo 06/12: 34 trang có .dictSlide · 33 có .dictGhi · 31 có cụm «trước khi hết giờ». */
(function () {
  var D = document;
  function lam() {
    var ds = D.querySelectorAll('section.dictSlide'), i;
    if (ds.length && !D.getElementById('VA-X2P11B-30-12')) { var stN = D.createElement('style'); stN.id = 'VA-X2P11B-30-12'; stN.textContent = 'html:not(.hsONha) .dictSlide .dictGhi.dgNha{display:none !important}'; (D.head || D.documentElement).appendChild(stN); }   /* trang dựng lại <head> sau khi khối chạy, nên soi lại mỗi nhịp */
    for (i = 0; i < ds.length; i++) {
      var sl = ds[i];
      if (!(D.body && D.body.classList.contains('student')) || sl.__dictGhi) continue;   /* chỉ trang em (body.student) — đo 06/12: trang em cũng mang .dictThay nên không dùng lớp ấy để lọc */
      var h2 = sl.querySelector('h2'); if (!h2) continue;
      var g = sl.querySelector('.dictGhi'), lab = sl.getAttribute('data-label') || '';
      if (!g && /Round [12]/.test(lab)) {
        g = D.createElement('div'); g.className = 'dictGhi';
        g.textContent = /Round 1/.test(lab) ? '📌 Bắt buộc ở nhà (5 câu · 1 từ) — Bấm ▶ ×2 để nghe lại thoải mái, không giới hạn thời gian.'
                                             : '⭐ Tự chọn ở nhà (5 câu · 1 từ) — Thử thách thêm để luyện nghe, không giới hạn thời gian.';
      }
      if (g && h2.nextSibling !== g) h2.parentNode.insertBefore(g, h2.nextSibling);
      var v = sl.querySelectorAll('.vi'), k;
      for (k = 0; k < v.length; k++) if (v[k].textContent.indexOf('trước khi hết giờ') >= 0)
        v[k].textContent = v[k].textContent.replace(/\s*trước khi hết giờ\s*⏱?/, '');
      if (g && /^\s*Chưa nộp trên lớp/.test(g.textContent)) g.classList.add('dgNha');   /* ==VA-X2P11B-30-12== câu này chỉ đúng lúc ở nhà */
      sl.__dictGhi = 1;
    }
  }
  lam(); setInterval(lam, 1500);
})();

/* ── khoi_ttnav.js ── */
/* ==VA-TTNAV-06-12== ĐIỆN THOẠI: nút 📖 Tra từ (#ttNut) VÀO THANH DƯỚI, không nổi đè chữ.  → ==VA-TTTRAI-14-12== nay: GÓC TRÁI ngay trên thanh dưới (xem trong hàm dat).
   Gemini soi bố cục GIA 13 (06/12, blocker G4): #ttNut nổi góc dưới trái (left 8 · bottom 78) che chữ «bi» của «bike.» (Practice B
   câu 14), dấu ✓ của «No mistake», góc nút đáp án — VA-DTGON chỉ thêm đệm cuối slide nên lúc CHƯA cuộn vẫn che. Đo 390×844: các nút
   thanh #nav kết thúc ở x≈327, còn trống ~60px bên phải → đặt nút vào khoảng trống ấy, căn giữa theo chiều cao thanh.
   Chỉ khi body.student, màn ≤ 700px và khoảng trống bên phải thanh ≥ 40px (đo thật mỗi lần, không ghi cứng); không đủ chỗ → để như cũ.
   Không đổi DOM (nút vẫn là con của chỗ cũ, khối tra từ vẫn tìm thấy nó) — chỉ đổi left/bottom bằng style nội tuyến. */
(function () {
  var D = document, W = window;
  function dat() {
    try {
      var t = D.getElementById('ttNut'), n = D.getElementById('nav');
      if (!t || !n || !D.body || !D.body.classList.contains('student')) return;
      /* ==VA-TTTRAI-14-12== thầy 14/12 (ảnh trang em cửa sổ 420px: 📖 đè nút «📤 Nộp bài» — nút Nộp kéo tới mép phải nên «khoảng trống bên phải»
         đo sai) · «đưa nút từ điển qua góc trái giùm tôi nhé» → 📖 ở GÓC TRÁI, ngay TRÊN thanh dưới (cách 8px), không vào thanh nữa. */
      var vua = W.innerWidth <= 700, rn = n.getBoundingClientRect();
      if (vua && rn.height > 0) {
        t.style.setProperty('left', '8px', 'important');
        t.style.setProperty('bottom', Math.round(W.innerHeight - rn.top + 8) + 'px', 'important');
        t.style.setProperty('right', 'auto', 'important');
        t.setAttribute('data-ttnav', 'trai');
      } else if (t.getAttribute('data-ttnav')) {
        t.style.removeProperty('left'); t.style.removeProperty('bottom'); t.style.removeProperty('right'); t.removeAttribute('data-ttnav');
      }
    } catch (e) {}
  }
  W.addEventListener('load', dat); W.addEventListener('resize', dat);
  setTimeout(dat, 800); setTimeout(dat, 2500); setInterval(dat, 3000);
})();

/* ── khoi_giakhuon.js ── */
/* ==VA-GIAKHUON-06-12== trang em GIA (hoc-grammar-NN · lam-grammar-NN) — ba lỗi khuôn điện thoại từ vòng soi Gemini GIA 14–29 (06/12):
   ① gợi ý trong ngoặc (.goiY, inline white-space:nowrap) dài hơn 390px bị CẮT mép phải (G16 «between», G19, G27 Practice B) → được xuống dòng (đổi khoảng trắng không ngắt trong .goiY thành khoảng trắng thường, chỉ ≤ 700px).
   ② thẻ khai một cột (style grid-template-columns:1fr) bị luật điện thoại chung bẻ thành 2 cột hẹp (Watch out G25 · G26 · G28) → giữ một cột.
   ③ gợi ý tiếng Việt NGAY TRONG câu hỏi (span.vi inline, vd «(⬇ bên dưới)» G16 — thiếu nó câu có 2–3 đáp án đúng) bị body.vi-off ẩn
      cùng các dòng Việt phụ → luôn hiện (deck thầy vẫn hiện chúng). Chỉ chạy trên trang grammar.
   ④ ⑤ thêm 06/12 chiều (VA-GIASOI01B-06-12): lưới có thẻ span 2 trên điện thoại · dòng Việt giải thích luật (div.vi display:block). */
(function () {
  if (!/\/(hoc|lam)-grammar-\d+/.test(location.pathname)) return;
  var css = '@media (max-width:700px){html body .goiY{white-space:normal !important;overflow-wrap:break-word}' +
    'html body section.slide .grid[style*="grid-template-columns:1fr;"]{grid-template-columns:1fr !important}' +
    'html body section.slide .grid>[style*="grid-column"]{grid-column:auto !important}}' +   /* ④ G11 Time hints: thẻ span 2 trong lưới đã về 1 cột → đẻ cột ngầm, chữ tràn đè (VA-GIASOI01B) */
    'html body.vi-off section.slide div.vi[style*="display:block"]{display:block !important}' +   /* ⑤ dòng Việt giải thích luật (khai display:block) luôn hiện trên trang em */
    'html body.vi-off span.vi[style*="display:inline"],html body span.vi[style*="display:inline"]{display:inline !important}';
  /* trang gói (bundler) THAY documentElement sau khi nạp → thẻ style chèn sớm bị mất: chèn lại khi thiếu (lúc nạp, load, rồi 2 giây/lần) */
  function nbsp() {   /* gợi ý ngoặc trang em viết bằng khoảng trắng KHÔNG NGẮT (\u00a0) → không có chỗ xuống dòng, chữ bị bẻ giữa từ («doesn't h|ave») */
    var gs = document.querySelectorAll('.goiY');
    for (var i = 0; i < gs.length; i++) {
      if (gs[i].textContent.indexOf('\u00a0') < 0) continue;
      var w = document.createTreeWalker(gs[i], 4), n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf('\u00a0') >= 0) n.nodeValue = n.nodeValue.replace(/\u00a0/g, ' ');
    }
  }
  function gan() {
    if (window.innerWidth <= 700) nbsp();
    if (document.querySelector('style[data-va="VA-GIAKHUON-06-12"]')) return;
    var s = document.createElement('style'); s.setAttribute('data-va', 'VA-GIAKHUON-06-12'); s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  gan(); window.addEventListener('load', gan); setInterval(gan, 2000);
})();

/* ── khoi_spohien.js ── */
/* ==VA-SPOHIEN-06-12== Ô TRỐNG «___» TRONG KHUNG NÓI (span.spO) HIỆN TRÊN TRANG EM.
   Đo 06/12 (Playwright, hoc-a2-c3l2 / hoc-a2-c4l2): luật dọn ô rỗng của trang em
   `html body.student #page section.slide span:empty:not(.dot):not(.pn):not(.qno):not([style]){display:none}`
   nuốt luôn các vạch trống của khung câu (span.spO rỗng) → em thấy «Last , I was at / in .». 16 trang hoc-a2 (khuôn T12 VA-NOIT12) dính.
   Sửa ở file chung: một luật mạnh hơn (thêm :not(.zz) cho đủ độ ưu tiên + !important) trả lại inline-block. Deck thầy không nạp file này (deck vốn hiện).
   ==VA-SPOHIEN2-22-12== gắn style MỘT lần → bundler thay cả <html> là mất, cờ window còn nên không gắn lại → 24 trang lại mất vạch (đo trang thật 22/12).
   Nay soi lại mỗi 1,5 giây, thiếu thì gắn. */
(function () {
  if (window.__spoHien) return; window.__spoHien = 1;
  function gan() {
    if (document.getElementById('VA-SPOHIEN-06-12')) return;
    var st = document.createElement('style'); st.id = 'VA-SPOHIEN-06-12';
    st.textContent = 'html body.student #page section.slide span.spO:empty:not(.dot):not(.pn):not(.qno):not(.zz1):not(.zz2){display:inline-block !important;}';
    (document.head || document.documentElement).appendChild(st);
  }
  gan(); window.addEventListener('load', gan); setInterval(gan, 1500);
})();

/* ── khoi_nhamau.js ── */
/* ==VA-NHAMAU-22-12== Ở NHÀ (?nha=1): slide KHUNG NÓI (nhãn «… 1/3 · …») có câu mẫu kèm nút ▶ Listen trong .goiY → hiện sẵn, không phải bấm 💡.
   Thầy 22/12 «làm cả 2 nhé»: dòng «Listen and repeat» mà ở nhà không thấy mẫu nào để nghe. Trên lớp giữ nguyên (gợi ý tắt, theo thầy — VA-GOIYBAT).
   Không đổi trạng thái 💡 chung; chỉ thêm lớp .nhaMau vào đúng slide ấy (nút 💡 trên slide ấy ẩn vì mẫu đã hiện). */
(function () {
  if (window.__nhaMau) return; window.__nhaMau = 1;
  var D = document;
  function oNha() { try { return !!window.__oNha || /[?&]nha=1/.test(location.search); } catch (e) { return false; } }
  function lam() {
    if (!D.body) return;
    if (!D.getElementById('VA-NHAMAU-22-12')) {
      var st = D.createElement('style'); st.id = 'VA-NHAMAU-22-12';
      st.textContent = 'html body section.slide.nhaMau .goiY{display:block !important;}html body section.slide.nhaMau button.goiYNut{display:none !important;}';
      (D.head || D.documentElement).appendChild(st);
    }
    var nha = oNha(), ds = D.querySelectorAll('#page section.slide'), i;
    for (i = 0; i < ds.length; i++) {
      var co = nha && / 1\/3 /.test(ds[i].getAttribute('data-label') || '') && !!ds[i].querySelector('.goiY .aud[data-file]');
      if (ds[i].classList.contains('nhaMau') !== co) ds[i].classList.toggle('nhaMau', co);
    }
  }
  lam(); window.addEventListener('load', lam); setInterval(lam, 1500);
})();

/* ── khoi_giuqn.js ── */
/* ==VA-GIUQN-22-12== SỔ NHÁP NHỚ Ô CHỮ THEO SỐ CÂU, không theo thứ tự ô. Thầy 22/12 «Sửa nhé».
   Lỗi (nộp thử 22/12): em chơi Dictation Round 1 trên lớp, về nhà mở ?nha=1 → chữ nhảy sang ô bên cạnh, ô «Vì sao em chọn» của poll hiện chữ của câu 1.
   Vì sổ hs:bailam:<bài> (VA-GIUBAI-27-08, nằm trong từng trang) nhớ ô chữ theo SỐ THỨ TỰ; ở nhà slide Round 1 đứng sau poll nên thứ tự đổi mà tổng số ô
   vẫn bằng → chốt đếm không bắt được.
   Cách: sổ chính GIỮ NGUYÊN khuôn; khối này chỉ ghi kèm THỨ TỰ Ô lúc lưu (hs:bailamtt:<bài> = danh sách khoá «nhãn slide|data-qn|thứ mấy trong slide»).
   Mở lại mà thứ tự khác → dịch sổ chính sang thứ tự hiện tại rồi trả chữ về đúng ô. Chỉ dịch khi hai danh sách CÙNG BỘ KHOÁ; khác bộ (trang đã sửa) → không đụng.
   Sổ cũ chưa có danh sách: chỉ sửa khi chắc — gợi ý ô (p) lưu kèm cho thấy ô poll và nhóm Round 1 đã đổi chỗ. Ô em vừa gõ thì không ghi đè.
   Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_giuqn.js */
(function () {
  if (window.__giuQn) return;
  var W = window, D = document, cham = [];
  function bai() { try { return (D.body && D.body.getAttribute('data-lesson')) || 'bai'; } catch (e) { return 'bai'; } }
  function K() { return 'hs:bailam:' + bai(); }
  function KT() { return 'hs:bailamtt:' + bai(); }
  function lay(k) { try { var x = W.localStorage.getItem(k); return x ? JSON.parse(x) : null; } catch (e) { return null; } }
  function oChu() {   /* CÙNG bộ lọc với oChu() của VA-GIUBAI — đổi bên kia thì đổi ở đây */
    return [].slice.call(D.querySelectorAll('#page input.gap, #page input.win, #page textarea, #page select.gap')).filter(function (e) {
      return !(e.readOnly || e.hasAttribute('data-khong-giu') || (e.classList && e.classList.contains('btXinLy')) || (e.closest && e.closest('.vnNha')));
    });
  }
  function khoa(ds) {
    var dem = [], sl = [], thay = {};
    return ds.map(function (e) {
      var s = e.closest('section.slide'), i = sl.indexOf(s); if (i < 0) { sl.push(s); dem.push(0); i = sl.length - 1; }
      var q = e.closest('[data-qn]'), k = ((s && s.getAttribute('data-label')) || '') + '|' + ((q && q.getAttribute('data-qn')) || '') + '|' + (dem[i]++);
      thay[k] = (thay[k] || 0) + 1; return thay[k] > 1 ? k + '~' + thay[k] : k;
    });
  }
  function giong(a, b) { return a.length === b.length && a.join('\n') === b.join('\n'); }
  function dauO(e) { return String(e.getAttribute('placeholder') || e.className || e.tagName).slice(0, 40); }
  function doanCu(s, ds, ks) {   /* sổ cũ không có danh sách: thử dời nhóm «Dictation · Round 1» qua bên kia ô chữ của poll */
    var r = [], p = -1, i;
    for (i = 0; i < ks.length; i++) { if (/Dictation.*Round 1/.test(ks[i])) r.push(i); else if (/^Poll/.test(ks[i]) && ds[i].tagName === 'TEXTAREA') p = i; }
    if (!r.length || p < 0 || !s.p) return null;
    var dau = dauO(ds[p]);
    if (Math.abs(p - r[0]) !== 1 && Math.abs(p - r[r.length - 1]) !== 1) return null;   /* hai nhóm phải đứng sát nhau */
    var khac = ks.filter(function (k, j) { return j !== p && r.indexOf(j) < 0; }), dauV = Math.min(p, r[0]);
    var nhom = r.map(function (j) { return ks[j]; }), moi = p < r[0] ? nhom.concat([ks[p]]) : [ks[p]].concat(nhom);
    var cu = khac.slice(0, dauV).concat(moi, khac.slice(dauV)), pc = cu.indexOf(ks[p]);
    var lech = (s.p[p] != null && s.p[p] !== dau) || (s.p[pc] != null && s.p[pc] === dau);   /* chỗ poll bây giờ lại giữ chữ của ô khác */
    var khop = s.p[pc] == null || s.p[pc] === dau;
    return lech && khop ? cu : null;
  }
  function luuTT(ks) { try { W.localStorage.setItem(KT(), JSON.stringify(ks)); } catch (e) {} }
  function chinh() {
    if (!W.__giuBai || !D.body) return false;
    var ds = oChu(); if (!ds.length) return false;
    var s = lay(K()), ks = khoa(ds); if (!s || s.v !== 1 || !s.o) return true;
    if (s.nc !== ds.length) return true;
    var tt = lay(KT()), cu = (Array.isArray(tt) && tt.length === ks.length) ? tt : doanCu(s, ds, ks);
    if (!cu || giong(cu, ks)) return true;
    if (!giong(cu.slice().sort(), ks.slice().sort())) return true;
    var m = {}, i, o = {}, p = {};
    for (i in s.o) if (s.o.hasOwnProperty(i) && cu[i] != null) m[cu[i]] = s.o[i];
    for (i = 0; i < ds.length; i++) {
      var v = m[ks[i]] == null ? '' : m[ks[i]];
      if (cham.indexOf(ds[i]) >= 0) v = ds[i].value; else if (ds[i].value !== v) ds[i].value = v;
      if (v) { o[i] = v; p[i] = dauO(ds[i]); }
    }
    s.o = o; s.p = p;
    try { W.localStorage.setItem(K(), JSON.stringify(s)); luuTT(ks); } catch (e) {}
    return true;
  }
  function truoc(e) {   /* pha bắt, trước ghi() của trang: dịch sổ rồi mới để trang lưu; sau đó ghi thứ tự của lần lưu ấy */
    var t = e && e.target;
    if (t && e.type !== 'click' && cham.indexOf(t) < 0) cham.push(t);
    try { if (chinh()) { var ds = oChu(); if (ds.length) setTimeout(function () { if (lay(K())) luuTT(khoa(oChu())); }, 0); } } catch (x) {}
  }
  W.__giuQn = { chinh: chinh, khoa: function () { return khoa(oChu()); }, ban: 'VA-GIUQN-22-12' };
  ['click', 'input', 'change'].forEach(function (t) { W.addEventListener(t, truoc, true); });
  var n = 0, hen = setInterval(function () { try { chinh(); } catch (e) {} if (++n > 60) clearInterval(hen); }, 100);   /* 6 giây đầu: trang dựng, xếp slide, trả chữ ở 1500 + 4000 ms */
})();

/* ── khoi_dongphu.js ── */
/* ==VA-DONGPHU-07-12== trang em GIA: khung game «⚡ Chia nhanh» (#cnPhu, phủ cả màn) TỰ ĐÓNG khi slide đang hiện không còn là slide game.
   Thầy 06/12 (bản ghi Zoom GIA 13, 21:25): «chúng ta đóng cái game nha … game nó chưa tự tắt, chúng ta đóng xong đó chúng ta sẽ thấy … một ô để viết»
   — thầy đã sang slide viết mà máy em vẫn bị khung game che, phải dặn từng em bấm ✕ Đóng.
   · Khung #cnPhu do nút «▶ Play with your teacher» (hoặc khoi_giachoi tự bấm hộ) gắn thẳng vào <body>; slide game là slide có nút ấy
     (onclick chứa «cnPhu»). Mỗi giây: có khung mà slide đang hiện (section.slide.on) không chứa nút mở game → gỡ khung.
   · Chỉ gỡ khi ĐÃ biết slide đang hiện (có section.slide.on) — không đoán khi trang chưa dựng xong. Ở nhà (?nha=1) em tự lật slide thì cũng đóng như vậy. */
(function () {
  var W = window, D = document;
  if (W.__dongPhu) return; W.__dongPhu = 1;
  function laSlideGame(s) {
    return !!(s && [].some.call(s.querySelectorAll('button[onclick]'), function (b) { return (b.getAttribute('onclick') || '').indexOf('cnPhu') >= 0; }));
  }
  function nhip() {
    var o = D.getElementById('cnPhu'); if (!o) return;
    var s = D.querySelector('section.slide.on'); if (!s) return;
    if (!laSlideGame(s)) { try { o.remove(); } catch (e) {} }
  }
  setInterval(nhip, 1000);
  W.__dongPhuNhip = nhip;   /* cho bài kiểm gọi */
})();

/* ── khoi_kiemcau.js ── */
/* ==VA-KIEMCAU-07-12== Ô VIẾT CÂU có data-kiemcau: dưới ô một HÀNG TỰ KIỂM giống slide «Speaking 2/3» A2 LS Ch1 L2 (VA-C1L2TUKIEM):
   «○ Capital letter ○ because ○ will + base verb ○ comma ○ full stop  🔊 Listen to my sentence» — mục nào đạt chuyển «✓» xanh khi em gõ.
   Thầy 07/12 (A2 LS Ch1 L3 slide 12): «Có phần check viết hoa đầu câu và chấm câu» → (ảnh slide L2) «phần check lỗi ngữ pháp làm giống vậy nhé».
   data-kiemcau="hoa,will,because,phay,cach,cham" chọn mục theo thứ tự ghi (trống = hoa,cham):
     hoa  Capital letter · cham period (. ? !) · phayvd comma after «For example» · will  will / won’t + base verb · because · so · phay comma
     cach spacing — thầy 07/12 «học sinh hay sai phần khoảng trắng giữa 2 chữ hoặc trước dấu chấm câu» (bỏ mục «no ___ left»):
          không có 2 dấu cách liền · không cách trước . , ? ! ; : · có cách sau dấu phẩy và sau dấu chấm giữa hai câu
   Chỉ gợi ý, không chấm, không vào bài nộp. Hàng có nút 🔊 riêng (Ava qua window.__azDoc, lỗi → giọng máy) nên gỡ nút «🔊 Listen» của
   khoi_ghinghe ở ô ấy. Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_kiemcau.js → site/khoi-chung-tq.js (va_tratu_that.py).
   Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_kiemcau.js
   ==VA-KCQK-13-12== mục qk «Past tense» bản chặt (GIA 05) + didnt quét mọi lần, chặn didn't to/am/is/was.
   ==VA-KCDIDNT-13-12== thầy 13/12 (GIA 05 slide «Yesterday…» viết câu): mục didnt «didn't + verb» — ✓ didn't + nguyên mẫu · ✗ didn't + V2/-ed/-ing/-s · ○ chưa dùng didn't
   ==VA-KCVIET-08-12== thầy 08/12 (A2 RW Ch3 L2, «làm hết» đề nghị mang phần viết câu bài nói sang bài viết):
     mục mới  thoigian «Time word» (hiện từ em dùng: «✓ Time word: First») · past «Past tense» (✗ khi gặp động từ hiện tại sau I/we/he…) ·
              could «could + verb» (chỉ xét khi em dùng could; sai dạng → ✗) · phaydau «Comma after First» (chỉ xét khi câu mở bằng First/Then/…)
     mục trả về true (✓) · false (○) · 'sai' (✗ đỏ — chỉ gợi ý, không chấm)
     data-kcchep="id1,id2"  ô trống tự chép sẵn câu từ các ô ấy (MỘT lần — em xoá thì thôi)
     [data-kcok="k1,k2"][data-kcta="id"]  dòng checklist tự tick khi các mục ấy của ô id đều ✓
     [data-kcvao="id"]  chip gợi ý: bấm là chèn chữ vào ô id
     section[data-kcnha="…"]  ô viết bài về nhà (.vnNha textarea, khối khác dựng) nhận hàng soát với các mục ấy
   ==VA-KCVIET2-08-12== Gemini soi vòng 2: chép sẵn chạy theo nhịp → chép câu GÕ DỞ rồi khoá (Nặng) ⇒ data-kcchep nay là NÚT «📋 Copy my sentences»;
     checklist chỉ tự tick SAU khi em tự sửa trong ô · nháy cong ’ chuẩn hoá · động từ đồng dạng (cut put let read…) tách khỏi QK ·
     didn't/wasn't… là quá khứ · tính từ -ed (scared, tired…) không tính là động từ quá khứ · bỏ trạng từ chen sau could · «Past tense?» bỏ lời nói
     trong ngoặc / câu sau «now», bỏ like/want · Time word nhận số, on + thứ, in + năm/mùa · phẩy chỉ bắt sau At first/After that/In the end/Finally/First
     · chèn chip tại con trỏ · data-kcgon (gọn): ẩn could/phẩy khi câu không dùng, «Spaces» chỉ hiện khi sai
   ==VA-KCVIET3-08-12== thầy 08/12: «bước 2 để học sinh tap để chọn 1 trong 3 chủ đề xong ẩn 2 chủ đề còn lại và cho học sinh viết … sửa trong bước 2 luôn.
     Xong bước 3 sẽ cho học sinh đọc câu mình mới viết.»
     [data-kcchon] khung ý tưởng: chạm một .spIdea → ẩn các ý khác (nút «↺ Other ideas» hiện lại) · chạm chip cũng chọn ý của chip ấy
     [data-kcdoc="id1,id2"] khung ĐỌC TO: hiện chữ các ô ấy (cập nhật liên tục) + nút 🔊 Listen đọc cả đoạn */
(function () {
  var W = window, D = document;
  if (W.__kiemCau) return;
  function dongTu(t) {   /* chép luật của VA-C1L2TUKIEM2: động từ sau will/won't phải nguyên mẫu */
    var m = t.match(/(?:\bwill(?:\s+not)?|\bwon['’]t|['’]ll)\s+([a-z]+)/), dt = m ? m[1] : '';
    return !!dt && dt !== 'to' && !(/ed$/.test(dt) && !/eed$/.test(dt) && !/^(shed|wed)$/.test(dt))
      && !(/ing$/.test(dt) && !/^(bring|sing|ring|swing|sting|spring|cling|fling)$/.test(dt)) && !(/s$/.test(dt) && !/(ss|us|is)$/.test(dt));
  }
  function dinhSo(r) {   /* VA-KIEMCAU5-07-12 · chữ dính số «sentence1» / «2students» (trình duyệt KHÔNG gạch đỏ chữ có số) — trừ 1st 2nd 3rd 4th · 9am/pm · 3D · MP3 */
    return r.split(/[^A-Za-z0-9]+/).some(function (w) { return /[A-Za-z][0-9]|[0-9][A-Za-z]/.test(w) && !/^[0-9]+(st|nd|rd|th|am|pm|s|d)$/i.test(w) && !/^[A-Z]{1,4}[0-9]{1,2}$/.test(w); });
  }
  /* VA-KIEMCAU5-07-12 · HAI CHỮ DÍNH nhau («Writesentence», ảnh thầy 07/12): dùng từ điển tra từ sẵn có (site/tu-dien-tra.json, ~9.900 mục).
     Báo khi một chữ ≥ 5 ký tự KHÔNG có trong từ điển (kể cả bỏ đuôi s/es/ed/ing) mà tách được thành HAI chữ đều có trong từ điển.
     Từ ghép thật (homework, classroom, today…) nằm sẵn trong từ điển nên không báo. Chưa tải được từ điển (deck offline, mất mạng) → bỏ qua phép này. */
  var TU = null, dangTai = false;
  function taiTu() {
    if (TU || dangTai || location.protocol === 'file:') return; dangTai = true;
    fetch('/tu-dien-tra.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      var o = {}; Object.keys((j && j.td) || {}).forEach(function (k) { String(k).toLowerCase().split(/[^a-z']+/).forEach(function (w) { if (w) o[w] = 1; }); });
      ['a', 'i', 'an', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'do', 'does', 'did', 'have', 'has', 'had', 'my', 'your', 'his', 'her', 'its', 'our', 'their',
       'me', 'him', 'us', 'them', 'they', 'we', 'you', 'he', 'she', 'it', 'the', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'and', 'but', 'or', 'so', 'not', 'will', 'can'].forEach(function (w) { o[w] = 1; });
      TU = o;
    })['catch'](function () { dangTai = false; });
  }
  function coTu(w) {
    if (!TU) return true;
    if (TU[w]) return true;
    var g = [w.replace(/'s$/, ''), w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y'), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/d$/, ''),
             w.replace(/ing$/, ''), w.replace(/ing$/, 'e'), w.replace(/([a-z])\1ing$/, '$1'), w.replace(/([a-z])\1ed$/, '$1'), w.replace(/ly$/, ''), w.replace(/er$/, ''), w.replace(/est$/, '')];
    for (var i = 0; i < g.length; i++) if (g[i] !== w && g[i].length > 1 && TU[g[i]]) return true;
    return false;
  }
  function dinhChu(r) {
    if (!TU) return false;
    return r.toLowerCase().split(/[^a-z']+/).some(function (w) {
      if (w.length < 5 || coTu(w)) return false;
      for (var i = 1; i < w.length - 1; i++) { var a = w.slice(0, i), b = w.slice(i); if ((a.length > 2 || a === 'a' || a === 'i') && b.length > 1 && TU[a] && coTu(b)) return true; }
      return false;
    });
  }
  W.__kcTuNap = function (o) { TU = o; };   /* cho bài kiểm nạp từ điển giả */
  /* ==VA-KCVIET-08-12== */
  function nguyenMau(dt) { return !!dt && dt !== 'to' && !(/ed$/.test(dt) && !/eed$/.test(dt) && !/^(shed|wed)$/.test(dt))
      && !(/ing$/.test(dt) && !/^(bring|sing|ring|swing|sting|spring|cling|fling)$/.test(dt)) && !(/s$/.test(dt) && !/(ss|us|is)$/.test(dt)) && !QK[dt]; }
  var QK = {}; ('was were went had did made got saw came took gave felt fell rode ran won ate drank bought found left met sat stood told thought '
    + 'could began brought caught chose drove flew forgot grew heard kept knew lost paid said sent sang slept spoke spent swam taught threw '
    + 'understood woke wore wrote became broke built held lent meant sold stuck swept tore wound').split(' ').forEach(function (w) { QK[w] = 1; });
  var DONG_DANG = {}; 'cut put read let hurt shut hit set cost beat'.split(' ').forEach(function (w) { DONG_DANG[w] = 1; });   /* VA-KCVIET2: quá khứ = nguyên mẫu → không chặn sau could */
  var KHONG_ED = /^(need|bed|red|feed|seed|speed|shed|wed|bleed|breed|hundred|weed|indeed|sacred|naked|wicked|scared|tired|excited|bored|worried|surprised|relaxed|interested|pleased|amazed)$/;
  function coQK(t) { return t.split(/[^a-z']+/).some(function (w) { return QK[w] || DONG_DANG[w] || /^(?:could|did|was|were|had|would)n't$/.test(w) || (/^[a-z]{2,}ed$/.test(w) && !KHONG_ED.test(w)); }); }
  var HT = /\b(?:i|we|he|she|they|you)\s+(go|goes|get|gets|have|has|is|am|are|ride|rides|fall|falls|make|makes|eat|eats|see|sees|take|takes|come|comes|do|does|play|plays|cook|cooks|try|tries|feel|feels|run|runs|win|wins|join|joins|finish|finishes|visit|visits|help|helps|practice|practices|learn|learns|swim|swims)\b/;
  function boNoi(t) { return t.replace(/["“][^"”]*["”]/g, ' ').replace(/\b(?:said|says|asked|shouted|told (?:me|us|him|her))\b[^.!?]*/g, ' ').replace(/\bnow\b[\s\S]*$/, ' '); }   /* VA-KCVIET2: lời nói trực tiếp · câu nhận xét sau «now» */
  var GIO = /\b(last (?:week|weekend|month|year|summer|winter|spring|fall|autumn|holiday|holidays|tet|sunday|monday|tuesday|wednesday|thursday|friday|saturday|night|time)|yesterday|(?:[a-z]+|[0-9]+) (?:days?|weeks?|months?|years?) ago|on (?:sunday|monday|tuesday|wednesday|thursday|friday|saturday|my birthday)|in (?:20[0-9][0-9]|summer|winter|spring|fall|autumn)|this morning|that day|when i was|one day|at first|first|then|next|after that|later|in the end|finally)\b/;
  function couldSai(t) { var m = t.match(/\bcould(?:n't|\s+not)?\s+(?:(?:even|still|really|always|only|just|almost|never|ever)\s+)?([a-z]+)/); return !!m && !nguyenMau(m[1]); }   /* VA-KCVIET4-08-12 */
  /* ==VA-KCHTHT-08-12== thầy 08/12 (A2 RW Ch2 L2 câu 3 «I have ___»): «làm nhé» → mục «have + past participle» (hiện tại hoàn thành) */
  var PP = {}; ('been seen done gone eaten taken given written ridden driven spoken broken chosen forgotten known shown grown flown worn woken fallen '
    + 'bought brought caught taught thought found had made met paid said sent slept spent sold told left lost kept heard held read felt sat stood won '
    + 'put cut let hit set shut hurt cost run come become begun swum sung drunk').split(' ').forEach(function (w) { PP[w] = 1; });
  var KHONG_PP = { went: 1, saw: 1, ate: 1, did: 1, took: 1, gave: 1, wrote: 1, rode: 1, drove: 1, spoke: 1, broke: 1, chose: 1, forgot: 1, knew: 1, grew: 1, flew: 1, ran: 1, came: 1, began: 1, swam: 1, sang: 1, drank: 1, was: 1, were: 1 };
  function htht(t) {   /* true ✓ · 'sai' ✗ (have + nguyên mẫu / quá khứ đơn) · false ○ (chưa có have + V3) */
    var m = t.match(/\b(?:i|we|they|you|he|she|it)\s*(have|has|'ve|'s)\s+(?:(?:never|already|just|ever|not)\s+)?([a-z]+)/);
    if (!m) return false; var v = m[2], laIs = m[1] === "'s";   /* he's = he is HOẶC he has → chỉ tính khi theo sau là V3 */
    if (v === 'to' || v === 'a' || v === 'an' || v === 'the' || v === 'my' || v === 'some' || v === 'no' || v === 'many' || v === 'lots') return false;   /* have to · have a … (sở hữu) */
    if (PP[v] || (/^[a-z]{2,}ed$/.test(v) && !KHONG_ED.test(v))) return true;
    if (laIs) return false;
    return KHONG_PP[v] || /^[a-z]+$/.test(v) ? 'sai' : false;
  }
  /* ==VA-KCQK-13-12== soi Gemini/ChatGPT 13/12 (GIA 05 S12): past cho ✓ «Yesterday I goed» (đuôi -ed) và ○ «I watch TV yesterday» (watch ngoài danh sách).
     qk = past + (1) dạng -ed SAI của động từ bất quy tắc → ✗ · (2) thêm động từ hiện tại hay gặp ở bài kể chuyện hôm qua. Không loại cứng fried/tired (ChatGPT K4). */
  var ED_SAI = /\b(goed|eated|maked|buyed|comed|doed|getted|gotted|haved|taked|gived|writed|rided|drived|speaked|breaked|choosed|forgetted|knowed|growed|flyed|runned|winned|swimmed|drinked|bringed|catched|studyed|cryed|tryed|stoped|camed|tooked|dranked|teached|thinked|finded|sleeped|spended|selled|telled|leaved|losed|keeped|feeled|sitted|standed|meeted|payed|sayed|sended|weared|ated|wented|goned|maded|boughted)\b/;
  var HT2 = /\b(?:i|we|he|she|they|you)\s+(?:also\s+|often\s+|usually\s+|always\s+)?(watch|watches|stay|stays|buy|buys|study|studies|walk|walks|clean|cleans|wash|washes|read(?:s)\b|write|writes|drink|drinks|sleep|sleeps|meet|meets|listen|listens|draw|draws|sing|sings|dance|dances|wake|wakes|ride|rides|bake|bakes|travel|travels|work|works|open|opens|close|closes)\b/;
  var QK2 = /\b(drew|fed|learnt|dreamt|spelt|hid|hung|shook|stole|bit|lit|blew|threw|dug|led|fought|forgave|understood|spent|built)\b/;   /* VA-KCQK2 (10a 13/12): V2 hay gặp ngoài bảng QK */
  function bo_sau(b) { return b.replace(/\b(did|does|do|could|can|will|would|to|let|make|made|help|helped|see|saw|watch|watched|hear|heard)\s+(i|we|he|she|they|you)\s+/g, ' . '); }   /* VA-KCQK4 (10a): thay bằng dấu ngắt — «I helped you study» không còn thành «i study» */   /* VA-KCQK3: «Did you watch…?» · «I saw them play» không báo sai */
  function qk(t) { var b = bo_sau(boNoi(t)); if (ED_SAI.test(b) || HT.test(b) || HT2.test(b) || couldSai(t) || /\bdid(?:n't|\s+not)\b/.test(t) && didnt(t) === 'sai') return 'sai'; return coQK(t) || QK2.test(b); }   /* VA-KCQK2: «didn't went» ở ô ①② cũng ✗ · bỏ «seed» (danh từ) */
  function didnt(t) {
    var re = /\bdid(?:n't|\s+not)\s+(?:(?:really|even|still|ever|always|often|just|also|sometimes|usually)\s+)?([a-z]+)/g, m, co = false;
    while ((m = re.exec(t))) { co = true; if (!nguyenMau(m[1]) || /^(am|is|are|was|were|be|been)$/.test(m[1])) return 'sai'; }
    return co ? true : false;
  }
  var MO_PHAY = /^[^A-Za-z]*(at first|after that|in the end|finally|first(?!\s+(?:day|time|week|year|class|lesson)\b))\b(\s*,)?/i;
  function hoaDau(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  var MUC = {
    hoa: ['Capital letter', function (v) {   /* ==VA-KCHOA-25-12== chữ «i» đứng một mình, tên thứ viết thường → ✗ (trước chỉ soi chữ đầu, nên «…, so i …» vẫn được ✓) */
      if (/(?:^|[^A-Za-z0-9'’.])i(?![A-Za-z0-9.])/.test(v) || /\b(?:mon|tues|wednes|thurs|fri|satur|sun)days?\b/.test(v)) return 'sai';
      return /^[^A-Za-z]*[A-Z]/.test(v); }],
    cham: ['Period', function (v) {   /* VA-KIEMCAU6-07-12 «period» Anh–Mỹ · VA-KIEMCAU7-07-12 nhãn ngắn (góp ý soi): Capital letter · will + verb · because · Spaces · Period · «Quick checks:» đầu hàng (không hứa máy xác nhận cả câu đúng ngữ pháp) · nút «🔊 Listen» dồn phải */
      return /[.!?]["'”’)]?$/.test(v); }],
    will: ['will + verb', function (v, t) { return dongTu(t); }],
    because: ['because', function (v, t) { return /\bbecause\b/.test(t); }],
    lydo: ['because', function (v, t) { var m = t.match(/\bbecause\b(.*)$/); return !!m && (m[1].match(/[a-z']+/g) || []).length >= 2; }],   /* ==VA-KCLYDO-18-12== ==VA-KCLYDO2-18-12== nhãn gọn «because», ✓ chỉ khi có lý do sau because */
    so: ['so', function (v, t) { return /\bso\b/.test(t); }],
    phay: ['comma', function (v) { return /,\s*\S/.test(v); }],
    phayvd: ['Comma',   /* VA-KCPHAYGON-16-12 thầy 16/12: «Comma after For example» tràn → «Comma» */ function (v) { return /^[^A-Za-z]*for example,\s*\S/i.test(v); }],
    thoigian: ['Time word', function (v, t) { return GIO.test(t); }, function (v) { var m = v.match(new RegExp(GIO.source, 'i')); return m ? 'Time word: ' + hoaDau(m[1]) : 'Time word'; }],
    past: ['Past tense', function (v, t) { return HT.test(boNoi(t)) || couldSai(t) ? 'sai' : coQK(t); }, function (v, t) { return HT.test(boNoi(t)) || couldSai(t) ? 'Past tense?' : 'Past tense'; }],   /* VA-KCVIET4-08-12: couldn't + quá khứ không xanh */
    htht: ['have + past participle', function (v, t) { return htht(t); }],   /* VA-KCHTHT-08-12 */
    didnt: ["didn't + verb", function (v, t) { return didnt(t); }],   /* ==VA-KCDIDNT-13-12== GIA 05: sau didn't / did not phải là động từ nguyên mẫu (I didn't go ✓ · I didn't went ✗) · VA-KCQK-13-12: MỌI lần didn't trong ô · didn't to / am / is / was ✗ */
    qk: ['Past tense', function (v, t) { return qk(t); }, function (v, t) { return qk(t) === 'sai' ? 'Past tense?' : 'Past tense'; }],   /* ==VA-KCQK-13-12== bản chặt của past cho GIA 05 (soi 13/12): goed/eated… ✗ · thêm động từ hiện tại hay gặp — mục past cũ của A2 KHÔNG đổi */
    could: ['could + verb', function (v, t) { var m = t.match(/\bcould(?:n't|\s+not)?\s+(?:(?:even|still|really|always|only|just|almost|never|ever)\s+)?([a-z]+)/); return m ? (nguyenMau(m[1]) ? true : 'sai') : false; }],
    phaydau: ['Comma after First', function (v) { var m = v.match(MO_PHAY); return m ? (m[2] ? true : 'sai') : false; },
      function (v) { var m = v.match(MO_PHAY); return m ? 'Comma after ' + hoaDau(m[1].toLowerCase()) : 'Comma after First'; }],
    cach: ['Spaces', function (v, t, r) { return !!v && !/[^\S\n]{2,}/.test(r) && !/\s[.,!?;:]/.test(r) && !/[,;:][A-Za-z]/.test(r) && !/\b[a-z]{2,}[.!?][A-Za-z]/i.test(r) && !/[0-9)"'”’][.!?][A-Z]/.test(r) && !dinhSo(r) && !dinhChu(r); }]
  };
  function ds(ta) {
    var a = String(ta.getAttribute('data-kiemcau') || '').split(/[\s,]+/).filter(function (k) { return MUC[k]; });
    return a.length ? a : ['hoa', 'cham'];
  }
  W.__kiemCau = function (v, muc) {
    var r = String(v || '').replace(/^\s+|\s+$/g, ''), s = r.replace(/\s+/g, ' ').replace(/[’‘]/g, "'"), t = s.toLowerCase();   /* VA-KCVIET2: nháy cong (iPhone) → nháy thẳng */   /* r: giữ nguyên khoảng trắng cho mục spacing */
    return (muc || ['hoa', 'cham']).map(function (k) { var x = s ? MUC[k][1](s, t, r) : false;   /* VA-KCVIET-08-12: true ✓ · false ○ · 'sai' ✗ */
      return { k: k, nhan: (s && MUC[k][2]) ? MUC[k][2](s, t, r) : MUC[k][0], ok: x === true, sai: x === 'sai' }; });
  };
  if (D.getElementById('deck')) return;   /* deck thầy chỉ chiếu */
  var st = D.createElement('style'); st.id = 'VA-KIEMCAU-07-12';
  st.textContent = '.kcDong{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .9rem;margin:.45rem 0 .5rem;font-size:1.6rem;}'
    + '.kcDong .tk{opacity:.55}.kcDong .tk.ok{opacity:1;color:#9fe8b6;font-weight:700}'
    + '.kcDong .kcTieu{opacity:.7;font-size:.9em}.kcDong button{margin-left:auto;font:inherit;font-size:1.5rem;cursor:pointer;padding:.2rem .9rem;border-radius:999px;border:1px solid rgba(127,243,228,.6);background:rgba(16,44,74,.85);color:#eaf2fb}'
    + '.paper .kcDong .tk.ok{color:#2f9e57}.paper .kcDong button{background:rgba(0,0,0,.04);color:inherit;border-color:rgba(0,0,0,.25)}'
    /* ==VA-KCDEP-07-12== thầy 07/12: ô viết + hàng soát + nút «cho đẹp hơn tương tự slide Ch1 L2» — ô nền đặc viền mảnh bo 12px, chữ to (khuôn textarea.win của C1L2) */
    + 'section.slide:not(.paper) textarea[data-kiemcau]{background:#1D2D40!important;color:#F3F5F7!important;border:1px solid #52657A!important;border-radius:12px!important;padding:12px 14px!important;font-family:inherit!important;font-size:2.3rem!important;line-height:1.45!important;min-height:3.6em!important}'
    + 'textarea[data-kcgian]{field-sizing:content}'   /* VA-KCGIANIMP-13-12: Chrome/Android tự giãn theo chữ kể cả khi trang ép height:auto */
    + 'section.slide:not(.paper) textarea[data-kiemcau]::placeholder{color:rgba(243,245,247,.6)!important;opacity:1}'
    + '.kcDong .tk{white-space:nowrap}.kcDong button{color:#bff5ef}'
    + '.kcDong .tk.sai{opacity:1;color:#ffab9b;font-weight:700}.paper .kcDong .tk.sai{color:#c0392b}'   /* VA-KCVIET-08-12 */
    + '[data-kcvao]{cursor:pointer}[data-kcvao]:active{transform:scale(.97)}'
    /* ==VA-KCHAINUT-21-12== thầy 21/12 (mang cách trình bày «Plan + write» RW Ch1 L2 S12 sang ô viết khác) — C: 🔊 Listen + 🔍 Check grammar xuống MỘT hàng riêng, chia đôi đều, nút to viền rõ (trước: viên nhỏ dồn phải) · D: ô viết bấm vào thì viền sáng vàng (thẻ có màu riêng ghi đè). */
    + 'html body .kcDong::before{content:"";flex-basis:100%;order:1;height:0}html body .kcDong>.kcNghe,html body .kcDong>.kngNut{order:2;flex:1 1 0;min-width:0;margin-left:0!important;text-align:center;padding:.45rem .6rem;border-radius:999px;font-size:1.55rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:2px solid rgba(127,243,228,.55);background:rgba(16,44,74,.6);color:#d8f6f1}'
    /* ==VA-KNGDUCHU-24-12== điện thoại: chia đôi đều thì «🔍 Check grammar» bị cắt thành «Check gr…» ở MỌI máy ≤ 412 px (chữ cần 164 px, nửa hàng chỉ có 126–152) → máy hẹp thì mỗi nút rộng theo chữ, hàng vẫn đầy; máy rộng giữ hai nửa bằng nhau. !important vì các trang nghe có luật riêng «flex:1 1 40%» cho slide ✍ Use what you heard */
    + '@media (max-width:479px){html body #page section.slide .kcDong>button.kcNghe,html body #page section.slide .kcDong>button.kngNut{flex:1 1 auto!important;padding-left:.45rem!important;padding-right:.45rem!important}}@media (max-width:359px){html body #page section.slide .kcDong>button.kcNghe,html body #page section.slide .kcDong>button.kngNut{padding-left:.2rem!important;padding-right:.2rem!important;font-size:.84em!important}}'
    + 'html body .kcDong>.kngNut{border-color:rgba(45,212,191,.75)}.paper .kcDong>.kcNghe,.paper .kcDong>.kngNut{background:rgba(0,0,0,.03);color:inherit;border-color:rgba(0,0,0,.3)}'
    + 'html body .kcDong>.kcTieu{display:none!important}'   /* ==VA-KCBOTIEU-21-12== thầy 21/12 «bỏ chữ Quick checks nhé» (mọi ô viết): ○ Capital letter ○ Period đứng một mình, gọn một hàng */
    + 'section.slide textarea[data-kiemcau]:focus{border-color:#ffd77a!important;outline:none;box-shadow:0 0 0 .19rem rgba(255,215,122,.22)!important}'
    + '.kcYLai{display:block;margin:.4rem 0 0;font:inherit;font-size:1.6rem;cursor:pointer;padding:.2rem .9rem;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:transparent;color:inherit;opacity:.85}'
    + '[data-kcchon] .spIdea{cursor:pointer}[data-kcchon] .spIdea.kcYChon{outline:none;background:rgba(255,215,122,.10);border:2px solid #ffd77a;border-radius:12px;padding:6px 10px 8px;margin:4px 0 10px}'
    + '[data-kcdoc]{display:flex;flex-wrap:wrap;align-items:flex-start;gap:.8rem 1rem;margin-top:12px;padding:16px 18px;border-radius:14px;background:#1D2D40;border:1px solid #52657A}'
    + '[data-kcdoc] .kcDocChu{flex:1 1 30rem;font-size:2.6rem;line-height:1.55;color:#F3F5F7}[data-kcdoc].kcDocTrong .kcDocChu{opacity:.6;font-size:2rem}'
    + '[data-kcdoc] .kcDocNghe{font:inherit;font-size:1.7rem;cursor:pointer;padding:.25rem 1rem;border-radius:999px;border:1px solid rgba(127,243,228,.6);background:rgba(16,44,74,.85);color:#bff5ef}'
    + '.kcChepNut{display:inline-block;margin:.6rem 0 .3rem;font:inherit;font-size:1.6rem;cursor:pointer;padding:.25rem 1rem;border-radius:999px;border:1px solid rgba(255,215,122,.7);background:rgba(255,215,122,.12);color:#ffe7a8}'
    + '.ckR.kcDa .spCk{background:#9fe8b6;position:relative}.ckR.kcDa .spCk::after{content:"✓";position:absolute;left:1px;top:-4px;font-size:14px;font-weight:900;color:#0b3d22}';
  (D.head || D.documentElement).appendChild(st);
  /* ==VA-KCCSS-07-12== trang bundler THAY documentElement sau khi khối này chạy → thẻ <style> trên rơi mất (thầy 07/12 thấy hàng soát dính chữ, nút Listen trơn). Gắn lại nếu mất. */
  function giuCss() { if (!D.getElementById('VA-KIEMCAU-07-12')) (D.head || D.documentElement).appendChild(st); }
  function ve(ta) {
    var d = ta.__kcD; if (!d) return;
    var r = W.__kiemCau(ta.value, ds(ta)), tk = d.querySelectorAll('.tk');
    var gon = ta.hasAttribute('data-kcgon'), coChu = !!String(ta.value || '').trim();
    r.forEach(function (o, i) { if (!tk[i]) return;
      var sai = !!o.sai || (gon && o.k === 'cach' && coChu && !o.ok);   /* VA-KCVIET2 chế độ gọn: Spaces chỉ hiện khi sai */
      tk[i].classList.toggle('ok', o.ok); tk[i].classList.toggle('sai', sai); tk[i].textContent = (o.ok ? '✓ ' : (sai ? '✗ ' : '○ ')) + o.nhan;
      if (gon) tk[i].style.display = ((o.k === 'could' || o.k === 'phaydau') && !o.ok && !o.sai) || (o.k === 'cach' && !sai) ? 'none' : ''; });
    if (ta.id) [].forEach.call(D.querySelectorAll('[data-kcok][data-kcta="' + ta.id + '"]'), function (el) {   /* VA-KCVIET-08-12 checklist tự tick */
      var ks = String(el.getAttribute('data-kcok')).split(/[\s,]+/).filter(function (k) { return MUC[k]; });
      el.classList.toggle('kcDa', !!ta.__kcSua && !!ks.length && W.__kiemCau(ta.value, ks).every(function (o) { return o.ok; })); });   /* VA-KCVIET2: chỉ tick sau khi em tự sửa */
  }
  function gian(ta) {   /* ==VA-KCVIET5-08-12== ô data-kcgian: một dòng, tự giãn theo chữ (A2 RW Ch3 L2 bốn câu, thầy chọn «a») */
    if (!ta.hasAttribute('data-kcgian')) return;
    /* ==VA-KCGIANIMP-13-12== thầy 13/12 (ảnh điện thoại GIA 05 slide 12): «ô không tự mở rộng … cuộn lên trên và chữ bị che». Trang em có luật
       `#page section.slide [style*="height:"]{height:auto !important}` bắt ngay style vừa đặt → ô về 2 dòng. Đặt height bằng !important NỘI TUYẾN
       (thắng mọi luật trong stylesheet). VA-KCGIANIMP2 (soi ChatGPT B12 B13): đo bằng chiều cao 0 + scrollHeight, cộng viền thật
       (offsetHeight − clientHeight), giữ nguyên vị trí cuộn của trang và của khung cha trong lúc đo. */
    if (!ta.offsetParent) return;   /* slide đang ẩn: scrollHeight = 0 → đừng bóp ô (nhịp 1,5 s giãn lại khi slide hiện) */
    /* VA-KCGIANIMP3 (soi Gemini D2): trình duyệt có field-sizing:content (Chrome/Android) → để CSS tự giãn, gỡ height nội tuyến của mình;
       chỉ nhánh JS (Safari…) mới đo, và chỉ đo khi chữ hoặc bề ngang ô đổi (không giật khi bàn phím mở / nhịp 1,5 s). */
    try { if (W.CSS && CSS.supports && CSS.supports('field-sizing', 'content')) { if (ta.style.getPropertyPriority('height')) { ta.style.removeProperty('height'); ta.style.removeProperty('overflow-y'); } return; } } catch (eF) {}
    var khoa = ta.value.length + '|' + ta.value.slice(-40) + '|' + ta.clientWidth;
    if (ta.__kcGianKhoa === khoa && ta.scrollHeight <= ta.clientHeight + 1) return; ta.__kcGianKhoa = khoa;
    try { var cuon = [], p = ta.parentNode; while (p && p.nodeType === 1) { if (p.scrollTop) cuon.push([p, p.scrollTop]); p = p.parentNode; }
      var sy = W.pageYOffset, cu = ta.style.getPropertyValue('height'), vien = Math.max(0, ta.offsetHeight - ta.clientHeight);
      ta.style.setProperty('height', '0px', 'important'); var h = ta.scrollHeight, moi = h ? (h + vien) + 'px' : (cu || 'auto');
      ta.style.setProperty('height', moi, 'important');
      if (ta.scrollHeight <= ta.clientHeight + 1) ta.style.setProperty('overflow-y', 'hidden', 'important'); else ta.style.removeProperty('overflow-y');   /* Gemini B4: thiếu cao thì vẫn cuộn được */
      cuon.forEach(function (c) { c[0].scrollTop = c[1]; }); if (W.pageYOffset !== sy) W.scrollTo(W.pageXOffset, sy); } catch (eG) {}
  }
  function chep() {   /* VA-KCVIET2-08-12 ô data-kcchep: NÚT «📋 Copy my sentences» ngay trên ô (không tự chép theo nhịp nữa — Gemini vòng 2) */
    [].forEach.call(D.querySelectorAll('textarea[data-kcchep]'), function (ta) {
      if (ta.__kcChepNut || ta.readOnly) return;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'kcChepNut'; b.textContent = '📋 Copy my sentences';
      b.title = 'Copy your two sentences from Plan + write, then read them aloud and fix one mistake';
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation();
        var v = String(ta.getAttribute('data-kcchep')).split(/[\s,]+/).map(function (id) { var x = D.getElementById(id); return x ? String(x.value || '').trim() : ''; }).filter(Boolean).join(' ');
        if (!v) { b.textContent = '✍ Write in Plan + write first'; setTimeout(function () { b.textContent = '📋 Copy my sentences'; }, 1800); return; }
        ta.value = v; var ev = new Event('input', { bubbles: true }); ev.__kcTu = 1; ta.dispatchEvent(ev); try { ta.focus(); } catch (eF) {} });
      ta.__kcChepNut = b; ta.insertAdjacentElement('beforebegin', b);
    });
  }
  function gan() {
    [].forEach.call(D.querySelectorAll('section[data-kcnha] .vnNha textarea:not([data-kiemcau])'), function (ta) { ta.setAttribute('data-kiemcau', ta.closest('section').getAttribute('data-kcnha')); ta.setAttribute('data-kcgon', '1'); });   /* VA-KCVIET-08-12 · VA-KCVIET2 gọn */
    [].forEach.call(D.querySelectorAll('textarea[data-kiemcau]'), function (ta) {
      var n = ta.nextElementSibling;
      if (n && n.classList && n.classList.contains('ghNghe')) n.parentNode.removeChild(n);   /* hàng này có nút nghe riêng */
      ta.__ghN = 1;
      if (ta.__kcD || ta.readOnly) return;
      /* VA-KIEMCAU4-07-12 · chữ DÍNH nhau («andsentence») luật không đoán được → bật gạch đỏ chính tả của trình duyệt (tiếng Anh) */
      try { ta.spellcheck = true; ta.setAttribute('lang', 'en'); } catch (eS) {}
      var d = D.createElement('div'); d.className = 'kcDong';
      d.innerHTML = '<span class="kcTieu">Quick checks:</span>' + ds(ta).map(function (k) { return '<span class="tk">○ ' + MUC[k][0] + '</span>'; }).join('')
        + '<button type="button" class="kcNghe" title="Listen to my sentence">🔊 Listen</button>';
      d.__ta = ta; ta.__kcD = d; ta.insertAdjacentElement('afterend', d);
      ta.addEventListener('input', function (e) { if (!e.__kcTu) ta.__kcSua = 1; taiTu(); ve(ta); gian(ta);
        if (ta.hasAttribute('data-kcgian')) (W.requestAnimationFrame || setTimeout)(function () { gian(ta); });   /* VA-KCGIANIMP: chạy SAU hàm cao() của trang (nó đặt height thường, xoá !important) */ });
      ta.addEventListener('blur', function () { try { ta.__kcSel = ta.selectionStart; } catch (eS2) {} });   /* VA-KCVIET2 nhớ con trỏ cho chip */
      ve(ta);
    });
  }
  function may(v, b) {
    if (!W.speechSynthesis) { b.textContent = '⚠ no voice on this device'; return; }
    var vs = speechSynthesis.getVoices() || [], us = vs.filter(function (x) { return /en[-_]US/i.test(x.lang); }), uu = ['Natural', 'Online', 'Google US English', 'Samantha', 'Ava', 'Aria', 'Jenny'], g = null;
    for (var q = 0; q < uu.length && !g; q++) for (var r = 0; r < us.length; r++) if (us[r].name.indexOf(uu[q]) >= 0) { g = us[r]; break; }
    g = g || us[0] || null;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(v); u.lang = 'en-US'; if (g) u.voice = g; u.rate = 0.92; speechSynthesis.speak(u); } catch (e) {}
  }
  D.addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('button.kcNghe')) e.stopPropagation(); }, true);
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button.kcNghe') : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var ta = b.parentNode && b.parentNode.__ta, v = String((ta && ta.value) || '').replace(/\s+/g, ' ').trim();
    if (!v) { b.textContent = '✍ Write first'; setTimeout(function () { b.textContent = '🔊 Listen'; }, 1500); return; }
    if (W.__azDoc) W.__azDoc(v, b, function () { may(v, b); }); else may(v, b);
  }, true);
  function chonY(y) {   /* VA-KCVIET3-08-12 chọn một ý → ẩn ý khác */
    var k = y.closest('[data-kcchon]'); if (!k) return;
    [].forEach.call(k.querySelectorAll('.spIdea'), function (x) { x.style.display = x === y ? '' : 'none'; x.classList.toggle('kcYChon', x === y); });
    var b = k.querySelector('.kcYLai');
    if (!b) { b = D.createElement('button'); b.type = 'button'; b.className = 'kcYLai'; b.textContent = '↺ Other ideas'; k.appendChild(b); }
    b.style.display = '';
  }
  D.addEventListener('click', function (e) {   /* VA-KCVIET3-08-12 */
    var t = e.target; if (!t || !t.closest) return;
    var lai = t.closest('[data-kcchon] .kcYLai');
    if (lai) { e.preventDefault(); var k = lai.closest('[data-kcchon]'); [].forEach.call(k.querySelectorAll('.spIdea'), function (x) { x.style.display = ''; x.classList.remove('kcYChon'); }); lai.style.display = 'none'; return; }
    var y = t.closest('[data-kcchon] .spIdea');
    if (y) {   /* ==VA-KCCHON2-08-12== thầy 08/12: «bấm chọn xong cho bấm lại để hủy chọn» — chạm lại ý ĐANG chọn (ngoài chip) = bỏ chọn, hiện lại cả ba */
      if (y.classList.contains('kcYChon') && !t.closest('[data-kcvao]')) {
        var k2 = y.closest('[data-kcchon]'); [].forEach.call(k2.querySelectorAll('.spIdea'), function (x) { x.style.display = ''; x.classList.remove('kcYChon'); });
        var l2 = k2.querySelector('.kcYLai'); if (l2) l2.style.display = 'none';
      } else chonY(y);
    }
    var dn = t.closest('.kcDocNghe');
    if (dn) { e.preventDefault(); e.stopPropagation(); var v = String((dn.parentNode.querySelector('.kcDocChu') || {}).textContent || '').replace(/\s+/g, ' ').trim();
      if (!v || dn.parentNode.classList.contains('kcDocTrong')) return; if (W.__azDoc) W.__azDoc(v, dn, function () { may(v, dn); }); else may(v, dn); }
  }, true);
  function doc() {   /* VA-KCVIET3-08-12 khung đọc to: chữ của các ô nguồn */
    [].forEach.call(D.querySelectorAll('[data-kcdoc]'), function (k) {
      if (!k.__kcDocChu) { k.innerHTML = '<div class="kcDocChu"></div><button type="button" class="kcDocNghe" title="Listen to my sentences">🔊 Listen</button>'; k.__kcDocChu = k.querySelector('.kcDocChu'); }
      var v = String(k.getAttribute('data-kcdoc')).split(/[\s,]+/).map(function (id) { var x = D.getElementById(id); return x ? String(x.value || '').replace(/\s+/g, ' ').trim() : ''; }).filter(Boolean).join(' ');
      var hien = v || '✍ Write your sentences in step 2 first.';   /* VA-KCVIET5: không ghi số câu cố định */
      if (k.__kcDocChu.textContent !== hien) k.__kcDocChu.textContent = hien;
      k.classList.toggle('kcDocTrong', !v);
    });
  }
  D.addEventListener('input', function (e) { if (e.target && e.target.matches && e.target.matches('textarea[data-kiemcau]')) doc(); }, true);
  D.addEventListener('click', function (e) {   /* VA-KCVIET-08-12 chip gợi ý: bấm là chèn chữ vào ô */
    var c = e.target && e.target.closest ? e.target.closest('[data-kcvao]') : null; if (!c) return;
    var ta = D.getElementById(c.getAttribute('data-kcvao')); if (!ta || ta.readOnly) return;
    var chu = String(c.getAttribute('data-kcchu') || c.textContent || '').trim(), v = ta.value;
    var p = (typeof ta.__kcSel === 'number' && ta.__kcSel >= 0 && ta.__kcSel <= v.length) ? ta.__kcSel : v.length;   /* VA-KCVIET2: chèn tại con trỏ */
    var truoc = v.slice(0, p), sau = v.slice(p), them = (truoc && !/\s$/.test(truoc) ? ' ' : '') + chu + (sau && !/^[\s.,!?]/.test(sau) ? ' ' : '');
    ta.value = truoc + them + sau; ta.__kcSel = (truoc + them).length; ta.dispatchEvent(new Event('input', { bubbles: true }));
    try { ta.focus(); ta.setSelectionRange(ta.__kcSel, ta.__kcSel); } catch (eF) {}
  });
  gan(); giuCss(); chep(); doc(); setInterval(function () {
    gan(); giuCss(); chep(); doc();
    [].forEach.call(D.querySelectorAll('textarea[data-kiemcau]'), function (ta) { if (ta.value) ve(ta); if (ta.offsetParent && ta.hasAttribute('data-kcgian')) gian(ta); });   /* VA-KCGIANIMP3: gian tự bỏ qua khi không đổi */   /* bài cũ được khôi phục vào ô · VA-KCGIANIMP: ô khôi phục cũng giãn */
  }, 1500);
})();

/* ── khoi_kiemngu.js ── */
/* ==VA-KIEMNGU-13-12== Nút «🔍 Check grammar» cho ô viết câu có data-kiemngu (trang em). Thầy 13/12: «viết câu xong em bấm là sẽ giúp em kiểm
   tra các lỗi ngữ pháp» → AI (máy chủ nop-bai-noi /kiemngu) · CHỈ chỗ sai (gạch đỏ) + gợi ý tiếng Việt, KHÔNG đưa câu đúng · giữ hàng Quick checks.
   Nút nằm cuối hàng «Quick checks» (khoi_kiemcau); kết quả hiện ngay dưới hàng. Em gõ tiếp → kết quả mờ đi «câu đã đổi — bấm kiểm lại».
   Cần «Vào lớp» (mã em + mã lớp) — máy chủ chỉ nhận em có tên trong lớp. Không ghi gì vào bài nộp.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_kiemngu.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_kiemngu.js */
(function () {
  var W = window, D = document;
  if (W.__kiemngu) return; W.__kiemngu = 1;
  var URL_KNG = 'https://nop-bai-noi.xuancongspk4d.workers.dev/kiemngu';
  var LOAI = { ngu_phap: 'Ngữ pháp', chinh_ta: 'Chính tả', viet_hoa: 'Viết hoa', dau_cau: 'Dấu câu' };
  var BAO = { HET_LUOT_EM: 'Hôm nay em đã dùng hết lượt kiểm. Mai thử lại nhé.', HET_LUOT_LOP: 'Lớp đã dùng hết lượt kiểm hôm nay.',
    HET_LUOT_TONG: 'Máy kiểm đã hết lượt hôm nay.', EM_KHONG_O_LOP: 'Máy chưa nhận ra em trong lớp — bấm «Vào lớp» lại nhé.',
    CAU_QUA_NGAN: 'Viết ít nhất 2 từ tiếng Anh rồi kiểm nhé.', CAU_QUA_DAI: 'Câu dài quá (tối đa 400 ký tự) — em viết ngắn lại rồi kiểm nhé.',
    LOP_SAI_DANG: 'Máy chưa nhận ra lớp của em — bấm «Vào lớp» lại nhé.', ID_EM_SAI_DANG: 'Máy chưa nhận ra em — bấm «Vào lớp» lại nhé.' };
  /* ==VA-KIEMNGU3-13-12== soi ChatGPT 13/12 12h19 B18–B19: mã lỗi nội bộ (DEM_LOI, SUPABASE_LOI, AI_…) không hiện cho em → một câu chung */
  var BAO_CHUNG = 'Máy kiểm đang bận, chưa kiểm được câu này. Em thử lại sau ít phút nhé.';
  function em() {
    var ks = [W.sessionStorage, W.localStorage];
    for (var i = 0; i < ks.length; i++) { try { var a = ks[i].getItem('stu:id'), b = ks[i].getItem('stu:class'); if (a && b) return { id: a, lop: b }; } catch (e) {} }
    return null;
  }
  function chuan(s) { return String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* ==VA-KIEMNGU2-13-12== thầy 13/12 (ảnh điện thoại): «trình bày lại phần sửa cho rõ ràng hơn» — khung riêng có tiêu đề số chỗ cần sửa ·
     câu của em với chỗ sai gạch đỏ (chỗ THIẾU từ hiện dấu ‸ đỏ, không tô từ đứng trước) · mỗi lỗi một thẻ: số tròn đỏ + chữ + loại + gợi ý ·
     dòng cuối dặn em tự sửa. Không dùng <mark>/<ol> (trang tô vàng <mark>, <ol> đánh số đôi «1. ①»). */
  /* ==VA-KNGNGUCANH-16-12== thầy 16/12 chọn «Có»: gửi kèm đề slide · khung câu · các câu khác cùng slide (ngữ cảnh) · hiện «💡 Writing tip» riêng với lỗi ngữ pháp */
  function chuNut(x) { return chuan((x && (x.innerText || x.textContent)) || ''); }
  function nguCanh(ta) {
    var s = ta.closest ? ta.closest('section') : null, r = { de: '', khung: '', ngu_canh: [] }; if (!s) return r;
    var h = s.querySelector('h2'), sb = s.querySelector('.sub b'); r.de = (chuNut(h) + (sb ? ' — ' + chuNut(sb) : '')).slice(0, 300);
    function khungCua(o) { var p = o.previousElementSibling; while (p && !/\bsub\b/.test(p.className || '')) p = p.previousElementSibling; return p ? chuNut(p).replace(/_{2,}|\s{2,}/g, ' ___ ').slice(0, 160) : ''; }
    r.khung = khungCua(ta);
    [].forEach.call(s.querySelectorAll('textarea[data-kiemngu]'), function (o) { if (o === ta) return; var v = chuan(o.value); if (v) r.ngu_canh.push(((khungCua(o) || 'Sentence') + ': ' + v).slice(0, 300)); });
    r.ngu_canh = r.ngu_canh.slice(0, 4); return r;
  }
  function veMeo(meo) { return meo ? '<div class="kngMeo"><b>💡 Writing tip</b> ' + esc(meo) + '</div>' : ''; }
  function veKq(hop, cau, ds, meo) {
    if (!ds.length) { hop.innerHTML = '<div class="kngTieu kngXanh">✓ Grammar: máy không thấy lỗi</div>' + veMeo(meo) + '<div class="kngCuoi">Máy có thể sót — thầy vẫn xem lại câu của em.</div>'; return; }
    ds = ds.slice().sort(function (a, b) { return a.vt - b.vt; });   /* đánh số theo thứ tự trong câu (trái → phải) */
    var thu = ds.map(function (x, k) { return { x: x, so: k + 1 }; }), h = '', i = 0;
    thu.forEach(function (o) {
      var x = o.x, cuoi = x.vt + x.trich.length;
      var nhan = x.loai === 'dau_cau' ? 'thiếu dấu câu' : 'thiếu từ';
      if (x.thieu && cuoi === i) { h += '<span class="kngChen" aria-label="' + nhan + '">‸<b class="kngSo">' + o.so + '</b></span>'; return; }   /* VA-KIEMNGU3 B6: «thiếu» ngay sau một từ sai */
      if (x.vt < i) return;
      if (x.thieu) { h += esc(cau.slice(i, cuoi)) + '<span class="kngChen" aria-label="' + nhan + '">‸<b class="kngSo">' + o.so + '</b></span>'; }
      else { h += esc(cau.slice(i, x.vt)) + '<span class="kngSai">' + esc(cau.slice(x.vt, cuoi)) + '<b class="kngSo">' + o.so + '</b></span>'; }
      i = cuoi;
    });
    h += esc(cau.slice(i));
    hop.innerHTML = '<div class="kngTieu kngDo">🔍 Grammar · ' + ds.length + ' chỗ cần sửa</div><div class="kngCau">' + h + '</div>'
      + ds.map(function (x, k) {
        var dc = x.loai === 'dau_cau', dau = x.thieu ? (dc ? 'Thiếu dấu câu sau «' : 'Thiếu từ sau «') + esc(x.trich) + '»' : '«' + esc(x.trich) + '»';
        return '<div class="kngMuc"><b class="kngSo kngSoTo">' + (k + 1) + '</b><div class="kngMucChu"><div class="kngMucDau"><span class="kngChu">' + dau + '</span>'
          + '<span class="kngLoai">' + (x.thieu ? (dc ? 'Dấu câu' : 'Thiếu từ') : (LOAI[x.loai] || 'Lỗi')) + '</span></div><div class="kngGoi">' + esc(x.goi_y) + '</div></div></div>';
      }).join('') + (ds.some(function (x) { return x.thieu; }) ? '<div class="kngChuGiai"><span class="kngChen">‸</span> = chỗ cần thêm chữ hoặc dấu</div>' : '') + veMeo(meo)
      + '<div class="kngCuoi">✍ Sửa trong ô ở trên, rồi bấm 🔍 Check grammar lần nữa.</div>';
  }
  function kiem(ta, nut, hop) {
    var cau = chuan(ta.value), e = em();
    hop.hidden = false; hop.classList.remove('kngCu');
    if (!e) { hop.innerHTML = '<div class="kngBao">Bấm «Vào lớp» trước để dùng nút kiểm nhé.</div>'; return; }
    if (cau.split(' ').filter(function (w) { return /[A-Za-z]/.test(w); }).length < 2) { hop.innerHTML = '<div class="kngBao">' + BAO.CAU_QUA_NGAN + '</div>'; return; }
    if (cau.length > 400) { hop.innerHTML = '<div class="kngBao">' + BAO.CAU_QUA_DAI + '</div>'; return; }
    ta.__kngCau = '';   /* VA-KIEMNGU3 (Gemini B1): đang chờ thì không còn «câu đã kiểm» để so */
    nut.disabled = true; nut.textContent = '⏳ Checking…'; hop.innerHTML = '<div class="kngNho">Máy đang đọc câu của em…</div>';
    var huy = W.AbortController ? new AbortController() : null;
    var xong = 0, hen = setTimeout(function () { if (xong) return; xong = 1; try { huy && huy.abort(); } catch (eA) {} ket('<div class="kngBao">Máy kiểm chưa trả lời — câu của em vẫn còn. Bấm thử lại nhé.</div>'); }, 20000);
    function ket(html) { nut.disabled = false; nut.textContent = '🔍 Check grammar'; if (html != null) hop.innerHTML = html; }
    var chuDe = '';
    try { chuDe = (ta.closest('section') && ta.closest('section').getAttribute('data-kngchude')) || ta.getAttribute('data-kiemngu') || ''; } catch (eC) {}
    fetch(URL_KNG, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify((function () { var b = { lop: e.lop, em: e.id, cau: cau, chu_de: chuDe }, n = nguCanh(ta); b.de = n.de; b.khung = n.khung; b.ngu_canh = n.ngu_canh; return b; })()), signal: huy ? huy.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return { ok: false, loi: 'HTTP_' + r.status }; }); })
      .then(function (j) {
        if (xong) return; xong = 1; clearTimeout(hen);
        if (!j || !j.ok) { ket('<div class="kngBao">' + (BAO[j && j.loi] || BAO_CHUNG) + '</div>'); return; }
        if (chuan(ta.value) !== cau) { ket('<div class="kngBao">Em đã sửa câu. Bấm 🔍 Check grammar để kiểm câu mới nhé.</div>'); return; }   /* VA-KIEMNGU3 B8: em gõ tiếp khi đang chờ */
        ket(null); ta.__kngCau = cau; veKq(hop, j.cau || cau, Array.isArray(j.loi) ? j.loi : [], typeof j.meo === 'string' ? j.meo : '');
      })
      .catch(function () { if (xong) return; xong = 1; clearTimeout(hen); ket('<div class="kngBao">Chưa kết nối được với máy kiểm. Em thử lại sau nhé.</div>'); });
  }
  function gan() {
    [].forEach.call(D.querySelectorAll('textarea[data-kiemngu]'), function (ta) {
      if (ta.__kngNut || ta.readOnly) return;
      var hang = ta.__kcD || null;
      if (!hang && ta.hasAttribute('data-kiemcau')) return;           /* chờ khoi_kiemcau dựng hàng Quick checks */
      var nut = D.createElement('button'); nut.type = 'button'; nut.className = 'kngNut'; nut.textContent = '🔍 Check grammar';
      var hop = D.createElement('div'); hop.className = 'kngHop'; hop.hidden = true; hop.setAttribute('aria-live', 'polite');
      if (hang) { hang.appendChild(nut); hang.insertAdjacentElement('afterend', hop); }
      else { var d = D.createElement('div'); d.className = 'kngHang'; d.appendChild(nut); ta.insertAdjacentElement('afterend', d); d.insertAdjacentElement('afterend', hop); }
      ta.__kngNut = nut;
      nut.addEventListener('click', function (ev) { ev.stopPropagation(); kiem(ta, nut, hop); });
      ta.addEventListener('input', function () { if (!hop.hidden && ta.__kngCau) hop.classList.toggle('kngCu', chuan(ta.value) !== ta.__kngCau); });   /* gõ về đúng câu cũ → hết mờ */
    });
  }
  D.addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('button.kngNut,.kngHop')) e.stopPropagation(); }, true);
  var css = D.createElement('style');
  var P = 'html body .kngHop ';
  css.textContent = '.kngNut{margin-left:auto;font:inherit;font-size:.85em;font-weight:700;padding:.25em .7em;border-radius:999px;border:2px solid #2dd4bf;background:rgba(45,212,191,.12);color:inherit;cursor:pointer}'
    + '.kngNut:disabled{opacity:.6;cursor:wait}.kngHang{display:flex;margin:.3em 0}'
    + 'html body .kngHop{margin:.5em 0 .9em!important;padding:.8em 1em!important;border-radius:14px!important;border:2px solid #52657A!important;background:#16263A!important;'
    + 'font-size:clamp(15px,4.2vw,19px)!important;line-height:1.45!important;color:#F3F5F7!important;text-align:left!important}'
    + P + '.kngTieu{display:inline-block;font-weight:800;font-size:1.05em;padding:.15em .7em;border-radius:999px;margin-bottom:.55em}'
    + P + '.kngDo{background:rgba(248,113,113,.16);color:#FCA5A5;border:1.5px solid rgba(248,113,113,.6)}'
    + P + '.kngXanh{background:rgba(52,211,153,.14);color:#6EE7B7;border:1.5px solid rgba(52,211,153,.55)}'
    + P + '.kngCau{font-size:1.15em;padding:.5em .75em;border-radius:10px;background:#1D2D40;border:1px solid #33475E;margin-bottom:.6em;overflow-wrap:anywhere}'
    + P + '.kngSai{text-decoration:underline wavy #F87171;text-decoration-thickness:2px;text-underline-offset:4px;color:#FECACA}'
    + P + '.kngChen{color:#F87171;font-weight:900;margin:0 .05em;white-space:nowrap}'
    + P + '.kngSo{display:inline-flex;align-items:center;justify-content:center;min-width:1.25em;height:1.25em;border-radius:999px;background:#EF4444;color:#fff;'
    + 'font-size:.62em;font-weight:800;vertical-align:super;margin-left:.15em;line-height:1}'
    + P + '.kngMuc{display:flex;gap:.6em;align-items:flex-start;padding:.55em .2em;border-top:1px solid #33475E}'
    + P + '.kngSoTo{vertical-align:baseline;font-size:.85em;min-width:1.6em;height:1.6em;margin:.1em 0 0;flex:none}'
    + P + '.kngMucChu{flex:1;min-width:0}' + P + '.kngMucDau{display:flex;flex-wrap:wrap;gap:.2em .6em;align-items:baseline}'
    + P + '.kngChu{font-weight:800;color:#FCA5A5}' + P + '.kngLoai{font-size:.78em;font-weight:700;color:#FACC15;border:1px solid rgba(250,204,21,.5);border-radius:6px;padding:0 .4em}'
    + P + '.kngGoi{margin-top:.15em;color:#E2E8F0}'
    + P + '.kngChuGiai{margin-top:.35em;font-size:.85em;color:#B8C5D2}'
    + P + '.kngCuoi{margin-top:.5em;padding-top:.5em;border-top:1px dashed #33475E;font-size:.9em;color:#B8C5D2}'
    + P + '.kngMeo{margin-top:.55em;padding:.5em .75em;border-radius:10px;border:1.5px solid rgba(125,211,252,.55);background:rgba(125,211,252,.10);color:#E0F2FE}' + P + '.kngMeo b{color:#7DD3FC;margin-right:.35em}'
    + P + '.kngBao{color:#FBBF24}' + P + '.kngNho{color:#B8C5D2;font-size:.9em}'
    + 'html body .kngHop.kngCu>*{opacity:.45}html body .kngHop.kngCu::after{content:"Câu đã đổi — bấm 🔍 Check grammar để kiểm lại.";display:block;font-size:.9em;margin-top:.4em;color:#FBBF24}';
  css.id = 'VA-KIEMNGU-css';
  function giuCss() {   /* VA-KIEMNGU2: trang thay documentElement sau khi tải → thẻ style rơi khỏi DOM; gắn lại mỗi nhịp (như giuCss của khoi_kiemcau) */
    if (!D.getElementById('VA-KIEMNGU-css')) (D.head || D.documentElement).appendChild(css);
  }
  giuCss();
  setInterval(function () { gan(); giuCss(); }, 700);
  gan(); D.addEventListener('DOMContentLoaded', gan);   /* khối nạp defer — DOM đã có; gắn hai lần không sao (__kngNut) */
})();

/* ── khoi_gialuoi.js ── */
/* ==VA-GIALUOI-13-12== Trang em GIA (hoc-grammar-NN) trên ĐIỆN THOẠI (≤ 700px): lưới thẻ .grid.giaL2 bớt xuống hàng.
   Thầy 13/12 (ảnh slide 6 GIA 05 «xuống hàng nhiều quá») → «có nhé» lan 18 bài → duyệt ảnh trước/sau với ý: «phần time words để 1 cột hợp lý hơn».
   · Thẻ LUẬT (thẻ có nhãn vàng .giaCT): 1 cột, mỗi thẻ một hàng — trái luật, phải nhãn + ví dụ.
   · Thẻ TỪ / CỤM ngắn: 2 cột.
   · Slide từ chỉ THỜI GIAN (nhãn slide có «Time»: Time words · Time hints · Past time points): 1 cột gọn — trái cụm Anh, phải nghĩa Việt.
   Chỉ CSS (chữ, đáp án không đổi); máy tính / deck thầy không đổi. Thẻ <style> gắn lại mỗi nhịp (trang thay documentElement sau khi tải).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_gialuoi.js → site/khoi-chung-tq.js (va_tratu_that.py). Đo 13/12: 23 slide / 18 bài, khối thẻ ngắn 30–74 %. */
(function () {
  var W = window, D = document;
  if (W.__giaLuoi) return; W.__giaLuoi = 1;
  if (!/hoc-grammar-\d\d/.test(location.pathname)) return;
  var G = 'html body #page section.slide .grid.giaL2', T = 'html body #page section.slide[data-label*="time" i] .grid.giaL2:not(:has(>.card>.sub>.giaCT))';   /* cùng :not(:has()) để thắng luật 2 cột (độ ưu tiên) */
  var css = D.createElement('style'); css.id = 'VA-GIALUOI-css';
  css.textContent = '@media (max-width:700px){'
    + G + '{gap:.4rem!important}'
    + G + ':has(>.card>.sub>.giaCT){grid-template-columns:1fr!important}'
    + G + ':has(>.card>.sub>.giaCT)>.card{display:grid!important;grid-template-columns:7.2rem 1fr;column-gap:.7rem;align-items:center;padding:.5rem .75rem!important;min-height:0!important}'
    + G + ':has(>.card>.sub>.giaCT)>.card>.big{font-size:2.1rem!important;line-height:1.15!important;margin:0!important}'
    + G + ':has(>.card>.sub>.giaCT)>.card>.sub{font-size:1.5rem!important;line-height:1.4!important;margin:0!important}'
    + G + '>.card>.sub>.giaCT{font-size:1.3rem!important;padding:.05rem .5rem!important;margin-bottom:.15rem!important}'
    + G + ':not(:has(>.card>.sub>.giaCT)){grid-template-columns:repeat(2,minmax(0,1fr))!important}'
    + G + ':not(:has(>.card>.sub>.giaCT))>.card{padding:.45rem .6rem!important;min-height:0!important}'
    + G + ':not(:has(>.card>.sub>.giaCT))>.card>.big{font-size:1.75rem!important;line-height:1.2!important}'
    + G + ':not(:has(>.card>.sub>.giaCT))>.card>.vi{font-size:1.3rem!important}'
    /* slide từ chỉ thời gian: 1 cột, mỗi thẻ một hàng (Anh trái · Việt phải) */
    + T + '{grid-template-columns:1fr!important}'
    + T + '>.card{display:flex!important;align-items:baseline;justify-content:space-between;gap:.8rem;text-align:left!important;padding:.45rem .8rem!important;min-height:0!important}'
    + T + '>.card>.big{font-size:1.85rem!important;line-height:1.25!important;margin:0!important;text-align:left!important}'
    + T + '>.card>.vi{font-size:1.35rem!important;margin:0!important;text-align:right!important;flex:0 1 45%}'
    + '}';
  function giu() { if (!D.getElementById('VA-GIALUOI-css')) (D.head || D.documentElement).appendChild(css); }
  giu(); setInterval(giu, 1000);
})();

/* ── khoi_a2luoi.js ── */
/* ==VA-A2LUOI-13-12== Trang em A2 (hoc-a2-*) trên ĐIỆN THOẠI (≤ 700px): lưới 3–4 cột chỉ gồm thẻ NGẮN (mỗi thẻ ≤ 3 từ) → 2 cột;
   lưới toàn ẢNH (mỗi thẻ có ảnh, ≤ 4 từ) → 3 ảnh nhỏ cạnh nhau. Lưới khác (thẻ nhiều chữ, có ô viết) giữ nguyên.
   Thầy 13/12 «làm 2» (mang khung thẻ gọn GIA sang A2) → đo 23 slide A2: 5 slide dài (Predict rw-c3l1 432→193 · ảnh healthy c7l4 747→64 ·
   Pine Point words 370→167 · Notes in boxes 210→91 · Try it 200→165) → thầy «duyệt nhé». Chỉ CSS + một lớp đánh dấu; máy tính / deck thầy không đổi.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_a2luoi.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function () {
  var W = window, D = document;
  if (W.__a2Luoi) return; W.__a2Luoi = 1;
  if (!/hoc-(a1|a2|b1)-/.test(location.pathname)) return;   /* ==VA-A1B1LUOI-13-12== thầy duyệt mở thêm A1 · B1 (đo: A1 5 slide Warm-up ảnh, vd RW Ch4 L1 2838→452px · B1 ~8 slide) */
  var css = D.createElement('style'); css.id = 'VA-A2LUOI-css';
  var N = 'html body #page section.slide .grid.luoiNgan.luoiNgan.luoiNgan', A = 'html body #page section.slide .grid.luoiAnh.luoiAnh.luoiAnh';
  css.textContent = '@media (max-width:700px){' + N + '{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:.45rem!important}'
    + A + '{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:.4rem!important}' + A + ' img{max-height:7.5rem!important;width:100%!important;object-fit:cover!important}}';
  function tu(c) { return String(c.innerText || '').trim().split(/\s+/).filter(Boolean).length; }   /* chữ ĐANG HIỆN (mặt sau thẻ từ, nghĩa ẩn không tính) */
  function danh() {
    [].forEach.call(D.querySelectorAll('section.slide .grid:not([data-a2luoi])'), function (g) {
      if (!g.offsetParent) return;   /* chỉ xét khi slide đang hiện — innerText của slide ẩn = cả chữ ẩn */
      g.setAttribute('data-a2luoi', '1');
      if (!/repeat\(\s*[34]\s*,\s*1fr\s*\)/.test(g.getAttribute('style') || '')) return;
      var k = [].slice.call(g.children); if (k.length < 3 || g.querySelector('textarea')) return;
      var max = Math.max.apply(null, k.map(tu)), anh = k.every(function (c) { return c.tagName === 'IMG' || c.querySelector('img'); });
      if (anh && max <= 4) g.classList.add('luoiAnh'); else if (!anh && max <= 3) g.classList.add('luoiNgan');
    });
  }
  function giu() { if (!D.getElementById('VA-A2LUOI-css')) (D.head || D.documentElement).appendChild(css); }
  giu(); danh(); setInterval(function () { giu(); danh(); }, 400);   /* slide mới hiện → xếp lại trong ≤ 0,4 giây */
})();

/* ── khoi_nghecau.js ── */
/* ==VA-NGHECAU-08-12== NGHE TỪNG CÂU của bài mẫu — thầy 08/12 (A2 RW Ch3 L2 slide 12 «Lan's paragraph»): «thử thêm tiếng V4 cho phần model
   paragraph rồi cho phép em chọn 1 hoặc nhiều câu để nghe nhé.»
   Khung chứa các câu <span class="rs"><b class="spNum">n</b>…</span> mang data-nghecau="<tên file với {n}>" (vd A2_RW_C3L2_lan_{n}_v4.mp3).
   Trên khung một hàng: «🔊 ▶ All · ▶ Selected (k) · ⏹ · Tap a number to choose sentences.» — chạm số câu = chọn/bỏ chọn câu ấy.
   Phát lần lượt audio/<file câu n> (trang web: audio/ → R2 qua _redirects; deck thầy file://: audio/ cạnh deck); câu đang đọc sáng vàng.
   File chưa có / lỗi → đọc bằng giọng máy (Ava qua __azDoc nếu có — không có thì speechSynthesis) rồi sang câu sau.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_nghecau.js → site/khoi-chung-tq.js (va_tratu_that.py) · deck: chèn tay (va_nghecau.py).
   Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_nghecau.js */
(function () {
  var W = window, D = document;
  if (W.__ngheCau) return; W.__ngheCau = 1;
  var st = D.createElement('style'); st.id = 'VA-NGHECAU-08-12';
  st.textContent = '.ncHang{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .7rem;margin:0 0 .6rem;font-size:1.7rem}'
    + '.ncHang button{font:inherit;font-size:1.6rem;cursor:pointer;padding:.25rem .95rem;border-radius:999px;border:1px solid rgba(127,243,228,.6);background:rgba(16,44,74,.85);color:#eaf2fb}'
    + '.ncHang button:disabled{opacity:.45;cursor:default}.ncHang .ncGoi{opacity:.75;font-size:.9em}'
    + '[data-nghecau] .spNum{cursor:pointer;transition:transform .1s}[data-nghecau] .rs.ncChon .spNum{outline:3px solid #7ff3e4;outline-offset:2px}'
    + '[data-nghecau] .rs.ncDang{background:rgba(255,215,122,.28);border-radius:6px;box-shadow:0 0 0 3px rgba(255,215,122,.28)}'
    + '.paper .ncHang button{background:rgba(0,0,0,.04);color:inherit;border-color:rgba(0,0,0,.25)}';
  function giuCss() { if (!D.getElementById('VA-NGHECAU-08-12')) (D.head || D.documentElement).appendChild(st); }
  var dang = null;   /* { k: khung, hang: [n…], i, au } */
  function cau(k) { return [].slice.call(k.querySelectorAll('.rs')); }
  function so(rs) { var b = rs.querySelector('.spNum'); return b ? parseInt(b.textContent, 10) : 0; }
  function chu(rs) { var c = rs.cloneNode(true), b = c.querySelector('.spNum'); if (b) b.parentNode.removeChild(b); return c.textContent.replace(/\s+/g, ' ').trim(); }
  function dung() {
    if (!dang) return; var d = dang; dang = null;
    try { if (d.au) { d.au.onended = d.au.onerror = null; d.au.pause(); } } catch (e) {}
    try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e2) {}
    cau(d.k).forEach(function (r) { r.classList.remove('ncDang'); });
  }
  function may(v, xong) {
    if (!W.speechSynthesis || !W.SpeechSynthesisUtterance) { setTimeout(xong, 1500); return; }
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(v); u.lang = 'en-US'; u.rate = 0.9; u.onend = xong; u.onerror = xong; speechSynthesis.speak(u); }
    catch (e) { setTimeout(xong, 1500); }
  }
  function tiep() {
    if (!dang) return; var d = dang, ds = cau(d.k);
    ds.forEach(function (r) { r.classList.remove('ncDang'); });
    if (d.i >= d.hang.length) { dang = null; return; }
    var n = d.hang[d.i++], rs = ds.filter(function (r) { return so(r) === n; })[0];
    if (!rs) return tiep();
    rs.classList.add('ncDang');
    var f = String(d.k.getAttribute('data-nghecau')).replace('{n}', n);
    var au = new Audio('audio/' + f); d.au = au;
    var xong = function () { if (dang === d) tiep(); };
    au.onended = xong;
    au.onerror = function () { au.onerror = null; if (dang === d) may(chu(rs), xong); };   /* chưa có file → giọng máy */
    var p = au.play(); if (p && p['catch']) p['catch'](function () { if (dang === d && au.onerror) au.onerror(); });
  }
  function phat(k, hang) { dung(); if (!hang.length) return; dang = { k: k, hang: hang, i: 0, au: null }; tiep(); }
  function capNhat(k) {
    var h = k.__ncH; if (!h) return;
    var c = cau(k).filter(function (r) { return r.classList.contains('ncChon'); }).length, b = h.querySelector('.ncChonNut');
    b.textContent = '▶ Selected (' + c + ')'; b.disabled = !c;
  }
  function gan() {
    giuCss();
    [].forEach.call(D.querySelectorAll('[data-nghecau]'), function (k) {
      if (k.__ncH) return;
      var h = D.createElement('div'); h.className = 'ncHang';
      h.innerHTML = '<span>🔊</span><button type="button" class="ncTatNut">▶ All</button><button type="button" class="ncChonNut" disabled>▶ Selected (0)</button>'
        + '<button type="button" class="ncDungNut" title="Stop">⏹</button><span class="ncGoi">Tap a number to choose sentences.</span>';
      k.parentNode.insertBefore(h, k); k.__ncH = h; h.__k = k;
    });
  }
  D.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var b = t.closest('.ncHang button');
    if (b) { e.preventDefault(); e.stopPropagation(); var k = b.parentNode.__k; if (!k) return;
      if (b.classList.contains('ncDungNut')) return dung();
      var ds = cau(k); if (b.classList.contains('ncChonNut')) ds = ds.filter(function (r) { return r.classList.contains('ncChon'); });
      return phat(k, ds.map(so).filter(Boolean)); }
    var n = t.closest('[data-nghecau] .spNum');
    if (n) { e.preventDefault(); e.stopPropagation(); var rs = n.closest('.rs'), k2 = n.closest('[data-nghecau]'); rs.classList.toggle('ncChon'); capNhat(k2); }
  }, true);
  W.__ngheCauApi = { phat: phat, dung: dung, dang: function () { return dang; } };   /* cho bài kiểm */
  gan(); setInterval(gan, 1500);
})();

/* ── khoi_nghedungcau.js ── */
/* ==VA-NGHEDUNGCAU-24-12== · chữa bài nghe: bấm số câu (hay 🎧 nghe lại) thì phát ĐÚNG CÂU có đáp án, ĐÚNG BÀI NGHE có câu ấy
   ② Bài kể một mình thì một dòng lời thoại là cả đoạn 20–47 giây, khung theo dòng phát cả đoạn. Thầy 23/09: «phát từ đầu câu, ngừng ở cuối câu».
   ③ Trang em chọn máy nghe theo SLIDE (máy đầu tiên của slide, không có thì máy của slide trước): 14 câu ở A2 phát nhầm bài nghe khác (đo trên trang thật 24/12).
   Cách làm: phatDoan() của trang đặt data-a, data-b, data-cl-moc lên nút ▶ rồi tự bấm nút. Nghe cú bấm ấy ở window (trước mọi tay nghe khác) và sửa khung, đổi nút khi sai băng.
   Chỉ đọc mốc từng chữ có sẵn trong lời thoại. Không tính được thì để nguyên khung cũ. Không đụng câu hỏi, khoá, chữ, tiếng. */
(function () {
  var W = window, D = document; if (W.__ngheDungCau) return;
  var VT = /^(mr|mrs|ms|dr|st|vs|etc|prof|no|e\.g|i\.e|u\.s|a\.m|p\.m|[a-z])\.$/i, nho = null, luc = 0;
  function ch(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function het(w) { w = String(w || '').trim(); return /[.?!…]["”’')]*$/.test(w) && !VT.test(w.replace(/^["“‘'(]+|["”’')]+$/g, '')); }
  function ten(x) { x = String(x || '').split('?')[0].split('/').pop(); try { return decodeURIComponent(x); } catch (e) { return x; } }
  function so(e, t) { return e ? parseFloat(e.getAttribute(t)) : NaN; }
  function cacDong() { var d = D.querySelectorAll('#script .sgrp p'); return d.length ? d : D.querySelectorAll('#script p'); }
  /* {a, b, tep}: a, b = NaN khi không có mốc từng chữ (giữ khung cũ, chỉ biết tệp) · null = không biết gì */
  function khung(kh, dong) {
    var o = kh.matches('[data-loi]') ? kh : kh.querySelector('[data-loi]'), k0 = o ? parseInt(o.getAttribute('data-loi'), 10) - 1 : NaN, tep = null, A = null, B = null;
    if (dong[k0]) tep = ten(dong[k0].getAttribute('data-af'));
    var zs = String(kh.getAttribute('data-cum') || '').split('|').filter(function (z) { return /^\d+:/.test(z); });
    for (var n = 0; n < zs.length; n++) {
      var k = parseInt(zs[n], 10) - 1, c = ch(zs[n].slice(zs[n].indexOf(':') + 1)), p = dong[k], af = p ? p.getAttribute('data-af') || '' : ''; if (!p || !c) { A = null; break; }
      if (n && ten(af) !== tep) { A = null; break; } tep = ten(af);
      var L = [].filter.call(p.querySelectorAll('.kwN[data-w0]'), function (w) { return !w.querySelector('.kwN'); }), s = '', po = L.map(function (w) { var x = s.length; s += ch(w.textContent); return x; }), j = s.indexOf(c);
      if (j < 0) { A = null; break; }
      var a = 0, b = 0; po.forEach(function (x, m) { if (x <= j) a = m; if (x <= j + c.length - 1) b = m; });
      while (a > 0 && !het(L[a - 1].textContent)) a--;
      while (b < L.length - 1 && !het(L[b].textContent)) b++;
      var cung = function (x) { return x && (x.getAttribute('data-af') || '') === af ? x : null; };
      var t0 = so(L[a], 'data-w0'), t1 = so(L[b], 'data-w1'), tr = a ? so(L[a - 1], 'data-w1') : so(cung(dong[k - 1]), 'data-den'), sa = b < L.length - 1 ? so(L[b + 1], 'data-w0') : so(cung(dong[k + 1]), 'data-t');
      t0 -= isNaN(tr) ? 0.3 : Math.min(0.3, Math.max(0, (t0 - tr) / 2)); t1 += isNaN(sa) ? 0.6 : Math.min(0.6, Math.max(0, (sa - t1) / 2));
      if (isNaN(t0) || isNaN(t1) || t1 <= t0) { A = null; break; }
      A = A === null ? t0 : Math.min(A, t0); B = B === null ? t1 : Math.max(B, t1);
    }
    if (A === null && o) {   /* không có cụm đáp án hay mốc từng chữ: theo DÒNG, y như VA-KHUNGCAU-21-11 (trang nào thiếu khối ấy thì hết phát dư 2 giây mỗi đầu) */
      var ks = o.getAttribute('data-loi').split(',').map(function (x) { return parseInt(x, 10) - 1; }).filter(function (x) { return dong[x]; }), p0 = dong[ks[0]], p1 = dong[ks[ks.length - 1]], u = so(p0, 'data-t'), v = so(p1, 'data-den');
      if (!isNaN(u) && !isNaN(v) && v > u) {
        var cg = function (x, y) { return x && (x.getAttribute('data-af') || '') === (y.getAttribute('data-af') || '') ? x : null; }, e0 = so(cg(dong[ks[0] - 1], p0), 'data-den'), e1 = so(cg(dong[ks[ks.length - 1] + 1], p1), 'data-t');
        A = u - (isNaN(e0) ? 0.3 : Math.min(0.3, Math.max(0, (u - e0) / 2))); B = v + (isNaN(e1) ? 0.6 : Math.min(0.6, Math.max(0, (e1 - v) / 2)));
      }
    }
    return tep ? { a: A === null ? NaN : Math.max(0, A), b: A === null ? NaN : B, tep: tep } : null;
  }
  W.addEventListener('click', function (ev) { try {
    var t = ev.target; if (!t || !t.closest) return;
    var n = t.closest('.aud[data-file]');
    if (!n || n.getAttribute('data-cl-moc') !== '1') { if (!t.closest('.aud')) { var c0 = t.closest('.qitem, .crow, .tfrow'); if (c0 || ev.isTrusted) { nho = c0; luc = Date.now(); } /* ==VA-NGHEDUNG2-29-12== trang em tự bấm nút 📜 để mở lời thoại: cú bấm của máy không được xoá câu em vừa chọn */ } return; }   /* nút ⏹ do phatDoan() tự bấm không phải em bấm */
    if (!nho || Date.now() - luc > 1500) return;
    var r = khung(nho, cacDong()); if (!r) return;
    if (!isNaN(r.a)) { n.setAttribute('data-a', r.a.toFixed(2)); n.setAttribute('data-b', r.b.toFixed(2));  /* ==VA-NGHELANHAI-29-12== bấm câu thứ hai trên cùng nút ▶: ⏹ của phatDoan() đã đưa về đầu DÒNG, máy phát không tua lại nên phát dư từ đầu đoạn. Bấm ⏹ lần nữa, lúc này data-a là đầu CÂU */ var st = n.closest('section.slide'), sp = st && st.querySelector('.aud[data-stop]'); if (sp) sp.click(); }
    if (ten(n.getAttribute('data-file')) === r.tep) return;
    var m = [].filter.call(D.querySelectorAll('.aud[data-file]'), function (x) { return ten(x.getAttribute('data-file')) === r.tep; })[0]; if (!m) return;   /* băng của câu này không có nút nào: để như cũ */
    ev.stopImmediatePropagation(); ev.preventDefault();
    ['data-a', 'data-b', 'data-cl-moc'].forEach(function (x) { m.setAttribute(x, n.getAttribute(x)); n.removeAttribute(x); });
    var s1 = nho.closest('section.slide'); if (s1 && m.closest('section.slide') !== s1) s1.setAttribute('data-nghe-muon', '1');
    m.click();
  } catch (e) {} }, true);
  W.__ngheDungCau = { khung: khung, cacDong: cacDong };
})();

/* ── khoi_lamwh.js ── */
/* ==VA-LAMWH-08-12== Word Hunt trên TRANG DỰ PHÒNG lam-* chơi dạng game như trên lớp.
   Thầy 08/12 (ảnh điện thoại lam-a2-rw-c3l1): «phần extra này để học sinh chơi dạng game giống trên lớp tôi nghĩ tốt hơn. Hiện tại học sinh chạm vào
   không có gì xảy ra.» Đo: sinh_lam_nhe.py giữ ô input.gap readonly + đoạn .whDoan .wh nhưng không có bộ máy game (khoi_dictation chỉ nhận .dictSlide)
   → ô không gõ được, chạm chữ không điền. Khối này CHỈ nhận .whDoan KHÔNG nằm trong .dictSlide (trang hoc-* giữ bộ máy cũ, không đụng).
   Luật (như «ở nhà» của trang học + nhịp của lớp): bấm ▶ Bắt đầu → mỗi lần MỘT từ cần tìm + đoạn văn của nó, đếm ngược 10 giây (vòng 2: 25);
   chạm một chữ trong đoạn → chữ vào ô (một lần), tự sang từ kế; hết giờ → bỏ trống, sang từ kế. Hết lượt: hiện lại cả 5 dòng để em xem rồi bấm 📤 Nộp.
   Không lộ đáp án (trang lam chấm + hiện đáp án khi nộp). Ghi ô bằng sự kiện 'input' (trang lam lưu nháp); KHÔNG bắn 'change' (lam tự cuộn sang câu kế).
   ==VA-LAMWHSAI-25-12== (việc 10, gói 74) Em bấm «Làm lại câu sai» ở trang tiến bộ (?sai=…) thì từ đã đúng được điền sẵn và KHOÁ; bản cũ thấy một ô khoá là tưởng đã nộp
   nên giấu luôn nút ▶ Bắt đầu: em không có cách nào làm lại từ sai (30 trang A2 Đọc Viết). Bấm «↺ Làm lại phần này» sau khi nộp cũng mất nút như vậy.
   Nay «đã nộp» hỏi thẳng dấu daCham của phần; chỉ chơi những từ chưa khoá, từ đã đúng giữ nguyên. */
(function (W, D) {
  if (W.__lamWh) return; W.__lamWh = 1;
  var GIAY = 10, GIAY2 = 25;   /* ==VA-WH25-28-12== thầy 28/12: «cho học sinh khoảng 25 giây để tìm từ trong word hunt round 2» (trước 15) */
  function chu(w) { return String(w.textContent || '').replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''); }
  function css() {
    if (D.getElementById('lamwh-css') || !D.head) return;
    var s = D.createElement('style'); s.id = 'lamwh-css';
    s.textContent = '.lamWh .dictRow,.lamWh .whDoan{display:none}'
      + '.lamWh .dictRow.lwDang{display:block;outline:3px solid #f8c95c;border-radius:10px;background:rgba(248,201,92,.08)}'
      + '.lamWh .whDoan.lwDang{display:block;margin-top:8px;line-height:1.9}'
      + '.lamWh.lwXong .dictRow{display:block;outline:none;background:none}'
      + '.lamWh .wh{cursor:pointer;border-radius:6px;padding:1px 2px;-webkit-tap-highlight-color:rgba(143,211,255,.35)}'
      + '.lamWh .wh.lwChon{background:#5ab4f0;color:#04213a}'
      + '.lamWh .lwHang{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0}'
      + '.lamWh .lwBat{font:inherit;font-size:18px;font-weight:800;padding:10px 18px;border-radius:999px;border:2px solid #f8c95c;background:rgba(248,201,92,.2);color:#fbe7b0;cursor:pointer}'
      + '.lamWh .lwDem{font-size:28px;font-weight:900;color:#f8c95c;min-width:60px}.lamWh .lwDem.het{color:#ff9b8a}'
      + '.lamWh .whCho.lwCho{display:block;margin:10px 0;padding:14px;border-radius:12px;border:2px dashed rgba(248,201,92,.6);color:#fbe7b0;font-weight:700;text-align:center}'
      + '.lamWh .whBao{min-height:1.3em;font-weight:700;color:#9fe8d8;margin-top:6px}';
    D.head.appendChild(s);
  }
  function dung(g) { var e; try { e = new Event('input', { bubbles: true }); } catch (x) { e = D.createEvent('Event'); e.initEvent('input', true, true); } g.dispatchEvent(e); }
  function gan(root) {
    if (root.__lamWh) return; root.__lamWh = 1;
    var rows = [].slice.call(root.querySelectorAll('.dictRow')).filter(function (r) { return r.querySelector('input.gap'); });
    if (!rows.length) return;
    css(); root.classList.add('lamWh');
    var gio = /Round 2|nghĩa tiếng Anh|Read the meaning/.test(root.textContent || '') ? GIAY2 : GIAY;   /* vòng tìm theo NGHĨA (vòng 2) — trang c1l1 không ghi «Round 2» */
    var so = root.querySelector('.dictSo'), dem = root.querySelector('.dictDem'), cho = root.querySelector('.whCho'), bao = root.querySelector('.whBao');
    var hang = D.createElement('div'); hang.className = 'lwHang';
    var bat = D.createElement('button'); bat.type = 'button'; bat.className = 'lwBat'; bat.setAttribute('data-lamwh', '1');
    var oDem = D.createElement('span'); oDem.className = 'lwDem';
    hang.appendChild(bat); hang.appendChild(oDem);
    var moc = root.querySelector('.dictGhi') || root.querySelector('.dictBar') || rows[0];
    moc.parentNode.insertBefore(hang, moc.nextSibling);
    if (dem) dem.style.display = 'none';
    var i = -1, han = 0, hen = 0, xong = false, moLuc = 0;
    function g(r) { return r.querySelector('input.gap'); }
    function doan(r) { return root.querySelector('.whDoan[data-qn="' + r.getAttribute('data-qn') + '"]'); }
    var phan = root.closest('section.phan');
    function daNop() { return phan ? phan.classList.contains('daCham') : rows.every(function (r) { return g(r).disabled; }); }   /* VA-LAMWHSAI: ô khoá ≠ đã nộp (câu đúng điền sẵn cũng khoá) */
    function canLam() { return rows.filter(function (r) { return !g(r).disabled; }); }
    function datBao(t) { if (bao) bao.textContent = t; }
    function nghi() { if (hen) { clearInterval(hen); hen = 0; } }
    function ve() {
      rows.forEach(function (r, k) { var dang = !xong && k === i; r.classList.toggle('lwDang', dang); var d = doan(r); if (d) d.classList.toggle('lwDang', dang); });
      root.classList.toggle('lwXong', xong);
      if (cho) { cho.classList.toggle('lwCho', i < 0 && !xong); if (i < 0 && !xong) cho.textContent = '🔎 Bấm ▶ Bắt đầu: mỗi lần hiện 1 từ — chạm thật nhanh đúng từ ấy trong đoạn văn (' + gio + ' giây/từ).'; }
      var cl = canLam(), n = cl.length || rows.length;
      if (so) so.textContent = (i >= 0 && !xong) ? 'Từ ' + (cl.indexOf(rows[i]) + 1 || i + 1) + '/' + n : (xong ? 'Xong ' + n + '/' + n : 'Next: 1/' + n);
      bat.style.display = daNop() ? 'none' : '';
      bat.textContent = xong ? '↺ Chơi lại' : (i < 0 ? '▶ Bắt đầu' : '⏭ Bỏ qua từ này');
      oDem.textContent = (i >= 0 && !xong) ? Math.max(0, Math.ceil((han - Date.now()) / 1000)) + 's' : '';
    }
    function sang() {
      nghi(); i++;
      while (i < rows.length && g(rows[i]).value) i++;   /* nháp cũ đã có chữ, hoặc từ đã đúng điền sẵn → bỏ qua */
      if (i >= rows.length) { xong = true; datBao('🏁 Xong lượt — xem lại rồi kéo xuống bấm 📤 Nộp bài.'); ve(); return; }
      han = Date.now() + gio * 1000; moLuc = Date.now(); datBao(''); ve();
      var d = doan(rows[i]); if (d && d.scrollIntoView) { try { rows[i].scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (x) {} }
      hen = setInterval(function () {
        var c = Math.ceil((han - Date.now()) / 1000);
        oDem.textContent = Math.max(0, c) + 's'; oDem.classList.toggle('het', c <= 3);
        if (c <= 0) { nghi(); datBao('⏰ Hết giờ — sang từ kế.'); setTimeout(sang, 700); }
      }, 250);
    }
    bat.addEventListener('click', function () {
      if (daNop()) return;
      if (xong) { rows.forEach(function (r) { var o = g(r); if (o.value && !o.disabled) { o.value = ''; dung(o); } }); [].forEach.call(root.querySelectorAll('.wh.lwChon'), function (w) { w.classList.remove('lwChon'); }); xong = false; i = -1; sang(); return; }
      if (i < 0) { i = -1; sang(); return; }
      sang();   /* ⏭ bỏ qua từ đang chơi */
    });
    root.addEventListener('click', function (e) {
      var w = e.target && e.target.closest ? e.target.closest('.wh') : null; if (!w || xong || i < 0 || daNop()) return;
      var r = rows[i], d = doan(r); if (!d || !d.contains(w)) return;
      var o = g(r); if (o.value) return;   /* mỗi từ chọn MỘT lần */
      e.preventDefault(); nghi();
      o.value = chu(w); dung(o); w.classList.add('lwChon');
      datBao('✋ Em chọn: ' + o.value + ' (⚡ ' + ((Date.now() - moLuc) / 1000).toFixed(1).replace('.', ',') + 's)');
      setTimeout(sang, 900);
    });
    /* nộp xong → hiện cả 5 dòng để xem đáp án · bấm «↺ Làm lại phần này» → trả lại nút ↺ Chơi lại (VA-LAMWHSAI) · trang điền sẵn từ đã đúng SAU khi khối này gắn → vẽ lại số từ */
    var cu = daNop(), so0 = canLam().length;
    var canh = setInterval(function () {
      if (!D.body.contains(root)) return clearInterval(canh);
      var n = daNop(), c = canLam().length; if (n === cu && c === so0 && !(n && !xong)) return;
      if (n || cu) { nghi(); xong = true; }
      cu = n; so0 = c; ve();
    }, 1000);
    if (rows.every(function (r) { return g(r).value; })) xong = true;
    ve();
  }
  function quet() {
    [].forEach.call(D.querySelectorAll('.whDoan'), function (d) {
      if (d.closest('.dictSlide')) return;   /* trang học / deck: bộ máy khoi_dictation lo */
      var root = d.closest('.cham') || d.closest('section.phan'); if (root) gan(root);
    });
  }
  W.__lamWhHam = { quet: quet, ban: 'VA-LAMWHSAI-25-12' };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', quet); else quet();
  setTimeout(quet, 1500);   /* trang lam khôi phục nháp sau khi tải — quét lại cho chắc (gan() chỉ gắn một lần) */
})(window, document);

/* ── khoi_dictnghia.js ── */
/* ==VA-DICTNGHIA-09-12== NGHĨA ĐÁP ÁN DICTATION — thầy 09/12 (ảnh A2 LS Ch1 L4 Dictation): «thêm phần nghĩa tiếng Anh và tiếng Việt cho phần đáp án này
   ở một số từ mới học sinh cần học. Ví dụ account/keep track of» → «mọi ô trống phù hợp nhé. Từ ngoài 1000 từ cơ bản … Cả trang em nữa nhé.»
   Câu Dictation (.dictRow) có đáp án đang HIỆN (.dictMo · ở nhà đã chấm) → thêm dòng «📖 từ/cụm — nghĩa Việt · nghĩa Anh» dưới câu; đáp án ẩn → gỡ.
   Từ/cụm: ô trống + chữ quanh nó qua __traTu.tim (cụm tới 4 chữ: «keep ___ of» → keep track of). Hiện khi: là CỤM · hoặc từ ngoài 1000 từ cơ bản
   (Oxford 3000 xếp theo tần suất, 1000 đầu) · hoặc từ trên THẺ từ vựng của CHÍNH khoá trang (A1/A2/B1). Bỏ từ chức năng.
   Từ điển: dùng chung khối Tra từ (window.__traTu, tải tu-dien-tra.json) — không tải thêm gì. */
(function (W, D) {
  if (W.__dictNghia) return; W.__dictNghia = 1;
  var B = ["the", "of", "and", "to", "a", "in", "for", "on", "that", "by", "this", "with", "i", "you", "it", "not", "or", "be", "from", "at", "as", "your", "all", "have", "new", "more", "we", "will", "home", "can", "us", "about", "if", "page", "my", "search", "free", "but", "our", "one", "other", "do", "no", "information", "time", "they", "site", "he", "up", "may", "what", "which", "their", "news", "out", "use", "any", "there", "see", "only", "so", "his", "when", "contact", "here", "business", "who", "web", "also", "now", "help", "get", "view", "online", "first", "would", "how", "me", "some", "click", "its", "like", "service", "than", "find", "price", "date", "back", "top", "people", "list", "name", "just", "over", "state", "year", "day", "into", "email", "two", "health", "world", "next", "used", "go", "work", "last", "most", "music", "buy", "data", "make", "them", "should", "product", "system", "post", "her", "city", "add", "policy", "number", "such", "please", "available", "support", "message", "after", "best", "software", "then", "good", "video", "well", "where", "public", "high", "school", "through", "each", "she", "review", "order", "very", "privacy", "book", "company", "read", "group", "sex", "need", "many", "user", "set", "under", "general", "research", "university", "january", "mail", "full", "map", "program", "life", "know", "way", "management", "part", "could", "great", "united", "hotel", "real", "item", "international", "must", "store", "travel", "development", "report", "off", "member", "line", "before", "send", "right", "type", "because", "local", "office", "education", "national", "car", "design", "take", "internet", "address", "community", "within", "area", "want", "phone", "dvd", "subject", "between", "family", "long", "based", "code", "show", "even", "black", "check", "special", "website", "being", "much", "sign", "file", "link", "open", "today", "technology", "south", "case", "project", "same", "version", "section", "own", "found", "house", "related", "security", "both", "county", "photo", "game", "power", "while", "care", "network", "down", "computer", "three", "total", "place", "end", "following", "download", "him", "without", "per", "access", "think", "north", "current", "big", "media", "law", "control", "water", "history", "size", "art", "personal", "since", "including", "guide", "shop", "board", "location", "change", "white", "text", "small", "rate", "government", "during", "return", "shopping", "account", "level", "digital", "profile", "previous", "form", "love", "old", "main", "call", "image", "department", "title", "description", "insurance", "another", "why", "shall", "property", "class", "cd", "still", "money", "quality", "every", "content", "country", "private", "little", "visit", "save", "low", "reply", "customer", "december", "compare", "include", "college", "value", "article", "man", "card", "provide", "food", "source", "author", "different", "press", "learn", "sale", "around", "print", "course", "job", "process", "room", "stock", "training", "too", "credit", "point", "join", "science", "advanced", "west", "look", "left", "team", "estate", "box", "select", "week", "category", "note", "live", "large", "gallery", "table", "register", "however", "june", "october", "november", "market", "library", "really", "action", "start", "series", "model", "air", "industry", "plan", "human", "tv", "yes", "second", "hot", "cost", "movie", "march", "september", "better", "say", "july", "medical", "test", "friend", "come", "study", "application", "staff", "feedback", "again", "play", "april", "never", "complete", "street", "topic", "comment", "financial", "working", "against", "standard", "tax", "person", "below", "mobile", "less", "blog", "party", "payment", "equipment", "student", "let", "legal", "above", "recent", "park", "side", "act", "problem", "red", "give", "memory", "performance", "social", "august", "quote", "language", "story", "sell", "experience", "create", "key", "body", "young", "important", "field", "few", "east", "paper", "single", "age", "club", "example", "additional", "latest", "something", "road", "gift", "question", "night", "hard", "pay", "four", "status", "issue", "range", "building", "court", "february", "always", "result", "light", "write", "war", "offer", "blue", "easy", "event", "release", "analysis", "request", "picture", "possible", "might", "professional", "yet", "month", "major", "star", "future", "space", "committee", "hand", "sun", "meeting", "become", "interest", "child", "keep", "enter", "share", "similar", "garden", "million", "reference", "baby", "learning", "energy", "run", "delivery", "net", "popular", "term", "film", "put", "journal", "try", "welcome", "central", "president", "notice", "god", "original", "head", "radio", "until", "cell", "self", "council", "away", "track", "discussion", "once", "entertainment", "agreement", "least", "society", "safety", "sure", "trade", "edition", "marketing", "tell", "further", "association", "able", "fun", "already", "green", "close", "common", "drive", "specific", "several", "gold", "living", "collection", "short", "lot", "ask", "display", "limited", "means", "director", "daily", "beach", "past", "natural", "whether", "due", "five", "upon", "period", "planning", "official", "weather", "land", "average", "technical", "window", "region", "island", "record", "direct", "conference", "environment", "district", "style", "front", "statement", "update", "ever", "early", "sound", "resource", "present", "either", "ago", "document", "word", "material", "bill", "written", "talk", "final", "adult", "thing", "centre", "via", "cheap", "finance", "true", "else", "mark", "third", "rock", "reading", "bad", "individual", "plus", "cover", "usually", "edit", "together", "fast", "function", "fact", "unit", "global", "meet", "far", "economic", "player", "often", "submit", "amount", "watch", "included", "feel", "though", "bank", "risk", "thanks", "everything", "various", "production", "commercial", "weight", "town", "heart", "advertising", "choose", "treatment", "knowledge", "magazine", "error", "camera", "girl", "currently", "construction", "clear", "golf", "receive", "chapter", "protection", "loan", "wide", "beauty", "manager", "position", "sort", "half", "step", "engineering", "simple", "quick", "none", "friday", "lake", "whole", "annual", "later", "basic", "corporate", "church", "method", "purchase", "active", "response", "practice", "figure", "fire", "holiday", "chat", "enough", "along", "among", "death", "writing", "speed", "loss", "face", "brand", "discount", "remember", "oil", "bit", "yellow", "political", "increase", "advertise", "base", "near", "environmental", "thought", "stuff", "oh", "entry", "stay", "nature", "summary", "turn", "mean", "growth", "agency", "king", "monday", "activity", "copy", "although", "drug", "western", "income", "force", "cash", "employment", "overall", "river", "commission", "ad", "package", "engine", "port", "album", "regional", "stop", "administration", "bar", "institute", "double", "dog", "build", "screen", "exchange", "soon", "electronic", "continue", "across", "season", "apply", "someone", "anything", "printer", "condition", "effective", "believe", "organization", "effect", "mind", "sunday", "selection", "lost", "tour", "menu", "volume", "cross", "anyone", "hope", "silver", "wish", "inside", "solution", "role", "rather", "addition", "supply", "nothing", "certain", "executive", "running", "lower", "necessary", "union", "according", "clothing", "particular", "fine", "hour", "gas", "six", "bush", "advice", "career", "military", "decision", "leave", "huge", "woman", "kind", "middle", "move", "cable", "division", "tuesday", "object", "appropriate", "machine", "length", "actually", "nice", "score", "client", "ok", "capital", "follow", "sample", "investment", "saturday", "culture", "band", "flash", "lead", "choice", "thursday", "consumer", "hi", "airport", "foreign", "artist", "outside", "furniture", "channel", "letter", "wednesday", "structure", "fund", "summer", "allow", "degree", "contract", "button", "male", "matter", "custom", "almost", "located", "multiple", "distribution", "editor", "industrial", "cause", "potential", "song", "focus", "late", "fall", "idea", "female", "responsible", "win", "associated", "primary", "cancer", "reason", "tool", "spring", "answer", "voice", "friendly", "schedule", "communication", "purpose", "feature", "bed", "police", "everyone", "independent", "approach", "brown", "physical", "hill", "medicine", "deal", "hold", "glass", "happy", "thank", "safe", "unique", "survey", "telephone", "sport", "ready", "feed", "animal", "population", "regular", "secure", "therefore", "simply", "evidence", "station", "round", "understand", "option", "master", "valley", "recently", "probably", "sea", "blood", "cut", "worldwide", "improve", "connection", "hall", "earth", "impact", "transfer", "introduction", "kitchen", "strong", "wedding", "hospital", "ground", "ship", "accommodation", "disease", "excellent", "perfect", "hair", "opportunity", "classic", "basis", "command", "express", "award", "distance", "tree", "assessment", "ensure", "thus", "wall", "involved", "extra", "especially", "budget", "success", "maximum", "operation", "quite", "boy", "beautiful", "warning", "wine", "horse", "vote", "forward", "significant", "owner", "useful", "directly", "son", "rule", "housing", "bring", "mother", "authority", "traffic", "programme", "strategy", "agent", "bin", "modern", "senior", "teaching", "door", "grand", "trial", "charge", "instead", "cool", "normal", "entire", "educational", "leading", "metal", "positive", "fitness", "opinion", "football", "likely", "develop", "alternative", "responsibility"], BX = {}, B2 = {};
  var TH = {"A1": ["able to", "above", "absent", "access", "accident", "act", "active", "activities", "actually", "ads", "adult", "adults", "adventure", "advertisement", "affect", "afraid", "again and again", "ago", "agree", "air", "airport", "alike", "alone", "amount", "angry", "apartment", "apartment building", "appearance", "apply", "are located", "area", "at a time", "at least", "athletic", "attitude", "auburn", "author", "average", "avoid", "awful", "back at", "back up", "backpack", "bank", "bathroom", "beach", "beautiful", "become", "bedding", "bedroom", "bedtime", "begin", "believe", "below", "beside", "best", "better", "billions", "bit", "bitter", "body", "body part", "bored", "born", "boss", "box", "brain", "branch", "build", "bulletin board", "bus stop", "busy", "button", "by yourself", "calendar", "calorie", "camera", "campus", "cancel", "card", "career", "ceiling", "change", "chased", "cheap", "childhood", "choose", "circle", "classmate", "click", "clock", "coffee shop", "college", "color", "comfortable", "communication", "companies", "compared to", "compete", "computer", "concentrate", "confident", "connects", "consumer", "continue", "cook", "cool", "copy", "cord", "correct", "course", "cover", "creamy", "created", "criminals", "crunchy", "culture", "current", "cut", "cute", "daily", "dairy", "dangerous", "dark", "data", "decision", "delete", "departure", "deserts", "design", "details", "diagram", "dictionary", "different", "difficult", "dirty", "discuss", "dishes", "dormitory", "drawer", "drawing", "drop-down menu", "each other", "early", "easily", "easy to use", "electricity", "empty", "end", "energy", "enough", "enter", "environment", "especially", "evaluate", "exam", "example", "excellent", "exciting", "exercise", "expensive", "experience", "explain", "extra", "face-to-face", "fail", "fall asleep", "familiar", "famous", "far", "fear", "fees", "female", "finally", "finish", "fit", "fix", "flavor", "flight", "floor", "focus", "focus on", "follow", "foreign", "forget", "free", "fresh air", "fried", "front", "fruit", "fun", "fur", "furniture", "genetics", "get along", "get up", "glass", "go out", "go over", "go through", "go to bed", "goal", "good luck", "good-looking", "grandchildren", "grandparents", "great", "green spaces", "grilled", "grow", "grow up", "guess", "guide", "gym", "habit", "hack", "half", "handout", "handsome", "hang out", "hardworking", "hate", "healthy", "heavy", "height", "helpful", "history", "hobby", "hole", "homework", "honest", "hope", "hospital", "host", "hot", "human", "i see your point", "immediately", "in a hurry", "in all", "in fact", "in person", "in total", "in your head", "increase", "instead", "instructions", "instructor", "interesting", "interests", "international", "internship", "interview", "is made up of", "island", "it depends", "joke", "jungle", "junk food", "kilometers", "kitchen", "label", "land", "language", "laptop", "laugh", "lazy", "learning style", "lecture", "let", "library", "like", "list", "live on", "living space", "local", "lock", "log in", "look for", "looks like", "loud", "love", "lunch", "make eye contact", "meal", "mean", "medicine", "message", "messy", "metal", "million", "mind map", "miss the bus", "mistake", "modern", "month", "most", "move", "mustache", "nap", "natural light", "naturally", "nature", "nearly", "necessary", "need", "noise", "noodles", "noon", "normal", "normally", "notification", "noun", "nuts", "o'clock", "objects", "oceans", "office", "on sale", "on time", "on top of", "online", "opinion", "options", "organize", "out loud", "outside", "own", "owner", "pair", "party", "password", "pay", "percent", "perfect", "personal", "personality", "piano", "pick up", "picture", "pillow", "plan", "planets", "plants", "plastic", "pleased", "podcast", "police officer", "possible", "post office", "pour", "practice", "prefer", "prepare", "pretty", "price", "print", "probably", "problem", "products", "psychology", "put", "quarter", "quiet", "quite", "ran away", "ready", "real", "real life", "realize", "reason", "relationship", "relative", "relax", "rely on", "remember", "remind", "reply", "represent", "research", "rest", "reviews", "reward", "rice", "robot", "role", "roof", "roommate", "round", "rule", "sand", "save money", "save time", "schedule", "scientists", "score", "screen", "seafood", "serious", "service", "set up", "settings", "several", "shape", "shop", "shower", "shy", "sick", "side", "sides", "sign in", "sign out", "sign up", "similar", "simple", "sister", "situation", "size", "skills", "skip", "slowly", "smile", "snakes", "sneakers", "soap", "social", "solar panel", "soon", "sound", "space", "speaker", "special", "spend", "spicy", "sports", "square", "staff", "stay", "stay away from", "stay up", "steal", "steamed", "steps", "strange", "stranger", "stress", "stressed", "strong", "student housing", "successful", "suddenly", "suggest", "summer job", "surrounds", "sweet", "swimming pool", "swipe", "syllabus", "tablet", "take a break", "take notes", "taste", "technology", "terrible", "textbook", "the middle of", "thin", "thousand", "timekeeper", "timeline", "tiring", "to the left of", "to the right of", "too bad", "topic", "tourists", "train station", "training", "trait", "trillion", "trip", "trouble", "try", "turn off", "turn right", "type", "unhealthy", "university", "useful", "useless", "users", "vacation", "volleyball", "wait", "wake up", "warm", "wash", "waste", "watch", "waves", "way", "wear", "weather", "website", "weekday", "weekend", "while", "whisper", "whole", "wide", "wonderful", "wood", "workers", "works", "workshop", "worldwide", "worry", "young"], "A2": ["ability", "abroad", "academic misconduct", "accept", "account", "achievement", "across", "act out", "activity", "advantage", "advice", "agriculture", "airflow", "allergic", "allows", "announce", "antibiotic", "apologize", "app", "appear", "appointment", "approach road", "architect", "arrive", "artificial", "as long as", "assignment", "at first", "at first sight", "athlete", "attacked", "attractive", "audience", "balance", "bamboo", "base", "basic", "battery", "bay", "behavior", "belief", "bill", "bio-based materials", "biotechnology", "boring", "borrow", "break", "break down", "breathtaking", "bridegroom", "bright", "budget", "bugs", "business", "by myself", "cable car", "cafeteria", "calorie", "capacity", "carbon emissions", "care", "careful", "cargo", "carry cash", "carry coins", "cash", "cash on delivery", "cashier", "cashless", "cast", "castle", "century", "ceremony", "change", "character", "charge", "charity", "cheap", "check out", "chemicals", "circular", "citizens", "clear", "clearly", "climate", "climate change", "clinic", "close", "coast", "collar", "collect", "comments", "committee", "common", "communities", "community", "compare", "competition", "complaint", "complete", "concert", "concrete", "condition", "conditions", "control", "convenience", "convenient", "cost", "cousin", "create", "credit card", "crime", "criticize", "crop rotation", "crop yield", "crossing", "crowded", "crown", "cultural", "curtain", "custom", "customer", "cycle of poverty", "dairy farm", "damage", "deadly", "debatable", "decade", "deliver", "delivery", "demand", "depend on", "dependence", "designing", "destroy", "destroyed", "device", "diameter", "diet", "differences", "digital", "disagree", "disappeared", "discount", "discover", "display", "diverse", "documentary", "donate", "drought", "drum", "due date", "earthquake", "eastern", "ecologically", "economically", "economy", "educate", "effect", "efficiency", "efficient", "electronic", "emperor", "employ", "employees", "encyclopedia", "enemy", "engineer", "english channel", "enormous", "enough", "environmentally aware", "environmentally friendly", "event", "exactly", "exchange", "expand", "expensive", "expert", "explanation", "factory", "fall", "fall → fell", "fan", "farmer", "farming", "farmland", "fashion", "fast-growing", "favorite", "feature", "fee", "feedback", "fertilizer", "festival", "fields", "fill up", "filler", "financial", "fireworks", "fisherman", "fitness", "flashlight", "fog", "font", "foundation", "freeze", "fresh", "frighten", "funny", "gather", "genie", "get away", "giant", "give away", "global warming", "go ahead", "government", "grab something to eat", "grain", "greenhouse", "ground", "groundwater", "guest speaker", "handwriting", "harbour", "harmful", "heat", "herd", "hero", "high-speed", "hire", "honour", "humid", "illness", "improve", "impulse buy", "in season", "in the future", "in-app purchase", "include", "indoors", "industrial", "industrial process", "influence", "ingredients", "insects", "inspire", "install", "institution", "insulated", "integrate", "intonation", "invent", "investor", "involved", "issue", "item", "jewelry", "join", "judge", "keep track of your spending", "kill", "kiosk", "knowledge", "labor", "lamp", "landmark", "lane", "last", "lead", "lesson", "lettuce", "level", "librarian", "listener", "look forward to", "lose", "machines", "magic", "make sense", "mall", "man-made", "match", "material", "medal", "member", "method", "mic", "midway", "mind", "mining", "mist", "mobile device", "monster", "monthly", "moral", "movie theater", "myth", "narrative", "narrow", "natural", "natural resources", "nervous", "net", "nutrient", "nutrition", "observation deck", "occupation", "often", "one-time password", "one-time password (otp)", "online game", "online games", "open sea", "operated", "order", "organic", "organization", "owe", "owner", "paint", "papaya", "participate", "password", "path", "pay attention to", "pay by phone", "payment", "peers", "percentage", "performance", "performer", "permaculture", "permission", "pesticide", "pesticides", "pile", "pitch", "plagiarism", "pleasant", "policy", "polite", "pollution", "pond", "post", "predator", "predict", "preference", "presentation", "produce", "project", "promise", "pronunciation", "protect", "proud", "provide", "pump", "puppet", "purchase", "puzzle", "quality of life", "quick", "quote", "rail", "raise", "receipt", "receive", "recommendation", "record", "recycle", "reduce", "reflect", "refund", "release", "reliable", "religious", "remove", "rename", "renewable", "renewable energy", "rent", "repair", "report", "researcher", "researchers", "resort", "respect", "respond", "responsible", "restaurant chain", "result", "retractable", "return", "reuse", "revise", "ribbon", "ride", "rise", "risk", "routine", "row", "rude", "run", "run on", "rural", "safe", "sail", "salesperson", "salty", "sample", "save", "scan", "scan a code", "scared", "scary", "searched for", "season", "security", "seed", "seller", "semester", "separated", "series", "shade", "shadow", "share", "shell", "shelves", "ship", "shipping fee", "shop online", "shopping mall", "sidewalk", "sky bridge", "skyline", "skyscrapers", "slideshow", "small talk", "smart", "smell", "snack", "social media", "soil", "soil erosion", "solar", "solar energy", "solution", "solve", "span", "spectator", "spelling", "spend", "spending", "spire", "stadium", "star", "statue", "steel", "stick", "street vendor", "strict", "success", "suddenly", "suggestion", "supermarket", "support", "survey", "survive", "sustainable", "sway", "take part", "take turns", "talent", "telecom", "temperature", "text", "the environment", "the poor", "theme", "tile", "time management", "tip", "to sum up", "total", "track spending", "tractor", "traditional", "traffic jam", "transaction limit", "traveler", "treasure", "trends", "trick", "trick (play a trick on)", "tropical", "trustworthy", "truth", "try clothes on", "tunnel", "twin towers", "typhoon", "typical", "unstaffed", "unusual", "upset", "valley", "valuable", "variety", "vegetable", "vending machine", "vertical", "video", "view", "village", "virus", "visitor", "visual", "warranty", "water supply", "wealthy", "wearable", "wedding", "weed", "weight", "wheat", "widen", "wolf", "wooden", "wrong"], "B1": ["accurate", "achieve", "agree on", "alert", "alternative", "animated", "arrange", "ash", "available", "avalanche", "be covered in", "be famous for", "be good at", "be in danger of", "be known as", "be made from", "be used for", "belong to", "block", "body clock", "book a tour", "breed", "bury", "cage", "camouflage", "candle", "captivity", "care about", "claim", "clue", "coach", "coastline", "collide", "commit", "communicate with", "compromise", "conclusion", "conservation", "continent", "copper", "crow", "crust", "curious", "curse", "cut down on", "cyclist", "darkness", "date back to", "deadline", "deal with", "deep sleep", "definition", "density", "detect", "determined", "die out", "dig up", "dream", "drift", "emergency kit", "enclosure", "endangered", "entertainment", "equipment", "erosion", "erupt", "escape", "estimate", "evacuate", "evidence", "exhibition", "extinct", "eyewitness", "fake", "fiction", "filament", "find food", "find out", "finish line", "fit together", "float", "flood", "fluent", "fold", "forecast", "form", "forum", "fossil", "fragile", "fully booked", "genuine", "get ready for", "get used to", "give off", "give up", "go with", "gravity", "habitat", "hatchling", "headline", "heavy for its size", "hollow", "home country", "hook", "imaginary", "in my experience", "individual", "intelligent", "interpret", "jar", "journal", "keep a routine", "keep going", "keeper", "lack of sleep", "lantern", "lava", "layer", "lean forward", "learn from", "legend", "lend", "lid", "lifespan", "lightbulb", "limited", "look up", "loose", "map key", "mass", "measure", "melt", "memorise", "memory", "mimic", "misleading", "motivation", "mountain range", "nerve ending", "observe", "ocean floor", "octopus", "offensive", "optional", "ordinary", "original", "patient", "pebble", "per second", "perform", "personal information", "pharaoh", "planet", "plate", "poacher", "point of view", "port", "pottery", "preserve", "privacy", "progress", "prove", "public", "pull", "push up", "raise money for", "ranger", "reach", "rebuild", "recognise", "recommend", "rediscover", "register", "regular", "retell", "reveal", "review", "risky", "robber", "royal", "ruins", "rumble", "rumour", "sanctuary", "sand dune", "scam", "scientist", "screenshot", "seal", "sender", "sense", "session", "set a goal", "set off", "shake", "shelter", "sink", "sleepy", "slide", "slope", "slow down", "snowfall", "soldier", "solid", "solve a problem", "sort out", "source", "species", "speed up", "sponsor", "stage", "staircase", "stare", "starting line", "stay the same", "stay up late", "store", "strengthen", "struggle", "suitable for", "summary", "surface", "switch", "symbol", "take part in", "take up space", "teenager", "texture", "theory", "thief", "throw away", "timetable", "top speed", "trade", "transform", "translator", "trigger", "trunk", "tube", "turn into", "twig", "unit", "universe", "unkind", "use tools", "verify", "vibration", "viral", "volcano", "volunteer", "waterproof", "welfare", "whistle", "wire", "wooden horse", "world heritage site", "yawn"]};   /* ==VA-DICTNGHIA2-09-12== từ trên THẺ của CHÍNH khoá trang này (A1/A2/B1) — chép từ tu-vung-a1/tq/b1.json ngày 09/12 (đổi thẻ nhiều thì chép lại) */
  var KH = (function () { var m = String((D.body && D.body.getAttribute('data-lesson')) || '').match(/^(A1|A2|B1|B2)/); return m ? m[1] : ''; })(), THX = {};
  (TH[KH] || []).forEach(function (w) { THX[w] = 1; });
  B.forEach(function (w, i) { BX[w] = 1; if (i < 200) B2[w] = 1; });
  function tt() { return W.__traTu && typeof W.__traTu === 'object' ? W.__traTu : null; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chu(s) { return String(s || '').toLowerCase().match(/[a-z][a-z'’-]*/g) || []; }
  function hien(row) {
    if (row.classList.contains('dictMo')) return true;   /* .docLo (câu đủ chữ lúc thầy chiếu bài đọc) KHÔNG tính — em chưa làm */
    var g = row.querySelector('input.gap'); return !!(g && (g.classList.contains('sc-ok') || g.classList.contains('sc-no')) && row.closest('.dictNha'));
  }
  function ngu(row) {   /* chữ trước / sau ô trống trong CHÍNH câu (bỏ số câu, nút, ô kết quả) */
    var g = row.querySelector('input.gap'), tr = '', sa = '', qua = false;
    (function di(n) {
      for (var c = n.firstChild; c; c = c.nextSibling) {
        if (c === g) { qua = true; continue; }
        if (c.nodeType === 1) { if (/\b(gapkey|dictDau|dictKq|dictNghia|dictPH|dictGui|dictGuiTT|qno)\b/.test(c.className || '') || c.tagName === 'BUTTON') continue; di(c); }
        else if (c.nodeType === 3) { if (qua) sa += c.nodeValue; else tr += c.nodeValue; }
      }
    })(row);
    return { tr: chu(tr), sa: chu(sa) };
  }
  function chon(k, w, truoc) {   /* [nghĩa Việt, nghĩa Anh] — từ nhiều nghĩa: nghĩa xếp theo ngữ cảnh (danhNghia) */
    var T = tt();
    if (k && k.length > 5 && T && T.danhNghia) { var dn = T.danhNghia(k, { w: w, truoc: truoc || '' }); if (dn && dn.length) { var x = dn[0]; var en = x[2] || ''; if (!en) for (var i = 0; i < k[5].length; i++) if (k[5][i][1] === x[1] && k[5][i][2]) en = k[5][i][2]; return [x[1], en || k[3] || '']; } }
    return [k[1] || '', k[3] || ''];
  }
  function dong(row) {
    var T = tt(); if (!T || !T.tim || !T.td || !T.td()) return null;
    var g = row.querySelector('input.gap'); if (!g) return null;
    var a = String(g.getAttribute('data-a') || g.getAttribute('x-data-a') || '').split('|')[0].trim().toLowerCase(); if (!a) return null;
    var ws = chu(a); if (!ws.length) return null;
    var c = ngu(row), w = ws.length === 1 ? ws[0] : ws.join(' ');
    var k = T.tim(w, c.tr[c.tr.length - 1] || '', c.sa[0] || '', c.tr.slice(-3), c.sa.slice(0, 3));
    if (!k) return null;
    var kh = String(k[0] || '').toLowerCase(), cum = kh.indexOf(' ') > 0;
    var goc = cum ? kh : (kh || w);
    if (!cum) { if (BX[goc] && !THX[goc] && !THX[w]) return null; }   /* VA-DICTNGHIA2: từ cơ bản vẫn hiện nếu là từ dạy trên thẻ của CHÍNH khoá (vd account · A2) */
    var n = chon(k, w, c.tr[c.tr.length - 1]); if (!n[0] && !n[1]) return null;
    return '📖 <b>' + esc(k[0]) + '</b> — ' + esc(n[0]) + (n[1] ? ' <span class="dnEn">· ' + esc(n[1]) + '</span>' : '');
  }
  function css() {
    if (D.getElementById('dictNghiaCss')) return;
    var st = D.createElement('style'); st.id = 'dictNghiaCss';
    st.textContent = '.dictSlide .dictRow .dictNghia{display:block;flex-basis:100%;width:100%;margin:6px 0 0;font-size:.72em;line-height:1.35;color:#cfe9e4;font-weight:500}'
      + '.dictSlide .dictRow .dictNghia b{color:#fbe7b0;font-weight:800}.dictSlide .dictRow .dictNghia .dnEn{color:#9fd3c9;font-style:italic}'
      + '.rws.paper .dictRow .dictNghia,.paper .dictRow .dictNghia{color:#2f4f48}.paper .dictRow .dictNghia b{color:#7a4a00}.paper .dictRow .dictNghia .dnEn{color:#3d6b62}';
    (D.head || D.documentElement).appendChild(st);
  }
  var daTai = false;
  function quet() {
    var rs = D.querySelectorAll('.dictSlide .dictRow'); if (!rs.length) return;
    var T = tt(); if (!T) return;
    if (!T.td || !T.td()) { if (!daTai && T.tai) { daTai = true; try { T.tai(); } catch (e) {} } return; }
    css();
    [].forEach.call(rs, function (row) {
      var o = row.querySelector(':scope > .dictNghia');
      if (!hien(row)) { if (o) o.remove(); return; }
      if (o && o.getAttribute('data-k') === (row.querySelector('input.gap') || {}).getAttribute('data-a')) return;
      var h = dong(row);
      if (!h) { if (o) o.remove(); return; }
      if (!o) { o = D.createElement('span'); o.className = 'dictNghia'; row.appendChild(o); }
      o.innerHTML = h; o.setAttribute('data-k', (row.querySelector('input.gap') || {}).getAttribute('data-a') || '');
    });
  }
  setInterval(function () { try { quet(); } catch (e) {} }, 1000);
  W.__dictNghiaThu = { quet: quet, dong: dong };
})(window, document);

/* ── khoi_tfgon.js ── */
/* ==VA-TFGON-09-12== nút True / False (False · Not Given) GỌN theo chữ — thầy 09/12 (ảnh A2 LS Ch1 L4 Quick check): «nút true false đang quá dài. Sửa giúp tôi nhé.
   Xem chỗ nào bị tương tự sửa luôn nhé.» Khung .tfrow.tfcheck (câu trên, ô chọn dưới — VA-TFCHECK-05-09) cho mỗi ô .qopt dài hết hàng → nay ô vừa chữ, đứng cạnh nhau. */
(function (D) {
  /* ==VA-CSSGANLAI-09-12== deck/trang ráp lại cây DOM (bundler thay documentElement) SAU khi file chung chạy → thẻ <style> chèn lúc nạp bị mất (đo trên thaycong.com 09/12: VA-DVDT/VA-TFGON không có trong DOM). Gắn lại mỗi 1 giây nếu mất. */
  function ganLai() {
  if (D.getElementById('VA-TFGON-09-12')) return;
  var st = D.createElement('style'); st.id = 'VA-TFGON-09-12';
  st.textContent = '.tfrow.tfcheck > .qopt{display:inline-flex !important;align-items:center;width:auto !important;max-width:100%;min-width:8.5em;margin:.4em .8em 0 0 !important;vertical-align:top;box-sizing:border-box}'
    + '.tfrow.tfcheck > .qt + .qopt{margin-left:0 !important}';
  (D.head || D.documentElement).appendChild(st);
  }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_dtnoigon.js ── */
/* ==VA-DTNOIGON-09-12== ĐIỆN THOẠI · slide luyện nói 3 bước (.spStep) GỌN CHỮ — thầy 09/12 (ảnh máy em A2 LS Ch1 L4 slide 12 «Shopping language»):
   «cỡ chữ phần này trên deck học sinh cũng bị tăng to quá nên nếu không cuộn xuống sẽ đọc được rất ít» · «hạn chế bắt học sinh cuộn nhé. Sửa lại cỡ chữ
   như cũ giúp tôi. Không cần lùi bản mà sửa cỡ chữ nhé.» Chỉ khổ ≤ 700px trên trang em: tiêu đề · vòng bước · dòng lệnh · thẻ câu mẫu nhỏ lại, khoảng cách
   hẹp lại để thấy đủ các câu mà không cuộn. Máy tính / máy chiếu không đổi. */
(function (D) {
  /* ==VA-CSSGANLAI-09-12== deck/trang ráp lại cây DOM (bundler thay documentElement) SAU khi file chung chạy → thẻ <style> chèn lúc nạp bị mất (đo trên thaycong.com 09/12: VA-DVDT/VA-TFGON không có trong DOM). Gắn lại mỗi 1 giây nếu mất. */
  function ganLai() {
  if (D.getElementById('VA-DTNOIGON-09-12')) return;
  var S = 'html body.student #page section.slide:has(.spStep)', st = D.createElement('style'); st.id = 'VA-DTNOIGON-09-12';
  st.textContent = '@media (max-width:700px){'
    + S + ' > h2{font-size:2.5rem !important;margin:.5rem 0 .25rem !important;line-height:1.15}'
    + S + ' .spStep{margin:.25rem 0 .1rem !important;gap:.5rem !important}'
    + S + ' .spStep .st b{width:2.7rem !important;height:2.7rem !important;font-size:1.4rem !important}'
    + S + ' .spStep .ar{font-size:1.4rem !important}'
    + S + ' .spStepTen{font-size:1.6rem !important;margin:0 0 .5rem !important}'
    + S + ' > .sub{font-size:1.6rem !important;margin-top:.2rem !important}'
    + S + ' > .kick{margin-bottom:.2rem !important}'
    + S + ' .s12the{gap:.5rem !important;margin-top:.5rem !important}'
    + S + ' .s12the .s12r{font-size:1.75rem !important;padding:.6rem 4.4rem .6rem 3.7rem !important;line-height:1.3 !important}'   /* VA-S12DEP: chừa chỗ số tròn (trái) + ▶ (phải) */
    + '}';
  (D.head || D.documentElement).appendChild(st);
  }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_dvdt.js ── */
/* ==VA-DVDT-09-12== ĐIỆN THOẠI · hội thoại mẫu (.dvKhung .dvDong) — thầy 09/12 (ảnh máy em A2 LS Ch1 L4 slide 13): «trình bày lại phần này giúp tôi nhé.
   Có thể để chữ shop assistant và nút loa cùng 1 hàng trên. Còn phần text chạy từ bên này qua bên kia ô cho đủ chỗ.»
   Khổ ≤ 760px trên trang em: hàng trên = tên vai (trái) + 🔊 (phải); lời thoại xuống hàng dưới, trải hết bề ngang ô. Máy tính / deck thầy không đổi. */
(function (D) {
  /* ==VA-CSSGANLAI-09-12== deck/trang ráp lại cây DOM (bundler thay documentElement) SAU khi file chung chạy → thẻ <style> chèn lúc nạp bị mất (đo trên thaycong.com 09/12: VA-DVDT/VA-TFGON không có trong DOM). Gắn lại mỗi 1 giây nếu mất. */
  function ganLai() {
  if (D.getElementById('VA-DVDT-09-12')) return;
  var st = D.createElement('style'); st.id = 'VA-DVDT-09-12';
  st.textContent = '@media (max-width:760px){'
    + 'body.student .dvKhung .dvDong{flex-wrap:wrap !important;align-items:center !important;column-gap:8px !important;row-gap:2px !important;padding:6px 12px 8px !important}'
    + 'body.student .dvKhung .dvDong .dvAi{order:1;flex:1 1 auto !important;min-width:0}'
    + 'body.student .dvKhung .dvDong .dvNghe{order:2;margin-left:auto;padding:0 6px !important;opacity:.7}'
    + 'body.student .dvKhung .dvDong .dvChu,body.student .dvKhung .dvDong .dvGoi{order:3;flex:1 0 100% !important;width:100%}'
    + '}';
  (D.head || D.documentElement).appendChild(st);
  }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_chipbar.js ── */
/* ==VA-CHIPBAR-09-12== chip tên em (#nutVaoLop) KHÔNG đè thanh nghe (#abar) — thầy 09/12 (ảnh điện thoại A2 LS Ch1 L4 slide 14, khoanh đỏ chip «👩‍🎓 A2-99999 🦁»):
   «phần này đang che thanh nghe.» Chip là sticky top:0, thanh nghe fixed và VA-XEPTREN-25-09 đẩy thanh xuống dưới đáy chip mỗi 0,5 s — trên điện thoại hai thứ vẫn
   chồng nhau. Nay: khi thanh nghe đang hiện, chip gốc ẩn (XEPTREN thấy chip ẩn → thanh về top 0) và một BẢN SAO chip đứng cuối hàng nút của thanh (cạnh ⏯ ↺10s);
   chạm bản sao = chạm chip gốc (mở hộp vào lớp / đổi tên như cũ). Thanh nghe ẩn → chip gốc hiện lại, bản sao gỡ. Chỉ trang em (body.student). */
(function (W, D) {
  if (W.__chipBar) return; W.__chipBar = 1;
  function css() {
    if (D.getElementById('VA-CHIPBAR-css')) return;
    var st = D.createElement('style'); st.id = 'VA-CHIPBAR-css';
    st.textContent = 'body.student #nutVaoLop.cbAn{display:none !important}'
      + '#abar .ab2 #nutVaoLop2{margin-left:auto;flex:0 1 auto;min-width:0;max-width:46vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:800 14px/1.15 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;padding:6px 11px;border-radius:999px;border:2px solid rgba(255,255,255,.28);background:rgba(6,32,28,.9);color:#e8f6f3;cursor:pointer}'
      + '#abar .ab2 #nutVaoLop2.chuaVao{border-color:rgba(255,215,122,.75);color:#ffd77a}';
    (D.head || D.documentElement).appendChild(st);
  }
  function hienBar(a) {
    if (!a || a.classList.contains('tat')) return false;
    try { var cs = W.getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden') return false; } catch (e) {}
    return true;
  }
  function nhip() {
    var b = D.body; if (!b || !b.classList.contains('student')) return;
    var a = D.getElementById('abar'), c = D.getElementById('nutVaoLop'), s = D.getElementById('nutVaoLop2'), h = a && a.querySelector('.ab2');
    if (c && h && hienBar(a)) {
      css();
      if (!c.classList.contains('cbAn')) c.classList.add('cbAn');
      if (!s) { s = D.createElement('button'); s.type = 'button'; s.id = 'nutVaoLop2'; s.addEventListener('click', function (ev) { ev.stopPropagation(); var g = D.getElementById('nutVaoLop'); if (g) g.click(); }); h.appendChild(s); }
      if (s.textContent !== c.textContent) s.textContent = c.textContent;
      if (s.title !== (c.title || '')) s.title = c.title || '';
      s.classList.toggle('chuaVao', c.classList.contains('chuaVao'));
    } else {
      if (c && c.classList.contains('cbAn')) c.classList.remove('cbAn');
      if (s) s.remove();
    }
  }
  setInterval(nhip, 500);
  if (D.readyState !== 'loading') nhip(); else D.addEventListener('DOMContentLoaded', nhip);
  W.__chipBarThu = { nhip: nhip };
})(window, document);

/* ── khoi_gianha.js ── */
/* ==VA-GIANHA-13-12== Trang em GIA (mọi bài trừ GIA05 — bài ấy có khối riêng VA-GIA05NHA) · CHỈ khi ở nhà (?nha=1):
   các slide làm theo thầy (Zoom, game thầy bấm Start, «thầy đọc kết quả», poll, Top 3) đổi thành việc em tự làm được. Trên lớp không đổi gì.
   Thầy 13/12 «duyệt nhé. nhân lên nhé» (mẫu: GIA 05 soi cả bài — Gemini D1 · ChatGPT B1 B16–B19). Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_gianha.js */
(function () {
  var W = window, D = document;
  if (W.__gianha) return; W.__gianha = 1;
  if (!/[?&]nha=1\b/.test(location.search)) return;
  function bai() { return String((D.body && D.body.getAttribute('data-lesson')) || '').toUpperCase(); }
  function sl(n) { return D.querySelector('section.slide[data-label="' + n + '"]'); }
  function ghi(s, chu, vi) { var d = D.createElement('div'); d.className = 'card g5nhaGhi'; d.style.cssText = 'margin-top:.8rem;border:2px dashed #ffd77a;background:rgba(255,215,122,.08)';
    d.innerHTML = '<div class="sub" style="font-size:1.8rem">🏠 ' + chu + '</div>' + (vi ? '<div class="vi">' + vi + '</div>' : ''); s.appendChild(d); return d; }
  function lam() {
    if (!D.querySelector('section.slide')) return false;   /* chờ trang dựng xong (bundler) rồi mới đọc data-lesson */
    var b = bai(); if (!/^GIA\d\d/.test(b)) return true;
    if (b.indexOf('GIA05') === 0 || W.__g5nha) return true;
    var s2 = sl('Round 0 · Tech check'), s10 = sl('⚡ Chia nhanh 20 từ'), s14 = sl('✅ Wrap-up'), s16 = sl('Poll · self-check'), s17 = sl('👑 Lesson champion');
    if (!(s2 && s14)) return false;
    var nn = b.slice(3, 5);
    var g = s2.querySelector('.grid'); if (g) g.style.display = 'none';
    ghi(s2, 'At home: skip this part — go to the next slide.', 'Ở nhà: bỏ qua phần này, sang slide tiếp theo.');   /* VA-GIA05S2-13-12: slide khởi động không gắn bài học */
    if (s10) { [].forEach.call(s10.querySelectorAll('.tbtn'), function (x) { x.style.display = 'none'; });
      var a = ghi(s10, 'At home: play the game on its own page.', 'Ở nhà game trong bài chờ thầy bấm Start — em mở trang game riêng để tự chơi: ');
      var l = D.createElement('a'); l.href = '/chia-nhanh-' + nn + '.html'; l.target = '_blank'; l.rel = 'noopener'; l.textContent = '⚡ thaycong.com/chia-nhanh-' + nn; l.style.cssText = 'color:#ffd77a;font-weight:800';
      a.querySelector('.vi').appendChild(l); }
    [].forEach.call(s14.querySelectorAll('.vi'), function (v) { if (/thầy đọc kết quả/.test(v.textContent)) v.textContent = v.textContent.replace(/(Hôm nay em đúng bao nhiêu câu\s*—\s*)?thầy đọc kết quả\.?/, 'Ở nhà: nếu đã «Vào lớp», bấm 📤 Nộp bài để gửi bài cho thầy.').trim(); });
    [].forEach.call(s14.querySelectorAll('b'), function (x) { if (/^___ \/ \d+$/.test(x.textContent.trim())) x.textContent = x.textContent.replace('___', '??'); });
    if (s16) { [].forEach.call(s16.querySelectorAll('button'), function (x) { if (/Submit vote/.test(x.textContent)) x.style.display = 'none'; });
      [].forEach.call(s16.querySelectorAll('.vi'), function (v) { if (/Submit vote/.test(v.textContent)) v.textContent = 'Ở nhà: chọn một ô để tự đánh giá — không cần bấm Submit vote.'; });
      ghi(s16, 'At home: choose one — you do not need to send it.', ''); }
    if (s17) { var h = s17.querySelector('h2'); if (h) h.textContent = 'Xem lại bài 🔁';
      [].forEach.call(s17.querySelectorAll('div'), function (x) { if (/Top 3/.test(x.textContent) && !x.querySelector('div')) x.style.display = 'none'; });
      ghi(s17, 'At home: there is no Top 3. Check your wrong answers.', 'Ở nhà không có bảng Top 3 — sau khi nộp bài, bấm 📋 Phiếu tổng kết để xem lại câu sai.'); }
    return true;
  }
  /* ==VA-GIANHA2-24-12== (#361 ①) Dòng tiếng Việt `.vi` nay ẩn trên trang em, nên link mở game nằm trong đó là em không thấy chỗ bấm.
     Đưa link lên dòng tiếng Anh thành một nút; «Your correct answers» và slide cuối chỉ em bấm 📋 (ở nhà không có thầy đọc kết quả).
     Chạy sau khi các dòng 🏠 đã có, cho cả GIA05 (bài ấy có khối riêng VA-GIA05NHA). Chỉ ?nha=1. */
  function gon() {
    var b = bai(); if (!b) return false; if (!/^GIA\d\d/.test(b)) return true;
    var s10 = sl('⚡ Chia nhanh 20 từ'), s14 = sl('✅ Wrap-up'), s17 = sl('👑 Lesson champion');
    var g17 = s17 && s17.querySelector('.g5nhaGhi .sub'); if (!g17) return false;
    var l = s10 && s10.querySelector('.g5nhaGhi .vi a');
    if (l) { var u = l.closest('.g5nhaGhi').querySelector('.sub'); u.textContent = '🏠 At home: play the game here.'; l.textContent = '▶ Play the game';
      l.style.cssText = 'display:block;width:max-content;max-width:100%;box-sizing:border-box;margin:1rem auto .2rem;padding:1.4rem 2.6rem;border-radius:12px;background:#f8c95c;color:#10202f;font-weight:800;font-size:1.8rem;text-decoration:none'; u.appendChild(l); }
    if (s14) [].forEach.call(s14.querySelectorAll('b'), function (x) { if (!/^\?\? \/ \d+$/.test(x.textContent.trim())) return; x.textContent = 'tap 📋 to see them';
      var k = x.nextSibling; if (k && k.nodeType === 3 && /your teacher reads the results on screen/.test(k.nodeValue)) k.nodeValue = k.nodeValue.replace(/\s*[—–-]\s*your teacher reads the results on screen/, ''); });
    g17.textContent = '🏠 At home: tap 📋 to check your wrong answers.';
    var h = s17.querySelector('h2'), q = s17.querySelector('.kick'); if (h && /^Xem lại bài/.test(h.textContent)) h.textContent = 'Check your work 🔁';
    if (q && /Hết buổi/i.test(q.textContent)) q.lastChild.nodeType === 3 ? q.lastChild.nodeValue = 'End of lesson' : 0;
    return true;
  }
  var n = 0, t = setInterval(function () { if (lam() || ++n > 60) clearInterval(t); }, 250);
  var n2 = 0, t2 = setInterval(function () { if (gon() || ++n2 > 80) clearInterval(t2); }, 250);
})();

/* ── khoi_kdchat.js ── */
/* ==VA-KDCHAT-15-12== ô gõ câu chấm CHẶT (Mốc 1 câu 11–13, H1 thầy duyệt 15/12): khoá thật ở data-chat-a. Đúng từng chữ hoa + dấu câu
   (bỏ dấu cách thừa, gộp nháy) → data-a (hoặc x-data-a khi 🔑 cất câu) = khoá trần; sai → khoá + U+200B (không bộ chấm nào khớp). */
(function () {
  var Z = '​';
  function chuan(v) { return String(v || '').replace(/[‘’ʼ´`]/g, "'").replace(/\s*([.,!?])\s*/g, '$1 ').replace(/\s+/g, ' ').trim(); }   /* dấu cách quanh dấu câu không tính (Gemini P3) */
  function capNhat(g) {
    var k = g.getAttribute('data-chat-a'); if (!k) return;
    var ks = k.split('|'), dung = ks.map(chuan).indexOf(chuan(g.value)) > -1;
    /* đúng → khoá + chính chuỗi em gõ (mọi bộ chấm hạ chữ thường của deck/trang em/lam đều khớp, kể cả khi em gõ thiếu dấu cách) */
    var moi = dung ? k + '|' + String(g.value).replace(/\|/g, '') : ks.map(function (x) { return x + Z; }).join('|');
    var at = (!g.hasAttribute('data-a') && g.hasAttribute('x-data-a')) ? 'x-data-a' : 'data-a';
    if (g.getAttribute(at) !== moi) g.setAttribute(at, moi);
  }
  function tatCa() { [].forEach.call(document.querySelectorAll('input[data-chat-a]'), capNhat); }
  document.addEventListener('input', function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-chat-a')) capNhat(e.target); }, true);
  document.addEventListener('change', function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-chat-a')) capNhat(e.target); }, true);
  window.__kdChat = { chuan: chuan, capNhat: capNhat, tatCa: tatCa };
  setInterval(tatCa, 400); tatCa();
})();

/* ── khoi_annoi.js ── */
/* ==VA-ANNOI-18-12== ==VA-ANNOI3M-18-12== «Practice» 3 mức để TẬP NÓI từ câu mình đã viết (thầy 18/12: góp ý ngoài lần 3 → «3 mức, máy tự rút từ khoá»).
   Thanh ba nút đứng ngay dưới hàng Quick checks (khoi_kiemcau dựng .kcDong):
     📖 Full sentence — ô viết như thường, hiện gợi ý + Quick checks + Listen
     💡 Keywords      — ô TẠM ẩn; khung chỉ đọc hiện TỪ KHOÁ theo cụm: «👍 I agree → games · stories» / «💡 because → characters» / «➕ Also → problems · solve»
                        (giữ ý kiến, từ nối, từ PHỦ ĐỊNH, danh/động/tính từ chính; bỏ mạo từ, đại từ, trợ động từ, giới từ, từ lặp). Ẩn gợi ý + Quick checks, còn Listen.
     🎤 Speak freely  — ẩn hết (cả Listen); khung nhắc «Your opinion · Your reason · One more reason (optional)».
   Chữ trong ô KHÔNG đổi, không vào bài nộp. Chạm khung → về 📖. Mức đặt ở section[data-annoim=0|1|2].
   Thanh bước: section[data-buoc] 1 Think (mặc định) → 2 khi em gõ → 3 khi bấm 🔊 Listen → 4 khi chọn Keywords/Speak freely (slide tự tô bằng CSS riêng).
   BẢN THỬ: chỉ textarea[data-annoi]. Deck thầy (khối chép vào gói) + trang em (site/khoi-chung-tq.js qua va_tratu_that.py). Bài kiểm: Khoa A2/6 - Bai Kiem Node/t_annoi.js */
(function () {
  var W = window, D = document;
  if (W.__annoi) return; W.__annoi = 1;
  var BO = {}; ('a an the that this these those is are am was were be been being to of and or in on at for with by from as into about it its they them their ' +
    'he she him her his we us our you your i me my mine there here then very just really often always usually sometimes also too so because but ' +
    'do does did have has had will would can could should may might must shall think agree some many much more most one ones lot lots like get got make makes').split(' ')
    .forEach(function (w) { BO[w] = 1; });
  var PHU = {}; ("not no never don't doesn't didn't can't cannot won't isn't aren't wasn't weren't haven't hasn't shouldn't couldn't nothing nobody none").split(' ')
    .forEach(function (w) { PHU[w] = 1; });
  var NOI = { because: '💡 because', also: '➕ Also', but: '↔ but', so: '➡ so', example: '📌 For example' };   /* ==VA-ANNOIVD-18-12== «For example,» (A2 LS Ch4 L3) */
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  /* trả mảng dòng [{nhan, tu:[...]}] — hàm thuần, bài kiểm gọi thẳng */
  function khoa(v) {
    var t = String(v || '').replace(/[’`]/g, "'"), dong = [], da = {}, cur;
    var y = /\bI\s+(don't|do not)\s+agree\b/i.test(t) ? "👎 I don't agree" : /\bI\s+agree\b/i.test(t) ? '👍 I agree'
          : /\bI\s+(don't|do not)\s+think\b/i.test(t) ? "👎 I don't think" : /\bI\s+think\b/i.test(t) ? '💭 I think' : '';
    cur = { nhan: y, tu: [] }; dong.push(cur);
    var neg = '';
    t.split(/\s+/).forEach(function (w) {
      var lo = w.toLowerCase().replace(/[^a-z']/g, '').replace(/^'+|'+$/g, '');
      if (!lo) return;
      if (NOI[lo]) { cur = { nhan: NOI[lo], tu: [] }; dong.push(cur); neg = ''; return; }
      if (PHU[lo]) { if (!(y.indexOf("don't") >= 0 && cur === dong[0] && (lo === "don't" || lo === 'not'))) neg = (neg ? neg + ' ' : '') + lo; return; }
      if (BO[lo] || lo.length < 2) return;
      var kq = neg ? neg + ' ' + lo : lo; neg = '';
      if (da[kq]) return; da[kq] = 1; cur.tu.push(kq);
    });
    return dong.filter(function (d) { return d.tu.length || (d.nhan && d === dong[0]); });
  }
  function khoaHtml(v) {
    return khoa(v).map(function (d) {
      return '<div class="annoiD">' + (d.nhan ? '<b>' + esc(d.nhan) + '</b>' + (d.tu.length ? ' → ' : '') : '') + esc(d.tu.join(' · ')) + '</div>';
    }).join('');
  }
  W.__annoiKhoa = function (v) { return khoa(v).map(function (d) { return (d.nhan ? d.nhan + (d.tu.length ? ' → ' : '') : '') + d.tu.join(' · '); }).join(' / '); };
  var MUC = [['📖', 'Full sentence'], ['💡', 'Keywords'], ['🎤', 'Speak freely']];
  function css() {
    if (D.getElementById('VA-ANNOI-css')) return;
    var st = D.createElement('style'); st.id = 'VA-ANNOI-css';
    st.textContent = '.annoiKhung{border:2px dashed rgba(127,243,228,.55);border-radius:14px;padding:.35em .7em;line-height:1.4;cursor:pointer;color:#e6fffb;background:rgba(45,212,191,.08)}'
      + '.annoiKhung b{color:#ffd166}.annoiKhung .annoiNhac{opacity:.85;font-style:italic}.annoiKhung .annoiD{margin:.05em 0}'
      + '.annoiThanh{display:flex;align-items:center;gap:.45em;flex-wrap:wrap;margin-top:.5em}.annoiThanh .annoiTieu{font-weight:700;opacity:.8;margin-right:.2em}'
      + '.annoiThanh button{font:inherit;font-weight:600;cursor:pointer;border-radius:999px;padding:.25em .85em;border:2px solid #56677D;background:transparent;color:#CBD5E1}'
      + '.annoiThanh button.on{background:#304D52;border-color:#72BBAE;color:#A8E4D6;font-weight:700}'   /* ==VA-ANNOIDIU-18-12== dịu mắt: mức đang chọn xanh ngọc trầm, không vàng */
      + '[data-annoim="1"] .kcDong>*:not(.kcNghe),[data-annoim="2"] .kcDong,[data-annoim="1"] .goiY,[data-annoim="2"] .goiY,'
      + '[data-annoim="1"] button.goiYNut,[data-annoim="2"] button.goiYNut{display:none !important}';
    (D.head || D.documentElement).appendChild(st);
  }
  /* ==VA-ANNOIBUOC-18-12== bước TÍNH LẠI từ trạng thái mỗi lần (thầy 18/12: về 📖 mà ④ vẫn vàng) — không chỉ tăng */
  function buoc(ta) { var s = vo(ta), m = ta.__annoiM || 0, v = String(ta.value || '').trim();
    s.setAttribute('data-buoc', m > 0 ? '4' : !v ? '1' : ta.__annoiNghe ? '3' : '2'); }
  function vo(ta) { return (ta.closest && ta.closest('section')) || ta.parentNode; }
  function datMuc(ta, m) {
    ta.__annoiM = m; var s = vo(ta), k = ta.__annoiK;
    s.setAttribute('data-annoim', String(m));
    buoc(ta);
    if (m === 0) { ta.style.display = ''; if (k) k.style.display = 'none'; }
    else {
      if (!k) {
        k = D.createElement('div'); k.className = 'annoiKhung'; k.title = 'Tap to show your sentence again';
        k.addEventListener('click', function (e) { e.stopPropagation(); datMuc(ta, 0); });
        ta.parentNode.insertBefore(k, ta); ta.__annoiK = k;
      }
      var cs = W.getComputedStyle ? W.getComputedStyle(ta) : null;
      if (cs) { k.style.fontSize = cs.fontSize; k.style.minHeight = ta.offsetHeight ? ta.offsetHeight + 'px' : ''; }
      if (m === 1) k.innerHTML = String(ta.value || '').trim() ? khoaHtml(ta.value) : '<span class="annoiNhac">✍ Write first.</span>';
      else {
        var h = s.querySelector && s.querySelector('h2'), q = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
        k.innerHTML = (q ? '<div class="annoiD"><b>' + esc(q) + '</b></div>' : '')
          + (ta.getAttribute('data-annoi-y') || 'Your opinion|Your reason|Another reason ⭐').split('|').map(function (y, i) { return '<div class="annoiD">' + '①②③④'.charAt(i) + ' ' + esc(y) + '</div>'; }).join('')
          + '<div class="annoiD annoiNhac">It’s OK to use different words!</div>';   /* ==VA-ANNOISO-18-12== */
      }
      k.style.display = ''; ta.style.display = 'none';
    }
    var t = ta.__annoiT; if (t) [].forEach.call(t.querySelectorAll('button'), function (b, i) { b.classList.toggle('on', i === m); b.setAttribute('aria-pressed', i === m ? 'true' : 'false'); });
  }
  function gan() {
    css();
    [].forEach.call(D.querySelectorAll('textarea[data-annoi]'), function (ta) {
      var d = ta.__kcD; if (!d || ta.__annoiT) return;
      var t = D.createElement('div'); t.className = 'annoiThanh';
      t.innerHTML = '<span class="annoiTieu">Practice:</span>' + MUC.map(function (x, i) {
        return '<button type="button" class="annoiNut' + (i ? '' : ' on') + '" data-m="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + x[0] + ' ' + x[1] + '</button>'; }).join('');
      [].forEach.call(t.querySelectorAll('button'), function (b) {
        b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); datMuc(ta, +b.getAttribute('data-m')); });
      });
      d.parentNode.insertBefore(t, d.nextSibling); ta.__annoiT = t;
      var s = vo(ta);
      /* ==VA-ANNOINHAC-19-12== thầy 19/12 «làm theo khuyến nghị»: lúc thanh Practice còn ẩn, em không biết có phần luyện nói → một dòng MỜ nhắc
         cách mở (Anh chính, Việt phụ). Chỉ trang em; hiện thanh thì dòng nhắc ẩn. */
      var nhac = null;
      if (!D.getElementById('deck')) {
        var lyd = /\blydo\b/.test(ta.getAttribute('data-kiemcau') || '');
        nhac = D.createElement('div'); nhac.className = 'annoiNhac';
        nhac.style.cssText = 'opacity:.62;font-size:.92em;margin:.35em 0 0;line-height:1.35';
        nhac.innerHTML = lyd ? '🔒 <b>Practice</b>: write your sentence with <b>because …</b> first.<br><span class="vi" style="font-size:.9em">Viết câu có <b>because</b> để mở phần luyện nói.</span>'
                             : '🔒 <b>Practice</b>: write at least 4 words first.<br><span class="vi" style="font-size:.9em">Viết ít nhất 4 từ để mở phần luyện nói.</span>';
        t.parentNode.insertBefore(nhac, t.nextSibling);
      }
      /* ==VA-ANNOIHIEN-18-12== trang em: thanh Practice chỉ hiện khi câu đã có LÝ DO sau because (≥ 2 từ) — deck thầy luôn hiện; đang ở mức 1/2 thì giữ */
      function hien() { if (D.getElementById('deck')) return; var v = String(ta.value || '').toLowerCase(), m = v.match(/\bbecause\b(.*)$/), lydo = /\blydo\b/.test(ta.getAttribute('data-kiemcau') || ''),
          co = lydo ? (!!m && (m[1].match(/[a-z']+/g) || []).length >= 2) : (v.match(/[a-z']+/g) || []).length >= 4;   /* ==VA-ANNOIHIEN2-18-12== ô không kiểm because: hiện khi đã viết ≥ 4 từ */
        var mo = co || (ta.__annoiM || 0) > 0; t.style.display = mo ? '' : 'none'; if (nhac) nhac.style.display = mo ? 'none' : ''; }
      ta.__annoiHien = hien; hien();
      ta.addEventListener('input', function () { ta.__annoiNghe = 0; buoc(ta); hien(); });
    });
  }
  /* khoi_kiemcau chặn click 🔊 Listen ở document (capture) → nghe ở window, chạy trước */
  W.addEventListener('click', function (e) { var x = e.target && e.target.closest && e.target.closest('button.kcNghe'), s = x && x.closest('section');
    var ta = s && s.querySelector('textarea[data-annoi]'); if (ta && ta.__annoiT) { ta.__annoiNghe = 1; buoc(ta); } }, true);
  if (D.readyState !== 'loading') gan(); else D.addEventListener('DOMContentLoaded', gan);
  setInterval(gan, 1500);
  W.__annoi = { gan: gan, datMuc: datMuc, khoa: khoa };
})();

/* ── khoi_sayvang.js ── */
/* ==VA-SAYVANG-19-12== trang em — thầy 19/12 (A2 LS Ch4 L1):
   ① slide «Vocabulary preview»: «deck thầy thì không sao mà deck học sinh thấy hơi vọng» — đo: trang em có HAI bộ nghe cùng bắt cú bấm 🔊 (.vcard .say):
      VA-GIONGWEB-06-09 và VA-AZVOCAB-18-10, cả hai gắn trên document; e.stopPropagation() không chặn listener khác CÙNG nút → hai tiếng lệch nhau = vọng.
      Nay: bắt ở window (pha bắt — chạy TRƯỚC mọi listener của document), chặn lan, phát MỘT tiếng (file us_<từ>.mp3 nhúng/R2, không có thì giọng máy).
   ② «3 nút này che thanh nghe» (ảnh điện thoại slide 9 nghe): hộp 🖍 ↶ 🧽 (#vaButHop, fixed top giữa) đè thanh nghe #abar ở slide nghe (.lws)
      → điện thoại + slide nghe: hộp dọc sát mép phải, phía trên thanh dưới.
   Phạm vi (thầy 19/12 15:5x–16:0x): ① mọi trang · ② slide NGHE + slide ĐỌC mọi trang (bài đọc thầy duyệt 16:1x sau bản thử hoc-a2-rw-c1l1). */
(function(){
  if (window.__sayVang) return; window.__sayVang = 1;
  var TRANG_DOC = ['hoc-a2-rw-c1l1'];   /* ② bài ĐỌC: bản thử một bài (thầy 19/12 16:0x «bài đọc thì làm thử 1 bài tôi xem») — bài NGHE: mọi trang (thầy duyệt) */
  var ten = (location.pathname.split('/').pop() || '').replace(/\.html?$/, '');
  var thuDoc = true;   /* thầy 19/12 16:1x «ổn nhé» sau khi xem bản thử bài đọc → mọi trang */   /* ① (một tiếng) MỌI trang — thầy 19/12 15:5x «mở rộng» */
  var D = document, W = window;
  /* ① một tiếng cho mỗi cú bấm 🔊 */
  var AU = null;
  W.addEventListener('click', function(e){
    var s = e.target && e.target.closest && e.target.closest('.vcard .say'); if (!s) return;
    e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    var w = ((s.closest('.vcard') || {}).getAttribute ? s.closest('.vcard').getAttribute('data-w') : '') || '';
    w = w.trim(); if (!w) return;
    var fn = 'us_' + w.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') + '.mp3';
    var ds = ['https://audio.thaycong.com/' + fn, 'audio/' + fn]; if (W.KHO_US && W.KHO_US[fn]) ds.unshift(W.KHO_US[fn]);   /* 19/12 15:5x: nhánh thử không chuyển audio/ sang R2 → chỉ ra giọng máy; gọi thẳng R2 trước như VA-AZVOCAB */
    try { if (AU) { AU.pause(); AU = null; } } catch (_) {}
    try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (_) {}
    var i = 0;
    (function thu(){
      if (i >= ds.length) { try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = .9; speechSynthesis.speak(u); } catch (_) {} return; }
      var a = new Audio(ds[i]); i++; var hong = false;
      function loi(){ if (hong) return; hong = true; thu(); }
      a.onerror = loi; AU = a;
      var p = a.play(); if (p && p.catch) p.catch(loi);
    })();
  }, true);
  /* ② hộp 🖍 ↶ 🧽 không đè thanh nghe */
  var SEL = 'html body:has(#page section.slide.on.lws) #vaButHop';   /* bài NGHE: giữ dọc sát mép phải (thầy 21/12 «bài nghe để nguyên») */
  var CSS = '@media (max-width:767px){ ' + SEL + '{ top:auto !important; bottom:calc(150px + env(safe-area-inset-bottom)) !important;'
          + ' left:auto !important; right:6px !important; transform:none !important; flex-direction:column !important; } }';
  /* ==VA-BUTDOCTREN-21-12== thầy 21/12 (ảnh điện thoại A2 RW Ch1 L3 slide 8): bài ĐỌC — hộp dọc mép phải che chữ câu hỏi → «cho lên hàng trên cho khỏi che chữ»:
     điện thoại + slide đọc (.rws): hộp NGANG ở dải trên cùng, sát phải (chỗ trống bên phải chip lớp).
     ==VA-NHANGHE-23-12== slide NGHE mang cả hai lớp «rws lws», luật này đứng sau nên thắng luôn ở đó → từ 21/12 hộp lại đè thanh nghe. Nay «.rws:not(.lws)».
     Màn rộng (máy tính, điện thoại xoay ngang) hộp vẫn ở góc trên phải → thanh kéo của thanh nghe chừa chỗ, không chui xuống dưới hộp. */
  if (thuDoc) CSS += ' @media (max-width:767px){ html body:has(#page section.slide.on.rws:not(.lws)) #vaButHop{ top:calc(8px + env(safe-area-inset-top)) !important; bottom:auto !important;'
          + ' left:auto !important; right:8px !important; transform:none !important; flex-direction:row !important; } }';
  CSS += ' @media (min-width:768px){ html body.student.vaButCo:has(#page section.slide.on.lws) #abar .ab1{ padding-right:154px !important; } }';
  /* ==VA-KHUNGDOCTRONG-24-12== trên lớp: chip tên lớp / thanh nghe đã đứng trên, khung bài đọc và lời thoại khỏi chừa thêm 52 px cho lỗ camera (ở nhà đã hạ từ VA-HSDOT1); toàn màn thì vẫn chừa */
  CSS += ' html:not(.hsONha) body.student:not(.coFSn) #page .slide.rws{ --capTop:8px !important; }';
  /* hàng ⏹ Stop · 🐢 Slow · 📜 Transcript luôn ẩn trên trang em (thanh trên cùng đã có) → ẩn luôn cái khung rỗng của nó: 227 slide nghe ở 100 trang */
  CSS += ' html body.student #page .lws-player:not(:has(> :not(.aud.sec))){ display:none !important; }';
  var st = D.createElement('style'); st.id = 'sayVangCss'; st.textContent = CSS;
  function gan(){ if (!st.isConnected) (D.head || D.documentElement).appendChild(st); }
  gan(); setInterval(gan, 1500);   /* bundler thay cả <html> → gắn lại */
})();

/* ── khoi_vuangay.js ── */
/* ==VA-VUANGAY-19-12== trang em ĐIỆN THOẠI: đổi slide là chọn nấc cỡ chữ (--thu, khối VA-VUA-08-08) NGAY, trước khi vẽ —
   trước đây chờ nhịp setInterval 200 ms nên slide mới hiện bằng cỡ chữ của slide cũ rồi mới nhảy (thầy quay video 19/12, A2 LS Ch4 L1).
   Chỉ chạy khi trang có window.__vuaThu. Nhớ section đã xếp để khỏi lặp (xep() tự đổi lớp haiCot → lại sinh mutation). */
(function(){
  if (window.__vuaNgay || typeof MutationObserver === 'undefined') return;
  window.__vuaNgay = 1;
  var daXep = document.querySelector('#page > section.slide.on');
  /* ==VA-BARNGAY-19-12== thanh nghe #abar: VA-GON-08-08 bật/tắt lớp `tat` theo nhịp 200 ms, khối «chừa chỗ» gắn body.coBar theo nhịp riêng
     → vào/ra slide nghe nội dung nhảy hai lần (thầy quay video 19/12, slide 7 A2 LS Ch4 L1). Làm NGAY đúng luật của VA-GON (loc):
     slide có [data-file] thì hiện thanh + chừa chỗ, không thì ẩn + bỏ chừa. Nhịp cũ vẫn chạy, chỉ còn xác nhận lại. */
  function barNgay(s){
    var bar = document.getElementById('abar'); if (!bar || !window.__gon) return;   /* chỉ trang có VA-GON (cùng luật loc) */
    var co = !!s.querySelector('[data-file]');
    bar.classList.toggle('tat', !co);
    if (co) document.body.classList.add('coBar'); else document.body.classList.remove('coBar');
  }
  /* ==VA-XEPNGAY-19-12== cùng lượt: chip tên dời vào thanh (VA-CHIPBAR, nhịp 500 ms) và thanh lên đỉnh (VA-XEPTREN, nhịp 500 ms)
     — không làm ngay thì thanh hiện ở 45 px dưới chip rồi 0,3–0,5 s sau mới nhảy lên (đo 19/12 trên nhánh thử). Cùng công thức XEPTREN. */
  function xepNgay(){
    try { if (window.__chipBarThu) window.__chipBarThu.nhip(); } catch(_){}
    var a = document.getElementById('abar'); if (!a || !window.__xepTren) return;
    var c = document.getElementById('nutVaoLop'), t = 0;
    if (c && c.offsetParent !== null){ var r = c.getBoundingClientRect(); if (r.height) t = Math.max(0, Math.round(r.bottom) + 4); }
    if (a.style.getPropertyValue('top') !== t + 'px') a.style.setProperty('top', t + 'px', 'important');
  }
  try {
    new MutationObserver(function(){
      var s = document.querySelector('#page > section.slide.on');
      if (s && s !== daXep){ daXep = s; barNgay(s); xepNgay(); try { if (window.__vuaThu) window.__vuaThu.xep(); } catch(_){} }
    /* ==VA-VUANGAY2-19-12== quan sát DOCUMENT, không phải documentElement: file chung chạy TRƯỚC khi bundler thay <html> —
       quan sát <html> cũ thì sau khi thay không còn nghe gì (đo 19/12: bản đầu chỉ ăn ở trang có bản chèn trong trang). */
    }).observe(document, { subtree:true, attributes:true, attributeFilter:['class'] });
  } catch(_){}
})();

/* ── khoi_dictcuon.js ── */
/* ==VA-DICTCUON-19-12== trang em ĐIỆN THOẠI · game Dictation: bấm vào ô điền → bàn phím bật lên, trình duyệt cuộn ô lên nhưng phần TRÊN của
   dòng (số câu · nút ▶ ×2 · đầu câu) bị dải cố định trên đỉnh (body::before 56 px + chip tên dính) che mất (thầy chụp 19/12 17:5x, A2 LS Ch4 L1 câu 13).
   Sửa: khi ô trong .dictRow được chọn (và mỗi lần khung nhìn đổi cỡ vì bàn phím), đo phần bị che trên đỉnh rồi cuộn để CẢ dòng hiện dưới phần ấy;
   dòng cao hơn chỗ trống thì ưu tiên ô điền vẫn nằm trên bàn phím. Chỉ body.student, bề ngang ≤ 700 px. Nghe trên document (sống qua lần thay <html>). */
(function(){
  var W = window, D = document;
  if (W.__dictCuon) return; W.__dictCuon = 1;
  function ganCo(e, row){
    for (var p = e; p && p !== D.body && p !== D.documentElement; p = p.parentElement){
      if (row.contains(p)) return null;
      var c = W.getComputedStyle(p).position;
      if (c === 'fixed' || c === 'sticky') return p;
    }
    return null;
  }
  function che(row){
    var c = 0;
    try { var ps = W.getComputedStyle(D.body, '::before');
      if (ps.position === 'fixed' && ps.content && ps.content !== 'none' && ps.display !== 'none') c = Math.max(c, (parseFloat(ps.top) || 0) + (parseFloat(ps.height) || 0)); } catch (e) {}
    var xs = [20, W.innerWidth / 2, W.innerWidth - 20], han = W.innerHeight * 0.45;
    for (var i = 0; i < xs.length; i++){
      for (var y = 2; y < han; y += 6){
        var e = D.elementFromPoint(xs[i], y); if (!e) continue;
        var p = ganCo(e, row); if (!p) continue;
        var r = p.getBoundingClientRect();
        if (r.top <= c + 4 && r.bottom > c) c = r.bottom;
      }
    }
    return c;
  }
  function chinh(){
    if (!D.body || !D.body.classList.contains('student') || W.innerWidth > 700) return;
    var el = D.activeElement; if (!el || !el.closest) return;
    var row = el.closest('.dictRow'); if (!row) return;
    var c = che(row) + 6, vv = W.visualViewport, day = (vv ? vv.offsetTop + vv.height : W.innerHeight) - 8;
    var r = row.getBoundingClientRect(), ir = el.getBoundingClientRect(), dy = 0;
    if (r.top < c){ dy = r.top - c; var toiDa = ir.bottom - day; if (dy < toiDa) dy = Math.min(0, toiDa); }
    else if (ir.bottom > day) dy = ir.bottom - day;
    if (Math.abs(dy) > 2) W.scrollBy(0, dy);
  }
  var hen = [];
  function lich(){ for (var i = 0; i < hen.length; i++) clearTimeout(hen[i]); hen = [setTimeout(chinh, 60), setTimeout(chinh, 380), setTimeout(chinh, 800)]; }
  D.addEventListener('focusin', function(e){ var t = e.target; if (t && t.closest && t.closest('.dictRow')) lich(); }, true);
  if (W.visualViewport) W.visualViewport.addEventListener('resize', function(){ var a = D.activeElement; if (a && a.closest && a.closest('.dictRow')) lich(); });
  W.__dictCuonThu = { che: che, chinh: chinh };
})();

/* ── khoi_pollchu.js ── */
/* ==VA-POLLCHU-22-12== Poll 5 sao cuối bài, TRANG EM trên điện thoại (≤700px): chữ 9–11px → 14–17px (đo A2 RW Ch1 L4 22/12: lời giải thích 10,3 · nghĩa sao 10,7 · số 9,1px
   dù nửa màn trống). Thầy duyệt ảnh trước/sau 22/12, áp A1 · A2 · B1. Gồm cả ô lý do hiện ra sau khi chọn sao. Màn rộng giữ nguyên. Chỉ CSS.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_pollchu.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  var S = 'html body #page section.slide [data-poll]:has(.saoHang) ', id = 'VA-POLLCHU-22-12';
  var css = '@media (max-width:700px){'
    + S + '.saoBao,' + S + '.saoBao + div:not(.saoHang){font-size:15px!important}'
    + S + '.pollBtn.saoBtn{font-size:26px!important;min-height:58px!important;height:auto!important;line-height:1.05!important}'
    + S + '.pollBtn.saoBtn small{font-size:16px!important;line-height:1.2!important}'
    + S + '[data-poll-nop]{font-size:17px!important}'
    + S + '[data-poll-kq]{font-size:15px!important}'
    + S + '[data-lydo-tieu]{font-size:16px!important}'
    + S + '[data-lydo-bo]{font-size:14px!important}'
    + S + '.lyChip{font-size:15px!important}'
    + S + 'textarea.lyGo{font-size:16px!important}}';
  function ganLai() {   /* bundler thay <html> sau khi file chung chạy → gắn lại nếu mất */
    if (D.getElementById(id)) return;
    var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st);
  }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_bieudodu.js ── */
/* ==VA-BIEUDOCHUNG-22-12== TRANG EM: biểu đồ · bản đồ · sơ đồ · dòng thời gian hiện ĐỦ ảnh. Luật chung của trang ép ảnh trong slide thành dải thấp rồi cắt trên dưới
   (object-fit:cover) → đo 22/12 màn rộng: bản đồ A2 RW Ch6 L3 mất 67%, Ch5 L3 62%, Ch7 L3 60%, story map LS Ch3 L2 47%, bản đồ Ch8 L1 37%. Ảnh minh hoạ thì vẫn như cũ.
   Chỉ nhận theo alt (đầu câu «Map», «Bar chart»…) để không dính «a map on the wall». Thầy duyệt 22/12. Chỉ CSS.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_bieudodu.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  var P = 'html body.student #page section.slide img', id = 'VA-BIEUDOCHUNG-22-12';
  var A = ['[alt^="Map"]', '[alt^="A map"]', '[alt^="A world map"]', '[alt^="World map"]', '[alt*="pie chart"]', '[alt^="Bar chart"]', '[alt^="Bar graph"]', '[alt^="A bar chart"]',
    '[alt^="Line graph"]', '[alt^="A line graph"]', '[alt^="Chart"]', '[alt^="Graph"]', '[alt^="Timeline"]', '[alt^="A timeline"]', '[alt*="diagram"]', '[alt^="Diagram"]', '[alt*="story map"]', '[alt^="A mind map"]'];
  var S = A.map(function (a) { return P + a + a + a; }).join(',');   /* lặp để thắng luật id + lớp của trang */
  var css = S + '{object-fit:contain!important}@media (min-width:701px){' + S + '{max-height:62vh!important}}';
  function ganLai() { if (D.getElementById(id)) return; var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st); }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_phongto.js ── */
/* ==VA-PHONGTO-23-12== ==VA-PHONGTO2-23-12== TRANG EM: chạm vào biểu đồ / ảnh có [data-phongto] → hiện kín màn, ĐỦ CẢ ẢNH; hai ngón phóng to thu nhỏ, một ngón kéo khi đã phóng.
   Thầy 23/12: «chưa cho phép học sinh zoom ảnh nên chữ trong ảnh khá nhỏ», rồi xem trên điện thoại: «bỏ chữ phóng to nhé. Bấm vào ảnh là tự phóng to ở chế độ toàn màn hình.
   Học sinh dùng 2 ngón có thể zoom ra. Còn không thì vẫn hiện đủ cả ảnh nhé.» → bỏ nút «🔍 Phóng to», bỏ nút − ＋, mở ra vừa khít màn (như xem ảnh trong Zalo).
   Thầy thêm: «Có thể tự chuyển ngang khi xoay ngang điện thoại nữa càng tốt» → máy bật tự xoay: màn ngang thì ảnh vừa lại theo màn ngang. Máy KHOÁ xoay (Android): cảm biến thấy
   máy nằm ngang thì tự xoay ảnh 90°, dựng máy dậy thì về như cũ (iPhone khoá xoay phải xin quyền cảm biến nên bỏ, mở khoá xoay là được).
   Đóng: ✕ · chạm nền tối · phím Esc · nút Quay lại của điện thoại (không rời bài). Chạm đúp: phóng 2,5 lần / về vừa màn. Máy tính: lăn chuột để phóng, kéo chuột để dời.
   Đổi slide (em bấm ‹ › hay «theo thầy») thì khung tự đóng. CHỈ chạy ở phần tử có [data-phongto]; trang không có thì khối này không làm gì.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_phongto.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D, W) {
  if (W.__phongTo) return;
  var id = 'VA-PHONGTO-23-12', hop = null, goc = null, noi = null, tile = 1.5, rong = 0, s = 1, x = 0, y = 0, nhip = 0, MAX = 6, quay = 0, choQ = 0;
  var css = '[data-phongto]{cursor:zoom-in;touch-action:manipulation}@supports (-webkit-touch-callout:none){[data-phongto]{cursor:pointer}}' +   /* ==VA-IPHONECHAM-24-12== iPhone chỉ bắn click ở chỗ có cursor:pointer (người nghe nằm ở document) */
    '#ptHop{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483640;background:#050d18;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none}' +
    '#ptAnh{flex:none;transform-origin:50% 50%;cursor:zoom-in}' +
    '#ptAnh>*{display:block!important;width:100%!important;max-width:none!important;max-height:none!important;height:auto!important;margin:0!important;box-sizing:border-box;pointer-events:none;-webkit-user-drag:none}' +
    '#ptDong{position:absolute;right:calc(10px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font:700 20px/1 system-ui,sans-serif;cursor:pointer;z-index:2}';
  function ganLai() { if (D.getElementById(id)) return; var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st); }
  function ve() { if (noi) noi.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + quay + 'deg) scale(' + s + ')'; }
  function kep() {   /* thu về 1 thì ảnh về giữa; phóng to thì không kéo ảnh ra khỏi màn */
    s = Math.max(1, Math.min(MAX, s)); var ng = quay ? rong / tile : rong, ca = quay ? rong : rong / tile, mx = Math.max(0, (ng * s - W.innerWidth) / 2 + 16), my = Math.max(0, (ca * s - W.innerHeight) / 2 + 16);
    if (s <= 1.01) { s = 1; x = y = 0; } else { x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); }
  }
  function vua() { if (!noi) return; var a = W.innerWidth - 12, b = W.innerHeight - 12; if (a > b) quay = 0; if (quay) { var t = a; a = b; b = t; } rong = Math.max(120, Math.min(a, b * tile)); noi.style.width = Math.round(rong) + 'px'; kep(); ve(); }   /* vừa khít màn, đủ cả ảnh — xoay máy cũng tính lại */
  function phongTai(s1, px, py) {   /* phóng quanh điểm (px,py) trên màn */
    s1 = Math.max(1, Math.min(MAX, s1)); var cx = px - W.innerWidth / 2, cy = py - W.innerHeight / 2; x = cx - (cx - x) * s1 / s; y = cy - (cy - y) * s1 / s; s = s1; kep(); ve();
  }
  /* máy khoá xoay: trọng lực nằm theo cạnh nào của máy (x = cạnh ngang, y = cạnh dọc) */
  function camBien(e) {
    var g = e.accelerationIncludingGravity; if (!hop || !g || g.x == null || g.y == null || W.innerWidth > W.innerHeight || tile < 1.15) return;
    var m = Math.abs(g.x) > 6.5 && Math.abs(g.y) < 4.5 ? (g.x > 0 ? 90 : -90) : Math.abs(g.y) > 6.5 && Math.abs(g.x) < 4 ? 0 : quay;
    if (m === quay) { clearTimeout(choQ); choQ = 0; return; } if (choQ) return;
    choQ = setTimeout(function () { choQ = 0; if (!hop || W.innerWidth > W.innerHeight) return; quay = m; s = 1; x = y = 0; noi.style.transition = 'transform .25s'; vua(); setTimeout(function () { if (noi) noi.style.transition = ''; }, 300); }, 450);   /* chờ 0,45 giây: máy bật tự xoay thì màn đã tự ngang, khỏi xoay hai lần */
  }
  var IOS = /iP(hone|ad|od)/.test(W.navigator.userAgent) || (/Macintosh/.test(W.navigator.userAgent) && W.navigator.maxTouchPoints > 1);   /* iOS bật cảm biến là hiện hộp xin quyền → không dùng */
  function nghe(b) { try { if (!W.DeviceMotionEvent || IOS) return; W[b ? 'addEventListener' : 'removeEventListener']('devicemotion', camBien); } catch (e) {} }
  function dong(tuLichSu) {
    if (!hop) return; clearInterval(nhip); clearTimeout(choQ); choQ = 0; nghe(false); hop.remove(); hop = noi = null;
    try { if (!tuLichSu && W.history.state && W.history.state.ptHop) W.history.back(); } catch (e) {}   /* gỡ mốc «quay lại» của mình; đã sang slide khác (có mốc mới) thì thôi */
    if (goc) { try { goc.focus({ preventScroll: true }); } catch (e) {} } goc = null;
  }
  function mo(el) {
    dong(); ganLai(); goc = el; s = 1; x = y = quay = 0;
    var r = el.getBoundingClientRect(), c = el.cloneNode(true); tile = el.tagName === 'IMG' && el.naturalHeight ? el.naturalWidth / el.naturalHeight : r.height ? r.width / r.height : 1.5;   /* VA-PHONGTO6: ảnh trên trang có thể bị chặn chiều cao, lấy tỉ lệ thật của ảnh */
    ['data-phongto', 'id', 'tabindex', 'role', 'aria-label'].forEach(function (k) { c.removeAttribute(k); });
    hop = D.createElement('div'); hop.id = 'ptHop'; hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true'); hop.setAttribute('aria-label', 'Hình toàn màn');
    hop.innerHTML = '<div id="ptAnh"></div><button type="button" id="ptDong" aria-label="Đóng">✕</button>';
    D.body.appendChild(hop); noi = D.getElementById('ptAnh'); noi.appendChild(c); vua(); nghe(true);
    try { W.history.pushState({ ptHop: 1 }, ''); } catch (e) {}
    var T = null, cham = 0, chamX = 0, chamY = 0;
    function kc(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1; }
    function batDau(t) { T = t.length > 1 ? { hai: 1, d: kc(t), s: s, x: x, y: y, cx: (t[0].clientX + t[1].clientX) / 2, cy: (t[0].clientY + t[1].clientY) / 2 } : { hai: 0, x: x, y: y, px: t[0].clientX, py: t[0].clientY, di: 0, luc: Date.now(), nen: t[0].target === hop }; }
    hop.addEventListener('touchstart', function (e) { e.stopPropagation(); if (e.target.id === 'ptDong') { T = null; return; } e.preventDefault(); batDau(e.touches); }, { passive: false });
    hop.addEventListener('touchmove', function (e) {
      e.stopPropagation(); e.preventDefault(); if (!T) return; var t = e.touches;
      if (t.length > 1) {
        if (!T.hai) batDau(t);
        var s1 = Math.max(1, Math.min(MAX, T.s * kc(t) / T.d)), mx = (t[0].clientX + t[1].clientX) / 2, my = (t[0].clientY + t[1].clientY) / 2, cx = T.cx - W.innerWidth / 2, cy = T.cy - W.innerHeight / 2;
        x = cx - (cx - T.x) * s1 / T.s + mx - T.cx; y = cy - (cy - T.y) * s1 / T.s + my - T.cy; s = s1; kep(); ve();
      } else if (!T.hai) { var dx = t[0].clientX - T.px, dy = t[0].clientY - T.py; T.di = Math.max(T.di, Math.abs(dx) + Math.abs(dy)); if (s > 1) { x = T.x + dx; y = T.y + dy; kep(); ve(); } }
    }, { passive: false });
    hop.addEventListener('touchend', function (e) {
      e.stopPropagation(); if (!T) return; e.preventDefault();
      if (e.touches.length) { batDau(e.touches); T.di = 99; return; }   /* nhấc một trong hai ngón: ngón còn lại kéo tiếp, không tính là chạm */
      if (!T.hai && T.di < 10 && Date.now() - T.luc < 350) {
        if (T.nen) { dong(); return; }
        if (Date.now() - cham < 330 && Math.abs(T.px - chamX) + Math.abs(T.py - chamY) < 40) { cham = 0; phongTai(s > 1 ? 1 : 2.5, T.px, T.py); } else { cham = Date.now(); chamX = T.px; chamY = T.py; }
      }
      T = null;
    }, { passive: false });
    hop.addEventListener('wheel', function (e) { e.stopPropagation(); e.preventDefault(); phongTai(s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
    var keo = null;
    hop.addEventListener('mousedown', function (e) { e.stopPropagation(); if (s > 1 && e.target.id !== 'ptDong') { keo = { x: x, y: y, px: e.clientX, py: e.clientY }; e.preventDefault(); } });
    hop.addEventListener('mousemove', function (e) { if (keo) { x = keo.x + e.clientX - keo.px; y = keo.y + e.clientY - keo.py; kep(); ve(); } });
    hop.addEventListener('mouseup', function () { keo = null; });
    hop.addEventListener('dblclick', function (e) { e.stopPropagation(); phongTai(s > 1 ? 1 : 2.5, e.clientX, e.clientY); });
    hop.addEventListener('click', function (e) { e.stopPropagation(); if (e.target.id === 'ptDong' || (e.target === hop && s === 1)) dong(); });
    ['pointerdown', 'pointermove', 'pointerup'].forEach(function (k) { hop.addEventListener(k, function (e) { e.stopPropagation(); }); });   /* chạm trong khung này không đổi slide */
    var sec = el.closest('section.slide');
    nhip = setInterval(function () { if (hop && (!D.body.contains(el) || (sec && !sec.classList.contains('on') && getComputedStyle(sec).display === 'none'))) dong(); }, 500);
    try { D.getElementById('ptDong').focus({ preventScroll: true }); } catch (e) {}
  }
  function chuan() {
    if (!D.querySelector('[data-phongto]')) return; ganLai();
    [].forEach.call(D.querySelectorAll('[data-phongto]'), function (el) { if (!el.hasAttribute('role')) { el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', 'Chạm để xem hình toàn màn'); } });
  }
  W.__phongTo = { mo: mo, dong: dong, dangMo: function () { return !!hop; }, tt: function () { return { s: s, x: x, y: y, rong: rong, tile: tile, quay: quay }; } };
  D.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-phongto]') : null; if (!el || el.closest('#ptHop')) return;
    e.preventDefault(); e.stopPropagation(); mo(el);
  }, true);
  W.addEventListener('resize', vua);
  W.addEventListener('popstate', function () { if (hop) dong(true); });
  W.addEventListener('keydown', function (e) {
    if (!hop) { var a = D.activeElement; if ((e.key === 'Enter' || e.key === ' ') && a && a.hasAttribute && a.hasAttribute('data-phongto')) { e.preventDefault(); e.stopImmediatePropagation(); mo(a); } return; }
    if (e.key === 'Escape') { dong(); e.preventDefault(); e.stopImmediatePropagation(); }
    else if (/^(Arrow|Page|Home|End| )/.test(e.key)) e.stopImmediatePropagation();   /* phím mũi tên không đổi slide khi đang xem hình */
  }, true);
  var lan = 0, vong = setInterval(function () { chuan(); if (++lan > 30 && !D.querySelector('[data-phongto]')) clearInterval(vong); }, 1000);   /* trang không có hình phóng được → thôi dò sau 30 giây */
  chuan();
})(document, window);

/* ── khoi_nhanextra.js ── */
/* ==VA-NHANEXTRA-23-12== điện thoại: nhãn «EXTRA · luyện thêm» (.zflag neo góc phải) đè lên dòng nhãn của slide (trang A1, đo 412×860) → đứng thành một dòng riêng phía trên; màn rộng giữ nguyên.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_nhanextra.js → site/khoi-chung-tq.js (va_tratu_that.py) */
(function () {
  if (window.__nhanExtra) return; window.__nhanExtra = 1;
  function css() {
    if (document.getElementById('VA-NHANEXTRA-css')) return;
    var c = document.createElement('style'); c.id = 'VA-NHANEXTRA-css';
    c.textContent = '@media (max-width:820px){ #page section.slide > .zflag{ position:static !important; display:inline-flex; align-self:flex-start; margin:0 0 .5rem 0; } }';
    (document.head || document.documentElement).appendChild(c);
  }
  css(); var lan = 0, vong = setInterval(function () { css(); if (++lan > 24) clearInterval(vong); }, 500);   /* trang tự bung bản nén thay cả <head> sau khi file này chạy → gắn lại trong 12 giây đầu */
})();

/* ── khoi_extranha.js ── */
/* ==VA-EXTRANHA-24-12== trang em, slide «Bài tập về nhà»: nút ⭐ Extra mở đúng slide Extra, không mở game Round 1.
   Đo 24/12 (bam_btvn.mjs, bấm thật từng nút, 68 trang A2): mở ở nhà (?nha=1) thì 59 trong 64 bài có nút ấy mở «🎧 Dictation · Round 1» hoặc «🔎 Word Hunt · Round 1», vì trên lớp
   hai slide ấy được đưa lên trước Wrap-up (VA-DICTVITRI-28-11), còn ở nhà chúng vẫn nằm ngay sau bài nhà, mà nút thì mở «slide đầu tiên sau bài nhà». Thầy 22/12: «Round 1 khỏi cần đưa vào bài tập về nhà». Game có nút riêng (vòng 2).
   Luật: ① nút ghi tên riêng («Vocabulary review», «Order the events»…) → slide trùng tên nhất ② còn lại → slide đầu tiên sau bài nhà mà không phải game, không phải bài nói.
   Bắt ở window, pha capture, nên chạy trước khối cũ trong trang (VA-BTVNMOI). Không tìm ra slide nào thì để khối cũ lo như trước. */
(function (W, D) {
  if (W.__extraNha) return; W.__extraNha = 1;
  var GAME = /Dictation\s*·\s*Round|Word Hunt\s*·\s*Round|Bài nói về nhà|Xong rồi/;
  function nhan(s) { return s.getAttribute('data-label') || ''; }
  var YEU = /^(the|and|for|you|did|are|was|what|listen|read|again|review|chapter|more|part)$/;   /* chữ có ở nhiều slide, không đủ để nhận ra slide nào */
  function chu(t) { return String(t || '').toLowerCase().split(/[^a-z0-9’'-]+/).filter(function (w) { return w.length > 2 && !YEU.test(w); }); }
  function dich(a) {
    var s = [].slice.call(D.querySelectorAll('#page section.slide')), k = -1, i, ten = a.textContent || '', dau = -1, tot = -1, cao = 0;
    for (i = 0; i < s.length; i++) if (/Bài tập về nhà/.test(nhan(s[i]))) k = i;
    if (k < 0) return -1;
    var tu = /extra/i.test(ten) ? [] : chu(ten.split('+')[0]);   /* «The nine rules + What did you learn» → mở phần đầu */
    for (i = k + 1; i < s.length; i++) {
      if (GAME.test(nhan(s[i]))) continue;
      if (dau < 0) dau = i;
      var co = chu(nhan(s[i])), n = tu.filter(function (w) { return co.indexOf(w) >= 0; }).length;
      if (n > cao) { cao = n; tot = i; }
    }
    return tot >= 0 ? tot : dau;
  }
  W.__extraNhaDich = dich;
  W.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a.btvnNut[data-btvn="extra"]');
    if (!a) return;
    var i = dich(a); if (i < 0) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    var h = '#' + (i + 1);
    if (W.location.hash === h) { try { W.location.hash = '#0'; } catch (e) {} }
    W.location.hash = h;
  }, true);
})(window, document);

/* ── khoi_laisai.js ── */
/* ==VA-LAISAI-24-12== trang em, slide «Bài tập về nhà»: nút «🔁 Làm lại các câu em làm sai» đưa ra ĐÚNG câu em làm sai, thêm câu của BUỔI HỌC em chưa làm.
   Đo 24/12 (lamlai.mjs: làm bài trên lớp, về nhà bấm nút, máy chủ giả): sai 3 trong 12 câu mà nút bắt làm lại 17 tới 18 câu. Từ 25/08 nút gom cả câu CHƯA LÀM (VA-LUYENCHUA-25-08, thầy chốt);
   về sau có thêm phần Extra và game, máy cũng tính là «chưa làm», trong khi hai phần ấy đã có nút riêng ngay trên slide này. Khối này bớt đúng phần ấy ra; câu Extra em ĐÃ làm mà sai thì vẫn gom.
   Ngược lại, câu không nằm trong khung .qitem / .crow (Đúng/Sai ở slide kỹ năng mềm, «Think visually», vài dòng bấm từ) khối cũ không thấy: em sai mà máy không nhắc. Khối này thêm vào.
   Cách làm: khối cũ chạy trước (kể cả hai cổng: bài lớp chưa học, phần nghe chưa nộp đủ), khối này đọc danh sách vừa dựng rồi sửa. Đúng sai hỏi __chamNhom của trang, không chép luật chấm.
   Nút «Luyện tiếp N câu còn sai» ở phiếu cuối lượt luyện dựng lại danh sách y vậy, nên sửa y vậy. */
(function (W, D) {
  if (W.__laiSai) return; W.__laiSai = 1;
  var KHUNG = '.qitem, .crow', O = '.blank[data-w]';
  function S() { return [].slice.call(D.querySelectorAll('#page section.slide')); }
  function nha(s) { for (var i = s.length - 1; i >= 0; i--) if (/Bài tập về nhà/.test(s[i].getAttribute('data-label') || '')) return i; return -1; }
  function game(c) { return c.classList.contains('dictSlide'); }
  function vuaDung() {                                              /* danh sách khối cũ VỪA dựng; nó dựng ra rỗng thì sổ trên máy còn danh sách cũ, đừng dùng */
    if (!W.__dangLuyenLai() || !(W.__luyenConLai && W.__luyenConLai() > 0)) return [];
    try { return JSON.parse(W.localStorage.getItem('luyen:tq:' + (D.body.getAttribute('data-lesson') || ''))).ds || []; } catch (e) { return []; }
  }
  function nhom(c, q) { return [].filter.call(c.querySelectorAll('.qopt[data-q]'), function (o) { return o.getAttribute('data-q') === q; }); }
  function khung(c, m) {
    var o = m.q && nhom(c, m.q)[0]; if (o) return o.closest(KHUNG) || o.parentElement;
    return [].filter.call(c.querySelectorAll(KHUNG), function (x) { return !(x.parentElement && x.parentElement.closest(KHUNG)); })[m.k];
  }
  function daLam(h) {
    if (!h) return false; if (h.querySelector('.qopt.sel, .tfbtn.sel')) return true;
    return [].some.call(h.querySelectorAll('input, select, ' + O), function (x) { return /[^_\s]/.test(x.matches(O) ? x.textContent : x.value || ''); });
  }
  function sot(c, si, truocNha) {                                   /* câu chọn ngoài khung: khối cũ không thấy */
    var ra = [], da = {}; if (game(c) || typeof W.__chamNhom !== 'function') return ra;
    [].forEach.call(c.querySelectorAll('.qopt[data-q]'), function (o) {
      var q = o.getAttribute('data-q'); if (da[q] || o.closest(KHUNG)) return; da[q] = 1;
      var g = nhom(c, q); if (!g.some(function (x) { return x.hasAttribute('data-ok'); })) return;
      var r = W.__chamNhom(g); if (r === 'sai' || (r === 'chua' && truocNha)) ra.push({ si: si, k: 0, q: q });
    });
    return ra;
  }
  function dongO(s) {                                               /* ô bấm từ đứng một mình trong dòng, ngoài khung: dòng ấy nhận lớp qitem (giữ nguyên lề) để khối cũ thấy */
    s.forEach(function (c) {
      if (!game(c)) [].forEach.call(c.querySelectorAll(O), function (x) {
        var h = x.parentElement; if (x.closest(KHUNG) || h.querySelectorAll(O).length !== 1) return;
        var g = W.getComputedStyle(h); ['margin-top', 'margin-bottom', 'padding-left', 'padding-right'].map(function (p) { return [p, g.getPropertyValue(p)]; }).forEach(function (v) { h.style.setProperty(v[0], v[1], 'important'); });
        h.classList.add('qitem');
      });
    });
  }
  function sua() {
    var s = S(), k = nha(s), cu = vuaDung(), con = []; if (k < 0) return -1;
    s.forEach(function (c, si) {
      cu.forEach(function (m) { if (m.si === si && ((si < k && !game(c)) || daLam(khung(c, m)))) con.push(m); });
      con.push.apply(con, sot(c, si, si < k));
    });
    if (con.length) {
      var v = W.__doc2 && W.__doc2.nav; if (v && v.hien && !s[k].classList.contains('on')) v.hien(k);   /* khối cũ vừa đưa em tới câu đầu; đứng ở slide nghe chưa nộp thì cổng nghe chặn lượt mở thứ hai, nên về slide bài nhà trước */
      W.__moLuyenLai(con, 'sai');
    } else if (W.__dangLuyenLai()) W.__thoatLuyenLai();
    return con.length;
  }
  W.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest('a.btvnNut[data-btvn="lai"], [data-luyen-ket="tiep"]');
    if (!t || typeof W.__moLuyenLai !== 'function' || typeof W.__dangLuyenLai !== 'function' || typeof W.__thoatLuyenLai !== 'function') return;
    var cong = W.__ngheCa2; if (!t.matches('a') && cong && cong.moHet && !cong.moHet()) return;   /* phần nghe chưa nộp đủ mà đang luyện dở: để nguyên như cũ */
    dongO(S());
    setTimeout(function () {
      var s = S(), k = nha(s), b = k >= 0 && s[k].querySelector('.btvnBao');
      if (!W.__dangLuyenLai() && !(b && /Chưa có câu sai/.test(b.textContent))) return;     /* cổng cũ đã chặn và đã nói lý do */
      if (sua() !== 0) return;
      W.location.hash = '#' + (k + 1);
      if (b) b.textContent = '🎉 Câu của buổi học em đúng hết rồi. Làm tiếp các việc bên dưới nhé.';
    }, 0);
  }, true);
})(window, document);

/* ── khoi_extraso.js ── */
/* ==VA-EXTRASO-25-12== trang em, slide «Bài tập về nhà»: dòng «⭐ Làm phần Extra» ghi thêm số câu, vd «⭐ Làm phần Extra · câu 18–22» (Duet 25/12, mục C7).
   Vì sao: em lật tay tới slide ấy thì trên slide không có chữ «Extra», không biết mình tới đúng chỗ chưa. RW Ch1 L3 đã ghi số câu kiểu này.
   Số câu đọc từ chính các slide sau bài nhà (bỏ Dictation, Word Hunt, bài nói), nên đánh số lại bài thì dòng này tự đúng. Dòng nào đã ghi tên hay số riêng thì để yên. */
(function (W, D) {
  if (W.__extraSo) return; W.__extraSo = 1;
  var GAME = /Dictation\s*·\s*Round|Word Hunt\s*·\s*Round|Bài nói về nhà|Xong rồi/;
  function nhan(s) { return s.getAttribute('data-label') || ''; }
  function so() {
    var S = [].slice.call(D.querySelectorAll('#page section.slide')), k = -1, i, n = [];
    for (i = 0; i < S.length; i++) if (/Bài tập về nhà/.test(nhan(S[i]))) k = i;
    if (k < 0) return '';
    for (i = k + 1; i < S.length; i++) if (!GAME.test(nhan(S[i]))) [].forEach.call(S[i].querySelectorAll('.qno'), function (q) { var x = parseInt(q.textContent, 10); if (x && n.indexOf(x) < 0) n.push(x); });
    n.sort(function (a, b) { return a - b; });
    if (!n.length) return '';
    var ra = [], a = n[0], b = n[0];
    for (i = 1; i <= n.length; i++) { if (n[i] === b + 1) { b = n[i]; continue; } ra.push(a === b ? '' + a : a + '–' + b); a = b = n[i]; }
    return 'câu ' + ra.join(', ');
  }
  W.__extraSoCau = so;
  function ghi() {
    [].forEach.call(D.querySelectorAll('#page a.btvnNut[data-btvn="extra"]'), function (a) {
      if (a.__so || !/⭐\s*Làm phần Extra\s*$/.test(a.textContent || '')) return;
      var x = so(); if (!x) return; a.__so = 1; a.appendChild(D.createTextNode(' · ' + x));
    });
  }
  ghi(); setInterval(ghi, 1500);
})(window, document);

/* ── khoi_nutnha.js ── */
/* ==VA-NUTNHA-23-12== ô «✍️ Bài về nhà · viết đoạn văn» trên điện thoại: nút 📤 Nộp bài về nhà cao 27 px → 44 px (đủ một ngón tay), dòng đếm chữ và dòng báo «Đã nộp» → 15 px, chữ em gõ → 16 px (dưới 16 px thì iPhone tự phóng màn khi chạm vào ô) và cùng kiểu chữ của trang. Thầy duyệt 23/12 21:0x. Máy tính giữ nguyên cỡ, chỉ đổi kiểu chữ trong ô.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_nutnha.js → site/khoi-chung-tq.js (va_tratu_that.py). Trang có data-lay-doan (B1 RW Ch1 L2) tự đặt cỡ chữ gõ riêng. */
(function () {
  if (window.__nutNha) return; window.__nutNha = 1;
  function css() {
    if (document.getElementById('VA-NUTNHA-css')) return;
    var c = document.createElement('style'); c.id = 'VA-NUTNHA-css';
    c.textContent = 'html body #page .vnNha textarea{ font-family:inherit !important; }'
      + '@media (max-width:820px), (max-height:500px){'
      + ' html body #page .vnNha .vnNut{ min-height:44px; font-size:17px; padding:7px 20px; }'
      + ' html body #page .vnNha .vnDem{ font-size:15px !important; margin:4px 0 8px; }'
      + ' html body #page .vnNha .vnBao{ font-size:15px; }'
      + ' html body #page section:not([data-lay-doan]) .vnNha textarea{ font-size:16px !important; }'
      + '}';
    (document.head || document.documentElement).appendChild(c);
  }
  css(); var lan = 0, vong = setInterval(function () { css(); if (++lan > 24) clearInterval(vong); }, 500);   /* trang tự bung bản nén thay cả <head> sau khi file này chạy → gắn lại trong 12 giây đầu */
})();

/* ── khoi_nhanghe.js ── */
/* ==VA-NHANGHE-23-12== học Ở NHÀ (?nha=1), slide có thanh nghe: ba lớp ở đỉnh trang chồng nhau (đo 23/12, điện thoại 412 px, A1 · A2 · B1):
   dải «🏠 Ở nhà · 📊 Tiến bộ» (#daiONha, fixed, z 99999, cao 42–51 px) phủ hàng thanh kéo của thanh nghe (#abar, fixed, top 0) — em không kéo tua được;
   thanh nghe lại phủ dòng đầu của slide («Audio · Question 1», nhãn «Listening skill») vì khối VA-DAIGON đặt thẳng padding-top lên #page, luật body.coBar không chừa nổi.
   Thầy duyệt 23/12 (VIEC #320 b). Nay: ở đỉnh trang thanh nghe đứng ngay dưới dải, #page chừa đủ tới đáy thanh; em kéo xuống thì dải trôi đi, chỉ còn thanh nghe dính đỉnh như trên lớp.
   top của #abar và padding-top của #page đã có ba khối khác ghi theo nhịp, nên khối này KHÔNG tranh: chỉ cộng margin-top cho #abar và border-top trong suốt cho #page.
   Chỗ chừa chỉ đo lúc ở đỉnh trang; em đang kéo thì giữ số cũ để chữ không nhảy. Tên em đã nằm trong thanh nghe (bản sao chip, VA-CHIPBAR) thì dải thôi lặp tên. Trên lớp và slide không có thanh nghe: không đụng gì. */
(function (W, D) {
  if (W.__nhaNghe) return;
  var slide = null;
  function css() {
    if (D.getElementById('VA-NHANGHE-css')) return;
    var st = D.createElement('style'); st.id = 'VA-NHANGHE-css';
    st.textContent = 'html.nhaNghe body #abar{ margin-top:calc(var(--nnDai, 0px) - var(--nnTroi, 0px)) !important; }'
      + 'html.nhaNghe body #daiONha{ transform:translateY(calc(0px - var(--nnTroi, 0px))) !important; }'
      + 'html.nhaNghe body #page{ border-top:var(--nnChua, 0px) solid transparent !important; }'
      + 'html.nhaNghe body:has(#abar #nutVaoLop2) #tenONha{ display:none !important; }';
    (D.head || D.documentElement).appendChild(st);
  }
  function bien(k, n) { var g = D.documentElement; if (g.style.getPropertyValue(k) !== n + 'px') g.style.setProperty(k, n + 'px'); }
  function keo() { return Math.max(0, W.pageYOffset || 0, D.body ? D.body.scrollTop : 0); }
  function nhip() {
    var g = D.documentElement, pg = D.getElementById('page'), ab = D.getElementById('abar'), dai = D.getElementById('daiONha');
    if (!g || !pg || !ab) return;
    if (!W.__oNha || !dai || ab.classList.contains('tat') || W.getComputedStyle(ab).display === 'none') { if (g.classList.contains('nhaNghe')) g.classList.remove('nhaNghe'); slide = null; return; }
    css(); if (!g.classList.contains('nhaNghe')) g.classList.add('nhaNghe');
    var s = D.querySelector('#page section.slide.on'), y = keo(), dinhBar = parseFloat(ab.style.top) || 0, them = Math.max(0, dai.offsetHeight - dinhBar);
    bien('--nnDai', them); bien('--nnTroi', Math.min(them, Math.round(y)));
    if (s === slide && y > 4) return;
    slide = s;
    var dinh = pg.getBoundingClientRect().top + y, dem = parseFloat(W.getComputedStyle(pg).paddingTop) || 0;
    bien('--nnChua', Math.max(0, Math.round(dinhBar + them + ab.offsetHeight + 8 - dinh - dem)));
  }
  function thu() { try { nhip(); } catch (e) {} }
  W.__nhaNghe = { nhip: nhip };
  setInterval(thu, 500); W.addEventListener('resize', thu);
  W.addEventListener('scroll', function () { var g = D.documentElement; if (g && g.classList.contains('nhaNghe')) bien('--nnTroi', Math.min(parseFloat(g.style.getPropertyValue('--nnDai')) || 0, Math.round(keo()))); }, { passive: true, capture: true });
  /* đổi slide / thanh nghe hiện-ẩn: làm ngay trong cùng khung hình (sau VA-VUANGAY, cùng cách quan sát document) để không thấy nhảy */
  try { new MutationObserver(function (ds) { for (var i = 0; i < ds.length; i++) { var e = ds[i].target; if (e.id === 'abar' || (e.classList && e.classList.contains('slide'))) { thu(); return; } } }).observe(D, { subtree: true, attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  if (D.readyState !== 'loading') thu(); else D.addEventListener('DOMContentLoaded', thu);
})(window, document);

/* ── khoi_venha.js ── */
/* ==VA-VENHA-24-12== Trang em mở bằng LINK LỚP (không ?nha=1): Dictation · Word Hunt đứng SAU slide «Bài tập về nhà» là việc ở nhà, nhưng hai trò chỉ tự chơi khi ở nhà →
   Dictation dặn «Bấm ▶ ×2» mà không có nút, Word Hunt đứng mãi ở «Chờ thầy bắt đầu». Em học xong mở lại đúng trang trên lớp là kẹt (phiên B2 gặp 23/12, báo cáo NOP THU + DIEN THOAI - B2; đo lại ở A2 LS Ch4 L1, RW Ch1 L1).
   Thêm một ô kèm nút «Mở bản ở nhà»: cùng trang, cùng slide, thêm ?nha=1. Vòng chơi TRÊN LỚP (đứng trước slide Bài tập về nhà) không đụng; thầy cho chơi tại lớp (dictMot / dictXong) thì ô tự ẩn.
   A1 · A2 · B1. B2 có khối riêng (VENHA_JS trong dung_b2_chung.py, .veNhaO) nên bỏ qua. Nguồn: khoi_venha.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function(){
  var W = window, D = document; if (W.__veNhaTQ) return; W.__veNhaTQ = 1;
  var nha = false; try { nha = W.__oNha === true || new URLSearchParams(location.search).get('nha') === '1'; } catch (e) {}
  if (nha || !/^hoc-(a1|a2|b1)-/.test((location.pathname.split('/').pop() || '')) && !W.__veNhaThu) return;
  var CSS = '.vnO{ margin:14px 0; padding:14px 16px; border:2px dashed #f8c95c; border-radius:14px; background:rgba(248,201,92,.12); color:#fde9b4; font-size:18px; line-height:1.45; font-weight:700; text-align:left; }'
    + '.vnO button{ display:block; width:100%; margin-top:10px; min-height:50px; padding:8px 18px; border:0; border-radius:999px; background:#f8c95c; color:#10243c; font:inherit; font-size:18px; font-weight:800; cursor:pointer; }'
    + 'section.slide.dictMot .vnO, section.slide.dictXong .vnO{ display:none !important; }'
    + 'html body #page section.slide.vnCo:not(.dictMot):not(.dictXong) .whCho{ display:none !important; }';
  function gan(){
    var S = [].slice.call(D.querySelectorAll('#page section.slide')); if (!S.length) return;
    if (!D.getElementById('vnCss')) { var st = D.createElement('style'); st.id = 'vnCss'; st.textContent = CSS; (D.head || D.documentElement).appendChild(st); }
    var moc = -1; S.forEach(function(s, i){ if (moc < 0 && /Bài tập về nhà/.test(s.getAttribute('data-label') || '')) moc = i; }); if (moc < 0) return;
    S.forEach(function(s, i){
      if (i <= moc || !s.classList.contains('dictSlide') || s.querySelector('.vnO,.veNhaO')) return;
      var cho = s.querySelector('.whCho,.dictRow'); if (!cho) return; while (cho.parentNode !== s && cho.parentNode.querySelectorAll('.dictRow,.whCho').length > 1 && !cho.previousElementSibling) cho = cho.parentNode;
      var o = D.createElement('div'), b = D.createElement('button'); o.className = 'vnO'; b.type = 'button';
      o.textContent = '🏠 Phần này em làm ở nhà. Bấm nút dưới để mở bản ở nhà, vào là làm được ngay.'; b.textContent = '🏠 Mở bản ở nhà';
      b.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
      b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); var u = new URL(location.href); u.searchParams.set('nha', '1'); u.hash = '#' + (i + 1); location.href = u.toString(); });
      o.appendChild(b); cho.parentNode.insertBefore(o, cho); s.classList.add('vnCo');
    });
  }
  gan(); D.addEventListener('DOMContentLoaded', gan); W.addEventListener('load', gan); var lan = 0, t = setInterval(function(){ gan(); if (++lan > 12) clearInterval(t); }, 700);   /* bundler dựng cây muộn */
})();

/* ── khoi_nhacsotu.js ── */
/* ==VA-NHACSOTU-24-12== em gõ QUÁ SỐ TỪ đề cho → dòng «⚠ ONE WORD ONLY» in sẵn cạnh ô hiện ra. Chỉ nhắc: không chặn, không đổi cách chấm, không nói đúng sai.
   Dòng ấy và luật CSS có sẵn từ đầu ở trang em, mã bật nó thì chỉ deck thầy có (việc 16, T1). Đủ mọi trang có ô .gap[data-max] + .gapwarn.
   Số viết bằng chữ («three hundred», «twenty-six») và số có dấu cách («10 000») tính là MỘT. Thầy duyệt sáng 24/12 (#338 a). Nguồn: khoi_nhacsotu.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function () {
  if (window.__nhacSoTu) return; window.__nhacSoTu = 1;
  var SO = /^(?:\d[\d.,]*|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty(?:-(?:one|two|three|four|five|six|seven|eight|nine))?|hundred|thousand|million|billion)$/i;
  function dem(s) {
    var t = String(s || '').replace(/[.,!?;:]+(?=\s|$)/g, '').trim(), ds = t ? t.split(/\s+/) : [], n = 0, truocSo = false;
    ds.forEach(function (w, i) { var so = SO.test(w), noi = truocSo && /^and$/i.test(w) && SO.test(ds[i + 1] || ''); if (!(truocSo && (so || noi))) n++; truocSo = so || noi; });
    return n;
  }
  function dong(g) { var e = g.nextElementSibling; if (e && e.classList.contains('gapkey')) e = e.nextElementSibling; return e && e.classList.contains('gapwarn') ? e : null; }
  document.addEventListener('input', function (ev) {
    var g = ev.target; if (!g || !g.classList || !g.classList.contains('gap')) return;
    var toi = parseInt(g.getAttribute('data-max') || '0', 10), e = toi && dong(g); if (!e) return;
    var qua = dem(g.value) > toi; g.classList.toggle('toolong', qua); e.style.display = qua ? 'inline' : '';
  }, true);
  window.__nhacSoTuDem = dem;
})();

/* ── khoi_osoat.js ── */
/* ==VA-OSOAT-24-12== trang em trên ĐIỆN THOẠI: các ô tự soát «☐ … ☐ … ☐ …» viết nối nhau một hàng → mỗi ô MỘT dòng, chữ xuống dòng thụt vào sau ô.
   Trước: ô ☐ rơi cuối dòng, chữ của nó nằm dòng dưới (44 trang: 40 A1, 4 A2; đo 24/12). Chỉ gói thẻ span, không đổi chữ. Máy tính, xoay ngang, deck: y như cũ. Khối nào đã xuống dòng bằng <br> thì thôi.
   Kèm: dòng bấm «👀 Open after you try» cao 20–23 px (luật chung [style*="height:"] của trang em làm mất min-height:48px viết trong thẻ) → 44 px, vừa ngón tay.
   (d) Nút 💡 «Vì sao?» ở nhà (A1, B1) và nút «💡 Gợi ý» cao 22 px: nới VÙNG CHẠM bằng lớp ::after trong suốt (chạm được 32–33 px), nhìn y như cũ (phiên B1 đo 24/12). 💡 của A2 đã có vùng chạm 45 px sẵn, không đụng. Phía trên chỉ nới 2–4 px vì ô chọn nằm sát.
   Thầy duyệt sáng 24/12 (#338 b, c). Nguồn: khoi_osoat.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function () {
  if (window.__oSoat) return; window.__oSoat = 1;
  var O = '☐', d = document;
  function mot(e) {
    var h = e.innerHTML, ds = h.split(O); if (ds.length < 3) return;
    if ([].some.call(e.querySelectorAll('*'), function (x) { return !/^(B|I|EM|STRONG|BR|U|SMALL)$/.test(x.tagName); })) return;       /* có nút, ô gõ, thẻ lạ → để yên */
    if (ds.slice(1, -1).every(function (p) { return /<br[^>]*>\s*$/i.test(p); })) return;                                              /* đã mỗi ô một dòng sẵn */
    var ra = ds[0], n = 0, hong = false;
    ds.slice(1).forEach(function (p) {
      var m = /<br\b|🔇|✏️|👂/.exec(p), a = m ? p.slice(0, m.index) : p, sau = m ? p.slice(m.index) : '';
      if ((a.match(/<(b|i|em|strong|u|small)\b/gi) || []).length !== (a.match(/<\/(b|i|em|strong|u|small)>/gi) || []).length) hong = true;
      ra += '<span class="oSoat">' + O + a.replace(/(?:&nbsp;|\s)+$/, '') + '</span>' + (m && /^<br/i.test(sau) ? sau.replace(/^<br[^>]*>/i, '<br class="oSoatBr">') : ' ' + sau); n++;   /* máy tính vẫn xuống dòng ở đúng chỗ cũ */
    });
    if (!hong && n > 1) { e.innerHTML = ra; e.setAttribute('data-osoat', n); }
  }
  var CSS = '@media (max-width:700px) and (orientation:portrait){.oSoat{display:block;padding-left:1.45em;text-indent:-1.45em;margin:.12em 0}.oSoatBr{display:none}}'
    + '@media (max-width:950px){#page#page section.slide details.tuMo>summary{min-height:44px !important}'
    + '#page button[data-visao-a1],#page button.goiYNut{position:relative}'
    + '#page button[data-visao-a1]::after,#page button.goiYNut::after{content:"";position:absolute;left:-4px;right:-4px;top:-2px;bottom:-11px;border-radius:12px}'
    + '#page button.goiYNut::after{top:-4px;bottom:-8px}}';
  function chay() {
    var S = d.querySelectorAll('#page section.slide'); if (!S.length) return;
    if (!d.getElementById('cssOSoat')) { var s = d.createElement('style'); s.id = 'cssOSoat'; s.textContent = CSS; (d.head || d.documentElement).appendChild(s); }
    [].forEach.call(d.querySelectorAll('#page section.slide .sub, #page section.slide .spRow, #page section.slide .step'), function (e) { if (!e.hasAttribute('data-osoat') && e.textContent.indexOf(O) >= 0) mot(e); });
  }
  chay(); d.addEventListener('DOMContentLoaded', chay); window.addEventListener('load', chay);
  var lan = 0, t = setInterval(function () { chay(); if (++lan > 12) clearInterval(t); }, 700);   /* bundler dựng cây muộn, thay cả <head> */
})();

/* ── khoi_giaodienem.js ── */
/* ==VA-GIAODIENEM-24-12== trang em, các chỗ nhỏ gặp ở nhiều khoá (soi deck 24/12, VIEC #361 ②, #367 ②, #371 K3 K8, GIA mục G3 thầy duyệt 11:49):
   ① hai lựa chọn A | B nằm cùng hàng dính sát nhau · ② khung vàng của câu đang làm đè dòng «Questions 4–5 · Choose A, B or C»
   ③ GIA slide 5 trên điện thoại: bày sẵn bảng, bỏ nút ➜ và chỗ trống sau nó · ④ nút 💡 Gợi ý cao 23 px, chữ game Nối từ 11 px
   ⑤ «🔑 checks your answers», «🔑 chấm điểm»: máy em không có nút 🔑 → bấm 📤 · ⑥ bài về nhà: dòng «🎧 Dictation Round 2», «Use what you heard» chỉ là chữ (27 bài A2) → bấm là tới slide ấy.
   ==VA-GIAODIENEM2-24-12== (13:4x) ⑦ nút nghe CÓ CHỮ (🔊 Model · ▶ Situation …) mất chữ sau lần bấm đầu vì mã chung đặt lại thành «▶» (#379: A1 32 nút, A2 36, B1 278) → nhớ chữ gốc, trả lại
   ⑧ khung vàng đè ô dặn «Choose the correct letter» (.qrule + .qitem), mọi bề ngang · ⑨ điện thoại: ảnh đầu khung đọc cao hơn 130 px thì nép phải, chữ bắt đầu ngay dòng đầu (#371 K4)
   ⑩ điện thoại: bảng ngữ pháp ba cột đổ thành một cột, ba ô tiêu đề thành ba thanh chồng → bỏ ba thanh, mỗi hàng cách nhau một vạch (A2 LS Ch5, Ch7 L4) · ⑪ máy tính: thẻ «EXTRA · luyện thêm» đè tiêu đề → đứng riêng một dòng
   ⑫ các câu «rồi 🔑», «🔑 hiện đáp án», «Press 🔑 to see the correction» → 📤 · ⑬ nút «🃏 Học từ vựng bài mới» luôn tới đúng slide từ vựng dù bài kế thêm bớt slide · ④ chữ nhãn Nối từ 11 → 13 px
   ⑭ (L1, thầy duyệt 24/12) ở nhà: đáp án mẫu của câu không chấm hiện sau khi em nộp câu chấm của đúng slide ấy. ==VA-GIAODIENEM3-24-12== ⑮ điện thoại: nút True / False / Not Given vừa chữ (A2 RW Ch5–Ch8 L3 lòi 4–5 px) · ⑯ viên chữ từ ba dòng thôi thành hình bầu dục · ⑰ bài về nhà: «🗣 Nói…», «📖 Đọc lại…» bấm là tới slide
   Nguồn: khoi_giaodienem.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function(){
  var W = window, D = document; if (W.__gdEm) return; W.__gdEm = 1;
  var CSS = 'html body.student #page section.slide .qopt:not(.inline){ margin-right:8px !important; }'
    + '@media (max-width:420px){html body.student #page section[data-label="✍ Use what you heard"] .uwBuoc{font-size:.68em!important;gap:.24em!important}html body.student #page section[data-label="✍ Use what you heard"] .uwBuoc span{padding:.25em .5em!important}}'   /* VA-UW360-24-12 */
    + 'html body.student #page section.slide .qrule + .qitem, html body.student #page section.slide .qrule + .qvi-vi + .qitem, html body.student #page section.slide .qhead + .qvi-vi + .qitem{ margin-top:12px !important; }'   /* slide nghe có dòng Việt ẩn (.qvi-vi) chen giữa nên «+» không bắt được (A2 LS Ch4 L3 slide 10, 11) */
    + '@media (min-width:701px){ html body.student #page section.slide:not(.rws) > .zflag.extra{ position:static !important; width:max-content; margin:0 0 8px !important; } }'
    + 'html body #page .btvnNut[data-gd-toi]{ cursor:pointer; position:relative; } html body #page .btvnNut[data-gd-toi]::after{ content:"→"; position:absolute; right:.9rem; top:50%; transform:translateY(-50%); opacity:.7; }'
    + '@media (min-width:761px){html body.student #page section.slide [data-gd3][style]{grid-template-columns:auto 1fr 1.6fr!important}}'   /* VA-BANGRONG-24-12 */
    + 'html body.student #page section.slide .qopt.inline{ border-radius:24px !important; }'   /* VA-BOGOCLC-24-12 */
    + '@media (max-width:760px){'
    + 'html body.student #page section.slide .qhead + .qitem{ margin-top:12px !important; }'
    + 'html body.student #page section.slide .tfwrap > .qopt{ margin-right:0 !important; padding-left:9px !important; padding-right:9px !important; min-width:min-content !important; }'
    + 'html body.student #page section.slide .pill{ border-radius:18px !important; }'
    + 'html body.student #page section.slide .kick .kickChu{ font-size:13px !important; } html body.student #page #ntSlide .ntBao, html body.student #page #ntSlide .ntTuGui{ font-size:13px !important; }'
    + 'html body.student #page section.slide.rws .rtext > .gdHinhNep{ float:right; display:block !important; width:34% !important; max-width:150px !important; height:auto !important; margin:2px 0 8px 12px !important; }'
    + 'html body.student #page section.slide.rws .rtext > .gdHinhNep img, html body.student #page section.slide.rws .rtext > img.gdHinhNep{ width:100% !important; max-width:100% !important; height:auto !important; max-height:none !important; aspect-ratio:1/1; object-fit:cover; }'
    + 'html body.student #page section.slide.rws .rtext > .gdHinhNep + .rp{ display:block !important; }'   /* .rp là flow-root nên chữ không vòng xuống dưới ảnh, bên phải trống cả đoạn (thầy bắt 13:50 24/12) */
    + 'html body.student #page .gdTd{ display:none !important; } html body.student #page .gdHang{ border-top:4px solid #5fd3bc !important; }'
    + 'html body #page section.slide .pcTren > .pcMui{ display:none !important; }'
    + 'html body #page section.slide .pcTren > .pcMui + .pcBe3{ visibility:visible !important; width:100%; margin-top:.5rem; }'
    + 'html body #page section.slide .pcTren > .pcMui + .pcBe3[style*="auto auto"]:not([style*="auto auto auto"]){ grid-template-columns:1fr 1fr !important; }'
    + 'html body #page section.slide .pcTren > .pcMui + .pcBe3[style*="auto auto auto"], html body #page section.slide .pcTren > .pcMui + .pcBe3:not([style*="auto"]){ grid-template-columns:repeat(3,1fr) !important; }'
    + '}';
  function css(){ if (D.getElementById('gdEmCss') || !D.head) return; var s = D.createElement('style'); s.id = 'gdEmCss'; s.textContent = CSS; D.head.appendChild(s); }
  var NOP = function(m, tr){ tr = (tr || '').replace(/,?\s+rồi nộp\s*\.?\s*$/, '').replace(/(^|[.?!]\s*)Chọn$/, '$1Chọn đáp án');   /* ==VA-DUETV4-25-12== «Chọn rồi nộp. Xong bấm 📤 để nộp.» dặn nộp hai lần */
    return (tr && !/[.!?:…]\s*$/.test(tr) ? tr.replace(/\s+$/, '') + '.' : (tr || '').replace(/\s+$/, '')) + ' Xong bấm 📤 để nộp.'; };
  var MAU = [[/\s*🔑\s*checks your answers?\.?/, ' Then tap 📤 to submit.'], [/Press 🔑 to see/, 'Tap 📤 to see'], [/Tap 🔑 when/, 'Tap 📤 when'], [/the moment you tap 🔑/, 'the moment you tap 📤'], [/rồi thầy mới bấm 🔑/, 'rồi bấm 📤 để nộp'],
    [/^((?:[^🔑])*?)\s*(?:[→—–·]\s*)?(?:(?:rồi\s+)?bấm\s+)?🔑\s*(?:chấm điểm(?: cả slide)?|chấm|mới hiện đáp án|hiện đáp án|để xem đáp án)\s*\.?/u, NOP], [/^((?:[^🔑])*?),?\s+rồi (?:bấm )?🔑\s*\.?\s*$/u, NOP]];
  function chu(){
    [].forEach.call(D.querySelectorAll('#page section.slide'), function(s){ if (s.__gd) return; s.__gd = 1; if ((s.textContent || '').indexOf('🔑') < 0) return;
      var w = D.createTreeWalker(s, 4), t, L = []; while ((t = w.nextNode())) if (t.nodeValue.indexOf('🔑') >= 0 && !/^(SCRIPT|STYLE)$/.test(t.parentNode.tagName) && !(t.parentNode.closest && t.parentNode.closest('button'))) L.push(t);
      L.forEach(function(t){ MAU.forEach(function(m){ if (m[0].test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(m[0], m[1]); }); }); });
  }
  function veSlide(){
    var S = [].slice.call(D.querySelectorAll('#page section.slide')), nh = function(re){ var r = S.filter(function(s){ return re.test(s.getAttribute('data-label') || ''); }); return r.length ? r[r.length - 1].getAttribute('data-label') : ''; },
      dau = function(re){ var r = S.filter(function(s){ return re.test(s.getAttribute('data-label') || ''); }); return r.length ? r[0].getAttribute('data-label') : ''; };
    [].forEach.call(D.querySelectorAll('#page section.slide[data-label*="Bài tập về nhà"] div.btvnNut.nvBat:not([data-toi-nhan])'), function(b){ var x = b.textContent || '',
      n = /Dictation/.test(x) ? nh(/^🎧 Dictation/) : /Word Hunt/.test(x) ? nh(/Word Hunt/) : /Use what you heard/.test(x) ? nh(/Use what you heard/)
        : /🗣/u.test(x) ? (nh(/Use what you heard/) || nh(/Speak(?:ing)? 3\/3/) || nh(/Your ideas/)) : /📖\s*Đọc lại/u.test(x) ? dau(/^📖 (?:Read|Chapter review)/u) : ''; if (!n) return;
      b.setAttribute('data-toi-nhan', n); b.setAttribute('data-gd-toi', '1'); b.setAttribute('role', 'button'); b.tabIndex = 0; });
  }
  /* ⑦ chữ trên nút nghe: page đặt textContent = '▶' / '⏸' cho MỌI nút .aud mỗi lần phát hay dừng */
  function nutNghe(){
    [].forEach.call(D.querySelectorAll('#page .aud[data-file]'), function(b){ if (b.__gdChu) return; var x = (b.textContent || '').trim(), goc = b.innerHTML, chuTron = x.replace(/^[^A-Za-zÀ-ỹ0-9]+/, '');
      if (!chuTron || !W.MutationObserver) return; b.__gdChu = goc;
      new MutationObserver(function(){ var t = (b.textContent || '').replace(/\uFE0F/g, '').trim(); if (t === '▶') b.innerHTML = goc; else if (t === '⏸') b.textContent = '⏸ ' + chuTron; }).observe(b, { childList:true, characterData:true, subtree:true }); });
  }
  /* ⑨ ảnh đầu khung đọc trên điện thoại */
  function hinhDau(){
    if (W.innerWidth > 760) return; var s = D.querySelector('#page section.slide.rws.on'); if (!s || s.__gdHinh) return; var r = s.querySelector('.rtext'), e = r && r.firstElementChild; if (!e) return;
    var im = e.tagName === 'IMG' ? e : ((e.textContent || '').trim().length < 160 ? e.querySelector('img') : null); if (!im) { s.__gdHinh = 1; return; }
    if (!im.complete || !im.naturalHeight) return; s.__gdHinh = 1; if (im.closest('[data-phong],[data-pt]') || e.querySelector('svg')) return; if (e.getBoundingClientRect().height > 130) e.classList.add('gdHinhNep');
  }
  /* ⑬ nút từ vựng bài kế: đi theo NHÃN slide, không theo số ghi cứng trong link */
  D.addEventListener('click', function(ev){ var a = ev.target && ev.target.closest && ev.target.closest('a[data-btvn="tu"]'); if (a && /\?nha=1/.test(a.href) && !/[?&]tv=1/.test(a.href)) a.href = a.href.replace('?nha=1', '?nha=1&tv=1'); }, true);
  function toiTu(){
    if (W.__gdTv || !/[?&]tv=1/.test(location.search)) return; var S = D.querySelectorAll('#page section.slide'); if (!S.length) return; W.__gdTv = 1;
    for (var i = 0; i < S.length; i++) if (/^Vocabulary preview/.test(S[i].getAttribute('data-label') || '')) { if (location.hash !== '#' + (i + 1)) location.hash = '#' + (i + 1); return; }
  }
  /* ⑩ bảng ngữ pháp «auto 1fr 1.6fr»: ô tiêu đề đậm 800, thân ba ô một hàng */
  function bang3(){ [].forEach.call(D.querySelectorAll('#page [style*="grid-template-columns:auto 1fr 1.6fr"]:not([data-gd3])'), function(g){ g.setAttribute('data-gd3', '1'); var C = [].slice.call(g.children), dau = C.filter(function(c){ return /font-weight:\s*800/.test(c.getAttribute('style') || ''); });
    if (!dau.length) return; dau.forEach(function(c){ c.classList.add('gdTd'); }); C.filter(function(c){ return dau.indexOf(c) < 0; }).forEach(function(c, i){ if (i % 3 === 0) c.classList.add('gdHang'); }); }); }
  /* ⑭ mục L1 thầy duyệt 24/12: câu KHÔNG chấm có đáp án mẫu (nút Reveal chỉ có trên deck) thì ở nhà em không bao giờ thấy → hiện sau khi em nộp câu chấm của ĐÚNG slide ấy */
  function mauNha(){
    if (!/[?&]nha=1/.test(location.search)) return; var b = String((D.body && D.body.getAttribute('data-lesson')) || '').trim().toUpperCase().replace(/-NHA$/, ''), ds = [];
    try { ds = (JSON.parse(localStorage.getItem('hs:danop:' + b) || '[]') || []).map(String); } catch (e) { return; }
    [].forEach.call(D.querySelectorAll('#page section.slide'), function(s){ if (!s.querySelector('.rev-btn')) return; var q = [].map.call(s.querySelectorAll('[data-qn]'), function(k){ return String(k.getAttribute('data-qn')); }); if (!q.length) return;
      var da = q.some(function(x){ return ds.indexOf(x) >= 0; });
      [].forEach.call(s.querySelectorAll('.rev:not(.utHelp)'), function(r){ if (r.closest('[data-qn],.qitem,.crow,.tfrow')) return; if (da !== r.classList.contains('gdMau')) { r.classList.toggle('gdMau', da); r.classList.toggle('on', da); } }); });
  }
  setInterval(function(){ hinhDau(); mauNha(); }, 1500);
  function lam(){ css(); veSlide(); nutNghe(); bang3(); hinhDau(); mauNha(); toiTu(); if (D.body && D.body.classList.contains('student')) chu(); }
  lam(); D.addEventListener('DOMContentLoaded', lam); W.addEventListener('load', lam); var n = 0, h = setInterval(function(){ lam(); if (++n > 12) clearInterval(h); }, 700);   /* bundler dựng cây muộn */
})();

/* ── khoi_dapnha.js ── */
/* ── khoi_dapnha.js ── */
/* ==VA-DAPNHA-24-12== Ở NHÀ, slide có câu hỏi mà KHÔNG có câu chấm: em mở được đáp án ngay dưới câu hỏi (gói 88, nối mục L1 thầy duyệt 24/12).
   Đo 23:35 24/12: nút mở đáp án (.rev-btn) luôn ẩn trên trang em. Trên lớp thì đúng, thầy mở trên deck; ở nhà thì em trả lời xong không bao giờ biết đúng hay sai: A2 15 slide, A1 18 slide.
   Slide CÓ câu chấm đã có mauNha() trong khoi_giaodienem.js (đáp án hiện sau khi nộp) → không đụng. Slide «Bài tập về nhà» vẫn ẩn: đoạn mẫu ở đó đúng là bài em phải viết.
   Trên lớp không đổi gì. Tắt: ?dapnha=0 */
(function(){
  var W = window, D = document; if (W.__dapNha || !/[?&]nha=1/.test(location.search) || /[?&]dapnha=0/.test(location.search)) return; W.__dapNha = 1;
  var CHU = '👀 Open after you try';
  /* cùng kiểu với «👀 Open after you try» đã có ở nhà trên 61 slide A1 (details.tuMo): chữ xanh, không phải viên xanh đặc, khỏi giục em mở sớm */
  var KIEU = 'background:transparent !important; color:var(--teal) !important; border:0 !important; box-shadow:none !important; border-radius:8px !important; padding:.2em 0 !important; margin:0 !important; font-size:1.9rem !important; font-weight:800 !important; line-height:1.3 !important; min-height:44px !important; text-align:left !important;';
  var CSS = 'html body.student #page section.slide[data-dapnha] .rev-btn, html.hsONha body.student #page section.slide .h6To .rev-btn{ display:block !important; ' + KIEU + ' }'
    + 'html body.student #page section.slide[data-dapnha] .crow .rev-btn{ display:inline-block !important; min-width:52px !important; text-align:center !important; margin-left:.4em !important; line-height:40px !important; padding:0 !important; vertical-align:middle; }'
    + 'html body.student #page section.slide[data-dapnha] .rev{ margin-top:0 !important; }';
  function css(){ if (D.getElementById('dapNhaCss') || !D.head) return; var s = D.createElement('style'); s.id = 'dapNhaCss'; s.textContent = CSS; D.head.appendChild(s); }
  function dapCua(b){ var v = b.nextElementSibling; if (v && v.classList.contains('rev')) return v; return b.parentElement ? b.parentElement.querySelector('.rev') : null; }
  function lam(){ css();
    [].forEach.call(D.querySelectorAll('#page section.slide'), function(s){
      var B = s.querySelectorAll('.rev-btn'); if (!B.length) return;
      var mo = !s.querySelector('[data-qn]') && !s.querySelector('.h6To') && !/Bài tập về nhà/.test(s.getAttribute('data-label') || '');
      if (mo) { if (!s.hasAttribute('data-dapnha')) s.setAttribute('data-dapnha', '1'); } else if (s.hasAttribute('data-dapnha')) s.removeAttribute('data-dapnha');
      if (mo || s.querySelector('.h6To')) [].forEach.call(B, function(b){ var x = (b.textContent || '').trim(); if (x === 'Reveal') b.textContent = CHU; else if (x === '🔑') { b.textContent = '👀'; b.setAttribute('role', 'button'); b.setAttribute('aria-label', 'Open after you try'); } }); }); }
  D.addEventListener('click', function(ev){ var b = ev.target && ev.target.closest && ev.target.closest('section.slide[data-dapnha] .rev-btn'); if (!b) return; var v = dapCua(b); if (v) v.classList.toggle('on'); });
  lam(); D.addEventListener('DOMContentLoaded', lam); W.addEventListener('load', lam); var n = 0, h = setInterval(function(){ lam(); if (++n > 12) clearInterval(h); }, 700);   /* bundler dựng cây muộn */
})();

/* ── khoi_soatbai.js ── */
/* ==VA-SOATBAI-24-12== D1 thầy duyệt 24/12 («tính cả các phiên»): slide «✍ Read – correct – rewrite» trên trang em có ô chép sẵn câu em vừa viết ở slide trước để sửa ngay tại đây.
   Trước: A1 RW Ch1–Ch8 L2 không có ô, em phải lùi lại một slide; A2 RW Ch5–Ch8 L2 có ô «My corrected sentences» nhưng để trống. A2 RW Ch1–Ch4 L2 («Read your … aloud») đã hiện sẵn câu của em nên để yên.
   Chép ĐÚNG LÚC em tới slide (không theo nhịp: chép sớm là lấy câu gõ dở). Em đã sửa thì không chép đè. Slide trước chỉ có MỘT ô thì sửa ở đây cũng cập nhật ô ấy, khỏi có hai bản khác nhau.
   Không chấm, không vào bài nộp (data-khong-giu, không class win: thêm ô .win là lệch thứ tự ô đã lưu trên máy em). Nguồn: khoi_soatbai.js → site/khoi-chung-tq.js (va_tratu_that.py) · kiểm: Khoa A2/6 - Bai Kiem Node/t_soatbai.js */
(function(){
  var W = window, D = document; if (W.__soatBai) return; W.__soatBai = 1;
  var NH = /^✍ Read – correct – rewrite/;
  function S(){ return [].slice.call(D.querySelectorAll('#page section.slide')); }
  function nh(s){ return s.getAttribute('data-label') || ''; }
  function nguon(L, i){ for (var j = i - 1; j >= 0 && j >= i - 3; j--) { var B = L[j].querySelectorAll('textarea.wbox'), T = [].filter.call(B.length ? B : L[j].querySelectorAll('textarea.win'), function(t){ return !t.readOnly; }); if (T.length) return T; }   /* có ô viết bài (.wbox) thì lấy ô ấy, bỏ các ô ghi ý */ return []; }
  function chu(T){ return T.length === 1 ? String(T[0].value || '') : T.map(function(t){ return String(t.value || '').trim(); }).filter(Boolean).join(' '); }
  function bao(t, tu){ var e = new W.Event('input', { bubbles: true }); if (tu) e.__kcTu = 1; t.dispatchEvent(e); }
  function css(){ if (D.getElementById('soatCss') || !D.head) return; var c = D.createElement('style'); c.id = 'soatCss'; c.textContent = 'html body #page textarea.gdSoat{ display:block; width:100%; max-width:112rem; box-sizing:border-box; margin-top:1rem; min-height:4.2rem; resize:vertical; }'; D.head.appendChild(c); }
  function dung(L, i){
    var s = L[i]; if (s.__soat) return s.__soat; var h = s.querySelector('h2'), T = nguon(L, i); if (!h || /aloud/i.test(h.textContent) || !T.length) return (s.__soat = { bo: 1 });
    var ta = [].filter.call(s.querySelectorAll('textarea'), function(t){ return /corrected/i.test(t.placeholder || ''); })[0];
    if (!ta) { css(); ta = D.createElement('textarea'); ta.className = 'gdSoat'; ta.rows = 3; ta.setAttribute('data-khong-giu', '1'); ta.setAttribute('data-kiemcau', 'hoa,cach,cham'); ta.setAttribute('aria-label', 'My sentences'); ta.placeholder = 'Write your sentences on the slide before this one first.';
      var v = s.querySelector('.vi'); (v && v.parentNode === h.parentNode ? v : h).insertAdjacentElement('afterend', ta); }
    if (T.length === 1) ta.addEventListener('input', function(e){ if (e.__kcTu || T[0].value === ta.value) return; T[0].value = ta.value; ta.__chep = ta.value; bao(T[0]); });
    return (s.__soat = { ta: ta, T: T });
  }
  function vao(){
    var L = S(), i = -1; for (var k = 0; k < L.length; k++) { if (NH.test(nh(L[k]))) dung(L, k); if (L[k].classList.contains('on')) i = k; }
    if (i < 0 || !NH.test(nh(L[i]))) { W.__soatO = -1; return; } if (W.__soatO === i) return; W.__soatO = i;
    var o = dung(L, i); if (o.bo) return; var v = chu(o.T), ta = o.ta; if (!v.trim()) return;
    if (!ta.value.trim() || ta.value === ta.__chep) { ta.__chep = v; if (ta.value !== v) { ta.value = v; bao(ta, 1); } }
  }
  W.__soatVao = vao; vao(); D.addEventListener('DOMContentLoaded', vao); setInterval(vao, 700);
})();

/* ── khoi_otich.js ── */
/* ==VA-OTICH-24-12== trang em: dòng có ô ☐ để em tự đánh dấu (.crow.chk) hiện ô và bấm được, y như deck thầy. Trước: năm trang A1 Đọc Viết (Ch1 L3, L4 · Ch6 L3 · Ch7 L3 · Ch8 L3) đọc ra như dòng chữ thường,
   lời dặn bảo «bấm chọn» mà bấm không ăn, vì CSS và tay nghe của .crow.chk chỉ có trong deck. Không chấm, không gửi, không lưu: tải lại trang là ô trống như trên deck.
   Nguồn: khoi_otich.js → site/khoi-chung-tq.js (va_tratu_that.py). #394 ②. */
(function () {
  if (window.__oTich) return; window.__oTich = 1;
  var d = document, CSS = '#page section.slide .crow.chk{position:relative;cursor:pointer;-webkit-user-select:none;user-select:none;padding-left:2.4em !important;min-height:44px;box-sizing:border-box}'
    + '#page section.slide .crow.chk::before{content:"☐";position:absolute;left:.75em;top:50%;transform:translateY(-50%);font-weight:800;opacity:.8}'
    + '#page section.slide .crow.chk.on{background:rgba(62,232,211,.16) !important;border-color:var(--teal,#3ee8d3) !important}'
    + '#page section.slide .crow.chk.on::before{content:"☑";color:var(--teal,#3ee8d3);opacity:1}';
  function chay() {
    var ds = d.querySelectorAll('#page section.slide .crow.chk'); if (!ds.length) return;
    if (!d.getElementById('cssOTich')) { var s = d.createElement('style'); s.id = 'cssOTich'; s.textContent = CSS; (d.head || d.documentElement).appendChild(s); }
    [].forEach.call(ds, function (e) { if (!e.hasAttribute('role')) { e.setAttribute('role', 'checkbox'); e.setAttribute('aria-checked', 'false'); e.tabIndex = 0; } });
  }
  function doi(e) { var k = e.classList.toggle('on'); e.setAttribute('aria-checked', k ? 'true' : 'false'); }
  d.addEventListener('click', function (ev) { var e = ev.target && ev.target.closest && ev.target.closest('#page section.slide .crow.chk'); if (e) doi(e); });
  d.addEventListener('keydown', function (ev) { var e = ev.target; if ((ev.key === ' ' || ev.key === 'Enter') && e && e.matches && e.matches('.crow.chk')) { ev.preventDefault(); doi(e); } });
  chay(); d.addEventListener('DOMContentLoaded', chay); window.addEventListener('load', chay);
  var lan = 0, t = setInterval(function () { chay(); if (++lan > 12) clearInterval(t); }, 700);   /* bundler dựng cây muộn, thay cả <head> */
})();

/* ── khoi_manrong.js ── */
/* ==VA-MANRONG-24-12== TRANG EM trên LAPTOP: slide «✍ Use what you heard» (15 bài A2 và 16 bài A1 Nghe Nói, L1 và L3) dùng cỡ chữ của deck thầy.
   Trang em có sẵn khuôn riêng cho điện thoại (≤ 700px); màn rộng thì không, nên trong cột 828px: tên slide 68px, chữ 38–40px, thẻ «④ Speak» lòi khỏi cột 48px,
   em gõ câu xong thì ô viết và dòng khung câu lòi khỏi thẻ, bật 💡 thì gợi ý chạy ra ngoài thẻ, và ô viết nằm dưới màn đầu (đo 1366 × 700, 24/12).
   Sửa: thu cả slide còn 62%, giữ riêng câu mẫu, ô viết, hàng kiểm cho đủ lớn (19–22px). Máy tính bảng dựng đứng và điện thoại: không đổi. Bản 2 (24/12 16:4x) thêm 16 bài A1: ô viết từ 652–857px lên 444–515px, tức là lên màn đầu; đo đủ 16 bài, 0 chỗ tràn. Chỉ CSS, không đụng chữ, ô, nút, mã nộp.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_manrong.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  var S = 'section.slide[data-label="✍ Use what you heard"]', P = 'html body.student[data-lesson^="A"] #page ' + S, id = 'VA-MANRONG-24-12';
  var css = '@media (min-width:1000px){'
    + P + '{zoom:.62;padding-top:3.5rem!important}'
    + P + ' .uwVd{font-size:2rem!important;line-height:1.35!important;margin:.25rem 0 .75rem!important}'
    + P + ' textarea.win.winTu{font-size:2.25rem!important;height:11.5rem!important;min-height:11.5rem!important;max-height:none!important}'
    + ['[data-lesson^="A1"]', '[data-lesson="A2LSC1L3"]'].map(function (x) { return 'html body.student' + x + ' #page ' + S + ' .goiYNut{font-size:1.9rem!important;padding:.35rem 1rem!important}'; }).join('')   /* A2 LS Ch1 L3 cùng khuôn A1: nút 💡 đang 12px */
    + P + ' .kcDong{font-size:1.95rem!important}'
    + P + ' .kcDong button{font-size:1.9rem!important;padding-left:.75rem!important;padding-right:.75rem!important}'
    + 'html body.student.goiYBat[data-lesson^="A2"] #page ' + S + ' .annoiThanh button{font-size:1.9rem!important;padding:.4rem 1rem!important}}';
  function ganLai() {   /* bundler thay <html> sau khi file chung chạy → gắn lại nếu mất */
    if (D.getElementById(id)) return;
    var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st);
  }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_docrong.js ── */
/* ==VA-DOCRONG-24-12== TRANG EM: ① laptop: slide ĐỌC và slide NGHE chia hai cột, em thấy bài và câu hỏi cùng lúc · ② ô TRUE / FALSE / NOT GIVEN đứng cạnh nhau.
   ① Trước đây trang em xếp chồng ở mọi cỡ màn (khuôn điện thoại VA-DOCB-11-08) với chữ 32px: trên laptop 1366 × 650 em thấy 2 dòng bài đọc và chưa thấy câu hỏi nào;
     slide nghe thì bấm ▶ xong phải cuộn mới gặp câu 1 (đo 24/12 bằng do_ngang.mjs). Nay màn rộng từ 1000px và nằm ngang thì bài bên trái, câu hỏi bên phải (kéo vạch giữa để chia lại),
     chữ 21–26px; slide nghe: ô ▶ và lời nhắc bên trái, câu hỏi bên phải. Điện thoại, máy tính bảng dựng đứng: không đổi.
   ② Thầy 09/12: «nút true false đang quá dài … xem chỗ nào bị tương tự sửa luôn». VA-TFGON-09-12 chưa ăn ở câu mà ba ô nằm thẳng trong .tfrow (B1, B2 Đọc Viết): trang em có luật
     «html body.student #page .tfrow{flex-direction:column}» mạnh hơn, nên mỗi ô vẫn dài hết hàng, năm câu phải cuộn hai màn điện thoại. Nay các ô xếp cạnh nhau ở mọi cỡ màn.
   ③ Các slide còn lại trên laptop thấp (cao dưới 860px): chữ thân bài 32px → 24px (khuôn trang em đặt cỡ cho điện thoại rồi phóng theo bề ngang, không nhìn bề cao). Thầy 09/12: «cỡ chữ … bị tăng to quá
     nên nếu không cuộn xuống sẽ đọc được rất ít» · «hạn chế bắt học sinh cuộn nhé». Game nối từ vừa trọn một màn cùng nút Start. Chỉ trang A1, A2, B1, B2; GIA và A0 giữ nguyên.
   ④ Nút «🔍 Check grammar» dưới ô viết hiện đủ chữ trên laptop, máy tính bảng (trước đây «🔍 Chec…»).
   Chỉ cách bày, không đụng chữ, câu, nút, mã nộp. Nút A−/A+ của em vẫn dùng được. Trình duyệt cũ không có :has() thì phần ① giữ như cũ.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_docrong.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  if (!D || !D.documentElement || window.__docRong) return; window.__docRong = 1;
  var id = 'VA-DOCRONG-24-12', MAN = '(min-width:1000px) and (min-aspect-ratio:5/4)';
  var P = 'html:root body.student #page', S = P + ' > section.slide.rws', DOC = S + ':not(.lws)', NGHE = S + '.lws', TF = P + ' .tfrow.tfcheck';
  var css = TF + '{flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important}'
    + TF + ' > .qt,' + TF + ' > .fix{flex:1 0 100%!important}'
    + TF + ' > .qopt{flex:0 0 auto!important;width:auto!important;min-width:5.6em!important;margin:0!important}'
    + TF + ' > div:has(> .qopt){align-items:center!important;flex-wrap:wrap!important}'
    + '@supports selector(:has(a)){@media ' + MAN + '{'
    + 'html:root:has(body.student #page > section.slide.rws.on){--base:10.5px}'
    + P + ':has(> section.slide.rws.on){max-width:min(1360px,calc(100vw - 112px))!important}'
    + S + '{--capTop:8px!important}'   /* toàn màn: khỏi chừa 52px cho lỗ camera của điện thoại */
    /* đọc: bài trái, câu phải, mỗi bên cuộn riêng, vừa đúng một màn */
    + P + ':has(> section.slide.rws:not(.lws).on){padding-bottom:0!important}'
    + DOC + '.on{margin-top:var(--drKeo,0px)!important;height:calc(var(--visH,100svh) - var(--navh,60px) - 59px)!important;max-height:calc(var(--visH,100svh) - var(--navh,60px) - 59px)!important}'
    + 'html:root body.student.coFSn.barAn #page > section.slide.rws:not(.lws).on{height:calc(var(--visH,100svh) - 57px)!important;max-height:calc(var(--visH,100svh) - 57px)!important}'
    + DOC + ' .rws-body{flex-direction:row!important;gap:0!important;padding-bottom:0!important}'
    + DOC + ':not(.only-text):not(.only-q) .rws-body > .rws-left{flex:0 0 calc(var(--chiaN,51)*1%)!important}'
    + DOC + ' .rws-body > .rws-left{width:auto!important;height:auto!important;max-height:none!important;min-height:0!important;border-radius:12px 0 0 12px!important}'
    + DOC + ' .rws-body > .rws-right{flex:1 1 0!important;min-width:0!important;min-height:0!important;border-radius:0 12px 12px 0!important}'
    + DOC + ' .rws-body > .rws-right > .rqs{padding-bottom:56px!important}'
    + DOC + ' > [data-visao-a1-phieu]{align-self:flex-end!important;margin:5px 0 0!important;padding:3px 16px!important;font-size:15px!important}'
    + DOC + ' .rws-body > .rws-grip{flex:0 0 14px!important;width:14px!important;height:auto!important;cursor:col-resize!important}'
    + DOC + ' .rws-body > .rws-grip::before{width:4px!important;height:52px!important}'
    + DOC + ' .rws-body > .rws-grip::after{top:0!important;bottom:0!important;left:-6px!important;right:-6px!important}'
    /* nghe: ô ▶ + lời nhắc đứng yên bên trái, câu hỏi bên phải */
    + NGHE + '.on{margin-top:var(--drHa,0px)!important}'   /* toàn màn: thanh nghe từng đè mất đầu slide */
    + NGHE + ' .rws-body{display:flex!important;flex-direction:row!important;align-items:flex-start!important;gap:14px!important}'
    + NGHE + ' .rws-body > .rws-left{flex:0 0 33%!important;position:sticky!important;top:var(--drNghe,110px)!important}'
    + NGHE + '.drDai .rws-body > .rws-left{flex-basis:50%!important;position:static!important}'   /* cột trái là một bài đọc dài: chia đôi, cuộn theo trang */
    + NGHE + ' .rws-body > .rws-right{flex:1 1 0!important;min-width:0!important}'
    /* mở 📜 lời thoại: nằm gọn nửa trái, câu hỏi vẫn thấy ở nửa phải (trước đây tấm lời thoại che cả câu hỏi) */
    + 'html:root:has(#script:not([hidden])) body.student #page > section.slide.rws.lws .rws-body > .rws-left{flex-basis:48%!important}'
    + 'html:root:has(#page > section.slide.rws.lws.on) body.student #script:not([hidden]){left:calc(50vw - min(1360px,100vw - 112px)/2)!important;right:auto!important;width:calc(min(1360px,100vw - 112px)*.485)!important;max-width:none!important;border-radius:0 0 12px 12px!important}'
    + 'html:root:has(#page > section.slide.rws.lws.on) body.student #script:not([hidden]) p{font-size:1.75rem!important}'
    + 'html:root body.student.vaButCo:has(#page section.slide.on.lws) #abar .ab1{padding-right:var(--drBut,154px)!important}'
    + '}@media ' + MAN + ' and (min-width:1440px){html:root:has(body.student #page > section.slide.rws.on){--base:11.5px}}'
    + '@media ' + MAN + ' and (min-width:1800px){html:root:has(body.student #page > section.slide.rws.on){--base:13px}}}';
  /* ③ mọi slide khác: chữ vừa màn laptop. Trừ slide «✍ Use what you heard» (đã có khoi_manrong.js lo riêng) */
  if (!/hoc-(grammar|a0)/.test(location.pathname)) css += '@supports selector(:has(a)){@media (min-width:1000px) and (max-height:860px){html:root:not(:has(section.slide.on[data-label="✍ Use what you heard"])){--base:12px}'
    + P + ' #ntSlide .ntThe,' + P + ' section#ntSlide .ntThe{min-height:62px!important}'
    + P + ' > section.slide .luoiTu{gap:10px 14px!important}' + P + ' > section.slide .luoiTu > .vcard{padding-top:14px!important;padding-bottom:11px!important}' + P + ' > section.slide .luoiTu > .vcard .big{font-size:30px!important}}}';
  /* ④ hàng «🔊 Listen | 🔍 Check grammar» dưới ô viết: hai nút chia đều nên thẻ hẹp cắt mất chữ («🔍 Chec…»: laptop cần 289px, nút rộng 173px). Nay nút rộng theo chữ, thiếu chỗ thì xuống hàng */
  var NUT = P + ' .slide .kcDong > button.kcNghe,' + P + ' .slide .kcDong > button.kngNut';
  css += '@media (min-width:480px){' + NUT + '{flex:1 1 auto!important;padding-left:.45rem!important;padding-right:.45rem!important}}@media (min-width:700px) and (max-height:860px){' + NUT.replace(/\.slide/g, 'section.slide[data-viet-luon]') + '{font-size:22px!important}}';
  function rong() { try { return matchMedia(MAN).matches && CSS.supports('selector(:has(a))'); } catch (e) { return false; } }
  function dat(k, v) { var R = D.documentElement; if (R && R.style.getPropertyValue(k) !== v) R.style.setProperty(k, v); }   /* đọc lại documentElement mỗi lần: bundler thay thẻ <html> sau khi file chung chạy */
  function dinh() {   /* hàng nút trên cùng cao 46px: slide đọc bắt đầu ngay dưới nó; ô ▶ của slide nghe dính ngay dưới thanh nghe */
    var p = D.getElementById('page'), a = D.getElementById('abar'); if (!p || !rong()) return;
    var t = p.offsetTop + (parseFloat(getComputedStyle(p).paddingTop) || 0); dat('--drKeo', Math.round(53 - t) + 'px');
    var b = a ? a.getBoundingClientRect() : null; if (b && b.height > 20) { dat('--drNghe', Math.round(b.bottom + 8) + 'px'); dat('--drHa', Math.max(0, Math.round(b.bottom + 8 - t)) + 'px'); }
    if (!dinh.xong && (dinh.lan = (dinh.lan || 0) + 1) > 6) dinh.xong = 1; if (!dinh.xong) [].forEach.call(D.querySelectorAll('#page > section.slide.rws.lws .rws-left .rtext'), function (x) { if (x.textContent.length > 500) x.closest('.slide').classList.add('drDai'); });
    var h = D.getElementById('vaButHop'), k = h ? h.getBoundingClientRect() : null; if (k && k.width) dat('--drBut', Math.round(innerWidth - k.left + 12) + 'px');   /* trên lớp ba nút 🖍 ↶ 🧽 dời sang trái, đè mất số phút của bài nghe */
  }
  function ganLai() {   /* bundler thay <html> sau khi file chung chạy → gắn lại nếu mất */
    if (!D.getElementById(id)) { var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st); }
    var p = D.getElementById('page'); if (p && p !== daXem && window.MutationObserver) { daXem = p; var mo = new MutationObserver(dinh); [].forEach.call(p.children, function (x) { if (x.classList && x.classList.contains('rws')) mo.observe(x, { attributes: true, attributeFilter: ['class'] }); }); }   /* đổi slide là đo lại ngay, khỏi nhảy */
    dinh();
  }
  var daXem = null;
  ganLai(); setInterval(ganLai, 700); addEventListener('resize', dinh);
  /* kéo vạch giữa sang trái / phải (màn hẹp: để nguyên cách kéo lên xuống sẵn có) */
  var keo = null;
  D.addEventListener('pointerdown', function (e) { var g = e.target && e.target.closest && e.target.closest('.slide.rws:not(.lws) .rws-grip'); if (!g || !rong()) return; keo = g; try { g.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); e.stopImmediatePropagation(); }, true);
  D.addEventListener('pointermove', function (e) { if (!keo) return; var r = keo.parentElement.getBoundingClientRect(); if (r.width) dat('--chiaN', Math.max(30, Math.min(70, (e.clientX - r.left) / r.width * 100)).toFixed(1)); e.preventDefault(); e.stopImmediatePropagation(); }, true);
  ['pointerup', 'pointercancel'].forEach(function (k) { D.addEventListener(k, function () { keo = null; }, true); });
})(document);

/* ── khoi_luoirong.js ── */
/* ==VA-LUOIRONG-24-12== TRANG EM trên laptop: slide thường đứng đủ cột như deck của thầy, thay vì một cột dài kiểu điện thoại.
   Vì sao có lỗi: VA-COT1-12-08 xếp mọi lưới nhiều cột về một cột cho điện thoại 412px nhưng không giới hạn bề ngang màn, nên laptop cũng bị. Slide «Predict» ảnh một dải, câu hỏi nằm dưới màn;
     slide nói bốn bước chiếm nửa màn chỉ để ghi tên bước.
   Nay màn nằm ngang từ 1000px: ① khung bài rộng 1240px (cùng lề trái với slide đọc, slide nghe) ② lưới nào deck đặt nhiều cột thì trở lại đúng số cột ấy; lưới đang chỉ hiện một thẻ (thẻ kia chờ em bấm 💡 Gợi ý) thì giữ một cột, thẻ kia hiện ra mới chia; ô chật tới mức chữ lòi ra ngoài thì lưới ấy cũng trở lại một cột
     ④ khung rộng làm hình cao quá màn thì khung tự hẹp lại cho cả hình lẫn việc của em nằm trong một màn; đủ cột thì tràn mà một cột lại vừa một màn thì giữ một cột
     ③ ảnh trong lưới cao tới 56% màn, khỏi bị cắt; ảnh đứng chung hàng với chữ về đúng bề rộng deck đặt.
   Đi cùng khoi_docrong.js (mục ③ của khối ấy đặt cỡ chữ cho màn laptop). Chạy ở A1, A2, B1, B2, GIA, A0. Không đụng điện thoại, máy tính bảng dựng đứng; không đổi chữ, câu, nút, mã nộp; không sửa thuộc tính style của thẻ (nhiều luật cũ dò theo nguyên văn style).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_luoirong.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  if (!D || window.__luoiRong) return; window.__luoiRong = 1; var LE = /hoc-(grammar|a0)/.test(location.pathname);
  var id = 'VA-LUOIRONG-24-12', MAN = '(min-width:1000px) and (min-aspect-ratio:5/4)', P = 'html:root body.student #page', S = P + ' > section.slide:not(.rws)', T = '#page > section.slide:not(.rws)', COT = [], ANH = [], HEP = [1120, 1000, 860], daXem = null;
  function css() {
    return (LE ? '@media (min-width:1000px) and (max-height:860px){html:root{--base:12px}}' : '')   /* GIA, A0: cỡ chữ cho màn laptop; A1, A2, B1, B2 đã có ở khoi_docrong.js mục ③ */
      + '@supports selector(:has(a)){@media ' + MAN + '{' + P + ':has(> section.slide.on:not(.rws)){max-width:min(1240px,calc(100vw - 112px))!important}'
      + HEP.map(function (w) { return P + '[data-lrw="' + w + '"]:has(> section.slide.on:not(.rws)){max-width:' + w + 'px!important}'; }).join('')
      + COT.map(function (c, k) { return S + ' [data-cotk][data-cotg="' + (k + 1) + '"]{grid-template-columns:' + c + '!important}'; }).join('') + S + ' [data-cotg]:not([data-cotg="0"]) img{max-height:56vh!important}'
      + ANH.map(function (w, k) { return S + ' [data-cota="' + (k + 1) + '"]{width:' + w + '!important;max-width:34%!important;flex:none!important}'; }).join('')
      + S + ' .grid#vocab.luoiTu{grid-template-columns:repeat(var(--cotTu2,var(--cotTu,4)),minmax(0,1fr))!important}'   /* VA-TUBONCOT-24-12: tám thẻ từ bốn cột như deck, đủ một màn 1366×657 (trước: hai cột, hàng cuối chìm dưới thanh) */
      + S + ' .grid#vocab.luoiTu .vcard .big{position:relative!important;padding-left:46px!important;font-size:var(--coTu,clamp(20px,2.1vw,30px))!important;word-break:normal!important}' + S + ' .grid#vocab.luoiTu .vcard .big > button.say{position:absolute!important;left:-6px!important;top:calc(.62em - 17px)!important;margin:0!important}' + S + ' .grid#vocab.luoiTu .vcard .vdef{font-size:19px!important;line-height:1.35!important}' + S + ' .grid#vocab.luoiTu .vcard .vdef .ipa{font-size:17px!important}' + S + ' .grid#vocab.luoiTu .vcard .vdef .viNghia{font-size:19px!important}'   /* loa một cột riêng: từ dài không rớt xuống dưới loa, từ hai chữ thẳng hàng với nhau */
      + S + ' .kdTam.grid#vocab{grid-template-columns:repeat(4,minmax(0,1fr))!important}' + S + ' .kdTam.grid#vocab .vcard{padding-top:12px!important;padding-bottom:10px!important}' + S + ' .kdTam.grid#vocab.luoiTu .vcard .big{padding-left:0!important}' + S + ' .kdTam.grid#vocab .vcard .big .em{height:72px!important;font-size:60px!important}' + S + ' .kdTam.grid#vocab .vcard .big .em svg{width:70px!important;height:70px!important}' + S + ' .kdTam.grid#vocab.luoiTu .vcard .big > button.say{top:-4px!important}'   /* A0: tám thẻ từ có hình, bốn cột như deck; loa ở góc thẻ, hai hàng vừa một màn (trước: hàng dưới chìm sau thanh nút) */
      + S + ' > .cumHop.gap{display:block!important;width:fit-content!important}}}';   /* viên 📖 «… · Mở» đứng riêng một hàng: chữ laptop nhỏ đi thì nó chen lên cùng hàng với nhãn, lệch 15px (Nghiệm Thu 17:26) */
  }
  function moi(L, v) { var k = L.indexOf(v); return String(k < 0 ? L.push(v) : k + 1); }
  function loi(o) {   /* có chữ nào ra khỏi mép phải của ô không */
    var r = o.getBoundingClientRect(), w = D.createTreeWalker(o, 4), R = D.createRange(), n, q; if (!r.width) return false;
    while ((n = w.nextNode())) { if (!n.data.trim()) continue; R.selectNodeContents(n); q = R.getBoundingClientRect(); if (q.width && q.right > r.right + 3) return true; } return false;
  }
  function hien(e) { return [].filter.call(e.children, function (c) { return getComputedStyle(c).display !== 'none'; }); }
  function dau(e, v) { if (e.getAttribute('data-cotg') !== v) e.setAttribute('data-cotg', v); }
  function chia(L) {   /* L: các lưới của slide, lưới trong đứng trước lưới ngoài. Trả hết về đủ cột rồi mới soát, vì lưới ngoài đổi thì bề rộng lưới trong đổi theo */
    L.forEach(function (e) { dau(e, hien(e).length < 2 ? '0' : e.getAttribute('data-cotk')); });   /* đang hiện từ hai thẻ trở lên mới chia cột */
    L.forEach(function (e) { if (e.getAttribute('data-cotg') !== '0' && hien(e).some(loi)) dau(e, '0'); });   /* ô chật quá, chữ lòi ra ngoài (iPad nằm ngang) thì lưới ấy trở lại một cột */
  }
  function day(s) {   /* đáy của slide, tính từ đầu trang */
    var b = 0; [].forEach.call(s.children, function (c) { var y = getComputedStyle(c), r; if (y.display === 'none' || /fixed|absolute/.test(y.position)) return; r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); }); return b + (window.pageYOffset || 0);
  }
  function tu(s) {   /* ==VA-TUVUA-24-12== thẻ từ: từ dài nhất phải nằm trọn một dòng. Năm cột mà chữ phải nhỏ hơn 25px thì về bốn cột rồi mới thu chữ (LS Ch7 L3 «environmentally» từng gãy đôi, mười bài A2 có từ rớt xuống dưới nút loa) */
    var g = s.querySelector('.grid#vocab.luoiTu:not(.kdTam)'), R = D.documentElement.style; if (!g) return; var V = hien(g).filter(function (v) { return v.querySelector('.big'); }), y = getComputedStyle(g), rong = g.clientWidth; if (!V.length || !rong) return;
    var khoa = [rong, innerWidth, V.length].join(); if (g.__tu === khoa) return; g.__tu = khoa;
    var o = getComputedStyle(V[0].querySelector('.big')), v0 = getComputedStyle(V[0]), k = D.createElement('canvas').getContext('2d'), M = 0, c0 = Math.ceil(V.length / 2), max = Math.min(30, innerWidth * .021), hut = parseFloat(y.columnGap) || 14, le = parseFloat(v0.paddingLeft) + parseFloat(v0.paddingRight) + 54, gian = (parseFloat(o.letterSpacing) || 0) / parseFloat(o.fontSize) * 100, c, co;
    k.font = o.fontWeight + ' 100px ' + o.fontFamily;
    V.forEach(function (v) { [].forEach.call(v.querySelector('.big').childNodes, function (n) { if (n.nodeType !== 3 && (n.tagName === 'BUTTON' || getComputedStyle(n).display === 'none')) return; String(n.textContent).split(/\s+/).forEach(function (w) { M = Math.max(M, k.measureText(w).width + gian * w.length); }); }); });
    if (!M) return; for (c = c0; ; c--) { co = Math.min(max, ((rong - hut * (c - 1)) / c - le) / M * 100); if (co >= 25 || co >= max || c <= Math.min(c0, 4)) break; }
    R.setProperty('--cotTu2', c); R.setProperty('--coTu', Math.max(18, Math.floor(co * 10) / 10) + 'px');
  }
  function xep() {   /* slide đang mở: đủ cột ở khung rộng nhất mà slide vừa một màn (hình co giãn theo khung: khung rộng quá thì hình cao quá màn, em phải cuộn mới thấy hết). Không cỡ nào vừa mà một cột lại vừa thì để một cột; vẫn không vừa thì giữ đủ cột như deck, lấy khung cho slide thấp nhất */
    var p = D.getElementById('page'), s = p && D.querySelector(T + '.on'); if (!s) return; if (s.getAttribute('data-label') === 'Title') return p.removeAttribute('data-lrw');
    tu(s);
    var L = [].slice.call(s.querySelectorAll('[data-cotk]:not([data-cotk="0"])')).reverse(), R = D.documentElement.style, khoa = [innerWidth, innerHeight, R.getPropertyValue('--tz'), R.getPropertyValue('--nguoi')].concat(L.map(function (e) { return hien(e).length; })).join();
    function dat(w) { if (w) p.setAttribute('data-lrw', w); else p.removeAttribute('data-lrw'); }
    if (s.__lr && s.__lr[0] === khoa) { if ((p.getAttribute('data-lrw') || '') !== s.__lr[1]) dat(s.__lr[1]); return; }
    if (s.__lr && /^(INPUT|TEXTAREA|SELECT)$/.test((D.activeElement || {}).tagName)) return;   /* em đang gõ, bàn phím ảo làm màn thấp đi: đừng xếp lại */
    R.removeProperty('--thu');   /* cỡ thu của slide trước còn sót; VA-VUA đặt lại trong 0,2 giây */
    var nav = D.getElementById('nav'), cao = innerHeight - (nav ? nav.getBoundingClientRect().height : 60) - 4, max = Math.min(1240, innerWidth - 112), K = [''].concat(HEP.filter(function (w) { return w < max; })), H = [], i, k = 0, nho;
    function thu(k) { dat(k === 'mot' ? '' : k); if (k === 'mot') L.forEach(function (e) { dau(e, '0'); }); else chia(L); return day(s); }
    for (i = 0; i < K.length; i++) { H[i] = thu(K[i]); if (H[i] <= cao) break; }
    if (i < K.length) k = i; else if (L.length && thu('mot') <= cao) k = -1; else { nho = Math.min.apply(null, H) * 1.025; while (H[k] > nho) k++; thu(K[k]); }
    s.__lr = [khoa, k < 0 ? '' : String(K[k])];
  }
  function canh() {   /* đổi slide là xếp ngay trước khi vẽ, khỏi nhảy */
    var p = D.getElementById('page'); if (!p || p === daXem || !window.MutationObserver) return; daXem = p;
    var mo = new MutationObserver(function () { try { if (matchMedia(MAN).matches) xep(); } catch (e) {} }); [].forEach.call(p.children, function (x) { if (x.tagName === 'SECTION') mo.observe(x, { attributes: true, attributeFilter: ['class'] }); });
  }
  function gan() {
    try { if (!matchMedia(MAN).matches) return; } catch (e) { return; }
    var n = COT.length + ANH.length, st = D.getElementById(id);
    [].forEach.call(D.querySelectorAll(T + ' [style*="grid-template-columns"]:not([data-cotk]):not([data-gd3]),' + T + ' .grid.twocol:not([data-cotk]):not(#vocab):not(.luoiTu):not(.wuThe)'), function (e) {
      var c = e.style.gridTemplateColumns || (e.querySelector('.vcard') ? '' : '1fr 1fr'), k = !c || c === '1fr' || e.children.length < 2 ? '0' : moi(COT, c); e.setAttribute('data-cotk', k); e.setAttribute('data-cotg', k); });
    [].forEach.call(D.querySelectorAll(T + ' [data-cotk]:not([data-cotk="0"]) img:not([data-cota]):not(:only-child)'), function (m) {   /* ảnh chung hàng với chữ: luật điện thoại ép ảnh rộng 100% nên đẩy chữ ra ngoài thẻ */
      var c = m.parentNode, y = getComputedStyle(c); if (/flex/.test(y.display) && !/col/.test(y.flexDirection) && c.textContent.trim()) m.setAttribute('data-cota', moi(ANH, m.style.width || 'auto')); });
    if (!st) { st = D.createElement('style'); st.id = id; (D.head || D.documentElement).appendChild(st); n = -1; } if (n !== COT.length + ANH.length) st.textContent = css();
    canh(); xep();
  }
  function som() { setTimeout(gan, 40); }
  D.addEventListener('load', function (e) { var m = e.target, s = m && m.tagName === 'IMG' && m.closest && m.closest('section.slide'); if (s && s.__lr) { s.__lr = null; som(); } }, true);   /* ảnh nạp xong thì đo lại */
  gan(); setInterval(gan, 900); addEventListener('resize', gan); addEventListener('hashchange', som); addEventListener('click', som, true);   /* bundler thay <html> sau khi file chung chạy → đánh dấu lại */
})(document);

/* ── khoi_bialaptop.js ── */
/* ==VA-BIALAPTOP-24-12== TRANG EM trên laptop: slide BÌA chia hai cột, tên bài bên trái, ảnh bìa hiện trọn bên phải.
   Trước đây ảnh bìa bị ép thành dải thấp dưới các dòng chữ rồi cắt trên dưới: 101 bài A1, A2 mất đầu người trong ảnh (trung vị còn thấy 35% ảnh ở 1366 × 650, đo 24/12 bằng do_lap.mjs).
   Deck của thầy vẫn để ảnh bên phải; nay trang em trên laptop giống vậy. Chỉ CSS, chỉ màn nằm ngang từ 1000px; điện thoại, máy tính bảng dựng đứng không đổi. Bìa không có ảnh thì để yên.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_bialaptop.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  if (!D || window.__biaLaptop) return; window.__biaLaptop = 1;
  var id = 'VA-BIALAPTOP-24-12', P = 'html:root body.student #page', B = P + ' > section.slide.on[data-label="Title"]:has(img)', A = B + ' > img,' + B + ' > :has(img)', HAI = B + ' > :has(> img ~ img)';
  var G = 'html:root:has(body.student #page > section.slide.on[data-label="Title"] img)';
  var css = '@supports selector(:has(a)){@media (min-width:1000px) and (min-aspect-ratio:5/4) and (max-height:1000px){' + G + '{--base:14px}}@media (min-width:1000px) and (min-aspect-ratio:5/4) and (max-height:860px){' + G + '{--base:12px}}@media (min-width:1000px) and (min-aspect-ratio:5/4){'
    + P + ':has(> section.slide.on[data-label="Title"] img){max-width:min(1240px,calc(100vw - 112px))!important}'
    + B + '{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,46%)!important;grid-template-rows:1fr repeat(10,auto) 1fr!important;gap:0 44px!important;justify-items:start!important;min-height:calc(var(--visH,100svh) - var(--navh,60px) - 130px)!important}'
    + B + '::before{content:"";grid-column:1;grid-row:1}'   /* hàng đầu và hàng cuối giãn đều: khối chữ đứng giữa theo chiều cao ảnh */
    + B + ' > *{grid-column:1!important;min-width:0!important}'
    + A + '{grid-column:2!important;grid-row:1 / -1!important;align-self:center!important;position:static!important;transform:none!important;animation:none!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;margin:0!important;box-sizing:border-box!important}'
    + B + ' img{width:100%!important;height:auto!important;max-height:calc(var(--visH,100svh) - var(--navh,60px) - 130px)!important;object-fit:cover!important}'
    /* bìa có hai ảnh (14 bài A1): hai ảnh cạnh nhau, chữ đi kèm xuống hàng dưới */
    + HAI + '{display:grid!important;grid-template-columns:1fr 1fr!important;gap:14px!important;align-items:center!important}' + HAI + ' > :not(img){grid-column:1 / -1!important}' + HAI + ' .pill{margin-bottom:8px!important}'
    + '}}';
  function gan() { if (D.getElementById(id)) return; var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st); }
  gan(); setInterval(gan, 900);   /* bundler thay <html> sau khi file chung chạy → gắn lại nếu mất */
})(document);

/* ── khoi_dienthoai.js ── */
/* ==VA-DIENTHOAI-24-12== TRANG EM trên điện thoại (riêng việc ① làm cho cả laptop, máy tính bảng). Đo 24/12 trên 324 trang ở 390 × 800:
   ① Đáy trang trống hơn 300px: slide đã vừa một màn vẫn cuộn được, cuộn tới cuối thì nửa màn trống. Vì bốn bản vá cùng chừa chỗ cho nút nổi (VA-VUA body 116px · VA-TUONGPHAN 19/10 #page 110px · VA-DTGON 04/12 slide 150px · VA-DTGEM2 05/12 #page 157px).
      Cũng vì vậy bộ «vừa đúng một màn» VA-VUA (thầy chốt 08/08) đo sai: slide ngắn bị thu chữ vô cớ, slide hơi dài thì không thu nữa. Nay chừa MỘT lần, vừa đủ để dòng cuối lên khỏi nút nổi.
   ② Nút em phải chạm quá nhỏ (chỉ màn hẹp tới 700px): 📤 Send to teacher cao 26px, 💡 Gợi ý 23px, 🔊 từng câu thoại 20px; ngón tay cần khoảng 40px. Nút nằm chung dòng với chữ (🔊 câu thoại, ⓘ, «Mở») giữ nguyên hình, chỉ nới vùng chạm quanh nó.
   ③ Nghĩa của từ gạch chấm trong lời thoại 📜 chỉ còn 9,6px trên điện thoại (việc 7 đo 21:3x) → ít nhất 13px, mọi màn.
   ④ Slide nghe (chỉ màn hẹp): câu đầu tiên nằm dưới mép màn (ảnh trang trí cao 219px, dòng số câu lặp hai lần) → ảnh còn một dải, dòng lặp ẩn đi (Nghiệm Thu đo 21:0x).
   Chỉ CSS và một dấu data-dt-thua; không đổi chữ, câu, khoá, thứ tự. Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_dienthoai.js → site/khoi-chung-tq.js (va_tratu_that.py). Bài kiểm: do_man_chromium/t_dienthoai.mjs · đo: do_cuon.mjs, do_dt.mjs, do_caudau.mjs */
(function (D) {
  if (!D || window.__dienThoai) return; window.__dienThoai = 1;
  var id = 'VA-DIENTHOAI-24-12', P = 'html:root body.student #page#page section.slide ';
  var DAY = 112;   /* mép trên nút nổi 📋 Phiếu cách đáy màn 107px (thanh nút 61px, nút 📖 99px); mở ở nhà thì nút ấy cao hơn 21px */
  function ap(ds, luat) { return ds.split(',').map(function (x) { return P + x; }).join(',') + '{' + luat + '}'; }
  /* ① cho màn rộng: laptop từ 1000px chừa đúng thanh nút 61px (nút 📖 nằm ngoài cột chữ; slide có nút 📋 Phiếu thì chừa thêm 72px như cũ), máy tính bảng chừa cả nút nổi */
  var RONG = '@media (min-width:701px){html:root body.student:not(.kbMo){padding-bottom:132px!important}html:root body.student:not(.kbMo) #page#page{padding-bottom:0!important}html:root body.student #page#page section.slide{padding-bottom:0!important}html:root body.student.tnDang.tnDang:not(.kbMo){padding-bottom:calc(var(--tnDay,84px) + 100px)!important}}'
    + '@media (min-width:1000px){html:root body.student:not(.kbMo){padding-bottom:62px!important}html.coPhieuNoi:root body.student #page#page section.slide.on:not(.rws){padding-bottom:72px!important}}';
  var css = '@media (max-width:700px){'
    /* ① đáy trang chừa chỗ MỘT lần cho thanh nút và hai nút nổi. Bốn bản vá cùng chừa nên slide nào cũng cuộn thêm được hơn 300px trống; slide đang có thanh 🎙 dính đáy (tnDang) thì chừa thêm cho thanh ấy */
    + 'html:root body.student:not(.kbMo){padding-bottom:' + DAY + 'px!important}html.hsONha:root body.student:not(.kbMo){padding-bottom:' + (DAY + 21) + 'px!important}html:root body.student.tnDang.tnDang:not(.kbMo){padding-bottom:calc(var(--tnDay,84px) + 100px)!important}html:root body.student:not(.kbMo) #page#page{padding-bottom:0!important}html:root body.student #page#page section.slide{padding-bottom:0!important}'
    + ap('button.gnSend,button.voNut', 'min-height:44px!important;padding:6px 18px!important;margin-right:12px!important')
    + ap('button.ghNghe,button.kcNghe,button.kngNut,button.kcDocNghe,button.tbtn,button.tkNghe,button.spCauAn,button.spCauNghe,button.s14b,button.ncTatNut,button.ncChonNut,button.ncDungNut,input.hgO,input.hnO,input.win', 'min-height:40px!important')
    + ap('button.goiYNut,button.ghiXoa', 'min-height:36px!important;padding:4px 14px!important')
    + ap('button.dvNghe,button.kickHoi,button.cumGap', 'position:relative!important;overflow:visible!important')
    + ap('button.dvNghe::after,button.kickHoi::after,button.cumGap::after', 'content:"";position:absolute;inset:-10px -9px')
    /* ④ slide nghe, slide đọc: câu đầu tiên lên gần hơn. Ảnh trang trí của bài nghe còn một dải (ảnh phải đọc mới làm được bài để object-fit:contain thì giữ nguyên), dòng số câu lặp lại ngay dưới thì ẩn */
    + ap('.rws-right > .rhead[data-dt-thua]', 'display:none!important')
    + ap('.rqs', 'padding-top:3px!important') + ap('.qrule', 'padding:4px 10px!important;margin:3px 0 2px!important') + ap('.qvi', 'padding:3px 10px!important;margin:2px 0!important')
    + 'html:root body.student #page section.slide.lws .rws-left .card > img:not([style*="contain"]){aspect-ratio:auto!important;height:96px!important;max-height:96px!important;object-fit:cover!important}'
    + 'html:root body.student #page section.slide.lws .rws-left .rtext{font-size:1.6rem!important;padding-bottom:4px!important}html:root body.student #page section.slide.lws .rws-left .rtext .rp{line-height:1.45!important;margin-bottom:4px!important}'
    + '}html body #script .rw .rm{font-size:max(13px,.82em)!important}' + RONG;
  function gan() {
    if (D.getElementById(id)) return;
    var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st);
    if (window.__vuaThu) try { window.dispatchEvent(new Event('resize')); } catch (e) {}   /* VA-VUA đã chọn cỡ chữ lúc đáy trang còn chừa ba lần → báo nó đo lại */
  }
  function thua() {   /* «Questions 7–12» rồi ngay dưới lại «Questions 7–12 · Note completion»: đánh dấu dòng trên */
    [].forEach.call(D.querySelectorAll('.rws-right:not([data-dt-xem])'), function (k) {
      k.setAttribute('data-dt-xem', '1'); var a = k.querySelector(':scope > .rhead'), b = k.querySelector('.qhead'); if (!a || !b || a.querySelector('button,a,.aud')) return;
      var x = /Questions?\s+(\d+)/i.exec(a.textContent), y = /Questions?\s+(\d+)/i.exec(b.textContent); if (x && y && x[1] === y[1]) a.setAttribute('data-dt-thua', '1');
    });
  }
  gan(); setInterval(function () { gan(); thua(); }, 900);   /* bundler thay cả <html> sau khi file chung chạy → gắn lại */
  try { new MutationObserver(gan).observe(D, { childList: true }); } catch (e) {}   /* gắn lại ngay lúc thay, trước khi slide đầu được đo */
})(document);

/* ── khoi_anhdoan.js ── */
/* ==VA-ANHDOAN-24-12== TRANG EM trên màn rộng (laptop, máy tính bảng): ảnh mà em PHẢI NHÌN để làm việc của slide thì hiện trọn trong đúng khung cũ.
   Luật chung của trang ép ảnh vào dải thấp (max-height 30–34vh) rồi cắt trên dưới (object-fit:cover). Đo 24/12 ở 1366×700:
   · slide «Predict …»: 27 slide mất 27–78% ảnh (8 bài A2 Đọc Viết, 19 bài A1): mất mặt người, mất chữ trên bảng;
   · A1 RW Ch3 L1 (slide 10, 12): sơ đồ mất chữ «Cell», «Gene» · A1 RW Ch1 L2 (slide 7): căn phòng mẫu mất tấm thảm · A1 RW Ch2 L3 (slide 10): toà nhà cao mất ngọn.
   Chỉ CSS, chỉ màn ≥ 701px, chiều cao slide không đổi. Ảnh đã có object-position / aspect-ratio / transform riêng (cắt có chủ ý) thì để yên. Bìa và ảnh minh hoạ khác giữ như cũ.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_anhdoan.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  var id = 'VA-ANHDOAN-24-12', P = 'html body.student #page section.slide', K = ':not([style*="object-position"]):not([style*="aspect-ratio"]):not([style*="transform"])';
  var N = ['Predict', '4 buildings', 'Describing a room'].map(function (n) { return P + '[data-label*="' + n + '"][data-label] img[alt]' + K; });
  N.push(P + '[data-label][data-label] img[alt^="Cell, chromosome"]' + K);
  var css = '@media (min-width:701px){' + N.join(',') + '{object-fit:contain!important;background:transparent!important}}';
  function ganLai() { if (D.getElementById(id)) return; var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st); }
  ganLai(); setInterval(ganLai, 1000);
})(document);

/* ── khoi_godungtu.js ── */
/* ==VA-GODUNGTU-24-12== TRANG EM, câu ĐIỀN ở slide NGHE: dòng lệnh nói rõ phải gõ từ có TRONG BÀI NGHE («from the recording»), như B2 và đề IELTS.
   Vì sao: 24/12 cho AI làm hết câu chấm mà không đưa đáp án. Ở câu điền bài nghe, từ gần nghĩa vừa chỗ trống cũng đúng ngữ pháp mà máy vẫn báo sai, còn dòng lệnh chỉ dặn số chữ.
   Bài đọc đã ghi «from the passage», 31/39 slide nghe B2 đã ghi «from the recording»; A1, A2, B1 thì chưa.
   Chỉ thêm chữ vào dòng lệnh lúc trang chạy. Câu hỏi, khoá, cách chấm, mã nộp: giữ nguyên.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_godungtu.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  if (!D || window.__goDungTu) return; window.__goDungTu = 1;
  var DA = /recording|you hear/i, LOAI = /\(1\s*[–-]\s*\d\)|each event|work it out|how many tests/i;   /* câu xếp thứ tự, câu phải tính hoặc đếm: đáp án không có nguyên chữ trong bài nghe (đo 323 ô bằng kt_khoa_trongbai.py) */
  function cuoi(x, t) {   /* thêm trước dấu chấm cuối dòng lệnh */
    var n = x; while (n.lastChild) n = n.lastChild; while (n && !(n.nodeType === 3 && n.data.trim())) { n = n.previousSibling || n.parentNode; if (n === x || !n) return x.insertAdjacentText('beforeend', t); while (n.lastChild) n = n.lastChild; }
    n.data = /\.\s*$/.test(n.data) ? n.data.replace(/\s*\.\s*$/, t + '.') : n.data.replace(/\s*$/, t);
  }
  function them(g) {
    if (g.__goDungTu || !g.querySelector('input.gap')) return; g.__goDungTu = 1;
    var r = g.querySelector('.qrule'), h = g.querySelector('.qhead'), d = r || h; if (!d) return;
    var chu = [].filter.call(g.children, function (x) { return !x.matches('.qitem,.crow,.qvi-vi'); }).map(function (x) { return x.textContent; }).join(' ');
    if (DA.test(chu) || LOAI.test(g.textContent)) return;   /* đã dặn «from the recording», «the exact word you hear» thì thôi */
    var b = [].filter.call(d.querySelectorAll('b'), function (x) { return /WORD|NUMBER/.test(x.textContent); }).pop();
    if (b) b.insertAdjacentText('afterend', ' from the recording');
    else if (/(WORDS?|NUMBER|ONLY)\s*\.?\s*$/.test(d.textContent)) cuoi(d, ' from the recording');
    else if (/complete the [\w-]* ?notes\s*\.?\s*$/i.test(d.textContent)) cuoi(d, ' with words from the recording');
    else return;
    var v = g.querySelector('.qvi-vi'); if (v && !/nghe được|A, B/.test(v.textContent)) v.insertAdjacentText('beforeend', ' Gõ đúng chữ' + (/NUMBER/.test(d.textContent) ? ', số' : '') + ' trong bài nghe.');
  }
  function chay() {
    [].forEach.call(D.querySelectorAll('#page section.slide.lws .qgroup'), them);
    [].forEach.call(D.querySelectorAll('section.phan .rws-body'), function (x) { if (x.querySelector('.lws-player')) [].forEach.call(x.querySelectorAll('.qgroup'), them); });   /* trang làm lam-* */
  }
  chay(); var lan = 0, hen = setInterval(function () { chay(); if (++lan > 40) clearInterval(hen); }, 600);   /* bundler thay cả trang sau khi file chung chạy */
})(document);

/* ── khoi_onhaem.js ── */
/* ==VA-ONHAEM-24-12== · bản 2 ==VA-ONHAEM2-24-12== (thêm một câu cho slide có dòng «👂 Listen: …»)  Trang em A1 · A2 · B1 mở Ở NHÀ (?nha=1): em vắng, em học lại một mình gặp các slide chỉ làm được khi có lớp. Trên lớp không đổi gì.
   Đo 24/12 trên 204 trang: slide 2 bảo «Type ready in the Zoom chat · Raise your hand» (204 trang) · slide 👑 bày bảng Lions – Dolphins trống trơn «Điểm hiện lên khi thầy bật chiếu» (200 trang)
   · exit ticket bảo gửi vào chat · slide nói «3 students», «Listen and give feedback» không nói một mình thì làm gì (B1 Nghe Nói gần như bài nào cũng có).
   Cùng việc thầy đã duyệt cho lớp Chủ Nhật 13/12 (khoi_gianha.js). Slide nào đã có dòng 🏠 soạn tay thì để yên. Không đụng câu chấm, khoá, nút nộp, tiếng.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_onhaem.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function () {
  var W = window, D = document; if (W.__onhaEm) return;
  var nha = false; try { nha = W.__oNha === true || new URLSearchParams(location.search).get('nha') === '1'; } catch (e) {}
  if (!nha) return; W.__onhaEm = 1;
  var CSS = 'html body #page section.slide.onhaThay > *:not(.onhaO){ display:none !important; }'
    + 'html body #page section.slide .onhaO .card{ margin-top:14px; }'
    + 'html body #page section.slide > .card.onhaO{ margin-top:14px; margin-bottom:12px; border:2px dashed rgba(62,232,211,.65); background:rgba(62,232,211,.08); }';
  function el(s, lop, h) { var d = D.createElement('div'); d.className = 'onhaO' + lop; d.innerHTML = h; return d; }
  function the(ds) { return ds.map(function (x) { return '<div class="card"><div class="big">' + x + '</div></div>'; }).join(''); }
  function thay(s, kick, h2, ds) { s.appendChild(el(s, '', '<div class="kick k-amber"><span class="dot"></span>' + kick + '</div><h2>' + h2 + '</h2>' + the(ds))); s.classList.add('onhaThay'); }
  function dong(s, chu, tren) {   /* một dòng 🏠, đứng ngay trên phần thẻ để em thấy trước khi đọc hết slide */
    var o = el(s, ' card', '<div class="sub" style="max-width:none">🏠 <b>On your own?</b> ' + chu + '</div>'), h = s.querySelector('h2'), k = s.children, g = null;
    for (var i = 0; i < k.length && !g; i++) if (/\b(grid|card|dvDau|onGhi|onHai|hgBa)\b/.test(k[i].className) && h && (h.compareDocumentPosition(k[i]) & 4)) g = k[i];
    var u = tren && s.querySelector(':scope > .uwHang'); if (u) g = u.nextElementSibling;   /* khung «Think Write Listen Speak»: đứng ngay dưới tên bài */
    s.insertBefore(o, g); }
  function doiChu(s, ds) { var w = D.createTreeWalker(s, 4), n; while ((n = w.nextNode())) { var v = n.nodeValue; ds.forEach(function (x) { v = v.replace(x[0], x[1]); }); if (v !== n.nodeValue) n.nodeValue = v; } }
  var CHAT = [[/Exit ticket \(chat\)/, 'Exit ticket (on paper)'], [/\bSend your (corrected prediction|best sentence) in the chat/, 'Write your $1 on paper'], [/\btype in the chat:/, 'write on paper:'], [/\bin the chat\b/, 'on paper'],   /* ==VA-ONHAEM3-24-12== viết lên giấy thì là Write, không phải Type */
    [/\bType (?=$|(?:it|them|your|one|two|three|a|an|the|that)\b)/, 'Write '], [/\btype (?=$|(?:it|them|your|one|two|three|a|an|the|that)\b)/, 'write '], [/\bType(?=:)/, 'Write']];
  function nhin(s) { var c = s.cloneNode(true); [].forEach.call(c.querySelectorAll('.vi,script,style'), function (x) { x.parentNode.removeChild(x); }); return c.textContent; }   /* chữ em nhìn thấy: dòng tiếng Việt .vi đang ẩn */
  /* câu cho em học một mình: [điều kiện (nhãn slide, chữ nhìn thấy), câu]; lấy dòng đầu tiên khớp */
  var VIEC = [
    [function (l, t) { return /^🗣 Speak(ing)? \d\/\d/.test(l) && /Play all/.test(t) && /teacher|call your name/i.test(t); }, 'Tap ▶ Play all. Say your lines with the recording.'],
    [function (l, t) { return /Your teacher reads a post/.test(t); }, 'Read each situation yourself. Then reply out loud.'],
    [function (l, t) { return /Listen to your teacher\. Prepare/.test(t); }, 'Choose a number, a word and an idea from today’s listening. Write one question about each.'],
    [function (l, t) { return /^(Nghe bạn|🗣 Speaking \d\/\d · feedback|🙋 Listen & feedback)/.test(l) && /_{3}/.test(t); }, 'Play your recording. Finish the sentences about your own talk.'],
    [function (l) { return /^(🗣 Speaking|🎤 Presentations) \d\/\d · feedback/.test(l); }, 'Play your recording. Choose one thing to do better, then say that part again.'],
    [function (l) { return /^🗣 Speaking \d\/\d · (ask a question|check)$/.test(l); }, 'Ask yourself one question from this slide. Then answer it out loud.'],
    [function (l) { return /four speakers$/.test(l); }, 'Get your own talk ready. You will record it on the next slide.'],
    [function (l) { return /^✍ Writing check/.test(l); }, 'Ask yourself the questions. Answer each one out loud.'],
    [function (l, t) { return /^✍ Read – correct – rewrite/.test(l) && /your teacher’s feedback/.test(t); }, 'Read it out loud two times. Fix one thing you hear.'],
    [function (l, t, k) { return /Read your sentences|Your timeline|plan \+ reply/.test(l); }, 'Read your work out loud. Fix one thing, then read it again.'],
    [function (l) { return /^🗣 Riddle/.test(l); }, 'Read your riddle to someone at home. Can they guess it?'],
    [function (l) { return /^🗣 Speaking \d\/\d · discuss$/.test(l); }, 'Be all three students. Say one line for each.'],
    [function (l, t) { return /^🗣 Speak(ing)? \d\/\d/.test(l) && /Full sentences/.test(t) && /Speak freely/.test(t); }, 'Say it three times: 📖 first, then 💡, then 🎤.'],
    [function (l, t, k) { return /\b[34] students\b|speaking round|class discussion|\b3 speak\b/i.test(k + ' ' + l) || /^🗣 Speak(ing)? \d\/\d · (speak|tell|explain|compare)/.test(l) || /^🗣 .*three students$/.test(l); }, 'Say it out loud. Then record it on your phone and listen.'],
    [function (l, t) { return /when your teacher (calls on you|opens the recorder)/i.test(t); }, 'Write your sentences. Then say them out loud three times.'],
    [function (l, t) { return /Your class listens and types/.test(t); }, 'Say it out loud. Then look again: does it fit only <b>one</b> picture?'],
    [function (l, t) { return /on your teacher’s screen/.test(t); }, 'No teacher’s screen here. Look back at the listening slides for the facts.'],   /* VA-ONHAEM3-24-12: năm loại lệnh còn cần lớp */
    [function (l, t) { return /Friends guess the picture/.test(t); }, 'Say one sentence for each picture out loud.'],
    [function (l, t) { return /Raise your hand for/.test(t); }, 'Choose now. Check your answer after you read.'],
    [function (l, t) { return /then tell the class|teacher will call \d/.test(t); }, 'Say your answer out loud.'],
    [function (l, t) { return /👂 (Listen|While you listen|Class):/.test(t); }, 'Record yourself on your phone. Play it. Can <b>you</b> answer the 👂 question?'],
    [function (l, t) { return /^✍ Use what you heard/.test(l) && /Speak/.test(t); }, 'Write your sentences. Then say them out loud three times.', 1]   /* ==VA-ONHAEM3-30-12== X2 gói P7: slide không có dòng 👂 (LS Ch3 L1, Ch3 L3, Ch4 L3, Ch8 L1, Ch8 L3) mà bài nhà lại ghi «🗣 Nói to…»: em tới nơi chỉ thấy ô viết */   /* VA-ONHAEM2-24-12: trên lớp cả lớp nghe bạn nói rồi gõ; ở nhà em tự thu, tự nghe, tự trả lời câu ấy */
  ];
  function lam(s) {
    var l = s.getAttribute('data-label') || '', t = nhin(s), k = s.querySelector('.kick');
    if (/^Round 0/.test(l)) return thay(s, 'At home', 'Study at home 🏠', ['📤 Finish a slide, then tap <b>📤</b> at the bottom.', '💡 Wrong answer? Tap <b>💡</b> to see why.', '🗣 A speaking slide? Say it out loud three times.']);
    if (/^👑/.test(l)) return thay(s, 'At home', 'Check your work 🔁', ['📋 Tap <b>Phiếu</b> to see your wrong answers.', '🔁 Do them again, then tap <b>📤</b>.', '📚 Next: your homework.']);
    if (/^✅ Wrap-up/.test(l)) return doiChu(s, CHAT);
    if (/🏠|At home|On your own/.test(t)) return;
    for (var i = 0; i < VIEC.length; i++) if (VIEC[i][0](l, t, k ? k.textContent : '')) { if (/on your teacher’s screen/.test(t)) doiChu(s, CHAT); return dong(s, VIEC[i][1], VIEC[i][2]); }
    if (/\bin the chat\b/.test(t) && !/In class|Listening\?/.test(t)) doiChu(s, CHAT);
  }
  var lan = 0, h = setInterval(function () {
    var ds = D.querySelectorAll('section.slide'), b = D.body && D.body.getAttribute('data-lesson') || '';
    if (ds.length < 5 || !b) { if (++lan > 80) clearInterval(h); return; } clearInterval(h);
    if (!/^(A1|A2|B1)(LS|RW)/.test(b)) return;
    var c = D.createElement('style'); c.id = 'VA-ONHAEM-css'; c.textContent = CSS; (D.head || D.documentElement).appendChild(c);
    [].forEach.call(ds, function (s) { try { lam(s); } catch (e) {} });
  }, 250);
})();

/* ── khoi_thanhbuocb1.js ── */
/* ==VA-THANHBUOCB1-24-12== TRANG EM B1: thanh bước «1 · frame ✓ | 2 · prepare | 3 · explain · 3 students | 4 · check» nằm gọn MỘT hàng.
   Đo 24/12: 275 slide ở 74 trang B1 (nói, viết, nhận xét) mở ra là gặp bốn dòng bước xếp chồng, cao khoảng 175 px trên điện thoại, 125 px trên laptop;
   hình và việc của em bị đẩy xuống dưới màn đầu. Trên deck thầy bốn ô ấy vốn nằm một hàng; trang em có luật chung «điện thoại thì mọi lưới về một cột» nên chúng bị xếp chồng.
   Sửa: một hàng. Điện thoại chỉ bước đang làm hiện đủ chữ, bước khác còn số và dấu ✓ (nhãn «Step 2 of 4 · prepare» ngay dưới vẫn nói đủ). A1, A2 đã có thanh bước gọn riêng nên không đụng.
   Chỉ cách hiện; không đụng chữ, câu, khoá, nút nộp, deck thầy.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_thanhbuocb1.js → site/khoi-chung-tq.js (va_tratu_that.py). */
(function (D) {
  var id = 'VA-THANHBUOCB1-24-12', P = 'html body.student[data-lesson^="B1"] #page ', css =
      P + '.tbB1{display:flex!important;gap:6px!important;margin:0 0 .75rem!important}'
    + P + '.tbB1>div{flex:1 1 0;min-width:0;display:flex!important;align-items:center;justify-content:center;text-align:center;font-size:16px!important;line-height:1.25!important;padding:5px 8px!important;border-width:1.5px!important;border-radius:10px!important}'
    + '@media (max-width:700px){'
    + P + '.tbB1>div{flex:0 0 auto!important;min-width:42px!important;min-height:32px;font-size:15px!important}'
    + P + '.tbB1>div.tbNay{flex:1 1 auto!important}'
    + P + '.tbB1>div:not(.tbNay) .tbChu{display:none}}';
  function gan() {   /* bundler thay <html> sau khi file chung chạy → gắn lại nếu mất */
    if (!D.body || !/^B1/.test(D.body.getAttribute('data-lesson') || '')) return;
    if (!D.getElementById(id)) { var st = D.createElement('style'); st.id = id; st.textContent = css; (D.head || D.documentElement).appendChild(st); }
    [].forEach.call(D.querySelectorAll('#page section.slide > .grid[style*="margin-bottom:0.25rem"]:not(.tbB1)'), function (g) {
      var o = [].slice.call(g.children), khop = o.map(function (x) { return x.children.length ? null : /^\s*(\d)\s*·\s*([\s\S]*?)\s*(✓?)\s*$/.exec(x.textContent); });
      if (o.length < 2 || khop.some(function (k, i) { return !k || +k[1] !== i + 1; })) return;   /* không đúng khuôn «1 · … 2 · …» thì để yên */
      o.forEach(function (x, i) {
        var k = khop[i], b = D.createElement('span'), c = D.createElement('span'); if (x.style.fontWeight === '800') x.classList.add('tbNay');
        b.textContent = k[1]; c.className = 'tbChu'; c.textContent = '\u00a0· ' + k[2]; x.textContent = ''; x.appendChild(b); x.appendChild(c);
        if (k[3]) { var v = D.createElement('span'); v.textContent = '\u00a0✓'; x.appendChild(v); }
      });
      g.classList.add('tbB1');
    });
  }
  gan(); setInterval(gan, 1000);
})(document);

/* ── khoi_phieuso.js ── */
/* ==VA-PHIEUSO-25-12== trang em: «📋 Phiếu tổng kết» và dòng «✓ Câu N em đã chắc rồi» gọi câu bằng số em THẤY trên slide, kèm số slide để em mở lại.
   Đo 25/12 (sothay.mjs): phiếu in MÃ CÂU trong máy (data-qn), nên bài LS Ch4 L3 ghi «Câu 21, Câu 13» trong khi trên slide là câu 1 và câu 4; em không tìm ra câu nào để làm lại. Mã câu phải giữ (bài nộp, khoá chấm, trang tiến bộ dùng),
   chỉ đổi chữ in ra. Số lấy từ huy hiệu .qno đứng ngay trước câu ấy trên slide; câu không có huy hiệu thì chỉ ghi slide. */
(function (W, D) {
  if (W.__phieuSo) return; W.__phieuSo = 1;
  var than = null;
  function ban() {                                                  /* mã câu → [số em thấy, slide] */
    var R = {};
    [].forEach.call(D.querySelectorAll('#page section.slide'), function (s, i) {
      var so = '';
      [].forEach.call(s.querySelectorAll('.qno, .qopt[data-q], .gap[data-a], .blank[data-w], .tfrow[data-ans]'), function (e) {
        if (e.matches('.qno')) { so = (e.textContent || '').trim(); return; }
        var k = e.closest('[data-qn]'), q = k && k.getAttribute('data-qn'); if (q && !R[q]) R[q] = [so, i + 1];
      });
    });
    return R;
  }
  function chu(goc, ngan) {
    var R = null, w = D.createTreeWalker(goc, 4), n, m;
    while ((n = w.nextNode())) {
      m = /^(\s*(?:\u2713\s*)?)Câu (\d+)(?= (?:— em chọn|· |em đã chắc))/.exec(n.nodeValue || ''); if (!m) continue;
      R = R || ban(); var v = R[m[2]]; if (!v) continue;
      n.nodeValue = m[1] + (v[0] ? 'Câu ' + v[0] + (ngan ? '' : ' (slide ' + v[1] + ')') : 'Câu ở slide ' + v[1]) + n.nodeValue.slice(m[0].length);
    }
  }
  var O = new MutationObserver(function (ds) {
    ds.forEach(function (d) { [].forEach.call(d.addedNodes, function (e) {
      if (e.nodeType !== 1) return;
      if (e.id === 'hetNoDai') chu(e, true); else if (e.querySelector('[data-p-chep]')) chu(e, false);
    }); });
  });
  function gan() { if (than === D.body || !D.body) return; than = D.body; O.disconnect(); O.observe(than, { childList: true }); }   /* trang bài dựng lại cả cây sau khi tệp này chạy, nên soát lại theo nhịp */
  gan(); setInterval(gan, 1200);
})(window, document);

/* ── khoi_duetdt.js ── */
/* ==VA-DUETDT-25-12== TRANG EM · năm chỗ Duet soi 25/12 (C1 C2 C3 C4 C6), chủ yếu trên điện thoại. Mỗi mục đứng riêng giữa hai dấu «mục», bỏ lẻ được (va_duet_viec3.py --chi).
   Chỉ đổi cách bày: không đổi chữ của bài, câu, khoá, điểm, thứ tự slide. Bundler thay cả <html> sau khi file chung chạy → kiểu chữ gắn lại theo nhịp.
   Nguồn: khoi_duetdt.js → site/khoi-chung-tq.js (va_tratu_that.py) · bài kiểm: do_man_chromium/t_duetdt.mjs */
(function (W, D) {
  if (!D || W.__duetDt) return; W.__duetDt = 1;
  var CSS = '', NHIP = [], P = 'html:root body.student #page#page ', HEP = '@media (max-width:767px)';
  function laEm() { return !!(D.body && D.body.classList.contains('student')); }
  function thay(e) { if (!e) return false; var s = W.getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && e.getClientRects().length > 0; }

  /* mục C1: Dictation, Word Hunt vòng 1 (vòng chơi trên lớp) mở bằng link lớp: lời dặn bảo bấm ▶ ×2 mà nút ấy chỉ có ở bản ở nhà → thêm một dòng nhỏ kèm nút cho em nghỉ học. Thầy đã cho chơi (dictMot / dictXong) thì dòng ấy ẩn. */
  CSS += '.ddVang{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:10px 0 12px;padding:8px 12px;border:1px dashed rgba(248,201,92,.75);border-radius:12px;color:#fde9b4;font-size:16px;line-height:1.35;font-weight:600;text-align:left}'
    + '.ddVang button{min-height:44px;padding:4px 16px;border:2px solid #f8c95c;border-radius:999px;background:transparent;color:#f8c95c;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer}'
    + 'section.slide.dictMot .ddVang,section.slide.dictXong .ddVang{display:none!important}';
  NHIP.push(function () {
    var nha = false; try { nha = W.__oNha === true || new URLSearchParams(location.search).get('nha') === '1'; } catch (e) {}
    if (nha || !(/^hoc-(a1|a2|b1)-/.test(location.pathname.split('/').pop() || '') || W.__veNhaThu)) return;
    var S = [].slice.call(D.querySelectorAll('#page section.slide')), moc = -1;
    S.forEach(function (s, i) { if (moc < 0 && /Bài tập về nhà/.test(s.getAttribute('data-label') || '')) moc = i; });
    S.forEach(function (s, i) {
      if (i >= moc || !s.classList.contains('dictSlide') || s.querySelector('.ddVang')) return;
      var r = s.querySelector('.dictRow'); if (!r) return; var k = r.parentNode;
      var o = D.createElement('div'), t = D.createElement('span'), b = D.createElement('button');
      o.className = 'ddVang'; t.textContent = 'Em nghỉ buổi này? Mở bản ở nhà để tự làm.'; b.type = 'button'; b.textContent = '🏠 Mở bản ở nhà';
      b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var u = new URL(location.href); u.searchParams.set('nha', '1'); u.hash = '#' + (i + 1); location.href = u.toString(); });
      o.appendChild(t); o.appendChild(b); k.parentNode.insertBefore(o, k);
    });
  });
  /* hết mục C1 */

  /* mục C2: slide nghe, ba nút 🖍 ↶ 🧽 vào hàng nút của thanh nghe, bên trái chip tên, hết đè chữ. Điện thoại: bình thường chỉ hiện 🖍; bật bút thì chip tên nhường chỗ cho đủ ba nút, tắt bút thì chip về lại. */
  CSS += 'html body.btHang #vaButHop#vaButHop#vaButHop{top:var(--btTop)!important;right:var(--btPhai)!important;bottom:auto!important;left:auto!important;transform:none!important;flex-direction:row!important;gap:6px!important}'
    + 'html body.btHang #vaButHop#vaButHop button{width:38px;height:38px}'
    + '@media (max-width:380px){html body.btHang #vaButHop#vaButHop#vaButHop{gap:3px!important}html body.btHang #vaButHop#vaButHop button{width:34px;height:34px}}'
    + 'html:root body.student.btHang.vaButCo #abar#abar#abar .ab1{padding-right:0!important}'
    + HEP + '{html body.btHang:not(.vaButOn) #vaButHop#vaButHop button:not([data-vato="but"]){display:none}'
    + 'html body.btHang.vaButOn #abar#abar #nutVaoLop2{visibility:hidden}html body.btHang #abar#abar .ab2 #nutVaoLop2{max-width:var(--btChip,46vw)}}';
  function but() {
    var B = D.body; if (!laEm()) return;
    var h = D.getElementById('vaButHop'), a = D.getElementById('abar'), c = D.getElementById('nutVaoLop2'), hg = a && a.querySelector('.ab2');
    var co = !!(h && hg && c && B.classList.contains('vaButCo') && thay(a) && c.getClientRects().length && D.querySelector('#page > section.slide.on.lws'));
    if (B.classList.contains('btHang') !== co) B.classList.toggle('btHang', co); if (!co) return;
    function dat(k, v) { if (B.style.getPropertyValue(k) !== v) B.style.setProperty(k, v); }
    var r = hg.getBoundingClientRect(), hep = W.innerWidth < 768, tu = r.left;
    [].forEach.call(hg.children, function (x) { if (x !== c && thay(x)) tu = Math.max(tu, x.getBoundingClientRect().right); });
    if (hep) dat('--btChip', Math.max(60, Math.floor(r.right - tu - 38 - 16)) + 'px');
    var q = c.getBoundingClientRect(), mo = hep && B.classList.contains('vaButOn');
    dat('--btTop', Math.round((r.top + r.bottom) / 2 - 19) + 'px');
    dat('--btPhai', Math.round(D.documentElement.clientWidth - (mo ? r.right : q.left - 8)) + 'px');
  }
  NHIP.push(but); D.addEventListener('slidedoi', function () { setTimeout(but, 60); }); W.addEventListener('resize', but);
  D.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('#vaButHop')) setTimeout(but, 0); });
  /* hết mục C2 */

  /* mục C3: thanh nghe in sẵn «2:49» khi tiếng chưa nạp (con số nằm cứng trong khung trang, bài nào cũng vậy) → «--:--» tới khi biết độ dài thật; máy nghe tự ghi số đúng khi phát. */
  NHIP.push(function () { var a = D.getElementById('au'), d = D.getElementById('adur'); if (a && d && !(a.duration > 0) && d.textContent !== '--:--') d.textContent = '--:--'; });
  /* hết mục C3 */

  /* mục C4: chữ em gõ và chữ quanh ô điền nằm sát vạch của ô (trước cách vạch 14px, dấu chấm sau ô như treo lơ lửng) · ô bấm từ còn một vạch. Chiều cao ô giữ nguyên. */
  CSS += P + 'input.gap{padding-top:.62em;line-height:1.25}'
    + P + '.blank{align-items:flex-end;line-height:1.3;padding-bottom:.1em}' + P + '.blank:not(.filled):not(.ok):not(.bad){color:transparent}';
  /* hết mục C4 */

  /* mục C6: khi máy thu chữ cho slide vừa màn, lời dặn và nút co theo tới 8,8px → không nhỏ hơn 12px (chỉ màn hẹp). Lời dặn chữa bài nghe là chỗ nhỏ nhất: 13px. */
  CSS += HEP + '{' + P + '.clChiDan{font-size:max(13px,1.0625rem)}' + P + 'button.goiYNut{font-size:max(13px,1.25rem)}'
    + P + 'section.slide[data-label="✍ Use what you heard"] button.goiYNut{font-size:max(13px,.7em)!important}' + P + 'section.slide[data-label="✍ Use what you heard"] .uwBuoc{font-size:max(12px,.68em)!important}'
    + P + 'section.slide .kcDong button{font-size:max(12px,1.3rem)!important}}';
  /* hết mục C6 */

  function kieu() { if (!CSS || !laEm()) return; var st = D.getElementById('VA-DUETDT-css'); if (!st) { st = D.createElement('style'); st.id = 'VA-DUETDT-css'; st.textContent = CSS; (D.head || D.documentElement).appendChild(st); } }
  function nhip() { kieu(); NHIP.forEach(function (f) { try { f(); } catch (e) {} }); }
  nhip(); D.addEventListener('DOMContentLoaded', nhip); setInterval(nhip, 500);
})(window, document);

/* ── khoi_goiycuon.js ── */
/* ==VA-GOIYCUON-25-12== TRANG EM · nút «💡 Gợi ý» (gói 102, K6) và chip tên ở máy hẹp
   ① Bấm nút mà mọi gợi ý vừa mở đều nằm ngoài màn hay dưới thanh nút → trang tự kéo vừa đủ để thấy gợi ý gần nhất; đã thấy một gợi ý thì trang đứng yên; tắt gợi ý thì không kéo.
   ② Slide mà nút đứng trên cả nhãn slide (không có khung ghi chú, tiêu đề nằm trong một hàng riêng: A2 LS Ch2 L3 slide 12) → nút đứng ngay trước gợi ý nó mở.
   ③ Máy rộng tới 380px, thanh nghe của slide nghe: chip tên chỉ còn hình và «…» → thu khoảng đệm ba nút bên trái, bỏ hình trong chip, còn chỗ cho tên; tới 300px thì chip nhường hẳn chỗ, không thì nút 🖍 đè lên Transcript.
   ④ Điện thoại: dòng «🎧 Bấm vào số câu để nghe lại…» bị chia ba cột chữ → về một dòng chạy liền.
   Chỉ cách bày, không đổi chữ, câu, khoá. Nút tự chặn click lan ra ngoài nên phải nghe ở pha bắt (capture). Nguồn: khoi_goiycuon.js → site/khoi-chung-tq.js (va_tratu_that.py) · bài kiểm: do_man_chromium/t_goiycuon.mjs */
(function (W, D) {
  if (!D || W.__goiYCuon) return; W.__goiYCuon = 1;
  function laEm() { return !!(D.body && D.body.classList.contains('student')); }
  function thay(e) { if (!e) return false; var s = W.getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && e.getClientRects().length > 0; }
  function keo() {
    var s = D.querySelector('#page > section.slide.on'); if (!s || !D.body.classList.contains('goiYBat')) return;
    var tren = 8, duoi = W.innerHeight - 8, a = D.getElementById('abar'), n = D.getElementById('nav');
    if (thay(a)) tren = Math.max(tren, a.getBoundingClientRect().bottom + 8); if (thay(n)) duoi = Math.min(duoi, n.getBoundingClientRect().top - 8);
    var L = [].filter.call(s.querySelectorAll('.goiY'), thay).map(function (x) { return x.getBoundingClientRect(); }).filter(function (r) { return r.height > 4 && r.width > 4; });
    if (!L.length || L.some(function (r) { return r.top >= tren - 4 && Math.min(r.bottom, r.top + 40) <= duoi + 4; })) return;
    var lech = L.map(function (r) { return r.top < tren ? r.top - tren - 60 : Math.min(r.bottom - duoi + 8, r.top - tren - 60); }).sort(function (x, y) { return Math.abs(x) - Math.abs(y); })[0];
    var em = false; try { em = W.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    W.scrollBy({ top: lech, behavior: em ? 'auto' : 'smooth' });
  }
  D.addEventListener('click', function (e) { if (laEm() && e.target && e.target.closest && e.target.closest('button.goiYNut')) setTimeout(keo, 90); }, true);
  function dat() {
    [].forEach.call(D.querySelectorAll('#page > section.slide > button.goiYNut:first-child'), function (b) {
      var g = b.parentNode.querySelector('.goiY'); if (!g || g.parentNode === b.parentNode) return;
      g.parentNode.insertBefore(b, g); b.style.order = W.getComputedStyle(g).order; b.style.gridColumn = '1 / -1'; b.style.justifySelf = 'start'; b.style.margin = '.2rem 0 0';
    });
  }
  var CSS = '@media (max-width:767px){html:root body.student #page#page .clChiDan{display:block}}'   /* ④ */
    + '@media (max-width:380px){html:root body.student.btHang #abar#abar .ab2{gap:6px!important}html:root body.student.btHang #abar#abar .ab2 button:not(#nutVaoLop2){padding-left:7px!important;padding-right:7px!important}'
    + 'html:root body.student.btHang #abar#abar .ab2 #nutVaoLop2{padding-left:8px!important;padding-right:8px!important}html:root body.student.btHang #abar#abar .ab2 #nutVaoLop2 .cbHinh{display:none}}'
    + '@media (max-width:300px){html:root body.student.btHang:not(.vaButOn) #abar#abar .ab2 #nutVaoLop2{max-width:0!important;padding:0!important;border:0!important;visibility:hidden!important}}';
  function chip() {   /* hình đầu chip gói vào một thẻ để ẩn được ở máy hẹp; chữ không đổi */
    var c = D.getElementById('nutVaoLop2'); if (!c || c.querySelector('.cbHinh')) return; var t = c.firstChild; if (!t || t.nodeType !== 3) return;
    var m = /^(\s*(?:\p{Extended_Pictographic}|\u200d|\ufe0f|[\u{1F3FB}-\u{1F3FF}])+\s*)(\S.*)$/su.exec(t.data); if (!m) return;
    var h = D.createElement('span'); h.className = 'cbHinh'; h.textContent = m[1]; t.data = m[2]; c.insertBefore(h, t);
  }
  function nhip() { if (!laEm()) return; if (!D.getElementById('VA-GOIYCUON-css')) { var st = D.createElement('style'); st.id = 'VA-GOIYCUON-css'; st.textContent = CSS; (D.head || D.documentElement).appendChild(st); } try { dat(); if (W.innerWidth <= 380) chip(); } catch (e) {} }
  nhip(); D.addEventListener('DOMContentLoaded', nhip); setInterval(nhip, 700);
})(window, document);

/* ── khoi_mannho.js ── */
/* ==VA-MANNHO-25-12== BẢN THỬ (gói K6, việc 10) · trang em trên điện thoại MÀN HẸP hoặc để CHỮ TO: mọi thứ nằm trong mép màn.
   Máy 360 để cỡ chữ 1,15 thì trang còn 313px bề ngang, để 1,3 còn 277px. Đo 25/12 trên 69 trang A2, 1.391 slide mỗi cỡ:
   ① Ngôi sao thứ 5 của bình chọn cuối bài nằm ngoài mép màn ở cả 68 bài (277px): năm ô sao không chịu co. Nay ≤ 340px thì ô co lại.
   ② Thanh nút dưới ở 277px: 📤 Nộp bị cắt 14 tới 23px. ③ Dải bốn bước ① tới ④ đẩy trang rộng ra: hết chỗ thì xuống hàng.
   ④ Tên bài ở slide đầu có chữ dài hơn màn: cỡ chữ theo bề ngang màn. ⑤ Mười một slide lẻ (bảng, biểu đồ, tranh) và ô game Nối từ.
   Chỉ CSS; không đổi chữ, câu, khoá, thứ tự; màn trên 420px không đổi gì; deck thầy không dính. Phần 💡 Gợi ý và chip tên là khối khoi_goiycuon.js của việc 3. Đo: do_man_chromium/do_mannho.mjs */
(function (W, D) {
  if (!D || W.__manNho) return; W.__manNho = 1;
  var id = 'VA-MANNHO-css', P = 'html:root body.student #page#page section.slide ';
  function ap(ds, luat) { return ds.split(',').map(function (x) { return P + x; }).join(',') + '{' + luat + '}'; }
  var HAI = 'grid-template-columns:repeat(2,minmax(0,1fr))!important', MOT = 'grid-template-columns:minmax(0,1fr)!important';
  var CSS = '@media (max-width:420px){' + ap('.uwBuoc', 'flex-wrap:wrap!important') + '}'
    /* tên bài: chữ dài nhất cả khoá («Comparisons») rộng 6,2 lần cỡ chữ */
    + '@media (max-width:380px){html:root body.student #page#page section.slide[data-label="Title"] h1{font-size:13.4vw!important}}'
    + '@media (max-width:340px){'
    + ap('.saoHang', 'gap:5px!important') + ap('.saoHang .pollBtn.saoBtn', 'min-width:0!important;flex:1 1 0!important;padding-left:0!important;padding-right:0!important')
    /* A2 LS Ch5 L2: sáu tranh cây cầu · RW Ch1 L2: bảng từ nối · RW Ch5 L4: bảng toà nhà · RW Ch2 L4: biểu đồ thanh (nhãn lên dòng riêng, thanh có chỗ để hiện) */
    + ap('.hdHai,.h6Bang,.h6Bang .h6G,.skCot,.smHai', MOT) + ap('.hgChon.hdCau,.hdCau', HAI) + ap('.hdCau .hgNut', 'min-width:0!important') + ap('.h6Bang svg,.hdCau svg', 'max-width:100%!important')
    + ap('.cnBang', 'grid-template-columns:auto minmax(0,1fr)!important') + ap('.cnBang .cnDung', 'white-space:normal!important')
    + ap('.tvBar', 'grid-template-columns:minmax(0,1fr) auto!important') + ap('.tvBar > :first-child', 'grid-column:1/-1!important') + ap('.tvTruc', 'grid-template-columns:0 minmax(0,1fr) 57px!important')
    + ap('.h6Tb', 'font-size:12px!important') + ap('.h6Tb th,.h6Tb td', 'padding-left:3px!important;padding-right:3px!important;white-space:normal!important')
    + ap('.hgBa', 'grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important') + ap('.hgBa .hgThe', 'min-width:0!important;padding-left:4px!important;padding-right:4px!important;font-size:12.5px!important')
    + ap('.crow select.gap', 'min-width:0!important;max-width:100%!important') + ap('.tvNuoc', 'grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important') + ap('.tvNuoc > div', 'padding-left:3px!important;padding-right:3px!important') + ap('.stop .n', 'min-width:0!important;white-space:normal!important;font-size:14px!important')
    + '}@media (max-width:300px){'
    + ap('.nlHai', MOT) + ap('.s10Buoc', HAI) + ap('.s10Buoc > li', 'font-size:15px!important;padding-left:8px!important;padding-right:6px!important')
    + ap('.ntLuoi', HAI) + ap('.ntLuoi .ntThe', 'min-width:0!important;padding-right:4px!important;padding-left:4px!important;font-size:14px!important')
    /* thanh nút dưới: nút 📤 Nộp bị cắt 14px ở mép phải */
    + 'html:root body.student #nav#nav#nav{padding-left:3px!important;padding-right:3px!important;gap:1px!important}html:root body.student #nav#nav#nav #theoNut#theoNut{min-width:40px!important;width:40px!important;margin-left:0!important}html:root body.student #nav#nav#nav button.nv{min-width:34px!important;width:34px!important}html:root body.student #nav#nav#nav #cSet#cSet{min-width:36px!important;width:36px!important}html:root body.student #nav#nav#nav .pg{padding:0!important;font-size:13px!important}html:root body.student #nav#nav#nav #cSend#cSend{padding-left:5px!important;padding-right:5px!important}'
    + '}';
  function laEm() { return !!(D.body && D.body.classList.contains('student')); }
  function gan() { if (!laEm() || D.getElementById(id)) return; var st = D.createElement('style'); st.id = id; st.textContent = CSS; (D.head || D.documentElement).appendChild(st); }
  gan(); setInterval(gan, 900);   /* bundler thay cả <html> sau khi file chung chạy → gắn lại */
  try { new MutationObserver(gan).observe(D, { childList: true }); } catch (e) {}
})(window, document);

/* ── khoi_duoitu.js ── */
/* ==VA-DUOITU-25-12== TRANG EM · ô gõ chữ: em gõ đúng từ mà sai đuôi (-s · -es · -ed · -ing · 's) thì lúc máy báo sai có thêm dòng «Almost! Check the ending» và tô đúng phần đuôi (M4 kế hoạch đêm 25/12; L5: em nghe ra chữ mà ghi sai đuôi, vd lies → lied, end → ends).
   VẪN TÍNH SAI: chỉ thêm một dòng chữ, không đụng khoá, điểm, bài gửi. Không báo sớm: chỉ hiện khi trang đã cho em biết câu ấy sai:
     ở nhà: ô mang dấu sai .sc-no · trên lớp: em đã nộp và thầy đã công bố đúng câu ấy (W.__congLo) · Dictation: dòng «✗ Chưa đúng» của trò chơi · hộp 💡 Vì sao: dưới dòng «Đáp án».
   Chỉ nhận ô em GÕ (input.gap), từng chữ một, cụm nhiều từ thì lệch đúng một từ. Cặp trông giống mà khác nghĩa (new · news, see · seed) nằm ở KHAC. Nguồn: khoi_duoitu.js → site/khoi-chung-tq.js (va_tratu_that.py) · bài kiểm: t_duoitu.js, do_man_chromium/t_duoitu.mjs */
(function (W, D) {
  if (!D || W.__duoiTu) return; var BAT = /^hoc-a2-/;   /* mới soát khoá của A2; bật khoá khác thì chạy quet_duoitu.js trên khoá ấy trước */
  /* cặp trông như khác đuôi mà khác nghĩa: soát tay 25/12 từ mọi khoá của 68 bài A2 ghép với 60.000 chữ hay gặp */
  var KHAC = {}; 'evening|even evening|evens evenings|even evenings|evens morning|morn new|news good|goods good|gooding fee|feed see|seed sees|seed seeing|seed the|thing star|stared star|staring stars|stared stars|staring united|unit united|units short|shorts sweet|sweets safe|safes not|noted not|noting not|notting wind|winding winds|winding long|longing long|longed doing|doe losing|los wedding|wed wedding|weds cities|citing city|citing policy|policing story|storing stories|storing flying|fling fly|fling ready|reading losing|loss'.split(' ').forEach(function (x) { KHAC[x] = 1; });
  function chuanD(t) { return String(t || '').trim().toLowerCase().replace(/[‘’ʼ´`]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); }
  function dang(b) {
    var R = [b], c = b.slice(-1), phu = /[^aeiou]$/.test(b), e = /[^e]e$/.test(b), cvc = /[^aeiou][aeiou][^aeiouwxy]$/.test(b);
    if (/(s|x|z|ch|sh)$/.test(b)) R.push(b + 'es'); else if (/[^aeiou]y$/.test(b)) R.push(b.slice(0, -1) + 'ies'); else { R.push(b + 's'); if (c === 'o') R.push(b + 'es'); }
    if (c === 'e') R.push(b + 'd'); else if (/[^aeiou]y$/.test(b)) R.push(b.slice(0, -1) + 'ied'); else { R.push(b + 'ed'); if (cvc) R.push(b + c + 'ed'); }
    if (/ie$/.test(b)) R.push(b.slice(0, -2) + 'ying'); else if (e) R.push(b.slice(0, -1) + 'ing'); else { R.push(b + 'ing'); if (cvc) R.push(b + c + 'ing'); }
    R.push(b + "'s"); if (c === 's') R.push(b + "'"); else R.push(b + "s'"); return R;
  }
  function goc(w) {   /* mọi từ gốc có thể có của w */
    var G = [w], m; function g(x) { if (x.length >= 3 || x === 'go' || x === 'do') G.push(x); }
    if ((m = /^(.+)'s?$/.exec(w))) { g(m[1]); if (/s$/.test(m[1])) g(m[1].slice(0, -1)); }
    if ((m = /^(.+)ies$/.exec(w)) || (m = /^(.+)ied$/.exec(w))) { g(m[1] + 'y'); g(m[1] + 'ie'); }
    if ((m = /^(.+)es$/.exec(w))) { g(m[1]); g(m[1] + 'e'); } else if ((m = /^(.+)s$/.exec(w))) g(m[1]);
    if ((m = /^(.+)ed$/.exec(w)) || (m = /^(.+)ing$/.exec(w))) { g(m[1]); g(m[1] + 'e'); if (/([^aeiou])\1$/.test(m[1])) g(m[1].slice(0, -1)); }
    if ((m = /^(.+)ying$/.exec(w))) g(m[1] + 'ie');
    return G;
  }
  function vung(b) {   /* đuôi em hay ghép sai chính tả: countrys, carryed, comeing, stoped */
    return [b + 's', b + 'ed', b + 'ing'].concat(/y$/.test(b) ? [b.slice(0, -1) + 'ys', b.slice(0, -1) + 'is', b.slice(0, -1) + 'ing'] : []);
  }
  function mot(v, k) {
    if (v === k || !/^[a-z][a-z'-]*$/.test(v) || !/^[a-z][a-z'-]*$/.test(k)) return false; if (KHAC[v + '|' + k] || KHAC[k + '|' + v]) return false;
    return goc(v).concat(goc(k)).some(function (b) { if (b.length < 3 && b !== 'go' && b !== 'do') return false; var D = dang(b); return D.indexOf(k) > -1 && (D.indexOf(v) > -1 || vung(b).indexOf(v) > -1); });
  }
  function ganDung(v, khoa) {
    v = chuanD(v); if (!v) return null; var K = String(khoa || '').split('|').map(chuanD); if (K.indexOf(v) > -1) return null;
    for (var i = 0; i < K.length; i++) { var a = v.split(' '), b = K[i].split(' '), khac = -1, n = 0; if (a.length !== b.length) continue; for (var j = 0; j < a.length; j++) if (a[j] !== b[j]) { n++; khac = j; } if (n === 1 && mot(a[khac], b[khac])) return { em: a[khac], dung: b[khac] }; }
    return null;
  }
  W.__duoiTu = { ganDung: ganDung };
  if (!BAT.test(((W.location && location.pathname) || '').split('/').pop() || '')) return;
  function oNha() { try { if (W.__oNha) return true; } catch (e) {} return /[?&]nha=1(&|$)/.test(location.search || ''); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function to(em, dung) { var i = 0; while (i < em.length && i < dung.length && em[i] === dung[i]) i++; function m(w, t) { return esc(w.slice(0, i)) + (w.length > i ? '<' + t + '>' + esc(w.slice(i)) + '</' + t + '>' : ''); } return '<span class="dtEm">' + m(em, 's') + '</span> → <span class="dtDung">' + m(dung, 'u') + '</span>'; }
  function cau(x) { return '🔎 <b>Almost! Check the ending:</b> ' + x.map(function (o) { return to(o.em, o.dung); }).join(' · '); }
  function lo(kh) { try { var C = W.__congLo; return !!(C && typeof C.daLo === 'function' && C.daLo(kh) && (typeof C.nop !== 'function' || C.nop(kh))); } catch (e) { return false; } }
  function daBao(g, kh) {   /* trang đã cho em biết ô này sai chưa */
    if (g.classList.contains('sc-no')) return true; if (kh.querySelector('.dictPH.dphSai')) return true; if (oNha()) return false;
    try { if (typeof W.__dangLuyenLai === 'function' && W.__dangLuyenLai()) return false; } catch (e) {} return lo(kh);
  }
  function css() {
    if (D.getElementById('VA-DUOITU-css')) return; var st = D.createElement('style'); st.id = 'VA-DUOITU-css';
    st.textContent = '.dtGan{display:block;clear:both;margin:6px 0 2px;padding:6px 12px;border-left:4px solid #f8c95c;border-radius:8px;background:rgba(248,201,92,.12);color:#fde9b4;font-size:max(15px,.8em);line-height:1.45;font-weight:600;text-align:left}.dtGan b{color:#f8c95c}.dtGan s{color:#ff9d8f;text-decoration-thickness:2px}.dtGan u{color:#5fe39a;font-weight:800;text-underline-offset:3px}.dtGan .dtDung,.dtGan .dtEm{white-space:nowrap}';
    (D.head || D.documentElement).appendChild(st);
  }
  function mocO() {
    var s = D.querySelector('#page > section.slide.on'); if (!s) return; var K = [];
    [].forEach.call(s.querySelectorAll('input.gap[data-a]:not([data-chat-a])'), function (g) { var kh = (g.closest && g.closest('.qitem,.crow,.tfrow')) || g.parentNode; if (kh && K.indexOf(kh) < 0) K.push(kh); });
    K.forEach(function (kh) {
      var x = [], d = null, i; [].forEach.call(kh.querySelectorAll('input.gap[data-a]:not([data-chat-a])'), function (g) { if (g !== D.activeElement && daBao(g, kh)) { var r = ganDung(g.value, g.getAttribute('data-a')); if (r) x.push(r); } });
      for (i = 0; i < kh.children.length; i++) if (kh.children[i].classList.contains('dtGan')) d = kh.children[i];
      if (!x.length) { if (d) kh.removeChild(d); return; } var h = cau(x);
      if (!d) { css(); d = D.createElement('div'); d.className = 'dtGan'; d.setAttribute('aria-live', 'polite'); kh.appendChild(d); } if (d.__h !== h) { d.innerHTML = h; d.__h = h; } if (d.nextElementSibling) kh.appendChild(d);
    });
  }
  function hopVi() {   /* hộp 💡 Vì sao: «Em viết: <b>…</b>» và «Đáp án: <b>…</b>» là hai dòng liền nhau */
    var L = D.querySelectorAll('[data-visao-hop]'), i; for (i = 0; i < L.length; i++) {
      var h = L[i]; if (h.querySelector('.dtGan') || !/Đáp án:/.test(h.textContent || '')) continue; var em = null, da = null;
      [].forEach.call(h.querySelectorAll('div > b'), function (b) { var t = (b.previousSibling && b.previousSibling.nodeType === 3 && b.previousSibling.data || '').trim(); if (t === 'Em viết:') em = b.textContent; else if (t === 'Đáp án:' && em != null && !da) da = b; });
      var r = da && ganDung(em, da.textContent); if (!r) continue; css(); var d = D.createElement('div'); d.className = 'dtGan'; d.innerHTML = cau([r]); da.parentNode.insertAdjacentElement('afterend', d);
    }
  }
  function nhip() { try { if (D.body && D.body.classList.contains('student')) { mocO(); hopVi(); } } catch (e) {} }
  setInterval(nhip, 500); D.addEventListener('click', function () { setTimeout(nhip, 60); }, true);
})(window, document);

/* ── khoi_detu.js ── */
/* ── khoi_detu.js ── */
/* ==VA-DETU-25-12== CHỮ CỦA ĐỀ: em chạm chữ gạch chấm trong đề (statement, passage, NOT GIVEN…) → ô nhỏ: chữ · 🔊 · nghĩa Việt ≤ 28 ký tự.
   Bản thử gói K1 (kế hoạch đêm 25/12), máy sinh: dung_detu.py + bang_chu_de.tsv. CHỈ trang em A2. Nhìn như từ gạch chấm trong bài đọc (VA-CHAMTU) để em khỏi học thêm nút.
   · Chỉ gạch trong ĐỀ (lệnh, đầu nhóm câu, câu hỏi). KHÔNG gạch: bài đọc, lời thoại, phương án, nút, ô gõ, thẻ từ, trò chơi, slide mở đầu, câu «Find the word that means».
   · Mỗi chữ gạch MỘT lần một slide (lần đầu gặp) cho đỡ rối. Chữ là từ mới của chính bài (.vcard) thì không gạch trong câu chấm: câu ấy đang kiểm nó.
   · Đang bật 📖 Tra từ mà chạm chữ của đề → hiện nghĩa theo đề (từ điển chung ghi organizer = người tổ chức, scan = quét mã).
   · Chỉ bọc chữ trong span, không đổi chữ nào: textContent của câu y nguyên. Tắt tạm: ?detu=0 */
(function () {
  var W = window, D = document; if (W.__deTu) return;
  if (/[?&]detu=0/.test(location.search)) return;
  var CHI_NHA = true;   /* đợt đầu chỉ bật Ở NHÀ (mỗi buổi dạy chỉ thử một điều mới); thầy cho lên lớp thì đổi thành false. Thử trên lớp: ?detu=1 */
  function duoc() { return /^A2/.test(ma()) && (!CHI_NHA || !!W.__oNha || /[?&](nha=1|detu=1)/.test(location.search)); }
  var BANG = [["ONE WORD AND/OR A NUMBER", "one word and/or a number", "một từ, một số, hoặc cả hai", "", "c"], ["agree with the passage", "agrees? with the (?:passage|text)", "đúng như bài đọc nói", "", "c"], ["from across the water", "from across the water", "nhìn từ bờ bên kia", "", "c"], ["opened to the public", "open(?:ed)? to the public", "mở cửa cho mọi người vào", "", "c"], ["adverb of frequency", "adverbs? of frequency", "always, often, never …", "", "c"], ["industrial farming", "industrial (?:farming|agriculture)", "làm ruộng kiểu nhà máy", "", "c"], ["electronic devices", "electronic devices", "máy điện tử", "", "c"], ["Matching headings", "matching headings", "chọn tên cho từng đoạn", "", ""], ["in your own words", "in your own words", "bằng lời của em", "", ""], ["civil engineering", "civil engineering", "nghề xây cầu, đường, nhà", "", "c"], ["intensive farming", "intensive farm(?:s|ing)", "trồng thật nhiều, dùng máy", "", "c"], ["private companies", "private companies", "công ty tư nhân", "", "c"], ["graduate students", "graduate students", "sinh viên học cao học", "", "c"], ["personal details", "personal details", "thông tin riêng của mình", "", "c"], ["customers’ needs", "customers’ needs", "điều khách hàng cần", "", "c"], ["would you rather", "would you rather", "em thích cái nào hơn", "", "c"], ["renewable energy", "renewable energy", "điện từ nắng, gió, nước", "/rɪˈnuːəbəl ˈɛnərdʒi/", "c"], ["industrial farms", "industrial farms?", "nông trại kiểu nhà máy", "", "c"], ["the text agrees", "the text agrees", "bài đọc có nói đúng như vậy", "", ""], ["which statement", "which statement", "câu nói nào, ý nào", "", ""], ["past participle", "past participles?", "cột 3: worked, done, gone", "", ""], ["present perfect", "present perfect", "have / has + động từ cột 3", "", "k"], ["extreme poverty", "extreme poverty", "rất nghèo", "", ""], ["food production", "food production", "việc làm ra thức ăn", "", "c"], ["Multiple choice", "multiple choice", "chọn một đáp án", "", "c"], ["best describes", "best describes", "nói đúng nhất về", "", ""], ["street vendors", "street vendors?", "người bán hàng rong", "/striːt ˈvɛndərz/", "c"], ["Capital letter", "capital letters?", "chữ cái viết hoa", "", ""], ["part of speech", "part of speech", "từ loại: danh từ, động từ…", "", "c"], ["power went out", "power went out|power failed", "mất điện", "", "c"], ["global warming", "global warming", "trái đất nóng lên", "/ˌɡloʊbəl ˈwɔːrmɪŋ/", "c"], ["building rules", "building rules", "luật xây nhà", "", "c"], ["Within minutes", "within minutes", "chỉ vài phút sau", "", "c"], ["Main Concourse", "Main Concourse", "sảnh lớn của nhà ga", "", "c"], ["the Foundation", "the foundation(?= gave)", "quỹ giúp người khác", "", "c"], ["civil engineer", "civil engineers?", "kỹ sư cầu, đường, nhà", "", "c"], ["moving effects", "moving effects", "hình, chữ chuyển động", "", "c"], ["length of time", "length of time", "khoảng thời gian", "", "c"], ["one comparison", "one comparison", "một câu so sánh hai thứ", "", "c"], ["puppet master", "puppet masters?", "người điều khiển con rối", "", "c"], ["organizations", "local organizations", "nhóm, tổ chức ở vùng ấy", "", "c"], ["spatial words", "spatial (?:words|phrases?)", "từ chỉ chỗ: next to, behind", "", "c"], ["nuclear power", "nuclear power", "điện hạt nhân", "", "c"], ["living things", "living things", "cây cối, con vật", "/ˈlɪvɪŋ θɪŋz/", "c"], ["spatial order", "spatial order", "tả theo chỗ: trái, phải…", "", "c"], ["mainly about", "mainly about", "chủ yếu nói về", "", "c"], ["according to", "according to", "theo (người ấy, bài) nói", "", "c"], ["contractions", "contractions?", "viết tắt: I’m, don’t", "", ""], ["correct form", "correct form", "dạng đúng của từ (ngữ pháp)", "", ""], ["bank account", "bank accounts?", "tài khoản ngân hàng", "", "c"], ["paid in cash", "paid in cash", "được trả bằng tiền mặt", "", "c"], ["social media", "social media", "mạng xã hội", "/ˌsoʊʃəl ˈmiːdiə/", "c"], ["come to life", "come to life", "trở nên sống động", "", "c"], ["scholarships", "scholarships?", "học bổng", "", "c"], ["presentation", "presentations?", "bài nói trước lớp", "/ˌpriːzenˈteɪʃn/", "c"], ["search terms", "search terms?", "chữ gõ để tìm trên mạng", "", "c"], ["Storytellers", "storytellers?", "người kể chuyện", "", "c"], ["cable-stayed", "cable-stayed", "treo bằng dây cáp", "/ˈkeɪbl steɪd/", "c"], ["construction", "construction", "việc xây dựng", "/kənˈstrʌkʃən/", "c"], ["stories tall", "stories tall", "tầng (nhà cao mấy tầng)", "", "c"], ["sequence map", "sequence maps?", "bảng ghi các bước", "", "c"], ["refugee camp", "refugee camps?", "chỗ ở của người chạy nạn", "", "c"], ["fewer deaths", "fewer deaths", "ít người chết hơn", "", "c"], ["strawberries", "strawberries", "dâu tây", "", "c"], ["similarities", "similarit(?:y|ies)", "điểm giống nhau", "", "c"], ["for a living", "for a living", "để kiếm sống", "", "c"], ["top producer", "top producer", "nơi làm ra nhiều nhất", "", "c"], ["architecture", "architecture", "cách thiết kế toà nhà", "/ˈɑrkɪtɛktʃər/", "c"], ["form letters", "form letters", "viết thành chữ cái", "", "c"], ["signal word", "signal (?:word|phrase)s?", "từ báo hiệu ý sắp nói", "", ""], ["credit card", "credit cards?", "thẻ tín dụng", "/ˈkredɪt kɑːrd/", "c"], ["payment app", "payment apps?", "ứng dụng trả tiền", "", "c"], ["rupee notes", "(?:rupee|old) notes", "tờ tiền giấy", "", "c"], ["not allowed", "not allowed", "không được phép", "", "c"], ["distracting", "distracting", "làm mất tập trung", "/dɪˈstræktɪŋ/", "c"], ["Exit ticket", "exit ticket", "câu chốt cuối buổi", "", ""], ["traditional", "traditional", "truyền thống", "/trəˈdɪʃənəl/", ""], ["go cashless", "(?:go(?:es|ing)? )?cashless", "không dùng tiền mặt nữa", "", "c"], ["punctuation", "punctuation", "dấu câu", "/ˌpʌŋktʃuˈeɪʃən/", "c"], ["programmers", "programmers?", "người viết phần mềm", "", "c"], ["second half", "second half", "nửa sau", "", "c"], ["restatement", "restatements?", "cách nói lại cùng ý", "/riˈsteɪtmənt/", "c"], ["superlative", "superlatives?", "so sánh nhất (hơn tất cả)", "/suˈpɜrlətɪv/", "c"], ["comparative", "comparatives?", "so sánh hơn (hai thứ)", "/kəmˈpærətɪv/", "c"], ["sustainable", "sustainabl[ey]", "tốt cho đất, nước, lâu dài", "/səˈsteɪnəbəl/", "c"], ["ear of corn", "ears? of corn", "bắp ngô", "", "c"], ["crop yields", "~crop yields?", "lượng rau, lúa thu được", "", "c"], ["for a while", "for a while", "trong một thời gian", "", "c"], ["electricity", "electricity", "điện", "/ɪˌlekˈtrɪsəti/", "c"], ["eye contact", "eye contact", "nhìn vào người nghe", "", "c"], ["rectangular", "rectangular", "hình chữ nhật", "/rɛkˈtæŋɡjələr/", "c"], ["opportunity", "opportunity", "cơ hội", "/ˌɒpəˈtjuːnəti/", "c"], ["on your own", "on your own", "tự làm một mình", "", "c"], ["prediction", "predictions?", "điều em đoán trước", "/prɪˈdɪkʃən/", ""], ["underlined", "underlined", "được gạch chân", "", "c"], ["definition", "definitions?", "câu giải nghĩa một từ", "/ˌdefɪˈnɪʃn/", ""], ["introduces", "introduces(?= the)", "mở đầu cho", "", "c"], ["comparison", "comparisons?", "so sánh, tìm điểm giống", "/kəmˈpærɪsn/", ""], ["quantifier", "quantifiers?", "từ chỉ nhiều hay ít", "/ˈkwɑntɪfaɪər/", ""], ["full forms", "full forms?", "viết đủ, không viết tắt", "", ""], ["permission", "permission", "sự cho phép", "/pərˈmɪʃən/", "c"], ["discussion", "discussions?", "buổi thảo luận", "/dɪˈskʌʃən/", "c"], ["hula dance", "hula dance", "điệu múa ở Hawaii", "", "c"], ["take place", "take place", "diễn ra", "/teɪk pleɪs/", "c"], ["commercial", "commercials?(?= end| doesn|[.,])", "quảng cáo trên tivi", "/kəˈmɜrʃl/", "c"], ["E-commerce", "e-commerce", "mua bán trên mạng", "/ˈi kɑmɜrs/", "c"], ["related to", "related to", "có liên quan tới", "", "c"], ["instead of", "instead of", "thay vì", "/ɪnˈsted əv/", "c"], ["technology", "technolog(?:y|ies)", "công nghệ, máy móc", "/tekˈnɑːlədʒi/", "c"], ["imperative", "imperatives?", "câu bảo người khác làm gì", "/ɪmˈpɛrətɪv/", "c"], ["foundation", "foundations?", "phần móng của toà nhà", "/faʊnˈdeɪʃən/", "c"], ["technician", "technicians?", "người lắp, sửa máy", "/tɛkˈnɪʃən/", "c"], ["population", "population", "số người sống ở đó", "/ˌpɒpjuˈleɪʃn/", "c"], ["pesticides", "pesticides?", "thuốc diệt sâu", "/ˈpɛstɪsaɪdz/", "c"], ["developers", "developers", "người xây nhà để bán", "/dɪˈvɛləpərz/", "c"], ["Prioritize", "prioritize", "việc quan trọng làm trước", "/praɪˈɔrətaɪz/", "c"], ["structures", "structures?", "công trình: cầu, toà nhà", "", "c"], ["not graded", "not graded", "không chấm điểm", "", "c"], ["government", "government", "chính phủ", "/ˈɡʌvərnmənt/", "c"], ["being paid", "without being paid", "không được trả tiền", "", "c"], ["unexpected", "unexpected", "không ngờ tới", "/ˌʌnɪkˈspɛktɪd/", "c"], ["hydroponic", "hydroponics?", "trồng trong nước, không đất", "/ˌhaɪdrəˈpɑnɪk/", "c"], ["old couple", "(?:old|elderly) couple", "hai vợ chồng già", "", "c"], ["depends on", "depends? on", "dựa vào, tuỳ vào", "", "c"], ["limitation", "(?:a|one) ~limitation", "mặt chưa tốt", "/ˌlɪmɪˈteɪʃən/", "c"], ["main idea", "main ideas?", "ý chính người ta muốn nói", "", "c"], ["NOT GIVEN", "not given", "bài không cho biết đúng sai", "", "c"], ["disagrees", "disagrees(?= [,.]| ?—|,)", "bài đọc nói ngược lại", "", ""], ["statement", "statements?", "câu cần xét đúng hay sai", "/ˈsteɪtmənt/", ""], ["paragraph", "paragraphs?", "đoạn văn", "/ˈpærəɡræf/", "c"], ["underline", "underline", "gạch chân", "/ˈʌndərlaɪn/", ""], ["inference", "inferences?", "điều em tự suy ra", "/ˈɪnfərəns/", ""], ["organizer", "organizers?", "khung tóm tắt để em điền", "/ˈɔrɡənaɪzər/", ""], ["flowchart", "flowcharts?", "hình vẽ các bước có mũi tên", "/ˈfloʊtʃɑrt/", ""], ["adjective", "adjectives?", "tính từ (từ để tả)", "/ˈædʒɪktɪv/", ""], ["connector", "connectors?", "từ nối hai câu, hai ý", "/kəˈnɛktər/", ""], ["narrative", "narrative(?= verb)", "dùng để kể chuyện", "/ˈnærətɪv/", ""], ["verb form", "verb forms?", "dạng của động từ", "", ""], ["gift card", "gift cards?", "thẻ quà tặng", "", "c"], ["base verb", "base verbs?", "động từ để nguyên", "", ""], ["in digits", "digits", "viết bằng số", "", ""], ["employees", "employees", "nhân viên", "/ɪmˈplɔɪiːz/", "c"], ["be around", "still be around", "vẫn còn", "", "c"], ["character", "characters?", "nhân vật", "/ˈkærəktər/", "c"], ["no longer", "no longer", "không còn nữa", "", "c"], ["community", "communit(?:y|ies)", "người sống cùng một vùng", "/kəˈmjuːnəti/", "c"], ["recording", "recordings?", "bài nghe, bản thu", "/rɪˈkɔrdɪŋ/", "c"], ["frequency", "frequency", "bao lâu một lần", "/ˈfriːkwənsi/", ""], ["auxiliary", "auxiliary", "trợ động từ: have, do", "/ɔɡˈzɪljəri/", "c"], ["architect", "architects?", "người vẽ thiết kế nhà", "/ˈɑːrkɪtɛkt/", "c"], ["extension", "extensions?", "thêm ngày để làm bài", "/ɪkˈstɛnʃən/", "c"], ["equipment", "equipment", "máy móc, đồ dùng để làm", "/ɪˈkwɪpmənt/", "c"], ["residents", "residents?", "người sống ở đó", "", "c"], ["emissions", "(?:carbon dioxide|CO2) emissions", "khí thải ra không khí", "", "c"], ["dietitian", "dietitians?", "người khuyên ăn uống", "/ˌdaɪəˈtɪʃən/", "c"], ["wearables", "wearables?|wearable technology", "máy nhỏ đeo trên người", "", "c"], ["resources", "resources", "thứ dùng được: nước, điện", "", "c"], ["decorated", "decorated", "được trang trí đẹp", "/ˈdɛkəreɪtɪd/", "c"], ["consonant", "consonants?", "phụ âm: b, c, d, t…", "/ˈkɑːnsənənt/", "c"], ["Irregular", "irregular", "không theo luật chung", "/ɪˈrɛɡjələr/", "c"], ["lightbulb", "lightbulbs?", "bóng đèn", "", "c"], ["predatory", "predatory", "bắt con khác để ăn", "/ˈprɛdətɔːri/", "c"], ["predators", "predators?", "con vật săn con khác", "", "c"], ["materials", "materials", "vật liệu: gỗ, đá, thép", "", "c"], ["passed on", "pass(?:ed)? on", "kể lại cho người sau", "", "c"], ["childhood", "childhood", "lúc còn nhỏ", "/ˈtʃaɪldhʊd/", "c"], ["chemicals", "chemicals?", "hoá chất", "/ˈkɛmɪkəlz/", "c"], ["professor", "professors?", "giáo sư", "/prəˈfesər/", "c"], ["advantage", "(?:an|one) ~advantage", "mặt tốt, điều lợi", "/ədˈvæntɪdʒ/", "c"], ["evidence", "evidence", "chỗ trong bài chứng minh", "/ˈevɪdəns/", ""], ["in order", "in (?:the right |the correct |time )?order(?! to)", "đúng thứ tự trước sau", "", ""], ["opposite", "opposites?", "ngược lại", "/ˈɒpəzɪt/", ""], ["describe", "describes?", "tả, nói nó như thế nào", "/dɪˈskraɪb/", ""], ["contrast", "contrasts?", "nói chỗ khác nhau", "/ˈkɑntræst/", ""], ["lecturer", "lecturers?", "thầy cô đang giảng bài", "/ˈlɛktʃərər/", "c"], ["timeline", "timelines?", "trục thời gian của các việc", "/ˈtaɪmlaɪn/", ""], ["sequence", "sequence", "thứ tự trước sau", "/ˈsiːkwəns/", ""], ["focus on", "(?:mainly )?focus(?:es)? on", "nói nhiều nhất về", "/ˈfoʊkəs ɑːn/", "c"], ["refer to", "refers? to(?=\\?| ?…)", "chỉ, nói tới cái gì", "", "c"], ["numbered", "numbered", "có ghi số ở đầu", "", ""], ["accepted", "(?:is|are) ~accepted", "được tính là đúng", "", ""], ["payments", "payments", "các lần trả tiền", "", "c"], ["at least", "at least", "ít nhất", "/æt liːst/", "c"], ["violence", "violence", "bạo lực", "/ˈvaɪələns/", "c"], ["disagree", "disagrees?", "không đồng ý", "/ˌdɪsəˈɡriː/", "c"], ["politics", "politics", "chính trị", "/ˈpɒlətɪks/", "c"], ["Optional", "optional", "làm thêm, không bắt buộc", "", ""], ["material", "material", "làm bằng gì (gỗ, thép)", "/məˈtɪəriəl/", ""], ["religion", "religions?", "tôn giáo", "/rɪˈlɪdʒən/", "c"], ["nickname", "nicknames?", "tên gọi thân mật", "/ˈnɪkneɪm/", "c"], ["powerful", "powerful", "mạnh, có sức mạnh", "/ˈpaʊərfəl/", "c"], ["comments", "comments?", "lời bình luận", "/ˈkɑːmɛnts/", "c"], ["password", "passwords?", "mật khẩu", "/ˈpæswɜːrd/", "c"], ["spelling", "spelling", "viết đúng từng chữ cái", "/ˈspelɪŋ/", "c"], ["business", "business(?:es)?", "công ty, cửa hàng", "/ˈbɪznəs/", "c"], ["noncount", "noncount", "không đếm được từng cái", "/ˈnɑnkaʊnt/", "c"], ["syllable", "syllables?", "âm tiết: ap-ple có 2", "/ˈsɪləbl/", "c"], ["feedback", "feedback", "lời góp ý", "/ˈfiːdbæk/", "c"], ["research", "research", "việc tìm hiểu", "/ˈriːsɜːrtʃ/", "c"], ["listener", "listeners?", "người nghe", "/ˈlɪsənər/", "c"], ["engineer", "engineers?", "kỹ sư", "/ˌendʒəˈnɪr/", "c"], ["Function", "function", "dùng để làm gì", "/ˈfʌŋkʃn/", "c"], ["concrete", "concrete", "bê tông", "/ˈkɑːnkriːt/", "c"], ["speeches", "speeches", "bài nói trước đám đông", "", "c"], ["audience", "audience", "người ngồi nghe, xem", "/ˈɔːdiəns/", "c"], ["ladybugs", "ladybugs", "con bọ rùa", "/ˈleɪdibʌɡz/", "c"], ["workshop", "workshops?", "buổi học ngắn", "/ˈwɜːrkʃɑːp/", "c"], ["paid for", "paid for", "trả tiền cho", "", "c"], ["live off", "live off", "sống nhờ vào", "", "c"], ["shipping", "shipping methods", "cách chở hàng", "", "c"], ["ranchers", "ranchers?", "người nuôi bò lấy thịt", "/ˈræntʃərz/", "c"], ["indirect", "indirect(?:ly)?", "không nói thẳng ra", "/ˌɪndəˈrɛkt/", "c"], ["directly", "directly", "nói thẳng ra", "/dəˈrɛktli/", "c"], ["repeated", "repeated", "được nói đi nói lại", "/rɪˈpitɪd/", "c"], ["stresses", "stress(?:es|ed)", "nói nhấn mạnh", "", "c"], ["mixed up", "mixed up", "bị xáo trộn", "", "c"], ["act like", "act like", "làm việc giống như", "", "c"], ["keywords", "keywords?", "chữ quan trọng nhất", "", "c"], ["removing", "removing them", "lấy chúng đi", "", "c"], ["bacteria", "bacteria", "vi khuẩn", "/bækˈtɪəriə/", "c"], ["article", "articles?", "bài đọc, bài báo", "/ˈɑːtɪkl/", "c"], ["passage", "passages?", "bài đọc", "/ˈpæsɪdʒ/", "c"], ["heading", "headings?", "tên đặt cho một đoạn", "", ""], ["caption", "captions?", "dòng chữ dưới tấm hình", "/ˈkæpʃən/", ""], ["excerpt", "excerpts?", "đoạn ngắn lấy từ bài", "/ˈɛksɜrpt/", "c"], ["section", "sections?", "phần của bài", "/ˈsekʃn/", ""], ["preview", "preview(?= the)", "xem lướt trước khi đọc", "/ˈprivju/", ""], ["predict", "(?:to )?~predict(?= the| what| topic|$)", "đoán trước", "/prɪˈdɪkt/", ""], ["replace", "replace", "thay bằng chữ khác", "/rɪˈpleɪs/", "c"], ["missing", "missing", "còn thiếu", "/ˈmɪsɪŋ/", ""], ["synonym", "synonyms?", "từ có nghĩa giống nhau", "/ˈsɪnənɪm/", "c"], ["restate", "restates?", "nói lại bằng lời khác", "/riˈsteɪt/", ""], ["mention", "mention(?:s|ed)?", "nhắc tới", "/ˈmɛnʃən/", "c"], ["explain", "explains?", "giải thích", "/ɪkˈspleɪn/", ""], ["compare", "compar(?:e|es|ed|ing)(?! before)", "so sánh hai thứ", "/kəmˈpɛr/", ""], ["opinion", "opinions?", "ý kiến, suy nghĩ riêng", "/əˈpɪnjən/", ""], ["lecture", "lectures?", "bài giảng", "/ˈlektʃər/", ""], ["purpose", "purpose(?= of the (?:article|passage))", "viết bài này để làm gì", "/ˈpɜrpəs/", "c"], ["diagram", "diagrams?", "hình vẽ có ghi tên các phần", "/ˈdaɪəɡræm/", ""], ["visuals", "visuals", "hình, biểu đồ, bản đồ", "", ""], ["in fact", "in fact", "", "/ɪn fækt/", ""], ["support", "(?:one|the|a) ~support(?= |$)", "ý giúp em nói rõ hơn", "/səˈpɔːrt/", ""], ["include", "include(?= ‘)", "phải có, viết thêm vào", "/ɪnˈkluːd/", ""], ["account", "accounts?", "tài khoản", "/əˈkaʊnt/", "c"], ["percent", "percent", "phần trăm", "/pərˈsent/", "c"], ["billion", "billion", "tỷ", "/ˈbɪljən/", "c"], ["digital", "digital", "trên máy, trên mạng", "/ˈdɪdʒɪtəl/", "c"], ["take up", "take up", "chiếm (chỗ)", "", "c"], ["traders", "traders", "người buôn bán", "/ˈtreɪdərz/", "c"], ["priests", "priests", "thầy tu", "", "c"], ["created", "created", "làm ra", "/kriˈeɪtɪd/", "c"], ["contact", "contact", "liên lạc", "/ˈkɑntækt/", ""], ["company", "compan(?:y|ies)", "công ty", "/ˈkʌmpəni/", "c"], ["violent", "violent", "có đánh nhau, bạo lực", "/ˈvaɪələnt/", "c"], ["hold up", "holds? (?:the bridge )?up", "đỡ, giữ cho khỏi rơi", "", "c"], ["made of", "made of", "làm bằng", "", "c"], ["midterm", "midterms?", "bài thi giữa khoá", "/ˌmɪdˈtɜːm/", "c"], ["wedding", "weddings?", "đám cưới", "/ˈwɛdɪŋ/", "c"], ["project", "projects?", "dự án", "/ˈprɑːdʒɛkt/", "c"], ["stadium", "stadiums?", "sân vận động", "/ˈsteɪdiəm/", "c"], ["promise", "promises?", "lời hứa", "/ˈprɑːmɪs/", "c"], ["product", "products?", "món hàng", "/ˈprɒdʌkt/", "c"], ["belongs", "belongs?", "thuộc về", "", "c"], ["rescued", "rescued?", "cứu khỏi nguy hiểm", "", "c"], ["shouted", "shout(?:ed|s|ing)?", "la lớn, hét lên", "", "c"], ["package", "packages?", "gói hàng", "/ˈpækɪdʒ/", "c"], ["grammar", "grammar", "ngữ pháp", "/ˈɡræmər/", "c"], ["privacy", "privacy", "chuyện riêng của mình", "/ˈprɪvəsi/", "c"], ["without", "without", "mà không có", "/wɪˈðaʊt/", "c"], ["believe", "believe[sd]?", "tin là đúng", "/bɪˈliːv/", "c"], ["earlier", "earlier", "trước đó", "/ˈɜːrliər/", "c"], ["success", "success", "thành công", "/səkˈsɛs/", "c"], ["hand in", "hand in", "nộp bài", "", "c"], ["sources", "sources?", "thông tin lấy từ đâu", "", "c"], ["opening", "opening sentence|story openings?", "phần mở đầu", "/ˈoʊpənɪŋ/", "c"], ["flooded", "flooded", "bị ngập nước", "/ˈflʌdɪd/", "c"], ["attract", "attract", "làm cho người ta tới xem", "/əˈtrækt/", "c"], ["connect", "connect", "nối lại với nhau", "/kəˈnekt/", ""], ["process", "process(?:es)?", "các bước làm một việc", "/ˈprəʊses/", "c"], ["closest", "closest", "gần nhất", "/ˈkloʊsɪst/", "c"], ["equally", "equally", "như nhau", "/ˈikwəli/", "c"], ["organic", "organic", "trồng không dùng hoá chất", "/ɔːrˈɡænɪk/", "c"], ["quality", "quality", "tốt hay xấu tới đâu", "/ˈkwɒləti/", "c"], ["ceiling", "ceiling", "trần nhà", "/ˈsilɪŋ/", "c"], ["rooftop", "rooftops?", "trên mái nhà", "/ˈruftɑp/", "c"], ["critics", "critics", "người chê, người không khen", "", "c"], ["leaders", "leaders", "người đứng đầu", "/ˈliːdərz/", "c"], ["insects", "insects", "côn trùng, sâu bọ", "/ˈɪnsɛkts/", "c"], ["protect", "protect", "bảo vệ", "/prəˈtɛkt/", "c"], ["century", "centur(?:y|ies)", "thế kỷ (100 năm)", "/ˈsɛntʃəri/", "c"], ["crowded", "crowded", "đông người", "/ˈkraʊdɪd/", "c"], ["T-chart", "T-chart", "bảng chia hai cột", "/ˈti tʃɑrt/", "c"], ["provide", "provide", "cho, đưa ra", "/prəˈvaɪd/", "c"], ["methods", "(?:farming|agricultural|planting) ~methods?", "cách làm", "", "c"], ["receive", "receives?", "nhận được", "/rɪˈsiːv/", "c"], ["detail", "details?", "điều nhỏ, cụ thể trong bài", "/ˈditeɪl/", ""], ["events", "events(?= in order)", "các việc xảy ra trong bài", "", ""], ["phrase", "phrases?", "cụm từ, gồm hai từ trở lên", "/freɪz/", ""], ["signal", "signals?", "báo cho em biết sắp có gì", "/ˈsɪɡnəl/", ""], ["stated", "stated", "được nói ra (trong bài)", "", ""], ["effect", "effects?(?! on)", "kết quả do việc khác gây ra", "/ɪˈfekt/", ""], ["result", "results?", "kết quả", "/rɪˈzʌlt/", ""], ["author", "the ~author", "người viết bài", "/ˈɔːθər/", "c"], ["reason", "reasons?(?! phone)", "lý do", "/ˈriːzən/", ""], ["adverb", "adverbs?", "trạng từ (often, quietly)", "/ˈædvɜrb/", ""], ["advice", "advice", "lời khuyên", "/ədˈvaɪs/", ""], ["within", "within", "trong vòng", "/wɪˈðɪn/", "c"], ["region", "regions?", "vùng, khu vực", "/ˈriːdʒən/", ""], ["log in", "log in", "đăng nhập", "/ˌlɔːɡ ˈɪn/", "c"], ["length", "length", "chiều dài", "/leŋθ/", "c"], ["simile", "similes?", "câu ví, so sánh hai thứ", "/ˈsɪməli/", ""], ["origin", "origin", "đến từ nước nào", "/ˈɒrɪdʒɪn/", ""], ["screen", "screens?", "màn hình, màn chiếu", "/skriːn/", "c"], ["career", "careers?", "công việc cả đời làm", "/kəˈrɪr/", "c"], ["errors", "errors?", "lỗi sai", "", "c"], ["polite", "polite(?:ly)?", "lịch sự", "/pəˈlaɪt/", "c"], ["safety", "safety", "sự an toàn", "/ˈseɪfti/", "c"], ["repair", "repairs?", "sửa đồ bị hỏng", "/rɪˈper/", "c"], ["yelled", "yell(?:ed|s)?", "la lớn", "/jɛld/", "c"], ["absent", "absent", "vắng mặt", "/ˈæbsənt/", "c"], ["period", "letter \\+ ~period", "dấu chấm", "/ˈpɪəriəd/", "c"], ["submit", "submit", "bấm nộp", "/səbˈmɪt/", "c"], ["fought", "fought", "đã đánh nhau với (fight)", "/fɔt/", "c"], ["bowing", "bowing", "cúi chào", "/ˈbaʊɪŋ/", "c"], ["cables", "cables", "dây cáp to", "", "c"], ["Either", "Either", "cái nào cũng được", "/ˈiðər/", "c"], ["drones", "drones?", "máy bay nhỏ không người lái", "", "c"], ["curved", "curved", "cong", "/kɜrvd/", "c"], ["tunnel", "tunnels?", "đường hầm", "/ˈtʌnəl/", "c"], ["led to", "led to", "làm cho có, đưa tới", "", "c"], ["unfair", "unfair", "không công bằng", "/ʌnˈfɛr/", "c"], ["matter", "matter in", "quan trọng", "/ˈmætə/", "c"], ["latest", "latest", "mới nhất", "/ˈleɪtɪst/", "c"], ["nectar", "nectar", "nước ngọt trong hoa", "/ˈnɛktər/", "c"], ["pollen", "pollen", "phấn hoa", "/ˈpɑːlən/", "c"], ["traits", "traits", "đặc điểm", "", "c"], ["abroad", "abroad", "ở nước ngoài", "/əˈbrɔːd/", "c"], ["prefer", "prefer", "thích hơn", "/prɪˈfɜːr/", "c"], ["sunset", "sunset", "lúc mặt trời lặn", "/ˈsʌnset/", "c"], ["freely", "freely", "nói theo ý mình", "/ˈfriːli/", "c"], ["unlike", "unlike", "không giống như", "/ˌʌnˈlaɪk/", "c"], ["plural", "plural", "số nhiều (từ hai trở lên)", "/ˈplʊrəl/", "c"], ["topic", "topics?", "chủ đề, nói về chuyện gì", "/ˈtɑːpɪk/", ""], ["blank", "blanks?", "chỗ trống", "/blæŋk/", ""], ["match", "match(?= (?:the|each|every|a|these|it)\\b)", "nối hai thứ đi với nhau", "/mætʃ/", ""], ["label", "labels?", "tên, nhãn để gắn vào", "/ˈleɪbəl/", ""], ["infer", "infers?", "tự suy ra, bài không nói rõ", "/ɪnˈfɜr/", "c"], ["cause", "causes?(?= (?:and|is|&|for|word)|\\b(?=.{0,9}effect)|\\?)", "nguyên nhân", "/kɔːz/", ""], ["model", "(?:read|look at|listen to) the ~model", "bài mẫu", "/ˈmɒdl/", ""], ["extra", "(?:is|are|two|one|some) ~extra(?= cards?|[. ]|$)", "thừa ra, không dùng tới", "/ˈekstrə/", ""], ["twice", "twice", "hai lần", "/twaɪs/", ""], ["whole", "whole(?= (?:article|talk|paragraph|text|conversation|passage|story|interview))", "cả, toàn bộ", "/hoʊl/", ""], ["staff", "staff", "nhân viên", "/stæf/", "c"], ["goods", "goods(?=[.,])", "hàng hoá, đồ để bán", "/ɡʊdz/", "c"], ["reply", "reply", "trả lời", "/rɪˈplaɪ/", "c"], ["local", "local", "ở vùng ấy, địa phương", "/ˈloʊkəl/", "c"], ["brain", "brain", "bộ não", "/breɪn/", "c"], ["value", "product’s value", "giá trị của món đồ", "/ˈvæljuː/", "c"], ["chart", "charts?", "biểu đồ", "/tʃɑrt/", "c"], ["avoid", "avoid(?:s|ed)?", "tránh", "/əˈvɔɪd/", "c"], ["stall", "(?:market )?stalls?", "quầy bán hàng nhỏ", "/stɔːl/", "c"], ["total", "total", "tổng cộng", "/ˈtoʊtəl/", "c"], ["draft", "drafts?", "bản viết đầu, còn sửa", "/dræft/", "c"], ["exact", "exact(?:ly)?", "đúng y, chính xác", "/ɪɡˈzækt/", "c"], ["carts", "carts?", "xe đẩy bán hàng", "", "c"], ["scary", "scary", "làm em sợ", "/ˈskeri/", "c"], ["fence", "fences?", "hàng rào", "/fɛns/", "c"], ["Dutch", "the Dutch", "(người) nước Hà Lan", "/dʌtʃ/", "c"], ["crops", "crops?", "cây trồng: lúa, ngô, rau", "", "c"], ["weeds", "weeds", "cỏ dại", "", "c"], ["acres", "acres", "đơn vị đo đất (0,4 ha)", "", "c"], ["steel", "steel", "thép", "/stiːl/", "c"], ["plain", "plain", "trơn, không trang trí", "/pleɪn/", "c"], ["metal", "metal", "kim loại: sắt, vàng, đồng", "/ˈmɛtəl/", "c"], ["order", "remember the ~order", "thứ tự trước sau", "/ˈɔːdə/", "c"], ["apart", "centimeters ~apart", "cách nhau", "/əˈpɑrt/", "c"], ["seeds", "seeds", "hạt giống", "", "c"], ["skim", "skim(?:ming)?", "đọc lướt để lấy ý chính", "/skɪm/", ""], ["scan", "scan(?:ning)?(?= for| the text| the article| paragraph)", "dò nhanh để tìm một điều", "/skæn/", ""], ["clue", "clues?", "dấu hiệu giúp em đoán", "/kluː/", ""], ["fact", "facts?", "điều có thật, kiểm tra được", "/fækt/", ""], ["noun", "nouns?", "danh từ (tên người, vật)", "/naʊn/", ""], ["verb", "verbs?", "động từ (từ chỉ việc làm)", "/vɜrb/", ""], ["fits", "fits?(?= ?[?✍]|$)", "điền vào thì đúng", "", ""], ["myth", "myths?", "điều nhiều người tin mà sai", "/mɪθ/", "c"], ["earn", "earn", "kiếm được tiền", "/ɜːrn/", "c"], ["rate", "rate", "tỉ lệ", "/reɪt/", ""], ["fake", "fake", "giả", "", "c"], ["link", "~links?", "đường dẫn để bấm", "/lɪŋk/", "c"], ["hint", "hints?", "gợi ý", "/hɪnt/", "c"], ["dome", "dome", "mái tròn", "/doʊm/", "c"], ["goal", "goals?", "điều muốn làm được", "/ɡoʊl/", "c"], ["Fall", "Fall 2018", "mùa thu", "/fɔːl/ → /fɛl/", "c"], ["harm", "harms?", "làm hại", "/hɑːm/", "c"], ["soil", "soil", "đất trồng cây", "/sɔɪl/", "c"], ["plow", "plows?", "cái cày", "/plaʊ/", "c"], ["iron", "iron", "sắt", "/ˈaɪən/", "c"], ["owns", "owns", "là chủ của", "", "c"], ["fee", "fees?", "tiền phí", "/fiː/", "c"], ["hid", "hid", "đã trốn", "", "c"], ["tip", "tips?(?= (?:does|do|for|from|is) )", "lời khuyên nhỏ", "/tɪp/", "c"], ["gap", "gaps?", "chỗ trống", "/ɡæp/", "c"], ["row", "total ~row", "hàng ngang trong bảng", "/roʊ/", "c"], ["V3", "V3", "động từ cột 3", "", "c"]];
  var RE = BANG.map(function (b) { return { k: b[0], re: new RegExp("((?:^|[^A-Za-z’'-])" + (b[1].indexOf('~') < 0 ? '' : '(?:' + b[1].split('~')[0] + ')') + ")(" + b[1].split('~').pop() + ")(?![A-Za-z’'-])", 'i'), vi: b[2], ipa: b[3] || '', loai: b[4] || '' }; });
  var DE = 'h2, .sub, .big, .qhead, .qrule, .qvi, .hdKh, .qt, .qline, .crow, .tfrow';
  var CAM = '.rtext, .vcard, .rhead, .rws-bar, .qopt, .rev, .viNghia, .gapkey, .fix, .kcGoc, .goiY, .hgKhung, .bbGoi, .dictBar, .dictRow, .pollRow, .hdCau, .gTu, .gTuHop, .deTu, button, a, summary, label, input, textarea, select, option, script, style, svg, [contenteditable]';
  var BO_SLIDE = /^Title$|Round 0|Roadmap|Today.s plan|champion|Bài tập về nhà|Nối từ|Vocabulary preview|Dictation|Word Hunt/;
  function ma() { return (D.body && D.body.getAttribute('data-lesson')) || ''; }
  function the() { var o = {}; [].forEach.call(D.querySelectorAll('.vcard[data-w]'), function (e) { o[String(e.getAttribute('data-w')).toLowerCase().trim()] = 1; }); return o; }
  /* chữ dễ nhầm với NỘI DUNG câu: trong câu hỏi chỉ gạch khi câu có dấu hỏi */
  function boCau(u) { return /\bmeans?\b[^?]*$/i.test(u) || /^\s*\d*\s*Find:/.test(u); }
  function lam(sec) {
    if (!sec || BO_SLIDE.test(sec.getAttribute('data-label') || '') || sec.id === 'ntSlide' || sec.hasAttribute('data-nt-moi')) return 0;
    var co = {}, n = 0, T = null; [].forEach.call(sec.querySelectorAll('.deTu'), function (g) { co[g.getAttribute('data-k')] = 1; });
    [].forEach.call(sec.querySelectorAll(DE), function (el) {
      if (el.closest(CAM)) return;
      var cau = el.matches('.qt, .qline, .crow, .tfrow'), u = el.textContent || ''; if (cau && boCau(u)) return;
      var hoi = !cau || /\?/.test(u);
      var w = D.createTreeWalker(el, 4, null), ns = [], x; while ((x = w.nextNode())) if (/[A-Za-z]{3}/.test(x.nodeValue) && x.parentNode && !x.parentNode.closest(CAM)) ns.push(x);
      ns.forEach(function (nd) {
        var s = nd.nodeValue, cho = [];
        if (/[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹấầẩẫậắằẳẵặếềểễệốồổỗộớờởỡợứừửữự]/i.test(s) || /☐/.test(s)) return;
        RE.forEach(function (b) {
          if (co[b.k] || (!hoi && b.loai !== 'c')) return;
          if (cau && b.loai === 'k') return; if (cau) { T = T || the(); if (T[b.k.toLowerCase()]) return; }
          var m = b.re.exec(s); if (!m) return; var a = m.index + m[1].length, z = a + m[2].length;
          if (cho.some(function (c) { return a < c.z && z > c.a; })) return;
          cho.push({ a: a, z: z, b: b }); if (b.vi) co[b.k] = 1;
        });
        if (!cho.some(function (c) { return c.b.vi; })) return; cho.sort(function (p, q) { return p.a - q.a; });
        var f = D.createElement('span'), cu = 0; f.className = 'deTuBoc';   /* MỘT span bọc: cha là flex thì nhiều mẩu con thành nhiều cột (bài học VA-CHAMTU3) */
        cho.forEach(function (c) { if (!c.b.vi) return; f.appendChild(D.createTextNode(s.slice(cu, c.a))); var g = D.createElement('span'); g.className = 'deTu'; g.setAttribute('data-k', c.b.k); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.textContent = s.slice(c.a, c.z); f.appendChild(g); cu = c.z; n++; });
        f.appendChild(D.createTextNode(s.slice(cu))); nd.parentNode.replaceChild(f, nd);
      });
    });
    return n;
  }
  var hop = null, AU = null;
  function dong() { if (hop) { hop.remove(); hop = null; } }
  function noi(w) { function may() { try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
    try { if (AU) AU.pause(); AU = new Audio('https://audio.thaycong.com/us_' + w.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') + '.mp3'); AU.onerror = may; var p = AU.play(); if (p && p['catch']) p['catch'](function () {}); } catch (_) { may(); } }
  function mo(g) {
    var k = g.getAttribute('data-k'), b = null; RE.forEach(function (x) { if (x.k === k) b = x; }); if (!b) return;
    var cu = hop && hop.__g === g; dong(); if (cu) return;
    var o = D.getElementById('ttO'); if (o) o.remove();
    var t = k === 'NOT GIVEN' || k.indexOf('ONE WORD') === 0 ? k : (g.textContent || k); hop = D.createElement('div'); hop.className = 'deTuHop'; hop.__g = g; hop.setAttribute('role', 'status');
    var d1 = D.createElement('div'), bb = D.createElement('b'), l = D.createElement('button'), vi = D.createElement('div'); bb.textContent = t; l.type = 'button'; l.className = 'deTuLoa'; l.textContent = '🔊'; l.setAttribute('aria-label', 'Nghe ' + t); vi.className = 'deTuVi'; vi.textContent = b.vi;
    d1.appendChild(bb); if (b.ipa && t.toLowerCase() === k.toLowerCase()) { var i = D.createElement('span'); i.className = 'deTuIpa'; i.textContent = b.ipa; d1.appendChild(i); } d1.appendChild(l); hop.appendChild(d1); hop.appendChild(vi); D.body.appendChild(hop);
    l.addEventListener('click', function (e) { e.stopPropagation(); noi(k); });
    var r = g.getBoundingClientRect(), rong = hop.offsetWidth, x = Math.max(8, Math.min((W.innerWidth || 360) - rong - 8, r.left)), y = r.top - hop.offsetHeight - 8; if (y < 8) y = r.bottom + 8;   /* ưu tiên phía TRÊN: em còn đọc tiếp phần dưới của câu lệnh */
    hop.style.left = x + 'px'; hop.style.top = y + 'px';
    try { if (W.__traTu && W.__traTu.ghiTu) W.__traTu.ghiTu('đề: ' + k.toLowerCase()); } catch (_) {}   /* khi ghép thật: khối Tra từ mở thêm cửa ghiTu thì biết em kẹt chữ nào */
  }
  W.addEventListener('click', function (e) {   /* cửa sổ, pha bắt: trước khối Tra từ (nghe ở document) */
    var t = e.target, g = t && t.closest && t.closest('.deTu'); if (t && t.closest && t.closest('.deTuHop')) return;
    if (!g) { dong(); return; } e.preventDefault(); e.stopPropagation(); mo(g); }, true);
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') dong(); else if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('deTu')) { e.preventDefault(); e.stopPropagation(); mo(e.target); } }, true);
  D.addEventListener('scroll', dong, true);
  function css() { if (D.getElementById('VA-DETU-css')) return; var s = D.createElement('style'); s.id = 'VA-DETU-css';
    s.textContent = '.deTu{text-decoration:underline dotted #ffd77a 2px;text-underline-offset:4px;cursor:pointer;border-radius:3px;-webkit-tap-highlight-color:rgba(255,215,122,.25)}'
      + '.deTuHop{position:fixed;z-index:2147483000;max-width:min(92vw,420px);box-sizing:border-box;background:#1b2340;color:#f7f2ea;border:2px solid #ffd77a;border-radius:12px;padding:8px 14px 10px;font:600 18px/1.35 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
      + '.deTuHop b{color:#ffd77a;font-size:20px}.deTuIpa{margin-left:8px;opacity:.85;font-weight:500;font-size:16px}.deTuLoa{margin-left:8px;border:0;background:rgba(255,215,122,.18);border-radius:999px;min-width:40px;min-height:36px;font-size:18px;cursor:pointer}.deTuVi{color:#7ff3e4;font-size:19px;margin-top:2px}'
      + '@media print{.deTu{text-decoration:none}}';
    (D.head || D.documentElement).appendChild(s); }
  function nhip() { if (!duoc()) return; css(); var s = D.querySelector('section.slide.on'); if (s) lam(s); if (hop && hop.__g && !hop.__g.offsetParent) dong(); }
  nhip(); setInterval(nhip, 900);
  W.__deTu = { lam: lam, bang: RE, mo: mo, dong: dong, nhip: nhip };
})();

/* ── khoi_nuaman.js ── */
/* ==VA-NUAMAN-25-12== TRANG EM · NỬA MÀN: em mở Zoom và trang bài chia đôi trên một điện thoại, phần trang bài chỉ còn cao chừng 340 tới 480px (N3 kế hoạch đêm 25/12).
   Đo 25/12: thanh trên và thanh dưới ăn 31–37% nửa màn ấy; slide đọc chia đôi lần nữa nên bài đọc còn 3 dòng, khung câu hỏi chỉ thấy tiêu đề; slide nghe phải cuộn hai màn mới tới câu đầu.
   Khi màn hẹp VÀ thấp thì body mang lớp «btThap»: thanh nghe một hàng, thanh dưới thấp lại, tiêu đề và khung thu gọn, chip tên ẩn (em chưa vào lớp thì vẫn hiện); slide đọc hiện MỘT khung với hai nút «📖 Text · ❓ Questions».
   Bàn phím mở cũng làm màn thấp đi: đang gõ thì giữ nguyên kiểu đang có, không nhảy. Màn thường, laptop, máy xoay ngang: không đổi gì. Chỉ cách bày, không đổi chữ của bài, câu, khoá, điểm.
   Đứng sau khoi_duetdt.js. Nguồn: khoi_nuaman.js → site/khoi-chung-tq.js (va_tratu_that.py) · bài kiểm: do_man_chromium/t_nuaman.mjs, đo: do_nuaman.mjs */
(function (W, D) {
  if (!D || W.__nuaMan) return; W.__nuaMan = 1;
  var B = 'html:root body.student.btThap', P = B + ' #page#page ', NAV = 46, TREN = 36, NGHE = 46;
  var CSS = B + '{--navh:' + NAV + 'px;--abh:' + NGHE + 'px;--capTop:4px;--docTop:' + TREN + 'px}'
    /* thanh dưới */
    + B + ' #nav#nav{min-height:' + NAV + 'px!important;height:' + NAV + 'px!important;padding-top:3px!important;padding-bottom:3px!important}'
    + B + ' #nav#nav button{min-height:40px!important;height:40px!important}' + B + ' #nav#nav #theoNut::after{margin-top:1px!important}' + B + ' #banDung{display:none!important}'
    + B + ' .phieuNoi{transform:scale(.86);transform-origin:100% 100%}'
    /* đầu trang: dải tối 56px vốn để chừa chip tên và lỗ camera; nửa màn dưới không có lỗ ấy */
    + B + '::before{display:none!important}' + B + ':has(#page section.slide.rws.on:not(.lws))::before{display:block!important;height:' + TREN + 'px!important}'
    + B + ' #nutVaoLop:not(.chuaVao){display:none!important}' + B + ':not(.kbMo){padding-bottom:58px!important}' + B + ':not(.coBar) #page#page{padding-top:2px!important}' + B + '.coBar #page#page{padding-top:' + (NGHE + 4) + 'px!important}'
    /* chữ, khung */
    + P + 'section.slide:not(#ntSlide){padding-top:4px!important}' + P + 'section.slide .kick{font-size:11px!important;padding:2px 9px!important;margin:0 0 4px!important;letter-spacing:.06em}'
    + P + 'section.slide h1{font-size:26px!important;line-height:1.15!important;margin:2px 0 4px!important}' + P + 'section.slide h2{font-size:21px!important;line-height:1.18!important;margin:0 0 4px!important}'
    + P + 'section.slide .sub{font-size:16px!important;line-height:1.32!important;margin:0 0 6px!important}' + P + 'section.slide .card{padding:9px 11px!important}'
    + P + '.pollRow{gap:7px!important}' + P + '.pollBtn{min-height:42px!important;padding-top:6px!important;padding-bottom:6px!important;font-size:17px!important}'
    + P + '.rqs{font-size:17px!important;line-height:1.35!important}' + P + '.qrule{font-size:13px!important;line-height:1.3!important;padding:4px 9px!important;margin:3px 0 5px!important}' + P + '.qitem{padding-top:6px!important;padding-bottom:6px!important;margin-top:5px!important;margin-bottom:5px!important}'
    + P + '.qitem .qopt{min-height:42px!important;padding-top:6px!important;padding-bottom:6px!important;margin-top:5px!important;margin-bottom:0!important;font-size:16.5px!important;line-height:1.28!important}' + P + 'input.gap{min-height:44px!important;height:44px!important}'
    /* slide nghe: thanh nghe một hàng, thẻ tiếng thu gọn */
    + B + ' #abar#abar{flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px;height:' + NGHE + 'px!important;min-height:0!important;padding:3px 6px!important}'
    + B + ' #abar#abar .ab2{display:contents!important}' + B + ' #abar#abar .ab1{flex:1 1 60px!important;order:3;min-width:0;padding:0!important;margin:0!important;gap:5px!important}' + B + ' #abar#abar .ab2 button{order:2;flex:0 0 auto;height:38px!important;min-height:38px!important;padding:0 9px!important;font-size:14px!important}'
    + B + ' #abar#abar .ab2 button:nth-child(n+3){order:4}' + B + ' #abar#abar #nutVaoLop2{display:none!important}' + B + '.vaButCo #abar#abar{padding-right:50px!important}' + B + '.vaButOn.vaButCo #abar#abar{padding-right:138px!important}' + B + '.vaButOn #abar#abar #atime,' + B + '.vaButOn #abar#abar #adur{display:none!important}'
    + B + '.coBar #vaButHop#vaButHop#vaButHop#vaButHop{position:fixed!important;top:4px!important;right:6px!important;bottom:auto!important;left:auto!important;flex-direction:row!important;gap:5px!important;transform:none!important}' + B + ' #vaButHop#vaButHop button{width:38px!important;height:38px!important}' + B + '.coBar:not(.vaButOn) #vaButHop#vaButHop button:not([data-vato="but"]){display:none!important}'
    + P + '.rws.lws .rws-left .rhead,' + P + '.rws.lws .rws-left .card.nmAnh,' + P + '.rws.lws .rws-left .rtext .pn{display:none!important}'
    /* lời 💡 dặn cách nghe (mục 108, 120) phải còn; ảnh trang trí thì nhường chỗ */
    + P + '.rws.lws .rws-left .rtext,' + P + '.rws.lws .rws-left .rtext .rp{padding:0 4px!important;margin:0!important;font-size:14px!important;line-height:1.3!important;min-height:0!important;text-indent:0!important}' + P + '.rws.lws .rws-left .rtext :is(span,b,i){font-size:14px!important;line-height:1.3!important}' + P + '.rws.lws .rws-left .rtext .rp::before{content:"💡 ";float:none!important}' + P + '.rws.lws .rws-left>div{gap:5px!important;margin:0!important}' + P + '.rws.lws .rws-left .btRow{padding:4px 8px!important;min-height:0!important;margin:0!important;font-size:14px!important;line-height:1.2!important}'
    + P + '.rws.lws .rws-left .btRow button{width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important}'
    /* slide đọc: một khung, hai nút chọn */
    + P + 'section.slide.rws.on:not(.lws){position:fixed!important;left:0!important;right:0!important;top:' + TREN + 'px!important;bottom:' + NAV + 'px!important;width:auto!important;height:auto!important;max-height:none!important;margin:0!important;padding:0!important}'
    + P + 'section.slide.rws.on:not(.lws) .rws-body{height:100%!important;max-height:none!important}'
    + B + ':has(#page section.slide.rws.on:not(.lws)) #vaButHop#vaButHop#vaButHop#vaButHop{position:fixed!important;top:1px!important;right:4px!important;left:auto!important;bottom:auto!important;gap:4px!important;transform:none!important}' + B + ':has(#page section.slide.rws.on:not(.lws)) #vaButHop#vaButHop button{width:34px!important;height:34px!important}'
    + '#nmChon{display:none}' + B + ' #nmChon.co{display:flex;position:fixed;left:6px;top:1px;z-index:9001;gap:6px}' + '#nmChon button{height:34px;padding:0 11px;border-radius:999px;border:1.5px solid rgba(127,243,228,.55);background:transparent;color:#cfeee8;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap}' + '#nmChon button[aria-pressed="true"]{background:#7ff3e4;border-color:#7ff3e4;color:#06302b}'
    + B + ' #toast#toast{max-width:94vw!important;width:max-content!important;font-size:13px!important;line-height:1.3!important;padding:7px 12px!important;bottom:' + (NAV + 6) + 'px!important}'
    /* đang gõ: nhường hết chỗ cho ô */
    + B + '.nmGo #nav#nav{display:none!important}' + B + '.nmGo #ttNut#ttNut{display:none!important}' + B + '.nmGo #page#page section.slide.rws.on:not(.lws){bottom:0!important}';
  var O_GO = 'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]),textarea,[contenteditable=true]', chon = {}, cuoi = 'text', tay = false, lanGo = 0;
  function dangGo() { var e = D.activeElement; return !!(e && e.matches && e.matches(O_GO)); }
  function docOn() { return D.querySelector('#page > section.slide.rws.on:not(.lws)'); }
  /* bàn phím mở ở màn thường cũng làm màn thấp đi, và lúc rời ô thì phím đóng trễ vài trăm ms: đang gõ và 1,2 giây sau đó giữ nguyên kiểu đang có */
  function thapMoi() { var co = D.body.classList.contains('btThap'), w = W.innerWidth, h = W.innerHeight, n = Date.now(); if (dangGo()) lanGo = n; if (w > 500 || h > 480 || h >= w * 1.32) return false; if (n - lanGo < 1200) return co; return h >= 200; }
  function hop() {
    var o = D.getElementById('nmChon'); if (o) return o; o = D.createElement('div'); o.id = 'nmChon'; o.setAttribute('role', 'group');
    [['text', '📖 Text'], ['q', '❓ Questions']].forEach(function (x) { var b = D.createElement('button'); b.type = 'button'; b.setAttribute('data-nm', x[0]); b.textContent = x[1]; b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var s = docOn(); if (s) { chon[ma(s)] = cuoi = x[0]; ve(); } }); o.appendChild(b); });
    D.body.appendChild(o); return o;
  }
  function ma(s) { return [].indexOf.call(s.parentNode.children, s); }
  function ve() {
    var b = D.body, t = b.classList.contains('btThap'), s = t ? docOn() : null, o = D.getElementById('nmChon');
    if (t) [].forEach.call(D.querySelectorAll('#page > section.slide.rws.lws .rws-left .card'), function (x) { if (x.__nm) return; x.__nm = 1; x.classList.toggle('nmAnh', [].some.call(x.children, function (i) { return i.tagName === 'IMG' && !/contain/.test(i.getAttribute('style') || ''); })); });   /* ==VA-HASSTYLE-26-12== lớp thay cho :has(> img:not([style…])): còn :has ấy thì mỗi lần đổi style một phần tử là tính lại cả trang */
    [].forEach.call(D.querySelectorAll('#page > section.slide[data-nm]'), function (x) { if (x !== s) { x.classList.remove('only-text', 'only-q'); x.removeAttribute('data-nm'); } });
    if (!s || !s.querySelector('.rws-left') || !s.querySelector('.rws-right')) { if (o) o.classList.remove('co'); return; }
    var k = chon[ma(s)] || (chon[ma(s)] = cuoi); if (s.getAttribute('data-nm') !== k) s.setAttribute('data-nm', k);
    if (s.classList.contains('only-text') !== (k === 'text')) s.classList.toggle('only-text', k === 'text'); if (s.classList.contains('only-q') !== (k === 'q')) s.classList.toggle('only-q', k === 'q');
    o = hop(); o.classList.add('co'); [].forEach.call(o.children, function (x) { var v = String(x.getAttribute('data-nm') === k); if (x.getAttribute('aria-pressed') !== v) x.setAttribute('aria-pressed', v); });
  }
  function nhip() {
    var b = D.body; if (!b || !b.classList.contains('student')) return;
    if (!D.getElementById('VA-NUAMAN-css')) { var st = D.createElement('style'); st.id = 'VA-NUAMAN-css'; st.textContent = CSS; (D.head || D.documentElement).appendChild(st); }
    var t = thapMoi(); if (b.classList.contains('btThap') !== t) b.classList.toggle('btThap', t); var g = t && dangGo(); if (b.classList.contains('nmGo') !== g) b.classList.toggle('nmGo', g); if (t || tay) ve(); tay = t;
  }
  /* bấm số câu để xem chỗ có đáp án: chỗ ấy nằm bên bài đọc → sang khung bài đọc */
  D.addEventListener('click', function (e) { var q = e.target && e.target.closest && e.target.closest('.qno'), s = q && D.body.classList.contains('btThap') && docOn(); if (!s || !s.contains(q)) return; setTimeout(function () { if (s.querySelector('.rws-left .cc-hl, .rws-left .cc-hl-doan, .rws-left .vungVang')) { chon[ma(s)] = 'text'; ve(); var h = s.querySelector('.rws-left .cc-hl, .rws-left .cc-hl-doan, .rws-left .vungVang'); if (h.scrollIntoView) h.scrollIntoView({ block: 'center' }); } }, 260); });
  D.addEventListener('focusin', function (e) { setTimeout(nhip, 30); if (!D.body.classList.contains('btThap')) return; var x = e.target; if (x && x.matches && x.matches(O_GO)) setTimeout(function () { if (D.activeElement === x && x.scrollIntoView) x.scrollIntoView({ block: 'center' }); }, 420); });
  D.addEventListener('focusout', function () { setTimeout(nhip, 260); }); W.addEventListener('resize', function () { setTimeout(nhip, 60); });
  nhip(); D.addEventListener('DOMContentLoaded', nhip); setInterval(nhip, 400);
})(window, document);

/* ── khoi_nhetai.js ── */
/* ==VA-NHETAI-25-12== NHẸ TẢI SUPABASE (việc 1, gói M1 · CHỜ THẦY DUYỆT) · dùng chung cho trang em (khối chung) và deck thầy (đứng ngay sau <head>)
   Đo 25/12 trên máy chủ giả (buoi60.py, LS Ch4 L3, một deck + mười em): mỗi em hỏi «thầy đang ở slide mấy» 50 lần mỗi phút, ở nhà cũng hỏi; deck hỏi 97 lần mỗi phút dù không ai nộp gì.
   Cách làm (khuôn Phát Âm chạy thật từ 31/07: Realtime sống thì hỏi thưa đi, Realtime chết thì hỏi như cũ):
   ① Các khối cũ vẫn gọi fetch y như trước. Khối này đứng giữa: câu hỏi ĐỌC bảng submissions mà chưa có dòng mới thì trả lại lời đáp đã có, khỏi đi mạng.
   ② Biết «có dòng mới» nhờ Realtime: máy chủ đẩy dòng nào xuống thì ghép ngay vào lời đáp đã giữ. Deck nghe nhờ đúng dây Realtime của bình chọn (VA-POLLRT); máy em mở một dây chỉ nghe dòng «thầy đang ở slide».
   ③ Chỉ tin Realtime sau khi đã thấy nó đẩy một dòng thật, và cứ 10 giây (em: 5 giây) vẫn hỏi máy chủ một lần để đối chiếu. Thiếu dòng nào thì bỏ hẳn lối tắt, về hỏi như cũ tới khi tải lại trang.
   ④ Dòng «thầy ở slide», «em ở slide» gửi hỏng ba lần liền vì mã 4xx thì nghỉ 5 phút (24 giờ qua có 2.312 lượt như vậy từ một máy).
   ⑤ Không ai đang chiếu (em ở nhà, deck mở để soạn): hỏi thưa, vì không có gì để theo.
   Chỉ đụng câu hỏi ĐỌC. Nộp bài, cộng điểm, mở đáp án đi thẳng như cũ. window.__nheTai() in số đã đỡ. Tắt khi cần: localStorage nheTai = 'tat'. */
(function () {
  var W = window, D = document, goc = W.fetch, WS0 = W.WebSocket;
  if (W.__nheTai || typeof goc !== 'function' || typeof W.Response !== 'function' || typeof W.URL !== 'function') return;
  try { if (localStorage.getItem('nheTai') === 'tat') return; } catch (e) {}
  var BAI = 'A2LSC2L1 A2LSC4L4 A2LSC2L2';   /* ba buổi thử 28, 29, 30/12: máy em trong lớp nghe Realtime. Ổn thì đổi thành '*' = mọi bài. Phần ở nhà, lúc không ai chiếu thì chạy cho mọi bài ngay */
  var KHO = {}, lech = null, dem = { mang: 0, do: 0, lech: 0, mat: 0, lan: 0 }, bo = false;
  var LA_DECK = !!W.__nheTaiDeck;
  var rt = { ws: null, vao: false, thay: false, nghe: 0, kenh: '' };
  function nay() { return Date.now(); }
  var bam = 0; ['pointerdown', 'keydown'].forEach(function (t) { W.addEventListener(t, function () { bam = nay(); }, { capture: true, passive: true }); });
  /* ==VA-DECKQUEN-25-12== deck đang 📡 mà thầy không chạm 20 phút VÀ không máy em nào báo có mặt 10 phút: bỏ quên, một phút hỏi một lần. Chạm deck, hoặc một em vào, là như cũ ngay */
  var emLuc = nay(), QUEN = 1200000, VANG = 600000; bam = nay();
  function boQuen() { return deck() && dangChieu() && nay() - bam > (W.__quenMs || QUEN) && nay() - emLuc > (W.__vangMs || VANG); }
  function coEm(q, ds) { if (/-HERE/.test(q.les.v) && ds.length) { var g = ds.map(function (r) { return Date.parse(r.created_at); }).filter(Boolean); emLuc = Math.max(emLuc, g.length ? Math.min(nay(), Math.max.apply(null, g) - (lech || 0)) : q.bien.length ? nay() : emLuc); } }
  function deck() { return LA_DECK || (LA_DECK = !!D.getElementById('chieuNut')); }

  /* ── đọc câu hỏi ─────────────────────────────────────────────── */
  function giai(u) {
    var x; try { x = new URL(u); } catch (e) { return null; }
    if (!/\/rest\/v1\/submissions$/.test(x.pathname)) return null;
    var q = { goc: x.origin, lop: null, les: null, bien: [], loc: [], cot: null, xep: '', tran: 0 }, ok = true;
    x.searchParams.forEach(function (v, k) {
      var m;
      if (k === 'class_id' && /^eq\./.test(v)) q.lop = v.slice(3);
      else if (k === 'lesson' && (m = /^(eq|like|in)\.(.*)$/.exec(v)) && !q.les) q.les = { op: m[1], v: m[2] };
      else if (k === 'created_at' && (m = /^(gte|gt|lt|lte)\.(.*)$/.exec(v))) q.bien.push({ op: m[1], v: m[2] });
      else if ((k === 'source' || k === 'student_id') && /^eq\./.test(v)) q.loc.push([k, v.slice(3)]);
      else if (k === 'select' && /^[a-z_,]+$/.test(v)) q.cot = v.split(',');
      else if (k === 'order' && /^created_at\.(asc|desc)$/.test(v)) q.xep = v.slice(11);
      else if (k === 'limit' && /^\d+$/.test(v)) q.tran = +v;
      else ok = false;
    });
    if (!ok || !q.lop || !q.les || !q.cot || q.bien.length > 1) return null;
    q.khoa = [q.lop, q.les.op, q.les.v, q.bien.length ? q.bien[0].op : '', q.loc.join('&'), q.cot.join(), q.xep, q.tran].join('|');
    return q;
  }
  function hop(q, les) {
    if (q.les.op === 'eq') return les === q.les.v;
    if (q.les.op === 'in') return q.les.v.replace(/^\(|\)$/g, '').split(',').map(function (s) { return s.replace(/^"|"$/g, ''); }).indexOf(les) >= 0;
    return new RegExp('^' + q.les.v.split('*').map(function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('.*') + '$').test(les);
  }
  function gio(s) { var m = /^(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d:\d\d)(?:\.(\d+))?(Z|\+00(?::?00)?)$/.exec(String(s || '')); return m ? m[1] + 'T' + m[2] + '.' + ((m[3] || '') + '000000').slice(0, 6) : null; }
  function trong(b, t) { var v = gio(b.v); if (!v || !t) return null; return b.op === 'gte' ? t >= v : b.op === 'gt' ? t > v : b.op === 'lt' ? t < v : t <= v; }

  /* ── trả lời đáp đã giữ, nếu còn đúng ────────────────────────── */
  function tuKho(q, e) {
    var ds = e.ds, b = q.bien[0], b0 = e.bien;
    if (b && b.v !== b0.v) {   /* mốc giờ đã dời: chỉ lọc tiếp được khi mốc dời TỚI và lời đáp có giờ từng dòng */
      var x = gio(b.v), y = gio(b0.v); if (!x || !y || x < y || /^l/.test(b.op)) return null;
      if (ds.length && q.cot.indexOf('created_at') < 0) return null;
      if (q.tran && e.day) return null;
      ds = ds.filter(function (r) { return trong(b, gio(r.created_at)); });
    }
    return ds;
  }
  function lamDap(ds) {
    var h = { 'content-type': 'application/json; charset=utf-8', 'content-range': ds.length ? '0-' + (ds.length - 1) + '/*' : '*/*', 'x-nhe-tai': '1' };
    if (lech !== null) h.date = new Date(nay() + lech).toUTCString();
    return new W.Response(JSON.stringify(ds), { status: 200, headers: h });
  }

  var DAY = {}, nDay = 0;   /* dòng nào Realtime đã đẩy, giữ 2 phút để đối chiếu */
  /* ── dòng Realtime đẩy xuống ─────────────────────────────────── */
  function dong(rec, vo) {
    if (!rec || !rec.lesson || !rec.class_id) return;
    if (/-HERE$/.test(rec.lesson)) emLuc = nay();
    rt.thay = true; rt.nghe = rt.dong = nay(); rt.cho = 0; DAY[rec.lesson + '|' + gio(rec.created_at)] = nay(); if (++nDay % 200 === 0) for (var kd in DAY) if (nay() - DAY[kd] > 120000) delete DAY[kd];
    var it = rec.items; if (typeof it === 'string') { try { it = JSON.parse(it); } catch (e) { vo = true; } }
    var r = {}; for (var k in rec) r[k] = rec[k]; r.items = it; var t = gio(rec.created_at);
    for (var kh in KHO) {
      var e = KHO[kh], q = e.q; if (q.lop !== String(rec.class_id) || !hop(q, rec.lesson)) continue;
      e.lan++;
      if (vo || !t) { e.cu = true; continue; }
      if (q.loc.some(function (c) { return String(rec[c[0]]) !== c[1]; })) continue;
      if (e.bien) { var tr = trong(e.bien, t); if (tr === null) { e.cu = true; continue; } if (!tr) continue; }
      if (q.cot.some(function (c) { return !(c in rec); })) { e.cu = true; continue; }
      var m = {}; q.cot.forEach(function (c) { m[c] = r[c]; });
      if (q.cot.indexOf('created_at') >= 0) {   /* dòng đẩy tới trễ, máy chủ đã trả rồi: đừng ghép hai lần, đừng để dòng cũ đứng trên dòng mới */
        if (e.ds.some(function (x) { return gio(x.created_at) === t && (!('student_id' in m) || x.student_id === m.student_id); })) continue;
        var dau = e.ds[q.xep === 'desc' ? 0 : e.ds.length - 1]; if (dau && gio(dau.created_at) > t) { e.cu = true; continue; }
      } else if (nay() - e.luc < 5000 || nay() + (lech || 0) - Date.parse(rec.created_at) > 5000) { e.cu = true; continue; }
      if (q.xep === 'desc') { e.ds.unshift(m); if (q.tran && e.ds.length > q.tran) { e.ds.length = q.tran; e.day = true; } }
      else if (q.tran && e.ds.length >= q.tran) e.cu = true;
      else e.ds.push(m);
    }
  }
  function ngheTin(ev) {
    var d; try { d = JSON.parse(ev.data); } catch (e) { return; }
    if (d.event === 'phx_reply' && d.payload && d.payload.status === 'ok') { rt.vao = true; rt.nghe = nay(); return; }
    if (d.event === 'phx_reply' || d.event === 'phx_error' || d.event === 'phx_close') { rt.vao = false; return; }
    if (d.event !== 'postgres_changes') return;
    var p = d.payload && d.payload.data; if (p && p.table === 'submissions' && (p.type === 'INSERT' || p.eventType === 'INSERT')) dong(p.record, !!(p.errors && p.errors.length));
  }
  function song() { return !bo && rt.vao && rt.thay && rt.ws && rt.ws.readyState === 1 && nay() - rt.nghe < 45000 && nay() > (rt.nghi || 0) && !(rt.cho && nay() - rt.cho > 2500); }   /* rt.cho: deck ghi một dòng bảng xong mà 2,5 giây chưa thấy Realtime đẩy dòng nào về: dây im, hỏi như cũ tới khi có dòng tới */
  function gan(ws) { rt.ws = ws; rt.vao = false; rt.thay = false; rt.cho = 0; xoa(); ws.addEventListener('message', ngheTin); ws.addEventListener('close', function () { if (rt.ws === ws) { rt.vao = false; rt.thay = false; xoa(); } }); }
  function xoa(les) { for (var k in KHO) if (!les || hop(KHO[k].q, les)) { KHO[k].cu = true; KHO[k].lan++; } }

  /* deck: nghe nhờ dây sẵn có (khối bình chọn tự mở, tự nối lại, tự giữ nhịp) */
  if (typeof WS0 === 'function') {
    var WS1 = function (u, p) { var w = p === undefined ? new WS0(u) : new WS0(u, p); try { if (deck() && /\/realtime\/v1\//.test(String(u))) gan(w); } catch (e) {} return w; };
    WS1.prototype = WS0.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach(function (c, i) { WS1[c] = i; });
    try { W.WebSocket = WS1; } catch (e) {}
  }
  /* máy em: một dây riêng, chỉ nghe đúng nhãn chiếu của bài đang mở */
  var lui = 0, henNoi = 0, so = 0;
  function noi(q, key) {
    if (deck() || bo || (BAI !== '*' && (' ' + BAI + ' ').indexOf(' ' + q.les.v.replace(/^BOARD-|-SLIDE$/g, '') + ' ') < 0) || D.hidden || typeof WS0 !== 'function' || !key || henNoi) return;
    var kenh = q.lop + '|' + q.les.v; if (rt.ws && rt.ws.readyState <= 1 && rt.kenh === kenh) return;
    try { if (rt.ws) rt.ws.close(); } catch (e) {}
    var w; try { w = new WS0(q.goc.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(key) + '&vsn=1.0.0'); } catch (e) { return; }
    gan(w); rt.kenh = kenh;
    w.addEventListener('open', function () { w.send(JSON.stringify({ topic: 'realtime:slide-' + kenh.replace(/[^\w-]/g, '_'), event: 'phx_join', ref: String(++so),
      payload: { config: { broadcast: { self: false }, postgres_changes: [{ event: 'INSERT', schema: 'public', table: 'submissions', filter: 'lesson=eq.' + q.les.v }] } } })); });
    w.addEventListener('message', function () { if (rt.thay) lui = 0; });
    w.addEventListener('close', function () { if (rt.ws !== w) return; lui = Math.min(lui + 1, 6); henNoi = setTimeout(function () { henNoi = 0; }, 2000 * lui); });   /* lượt hỏi kế tự gọi noi() */
  }
  setInterval(function () { if (!deck() && rt.ws && rt.ws.readyState === 1) { try { rt.ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++so) })); } catch (e) {} } }, 20000);

  /* ── được giữ lời đáp bao lâu (mili giây) ─────────────────────── */
  function laChieu(q) { return q.les.op === 'eq' && /^BOARD-.+-SLIDE$/.test(q.les.v); }
  function dangChieu() { var b = D.getElementById('chieuNut'); return !!(b && b.classList.contains('on')); }
  function hanKho(q, e) {
    if (boQuen()) return 60000;
    if (e.cu) return 0;
    if (!deck()) {
      if (q.tran === 1 && q.cot.join() === 'id') return 60000;      /* «lớp học bài này chưa?» (VA-NHACHUAHOC) hỏi 40 lần mỗi phút khi bài chưa học */
      if (!laChieu(q) || q.tran !== 1) return 0;
      if (W.__oNha) return 60000;                                   /* ở nhà: thầy không kéo slide */
      if (song()) return 5000;   /* 25/12 18:0x phiên Quy Trình: 12 → 5 giây. Realtime im giữa chừng thì em trễ một lần tối đa 5 giây (đo: 12 giây lỡ hai slide, 5 giây theo đủ 19/19) */
      var t = e.ds[0] && Date.parse(e.ds[0].created_at), im = nay() + (lech || 0) - (t || 0);
      return !t || im > 95000 ? (im < 6 * 36e5 && t ? 3000 : 5000) : 0;   /* dòng ôi: chưa ai chiếu, hỏi thưa; đang chiếu mà chưa có Realtime: như cũ */
    }
    if (song()) return 10000;   /* 25/12: 20 → 10 giây, sót dòng thì viên «đã nộp» trễ tối đa 10 giây; deck chỉ là một máy nên không tốn thêm bao nhiêu */
    if (dangChieu() || nay() - bam < 2000) return 0;                /* thầy vừa bấm gì đó (vd ↻ tải lại): hỏi thật */
    return D.hidden ? 300000 : 30000;                               /* deck mở để soạn, để quên */
  }
  /* đối chiếu: máy chủ có dòng (cũ hơn 5 giây) mà mình không có → Realtime sót */
  function doiChieu(q, truoc, ds) {
    if (!truoc || !song() || q.cot.indexOf('created_at') < 0) return;
    var co = {}, gh = nay() + (lech || 0) - 3000; truoc.forEach(function (r) { co[gio(r.created_at)] = 1; });
    var sot = ds.filter(function (r) { return !co[gio(r.created_at)] && Date.parse(r.created_at) < gh; });
    if (!sot.length) return;
    dem.lech++; dem.sot = (dem.sot || []).concat(sot.slice(0, 2).map(function (r) { return q.les.v.slice(0, 40) + ' ' + r.created_at; })).slice(-6);
    rt.nghi = nay() + 6000;   /* đang ngờ thì hỏi như cũ, khỏi chậm thêm lượt nào */
    var ws = rt.ws; setTimeout(function () {   /* chờ thêm 6 giây: dòng ấy tới trễ (máy đang nặng) thì thôi, không tới mới là sót */
      if (bo || rt.ws !== ws || !rt.thay) return;
      var mat = sot.filter(function (r) { return !Object.keys(DAY).some(function (k) { return k.slice(-26) === gio(r.created_at); }); });
      if (!mat.length) return;
      dem.mat += mat.length; if (++dem.lan >= 2 || q.tran === 1) { bo = true; xoa(); try { console.warn('[nheTai] Realtime sót dòng, về hỏi như cũ'); } catch (e) {} }
    }, 6000);
  }

  /* hàm máy chủ hỏi mỗi phút mà cả buổi gần như không đổi: giữ 5 phút, em làm gì khác thì bỏ · dòng ghi hỏng y hệt (mã 4xx) lặp lại: thôi gửi 5 phút */
  var HONG = {};
  function giuTam(l, o, self, args, khoa, han, chi) {
    var c = RP[khoa]; if (c && nay() - c.luc < han) { dem.do++; return Promise.resolve(new W.Response(c.b, { status: 200, headers: { 'content-type': 'application/json' } })); }
    dem.mang++; return goc.apply(self, args).then(function (r) { if (r.ok) r.clone().text().then(function (b) { if (!chi || chi.test(b)) RP[khoa] = { b: b, luc: nay() }; }, function () {}); return r; });
  }
  var THUA = /\/rest\/v1\/rpc\/(bt_han_gan_nhat|bt_xin_trang_thai)$/, DOC = /\/rest\/v1\/rpc\/(buoi_dang_mo|bt_thi_dua|bt_han_gan_nhat|bt_xin_trang_thai|si_doi_co_mat|noi_diem|hb_top3_lop_gv|pod_top3_lop_gv|on_bai_truoc|bt_buoi_ct|bt_buoi_em)(\?|$)/, RP = {};

  function hoi(q, u, o, self) {
    var e = KHO[q.khoa], lan0 = e ? e.lan : 0, truoc = e && !e.cu ? tuKho(q, e) : null; if (truoc) truoc = truoc.slice();   /* chép ra: dòng đẩy tới lúc đang chờ không được sửa bản đem đối chiếu */
    dem.mang++;
    return goc.call(self, u, o).then(function (r) {
      if (!r.ok) return r;
      var d = 0; try { d = Date.parse(r.headers.get('date')) || 0; } catch (x) {} if (d) lech = d - nay();
      return r.clone().json().then(function (ds) {
        if (!Array.isArray(ds)) return r;
        coEm(q, ds); doiChieu(q, truoc, ds);
        var c = KHO[q.khoa], doi = c && c.lan !== lan0;
        KHO[q.khoa] = { q: q, ds: ds.slice(), bien: q.bien[0] || null, luc: nay(), lan: c ? c.lan : 0, cu: !!doi, day: !!(q.tran && ds.length >= q.tran) };   /* có dòng đẩy tới trong lúc chờ: lượt sau hỏi lại */
        return r;
      }, function () { return r; });
    }, function (x) { if (!x || x.name !== 'AbortError') { rt.thay = false; xoa(); } throw x; });   /* mạng hỏng: thôi tin dây, hỏi như cũ để khối «Mất mạng» (VA-MANGEM) thấy ngay */
  }
  W.fetch = function (u, o) {
    var self = this === undefined ? W : this, l = typeof u === 'string' ? u : (u && u.url) || '', met = String((o && o.method) || (u && u.method) || 'GET').toUpperCase();
    if (!/supabase\.co\/rest\/v1\//.test(l)) return goc.apply(self, arguments);
    if (met === 'POST' && THUA.test(l) && !deck()) return giuTam(l, o, self, arguments, l + '|' + (o && o.body), 300000);
    if (met === 'POST' && /\/rpc\/vao_lop_ma$/.test(l) && !deck()) return giuTam(l, o, self, arguments, l + '|' + (o && o.body), 60000, /"THỬ [12] /);   /* máy thử của thầy hỏi 15 giây một lần */
    if (deck() && ((D.hidden && !dangChieu()) || boQuen()) && (DOC.test(l) || (met === 'GET' && /\/students\?/.test(l)))) return giuTam(l, o, self, arguments, l + '|' + (o && o.body), 300000);   /* deck để quên ở tab khác */
    if (met !== 'GET') {
      if (!DOC.test(l)) {
        var les = null, g = null; if (met === 'POST' && /\/submissions(\?|$)/.test(l)) { try { g = JSON.parse(o.body); les = !Array.isArray(g) && g.lesson; } catch (e) {} }
        var kh = les && /^BOARD-.+-(SLIDE|HERE)$/.test(les) ? [g.class_id, les, g.student_id, g.right_cnt].join('|') : '', hg = kh && HONG[kh];
        if (hg && hg.n >= 3 && nay() - hg.luc < 300000) { dem.do++; return Promise.resolve(new W.Response(hg.b, { status: hg.st, headers: { 'content-type': 'application/json' } })); }
        if (!les) { RP = {}; }
        var xg = function () { if (!les) xoa(); else if (!song()) xoa(les); };   /* mình vừa ghi: Realtime sống thì dòng ấy tự đẩy về; không thì lượt sau hỏi thật */
        var g0 = nay(); xg(); dem.mang++; return goc.apply(self, arguments).then(function (r) {
          xg();
          if (r.ok && les && deck() && rt.thay && !rt.cho && !(rt.dong >= g0) && /^BOARD-/.test(les)) rt.cho = nay();
          if (kh && r.ok) delete HONG[kh];
          else if (kh && r.status >= 400 && r.status < 500 && r.status !== 408 && r.status !== 429 && r.status !== 402) r.clone().text().then(function (b) { HONG[kh] = { n: (hg ? hg.n : 0) + 1, luc: nay(), st: r.status, b: b }; }, function () {});
          return r;
        });
      }
      dem.mang++; return goc.apply(self, arguments);
    }
    if (/\/rest\/v1\/buoi_day\?.*limit=1$/.test(l) && !deck()) return giuTam(l, o, self, arguments, l, 60000);
    var q = typeof u === 'string' ? giai(l) : null; if (!q) { dem.mang++; return goc.apply(self, arguments); }
    if (laChieu(q) && q.tran === 1 && !W.__oNha) { var h = (o && o.headers) || {}; noi(q, h.apikey); }
    var e = KHO[q.khoa];
    if (e && nay() - e.luc < hanKho(q, e)) { var ds = tuKho(q, e); if (ds) { dem.do++; return Promise.resolve(lamDap(ds)); } }
    return hoi(q, u, o, self);
  };
  for (var k in goc) try { W.fetch[k] = goc[k]; } catch (e) {}
  D.addEventListener('visibilitychange', function () { if (!D.hidden) xoa(); });   /* em mở lại máy: hỏi thật ngay */
  W.__nheTai = function () { return { mang: dem.mang, do: dem.do, lech: dem.lech, mat: dem.mat, sot: dem.sot, tatVi: bo, realtime: song(), quen: boQuen() }; };
})();

/* ── khoi_gotiep.js ── */
/* ==VA-GOTIEP-25-12== TRANG EM · đang gõ ô này, bấm phím Enter / Next trên bàn phím thì con trỏ sang ô kế của cùng slide (R3 kế hoạch đêm 25/12).
   Đo 25/12: máy 360×640 mở bàn phím thì 17 trên 32 lần ô kế nằm khuất, mà phím Enter không làm gì: đang nghe em phải đóng phím, cuộn, chạm ô. Không đổi chữ, câu, khoá, điểm; không tự nộp.
   Chỉ ô điền một dòng (input.gap); ô viết đoạn, Dictation, Word Hunt, ô tên không đụng. Nguồn: khoi_gotiep.js → site/khoi-chung-tq.js (va_tratu_that.py) · bài kiểm: do_man_chromium/gokip.mjs, t_gotiep.mjs */
(function (W, D) {
  if (!D || W.__goTiep) return; W.__goTiep = 1;
  function o(e) { return !!(e && e.matches && e.matches('#page section.slide.on:not(.dictSlide) input.gap') && !e.closest('.dictRow,.whRow')); }
  function ds(e) { return [].filter.call(e.closest('section.slide').querySelectorAll('input.gap'), function (x) { return o(x) && !x.disabled && !x.readOnly && x.getClientRects().length; }); }
  function ke(e) { var L = ds(e); return L[L.indexOf(e) + 1] || null; }
  function lo(e) { e.scrollIntoView({ block: 'center' }); }   /* ô mới nằm giữa phần màn còn trống: thấy cả câu của nó lẫn ô sau nữa */
  D.addEventListener('focusin', function (e) { if (!o(e.target)) return; var k = ke(e.target) ? 'next' : 'done'; if (e.target.getAttribute('enterkeyhint') !== k) e.target.setAttribute('enterkeyhint', k); });
  D.addEventListener('keydown', function (e) {
    if ((e.key !== 'Enter' && e.keyCode !== 13) || e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey || !o(e.target)) return;
    e.preventDefault(); var k = ke(e.target); if (!k) { e.target.blur(); return; } k.focus({ preventScroll: true }); lo(k); setTimeout(function () { if (D.activeElement === k) lo(k); }, 380);
  });
})(window, document);

/* ── khoi_nhadung.js ── */
/* ==VA-NHADUNG-25-12== ở nhà, nộp xong: khoanh xanh phương án ĐÚNG và tô chữ đáp án của ô điền.
   Hai luật CSS này có sẵn từ VA-NHAKQ-26-09 nhưng nằm ở <head> ngoài gói; trang dựng xong thì <head> ấy bị thay, nên thông báo «câu sai có đáp án ngay bên dưới» mà em không thấy phương án đúng.
   Bài lớp CHƯA học (body.anDapAn) và phần nghe đang chờ lượt hai (data-nghe-cho) vẫn giấu như cũ. */
(function () {
  var D = document; if (window.__nhaDung) return; window.__nhaDung = 1;
  var T = 'html body:not(.anDapAn) #page section.slide:not([data-nghe-cho]) .nhaDung{outline:3px dashed #4fdd80;outline-offset:2px}html body:not(.anDapAn) #page .nhaDap{display:block;margin-top:4px;font-size:.8em;font-weight:700;color:#4fdd80}html body.anDapAn #page .nhaDap{display:none}';
  function giu() { if (!D.head || D.getElementById('nhaDungCss')) return; var s = D.createElement('style'); s.id = 'nhaDungCss'; s.textContent = T; D.head.appendChild(s); }
  giu(); setInterval(giu, 1500);
})();

/* ── khoi_kieuvo.js ── */
/* ==VA-KIEUVO-26-12== bốn mảng kiểu thầy đã duyệt 26/09, 28/09 đang KHÔNG có tác dụng trên máy em (Kho 10 W2, phiên A1)
   Vì sao: chúng nằm ở vỏ ngoài tệp trang; lúc mở gói, bộ mở gói thay cả thẻ <html> nên mọi <style> ở vỏ mất theo (đã biết từ VA-DNAN-29-09, mới cứu hai ô đăng nhập).
   Đo 02:3x 26/12 trên trang thật hoc-a2-c2l1, hoc-a1-c1l1, hoc-b1-c1l1: thông báo vẫn nền ĐỎ, chữ 10px. Khối chung nạp SAU lúc mở gói nên đặt lại ở đây thì còn.
   VA-PHIEUMAY-26-09 (thầy: «đổi màu nền cho các phần thông báo, đỏ không phù hợp») · VA-NHAKQ-26-09 (đáp án ở nhà màu xanh) · VA-NGHEDUNG-28-09 · VA-DOIEMBAI-28-09 (hộp «Em muốn làm gì?» nút đủ to). Thêm một điều: chữ thông báo 15px. */
(function () {
  var D = document, W = window; if (W.__kieuVo) return; W.__kieuVo = 'VA-KIEUVO-26-12';
  var s = D.createElement('style'); s.id = 'kieuVoCss';
  s.textContent = '#toast{background:rgba(18,52,60,.97)!important;color:#e8f7f4!important;border:1px solid rgba(127,243,228,.55)!important;box-shadow:0 6px 20px rgba(0,0,0,.45)!important;font-size:15px!important;line-height:1.4!important}'
    + '#page .nhaDap{display:block;margin-top:4px;font-size:.8em;font-weight:700;color:#4fdd80}#page .nhaDung{outline:2px dashed #4fdd80;outline-offset:2px}'
    + 'html body section.slide[data-khong-nghe] .ngheLaiNut{display:none!important}'
    + 'html body #stuWho .box{width:min(92vw,380px)!important;max-height:88vh!important;overflow:auto!important}html body #stuWho h3{font-size:20px!important}html body #stuWho p{font-size:15px!important;line-height:1.45!important}html body #stuWho button{font-size:16px!important;min-height:46px!important}'
    + 'html body #stuWho #whoDaLuu b{display:block;font-size:15px;margin:12px 0 6px;color:#f8c95c}html body #stuWho #whoDaLuu a{display:block;margin-top:6px;padding:12px 14px;border-radius:12px;text-decoration:none;background:rgba(62,232,211,.14);border:2px solid rgba(62,232,211,.5);color:#eafffb;font:700 16px/1.3 inherit}html body #stuWho #whoDaLuu a.them{background:transparent;border-style:dashed;color:#9fe8d8;font-size:15px}';
  function gan() { if (D.getElementById('page') && !s.isConnected) (D.head || D.documentElement).appendChild(s); }
  gan(); var n = 0, h = setInterval(function () { gan(); if (++n > 20) clearInterval(h); }, 500);
})();

/* ── khoi_bangluat.js ── */
/* ==VA-BANGLUAT-25-12== khoi_bangluat.js · khối cho khoi-chung-tq.js, chỉ trang bài A2 (hoc-a2-*) và trang làm ở nhà (lam-a2-*).
   Bảng luật ngữ pháp (.gt > .gc) có khung ở deck thầy nhưng 11 trang em và 11 trang làm thiếu CSS: các luật dính liền nhau. Khối trả lại khung; trang nào đã có sẵn thì tự bỏ qua. Chỉ CSS, không đụng chữ, câu chấm.
   Kèm: ô chọn đứng ngay sau dấu chấm câu («story.[When]») thì cách ra một khoảng chữ. */
(function () {
  if (window.__bangLuat || !/^(hoc|lam)-a2-/.test(location.pathname.split('/').pop() || '')) return;
  window.__bangLuat = 1;
  function cach() {
    [].forEach.call(document.querySelectorAll('section.slide .crow .qopt.inline'), function (q) {
      var t = q.previousSibling; if (t && t.nodeType === 3 && /\S$/.test(t.nodeValue) && !q.style.marginLeft) q.style.marginLeft = '.45em';
    });
  }
  var CSS = '.gt{display:grid;gap:1px;background:var(--line,rgba(255,255,255,.2));border:1px solid var(--line,rgba(255,255,255,.2));border-radius:14px;overflow:hidden}'
      + 'X.gc{background:var(--bg2,#1d3e5e);padding:.7rem 1rem;line-height:1.42}X.gc b{color:var(--amber,#f8c95c)}'
      + '@media(max-width:699px){X{grid-template-columns:1fr!important}X.gc{padding:.65rem .85rem}}';
  function ve() {
    var g = document.querySelector('section.slide .gt, details.hoc .gt'); if (!g && !document.querySelector('section.slide, details.hoc')) return false; cach(); if (!g) return true;
    if (document.getElementById('bangLuatCss')) return true;
    if (getComputedStyle(g).display === 'grid') return true;   /* trang đã có luật .gt */
    var s = document.createElement('style'); s.id = 'bangLuatCss';
    s.textContent = ['section.slide .gt', 'details.hoc .gt'].map(function (x) { return x + CSS.slice(3).replace(/X\.gc/g, x + ' .gc').replace(/X/g, x); }).join('')
      + 'details.hoc .gt{margin:.5rem 0}details.hoc .gt .gc{background:#15403b}'
      + 'section.slide .wcount{display:flex;align-items:center;gap:.6rem;margin-top:.5rem;font-weight:700}section.slide .wcount .n{color:var(--amber,#f8c95c)}';
    document.head.appendChild(s); return true;
  }
  var n = 0, t = setInterval(function () { if (ve() || ++n > 20) clearInterval(t); }, 1000); ve();
})();

/* ── khoi_odien.js ── */
/* ==VA-ODIEN-25-12== (BẢN THỬ, chờ thầy duyệt · việc 12, Kho 6 S1) điện thoại dọc, mọi trang em:
   ① ô điền MỘT từ rộng vừa một từ (trước: rộng gần hết màn, câu gãy làm ba dòng, dấu chấm rơi xuống dòng riêng)
   ② biểu tượng cuối tiêu đề đi cùng từ cuối, không rơi một mình xuống dòng dưới
   ③ hai câu lệnh nói cùng một việc trên một slide thì giữ một (bảy trang có «Tap a card…», «At home: listen again…»; LS Ch1 L2 bỏ «Tap each card.», giữ «Use these words when you speak.»)
   Chỉ đổi bề rộng và dấu cách; khoá, chữ, cách chấm giữ nguyên. Lùi: bỏ khối này. */
(function () {
  if (window.__oDien) return; window.__oDien = { ban: 'VA-ODIEN-25-12' };
  var D = document, CSS = '@media (max-width:700px){#page input.gap[data-max="1"]{width:8.4em}#page .dictRow input.gap{width:9em}}';
  var CUOI = /[ \u00a0]((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\u200d\ufe0f\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}]*)\s*$/u;
  var LAP = /^(Tap a card\. Listen and repeat\.|At home: listen again and fill each gap\.)$/;
  function dinh(h) {   /* chữ cuối cùng của tiêu đề, bỏ qua nút con (💡 Gợi ý…) */
    if (h.__oDien) return; var w = D.createTreeWalker(h, 4), n, c = null;
    while ((n = w.nextNode())) if (n.nodeValue.trim() && !(n.parentNode.closest && n.parentNode.closest('button,summary,.note'))) c = n;
    if (!c) return; h.__oDien = 1; var v = c.nodeValue, m = v.replace(CUOI, '\u00a0$1');
    if (m !== v) c.nodeValue = m; else if (/^\s*(?:\p{Extended_Pictographic})/u.test(v) && c.previousSibling) c.nodeValue = '\u00a0' + v.replace(/^\s+/, '');
  }
  function nhip() {
    if (D.head && !D.getElementById('odCss')) { var s = D.createElement('style'); s.id = 'odCss'; s.textContent = CSS; D.head.appendChild(s); }   /* gói mở ra thì cả trang được thay, style phải đặt lại */
    var P = D.getElementById('page'); if (!P) return; [].forEach.call(P.querySelectorAll('section.slide h1, section.slide h2'), dinh);
    [].forEach.call(P.querySelectorAll('section.slide .sub'), function (e) { var t = e.textContent.trim(), sl; if (!e.__oDien && LAP.test(t) && (sl = e.closest('section')) && (t[0] === 'T' ? sl.querySelector('.vLenh') && !e.matches('.vLenh') /* VA-VLENHCON-26-12: chính nó là câu lệnh duy nhất thì giữ (LS Ch2 L4, RW Ch2 L4, Ch3 L4, Ch4 L4) */ : /Bắt buộc ở nhà/.test(sl.textContent))) { e.__oDien = 1; e.style.display = 'none'; } else if (!e.__oDien && /^Tap each card\. Use these/.test(t) && (sl = e.closest('section')) && sl.querySelector('.vLenh')) { e.__oDien = 1; e.textContent = 'Use these words when you speak.'; } });
  }
  nhip(); setInterval(nhip, 900);
})();

/* ── khoi_lamhoc.js ── */
/* ==VA-LAMHOC-25-12== khoi_lamhoc.js · khối cho khoi-chung-tq.js, chỉ trang làm ở nhà A2 (lam-a2-*): phần «📘 Học trước khi làm» đọc được như ở trang học.
   Trang làm sinh từ trang học nhưng bỏ hết CSS của từng slide, nên bảng và thẻ rã thành chữ rời («it subject has verb» dính thành «itsubject hasverb»).
   ① thẻ, bảng có lại khung ② ẩn «Today’s plan» (kế hoạch 60 phút trên lớp), dòng «Next: 1/5», khung trống ③ thanh ▶ All về cỡ vừa. Chỉ hình thức: không đụng câu hỏi, ô trả lời, nút nộp. */
(function () {
  var D = document; if (window.__lamHoc || !/^lam-a2-/.test(location.pathname.split('/').pop() || '')) return; window.__lamHoc = 1;
  var H = 'details.hoc ', T = function (ds) { return ds.split(' ').map(function (x) { return H + '.' + x; }).join(','); };
  var CSS = T('bqThe g8The nlCot ha-the skC ptThe gpR msR skHang lhThe') + '{background:#15403b;border-radius:12px;padding:.6rem .85rem;margin:.45rem 0}'
    + T('nlTen g8Dau ha-ctitle skT ptTen skDung cnTu lhDau bqCong') + '{color:#f8c95c;font-weight:800}'
    + T('skN gpN msN ptSo s10So') + '{display:inline-block;min-width:1.5em;margin-right:.45em;border-radius:99px;background:#f8c95c;color:#10202b;font-weight:800;font-size:.85em;text-align:center;line-height:1.5em}'
    + T('skDau ptMui dictSo') + '{display:none}.cham .dictSo,.card:empty{display:none}'
    + T('g8Vd nlTin cnHet bqVd gpX skF skVd') + '{margin-top:.2rem}' + T('nlTin bqVi skG ptChu') + '{opacity:.85}'
    + H + '.msR{display:flex;gap:.2rem;align-items:flex-start}' + H + '.ptThe{display:grid;grid-template-columns:auto auto 1fr;gap:0 .5rem;align-items:center}' + H + '.ptThe .ptChu{grid-column:1/-1}'
    + H + '.cnTu{margin-top:.7rem;border-top:1px solid rgba(255,255,255,.18);padding-top:.5rem}'
    + H + '.bqN em{font-style:normal;font-size:.72em;color:#f8c95c;margin:0 .15em 0 .3em}' + H + '.bqN em::before{content:"("}' + H + '.bqN em::after{content:")"}'
    + H + '.bqX,' + H + '.bqV{display:block;margin-top:.2rem}' + H + '.skNhan i{margin-right:.35em}'
    + H + '.s10Buoc{list-style:none;padding:0;margin:.4rem 0}' + H + '.s10Goi .loai{display:inline-block;margin:0 .45em;padding:0 .5em;border-radius:6px;background:rgba(255,255,255,.14);font-size:.8em}' + H + '.s10Lenh .vi{display:block;margin-top:.2rem}'
    + H + '.h7Sau,' + H + '.h7Vi3{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;font-size:.85rem;text-align:center}' + H + '.h7Vi3 .card{margin:0;padding:.4rem}' + H + '.h7Vi3 .card svg{display:block;margin:0 auto}' + H + '.spStepTen,' + H + '.spCauEm{display:none}'
    + H + '.spRow{display:flex;gap:.3rem;align-items:flex-start;margin:.35rem 0}' + H + '.spRow>.spNum{flex:none;min-width:1.5em;border-radius:99px;background:#f8c95c;color:#10202b;font-size:.85em;text-align:center;line-height:1.5em}'
    + H + '.bbKhung u{display:inline-block;min-width:3.2em;text-decoration:none;border-bottom:2px solid #f8c95c}' + H + '.bbDau span{margin-right:.4em}'
    + H + '.wcount,' + H + '.kcDocTrong{display:none}' + H + 'mark{background:none;color:#f8c95c;font-weight:700}' + H + '.bb small,' + H + '.hgThe small{display:block;opacity:.75;font-size:.75em}' + H + '.bb{margin:.6rem 0}' + H + '.hgTrong{display:inline-block;min-width:3em;border-bottom:2px solid #f8c95c}' + H + '.hgHang{margin:.55rem 0}'
    + H + '.ncHang{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:.4rem 0}' + H + '.ncHang button{font-size:.95rem!important;padding:.35rem .8rem!important}' + H + '.ncHang .ncGoi{font-size:.85rem!important}';
  function ve() {
    if (!D.querySelector('.cham')) return false; var L = function (q, f) { [].forEach.call(D.querySelectorAll(q), f); };
    if (!D.getElementById('lamHocCss')) { var s = D.createElement('style'); s.id = 'lamHocCss'; s.textContent = CSS; D.head.appendChild(s); }
    L('details.hoc', function (e) { var t = e.querySelector('summary'); if (t && /Today[’']s plan\s*$/.test(t.textContent)) e.hidden = true; });
    L('.card', function (e) { if (!e.children.length && !e.textContent.trim()) e.textContent = ''; });   /* khung trống thì ẩn bằng :empty, sau này có chữ là tự hiện */
    L('details.hoc b,details.hoc i,details.hoc span', function (e) { var k = e.nextSibling; if (/^\d$/.test(e.textContent) && k && (k.nodeType === 3 ? /^\S/.test(k.nodeValue) && !/^[.,)%:]/.test(k.nodeValue) : 0)) e.style.marginRight = '.45em'; });
    L('details.hoc', function (e) {   /* khung chỉ có việc bấm, gõ ở slide lớp mà trang làm không có ô: ẩn */
      if (e.hidden || e.querySelector('audio,svg,img,input,textarea,.gt')) return; var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll('summary,.kick,h2,.spStep,.spStepTen,.vi,.hgVi,.hgBa,style'), function (x) { x.remove(); });
      if (c.textContent.replace(/👂.*$/, '').replace(/\s+/g, '').length < 25) e.hidden = true;
    });
    L('details.hoc div:not([class]):not([id])', function (e) {
      var c = [].slice.call(e.children), n; if (e.__lh || c.length < 3 || c.some(function (x) { return x.tagName !== 'DIV'; })) return; e.__lh = 1;
      if (c.every(function (x) { return !x.className && x.children.length === 2 && x.lastElementChild.className === 'neoO'; })) return c.forEach(function (x) { x.className = 'lhThe'; x.firstElementChild.className = 'lhDau'; });
      if (c.length < 8 || c.some(function (x) { return x.className; }) || !/^(Nghĩa|Cấu trúc)$/.test(c[0].textContent.trim())) return;   /* bảng ngữ pháp ba cột đã mất tên lớp: mỗi hàng ba ô, hàng tiêu đề thì ẩn */
      n = c.length % 3 || 3; c.forEach(function (x, i) { if (i < n) x.hidden = true; else if ((i - n) % 3 === 0) x.className = 'cnTu'; });
    });
    return true;
  }
  var n = 0, t = setInterval(function () { if (ve() || ++n > 20) clearInterval(t); }, 1000); ve();
})();

/* ── khoi_chamhinh.js ── */
/* ==VA-CHAMHINH-26-12== khoi_chamhinh.js · hình bấm được, MỘT khối cho deck thầy và trang em. Cấu hình nằm ở data-cham của slide (JSON), bảng ở bang_cham.py.
   kieu: chon (chạm một hay nhiều hình rồi Check) · thutu (chạm theo thứ tự, hiện 1, 2, 3) · ghep (chạm hình rồi chạm chữ) · cau (chạm hình thì khung câu có sẵn phần ấy) · nghe (chạm hình nghe và thấy từ)
   o: "bộ chọn" của các ô, hoặc {hinh:"bộ chọn chỗ bọc svg", vung:[[x,y,w,h],…]} theo toạ độ viewBox · ten: tên từng ô · dung: các ô đúng (đếm từ 1)
   ban 2 (26/12): một ô nhiều vùng [[…],[…]] · vùng 5 số = [hình thứ mấy, x,y,w,h] · o.boc: 1 khi hình nằm chung hộp với chữ (bọc riêng svg) · o.hep = {hinh, svg, vung} khi điện thoại dùng hình khác · thutu không có dung = thứ tự của em, không Check, cần so · nhieu: số ô chạm được ·
   ghep với o2/ten2: hình với hình, ky/ky2 = chữ ghi lên ô bên kia khi đã ghép (không có thì ✓); du:1 = một cặp là đủ · viet {o, thay, dau, xep}: đưa khung vào ô viết, CHỈ khi ô trống hay còn nguyên khung máy đưa · bam: bộ chọn nút sẵn có để bấm hộ · hang: 1 = thêm hàng nút tên dưới hình trên điện thoại · ngay: 1 = chỉ một ô đúng, chạm là báo liền, không cần Check · theo [bộ chọn các câu, lớp câu đang mở], chuaLoi: ô đúng đổi theo câu (dung, dungLoi, saiLoi, saiRieng là danh sách theo câu) · dien {tim, thay} hay danh sách nhiều chỗ; thêm trong = chỉ tìm trong bộ chọn ấy, hoặc o = điền thẳng vào phần tử ấy · an: bộ chọn phần tử cũ cần ẩn khi khối đã dựng xong · canh: bộ chọn dòng chữ để đặt Check CÙNG HÀNG trên deck, khi thêm một hàng làm chữ slide bị co (đo bằng co_chu.mjs) · lenh: câu lệnh máy đặt khi slide không có câu nào để đổi · de: câu mẫu để nghe hay đọc
   doi: [[chữ cũ, chữ mới]] · chỉ thay khi khối đã dựng xong, khối hỏng thì slide y như cũ. Không chấm, không gửi gì đi, không nhớ qua lần tải lại. */
(function () {
  if (window.__chamHinh) return; window.__chamHinh = 1;
  var D = document, EM = 0;
  var CSS = '.cmNut{position:absolute;z-index:3;margin:0;padding:0;border:0;background:transparent;cursor:pointer;border-radius:var(--cmr,18px);-webkit-tap-highlight-color:transparent;touch-action:manipulation;box-sizing:border-box}'
    + '.cmNut:focus{outline:none}.cmNut:focus-visible{outline:3px solid #9fd0ff;outline-offset:2px}'
    + '@media (hover:hover){.cmNut:hover{box-shadow:inset 0 0 0 2px rgba(240,180,41,.55)}}'
    + '.cmNut[aria-pressed=true]{box-shadow:inset 0 0 0 max(3px,calc(var(--cm)*4)) #f0b429}'
    + '.cmDau{position:absolute;right:calc(var(--cm)*10);bottom:calc(var(--cm)*10);min-width:calc(var(--cm)*40);height:calc(var(--cm)*40);padding:0 calc(var(--cm)*8);box-sizing:border-box;border-radius:99px;background:#f0b429;color:#1a1a1a;font:800 calc(var(--cm)*24)/calc(var(--cm)*40) "Segoe UI",system-ui,sans-serif;text-align:center;display:none}'
    + '.cmNut[aria-pressed=true] .cmDau{display:block}.cmNut.cmTr .cmDau{bottom:auto;top:calc(var(--cm)*-8);right:calc(var(--cm)*-8)}.cmNut.cmBn .cmDau{bottom:calc(var(--cm)*-14);right:calc(var(--cm)*-10)}.cmNut.cmTl .cmDau{right:auto;left:calc(var(--cm)*8);bottom:auto;top:calc(var(--cm)*8)}'
    + '.cmO,.cmChan{font-size:calc(var(--cm)*30);line-height:1.3;text-align:left}.cmO{margin-top:calc(var(--cm)*16)}.cmChan{display:flex;flex-wrap:wrap;align-items:center;gap:calc(var(--cm)*8) calc(var(--cm)*14);margin-top:calc(var(--cm)*14)}'
    + '.cmDong{margin-top:calc(var(--cm)*8);display:flex;align-items:center;justify-content:space-between;gap:calc(var(--cm)*24)}.cmDong>*{margin-top:0!important}.cmDong .cmChan{flex:1 1 0;--cmcao:64;flex-wrap:nowrap;justify-content:flex-end}.cmDong .cmLoi{flex:0 1 auto;order:-1;text-align:right}'
    + '.cmHang{display:flex;align-items:center;gap:calc(var(--cm)*10);margin-top:calc(var(--cm)*10)}.cmHang>b{flex:none;white-space:nowrap;min-width:2.4em}'
    + '.cmThe,.cmCheck,.cmLai{font-family:inherit;font-weight:700;font-size:calc(var(--cm)*28);line-height:1.15;color:inherit;min-height:max(44px,calc(var(--cm)*var(--cmcao)));padding:calc(var(--cm)*6) calc(var(--cm)*18);border-radius:99px;border:2px solid rgba(255,255,255,.28);border-color:color-mix(in srgb,currentColor 32%,transparent);background:rgba(127,150,180,.12);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
    + '.cmThe[aria-pressed=true]{border-color:#f0b429;box-shadow:inset 0 0 0 1px #f0b429;background:rgba(240,180,41,.16)}'
    + '.cmCheck{background:#ffd77a;color:#1a1a1a;border-color:#ffd77a}.cmCheck[disabled]{opacity:.45;cursor:default}.cmLai{min-width:max(44px,calc(var(--cm)*var(--cmcao)));padding:0}'
    + '.cmLoi{scroll-margin:90px 0 130px;flex:1 1 9em;min-height:1.3em;font-weight:700}.cmDe{font-weight:700}.cmHep{display:none}textarea.cmMau::placeholder{color:inherit;opacity:.9}.cmDien{scroll-margin:70px 0 100px;font-weight:800;text-decoration:underline #f0b429;text-decoration-thickness:2px;text-underline-offset:.15em}'
    + '@media (max-width:700px){.cmHep{display:grid;grid-template-columns:repeat(4,1fr)}.cmHang{gap:6px}.cmHang>b{min-width:0;font-size:.88em}.cmThe{flex:1 1 auto;padding-left:6px;padding-right:6px}.cmLoi{flex-basis:100%;order:3;min-height:2.6em}}'
    + '@media (max-width:700px) and (max-height:520px){.cmLoi{margin-bottom:56px}}';
  function tao(the, lop, chu) { var e = D.createElement(the); e.className = lop; if (chu != null) e.textContent = chu; if (the === 'button') e.type = 'button'; return e; }
  function bam(e, f) { e.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); f(); if (ev.detail) e.blur(); }); }
  function nhan(e, co) { e.setAttribute('aria-pressed', co ? 'true' : 'false'); }
  function tim(g, chu) { var w = D.createTreeWalker(g, 4, null), n; while ((n = w.nextNode())) { var i = n.nodeValue.indexOf(chu); if (i >= 0 && !/^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName)) return [n, i]; } return null; }
  function bang(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function xep(a) { return a.slice().sort(function (x, y) { return x - y; }); }

  function dung(s, C) {
    var O = [], chon = [], vi = [], noi = {}, dang = 0, lop = { tr: ' cmTr', tl: ' cmTl', bn: ' cmBn' }[C.goc] || '';
    /* 1. tìm đủ chỗ đặt nút TRƯỚC, thiếu một thứ thì thôi, chưa đụng gì vào slide */
    function gom(o) {
      if (typeof o === 'string') return [].map.call(s.querySelectorAll(o), function (e) { return [[e, null, null]]; });
      return o.vung.map(function (rs) { return (typeof rs[0] === 'number' ? [rs] : rs).map(function (r) {
        var g = s.querySelectorAll(o.hinh)[r.length > 4 ? r[0] : 0], v = g && g.querySelector(o.svg || 'svg'), b = v && (v.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number); if (!b || b.length !== 4) throw new Error('chamhinh: không thấy hình');
        if (o.boc) { var w = v.parentNode; if (!/\bcmBoc\b/.test(w.className)) { w = tao('div', 'cmBoc'); w.style.position = 'relative'; v.parentNode.insertBefore(w, v); w.appendChild(v); } g = w; }   /* VA-CHAMBOC-26-12 việc 7 */
        if (r.length > 4) r = r.slice(1); return [g, [(r[0] - b[0]) / b[2], (r[1] - b[1]) / b[3], r[2] / b[2], r[3] / b[3]], v]; }); });
    }
    var cho = gom(C.o), cho2 = C.o2 ? gom(C.o2) : [], O2 = []; if (C.o.hep && s.querySelector(C.o.hep.hinh + ' ' + (C.o.hep.svg || 'svg'))) gom(C.o.hep).forEach(function (h, i) { cho[i] = cho[i].concat(h); });
    if (cho2.length !== (C.ten2 || []).length) throw new Error('chamhinh: ' + cho2.length + ' ô bên kia');
    var ta = C.viet ? s.querySelector(C.viet.o) : null, mau = ''; if (C.viet && !ta) throw new Error('chamhinh: không thấy ô viết');
    var bh = (C.bam || []).map(function (x) { var e = s.querySelector(x); if (!e) throw new Error('chamhinh: không thấy nút ' + x); return e; });
    if (cho.length !== C.ten.length) throw new Error('chamhinh: ' + cho.length + ' ô, cần ' + C.ten.length);
    var sua = (C.doi || []).map(function (d) { var t = tim(s, d[0]); if (!t) throw new Error('chamhinh: không thấy «' + d[0] + '»'); return [t[0], d[0], d[1]]; });
    var dien = [].concat(C.dien || []).map(function (d) { var g = d.o || d.trong ? s.querySelector(d.o || d.trong) : s, t = g && (d.o ? g : tim(g, d.tim)); if (!t) throw new Error('chamhinh: không thấy khung câu'); return [d, t]; });
    var moc = C.sau ? s.querySelector(C.sau) : null; if (C.sau && !moc) throw new Error('chamhinh: không thấy chỗ đặt nút Check');
    /* 2. dựng */
    sua.forEach(function (x) { x[0].nodeValue = x[0].nodeValue.replace(x[1], x[2]); });
    dien = dien.map(function (x) { if (x[0].o) return [x[0], x[1], x[1].className, x[1].textContent]; var n2 = x[1][0].splitText(x[1][1]), sp = tao('span', '', x[0].tim); n2.splitText(x[0].tim.length); n2.parentNode.replaceChild(sp, n2); return [x[0], sp, '', x[0].tim]; });
    var hai = [];
    function dat(cho, O, ten, f) { cho.forEach(function (cs, i) { O.push(cs.map(function (c) {
      var h = c[0], r = c[1], n = tao('button', 'cmNut' + lop); if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
      n.style.cssText = 'inset:' + (r ? [r[1], 1 - r[0] - r[2], 1 - r[1] - r[3], r[0]].map(function (x) { return x * 100 + '%'; }).join(' ') : 0);
      if (!r) [].forEach.call(h.querySelectorAll('button:not(.cmNut),summary,a,.aud'), function (e) { if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; e.style.zIndex = 4; });   /* nút sẵn có trong thẻ vẫn bấm được */
      if (C.bo) n.style.setProperty('--cmr', C.bo); n.setAttribute('aria-label', ten[i]); nhan(n, false); n.appendChild(tao('span', 'cmDau', '✓')); bam(n, function () { f(i + 1); }); h.appendChild(n); if (C.o.hep && c[2]) hai.push([n, c[2]]); return n;
    })); }); }
    dat(cho, O, C.ten, cham); if (C.o2) dat(cho2, O2, C.ten2, function (j) { chamThe(j - 1); });
    if (hai.length) { var xem = function () { hai.forEach(function (x) { for (var e = x[1], an = 0; e && e !== s; e = e.parentNode) if (getComputedStyle(e).display === 'none') an = 1; x[0].style.display = an ? 'none' : ''; }); }; xem(); addEventListener('resize', xem); }
    /* khung câu nằm ở chữ mờ của ô viết; em chạm vào ô mới thành chữ thật, rời ô mà chưa viết gì thì lại là chữ mờ: 📤 không gửi khung trống như bài của em (VA-KHUNGMO-26-12) */
    var mo = ta ? ta.placeholder : '', bao = function () { ta.dispatchEvent(new Event('input', { bubbles: true })); };
    if (ta) { ta.addEventListener('focus', function () { if (!mau || (ta.value.trim() && ta.value !== mau)) return; if (ta.value !== mau) { ta.value = mau; bao(); } setTimeout(function () { var i = ta.value.indexOf('___'); if (i >= 0 && ta.value === mau) try { ta.setSelectionRange(i, i + 3); } catch (e) {} }, 60); });
      ta.addEventListener('blur', function () { if (mau && ta.value === mau) { ta.value = ''; bao(); } }); }
    var loi = tao('div', 'cmLoi'), nut = null, the = [], hang = [], can = C.so || (C.dung || []).length; loi.setAttribute('role', 'status');
    function noiLoi(t) { loi.textContent = t || '\u00a0'; if (t && EM && loi.scrollIntoView) loi.scrollIntoView({ block: innerHeight < 520 ? 'center' : 'nearest', behavior: 'smooth' }); }
    if (C.lenh || C.de) { var dl = tao('div', 'cmO cmDe', C.lenh || ''); if (C.de) { dl.appendChild(D.createElement('br')); dl.appendChild(tao('i', '', '“' + C.de + '”')); } moc.parentNode.insertBefore(dl, moc.nextSibling); moc = dl; }
    if (C.hang) { var hg = tao('div', 'cmHang cmHep'); C.ten.forEach(function (t, i) { var e = tao('button', 'cmThe', t); nhan(e, false); bam(e, function () { cham(i + 1); }); hg.appendChild(e); hang.push(e); }); moc.parentNode.insertBefore(hg, moc.nextSibling); moc = hg; }
    if (C.vi || C.the) {
      var p = tao('div', 'cmO'); (C.vi ? C.vi.hang : [C.theDau || '']).forEach(function (ten, k) {
        var h = tao('div', 'cmHang'), ds = []; if (ten) h.appendChild(tao('b', '', ten));
        (C.vi ? C.vi.the : C.the).forEach(function (t, j) { var e = tao('button', 'cmThe', t); if (ten) e.setAttribute('aria-label', ten + ': ' + t); nhan(e, false); bam(e, function () { C.vi ? chamVi(k, j) : chamThe(j); }); h.appendChild(e); ds.push(e); });
        p.appendChild(h); the.push(ds);
      }); moc.parentNode.insertBefore(p, moc);
    }
    if (C.kieu !== 'cau' && C.kieu !== 'nghe') {
      var f = tao('div', 'cmChan'); nut = C.ngay || (C.kieu === 'thutu' && !C.dung) ? null : tao('button', 'cmCheck', 'Check'); var lai = tao('button', 'cmLai', '↺'); lai.setAttribute('aria-label', 'Start again');
      if (nut) bam(nut, xet); bam(lai, function () { chon = []; vi = []; noi = {}; dang = 0; noiLoi(''); ve(); }); if (nut) f.appendChild(nut); if (!C.ngay) f.appendChild(lai); f.appendChild(loi); var cg = C.canh && !EM && s.querySelector(C.canh);
      if (cg) { var dg = tao('div', 'cmDong'); cg.parentNode.insertBefore(dg, cg); dg.appendChild(cg); dg.appendChild(f); } else moc.parentNode.insertBefore(f, moc.nextSibling);
    } else if (C.kieu === 'nghe' && moc) { var f2 = tao('div', 'cmChan'); f2.appendChild(loi); moc.parentNode.insertBefore(f2, moc.nextSibling); }
    function ve() {
      O.forEach(function (ns, i) { var k = chon.indexOf(i + 1), co = C.kieu === 'ghep' ? noi[i + 1] != null || dang === i + 1 : k >= 0, d = C.kieu === 'thutu' ? k + 1 : C.kieu === 'ghep' ? (C.o2 ? (noi[i + 1] != null ? (C.ky2 ? C.ky2[noi[i + 1]] : '✓') : '…') : noi[i + 1] != null ? C.the[noi[i + 1]] : '…') : '✓'; ns.forEach(function (n) { nhan(n, co); n.firstChild.textContent = String(d); }); if (hang[i]) nhan(hang[i], co); });
      O2.forEach(function (ns, j) { var x = Object.keys(noi).filter(function (x) { return noi[x] === j; })[0]; ns.forEach(function (n) { nhan(n, x != null); n.firstChild.textContent = x ? (C.ky ? C.ky[x - 1] : '✓') : ''; }); });
      the.forEach(function (ds, k) { ds.forEach(function (e, j) { nhan(e, C.vi ? vi[k] === j : Object.keys(noi).some(function (x) { return noi[x] === j; })); }); });
      if (nut) nut.disabled = C.kieu === 'ghep' ? Object.keys(noi).length < (C.du || O.length) : C.kieu === 'thutu' ? chon.length < can : !chon.length || (C.vi && (vi[0] == null || vi[1] == null));
      dien.forEach(function (x) { var t = chon.length ? x[0].thay[chon[0] - 1] : null; x[1].textContent = t || x[3]; x[1].className = t ? 'cmDien' : x[2]; });
      if (ta && (ta.value === mau || !ta.value.trim())) {
        var V = C.viet, m = (V.xep ? xep(chon) : chon).map(function (x, q) { return (V.dau ? V.dau[q] : '') + V.thay[x - 1]; }).join(' '); if (V.dau && chon.length < V.dau.length) m = '';
        if (m !== mau) { mau = m; ta.placeholder = m || mo; ta.classList.toggle('cmMau', !!m); ta.value = D.activeElement === ta ? m : ''; bao(); }
      }
    }
    function cau() { var a = [].slice.call(s.querySelectorAll(C.theo[0])); for (var q = 0; q < a.length; q++) if (a[q].classList.contains(C.theo[1])) return q; return -1; }
    function chung() { var b2 = C.vi.co[vi[1]]; return C.vi.co[vi[0]].filter(function (x) { return b2.indexOf(x) >= 0; }); }
    function lay(x) { return C.theo && Array.isArray(x) ? x[Math.max(0, cau())] : x; }
    function cham(i) {
      var k = chon.indexOf(i); noiLoi(''); if (C.theo && cau() < 0) return noiLoi(C.chuaLoi);
      if (C.kieu === 'ghep') { if (noi[i] != null) { delete noi[i]; dang = 0; } else dang = dang === i ? 0 : i; }
      else if (k >= 0) chon.splice(k, 1); else { var tran = C.nhieu || (C.kieu === 'cau' || C.kieu === 'nghe' || C.mot || C.ngay ? 1 : C.kieu === 'thutu' ? can : 99); if (C.nhom && chon.length && C.nhom[chon[0] - 1] !== C.nhom[i - 1]) chon = []; if (chon.length >= tran) { if (tran > 1 && C.kieu === 'cau') chon.shift(); else if (tran > 1) { noiLoi('Tap a picture again to take it out.'); return; } else chon = []; } if (C.vi && vi[0] != null && vi[1] != null && chung().length === 1) chon = []; chon.push(i); if (bh[i - 1]) bh[i - 1].click(); }
      if (C.kieu === 'nghe' && chon.length) { noiLoi(C.ten[i - 1]); try { new Audio(C.tieng[i - 1]).play()['catch'](function () {}); } catch (e) {} }
      ve(); if (C.ngay && chon.length) xet();
      if (EM && innerHeight < 520 && C.kieu === 'cau' && chon.length && dien[0]) dien[0][1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });   /* Zoom nửa màn: khung câu nằm dưới mép thì đưa lên (VA-CHAMHINHWK-26-12, Y5) */
    }
    function chamVi(k, j) { vi[k] = vi[k] === j ? null : j; noiLoi(''); ve(); }
    function chamThe(j) { noiLoi(''); if (!dang) { noiLoi('Tap a picture first.'); return; } Object.keys(noi).forEach(function (x) { if (noi[x] === j) delete noi[x]; }); noi[dang] = j; dang = 0; ve(); }
    function xet() {
      if (C.kieu === 'ghep') { var sai = O.filter(function (n, i) { return (noi[i + 1] != null || !C.du) && noi[i + 1] !== C.dung[i] - 1; }).length; if (!sai) return noiLoi('✅ ' + C.dungLoi); O.forEach(function (n, i) { if (noi[i + 1] !== C.dung[i] - 1) delete noi[i + 1]; }); ve(); return noiLoi('Not yet. ' + C.saiLoi); }
      if (C.vi) {
        var a = C.vi.co[vi[0]], d = chung(), lac = chon.filter(function (x) { return d.indexOf(x) < 0; })[0];
        if (lac) { var j = vi[a.indexOf(lac) < 0 ? 0 : 1]; chon = chon.filter(function (x) { return d.indexOf(x) >= 0; }); ve(); return noiLoi('Not yet. ' + C.saiLoi.replace('{the}', C.vi.goi[j]).replace('{o}', C.ten[lac - 1])); }
        if (chon.length < d.length) return noiLoi(C.thieuLoi); return noiLoi('✅ ' + (d.length > 1 ? C.dungNhieu : C.dungLoi).replace('{o}', xep(d).join(', ').replace(/, (\d+)$/, ' and $1')));
      }
      var D2 = lay(C.dung), R = lay(C.saiRieng); if (C.kieu === 'thutu' ? bang(chon, D2) : bang(xep(chon), xep(D2))) return noiLoi('✅ ' + lay(C.dungLoi));
      var rieng = C.kieu === 'chon' && R && chon.filter(function (x) { return D2.indexOf(x) < 0 && R[x]; })[0], thieu = C.kieu === 'chon' && C.thieuLoi && chon.length < D2.length && chon.every(function (x) { return D2.indexOf(x) >= 0; });
      if (thieu) return noiLoi(C.thieuLoi); if (C.kieu === 'thutu') { var q = 0; while (chon[q] === C.dung[q]) q++; chon = chon.slice(0, q); } else chon = chon.filter(function (x) { return D2.indexOf(x) >= 0; }); ve(); noiLoi('Not yet. ' + (rieng ? R[rieng] : lay(C.saiLoi)));
    }
    if (C.theo && window.MutationObserver) { var cu = cau(); new MutationObserver(function () { var q = cau(); if (q !== cu) { cu = q; chon = []; noiLoi(''); ve(); } }).observe(s, { subtree: true, attributes: true, attributeFilter: ['class'] }); }
    if (C.an) [].forEach.call(s.querySelectorAll(C.an), function (e) { e.style.setProperty('display', 'none', 'important'); });
    noiLoi('');
    ve();
  }
  function quet() {
    var S = D.querySelectorAll('section.slide[data-cham]:not([data-cmok])'); if (!S.length) return;
    if (!D.getElementById('VA-CHAMHINH-css')) { EM = /\bstudent\b/.test(D.body.className); var c = tao('style', ''); c.id = 'VA-CHAMHINH-css'; c.textContent = 'section.slide[data-cham]{--cm:' + (EM ? '.0625rem;--cmcao:64' : '1px;--cmcao:84') + '}' + CSS; D.head.appendChild(c); }
    [].forEach.call(S, function (s) { s.setAttribute('data-cmok', '1'); try { dung(s, JSON.parse(s.getAttribute('data-cham'))); } catch (e) { s.setAttribute('data-cmok', 'hong'); if (window.console) console.warn(String(e && e.message || e)); } });
  }
  var lan = 0, h = setInterval(function () { quet(); if (++lan > 60) clearInterval(h); }, 700); quet();
})();

/* ── khoi_toidoan.js ── */
/* ==VA-TOIDOAN-26-12== phiên Nghiệm Thu (bảng duyệt 27/12, mục 237) · trang em, bài đọc: slide ghi «Read · paragraphs 4–5» thì khung bài mở sẵn ở đoạn 4 (trước nay luôn mở ở đoạn 1, em phải kéo hai, ba màn).
   Chỉ làm MỘT lần cho mỗi slide, khi em chưa kéo khung bài. Không đổi chữ, không đổi màu, không bấm hộ. */
(function () { try { var W = window, D = document; if (W.__toiDoan) return; W.__toiDoan = {};
  function khung(e) { for (var k = e.parentElement; k && k !== D.body; k = k.parentElement) if (k.scrollHeight > k.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(k).overflowY)) return k; return null; }
  function doan(s) { var r = s.querySelector('.rws-right'), h = r && r.querySelector('.rhead'), g = r && r.querySelector('.qgroup'), m = h && /\bparagraphs?\s+(\d+)/i.exec(h.textContent || ''); if (!m && g) m = /\b(?:Read|Scan|Use)\s+paragraphs?\s+(\d+)/i.exec((g.textContent || '').slice(0, 260)); if (!m) { m = /(?:¶\s*|\bparagraphs?\s+)(\d+)/i.exec(s.getAttribute('data-label') || ''); var d = s.querySelector('.rp[data-p]'); if (m && d && d.getAttribute('data-p') === m[1]) m = null; }   /* ==VA-TOIDOAN2-27-12== số đoạn chỉ nằm ở tên slide («Smart Farms ¶3–5»); slide chỉ in đúng những đoạn ấy thì để yên */
    return m ? +m[1] : 0; }
  function lam() { var s = D.querySelector('section.slide.on'); if (!s || s.__toiDoan) return; var p = s.querySelector('.rp[data-p]'); if (!p) { s.__toiDoan = 1; return; } var k = khung(p), n = doan(s); if (!n || n < 2) { s.__toiDoan = 1; return; } if (!k) return; s.__toiDoan = 1; if (k.scrollTop > 8) return;
    var q = s.querySelector('.rp[data-p="' + n + '"]'); if (!q) return; k.scrollTop = Math.max(0, q.getBoundingClientRect().top - k.getBoundingClientRect().top + k.scrollTop - 8); W.__toiDoan[s.getAttribute('data-label') || ''] = n; }
  setInterval(lam, 700); D.addEventListener('slidedoi', function () { setTimeout(lam, 60); }); lam(); } catch (e) {} })();

/* ── khoi_khaythe.js ── */
/* ==VA-KHAYTHE-27-12== mục 256, thầy duyệt 27/12 17:27 · khay thẻ theo em xuống chỗ trống (trang em, điện thoại)
   Thấy lúc tập dượt LS Midterm slide 11: màn 390 em cuộn tới câu 28 tới 30 thì bảy thẻ đã trôi mất, chạm chỗ trống không có gì xảy ra; em phải cuộn lên chọn thẻ rồi cuộn xuống lại, mỗi câu hai lần cuộn.
   Nay: chưa chọn thẻ mà chạm chỗ trống, và thẻ không còn trên màn, thì các thẻ còn lại hiện ngay trên thanh dưới; chạm thẻ là điền. Cách cũ (thẻ trước, chỗ trống sau) giữ nguyên. Chỉ bấm hộ em vào đúng thẻ, chỗ trống có sẵn; không đụng khoá, điểm. */
(function () {
  var W = window, D = document; if (W.__khayThe) return; W.__khayThe = 1; var o = null, bl = null;
  function an() { if (o) { o.remove(); o = null; } if (bl) { bl.style.outline = ''; bl = null; } }
  function thayDu(ds) { return ds.every(function (c) { var r = c.getBoundingClientRect(); return r.top > 50 && r.bottom < innerHeight - 60; }); }
  D.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    if (o && o.contains(t)) { var n = t.closest('[data-kt]'), b = bl; if (n && b) { var g = o.__ds[+n.getAttribute('data-kt')]; an(); if (g) { g.click(); b.click(); } } e.stopPropagation(); return; }
    var x = t.closest('.blank[data-w]'), s = x && x.closest('section.slide'); an();
    if (!x || !s || x.classList.contains('filled') || !e.isTrusted) return;
    if (s.querySelector('.chip.sel')) return;
    var ds = [].filter.call(s.querySelectorAll('.chip[data-w]'), function (c) { return !c.classList.contains('used') && c.offsetWidth; });
    if (!ds.length || thayDu(ds) || getComputedStyle(ds[0]).pointerEvents === 'none') return;
    var nut = D.getElementById('cSend'), day = nut ? innerHeight - nut.getBoundingClientRect().top + 12 : 70;
    o = D.createElement('div'); o.id = 'khayThe'; o.__ds = ds;
    o.style.cssText = 'position:fixed;left:8px;right:8px;bottom:' + Math.round(day) + 'px;z-index:2147483000;display:flex;flex-wrap:wrap;gap:8px;padding:10px;border-radius:14px;background:#13243d;border:1px solid rgba(255,255,255,.28);max-height:40vh;overflow:auto';
    ds.forEach(function (c, i) { var b = D.createElement('button'); b.type = 'button'; b.textContent = c.textContent.trim(); b.setAttribute('data-kt', i); b.style.cssText = 'min-height:44px;padding:6px 14px;border-radius:999px;border:2px solid rgba(255,255,255,.4);background:transparent;color:#fff;font:600 17px system-ui,sans-serif;cursor:pointer'; o.appendChild(b); });
    D.body.appendChild(o); bl = x; x.style.outline = '2px solid #f4c04f';
    var r = x.getBoundingClientRect(), k = o.getBoundingClientRect(); if (r.bottom > k.top - 8) x.scrollIntoView({ block: 'center' });
  }, true);
  W.addEventListener('hashchange', an);
})();

/* ── khoi_banggt.js ── */
/* ==VA-BANGGT-27-12== mục 255 (thầy duyệt 27/12 17:27) · bảng ngữ pháp .gt trên trang em: 16 trang A1, A2 thiếu hẳn luật .gt, nên các dòng dính sát nhau, trong khi deck chia ô rõ.
   Chỉ thêm khoảng cách và khung; dùng :where() nên trang nào đã có luật riêng thì luật ấy thắng. Không đổi chữ. */
(function () {
  var D = document, W = window; if (W.__bangGt) return; W.__bangGt = 1;
  var CSS = ':where(#page section.slide .gt){display:grid;gap:.5rem;margin-top:.75rem}:where(#page section.slide .gt .gh){font-weight:800;padding:.4rem .9rem;border-radius:.6rem;background:rgba(79,209,197,.16)}:where(#page section.slide .gt .gc){padding:.55rem .9rem;border-radius:.6rem;border:1px solid rgba(127,150,180,.38);background:rgba(127,150,180,.1);line-height:1.45}';
  function dat() { if (!D.head || D.getElementById('gtCss') || !D.querySelector('#page .gt')) return; var s = D.createElement('style'); s.id = 'gtCss'; s.textContent = CSS; D.head.insertBefore(s, D.head.firstChild); }
  var n = 0, h = setInterval(function () { dat(); if (++n > 20) clearInterval(h); }, 1000);
})();

/* ── khoi_nhabannhe.js ── */
/* ==VA-NHABANNHE-28-12== bản nhẹ lam-*.html, em vào từ link tiến bộ (?nha=1&ma=…): đây mới là trang em làm bài ở nhà (thầy 28/12 «học sinh vào bằng link tiến bộ và làm trên bản nhẹ mà»)
   ① dòng «🎯 Bài riêng của em: 5 câu» trước chỉ là chữ, bấm không được → thành nút mở đúng bài riêng; làm rồi thì ✓ (rpc rieng_xong_cua_con)
   ② nộp xong phần cuối cùng đang mở mà còn Bài riêng → ngay dưới kết quả hiện nút «🎯 Còn Bài riêng: 5 câu · Làm ngay»
   ③ em được giao làm bù (SQL 555, 556): dòng «Làm lại câu sai» ở bài mới nhất thành nút «🔁 Làm bù: bài nói / bài viết …», mở trang nộp bài ở nhà
   ④ Round 1 của Dictation, Word Hunt là trò chơi TRÊN LỚP: ở nhà cất đi, chỉ còn Round 2 (thầy 28/12 «bài tập về nhà làm round 2 của word hunt và dictation nhé»); em vắng buổi bấm một nút là mở lại. Vào bằng «Làm lại câu sai» (?sai=) thì không cất.
   ⑤ ==VA-NHABANNHE2-30-12== (X2 gói P7) các dòng việc bắt buộc còn lại trước chỉ là chữ, em bấm «4 🎤 Thu bài nói ở nhà» không có gì xảy ra: 🎧 🔎 ⭐ cuộn tới đúng phần trên trang này; 🎤 ✍️ mở trang nộp bài ở nhà (đúng link của trang tiến bộ); 🔁 về trang tiến bộ, chỗ có nút «Làm lại N câu»; 🗣 📖 mở trang bài đầy đủ
   ⑥ ==VA-NHABANNHE3-31-12== bốn bài ôn (lam-a2-midterm, -final, -rw-midterm, -rw-final; A1 cũng vậy): ⑤ chưa tới vì tên trang không có c…l…, dòng 🔁, 🃏 vẫn chỉ là chữ → chạy riêng phần nối dòng
   Không chắc thì để y như cũ. Không đụng bài nộp, điểm. */
(function (W, D) {
  if (W.__nhaBanNhe) return; W.__nhaBanNhe = 1;
  var P = /\/lam-(a[12])(-rw)?-c(\d+)l(\d+)(?:\.html)?$/.exec(W.location.pathname || ''), ON = !P && /\/lam-a[12](-rw)?-(midterm|final)(?:\.html)?$/.test(W.location.pathname || ''); if (!P && !ON) return;
  var q; try { q = new URLSearchParams(W.location.search); } catch (e) { return; }
  var ma = q.get('ma') || ''; if (q.get('nha') !== '1' || !/^[A-Za-z0-9_-]{16,40}$/.test(ma)) return;
  var BAI = ON ? '' : P[1].toUpperCase() + (P[2] ? 'RW' : 'LS') + 'C' + P[3] + 'L' + P[4], RIENG = null, BU = null, duoi = '?nha=1&ma=' + encodeURIComponent(ma) + '&bai=';
  var LINK = ON ? '' : 'khoi-dong-' + P[1] + '.html' + duoi + BAI, KEY = '';
  function ten(b) { var k = /^A[12](LS|RW)C(\d+)L(\d+)$/.exec(String(b || '')); return k ? (k[1] === 'LS' ? 'Nghe-Nói' : 'Đọc-Viết') + ' Ch' + k[2] + ' Bài ' + k[3] : ''; }
  function dong(re) { return [].filter.call(D.querySelectorAll('#btvn .btvnDong.nvBat, .phan .btvnDong.nvBat'), function (x) { return re.test(x.textContent || ''); })[0]; }
  function thanhNut(d, href, chu) {   /* giữ số thứ tự và khuôn dòng, đổi thành link */
    var a = D.createElement('a'), so = d.querySelector('.nvSo'); a.className = d.className + ' nbnNut'; a.href = href; a.style.cssText = 'text-decoration:none;color:#eef5f8;min-height:48px;box-sizing:border-box;flex-wrap:nowrap';
    if (so) a.appendChild(so); var t = D.createElement('span'); t.style.flex = '1'; t.textContent = chu; a.appendChild(t); var m = D.createElement('span'); m.className = 'nbnMui'; m.textContent = '→'; a.appendChild(m); d.replaceWith(a); return a;
  }
  function goi(ham) {
    return W.fetch('https://cshembjlifvknhsmucdz.supabase.co/rest/v1/rpc/' + ham, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_ma: ma }) })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function hoiRieng(lan) {
    if (P[1] === 'a2') return goi('rieng_xong_cua_con').then(function (j) { if (Array.isArray(j)) RIENG = JSON.stringify(j).indexOf('"' + BAI + '"') >= 0; ve(); });
    var em = ''; try { em = W.sessionStorage.getItem('stu:id') || ''; } catch (e) {}   /* A1: hàm trên máy chủ chỉ nhận A2 → hỏi thẳng bài nộp của em, sau khi trang đã nhận ra em bằng mã */
    if (!em) { if (lan < 20) W.setTimeout(function () { hoiRieng(lan + 1); }, 1500); return; }
    W.fetch('https://cshembjlifvknhsmucdz.supabase.co/rest/v1/submissions?select=lesson&limit=1&student_id=eq.' + encodeURIComponent(em) + '&lesson=eq.BAIRIENG-' + BAI, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (Array.isArray(j)) RIENG = j.length > 0; ve(); }).catch(function () {});
  }
  function hoi() { hoiRieng(0); goi('lam_bu_cua_con').then(function (j) { BU = j && j.co === true && j.bai_moi === BAI && ten(j.bai) ? j : null; ve(); }); }
  function ve() {
    var r = D.querySelector('.nbnRieng'), d = !r && dong(/Bài riêng của em/); if (d) { r = thanhNut(d, LINK, '🎯 Bài riêng của em: 5 câu'); r.classList.add('nbnRieng'); }
    if (r && RIENG === true && !r.__xong) { r.__xong = 1; var so = r.querySelector('.nvSo'); if (so) { so.textContent = '✓'; so.style.background = '#1f7a4d'; so.style.color = '#fff'; } r.querySelector('.nbnMui').textContent = ''; }
    if (BU && !D.querySelector('.nbnBu')) { var l = dong(/Làm lại (các )?câu/); if (l) thanhNut(l, 'bai-ve-nha.html' + duoi + BU.bai, '🔁 Làm bù: ' + (BU.noi ? 'bài nói ' : 'bài viết ') + ten(BU.bai)).classList.add('nbnBu'); }
  }
  function noiDong() {
    var maQ = ma ? 'ma=' + encodeURIComponent(ma) : ''; if (!maQ) return;
    [].slice.call(D.querySelectorAll('.btvnDs > .nvBat')).forEach(function (d) {
      if (d.tagName === 'A') return; var so = d.querySelector('.nvSo'), chu = (d.textContent || '').slice(so ? so.textContent.length : 0).trim(), href = '', toi = null;
      if (/🎤 Thu (1 )?bài nói|✍️? ?Viết bài về nhà/.test(chu)) { if (!BAI) return; href = 'bai-ve-nha.html' + duoi + BAI; }
      else if (/^🔁/.test(chu)) href = 'tien-bo.html?' + maQ;
      else if (/^(🗣|📖|💬|🃏)/u.test(chu)) href = W.location.pathname.replace(/^.*\/lam-/, 'hoc-').replace(/(\.html)?$/, '.html') + '?nha=1&' + maQ;
      else if (/^(rồi )?(🎧|🔎|⭐)/.test(chu)) {
        var ph = [].filter.call(D.querySelectorAll('section.phan[data-p]'), function (s) { return s.offsetHeight > 0; }), dau = function (s) { return (s.querySelector('.phead') || {}).textContent || ''; }, r2 = /(Dictation|Word Hunt)/.exec(chu), ten1 = chu.replace(/^[^A-Za-zÀ-ỹ]+/, '').replace(/\s*[(·:].*$/, '').trim();
        toi = r2 ? ph.filter(function (s) { return dau(s).indexOf(r2[1]) >= 0 && /Round 2/.test(dau(s)); })[0] : ph.filter(function (s) { return !/^Làm phần/.test(ten1) && dau(s).indexOf(ten1) >= 0; })[0] || D.getElementById('extra');
        if (!toi) return; href = '#';
      } else return;
      var a = thanhNut(d, href, chu); a.classList.add('nbnToi'); if (toi) a.addEventListener('click', function (e) { e.preventDefault(); toi.scrollIntoView({ behavior: 'smooth' }); });
    });
  }
  function nhac() {   /* phần cuối cùng còn mở vừa được thầy nhận */
    var ph = [].filter.call(D.querySelectorAll('section.phan[data-p]'), function (s) { return s.offsetHeight > 0; }), con = ph.filter(function (s) { return !s.classList.contains('daCham') && !/Round 1/.test((s.querySelector('.phead') || {}).textContent || ''); });
    var nhan = ph.filter(function (s) { return s.getAttribute('data-nhan') === '1' && s.querySelector('.ket'); }), cu = D.getElementById('nbnNhac'), s = nhan[nhan.length - 1];
    if (RIENG !== false || !D.querySelector('.nbnRieng') || con.length || !s) { if (cu) cu.remove(); return; }
    if (cu && cu.parentNode === s) return; if (cu) cu.remove();
    var a = D.createElement('a'); a.id = 'nbnNhac'; a.href = LINK; a.style.cssText = 'display:flex;align-items:center;gap:10px;margin:12px 0 0;padding:10px 14px;min-height:48px;box-sizing:border-box;border-radius:12px;background:#f8c95c;color:#1b1b1b;font-weight:800;text-decoration:none';
    a.innerHTML = '<span style="flex:1">🎯 Còn Bài riêng: 5 câu</span><span>Làm ngay →</span>'; s.appendChild(a);
  }
  function catVong1() {
    if (q.get('sai')) return; var ph = [].slice.call(D.querySelectorAll('section.phan[data-p]')), dau = function (s) { return (s.querySelector('.phead') || {}).textContent || ''; };
    var v1 = ph.filter(function (s) { return /(Dictation|Word Hunt)[^·]*· Round 1/.test(dau(s)); }), v2 = ph.filter(function (s) { return /(Dictation|Word Hunt)[^·]*· Round 2/.test(dau(s)); });
    if (v1.length !== 1 || v2.length !== 1) return; var s = v1[0], so = s.getAttribute('data-p'), ke = ph[ph.indexOf(s) + 1], neo = s.id === 'extra';
    s.style.display = 'none'; s.removeAttribute('data-p'); s.setAttribute('data-nbn-p', so);   /* gỡ data-p: mọi phép đếm phần của trang bỏ qua phần này */
    if (neo && ke) { s.removeAttribute('id'); ke.id = 'extra'; if (W.location.hash === '#extra') [100, 900].forEach(function (t) { W.setTimeout(function () { if (!D.querySelector('.daCham') && W.scrollY < 40000) ke.scrollIntoView(); }, t); }); }
    function danhSo() { var c = [].slice.call(D.querySelectorAll('section.phan[data-p]')); c.forEach(function (x, i) { var p = x.querySelector('.phead .pso'); if (p) p.textContent = p.textContent.replace(/Phần \d+\/\d+/, 'Phần ' + (i + 1) + '/' + c.length); }); }
    danhSo();
    var n = D.createElement('button'); n.type = 'button'; n.id = 'nbnVong1'; n.style.cssText = 'display:block;width:100%;margin:12px 0;padding:12px 14px;min-height:48px;border:1px dashed #5b7c8a;border-radius:12px;background:none;color:#b9d3dc;font:inherit;text-align:left;cursor:pointer';
    n.textContent = '🎮 Round 1 dành cho giờ học trên lớp. Em vắng buổi ấy thì bấm vào đây để làm.';
    n.onclick = function () { s.style.display = ''; s.setAttribute('data-p', so); s.removeAttribute('data-nbn-p'); n.remove(); danhSo(); s.scrollIntoView(); };
    (D.getElementById('btvn') || v2[0]).insertAdjacentElement(D.getElementById('btvn') ? 'beforebegin' : 'afterend', n);
  }
  function khoa() { if (KEY) return KEY; var s = D.scripts; for (var i = 0; i < s.length; i++) { var k = /SB_KEY\s*=\s*'([^']+)'/.exec(s[i].textContent || ''); if (k) return (KEY = k[1]); } return ''; }
  function chay() { if (ON) return noiDong(); catVong1(); ve(); noiDong(); if (khoa()) hoi(); W.setInterval(nhac, 1000); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', chay); else chay();
  W.addEventListener('pageshow', function (e) { if (e.persisted && KEY) hoi(); });   /* bấm Back từ bài riêng về */
})(window, document);

/* ── khoi_nhacrieng.js ── */
/* ==VA-NHACRIENG2-30-12== (X2 gói P7) bài L2 còn «🎤 Thu bài nói ở nhà» mà máy này chưa thấy nộp: thẻ nhắc CẢ hai việc và đưa em về danh sách, không đưa thẳng sang Bài riêng (đi như em LS Ch5 L2: nộp Extra xong, thẻ bảo làm việc 5, việc 4 bị bỏ qua)
   ==VA-NHACRIENG-28-12== trang em Ở NHÀ (?nha=1): em đã nộp hết câu chấm của phần bài nhà mà chưa làm «🎯 Bài riêng của em» thì hiện một thẻ nhắc, bấm là mở đúng bài riêng ấy (thầy 28/12 «làm 1 nhé»)
   Đo 28/12: 7 trong 16 em của hai lớp A2 có bài về nhà bị tính chưa xong chỉ vì sót mục này. Mục ấy ở trang khác nên trang bài không biết: hỏi sổ trên máy (kd:rieng:…), chưa có thì hỏi máy chủ một lần.
   Không chắc thì IM: chưa đăng nhập, mất mạng, bài không có mục Bài riêng, còn câu nhà chưa nộp. Em bấm ✕ thì thôi tới lần mở trang sau. Danh sách bài nhà: mục đã làm hiện ✓. Không đụng bài nộp, điểm. */
(function (W, D) {
  if (W.__nhacRieng) return; W.__nhacRieng = 1;
  if (!/[?&]nha=1(&|$)/.test(W.location.search || '')) return;
  var hoi = 0, xong = null, dong = false;
  function lay(k) { var v = null; try { v = W.localStorage.getItem(k) || W.sessionStorage.getItem(k); } catch (e) {} return v || ''; }
  function S() { return [].slice.call(D.querySelectorAll('#page section.slide')); }
  function muc(s) { for (var i = 0; i < s.length; i++) { var a = s[i].querySelector('.btvnDs a.btvnNut[href*="khoi-dong-"][href*="bai="]'); if (a) return { i: i, a: a, bai: (/[?&]bai=([A-Z0-9]+)/.exec(a.getAttribute('href')) || [])[1] }; } return null; }
  function hetCau(s, i) {   /* mọi câu chấm ở các slide sau danh sách (trừ vòng 1 chơi ở lớp) đều có trong sổ đã nộp */
    var n = []; try { n = JSON.parse(lay('hs:danop:' + D.body.getAttribute('data-lesson')) || '[]').map(String); } catch (e) {}
    var q = []; s.slice(i + 1).forEach(function (x) { if (/Round 1/.test(x.getAttribute('data-label') || '')) return; [].forEach.call(x.querySelectorAll('[data-qn]'), function (o) { q.push(o.getAttribute('data-qn')); }); });
    return q.length > 0 && q.every(function (x) { return n.indexOf(x) >= 0; });
  }
  function noi(s, i) { var a = s[i].querySelector('.btvnDs a.btvnNut[data-btvn="noi"]'); return a && D.querySelector('#page .ytBatBuoc .bbTt') && !D.querySelector('#page .ytBatBuoc .bbTt.bbXong') ? a : null; }   /* dòng 🎤 chưa nộp trên máy này; bài không có ô «Bài bắt buộc» thì không đoán */
  function hoiMay(em, bai) {
    var m = D.querySelector('meta[name="sb-key"]'), k = (m && m.content) || W.__SB_KEY || ''; if (!k) return; hoi = 1;
    W.fetch('https://cshembjlifvknhsmucdz.supabase.co/rest/v1/submissions?select=lesson&limit=1&student_id=eq.' + encodeURIComponent(em) + '&lesson=eq.BAIRIENG-' + bai, { headers: { apikey: k, Authorization: 'Bearer ' + k } })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (Array.isArray(j)) xong = j.length > 0; }).catch(function () {});
  }
  function the(m) {
    var o = D.getElementById('nhacRieng'); if (o) return o;
    o = D.createElement('div'); o.id = 'nhacRieng'; o.setAttribute('role', 'status');
    o.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);width:min(calc(100vw - 24px),460px);box-sizing:border-box;z-index:900;display:flex;align-items:center;gap:6px;padding:8px 10px 8px 14px;border-radius:14px;background:#fff7df;color:#241a00;border:2px solid #f8c95c;box-shadow:0 6px 24px rgba(0,0,0,.45);font:600 15px/1.35 -apple-system,Segoe UI,Roboto,sans-serif';
    o.innerHTML = '<span style="flex:1">Còn <b>🎯 Bài riêng</b>: 5 câu</span><button type="button" data-lam style="flex:none;min-height:44px;padding:0 14px;border:0;white-space:nowrap;border-radius:999px;background:#f8c95c;color:#241a00;font:800 16px/1 inherit;font-family:inherit;cursor:pointer">Làm ngay</button><button type="button" data-thoi aria-label="Để sau" style="flex:none;width:44px;height:44px;border:0;background:none;color:#5b4a1a;font:700 18px/1 sans-serif;cursor:pointer">✕</button>';
    o.addEventListener('click', function (e) { if (e.target.closest('[data-thoi]')) { dong = true; o.remove(); } else if (e.target.closest('[data-lam]')) { var n = muc(S()); if (n && noi(S(), n.i)) W.location.hash = '#' + (n.i + 1); else if (n) n.a.click(); } });
    D.body.appendChild(o); return o;
  }
  function tick() {
    var s = S(), m = s.length && muc(s), em = lay('stu:id'), o = D.getElementById('nhacRieng'); if (!m || !m.bai || !em) return;
    if (lay('kd:rieng:' + em + ':' + m.bai)) xong = true;
    var bn = noi(s, m.i), dn = s[m.i].querySelector('.btvnDs a.btvnNut[data-btvn="noi"]'); if (dn) dn.style.outline = bn && hetCau(s, m.i) ? '3px solid #f8c95c' : '';
    if (xong === true) { if (o) o.remove(); m.a.style.outline = ''; var so = m.a.querySelector('.nvSo'); if (so && so.textContent !== '✓') { so.textContent = '✓'; so.style.background = '#1f7a4d'; so.style.color = '#fff'; } return; }
    if (typeof W.__dangLuyenLai === 'function' && W.__dangLuyenLai()) { if (o) o.style.display = 'none'; return; }
    if (!hoi) { if (hetCau(s, m.i) || s[m.i].classList.contains('on')) hoiMay(em, m.bai); return; }
    var con = xong === false && hetCau(s, m.i), k = -1; s.some(function (x, i) { if (x.classList.contains('on')) { k = i; return true; } });
    m.a.style.outline = con ? '3px solid #f8c95c' : '';   /* ở danh sách: viền sáng đúng mục còn lại */
    if (dong || !con || k <= m.i || !s[k].querySelector('[data-qn]') || s[k].querySelector('textarea')) { if (o) o.remove(); return; }   /* slide thu bài nói, bài viết: em đang làm việc khác, không chen vào */
    o = the(m); o.style.display = 'flex'; var chu = bn ? 'Còn <b>🎤 Bài nói</b> và <b>🎯 Bài riêng</b>' : 'Còn <b>🎯 Bài riêng</b>: 5 câu', oc = o.firstChild; if (oc.getAttribute('data-c') !== (bn ? '2' : '1')) { oc.setAttribute('data-c', bn ? '2' : '1'); oc.innerHTML = chu; o.querySelector('[data-lam]').textContent = bn ? '← Bài nhà' : 'Làm ngay'; }
    var c = D.getElementById('cSend'), dinh = W.innerHeight - 80, x = o.getBoundingClientRect();   /* đứng TRÊN thanh nút và trên các nút nổi (📖, 📋 Phiếu), không che cũng không bị che */
    [c && c.closest('nav')].concat([].slice.call(D.querySelectorAll('body > button, #ttNut'))).forEach(function (n) { if (!n || n === o || !n.offsetWidth) return; var r = n.getBoundingClientRect(); if (r.top > W.innerHeight * 0.6 && r.left < x.right && r.right > x.left && r.top < dinh) dinh = r.top; });
    o.style.bottom = Math.max(12, W.innerHeight - dinh + 8) + 'px';
  }
  W.setInterval(tick, 1000);
})(window, document);

/* ── khoi_lambu.js ── */
/* ==VA-LAMBU-28-12== trang em, slide «Bài tập về nhà»: kỳ này em chưa có bài nói hoặc bài viết nào cho thầy chấm thì việc «🔁 Làm lại các câu em làm sai» đổi thành «🔁 Làm bù: <bài>» (thầy 28/12, cách A).
   Máy chủ chọn bài và giữ nguyên bài ấy tới khi em nộp xong, tối đa một bài nói và một bài viết mỗi kỳ báo cáo (SQL 555, 556, lam_bu_cua_con). Chưa chạy SQL, mất mạng, vào không bằng link riêng, hoặc em không nợ: slide y như cũ.
   Chỉ đổi ở bài MỚI NHẤT của lớp. Khối này lo trang học đầy đủ (em vắng buổi mở trang ấy); bản nhẹ lam-* do khoi_nhabannhe.js lo. */
(function (W, D) {
  if (W.__lamBu) return; W.__lamBu = 1;
  var q; try { q = new URLSearchParams(W.location.search); } catch (e) { return; }
  var ma = q.get('ma') || ''; if (!/^[A-Za-z0-9_-]{16,40}$/.test(ma)) return;
  var KQ = null, hoi = 0;
  function tach(b) { return /^(A[12])(LS|RW)C(\d+)L(\d+)$/.exec(String(b || '')); }
  function ten(b) { var k = tach(b); return k ? (k[2] === 'LS' ? 'Nghe-Nói' : 'Đọc-Viết') + ' Ch' + k[3] + ' Bài ' + k[4] : ''; }
  function link(b) { return 'bai-ve-nha.html?nha=1&ma=' + encodeURIComponent(ma) + '&bai=' + b; }   /* trang nộp bài nói, bài viết ở nhà */
  function con(j) { return j.noi ? 'bài nói' : 'bài viết'; }
  function slide() { var s = D.querySelectorAll('#page section.slide'); for (var i = s.length - 1; i >= 0; i--) if (/Bài tập về nhà/.test(s[i].getAttribute('data-label') || '')) return { i: i, s: s[i] }; return null; }
  function doi() {
    var n = slide(), bai = D.body && D.body.getAttribute('data-lesson'); if (!n || !KQ || !KQ.co || !ten(KQ.bai)) return;
    var ds = n.s.querySelector('.btvnDs'), thieu = con(KQ); if (!ds || ds.querySelector('.lamBu')) return;
    if (bai === KQ.bai_moi) {
      var a = ds.querySelector('a.btvnNut[data-btvn="lai"]'); if (!a) return;
      var so = a.querySelector('.nvSo'); a.textContent = ''; if (so) a.appendChild(so);
      a.appendChild(D.createTextNode('🔁 Làm bù: ' + thieu + ' ' + ten(KQ.bai)));
      a.removeAttribute('data-btvn'); a.classList.add('lamBu'); a.href = link(KQ.bai); a.target = '_blank'; a.rel = 'noopener';
    }
  }
  function chay() {
    var n = slide(); if (!n) return false;
    if (hoi) return true;
    var m = D.querySelector('meta[name="sb-key"]'), k = (m && m.content) || W.__SB_KEY || ''; if (!k) return false;
    hoi = 1;
    W.fetch('https://cshembjlifvknhsmucdz.supabase.co/rest/v1/rpc/lam_bu_cua_con', { method: 'POST', headers: { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_ma: ma }) })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { KQ = j; doi(); }).catch(function () {});
    return true;
  }
  var lan = 0, t = W.setInterval(function () { if (chay() || ++lan > 60) W.clearInterval(t); }, 500);   /* trang bung nội dung sau, chờ tối đa 30 giây */
})(window, document);

/* ── khoi_dictlam.js ── */
/* ==VA-DICTLAM-29-12== Dictation trên bản nhẹ lam-a2-*.html (em làm ở nhà từ link tiến bộ): bấm ▶ lần 2 của một câu thì tiếng chậm 0,8 và hiện chữ cái đầu
   «(c…)» cạnh ô, như khối VA-DICTCHAM-28-12 của trang học và deck (thầy 28/12). Hết đoạn mà bấm ▶ lại thì về đầu câu. Không đụng chấm, nộp. */
(function (W, D) {
  if (W.__dictLam || !/\/lam-a2(-rw)?-c\d+l\d+(?:\.html)?$/.test(W.location.pathname || '')) return; W.__dictLam = 1;
  function goi(row) {
    [].forEach.call(row.querySelectorAll('input.gap[data-a]'), function (o) {
      var da = String(o.getAttribute('data-a') || '').split('|')[0].trim(), s = o.nextElementSibling;
      if (!/^[a-z]/i.test(da) || (s && s.classList.contains('dictGoi'))) return;
      s = D.createElement('b'); s.className = 'dictGoi'; s.style.cssText = 'color:#FFD166;margin-left:.35em;white-space:nowrap';
      s.textContent = '(' + da.split(/\s+/).map(function (w) { return w.charAt(0) + '…'; }).join(' ') + ')'; o.parentNode.insertBefore(s, o.nextSibling);
    });
  }
  D.addEventListener('play', function (e) {
    var au = e.target, row = au && au.closest && au.closest('.dictRow[data-dt-a]'); if (!row) return;
    var a = parseFloat(row.getAttribute('data-dt-a')), b = parseFloat(row.getAttribute('data-dt-b')), t = au.currentTime, dau = !row.__lan || t >= b - 0.15 || t <= a + 0.1;
    if (!dau) return;                                       /* tạm dừng giữa câu rồi nghe tiếp: không tính lượt mới */
    row.__lan = (row.__lan || 0) + 1;
    if (row.__lan > 1 && Math.abs(t - a) > 0.1) { try { au.currentTime = a; } catch (x) {} row.__chan = b; }
    if (row.__lan >= 2) { try { au.preservesPitch = true; au.playbackRate = 0.8; } catch (x) {} goi(row); }
  }, true);
  D.addEventListener('timeupdate', function (e) {           /* lượt 2 trở đi trình duyệt không tự dừng ở cuối đoạn nữa */
    var au = e.target, row = au && au.closest && au.closest('.dictRow[data-dt-a]'); if (!row || !row.__chan) return;
    if (!au.paused && au.currentTime >= row.__chan) au.pause();
  }, true);
})(window, document);

/* ── khoi_theothay.js ── */
/* ==VA-THEOTHAY-29-12== thầy mở thì máy em hiện, thầy đóng thì máy em ẩn (thầy 29/12, câu 1 của «soi như thầy»). Dùng lại được cho mọi bài.
   Deck, ba thứ được theo dõi trên slide đang chiếu:
     <details data-tt="1">             🔑 cạnh từng câu
     <div data-tt-nut="viet">          nút mở / đóng một khung; khung là [data-tt-khung="viet"], khung thay chỗ là [data-tt-truoc="viet"]
     button.rev-btn                     nút Reveal có sẵn: mã r0, r1… theo thứ tự trên slide
     <… data-tt-nhin="thu">             ==VA-THEOTHAY2-29-12== (gói H6) phần có máy riêng lo ẩn hiện (⭐ Challenge, 🔑 Show answer…): khối chỉ NHÌN, đang thấy = đang mở
     .vnNut · .dvNut[data-dv-che]       nút vòng nói ①②③ và Full dialogue / Keywords có sẵn: thầy ĐỔI vòng thì máy em đổi theo; em tự đổi lại vẫn được
   Trang em: [data-tt-em="1"] chỉ hiện khi thầy đang mở 1 (thêm data-tt-khoi khi là cả một khung, data-tt-lop khi ở nhà vẫn ẩn; mã r0, v1… dùng được cả ở đây) · [data-tt-khung], [data-tt-truoc] đổi chỗ theo thầy · .rev thứ n hiện theo Reveal thứ n · nút [data-tt-bam="q2"] tự bấm MỘT lần lúc thầy vừa mở q2 (vd thầy mở câu 2 thì máy em sang câu 2).
   ==VA-THEOTHAY3-30-12== (gói L5, khoá A1, B1) hai thứ nữa: trang em A1 giữ đáp án trong <details class="tuMo">, thứ n mở theo Reveal thứ n · <details data-tt-mo="x0"> ở cả deck lẫn trang em: mở, đóng theo thầy; bản mẫu còn khoá (khoaMau) thì vẫn khoá tới khi em nộp. Chỉ động lúc thầy ĐỔI, khung em tự mở thì giữ.
   Đi nhờ dòng chiếu, trong trường viet: tt { s: nhãn slide, m: 'mã,mã' }. Không gọi thêm máy chủ, không điểm.
   Ở nhà: đáp án [data-tt-em] hiện sẵn (như .acNha), hai khung cùng hiện. Trên lớp mà không nhận được tin của thầy: đáp án ẨN, khung thì hiện cả hai (em không kẹt). */
(function (D, W) {
  if (W.__theoThay) return;
  function GV() { return !!D.getElementById('deck'); }
  function NHA() { return D.documentElement.classList.contains('hsONha') || /[?&]nha=1/.test(W.location.search); }
  function qa(g, s) { return [].slice.call(g.querySelectorAll(s)); }
  function nay() { return D.querySelector('section.slide.on') || D.querySelector('section.on'); }
  function nhan(s) { return (s && s.getAttribute('data-label')) || ''; }
  function rev(b) { var c = b.parentElement; return c.querySelector('.rev') || (c.parentElement && c.parentElement.querySelector('.rev')); }
  var st = D.createElement('style'); st.id = 'theoThayCss';
  st.textContent = '[data-tt-em]{display:none!important}[data-tt-em].ttMo,html.hsONha [data-tt-em]{display:inline!important}[data-tt-em][data-tt-khoi].ttMo,html.hsONha [data-tt-em][data-tt-khoi]{display:block!important}html.hsONha [data-tt-em][data-tt-lop]{display:none!important}[data-tt-khung].ttAn,[data-tt-truoc].ttAn{display:none!important}body.student .rev.ttMo{display:block!important}[data-tt-nut]{cursor:pointer}details[data-tt][open]::details-content{display:inline}';
  function css() { if (!D.getElementById('theoThayCss') && D.head) D.head.appendChild(st); }   /* nạp từ khoi-chung-tq.js thì bundler thay cả <html> sau đó: nhịp nghe() gắn lại */
  css();
  /* ── MÀN THẦY ── */
  function co(s) { return !!s && !!s.querySelector('[data-tt],[data-tt-mo],[data-tt-nut],.rev-btn,[data-tt-nhin],.vnNut,.dvNut[data-dv-che]'); }
  function mo(s) {
    var r = qa(s, 'details[data-tt][open]').map(function (e) { return e.getAttribute('data-tt'); });
    qa(s, '[data-tt-nut]').forEach(function (n) { var k = n.getAttribute('data-tt-nut'); if (n.classList.contains('ttOn') && r.indexOf(k) < 0) r.push(k); });
    qa(s, 'details[data-tt-mo][open]').forEach(function (e) { r.push(e.getAttribute('data-tt-mo')); });
    qa(s, '.rev-btn').forEach(function (b, i) { var v = rev(b); if (v && v.classList.contains('on')) r.push('r' + i); });
    qa(s, '[data-tt-nhin]').forEach(function (e) { var k = e.getAttribute('data-tt-nhin'); if (e.offsetHeight && r.indexOf(k) < 0) r.push(k); });
    qa(s, '.vnNut').forEach(function (b, i) { if (i && b.classList.contains('vnMo')) r.push('v' + i); });
    qa(s, '.dvNut.dvBat[data-dv-che]').forEach(function (b) { var c = b.getAttribute('data-dv-che'); if (c !== 'day') r.push('d-' + c); });
    return r;
  }
  function doiKhung(s, k, bat) {
    qa(s, '[data-tt-khung="' + k + '"]').forEach(function (e) { e.classList.toggle('ttAn', !bat); });
    qa(s, '[data-tt-truoc="' + k + '"]').forEach(function (e) { e.classList.toggle('ttAn', !!bat); });
    qa(s, '[data-tt-nut="' + k + '"]').forEach(function (e) { e.classList.toggle('ttOn', !!bat); });
  }
  function dang() { try { if (W.__gvDangNgay) W.__gvDangNgay(); } catch (e) {} }
  function deck() {
    qa(D, '[data-tt-nut]').forEach(function (n) { doiKhung(n.closest('section'), n.getAttribute('data-tt-nut'), false); });
    D.addEventListener('toggle', function (e) { if (e.target.hasAttribute && (e.target.hasAttribute('data-tt') || e.target.hasAttribute('data-tt-mo'))) dang(); }, true);
    D.addEventListener('click', function (e) {
      var n = e.target.closest && e.target.closest('[data-tt-nut]');
      if (n) { e.stopPropagation(); W.__uiClickAt = Date.now(); doiKhung(n.closest('section'), n.getAttribute('data-tt-nut'), !n.classList.contains('ttOn')); return dang(); }
      if (e.target.closest && e.target.closest('.rev-btn')) setTimeout(dang, 0);
    }, true);
    /* máy của hội thoại chặn cú bấm (stopPropagation) nên nhìn lớp đổi, không nghe click */
    var cuNhin = '', soat = function () { var s = nay(), t = nhan(s) + '|' + mo(s || D).join(','); if (t !== cuNhin) { cuNhin = t; dang(); } };
    if (W.MutationObserver) qa(D, 'section').forEach(function (s) { if (s.querySelector('[data-tt-nhin],.vnNut,.dvNut[data-dv-che]')) new W.MutationObserver(function () { if (s === nay()) soat(); }).observe(s, { attributes: true, subtree: true, attributeFilter: ['class', 'style', 'hidden'] }); });
    var o = Object.getOwnPropertyDescriptor(W, '__choVietGui') || {}, giu = o.value;
    try {
      Object.defineProperty(W, '__choVietGui', { configurable: true,
        get: function () { var b = o.get ? o.get.call(W) : giu, s = nay(), r = {}, k; if (!co(s)) return b; for (k in b || {}) r[k] = b[k]; r.tt = { s: nhan(s), m: mo(s).join(',') }; return r; },
        set: function (v) { if (o.set) o.set.call(W, v); else giu = v; } });
    } catch (e) {}
  }
  /* ── MÁY EM ── */
  function nhanTin(tt) {
    if (NHA() || !tt) return;
    qa(D, 'section').forEach(function (s) {
      if (nhan(s) !== tt.s) return; var m = String(tt.m || '').split(','), cuon = null;
      function moTheo(e, bat) { if (bat === !!e.__ttMo) return; e.__ttMo = bat; if (e.open === bat) return; var n = e.querySelector('summary'); if (bat && n) n.click(); else e.open = bat; if (bat && e.open) cuon = e; else if (bat) e.__ttMo = false; }   /* còn khoá thì để dành, em nộp xong máy tự mở */
      qa(s, '[data-tt-em]').forEach(function (e) { var bat = m.indexOf(e.getAttribute('data-tt-em')) >= 0; if (bat && e.hasAttribute('data-tt-khoi') && !e.classList.contains('ttMo')) cuon = e; e.classList.toggle('ttMo', bat); });
      qa(s, '[data-tt-khung]').forEach(function (e) { var k = e.getAttribute('data-tt-khung'), bat = m.indexOf(k) >= 0; if (bat && e.classList.contains('ttAn')) cuon = e; doiKhung(s, k, bat); });
      qa(s, '.rev-btn').forEach(function (b, i) { var v = rev(b), bat = m.indexOf('r' + i) >= 0; if (!v) return; if (bat && !v.classList.contains('ttMo')) cuon = v; v.classList.toggle('ttMo', bat); });
      if (!s.querySelector('.rev-btn,[data-tt-em^="r"]')) qa(s, 'details.tuMo').forEach(function (e, i) { moTheo(e, m.indexOf('r' + i) >= 0); });
      qa(s, 'details[data-tt-mo]').forEach(function (e) { moTheo(e, m.indexOf(e.getAttribute('data-tt-mo')) >= 0); });
      qa(s, '[data-tt-bam]').forEach(function (e) { var bat = m.indexOf(e.getAttribute('data-tt-bam')) >= 0; if (bat && !e.__ttBam) e.click(); e.__ttBam = bat; });
      var vn = qa(s, '.vnNut'), v = 0, dv = 'day'; m.forEach(function (x) { if (/^v\d+$/.test(x)) v = +x.slice(1); if (x.slice(0, 2) === 'd-') dv = x.slice(2); });
      if (vn[v] && v !== (s.__ttV || 0)) { s.__ttV = v; if (!vn[v].classList.contains('vnMo')) vn[v].click(); }
      if (dv !== (s.__ttD || 'day')) { s.__ttD = dv; var nd = s.querySelector('.dvNut[data-dv-che="' + dv + '"]'); if (nd && !nd.classList.contains('dvBat')) nd.click(); }
      if (cuon && s.classList.contains('on')) setTimeout(function () { cuon.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
    });
  }
  function daBoc(f, k) { for (; f; f = f.__truoc) if (f[k]) return true; return false; }   /* VA-CHUNGSONG-29-12: nhiều khối cùng bọc __choViet, dò cả chuỗi để không bọc chồng mỗi nhịp */
  var ngheNop = 0;
  function nghe() {
    css(); var f = W.__choViet; if (typeof f !== 'function' || f === ngheNop || daBoc(f, '__tt')) return;
    var m = function (o) { try { nhanTin(o && o.tt); } catch (e) {} return f.apply(this, arguments); };
    m.__truoc = f; m.__tt = 1; m.__ab = f.__ab; m.__hb = f.__hb; ngheNop = m; W.__choViet = m;
  }
  W.__theoThay = { mo: function () { return mo(nay()); }, nhan: nhanTin };
  function dau() { if (GV()) deck(); else { nghe(); setInterval(nghe, 1500); } }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', dau); else setTimeout(dau, 0);
})(document, window);

/* ── khoi_ansoan.js ── */
/* ==VA-ANSOAN-30-12== slide SOẠN bài nói (Prepare, data-khonggui): chữ em gõ chỉ để em nhìn mà nói, máy không gửi đi (nếp 22/12). Trước đây nút vàng 📤 ở thanh dưới
   vẫn hiện, em bấm thì máy báo «✓ Đã nộp bài» mà thầy không nhận được gì. Nay ở đúng slide có ô soạn như vậy thì nút vàng ẩn; sang slide khác lại hiện.
   Slide soạn có nút «📤 Nộp cho thầy» trong ô (Ch1 L2, L4 các chương, bài ôn) thì giữ nguyên vì ở đó chữ tới thầy thật.
   Ô nhận biết: .hgO (khuôn học nói chung) · .hnO (LS Ch4 L2) · ô gõ trong .spKhung (LS Ch3 L4). Chỉ CSS; máy cũ không hiểu :has thì y như trước. */
(function (D) {
  if (!D || D.getElementById('VA-ANSOAN-css')) return;
  var s = D.createElement('style'); s.id = 'VA-ANSOAN-css';
  s.textContent = ['.hgO', '.hnO', '.spKhung textarea'].map(function (o) { return 'html body.student:has(#page section.slide.on[data-khonggui] ' + o + ') #nav#nav #cSend'; }).join(',') + '{display:none !important}';
  function gan() { (D.head || D.documentElement).appendChild(s); }
  gan(); if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', gan);
  var n = 0, h = setInterval(function () { if (!D.getElementById('VA-ANSOAN-css')) gan(); if (++n > 40) clearInterval(h); }, 500);   /* bundler dựng lại trang thì gắn lại */
})(document);

/* ── khoi_vebainha.js ── */
/* ==VA-VEBAINHA4-31-12== bản của X2 S5: thêm VA-EXTRASAUDS, VA-VIETOK (chi tiết ở KET QUA - S5) */
/* ==VA-VEBAINHA-26-12== trang em Ở NHÀ (?nha=1): làm xong một việc trong «Bài tập về nhà» thì có đường VỀ danh sách, và danh sách đánh dấu ✓ việc đã nộp (Kho 10 W2, phiên A1)
   Đi thử như em (w2.mjs, 390 và 360, ba bài 28 tới 30/12): bấm việc 1 «Làm lại các câu em làm sai», làm xong thì trang tự nhảy sang trang tiến bộ, còn ba bốn việc chưa làm; mở lại bài thì đứng ở slide vừa luyện;
   làm xong Extra phải bấm ‹ vài lần mới gặp lại danh sách; danh sách không cho biết việc nào xong.
   ① bấm một việc trong danh sách → dải trên cùng hiện «← Bài nhà» (thế chỗ «🏠 Ở nhà», «📊 Tiến bộ»: màn 360 không đủ chỗ cho cả ba, bài đọc còn có ba nút bút); nộp xong thì nút sáng lên.  ② thoát chế độ luyện mà lúc đầu đi từ danh sách → lưu bài như cũ rồi về danh sách, không sang trang tiến bộ.
   ③ ✓ chỉ hiện khi máy này CHẮC đã nộp (sổ hs:danop của trang); việc mở ở trang khác, bài nói thì không đoán. Không đụng bài nộp, điểm, hạn. Bài không có danh sách thì khối nằm im.
   ==VA-VEBAINHA3-30-12== (X2 gói P7) ⑦ việc «🎤 Thu bài nói ở nhà» có ✓ khi ô bài nói đã ghi «✅ Đã nộp» ⑧ thoát luyện, lưu chậm mà em đã sang việc khác thì trang không tự nhảy về danh sách
   ==VA-VEBAINHA2-30-12== (X2 gói N3, đi như em mười bài tháng 1) ④ một việc có hai, ba slide (Extra của bài L2, L4): nộp xong slide đầu thì nút đổi thành «Tiếp →», bấm lại việc ấy cũng tới slide chưa nộp ⑤ dòng «rồi 🔎 Word Hunt vòng 2» không có số cũng hiện ✓ ⑥ mở bài ở nhà mà trang tự đứng ở slide sau danh sách (vd Word Hunt vòng 1) thì về danh sách. */
(function () {
  var W = window, D = document; if (W.__veBaiNha) return; W.__veBaiNha = 'VA-VEBAINHA3-30-12'; var HASH0 = location.hash;
  if (!/[?&]nha=1(&|$)/.test(location.search || '')) return;
  var dayToi = false, boQua = false, viec = null, tuLai = false, hangLam = null, lucDi = 0, truoc = -1, KHO = 'vbn:' + ((D.body && D.body.getAttribute('data-lesson')) || location.pathname);
  function S() { return [].slice.call(D.querySelectorAll('#page section.slide')); }
  function ds() { var i = -1; S().some(function (s, k) { if (s.querySelector('.btvnDs')) { i = k; return true; } }); return i; }
  function on() { return S().findIndex(function (s) { return s.classList.contains('on'); }); }
  function den(i) { try { location.hash = '#' + (i + 1); W.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} }
  function nho(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(KHO) || '{}')[k]; var o = JSON.parse(localStorage.getItem(KHO) || '{}'); o[k] = v; localStorage.setItem(KHO, JSON.stringify(o)); } catch (e) {} }
  function daNop() { try { var a = JSON.parse(localStorage.getItem('hs:danop:' + D.body.getAttribute('data-lesson')) || '[]'); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; } }
  function qn(s) { return [].map.call(s.querySelectorAll('[data-qn]'), function (x) { return x.getAttribute('data-qn'); }).filter(function (q, i, a) { return q && a.indexOf(q) === i; }); }
  function nhan(s) { return 's:' + (s.getAttribute('data-label') || ''); }
  function het(s) { if (nho(nhan(s))) return true; var q = qn(s), n = daNop(); return q.length > 0 && q.every(function (x) { return n.indexOf(x) >= 0; }); }

  /* nút trong dải */
  var kieu = D.createElement('style'); kieu.textContent = '#vbnNut{display:none;flex:none;font:800 14px/1.2 -apple-system,Segoe UI,Roboto,sans-serif;color:#06332c;background:#8ff0bd;border:0;border-radius:999px;padding:8px 12px;min-height:34px;cursor:pointer;white-space:nowrap}'
    + 'body.vbnDi #vbnNut{display:inline-block}body.vbnDi #daiChu,body.vbnDi #daiONha>button:not(#vbnNut),body.vbnDi #daiONha>a{display:none!important}body.vbnXong #vbnNut,body.vbnTiep #vbnNut{background:#f8c95c;color:#241a00;box-shadow:0 0 0 3px rgba(248,201,92,.35)}'
    + 'html body #page .btvnDs .btvnNut.vbnOk .nvSo{background:#1f7a4d!important;color:#fff!important}html body #page .btvnDs .nvCon.vbnOk::before{content:"✓ ";color:#57e88a;font-weight:800}.btvnDs .vbnOk{opacity:.78}'; (D.head || D.documentElement).appendChild(kieu);
  function nut() { var d = D.getElementById('daiONha'), b = D.getElementById('vbnNut'); if (!d || b) return b; b = D.createElement('button'); b.id = 'vbnNut'; b.type = 'button'; b.textContent = '← Bài nhà'; b.setAttribute('aria-label', 'Về danh sách bài tập về nhà'); b.onclick = function () { var c = tiep(); if (c >= 0) { lucDi = Date.now(); return den(c); } var i = ds(); if (i >= 0) den(i); }; d.insertBefore(b, d.firstChild); return b; }

  /* slide kế còn chưa nộp của việc đang làm; -1 = slide này chưa nộp, hoặc việc đã hết */
  var chamEx = 0, chamO = null; W.addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('#page .btvnNut[data-btvn="extra"]')) { chamEx = Date.now(); chamO = e.target.closest('.btvnNut'); } }, true);   /* ==VA-EXTRASAUDS-31-12== nút Extra có bộ nghe riêng chặn cú bấm, khối này không thấy; bài nào Extra đứng ngay sau danh sách (A1 Đọc Viết) thì bấm lại vẫn rơi vào slide đã nộp */
  function tiep() { var s = S(), o = on(); if (!hangLam || !s[o]) return -1; var L = cua(hangLam); if (L.length && !qn(s[o]).length && o > ds() && o < s.indexOf(L[0])) return s.indexOf(L.filter(function (x) { return !het(x); })[0] || L[0]);   /* slide đọc trước phần Extra (A1 RW Ch2 L2 «Synonyms & antonyms») không có câu nào để nộp: đưa em sang slide có câu */ if (!het(s[o])) return -1; if (L.indexOf(s[o]) < 0) return -1; var c = L.filter(function (x) { return !het(x); })[0]; return c ? s.indexOf(c) : -1; }

  W.addEventListener('click', function (e) {   /* pha bắt ở window: khối khác chặn sự kiện ngay ở document (nút Extra) */
    var a = e.target && e.target.closest && e.target.closest('#page .btvnDs .btvnNut'); if (!a) return;
    if (a.tagName === 'A' && /^https?:/.test(a.getAttribute('href') || '')) return;
    viec = a.getAttribute('data-btvn') || a.getAttribute('data-toi-nhan') || 'khac'; hangLam = a; lucDi = Date.now(); try { var L0 = cua(a); boQua = L0.length > 1 && het(L0[0]); } catch (x) { boQua = false; } if (viec === 'lai') tuLai = true;
  }, true);

  var bam = 0, bamO = null; W.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('.scSend')) { bam = Date.now(); bamO = S()[on()]; } }, true);   /* có câu không vào sổ hs:danop (câu ôn cuối bài) → nhớ theo nút «✓ Đã nộp» */

  /* thoát luyện: VA-NHALUYEN gọi __diTrang nếu có; đi từ danh sách thì về danh sách (tải lại trang cho bộ luyện sạch) */
  var cu = W.__diTrang;
  W.__diTrang = function (u) {
    if (tuLai && viec !== 'lai' && /^\/?tien-bo/.test(String(u))) { tuLai = false; return; }   /* ⑧ mạng chậm, lưu mấy giây mới xong mà em đã bấm sang việc khác: không kéo em về, chữ đang gõ còn nguyên */
    if (tuLai && ds() >= 0 && /^\/?tien-bo/.test(String(u))) { try { sessionStorage.setItem(KHO, '1'); } catch (e) {} location.hash = '#' + (ds() + 1); location.reload(); return; }
    if (typeof cu === 'function') cu(u); else location.href = u;
  };
  var ve = false; try { ve = sessionStorage.getItem(KHO) === '1'; sessionStorage.removeItem(KHO); } catch (e) {}
  var tuMo = !ve && !HASH0;   /* ⑥ em đã học xong trên lớp: trang đứng ở Wrap-up, bình chọn cuối, 👑 hay slide sau danh sách */
  function cuoi() { var k = S().findIndex(function (x) { return /Wrap-up/.test(lb(x)); }), i = ds(); return k >= 0 && k < i ? k : i; }
  if (ve || tuMo) { var cham = false, lan = 0, yen = 0; ['pointerdown', 'keydown'].forEach(function (k) { D.addEventListener(k, function (e) { if (e.isTrusted) cham = true; }, true); });
    var h = setInterval(function () { lan++; var i = ds(); if (cham || lan > 50 || yen > (ve ? 9 : 3)) { clearInterval(h); return; } yen = i >= 0 && on() === i ? yen + 1 : 0; if (tuMo && viec) { clearInterval(h); return; }   /* trang tự nhảy tới slide dở lúc mở, máy chậm thì nhảy muộn */ if (i >= 0 && on() >= 0 && on() !== i && (ve || on() >= cuoi())) den(i); }, 300); }

  /* một việc xong khi MỌI slide của nó đã nộp: «Chapter review · listen 1» kéo theo listen 2; «Làm phần Extra» = các slide có câu sau danh sách, trừ slide việc khác đã nhận và Dictation, Word Hunt vòng 1 (chơi trên lớp; Word Hunt thêm 27/12) */
  function lb(x) { return x.getAttribute('data-label') || ''; }
  function cua(a) {
    var k = a.getAttribute('data-btvn'), n = a.getAttribute('data-toi-nhan'), s = S(), i = ds(), sau = s.slice(i + 1), L;
    if (n) { var g = /^(.*\D)\d+$/.exec(n); L = s.filter(function (x) { return lb(x) === n; }); if (g && !/Dictation|Word Hunt/.test(n)) sau.forEach(function (x) { if (L.indexOf(x) < 0 && lb(x).indexOf(g[1]) === 0) L.push(x); }); }
    else if (k === 'extra') { var ten = (a.textContent || '').replace(/^[^A-Za-zÀ-ỹ]+/, '').replace(/\s*[(·].*$/, '').trim(), rieng = [].map.call(s[i].querySelectorAll('.btvnDs [data-toi-nhan]'), function (x) { return x.getAttribute('data-toi-nhan'); });
      L = /^Làm phần/.test(ten) ? [] : sau.filter(function (x) { return ten && lb(x).indexOf(ten) >= 0; });
      if (!L.length) L = sau.filter(function (x) { return rieng.indexOf(lb(x)) < 0 && !/(Dictation|Word Hunt) · Round 1/.test(lb(x)); }); }
    return (L || []).filter(function (x) { return qn(x).length; });
  }
  function xongHang(a) { if (a.getAttribute('data-btvn') === 'lai') return !!nho('lai'); if (a.getAttribute('data-btvn') === 'noi') return !!D.querySelector('#page .ytBatBuoc .bbTt.bbXong');   /* ⑦ ô «Bài bắt buộc» của bài nói đã ghi «✅ Đã nộp» trên máy này */ if (a.getAttribute('data-btvn') === 'viet') return /✓ Đã nộp lúc/.test((S()[ds()] || D.body).textContent || '');   /* ==VA-VIETOK-31-12== ô viết nằm ngay trên slide danh sách, nộp xong hiện «✓ Đã nộp lúc …» và nhớ cả khi mở lại */ if (/Đọc lại|[Xx]em lại|🗣|🎤|Nói to|Thu bài/.test(a.textContent || '')) return false;   /* đọc lại, nói: máy không biết em đã làm chưa */ var L = cua(a); return L.length > 0 && L.every(het); }

  function tick() {
    var i = ds(), o = on(); if (i < 0 || o < 0) return; if (!kieu.isConnected) (D.head || D.documentElement).appendChild(kieu); nut();   /* bộ mở gói dựng lại cả trang sau khi khối này chạy */
    var t = D.getElementById('toast'); if (tuLai && t && /về trang tiến bộ/.test(t.textContent || '')) t.textContent = '✓ Đã lưu. Về danh sách bài nhà…';
    if (tuLai && D.querySelector('[data-luyen-ket]') && !D.querySelector('[data-luyen-ket="tiep"]')) nho('lai', 1);
    if (o === i && Date.now() - lucDi > 2500) viec = null;   /* vừa bấm thì slide chưa kịp đổi */
    if (o !== i && truoc === i && !viec) {   /* khối khác chặn cú bấm (nút Extra) hay em bấm › từ danh sách: vẫn cho đường về */
      viec = 'khac'; lucDi = Date.now(); hangLam = null; [].some.call(S()[i].querySelectorAll('.btvnDs .btvnNut.nvBat'), function (a) { if (cua(a).indexOf(S()[o]) >= 0) { hangLam = a; boQua = (o > i + 1 || Date.now() - chamEx < 3500) && het(S()[o]); return true; } }); if (!hangLam && Date.now() - chamEx < 3500) hangLam = chamO; }
    truoc = o;
    var s = S(), c = D.getElementById('cSend'); if (bamO && bamO === s[o] && Date.now() - bam < 9000 && c && /^✓ Đã nộp/.test((c.textContent || '').trim())) { nho(nhan(bamO), 1); bamO = null; }
    if (boQua && hangLam && Date.now() - lucDi < 1800 && o !== i && !dayToi) { var tp = tiep(); if (tp >= 0 && cua(hangLam)[0] === s[o]) { dayToi = true; den(tp); } } if (Date.now() - lucDi > 2500) dayToi = false;   /* bấm lại việc đã làm dở → tới slide chưa nộp */
    var con = tiep() >= 0, nb = D.getElementById('vbnNut'), chuN = con ? 'Tiếp →' : '← Bài nhà'; if (nb && nb.textContent !== chuN) nb.textContent = chuN; D.body.classList.toggle('vbnTiep', con && !!viec);
    var luyen = typeof W.__dangLuyenLai === 'function' && W.__dangLuyenLai();
    D.body.classList.toggle('vbnDi', !!viec && !luyen && o !== i); D.body.classList.toggle('vbnXong', !!viec && !luyen && !!hangLam && xongHang(hangLam));
    if (o !== i) return;
    var bao = s[i].querySelector('.btvnBao'); if (bao && /đúng hết rồi/.test(bao.textContent || '')) nho('lai', 1);
    [].forEach.call(s[i].querySelectorAll('.btvnDs .btvnNut.nvBat'), function (a) { var ok = xongHang(a);
      var so = a.querySelector('.nvSo'); if (!so) { a.classList.toggle('vbnOk', ok); return; } if (!a.__so) a.__so = so.textContent;
      if (a.classList.contains('vbnOk') !== ok) { a.classList.toggle('vbnOk', ok); so.textContent = ok ? '✓' : a.__so; }
    });
  }
  setInterval(tick, 500);
})();

/* ── khoi_manho.js ── */
/* ==VA-MANHO2-30-12== (bản 2, X2 gói P16: đo thêm A1, B1, A0, lớp Chủ Nhật) ⑤ A0: thẻ số xuống hai cột, bảng ba âm co theo màn, hình không che từ khi máy để chữ to · nút ↺ Reset cạnh tên mục không bị bóp · hàng ô chọn 👂 dài thì xuống dòng · chữ «theo thầy» ở nút dưới nằm gọn trong nút · lời gợi ý trong ngoặc ở lớp Chủ Nhật xuống dòng
   ==VA-MANHO-30-12== điện thoại nhỏ (từ 430 px trở xuống) và máy để chữ to: không để chữ lòi khỏi màn hay bị khung cắt. Nằm trong khoi-chung-tq.js, trang em nào nạp khối chung cũng có.
   ① tựa đề có một từ dài hơn bề ngang thì thu nhỏ vừa đủ · ② nhãn thanh 📖 xuống dòng thay cho «…» · ③ bảng từ nối, bảng lời khuyên, lưới hình co theo màn; thẻ hình A0: hình to không đè nút 🔊
   ④ kho từ dính trên đầu che gần hết màn (chỗ trống dưới nó còn dưới 140 px) thì thấp lại và cuộn bên trong, để em còn thấy câu */
(function () {
  var D = document, W = window; if (W.__maNho) return; W.__maNho = 1; var lan = 0; (function cho() { if (D.getElementById('page')) chay(); else if (lan++ < 100) setTimeout(cho, 200); })();      // trang bung nội dung sau khi tải: chờ có #page
  function chay() {
  var s = D.createElement('style'); s.textContent = '@media (max-width:430px){' +
    '#page .cumNhan.mnHep{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.2;min-width:0}' +
    '#page .cnBang.mnHep{grid-template-columns:minmax(0,max-content) minmax(0,1fr)!important}#page .cnBang.mnHep>*{min-width:0;white-space:normal!important;overflow-wrap:break-word}' +
    '#page .hdHai.mnHep{grid-template-columns:minmax(0,1fr)!important}#page .hdHai.mnHep .hgNut{min-width:0}' +
    '#page .s10R.mnHep{grid-template-columns:minmax(0,1fr) minmax(0,max-content)!important}#page .s10R.mnHep>*,#page .s10R.mnHep b{min-width:0;white-space:normal!important;overflow-wrap:break-word}' +
    '#page .cmHang.mnHep,#page .cvR.mnHep{flex-wrap:wrap}#page .kick>.tbtn{flex:none;white-space:nowrap}' +
    'html body #page section.slide .kdSo.kdSo.mnHep{grid-template-columns:repeat(2,minmax(0,1fr))!important}#page .kdBangAm3.mnHep{gap:.6rem!important;grid-template-columns:minmax(0,3.2em) repeat(3,minmax(0,1fr))!important}html body #page .kdBangAm3.mnHep .kdsay.kdsay.kdsay{min-width:0;font-size:15px!important;padding-left:.2rem!important;padding-right:.2rem!important}' +
    'html.mnTo body.student #nav#nav #theoNut#theoNut::after{font-size:8.5px!important;white-space:nowrap}html.mnTo #page .g5Ngoac{white-space:normal!important}' +
    'html.mnTo #page .kdTam .vcard .big .em{font-size:52px!important}' +
    'html body #page .big[data-loa]>button.say.say.say{position:relative!important;z-index:2}}'; D.head.appendChild(s);
  function hep() { [].forEach.call(D.querySelectorAll('#page>section.slide.on .cumNhan,#page>section.slide.on .cnBang,#page>section.slide.on .hdHai,#page>section.slide.on .s10R,#page>section.slide.on .cmHang,#page>section.slide.on .cvR,#page>section.slide.on .kdBangAm3,#page>section.slide.on .kdSo'), function (e) { if (e.matches('.kdSo') && !e.classList.contains('mnHep') && [].some.call(e.querySelectorAll('.kdsay'), function (b) { var q = b.querySelector('.kdSoTen'), g = D.createRange(); if (!q) return false; g.selectNodeContents(q); return g.getBoundingClientRect().width > b.clientWidth - 4; })) e.classList.add('mnHep'); if (!e.classList.contains('mnHep') && e.clientWidth && e.scrollWidth > e.clientWidth + 1) e.classList.add('mnHep'); }); }      // chỉ khung nào đang lòi mới đổi; màn thường giữ y nguyên
  function kho() { var k = D.querySelector('#page>section.slide.on [data-tudinh="1"]'), n = D.getElementById('nav'); if (!k || !n) return; if (k.__mn) { k.style.maxHeight = k.style.overflowY = ''; k.__mn = 0; }
    var h = k.offsetHeight, con = n.getBoundingClientRect().top - (parseFloat(getComputedStyle(k).top) || 0) - h; if (con < 140) { k.style.maxHeight = Math.max(96, h - 140 + con) + 'px'; k.style.overflowY = 'auto'; k.__mn = 1; } }
  function vua() { if (W.innerWidth > 430) return; D.documentElement.classList.toggle('mnTo', tiLe() > 1.1); hep(); kho(); var ds = D.querySelectorAll('#page>section.slide.on h1,#page>section.slide.on h2'); for (var i = 0; i < ds.length; i++) { var e = ds[i]; if (!e.clientWidth) continue; if (e.__mn && e.__mn !== W.innerWidth) { e.style.removeProperty('font-size'); e.style.removeProperty('--mn'); } e.__mn = W.innerWidth;
    for (var k = 0; k < 6 && e.scrollWidth > e.clientWidth + 1; k++) { var r = parseFloat(e.style.getPropertyValue('--mn') || 1) * Math.min(.97, e.clientWidth / e.scrollWidth); e.style.setProperty('--mn', r); e.style.setProperty('font-size', 'calc(' + (e.__goc || (e.__goc = goc(e))) + ' * ' + r.toFixed(3) + ')', 'important'); } } }
  function goc(e) { var c = getComputedStyle(e).fontSize; return parseFloat(c) / tiLe(e) + 'px'; }      // cỡ khai trong trang, chưa nhân cỡ chữ của máy
  var tl = 0; function tiLe() { var x = D.createElement('div'); x.style.cssText = 'position:absolute;visibility:hidden;font-size:100px;width:auto;white-space:nowrap'; x.textContent = 'x'; D.body.appendChild(x); tl = parseFloat(getComputedStyle(x).fontSize) / 100 || 1; x.remove(); return tl; }
  var p = 0; function hen() { clearTimeout(p); p = setTimeout(vua, 60); }
  if (W.MutationObserver) new MutationObserver(hen).observe(D.getElementById('page'), { subtree: true, attributes: true, attributeFilter: ['class', 'data-tudinh'] });
  W.addEventListener('resize', hen); hen(); if (D.fonts && D.fonts.ready) D.fonts.ready.then(hen);
  }
})();

/* ── khoi_maycuhop.js ── */
/* ==VA-MAYCUHOP-31-12== Máy cũ (iPhone iOS 14.0–14.4, Chrome dưới 87) không hiểu lệnh CSS `inset`: hộp nổi (👋 Đăng nhập, «Em muốn làm gì?», 📋 Phiếu, 💡 Vì sao, luyện lại…) rơi xuống đáy màn, nút nằm ngoài màn, em không vào được bài.
   Khối này chỉ chạy trên máy ấy: đọc chữ gốc của mọi <style>, mọi style="…" và mọi lệnh style.cssText, thêm top/right/bottom/left bằng đúng giá trị của inset. Máy mới: thoát ngay dòng đầu, không đổi gì.
   Nguồn: khoi_maycuhop.js → site/khoi-chung-tq.js (va_tratu_that.py). Đo: hop_cu.mjs, t_maycuhop.js. */
(function () {
  if (window.__mayCuHop) return; window.__mayCuHop = 1;
  try { if (!window.CSS || !CSS.supports || CSS.supports('inset', '0')) return; } catch (e) { return; }
  var RE = /(^|[;{\s])inset\s*:\s*((?:[^;{}()!]|\([^()]*\))+)(!\s*important)?/g;
  function tach(v) { var o = [], c = '', s = 0; v = v.trim(); for (var i = 0; i < v.length; i++) { var k = v.charAt(i); if (k === '(') s++; if (k === ')') s--; if (/\s/.test(k) && !s) { if (c) o.push(c); c = ''; } else c += k; } if (c) o.push(c); return o; }
  function doi(t) {
    return String(t).replace(RE, function (_, d, v, q) {
      var a = tach(v), T = a[0], R = a.length > 1 ? a[1] : T, B = a.length > 2 ? a[2] : T, L = a.length > 3 ? a[3] : R; q = q ? ' !important' : '';
      return d + 'top:' + T + q + ';right:' + R + q + ';bottom:' + B + q + ';left:' + L + q;
    });
  }
  var CO = /inset\s*:/;
  function theStyle(s) { if (s.__mch) return; var t = s.textContent; if (!CO.test(t)) return; s.__mch = 1; var m = doi(t); if (m !== t) s.textContent = m; }
  function mot(e) {
    if (!e || e.nodeType !== 1) return;
    if (e.tagName === 'STYLE') { theStyle(e); return; }
    var a = e.getAttribute('style'); if (a && CO.test(a)) e.setAttribute('style', doi(a));
    var ds = e.querySelectorAll('style,[style*="inset"]'); for (var i = 0; i < ds.length; i++) { if (ds[i].tagName === 'STYLE') theStyle(ds[i]); else { a = ds[i].getAttribute('style'); if (a && CO.test(a)) ds[i].setAttribute('style', doi(a)); } }
  }
  /* el.style.cssText = '…inset:0…': máy cũ bỏ chữ inset ngay lúc gán, không đọc lại được → sửa trước khi gán */
  try {
    var P = CSSStyleDeclaration.prototype, c = Object.getOwnPropertyDescriptor(P, 'cssText');
    if (c && c.set && c.configurable) Object.defineProperty(P, 'cssText', { configurable: true, enumerable: c.enumerable, get: c.get, set: function (v) { c.set.call(this, CO.test(v) ? doi(v) : v); } });
    if (!('inset' in P)) Object.defineProperty(P, 'inset', { configurable: true, get: function () { return this.top; }, set: function (v) { var a = tach(String(v)); this.top = a[0] || ''; this.right = (a.length > 1 ? a[1] : a[0]) || ''; this.bottom = (a.length > 2 ? a[2] : a[0]) || ''; this.left = (a.length > 3 ? a[3] : a.length > 1 ? a[1] : a[0]) || ''; } });
  } catch (e) {}
  mot(document.documentElement);   /* bundler thay cả <html> sau đó: phải nghe ở document (VA-RAOHTML) */
  /* hộp nào đã dựng bằng cssText TRƯỚC khi khối này chạy thì mất chữ inset: các hộp nhà dựng lúc em bấm nên không gặp */
  try { new MutationObserver(function (ds) { for (var i = 0; i < ds.length; i++) for (var j = 0; j < ds[i].addedNodes.length; j++) { var n = ds[i].addedNodes[j]; if (n.nodeType === 1) mot(n); else if (n.nodeType === 3 && n.parentNode && n.parentNode.tagName === 'STYLE') { n.parentNode.__mch = 0; theStyle(n.parentNode); } } }).observe(document, { childList: true, subtree: true }); } catch (e) {}
  window.__mayCuHopDoi = doi;
})();
