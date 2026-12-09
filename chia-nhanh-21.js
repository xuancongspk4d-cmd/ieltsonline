/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH21-25-11== chia-nhanh-21.js — PHẦN CHUNG của game «Quick compare» (GIA 21 · so sánh hơn): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-21.html) VÀ deck thầy GIA 21 cùng nạp file này. Sinh bằng sinh_chianhanh21.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"short adjective + -er","luat":"Tính từ ngắn + -er: cheap → cheaper · có e thì thêm -r (nice → nicer) · gấp đôi phụ âm (big → bigger) · y → ier (happy → happier).","tu":[["cheap","cheaper",0],["tall","taller",0],["old","older",0],["big","bigger",0],["hot","hotter",0],["nice","nicer",0],["happy","happier",0],["heavy","heavier",0],["fast","faster",0],["long","longer",0],["small","smaller",0],["easy","easier",0],["busy","busier",0]]},{"so":2,"ten":"long adjective · more + adjective","luat":"Tính từ dài: more + tính từ (expensive → more expensive). Không bao giờ cả hai (more cheaper ✗).","tu":[["expensive","more expensive",0],["beautiful","more beautiful",0],["dangerous","more dangerous",0],["comfortable","more comfortable",0],["interesting","more interesting",0]]},{"so":3,"ten":"irregular · good / bad","luat":"Nhớ riêng: good → better · bad → worse (không «gooder», «worser»).","tu":[["good","better",0],["bad","worse",0]]}], TRONG_BAI = ["fast", "long", "small", "easy", "busy", "dangerous", "comfortable", "interesting"];
  var TY = {1: 13, 2: 5, 3: 2}, TY12 = {1: 8, 2: 2, 3: 2};   /* VA-CHIANHANH21-25-11: nhóm 1 -er · nhóm 2 more · nhóm 3 good / bad */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH21-25-11== thẻ bài 21: x.v = tính từ (khoá thẻ) · x.c = «compare» cố định → màn «compare / cheap → ___» (không lộ -er hay more). */
  function the(x, r){ x.c = 'compare'; return x; }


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
