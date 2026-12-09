/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH27-25-11== chia-nhanh-27.js — PHẦN CHUNG của game «Quick: mustn’t or don’t have to?» (GIA 27 · mustn’t / don’t have to): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-27.html) VÀ deck thầy GIA 27 cùng nạp file này. Sinh bằng sinh_chianhanh27.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"🚫 mustn't · cấm","luat":"🚫 biển «NO … / DO NOT …» = cấm → mustn't: NO SWIMMING → you mustn't swim here.","tu":[["🚫 NO SWIMMING · you ___ swim here","mustn't",0],["🚫 DO NOT FEED THE FISH · you ___ feed the fish","mustn't",0],["🚫 NO DOGS · you ___ bring your dog","mustn't",0],["🚫 NO SHOES IN THE CLASSROOM · you ___ wear shoes inside","mustn't",0],["🚫 NO SKATEBOARDS · you ___ skateboard here","mustn't",0],["🚫 DO NOT PICK THE FLOWERS · you ___ pick the flowers","mustn't",0],["🚫 NO FISHING · you ___ fish in the lake","mustn't",0],["🚫 NO BALL GAMES · you ___ play football here","mustn't",0],["🚫 DO NOT OPEN · you ___ open this door","mustn't",0],["🚫 DO NOT CROSS · you ___ cross the road here","mustn't",0]]},{"so":2,"ten":"🆗 don't have to · không bắt buộc","luat":"🆗 «free / if you want / no homework, no rain» = không bắt buộc → don't have to: free tickets today → you don't have to pay.","tu":[["🆓 free tickets today · you ___ pay","don't have to",0],["🆗 the class party is on Sunday — come if you want · you ___ come","don't have to",0],["🆗 the museum has free maps · you ___ bring a map","don't have to",0],["🆗 no homework this weekend · you ___ study on Sunday","don't have to",0],["🆗 the school gives free pencils · you ___ buy pencils","don't have to",0],["🆗 the art club is after school — join if you want · you ___ join the club","don't have to",0],["🆗 the camp has free tents · you ___ bring a tent","don't have to",0],["🆗 no rain today · you ___ take an umbrella","don't have to",0],["🆗 the store gives free bags · you ___ bring a bag","don't have to",0],["🆗 the café has free water · you ___ buy a drink","don't have to",0]]}], TRONG_BAI = [];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH27-25-11: nhóm 1 mustn't · nhóm 2 don't have to */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH27-25-11== thẻ bài 27: x.v = cả thẻ «🚫 NO SWIMMING · you ___ swim here» (tình huống = khoá thẻ) · x.c = «mustn't or don't have to?» cố định. */
  function the(x, r){ x.c = "mustn't or don't have to?"; return x; }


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
  function chuan(s){ var t = String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); return t === 'must not' ? "mustn't" : t === 'do not have to' ? "don't have to" : t; }   /* VA-CHIANHANH27-25-11: «must not» / «do not have to» (bản chốt cho nhận) */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
