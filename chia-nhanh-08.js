/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH08-23-11== chia-nhanh-08.js — PHẦN CHUNG của game «Quick am / is / are challenge» (GIA 08 · be going to): kho + cách rút một lượt + dựng thẻ.
   Trang game (site/chia-nhanh-08.html) VÀ deck thầy GIA 08 cùng nạp file này. Sinh bằng sinh_chianhanh08.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"am / is / are + going to","luat":"I → am · he / she / it / một người → is · you / we / they / nhiều người → are (she ___ going to play → is).","tu":[["play","play",0],["visit","visit",0],["watch","watch",0],["clean","clean",0],["buy","buy",0],["cook","cook",0],["read","read",0],["study","study",0],["make","make",0],["help","help",0],["learn","learn",0],["travel","travel",0],["ride","ride",0]]},{"so":2,"ten":"am not / isn't / aren't + going to","luat":"(not): I → am not · một người → isn't (is not) · you / we / they / nhiều người → aren't (are not). Not đứng ngay sau am / is / are.","tu":[["swim","swim",0],["stay","stay",0],["go","go",0],["eat","eat",0],["sleep","sleep",0],["drink","drink",0],["write","write",0],["run","run",0],["dance","dance",0],["sing","sing",0]]}], TRONG_BAI = ["visit", "play", "watch", "make", "clean", "take", "go", "read", "have", "buy", "learn", "join", "study", "stay"];
  var TY = {1: 12, 2: 8}, TY12 = {1: 7, 2: 5};   /* VA-CHIANHANH08-23-11: nhóm 1 = am / is / are · nhóm 2 = (not) */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH08-23-11== thẻ bài 8: đáp án am / is / are (+ not) theo CHỦ NGỮ. x.c = «they ___ going to (not)», x.v = động từ. */
  var CHU8 = [['I', 'am'], ['she', 'is'], ['he', 'is'], ['Tom', 'is'], ['my mom', 'is'], ['Lan', 'is'], ['my dad', 'is'], ['you', 'are'], ['we', 'are'], ['they', 'are'], ['my friends', 'are'], ['my parents', 'are']];
  function the(x, r){
    var c = CHU8[Math.floor(r() * CHU8.length)];
    if (x.so === 2){ x.c = c[0] + ' ___ going to (not)'; x.d = c[1] + ' not'; }
    else { x.c = c[0] + ' ___ going to'; x.d = c[1]; }
    return x;
  }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/ going to( [a-z]+)?$/, '').replace(/^isn't$/, 'is not').replace(/^aren't$/, 'are not').replace(/^'s not$/, 'is not').replace(/^'re not$/, 'are not').replace(/^'m not$/, 'am not').replace(/^'s$/, 'is').replace(/^'re$/, 'are').replace(/^'m$/, 'am'); }   /* VA-CHIANHANH08-23-11: dạng chuẩn am · is · are (+ not); nhận rút gọn và cả cụm «… going to V» */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
