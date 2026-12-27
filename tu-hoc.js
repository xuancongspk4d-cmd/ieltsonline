/* tu-hoc.js — GÓI TỰ HỌC «Lấy lại căn bản» · mã của trang site/tu-hoc.html
 * ==VA-GOITUHOC-H4-27-11==   (H4 trang buổi tự học · H5 thẻ «Hôm nay» — file 6 trong
 *   `_Chung/GUI GEMINI SOI - Goi tu hoc lay lai can ban (27-11)/`)
 *
 * NỘI DUNG: /tu-hoc.json (sinh bởi `sinh_tu_hoc_json.py` — đừng sửa tay json).
 * MÁY CHỦ (SQL 450, đã chạy): gth_quyen_cua_toi · gth_nop · gth_tien_do (anon, theo mã xem).
 * CHẶNG 1 MIỄN PHÍ (VA-GOITUHOC-CHANG1MP-27-11, thầy 27/11 16:44 — SQL 454): mọi link tiến bộ hợp lệ học trọn Chặng 1 (gth00–gth20), không hạn.
 *   Trang KHÔNG gọi hàm thử cũ của SQL 450 nữa (hàm còn trên máy chủ nhưng đã tắt), không hiện ngày hạn / thẻ mời thử. Cổng học = duocHoc(bài):
 *   mã hợp lệ + bài Chặng 1 (laChang1, khớp _gth_chang1 của SQL 454) → mở; bài ngoài Chặng 1 → cần Q.duoc_lam (quyền theo nguồn).
 *   Máy chủ vẫn kiểm ở gth_nop: từ chối (het_quyen) thì GIỮ hàng đợi, báo «chưa lưu được» — lần mở trang sau gửi lại.
 *   ⚠ KHÔNG ghi `submissions`: 23 chỗ đọc bảng ấy bằng danh sách ĐEN → lượt gói sẽ lọt vào điểm lớp / học bổng.
 *     Mọi lượt đi qua gth_nop (bảng gth_luot riêng). Bài kiểm t_tuhoc_trang.js canh chiều ngược này.
 * VÀO: ?ma=<mã xem> (hoặc ?xem=) — không có thì mã đã lưu (tuhoc:ma) hoặc em đang chọn trong app (app.em).
 * TIẾNG: audio/tuhoc/<file> trên thaycong.com (_redirects → R2). Ở nhánh thử thu.thaycong-3he.pages.dev không có
 *   _redirects (dua-thu.js không chép) → gọi thẳng https://audio.thaycong.com/tuhoc/<file>.
 * KHÔNG tự phát tiếng (tu_phat:false) — chỉ phát khi người học bấm.
 * BÀI XẾP sau Gemini soi lần 8 (VA-GOITUHOC-SOI8-27-11): chạm chọn (đổi được) → nút «Tiếp theo» (không quay lại câu trước);
 *   nghe chậm 0.8x tính chung vào 2 lần nghe, cạnh nút ghi «Tối đa 2 lần nghe (gồm cả nghe chậm)».
 * HÀNG ĐỢI: mỗi phần nộp mang ma_luot riêng, nằm trong localStorage tới khi máy chủ nhận → mất mạng không mất bài,
 *   gửi lại không đẻ dòng trùng (máy chủ trả «trung»).
 * Viết ES5 (WebView Zalo / Android cũ): không =>, không `…`, không let/const.
 * BÀI XẾP CHẶNG + BUỔI 6–8 (VA-GOITUHOC-SOI7-27-11, file 8 sau Gemini soi lần 7): thẻ «🧭 Bắt đầu đúng chỗ» khi chưa học buổi nào;
 *   10 câu, không quay lại, không lời giải giữa bài; nộp gth_nop(gth00,'xep', p1+p2, 10, {p1,p2,c5,tl,goi_y,mo_toi}); buổi số < mo_toi =
 *   «đã qua nhờ bài xếp» (mở khoá được, KHÔNG tính «đã xong»); mo_toi chỉ tăng (làm lại không khoá lại). «Em cần bài dễ hơn» = gth00/'can_de'.
 * BÀI XẾP 2 TẦNG (VA-GOITUHOC-XEP2TANG-27-11, file 8b, thầy chốt 27/11 dựng trước Vòng 1): Tầng 1 = câu 1–10 (Buổi 1–4) · Tầng 2 = câu 11–20
 *   (Buổi 6–8); hết Tầng 1, chỉ khi t1 ≥ 7 VÀ đúng ≥ 1 câu Buổi 4 (cau_b4) mới có màn giữa «Làm tiếp» · «Dừng — bắt đầu từ Buổi 5».
 *   Câu gõ một từ (loai 'go', chamGo: bỏ hoa/thường · khoảng trắng · dấu câu, cắt bo_tien_to «nine »). Luật xếp xepNhanh(t1, t2, b4, dung).
 *   Nộp gth_nop(gth00,'xep', t1+t2, 10|20, {tang,t1,t2,b4,dung_lai,tl,goi_y,nhanh,mo_toi,…}).
 *   LÀM LẠI (xepLamLai): sau khi xong ≥ 2 buổi kể từ lượt xếp gần nhất HOẶC sau 3 ngày — đọc gth_tien_do (luc_moi của gth00/xep và của phần
 *   cuối mỗi buổi) + máy này; chưa đủ → nút mờ + dòng chờ, moXep() cũng chặn. Ngoại lệ TÀI KHOẢN THỬ CỦA THẦY (laTkThu): hồ sơ lớp thử
 *   PA-88888 hoặc bé thử «Thử FB 1/2» lớp FB-99999 — lớp + tên đọc qua hàm SẴN CÓ tien_bo_cua_con(p_ma) (máy chủ, theo mã xem bí mật),
 *   chỉ hỏi khi nút đang khoá; không cờ URL, không nhớ máy.
 * NHIỀU LƯỢT ÔN (VA-GOITUHOC-B9DUNG-28-11, Buổi 9–12 sau Gemini soi lần 10): lượt ôn = J.luot_on + J.luot_on_them (gth05 · gth10 …),
 *   nhận bằng laOn(b) — không so cứng một mã. Nhãn «Bài ôn tuần N» theo b.tuan, tên bước nói theo b.tu_gioi_thieu.ten, đoạn mẫu b.tu_gioi_thieu.mau
 *   (thiếu thì bài đọc như tuần 1). Lượt ôn tuần 2 khoá sau Buổi 9 như mọi buổi (DS xếp theo số). Học cách nói: dòng «Bấm xem lại Buổi N»
 *   kèm nút mở Buổi N ở bước Học cách nói (chỉ khi buổi ấy đã mở).
 * TẦNG 0 «NỀN» + NHẮC VIẾT (VA-GOITUHOC-SOI11-28-11, Gemini soi lần 11 + thầy chốt 28/11): bài xếp mở đầu bằng 6 câu CHỌN J.bai_xep.nen.cau
 *   (3 hình thức viết · 3 từ loại) trong cùng mạch S.ds — không tính t1/t2, không đổi buổi gợi ý; chỉ đặt cờ nhắc (tuhoc:xep.nhac / chi_tiet.nhac):
 *   hình thức → dòng nhắc chung ở bước tự nói từ Buổi 6 · từ loại → ô «Từ loại» ở Học cách nói. t1 ≤ 3 → thẻ #thNhapMon «Lớp Nhập môn».
 *   Dòng «Nhắc viết» riêng của Buổi 1–5 (json nhac_viet) hiện cho MỌI em, ngay trên ô gõ thử.
 * KHOÁ THỨ TỰ (VA-GOITUHOC-B58-27-11, thầy 27/11): buổi N+1 mở khi buổi N đã xong (máy chủ gth_tien_do có phần cuối
 *   tu_kiem/ngon_ngu, HOẶC máy này đã bấm Xong — phần nộp có thể còn trong hàng đợi); lượt ôn mở sau Buổi 4;
 *   buổi đã xong luôn học lại được; buổi khoá hiện 🔒 «Xong Buổi N để mở». Hàm moKhoa() — mọi cửa mở buổi đi qua nó.
 * BÀI CUỐI CHẶNG (VA-GOITUHOC-B13DUNG-28-11, Buổi 13–20 sau Gemini soi lần 12): J.cuoi_chang (gth20, loai 'cuoi_chang') đi chung đường lượt ôn
 *   (LO/laOn: một màn nộp một lần + bước tự nói) và laCC(b) cho phần riêng: hướng dẫn đầu bài · Phần 4 «Tạo câu» (tao_cau: sắp xếp · điền ·
 *   chọn câu sai) chấm khi Nộp — câu điền / sắp xếp ghi trả lời ngay khi đủ (capTest), có «Chưa biết» · đoạn nghe 2 (nghe_chon) tối đa
 *   nghe_toi_da lần trước khi nộp · kết quả Nghe/Đọc/Dùng ngôn ngữ/Tạo câu + gợi ý ≤ 2 buổi, không % · bước 2 đọc san_pham: ô tự kiểm +
 *   «Tiêu chí» hiện SAU khi làm, KHÔNG đoạn mẫu (doan_mau:false — không lấy bài đọc làm mẫu) · xong → «Xong Chặng 1» (màn xong + Hôm nay).
 */
