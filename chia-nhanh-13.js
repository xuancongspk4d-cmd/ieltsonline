/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH13-24-11== chia-nhanh-13.js — PHẦN CHUNG của game «Quick a, an or some» (GIA 13 · a / an / some): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-13.html) VÀ deck thầy GIA 13 cùng nạp file này. Sinh bằng sinh_chianhanh13.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"a / an · ONE thing","luat":"Một thứ đếm được → a + âm phụ âm (a pen) · an + âm nguyên âm (an apple).","tu":[["pen","a",0],["ruler","a",0],["bike","a",0],["banana","a",0],["sandwich","a",0],["bag","a",0],["egg","an",0],["apple","an",0],["orange","an",0],["eraser","an",0],["umbrella","an",0],["elephant","an",0]]},{"so":2,"ten":"some · CAN'T count","luat":"Không đếm được (rice · milk · water · bread · money) → some, danh từ không thêm -s.","tu":[["rice","some",0],["milk","some",0],["water","some",0],["bread","some",0],["money","some",0]]},{"so":3,"ten":"TWO or more · add -s","luat":"Con số → danh từ thêm -s (three books). Chỉ thêm -s.","tu":[["cat","cats",0],["book","books",0],["pencil","pencils",0],["dog","dogs",0],["flower","flowers",0],["chair","chairs",0],["bird","birds",0],["car","cars",0],["notebook","notebooks",0],["ball","balls",0]]}], TRONG_BAI = ["apple", "pen", "milk", "book", "umbrella", "water", "orange", "sandwich", "bread", "eraser", "pencil", "bike", "money", "cat"];
  var TY = {1: 8, 2: 5, 3: 7}, TY12 = {1: 4, 2: 4, 3: 4};   /* VA-CHIANHANH13-24-11: nhóm 1 a/an · nhóm 2 some · nhóm 3 -s */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH13-24-11== thẻ bài 13: x.v = danh từ (khoá thẻ) · x.c = ngữ cảnh cố định của thẻ → màn «ngữ cảnh / danh từ → ___». */
  var CHU13 = {"pen": "I have ___ (a / an / some?)", "ruler": "She has ___ (a / an / some?)", "bike": "My dad has ___ (a / an / some?)", "banana": "He has ___ (a / an / some?)", "sandwich": "I have ___ (a / an / some?)", "bag": "Lan has ___ (a / an / some?)", "egg": "I have ___ (a / an / some?)", "apple": "She has ___ (a / an / some?)", "orange": "We have ___ (a / an / some?)", "eraser": "Tom has ___ (a / an / some?)", "umbrella": "My mom has ___ (a / an / some?)", "elephant": "The zoo has ___ (a / an / some?)", "rice": "We have ___ (a / an / some?)", "milk": "I have ___ (a / an / some?)", "water": "She has ___ (a / an / some?)", "bread": "My brother has ___ (a / an / some?)", "money": "My mom has ___ (a / an / some?)", "cat": "three ___", "book": "two ___", "pencil": "four ___", "dog": "two ___", "flower": "five ___", "chair": "six ___", "bird": "three ___", "car": "two ___", "notebook": "four ___", "ball": "three ___"};
  function the(x, r){ x.c = CHU13[x.v] || 'I have ___'; return x; }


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
