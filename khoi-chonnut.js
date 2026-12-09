/* ==VA-CHONNUT-26-11== game «⚡ Chia nhanh» — BẤM NÚT CHỌN thay cho gõ, ở các bài mà đáp án là một tập nhỏ đóng (and/but · in/on/under… · is/are …).
   Thầy 26/11: «bấm nút nhé. Xem lại xem game nào nên thiết kế lại theo hướng bấm nút chọn thì sửa lại giúp tôi.»
   Trang game gọi ChonNut.gan(ô gõ, thẻ, hàm nộp) ngay sau khi vẽ ô gõ (cả chơi cùng thầy lẫn tự chơi ở nhà). Bài không có trong BANG → không làm gì (vẫn gõ).
   Nút đặt giá trị vào ô gõ rồi gọi đúng hàm nộp sẵn có → cách chấm (chuan(a) === x.d), cách gửi bài, sổ điểm KHÔNG đổi.
   Nguồn: _Chung/ma nguon (deck Tong Quat)/khoi_chonnut.js → site/khoi-chonnut.js (va_chonnut.py chép). */
(function (W, D) {
  if (W.ChonNut) return;
  function q(a) { return a.map(function (s) { return typeof s === 'string' ? { t: s, v: s } : s; }); }
  var BANG = {
    '12': function () { return q(['am', 'is', 'are', 'has', 'have']); },
    '15': function () { return q(['is', 'are']); },
    '16': function () { return q(['in', 'on', 'under', 'next to', 'between']); },
    '17': function () { return q(['my', 'your', 'his', 'her', 'our', 'their']); },
    '18': function () { return q(['do', 'does']); },
    '23': function (x) { var a = String(x.d || '').replace(/^not (as|so) /, 'as '); return q([a, 'not ' + a]); },
    '24': function () { return q(['and', 'but']); },
    '25': function () { return q(['because', 'because of']); },
    '26': function (x) { var v = String(x.d || '').replace(/^should(n't| not)? /, ''); return q(['should ' + v, "shouldn't " + v]); },
    '27': function () { return q(["mustn't", "don't have to"]); },
    '28': function () { return [{ t: 'Can I … ?', v: 'can i' }, { t: 'Could you … ?', v: 'could you' }]; },
    '29': function () { return q(['a few', 'a little']); }
  };
  function bai() { var m = /chia-nhanh-(\d\d)/.exec(String(W.location && W.location.pathname || '')); return m ? m[1] : ''; }
  function gan(o, x, nop) {
    var f = BANG[bai()]; if (!f || !o || !x) return false;
    var ds = f(x); if (!ds || ds.length < 2) return false;
    var cu = o.parentNode && o.parentNode.querySelector('.chonNut'); if (cu) cu.parentNode.removeChild(cu);
    var hop = D.createElement('div'); hop.className = 'chonNut';
    ds.forEach(function (c) {
      var b = D.createElement('button'); b.type = 'button'; b.textContent = c.t; b.setAttribute('data-v', c.v);
      if (o.disabled) b.disabled = true;
      b.onclick = function () { if (o.disabled || b.disabled) return; o.value = c.v; [].forEach.call(hop.children, function (k) { k.disabled = true; }); b.className = 'chon'; nop(); };
      hop.appendChild(b);
    });
    o.style.display = 'none'; o.blur(); o.parentNode.insertBefore(hop, o.nextSibling);
    var sn = D.getElementById('sNop'); if (sn) sn.style.display = 'none';
    var g = o.parentNode.querySelector('.ghi'); if (g && !o.disabled) g.textContent = 'Bấm chọn đáp án đúng.';
    return true;
  }
  var st = D.createElement('style');
  st.textContent = '.chonNut{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0 4px}'
    + '.chonNut button{flex:1 1 40%;min-height:56px;padding:10px 14px;border-radius:14px;border:2px solid #f8c95c;background:#0a1422;color:#fff;font:800 22px system-ui,sans-serif;cursor:pointer}'
    + '.chonNut button.chon{background:#f8c95c;color:#1d1400}.chonNut button:disabled{opacity:.6;cursor:default}.chonNut button.chon:disabled{opacity:1}';
  (D.head || D.documentElement).appendChild(st);
  /* màn «Sẵn sàng?»: đổi lời dặn «gõ … rồi bấm Enter» thành «bấm nút …» (chỉ bài có trong BANG) */
  function doiLoi(goc) {
    if (!BANG[bai()] || !goc) return;
    var w = D.createTreeWalker(goc, 4, null), n, ds = [];
    while ((n = w.nextNode())) ds.push(n);
    ds.forEach(function (t) {
      var s = t.nodeValue, m = s.replace(/ ?Không gõ lại phần sau[^.]*\.?/g, '').replace(/ ?Gõ «[^.]*cũng được\.?/g, '')
        .replace(/( rồi bấm Enter|, bấm Enter)/g, '').replace(/gõ (MỘT từ |HAI từ mở đầu: )?/g, 'bấm nút ');
      if (m !== s) t.nodeValue = m;
    });
  }
  function canh() {
    var man = D.getElementById('man'); if (!man || !BANG[bai()] || !W.MutationObserver) return;
    doiLoi(man); new W.MutationObserver(function () { if (D.getElementById('bDi')) doiLoi(man); }).observe(man, { childList: true, subtree: true });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', canh); else canh();
  W.ChonNut = { ban: 'VA-CHONNUT-26-11', BANG: BANG, gan: gan, bai: bai };
})(window, document);
