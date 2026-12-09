/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH22-25-11== chia-nhanh-22.js — PHẦN CHUNG của game «Quick: the …est» (GIA 22 · the + so sánh nhất): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-22.html) VÀ deck thầy GIA 22 cùng nạp file này. Sinh bằng sinh_chianhanh22.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"short · the + -est","luat":"Tính từ ngắn: the + -est (cheap → the cheapest). Có sẵn e chỉ thêm -st (nice → the nicest). Không gõ «the».","tu":[["cheap","cheapest",0],["tall","tallest",0],["small","smallest",0],["fast","fastest",0],["new","newest",0],["long","longest",0],["short","shortest",0],["nice","nicest",0],["large","largest",0]]},{"so":2,"ten":"double the letter · y → i","luat":"Gấp đôi phụ âm cuối (big → the biggest) · đổi y thành i (funny → the funniest). Không gõ «the».","tu":[["big","biggest",0],["hot","hottest",0],["thin","thinnest",0],["funny","funniest",0],["heavy","heaviest",0],["easy","easiest",0]]},{"so":3,"ten":"long · the most + adjective","luat":"Tính từ dài: the most + tính từ (useful → the most useful), KHÔNG thêm -est. Không gõ «the».","tu":[["useful","most useful",0],["popular","most popular",0],["expensive","most expensive",0]]},{"so":4,"ten":"irregular · best / worst","luat":"Bất quy tắc: good → the best · bad → the worst. Không gõ «the».","tu":[["good","best",0],["bad","worst",0]]}], TRONG_BAI = ["cheap", "tall", "long", "fast", "big", "hot", "funny", "heavy", "good", "bad", "useful", "popular", "expensive"];
  var TY = {1: 9, 2: 6, 3: 3, 4: 2}, TY12 = {1: 4, 2: 4, 3: 2, 4: 2};   /* VA-CHIANHANH22-25-11: -est · gấp đôi/đổi y · most · best/worst */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH22-25-11== thẻ bài 22: x.v = tính từ (khoá thẻ) · x.c = «the ___» in sẵn → màn «the ___ / big → ___», em gõ biggest (không gõ the). */
  function the(x, r){ x.c = 'the ___'; return x; }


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
