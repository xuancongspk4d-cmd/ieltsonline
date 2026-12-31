/* ==VA-NGANSACH-23-12== EM TỰ LẬP NGÂN SÁCH 300,000đ RỒI CHIA SẺ VỚI CẢ LỚP — A2 RW Ch1 L4 slide «Making a budget».
   Thầy 23/12: «thiết kế phần này trên deck học sinh sao để học sinh có thể bấm và tạo budget cho mình một cách dễ dàng nhất và share với cả lớp nhé».
   MỘT nguồn, hai chỗ dùng: trang em nạp /khoi-ngansach.js · deck thầy nhúng nguyên văn (va_ngansach.py). Chỉ chạy khi trang có [data-ngansach].
   · Trang em: nút «💰 Make my budget» → bấm ＋ − từng khoản (10,000đ một nấc, giữ để chạy nhanh); phần còn lại tự vào Savings nên không bao giờ quá tiền;
     thanh màu + câu «I can spend … I can save …» tự ghép; 🔊 nghe câu của mình (giọng Ava có sẵn của trang); 📤 Share → tab Class thấy cả lớp.
   · Chia sẻ = một dòng submissions lesson BOARD-<bài>-VIETO (ĐÚNG đường ô viết ✍ đang chạy: bảng điểm, tiến bộ, học bổng đều bỏ qua),
     items[0] = {q:'viet', loai:'o', o:<mã ô>, nhan, doan:<câu>, tu, ten, ma, ns:{snacks,school,gifts,fun,save}} → bảng 📝 của deck cũng đọc được câu này.
     ma = mã ngẫu nhiên của máy em: tab Class trên máy em chỉ đọc cột items (không xin student_id của bạn khác), gom «mỗi bạn một thẻ» theo ma.
   · Deck thầy: nút «👀 Class budgets» → tường thẻ cả lớp (tự làm mới 5 giây, chạm một thẻ để phóng to cho em đọc) · «💰 Try it» để thầy làm mẫu.
   Không chấm điểm, không hỏi tiền thật của em. */
