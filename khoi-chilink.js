/* site/khoi-chilink.js — sinh bằng _Chung/ma nguon (deck Tong Quat)/va_chilink.py từ khoi_chilink.js — đừng sửa tay. */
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
