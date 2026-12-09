/* bang-chung-a1.js — BẢN A1, SINH TỰ ĐỘNG từ bang-chung-a2.js bằng _Chung/ma nguon (deck Tong Quat)/sinh_bangchung_a1.py — ĐỪNG sửa tay.
 * ==VA-KDA1-24-11== · gốc: LUỒNG TÍNH BẰNG CHỨNG KỸ NĂNG CHUNG (khoá A2) · ==VA-LUONGBC-04-11==
 * Theo _Chung/LUAT BANG CHUNG KY NANG A2 (04-11).md (bản 2). MỌI màn hình (bảng thầy, sau này trang em / phụ huynh) gọi CÙNG hàm này.
 *   BangChung.tinh({ subs, ky, npBai, now, baiLop }) → { em: { <student_id>: { cot: {...}, ... } }, chatLuong: {...} }
 *   subs   : dòng submissions [{student_id, lesson, items, created_at}]
 *   ky     : ky-cau-a2.json .ky  ({bài: {q: kỹ năng}})
 *   npBai  : {id câu ngân ngữ pháp: bài dạy}  (ngan-np-a2.json)
 *   baiLop : danh sách bài lớp đã học trong cửa sổ (điểm bắt buộc)
 * Không đọc mạng, không đụng DOM — chạy được trong node (bài kiểm) và trong trang.
 */
