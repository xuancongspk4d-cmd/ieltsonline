/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH10-23-11== chia-nhanh-10.js — PHẦN CHUNG của game «Will or going to · Quick challenge» (GIA 10): kho câu tình huống + cách rút một lượt.
   Trang game (site/chia-nhanh-10.html) VÀ deck thầy GIA 10 cùng nạp file này. Sinh bằng sinh_chianhanh10.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"[Use will] quyết định / đề nghị khi nghe","luat":"[Use will] will + V (nhận 'll): vừa quyết định / đề nghị khi nghe tình huống — I'll get it.","tu":[["get","will get",0],["carry","will carry",0],["open","will open",0],["help","will help",0],["call","will call",0],["turn","will turn",0],["bring","will bring",0],["give","will give",0],["answer","will answer",0],["wash","will wash",0],["pick","will pick",0],["show","will show",0]]},{"so":2,"ten":"[Use be going to] kế hoạch / dấu hiệu","luat":"[Use be going to] am / is / are + going to + V (I am · he / she / it is · you / we / they are; nhận 'm · 's · 're).","tu":[["visit","are going to visit",0],["watch","is going to watch",0],["learn","am going to learn",0],["drop","is going to drop",0],["miss","are going to miss",0],["cook","is going to cook",0],["fix","is going to fix",0],["study","is going to study",0],["join","am going to join",0],["move","are going to move",0],["be","are going to be",0],["have","are going to have",0]]}], TRONG_BAI = ["get", "rain", "buy", "close", "bake", "win", "lend", "go", "watch", "open", "fall", "play", "visit", "make", "see"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH10-23-11: nhóm 1 = [Use will] · nhóm 2 = [Use be going to] */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH10-23-11== thẻ bài 10: câu tình huống + nhãn dạng; khoá cố định theo câu (chủ ngữ nằm trong câu). */
  var CAU10 = {"get": "[Use will] 📞 The phone is ringing. I ___ it.", "carry": "[Use will] \"My bag is so heavy!\" — \"I ___ it for you.\"", "open": "[Use will] \"The door is locked.\" — \"Wait, I ___ it for you.\"", "help": "[Use will] \"I can't do this sum.\" — \"Don't worry. I ___ you.\"", "call": "[Use will] \"Mom isn't home yet.\" — \"OK, I ___ her now.\"", "turn": "[Use will] \"It's dark in here.\" — \"I ___ on the light.\"", "bring": "[Use will] \"I'm thirsty.\" — \"I ___ you some water.\"", "give": "[Use will] \"I forgot my ruler.\" — \"No problem. I ___ you mine.\"", "answer": "[Use will] 🔔 Someone is at the door. I ___ it.", "wash": "[Use will] \"These cups are dirty.\" — \"OK, I ___ them.\"", "pick": "[Use will] \"My pen is on the floor.\" — \"I ___ it up for you.\"", "show": "[Use will] \"I don't know the way to the library.\" — \"Come on, I ___ you.\"", "visit": "[Use be going to] We've booked the train tickets. We ___ our grandparents next week.", "watch": "[Use be going to] Tom bought a ticket for the match. He ___ it on Saturday.", "learn": "[Use be going to] I've decided! I ___ the guitar this year.", "drop": "[Use be going to] Look! The waiter is carrying too many plates. He ___ them!", "miss": "[Use be going to] Look! The bus is leaving and we're far away. We ___ it!", "cook": "[Use be going to] Mom has bought fish and vegetables. She ___ dinner tonight.", "fix": "[Use be going to] Dad has bought new tools. He ___ my bike this afternoon.", "study": "[Use be going to] Lan has a test on Monday and she has made a plan. She ___ all weekend.", "join": "[Use be going to] I've filled in the form. I ___ the art club.", "move": "[Use be going to] My friends have sold their house. They ___ to Đà Nẵng next month.", "be": "[Use be going to] Look at the time! It's 7:55 and school starts at 8. We ___ late!", "have": "[Use be going to] We've invited ten friends. We ___ a party on Sunday."};
  function the(x, r){ x.c = CAU10[x.v] || x.v; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^'ll /, 'will ').replace(/^'s /, 'is ').replace(/^'re /, 'are ').replace(/^'m /, 'am '); }   /* VA-CHIANHANH10-23-11: nhận rút gọn */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
