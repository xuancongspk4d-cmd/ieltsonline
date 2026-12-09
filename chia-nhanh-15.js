/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH15-24-11== chia-nhanh-15.js — PHẦN CHUNG của game «Quick there is or there are» (GIA 15 · there is / there are): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-15.html) VÀ deck thầy GIA 15 cùng nạp file này. Sinh bằng sinh_chianhanh15.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"There is · ONE thing / can’t count · ONE word","luat":"MỘT thứ (a desk) hoặc thứ không đếm được (some milk) → is. Nhận 's (There's).","tu":[["a desk","is",0],["a bed","is",0],["a clock","is",0],["a sofa","is",0],["a computer","is",0],["a big window","is",0],["an old TV","is",0],["a lamp","is",0],["some milk","is",0],["some water","is",0],["some bread","is",0],["some rice","is",0]]},{"so":2,"ten":"There are · TWO or more · ONE word","luat":"HAI thứ trở lên (two chairs · some books) → are. Không dùng have.","tu":[["two chairs","are",0],["three lamps","are",0],["some books","are",0],["four windows","are",0],["two beds","are",0],["five pens","are",0],["some pictures","are",0],["three posters","are",0],["two cats","are",0],["six tables","are",0],["some apples","are",0],["two clocks","are",0]]}], TRONG_BAI = ["a desk", "two chairs", "some milk", "a lamp", "some bread", "a big bed", "two lamps", "some water", "a computer", "some rice"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH15-24-11: nhóm 1 is · nhóm 2 are */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH15-24-11== thẻ bài 15: x.v = đồ vật (khoá thẻ) · x.c = «There» → màn «There / đồ vật → ___» (is / are). */
  function the(x, r){ x.c = 'There'; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^there /, '').replace(/^there's$/, 'is').replace(/^'s$/, 'is').replace(/^'re$/, 'are'); }   /* VA-CHIANHANH15-24-11: nhận 's 're · em lỡ gõ «There is / There are / There's» vẫn nhận (nháy cong đã đổi thẳng ở trên) */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
