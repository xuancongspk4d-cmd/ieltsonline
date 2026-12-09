/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH14-24-11== chia-nhanh-14.js — PHẦN CHUNG của game «Quick: where does it go?» (GIA 14 · tính từ): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-14.html) VÀ deck thầy GIA 14 cùng nạp file này. Sinh bằng sinh_chianhanh14.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"one thing · adjective + noun","luat":"Tính từ đứng TRƯỚC danh từ: room / big → big room (không gõ «a»).","tu":[["big","big room",0],["fast","fast car",0],["heavy","heavy bag",0],["tidy","tidy desk",0],["red","red bike",0],["bright","bright lamp",0],["new","new phone",0],["small","small chair",0],["nice","nice garden",0],["clean","clean window",0],["cute","cute cat",0],["blue","blue sofa",0]]},{"so":2,"ten":"two or more things · no -s on the adjective","luat":"Danh từ số nhiều: tính từ vẫn đứng trước và KHÔNG thêm -s: houses / old → old houses.","tu":[["old","old houses",0],["black","black shoes",0],["long","long streets",0],["good","good friends",0],["green","green apples",0],["brown","brown dogs",0],["yellow","yellow cars",0],["empty","empty boxes",0],["happy","happy kids",0],["little","little birds",0],["tall","tall trees",0],["cheap","cheap pens",0]]}], TRONG_BAI = ["big", "small", "old", "new", "clean", "tidy", "nice", "cute", "fast", "heavy", "red", "black", "good"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH14-24-11: nhóm 1 số ít · nhóm 2 số nhiều */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH14-24-11== thẻ bài 14: x.v = tính từ (khoá thẻ) · x.c = danh từ cố định của thẻ → màn «danh từ / tính từ → ___». */
  var CHU14 = {"big": "room", "fast": "car", "heavy": "bag", "tidy": "desk", "red": "bike", "bright": "lamp", "new": "phone", "small": "chair", "nice": "garden", "clean": "window", "cute": "cat", "blue": "sofa", "old": "houses", "black": "shoes", "long": "streets", "good": "friends", "green": "apples", "brown": "dogs", "yellow": "cars", "empty": "boxes", "happy": "kids", "little": "birds", "tall": "trees", "cheap": "pens"};
  function the(x, r){ x.c = CHU14[x.v] || 'room'; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^(a|an) /, ''); }   /* VA-CHIANHANH14-24-11: bỏ «a / an» đứng đầu nếu em lỡ gõ */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