(function (goc) {
  'use strict';
  var CUA = 42 * 864e5;                       /* cửa sổ 6 tuần */
  var MIN_CAU_DIEM = 2, PHU = 2 / 3;          /* độ phủ: ≥ 2/3 điểm bắt buộc có ≥ 2 câu độc lập */
  var NG_CAU = 20, NG_NGUON = 2;              /* sơ bộ câu trắc nghiệm */
  var LECH_TN = 20, LECH_TASK = 2;            /* kiểm độ lệch (quy tắc vận hành ban đầu) */
  var COT_TN = { nghe: 'Nghe', doc: 'Đọc', tv_nb: 'Nhận biết từ', np_nb: 'Nhận biết cấu trúc', viet_tn: 'Viết (trắc nghiệm)' };
  var COT_TASK = { noi: 'Nói theo chủ đề', pa: 'Phát âm trong bài nói', tv_dung: 'Dùng từ khi nói', viet: 'Viết', np_dung: 'Dùng cấu trúc khi viết' };
  var KY_COT = { nghe: 'nghe', doc: 'doc', tv: 'tv_nb', np: 'np_nb', viet: 'viet_tn' };

  function thoi(x) { var t = Date.parse(x); return isNaN(t) ? 0 : t; }
  function ngayKey(t) { return new Date(t + 7 * 36e5).toISOString().slice(0, 10); }
  function dkChuan(v) { return v === 'mot_minh' || v === 'doc_lap' ? 'doc_lap' : v === 'co_giup' ? 'co_giup' : 'chua_ro'; }

  /* ── bước 1–2: chuẩn hoá mọi câu trả lời / nhiệm vụ ── */
  function chuanHoa(subs, ky, npBai, cl) {
    var cau = [], task = [], luotDa = {};
    (subs || []).forEach(function (r) {
      var L = String(r.lesson || ''), it = Array.isArray(r.items) ? r.items : [], sid = r.student_id;
      if (!sid) return;
      var tNhan = thoi(r.created_at);
      /* bài đo nhanh */
      var dn = /^DONHANH-(TV|NP)-A1C(\d)$/.exec(L);
      if (dn) {
        var l = it[0] && it[0].luot;
        if (l) { var kk = sid + '|' + l; if (luotDa[kk]) { cl.trung++; return; } luotDa[kk] = 1; }
        it.forEach(function (x) {
          if (typeof x.ok !== 'boolean' || !x.q) return;
          var bai = dn[1] === 'TV' ? x.bai : (npBai[String(x.q).split(':')[0]] || null);
          if (!bai) { cl.khongKhop++; return; }
          var col = dn[1] === 'TV' ? 'tv_nb' : 'np_nb';
          cau.push({ sid: sid, col: col, ma: x.q, muc: col + ':' + bai, bai: bai, ok: x.ok, t: thoi(x.xong) || tNhan,
                     dk: dkChuan(x.dk), bc: x.o === 'lop' ? 'lop' : 'nha', goiYXem: !!x.da_xem, nguon: bai, lan: 'donhanh' });   /* nguồn = bài NỘI DUNG (mở lại cùng đề không thành nguồn mới) */
        });
        return;
      }
      /* ==VA-KHOIDONG-04-11== bài khởi động cá nhân đầu buổi (khoi-dong-a2.html): câu MỚI theo kỹ năng yếu nhất, làm trên lớp, một lần */
      if (/^KHOIDONG-A1-/.test(L) || /^BAIRIENG-A1/.test(L)) {   /* ==VA-BAIRIENG-04-11== bài riêng 5 câu trong Bài tập về nhà — cùng khuôn, làm ở nhà */
        var lk = it[0] && it[0].luot;
        if (lk) { var kk2 = sid + '|' + lk; if (luotDa[kk2]) { cl.trung++; return; } luotDa[kk2] = 1; }
        it.forEach(function (x) {
          if (typeof x.ok !== 'boolean' || !x.q || !x.bai) return;
          var col = KY_COT[x.ky]; if (!col) { cl.khongKhop++; return; }
          cau.push({ sid: sid, col: col, ma: /^np-/.test(String(x.q)) ? String(x.q) : 'KD#' + x.q, muc: col + ':' + x.bai,   /* VA-KDSOI5-04-11: câu ngân ngữ pháp giữ CÙNG mã với bài đo nhanh */
                     bai: x.bai, ok: x.ok, t: thoi(x.xong) || tNhan,
                     dk: dkChuan(x.dk), bc: x.o === 'nha' ? 'nha' : 'lop', goiYXem: false, nguon: x.bai, lan: 'khoidong' });
        });
        return;
      }
      /* câu trong bài học */
      var m = /^(A1(LS|RW)(?:C\d+L\d+|MID|FIN))(-.*)?$/.exec(L);
      if (m) {
        var bai2 = m[1], nha = /NHA/i.test(m[3] || '');
        it.forEach(function (x) {
          if (typeof x.ok !== 'boolean' || x.q == null || x.q === 'poll') return;
          var q = String(x.q), k = (ky[bai2] || {})[q];
          if (!k) { cl.khongKhop++; return; }
          if (k === 'chua_phan_loai') { cl.chuaPhanLoai++; return; }
          if (k === 'skill') { cl.skill++; return; }
          if (k === 'bo') return;
          var col = KY_COT[k]; if (!col) { cl.khongKhop++; return; }
          cau.push({ sid: sid, col: col, ma: bai2 + '#' + q + '@p1', muc: col + ':' + bai2, bai: bai2, ok: x.ok, t: tNhan,
                     dk: dkChuan(x.dk), bc: nha ? 'nha' : 'lop', goiYXem: false, nguon: bai2 });
        });
        return;
      }
      /* nhiệm vụ nói / viết có chấm */
      var n = /^NOICHAM-(A1(LS|RW)(?:C\d+L\d+|MID|FIN))(-C(\d+))?(-LOP)?/.exec(L), v = /^BOARD-(A1(LS|RW)(?:C\d+L\d+|MID|FIN))-VIETCHAM$/.exec(L);
      var vt = /^VIETTUAN-A1-c(\d)[ab]$/.exec(L);   /* ==VA-VIETTUAN-04-11== đề viết tuần máy chấm → nhiệm vụ viết, nguồn chấm máy */
      if (vt) v = [L, 'A1RWC' + vt[1] + 'L2'];
      if (n || v) {
        var x0 = it[0] || {}, d = Number(x0.diem);
        if (!isFinite(d)) { cl.khongKhop++; return; }
        var tk = { sid: sid, loai: n ? 'noi' : 'viet', ma: L.replace(/-LOP$/, ''), bai: (n || v)[1], t: thoi(x0.xong) || tNhan, diem: d, tc: x0.tc || {},
                   dk: dkChuan(x0.dk), bc: (n && n[5]) || x0.o === 'lop' ? 'lop' : 'nha', nguonCham: x0.may ? 'may' : 'thay', khongTinh: d === 0 || x0.khong_tinh === true };
        if (tk.khongTinh) cl.khongTinh++;
        task.push(tk);
      }
    });
    return { cau: cau, task: task };
  }

  /* ── bước 3: tiếp xúc (đã xem đáp án trước thời điểm trả lời) + khử trùng câu lặp ── */
  function tiepXuc(cau) {
    var nhom = {};
    cau.forEach(function (c) { var k = c.sid + '|' + c.ma; (nhom[k] = nhom[k] || []).push(c); });
    Object.keys(nhom).forEach(function (k) {
      nhom[k].sort(function (a, b) { return a.t - b.t; });
      var nk = nhom[k].length;
      nhom[k].forEach(function (c, i) { c.tx = (i === 0 && !c.goiYXem) ? 'chua_xem' : 'da_xem'; c.dau = i === 0; c.cuoiCung = i === nk - 1; });   /* VA-BCSUA-04-11 */
    });
  }

  /* ── bước 4–5 cho cột trắc nghiệm ── */
  function cotTN(ds, col, batBuoc, now) {
    function gom(loc) {
      var diem = {}, nguon = {}, tuan = {}, cuoi = 0, so = 0;
      ds.forEach(function (c) {
        if (!loc(c)) return;
        var p = diem[c.muc] = diem[c.muc] || { dung: 0, tong: 0 };
        p.tong++; if (c.ok) p.dung++; so++;
        nguon[c.nguon] = 1; tuan[Math.floor(c.t / (7 * 864e5))] = 1; if (c.t > cuoi) cuoi = c.t;
      });
      return { diem: diem, so: so, nguon: Object.keys(nguon).length, tuan: Object.keys(tuan).length, cuoi: cuoi };
    }
    var trong = function (c) { return c.t >= now - CUA; };
    /* ==VA-BCCHUARO-04-11== thầy 04/11 (ảnh bảng: «sau chừng đó bài mà chưa bạn nào đủ thì phải thay đổi cách tính»): bằng chứng = lần làm ĐẦU, chưa xem đáp án,
       và KHÔNG có dấu hiệu trợ giúp (dieu_kien ≠ co_giup). Bài cũ «chưa rõ điều kiện» (trên lớp làm trước khi thầy công bố, ở nhà) ĐƯỢC tính; em tự khai «có giúp» thì không. */
    var E = gom(function (c) { return trong(c) && c.dk !== 'co_giup' && c.tx === 'chua_xem'; });
    var R = gom(function (c) { return trong(c) && c.dau; });                                       /* tham khảo: lần đầu mỗi câu, mọi điều kiện */
    /* ==VA-BCSUA-04-11== thầy 04/11 (Thế Hải: bảng 41% · trang tiến bộ 86%): thêm số «sau khi sửa» = câu trả lời CUỐI mỗi câu (sau 🔍/🎧, công bố, làm lại ở nhà).
       Chỉ để thầy thấy khoảng cách lần đầu ↔ cuối; KHÔNG vào mức kỹ năng. */
    var S = gom(function (c) { return trong(c) && c.cuoiCung; });
    var cu = ds.some(function (c) { return !trong(c); });
    var bb = batBuoc, duPhu = 0;
    bb.forEach(function (b) { var p = E.diem[col + ':' + b]; if (p && p.tong >= MIN_CAU_DIEM) duPhu++; });
    var phuOk = bb.length > 0 && duPhu >= Math.ceil(PHU * bb.length);
    var trangThai = 'chua_du', co = [];
    if (E.so >= NG_CAU && E.nguon >= NG_NGUON && phuOk) {
      trangThai = 'so_bo';
      /* ==VA-BCLECH-04-11== đo thật lớp A2-26092: so lệch giữa các BÀI làm gần như mọi em bị «cần xác minh» — các bài khác độ khó, không phải nhiệm vụ
         TƯƠNG ĐƯƠNG (LUẬT §4 chỉ cho so giữa nhiệm vụ tương đương). Chưa có nhãn độ khó → KHÔNG so lệch ở cột trắc nghiệm. */
      if (E.nguon >= 3 && E.tuan >= 2) trangThai = 'nhat_quan';
    }
    /* ==VA-BCSOI4-04-11== thầy chốt 04/11 (soi lần 4): gộp theo CÂU (không trung bình theo bài — bài 2 câu không nặng ngang bài 12 câu);
       số chính chỉ có khi ĐẠT Sơ bộ (trước đây chỉ cần đủ phủ → cột 2 câu hiện 0%/100%). dungDau = số câu đúng lần đầu, luôn có, để ghi «0/2 — chưa kết luận». */
    var dungDau = Object.keys(E.diem).reduce(function (s, k) { return s + E.diem[k].dung; }, 0);
    var muc = trangThai !== 'chua_du' && E.so ? dungDau / E.so * 100 : null;
    var canPhu = Math.ceil(PHU * bb.length);
    var thieu = trangThai !== 'chua_du' ? null : { cau: Math.max(0, NG_CAU - E.so), nguon: Math.max(0, NG_NGUON - E.nguon), phu: duPhu < canPhu ? duPhu + '/' + bb.length + ', cần ' + canPhu + '/' + bb.length : '' };
    return { ten: COT_TN[col], loai: 'tn', trangThai: trangThai, canCapNhat: cu && trangThai === 'chua_du', co: co,
             docLap: { so: E.so, dung: dungDau, nguon: E.nguon, phu: duPhu + '/' + bb.length, muc: muc, diem: E.diem, cuoi: E.cuoi }, thieu: thieu,
             thamKhao: { so: R.so, dung: Object.keys(R.diem).reduce(function (s, k) { return s + R.diem[k].dung; }, 0), nguon: R.nguon, cuoi: R.cuoi },
             sauSua: { so: S.so, dung: Object.keys(S.diem).reduce(function (s, k) { return s + S.diem[k].dung; }, 0) } };
  }

  /* ── cột nhiệm vụ (nói / viết / phát âm / dùng từ / dùng cấu trúc) ── */
  function giaTri(t, col) {
    if (col === 'noi' || col === 'viet') return t.diem;
    var k = col === 'pa' ? 'pa' : col === 'tv_dung' ? 'tv' : 'np';
    var v = Number(t.tc[k]); return isFinite(v) ? v * 4 : null;       /* tiêu chí /2,5 → /10 */
  }
  function cotTask(ts, col, now) {
    var loai = col === 'viet' || col === 'np_dung' ? 'viet' : 'noi';
    var hop = ts.filter(function (t) { return t.loai === loai && !t.khongTinh && giaTri(t, col) != null; });
    var trong = function (t) { return t.t >= now - CUA; };
    function gom(loc) {
      var ma = {}, ngay = {}, vals = {}, cuoi = 0;
      hop.forEach(function (t) { if (!trong(t) || !loc(t)) return; if (ma[t.ma]) return; ma[t.ma] = 1; ngay[ngayKey(t.t)] = 1;
        (vals[t.nguonCham] = vals[t.nguonCham] || []).push(giaTri(t, col)); if (t.t > cuoi) cuoi = t.t; });
      var all = [].concat(vals.thay || [], vals.may || []);
      return { so: Object.keys(ma).length, ngay: Object.keys(ngay).length, vals: vals, tb: all.length ? all.reduce(function (a, b) { return a + b; }, 0) / all.length : null, cuoi: cuoi };
    }
    var E = gom(function (t) { return t.dk !== 'co_giup'; }), R = gom(function () { return true; });   /* VA-BCCHUARO-04-11 */
    var trangThai = 'chua_du', co = [];
    /* ==VA-BCLECH-04-11== đo thật: thu âm trên lớp dồn vào MỘT buổi → không em nào đủ «2 ngày». Sơ bộ = ≥ 2 nhiệm vụ khác nhau; nhất quán mới cần ≥ 3 ở ≥ 2 ngày. */
    if (E.so >= 2) {
      trangThai = 'so_bo';
      if (E.so >= 3 && E.ngay >= 2) {
        var lech = Object.keys(E.vals).some(function (k) { var a = E.vals[k]; return a.length >= 2 && Math.max.apply(null, a) - Math.min.apply(null, a) > LECH_TASK; });
        if (lech) co.push('can_xac_minh'); else trangThai = 'nhat_quan';
      }
    }
    var khongTinh = ts.filter(function (t) { return t.loai === loai && t.khongTinh && trong(t); }).length;
    return { ten: COT_TASK[col], loai: 'task', trangThai: trangThai, co: co, khongTinh: khongTinh,
             canCapNhat: hop.some(function (t) { return !trong(t); }) && trangThai === 'chua_du',
             docLap: { so: E.so, ngay: E.ngay, tb: trangThai === 'chua_du' || (E.vals.thay && E.vals.may) ? null : E.tb, theoNguon: E.vals, cuoi: E.cuoi },   /* VA-BCSOI4-04-11: có cả điểm thầy lẫn máy → không gộp một trung bình */
             thamKhao: { so: R.so, tb: R.tb, theoNguon: R.vals, cuoi: R.cuoi } };
  }

  function batBuocCot(ky, baiLop, col) {
    return (baiLop || []).filter(function (b) { var m = ky[b] || {}; return Object.keys(m).some(function (q) { return KY_COT[m[q]] === col; }); });
  }

  function tinh(o) {
    var now = o.now || Date.now(), ky = o.ky || {}, cl = { trung: 0, khongKhop: 0, chuaPhanLoai: 0, skill: 0, khongTinh: 0 };
    var d = chuanHoa(o.subs, ky, o.npBai || {}, cl);
    tiepXuc(d.cau);
    var ems = {};
    d.cau.forEach(function (c) { (ems[c.sid] = ems[c.sid] || { cau: [], task: [] }).cau.push(c); });
    d.task.forEach(function (t) { (ems[t.sid] = ems[t.sid] || { cau: [], task: [] }).task.push(t); });
    var ra = {};
    Object.keys(ems).forEach(function (sid) {
      var e = ems[sid], cot = {};
      Object.keys(COT_TN).forEach(function (col) {
        var bb = batBuocCot(ky, o.baiLop, col);
        cot[col] = cotTN(e.cau.filter(function (c) { return c.col === col; }), col, bb, now);
      });
      Object.keys(COT_TASK).forEach(function (col) { cot[col] = cotTask(e.task, col, now); });
      ra[sid] = { cot: cot };
    });
    return { em: ra, chatLuong: cl, moc: 'VA-LUONGBC-04-11', cuaNgay: CUA / 864e5 };
  }

  var API = { tinh: tinh, COT_TN: COT_TN, COT_TASK: COT_TASK, _chuanHoa: chuanHoa };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  goc.BangChung = API;
})(typeof window !== 'undefined' ? window : this);
