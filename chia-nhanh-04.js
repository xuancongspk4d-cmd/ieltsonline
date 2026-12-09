/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH04-23-11== chia-nhanh-04.js — PHẦN CHUNG của game «Quick tense challenge» (GIA 04 · hiện tại đơn hay tiếp diễn): kho + cách rút một lượt + dựng thẻ.
   Trang game (site/chia-nhanh-04.html) VÀ deck thầy GIA 04 cùng nạp file này. Sinh bằng sinh_chianhanh04.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"🔁 thói quen → hiện tại đơn","luat":"🔁 Thói quen: he / she / it / một người → thêm -s / -es (plays · watches · studies); I / you / we / they / số nhiều → giữ nguyên.","tu":[["play","plays",0],["watch","watches",0],["go","goes",0],["study","studies",0],["brush","brushes",0],["drink","drinks",0],["walk","walks",0],["cook","cooks",0],["wash","washes",0],["do","does",0],["have","has",0],["fix","fixes",0]]},{"so":2,"ten":"👀 đang diễn ra → hiện tại tiếp diễn","luat":"👀 Đang diễn ra: am / is / are + V-ing (I am · he / she / it is · you / we / they are).","tu":[["swim","swimming",0],["run","running",0],["sit","sitting",0],["write","writing",0],["make","making",0],["dance","dancing",0],["ride","riding",0],["read","reading",0],["eat","eating",0],["sleep","sleeping",0],["sing","singing",0],["cry","crying",0]]}], TRONG_BAI = ["go", "study", "brush", "drink", "play", "cook", "take", "fly", "sleep", "do", "bark", "rain", "watch", "come", "read"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH04-23-11: nhóm 1 = 🔁 thói quen · nhóm 2 = 👀 đang diễn ra */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH04-23-11== thẻ bài 4: đáp án theo Ý (🔁 / 👀) + CHỦ NGỮ. x.f = dạng gốc trong kho (V-s hoặc V-ing). */
  var CHU4 = [['Tom', 1], ['my mom', 1], ['Lan', 1], ['she', 1], ['he', 1], ['my dad', 1], ['I', 0], ['you', 0], ['we', 0], ['they', 0], ['my friends', 0]], DAU1 = ['every day', 'usually', 'on Sundays', 'often', 'every morning', 'twice a week'], DAU2 = ['now', 'right now', 'at the moment', 'Look!', 'Listen!'];
  function the(x, r){
    var f = x.f || x.d, c = CHU4[Math.floor(r() * CHU4.length)], v = x.v;
    x.f = f;
    if (x.so === 1){ x.c = '🔁 ' + DAU1[Math.floor(r() * DAU1.length)] + ' · ' + c[0]; x.d = c[1] ? f : v; }
    else { x.c = '👀 ' + DAU2[Math.floor(r() * DAU2.length)] + ' · ' + c[0]; x.d = (c[0] === 'I' ? 'am' : c[1] ? 'is' : 'are') + ' ' + f; }
    return x;
  }
  /* deck GIA 04 gọi khi trộn lượt 2–3 (VA-CHIAMIXHOOK-23-11): từ đã ra ở lượt trước → thay từ cùng nhóm chưa ra */
  function tronMix(a, daRa){
    daRa = daRa || {}; var dung = {}; a.forEach(function(x){ dung[x.v] = 1; });
    a = a.map(function(x){ if (!daRa[x.v]) return x;
      var n = KHO.filter(function(k){ return k.so === x.so; })[0], c = n.tu.filter(function(t){ return !t[2] && !daRa[t[0]] && !dung[t[0]]; });
      if (!c.length) return x; var t = c[Math.floor(Math.random() * c.length)]; dung[t[0]] = 1;
      return the({ v: t[0], d: t[1], so: n.so, luat: n.luat }, Math.random); });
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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^'s /, 'is ').replace(/^'re /, 'are ').replace(/^'m /, 'am '); }   /* VA-CHIANHANH04-23-11: nhận rút gọn */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, the: the, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
