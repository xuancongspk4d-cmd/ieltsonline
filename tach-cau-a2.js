/* ==VA-TACHCAU-26-12== SO CÂU CHỌN VỚI CÂU CHỌN · dùng chung cho trang tiến bộ và báo cáo (việc 4, gói V3, nối tiếp T4)
   Bài Nghe Nói: câu phải tự gõ từ là 2% ở Chương 1, 52% ở Chương 4 (lớp 26092, câu đã trả lời trên lớp). Gộp hai loại thì số phần trăm chung tụt dù con vẫn chọn đúng như cũ,
   phụ huynh đọc ra «con kém đi». Nên: chỉ so câu chọn với câu chọn, câu trả lời ĐẦU TIÊN, dưới 8 câu mỗi bên thì không so, lệch dưới 15 điểm là «giữ mức».
   Bảng loại câu: dang-cau-a2.json (sinh_dang.py). Không tải được bảng thì KHÔNG in so sánh nào (thà thiếu còn hơn sai). Chỉ khoá A2. */
(function () {
  var W = window, D = document; if (W.__tachCau) return;
  var IT = 8, LECH = 15, P = null;
  function bang() { return P || (P = fetch('dang-cau-a2.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && j.dang || null; })['catch'](function () { return null; })); }
  function dem(cau, dang) { var o = { c: { d: 0, s: 0 }, g: { d: 0, s: 0 } };
    (cau || []).forEach(function (r) { var k = dang && dang[r[0]] && dang[r[0]][String(r[1])]; if (!k || typeof r[2] !== 'boolean') return; o[k].s++; if (r[2]) o[k].d++; }); return o; }
  function pt(x) { return Math.round(100 * x.d / x.s); }
  function so(a, b) { if (!a || !b || a.s < IT || b.s < IT) return null; var l = pt(b) - pt(a); return { truoc: pt(a), nay: pt(b), chu: Math.abs(l) < 5 ? 'giữ mức' : Math.abs(l) < LECH ? 'chênh nhỏ, coi như giữ mức' : l > 0 ? 'tiến lên' : 'thấp hơn trước' }; }
  /* trang tiến bộ (thẻ «Dành cho phụ huynh»): g = kn_cau_cua_con, g.cau = [bài, câu, đúng lần đầu, giờ lần đầu, …] → W.__tachCau.ph = các dòng in ra; trang tự đọc mỗi giây.
     4 bài gần nhất với 4 bài trước: đủ cả nghe, đọc, từ vựng, ngữ pháp nên không lệch theo kiểu bài (đo lớp 26092: báo «thấp hơn» 18/156 lượt; cách cũ 2 buổi với 2 buổi báo tụt 68/179).
     CACH 'dau' = lần trả lời đầu tiên (bản A) · 'cuoi' = lần cuối, sau khi đã làm lại ở nhà (bản B, gần như em nào cũng 97%, không so được). */
  var K = 4, CACH = W.__tachCach || 'dau', LOI = CACH === 'cuoi' ? 'đúng sau khi làm lại' : 'đúng ngay lần đầu', HET = '2027-02-01';
  function tien(g) { return bang().then(function (dang) { if (!dang || !g || !g.cau) return;
    var B = {}; g.cau.forEach(function (r) { if (!/^A2(LS|RW)C\d+L\d$/.test(r[0])) return; var x = B[r[0]] = B[r[0]] || { t: r[3], cau: [] }; if (String(r[3]) < String(x.t)) x.t = r[3]; x.cau.push(CACH === 'cuoi' ? [r[0], r[1], r[4]] : r); });
    var k = Object.keys(B).sort(function (p, q) { return String(B[p].t) < String(B[q].t) ? -1 : 1; }), gom = function (l) { return dem([].concat.apply([], l.map(function (x) { return B[x].cau; })), dang); };
    var ds = [], n = gom(k.slice(-K)), s = k.length >= 2 * K ? so(gom(k.slice(-2 * K, -K)).c, n.c) : null;
    if (s) ds.push('📈 Câu chọn đáp án, ' + LOI + ': ' + K + ' bài gần nhất <b>' + s.nay + '%</b> · ' + K + ' bài trước <b>' + s.truoc + '%</b> (' + (/^chênh nhỏ/.test(s.chu) ? 'chưa đủ chênh để nói con tiến hay lùi' : s.chu) + ')');   /* ==VA-X2T8-31-12== ③ chỉ đổi chữ trang tiến bộ, báo cáo giữ nguyên */
    else if (k.length >= K && n.c.s >= IT) ds.push('📈 Câu chọn đáp án, ' + LOI + ': ' + K + ' bài gần nhất <b>' + pt(n.c) + '%</b>');
    if (k.length >= K && n.g.s >= IT) ds.push('✍️ Câu phải tự gõ từ: ' + (CACH === 'cuoi' ? 'đúng' : 'đúng ngay') + ' <b>' + n.g.d + '/' + n.g.s + '</b> câu <span class="tbNho">(khó hơn câu chọn)</span>');
    if (ds.length && CACH === 'dau' && new Date().toISOString() < HET) ds.push('<span class="tbNho">ℹ️ Từ cuối tháng 12/2026 trang chỉ tính lần trả lời đầu tiên. Trước đó tính cả lần sửa lại, nên số cũ thường cao hơn.</span>');
    W.__tachCau.ph = ds; }); }
  /* báo cáo: kq = kết quả của năm lượt hỏi, kq[0] số chính, kq[4][0].cau = câu trong kỳ; hoi(dot) hỏi kỳ khác → thêm kq[5] = { nay, truoc, so } */
  function kyTruoc(kq, hoi) { var s = kq[0]; if (Array.isArray(s)) s = s[0]; var g = kq[4] && kq[4][0]; if (Array.isArray(g)) g = g[0];
    if (!s || !g || !Array.isArray(g.cau) || !g.cau.some(function (r) { return /^A2/.test(r[0]); })) return kq;
    var cho = s.dot > 1 ? Promise.race([hoi(s.dot - 1), new Promise(function (r) { setTimeout(function () { r(null); }, 15000); })])['catch'](function () { return null; }) : Promise.resolve(null);
    return Promise.all([bang(), cho]).then(function (x) { var t = x[1] && x[1][0]; if (Array.isArray(t)) t = t[0]; var nay = dem(g.cau, x[0]), tr = t && Array.isArray(t.cau) && t.dot === s.dot - 1 ? dem(t.cau, x[0]) : null;
      kq[5] = { nay: nay, truoc: tr, so: tr ? so(tr.c, nay.c) : null }; return kq; }); }
  function dongBaoCao(t) { var d = []; if (!t) return d; if (t.so) d.push('Câu chọn đáp án, đúng ngay: kỳ trước ' + t.so.truoc + '% → ' + t.so.nay + '% · ' + t.so.chu);
    if (t.nay && t.nay.g.s >= IT) d.push('Câu phải tự gõ từ: đúng ngay ' + t.nay.g.d + '/' + t.nay.g.s + ' câu' + (t.truoc && t.truoc.g.s ? ' (kỳ trước ' + t.truoc.g.d + '/' + t.truoc.g.s + ')' : '')); return d; }
  W.__tachCau = { ban: 'VA-TACHCAU-26-12', dem: dem, so: so, tien: tien, kyTruoc: kyTruoc, dongBaoCao: dongBaoCao };
})();
