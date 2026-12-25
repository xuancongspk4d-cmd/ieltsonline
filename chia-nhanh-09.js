/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH09-23-11== chia-nhanh-09.js — PHẦN CHUNG của game «Quick will challenge» (GIA 09 · will): kho will / won’t + cách rút một lượt.
   Trang game (site/chia-nhanh-09.html) VÀ deck thầy GIA 09 cùng nạp file này. Sinh bằng sinh_chianhanh09.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"➕ will + V","luat":"will + động từ nguyên mẫu, mọi chủ ngữ cùng dạng: maybe · she / win → will win (nhận cả 'll win).","tu":[["rain","rain",0],["win","win",0],["help","help",0],["pass","pass",0],["carry","carry",0],["close","close",0],["get","get",0],["open","open",0],["be","be",0],["snow","snow",0],["call","call",0],["see","see",0]]},{"so":2,"ten":"➖ won't + V","luat":"won't (= will not) + động từ nguyên mẫu: not · they / come → won't come (nhận cả will not come).","tu":[["come","come",0],["go","go",0],["play","play",0],["buy","buy",0],["watch","watch",0],["need","need",0],["forget","forget",0],["finish","finish",0],["sleep","sleep",0],["stay","stay",0],["eat","eat",0],["like","like",0]]}], TRONG_BAI = ["rain", "win", "help", "carry", "close", "get", "be", "come", "go", "see"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 7, 2: 5};   /* VA-CHIANHANH09-23-11: nhóm 1 = will + V · nhóm 2 = won’t + V */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */
  var CHU = ['I', 'you', 'she', 'he', 'it', 'Tom', 'my mom', 'we', 'they', 'my friends'];
  var CON_VAT = {}, MOC1 = ['I think', 'maybe', 'probably', 'tomorrow', 'next year'], MOC2 = ['not', 'not \u00b7 tomorrow', 'not \u00b7 next week'];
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
    return tron(chon, r).map(function(x){ var s = CHU[Math.floor(r() * CHU.length)], M = x.so === 1 ? MOC1 : MOC2, m = M[Math.floor(r() * M.length)]; if (x.v === 'rain' || x.v === 'snow') s = 'it';   /* VA-SUAGIA-23-12: chỉ trời mưa / tuyết, không ghép với người */
      x.c = m + ' · ' + s; x.d = (x.so === 1 ? 'will ' : "won't ") + x.v; return x; });   /* VA-CHIANHANH09-23-11: đáp án will / won't + V */
  }
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^'ll /, 'will ').replace(/^will not /, "won't "); }   /* VA-CHIANHANH09-23-11: nhận 'll · will not */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