(function (D, W) {
  if (W.__nganSach) return;
  var SB = 'https://cshembjlifvknhsmucdz.supabase.co', BUOC = 10000;
  var MUC = [['snacks', '🍪', 'Snacks', 'snacks', '#f8c95c'], ['school', '🎒', 'School things', 'school things', '#6fc3f7'],
    ['gifts', '🎁', 'Gifts', 'gifts', '#ff9d7a'], ['fun', '🎮', 'Fun with friends', 'fun with friends', '#b9a6ff']];
  var MAUTK = '#57d9a3', hop = null, nhip = 0, xem = 'toi', dsLop = null, loiLop = '', dangGui = false, bao = '', lanTai = 0, phong = '', giu = 0, giu2 = 0, boClick = false;
  function GV() { return !!D.getElementById('deck'); }
  function the() { return D.querySelector('[data-ngansach]'); }
  function maO() { var e = the(); return (e && e.getAttribute('data-ngansach')) || 'S1'; }
  function TONG() { var e = the(); return +((e && e.getAttribute('data-tong')) || 300000); }
  function key() { var m = D.querySelector('meta[name=sb-key]'); return (m && m.content) || W.__SB_KEY || ''; }
  function bai() { return String((D.body && D.body.getAttribute('data-lesson')) || '').trim().toUpperCase().replace(/-NHA$/, ''); }
  function lay(k) { var v = ''; try { v = sessionStorage.getItem(k) || ''; } catch (e) {} if (!v) { try { v = localStorage.getItem(k) || ''; } catch (e) {} } return v; }
  function em() { return { id: lay('stu:id'), lop: lay('stu:class'), ten: lay('stu:name') }; }
  function lopGv() { try { return localStorage.getItem('chieu:lop:' + bai()) || W.__lvsClass || ''; } catch (e) { return W.__lvsClass || ''; } }
  function khoa() { var m = em(); return 'ngansach:' + bai() + ':' + (GV() ? 'gv' : (m.lop || 'chua') + ':' + (m.id || 'chua')); }
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').split(String.fromCharCode(39)).join('&#39;'); }
  function so(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function tien(n) { return so(n) + 'đ'; }
  function tieu(v) { return MUC.reduce(function (s, m) { return s + (+v[m[0]] || 0); }, 0); }
  function con(v) { return Math.max(0, TONG() - tieu(v)); }
  function dau(v) { return MUC.map(function (m) { return +v[m[0]] || 0; }).join('-'); }
  function nho() {
    var v = {}; try { v = JSON.parse(localStorage.getItem(khoa()) || '{}') || {}; } catch (e) {}
    var r = { nop: String(v.nop || ''), ma: String(v.ma || '') };
    MUC.forEach(function (m) { r[m[0]] = Math.max(0, +v[m[0]] || 0); });
    if (tieu(r) > TONG()) MUC.forEach(function (m) { r[m[0]] = 0; });
    return r;
  }
  function luu(v) { try { localStorage.setItem(khoa(), JSON.stringify(v)); } catch (e) {} }
  /* câu nói theo khung của bài, mỗi câu tối đa HAI khoản cho em A2 dễ đọc thành tiếng: «I can spend A on x and B on y. I can also spend C on z and D on w. I can save S.» (Codex soi vòng 2, 23/12) */
  function cau(v, kieu) {
    function so1(n) { return kieu === 'html' ? '<b>' + tien(n) + '</b>' : kieu === 'doc' ? so(n) + ' dong' : tien(n); }
    var ph = MUC.filter(function (m) { return +v[m[0]] > 0; }).map(function (m) { return so1(+v[m[0]]) + ' on ' + (kieu === 'html' ? '<b style=\'color:' + m[4] + '\'>' + m[3] + '</b>' : m[3]); });
    if (!ph.length) return '';
    var s = con(v);
    return 'I can spend ' + ph.slice(0, 2).join(' and ') + '. ' + (ph.length > 2 ? 'I can also spend ' + ph.slice(2).join(' and ') + '. ' : '') + (s > 0 ? 'I can save ' + so1(s) + '.' : 'I can’t save any money.');
  }
  function doan(v) {   /* ruột thanh màu: từng khoản + savings */
    var T = TONG(), s = con(v);
    return MUC.map(function (m) { var n = +v[m[0]] || 0; return '<i style=\'width:' + (n / T * 100) + '%;background:' + m[4] + '\'></i>'; }).join('') + '<i style=\'width:' + (s / T * 100) + '%;background:' + MAUTK + '\'></i>';
  }
  function tenNgan(t) { return String(t || '').trim().split(/\s+/).slice(-2).join(' '); }
  function css() {
    if (D.getElementById('nsCss')) return;
    var st = D.createElement('style'); st.id = 'nsCss';
    st.textContent = '.nsMo{display:inline-block;margin:10px 10px 4px 0;padding:12px 22px;min-height:48px;border:0;border-radius:99px;background:#3ee8d3;color:#06332c;font:800 18px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer}'
      + '.nsMo.phu{background:transparent;color:inherit;box-shadow:inset 0 0 0 2px currentColor}.nsCuaEm{margin-top:8px}.nsCuaEm:empty{display:none}.nsCo [data-ns-khung]{display:none!important}#deck .nsMo{font-size:27px;padding:14px 30px;min-height:0}'
      + '#nsHop{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483600;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:#0a1c30;color:#f4f1ea;font:500 17px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:left}'
      + '#nsHop *{box-sizing:border-box}#nsHop button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'
      + '#nsTrong{max-width:640px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(20px + env(safe-area-inset-bottom,0px))}'
      + '#nsDau{display:flex;gap:8px;align-items:center}#nsDau .nsTab{flex:1;height:46px;border:0;border-radius:12px;background:rgba(255,255,255,.09);color:#f4f1ea;font-size:17px;font-weight:800}#nsDau .nsTab.on{background:#3ee8d3;color:#06332c}#nsDau .nsTab[disabled]{opacity:.45;cursor:default}'
      + '#nsDong{flex:none;width:46px;height:46px;border-radius:12px;border:1.5px solid rgba(255,255,255,.4);background:transparent;color:#fff;font-size:20px;font-weight:800}'
      + '.nsHeo{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:14px 2px 8px;font-size:19px;font-weight:700}.nsHeo b{font-size:30px;color:' + MAUTK + '}'
      + '.nsThanh{display:flex;height:22px;border-radius:99px;overflow:hidden;background:rgba(255,255,255,.12)}.nsThanh i{display:block;height:100%}'
      + '.nsHang{display:flex;align-items:center;gap:10px;margin-top:10px;padding:8px 8px 8px 12px;border-radius:16px;background:rgba(255,255,255,.07);border-left:6px solid #fff}'
      + '.nsHang .nsEmo{font-size:28px;line-height:1}.nsHang .nsTen{flex:1;min-width:0;font-size:17px;font-weight:700;line-height:1.25}.nsHang .nsTen b{display:block;font-size:22px}'
      + '.nsHang button{flex:none;width:54px;height:54px;border-radius:50%;border:0;font-size:28px;font-weight:800;line-height:1;background:#3ee8d3;color:#06332c;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.nsHang button.tru{background:rgba(255,255,255,.16);color:#fff}.nsHang button[disabled]{opacity:.3;cursor:default}'
      + '.nsCau{margin-top:14px;padding:12px 14px;border-radius:16px;background:#12304d;font-size:20px;line-height:1.5}.nsNghe{display:inline-block;margin-top:8px;height:44px;padding:0 18px;border-radius:99px;border:1.5px solid rgba(255,255,255,.45);background:transparent;color:#fff;font-size:16px;font-weight:700}'
      + '.nsGui{display:block;width:100%;margin-top:14px;height:58px;border:0;border-radius:99px;background:#f8c95c;color:#2a1f00;font-size:20px;font-weight:800}.nsGui[disabled]{opacity:.45;cursor:default}.nsBao{min-height:1.4em;margin-top:10px;text-align:center;color:#f8c95c;font-weight:700}'
      + '.nsThe{margin-top:12px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.08);border:2px solid transparent}.nsThe.toi{border-color:#3ee8d3}.nsAi{display:flex;justify-content:space-between;gap:10px;font-weight:800;font-size:18px;margin-bottom:8px}.nsAi span:last-child{color:' + MAUTK + ';white-space:nowrap}.nsThe p{margin:8px 0 0;font-size:17px}'
      + '#nsHop.gv #nsTrong{max-width:1500px;padding:22px 40px 40px}#nsHop.gv #nsDau h3{flex:1;margin:0;font-size:34px;font-weight:800;color:#f4f1ea}#nsHop.gv #nsDau h3 small{font-size:22px;font-weight:600;opacity:.75;margin-left:14px}#nsHop.gv #nsDau .nsTab{flex:none;padding:0 22px}'
      + '#nsHop.gv .nsLuoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));gap:18px;margin-top:20px}#nsHop.gv .nsThe{margin:0;padding:18px 20px;cursor:zoom-in}#nsHop.gv .nsAi{font-size:24px}#nsHop.gv .nsThe p{font-size:22px;line-height:1.45}'
      + '#nsHop.gv .nsLuoi.mot{grid-template-columns:1fr}#nsHop.gv .mot .nsThe{cursor:zoom-out;padding:36px 44px}#nsHop.gv .mot .nsAi{font-size:40px}#nsHop.gv .mot p{font-size:44px;line-height:1.4;margin-top:22px}#nsHop.gv .mot .nsThanh{height:44px}'
      + '#nsHop.gv .nsHoi{margin-top:18px;font-size:24px;opacity:.9}#nsHop.gv .nsMau{max-width:680px;margin:0 auto}';
    (D.head || D.documentElement).appendChild(st);
  }
  /* ── bảng của em: dựng MỘT lần, mỗi lần bấm chỉ đổi chữ (không thay nút đang giữ dưới ngón tay) ── */
  function khungToi() {
    return '<div class=\'nsHeo\'><span>🐷 Savings</span><b id=\'nsCon\'></b></div><div class=\'nsThanh\' id=\'nsVach\'></div>'
      + MUC.map(function (m) { return '<div class=\'nsHang\' style=\'border-left-color:' + m[4] + '\'><span class=\'nsEmo\'>' + m[1] + '</span><span class=\'nsTen\'>' + m[2] + '<b data-so=\'' + m[0] + '\' data-mau=\'' + m[4] + '\'></b></span>'
          + '<button type=\'button\' class=\'tru\' data-k=\'' + m[0] + '\' data-d=\'-1\' aria-label=\'Less for ' + m[3] + '\'>−</button><button type=\'button\' data-k=\'' + m[0] + '\' data-d=\'1\' aria-label=\'More for ' + m[3] + '\'>＋</button></div>'; }).join('')
      + '<div class=\'nsCau\'><div id=\'nsNoi\'></div><button type=\'button\' class=\'nsNghe\'>🔊 Listen</button></div>'
      + (GV() ? '' : '<button type=\'button\' class=\'nsGui\'></button><div class=\'nsBao\' id=\'nsBao\'></div>');
  }
  function capNhat() {
    if (!hop || !D.getElementById('nsCon')) return;
    var v = nho(), c = con(v), co = tieu(v) > 0, da = !!v.nop && v.nop === dau(v);
    D.getElementById('nsCon').textContent = tien(c); D.getElementById('nsVach').innerHTML = doan(v);
    [].forEach.call(hop.querySelectorAll('[data-so]'), function (b) { var n = v[b.getAttribute('data-so')]; b.textContent = tien(n); b.style.color = n ? b.getAttribute('data-mau') : 'rgba(255,255,255,.55)'; });
    [].forEach.call(hop.querySelectorAll('button[data-k]'), function (b) { b.disabled = b.getAttribute('data-d') === '1' ? c < BUOC : !v[b.getAttribute('data-k')]; });
    D.getElementById('nsNoi').innerHTML = co ? '🗣 ' + cau(v, 'html') : 'You have <b>' + tien(TONG()) + '</b> for one month. Tap <b>＋</b> to spend. The rest is your savings.';
    hop.querySelector('.nsNghe').style.display = co ? '' : 'none';
    var g = hop.querySelector('.nsGui'); if (g) { g.disabled = !co || dangGui || da; g.textContent = dangGui ? '⏳ Sending…' : da ? '✓ Shared' : v.nop ? '📤 Share again' : '📤 Share with the class'; }
    var o = D.getElementById('nsBao'); if (o) o.textContent = bao;
  }
  /* ── cả lớp ── */
  function dsHs() { try { var g = W.__nopGop && W.__nopGop(); return ((g && g.hs) || []).filter(function (s) { return s && s.id; }); } catch (e) { return []; } }
  function laMay(t) { return /^(?:(?:GAME|BANG|BẢNG) ?|TH[ỬU] ?[12]? ?|PHI[ẾE]U ?)·/.test(String(t || '').trim()); }
  function locMoi(rows, theoMa) {   /* mỗi em bản MỚI NHẤT (rows xếp mới → cũ), chỉ dòng có ns của đúng ô, không quá tổng tiền */
    var da = {}, r = [];
    (rows || []).forEach(function (x) {
      var it = x.items; if (typeof it === 'string') { try { it = JSON.parse(it); } catch (e) { it = []; } }
      it = (it || [])[0] || {}; var ai = theoMa ? it.ma : x.student_id;
      if (!it.ns || String(it.o || '') !== maO() || !ai || da[ai]) return;
      da[ai] = 1; var v = {}; MUC.forEach(function (m) { v[m[0]] = Math.max(0, +it.ns[m[0]] || 0); });
      if (tieu(v) > TONG() || !tieu(v)) return;
      r.push({ id: String(ai), ten: String(it.ten || '').slice(0, 40), v: v, t: x.created_at });
    });
    return r;
  }
  function tai() {
    var gv = GV(), lop = gv ? lopGv() : em().lop, k = key(), my = ++lanTai, tu = Date.now() - 14 * 86400000;   /* trang em: 14 ngày — ở nhà mở lại vẫn thấy ngân sách của lớp */
    if (!lop || !k) { loiLop = gv ? 'Bấm 📡 Chiếu (nhập mã lớp) trước nhé.' : 'Em vào lớp trước nhé.'; veLop(); return; }
    if (gv) { try { var c = W.__locNop && W.__locNop.cutoff && W.__locNop.cutoff(); tu = typeof c === 'number' ? c : (c ? Date.parse(c) || 0 : 0); } catch (e) {} }
    W.fetch(SB + '/rest/v1/submissions?class_id=eq.' + encodeURIComponent(lop) + '&lesson=eq.' + encodeURIComponent('BOARD-' + bai() + '-VIETO') + (tu ? '&created_at=gte.' + encodeURIComponent(new Date(tu).toISOString()) : '')
      + '&select=' + (gv ? 'student_id,' : '') + 'items,created_at&order=created_at.desc&limit=300', { headers: { apikey: k, Authorization: 'Bearer ' + k } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { if (my < tai.xong) return; tai.xong = my; loiLop = ''; dsLop = locMoi(d, !gv); veLop(); veNut(); })['catch'](function () { if (my < tai.xong) return; loiLop = '⚠ Mất mạng — đang thử lại…'; veLop(); });
  }
  function theLop() {
    var gv = GV(), toi = gv ? '' : nho().ma, tl = {}, ds = (dsLop || []).slice();
    if (gv) dsHs().forEach(function (s) { tl[s.id] = s; });
    ds.sort(function (a, b) { return (b.id === toi) - (a.id === toi) || (Date.parse(a.t) - Date.parse(b.t)); });
    if (phong && ds.some(function (x) { return x.id === phong; })) ds = ds.filter(function (x) { return x.id === phong; }); else phong = '';
    return ds.map(function (x) {
      var s = tl[x.id], ten = gv ? ((s && s.name) || x.ten || '…') : tenNgan(x.ten) || '…', t = String(!s || s.team == null ? '' : s.team).trim().toUpperCase(), d = (t === 'L' || t === '0') ? '🦁 ' : (t === 'D' || t === '1') ? '🐬 ' : '', la = !gv && x.id === toi;
      return '<div class=\'nsThe' + (la ? ' toi' : '') + '\' data-id=\'' + esc(x.id) + '\'><div class=\'nsAi\'><span>' + d + esc(ten) + (la ? ' (you)' : '') + '</span><span>🐷 ' + tien(con(x.v)) + '</span></div><div class=\'nsThanh\'>' + doan(x.v) + '</div><p>' + cau(x.v, 'html') + '</p></div>';
    }).join('');
  }
  function veLop() {
    var o = D.getElementById('nsLop'), d = D.getElementById('nsDem'), n = (dsLop || []).length;
    if (d) { var s = GV() ? dsHs().filter(function (x) { return !laMay(x.name); }).length : 0; d.textContent = GV() ? (xem === 'lop' ? n + (s ? '/' + s : '') + ' shared' : '') : n ? '(' + n + ')' : ''; }
    if (!o) return;
    var h = theLop(), hoi = hop && hop.querySelector('.nsHoi');
    if (hoi) { var mot = phong && (dsLop || []).filter(function (x) { return x.id === phong; })[0], hs = mot && dsHs().filter(function (x) { return x.id === phong; })[0], tn = mot ? tenNgan((hs && hs.name) || mot.ten) || 'your friend' : '';
      hoi.textContent = mot ? '🗣 How much can ' + tn + ' save? · What can ' + tn + ' spend money on?' : '🗣 Who saves the most? · Whose plan is like yours?'; }   /* thẻ phóng to: chủ thẻ đọc xong, thầy hỏi một bạn khác */
    o.innerHTML = (loiLop ? '<div class=\'nsBao\'>' + esc(loiLop) + '</div>' : '') + (h ? '<div class=\'nsLuoi' + (phong ? ' mot' : '') + '\'>' + h + '</div>' : loiLop ? '' : '<div class=\'nsBao\'>' + (!dsLop ? '⏳' : GV() ? 'Chưa em nào chia sẻ.' : 'No budgets yet.') + '</div>');
  }
  function veNut() {   /* nút trên slide: số em đã chia sẻ · câu của em */
    var e = the(); if (!e) return;
    var n = e.querySelector('.nsDemNut'); if (n) n.textContent = dsLop && dsLop.length ? ' · ' + dsLop.length : '';
    if (GV()) return;
    var v = nho(), c = e.querySelector('.nsCuaEm'), b = e.querySelector('.nsMo');
    if (c) c.innerHTML = tieu(v) ? cau(v, 'html') : '';
    e.classList.toggle('nsCo', tieu(v) > 0);   /* đã có câu của mình thì khung mẫu + gợi ý trên thẻ ẩn đi cho gọn */
    if (b) b.textContent = !tieu(v) ? '💰 Make my budget' : v.nop === dau(v) ? '✓ Shared · See the class' : '💰 My budget · not shared yet';
  }
  /* ── khung ── */
  function ve() {
    if (!hop) return;
    var gv = GV(), v = nho(), t = D.getElementById('nsTrong'), x = '<button type=\'button\' id=\'nsDong\' aria-label=\'Close\'>✕</button></div>';
    if (gv) t.innerHTML = '<div id=\'nsDau\'><h3>' + (xem === 'lop' ? '👀 Class budgets · ' + tien(TONG()) : '💰 My budget for one month') + '<small id=\'nsDem\'></small></h3><button type=\'button\' class=\'nsTab\' data-xem=\'' + (xem === 'lop' ? 'toi\'>💰 Try it' : 'lop\'>👀 Class budgets') + '</button>' + x
      + (xem === 'lop' ? '<div class=\'nsHoi\'></div><div id=\'nsLop\'></div>' : '<div class=\'nsMau\'>' + khungToi() + '</div>');
    else t.innerHTML = '<div id=\'nsDau\'><button type=\'button\' class=\'nsTab' + (xem === 'toi' ? ' on' : '') + '\' data-xem=\'toi\'>💰 My budget</button><button type=\'button\' class=\'nsTab' + (xem === 'lop' ? ' on' : '') + '\' data-xem=\'lop\'' + (v.nop ? '' : ' disabled') + '>👀 Class <span id=\'nsDem\'></span></button>' + x
      + (xem === 'lop' ? '<div id=\'nsLop\'></div>' : khungToi());
    veLop(); capNhat();
  }
  function doi(k, d) {
    var v = nho(), n = v[k] + d * BUOC;
    if (n < 0 || (d > 0 && con(v) < BUOC)) return false;
    v[k] = n; bao = ''; luu(v); capNhat(); veNut(); return true;
  }
  function gui() {
    var v = nho(), me = em(), t = cau(v, 'chu'), k = key();
    if (!t || dangGui) return;
    if (!me.id || !me.lop) { bao = '⚠ Em bấm ✕, vào lớp (👩‍🎓 Vào lớp) rồi chia sẻ lại nhé.'; capNhat(); return; }
    if (!k) { bao = '⚠ Thiếu khoá — nhắc thầy nhé.'; capNhat(); return; }
    if (!v.ma) { v.ma = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3); luu(v); }
    var ns = { save: con(v) }, dn = dau(v), kh = khoa(); MUC.forEach(function (m) { ns[m[0]] = v[m[0]]; });
    dangGui = true; bao = ''; capNhat();
    W.fetch(SB + '/rest/v1/submissions', { method: 'POST', headers: { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ student_id: me.id, class_id: me.lop, lesson: 'BOARD-' + bai() + '-VIETO', right_cnt: 0, total_cnt: 0, blank_cnt: 0, source: 'api',
        items: [{ q: 'viet', loai: 'o', o: maO(), nhan: ((the().closest('section') || the()).getAttribute('data-label')) || '', doan: t, tu: t.split(/\s+/).length, ten: tenNgan(me.ten), ma: v.ma, ns: ns }] }) })
      .then(function (r) {
        dangGui = false;
        if (r.ok) { if (khoa() === kh) { var w = nho(); w.nop = dn; luu(w); } xem = 'lop'; dsLop = null; ve(); veNut(); tai(); return; }
        return r.text().then(function (x) { bao = /23503|22P02|foreign key|invalid input syntax for type uuid/i.test(x) ? '👋 Thầy vừa cập nhật lớp — em vào lớp lại (👩‍🎓) rồi chia sẻ nhé.' : '⚠ Chưa gửi được (lỗi ' + r.status + ') — bấm lại nhé.'; capNhat(); });
      })['catch'](function () { dangGui = false; bao = '⚠ Mất mạng — bấm lại khi có mạng nhé.'; capNhat(); });
  }
  function nghe(b) {
    var t = cau(nho(), 'doc'); if (!t) return;
    function may() { try { W.speechSynthesis.cancel(); var u = new W.SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.92; W.speechSynthesis.speak(u); } catch (e) {} }
    if (W.__azDoc) W.__azDoc(t, b, may); else may();
  }
  function thoiGiu() { clearTimeout(giu); clearInterval(giu2); giu = giu2 = 0; }
  function mo(x) {
    css(); dong(); xem = x || 'toi'; phong = ''; bao = ''; boClick = false;
    if (!GV() && xem === 'lop' && !nho().nop) xem = 'toi';
    hop = D.createElement('div'); hop.id = 'nsHop'; if (GV()) hop.className = 'gv';
    hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true'); hop.setAttribute('aria-label', 'My budget');
    hop.innerHTML = '<div id=\'nsTrong\'></div>'; D.body.appendChild(hop); if (!GV()) { try { W.history.pushState({ nsHop: 1 }, ''); } catch (e) {} }
    hop.addEventListener('pointerdown', function (e) {
      e.stopPropagation(); boClick = false;
      var b = e.target.closest && e.target.closest('button[data-k]'); if (!b || b.disabled || e.button > 0) return;
      var k = b.getAttribute('data-k'), d = +b.getAttribute('data-d'); thoiGiu(); boClick = true;
      if (!doi(k, d)) return;
      try { if (W.navigator.vibrate) W.navigator.vibrate(8); } catch (_) {}
      giu = setTimeout(function () { giu2 = setInterval(function () { if (!hop || !doi(k, d)) thoiGiu(); }, 110); }, 400);
    });
    ['pointerup', 'pointercancel', 'pointerleave', 'touchend', 'touchcancel'].forEach(function (k) { hop.addEventListener(k, function (e) { thoiGiu(); e.stopPropagation(); }); });
    hop.addEventListener('contextmenu', function (e) { thoiGiu(); if (e.target.closest && e.target.closest('button')) e.preventDefault(); });
    ['touchstart', 'touchmove', 'wheel', 'mousedown'].forEach(function (k) { hop.addEventListener(k, function (e) { e.stopPropagation(); }, { passive: true }); });
    hop.addEventListener('click', function (e) {
      e.stopPropagation(); var b = e.target.closest && e.target.closest('button');
      if (!b) { var th = GV() && e.target.closest && e.target.closest('.nsThe'); if (th) { phong = phong ? '' : th.getAttribute('data-id'); veLop(); } return; }
      if (b.hasAttribute('data-k')) { if (boClick) { boClick = false; return; } doi(b.getAttribute('data-k'), +b.getAttribute('data-d')); return; }   /* bàn phím / trình đọc màn: click không có pointerdown trước */
      if (b.id === 'nsDong') { dong(); return; }
      if (b.hasAttribute('data-xem')) { xem = b.getAttribute('data-xem'); phong = ''; hop.scrollTop = 0; ve(); if (xem === 'lop') tai(); return; }
      if (b.classList.contains('nsGui')) gui(); else if (b.classList.contains('nsNghe')) nghe(b);
    });
    ve(); if (xem === 'lop') tai();
    nhip = setInterval(function () {
      if (!hop) return; var e = the(), s = e && e.closest('section');
      if (!e || (s && !s.classList.contains('on') && W.getComputedStyle(s).display === 'none')) { dong(); return; }   /* thầy sang slide khác → khung tự đóng, số tiền đã lưu trên máy */
      if (xem === 'lop') tai();
    }, 5000);
  }
  function dong(tuLichSu) {
    thoiGiu(); clearInterval(nhip); if (!hop) return; hop.remove(); hop = null; try { if (W.__azDung) W.__azDung(); } catch (e) {} veNut();
    try { if (tuLichSu !== true && W.history.state && W.history.state.nsHop) W.history.back(); } catch (e) {}   /* nút Quay lại của điện thoại chỉ đóng bảng, không rời bài */
  }
  function gan() {
    var e = the(); if (!e) return; css();
    if (e.querySelector('.nsMo')) return;
    var h = D.createElement('div'), cho = e.querySelector('[data-ns-cho]'); h.className = 'nsNutHang';
    h.innerHTML = GV() ? '<button type=\'button\' class=\'nsMo\' data-ns=\'lop\'>👀 Class budgets<span class=\'nsDemNut\'></span></button><button type=\'button\' class=\'nsMo phu\' data-ns=\'toi\'>💰 Try it</button>'
      : '<button type=\'button\' class=\'nsMo\' data-ns=\'toi\'>💰 Make my budget</button><div class=\'nsCuaEm\'></div>';
    (cho || e).appendChild(h); veNut();
  }
  W.addEventListener('pointerup', thoiGiu, true); W.addEventListener('pointercancel', thoiGiu, true); W.addEventListener('blur', thoiGiu);
  D.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.nsMo') : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var x = b.getAttribute('data-ns'), v = nho(); if (!GV() && v.nop && v.nop === dau(v)) x = 'lop';
    mo(x);
  }, true);
  W.addEventListener('popstate', function () { if (hop) dong(true); });
  W.addEventListener('keydown', function (e) {
    if (!hop) return;
    if (e.key === 'Escape') { if (phong) { phong = ''; veLop(); } else dong(); e.preventDefault(); e.stopImmediatePropagation(); }
    else if (/^(Arrow|Page|Home|End)/.test(e.key) || (e.key === ' ' && !(e.target && e.target.tagName === 'BUTTON'))) e.stopImmediatePropagation();
  }, true);
  W.__nganSach = { mo: mo, dong: dong, cau: cau, con: con, locMoi: locMoi, doi: doi, nho: nho, dangMo: function () { return !!hop; } };
  gan(); setInterval(gan, 1000);
})(document, window);
