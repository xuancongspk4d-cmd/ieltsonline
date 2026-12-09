/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH11-24-11== chia-nhanh-11.js — PHẦN CHUNG của game «Quick tense mix» (GIA 11 · ôn 7 dạng thì): kho câu + cách rút một lượt.
   Trang game (site/chia-nhanh-11.html) VÀ deck thầy GIA 11 cùng nạp file này. Sinh bằng sinh_chianhanh11.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"Present simple · ONE word","luat":"Present simple: he / she / it + V-s / -es (thói quen) — watch → watches.","tu":[["watch","watches",0],["brush","brushes",0],["go","goes",0],["study","studies",0],["fix","fixes",0],["wash","washes",0]]},{"so":2,"ten":"Present continuous","luat":"Present continuous: am / is / are + V-ing (đang diễn ra) — nhận 'm · 's · 're.","tu":[["play","are playing",0],["sing","are singing",0],["cook","is cooking",0],["run","is running",0],["write","am writing",0],["sit","are sitting",0]]},{"so":3,"ten":"Past simple · ONE word","luat":"Past simple: V2 (việc đã xảy ra) — go → went · visit → visited.","tu":[["come","came",0],["buy","bought",0],["clean","cleaned",0],["see","saw",0],["make","made",0],["stop","stopped",0]]},{"so":4,"ten":"Past continuous","luat":"Past continuous: was / were + V-ing (đang diễn ra lúc ấy) — I / he / she / it → was · you / we / they → were.","tu":[["read","were reading",0],["sleep","was sleeping",0],["swim","was swimming",0],["do","were doing",0],["rain","was raining",0],["dance","were dancing",0]]},{"so":5,"ten":"Present perfect · ONE word","luat":"Present perfect: have / has + V3 (trải nghiệm) — eat → eaten.","tu":[["eat","eaten",0],["ride","ridden",0],["meet","met",0],["win","won",0],["drink","drunk",0],["climb","climbed",0]]},{"so":6,"ten":"Be going to","luat":"Be going to: am / is / are + going to + V (dự định) — nhận 'm · 's · 're.","tu":[["visit","am going to visit",0],["learn","is going to learn",0],["have","are going to have",0],["paint","is going to paint",0],["join","are going to join",0],["move","are going to move",0]]},{"so":7,"ten":"Will","luat":"Will: will + V (quyết định / lời giúp đỡ lúc nói) — nhận 'll.","tu":[["help","will help",0],["open","will open",0],["carry","will carry",0],["call","will call",0],["get","will get",0],["bring","will bring",0]]}], TRONG_BAI = ["go", "play", "have", "visit", "cook", "finish", "see", "watch", "break", "walk", "help", "clean", "knock", "sleep", "swim", "like", "make"];
  var TY = {1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 3, 7: 2}, TY12 = {1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 1, 7: 1};   /* VA-CHIANHANH11-24-11: 7 nhóm = 7 dạng thì */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH11-24-11== thẻ bài 11: nhãn dạng + câu có ô trống; khoá cố định theo câu (chủ ngữ nằm trong câu). */
  var CAU11 = {"watch": "[Present simple · ONE word] He ___ TV every day.", "brush": "[Present simple · ONE word] Lan ___ her teeth twice a day.", "go": "[Present simple · ONE word] My dad ___ to work by bus every morning.", "study": "[Present simple · ONE word] Tom ___ English every Monday.", "fix": "[Present simple · ONE word] My brother ___ his bike every weekend.", "wash": "[Present simple · ONE word] She ___ the dishes every evening.", "play": "[Present continuous] They ___ football now.", "sing": "[Present continuous] Listen! The birds ___.", "cook": "[Present continuous] Mom ___ dinner right now.", "run": "[Present continuous] Look! The dog ___ in the park.", "write": "[Present continuous] I ___ an email at the moment.", "sit": "[Present continuous] We ___ in the garden now.", "come": "[Past simple · ONE word] She ___ to my party yesterday.", "buy": "[Past simple · ONE word] I ___ a new bag last week.", "clean": "[Past simple · ONE word] We ___ our room last Sunday.", "see": "[Past simple · ONE word] Tom ___ a big fish two days ago.", "make": "[Past simple · ONE word] My sister ___ a cake yesterday.", "stop": "[Past simple · ONE word] The bus ___ near my house last night.", "read": "[Past continuous] We ___ at eight last night.", "sleep": "[Past continuous] At 10 p.m. yesterday, the baby ___.", "swim": "[Past continuous] At this time yesterday, I ___ in the sea.", "do": "[Past continuous] At 7 p.m. last night, my friends ___ their homework.", "rain": "[Past continuous] It ___ at six o'clock yesterday.", "dance": "[Past continuous] At the party last night, they ___.", "eat": "[Present perfect · ONE word] I have never ___ noodles.", "ride": "[Present perfect · ONE word] Have you ever ___ a horse?", "meet": "[Present perfect · ONE word] She has ___ a famous singer.", "win": "[Present perfect · ONE word] Our team has ___ the cup three times.", "drink": "[Present perfect · ONE word] I have never ___ coffee.", "climb": "[Present perfect · ONE word] Have you ever ___ a mountain?", "visit": "[Be going to] I ___ my aunt next weekend.", "learn": "[Be going to] My sister ___ the piano this year.", "have": "[Be going to] We ___ a party on Sunday.", "paint": "[Be going to] Dad ___ my room this weekend.", "join": "[Be going to] They ___ the art club next week.", "move": "[Be going to] My friends ___ to Đà Nẵng next month.", "help": "[Will] \"This box is heavy.\" — \"I ___ you.\"", "open": "[Will] \"It's hot in here.\" — \"I ___ the window.\"", "carry": "[Will] \"My bag is heavy.\" — \"I ___ it for you.\"", "call": "[Will] \"Mom isn't home.\" — \"OK, I ___ her.\"", "get": "[Will] \"The phone is ringing!\" — \"I ___ it.\"", "bring": "[Will] \"I'm thirsty.\" — \"I ___ you some water.\""};
  function the(x, r){ x.c = CAU11[x.v] || x.v; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^'ll /, 'will ').replace(/^'s /, 'is ').replace(/^'re /, 'are ').replace(/^'m /, 'am '); }   /* VA-CHIANHANH11-24-11: nhận rút gọn */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
