/* mau-ph.js — ==VA-MAUPH-26-09== · DỮ LIỆU MẪU cho ảnh minh hoạ trong huong-dan-phu-huynh.html
 *
 * Thầy 26/09: «trong link hướng dẫn mà chụp lại ảnh của link tiến bộ và syllabus phụ huynh học sinh nhìn vào sẽ dễ hình
 * dung hơn nhé.» Ảnh chụp tĩnh thì cũ đi mỗi lần trang đổi, và chụp trang của một em THẬT là đưa tên + điểm của em ấy cho
 * mọi phụ huynh xem. Nên trang hướng dẫn nhúng CHÍNH trang thật (tien-bo.html · syllabus-a2.html) với ?mau=1, và file này
 * thay máy chủ bằng một bạn mẫu bịa ra: «Minh An (bạn mẫu)».
 *
 * Nạp bằng một dòng ở đầu <head> hai trang ấy — CHỈ khi địa chỉ có ?mau=1 (không có thì không tải file này):
 *   <script>if(/[?&]mau=1(&|$)/.test(location.search))document.write('<script src="mau-ph.js"><\/script>')</script>
 *
 * ⚠ CHỈ ĐỌC, KHÔNG ĐỤNG GÌ: mọi lời gọi /rest/v1/ trả dữ liệu mẫu ngay tại máy — không đọc, không ghi máy chủ; localStorage
 *   và sessionStorage bị khoá ghi (trang mẫu nằm trong khung của trang hướng dẫn, cùng máy phụ huynh — đừng để nó nhớ gì).
 * ⚠ Số câu dùng ĐÚNG danh mục câu chính (CHINH trong tien-bo.html · chinh_tq.json) của A2 LS Ch1 L1/L2 — dùng mã khác
 *   thì trang tính «10 câu chưa làm» và vẽ nút «Làm lại 10 câu» lên một bài 100% (đo 26/09 trên trang thật).
 */
(function () {
  if (!/[?&]mau=1(&|$)/.test(location.search)) return;
  window.__MAU = 1;
  /* khung minh hoạ nằm trên trang hướng dẫn gửi cho mọi phụ huynh → giấu dòng Meeting ID · Passcode Zoom (.zinfo, syllabus) */
  try { document.write('<style>.zinfo{display:none!important}</style>'); } catch (e) {}
  function cau(bai, ds, sai) {
    return ds.map(function (q) { return { bai: bai, q: q, ok: sai.indexOf(q) < 0, ngay: '2026-10-03' }; });
  }
  var L1 = ['1','2','3','4','17','20','21','22','23','24','25','29','30','31'];
  var L2 = ['5','6','7','8','9','10','11','12','13','14','16','28','29','30','31','32','33','34','35','36'];
  var D = {
    ten: 'Minh An (bạn mẫu)', lop: 'A2-99999', lop_truong: null,
    tq_bai_lop: ['A2LSC1L1', 'A2LSC1L2'],
    tq_buoi: [{ ngay: '2026-09-30', bai: 'A2LSC1L1', so_cau: 14, so_dung: 12 },
              { ngay: '2026-10-03', bai: 'A2LSC1L2', so_cau: 20, so_dung: 20 }],
    tq_cau: cau('A2LSC1L1', L1, ['23', '30']).concat(cau('A2LSC1L2', L2, [])),
    tq_chua: [], tq_luot_nha: { tong: 2 }, tq_da_tu_sua: []
  };
  var HB = { co: true, vi: 'co', so_du: 140, san: 2500, so_ngay: 3, tong: 140,
             viec: [{ bai: 'A2LSC1L1', loai: 'tu' }, { bai: 'A2LSC1L2', loai: 'dung100' }, { bai: 'A2LSC1L2', loai: 'tu' }] };
  /* &truoc=1 → cảnh TRƯỚC BUỔI 1: chưa bài nào, ví chưa mở (khung minh hoạ mục ① của trang hướng dẫn) */
  if (/[?&]truoc=1(&|$)/.test(location.search)) {
    D.tq_bai_lop = []; D.tq_buoi = []; D.tq_cau = []; D.tq_luot_nha = { tong: 0 };
    HB = { co: false, vi: 'chua co vi', viec: [] };
  }
  var goc = window.fetch;
  window.fetch = function (u) {
    var s = String((u && u.url) || u);
    if (s.indexOf('/rest/v1/') < 0) return goc.apply(this, arguments);
    var j = /tien_bo_cua_con/.test(s) ? D
          : /hb_diem_cua_con/.test(s) ? HB
          : /\/classes\?/.test(s) ? [{ tra_phi: true }]
          : /\/rpc\//.test(s) ? null : [];
    return Promise.resolve(new Response(JSON.stringify(j), { status: 200, headers: { 'Content-Type': 'application/json' } }));
  };
  try { Storage.prototype.setItem = function () {}; Storage.prototype.removeItem = function () {}; } catch (e) {}
})();
