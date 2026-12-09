/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH29-25-11== chia-nhanh-29.js — PHẦN CHUNG của game «Quick a few or a little» (GIA 29 · a few / a little): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-29.html) VÀ deck thầy GIA 29 cùng nạp file này. Sinh bằng sinh_chianhanh29.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"🥚 a few · can count (-s)","luat":"🥚 danh từ có -s, đếm từng cái được → a few: a few eggs.","tu":[["___ eggs","a few",0],["___ apples","a few",0],["___ tomatoes","a few",0],["___ onions","a few",0],["___ bananas","a few",0],["___ carrots","a few",0],["___ oranges","a few",0],["___ potatoes","a few",0],["___ lemons","a few",0],["___ sandwiches","a few",0]]},{"so":2,"ten":"🥛 a little · can't count (no -s)","luat":"🥛 danh từ không -s, không đếm từng cái được → a little: a little milk.","tu":[["___ milk","a little",0],["___ sugar","a little",0],["___ rice","a little",0],["___ water","a little",0],["___ flour","a little",0],["___ butter","a little",0],["___ salt","a little",0],["___ honey","a little",0],["___ oil","a little",0],["___ jam","a little",0]]}], TRONG_BAI = ["___ oranges", "___ potatoes", "___ lemons", "___ sandwiches", "___ salt", "___ honey", "___ oil", "___ jam"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH29-25-11: nhóm 1 a few · nhóm 2 a little */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH29-25-11== thẻ bài 29: x.v = «___ <danh từ>» (danh từ = khoá thẻ) · x.c = «a few or a little?» cố định → màn «a few or a little? / ___ eggs → ___».
     TRONG_BAI ở bài này = 8 thẻ để dành cho lượt 2–3 (rut() xếp chúng xuống cuối nhóm → lượt 1 đúng 12 thẻ bản chốt). */
  function the(x, r){ x.c = 'a few or a little?'; return x; }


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
