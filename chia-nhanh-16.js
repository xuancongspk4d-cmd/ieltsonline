/* ==VA-CNSONG-19-11== · ==VA-CHIANHANH16-24-11== chia-nhanh-16.js — PHẦN CHUNG của game «Quick place words» (GIA 16 · in / on / under / next to / between): kho thẻ + cách rút một lượt.
   Trang game (site/chia-nhanh-16.html) VÀ deck thầy GIA 16 cùng nạp file này. Sinh bằng sinh_chianhanh16.py — đừng sửa tay. */
(function(W){
  var KHO = [{"so":1,"ten":"📦 in · bên trong","luat":"📦 bên trong → in: The cat is in the box.","tu":[["📦 bên trong · the box","in",0],["📦 bên trong · my bag","in",0],["📦 bên trong · the drawer","in",0],["📦 bên trong · the fridge","in",0],["📦 bên trong · the cup","in",0],["📦 bên trong · the room","in",0]]},{"so":2,"ten":"⬆ on · trên mặt","luat":"⬆ trên mặt → on: The book is on the table.","tu":[["⬆ trên mặt · the table","on",0],["⬆ trên mặt · the bed","on",0],["⬆ treo trên mặt · the wall","on",0],["⬆ trên mặt · the sofa","on",0],["⬆ trên mặt · the shelf","on",0],["⬆ trên mặt · the floor","on",0]]},{"so":3,"ten":"⬇ under · bên dưới","luat":"⬇ bên dưới → under: The ball is under the bed.","tu":[["⬇ bên dưới · the bed","under",0],["⬇ bên dưới · the chair","under",0],["⬇ bên dưới · the desk","under",0],["⬇ bên dưới · the table","under",0],["⬇ bên dưới · the sofa","under",0],["⬇ bên dưới · the tree","under",0]]},{"so":4,"ten":"↔ next to · bên cạnh","luat":"↔ bên cạnh → next to: The bag is next to the door.","tu":[["↔ bên cạnh · the door","next to",0],["↔ bên cạnh · the window","next to",0],["↔ bên cạnh · the park","next to",0],["↔ bên cạnh · the bank","next to",0],["↔ bên cạnh · the TV","next to",0],["↔ bên cạnh · my bed","next to",0]]},{"so":5,"ten":"🟫 between · ở giữa (A and B)","luat":"🟫 ở giữa hai thứ → between A and B: The lamp is between the bed and the desk.","tu":[["🟫 ở giữa · the bed and the desk","between",0],["🟫 ở giữa · the sofa and the chair","between",0],["🟫 ở giữa · the café and the bank","between",0],["🟫 ở giữa · the door and the window","between",0],["🟫 ở giữa · Tom and Lan","between",0],["🟫 ở giữa · the books and the pens","between",0]]}], TRONG_BAI = [];
  var TY = {1: 4, 2: 4, 3: 4, 4: 4, 5: 4}, TY12 = {1: 3, 2: 3, 3: 2, 4: 2, 5: 2};   /* VA-CHIANHANH16-24-11: 5 nhóm = 5 giới từ */   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */

  /* ==VA-CHIANHANH16-24-11== thẻ bài 16: x.v = gợi ý vị trí · chỗ (khoá thẻ) · x.c = đồ vật + is / are cố định của thẻ → màn «the cat is / 📦 bên trong · the box → ___». */
  var CHU16 = {"📦 bên trong · the box": "the cat is", "📦 bên trong · my bag": "my phone is", "📦 bên trong · the drawer": "the keys are", "📦 bên trong · the fridge": "the milk is", "📦 bên trong · the cup": "the pen is", "📦 bên trong · the room": "my sister is", "⬆ trên mặt · the table": "the book is", "⬆ trên mặt · the bed": "the dog is", "⬆ treo trên mặt · the wall": "the clock is", "⬆ trên mặt · the sofa": "the bag is", "⬆ trên mặt · the shelf": "the lamp is", "⬆ trên mặt · the floor": "my shoes are", "⬇ bên dưới · the bed": "the ball is", "⬇ bên dưới · the chair": "the cat is", "⬇ bên dưới · the desk": "my bag is", "⬇ bên dưới · the table": "the shoes are", "⬇ bên dưới · the sofa": "the toys are", "⬇ bên dưới · the tree": "the dog is", "↔ bên cạnh · the door": "the bag is", "↔ bên cạnh · the window": "my desk is", "↔ bên cạnh · the park": "the school is", "↔ bên cạnh · the bank": "the store is", "↔ bên cạnh · the TV": "the lamp is", "↔ bên cạnh · my bed": "the chair is", "🟫 ở giữa · the bed and the desk": "the lamp is", "🟫 ở giữa · the sofa and the chair": "the cat is", "🟫 ở giữa · the café and the bank": "the store is", "🟫 ở giữa · the door and the window": "the clock is", "🟫 ở giữa · Tom and Lan": "Mai is", "🟫 ở giữa · the books and the pens": "my phone is"};
  function the(x, r){ x.c = CHU16[x.v] || 'it is'; return x; }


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
  function chuan(s){ return String(s || '').trim().toLowerCase().replace(/[\u2018\u2019\u02BC\u00B4\u0060\u2032\uFF07]/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim().replace(/^'m$/, 'am').replace(/^'s$/, 'is').replace(/^'re$/, 'are'); }   /* VA-CHIANHANH16-24-11: nhận 'm 's 're — vô hại ở bài 16 */
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, tronMix: tronMix, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
