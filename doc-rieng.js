/* ==VA-TUDOCSAI-24-12== doc-rieng.js: chữ viết giống mà đọc khác theo Unit (trang Ôn trường · game từ vựng · bài giáo viên giao).
   Mặc định mọi trang phát us_<chữ>.mp3. Unit nào cần cách đọc khác thì thêm một dòng «G<lớp>U<unit>|<chữ>»: tên file tiếng.
   Tiếng: sinh_tu_docsai.py. Trang nạp: on-truong.html · game-tu-vung.html · lam-bai.html (gvpt.js). */
window.__docRieng = {
  'G6U7|live': 'us_live_adj.mp3',
  'G8U10|live': 'us_live_adj.mp3',
  'G10U3|live': 'us_live_adj.mp3',
  'G9U8|estimate': 'us_estimate_v.mp3',
  'G10U2|estimate': 'us_estimate_v.mp3',
  'G3U7|close': 'us_close_v.mp3',
  'G12U8|house': 'us_house_v.mp3',
  'G4U8|IT': 'us_it_tinhoc.mp3',
  'G7U3|donate': 'us_donate_am2.mp3',
  'G10U4|donate': 'us_donate_am2.mp3'
};
window.__docTep = function (bai, chu) { var b = window.__docRieng, k = bai + '|' + chu; return Object.prototype.hasOwnProperty.call(b, k) ? b[k] : null; };
