/* =====================================================================
   uu-dai.js — bậc thang ưu đãi "Gia đình đồng hành"
   Thể lệ: _Chung/CHUONG TRINH GIOI THIEU - Gia dinh dong hanh.md, Phần A mục 2

   ⚠ CHỖ DỄ VIẾT SAI NHẤT CỦA CẢ CHƯƠNG TRÌNH
   Mỗi bạn tính theo THỨ TỰ CỦA CHÍNH BẠN ĐÓ, không tính lại từ đầu.
   5 bạn = 200 + 200 + 250 + 250 + 300 = 1.200.000đ
   KHÔNG phải "đủ 5 bạn thì cả 5 đều 300k" (= 1.500.000đ — sai 300k).

   File này được cả trang phụ huynh lẫn bài kiểm node dùng chung.
   Đừng chép lại công thức ở nơi khác: hai nơi là sẽ có ngày lệch.
   ===================================================================== */
(function (root) {
  'use strict';

  /* Mức giảm cho BẠN THỨ k (k đếm từ 1). */
  function mucGiamBanThu(k) {
    k = Math.floor(Number(k));
    if (!(k >= 1)) return 0;
    if (k <= 2) return 200000;   // bạn thứ 1–2
    if (k <= 4) return 250000;   // bạn thứ 3–4
    return 300000;               // bạn thứ 5 trở đi
  }

  /* Tổng ưu đãi khi đã giới thiệu được n bạn (đã xác nhận đủ 2 buổi). */
  function tongUuDai(n) {
    n = Math.floor(Number(n));
    if (!(n >= 1)) return 0;
    var tong = 0;
    for (var k = 1; k <= n; k++) tong += mucGiamBanThu(k);
    return tong;
  }

  /* Mức giảm của bạn TIẾP THEO khi đang có n bạn — thứ khiến bậc thang
     có tác dụng, nên trang phụ huynh phải hiện nó. */
  function mucGiamBanTiepTheo(n) {
    n = Math.floor(Number(n));
    if (!(n >= 0)) n = 0;
    return mucGiamBanThu(n + 1);
  }

  /* 1200000 → "1.200.000đ" */
  function dinhDangTien(v) {
    return String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
  }

  var api = {
    mucGiamBanThu: mucGiamBanThu,
    tongUuDai: tongUuDai,
    mucGiamBanTiepTheo: mucGiamBanTiepTheo,
    dinhDangTien: dinhDangTien
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.UuDai = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
