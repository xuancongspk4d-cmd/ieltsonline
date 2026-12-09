/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH28-25-11== chia-nhanh-28.js — PHẦN CHUNG của game «Quick Can I or Could you» (GIA 28 · xin phép / nhờ giúp): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-28.html) VÀ deck thầy GIA 28 cùng nạp file này. Sinh bằng sinh_chianhanh28.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"🙋 xin phép · Can I / Could I","luat":"🙋 em muốn TỰ làm (xin phép) → Can I / Could I + V? (May I cũng được): 🙋 drink some water → Can I drink some water?","tu":[["drink some water","Can I / Could I",0],["watch TV","Can I / Could I",0],["look at your photos","Can I / Could I",0],["go home now","Can I / Could I",0],["play outside","Can I / Could I",0],["read your book","Can I / Could I",0],["turn on the light","Can I / Could I",0],["open my present","Can I / Could I",0],["call my mom","Can I / Could I",0],["stay up late","Can I / Could I",0]]},{"so":2,"ten":"🤝 nhờ giúp · Could you / Can you","luat":"🤝 em nhờ NGƯỜI KHÁC làm → Could you / Can you + V, please?: 🤝 close the window → Could you close the window, please?","tu":[["close the window","Could you / Can you",0],["wait for me","Could you / Can you",0],["say it again","Could you / Can you",0],["speak slowly","Could you / Can you",0],["tell me the time","Could you / Can you",0],["fix my bike","Could you / Can you",0],["come with me","Could you / Can you",0],["hold my books","Could you / Can you",0],["spell your name","Could you / Can you",0],["draw a map for me","Could you / Can you",0]]}], TRONG_BAI = [];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH28-25-11: nhóm 1 🙋 xin phép · nhóm 2 🤝 nhờ */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH28-25-11== thẻ bài 28: x.v = cụm động từ (khoá thẻ) · x.c = 🙋 (nhóm 1, xin phép) / 🤝 (nhóm 2, nhờ) → màn «🙋 / drink some water → ___». */
  function the(x, r){ x.c = x.so === 1 ? '🙋' : '🤝'; return x; }
  var NHAN28 = { 'can i': 'Can I / Could I', 'could i': 'Can I / Could I', 'may i': 'Can I / Could I', 'could you': 'Could you / Can you', 'can you': 'Could you / Can you' };   /* một thẻ nhận nhiều dạng → về MỘT chuỗi x.d */


  function tronMix(a, daRa){   /* ==VA-CHIAMIX-23-11== lượt 2–3: thẻ đã ra thay bằng từ chưa ra CÙNG nhóm, lập thẻ bằng chính rut() của file này */
    daRa = daRa || {}; var dung = {}; a.forEach(function(x){ dung[x.v] = 1; });
    a = a.map(function(x){ if (!daRa[x.v]) return x;
      var n = KHO.filter(function(k){ return k.so === x.so; })[0]; if (!n) return x;
      var c = n.tu.filter(function(t){ return !t[2] && !daRa[t[0]] && !dung[t[0]]; }); if (!c.length) return x;
      var t = c[Math.floor(Math.random() * c.length)], m = rut(null, { uuTien: [t[0]] }).filter(function(y){ return y.v === t[0]; })[0];
      if (!m) return x; dung[t[0]] = 1; return m; });
    a.forEach(function(x){ daRa[x.v] = 1; });
    return a;
  }

  function hat(str){ var h = 1779033703 ^ str.length; for (var i = 0; i < str.length; i++){ h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return function(){ h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function tron(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ngayVN(){ return new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); }
  /* một lượt: 6–5–4–3–2, không lặp, ≥ 10 từ ngoài bài GIA01. hatGiong = null → ngẫu nhiên (ở nhà). */
  function rut(hatGiong, opt){
    opt = opt || {}; var r = hatGiong ? hat(String(hatGiong)) : Math.random, uu = opt.uuTien || [], chon = [], ty = opt.so === 12 ? TY12 : TY;
    KHO.forEach(function(n){
      var kho = n.tu.filter(function(t){ return opt.nang || !t[2]; });
      var dau = kho.filter(function(t){ return uu.indexOf(t[0]) >= 0; });
      var sau = tron(kho.filter(function(t){ return uu.indexOf(t[0]) < 0; }), r);
      var ngoai = sau.filter(function(t){ return TRONG_BAI.indexOf(t[0]) < 0; }), trong = sau.filter(function(t){ return TRONG_BAI.indexOf(t[0]) >= 0; });
      dau.concat(ngoai, trong).slice(0, ty[n.so]).forEach(function(t){ chon.push({ v: t[0], d: t[1], so: n.so, luat: n.luat }); });
    });
    return tron(chon, r).map(function(x){ return the(x, r); });
  }
  function chuan(s){ var t = String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); return NHAN28.hasOwnProperty(t) ? NHAN28[t] : t; }   /* VA-CHIANHANH28-25-11: can i | could i | may i → «Can I / Could I» · could you | can you → «Could you / Can you» */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