(function () {
  'use strict';
  var W = window, D = document;
  if (W.__tuHoc) return;

  var SB = 'https://cshembjlifvknhsmucdz.supabase.co';
  var K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var NGAY = 864e5, KHOANG = [1, 3, 7, 14];          /* lịch ôn giãn cách 1 · 3 · 7 · 14 ngày (file 1 mục 5) */
  var PHAN_CHAM = ['on', 'hieu_y', 'luyen', 'ngu_canh', 'nghe', 'doc', 'ngon_ngu', 'tao_cau'];   /* + tao_cau: VA-GOITUHOC-B13DUNG-28-11 */   /* phần có chấm (tu_kiem / on_nhanh không vào % lần đầu) */

  var MA = '', M10 = '', J = null, J0 = null, Q = null, TD = null, DS = [], TT = {}, S = null, ROOT = null;
  var LO = {};   /* VA-GOITUHOC-B9DUNG-28-11: mã → lượt ôn */
  /* ==VA-TENXEP-28-11== tên em thấy của bài xếp (gth00) — đổi tên CHỈ sửa hai hằng số này (tiêu đề màn = tu-hoc.json bai_xep.tieu_de,
     sinh từ TEN_XEP của sinh_tu_hoc_json.py). Thầy 28/11: «Kiểm tra chọn bài … hoặc gợi ý cách dùng từ dễ hiểu hơn» → «Tìm buổi học phù hợp». */
  var TEN_XEP = 'Tìm buổi học phù hợp', TEN_XEP_BAI = 'bài tìm buổi học';
  var CN = null, CN_TAI = false, BAO = '', HET = false, AU = null, dangGui = false, henGui = null, loiGui = false;   /* VA-SOITVTUHOC-GEM1-28-11: loiGui = một lần gửi đã hỏng (mất mạng / qua_nhieu) — chỉ khi ấy mới báo «chưa gửi được» */

  /* ── lưu máy: localStorage hỏng (chế độ ẩn danh / WebView chặn) thì giữ trong bộ nhớ — trang vẫn chạy ── */
  var MEM = {};
  function ls(k, v) {
    try {
      if (v === undefined) { var x = W.localStorage.getItem(k); return x == null ? (k in MEM ? MEM[k] : null) : x; }
      if (v === null) { delete MEM[k]; W.localStorage.removeItem(k); } else { MEM[k] = v; W.localStorage.setItem(k, v); }
    } catch (e) {
      if (v === undefined) return k in MEM ? MEM[k] : null;
      if (v === null) delete MEM[k]; else MEM[k] = v;
    }
    return null;
  }
  function lsJ(k, mac) { var s = ls(k); if (!s) return mac; try { var v = JSON.parse(s); return v == null ? mac : v; } catch (e) { return mac; } }
  /* ==VA-THNOI-25-12== «-s» «-teen»: dấu gạch không ngắt dòng, kẻo «-» ở dòng trên, «s» ở dòng dưới */
  function esc(s) { return String(s == null ? '' : s).replace(/(^|[\s(+«"])-(?=(?:s|es|ing|teen|ty)(?![A-Za-z]))/g, '$1\u2011').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rpc(ten, body) {
    return W.fetch(SB + '/rest/v1/rpc/' + ten, {
      method: 'POST',
      headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { var e = new Error('HTTP ' + r.status + ' ' + String(t).slice(0, 120)); e.http = r.status; throw e; });
      return r.json();
    }).then(function (j) { return Array.isArray(j) && j.length === 1 && j[0] && typeof j[0] === 'object' && !('bai' in j[0]) ? j[0] : j; });
  }
  function hopMa(m) { return /^[A-Za-z0-9_-]{16,40}$/.test(String(m || '')); }
  function layMa() {
    var q = null; try { q = new URLSearchParams(W.location.search); } catch (e) {}
    var m = q ? String(q.get('ma') || q.get('xem') || '').trim() : '';
    if (!hopMa(m)) m = String(ls('tuhoc:ma') || '').trim();
    if (!hopMa(m)) { var e2 = lsJ('app.em', null); m = e2 && e2.ma ? String(e2.ma).trim() : ''; }
    return hopMa(m) ? m : '';
  }

  /* ── xưng hô (Học sinh → «em» · Người lớn → «bạn») + nhánh ngữ cảnh: lưu máy theo hồ sơ, không suy tuổi ── */
  function xung() { var v = ls('tuhoc:xung:' + M10); return v === 'hs' || v === 'nl' ? v : ''; }
  /* VA-GOITUHOC-QUYET2-27-11 · QĐ 9: học sinh là nhóm chính → chưa chọn thì coi là Học sinh (xung() vẫn trả '' để ghi lượt cho thật) */
  function xungD() { return xung() || 'hs'; }
  function X() { return xungD() === 'hs' ? 'em' : 'bạn'; }
  function XH() { return xungD() === 'hs' ? 'Em' : 'Bạn'; }
  /* VA-GOITUHOC-SUA3-27-11 · đề trong tu-hoc.json đánh dấu đại từ chỉ NGƯỜI HỌC: {ban}/{Ban} → em/bạn · {toi}/{Toi} (người học tự nói) → em/tôi.
     «bạn» trần trong json = người khác hoặc nghĩa của you → giữ. Thay lại mỗi lần nạp json và mỗi lần đổi xưng hô (napJ). */
  function thayXung(s) {
    var hs = xungD() === 'hs', m = { ban: hs ? 'em' : 'bạn', Ban: hs ? 'Em' : 'Bạn', toi: hs ? 'em' : 'tôi', Toi: hs ? 'Em' : 'Tôi' };
    return String(s).replace(/\{(ban|Ban|toi|Toi)\}/g, function (_, k) { return m[k]; });
  }
  function apXung(o) {
    if (typeof o === 'string') return o.indexOf('{') >= 0 ? thayXung(o) : o;
    if (Object.prototype.toString.call(o) === '[object Array]') return o.map(apXung);
    if (o && typeof o === 'object') { var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = apXung(o[k]); return r; }
    return o;
  }
  function napJ() {
    J = apXung(J0);
    var los = (J.luot_on ? [J.luot_on] : []).concat(J.luot_on_them || [], J.cuoi_chang ? [J.cuoi_chang] : []);   /* VA-GOITUHOC-B9DUNG-28-11 · + bài cuối chặng VA-GOITUHOC-B13DUNG-28-11 */
    LO = {}; los.forEach(function (x) { if (x && x.ma) LO[x.ma] = x; });
    DS = (J.buoi || []).concat(los).sort(function (a, b) { return a.so - b.so; });   /* Buổi 1–4 · ôn 5 · Buổi 6–9 · ôn 10 · Buổi 11–12 */
  }
  function laOn(b) { return !!(b && LO[b.ma]); }
  function laCC(b) { return !!(b && b.loai === 'cuoi_chang' && LO[b.ma]); }   /* VA-GOITUHOC-B13DUNG-28-11: bài cuối chặng (gth20) */
  function dsTest(b) { return [].concat(b.nghe || [], b.doc || [], b.ngon_ngu || [], laCC(b) ? (b.tao_cau || []) : []); }
  function nhanh() { var v = ls('tuhoc:nhanh:' + M10); return v === 'hoc_tap' || v === 'doi_song' ? v : ''; }
  function luuTT() { ls('tuhoc:tt:' + M10, JSON.stringify(TT)); }
  function hang() { var h = lsJ('tuhoc:hang:' + M10, []); return Array.isArray(h) ? h : []; }
  function luuHang(h) { ls('tuhoc:hang:' + M10, h.length ? JSON.stringify(h) : null); }

  /* ── tiếng ── */
  function urlTieng(f) {
    var h = String((W.location && W.location.hostname) || '');
    var thu = (J && J.thu_muc_tieng) || 'tuhoc/';
    return (h === 'thaycong.com' || h === 'www.thaycong.com' ? '/audio/' : 'https://audio.thaycong.com/') + thu + f;
  }
  function taoAudio(f) {
    if (typeof W.Audio !== 'function') return null;
    try {
      var a = new W.Audio(urlTieng(f));
      var toc = S && S.ht && S.ht.cham ? 0.8 : 1;
      a.playbackRate = toc; try { a.defaultPlaybackRate = toc; } catch (e) {}
      return a;
    } catch (e) { return null; }
  }
  function dungTieng() {
    if (AU) { try { AU.onended = null; AU.onerror = null; AU.pause(); } catch (e) {} }
    AU = null;
    if (S && S.ht && S.ht.dang) { S.ht.dang = false; S.ht.ng = 0; S.ht.i = -1; }
  }
  function nghe1(f) {
    var cuDang = S && S.ht && S.ht.dang;
    dungTieng(); if (cuDang) veHT();
    var a = taoAudio(f); if (!a) return;
    AU = a;
    try { var p = a.play(); if (p && p['catch']) p['catch'](function () {}); } catch (e) {}
  }
  /* hội thoại: phát LẦN LƯỢT từng câu (file gthNN-ht-<n>.mp3) → nhãn Người 1/2 sáng đúng lượt, không cần mốc thời gian */
  function phatHT() {
    var st = S.ht, ht = S.htData;
    if (st.dang) { dungTieng(); veHT(); return; }
    if (S.htToiDa && st.lan >= S.htToiDa && !S.nopTest) return;
    dungTieng();
    st.dang = true; st.lan++; st.i = -1;
    var phien = {};
    st.phien = phien;
    function tiep() {
      if (!st.dang || st.phien !== phien) return;
      st.i++;
      if (st.i >= ht.luot.length) { st.dang = false; st.ng = 0; st.i = -1; AU = null; veHT(); return; }
      var l = ht.luot[st.i]; st.ng = l.nguoi; veHT();
      var a = taoAudio(l.file);
      if (!a) { setTimeout(tiep, 1200); return; }
      AU = a;
      var qua = false;
      function sang() { if (qua || AU !== a) return; qua = true; tiep(); }
      function hong() { if (qua || AU !== a) return; S.loiTieng = true; qua = true; setTimeout(tiep, 500); }
      a.onended = sang; a.onerror = hong;
      try { var p = a.play(); if (p && p['catch']) p['catch'](hong); } catch (e) { hong(); }
    }
    tiep();
  }
  function doiToc() {
    var st = S.ht; st.cham = !st.cham;
    if (AU) { try { AU.playbackRate = st.cham ? 0.8 : 1; } catch (e) {} }
    veHT();
  }

  /* ── chấm ── */
  function chuan(s, q) {
    s = String(s == null ? '' : s).replace(/[‘’ʼ`´]/g, "'").replace(/\s+/g, ' ').trim();
    var ch = (q && q.chuan_hoa) || ['khong_phan_biet_hoa_thuong'];
    if (ch.indexOf('khong_phan_biet_hoa_thuong') >= 0) s = s.toLowerCase();
    return s;
  }
  function cham(q, tl) {
    if (!q) return false;
    if (q.loai === 'chon' || q.loai === 'nghe_chon') return tl === q.khoa;
    if (q.loai === 'go') return chamGo(q, tl);
    if (q.loai === 'dien') {
      var t = chuan(tl, q); if (!t) return false;
      var g = chuanGo(tl);   /* ==VA-THLAISAI-24-12== ③ chạm dấu cách hai lần thì điện thoại tự thêm dấu chấm («name. »); em gõ lại cả câu đúng cũng là đúng */
      return [q.khoa].concat(q.bien_the || []).some(function (x) { return chuan(x, q) === t || (g && chuanGo(x) === g); }) || !!(g && q.cau_day_du && chuanGo(q.cau_day_du) === g);
    }
    if (q.loai === 'sap_xep') {
      var t2 = chuan((Array.isArray(tl) ? tl : []).join(' '), q); if (!t2) return false;
      return [(q.khoa_thu_tu || []).join(' ')].concat(q.bien_the || []).some(function (x) { return chuan(x, q) === t2; });
    }
    return false;
  }
  /* VA-GOITUHOC-XEP2TANG-27-11 · câu gõ bài xếp: bỏ hoa/thường, khoảng trắng thừa, dấu câu; cắt tiền tố lỡ gõ («nine bags» → bags) */
  function chuanGo(s) {
    return String(s == null ? '' : s).replace(/[‘’ʼ`´]/g, "'").toLowerCase().replace(/[.,!?;:"“”«»()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function chamGo(q, tl) {
    var t = chuanGo(tl); if (!t || !q) return false;
    (q.bo_tien_to || []).forEach(function (p) { var x = chuanGo(p) + ' '; if (t.indexOf(x) === 0) t = t.slice(x.length).trim(); });
    return [q.khoa].concat(q.chap_nhan || []).some(function (k) { return chuanGo(k) === t; });
  }
  function coCham(q) { return q && q.loai !== 'tu_nho' && q.cham !== false; }

  /* ── dữ liệu máy chủ ── */
  function phanMay(bai, phan) {
    var a = (TD && TD.phan) || [];
    for (var i = 0; i < a.length; i++) if (a[i] && a[i].bai === bai && a[i].phan === phan) return a[i];
    return null;
  }
  function phanXong(b) { return laOn(b) ? 'ngon_ngu' : 'tu_kiem'; }
  function daXong(bai) {
    var t = TT[bai]; if (t && t.xong) return true;
    var b = timBuoi(bai); return !!(b && phanMay(bai, phanXong(b)));
  }
  function phanTramDau(bai) {
    var d = 0, t = 0;
    PHAN_CHAM.forEach(function (p) {
      var x = phanMay(bai, p);
      if (x && +x.tong_dau) { d += +x.dung_dau || 0; t += +x.tong_dau; return; }
      var l = TT[bai] && TT[bai].dau && TT[bai].dau[p];
      if (l && +l.tong) { d += +l.dung || 0; t += +l.tong; }
    });
    return t ? Math.round(100 * d / t) : null;
  }
  function timBuoi(bai) { for (var i = 0; i < DS.length; i++) if (DS[i].ma === bai) return DS[i]; return null; }
  /* khoá thứ tự: buổi đầu luôn mở · buổi đã xong luôn học lại được · còn lại mở khi buổi NGAY TRƯỚC đã xong */
  function buoiTruoc(b) { var i = DS.indexOf(b); return i > 0 ? DS[i - 1] : null; }
  function moKhoa(b) {
    if (!b) return false;
    var tr = buoiTruoc(b);
    return !tr || daXongMo(b.ma) || daXongMo(tr.ma);
  }
  /* ── BÀI XẾP CHẶNG (VA-GOITUHOC-SOI7-27-11) — mo_toi = số buổi gợi ý lớn nhất từng có (máy chủ hoặc máy này) ── */
  function xepMay() { var o = lsJ('tuhoc:xep:' + M10, null); return o && typeof o === 'object' ? o : {}; }
  function luuXep(o) { ls('tuhoc:xep:' + M10, JSON.stringify(o)); }
  function moToi() {
    var p = phanMay('gth00', 'xep'), b = p && p.chi_tiet_moi ? (+p.chi_tiet_moi.mo_toi || 0) : 0;
    return Math.max(+xepMay().mo_toi || 0, b);
  }
  function coXep() { return !!(xepMay().luc || phanMay('gth00', 'xep')); }
  function coNhac(k) {   /* VA-GOITUHOC-SOI11-28-11: cờ từ Tầng 0 — máy này trước (lượt mới nhất), không có thì máy chủ */
    var m = xepMay(); if (m.nhac && typeof m.nhac === 'object') return !!m.nhac[k];
    var p = phanMay('gth00', 'xep'), c = p && p.chi_tiet_moi && p.chi_tiet_moi.nhac;
    return !!(c && c[k]);
  }
  function quaXep(bai) { var b = timBuoi(bai); return !!(b && b.so < moToi() && !daXong(bai)); }
  function daXongMo(bai) { return daXong(bai) || quaXep(bai); }
  function daBatDau() {
    return DS.some(function (b) {
      var t = TT[b.ma];
      return !!(t && (t.xong || t.dang)) || ((TD && TD.phan) || []).some(function (p) { return p && p.bai === b.ma; });
    });
  }
  function xepNhanh(t1, t2, b4, dung) {   /* VA-GOITUHOC-XEP2TANG-27-11 · file 8b mục 3 — t2 = null khi không làm Tầng 2 · dung = bấm «Dừng» */
    if (t1 <= 3) return 'b1_kho';
    if (t1 <= 6) return 'b1';
    if (!b4) return 'b5_b4';
    if (dung || t2 == null || t2 <= 4) return 'b5';
    if (t2 <= 6) return 'b6';
    return 'b6_ca8';
  }
  function moTang2(t1, b4) { return t1 >= 7 && b4 >= 1; }   /* hết Tầng 1: chỉ người chắc Buổi 1–4 (và đúng ≥ 1 câu Buổi 4) mới làm Tầng 2 */
  /* làm lại bài xếp: xong ≥ 2 buổi SAU lượt xếp gần nhất, hoặc ≥ 3 ngày; tài khoản thử của thầy làm lại ngay (file 8b mục 3) */
  function xepLuc() {
    var p = phanMay('gth00', 'xep'), a = p ? (Date.parse(p.luc_moi) || 0) : 0;
    return Math.max(a, +xepMay().luc || 0);
  }
  function buoiXongSau(t) {
    var n = 0;
    DS.forEach(function (b) {
      var p = phanMay(b.ma, phanXong(b)), l = p ? (Date.parse(p.luc_moi) || 0) : 0, x = TT[b.ma];
      if (x && +x.xong > l) l = +x.xong;
      if (l > t) n++;
    });
    return n;
  }
  var TKTHU = null, TKTHU_TAI = false;   /* null = chưa biết · chỉ trong bộ nhớ (không lưu máy — ai cũng sửa được localStorage) */
  function laTkThu(lop, ten) {
    lop = String(lop || '').trim().toUpperCase(); ten = String(ten || '').trim();
    if (ten.normalize) ten = ten.normalize('NFC');
    return lop === 'PA-88888' || (lop === 'FB-99999' && /^Thử FB [12]$/.test(ten));
  }
  function hoiTkThu() {   /* hàm sẵn có của trang tiến bộ — trả lop (class_id) + ten của chính hồ sơ mang mã xem này */
    if (TKTHU !== null || TKTHU_TAI || !MA) return;
    TKTHU_TAI = true;
    rpc('tien_bo_cua_con', { p_ma: MA }).then(function (j) {
      TKTHU = laTkThu(j && j.lop, j && j.ten); TKTHU_TAI = false;
      if (TKTHU && !S) veNha();
    }, function () { TKTHU_TAI = false; });
  }
  function xepLamLai() {
    if (!coXep()) return { duoc: true, ly_do: 'chua' };
    var L = (J && J.bai_xep && J.bai_xep.lam_lai) || {}, t = xepLuc();
    if (Date.now() - t >= (+L.so_ngay || 3) * NGAY) return { duoc: true, ly_do: 'du' };
    if (buoiXongSau(t) >= (+L.so_buoi || 2)) return { duoc: true, ly_do: 'du' };
    if (TKTHU) return { duoc: true, ly_do: 'tk' };
    return { duoc: false, ly_do: 'cho' };
  }
  function daBaoDe() { return !!ls('tuhoc:canDe:' + M10) || !!phanMay('gth00', 'can_de'); }
  function nutDe(tu) {
    if (daBaoDe()) return '<p class="mo" id="thDeBao">✅ Đã gửi lời nhắn cho thầy. Trong lúc chờ, ' + X() + ' có thể thử Buổi 1 và nghe lại khi cần.</p>'   /* VA-SOITVTUHOC-AP1-28-11 */;
    return '<button class="nut phu" data-act="can-de" data-tu="' + esc(tu) + '">' + esc((J && J.bai_xep && J.bai_xep.nut_de) || thayXung('{Toi} cần bài dễ hơn')) + '</button>';
  }
  function buoiTiep() {
    /* VA-GOITUHOC-SUA2-27-11: buổi «đang dở» mà bài xếp đã vượt qua (vd Buổi 1 mở dở rồi mới làm bài xếp) không giữ thẻ Hôm nay */
    for (var i = 0; i < DS.length; i++) { var t = TT[DS[i].ma]; if (t && t.dang && +t.buoc > 0 && !daXong(DS[i].ma) && !quaXep(DS[i].ma) && moKhoa(DS[i])) return DS[i]; }   /* VA-GOITUHOC-B9DUNG-28-11: daXong (cả máy chủ), không chỉ t.xong */
    for (var j = 0; j < DS.length; j++) if (!daXongMo(DS[j].ma)) return moKhoa(DS[j]) ? DS[j] : null;
    return null;
  }

  /* ── H5 · ôn đến hạn: buổi đã luyện, tới mốc 1·3·7·14 ngày → 2 câu/buổi (câu sai lần gần nhất trước), tối đa 3 ── */
  function chonOn(bay) {
    bay = bay || Date.now();
    var ra = [];
    (J.buoi || []).forEach(function (b) {
      var lp = phanMay(b.ma, 'luyen'), on = phanMay(b.ma, 'on_nhanh'), t = TT[b.ma] || {};
      var cuoi = 0, n = 0;
      if (lp) { cuoi = Date.parse(lp.luc_moi) || 0; n = +lp.so_luot || 1; }
      else if (t.luyenLuc) { cuoi = +t.luyenLuc; n = 1; }
      else return;
      if (on) { cuoi = Math.max(cuoi, Date.parse(on.luc_moi) || 0); n += +on.so_luot || 0; }
      if (t.onLuc && +t.onLuc > cuoi) { cuoi = +t.onLuc; n = Math.max(n, (+t.onLan || 0) + 1); }
      var kc = KHOANG[Math.min(Math.max(n, 1), KHOANG.length) - 1];
      if (bay - cuoi < kc * NGAY) return;
      var sai = {};
      var ct = (lp && lp.chi_tiet_moi && lp.chi_tiet_moi.cau) || [];
      ct.forEach(function (c) { if (c && c.dung === false) sai[c.ma] = 1; });
      ((on && on.chi_tiet_moi && on.chi_tiet_moi.cau) || []).forEach(function (c) { if (!c) return; if (c.dung === false) sai[c.ma] = 1; else delete sai[c.ma]; });   /* ==VA-THLAISAI-24-12== ② lần ôn trước đã đúng thì nhường câu khác */
      var cs = (b.luyen && b.luyen.cau || []).filter(function (q) { return q.loai === 'chon' || q.loai === 'dien' || q.loai === 'nghe_chon'; });
      var conL = cs.filter(function (q) { return !sai[q.ma]; }), lui = conL.length ? ((Math.max(n, 1) - 1) * 2) % conL.length : 0;   /* VA-THLAISAI ②: mỗi lần ôn đi tiếp hai câu, không hỏi đúng hai câu đầu buổi mãi */
      cs = cs.filter(function (q) { return sai[q.ma]; }).concat(conL.slice(lui), conL.slice(0, lui));
      ra.push({ bai: b.ma, han: cuoi + kc * NGAY, cau: cs.slice(0, 2) });
    });
    ra.sort(function (a, b) { return a.han - b.han; });
    var out = [];
    ra.forEach(function (r) { r.cau.forEach(function (q) { if (out.length < 3) out.push({ bai: r.bai, q: q }); }); });
    return out;
  }

  /* ── nộp: hàng đợi trên máy + gth_nop ── */
  function maLuot() {
    var r = '';
    try { if (W.crypto && W.crypto.getRandomValues) { var a = new Uint8Array(8); W.crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) r += ('0' + a[i].toString(16)).slice(-2); } } catch (e) {}
    if (!r) r = (Math.random().toString(36) + '0000000000').slice(2, 12);
    return 'th-' + Date.now().toString(36) + '-' + r;
  }
  function nop(bai, phan, dung, tong, ct) {
    if (!(tong >= 1)) return false;   /* VA-GOITUHOC-CHANG1MP-27-11: máy chủ từ chối thì vẫn GIỮ trên máy */
    var h = hang();
    h.push({ p_ma: MA, p_bai: bai, p_phan: phan, p_dung: dung, p_tong: tong, p_chi_tiet: ct || {}, p_ma_luot: maLuot() });
    luuHang(h); veHang(); guiHang();
    return true;
  }
  function henLai() { loiGui = true; veHang(); if (henGui) return; henGui = setTimeout(function () { henGui = null; guiHang(); }, 20000); }
  function guiHang() {
    if (dangGui || HET) return;   /* HET: máy chủ vừa từ chối — chờ lần mở trang sau (VA-GOITUHOC-CHANG1MP-27-11) */
    var h = hang(); if (!h.length) { veHang(); return; }
    dangGui = true;
    var it = h[0];
    rpc('gth_nop', it).then(function (j) {
      dangGui = false;
      var con = hang().filter(function (x) { return x.p_ma_luot !== it.p_ma_luot; });
      if (j && j.ok) { luuHang(con); if (!con.length) loiGui = false; veHang(); guiHang(); return; }
      var loi = j && j.loi;
      if (loi === 'het_quyen') { HET = true; veHang(); veHet(); return; }   /* VA-GOITUHOC-CHANG1MP-27-11: GIỮ hàng đợi (SQL 454 chưa chạy / bài ngoài Chặng 1) */
      if (loi === 'qua_nhieu') { veHang(); henLai(); return; }
      luuHang(con); veHang(); guiHang();      /* ma_sai / du_lieu_sai: gửi lại cũng không bao giờ được → bỏ */
    }, function () { dangGui = false; veHang(); henLai(); });   /* mất mạng / máy chủ lỗi: GIỮ, gửi lại sau */
  }
  function chuHang() {
    var n = loiGui ? hang().length : 0;   /* VA-SOITVTUHOC-GEM1-28-11: đang gửi lần đầu thì im */
    return n ? '⏳ Còn ' + n + ' phần bài làm chưa gửi được. Bài vẫn được lưu trên máy này và sẽ tự gửi khi có mạng.' : '';   /* VA-SOITVTUHOC-AP1-28-11 */
  }
  function veHang() { var e = D.getElementById('thHang'); if (e) e.textContent = chuHang(); }
  function veHet() {
    var e = D.getElementById('thHet');
    if (e) e.innerHTML = HET ? '<div class="the canh">⚠️ <b>Chưa gửi được</b> kết quả lên hệ thống. Bài vẫn được lưu trên máy này; lần sau mở trang, máy sẽ thử gửi lại. '
      + '<a href="/tien-bo.html?ma=' + encodeURIComponent(MA) + '">Xem tiến độ</a></div>' : '';
  }

  /* ════════════════════ VẼ ════════════════════ */
  function ngayVN(iso) { var t = Date.parse(iso); if (!t) return ''; var d = new Date(t + 7 * 36e5); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  function gioVN(iso) { var t = Date.parse(iso); if (!t) return ''; var d = new Date(t + 7 * 36e5); return ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2); }
  function thuVN(iso) { var t = Date.parse(iso); if (!t) return ''; var d = new Date(t + 7 * 36e5); return ['Chủ Nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'][d.getUTCDay()]; }
  function nhanCN(b) {
    if (b.loai === 'ielts') return 'Nói IELTS' + (b.ten ? ' · ' + esc(b.ten) : '');
    if (b.loai === 'phat_am') return 'Phát âm' + (b.ten || b.bai ? ' · ' + esc(b.ten || b.bai) : '');
    if (b.loai === 'ngu_phap') return 'Ngữ pháp' + (b.ten ? ' · ' + esc(b.ten) : '');
    return '';
  }
  function cauCN() {
    var b = CN;
    if (!b || !b.co_buoi || !Date.parse(b.luc)) return '';
    var nd = ngayVN(b.luc);
    var dk = ' <a href="/diem-danh.html?xem=' + encodeURIComponent(MA) + '">Đăng ký ở trang Điểm danh →</a>';
    if (b.rieng_tq) {   /* VA-GOITUHOC-SUA2-27-11: nói thẳng tuần này có gì cho em — không «tuần sau thầy hẹn» */
      if (Q && Q.lop_tra_phi) return '📅 Chủ Nhật ' + nd + ' là buổi riêng lớp Tổng Quát — hẹn em ở lớp.';
      if (Q && Q.lop_fb) return '📅 Chủ Nhật ' + nd + ' lúc ' + gioVN(b.luc) + ' là buổi riêng. Gói Facebook của em được tham gia buổi này — cần đăng ký trước.' + dk;   /* VA-SOITVTUHOC-AP1-28-11 */
      var sau = ngayVN(new Date(Date.parse(b.luc) + 7 * NGAY).toISOString());
      return '📅 Chủ Nhật ' + nd + ' chỉ có buổi dành riêng cho lớp Tổng Quát, tuần này không có buổi chung. Buổi chung tiếp theo dự kiến vào Chủ Nhật ' + sau + '. Đăng ký tại trang Điểm danh.';
    }
    /* VA-GOITUHOC-QUYET2-27-11 · QĐ 10: gói tự học KHÔNG kèm ưu tiên Chủ Nhật — chỉ báo buổi chung kế tiếp, đăng ký như mọi bạn */
    var nhu = !(Q && Q.lop_tra_phi);
    var s = '📅 Buổi chung kế tiếp: Chủ Nhật ' + nd + ' lúc ' + gioVN(b.luc) + (nhanCN(b) ? ' · ' + nhanCN(b) : '') + '.';
    if (b.mo_tat_ca && Date.parse(b.mo_tat_ca) > Date.now()) s += ' Em có thể đăng ký từ ' + gioVN(b.mo_tat_ca) + ' ' + thuVN(b.mo_tat_ca) + ' (' + ngayVN(b.mo_tat_ca) + ')' + (nhu ? ', nếu buổi học còn chỗ.' : '.');   /* VA-SOITVTUHOC-AP1-28-11: không so «như mọi bạn» — vẫn không hứa ưu tiên (QĐ 10) */
    else if (nhu) s += ' Em có thể đăng ký nếu buổi học còn chỗ.';
    return s + dk;
  }
  function taiCN() {
    if (CN_TAI || xungD() !== 'hs') return;
    CN_TAI = true;
    rpc('dd_buoi_toi', {}).then(function (b) { CN = Array.isArray(b) ? b[0] : b; var e = D.getElementById('thCN'); if (e) e.innerHTML = cauCN(); }, function () {});
  }

  function theQuyen() {   /* VA-GOITUHOC-CHANG1MP-27-11: không ngày hạn — một thẻ cho mọi link */
    return '<div class="the ok" id="thChang1">🎁 <b>Miễn phí cả ' + DS.length + ' buổi</b>: ' + XH() + ' học lúc nào cũng được, không giới hạn thời gian.</div>';   /* VA-TUHOC2528-25-12 */
  }
  /* Chặng 1 = gth00–gth20 — CÙNG ranh với _gth_chang1 (SQL 454). Bài ngoài Chặng 1 cần quyền theo nguồn (Q.duoc_lam). */
  /* ==VA-GOITUHOC-C2B13-18-12== thầy 18/12 chốt Chặng 2 bài 1–3 (gth21–23) MIỄN PHÍ như Chặng 1 — CÙNG ranh với _gth_chang1 (SQL nới tới 23) */
  function laChang1(ma) { var m = /^gth(\d{2})$/.exec(String(ma || '')); return !!m && +m[1] <= 29; }   /* ==VA-GOITUHOC-C2B4-19-12== + gth24 (SQL 524) · ==VA-TUHOC2528-25-12== + gth25–29 (cùng số với SQL mới nhất nới _gth_chang1) */
  function duocHoc(ma) { if (!Q || Q.loi || Q.__hong) return false; return laChang1(ma) || !!Q.duoc_lam; }
  function theHomNay() {
    var h = ['<div class="the hom" id="thHomNay"><h2>☀️ Hôm nay</h2>'];
    var b = buoiTiep(), t = b && TT[b.ma];
    if (b) {
      var dang = t && t.dang && +t.buoc > 0 && !t.xong;
      h.push('<button class="nut to" data-act="mo" data-b="' + b.ma + '">' + (dang ? '▶ Học tiếp' : '▶ Bắt đầu') + ': Buổi ' + b.so + ' · ' + esc(b.tieu_de) + '</button>');
      if (b.phut) h.push('<p class="mo">Khoảng ' + esc(b.phut) + ' phút.</p>');
    } else if (J.cuoi_chang && daXong(J.cuoi_chang.ma) && DS[DS.length - 1] === J.cuoi_chang) h.push(   /* ==VA-THCHUNHO-24-12== đã có buổi Chặng 2 thì dòng dưới nói đủ số buổi */'<p id="thXongChang">🎉 <b>Xong Chặng 1!</b> Chặng 2 thầy đang soạn — trong lúc chờ, ' + X() + ' làm lại buổi nào cũng được.</p>');   /* VA-GOITUHOC-B13DUNG-28-11 */
    else if (DS.length && DS.every(function (x) { return daXongMo(x.ma); })) h.push('<p id="thHetBuoi">🎉 ' + XH() + ' đã hoàn thành ' + DS.length + ' buổi hiện có. Bước tiếp theo là lớp A1: học với thầy qua Zoom, lớp nhỏ, buổi nào cũng được nói.</p><a class="nut to" id="thMoiA1" href="/khoa-a1.html" target="_blank" rel="noopener">' + (xungD() === 'hs' ? 'Xem lớp A1 cùng bố mẹ' : 'Xem lớp A1') + '</a><p class="mo">Buổi cũ vẫn mở, ' + X() + ' ôn lại lúc nào cũng được.</p>');   /* ==VA-TUHOC2528-25-12== mời xem lớp A1 */   /* VA-SOITVTUHOC-AP1-28-11: chỉ khi ĐÚNG là hết buổi; bỏ «Vòng 1» (tên nội bộ) */
    var on = chonOn();
    if (on.length) h.push('<button class="nut phu to" data-act="on-nhanh">🔁 Ôn nhanh · ' + on.length + ' câu cần ôn</button>');
    if (xungD() === 'hs') { h.push('<p class="mo" id="thCN">' + cauCN() + '</p>'); }
    h.push('</div>');
    return h.join('');
  }
  function dongBuoi(b, khoa) {
    var xong = daXong(b.ma), pt = phanTramDau(b.ma), t = TT[b.ma];
    var tt = xong ? '✅ Đã xong' + (pt != null ? ' · đúng lần đầu ' + pt + '%' : '') : (t && t.dang && +t.buoc > 0 ? '⏸ Đang học dở' : (quaXep(b.ma) ? '⏭ Có thể bỏ qua theo kết quả ' + TEN_XEP_BAI + ' — vẫn được học lại' : ''));
    if (khoa === 'thu_tu') { var tr = buoiTruoc(b); tt = 'Xong Buổi ' + (tr ? tr.so : '') + ' để mở'; }   /* VA-GOITUHOC-SUA3-27-11: 🔒 chỉ ở nút */
    var h = '<div class="dong-buoi"><div><b>Buổi ' + b.so + ' · ' + esc(b.tieu_de) + '</b><div class="mo">' + esc(b.muc_tieu || '') + (tt ? '<br>' + tt : '') + '</div></div>';
    if (khoa) h += '<button class="nut nho khoa" disabled aria-label="Đã khoá">🔒 Chưa mở</button>';
    else h += '<button class="nut nho' + (xong ? ' phu' : '') + '" data-act="mo" data-b="' + b.ma + '">'   /* VA-THCHUNHO-24-12 */ + (xong ? 'Làm lại' : (t && t.dang && +t.buoc > 0 ? 'Học tiếp' : 'Học')) + '</button>';
    return h + '</div>';
  }
  function caiDat() {
    var x = xungD(), n = nhanh();
    return '<div class="the cai"><b>⚙️ Cài đặt trên máy này</b>'
      + '<div class="mo">Xưng hô:</div><div class="hang2"><button class="nut nho' + (x === 'hs' ? ' bat' : '') + '" data-act="xung" data-v="hs">Học sinh</button>'
      + '<button class="nut nho' + (x === 'nl' ? ' bat' : '') + '" data-act="xung" data-v="nl">Người lớn</button></div>'
      + '<div class="mo">Chọn tình huống luyện tập:</div><div class="hang2"><button class="nut nho' + (n === 'hoc_tap' ? ' bat' : '') + '" data-act="nhanh" data-v="hoc_tap">📚 Học tập</button>'
      + '<button class="nut nho' + (n === 'doi_song' ? ' bat' : '') + '" data-act="nhanh" data-v="doi_song">🏢 Đời sống</button></div>'
      + (J && J.bai_xep ? nutXep() : '')
      + '</div>';
  }
  function nutXep() {   /* VA-GOITUHOC-XEP2TANG-27-11: chưa đủ điều kiện làm lại → nút mờ + dòng chờ (hỏi tài khoản thử ở nền) */
    var ll = xepLamLai(), L = J.bai_xep.lam_lai || {};
    if (!ll.duoc) hoiTkThu();
    return '<div class="mo">' + TEN_XEP_BAI.charAt(0).toUpperCase() + TEN_XEP_BAI.slice(1) + ':</div><button class="nut nho phu" data-act="xep" id="thNutXep"' + (ll.duoc ? '' : ' disabled aria-disabled="true"') + '>🧭 '
      + (coXep() ? 'Làm lại ' + TEN_XEP_BAI : TEN_XEP) + '</button>'
      + (!ll.duoc ? '<p class="mo" id="thXepCho">' + esc(L.loi || '') + '</p>' : ll.ly_do === 'tk' ? '<p class="mo" id="thXepCho">🧪 Tài khoản thử của thầy — làm lại ngay được.</p>' : '');
  }
  function chan() {
    return '<p class="mo" id="thHang">' + chuHang() + '</p><div id="thHet"></div>'
      + '<p class="mo"><a href="/tien-bo.html?ma=' + encodeURIComponent(MA) + '">📊 Xem trang tiến bộ</a></p>';
  }

  function veNha() {
    dungTieng(); S = null;
    var q = Q || {}, h = [];
    h.push('<h1>📘 Gói tự học</h1><p class="sub">' + esc((J && J.ten) || 'Lấy lại căn bản') + '</p>');
    if (BAO) { h.push('<div class="the ok">' + BAO + '</div>'); BAO = ''; }
    h.push(theQuyen());   /* VA-GOITUHOC-CHANG1MP-27-11: bỏ thẻ mời thử và thẻ báo hạn cũ — Chặng 1 mở cho mọi link hợp lệ */
    /* VA-GOITUHOC-QUYET2-27-11: bỏ thẻ hỏi xưng hô lần đầu — mặc định Học sinh, người lớn đổi ở ⚙️ Cài đặt */
    if (J && J.bai_xep && !coXep() && !xepMay().bo_qua && !daBatDau()) {   /* VA-GOITUHOC-SOI7-27-11 */
      var tg = J.bai_xep.tang || {}, n0x = ((J.bai_xep.nen && J.bai_xep.nen.cau) || []).length, n1x = (tg.t1 || J.bai_xep.cau).length;   /* VA-SOITVTUHOC-GEM1-28-11: đếm đủ câu khởi động */   /* VA-GOITUHOC-XEP2TANG-27-11 */
      h.push('<div class="the hom" id="thXepMoi"><h2>🧭 Bắt đầu đúng chỗ (' + esc(J.bai_xep.phut || '5–7') + ' phút)</h2><p>' + (n0x ? (n0x + n1x) + ' câu ngắn: ' + n0x + ' câu khởi động rồi ' + n1x + ' câu tìm buổi học' : n1x + ' câu ngắn')
        + (tg.t2 && tg.t2.length ? ' (làm tốt thì thêm ' + tg.t2.length + ' câu)' : '') + ' để biết ' + X() + ' nên bắt đầu từ buổi nào. Kết quả chỉ dùng để gợi ý buổi bắt đầu, không tính vào điểm học tập.</p>'
        + '<button class="nut to" data-act="xep">' + TEN_XEP + '</button><button class="nut phu to" data-act="xep-bo">Bỏ qua — học từ Buổi 1</button></div>');
    }
    h.push(theHomNay());
    h.push('<h2>Các buổi</h2>');
    DS.forEach(function (b) { h.push(dongBuoi(b, moKhoa(b) ? false : 'thu_tu')); });
    h.push(caiDat());
    h.push(chan());
    ROOT.innerHTML = h.join('');
    veHet();
    taiCN();
  }

  /* ── một buổi: các bước ── */
  function buocCua(b) {
    if (laCC(b)) return [{ k: 'ontest', ten: b.tieu_de || 'Bài cuối chặng' }, { k: 'tukiem', ten: (b.san_pham && b.san_pham.ten) || 'Tự giới thiệu' }];   /* VA-GOITUHOC-B13DUNG-28-11 */
    if (laOn(b)) return [{ k: 'ontest', ten: b.ten_on || ('Bài ôn tuần ' + (b.tuan || 1)) }, { k: 'tukiem', ten: (b.tu_gioi_thieu && b.tu_gioi_thieu.ten) || 'Tự giới thiệu' }];
    var s = [];
    if (b.on_den_han && b.on_den_han.length) s.push({ k: 'on', ten: 'Ôn bài cũ' });
    s.push({ k: 'nghe', ten: 'Nghe hội thoại' });
    s.push({ k: 'hoc', ten: 'Học cách nói' });
    s.push({ k: 'luyen', ten: 'Luyện tập' });
    if (b.ngu_canh) s.push({ k: 'nc', ten: 'Dùng trong tình huống' });
    s.push({ k: 'tukiem', ten: 'Dùng cho mình' });
    return s;
  }
  function moBuoi(bai, buocK) {
    var b = timBuoi(bai); if (!b) return;
    if (!duocHoc(bai)) return;                            /* mã sai / bài ngoài Chặng 1 chưa có quyền (VA-GOITUHOC-CHANG1MP-27-11) */
    if (!moKhoa(b)) return;                               /* khoá thứ tự: buổi trước chưa xong */
    dungTieng();
    var steps = buocCua(b), i = 0, t = TT[bai] || {};
    if (buocK) { for (var k = 0; k < steps.length; k++) if (steps[k].k === buocK) i = k; }
    else if (t.dang && !t.xong && +t.buoc > 0 && +t.buoc < steps.length) i = +t.buoc;
    S = { b: b, steps: steps, i: i, ans: {}, nhap: {}, xep: {}, tick: {}, mode: {}, daNop: {}, chamNhom: false, nopTest: false,
          t0: Date.now(), ht: { dang: false, lan: 0, i: -1, ng: 0, cham: false }, htData: b.hoi_thoai, htToiDa: laOn(b) ? (+b.hoi_thoai.nghe_toi_da || 0) : 0,
          xongBuoi: false, mau: false, go: '', hoiNhanh: !!(b.ngu_canh && !nhanh()) };   /* VA-GOITUHOC-SUA2-27-11: hỏi nhánh trước câu đầu */
    TT[bai] = TT[bai] || {}; TT[bai].dang = true; TT[bai].buoc = i; luuTT();
    veBuoc(); cuonDau();
  }
  function moOnNhanh() {
    if (!duocHoc('gth01')) return;   /* VA-GOITUHOC-CHANG1MP-27-11: câu ôn thuộc các buổi Chặng 1 */
    var ds = chonOn(); if (!ds.length) return;
    dungTieng();
    S = { onNhanh: ds, ans: {}, nhap: {}, xep: {}, tick: {}, mode: {}, daNop: {}, t0: Date.now(), ht: { dang: false, lan: 0, i: -1, ng: 0, cham: false } };
    ds.forEach(function (x) { S.mode[x.q.ma] = 'ngay'; });
    veOnNhanh(); cuonDau();
  }
  function cuonDau() { try { W.scrollTo(0, 0); } catch (e) {} }
  function giay() { return Math.round((Date.now() - S.t0) / 1000); }
  function timCau(ma) {
    if (!S) return null;
    if (S.onNhanh) { for (var i = 0; i < S.onNhanh.length; i++) if (S.onNhanh[i].q.ma === ma) return S.onNhanh[i].q; return null; }
    var b = S.b, ds = [];
    if (laOn(b)) ds = dsTest(b);   /* VA-GOITUHOC-B13DUNG-28-11: + tao_cau của bài cuối chặng */
    else {
      ds = [].concat(b.on_den_han || [], (b.hieu_y && b.hieu_y.cau) || [], (b.luyen && b.luyen.cau) || []);
      if (b.ngu_canh && b.ngu_canh.cau) { var n = nhanh(); if (n && b.ngu_canh.cau[n]) ds.push(b.ngu_canh.cau[n]); }
    }
    for (var j = 0; j < ds.length; j++) if (ds[j].ma === ma) return ds[j];
    return null;
  }

  function loiGiai(q, a) {
    var cb = !a.dung && a.tl === '?';   /* VA-SOITVTUHOC-GEM2-28-11: «Chưa biết» hiện nhẹ — không ✗ (vẫn tính chưa đúng) */
    var h = '<div class="lg ' + (a.dung ? 'ok' : cb ? 'cb' : 'x') + '">';
    h += a.dung ? '✓ Đúng rồi.' : cb ? '🤷 Đáp án: <b>' + esc(q.khoa_chu || q.khoa) + '</b>' : '✗ Chưa đúng. Đáp án: <b>' + esc(q.khoa_chu || q.khoa) + '</b>';
    if ((q.loai === 'dien' || q.loai === 'go') && q.cau_day_du) h += ' — <i>' + esc(String(q.cau_day_du).replace(/^[\s—–-]+/, '')) + '</i>';   /* VA-SOITVTUHOC-GEM1-28-11: câu mở bằng «— » không thành «— —» */
    if (q.loai === 'nghe_chon' && q.tieng && q.tieng.chu) h += '<div class="nghe-lai">🔊 Câu vừa nghe: <i>' + esc(q.tieng.chu) + '</i></div>';   /* VA-SOITVTUHOC-GEM1-28-11 */
    if (q.loi_giai) h += '<div class="vs"><b>' + esc(q.loi_giai_nhan || 'Vì sao') + ':</b> ' + esc(q.loi_giai) + '</div>';
    return h + '</div>';
  }
  function veCau(q, so) {
    var a = S.ans[q.ma], lo = !!(a && a.cham), mode = S.mode[q.ma] || 'ngay';
    var h = '<div class="cau" data-cau="' + esc(q.ma) + '">';
    if (so) h += '<div class="so">Câu ' + so + '</div>';
    var gh = q.loai === 'nghe_chon' && mode === 'test' && S.htToiDa && !S.nopTest, dn = (S.ngheC && S.ngheC[q.ma]) || 0;   /* VA-GOITUHOC-B13DUNG-28-11: đoạn nghe 2 */
    if (q.loai === 'nghe_chon' && gh) h += '<p class="than"><button class="loa" data-act="nghe-c" data-q="' + esc(q.ma) + '" data-f="' + esc(q.tieng && q.tieng.file) + '"' + (dn >= S.htToiDa ? ' disabled' : '') + '>🔊 Nghe (' + dn + '/' + S.htToiDa + ')</button> ' + esc(q.than) + '</p>';
    else if (q.loai === 'nghe_chon') h += '<p class="than"><button class="loa" data-act="nghe1" data-f="' + esc(q.tieng && q.tieng.file) + '">🔊 Nghe</button> ' + esc(q.than) + '</p>';
    else if (q.loai === 'dien' || q.loai === 'sap_xep') h += '<p class="lenh">' + esc(q.lenh || '') + '</p>' + (q.loai === 'dien' ? '<p class="than">' + esc(q.than) + '</p>' : '');
    else if (q.loai !== 'tu_nho') h += '<p class="than">' + esc(q.than) + '</p>';
    if (q.loai === 'chon' || q.loai === 'nghe_chon') {
      var pa = (q.phuong_an || []).slice();
      if (mode === 'test' && S.b && S.b.co_chua_biet) pa.push({ k: '?', chu: 'Chưa biết' });
      pa.forEach(function (p) {
        var c = 'pa';
        if (a && a.tl === p.k) c += ' chon';
        if (lo) { if (p.k === q.khoa) c += ' dung'; else if (a.tl === p.k && p.k !== '?') c += ' sai'; }   /* VA-SOITVTUHOC-GEM2-28-11 */
        h += '<button class="' + c + '" data-act="chon" data-q="' + esc(q.ma) + '" data-k="' + esc(p.k) + '"' + (lo ? ' disabled' : '') + '>'
          + (p.k === '?' ? '🤷 ' : '<b>' + esc(p.k) + '.</b> ') + esc(p.chu) + '</button>';
      });
    } else if (q.loai === 'dien') {
      var v = lo ? (a.tl === '?' ? '' : a.tl) : (S.nhap[q.ma] || ''), tst = mode === 'test' && !lo;   /* VA-GOITUHOC-B13DUNG-28-11 */
      h += '<div class="dien"><input class="o" data-o="' + esc(q.ma) + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Điền từ" value="' + esc(v) + '"' + (lo ? ' disabled' : '') + (lo && a.tl === '?' ? ' placeholder="🤷 Chưa biết"' : '') + '>'
        + (tst ? nutCB(q, a) : mode === 'test' ? '' /* VA-SOITVTUHOC-GEM2-28-11 */ : '<button class="nut" data-act="kiem" data-q="' + esc(q.ma) + '"' + (lo ? ' disabled' : '') + '>Kiểm tra</button>') + '</div>';
      if (q.nghia) h += '<p class="mo">Nghĩa: ' + esc(q.nghia) + '</p>';
    } else if (q.loai === 'sap_xep') {
      var da = lo ? [] : (S.xep[q.ma] || []);
      var dong = lo ? (a.tl === '?' ? '🤷 Chưa biết' : esc((a.tl || []).join(' '))) : da.map(function (i, j) { return '<button class="manh dat" data-act="manh-bo" data-q="' + esc(q.ma) + '" data-j="' + j + '">' + esc(q.manh[i]) + '</button>'; }).join(' ');
      h += '<div class="xep-dong">' + (dong || '<span class="mo">Chạm từng từ hoặc cụm từ bên dưới để ghép thành câu.</span>') + (q.duoi ? (/^[?.!,]/.test(q.duoi) && dong ? '' : ' ') + esc(q.duoi) : '') + '</div>';   /* VA-SOITVTUHOC-GEM1-28-11: không dấu cách trước «?» */
      if (!lo) {
        h += '<div class="xep-kho">' + (q.manh || []).map(function (m, i) { return da.indexOf(i) >= 0 ? '' : '<button class="manh" data-act="manh" data-q="' + esc(q.ma) + '" data-i="' + i + '">' + esc(m) + '</button>'; }).join('') + '</div>';
        h += '<div class="hang2"><button class="nut phu nho" data-act="manh-xoa" data-q="' + esc(q.ma) + '">↺ Xếp lại</button>'
          + (mode === 'test' ? nutCB(q, a) : '<button class="nut nho" data-act="kiem" data-q="' + esc(q.ma) + '"' + (da.length === (q.manh || []).length ? '' : ' disabled') + '>Kiểm tra</button>') + '</div>';   /* VA-GOITUHOC-B13DUNG-28-11 */
      }
    } else if (q.loai === 'tu_nho') {
      h += '<p class="than">' + esc(q.than) + '</p><button class="loa" data-act="nghe1" data-f="' + esc(q.tieng && q.tieng.file) + '">🔊 Nghe mẫu</button>'
        + '<label class="tick"><input type="checkbox" data-tick="' + esc(q.ma) + '"' + (S.tick[q.ma] ? ' checked' : '') + '> ' + esc(q.o_tick || 'Đã nghe mẫu và nói lại') + '</label>';
    }
    if (lo && (mode !== 'test' || S.nopTest)) h += loiGiai(q, a);
    return h + '</div>';
  }
  function nutCB(q, a) {   /* VA-GOITUHOC-B13DUNG-28-11: «Chưa biết» cho câu điền / sắp xếp trong màn nộp-một-lần */
    return '<button class="pa' + (a && a.tl === '?' ? ' chon' : '') + '" data-act="chua-biet" data-q="' + esc(q.ma) + '">🤷 Chưa biết</button>';
  }
  function capTest(qma) {   /* VA-GOITUHOC-B13DUNG-28-11: câu điền / sắp xếp ở màn nộp-một-lần — ghi trả lời khi đủ, chấm khi Nộp */
    var q = timCau(qma); if (!q || S.mode[qma] !== 'test' || (S.ans[qma] && S.ans[qma].cham)) return;
    if (S.ans[qma] && S.ans[qma].tl === '?') delete S.ans[qma];
    if (q.loai === 'sap_xep') { var x = S.xep[qma] || []; if (x.length && x.length === (q.manh || []).length) S.ans[qma] = { tl: x.map(function (i) { return q.manh[i]; }), giay: giay() }; else delete S.ans[qma]; }
    else if (q.loai === 'dien') { var v = String(S.nhap[qma] || '').replace(/\s+/g, ' ').trim().slice(0, 40); if (v) S.ans[qma] = { tl: v, giay: giay() }; else delete S.ans[qma]; }
    var cb = ROOT.querySelector('[data-act="chua-biet"][data-q="' + qma + '"]'); if (cb) cb.className = 'pa';
    var nb = ROOT.querySelector('[data-act="nop-test"]'); if (nb && S.b) nb.disabled = !duTraLoi(dsTest(S.b));
  }
  function hoiTen() {   /* VA-SOITVTUHOC-GEM1-28-11: phần nghe đang làm có câu «… tên gì?» */
    var b = S && S.b; if (!b) return false;
    return [].concat((b.hieu_y && b.hieu_y.cau) || [], b.nghe || []).some(function (q) { return /tên (?:là )?gì/.test(q.than || ''); });
  }
  function htVe(ht, hien) {
    var st = S.ht, het = S.htToiDa && st.lan >= S.htToiDa && !S.nopTest;
    var h = '<div class="ht" id="thHT">';
    if (ht.huong_dan) h += '<p class="mo">' + esc(ht.huong_dan) + '</p>';
    var ten = {}; (ht.luot || []).forEach(function (l) { if (l && l.nguoi && l.ten && !ten[l.nguoi]) ten[l.nguoi] = l.ten; });   /* VA-GOITUHOC-SUA2-27-11: tên nhân vật, không «Người 1/2» */
    if (!hien && hoiTen()) ten = {};   /* VA-SOITVTUHOC-GEM1-28-11: câu hỏi hỏi TÊN người nói → «Người 1/2» tới khi chấm (tên sáng theo lượt là lộ đáp án) */
    h += '<div class="ht-ng">' + [1, 2].map(function (n) { return '<span class="ng' + (st.dang && st.ng === n ? ' sang' : '') + '" data-ng="' + n + '">' + esc(ten[n] || ('Người ' + n)) + '</span>'; }).join('') + '</div>';
    h += '<div class="hang2"><button class="nut to" data-act="phat"' + (het && !st.dang ? ' disabled' : '') + '>' + (st.dang ? '⏸ Dừng' : (st.lan ? '🔁 Nghe lại' : '▶ Nghe')) + '</button>'
      + '<button class="nut phu' + (st.cham ? ' bat' : '') + '" data-act="toc" aria-pressed="' + (st.cham ? 'true' : 'false') + '">🐢 Nghe chậm 0.8x' + (st.cham ? ' ✓' : '') + '</button></div>';
    if (S.htToiDa && !S.nopTest) h += '<p class="mo">' + (laCC(S.b) ? 'Đoạn 1' : 'Bài ôn') + ': nghe tối đa ' + S.htToiDa + ' lần trước khi nộp (đã nghe ' + st.lan + ').</p>';   /* chữ «Đoạn 1»: VA-GOITUHOC-B13DUNG-28-11 */
    if (S.loiTieng) h += '<p class="mo">⚠ Chưa tải được âm thanh của một số câu. Kiểm tra kết nối mạng rồi bấm nghe lại nhé.</p>';
    if (hien) {
      h += '<div class="ht-loi"><b>Lời thoại</b>' + ht.luot.map(function (l, i) {
        return '<div class="ht-dong' + (st.dang && st.i === i ? ' sang' : '') + '"><button class="loa nho" data-act="nghe1" data-f="' + esc(l.file) + '" aria-label="Nghe câu này">🔊</button> <b>'
          + esc(l.ten) + ':</b> ' + esc(l.cau) + (l.vi ? '<div class="vi">' + esc(l.vi) + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    }
    return h + '</div>';
  }
  function hienLoiThoai() { return S.b && (laOn(S.b) ? S.nopTest : S.chamNhom); }
  function veHT() {
    var e = D.getElementById('thHT'); if (!e || !S || !S.htData) return;
    var tmp = D.createElement('div'); tmp.innerHTML = htVe(S.htData, hienLoiThoai());
    e.parentNode.replaceChild(tmp.firstChild, e);
  }

  function datMode(ds, m) { ds.forEach(function (q) { if (!S.mode[q.ma]) S.mode[q.ma] = m; }); }
  function duTraLoi(ds) { return ds.filter(coCham).every(function (q) { return S.ans[q.ma] && S.ans[q.ma].tl != null; }); }
  function daChamHet(ds) { return ds.filter(coCham).every(function (q) { return S.ans[q.ma] && S.ans[q.ma].cham; }); }
  function ketQua(ds) {
    var d = 0, t = 0, cau = [];
    ds.filter(coCham).forEach(function (q) { var a = S.ans[q.ma] || {}; t++; if (a.dung) d++; cau.push({ ma: q.ma, tl: a.tl == null ? null : a.tl, dung: !!a.dung, giay: a.giay || 0 }); });
    return { dung: d, tong: t, cau: cau };
  }
  function ctChung(k, extra) {
    var o = { nguon: 'tu-hoc', buoc: k, xung: xung() || null, nghe: S.ht ? S.ht.lan : 0, cham08: !!(S.ht && S.ht.cham), giay: giay() };
    for (var x in extra) if (Object.prototype.hasOwnProperty.call(extra, x)) o[x] = extra[x];
    return o;
  }
  function nopPhan(phan, ds, them) {
    if (S.daNop[phan]) return;
    S.daNop[phan] = true;
    var kq = ketQua(ds), b = S.b;
    TT[b.ma] = TT[b.ma] || {}; TT[b.ma].dau = TT[b.ma].dau || {};
    if (!TT[b.ma].dau[phan]) TT[b.ma].dau[phan] = { dung: kq.dung, tong: kq.tong };
    if (phan === 'luyen') TT[b.ma].luyenLuc = Date.now();
    ghiSai(b.ma, kq.cau);   /* VA-THLAISAI ① */
    luuTT();
    nop(b.ma, phan, kq.dung, kq.tong, ctChung(phan, extend({ cau: kq.cau }, them || {})));
  }
  /* ==VA-THLAISAI-24-12== ① LÀM LẠI CÂU SAI: nhớ trên máy câu nào chưa đúng (TT[bài].sai) → màn «Xong» mời làm lại ngay. Chỉ luyện, KHÔNG nộp máy chủ
     (nộp «on_nhanh» ngay sau buổi sẽ đẩy lịch ôn ngày mai lùi lại). Câu về hội thoại, bài đọc không đưa vào: phải nghe / đọc lại cả đoạn mới làm được. */
  function ghiSai(bai, cau) {
    var s = TT[bai].sai = TT[bai].sai || {};
    (cau || []).forEach(function (c) { if (c.dung) delete s[c.ma]; else s[c.ma] = 1; });
  }
  function dsSai(b) {
    var s = (b && TT[b.ma] && TT[b.ma].sai) || {}, nh = nhanh(), nc = b && b.ngu_canh && b.ngu_canh.cau && b.ngu_canh.cau[nh];
    var ds = laOn(b) ? [].concat(b.ngon_ngu || [], laCC(b) ? (b.tao_cau || []) : []) : [].concat(b.on_den_han || [], (b.luyen && b.luyen.cau) || [], nc ? [nc] : []);
    return ds.filter(function (q) { return coCham(q) && s[q.ma]; });
  }
  function moLamSai() {
    var b = S && (S.b || timBuoi(S.lamSai)); if (!b || !duocHoc(b.ma)) return;
    var ds = dsSai(b); if (!ds.length) return;
    dungTieng();
    S = { onNhanh: ds.map(function (q) { return { bai: b.ma, q: q }; }), lamSai: b.ma, ans: {}, nhap: {}, xep: {}, tick: {}, mode: {}, daNop: {}, t0: Date.now(), ht: { dang: false, lan: 0, i: -1, ng: 0, cham: false } };
    ds.forEach(function (q) { S.mode[q.ma] = 'ngay'; });
    veOnNhanh(); cuonDau();
  }
  function buoiSau(b) { var i = DS.indexOf(b); return i >= 0 && i + 1 < DS.length && moKhoa(DS[i + 1]) ? DS[i + 1] : null; }
  function veLamSaiKet(b) {
    var con = dsSai(b).length, sau = buoiSau(b);
    return '<div class="the ' + (con ? 'hom' : 'ok') + '" id="thLaiSaiKet"><p>' + (con ? 'Còn <b>' + con + ' câu</b> chưa đúng. Đọc lời giải ở trên rồi thử lại nhé.' : '🎉 <b>Đúng hết rồi!</b> Mai mở lại, máy sẽ nhắc ' + X() + ' ôn vài câu cho nhớ lâu.') + '</p>'
      + (con ? '<button class="nut to" data-act="lam-sai">🔁 Làm lại ' + con + ' câu</button>' : '')
      + '<div class="hang2"><button class="nut phu" data-act="ve-nha">← Các buổi</button>' + (sau ? '<button class="nut' + (con ? ' phu' : '') + '" data-act="mo" data-b="' + sau.ma + '">Buổi ' + sau.so + ' →</button>' : '') + '</div></div>';
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* sau mỗi lần trả lời: bước đủ thì nộp (một lần) */
  function kiemNop() {
    if (!S || S.onNhanh) return kiemNopOn();
    var b = S.b, st = S.steps[S.i];
    if (st.k === 'on' && daChamHet(b.on_den_han)) nopPhan('on', b.on_den_han);
    if (st.k === 'nghe' && S.chamNhom) nopPhan('hieu_y', b.hieu_y.cau);
    if (st.k === 'luyen' && daChamHet(b.luyen.cau)) nopPhan('luyen', b.luyen.cau);
    if (st.k === 'nc' && nhanh() && b.ngu_canh.cau[nhanh()] && daChamHet([b.ngu_canh.cau[nhanh()]])) nopPhan('ngu_canh', [b.ngu_canh.cau[nhanh()]], { nhanh: nhanh() });
  }
  function kiemNopOn() {
    var ds = S.onNhanh.map(function (x) { return x.q; });
    if (!daChamHet(ds) || S.daNop.on) return;
    S.daNop.on = true;
    if (S.lamSai) { ghiSai(S.lamSai, ketQua(ds).cau); luuTT(); return; }   /* VA-THLAISAI ①: chỉ luyện, không nộp */
    var theo = {};
    S.onNhanh.forEach(function (x) { (theo[x.bai] = theo[x.bai] || []).push(x.q); });
    Object.keys(theo).forEach(function (bai) {
      var kq = ketQua(theo[bai]);
      TT[bai] = TT[bai] || {}; TT[bai].onLuc = Date.now(); TT[bai].onLan = (+TT[bai].onLan || 0) + 1;
      nop(bai, 'on_nhanh', kq.dung, kq.tong, ctChung('on_nhanh', { cau: kq.cau }));
    });
    luuTT();
  }

  function buocXong() {
    var b = S.b, st = S.steps[S.i];
    switch (st.k) {
      case 'on': return daChamHet(b.on_den_han);
      case 'nghe': return S.chamNhom;
      case 'hoc': return true;
      case 'luyen': return daChamHet(b.luyen.cau);
      case 'nc': var n = nhanh(); return !!(n && b.ngu_canh.cau[n] && daChamHet([b.ngu_canh.cau[n]]));
      case 'ontest': return S.nopTest;
      default: return false;
    }
  }
  function lyDoChuaTiep(k) {   /* VA-SOITVTUHOC-GEM1-28-11 */
    var n = ((S.b.hieu_y && S.b.hieu_y.cau) || []).length;
    if (k === 'nghe') return 'Nghe, chọn đủ ' + n + ' câu rồi bấm «Chấm ' + n + ' câu» để mở nút «Tiếp →».';
    if (k === 'ontest') return 'Làm hết rồi bấm «📤 Nộp bài» để mở nút «Tiếp →».';
    if (k === 'nc' && !nhanh()) return 'Chọn tình huống ở trên để mở nút «Tiếp →».';
    return 'Làm xong các câu ở trên để mở nút «Tiếp →».';
  }
  function veBuoc() {
    var b = S.b, st = S.steps[S.i], h = [];
    h.push('<div class="dau"><button class="lui" data-act="ve-nha">← Các buổi</button><span class="mo">Buổi ' + b.so + ' · bước ' + (S.i + 1) + '/' + S.steps.length + '</span></div>');
    if ((st.k !== 'luyen' && st.k !== 'nc') || (S.hoiNhanh && !nhanh())) h.push('<h1>' + esc(b.tieu_de) + '</h1>');   /* ==VA-THTIEUDE-25-12== tên bài là câu mẫu: để đó thì lộ đáp án câu luyện (Buổi 2, 3, 6, 11, 12, 13) */
    if (S.hoiNhanh && !nhanh()) {   /* VA-GOITUHOC-SUA2-27-11: chọn nhánh TRƯỚC khi gặp câu nào (Buổi 6 có câu ôn «office worker» ở bước 1) */
      h.push(theNhanh(true)); h.push(chan()); ROOT.innerHTML = h.join(''); veHet(); return;
    }
    if (S.i === 0 && b.muc_tieu) h.push('<p class="sub">🎯 ' + esc(b.muc_tieu) + '</p>');
    h.push('<div class="cham-buoc">' + S.steps.map(function (x, i) { return '<span class="' + (i < S.i ? 'qua' : i === S.i ? 'nay' : '') + '"></span>'; }).join('') + '</div>');
    h.push('<h2>' + esc(st.ten) + '</h2>');
    var n = 0;
    if (st.k === 'on') {
      datMode(b.on_den_han, 'ngay');
      h.push('<p class="mo">Ôn lại một chút trước khi học bài mới.</p>');
      b.on_den_han.forEach(function (q) { h.push(veCau(q, coCham(q) ? ++n : 0)); });
    } else if (st.k === 'nghe') {
      datMode(b.hieu_y.cau, 'nhom');
      h.push(htVe(b.hoi_thoai, S.chamNhom));
      h.push('<h3>' + XH() + ' nghe được gì?</h3>');
      b.hieu_y.cau.forEach(function (q) { h.push(veCau(q, ++n)); });
      if (!S.chamNhom) h.push('<button class="nut to" data-act="cham-nhom"' + (duTraLoi(b.hieu_y.cau) ? '' : ' disabled') + '>Chấm ' + b.hieu_y.cau.length + ' câu</button>'
        + '<p class="mo">Lời thoại sẽ hiện sau khi chấm.</p>');   /* VA-THCHUNHO-24-12: phần «chọn đủ … rồi bấm» đã có ở dòng lý do ngay dưới */
    } else if (st.k === 'hoc') {
      var hc = b.hoc_cach_noi;
      h.push('<p class="mo">Bấm 🔊 để nghe từng câu.</p>');
      var nhomTr = null;
      hc.muc.forEach(function (m) {
        if (m.nhom && m.nhom !== nhomTr) h.push('<h3 class="nhom">' + esc(m.nhom) + '</h3>');   /* VA-GOITUHOC-SOI7-27-11: Buổi 7 chia nhóm số */
        nhomTr = m.nhom || null;
        h.push('<div class="muc"><button class="loa" data-act="nghe1" data-f="' + esc(m.file) + '" aria-label="Nghe">🔊</button><div><div class="en">' + esc(m.en) + '</div><div class="vi">' + esc(m.vi) + '</div>'
          + (m.ghi_chu ? '<div class="mo">' + esc(m.ghi_chu) + '</div>' : '') + '</div></div>');
      });
      (hc.ghi_chu || []).forEach(function (g) {
        if (!g || /^Có nút nghe/.test(g)) return;
        var mx = /Bấm xem lại Buổi (\d+)/.exec(g), bx = mx ? timBuoi('gth' + ('0' + mx[1]).slice(-2)) : null;   /* VA-GOITUHOC-B9DUNG-28-11 */
        h.push('<p class="gc">' + esc(g) + (bx && bx !== b && moKhoa(bx) ? ' <button class="nut nho phu" data-act="on-buoi" data-b="' + bx.ma + '">📖 Xem lại Buổi ' + bx.so + '</button>' : '') + '</p>');
      });
      if (hc.nho_nhanh) h.push('<div class="the nho-nhanh">💡 <b>Nhớ nhanh:</b> ' + esc(hc.nho_nhanh) + '</div>');
      if (hc.tu_loai && coNhac('tu_loai')) h.push('<div class="the nho-nhanh" id="thTuLoai">🏷️ <b>Từ loại:</b> ' + esc(hc.tu_loai) + '</div>');   /* VA-GOITUHOC-SOI11-28-11 */
      if (hc.nhac) h.push('<p class="mo">' + esc(hc.nhac) + '</p>');
    } else if (st.k === 'luyen') {
      datMode(b.luyen.cau, 'ngay');
      h.push('<p class="mo">Chọn hoặc điền — máy chấm ngay và giải thích vì sao.</p>');
      b.luyen.cau.forEach(function (q) { h.push(veCau(q, ++n)); });
    } else if (st.k === 'nc') {
      var nh = nhanh();
      if (!nh) {
        h.push(theNhanh(false));
      } else {
        var qn = b.ngu_canh.cau[nh];
        if (qn) { datMode([qn], 'ngay'); h.push(veCau(qn, 0)); }
      }
    } else if (st.k === 'ontest') {
      h.push(veOnTest());
    } else if (st.k === 'tukiem') {
      h.push(laOn(b) ? veTuGioiThieu() : veTuKiem());
    }
    if (st.k !== 'tukiem') { var bx0 = buocXong(); if (!bx0) h.push('<p class="mo" id="thChuaTiep">' + lyDoChuaTiep(st.k) + '</p>');   /* VA-SOITVTUHOC-GEM1-28-11: nút mờ thì nói vì sao */
      h.push('<button class="nut to tiep" data-act="tiep"' + (bx0 ? '' : ' disabled') + '>Tiếp →</button>'); }
    h.push(chan());
    ROOT.innerHTML = h.join('');
    veHet();
  }
  function theNhanh(dau) {   /* VA-GOITUHOC-SUA2-27-11 — dùng chung: màn đầu buổi (dau) + bước «Dùng trong tình huống» */
    return '<div class="the" id="thNhanh"><b>' + XH() + ' muốn luyện tình huống nào?</b><p class="mo">Chọn «Học tập» hoặc «Đời sống / công việc»' + (dau ? ' trước khi học' : '')
      + '. Có thể đổi trong ⚙️ Cài đặt (trang Các buổi).</p>'   /* VA-SOITVTUHOC-AP1-28-11 */
      + '<div class="hang2"><button class="nut" data-act="nhanh" data-v="hoc_tap">📚 Học tập</button><button class="nut" data-act="nhanh" data-v="doi_song">🏢 Đời sống / công việc</button></div></div>';
  }
  function veOnTest() {
    var lo = S.b, h = [], n = 0, cc = laCC(lo), tc = cc ? (lo.tao_cau || []) : [];   /* VA-GOITUHOC-B13DUNG-28-11 */
    datMode(dsTest(lo), 'test');
    if (!S.nopTest) h.push(cc && lo.huong_dan ? '<p class="mo" id="thHuongDan">' + esc(lo.huong_dan) + '</p>' : '<p class="mo">Làm hết rồi bấm «📤 Nộp bài». Chưa chắc thì chọn «Chưa biết» — không sao cả. Lời giải hiện ở cuối.</p>');
    h.push('<h3>Phần 1 · Nghe</h3>');
    h.push(htVe(lo.hoi_thoai, S.nopTest));
    lo.nghe.forEach(function (q) { h.push(veCau(q, ++n)); });
    h.push('<h3>Phần 2 · Đọc</h3><div class="the doc">' + esc(lo.bai_doc.chu) + (S.nopTest && lo.bai_doc.vi ? '<div class="vi">' + esc(lo.bai_doc.vi) + '</div>' : '') + '</div>');
    lo.doc.forEach(function (q) { h.push(veCau(q, ++n)); });
    var ten3 = cc ? 'Chọn câu đúng' : 'Từ và mẫu câu';   /* VA-SOITVTUHOC-GEM2-28-11: tiêu đề = nhãn dòng kết quả */
    h.push('<h3>Phần 3 · ' + ten3 + '</h3>');
    lo.ngon_ngu.forEach(function (q) { h.push(veCau(q, ++n)); });
    if (tc.length) { h.push('<h3>Phần 4 · Tạo câu</h3>'); tc.forEach(function (q) { h.push(veCau(q, ++n)); }); }   /* VA-GOITUHOC-B13DUNG-28-11 */
    if (!S.nopTest) {
      var du = duTraLoi(dsTest(lo));
      h.push('<button class="nut to" data-act="nop-test"' + (du ? '' : ' disabled') + '>📤 Nộp bài</button>');
    } else {
      var a = ketQua(lo.nghe), c = ketQua(lo.doc), d = ketQua(lo.ngon_ngu), e = ketQua(tc);
      h.push('<div class="the ok" id="thKetOn"><b>Kết quả:</b> Nghe ' + a.dung + '/' + a.tong + ' · Đọc ' + c.dung + '/' + c.tong + ' · ' + ten3 + ' ' + d.dung + '/' + d.tong
        + (cc ? ' · Tạo câu ' + e.dung + '/' + e.tong + '<p class="mo">Không phải điểm thi — chỉ để ' + X() + ' biết nên ôn buổi nào.</p>' : ''));   /* VA-GOITUHOC-B13DUNG-28-11 */
      var can = {};
      lo.ngon_ngu.concat(lo.nghe, lo.doc, tc).forEach(function (q) { var x = S.ans[q.ma]; if (x && !x.dung && q.on_buoi) can[q.on_buoi] = (can[q.on_buoi] || 0) + 1; });
      var ks = Object.keys(can).sort(), kx = [];
      if (cc) { ks = Object.keys(can).sort(function (p, r) { return (can[r] - can[p]) || (p - r); });   /* ==VA-GTHONLAI-28-11== bài cuối chặng: 2 buổi sai nhiều nhất (hoà → buổi sớm hơn) */
        kx = ks.slice(2).sort(function (p, r) { return p - r; }); ks = ks.slice(0, 2); }   /* VA-GTHONLAI: buổi còn lại KHÔNG bỏ — vào «+ N buổi khác» */
      var maB = function (k) { return 'gth' + ('0' + k).slice(-2); };
      if (ks.length) h.push('<div class="mo">Nên ôn lại:</div><div class="hang2">' + ks.map(function (k) { return '<button class="nut nho" data-act="on-buoi" data-b="' + maB(k) + '">' + (cc ? '📖 Xem lại Buổi ' : 'Ôn Buổi ') + esc(k) + '</button>'; }).join('') + '</div>');
      if (kx.length) h.push('<details class="onKhac" style="margin-top:8px"><summary style="cursor:pointer;font-size:14px;opacity:.85">+ ' + kx.length + ' buổi khác</summary>'   /* VA-GTHONLAI: dòng nhỏ, bấm mở danh sách gọn */
        + '<div class="onKhacDs" style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin-top:4px">' + kx.map(function (k) { var bk = timBuoi(maB(k));
          return '<button type="button" class="onLk" data-act="on-buoi" data-b="' + maB(k) + '" style="background:none;border:0;padding:6px 0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;text-align:left">Buổi ' + esc(k) + (bk && bk.tieu_de ? ' · ' + esc(bk.tieu_de) : '') + '</button>'; }).join('') + '</div></details>');
      h.push('</div>');
    }
    return h.join('');
  }
  function veTuKiem() {
    var b = S.b, d = b.dung_cho_minh || {}, h = [];
    if (S.xongBuoi) return veXongBuoi();
    h.push('<p>' + esc(d.loi || '') + '</p>');
    if (d.khung) h.push('<div class="the khung">' + esc(d.khung) + '</div>');
    h.push('<div class="mo">Nghe lại câu mẫu:</div><div class="hang2">' + ((b.hoc_cach_noi && b.hoc_cach_noi.muc) || []).map(function (m) {
      return '<button class="nut phu nho" data-act="nghe1" data-f="' + esc(m.file) + '">🔊 ' + esc(m.en) + '</button>'; }).join('') + '</div>');
    if (d.cau_hoi_tu_kiem) h.push('<p><b>' + esc(d.cau_hoi_tu_kiem) + '</b></p>');
    h.push(oTick(d.tu_kiem || []));
    h.push(nhacViet(d.nhac_viet));   /* VA-GOITUHOC-SOI11-28-11 */
    h.push('<textarea class="go" data-go="1" rows="2" placeholder="Gõ thử câu của ' + X() + ' (không bắt buộc, máy không chấm)">' + esc(S.go) + '</textarea>');
    h.push('<p class="mo">Tự đánh dấu — không tính điểm. Chưa được thì nghe lại câu mẫu rồi nói lần nữa.</p>');
    h.push('<button class="nut to" data-act="xong-buoi">✓ Xong buổi</button>');
    return h.join('');
  }
  function veTuGioiThieu() {
    var lo = S.b, d = lo.san_pham || lo.tu_gioi_thieu || {}, h = [];   /* san_pham: bài cuối chặng VA-GOITUHOC-B13DUNG-28-11 */
    if (S.xongBuoi) return veXongBuoi();
    h.push('<p>' + esc(d.loi || '') + '</p>');
    if (lo.tom_tat) h.push('<div class="the khung">' + esc(lo.tom_tat) + '</div>');
    h.push(oTick(d.tu_kiem || []));
    h.push(nhacViet(d.nhac_viet));   /* VA-GOITUHOC-SOI11-28-11 */
    h.push('<textarea class="go" data-go="1" rows="3" placeholder="Gõ thử (không bắt buộc, máy không chấm)">' + esc(S.go) + '</textarea>');
    if (d.doan_mau === false) {   /* VA-GOITUHOC-B13DUNG-28-11: bài cuối chặng — chỉ tiêu chí, KHÔNG đoạn mẫu (không lấy bài đọc) */
      if (!S.mau) h.push('<button class="nut phu" data-act="mau">Đã làm xong → tự kiểm tra</button>');
      else h.push('<div class="the doc" id="thTieuChi"><b>Kiểm tra bài của mình:</b><ul>' + (d.tieu_chi || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>');
    } else if (!S.mau) h.push('<button class="nut phu" data-act="mau">Đã nói xong → xem đoạn mẫu</button>');
    else h.push('<div class="the doc" id="thMau"><b>Đoạn mẫu để đối chiếu:</b><br>' + esc(d.mau || lo.bai_doc.chu) + '</div>');   /* VA-GOITUHOC-B9DUNG-28-11 */
    h.push('<button class="nut to" data-act="xong-buoi">' + (laCC(lo) ? '✓ Xong bài cuối chặng' : '✓ Xong lượt ôn') + '</button>');
    return h.join('');
  }
  function nhacViet(rieng) {   /* VA-GOITUHOC-SOI11-28-11: dòng riêng của buổi (Buổi 1–5, mọi em) · không có thì dòng chung khi Tầng 0 bật cờ hình thức */
    var t = rieng || (coNhac('hinh_thuc') && J && J.bai_xep && J.bai_xep.nen ? J.bai_xep.nen.nhac_chung : '');
    return t ? '<p class="the nho-nhanh" id="thNhacViet">✍️ ' + esc(t) + '</p>' : '';
  }
  function oTick(ds) {
    return '<div class="ticks">' + ds.map(function (t, i) {
      return '<label class="tick"><input type="checkbox" data-tick="tk' + i + '"' + (S.tick['tk' + i] ? ' checked' : '') + '> ' + esc(t) + '</label>'; }).join('') + '</div>';
  }
  function veXongBuoi() {
    var b = S.b, sau = null, i = DS.indexOf(b);
    if (i >= 0 && i + 1 < DS.length && moKhoa(DS[i + 1])) sau = DS[i + 1];
    var ket = laOn(b) ? (b.ket_qua && b.ket_qua.ket) : (b.dung_cho_minh && b.dung_cho_minh.ket);
    var cc = laCC(b), pt = cc ? null : phanTramDau(b.ma);   /* VA-GOITUHOC-B13DUNG-28-11: bài cuối chặng không % (không phải điểm thi) */
    var cuoi = i === DS.length - 1, sl = dsSai(b).length;   /* VA-THLAISAI ① */
    return '<div class="the ok" id="thXong"><h2>' + (cc ? '🎉 Xong Chặng 1!' : '🎉 Xong Buổi ' + b.so + '!') + '</h2>' + (pt != null ? '<p>Đúng lần đầu: <b>' + pt + '%</b></p>' : '')
      + (ket && !(sl && pt != null && pt < 50) ? '<p>' + esc(ket) + '</p>' : '')   /* VA-THLAISAI ①: sai quá nửa thì khỏi khen «hôm nay em đã nói được …» */ + (cuoi && !cc ? '<p class="mo" id="thBuocToi">Bấm «← Các buổi» để xem bước tiếp theo.</p>' : '')
      + (sl ? '<div id="thLaiSai"><p>' + (pt != null && pt < 50 ? 'Buổi này còn mới với ' + X() + '. ' : '') + 'Còn <b>' + sl + ' câu</b> chưa đúng. Làm lại ngay thì nhớ lâu hơn.</p><button class="nut to" data-act="lam-sai">🔁 Làm lại ' + sl + ' câu</button></div>' : '')
      + '<div class="hang2"><button class="nut phu" data-act="ve-nha">← Các buổi</button>'
      + (sau ? '<button class="nut' + (sl ? ' phu' : '') + '" data-act="mo" data-b="' + sau.ma + '">Buổi ' + sau.so + ' →</button>' : '') + '</div>'
      + (DS.length && b.ma === DS[0].ma ? '<div id="thDeB1"><p class="mo">Vẫn thấy khó? Báo thầy một tiếng:</p>' + nutDe('buoi1') + '</div>' : '')   /* VA-GOITUHOC-SOI7-27-11 */
      + '</div>';
  }
  function veOnNhanh() {
    var ls0 = S.lamSai ? timBuoi(S.lamSai) : null;   /* VA-THLAISAI ① */
    var h = ['<div class="dau"><button class="lui" data-act="ve-nha">← Các buổi</button>' + (ls0 ? '<span class="mo">Buổi ' + ls0.so + '</span>' : '') + '</div>' + (ls0 ? '<h1>🔁 Làm lại câu sai</h1><p class="sub">Đọc chậm, nhớ lại lời giải lúc nãy. Phần này không tính điểm.</p>'
      : '<h1>🔁 Ôn nhanh</h1><p class="sub">Ôn lại vài câu đã học để nhớ chắc hơn. Không cần làm vội.</p>')];
    S.onNhanh.forEach(function (x, i) { h.push((ls0 ? '' : '<div class="mo">Buổi ' + esc((timBuoi(x.bai) || {}).so) + '</div>') + veCau(x.q, i + 1)); });
    if (ls0 && daChamHet(S.onNhanh.map(function (x) { return x.q; }))) h.push(veLamSaiKet(ls0));
    else if (daChamHet(S.onNhanh.map(function (x) { return x.q; }))) h.push('<div class="the ok">Xong lượt ôn rồi! Mai quay lại ôn thêm vài phút nhé.</div><button class="nut to" data-act="ve-nha">← Về các buổi</button>');
    h.push(chan());
    ROOT.innerHTML = h.join('');
  }
  function veLai() { if (!S) veNha(); else if (S.bx) veXep(); else if (S.onNhanh) veOnNhanh(); else veBuoc(); }

  /* ════════════ BÀI XẾP CHẶNG — màn làm bài (VA-GOITUHOC-SOI7-27-11 · 2 tầng VA-GOITUHOC-XEP2TANG-27-11) ════════════
   * S.bx = J.bai_xep · S.i = -1 màn hướng dẫn, 0…19 câu đang làm (theo thứ tự json: Tầng 1 rồi Tầng 2) · S.giua = màn giữa hai tầng
   * · S.kq = kết quả. Không nút quay lại câu trước. */
  function moXep() {
    if (!duocHoc('gth00') || !J || !J.bai_xep) return;   /* VA-GOITUHOC-CHANG1MP-27-11 */
    if (!xepLamLai().duoc) { hoiTkThu(); if (!S) veNha(); return; }   /* chưa đủ điều kiện làm lại (2 buổi / 3 ngày) — chặn cả khi gọi thẳng */
    dungTieng();
    S = { bx: J.bai_xep, i: -1, tang: 1, giua: false, ans: {}, chon: {}, goX: {}, nghe: {}, kq: null, xemLai: false, t0: Date.now(), ht: { dang: false, lan: 0, i: -1, ng: 0, cham: false } };
    S.ds = ((J.bai_xep.nen && J.bai_xep.nen.cau) || []).concat(J.bai_xep.cau);   /* VA-GOITUHOC-SOI11-28-11: Tầng 0 «Nền» đi trước */
    veXep(); cuonDau();
  }
  function chuPA(q, k) { for (var i = 0; i < (q.phuong_an || []).length; i++) if (q.phuong_an[i].k === k) return q.phuong_an[i].chu; return ''; }
  function tangCua(q) { return q.tang == null ? 1 : +q.tang; }   /* VA-GOITUHOC-SOI11-28-11: tang 0 = Nền */
  function soCau(q) { return tangCua(q) === 0 ? '0.' + (S.bx.nen.cau.indexOf(q) + 1) : String(S.bx.cau.indexOf(q) + 1); }
  function veXep() {
    var X0 = S.bx, cs = S.ds || X0.cau, h = [];
    var q = S.i >= 0 && !S.kq && !S.giua ? cs[S.i] : null;
    var ds = q ? cs.filter(function (x) { return tangCua(x) === tangCua(q); }) : [], vt = q ? ds.indexOf(q) : -1;
    h.push('<div class="dau"><button class="lui" data-act="ve-nha">← Các buổi</button>' + (q ? '<span class="mo">' + (tangCua(q) ? 'Phần ' + tangCua(q) : 'Khởi động') + ' · câu ' + (vt + 1) + '/' + ds.length + '</span>' : '') + '</div>');
    h.push('<h1>🧭 ' + esc(X0.tieu_de || TEN_XEP) + '</h1>');
    if (S.kq) h.push(veXepKQ());
    else if (S.giua) {
      var G = X0.giua || {};
      h.push('<div class="the hom" id="thXepGiua"><p>' + esc(G.loi || '') + '</p><button class="nut to" data-act="xep-giua-tiep">' + esc(G.nut_tiep || 'Làm tiếp')
        + '</button><button class="nut phu to" data-act="xep-dung">' + esc(G.nut_dung || 'Dừng') + '</button></div>');
    } else if (S.i < 0) {
      var n0 = cs.filter(function (x) { return tangCua(x) === 0; }).length, n1 = cs.filter(function (x) { return tangCua(x) === 1; }).length, n2 = cs.length - n1 - n0;
      h.push('<p>' + esc(X0.huong_dan) + '</p>' + (n0 && X0.nen ? '<p class="mo" id="xepPhan0">' + esc(X0.nen.huong_dan) + '</p>' : '') + '<p class="mo">Phần 1: ' + n1 + ' câu (khoảng 5–6 phút)' + (n2 ? '; làm tốt phần 1 thì có thêm phần 2: ' + n2 + ' câu (khoảng 5 phút)' : '') + '.</p>'   /* VA-SOITVTUHOC-AP1-28-11: tách luật thành câu ngắn */
        + '<p class="mo">Chọn đáp án rồi bấm «Tiếp theo». Trước khi bấm, ' + X() + ' có thể đổi đáp án; sau đó không quay lại câu trước. Mỗi câu nghe được nghe tối đa '
        + (+X0.nghe_toi_da || 2) + ' lần, kể cả nghe chậm. Câu điền chỉ cần gõ một từ.</p><button class="nut to" data-act="xep-bat">Bắt đầu</button>');
    } else {
      var toiDa = +X0.nghe_toi_da || 2;
      h.push('<div class="cham-buoc">' + ds.map(function (x, i) { return '<span class="' + (i < vt ? 'qua' : i === vt ? 'nay' : '') + '"></span>'; }).join('') + '</div>');
      h.push('<div class="cau" data-cau="' + esc(q.ma) + '"><div class="so">Câu ' + soCau(q) + '</div>');
      if (q.tieng) {
        var n = S.nghe[q.ma] || 0;
        h.push('<div class="hang2"><button class="loa" data-act="xep-nghe" data-q="' + esc(q.ma) + '"' + (n >= toiDa ? ' disabled' : '') + '>🔊 ' + (n ? 'Nghe lại' : 'Nghe') + '</button>'
          + '<button class="nut phu nho' + (S.ht.cham ? ' bat' : '') + '" data-act="toc" aria-pressed="' + (S.ht.cham ? 'true' : 'false') + '">🐢 Nghe chậm 0.8x' + (S.ht.cham ? ' ✓' : '') + '</button></div>'
          + '<p class="mo" id="xepLuot">Tối đa ' + toiDa + ' lần nghe (gồm cả nghe chậm) — đã nghe ' + n + '.</p>');
      }
      if (q.bai_doc) h.push('<div class="the doc">' + esc(q.bai_doc) + '</div>');
      h.push('<p class="than">' + esc(q.than) + '</p>');
      var dc = S.chon[q.ma];   /* VA-GOITUHOC-SOI8-27-11: chạm chọn (đổi được) → «Tiếp theo»; không quay lại câu trước */
      if (q.loai === 'go') {   /* VA-GOITUHOC-XEP2TANG-27-11: câu gõ một từ — gõ là chọn; «Chưa biết» xoá ô gõ */
        h.push('<div class="dien"><input class="o" data-xgo="' + esc(q.ma) + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Gõ một từ" value="'
          + esc(S.goX[q.ma] || '') + '"></div>');
        h.push('<button class="pa' + (dc === '?' ? ' chon' : '') + '" aria-pressed="' + (dc === '?' ? 'true' : 'false') + '" data-act="xep-chon" data-q="' + esc(q.ma) + '" data-k="?">🤷 Chưa biết</button>');
      } else {
        q.phuong_an.concat([{ k: '?', chu: 'Chưa biết' }]).forEach(function (p) {
          h.push('<button class="pa' + (dc === p.k ? ' chon' : '') + '" aria-pressed="' + (dc === p.k ? 'true' : 'false') + '" data-act="xep-chon" data-q="' + esc(q.ma) + '" data-k="' + esc(p.k) + '"'
            + (tangCua(q) === 0 && p.k !== '?' ? ' style="font-size:1.2em"' : '') + '>' + (p.k === '?' ? '🤷 ' : '<b>' + esc(p.k) + '.</b> ') + esc(p.chu) + '</button>');   /* Tầng 0: chữ to — dấu chấm/hỏi nhỏ trên điện thoại (file 11 mục 3.5) */
        });
      }
      h.push('<button class="nut to" data-act="xep-tiep" data-q="' + esc(q.ma) + '"' + (dc ? '' : ' disabled') + '>Tiếp theo →</button>'
        + '<p class="mo">' + (q.loai === 'go' ? 'Sửa chữ trong ô thoải mái.' : 'Chạm đáp án khác để đổi.') + ' Bấm «Tiếp theo» rồi thì không quay lại câu này.</p>');
      h.push('</div>');
    }
    h.push(chan());
    ROOT.innerHTML = h.join('');
    veHet();
  }
  function xepDem() {
    var X0 = S.bx, r = { t1: 0, t2: 0, b4: 0, lam2: false };
    X0.cau.forEach(function (q) {
      var a = S.ans[q.ma];
      if (a && tangCua(q) === 2) r.lam2 = true;
      if (!a || !a.dung) return;
      if (tangCua(q) === 1) r.t1++; else r.t2++;
      if ((X0.cau_b4 || []).indexOf(q.ma) >= 0) r.b4++;
    });
    return r;
  }
  function nenDem() {   /* VA-GOITUHOC-SOI11-28-11: h = đúng câu hình thức · k = đúng câu từ loại · tl0 = 6 lựa chọn */
    var N = S.bx.nen || {}, cs = N.cau || [], r = { h: 0, k: 0, tl0: [], lam: 0 };
    cs.forEach(function (q) {
      var a = S.ans[q.ma]; r.tl0.push(a ? a.tl : null); if (a) r.lam++;
      if (a && a.dung) { if (q.nhom === 'tu_loai') r.k++; else r.h++; }
    });
    var co = N.co || {}, nh = (co.hinh_thuc && co.hinh_thuc.cau) || [], nk = (co.tu_loai && co.tu_loai.cau) || [];
    r.nhac = cs.length ? { hinh_thuc: r.h <= (co.hinh_thuc ? +co.hinh_thuc.bat_khi_dung_toi_da : nh.length - 1), tu_loai: r.k <= (co.tu_loai ? +co.tu_loai.bat_khi_dung_toi_da : nk.length - 1) } : null;
    return r;
  }
  function hetTang1() {   /* vừa xong câu cuối Tầng 1 → màn giữa (t1 ≥ 7 và b4 ≥ 1) hoặc kết quả luôn */
    var d = xepDem(), con2 = S.bx.cau.some(function (q) { return tangCua(q) === 2; });
    if (con2 && moTang2(d.t1, d.b4)) { S.giua = true; return; }
    xepXong(false);
  }
  function xepXong(dungLai) {
    var X0 = S.bx, d = xepDem(), kq = null;
    var t2 = d.lam2 && !dungLai ? d.t2 : null, nh = xepNhanh(d.t1, t2, d.b4, !!dungLai);
    function tim(n) { var r = null; (X0.ket_qua || []).forEach(function (k) { if (k.nhanh === n) r = k; }); return r; }
    kq = tim(nh);
    if (!kq || !timBuoi(kq.goi_y)) kq = tim('b5');                /* buổi gợi ý chưa dựng → lùi về lượt ôn Buổi 5 (soi lần 7) */
    if (!kq || !timBuoi(kq.goi_y)) kq = tim('b1') || { nhanh: 'b1', goi_y: DS[0].ma, loi: '' };
    var b = timBuoi(kq.goi_y), cu = moToi(), mo = Math.max(cu, b ? b.so : 1);
    var lam = X0.cau.filter(function (q) { return !!S.ans[q.ma]; });
    var n0 = nenDem(), NM = (X0.nen && X0.nen.nhap_mon) || null, nhapMon = !!(NM && d.t1 <= +NM.t1_toi_da);   /* VA-GOITUHOC-SOI11-28-11: Lớp Nhập môn theo t1, không theo Tầng 0 */
    S.kq = { t1: d.t1, t2: t2, b4: d.b4, tang: t2 == null ? 1 : 2, dung_lai: !!dungLai, nhanh: kq.nhanh, goi_y: kq.goi_y, loi: kq.loi, nut_de: !!kq.nut_de, mo_toi: mo, mo_cu: cu, nhap_mon: nhapMon };
    var m = xepMay();
    luuXep({ luc: Date.now(), t1: d.t1, t2: t2, goi_y: kq.goi_y, mo_toi: mo, bo_qua: m.bo_qua || null, nhac: n0.nhac || m.nhac || null });
    nop('gth00', 'xep', d.t1 + (t2 || 0), lam.length, { nguon: 'tu-hoc', buoc: 'xep', ban: '2tang', xung: xung() || null, tang: S.kq.tang, t1: d.t1, t2: t2, b4: d.b4, dung_lai: !!dungLai,
      tl: lam.map(function (q) { return S.ans[q.ma].tl; }), nghe: lam.map(function (q) { return S.nghe[q.ma] || 0; }),
      t0h: n0.lam ? n0.h : null, t0k: n0.lam ? n0.k : null, tl0: n0.lam ? n0.tl0 : null, nhac: n0.nhac, nhap_mon: nhapMon,
      goi_y: kq.goi_y, nhanh: kq.nhanh, mo_toi: mo, cham08: !!S.ht.cham, giay: giay() });
  }
  function veXepKQ() {
    var k = S.kq, b = timBuoi(k.goi_y), dau = DS[0], h = ['<div class="the ok" id="thXepKQ">'];
    h.push('<p>' + esc(k.loi) + '</p>');
    if (k.nhap_mon && S.bx.nen && S.bx.nen.nhap_mon) h.push('<div class="the" id="thNhapMon">🧑‍🏫 ' + esc(S.bx.nen.nhap_mon.loi) + '<a class="nut phu" href="/khoa-a0.html" target="_blank" rel="noopener">👨‍👩‍👧 Trang lớp cho bố mẹ</a></div>');   /* ==VA-THLAISAI-24-12== ④ */   /* VA-GOITUHOC-SOI11-28-11 */
    if (k.mo_cu > (b ? b.so : 0)) h.push('<p class="mo">Các buổi đã mở trước đây vẫn giữ nguyên.</p>');
    var khac = b && dau && b.ma !== dau.ma;
    if (khac) h.push('<button class="nut to" data-act="mo" data-b="' + b.ma + '">▶ Bắt đầu Buổi ' + b.so + ' · ' + esc(b.tieu_de) + '</button>');
    if (dau) h.push('<button class="nut to' + (khac ? ' phu' : '') + '" data-act="mo" data-b="' + dau.ma + '">' + esc(S.bx.nut_hoc_tu_dau || 'Học từ Buổi 1') + '</button>');
    if (k.nut_de) h.push(nutDe('xep'));
    h.push('</div>');
    if (!S.xemLai) h.push('<button class="nut phu" data-act="xep-xem">Xem lại các câu</button>');
    else {
      h.push('<h2>Xem lại các câu</h2>');
      (S.ds || S.bx.cau).forEach(function (q) {
        var a = S.ans[q.ma]; if (!a) return;   /* chỉ các câu đã làm (dừng ở Tầng 1 thì 6 + 10 câu) */
        var da = a.tl === '?' ? 'Chưa biết' : q.loai === 'go' ? '«' + esc(a.tl) + '»' : a.tl ? esc(a.tl + '. ' + chuPA(q, a.tl)) : '—';
        h.push('<div class="cau"><div class="so">Câu ' + soCau(q) + '</div>' + (q.tieng ? '<p class="mo">🔊 ' + esc(q.tieng.chu) + '</p>' : '')
          + (q.bai_doc ? '<div class="the doc">' + esc(q.bai_doc) + '</div>' : '') + '<p class="than">' + esc(q.than) + '</p>'
          + '<p class="mo">' + XH() + (q.loai === 'go' ? ' gõ: ' : ' chọn: ') + da + '</p>' + loiGiai(q, { dung: !!a.dung, tl: a.tl }) + '</div>');   /* VA-SOITVTUHOC-GEM2-28-11: «Chưa biết» cùng kiểu với bài ôn */
      });
    }
    return h.join('');
  }

  function xongBuoi() {
    var b = S.b, n = 0, tong = 0;
    var ds = laOn(b) ? ((b.san_pham || b.tu_gioi_thieu || {}).tu_kiem || []) : ((b.dung_cho_minh && b.dung_cho_minh.tu_kiem) || []);   /* san_pham: VA-GOITUHOC-B13DUNG-28-11 */
    ds.forEach(function (_, i) { tong++; if (S.tick['tk' + i]) n++; });
    if (!S.daNop.tu_kiem && tong) {
      S.daNop.tu_kiem = true;
      var go = String(S.go || '').slice(0, 300);
      nop(b.ma, 'tu_kiem', n, tong, ctChung('tu_kiem', { tu_khai: true, o: ds.map(function (_, i) { return !!S.tick['tk' + i]; }), go: go || null }));
    }
    TT[b.ma] = TT[b.ma] || {}; TT[b.ma].xong = TT[b.ma].xong || Date.now(); TT[b.ma].dang = false; TT[b.ma].buoc = 0; luuTT();
    S.xongBuoi = true; dungTieng(); veBuoc(); cuonDau();
  }

  /* ════════════════════ BẤM ════════════════════ */
  function bam(ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el || el.disabled) return;
    var act = el.getAttribute('data-act'), qma = el.getAttribute('data-q');
    if (act === 'xung') { ls('tuhoc:xung:' + M10, el.getAttribute('data-v')); CN_TAI = false; napJ(); return veLai(); }
    if (act === 'nhanh') { ls('tuhoc:nhanh:' + M10, el.getAttribute('data-v')); if (S && S.hoiNhanh) { S.hoiNhanh = false; veLai(); cuonDau(); return; } return veLai(); }
    if (act === 've-nha') return veNha();
    if (act === 'mo') return moBuoi(el.getAttribute('data-b'));
    if (act === 'on-buoi') return moBuoi(el.getAttribute('data-b'), 'hoc');
    if (act === 'on-nhanh') return moOnNhanh();
    if (act === 'lam-sai') return moLamSai();   /* VA-THLAISAI ① */
    if (act === 'xep') return moXep();
    if (act === 'xep-bo') { var mb = xepMay(); mb.bo_qua = Date.now(); luuXep(mb); return veNha(); }
    if (!S) return;
    if (act === 'can-de') {
      if (daBaoDe()) return;
      if (nop('gth00', 'can_de', 0, 1, { nguon: 'tu-hoc', tu: el.getAttribute('data-tu') || '', xung: xung() || null, t1: S.kq ? S.kq.t1 : null }))
        ls('tuhoc:canDe:' + M10, String(Date.now()));
      return veLai();
    }
    if (S.bx) {
      if (act === 'xep-bat') { S.i = 0; S.t0 = Date.now(); return veXep(); }
      if (act === 'toc') { doiToc(); return veXep(); }
      if (act === 'xep-xem') { S.xemLai = true; return veXep(); }
      if (act === 'xep-nghe') {
        var qx = S.ds[S.i]; if (!qx || qx.ma !== qma || S.kq || (S.nghe[qma] || 0) >= (+S.bx.nghe_toi_da || 2)) return;
        S.nghe[qma] = (S.nghe[qma] || 0) + 1; nghe1(qx.tieng.file); return veXep();
      }
      if (act === 'xep-chon') {   /* VA-GOITUHOC-SOI8-27-11: chạm = chọn (đổi được), chưa sang câu */
        var qc = S.ds[S.i]; if (!qc || qc.ma !== qma || S.kq || S.giua) return;   /* chỉ câu đang hiện — không quay lại câu trước */
        if (qc.loai === 'go') S.goX[qma] = '';   /* «Chưa biết» ở câu gõ xoá chữ đã gõ */
        S.chon[qma] = el.getAttribute('data-k'); return veXep();
      }
      if (act === 'xep-tiep') {
        var qt = S.ds[S.i]; if (!qt || qt.ma !== qma || S.kq || S.giua || !S.chon[qma]) return;
        var kk = S.chon[qma];
        if (qt.loai === 'go') {   /* VA-GOITUHOC-XEP2TANG-27-11 */
          var tg = kk === '?' ? '?' : String(S.goX[qma] || '').replace(/\s+/g, ' ').trim().slice(0, 40);
          if (!tg) return;
          S.ans[qma] = { tl: tg, dung: tg !== '?' && chamGo(qt, tg), giay: giay() };
        } else S.ans[qma] = { tl: kk, dung: kk !== '?' && cham(qt, kk), giay: giay() };
        dungTieng(); S.i++;
        if (tangCua(qt) === 1 && (S.i >= S.ds.length || tangCua(S.ds[S.i]) !== 1)) hetTang1();
        else if (S.i >= S.ds.length) xepXong(false);
        veXep(); cuonDau(); return;
      }
      if (act === 'xep-giua-tiep') { if (!S.giua) return; S.giua = false; S.tang = 2; veXep(); cuonDau(); return; }   /* VA-GOITUHOC-XEP2TANG-27-11 */
      if (act === 'xep-dung') { if (!S.giua) return; S.giua = false; xepXong(true); veXep(); cuonDau(); return; }
      return;
    }
    if (act === 'phat') return phatHT();
    if (act === 'toc') return doiToc();
    if (act === 'nghe1') return nghe1(el.getAttribute('data-f'));
    if (act === 'nghe-c') {   /* VA-GOITUHOC-B13DUNG-28-11: đoạn nghe 2 — đếm lượt, tối đa htToiDa trước khi nộp */
      var qn = timCau(qma); if (!qn || S.nopTest) return;
      S.ngheC = S.ngheC || {}; if ((S.ngheC[qma] || 0) >= S.htToiDa) return;
      S.ngheC[qma] = (S.ngheC[qma] || 0) + 1; nghe1(el.getAttribute('data-f')); return veLai();
    }
    if (act === 'chua-biet') {   /* VA-GOITUHOC-B13DUNG-28-11 */
      var qb = timCau(qma); if (!qb || S.mode[qma] !== 'test' || (S.ans[qma] && S.ans[qma].cham)) return;
      S.nhap[qma] = ''; S.xep[qma] = []; S.ans[qma] = { tl: '?', giay: giay() }; return veLai();
    }
    if (act === 'chon') {
      var q = timCau(qma); if (!q) return;
      var a = S.ans[qma]; if (a && a.cham) return;
      var k = el.getAttribute('data-k');
      if ((S.mode[qma] || 'ngay') === 'ngay') S.ans[qma] = { tl: k, dung: cham(q, k), cham: true, giay: giay() };
      else S.ans[qma] = { tl: k, giay: giay() };
      kiemNop(); return veLai();
    }
    if (act === 'kiem') {
      var q2 = timCau(qma); if (!q2 || (S.ans[qma] && S.ans[qma].cham)) return;
      var tl = q2.loai === 'sap_xep' ? (S.xep[qma] || []).map(function (i) { return q2.manh[i]; }) : String(S.nhap[qma] || '');
      if (q2.loai === 'dien' && !chuan(tl, q2)) return;
      S.ans[qma] = { tl: tl, dung: cham(q2, tl), cham: true, giay: giay() };
      kiemNop(); return veLai();
    }
    if (act === 'manh') { var x = S.xep[qma] = S.xep[qma] || [], i2 = +el.getAttribute('data-i'); if (x.indexOf(i2) < 0) x.push(i2); capTest(qma); return veLai(); }   /* capTest: VA-GOITUHOC-B13DUNG-28-11 */
    if (act === 'manh-bo') { (S.xep[qma] || []).splice(+el.getAttribute('data-j'), 1); capTest(qma); return veLai(); }
    if (act === 'manh-xoa') { S.xep[qma] = []; capTest(qma); return veLai(); }
    if (act === 'cham-nhom') {
      var ds = S.b.hieu_y.cau; if (!duTraLoi(ds)) return;
      ds.forEach(function (q3) { var a3 = S.ans[q3.ma]; a3.dung = cham(q3, a3.tl); a3.cham = true; });
      S.chamNhom = true; kiemNop(); return veBuoc();
    }
    if (act === 'nop-test') {
      var lo = S.b, ds2 = dsTest(lo); if (!duTraLoi(ds2)) return;   /* + tao_cau: VA-GOITUHOC-B13DUNG-28-11 */
      ds2.forEach(function (q4) { var a4 = S.ans[q4.ma]; a4.dung = a4.tl !== '?' && cham(q4, a4.tl); a4.cham = true; });
      S.nopTest = true; dungTieng();
      nopPhan('nghe', lo.nghe); nopPhan('doc', lo.doc);
      if (laCC(lo) && (lo.tao_cau || []).length) nopPhan('tao_cau', lo.tao_cau);   /* trước ngon_ngu (phần đánh dấu «đã xong») */
      nopPhan('ngon_ngu', lo.ngon_ngu);
      return veBuoc();
    }
    if (act === 'tiep') {
      if (!buocXong()) return;
      dungTieng();
      if (S.i + 1 < S.steps.length) { S.i++; S.t0 = Date.now(); TT[S.b.ma].buoc = S.i; luuTT(); veBuoc(); cuonDau(); }
      return;
    }
    if (act === 'mau') { S.mau = true; return veBuoc(); }
    if (act === 'xong-buoi') return xongBuoi();
  }
  function go(ev) {
    var t = ev.target; if (!t || !S) return;
    if (t.getAttribute && t.getAttribute('data-o')) { S.nhap[t.getAttribute('data-o')] = t.value; if (S.b) capTest(t.getAttribute('data-o')); }   /* capTest: VA-GOITUHOC-B13DUNG-28-11 */
    if (t.getAttribute && t.getAttribute('data-go')) S.go = t.value;
    if (t.getAttribute && t.getAttribute('data-xgo') && S.bx) {   /* VA-GOITUHOC-XEP2TANG-27-11: gõ = chọn; không vẽ lại (giữ con trỏ) */
      var mx = t.getAttribute('data-xgo'); S.goX[mx] = t.value;
      if (String(t.value).trim()) S.chon[mx] = 'go'; else if (S.chon[mx] === 'go') delete S.chon[mx];
      var nt = ROOT.querySelector('[data-act="xep-tiep"][data-q="' + mx + '"]'); if (nt) nt.disabled = !S.chon[mx];
      var cb = ROOT.querySelector('[data-act="xep-chon"][data-q="' + mx + '"][data-k="?"]');
      if (cb && S.chon[mx] !== '?') { cb.className = 'pa'; cb.setAttribute('aria-pressed', 'false'); }
    }
  }
  function doi(ev) {
    var t = ev.target; if (!t || !S) return;
    if (t.getAttribute && t.getAttribute('data-tick')) S.tick[t.getAttribute('data-tick')] = !!t.checked;
  }
  function phim(ev) {
    var t = ev.target;
    if (ev.key === 'Enter' && t && t.getAttribute && t.getAttribute('data-o')) {
      var b = ROOT.querySelector('[data-act="kiem"][data-q="' + t.getAttribute('data-o') + '"]'); if (b) b.click();
    }
    if (ev.key === 'Enter' && t && t.getAttribute && t.getAttribute('data-xgo')) {
      var b2 = ROOT.querySelector('[data-act="xep-tiep"][data-q="' + t.getAttribute('data-xgo') + '"]'); if (b2 && !b2.disabled) b2.click();
    }
  }

  function loi(t) { ROOT.innerHTML = '<h1>📘 Gói tự học</h1><div class="the canh">' + t + '</div>'; }
  function batDau() {
    ROOT = D.getElementById('th');
    if (!ROOT) return;
    ROOT.addEventListener('click', bam);
    ROOT.addEventListener('input', go);
    ROOT.addEventListener('change', doi);
    ROOT.addEventListener('keydown', phim);
    try { W.addEventListener('online', function () { guiHang(); }); } catch (e) {}
    MA = layMa();
    if (!MA) { loi('Đường dẫn này chưa có thông tin của ' + X() + '. Hãy mở <b>trang tiến bộ</b> bằng link thầy đã gửi, rồi vào mục tự học.<br><br>Chưa là học viên? <a href="/khoa-a0">Xem khoá A0</a> · <a href="https://zalo.me/0982830711" target="_blank" rel="noopener">Nhắn Zalo thầy</a> · <a href="/">Về trang chủ</a>');   /* VA-SOITVTUHOC-AP1-28-11 · ==VA-DUETV4-25-12== lối ra cho khách */ return; }
    M10 = MA.slice(0, 10);
    ls('tuhoc:ma', MA);
    TT = lsJ('tuhoc:tt:' + M10, {}); if (!TT || typeof TT !== 'object') TT = {};
    Promise.all([
      W.fetch('/tu-hoc.json').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
      rpc('gth_quyen_cua_toi', { p_ma: MA })['catch'](function (e) { return { __hong: e.message || 'lỗi mạng' }; }),
      rpc('gth_tien_do', { p_ma: MA })['catch'](function () { return null; })
    ]).then(function (kq) {
      J0 = kq[0]; napJ(); Q = kq[1]; TD = kq[2] && !kq[2].loi ? kq[2] : null;   /* VA-GOITUHOC-SUA3-27-11: J = bản đã thay xưng hô */
      if (Q && Q.__hong) { if (TD && TD.quyen) Q = TD.quyen; else { loi('Chưa kết nối được máy chủ — kiểm tra mạng rồi tải lại trang.<br><span class="mo">(' + esc(Q.__hong) + ')</span>'); return; } }
      if (!Q || Q.loi === 'ma_sai') { loi('Chưa mở được bài bằng đường dẫn này. ' + XH() + ' thử mở lại từ link trang tiến bộ thầy đã gửi. Nếu vẫn chưa được, nhắn thầy hỗ trợ nhé.'); return; }
      veNha();
      noiOn();   /* VA-FOCUSMP2-28-11 */
      guiHang();
    })['catch'](function (e) { loi('Chưa tải được bài — kiểm tra mạng rồi tải lại trang.<br><span class="mo">(' + esc(e && e.message) + ')</span>'); });
  }

  /* ==VA-FOCUSMP2-28-11== ?on=1 / #on: đến từ nút «🔁 Ôn nhanh» của trang tiến bộ → cuộn tới + làm nổi nút Ôn nhanh (câu ôn vẫn do chonOn() ở đây tính) */
  function noiOn() {
    var q = ''; try { q = String(W.location.search || '') + String(W.location.hash || ''); } catch (e) {}
    if (!/([?&]on=1(&|#|$))|(#on$)/.test(q)) return;
    var b = ROOT && ROOT.querySelector('#thHomNay [data-act="on-nhanh"]'); if (!b) return;
    if (!D.getElementById('thNoiOnCss')) { var st = D.createElement('style'); st.id = 'thNoiOnCss';
      st.textContent = '.nut.noiOn{outline:3px solid #ffd54a;outline-offset:3px;box-shadow:0 0 0 7px rgba(255,213,74,.28)}'; (D.head || D.documentElement).appendChild(st); }
    b.classList.add('noiOn');
    try { b.scrollIntoView({ block: 'center' }); } catch (e) {}
  }

  /* ==VA-FOCUSMP-28-11== cửa cho TRANG TIẾN BỘ (chế độ tập trung lớp miễn phí): việc «Hôm nay» tính bằng CHÍNH các hàm của thẻ ☀️ Hôm nay
     (buoiTiep · chonOn · coXep · daBatDau · daXong), cùng TT trên máy (tuhoc:tt:<10 ký tự mã>) — không phải luật thứ hai.
     Ở tu-hoc.html (ROOT có) trả null: không đụng trạng thái app đang chạy. */
  function homNay(j0, td, ma) {
    if (ROOT || !j0 || !hopMa(ma)) return null;
    MA = String(ma).trim(); M10 = MA.slice(0, 10);
    TT = lsJ('tuhoc:tt:' + M10, {}); if (!TT || typeof TT !== 'object') TT = {};
    J0 = j0; napJ(); TD = td && !td.loi ? td : null;
    var b = buoiTiep(), t = b && TT[b.ma];
    return {
      chon: !!(J.bai_xep && !coXep() && !xepMay().bo_qua && !daBatDau()),   /* = điều kiện thẻ «🧭 Bắt đầu đúng chỗ» của veNha */
      daXep: coXep(),   /* VA-FOCUSMP2-28-11: bài tìm buổi học đã làm thật (máy này hoặc máy chủ) */
      phutXep: (J.bai_xep && J.bai_xep.phut) ? String(J.bai_xep.phut) : '',
      buoi: b ? { ma: b.ma, so: b.so, ten: b.tieu_de, phut: b.phut ? String(b.phut) : '', dang: !!(t && t.dang && +t.buoc > 0 && !t.xong) } : null,
      xongChang: !b && !!(J.cuoi_chang && daXong(J.cuoi_chang.ma)),
      hetBuoi: !b && DS.length > 0 && DS.every(function (x) { return daXongMo(x.ma); }),
      on: chonOn().length,
      xong: DS.filter(function (x) { return daXong(x.ma); }).map(function (x) { return x.ma; })
    };
  }

  /* cửa cho bài kiểm (t_tuhoc_trang.js) — không dùng trong trang */
  W.__tuHoc = {
    cham: cham, chuan: chuan, moKhoa: function (bai) { return moKhoa(timBuoi(bai)); }, chonOn: function (t) { return chonOn(t); }, hang: hang, guiHang: guiHang, moBuoi: moBuoi, veNha: veNha,
    S: function () { return S; }, Q: function () { return Q; }, TT: function () { return TT; }, urlTieng: urlTieng, maLuot: maLuot,
    xepNhanh: xepNhanh, moToi: function () { return moToi(); }, quaXep: function (bai) { return quaXep(bai); },
    chamGo: chamGo, coNhac: function (k) { return coNhac(k); }, laTkThu: laTkThu, laChang1: laChang1, duocHoc: duocHoc, xepLamLai: function () { return xepLamLai(); }, moXep: function () { return moXep(); },
    homNay: homNay   /* VA-FOCUSMP-28-11: trang tiến bộ gọi */
  };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', batDau); else batDau();
})();
