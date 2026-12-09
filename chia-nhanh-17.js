/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH17-24-11== chia-nhanh-17.js — PHẦN CHUNG của game «Quick owner words» (GIA 17 · my / your / his / her / our / their): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-17.html) VÀ deck thầy GIA 17 cùng nạp file này. Sinh bằng sinh_chianhanh17.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"I → my","luat":"I → my: từ sở hữu đứng trước danh từ (my bag).","tu":[["bag","my",0],["room","my",0],["cat","my",0],["pen","my",0]]},{"so":2,"ten":"you → your","luat":"you → your (your book).","tu":[["book","your",0],["phone","your",0],["ruler","your",0],["hat","your",0]]},{"so":3,"ten":"he → his","luat":"Một bạn nam / he → his (Tom → his bike).","tu":[["bike","his",0],["ball","his",0],["dog","his",0],["watch","his",0]]},{"so":4,"ten":"she → her","luat":"Một bạn nữ / she → her (Lan → her doll).","tu":[["doll","her",0],["kite","her",0],["notebook","her",0],["guitar","her",0]]},{"so":5,"ten":"we → our","luat":"we / … and I → our (Tom and I → our class).","tu":[["class","our",0],["house","our",0],["teacher","our",0],["garden","our",0]]},{"so":6,"ten":"they → their","luat":"they / hai người trở lên → their (my parents → their car).","tu":[["car","their",0],["school","their",0],["farm","their",0],["shop","their",0]]}], TRONG_BAI = ["bag", "bike", "cat", "phone", "notebook", "house", "garden", "car", "dog", "class", "school", "teacher"];
  var TY = {1: 4, 2: 3, 3: 4, 4: 3, 5: 3, 6: 3}, TY12 = {1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2};   /* VA-CHIANHANH17-24-11: 6 nhóm = my · your · his · her · our · their */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH17-24-11== thẻ bài 17: x.v = đồ vật (khoá thẻ) · x.c = người sở hữu cố định của thẻ → màn «người sở hữu / đồ vật → ___». */
  var CHU17 = {"bag": "I", "room": "I", "cat": "I", "pen": "I", "book": "you", "phone": "you", "ruler": "you", "hat": "you", "bike": "Tom", "ball": "my dad", "dog": "my brother", "watch": "Nam", "doll": "Lan", "kite": "my mom", "notebook": "my sister", "guitar": "Mai", "class": "Tom and I", "house": "we", "teacher": "my sister and I", "garden": "we", "car": "my parents", "school": "they", "farm": "Anna and Ben", "shop": "my grandparents"};
  function the(x, r){ x.c = CHU17[x.v] || 'I'; return x; }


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
