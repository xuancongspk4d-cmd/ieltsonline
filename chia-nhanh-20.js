/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH20-24-11== chia-nhanh-20.js — PHẦN CHUNG của game «Quick like to…» (GIA 20 · like / love + to + V): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-20.html) VÀ deck thầy GIA 20 cùng nạp file này. Sinh bằng sinh_chianhanh20.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"like · I / you / we / they","luat":"I / you / we / they like / love + to + V (to draw). V-ing viết đúng (drawing) cũng được.","tu":[["draw","to draw",0],["read","to read",0],["swim","to swim",0],["dance","to dance",0],["play games","to play games",0],["ride my bike","to ride my bike",0],["run","to run",0],["write","to write",0],["paint","to paint",0],["skate","to skate",0],["climb","to climb",0],["bake cakes","to bake cakes",0]]},{"so":2,"ten":"likes / loves · he / she","luat":"he / she / một người: likes / loves + to + V (she loves to sing). V-ing viết đúng cũng được.","tu":[["sing","to sing",0],["cook","to cook",0],["walk","to walk",0],["watch cartoons","to watch cartoons",0],["jump","to jump",0],["fish","to fish",0],["shop","to shop",0],["listen to music","to listen to music",0],["study English","to study English",0],["take photos","to take photos",0],["sleep","to sleep",0],["eat ice cream","to eat ice cream",0]]}], TRONG_BAI = ["draw", "read", "sing", "dance", "cook", "swim", "play games", "watch cartoons", "walk", "run", "take photos"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH20-24-11: nhóm 1 like · nhóm 2 likes / loves */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH20-24-11== thẻ bài 20: x.v = động từ (khoá thẻ) · x.c = «chủ ngữ + like/love» cố định của thẻ → màn «I like / draw → to draw». */
  var CHU20 = {"draw": "I like", "read": "we like", "swim": "they love", "dance": "I love", "play games": "you like", "ride my bike": "I like", "run": "they like", "write": "we love", "paint": "I like", "skate": "they love", "climb": "we like", "bake cakes": "I love", "sing": "she loves", "cook": "my mom likes", "walk": "my grandpa loves", "watch cartoons": "he likes", "jump": "my cat loves", "fish": "my dad likes", "shop": "my sister loves", "listen to music": "Tom likes", "study English": "Lan likes", "take photos": "my brother loves", "sleep": "my dog likes", "eat ice cream": "she likes"}, ING20 = {"drawing": "to draw", "reading": "to read", "swimming": "to swim", "dancing": "to dance", "playing games": "to play games", "riding my bike": "to ride my bike", "running": "to run", "writing": "to write", "painting": "to paint", "skating": "to skate", "climbing": "to climb", "baking cakes": "to bake cakes", "singing": "to sing", "cooking": "to cook", "walking": "to walk", "watching cartoons": "to watch cartoons", "jumping": "to jump", "fishing": "to fish", "shopping": "to shop", "listening to music": "to listen to music", "studying english": "to study English", "to study english": "to study English", "taking photos": "to take photos", "sleeping": "to sleep", "eating ice cream": "to eat ice cream"};
  function the(x, r){ x.c = CHU20[x.v] || 'I like'; return x; }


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
  function chuan(s){ var t = String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); return ING20[t] || t; }   /* VA-CHIANHANH20-24-11: V-ing viết đúng → to + V */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
