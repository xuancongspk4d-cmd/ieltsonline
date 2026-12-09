/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH23-25-11== chia-nhanh-23.js — PHẦN CHUNG của game «Quick: the same or not?» (GIA 23 · as … as / not as … as): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-23.html) VÀ deck thầy GIA 23 cùng nạp file này. Sinh bằng sinh_chianhanh23.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"= · the same","luat":"= bằng nhau → as + tính từ + as: My bag is as big as your bag.","tu":[["big","as big as",0],["old","as old as",0],["tall","as tall as",0],["small","as small as",0],["long","as long as",0],["new","as new as",0],["cold","as cold as",0],["cute","as cute as",0],["quiet","as quiet as",0],["strong","as strong as",0]]},{"so":2,"ten":"< · not the same","luat":"< thứ nhất KÉM hơn thứ hai → not as + tính từ + as: My cat isn’t as heavy as my dog. («not so … as» cũng được)","tu":[["heavy","not as heavy as",0],["hot","not as hot as",0],["fast","not as fast as",0],["short","not as short as",0],["young","not as young as",0],["light","not as light as",0],["warm","not as warm as",0],["cool","not as cool as",0],["slow","not as slow as",0],["noisy","not as noisy as",0]]}], TRONG_BAI = [];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH23-25-11: nhóm 1 = · nhóm 2 < */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH23-25-11== thẻ bài 23: x.v = tính từ (khoá thẻ) · x.c = «hai thứ + dấu = / <» cố định của thẻ → màn «my bag = your bag / big → as big as». */
  var CHU23 = {"big": "my bag = your bag", "old": "Lan = her cousin", "tall": "my brother = my dad", "small": "the black kitten = the white kitten", "long": "my ruler = your ruler", "new": "my bike = your bike", "cold": "today = yesterday", "cute": "my puppy = my kitten", "quiet": "my room = the library", "strong": "my uncle = my dad", "heavy": "my cat < my dog", "hot": "winter < summer", "fast": "my kitten < my rabbit", "short": "my dad < my little brother", "young": "my grandma < my mom", "light": "my school bag < my pencil case", "warm": "autumn < summer", "cool": "summer < autumn", "slow": "my rabbit < my turtle", "noisy": "the library < my classroom"};
  function the(x, r){ x.c = CHU23[x.v] || 'A = B'; return x; }
  function xenKe(a, r){ var g1 = a.filter(function(x){ return x.so === 1; }), g2 = a.filter(function(x){ return x.so === 2; }), o = [], dau = r() < 0.5;
    while (g1.length || g2.length){ var p = dau ? g1 : g2, q = dau ? g2 : g1; if (p.length) o.push(p.shift()); if (q.length) o.push(q.shift()); }
    return o; }   /* VA-CHIANHANH23-25-11: lượt xen kẽ = / < (bản chốt «6 thẻ = và 6 thẻ < xen kẽ») */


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
    return xenKe(tron(chon, r), r).map(function(x){ return the(x, r); });
  }
  function chuan(s){ var t = String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); return t.replace(/^not so ([a-z]+) as$/, 'not as $1 as'); }   /* VA-CHIANHANH23-25-11: «not so … as» → «not as … as» */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
