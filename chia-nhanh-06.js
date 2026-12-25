/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH06-23-11== chia-nhanh-06.js — PHẦN CHUNG của game «Quick was / were challenge» (GIA 06 · quá khứ tiếp diễn): kho -ing + mốc quá khứ + cách rút một lượt.
   Trang game (site/chia-nhanh-06.html) VÀ deck thầy GIA 06 cùng nạp file này. Sinh bằng sinh_chianhanh06.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"thêm -ing (hầu hết động từ)","luat":"I / he / she / it → was · you / we / they → were; hầu hết động từ thêm -ing: read → reading (they / read → were reading).","tu":[["read","reading",0],["play","playing",0],["eat","eating",0],["watch","watching",0],["cook","cooking",0],["sing","singing",0],["help","helping",0],["draw","drawing",0],["drink","drinking",0],["fly","flying",0],["listen","listening",0],["study","studying",0]]},{"so":2,"ten":"bỏ -e câm rồi thêm -ing","luat":"I / he / she / it → was · you / we / they → were; -e câm: bỏ e rồi thêm -ing: write → writing (she / write → was writing).","tu":[["write","writing",0],["make","making",0],["dance","dancing",0],["ride","riding",0],["smile","smiling",0],["come","coming",0],["drive","driving",0],["have","having",0],["take","taking",0]]},{"so":3,"ten":"gấp đôi phụ âm cuối","luat":"I / he / she / it → was · you / we / they → were; một âm tiết, một nguyên âm + một phụ âm (trừ w, x, y): gấp đôi phụ âm cuối: swim → swimming (we / swim → were swimming).","tu":[["run","running",0],["swim","swimming",0],["sit","sitting",0],["get","getting",0],["stop","stopping",0],["shop","shopping",0],["lie","lying",1,"I / he / she / it → was · you / we / they → were; tận cùng bằng -ie: đổi ie thành y rồi thêm -ing: lie → lying (I / lie → was lying)."],["tie","tying",1,"I / he / she / it → was · you / we / they → were; tận cùng bằng -ie: đổi ie thành y rồi thêm -ing: lie → lying (I / lie → was lying)."]]}], TRONG_BAI = ["read", "play", "watch", "study", "cook", "listen", "write", "make", "have", "take", "swim", "sit", "wash", "wait"];
  var TY = {1: 8, 2: 6, 3: 6}, TY12 = {1: 5, 2: 4, 3: 3};   /* VA-CHIANHANH06-23-11: nhóm 1 = bất quy tắc */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */
  var CHU = ['I', 'you', 'she', 'he', 'Tom', 'my mom', 'we', 'they', 'my friends'];
  var CON_VAT = {}, NHIEU = ['you', 'we', 'they', 'my friends'], MOC = ['at 8 p.m. last night', 'at this time yesterday', 'at 7 this morning', 'at 6 p.m. yesterday', 'at 9 last night'];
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
      dau.concat(ngoai, trong).slice(0, ty[n.so]).forEach(function(t){ chon.push({ v: t[0], d: t[1], so: n.so, luat: t[3] || n.luat }); });   /* VA-SUAGIA-23-12: thẻ có luật riêng (t[3], vd lie → lying) */
    });
    return tron(chon, r).map(function(x){ var s = CHU[Math.floor(r() * CHU.length)], m = MOC[Math.floor(r() * MOC.length)]; x.c = m + ' · ' + s; x.d = (NHIEU.indexOf(s) >= 0 ? 'were ' : 'was ') + x.d; return x; });   /* VA-CHIANHANH06-23-11: đáp án was/were + -ing theo chủ ngữ */
  }
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); }
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
