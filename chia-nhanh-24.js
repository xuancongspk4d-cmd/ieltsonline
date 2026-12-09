/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH24-25-11== chia-nhanh-24.js — PHẦN CHUNG của game «Quick and or but» (GIA 24 · and / but): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-24.html) VÀ deck thầy GIA 24 cùng nạp file này. Sinh bằng sinh_chianhanh24.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"➕ and · thêm ý cùng chiều","luat":"➕ hai thứ cùng chiều (hai món · hai người · hai ngày · hai việc) → and: rice and chicken.","tu":[["rice ___ chicken","and",0],["Nam ___ Mai","and",0],["Monday ___ Friday","and",0],["draw ___ paint","and",0],["milk ___ cookies","and",0],["my aunt ___ my uncle","and",0],["read ___ write","and",0],["pens ___ pencils","and",0],["jump ___ run","and",0],["Tuesday ___ Thursday","and",0]]},{"so":2,"ten":"↔ but · ý khác / trái","luat":"↔ sau No, / Sorry, / I'd love to, / Yes, … not / OK, … only → but: Sorry, but I'm tired.","tu":[["No, ___ I can sing.","but",0],["Sorry, ___ I'm tired.","but",0],["Yes, ___ not today.","but",0],["OK, ___ only ten minutes.","but",0],["I'd love to, ___ I'm busy.","but",0],["Sorry, ___ I don't know.","but",0],["No, ___ I have a cat.","but",0],["Yes, ___ not very fast.","but",0],["OK, ___ only one.","but",0],["I'd love to, ___ it's late.","but",0]]}], TRONG_BAI = [];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH24-25-11: nhóm 1 and · nhóm 2 but */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH24-25-11== thẻ bài 24: x.v = cả thẻ «rice ___ chicken» (cặp ý = khoá thẻ) · x.c = «and or but?» cố định → màn «and or but? / rice ___ chicken → ___». */
  function the(x, r){ x.c = 'and or but?'; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); }
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
