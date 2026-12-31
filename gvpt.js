/* ==VA-GVPTJS-08-12== gvpt.js — mã dùng chung «Góc giáo viên» (goc-giao-vien.html · lam-bai.html · gvpt-thay.html)
   Thiết kế: _Chung/THIET KE - Goc giao vien pho thong (08-12).md (bản 3).
   - URL + khoá anon của DỰ ÁN SUPABASE THỨ HAI khai ở MỘT chỗ dưới đây (khoá anon là thứ công khai; mọi bảng khoá, chỉ gọi được hàm gp_*).
   - Không dùng thư viện ngoài: gọi REST/Auth của Supabase bằng fetch.
   - _headers: no-cache → sửa file này không phải gắn ?v= vào các trang. */
(function () {
  'use strict';
  var CAU_HINH = {
    URL: 'https://vkfdbrlskamlbvthritm.supabase.co',   /* dự án thaycong-gvpt (Tokyo) — 08/12 */
    KEY: 'sb_publishable_GNJjWeOWuVN33l7PVVbC0w_PbFmvAYO',   /* publishable — công khai được */
    MA_SO: true    /* ==VA-GVMASOBAT-21-12== BẬT 21/12 (Claude sửa 2 mẫu thư Supabase thaycong-gvpt qua Chrome, thầy duyệt; cô giáo kẹt link hết hạn) · ==VA-GVPTMASO-08-12== true = cho nhập mã 6 số trong thư (cần máy gửi thư riêng + mẫu thư có {{ .Token }}) */
  };
  var KHOA_PHIEN = 'gvpt_auth';

  function daCauHinh() { return !!(CAU_HINH.URL && CAU_HINH.KEY); }

  /* ── phiên đăng nhập giáo viên (magic link, luồng implicit) ── */
  function docPhien() { try { return JSON.parse(localStorage.getItem(KHOA_PHIEN) || 'null'); } catch (e) { return null; } }
  function ghiPhien(p) { try { p ? localStorage.setItem(KHOA_PHIEN, JSON.stringify(p)) : localStorage.removeItem(KHOA_PHIEN); } catch (e) {} }

  function nhanTuLink() {
    /* Supabase đưa về ...#access_token=…&refresh_token=…&expires_in=… (hoặc #error=…) */
    var h = location.hash.replace(/^#/, '');
    if (!/access_token=|error=/.test(h)) return null;
    var q = {}; h.split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    history.replaceState(null, '', location.pathname + location.search);
    if (q.error) return { loi: q.error_description || q.error };
    var p = { access_token: q.access_token, refresh_token: q.refresh_token, het: Date.now() + (parseInt(q.expires_in, 10) || 3600) * 1000 };
    ghiPhien(p);
    return p;
  }

  function lamMoi(p) {
    return fetch(CAU_HINH.URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: CAU_HINH.KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: p.refresh_token })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, st: r.status, j: j }; }, function () { return { ok: false, st: r.status, j: {} }; }); })
      .then(function (x) {
        if (!x.ok || !x.j.access_token) { if (x.ok || x.st === 400 || x.st === 401) { var hn = docPhien(); if (!hn || hn.refresh_token === p.refresh_token) { ghiPhien(null); return null; } return hn; }   /* VA-GVL9: tab khác đã làm mới → dùng phiên mới, không trả null */ var e5 = new Error('Máy chủ đăng nhập đang bận — thử lại sau ít phút.'); e5.ban = true; throw e5; }   /* VA-GVL8-09-12: lỗi tạm (5xx) không xoá phiên; phiên đã đổi ở tab khác thì không xoá */
        if (docPhien() && docPhien().refresh_token !== p.refresh_token) return docPhien();
        var m = { access_token: x.j.access_token, refresh_token: x.j.refresh_token, het: Date.now() + (x.j.expires_in || 3600) * 1000 };
        ghiPhien(m); return m;
      });
  }

  function token() {
    var p = docPhien();
    if (!p) return Promise.resolve(null);
    if (p.het - Date.now() > 60000) return Promise.resolve(p.access_token);
    if (!token._dang) token._dang = lamMoi(p).then(function (m) { token._dang = null; return m && m.access_token; }, function (e) { token._dang = null; throw e; });   /* ==VA-GVL7-09-12== nhiều RPC chờ CHUNG một lần làm mới — refresh_token xoay vòng, gửi hai lần là lần sau bị từ chối rồi xoá phiên */
    return token._dang;
  }

  /* ==VA-GVPTDEM60-09-12== thầy 09/12: «gửi xong 1 lần thì cho đếm ngược 60s rồi cho phép gửi lại». Mốc lưu localStorage (tải lại trang vẫn đếm tiếp);
     gửi được → khoá 60 giây · Supabase báo «after N seconds» → khoá đúng N giây. Nút: mọi nút có chữ «Gửi link» (#guiLink app · #gui trang thầy). */
  var KHOA_GUI = 'gvpt_gui_het', CHO_GUI = 60;
  function conGiay() { var t = 0; try { t = +(localStorage.getItem(KHOA_GUI) || 0); } catch (e) {} return Math.max(0, Math.ceil((t - Date.now()) / 1000)); }
  function khoaGui(giay) { try { localStorage.setItem(KHOA_GUI, String(Date.now() + (giay || CHO_GUI) * 1000)); } catch (e) {} veNutGui(); }
  function veNutGui() {
    var c = conGiay();
    [].forEach.call(document.querySelectorAll('button'), function (b) {
      if (!b.hasAttribute('data-gl')) { if (!/Gửi link|Gửi mã|Gửi lại mã/.test(b.textContent)) return;   /* VA-GVDN2BUOC-21-12: nút mới «Gửi mã xác nhận» · «Gửi lại mã» cũng đếm ngược */ b.setAttribute('data-gl', b.textContent); }
      if (c > 0) { b.disabled = true; b.textContent = 'Gửi lại mã sau ' + c + ' giây';   /* VA-DNSOI-21-12 B12 */ b.setAttribute('data-gldem', '1'); }
      else if (b.hasAttribute('data-gldem')) { b.removeAttribute('data-gldem'); b.disabled = false; b.textContent = b.getAttribute('data-gl'); }
    });
  }
  setInterval(veNutGui, 250);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', veNutGui); else veNutGui();
  function guiLink(email, ve) {
    if (conGiay() > 0) return Promise.reject(new Error('Vừa gửi mã — chờ ' + conGiay() + ' giây rồi bấm lại (xem cả mục Thư rác / Quảng cáo).'));
    return fetch(CAU_HINH.URL + '/auth/v1/otp?redirect_to=' + encodeURIComponent(ve || (location.origin + location.pathname)), {
      method: 'POST', headers: { apikey: CAU_HINH.KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, create_user: true })
    }).then(function (r) {
      if (r.ok) { khoaGui(CHO_GUI); return true; }
      return r.json().catch(function () { return {}; }).then(function (j) {
        /* ==VA-GVPTTHU-08-12== phân biệt 3 lỗi: trần thư/giờ của cả dự án · 60 giây/email · email chưa được phép (máy gửi thư mặc định của Supabase) */
        var m = String(j.msg || j.error_description || j.message || '');
        /* ==VA-GVPTTHUSUA-09-12== thầy 09/12 (ảnh trang thầy): bấm lại trong 60 giây → Supabase trả CÙNG mã over_email_send_rate_limit kèm chữ «…after N seconds»;
           dòng kiểm mã đứng trước nên báo nhầm «đủ số thư trong giờ». Kiểm «after N seconds» TRƯỚC, báo đúng số giây. */
        var giay = /after (\d+) seconds?/i.exec(m);
        if (giay || /security purposes/i.test(m)) khoaGui(giay ? +giay[1] : CHO_GUI);
        if (giay || /security purposes/i.test(m)) throw new Error('Vừa gửi link cho email này — chờ ' + (giay ? giay[1] + ' giây' : 'khoảng 1 phút') + ' rồi bấm lại (xem cả hộp thư Spam).');
        if (/email rate limit|over_email_send_rate/i.test(m + (j.error_code || ''))) throw new Error('Hệ thống đã gửi đủ số thư cho phép trong giờ này. Thử lại sau (tối đa 1 giờ), hoặc báo thầy Công.');
        if (/not authorized/i.test(m)) throw new Error('Máy gửi thư chưa mở cho email này — báo thầy Công.');
        throw new Error(m || 'Không gửi được link (mã ' + r.status + ').');
      });
    });
  }

  /* ==VA-GVPTMASO-08-12== xác nhận mã trong thư ngay trong app (không cần mở link) */
  function xacNhanMa(email, ma) {
    return fetch(CAU_HINH.URL + '/auth/v1/verify', { method: 'POST', headers: { apikey: CAU_HINH.KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'email', email: String(email).trim(), token: String(ma).replace(/\D/g, '') }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j.access_token) { var p = { access_token: j.access_token, refresh_token: j.refresh_token, het: Date.now() + (j.expires_in || 3600) * 1000 }; ghiPhien(p); return p; }
        var m = String(j.msg || j.error_description || j.message || '');
        throw new Error(/expired|invalid/i.test(m + (j.error_code || '')) ? 'Mã sai hoặc đã hết hạn — gửi lại thư để lấy mã mới.' : (m || 'Không xác nhận được mã (mã ' + r.status + ').'));
      }); });
  }

  function dangXuat() {
    var p = docPhien(); ghiPhien(null);
    if (p) fetch(CAU_HINH.URL + '/auth/v1/logout', { method: 'POST', headers: { apikey: CAU_HINH.KEY, Authorization: 'Bearer ' + p.access_token } }).catch(function () {});
  }

  /* ── gọi hàm gp_* ── */
  var LOI = {
    GV_CHUA_DUYET: 'Tài khoản chưa được thầy Công duyệt (hoặc đang bị khoá).',
    CHUA_DANG_NHAP: 'Bạn chưa đăng nhập.',
    KHONG_PHAI_LOP_CUA_BAN: 'Lớp này không thuộc tài khoản của bạn.',
    KHONG_PHAI_BAI_CUA_BAN: 'Bài này không thuộc tài khoản của bạn.',
    KHONG_PHAI_HS_CUA_BAN: 'Học sinh này không thuộc lớp của bạn.',
    CHUA_XAC_NHAN_PHU_HUYNH: 'Hãy tick ô «đã thông báo cho phụ huynh» trước.',
    CHAM_MOC_LOP: 'Bạn đã tạo đủ số lớp tối đa trong thời gian dùng thử. Hết dùng thử thì tạo lớp không giới hạn; cần gấp thì liên hệ thầy Công.',   /* VA-GVPTGOIMOI-09-12 · VA-GVPTNO G4-11 */
    NO_QUA_TRAN: 'Tạm khoá vì dư nợ đã vượt mức cho phép — nạp đủ để trả hết nợ (mục Ví ở trang Các lớp) thì tạo lớp / giao bài mới lại được. Bài đã giao vẫn làm bình thường; lớp có nhãn «Vẫn giao bài» vẫn giao được.',   /* VA-GVPTNO-09-12 */
    CHAM_MOC_EM: 'Lớp đã đủ số học sinh tối đa. Liên hệ thầy Công nếu cần thêm.',
    DANH_SACH_RONG: 'Danh sách tên đang trống.',
    DE_PHAI_CO_HAN: 'Đề kiểm tra phải có hạn nộp.',
    PHUT_KHONG_HOP_LE: 'Giới hạn thời gian làm chưa hợp lệ — chọn lại trong danh sách.',   /* VA-GVSOIBUOC-21-12 ⑩ */
    SO_LAN_KHONG_HOP_LE: 'Số lần được nộp chưa hợp lệ — chọn lại trong danh sách.',
    HIEN_DAP_AN_KHONG_HOP_LE: 'Lựa chọn «Học sinh xem đáp án khi nào» chưa hợp lệ — chọn lại.',
    HIEN_SAU_HAN_CAN_HAN: 'Bạn chọn «xem đáp án sau hạn» — hãy đặt hạn nộp, hoặc đổi lựa chọn xem đáp án.',
    KHONG_PHAI_CHE_DO_TU_MO: 'Bài này không ở chế độ «khi tôi bấm Mở đáp án» — đáp án tự mở theo lựa chọn lúc giao.',
    DS_KHONG_HOP_LE: 'Danh sách câu chưa hợp lệ — tải lại trang rồi chọn bài lại.',
    HAN_DA_QUA: 'Hạn nộp phải ở sau thời điểm hiện tại.',
    SO_CAU_KHONG_HOP_LE: 'Chưa chọn câu nào (hoặc quá 200 câu).',
    CAU_KHONG_CO_TRONG_KHOA: 'Bài này chưa sẵn sàng trên máy chủ — báo thầy Công nạp khoá đáp án.',
    DE_DA_MO_LOI_GIAI: 'Đề đã quá hạn/đã đóng nên lời giải đã mở — không sửa hạn hay mở lại được.',
    KHONG_PHAI_THAY: 'Chỉ tài khoản thầy Công dùng được chức năng này.',
    KHONG_LUU_DUOC: 'Không lưu được hồ sơ.',
    TEN_TRONG: 'Chưa nhập nội dung.',   /* VA-GVPT10MUC-08-12 */
    KHOI_KHONG_HOP_LE: 'Khối phải từ 1 đến 12.',
    BAO_QUA_NHIEU: 'Hôm nay bạn đã báo nhiều câu — mai báo tiếp nhé.',
    CHUA_XAC_NHAN_XOA: 'Chưa xác nhận xoá tài khoản.',
    VI_CON_TIEN: 'Ví còn tiền nạp — chưa xoá được tài khoản. Nhắn Zalo thầy Công để được hỗ trợ.',   /* VA-GVKHONGXOA-09-12 */
    BAI_DA_DONG: 'Bài đã đóng — mở lại bài trước rồi mới cho em làm lại.'   /* VA-GVPTSOI5-08-12 */
  };
  function rpc(ten, thamSo, dungToken) {
    var hen = 0;   /* VA-GVHSLO2: hẹn huỷ 20 giây — xoá khi xong; huỷ giữa lúc đọc thân cũng thành lỗi mạng tiếng Việt */
    if (!daCauHinh()) return Promise.reject(new Error('Góc giáo viên chưa được cấu hình máy chủ.'));
    return (dungToken === false ? Promise.resolve(null) : token()).then(function (tk) {
      if (dungToken !== false && !tk) { var e0 = new Error('Phiên đăng nhập đã hết — đăng nhập lại.'); e0.ma = 'CHUA_DANG_NHAP'; e0.hetPhien = true; throw e0; }   /* VA-GVL7: không gửi khoá anon thay phiên */
      var hoan = window.AbortController ? new AbortController() : null; hen = hoan ? setTimeout(function () { hoan.abort(); }, 20000) : 0;   /* ==VA-GVHSLO-10-12== mạng di động treo: 20 giây không trả lời thì báo lỗi mạng (bài vẫn giữ), không kẹt «Đang nộp…» */
      return fetch(CAU_HINH.URL + '/rest/v1/rpc/' + ten, {
        signal: hoan ? hoan.signal : undefined,
        method: 'POST',
        headers: { apikey: CAU_HINH.KEY, Authorization: 'Bearer ' + (tk || CAU_HINH.KEY), 'Content-Type': 'application/json' },
        body: JSON.stringify(thamSo || {})
      });
    }).then(function (r) {
      return r.text().then(function (s) {
        var j = null; try { j = s ? JSON.parse(s) : null; } catch (e) {}
        if (r.ok) return j;
        var m = (j && j.message) || ('Lỗi máy chủ ' + r.status);
        var e2 = new Error(LOI[m] || (j && j.hint) || m); e2.ma = m; e2.chiTiet = j && j.details; throw e2;
      });
    }).then(function (j) { clearTimeout(hen); return j; }, function (e0) { clearTimeout(hen);   /* VA-GVHSSOI3-10-12: một chỗ bắt lỗi duy nhất */
      if (e0 && (e0.hetPhien || e0.ban || e0.ma)) throw e0;
      var e3 = new Error(e0 && e0.name === 'AbortError' ? 'Mạng chậm quá — máy chủ chưa trả lời, thử lại nhé.' : 'Không kết nối được máy chủ — kiểm tra mạng rồi thử lại.'); e3.mang = true; throw e3; });
  }

  /* ── nội dung ── */
  var _noiDung = {};
  /* ==VA-GVPTBAN-09-12== thầy 09/12 «làm theo đề nghị» (giữ đúng phiên bản bài đã giao): pb = phien_ban của bài đã giao → nạp bản CỐ ĐỊNH
     /gvpt/v/<nguon>-<pb>.json (sinh_gvpt_noidung.py lưu mỗi phiên bản một tệp, không ghi đè); không có thì về bản hiện tại /gvpt/<nguon>.json. */
  function taiNoiDung(nguon, pb) {
    if (!/^(l\d{1,2}-u\d{1,2}|de-l\d{1,2}-(gk|ck)[12]|on-l\d{1,2}-(gk|ck)[12]-\d{1,2})$/.test(nguon))   /* ==VA-GVPTONTHI-20-12== on-…: đề ôn thi thầy soạn (bài luyện, lời giải ngay) */ return Promise.reject(new Error('Nguồn bài không hợp lệ'));
    var k = nguon + '|' + (pb || '');
    if (_noiDung[k]) return Promise.resolve(_noiDung[k]);
    var lay = function (u) { var h = window.AbortController ? new AbortController() : null, t = h ? setTimeout(function () { h.abort(); }, 20000) : 0;   /* VA-GVHSSOI3-10-12 */
      return fetch(u, { signal: h ? h.signal : undefined }).then(function (r) { clearTimeout(t); return r; }, function () { clearTimeout(t); throw new Error('Mạng chập — chưa tải được nội dung bài, thử lại nhé.'); }); };
    var hienTai = function () { return lay('/gvpt/' + nguon + '.json').then(function (r) { if (!r.ok) throw new Error('Không tải được nội dung bài'); return r.json(); }); };
    var p = (pb && /^[0-9a-f]{6,16}$/.test(pb))
      ? lay('/gvpt/v/' + nguon + '-' + pb + '.json').then(function (r) { return r.ok ? r.json() : hienTai(); }, hienTai)
          .then(function (j) { if (j && j.phien_ban === pb) return j;   /* ==VA-GVPHIENBAN-09-12== (ChatGPT lần 8 M3): bài đã giao phải hiện ĐÚNG bản lúc giao — không lặng lẽ dùng bản khác */
            throw new Error('Chưa tải được đúng bản nội dung lúc giao bài này (mạng chập hoặc bản cũ chưa có) — tải lại trang rồi thử lại.'); })
      : hienTai();
    return p.then(function (j) { _noiDung[k] = j; return j; });
  }
  function mucLuc() { return fetch('/gvpt/muc-luc.json').then(function (r) { if (!r.ok) throw new Error('Không tải được mục lục'); return r.json(); }); }

  /* Danh sách câu phẳng theo đúng thứ tự file, mỗi câu kèm ngữ cảnh (đoạn đọc / file nghe) */
  function phang(nd) {
    var ra = [], p = nd.phan || {};
    /* ==VA-GVPTHD-08-12== thầy 08/12 «hướng dẫn đến trước rồi câu hỏi theo sau»: kho ghi «câu — Chọn từ điền vào chỗ trống.»
       → tách phần hướng dẫn TIẾNG VIỆT ở đuôi ra c.hd để trang vẽ trước câu. Đuôi tiếng Anh («— I always walk.») là một phần câu: giữ nguyên.
       Chép nông, không sửa đối tượng trong bộ nhớ đệm _noiDung. */
    function tachHD(c) {
      var m = typeof c.cau === 'string' && c.cau.match(/^([\s\S]*\S)\s+—\s+([^—]+)$/);
      /* chỉ tách khi đuôi LÀ LỜI DẶN (chọn/điền/trả lời…) và không chứa chỗ trống — đuôi gợi ý «em bị ___» là một phần câu. Đo 08/12: tách 1.915/6.873 câu, giữ 56 */
      if (!m || /___/.test(m[2]) || !/^(chọn|điền|câu trả lời|câu nào|trả lời|sắp xếp|nối|tìm|gạch|từ nào|đáp án)/i.test(m[2].trim())) return c;
      var d = {}; for (var k in c) d[k] = c[k]; d.cau = m[1]; d.hd = m[2].trim(); return d;
    }
    /* ==VA-AAN-24-12== câu từ vựng: «an ___» hiện «a/an ___», mạo từ không chỉ ra đáp án (chép nông như tachHD, không sửa kho) */
    function aan(c, nhom) { var x = nhom === 'tv' && typeof c.cau === 'string' ? c.cau.replace(/(^|[\s("'“‘])([Aa])n? (?=_{2,})/g, '$1$2/$2n ') : c.cau; if (x === c.cau) return c; var d = {}; for (var k in c) d[k] = c[k]; d.cau = x; return d; }
    function them(c, nhom, ctx) { ra.push({ c: aan(tachHD(c), nhom), nhom: nhom, ctx: ctx || null }); }
    if (nd.ky) {               /* đề */
      (p.I || []).forEach(function (c) { them(c, 'I'); });
      (p.II || []).forEach(function (c) { them(c, 'II'); });
      (p.nghe || []).forEach(function (b) { b.cau.forEach(function (c) { them(c, 'nghe', { ten: b.ten, file: b.file }); }); });
      (p.doc || []).forEach(function (b) { b.cau.forEach(function (c) { them(c, 'doc', { ten: b.ten, doan: b.doan }); }); });
      (p.viet || []).forEach(function (c) { them(c, 'xep'); });
    } else {
      ['tv', 'pa', 'np', 'sx'].forEach(function (k) { (p[k] || []).forEach(function (c) { them(c, k); }); });   /* VA-GVPTON11-20-12: sx = sắp xếp hội thoại/thư/đoạn (đề ôn lớp 11) */
      if (p.doc) p.doc.cau.forEach(function (c) { them(c, 'doc', { ten: p.doc.ten, doan: p.doc.doan }); });
      if (p.doc2) p.doc2.cau.forEach(function (c) { them(c, 'doc2', { ten: p.doc2.ten, doan: p.doc2.doan }); });   /* VA-GVPTBAI2-09-12: bài đọc thứ hai */
      if (p.nghe) p.nghe.cau.forEach(function (c) { them(c, 'nghe', { ten: p.nghe.ten, file: p.nghe.file }); });
      if (p.nghe2) p.nghe2.cau.forEach(function (c) { them(c, 'nghe2', { ten: p.nghe2.ten, file: p.nghe2.file }); });   /* VA-GVPTBAI2-09-12: bài nghe thứ hai */
      (p.xep || []).forEach(function (c) { them(c, 'xep'); });
    }
    return ra;
  }
  var TEN_NHOM = { tv: 'Từ vựng', pa: 'Phát âm', np: 'Ngữ pháp', doc: 'Đọc hiểu', doc2: 'Đọc hiểu – bài 2', nghe: 'Nghe hiểu', nghe2: 'Nghe hiểu – bài 2', sx: 'Sắp xếp hội thoại – đoạn văn', xep: 'Sắp xếp câu',
                   I: 'Phát âm', II: 'Từ vựng – Ngữ pháp' };

  /* ── tiện ích ── */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* chữ câu hỏi trong kho có <b>/<i>/<br> — chỉ giữ đúng mấy thẻ ấy */
  function htmlAnToan(s) { return esc(s).replace(/&lt;(\/?)(b|i|u|br)\s*\/?&gt;/g, '<$1$2>'); }
  function gioVN(iso) {
    if (!iso) return '';
    try { return new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }); }
    catch (e) { return iso; }
  }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); crypto.getRandomValues(b); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }
  function luu(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function doc(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  /* tiếng nằm ở R2 (audio.thaycong.com, giống _redirects /audio/*) — gọi thẳng để chạy cả trên nhánh thử (không có _redirects) */
  function tieng(f) { return 'https://audio.thaycong.com/' + String(f || '').replace(/^\/?(audio\/)?/, ''); }
  function slugTu(w) { return 'us_' + String(w || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') + '.mp3'; }
  /* ==VA-TUDOCSAI-24-12== ma: mã câu «G6U7|tv15» → chữ viết giống đọc khác theo Unit (doc-rieng.js) */
  function docTu(w, ma) {
    var r = ma && window.__docTep ? window.__docTep(String(ma).split('|')[0], w) : null;
    var a = new Audio(tieng(r || slugTu(w))), roi = false;
    function hong() { if (roi) return; roi = true; try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
    a.onerror = hong; a.play().catch(hong);
  }

  window.GVPT = { CAU_HINH: CAU_HINH, daCauHinh: daCauHinh, nhanTuLink: nhanTuLink, docPhien: docPhien, guiLink: guiLink, xacNhanMa: xacNhanMa, dangXuat: dangXuat,
    rpc: rpc, taiNoiDung: taiNoiDung, mucLuc: mucLuc, phang: phang, TEN_NHOM: TEN_NHOM, esc: esc, htmlAnToan: htmlAnToan,
    gioVN: gioVN, uuid: uuid, luu: luu, doc: doc, tieng: tieng, docTu: docTu, LOI: LOI, conGiay: conGiay };
})();
