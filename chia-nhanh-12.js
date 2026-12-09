/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH12-24-11== chia-nhanh-12.js — PHẦN CHUNG của game «Quick be or have» (GIA 12 · be / have): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-12.html) VÀ deck thầy GIA 12 cùng nạp file này. Sinh bằng sinh_chianhanh12.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"be + adjective · ONE word","luat":"Tính từ đứng một mình → am / is / are (I am · một người is · nhiều người, you are); chủ ngữ hair / eyes → is / are. Nhận 'm · 's · 're.","tu":[["tall","am",0],["funny","is",0],["friendly","are",0],["kind","is",0],["quiet","are",0],["clever","are",0],["helpful","am",0],["short","are",0],["long","is",0],["brown","are",0],["very friendly","is",0],["white","is",0]]},{"so":2,"ten":"have / has + noun phrase · ONE word","luat":"Cụm danh từ (hair · eyes · face · beard · smile) → have / has (I / you / we / they have · một người has).","tu":[["long hair","has",0],["brown eyes","have",0],["curly hair","have",0],["a beard","has",0],["short black hair","have",0],["big eyes","has",0],["straight hair","have",0],["a round face","has",0],["dark brown eyes","have",0],["a nice smile","has",0],["black hair","have",0],["short curly hair","has",0]]}], TRONG_BAI = ["tall", "long hair", "funny", "short black hair", "kind", "big brown eyes", "short", "curly hair", "friendly", "straight hair", "clever"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH12-24-11: nhóm 1 be · nhóm 2 have */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH12-24-11== thẻ bài 12: x.v = từ miêu tả (khoá thẻ) · x.c = chủ ngữ cố định của thẻ → màn «chủ ngữ / từ miêu tả → ___». */
  var CHU12 = {"tall": "I", "funny": "Tom", "friendly": "they", "kind": "my mom", "quiet": "we", "clever": "you", "helpful": "I", "short": "my sisters", "long": "her hair", "brown": "his eyes", "very friendly": "our teacher", "white": "my grandpa's hair", "long hair": "she", "brown eyes": "my friends", "curly hair": "you", "a beard": "my dad", "short black hair": "I", "big eyes": "Lan", "straight hair": "they", "a round face": "my brother", "dark brown eyes": "we", "a nice smile": "my grandma", "black hair": "I", "short curly hair": "Tom"};
  function the(x, r){ x.c = CHU12[x.v] || 'I'; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^'m$/, 'am').replace(/^'s$/, 'is').replace(/^'re$/, 'are'); }   /* VA-CHIANHANH12-24-11: nhận 'm 's 're (nháy cong đã đổi thẳng ở trên) */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
