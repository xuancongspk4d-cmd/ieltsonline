/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH25-25-11== chia-nhanh-25.js — PHẦN CHUNG của game «Quick because or because of» (GIA 25 · because / because of): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-25.html) VÀ deck thầy GIA 25 cùng nạp file này. Sinh bằng sinh_chianhanh25.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"✅ because · chủ ngữ + động từ","luat":"✅ sau chỗ trống có chủ ngữ + động từ (it snowed · the train was late) → because.","tu":[["___ it snowed","because",0],["___ it was foggy","because",0],["___ the road was icy","because",0],["___ the train was late","because",0],["___ the bus was full","because",0],["___ I got up late","because",0],["___ it was too hot","because",0],["___ the traffic was slow","because",0],["___ the wind was strong","because",0],["___ the river was high","because",0]]},{"so":2,"ten":"🧩 because of · danh từ / cụm danh từ","luat":"🧩 sau chỗ trống chỉ có danh từ / cụm danh từ (the snow · the late train) → because of.","tu":[["___ the snow","because of",0],["___ the fog","because of",0],["___ the icy road","because of",0],["___ the late train","because of",0],["___ the full bus","because of",0],["___ the heat","because of",0],["___ the slow traffic","because of",0],["___ the strong wind","because of",0],["___ the high river","because of",0],["___ the thunder","because of",0]]}], TRONG_BAI = [];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH25-25-11: nhóm 1 because · nhóm 2 because of */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH25-25-11== thẻ bài 25: x.v = cả thẻ «___ it snowed» (cụm lý do = khoá thẻ) · x.c = «because or because of?» cố định → màn «because or because of? / ___ it snowed → ___». */
  function the(x, r){ x.c = 'because or because of?'; return x; }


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
