/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH07-23-11== chia-nhanh-07.js — PHẦN CHUNG của game «Quick V2 or V3 challenge» (GIA 07 · hiện tại hoàn thành hay quá khứ đơn): kho V2 / V3 + mốc + cách rút một lượt.
   Trang game (site/chia-nhanh-07.html) VÀ deck thầy GIA 07 cùng nạp file này. Sinh bằng sinh_chianhanh07.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"V2 — thời điểm quá khứ đã xong","luat":"Có thời điểm quá khứ đã kết thúc (yesterday · last … · ago) → quá khứ đơn: gõ V2 (yesterday · I / go → went).","tu":[["go","went",0],["buy","bought",0],["make","made",0],["meet","met",0],["win","won",0],["visit","visited",0],["play","played",0],["watch","watched",0],["cook","cooked",0],["help","helped",0],["clean","cleaned",0],["stay","stayed",0]]},{"so":2,"ten":"V3 — have / has + V3","luat":"have / has + already · just · never → hiện tại hoàn thành: gõ V3 (already · she has / eat → eaten).","tu":[["see","seen",0],["eat","eaten",0],["do","done",0],["write","written",0],["take","taken",0],["finish","finished",0],["open","opened",0],["call","called",0],["wash","washed",0],["start","started",0],["paint","painted",0]]}], TRONG_BAI = ["see", "eat", "do", "take", "finish", "visit", "go", "buy", "meet", "make", "win"];
  var TY = {1: 10, 2: 10}, TY12 = {1: 6, 2: 6};   /* VA-CHIANHANH07-23-11: nhóm 1 = V2 · nhóm 2 = V3 */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */
  var CHU = ['I', 'you', 'she', 'he', 'Tom', 'my mom', 'we', 'they'];
  var CON_VAT = {}, MQK = ['yesterday', 'last night', 'last week', 'two days ago', 'in 2025', 'last Sunday'], CHT = ['I have', 'you have', 'she has', 'he has', 'Tom has', 'we have', 'they have'], MHT = ['already', 'just', 'never'];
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
    return tron(chon, r).map(function(x){ x.c = x.so === 1 ? MQK[Math.floor(r() * MQK.length)] + ' · ' + CHU[Math.floor(r() * CHU.length)] : MHT[Math.floor(r() * MHT.length)] + ' · ' + CHT[Math.floor(r() * CHT.length)]; return x; });   /* VA-CHIANHANH07-23-11: nhóm 1 mốc quá khứ → V2 · nhóm 2 have/has + already/just/never → V3 */
  }
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); }
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
