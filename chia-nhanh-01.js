/* ==VA-CNSONG-19-11== chia-nhanh-01.js — PHẦN CHUNG của game «Chia nhanh 20 từ»: kho từ + cách rút một lượt.
   Trang game (site/chia-nhanh-01.html) VÀ deck thầy GIA 01 cùng nạp file này → máy em và màn thầy luôn cùng 20 từ, cùng thứ tự.
   Sinh bằng sinh_chianhanh.py từ khuon_chianhanh_chung.js — đừng sửa tay file trong site/. */
(function(W){
  var KHO = [{"so":1,"ten":"thêm -s (phần lớn động từ)","luat":"Quy tắc: he / she / it + động từ thêm -s.","tu":[["work","works",0],["read","reads",0],["eat","eats",0],["drink","drinks",0],["walk","walks",0],["run","runs",0],["sing","sings",0],["cook","cooks",0],["clean","cleans",0],["help","helps",0],["like","likes",0],["love","loves",0],["live","lives",0],["make","makes",0],["take","takes",0],["ride","rides",0],["write","writes",0],["swim","swims",0],["sleep","sleeps",0],["open","opens",0],["close","closes",0],["listen","listens",0],["speak","speaks",0],["visit","visits",0],["wear","wears",0],["learn","learns",0],["drive","drives",0],["draw","draws",0],["call","calls",0],["need","needs",0],["want","wants",0],["get","gets",0],["sit","sits",0],["stand","stands",0],["come","comes",0],["leave","leaves",0],["feel","feels",0],["find","finds",0],["bring","brings",0]]},{"so":2,"ten":"thêm -es","luat":"Các từ trong nhóm này thêm -es: watch → watches, wash → washes, fix → fixes, miss → misses. Nhớ riêng go → goes, do → does. (Không dạy thành luật «mọi từ tận cùng -o/-ch/-z đều thêm -es» — có ngoại lệ.)","tu":[["watch","watches",0],["catch","catches",0],["teach","teaches",0],["reach","reaches",0],["touch","touches",0],["match","matches",0],["wash","washes",0],["brush","brushes",0],["finish","finishes",0],["push","pushes",0],["rush","rushes",0],["fix","fixes",0],["mix","mixes",0],["relax","relaxes",0],["miss","misses",0],["pass","passes",0],["kiss","kisses",0],["guess","guesses",0],["cross","crosses",0],["buzz","buzzes",1],["go","goes",0],["do","does",0]]},{"so":3,"ten":"phụ âm + y → bỏ y, thêm -ies","luat":"Quy tắc: tận cùng là phụ âm + y thì đổi y thành i rồi thêm -es.","tu":[["study","studies",0],["cry","cries",0],["try","tries",0],["fly","flies",0],["carry","carries",0],["hurry","hurries",0],["worry","worries",0],["copy","copies",0],["reply","replies",0],["tidy","tidies",0],["marry","marries",1],["fry","fries",0],["dry","dries",0],["apply","applies",1]]},{"so":4,"ten":"nguyên âm + y → chỉ thêm -s (bẫy hay gặp)","luat":"Quy tắc: tận cùng là chữ cái nguyên âm (a, e, i, o, u) + y: giữ y, thêm -s.","tu":[["play","plays",0],["enjoy","enjoys",0],["stay","stays",0],["say","says",0],["pay","pays",0],["buy","buys",0],["obey","obeys",1],["pray","prays",1],["annoy","annoys",1],["destroy","destroys",1],["spray","sprays",0],["delay","delays",1]]},{"so":5,"ten":"đặc biệt","luat":"Quy tắc: have → has (không phải «haves»); be → is (he / she / it is).","tu":[["have","has",0],["be","is",0]]}], TRONG_BAI = ["play","go","watch","drink","study","leave","work","have","like","live","do","eat","read","walk","wait","give","wash","brush","take","get","enjoy"];
  var TY = {1: 6, 2: 5, 3: 4, 4: 3, 5: 2}, TY12 = {1: 4, 2: 3, 3: 2, 4: 2, 5: 1};   /* VA-GIASOI8: lượt trên lớp 12 từ (thầy chốt 19/11) */
  var CHU = ['he', 'she', 'Tom', 'my mom', 'my dad', 'Lan'];
  var CON_VAT = { sleep: 'the cat', eat: 'the cat', run: 'the dog', drink: 'the cat', swim: 'the fish', fly: 'the bird', sing: 'the bird', walk: 'the dog', play: 'the cat' };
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
  W.ChiaNhanh = { KHO: KHO, TRONG_BAI: TRONG_BAI, TY: TY, GIAY: 15, rut: rut, chuan: chuan, ngayVN: ngayVN,
                  hatSong: function(phien){ return 'song-' + phien; }, SO_LOP: 12,   /* chơi CÙNG THẦY: hạt = mã PHIÊN thầy bấm Start (chơi lại cùng lượt cũng ra phiên mới) */
                  hatLop: function(luot){ return ngayVN() + '-' + luot; } };          /* lượt tự chạy trên lớp (cũ) */
})(window);
