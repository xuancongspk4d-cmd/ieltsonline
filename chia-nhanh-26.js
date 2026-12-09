/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH26-25-11== chia-nhanh-26.js — PHẦN CHUNG của game «Quick should / shouldn't» (GIA 26 · should / shouldn't + V): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-26.html) VÀ deck thầy GIA 26 cùng nạp file này. Sinh bằng sinh_chianhanh26.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"👍 should · việc nên làm","luat":"👍 việc nên làm → should + động từ nguyên mẫu (should drink). Không to, không -s.","tu":[["drink","should drink",0],["study","should study",0],["sleep","should sleep",0],["wear","should wear",0],["rest","should rest",0],["exercise","should exercise",0],["clean","should clean",0],["ask","should ask",0],["leave","should leave",0],["wash","should wash",0]]},{"so":2,"ten":"👎 shouldn't · việc không nên làm","luat":"👎 việc không nên làm → shouldn't + động từ nguyên mẫu (shouldn't eat). Gõ «should not» cũng được.","tu":[["eat","shouldn't eat",0],["look","shouldn't look",0],["shout","shouldn't shout",0],["use","shouldn't use",0],["play","shouldn't play",0],["make","shouldn't make",0],["run","shouldn't run",0],["have","shouldn't have",0],["talk","shouldn't talk",0],["swim","shouldn't swim",0]]}], TRONG_BAI = [];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH26-25-11: nhóm 1 should · nhóm 2 shouldn't */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH26-25-11== thẻ bài 26: x.v = động từ (khoá thẻ) · x.c = «tình huống + You ___ + phần sau» cố định của thẻ → màn «I'm thirsty. You ___ some water. / drink → ___». */
  var CAU26 = {"drink": "I'm thirsty. You ___ some water.", "study": "I have a test tomorrow. You ___ tonight.", "sleep": "I'm sleepy in class. You ___ earlier.", "wear": "I'm cold. You ___ a jacket.", "rest": "I have a headache. You ___ for a while.", "exercise": "I want to get fit. You ___ every day.", "clean": "My room is very messy. You ___ it today.", "ask": "I'm lost in the city. You ___ for help.", "leave": "My school bag is very heavy. You ___ some books at home.", "wash": "My hands are dirty. You ___ them before lunch.", "eat": "I have a toothache. You ___ candy.", "look": "My eyes are tired. You ___ at the screen.", "shout": "I have a cough. You ___ in class.", "use": "My phone is in my bed. You ___ it at night.", "play": "I have a cold. You ___ outside in the rain.", "make": "My baby brother is sleeping. You ___ a lot of noise.", "run": "The floor is wet. You ___ on it.", "have": "I want to sleep well. You ___ cola at night.", "talk": "I'm in the library. You ___ on the phone.", "swim": "The water here is very deep. You ___ alone."};
  function the(x, r){ x.c = CAU26[x.v] || 'You ___'; return x; }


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
  function chuan(s){ var t = String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); return t.replace(/^should not /, "shouldn't "); }   /* VA-CHIANHANH26-25-11: «should not + V» = «shouldn't + V» */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
