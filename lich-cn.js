/* ==VA-LICHCN-25-12== Dòng báo lớp Chủ Nhật tự đổi theo lịch thầy đặt: nghỉ · tuần riêng · buổi miễn phí tới.
   Trang nào cần: đặt <span data-lich-cn hidden></span> (hoặc có sẵn chữ nền bên trong) + <script src="/lich-cn.js" defer></script>.
   Chỉ ĐỌC lịch (gv_lich + ot_lich_pa_doc, như /lich-lop-mien-phi). Mất mạng / lịch trống → giữ nguyên chữ nền, không báo gì.
   Bản gốc: _Chung/DUET 25-12/lich-cn.js */
(function(){
  if (window.__lichCn) return;
  var SB = 'https://cshembjlifvknhsmucdz.supabase.co', LOP = 'OT-99999';
  var K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';
  var THU = ['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
  function h2(n){ return (n < 10 ? '0' : '') + n; }
  function vn(luc){ return new Date(new Date(luc).getTime() + 7 * 36e5); }
  function ngay(luc){ var x = vn(luc); return THU[x.getUTCDay()] + ' ' + h2(x.getUTCDate()) + '/' + h2(x.getUTCMonth() + 1); }
  function gio(luc){ var x = vn(luc); return h2(x.getUTCHours()) + ':' + h2(x.getUTCMinutes()); }
  /* tuần riêng: đếm như /lich-lop-mien-phi (VA-LICHRIENG-11-12) */
  function rieng(n){ var t = Date.parse(String(n).slice(0, 10) + 'T00:00:00Z'), a = Date.parse('2026-12-13T00:00:00Z'); return t >= a && Math.round((t - a) / 864e5) % 14 === 0; }
  /* → chữ một dòng, hoặc '' khi không đủ dữ liệu */
  function chu(g, ds, bay){
    var PA = {}; (ds || []).forEach(function(x){ PA[String(x.ngay).slice(0, 10)] = x; });
    var toi = ((g && g.buoi) || []).filter(function(b){ return new Date(b.luc).getTime() + 36e5 > bay && (b.kieu === 'nghi' || PA[String(b.ngay).slice(0, 10)]); })
      .sort(function(a, b){ return new Date(a.luc) - new Date(b.luc); });
    function bai(b){ return PA[String(b.ngay).slice(0, 10)] || {}; }
    function mienPhi(b){ return b.kieu !== 'nghi' && !rieng(b.ngay) && bai(b).bai !== 'ie-noi'; }
    var d = toi[0], m = toi.filter(mienPhi)[0]; if (!d || !m) return '';
    var ten = /^gia\d\d$/.test(bai(m).bai || '') ? 'Ngữ pháp' : 'Phát âm', sau = ngay(m.luc) + ' · ' + gio(m.luc) + ' · ' + ten;
    if (d === m) return (new Date(m.luc).getTime() <= bay ? '🔴 Buổi miễn phí đang học · ' : '📅 Buổi miễn phí tới: ') + sau;
    if (d.kieu === 'nghi') return '🚫 ' + ngay(d.luc) + ' lớp nghỉ · buổi miễn phí tới: ' + sau;
    return '🎓 ' + ngay(d.luc) + ' là tuần riêng cho lớp Tổng Quát và bạn có gói · buổi miễn phí tới: ' + sau;
  }
  function ve(c){ if (!c) return; [].forEach.call(document.querySelectorAll('[data-lich-cn]'), function(o){ o.textContent = c; o.hidden = false; o.style.fontWeight = '700'; }); }
  function rpc(t){ return fetch(SB + '/rest/v1/rpc/' + t, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_lop: LOP }) })
    .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); }); }
  window.__lichCn = { chu: chu, ve: ve };
  if (document.querySelector('[data-lich-cn]')) Promise.all([rpc('gv_lich'), rpc('ot_lich_pa_doc')]).then(function(kq){ ve(chu(kq[0], kq[1], Date.now())); })['catch'](function(){});
})();
