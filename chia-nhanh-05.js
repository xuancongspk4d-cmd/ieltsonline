/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH05-23-11== chia-nhanh-05.js — PHẦN CHUNG của game «Quick V2 challenge» (GIA 05 · quá khứ đơn): kho V2 + cách rút một lượt.
   Trang game (site/chia-nhanh-05.html) VÀ deck thầy GIA 05 cùng nạp file này. Sinh bằng sinh_chianhanh05.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"bất quy tắc (bảng 10 V2)","luat":"Bất quy tắc: học thuộc / tra bảng slide 6: go → went.","tu":[["go","went",0],["see","saw",0],["eat","ate",0],["have","had",0],["get","got",0],["make","made",0],["buy","bought",0],["come","came",0],["take","took",0],["do","did",0],["write","wrote",1],["swim","swam",1],["drink","drank",1],["sing","sang",1]]},{"so":2,"ten":"thêm -ed (hầu hết động từ)","luat":"Hầu hết động từ: thêm -ed: play → played (nguyên âm + y giữ y).","tu":[["play","played",0],["stay","stayed",0],["visit","visited",0],["watch","watched",0],["help","helped",0],["finish","finished",0],["call","called",0],["cook","cooked",0],["clean","cleaned",0],["walk","walked",0],["listen","listened",0]]},{"so":3,"ten":"tận cùng -e: thêm -d","luat":"Tận cùng bằng -e: chỉ thêm -d: dance → danced.","tu":[["dance","danced",0],["live","lived",0],["like","liked",0],["smile","smiled",0],["move","moved",0],["arrive","arrived",0]]},{"so":4,"ten":"phụ âm + y → ied","luat":"Phụ âm + y: đổi y thành i rồi thêm -ed: study → studied.","tu":[["study","studied",0],["cry","cried",0],["try","tried",0],["carry","carried",0]]},{"so":5,"ten":"gấp đôi phụ âm cuối","luat":"Động từ một âm tiết, tận cùng bằng một chữ nguyên âm + một chữ phụ âm (trừ w, x, y): gấp đôi phụ âm cuối: stop → stopped.","tu":[["stop","stopped",0],["plan","planned",0],["shop","shopped",0],["drop","dropped",0]]}], TRONG_BAI = ["visit", "go", "like", "play", "make", "finish", "eat", "call", "have", "stay", "study", "buy", "see", "watch", "come", "help", "win", "dance", "live", "cry", "stop", "plan"];
  var TY = {1: 8, 2: 4, 3: 3, 4: 3, 5: 2}, TY12 = {1: 5, 2: 3, 3: 2, 4: 1, 5: 1};   /* VA-CHIANHANH05-23-11: nhóm 1 = 10 bất quy tắc slide 6 */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */
  var CHU = ['yesterday · I', 'last night · she', 'last week · we', 'yesterday · Tom', 'two days ago · they', 'last Sunday · my mom'];
  var CON_VAT = {};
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
    return tron(chon, r).map(function(x){ var cv = CON_VAT[x.v]; x.c = cv && r() < 0.35 ? cv : CHU[Math.floor(r() * CHU.length)]; if (x.v === 'be') x.c = CHU[Math.floor(r() * 3)]; return x; });
  }
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim(); }
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
