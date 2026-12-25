/* ==VA-PANHA-24-12== Trang học Phát Âm (hoc-<cặp>) mở Ở NHÀ (?nha=1): em vắng, em học lại một mình. Trên lớp không đổi gì.
   Đo 24/12 trên 23 trang: slide 2 bảo «Gõ vào CHAT · Giơ tay» · slide 3 chia đội trống · «Nộp điểm cho ĐỘI … chờ hiệu lệnh của thầy» · bảng Lions – Dolphins 0 – 0
   · khẩu hình «Watch my mouth on camera» · bản đồ Follow the road cần cả lớp lần theo.
   Ở nhà: hai slide đầu thành cách học và bốn chặng bấm để tới · bản đồ thành trò nghe một mình (máy đọc ba từ, em chạm nơi tới, máy báo ngã rẽ nào nhầm; dùng tiếng có sẵn của trang)
   · bảng điểm thành «Xem lại cả buổi». Không đụng câu chấm, khoá, nút nộp, tiếng. Cùng việc thầy đã duyệt cho A1, A2, B1 (khoi_onhaem.js) và lớp Chủ Nhật (khoi_gianha.js).
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_panha.js → site/khoi-panha.js */
(function () {
  var W = window, D = document; if (W.__paNha) return;
  var nha = false; try { nha = new URLSearchParams(location.search).get('nha') === '1'; } catch (e) {}
  if (!nha) return; W.__paNha = 1;
  var XA = '#22c1b6', VA = '#f4c04f', TR = '#f7f2ea', MO = '#d8c6e6';
  function el(h) { var d = D.createElement('div'); d.innerHTML = h; return d.firstElementChild; }
  function dau(k, h2) { return '<div style="font-size:33px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:' + XA + ';margin-bottom:6px">🏠 ' + k + '</div><h2 style="font-family:Cambria,Georgia,serif;font-weight:700;font-size:76px;line-height:1.12;margin:0 0 30px">' + h2 + '</h2>'; }
  function the(m, bt, to, nho) { var c = m === XA ? '34,193,182' : '244,192,79'; return '<div style="flex:1;background:rgba(' + c + ',.07);border:2px solid rgba(' + c + ',.4);border-radius:28px;padding:30px 34px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center"><div style="font-size:80px;line-height:1">' + bt + '</div><div style="font-size:50px;font-weight:700;line-height:1.2;color:' + m + '">' + to + '</div><div style="font-size:40px;line-height:1.4;color:' + MO + '">' + nho + '</div></div>'; }
  function thay(s, h) { [].forEach.call(s.children, function (x) { if (!/^(STYLE|SCRIPT)$/.test(x.tagName)) x.style.display = 'none'; }); s.appendChild(el('<div class="paNha" style="flex:1;display:flex;flex-direction:column;min-height:0">' + h + '</div>')); }
  function chu(s, ds) { var w = D.createTreeWalker(s, 4), n; while ((n = w.nextNode())) { if (/^(STYLE|SCRIPT)$/.test(n.parentNode.tagName)) continue; var v = n.nodeValue; ds.forEach(function (x) { v = v.replace(x[0], x[1]); }); if (v !== n.nodeValue) n.nodeValue = v; } }
  function nhan(s) { return s.getAttribute('data-label') || ''; }

  /* ── bốn chặng, bấm để tới ── */
  function chang(S, sau) {
    var C = [[/Mouth position|Cách đọc|Rule|Vowel Map|Diphthong Map/, '👄', 'Nhìn khẩu hình, nói theo'], [/Trắc nghiệm/, '📝', 'Trắc nghiệm'], [/Game/, '🎮', 'Game nghe'], [/Vòng đọc/, '🎤', 'Đọc cho máy nghe']], h = '', so = 0;
    C.forEach(function (c) { var V = S.filter(function (x) { return c[0].test(nhan(x)); }); if (!V.length) return; so++; if (so === 1 && !/Mouth|Map/.test(nhan(V[0]))) c = [0, '📏', 'Học luật, nói theo'];   /* bài đuôi -s/-es dạy luật, không dạy khẩu hình */
      h += '<button type="button" data-pa-toi="' + S.indexOf(V[0]) + '" style="flex:1;display:flex;align-items:center;gap:28px;width:100%;text-align:left;font:inherit;color:' + TR + ';background:rgba(255,255,255,.06);border:2px solid rgba(34,193,182,.45);border-radius:28px;padding:10px 34px;cursor:pointer"><span style="font-size:72px;line-height:1">' + c[1] + '</span><span style="flex:1;font-size:48px;font-weight:700;line-height:1.2">' + c[2] + '</span><span style="font-size:52px;color:' + VA + '">›</span></button>'; });
    thay(sau, dau('Ở nhà', 'Đi ' + ['', 'một', 'hai', 'ba', 'bốn'][so] + ' chặng') + '<div style="font-size:38px;color:' + MO + ';margin:-14px 0 22px">Bấm một chặng để tới thẳng đó.</div><div style="flex:1;display:flex;flex-direction:column;gap:22px;min-height:0">' + h + '</div>');
    sau.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-pa-toi]'), k = D.querySelector('deck-stage'); if (b && k && k.goTo) { e.stopPropagation(); k.goTo(+b.getAttribute('data-pa-toi')); } });
  }

  /* ── bản đồ: máy đọc ba từ, em chạm nơi tới ── */
  function bando(s) {
    var o = s.querySelector('details[data-pa-map]'), v = o && o.querySelector('svg'); if (!v) return;
    var T = { 228: {}, 430: {}, 624: {} }; [].forEach.call(v.querySelectorAll('text'), function (t) { var w = t.textContent.trim(); if (/^[A-Za-z]/.test(w)) Object.keys(T).forEach(function (x) { if (Math.abs(x - t.getAttribute('x')) < 20) T[x][Math.round(+t.getAttribute('y'))] = w; }); });   /* từ dài thì lệch cột vài đơn vị (bought: 621) */
    function hai(x) { var K = Object.keys(T[x]).map(Number).sort(function (a, b) { return a - b; }); return [T[x][K[0]], T[x][K[1]]]; }
    var P = [hai(228), hai(430), hai(624)]; if (!P.every(function (p) { return p[0] && p[1] && p[0] !== p[1]; })) return;
    function tu(n) { return [P[0][n >> 2 & 1], P[1][n >> 1 & 1], P[2][n & 1]]; }   /* nơi số n+1: ngã rẽ nào lên thì từ trên, xuống thì từ dưới */
    var tom = o.querySelector('summary'), M = tom.children[0]; [].slice.call(tom.childNodes).forEach(function (n) { if (n !== M) tom.removeChild(n); }); tom.appendChild(D.createTextNode(' ')); tom.appendChild(el('<span><b style="color:' + TR + '">Nghe ba từ, chạm nơi em tới.</b> <span style="color:' + XA + '">Bấm để mở, đóng</span></span>'));
    var khung = tom.nextElementSibling, K = [].slice.call(khung.children); K.slice(2).forEach(function (x) { x.style.display = 'none'; });
    var tro = el('<div style="padding:18px 14px 0;display:flex;flex-direction:column;gap:20px;color:' + MO + '"><div style="display:flex;gap:18px"><button type="button" data-seq-btn="" data-accent="us" data-words="" style="flex:1;font:800 44px Calibri,sans-serif;color:#1a0a26;background:' + VA + ';border:0;border-radius:999px;padding:18px 20px;cursor:pointer">🔊 Nghe ba từ</button><button type="button" data-pa-moi="" style="font:800 40px Calibri,sans-serif;color:' + TR + ';background:none;border:3px solid rgba(255,255,255,.4);border-radius:999px;padding:18px 34px;cursor:pointer">Chỗ khác</button></div><div data-pa-noi="" style="font-size:42px;line-height:1.35;min-height:170px">Máy đọc ba từ. Mỗi từ là một ngã rẽ. Em chạm vào nơi tới.</div></div>');
    khung.appendChild(tro); var nut = tro.querySelector('[data-seq-btn]'), noi = tro.querySelector('[data-pa-noi]'), dich = -1, dung = 0, lan = 0;
    function moi() { var k; do { k = Math.floor(Math.random() * 8); } while (k === dich); dich = k; lan = 0; nut.setAttribute('data-words', tu(k).join('|')); ve(-1, 0); }
    var NS = 'http://www.w3.org/2000/svg', CH = [];
    for (var i = 0; i < 8; i++) { var r = D.createElementNS(NS, 'rect'); [['x', 692], ['y', 41 + 74 * i - 35], ['width', 120], ['height', 70], ['rx', 18], ['fill', 'rgba(255,255,255,0)'], ['stroke', 'rgba(255,255,255,0)'], ['stroke-width', 5], ['data-pa-cho', i]].forEach(function (a) { r.setAttribute(a[0], a[1]); }); r.style.cursor = 'pointer'; v.appendChild(r); CH.push(r); }
    function ve(n, ok) { CH.forEach(function (r, i) { r.setAttribute('stroke', i === n ? (ok ? '#4fdd80' : '#ff8a5c') : 'rgba(255,255,255,0)'); }); }
    s.addEventListener('click', function (e) { var t = e.target, c = t.closest && t.closest('[data-pa-cho]'), m = t.closest && t.closest('[data-pa-moi]');
      if (m) { e.stopPropagation(); moi(); noi.innerHTML = 'Nơi mới rồi. Bấm 🔊 Nghe ba từ.'; nut.click(); return; }
      if (!c) return; e.stopPropagation(); if (!lan && dich < 0) return; var n = +c.getAttribute('data-pa-cho'), A = tu(dich), B = tu(n), k = 0; lan++;
      if (n === dich) { dung++; ve(n, 1); noi.innerHTML = '<b style="color:#4fdd80">✓ Tới đúng nơi: ' + A.join(' → ') + '.</b><br>Giờ em tự nói ba từ ấy, rồi bấm «Chỗ khác». <b style="color:' + VA + '">Đúng ' + dung + ' nơi</b>'; return; }
      while (A[k] === B[k]) k++; ve(n, 0); noi.innerHTML = '<b style="color:#ff8a5c">✗ Rẽ nhầm ở từ thứ ' + ['nhất', 'hai', 'ba'][k] + ':</b> ' + P[k][0] + ' hay ' + P[k][1] + '? Nghe lại rồi chọn lại.';
    });
    moi();
  }

  function lam(S) {
    S.forEach(function (s, i) { var l = nhan(s), t = s.textContent;
      if (/^Round 0/.test(l)) thay(s, dau('Ở nhà', 'Em học lại một mình') + '<div style="flex:1;display:flex;flex-direction:column;gap:36px;min-height:0">' + the(XA, '👂', 'Nghe trước, nói sau', 'Bấm nút cờ nghe hai lần,<br>rồi nói theo hai lần.') + the(VA, '📤', 'Làm xong phần nào, nộp phần đó', 'Máy chỉ ra câu cần nghe lại.<br>Chữa xong rồi đi tiếp.') + '</div>');
      else if (/^Chia đội/.test(l)) chang(S, s);
      else if (/Mouth position/.test(l)) chu(s, [[/👀?\s*Watch my mouth on camera\s*·?\s*/, '🪞 Use a mirror · '], [/Nhìn khẩu hình trên camera/, 'Soi gương, làm theo hình']]);
      else if (/Làm bài/.test(l) && /hiệu lệnh/.test(t)) thay(s, dau('Ở nhà', 'Làm từng phần, nộp từng phần') + '<div style="flex:1;font-size:46px;line-height:1.5;color:' + MO + ';display:flex;flex-direction:column;gap:34px;padding-top:14px"><div>① Vào lớp bằng <b style="color:' + VA + '">đúng tên</b> của em.</div><div>② Làm đủ năm câu của phần ấy.</div><div>③ Bấm <b style="color:' + XA + '">📤 Nộp phần</b>: máy chỉ ra câu cần nghe lại.</div><div>④ Bấm <b style="color:' + VA + '">💪 Chữa câu chưa đúng</b>, rồi sang phần sau luôn.</div></div>');
      else if (/Bảng điểm trực tiếp/.test(l)) thay(s, dau('Ở nhà', 'Xem lại cả buổi 🔁') + '<div style="flex:1;display:flex;flex-direction:column;gap:36px;min-height:0">' + the(VA, '📋', 'Bấm Phiếu tổng kết', 'Nút vàng ở góc dưới: cả buổi em đúng mấy câu.') + the(XA, '💪', 'Làm lại câu chưa đúng', 'Đúng hết rồi thì làm<br>Bài tập về nhà ở cuối bài.') + '</div>');
      else if (/Đọc to/.test(l)) { bando(s); chu(s, [[/Luyện chung 3 phút theo hướng dẫn của thầy/, 'Nghe 🔊 rồi đọc theo, mỗi từ hai lần']]); }
      else if (/Vòng đọc/.test(l)) { chu(s, [[/3 cụm · thầy nghe 3 tiêu chí/, '3 cụm'], [/Đến lượt, em đọc cụm và từ thầy giao\./, 'Thu bằng điện thoại rồi nghe lại.'], [/Thầy nghe:/, 'Tự hỏi:']]); [].forEach.call(s.querySelectorAll('div,span'), function (x) { if (!x.querySelector('div') && /Cả đội đọc đủ/.test(x.textContent)) x.style.display = 'none'; }); }
      if (s.hasAttribute('data-poll')) chu(s, [[/^(\s*Warm-?up) · Cả lớp cùng bầu/i, '$1 · Thử tai'], [/^(\s*Cuối buổi) · Cả lớp cùng bầu/i, 'Cuối bài · Thử lại tai']]);
    });
  }
  /* ── laptop: sân khấu cao hết màn nên thanh xanh «Lượt luyện ở nhà» che dòng đầu của MỌI slide → thu cả sân khấu lại đúng bằng chiều cao thanh. Điện thoại dọc còn khoảng trống phía trên nên giữ nguyên ── */
  function chua() { var k = D.querySelector('deck-stage'), t = D.getElementById('daiONha'), s = k && k.children[k.index || 0]; if (!k || !t || !s) return; k.style.transform = k.style.left = k.style.right = k.style.width = ''; if (W.innerWidth <= W.innerHeight) return; var b = t.getBoundingClientRect().bottom, r = s.getBoundingClientRect(); if (t.getBoundingClientRect().top > 5 || !(r.top < b - 1) || !r.height) return;
    var f = (W.innerHeight - b) / W.innerHeight, x = -Math.ceil(W.innerWidth * (1 / f - 1) / 2) + 'px'; k.style.width = 'auto'; k.style.left = k.style.right = x; k.style.transformOrigin = '50% 100%'; k.style.transform = 'scale(' + f.toFixed(4) + ')'; }   /* nới hai bên để thu xong vẫn kín bề ngang (dưới sân khấu có nút «✕ Thoát chiếu» của trang) */
  var dem = 0, h = setInterval(function () { var S = [].slice.call(D.querySelectorAll('deck-stage > section')); if (S.length < 8 || !D.querySelector('[data-label^="Round 0"]')) { if (++dem > 80) clearInterval(h); return; } clearInterval(h); try { lam(S); } catch (e) { if (W.console) console.warn('panha', e); } setTimeout(chua, 600); setTimeout(chua, 2500); W.addEventListener('resize', function () { setTimeout(chua, 300); }); }, 250);
})();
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
  var loi = 0, dau = 0, cuoi = 0, mat = false, vien = null, hen = 0, gui = 0, treo = [], cho = 0, cauCu = '', DANG = '⏳ Mạng chậm, bài đang gửi…';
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
  function guiTreo() {   /* lớp Chủ Nhật: gửi lại từng lượt đã hỏng vì mạng, đúng thứ tự em nộp */
    var x = treo.shift(); if (!x) return;
    W.fetch(x.u, x.o).then(function (r) {
      if (!r || !r.ok) return;   /* lại hỏng vì mạng thì lớp bọc dưới tự cất lại */
      ve('✅ Đã gửi bài em nộp lúc mất mạng', '#1f6b3a'); clearTimeout(hen); hen = setTimeout(ve, 5000); setTimeout(guiTreo, 200);
    }, function () {});
  }
  function nhip() {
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
      if (dut) { hong(); if (!treo.some(function (x) { return x.o.body === op.body; })) treo.push({ u: u, o: op }); if (treo.length > 12) treo.shift(); } else ra();
      if (nop) { guiXong(r && r.ok); if (r && r.ok) phieuPA('xong'); else nopHong(); }
    }, function (e) { if (nop) { guiXong(false); nopHong(); setTimeout(function () { phieuPA('hong'); }, 60); } if (e && e.name === 'AbortError') return; hong(); });
    return p;
  };
  for (var k in goc) try { W.fetch[k] = goc[k]; } catch (e) {}
  W.addEventListener('offline', function () { cuoi = Date.now(); vao(); });
  W.addEventListener('online', function () { setTimeout(ra, 1500); });
  setInterval(nhip, 500);
})();

