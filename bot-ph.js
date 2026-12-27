/* ==VA-BOTPH-24-10== · bot-ph.js — nút «💬 Hỏi thầy Công» + khung chat hỏi đáp (Worker /hoi)
   SINH bằng va_botph.py từ _Chung/ma nguon (deck Tong Quat)/khoi_botph_app.js — ĐỪNG sửa tay site/bot-ph.js.
   Gắn: <script src="/bot-ph.js" defer data-che-do="khach"></script> (va_botph.py gắn theo danh sách trắng).
   che_do 'lop' (bot học sinh lớp trả phí) để dành đợt sau — worker hiện chỉ mở 'khach'.
   ==VA-BOTPH2-24-10== trả lời có {form:{loai,khoa}} → nút «📝 Để lại Zalo cho thầy nhắn» / «📋 Ghi tên chờ lớp …» mở FORM trong khung
   (tên con · lớp · Zalo · nhu cầu · khoá · ô đồng ý — KHÔNG tick thì không gửi) → POST /hoi_lh. {test:true} → nút làm bài kiểm tra
   đầu vào. Máy đã nộp test (localStorage «PLC-danop-v1» của test-dau-vao) → gửi kèm {test:{da_nop,ngay}} (không gửi tên). */
(function botPhChay() {
  if (window.__botPh) return;
  /* ==VA-NGUONBOT-26-12== nhớ khách tới từ đâu, cùng ô app.nguon với cai-app.js. Nguồn NGOÀI (mạng xã hội) thắng; dấu trong nhà (trangchu, dethi…) không đè lên nguồn ngoài đã nhớ */
  try { var _ng = new URLSearchParams(location.search).get('nguon');
    if (_ng && _ng !== 'app' && /^[a-z0-9-]{1,20}$/.test(_ng) && (/^(yt|tt|fb|ig|gg|zalo|qr|smartlink|share)$/.test(_ng) || !sessionStorage.getItem('app.nguon'))) sessionStorage.setItem('app.nguon', _ng);
  } catch (e) {}
  /* ==VA-BOTPHDECK-08-11== trang deck học sinh (hoc-<cặp âm>): bộ mở gói deck THAY CẢ <html> sau khi trang tải → nút bot gắn sớm bị
     xoá theo (đo trên Chrome thật 08/11: bot-ph.js bản mới đã chạy, __bphXetSlide có, nhưng #bphNut KHÔNG nằm trong trang).
     → chờ tới khi deck đã mở gói (có <deck-stage> chứa <section>) rồi mới dựng bot; tối đa 60 giây. */
  if (/\/hoc-(?!a1-|a2-|b1-|ielts|online|on-)[a-z]+-[a-z]+(\.html?)?$/i.test(location.pathname) && !document.querySelector('deck-stage section')) {
    var _dn = 0, _hen = setInterval(function () { if (document.querySelector('deck-stage section') || ++_dn > 150) { clearInterval(_hen); setTimeout(botPhChay, 300); } }, 400);
    return; }
  window.__botPh = 1;
  /* ==VA-BOTLOP-24-10== không hiện bot trong giờ học trên lớp: trang học hoc-… / bai-… mở KHÔNG có ?nha=1, và deck */
  /* ==VA-BOTPAMP-03-11== thầy 03/11: «lớp miễn phí … thêm bot vào slide đầu tiên của deck học sinh và các slide cuối sau khi các em đã học xong».
     Trang học phát âm miễn phí hoc-<cặp âm>.html (không phải hoc-a1/a2/b1/ielts…) được hiện bot — NHƯNG chỉ ở slide 1 và các slide cuối
     (Poll cuối buổi · Homework · Bước tiếp theo · Bảng điểm, hoặc 3 slide cuối); slide giữa (đang làm bài) bot ẩn hẳn. */
  var BPH_SLIDE = /\/hoc-(?!a1-|a2-|b1-|ielts|online|on-)[a-z]+-[a-z]+(\.html?)?$/i.test(location.pathname);   /* ==VA-BOTPAURL-08-11== Cloudflare bỏ đuôi .html (/hoc-aa-uh) → regex cũ không khớp → bot tắt hẳn (thầy 08/11: «không thấy bot ở đâu hết») */
  if (BPH_SLIDE) (function () {
    var st = document.createElement('style'); st.textContent = 'html.bphAnSlide #bphNut,html.bphAnSlide #bphKhung,html.bphAnSlide #bphAn,html.bphAnSlide #bphCham,html.bphAnSlide #bphRtKhung{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
    function xet() { var ds = document.querySelector('deck-stage'), hien = true;
      if (ds) { var ss = ds.querySelectorAll('section'), i = +ds.index || 0, n = ss.length, lb = (ss[i] && ss[i].getAttribute('data-label')) || '';
        hien = i === 0 || i === n - 1 || /^Bước tiếp theo/.test(lb); }   /* ==VA-BOTPA2SL-08-11== thầy 08/11: slide gần cuối (Poll · Homework · Bảng điểm) nút bot nằm đè dưới «Phiếu tổng kết» + trang nhấp nháy → chỉ slide 1 và slide cuối «Bước tiếp theo» */
      document.documentElement.classList.toggle('bphAnSlide', !hien);
      if (!hien) { var k = document.getElementById('bphKhung'); if (k && k.classList.contains('mo') && window.__botPh && window.__botPh.dong) try { window.__botPh.dong(); } catch (e) {} } }   /* ==VA-BOTNHAY-08-11== chỉ đóng khi khung ĐANG mở: trước đây gọi dong() mỗi 700ms → đặt lại display + nut.focus() liên tục, giành nhau với capNhat (nút đã ẩn ✕) */
    window.__bphXetSlide = xet; setInterval(xet, 700); document.addEventListener('slidechange', xet, true); xet();
  })();
  if (!BPH_SLIDE && /\/(hoc|bai)-[^\/]*$/i.test(location.pathname) && !/[?&]nha=1/.test(location.search)) return;
  var tag = document.currentScript || document.querySelector('script[src*="bot-ph.js"]');
  var CHE_DO = (tag && tag.getAttribute('data-che-do')) || 'khach';
  var API = (tag && tag.getAttribute('data-api')) || 'https://nop-bai-noi.xuancongspk4d.workers.dev/hoi';
  var ZALO = 'https://zalo.me/0982830711';
  var KHOA = 'botph_ls_' + CHE_DO;
  /* ==VA-BOTLOP-24-10== mã xem của em (link tiến bộ ?ma= · app luyện nói lưu ln_ma) → hỏi worker có phải lớp trả phí không → đổi sang bot lớp */
  var MA_EM = ''; try { MA_EM = (new URLSearchParams(location.search).get('ma') || localStorage.getItem('ln_ma') || '').replace(/[^A-Za-z0-9_-]/g, ''); } catch (e) {}
  if (!/^[A-Za-z0-9_-]{16,40}$/.test(MA_EM)) MA_EM = '';
  var KIEU = 'hoi', TEN_EM = '';
  var API_LH = API.replace(/\/hoi$/, '/hoi_lh');
  var KHOA_TEN = { A0: 'A0 (học lại từ gốc)', A1: 'A1', A2: 'A2', B1: 'B1', IELTS: 'IELTS Speaking', KHAC: 'khác' };
  /* ==VA-BOTSOI2-24-10== (ChatGPT soi lần 2) mã PHIÊN trình duyệt — worker đếm lượt khách theo phiên (không theo mạng chung Wi-Fi) */
  var SID = ''; try { SID = localStorage.getItem('bph_sid') || ''; if (!/^[A-Za-z0-9]{8,40}$/.test(SID)) { SID = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('bph_sid', SID); } } catch (e) { SID = ''; }
  function bamMa(x) { var h = 5381; for (var i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) >>> 0; return h.toString(16); }
  var moGy = false;   /* đã hỏi rồi thì hàng gợi ý thu dưới nút «Xem câu hỏi gợi ý» */
  var COARSE = false; try { COARSE = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); } catch (e) {}
  function trangThaiTest() {   /* test-dau-vao.html ghi PLC-danop-v1 = {t, n} khi nộp xong — chỉ gửi «đã nộp» + ngày, KHÔNG gửi tên */
    try { var d = JSON.parse(localStorage.getItem('PLC-danop-v1') || 'null'); if (d && d.t) { var x = new Date(d.t); return { da_nop: true, ngay: x.getDate() + '/' + (x.getMonth() + 1) }; } } catch (e) {}
    return null;
  }
  /* ==VA-BOTGOIY-24-10== bộ câu gợi ý: 4 câu đầu hiện lúc mới mở; sau mỗi câu trả lời hiện lại ≤ 4 câu CHƯA hỏi */
  /* VA-BOTSOI2-24-10: 4 câu đầu của bot lớp xen VIỆC HỌC; tra cứu dồn vào «Câu hỏi khác» */
  var GOI_Y_LOP = ['Em còn bài nào chưa nộp?', 'Giải thích giúp em một từ trong bài.', 'Gợi ý giúp em bắt đầu câu này.', 'Em muốn tự viết một câu để được góp ý.'];
  var CAU_KHAC_LOP = ['Hạn nộp bài tuần này khi nào?', 'Điểm học bổng của em bao nhiêu?', 'Bài gần nhất em cần ôn gì?', 'Nộp bài trễ thì bị trừ thế nào?',
    'Làm sao xin gia hạn bài tập?', 'Em muốn liên hệ thầy Công'];
  var CAU_TU_VIET = 'Em muốn tự viết một câu để được góp ý.', CAU_LIEN_HE_LOP = 'Em muốn liên hệ thầy Công', CAU_TUONG_TU = 'Cho em thử một câu tương tự';
  /* ==VA-BOTLOI-24-10== (ChatGPT soi lần 1) khách chọn NHÓM trước rồi mới thấy 4 câu của nhóm; câu khác dồn vào chip «Câu hỏi khác» */
  var NHOM = { tim: { nhan: 'Tôi đang tìm lớp học', cau: ['Thầy Công dạy thế nào?', 'Có những khoá học nào?', 'Con tôi nên học lớp nào?', 'Học qua Zoom con có theo kịp không?', 'Đăng ký ghi danh thế nào?'] },   /* VA-BOTGOIY2-24-10 · VA-BOTKHACBIET-24-10: câu 5 = ghi danh (thầy 24/10) */
    dang: { nhan: 'Tôi đang học, cần hỗ trợ', cau: ['Xem kết quả học ở đâu?', 'Tìm bài học và bài tập ở đâu?', 'Học bổng chuyên cần tính thế nào?', 'Chương trình «Gia đình đồng hành» là gì?', 'Tôi muốn liên hệ thầy Công'] } };   /* VA-BOTGDHD-28-10 */
  var CAU_KHAC = ['Lịch học và học phí thế nào?', 'Bố mẹ theo dõi con học thế nào?', 'Lớp A2 còn chỗ không?', 'Nghỉ buổi thì sao?', 'Nộp bài tập trễ hạn thì sao?', 'App luyện nói IELTS miễn phí dùng thế nào?',
    'Ôn bài ở trường lớp 6–12 ở đâu?', 'Làm bài kiểm tra đầu vào ở đâu?', 'Học bổng chuyên cần tính thế nào?'];
  var CAU_LIEN_HE = 'Tôi muốn liên hệ thầy Công', KHOA_NHOM = 'botph_nhom', khacMo = false;
  /*CAUTRA-DAU*/ /* ==VA-BOTKHACBIET-24-10== 5 câu trả lời CHUẨN (sinh từ khoi_botph_cautra.json bằng va_botkhacbiet.py — sửa chữ ở json) */
  var CAU_TRA = {"Thầy Công dạy thế nào?": {"tra": "Ở khóa Tiếng Anh Tổng Quát **A2**, trong buổi học mỗi em làm bài ngay trên máy của mình. Phần trắc nghiệm máy chấm tại chỗ, thầy thấy **từng câu em nào đúng, em nào sai** — phần nào nhiều em cùng sai, thầy giảng lại ngay.\n\nNộp bài xong, em xem đáp án và phần hướng dẫn trong bài: bài đọc thì xem câu chứa thông tin làm căn cứ, bài nghe thì nghe lại đoạn liên quan và xem lời thoại — rồi làm lại riêng những câu sai. Bài nói, bài viết thì thầy nghe, đọc và nhận xét riêng từng em.\n\nCác khóa khác có cách tổ chức riêng, ghi trên từng trang khóa học. Thầy **Phạm Xuân Công** — 15 năm dạy tiếng Anh, IELTS Speaking 8.0.", "nut": [{"chu": "📖 Học online với thầy Công có gì khác?", "href": "/hoc-online-voi-thay-cong"}, {"chu": "👨‍🏫 Về thầy Công", "href": "/ve-thay-cong"}]}, "Có những khoá học nào?": {"tra": "Thầy có các khóa Tiếng Anh Tổng Quát **A0, A1, A2, B1**; **IELTS Speaking 24 buổi**. Mỗi khóa có đối tượng, sĩ số và lịch riêng:\n- **A2** — học sinh lớp 6–10, tối đa 12 bạn: lớp đang học tối Thứ Ba & Thứ Bảy 20:00–21:00 (còn nhận thêm học viên); **lớp mới đã khai giảng Thứ Hai 30/11/2026**, tối Thứ Hai & Thứ Tư 20:00–21:00 — còn chỗ thì vẫn nhận thêm bạn.\n- **A0** — học lại từ gốc cho em mất gốc (chữ và âm, tự đọc từ mới, câu đơn, hỏi – đáp đơn giản), tối đa 8 bạn, 24 buổi: đang nhận đăng ký quan tâm, mở lớp khi đủ 4 bạn; học xong vào A1.\n- **A1** — xây nền trước A2, tối đa 12 bạn: lớp mới chưa có lịch khai giảng, đang nhận đăng ký quan tâm (đủ bạn thầy báo ngày cụ thể); lịch dự kiến tối Thứ Tư & Thứ Sáu 19:00–20:00 (chốt sau).\n- **B1** — học tiếp khi nền A2 đã vững, tối đa 12 bạn: chưa khai giảng, nhận đăng ký quan tâm, lịch khai giảng thông báo sau (68 buổi).\n- **IELTS Speaking 24 buổi** — mỗi lớp từ 6 đến 10 bạn: chưa khai giảng, đăng ký nhận thông tin qua Zalo.\n- **Lớp nhỏ · nhóm** (Tổng Quát A1–B1) — ngoài lớp tiêu chuẩn tối đa 12 bạn, có thể chọn lớp nhỏ tối đa 6 bạn (mở khi đủ 4) hoặc nhóm tối đa 3 bạn (mở khi đủ 2); học phí xem trang khoá.\n- **Học kèm 1:1** — Phát âm, IELTS Speaking, Tổng Quát A1–B1, nội dung giống lớp nhóm cùng khoá; khung giờ tối 18:45–19:45, hoặc sáng/chiều các ngày trong tuần và cuối tuần; thầy nhận số ít học viên.\n- **Phát âm** — học trong **buổi Phát âm miễn phí tối Chủ nhật** qua Zoom (lịch: thaycong.com/lich-lop-mien-phi).\n\nBạn có thể cho biết con đang học lớp mấy và muốn cải thiện điều gì. Để xếp lớp, thầy sẽ xem bài kiểm tra trình độ của con.", "nut": [{"chu": "🎫 Giữ chỗ lớp A2 mới", "href": "/dat-coc"}, {"chu": "🌱 Khoá A0 · cho em mất gốc", "href": "/khoa-a0"}, {"chu": "🗂 Lộ trình các khoá", "href": "/lo-trinh"}, {"chu": "🧪 Làm bài kiểm tra trình độ", "href": "/test-dau-vao"}, {"chu": "👤 Học kèm 1:1", "href": "/kem-1-1"}], "nut_da_test": [{"chu": "💬 Liên hệ về kết quả kiểm tra", "lh": true}, {"chu": "🗂 Lộ trình các khoá", "href": "/lo-trinh"}, {"chu": "👤 Học kèm 1:1", "href": "/kem-1-1"}]}, "Con tôi nên học lớp nào?": {"tra": "Thầy xếp lớp **theo trình độ, không theo tuổi**. Trước khi vào lớp, con làm **bài kiểm tra trình độ online, miễn phí**, khi nào tiện cho gia đình — học đúng trình độ quan trọng hơn học nhanh.\n\nA0 học lại từ gốc cho em mất gốc (chưa tự đọc được từ mới, chưa tự đặt được câu), A1 xây nền, A2 phát triển khả năng giao tiếp về chủ đề quen thuộc, B1 học tiếp khi nền A2 đã vững. Đây là mô tả các bậc; thầy sẽ xem bài kiểm tra để tư vấn lớp phù hợp cho con.\n\nSau bài kiểm tra, con học **2 buổi rồi gia đình mới đóng học phí** — không học tiếp thì thầy hoàn lại tiền cọc.", "nut": [{"chu": "🧪 Làm bài kiểm tra trình độ", "href": "/test-dau-vao"}, {"chu": "📝 Đăng ký ghi danh", "gd": true}], "nut_da_test": [{"chu": "💬 Liên hệ về kết quả kiểm tra", "lh": true}, {"chu": "📝 Đăng ký ghi danh", "gd": true}]}, "Học qua Zoom con có theo kịp không?": {"tra": "Việc theo kịp còn tùy nền tảng của con, nên thầy xem bài kiểm tra trước khi xếp lớp. Trong lớp A2, thầy theo dõi việc tham gia và kết quả từng phần để biết khi nào cần hỗ trợ thêm.\n\n- Lớp A2 tối đa 12 bạn, mỗi buổi 60 phút. Trong buổi học, con luân phiên nghe hướng dẫn, trả lời và làm bài trên thiết bị của mình; bạn nào chưa tham gia, thầy chủ động gọi.\n- Điểm đội tính theo trung bình cả đội. Đội có đủ thành viên nộp bài được cộng thêm điểm, để khuyến khích các bạn cùng tham gia.\n- Vắng buổi nào, bài buổi ấy vẫn mở để con làm bù ở nhà.\n\nGia đình chuẩn bị: một điện thoại hoặc máy tính (có thêm máy thứ hai thì tiện hơn), tai nghe có micro, góc yên tĩnh.", "nut": [{"chu": "📖 Học online với thầy Công có gì khác?", "href": "/hoc-online-voi-thay-cong"}, {"chu": "🎥 Hướng dẫn vào lớp Zoom", "href": "/huong-dan-zoom"}]}, "Đăng ký ghi danh thế nào?": {"tra": "Các bước để con vào lớp:\n1. **Điền phiếu ghi danh** — ngay dưới đây. Thầy liên hệ lại trong vòng **24 giờ**.\n2. Con **làm bài kiểm tra trình độ** online, miễn phí, khi nào tiện.\n3. Thầy xếp con vào đúng bậc.\n4. Thầy trao đổi với gia đình về lịch lớp hiện có và các buổi con có thể học.\n5. **Đặt cọc giữ chỗ**, rồi con bắt đầu học và nhận **trang tiến bộ riêng** để bố mẹ theo dõi.\n\nCon học hai buổi đầu rồi gia đình mới đóng học phí đợt đầu. Sau hai buổi đầu, nếu gia đình quyết định không học tiếp, thầy hoàn lại tiền cọc và không thu tiền hai buổi ấy. Học phí khoá Tổng Quát chỉ từ 900.000đ/tháng (8 buổi); chi tiết thầy trao đổi qua Zalo.", "nut": [{"chu": "📝 Điền phiếu ghi danh", "gd": true}, {"chu": "💬 Nhắn Zalo thầy Công", "zalo": true}], "nut_da_test": [{"chu": "💬 Liên hệ về kết quả kiểm tra", "lh": true}, {"chu": "📝 Điền phiếu ghi danh", "gd": true}, {"chu": "💬 Nhắn Zalo thầy Công", "zalo": true}]}, "Dùng trang Ôn bài ở trường thế nào?": {"tra": "Trang **Ôn bài ở trường** miễn phí, không cần đăng ký: chọn **lớp đang học** → chọn **Unit** (bài trong sách) → bấm **📝 Làm 10 câu trắc nghiệm**; sai câu nào máy giải thích câu ấy.\n\nTrong mỗi Unit, bạn có thể mở các phần học đang có (từ vựng, bài đọc, bài nghe…) và **🎮 Game từ vựng** để ôn thêm.", "nut": [{"chu": "📖 Đọc hướng dẫn", "href": "/huong-dan-on-truong"}, {"chu": "📚 Mở Ôn bài ở trường", "href": "/on-truong"}]}, "Dùng app Luyện nói IELTS thế nào?": {"tra": "App **Luyện nói IELTS** có bản miễn phí (10 chủ đề Part 1 và 5 bộ đề Part 2–3): chọn **Part** và **chủ đề**. Chưa biết trả lời thì bấm **🎧 Nghe và xem câu mẫu** để nghe, nhắc lại; sau đó bấm **🎙 Bấm để trả lời** để tự nói và nghe lại.\n\nCó **🎧 Podcast** để nghe khi đi đường và **🧩 Cụm mỗi ngày** để ôn cụm hay. Lần đầu bạn cần cho phép dùng micro. Muốn máy chấm phát âm và nhận xét bài nói thì đăng nhập để dùng thử 7 ngày, hoặc dùng gói trả phí mở đủ 395 câu.", "nut": [{"chu": "📖 Đọc hướng dẫn", "href": "/huong-dan-luyen-noi-ielts"}, {"chu": "🎙 Mở app Luyện nói IELTS", "href": "/luyen-noi-ielts"}]}, "Lớp Zoom miễn phí tối Chủ nhật vào thế nào?": {"tra": "Lớp Zoom **20:00 tối Chủ nhật**, xen kẽ mỗi tuần (một số tuần dành riêng cho học sinh lớp trả phí và bạn có gói Ôn trường — xem lịch từng tuần):\n- **📘 Phát âm hoặc Ngữ pháp (Grammar in Action): MIỄN PHÍ** cho mọi bạn (lớp 6–9; các bạn lớp 3–5 vẫn học được).\n\nBuổi Phát âm / Ngữ pháp: mở trang **Đăng ký tham gia**, nhập tên con rồi bấm **✋ Bấm để đăng ký buổi này** trước **18:00 Chủ nhật**, đủ người lớp mới học. Tuần riêng thì chốt sớm hơn: **12:00 trưa Chủ nhật**; bạn có gói Ôn trường đăng ký tuần riêng trong hộp ⭐ ở trang Ôn bài ở trường, mỗi tháng một buổi miễn phí. **Link Zoom** hiện trên trang đăng ký sau giờ chốt, khi đã chốt lớp học; **link vào bài** hiện 15 phút trước giờ học. Lịch từng tuần xem ở trang **Lịch lớp**. Nhóm Zalo của lớp là đường phụ để nhận thông báo.", "nut": [{"chu": "✋ Mở trang Đăng ký tham gia", "href": "/diem-danh"}, {"chu": "📅 Lịch lớp Chủ nhật", "href": "/lich-lop-mien-phi"}]}, "Đề ôn giữa kì · cuối kì ở đâu?": {"tra": "Đề ôn giữa kì I, cuối kì I, giữa kì II, cuối kì II môn Tiếng Anh **lớp 6–12**: 40 câu, **trang tự chấm điểm**, có lời giải từng câu. **Đề 1 miễn phí**; đề 2 dành cho học sinh lớp trả phí và bạn có gói Ôn trường.\n\nMở trang **Đề ôn** rồi chọn lớp và kì, hoặc bấm thẻ **📝 Đề ôn …** ngay trong lưới Unit của trang Ôn bài ở trường.", "nut": [{"chu": "📝 Mở Đề ôn", "href": "/de-thi"}, {"chu": "📖 Đọc hướng dẫn", "href": "/huong-dan-on-truong"}]}, "Cài app Thầy Công lên điện thoại?": {"tra": "Trang **Ôn bài ở trường** có thể cài thành app **«Thầy Công»**: bấm **📲 Cài app «Thầy Công» lên điện thoại**. App **Luyện nói IELTS** được cài RIÊNG: bấm **📲 Cài app** trong trang Luyện nói IELTS — cài app này không tự cài app kia.\n\nMáy không cài thẳng được (iPhone, mở trong Zalo…) thì bấm nút sẽ hiện hướng dẫn cài theo từng máy — làm theo hướng dẫn ấy.", "nut": [{"chu": "📖 Đọc hướng dẫn", "href": "/huong-dan-on-truong"}, {"chu": "📚 Mở Ôn bài ở trường", "href": "/on-truong"}]}};
  var GD_URL = 'https://cshembjlifvknhsmucdz.supabase.co', GD_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzaGVtYmpsaWZ2a25oc211Y2R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxODUyMDIsImV4cCI6MjEwMDc2MTIwMn0.T1O3dC3oDh5--l0mWOX5WTBHoN9SNskMXU2WmoDt4Vk';   /* khoá anon CÔNG KHAI y như site/ghi-danh.html — chỉ được INSERT ghi_danh (policy SQL 57) */
  /*CAUTRA-CUOI*/
  /* ==VA-BOTDOITUONG-24-10== ĐỐI TƯỢNG (thầy 24/10): bot khách = người CHƯA học lớp trả phí (nhóm 2 = dùng trang miễn phí → trang hướng dẫn);
     bot lớp CHỈ trên trang tiến bộ (link riêng ?ma=), bộ câu riêng. GHI ĐÈ lúc chạy — không sửa các dòng mà bản vá cũ canh nguyên văn. */
  if (!/\/tien-bo(\.html)?$/i.test(location.pathname)) MA_EM = '';   /* trang khác: luôn bot khách, kể cả có ?ma= hay ln_ma */
  /* ==VA-BOTSOI4-24-10== trang tiến bộ: CHỈ mã trong URL (?ma=) — không lấy ln_ma đã lưu trong máy (tránh mở trợ lý của học sinh dùng máy trước) */
  else { try { MA_EM = (new URLSearchParams(location.search).get('ma') || '').replace(/[^A-Za-z0-9_-]/g, ''); } catch (e) { MA_EM = ''; }
    if (!/^[A-Za-z0-9_-]{16,40}$/.test(MA_EM)) MA_EM = ''; }
  NHOM.dang = { nhan: 'Tôi cần hướng dẫn dùng trang miễn phí', cau: ['Dùng trang Ôn bài ở trường thế nào?', 'Dùng app Luyện nói IELTS thế nào?',
    'Lớp Zoom miễn phí tối Chủ nhật vào thế nào?', 'Đề ôn giữa kì · cuối kì ở đâu?', 'Cài app Thầy Công lên điện thoại?'] };
  CAU_KHAC = ['Lịch học và học phí thế nào?', 'Học lớp trả phí, bố mẹ theo dõi con thế nào?', 'Lớp A2 còn chỗ không?', 'Nghỉ một buổi lớp trả phí thì sao?',
    'Làm bài kiểm tra đầu vào ở đâu?', 'Không mở được bài hoặc không nghe được tiếng', 'Tôi muốn liên hệ thầy Công'];
  /* nhãn TRUNG TÍNH (phụ huynh hay em bấm đều được) — khớp NGUYÊN VĂN bảng NUT_LOP trong worker → câu cố định, không đoán */
  GOI_Y_LOP = ['Xem điểm học bổng chuyên cần', 'Bài còn thiếu và hạn nộp', 'Link vào lớp Zoom', 'Tìm bài học và bài tập ở đâu?', 'Xem kết quả học trên trang này thế nào?'];
  CAU_KHAC_LOP = ['Giải thích giúp em một từ trong bài.', 'Gợi ý giúp em bắt đầu câu này.', 'Em muốn tự viết một câu để được góp ý.',
    'Nộp bài trễ thì bị trừ thế nào?', 'Làm sao xin gia hạn bài tập?', 'Em muốn liên hệ thầy Công'];
  var CHAO_KHACH = 'Chào bạn! Đây là trợ lý tự động của thầy Công, trả lời theo thông tin trên website.\n\n'
    + 'Bạn đang tìm lớp học có thầy dạy, hay cần hướng dẫn dùng các trang miễn phí (Ôn bài ở trường, Luyện nói IELTS…)?\nBạn có thể chọn câu bên dưới hoặc gõ câu hỏi của mình.';
  function chaoLop() { return 'Chào 👋 Mình là trợ lý tự động của thầy Công (không phải thầy trả lời trực tiếp)' + (TEN_EM ? ', dùng cho trang kết quả của học sinh ' + TEN_EM : '') + '. '
    + 'Học sinh hoặc phụ huynh có thể xem nhanh điểm học bổng chuyên cần, bài còn thiếu và hạn nộp, link vào lớp Zoom, nơi tìm bài học — hoặc bấm ✍️ để sửa một câu tiếng Anh.\n\n'
    + 'Chọn câu bên dưới hoặc gõ câu hỏi.'; }
  /* ==VA-BOTSOI4-24-10== bot khách: GÕ đúng một câu chuẩn (so khớp đã chuẩn hoá: chữ thường, bỏ dấu câu cuối, gộp khoảng trắng) → bản cố
     định như bấm nút. KHÔNG regex rộng: câu khác đi chữ là đi AI. */
  function chuanCau(s) { return String(s || '').normalize('NFC').toLowerCase().replace(/[?.!…\s]+$/g, '').replace(/\s+/g, ' ').trim(); }
  function khoaChuan(c) { var x = chuanCau(c); for (var k in CAU_TRA) if (chuanCau(k) === x) return k; return ''; }
  var hoiGoc = hoi; hoi = function (c) { if (CHE_DO !== 'lop') { var k = khoaChuan(c); if (k) { traThang(k); return; } } return hoiGoc.apply(this, arguments); };
  var ve0 = ve; ve = function () { ve0(); var f = ds.querySelector('.bph-tin.dap'); if (f) f.innerHTML = dep(CHE_DO === 'lop' ? chaoLop() : CHAO_KHACH); };
  var veGoiY0 = veGoiY; veGoiY = function () { var g = veGoiY0.apply(this, arguments);
    if (g) [].forEach.call(g.querySelectorAll('button'), function (b) { if (b.textContent === '↩ Câu hỏi khi đang học') b.textContent = '↩ Câu hỏi trang miễn phí'; });
    return g; };
  var dep0 = dep; dep = function (s) {   /* link Zoom (bot lớp) bấm được — chỉ tên miền *.zoom.us */
    return dep0(s).replace(/(^|[\s>(])(https:\/\/(?:[a-z0-9-]+\.)?zoom\.us\/j\/[0-9]+(?:\?pwd=[A-Za-z0-9._-]+)?)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>'); };
  /* ==VA-BOTPIN-25-10== bot lớp: hai nút thầy cần nhất đứng ĐẦU (khớp NGUYÊN VĂN NUT_LOP trong worker); «Tìm bài…» · «Xem kết quả…» → «Câu hỏi khác» */
  GOI_Y_LOP = ['Mã lớp và mã PIN', 'Link bài sắp học', 'Bài còn thiếu và hạn nộp', 'Link vào lớp Zoom', 'Xem điểm học bổng chuyên cần'];
  CAU_KHAC_LOP = ['Chương trình «Gia đình đồng hành» là gì?', 'Tìm bài học và bài tập ở đâu?', 'Xem kết quả học trên trang này thế nào?'].concat(   /* VA-BOTGDHD-28-10 */CAU_KHAC_LOP.filter(function (c) {
    return c !== 'Tìm bài học và bài tập ở đâu?' && c !== 'Xem kết quả học trên trang này thế nào?'; }));
  chaoLop = function () { return 'Chào 👋 Mình là trợ lý tự động của thầy Công (không phải thầy trả lời trực tiếp)' + (TEN_EM ? ', dùng cho trang kết quả của học sinh ' + TEN_EM : '') + '. '
    + 'Học sinh hoặc phụ huynh có thể bấm để xem nhanh mã lớp và mã PIN, link bài sắp học, bài còn thiếu và hạn nộp, link vào lớp Zoom, điểm học bổng chuyên cần — hoặc bấm ✍️ để sửa một câu tiếng Anh.\n\n'
    + 'Chọn câu bên dưới hoặc gõ câu hỏi.'; };
  var nhom = ''; try { nhom = sessionStorage.getItem(KHOA_NHOM) || ''; } catch (e) {} if (!NHOM[nhom]) nhom = '';
  var GOI_Y = NHOM.tim.cau.concat(NHOM.dang.cau, CAU_KHAC);   /* (tên cũ — mọi câu khách) */
  var ls = []; try { ls = JSON.parse(sessionStorage.getItem(KHOA) || '[]') || []; } catch (e) { ls = []; }
  function luu() { try { sessionStorage.setItem(KHOA, JSON.stringify(ls.slice(-20))); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dep(s) {   /* chữ thường → HTML an toàn: xuống dòng, link https, **đậm** */
    /* VA-BOTGOIY-24-10: chỉ link tới thaycong.com (+ tên miền con) và zalo.me; chữ trần «thaycong.com/…» cũng thành link; chữ đã escape trước */
    return esc(s).replace(/(https:\/\/(?:[a-z0-9-]+\.)*(?:thaycong\.com|zalo\.me)(?:\/[^\s<)]*[^\s<).,;:!?])?)|(^|[\s(])((?:www\.)?thaycong\.com(?:\/[^\s<)]*[^\s<).,;:!?])?)/gi,
      function (m, u, tr, tran) { if (u) return '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>';
        return tr + '<a href="https://' + tran + '" target="_blank" rel="noopener">' + tran + '</a>'; })
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  }
  var css = '.bph-nut{position:fixed;right:14px;bottom:14px;z-index:9000;border:0;border-radius:999px;padding:11px 16px;font:600 15px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;'
    + 'background:#2f6f5e;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;min-height:44px}'
    + '.bph-nut:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}'
    + '@media (max-width:640px){.bph-nut,.bph-an{transition:transform .2s,opacity .2s}html.bphLan .bph-nut,html.bphLan .bph-an{transform:translateY(90px);opacity:0;pointer-events:none}.bph-nut{padding:0;width:44px;height:44px;min-height:44px;font-size:0;border-radius:50%;display:flex;align-items:center;justify-content:center}.bph-nut::before{content:"\\1F4AC";font-size:22px;line-height:1}}'   /* ==VA-BOTTRON-15-12== thầy duyệt ảnh trước/sau 15/12: điện thoại = nút tròn 48px chỉ biểu tượng (aria-label giữ chữ) */
    + '.bph-khung{position:fixed;right:10px;bottom:10px;z-index:9001;width:min(380px,calc(100vw - 20px));height:min(560px,calc(100vh - 30px));height:min(560px,calc(100dvh - 30px));display:none;flex-direction:column;'
    + 'background:#fff;color:#1d2a26;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.3);overflow:hidden;font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
    + '.bph-khung.mo{display:flex}.bph-dau{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#2f6f5e;color:#fff;font-weight:700}'
    + '.bph-dau span{flex:1}.bph-dau button{background:transparent;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer;min-width:36px;min-height:36px}'
    + '.bph-ds{flex:1;overflow-y:auto;padding:10px 12px;background:#f4f7f5}.bph-tin{margin:6px 0;padding:8px 11px;border-radius:12px;max-width:88%;word-wrap:break-word}'
    + '.bph-tin.hoi{margin-left:auto;background:#2f6f5e;color:#fff;border-bottom-right-radius:4px}.bph-tin.dap{background:#fff;border:1px solid #dde6e1;border-bottom-left-radius:4px}'
    + '.bph-tin.dap a{color:#1f6fb2;word-break:break-all}.bph-tin.loi{background:#fff4e5;border:1px solid #f0c98a}.bph-goiy{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;padding-bottom:4px}.bph-goiy button{flex:0 1 auto;white-space:normal;text-align:left}'
    + '.bph-go .gy{background:#e9efec;color:#2f6f5e;padding:0 10px;font-size:18px;font-weight:400}'
    + '.bph-goiy button{border:1px solid #2f6f5e;background:#fff;color:#2f6f5e;border-radius:999px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;min-height:34px}'
    + '.bph-chu{font-size:12px;color:#5b6b65;padding:6px 12px 0;background:#fff}.bph-chu a{color:#1f6fb2!important}'
    + '.bph-go{display:flex;gap:6px;padding:8px 10px 10px;background:#fff;border-top:1px solid #e3ebe7}'
    + '.bph-go textarea{flex:1;resize:none;border:1px solid #c9d6d0;border-radius:10px;padding:8px;font:inherit;font-size:16px;height:42px;max-height:110px;color:#1d2a26;background:#fff}'
    + '.bph-go button{border:0;border-radius:10px;background:#2f6f5e;color:#fff;font-weight:700;padding:0 14px;min-height:42px;cursor:pointer}.bph-go button:disabled{opacity:.5}'
    + '.bph-zalo{display:inline-block;margin-top:2px;font-weight:600}'
    + '.bph-viet{border:1px solid #2f6f5e;background:#fff;color:#2f6f5e;border-radius:999px;padding:3px 9px;font:inherit;font-size:12px;cursor:pointer}.bph-viet.bat{background:#2f6f5e;color:#fff}'
    + '.bph-hd{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 8px}.bph-hd a,.bph-hd button{display:inline-block;border:0;border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;text-decoration:none;min-height:34px;background:#f2c14e;color:#3b2b00}'
    + '.bph-hd a.test{background:#2f6f5e;color:#fff}'
    + '.bph-hd a.zalo{background:#0068ff;color:#fff}.bph-goiy.nhom{flex-wrap:wrap}.bph-goiy.nhom button{background:#2f6f5e;color:#fff;font-weight:600;font-size:14px;padding:8px 14px}'
    + '.bph-goiy button.phu{border-style:dashed;background:#f4f7f5}'   /* VA-BOTLOI-24-10 */
    + '.bph-goiy button.nho{border:0;background:transparent;text-decoration:underline;font-size:12px;padding:4px 6px;min-height:30px;color:#2f6f5e}'   /* VA-BOTSOI2-24-10 */
    + '.bph-ai{font-size:11.5px;color:#5b6b65;padding:0 12px 8px;background:#fff}.bph-ai a{color:#1f6fb2!important}.bph-con{font-size:12px;color:#5b6b65;margin:-2px 0 6px 4px}'
    + '.bph-rt{background:#fff;border:1px solid #c9d6d0;border-radius:12px;padding:10px 12px;margin:6px 0;font-size:13.5px}.bph-rt ul{margin:6px 0 6px 18px;padding:0}.bph-rt button{border:1px solid #2f6f5e;background:#fff;color:#2f6f5e;border-radius:999px;padding:5px 10px;font:inherit;font-size:13px;cursor:pointer;margin-right:6px}'
    + '.bph-form{background:#fff;border:1px solid #c9d6d0;border-radius:12px;padding:10px;margin:6px 0;display:flex;flex-direction:column;gap:7px;font-size:14px}'
    + '.bph-form label{display:flex;flex-direction:column;gap:3px;font-weight:600;color:#33433d}.bph-form label.dy{flex-direction:row;align-items:flex-start;gap:6px;font-weight:400}'
    + '.bph-form input[type=text],.bph-form input[type=tel],.bph-form select,.bph-form textarea{font:inherit;font-size:16px;border:1px solid #c9d6d0;border-radius:8px;padding:6px 8px;color:#1d2a26;background:#fff;font-weight:400}'
    + '.bph-form textarea{height:56px;resize:vertical}.bph-form .bao{font-size:13px;color:#b24a1f;min-height:1em}.bph-form .hang{display:flex;gap:6px}'
    + '.bph-form button{border:0;border-radius:10px;padding:9px 12px;font:inherit;font-weight:700;cursor:pointer;min-height:40px}.bph-form .gui{background:#2f6f5e;color:#fff;flex:1}.bph-form .huy{background:#e9efec;color:#33433d}';
  var st = document.createElement('style'); st.id = 'bph-css'; st.textContent = css; document.head.appendChild(st);
  var nut = document.createElement('button'); nut.type = 'button'; nut.className = 'bph-nut'; nut.id = 'bphNut';
  nut.setAttribute('aria-label', 'Hỏi về lớp học'); nut.textContent = '💬 Hỏi về lớp học';   /* VA-BOTLOI-24-10 */
  var k = document.createElement('div'); k.className = 'bph-khung'; k.id = 'bphKhung'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', 'Hỏi về lớp học');
  k.innerHTML = '<div class="bph-dau"><span>💬 Hỏi về lớp học</span><button type="button" id="bphDong" aria-label="Đóng">✕</button></div>'
    + '<div class="bph-ds" id="bphDs" aria-live="polite"></div>'
    + '<div class="bph-chu" id="bphChu">Học phí và đăng ký: <a class="bph-zalo" href="' + ZALO + '" target="_blank" rel="noopener">Nhắn Zalo thầy Công</a> · <a href="#" id="bphLh">Để lại thông tin liên hệ</a></div>'
    + '<form class="bph-go" id="bphGo"><button type="button" class="gy" id="bphGy" aria-label="Gợi ý câu hỏi" title="Gợi ý câu hỏi">💡</button><textarea id="bphO" maxlength="500" rows="1" placeholder="Nhập câu hỏi của bạn…" aria-label="Câu hỏi"></textarea><button type="submit" id="bphGui">Gửi</button></form>'
    + '<div class="bph-ai" id="bphAi">Tin nhắn được xử lý bằng AI. Không gửi mật khẩu, khóa Azure hoặc link học riêng của người khác. <a href="#" id="bphRt">ⓘ Dữ liệu và riêng tư</a></div>';
  function gan() { document.body.appendChild(nut); document.body.appendChild(k); viTri(); }
  if (document.body) gan(); else document.addEventListener('DOMContentLoaded', gan);
  var ds = k.querySelector('#bphDs'), o = k.querySelector('#bphO'), gui = k.querySelector('#bphGui'), dangGui = false;
  /* ==VA-BOTCUON-26-10== thầy 26/10: câu trả lời dài chỉ đọc được phần cuối — cuộn tới ĐẦU câu trả lời mới nhất, không xuống đáy. */
  var traMoi = null;
  /* ==VA-BOTFORMDAU-07-11== thầy 07/11: bấm «Để lại thông tin liên hệ» mà khung cuộn tới CUỐI form (thấy nút Gửi, không thấy ô đầu)
     → cuộn để ĐẦU form nằm trên cùng khung chat (form dài hơn khung trên điện thoại). */
  function cuonDauForm(f) {
    try { var y = f.getBoundingClientRect().top - ds.getBoundingClientRect().top + ds.scrollTop - 6; ds.scrollTop = Math.max(0, y); } catch (e) { ds.scrollTop = ds.scrollHeight; }
    setTimeout(function () { try { var y2 = f.getBoundingClientRect().top - ds.getBoundingClientRect().top + ds.scrollTop - 6; ds.scrollTop = Math.max(0, y2); } catch (e) {} }, 60);
  }
  function cuon() {
    if (!traMoi || traMoi.parentNode !== ds) { ds.scrollTop = ds.scrollHeight; return; }
    var y = traMoi.getBoundingClientRect().top - ds.getBoundingClientRect().top + ds.scrollTop - 8;
    ds.scrollTop = Math.max(0, Math.min(y, ds.scrollHeight));
  }
  function them(vai, chu, loi) {
    var d = document.createElement('div'); d.className = 'bph-tin ' + (vai === 'hoi' ? 'hoi' : 'dap') + (loi ? ' loi' : '');
    d.innerHTML = vai === 'hoi' ? esc(chu).replace(/\n/g, '<br>') : dep(chu); ds.appendChild(d); traMoi = vai === 'hoi' ? null : d; cuon(); return d;
  }
  function ve() {
    ds.innerHTML = '';
    /* VA-BOTLOI-24-10: nói rõ là trợ lý TỰ ĐỘNG; khách xưng «bạn» và chọn nhóm trước */
    if (CHE_DO === 'lop') them('dap', 'Chào ' + (TEN_EM ? TEN_EM.split(' ').pop() : 'em') + ' 👋 Mình là trợ lý tự động của thầy Công (không phải thầy trả lời trực tiếp). Em hỏi bài đã học, bài còn thiếu, hạn nộp, điểm học bổng — hoặc bấm ✍️ để mình sửa câu tiếng Anh cho em nhé.\n\nEm có thể chọn câu bên dưới hoặc gõ câu hỏi của mình.');
    else { them('dap', 'Chào bạn! Đây là trợ lý tự động của thầy Công, trả lời theo thông tin trên website.\n\nBạn đang tìm lớp học hay cần hỗ trợ khi đang học?\nBạn có thể chọn câu bên dưới hoặc gõ câu hỏi của mình.');
      if (nhom) them('hoi', NHOM[nhom].nhan); }
    ls.forEach(function (m) { them(m.vai, m.chu, m.loi); if (m.hd) hanhDong(m.hd); });   /* VA-BOTSOI2-24-10: giữ nút Zalo / test / liên hệ khi mở lại */
    veGoiY();
  }
  /* VA-BOTGOIY-24-10: MỘT hàng gợi ý ở cuối hội thoại — ≤ 4 câu chưa hỏi trong phiên; hết câu thì không vẽ */
  function chuan(s) { return String(s || '').trim().toLowerCase(); }
  function nutGy(g, chu, fn, lop) { var b = document.createElement('button'); b.type = 'button'; b.textContent = chu; if (lop) b.className = lop; b.onclick = fn; g.appendChild(b); return b; }
  function veGoiY() {   /* VA-BOTLOI-24-10: lớp → câu lớp; khách chưa chọn nhóm → 2 nút nhóm; đã chọn → 4 câu của nhóm + «Câu hỏi khác» */
    var cu = document.getElementById('bphGoiY'); if (cu) cu.remove();
    var da = {}; ls.forEach(function (m) { if (m.vai === 'hoi') da[chuan(m.chu)] = 1; });
    var chua = function (c) { return !da[chuan(c)]; };
    var g = document.createElement('div'); g.className = 'bph-goiy'; g.id = 'bphGoiY';
    /* VA-BOTSOI2-24-10: lượt đầu các câu xuống dòng (thấy hết); đã hỏi rồi → thu dưới nút «Xem câu hỏi gợi ý» */
    if (ls.some(function (m) { return m.vai === 'hoi'; }) && !moGy && (CHE_DO === 'lop' || nhom)) {
      nutGy(g, '💡 Xem câu hỏi gợi ý', function () { moGy = true; veGoiY(); }, 'phu');
      ds.appendChild(g); cuon(); return g;
    }
    if (CHE_DO === 'lop') {
      if (khacMo) { CAU_KHAC_LOP.filter(chua).forEach(function (c) { nutGy(g, c, function () { bamCau(c); }); });
        nutGy(g, '↩ Câu gợi ý chính', function () { khacMo = false; veGoiY(); }, 'phu'); }
      else { GOI_Y_LOP.filter(chua).forEach(function (c) { nutGy(g, c, function () { bamCau(c); }); });
        nutGy(g, 'Câu hỏi khác', function () { khacMo = true; veGoiY(); }, 'phu'); }
    } else if (!nhom) {
      g.className += ' nhom'; ['tim', 'dang'].forEach(function (n) { nutGy(g, NHOM[n].nhan, function () { chonNhom(n); }); });
    } else {
      nutGy(g, '🔀 Đổi nhóm (' + NHOM[nhom].nhan.replace(/^Tôi /, '') + ')', function () { doiNhom(); }, 'nho');   /* VA-BOTSOI2-24-10: cạnh tên nhóm, không giấu trong «Câu hỏi khác» */
      if (khacMo) { CAU_KHAC.filter(chua).forEach(function (c) { nutGy(g, c, function () { bamCau(c); }); });
        nutGy(g, '↩ Câu hỏi ' + (nhom === 'tim' ? 'tìm lớp' : 'khi đang học'), function () { khacMo = false; veGoiY(); }, 'phu'); }
      else { NHOM[nhom].cau.filter(chua).forEach(function (c) { nutGy(g, c, function () { bamCau(c); }); });
        nutGy(g, 'Câu hỏi khác', function () { khacMo = true; veGoiY(); }, 'phu'); }
    }
    ds.appendChild(g); cuon(); return g;
  }
  function chonNhom(n) { nhom = n; khacMo = false; moGy = true; try { sessionStorage.setItem(KHOA_NHOM, n); } catch (e) {} them('hoi', NHOM[n].nhan); veGoiY(); }
  function doiNhom() { nhom = ''; khacMo = false; moGy = true; try { sessionStorage.removeItem(KHOA_NHOM); } catch (e) {} veGoiY(); }
  function bamCau(c) {   /* «Tôi muốn liên hệ thầy Công» → mở form NGAY, không gọi bot */
    if (CHE_DO === 'lop' && c === CAU_TU_VIET) { batViet(true); return; }   /* VA-BOTSOI2-24-10 */
    if (CHE_DO === 'lop' && c === CAU_LIEN_HE_LOP) { if (dangGui) return; var g0 = document.getElementById('bphGoiY'); if (g0) g0.remove();
      var hd0 = { zalo_nut: true }; ls.push({ vai: 'hoi', chu: c }); ls.push({ vai: 'dap', chu: 'Em nhắn Zalo thầy Công nhé — thầy trả lời trực tiếp: ' + ZALO, hd: hd0 }); luu();
      them('hoi', c); them('dap', ls[ls.length - 1].chu); hanhDong(hd0); moGy = false; veGoiY(); return; }
    if (CHE_DO !== 'lop' && c === CAU_LIEN_HE) { if (dangGui) return; var g = document.getElementById('bphGoiY'); if (g) g.remove();
      ls.push({ vai: 'hoi', chu: c }); ls.push({ vai: 'dap', chu: 'Bạn điền vài thông tin dưới đây, thầy Công sẽ nhắn lại qua Zalo. Cần gấp thì nhắn Zalo thầy: ' + ZALO }); luu();
      them('hoi', c); them('dap', ls[ls.length - 1].chu); moForm('lien_he', ''); veGoiY(); return; }
    if (CHE_DO !== 'lop' && CAU_TRA[c]) { traThang(c); return; }   /* VA-BOTKHACBIET-24-10 */
    hoi(c);
  }
  /* ==VA-BOTKHACBIET-24-10== trả thẳng câu CHUẨN (không gọi AI, không tốn lượt) + FORM GHI DANH (cùng đường site/ghi-danh.html) */
  function traThang(c) {
    if (dangGui) return; var g = document.getElementById('bphGoiY'); if (g) g.remove();
    var daTest = !!trangThaiTest(), hd = { nut: (daTest && CAU_TRA[c].nut_da_test) || CAU_TRA[c].nut };   /* VA-BOTDUYET-24-10: máy đã nộp test → «Liên hệ về kết quả kiểm tra», không mời làm lại */
    ls.push({ vai: 'hoi', chu: c }); ls.push({ vai: 'dap', chu: CAU_TRA[c].tra, hd: hd }); luu();
    them('hoi', c); them('dap', CAU_TRA[c].tra); hanhDong(hd); moGy = false; veGoiY();
    if (!daTest && hd.nut.some(function (n) { return n.gd; }) && c === 'Đăng ký ghi danh thế nào?') moGhiDanh();
  }
  var GD_GIO = ['19:00–20:00', '20:00–21:00'],   /* VA-GIO19-16-12 */ GD_NGAY = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], GD_KHAC = 'Giờ khác — nhờ thầy sắp xếp giúp';
  function gdSdt(s) { var d = String(s == null ? '' : s).replace(/\D+/g, ''); if (/^840\d{9}$/.test(d)) d = d.slice(2); else if (/^84\d{9}$/.test(d)) d = '0' + d.slice(2); return d; }
  function gdGon(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function gdQs(p) { var a = []; [['ten', p.ten_con], ['lop', p.dang_hoc_lop], ['sdt', p.sdt], ['ph', p.ten_phu_huynh]].forEach(function (x) {
    var v = gdGon(x[1]); if (v) a.push(x[0] + '=' + encodeURIComponent(v)); }); return a.length ? '?' + a.join('&') : ''; }   /* cùng giao kèo qsTest của ghi-danh.html */
  function moGhiDanh() {
    var cu = document.getElementById('bphGd'); if (cu) cu.remove();
    var f = document.createElement('form'); f.className = 'bph-form'; f.id = 'bphGd'; f.noValidate = true;
    var opL = '<option value="">— chọn —</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return '<option>Lớp ' + n + '</option>'; }).join('') + '<option>Khác</option>';
    var gio = GD_GIO.map(function (h) { return '<div class="gd-hang"><span>🕗 ' + h + '</span>' + GD_NGAY.map(function (n) {
      return '<label class="gd-o"><input type="checkbox" name="gio" value="' + n + ' ' + h + '"><i>' + (n === 'CN' ? 'CN' : n) + '</i></label>'; }).join('') + '</div>'; }).join('');
    f.innerHTML = '<b>📝 Phiếu ghi danh — thầy liên hệ lại trong 24 giờ</b>'
      + '<label>Họ tên phụ huynh<input type="text" name="ph" maxlength="100" autocomplete="name"></label>'
      + '<label>Số điện thoại (Zalo)<input type="tel" name="sdt" maxlength="15" inputmode="tel" placeholder="09…"></label>'
      + '<div class="hang"><label style="flex:2">Họ tên của con<input type="text" name="con" maxlength="100" autocomplete="off"></label>'
      + '<label style="flex:1">Lớp ở trường<select name="lop">' + opL + '</select></label></div>'
      + '<div class="gd-gio"><span>Buổi con rảnh (mỗi buổi 60 phút, tuần 2 buổi) — tích tất cả buổi được:</span>' + gio
      + '<label class="dy"><input type="checkbox" name="gio" value="' + GD_KHAC + '"> <span>' + GD_KHAC + '</span></label></div>'
      + '<label class="dy"><input type="checkbox" name="dong_y"> <span>Tôi đồng ý gửi phiếu ghi danh này để thầy Công liên hệ và xếp lớp cho con.</span></label>'
      + '<div class="bao" aria-live="polite"></div><div class="hang"><button type="submit" class="gui">Gửi phiếu cho thầy</button><button type="button" class="huy">Huỷ</button></div>'
      + '<span class="gd-nho">Muốn điền đủ hơn (năm sinh, trình độ, mục tiêu…): <a href="/ghi-danh" target="_blank" rel="noopener">mở phiếu đầy đủ</a>.</span>';
    ds.appendChild(f); ds.scrollTop = ds.scrollHeight;
    var bao = f.querySelector('.bao'), dang = false;
    f.querySelector('.huy').onclick = function () { f.remove(); };
    f.onsubmit = function (e) {
      e.preventDefault(); if (dang) return;
      var v = function (n) { return gdGon(f.elements[n].value); };
      var gioChon = [].slice.call(f.querySelectorAll('input[name="gio"]')).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
      if (!f.elements.dong_y.checked) { bao.textContent = 'Bạn đánh dấu ô đồng ý trước khi gửi nhé.'; return; }
      if (!v('ph')) { bao.textContent = 'Bạn điền họ tên phụ huynh giúp thầy nhé.'; return; }
      var sdt = gdSdt(v('sdt')); if (sdt.length < 8 || sdt.length > 15) { bao.textContent = 'Số điện thoại trông chưa đúng, bạn xem lại giúp thầy nhé.'; return; }
      if (!v('con')) { bao.textContent = 'Bạn điền họ tên của con giúp thầy nhé.'; return; }
      if (!v('lop')) { bao.textContent = 'Bạn chọn con đang học lớp mấy nhé.'; return; }
      if (!gioChon.length) { bao.textContent = 'Bạn tích ít nhất một buổi con rảnh nhé.'; return; }
      var p = { ten_phu_huynh: v('ph'), sdt: sdt, email: null, ten_con: v('con'), nam_sinh: '', dang_hoc_lop: v('lop'), tinh_thanh: '', trinh_do: '',
        muc_tieu: null, khung_gio: gioChon.join(' · '), biet_qua_kenh: null, ma_gioi_thieu: null, ghi_chu: 'Gửi từ trợ lý «Hỏi về lớp học» trên web' };
      if (p.ten_phu_huynh.length > 100 || p.ten_con.length > 100 || p.khung_gio.length > 400) { bao.textContent = 'Có ô dài quá, bạn rút gọn giúp thầy nhé.'; return; }
      dang = true; var nut = f.querySelector('.gui'); nut.disabled = true; bao.textContent = 'Đang gửi…';
      fetch(GD_URL + '/rest/v1/ghi_danh', { method: 'POST', headers: { 'apikey': GD_KEY, 'Authorization': 'Bearer ' + GD_KEY,
        'Content-Type': 'application/json', 'Prefer': 'return=minimal' }, body: JSON.stringify(p) })
        .then(function (r) { return r.text().catch(function () { return ''; }).then(function (t) { return { s: r.status, t: t }; }); })
        .then(function (k) {
          dang = false;
          var trung = k.s === 409 || k.t.indexOf('23505') >= 0 || /duplicate key/i.test(k.t);
          if ((k.s >= 200 && k.s < 300) || trung) {
            f.remove();
            var c = (trung ? 'Thầy đã nhận phiếu này rồi ✅' : 'Thầy đã nhận phiếu ghi danh của ' + p.ten_con + ' ✅') + '\n\nCác bước tiếp theo:\n'
              + '1. Thầy liên hệ qua số ' + p.sdt + ' trong vòng **24 giờ** và gửi link bài kiểm tra trình độ — hoặc con **làm ngay** bằng nút dưới đây.\n'
              + '2. Thầy đọc bài, xếp con vào đúng bậc, rồi mời con vào lớp — **học 2 buổi rồi mới đóng học phí**.\n'
              + '3. Thầy cùng gia đình chốt lịch học theo các buổi con rảnh.\n\nQuá 24 giờ chưa thấy thầy nhắn, bạn nhắn Zalo thầy Công nhé — có thể tin nhắn bị lạc.';
            var hd = { nut: [{ chu: '🧪 Làm bài kiểm tra trình độ ngay', href: '/test-dau-vao' + gdQs(p) }, { chu: '💬 Nhắn Zalo thầy Công', zalo: true }] };
            ls.push({ vai: 'dap', chu: c, hd: hd }); luu(); them('dap', c); hanhDong(hd); return;
          }
          nut.disabled = false;
          bao.textContent = 'Chưa gửi được — phiếu CHƯA tới thầy. Bạn thử lại, hoặc nhắn Zalo thầy Công: ' + ZALO;
        })
        .catch(function () { dang = false; nut.disabled = false; bao.textContent = 'Chưa kết nối được (mạng yếu?) — phiếu CHƯA tới thầy. Bạn thử lại hoặc nhắn Zalo thầy Công: ' + ZALO; });
    };
  }
  function veNut(nut) {   /* nút của câu trả lời chuẩn (Zalo · trang · phiếu ghi danh) */
    var h = document.createElement('div'); h.className = 'bph-hd';
    nut.forEach(function (n) {
      if (n.gd) { var bg = document.createElement('button'); bg.type = 'button'; bg.textContent = n.chu; bg.onclick = function () { moGhiDanh(); }; h.appendChild(bg); return; }
      if (n.lh) { var bl = document.createElement('button'); bl.type = 'button'; bl.textContent = n.chu; bl.onclick = function () { moForm('lien_he', ''); }; h.appendChild(bl); return; }   /* VA-BOTDUYET-24-10 */
      var an = document.createElement('a'); an.href = n.zalo ? ZALO : n.href; an.target = '_blank'; an.rel = 'noopener'; an.textContent = n.chu;
      if (n.zalo) an.className = 'zalo'; else if (/test-dau-vao/.test(n.href || '')) an.className = 'test'; h.appendChild(an); });
    ds.appendChild(h); ds.scrollTop = ds.scrollHeight;
  }
  /* bọc hanhDong (không sửa thân hàm cũ — các script vá BOTSOI2/BOTLOI còn canh nguyên văn): có j.nut thì vẽ thêm hàng nút */
  var hanhDong0 = hanhDong; hanhDong = function (j) { hanhDong0(j); if (j && j.nut && j.nut.length) veNut(j.nut); };
  (function () { var s = document.createElement('style'); s.id = 'bph-css-gd'; s.textContent = '.gd-gio{display:flex;flex-direction:column;gap:5px;font-size:13px;color:#33433d}'
    + '.gd-hang{display:flex;flex-wrap:wrap;align-items:center;gap:4px}.gd-hang span{min-width:100%;font-weight:600}'
    + '.gd-o{display:inline-flex}.gd-o input{position:absolute;opacity:0;width:1px;height:1px}.gd-o i{font-style:normal;border:1px solid #c9d6d0;border-radius:8px;padding:6px 9px;min-width:36px;text-align:center;cursor:pointer;background:#fff}'
    + '.gd-o input:checked+i{background:#2f6f5e;color:#fff;border-color:#2f6f5e}.gd-o input:focus-visible+i{outline:2px solid #f2c14e}'
    + '.gd-nho{font-size:12px;color:#5b6b65}.gd-nho a{color:#1f6fb2}'; document.head.appendChild(s); })();
  function moKhung() { k.classList.add('mo'); nut.style.display = 'none'; ve(); if (!COARSE) setTimeout(function () { try { o.focus(); } catch (e) {} }, 30); }   /* VA-BOTSOI2-24-10: điện thoại không tự bật bàn phím */
  function dongKhung() { k.classList.remove('mo'); nut.style.display = ''; try { nut.focus(); } catch (e) {} }
  /* ==VA-DUETV4-25-12== điện thoại: đang cuộn xuống đọc thì nút 💬 lặn đi, cuộn lên hay tới cuối trang thì hiện lại */
  (function () { var goc = document.documentElement.classList, y0 = window.scrollY || 0; window.addEventListener('scroll', function () { if (window.innerWidth > 640) { goc.remove('bphLan'); return; } var y = window.scrollY || 0, het = y + window.innerHeight >= document.documentElement.scrollHeight - 30; if (y < 40 || het || y < y0 - 6) goc.remove('bphLan'); else if (y > y0 + 6) goc.add('bphLan'); if (Math.abs(y - y0) > 6) y0 = y; }, { passive: true }); })();
  nut.onclick = moKhung; k.querySelector('#bphDong').onclick = dongKhung;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && k.classList.contains('mo')) dongKhung(); });
  /* VA-BOTSOI2-24-10: chữ báo đúng cách đếm thật (phiên trình duyệt / mạng / chung) — bot lớp xưng «em» */
  var LOI = { HET_LUOT_HOM_NAY: 'Hôm nay đã hỏi đủ lượt. Bạn có thể nhắn Zalo thầy Công để trao đổi thêm: ' + ZALO,
    HET_LUOT_PHIEN: 'Trình duyệt này đã hỏi đủ lượt hôm nay. Bạn có thể nhắn Zalo thầy Công để trao đổi thêm: ' + ZALO,
    HET_LUOT_MANG: 'Mạng bạn đang dùng đã hỏi nhiều lượt hôm nay. Bạn có thể nhắn Zalo thầy Công để trao đổi thêm: ' + ZALO,
    HET_LUOT_CHUNG: 'Hôm nay trợ lý đã nhận đủ câu hỏi. Bạn có thể nhắn Zalo thầy Công để trao đổi thêm: ' + ZALO,
    BAN_DEM: 'Trợ lý đang bận, bạn thử lại sau ít phút nhé. Cần gấp thì nhắn Zalo thầy Công: ' + ZALO,
    CAU_QUA_DAI: 'Câu hỏi hơi dài (tối đa 500 ký tự) — bạn viết gọn lại giúp mình nhé.' };
  var LOI_LOP = { HET_LUOT_EM: 'Hôm nay em đã dùng hết lượt của Trợ lý lớp học. Mai em hỏi tiếp nhé; cần gấp thì nhắn Zalo thầy: ' + ZALO,
    HET_LUOT_VIET: 'Hôm nay em đã luyện viết đủ lượt rồi — mai mình sửa tiếp cho em nhé.',
    HET_LUOT_CHUNG: 'Hôm nay Trợ lý lớp học đã nhận đủ câu hỏi của các lớp. Em hỏi lại vào ngày mai, hoặc nhắn Zalo thầy: ' + ZALO,
    BAN_DEM: 'Trợ lý đang bận, em thử lại sau ít phút nhé. Cần gấp thì nhắn Zalo thầy: ' + ZALO,
    CAU_QUA_DAI: 'Câu hỏi hơi dài — em viết gọn lại giúp mình nhé.' };
  function chuLoi(c) { return (CHE_DO === 'lop' ? LOI_LOP[c] : LOI[c]) || LOI[c] || ''; }
  function hoi(cau) {
    cau = String(cau || '').trim(); if (!cau || dangGui) return;
    if (cau.length > 500) { them('dap', LOI.CAU_QUA_DAI, true); return; }
    var g = document.getElementById('bphGoiY'); if (g) g.remove();
    var truoc = ls.filter(function (m) { return !m.loi; }).slice(-6).map(function (m) { return { vai: m.vai, chu: m.chu }; });
    ls.push({ vai: 'hoi', chu: cau }); luu(); them('hoi', cau);
    o.value = ''; dangGui = true; gui.disabled = true;
    var cho = them('dap', '…');
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(CHE_DO === 'lop'
        ? { che_do: 'lop', ma: MA_EM, kieu: KIEU, bai: (document.body && document.body.getAttribute('data-lesson')) || '', cau: cau, lich_su: truoc, trang: location.pathname }   /* VA-BOTLOP-24-10 */
        : { che_do: CHE_DO, cau: cau, lich_su: truoc, trang: location.pathname, test: trangThaiTest(), nhom: nhom, sid: SID }) })   /* VA-BOTSOI2-24-10: sid */
      .then(function (r) { return r.json().catch(function () { return { ok: false, loi: 'HTTP_' + r.status }; }); })
      .then(function (j) {
        cho.remove();
        if (j && j.ok && j.tra) { var hd = { form: j.form || null, test: !!j.test, zalo_nut: !!j.zalo_nut, bai: j.bai || '', co_dinh: j.co_dinh || '' };
          ls.push({ vai: 'dap', chu: j.tra, hd: hd }); luu(); them('dap', j.tra); hanhDong(hd);   /* VA-BOTSOI2-24-10: nút đi cùng câu trả lời */
          if (typeof j.con_lai === 'number' && j.con_lai <= 5) { var cl = document.createElement('div'); cl.className = 'bph-con';
            cl.textContent = '(còn ' + j.con_lai + ' lượt hỏi hôm nay)'; ds.appendChild(cl); } }
        else { var c = (j && chuLoi(j.loi)) || ('Mình chưa trả lời được lúc này. Bạn có thể nhắn Zalo thầy Công để trao đổi thêm: ' + ZALO); ls.push({ vai: 'dap', chu: c, loi: 1 }); luu(); them('dap', c, true); }
      })
      .catch(function () { cho.remove(); var c = 'Chưa kết nối được (mạng yếu?). Bạn thử lại sau, hoặc nhắn Zalo thầy Công: ' + ZALO; ls.push({ vai: 'dap', chu: c, loi: 1 }); luu(); them('dap', c, true); })
      .then(function () { dangGui = false; gui.disabled = false; moGy = false; veGoiY(); });   /* VA-BOTGOIY-24-10 · VA-BOTSOI2-24-10 thu gọn sau khi hỏi */
  }
  /* ==VA-BOTPH2-24-10== nút sau câu trả lời + form để lại liên hệ / danh sách chờ */
  function hanhDong(j) {
    var tuongTu = CHE_DO === 'lop' && j.bai && !j.co_dinh;   /* VA-BOTSOI2-24-10: «Cho em thử một câu tương tự» */
    if (!j.form && !j.test && !j.zalo_nut && !tuongTu) return;
    var h = document.createElement('div'); h.className = 'bph-hd';
    if (j.zalo_nut) { var z = document.createElement('a'); z.className = 'zalo'; z.href = ZALO; z.target = '_blank'; z.rel = 'noopener';
      z.textContent = '💬 Nhắn Zalo thầy Công'; h.appendChild(z); }   /* VA-BOTLOI-24-10: học phí → Zalo ngay */
    if (j.test) { var a = document.createElement('a'); a.className = 'test'; a.href = '/test-dau-vao'; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = '🧪 Làm bài kiểm tra đầu vào (~60 phút)'; h.appendChild(a); }
    if (j.form) { var b = document.createElement('button'); b.type = 'button';
      b.textContent = j.form.loai === 'cho' ? '📋 Ghi tên chờ lớp ' + (KHOA_TEN[j.form.khoa] || '') : '📝 Để lại Zalo cho thầy nhắn';
      b.onclick = function () { moForm(j.form.loai, j.form.khoa); }; h.appendChild(b); }
    if (tuongTu) { var tt = document.createElement('button'); tt.type = 'button'; tt.textContent = '🔁 ' + CAU_TUONG_TU;
      tt.onclick = function () { hoi(CAU_TUONG_TU + ' (bài ' + j.bai + ')'); }; h.appendChild(tt); }
    ds.appendChild(h); cuon();
  }
  function moForm(loai, khoa) {
    var cu = document.getElementById('bphForm'); if (cu) cu.remove();
    var f = document.createElement('form'); f.className = 'bph-form'; f.id = 'bphForm'; f.noValidate = true;
    /* VA-BOTSOI2-24-10: mặc định «Chưa xác định» (trước đây rơi vào A1); form chờ lớp chọn sẵn đúng khoá */
    var opK = '<option value=""' + (khoa ? '' : ' selected') + '>Chưa xác định</option>' + ['A0', 'A1', 'A2', 'B1', 'IELTS', 'KHAC'].map(function (x) { return '<option value="' + x + '"' + (x === khoa ? ' selected' : '') + '>' + (x === 'KHAC' ? 'Khác' : 'Khoá ' + KHOA_TEN[x]) + '</option>'; }).join('');
    var opL = '<option value="">— chọn —</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return '<option>Lớp ' + n + '</option>'; }).join('') + '<option>Khác</option>';
    f.innerHTML = '<b>' + (loai === 'cho' ? '📋 Ghi tên vào danh sách chờ — thầy nhắn khi lớp mở' : '📝 Để lại liên hệ — thầy sẽ nhắn lại qua Zalo') + '</b>'
      + '<label>' + (loai === 'cho' ? 'Tên học sinh' : 'Tên người liên hệ') + '<input type="text" name="ten_con" maxlength="60" autocomplete="off"></label>'
      + '<div class="hang"><label style="flex:1">Đang học lớp (không bắt buộc)<select name="lop">' + opL + '</select></label>'
      + '<label style="flex:1">Khoá quan tâm' + (loai === 'cho' ? '' : ' (không bắt buộc)') + '<select name="khoa">' + opK + '</select></label></div>'
      + '<label>Số Zalo liên hệ<input type="tel" name="zalo" maxlength="15" inputmode="tel" placeholder="09…"></label>'
      + '<label>Bạn cần thầy giúp gì? (không bắt buộc)<textarea name="nhu_cau" maxlength="300"></textarea></label>'
      + '<label class="dy"><input type="checkbox" name="dong_y"> <span>Tôi đồng ý gửi thông tin liên hệ và bản tóm tắt trao đổi để thầy Công liên hệ, hỗ trợ yêu cầu này.</span></label>'
      + '<div class="bao" aria-live="polite"></div><div class="hang"><button type="submit" class="gui">Gửi cho thầy</button><button type="button" class="huy">Huỷ</button></div>';
    ds.appendChild(f); cuonDauForm(f);   /* VA-BOTFORMDAU-07-11 */
    var bao = f.querySelector('.bao');
    f.querySelector('.huy').onclick = function () { f.remove(); };
    f.onsubmit = function (e) {
      e.preventDefault();
      var v = function (n) { return String(f.elements[n].value || '').trim(); };
      if (!f.elements.dong_y.checked) { bao.textContent = 'Bạn đánh dấu ô đồng ý trước khi gửi nhé.'; return; }
      if (!v('ten_con')) { bao.textContent = loai === 'cho' ? 'Bạn điền tên học sinh giúp mình nhé.' : 'Bạn điền tên người liên hệ giúp mình nhé.'; return; }
      if (loai === 'cho' && !v('khoa')) { bao.textContent = 'Bạn chọn khoá muốn chờ giúp mình nhé.'; return; }
      var so = v('zalo').replace(/[^\d+]/g, '').replace(/^\+84/, '0');
      if (!/^0\d{8,10}$/.test(so)) { bao.textContent = 'Số Zalo chưa đúng (9–11 chữ số, bắt đầu bằng 0).'; return; }
      var nut = f.querySelector('.gui'); nut.disabled = true; bao.textContent = 'Đang gửi…';
      var truoc = ls.filter(function (m) { return !m.loi; }).slice(-8).map(function (m) { return { vai: m.vai, chu: m.chu }; });
      fetch(API_LH, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loai: loai, khoa: v('khoa'), ten_con: v('ten_con'), lop: v('lop'), zalo: so, nhu_cau: (function (x) { try { var n = (sessionStorage.getItem('app.nguon') || '-').replace(/[^a-z0-9-]/g, '').slice(0, 20), t = (location.pathname.replace(/^\/|\.html?$/g, '') || 'trang-chu').replace(/[^a-z0-9-]/gi, '').slice(0, 30); return x.length > 230 ? x : '[Nguồn: ' + n + ' · Từ: ' + t + '] ' + x; } catch (e) { return x; } })(v('nhu_cau')), dong_y: true, lich_su: truoc, trang: location.pathname }) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (j) {
          if (j && j.ok) { f.remove(); var c = loai === 'cho' ? 'Đã ghi tên vào danh sách chờ ✅ Khi lớp mở, thầy Công sẽ liên hệ qua Zalo.' : 'Đã nhận thông tin liên hệ ✅ Thầy Công sẽ liên hệ qua Zalo.';
            ls.push({ vai: 'dap', chu: c }); luu(); them('dap', c); return; }
          nut.disabled = false;
          bao.textContent = j && j.loi === 'QUA_NHIEU_LAN' ? 'Số Zalo này đã đạt giới hạn gửi hôm nay. Bạn có thể nhắn trực tiếp cho thầy qua Zalo: ' + ZALO
            : (j && (j.loi === 'HET_LUOT_LH' || j.loi === 'HET_LUOT_HOM_NAY') ? 'Mạng bạn đang dùng đã gửi đủ lượt hôm nay. Bạn có thể nhắn trực tiếp cho thầy qua Zalo: ' + ZALO
            : 'Chưa gửi được — thông tin CHƯA tới thầy. Bạn nhắn Zalo thầy Công giúp mình: ' + ZALO);   /* VA-BOTSOI2-24-10: không báo «đã gửi» khi chưa lưu */
        })
        .catch(function () { nut.disabled = false; bao.textContent = 'Chưa kết nối được — bạn nhắn Zalo thầy Công: ' + ZALO; });
    };
    if (!COARSE) { try { f.elements.ten_con.focus(); } catch (e) {} }
  }
  /* ==VA-BOTSOI2-24-10== ⓘ Dữ liệu và riêng tư — nói đúng những gì đang lưu; chưa đặt hạn tự xoá thì không hứa */
  function moRiengTu() {
    var cu = document.getElementById('bphRtKhung'); if (cu) { cu.remove(); return; }
    var r = document.createElement('div'); r.className = 'bph-rt'; r.id = 'bphRtKhung';
    r.innerHTML = '<b>🔒 Dữ liệu và riêng tư</b><ul>'
      + '<li>Câu hỏi được gửi tới dịch vụ AI (Claude) để soạn câu trả lời; số điện thoại và mã trong link riêng được che trước khi gửi.</li>'
      + '<li>Hệ thống lưu nhật ký câu hỏi (đã che số và mã) để thầy bổ sung thông tin; trợ lý lớp học chỉ lưu mã băm của học sinh, không lưu mã xem.</li>'
      + '<li>Thông tin bạn để lại qua form (tên, lớp, số Zalo, nhu cầu, tóm tắt trao đổi) lưu trên máy chủ của thầy; chỉ trang giáo viên đọc được.</li>'
      + '<li>Lịch sử trò chuyện trên máy này chỉ giữ trong phiên trình duyệt (đóng tab là mất). Nhật ký trên máy chủ chưa đặt hạn tự xoá — muốn xoá dữ liệu của mình, nhắn Zalo thầy.</li>'
      + '</ul><button type="button" id="bphXoaLs">🧹 Xoá lịch sử trên máy này</button><button type="button" id="bphRtDong">Đóng</button>';
    ds.appendChild(r); cuon();
    r.querySelector('#bphRtDong').onclick = function () { r.remove(); };
    r.querySelector('#bphXoaLs').onclick = function () { ls = []; luu(); try { sessionStorage.removeItem(KHOA_NHOM); } catch (e) {} nhom = ''; khacMo = false; moGy = false; ve(); };
  }
  k.querySelector('#bphLh').onclick = function (e) { e.preventDefault(); moForm('lien_he', ''); };
  k.querySelector('#bphRt').onclick = function (e) { e.preventDefault(); moRiengTu(); };
  k.querySelector('#bphGo').onsubmit = function (e) { e.preventDefault(); hoi(o.value); };
  k.querySelector('#bphGy').onclick = function () { if (dangGui) return; moGy = true; if (!veGoiY()) { var g = document.createElement('div'); g.className = 'bph-goiy'; g.id = 'bphGoiY';
    GOI_Y_LOP.slice(0, 4).forEach(function (c) { nutGy(g, c, function () { hoi(c); }); });
    ds.appendChild(g); cuon(); } };   /* VA-BOTLOI-24-10: khách luôn có hàng (nhóm / câu nhóm / câu khác); chỉ lớp có thể hết câu */   /* VA-BOTGOIY-24-10: đã hỏi hết thì 💡 vẫn hiện 4 câu đầu */
  o.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); hoi(o.value); } });
  /* chỗ đứng: nhích lên trên mọi thanh cố định ở đáy màn (vd thanh Podcast của app luyện nói) để không che nút của trang */
  function viTri() {
    var cao = 0, H = window.innerHeight || 0;
    try {
      /* không quét cả DOM (trang Ôn trường rất nặng): chỉ con trực tiếp của body + phần tử tên có «bar/dock/fixed» */
      [].forEach.call(document.body.querySelectorAll('body > *, [class*="bar"], [class*="Bar"], [id*="bar"], [id*="Bar"], [class*="dock"], [class*="fixed"]'), function (el) {
        if (el === nut || el === k || k.contains(el)) return;
        var cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        var r = el.getBoundingClientRect(); if (!r.height || !r.width) return;
        if (r.bottom >= H - 4 && r.top > H * 0.5 && r.right > (window.innerWidth || 0) - 200) cao = Math.max(cao, H - r.top);
      });
    } catch (e) {}
    nut.style.bottom = (14 + Math.round(cao)) + 'px';
  }
  window.addEventListener('resize', viTri); setInterval(viTri, 2000);
  /* ==VA-BOTLOP-24-10== đổi sang bot lớp khi worker xác nhận mã + lớp trả phí (một lần mỗi phiên) */
  function vaoLop(ten) {
    /* VA-BOTSOI2-24-10: lịch sử RIÊNG từng mã (băm) — đổi mã thì không thấy, không gửi lịch sử em trước; bỏ khoá chung cũ */
    CHE_DO = 'lop'; TEN_EM = ten || ''; KHOA = 'botph_ls_lop_' + bamMa(MA_EM); khacMo = false; moGy = false;
    try { sessionStorage.removeItem('botph_ls_lop'); } catch (e) {}
    try { ls = JSON.parse(sessionStorage.getItem(KHOA) || '[]') || []; } catch (e) { ls = []; }
    nut.textContent = '💬 Trợ lý lớp học'; nut.setAttribute('aria-label', 'Trợ lý lớp học');   /* VA-BOTLOI-24-10: không giả là thầy */
    k.querySelector('.bph-dau span').textContent = '💬 Trợ lý lớp học' + (TEN_EM ? ' · ' + TEN_EM : '');
    var lnk = '/luyen-noi-ielts?ma=' + encodeURIComponent(MA_EM);
    k.querySelector('#bphChu').innerHTML = '<button type="button" id="bphViet" class="bph-viet" aria-pressed="false">✍️ Luyện viết câu</button> · '
      + '<a href="' + lnk + '" target="_blank" rel="noopener">🎙 App luyện nói</a> · <a href="https://be.thaycong.com/tap-doc?ma=' + encodeURIComponent(MA_EM) + '" target="_blank" rel="noopener">📖 App tập đọc</a> · cần thầy: <a class="bph-zalo" href="' + ZALO + '" target="_blank" rel="noopener">Zalo thầy</a>';
    var bv = k.querySelector('#bphViet');
    bv.onclick = function () { batViet(KIEU !== 'viet'); };
    o.placeholder = 'Em muốn hỏi gì?';
    if (k.classList.contains('mo')) ve();
  }
  if (MA_EM && CHE_DO === 'khach') {
    var daXn = ''; try { daXn = sessionStorage.getItem('botlop_xn') || ''; } catch (e) {}
    if (daXn && daXn.split('|')[0] === MA_EM) vaoLop(daXn.split('|').slice(1).join('|'));
    else fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ che_do: 'lop', ma: MA_EM, chi_hoi: true }) })
      .then(function (r) { return r.json().catch(function () { return null; }); })
      .then(function (j) { if (j && j.ok) { try { sessionStorage.setItem('botlop_xn', MA_EM + '|' + (j.ten || '')); } catch (e) {} vaoLop(j.ten || ''); } })
      .catch(function () {});
  }
  function batViet(bat) {   /* VA-BOTSOI2-24-10: dùng chung cho nút ✍️ và câu gợi ý «Em muốn tự viết một câu…» */
    var bv = k.querySelector('#bphViet'); KIEU = bat ? 'viet' : 'hoi';
    if (bv) { bv.setAttribute('aria-pressed', bat ? 'true' : 'false'); bv.classList.toggle('bat', bat); }
    o.placeholder = bat ? 'Gõ 1–3 câu tiếng Anh em tự viết…' : 'Em muốn hỏi gì?';
    them('dap', bat ? '✍️ Chế độ luyện viết: em gõ 1–3 câu tiếng Anh tự viết, mình sửa (giữ ý của em). Câu trong bài còn hạn thì mình chỉ gợi ý quy tắc.' : 'Đã về chế độ hỏi đáp.');
    if (!COARSE) { try { o.focus(); } catch (e) {} }
  }
  /* ==VA-BOTAN-27-10== thầy 27/10 «cho phép tắt hoặc ẩn nút hỏi về lớp học khi cần»: ✕ nhỏ góc nút → thu thành chấm 💬 sát mép phải
     (nhớ theo máy: localStorage bph_an); bấm chấm → hiện lại nút. Khung chat mở thì cả ✕ lẫn chấm đều ẩn. */
  (function () {
    var st2 = document.createElement('style'); st2.textContent =
      '.bph-an{position:fixed;right:6px;z-index:9002;width:26px;height:26px;border-radius:50%;border:2px solid #fff;background:#555;color:#fff;font:700 13px/1 system-ui,sans-serif;padding:0;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.3)}'
      + '.bph-cham{position:fixed;right:0;z-index:9000;width:40px;height:44px;border:0;border-radius:22px 0 0 22px;background:#2f6f5e;color:#fff;font-size:18px;padding:0 0 0 4px;opacity:.75;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.25)}'
      + '.bph-an:focus-visible,.bph-cham:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}';
    document.head.appendChild(st2);
    var an = document.createElement('button'); an.type = 'button'; an.className = 'bph-an'; an.id = 'bphAn';
    an.setAttribute('aria-label', 'Ẩn nút Hỏi về lớp học'); an.title = 'Ẩn nút này'; an.textContent = '✕';
    var cham = document.createElement('button'); cham.type = 'button'; cham.className = 'bph-cham'; cham.id = 'bphCham';
    cham.setAttribute('aria-label', 'Hiện nút Hỏi về lớp học'); cham.title = 'Hỏi về lớp học'; cham.textContent = '💬';
    function daAn() { try { return localStorage.getItem('bph_an') === '1'; } catch (e) { return false; } }
    function capNhat() {
      var mo = k.classList.contains('mo'), a = daAn();
      if (!mo) nut.style.display = a ? 'none' : '';
      an.style.display = (mo || a) ? 'none' : '';
      cham.style.display = (mo || !a) ? 'none' : '';
      var b = parseInt(nut.style.bottom || '14', 10) || 14;
      cham.style.bottom = b + 'px';
      if (!mo && !a) { var h = nut.offsetHeight || 44; an.style.bottom = (b + h - 14) + 'px'; }
    }
    an.onclick = function (e) { e.stopPropagation(); try { localStorage.setItem('bph_an', '1'); } catch (x) {} capNhat(); };
    cham.onclick = function () { try { localStorage.removeItem('bph_an'); } catch (x) {} capNhat(); };
    function gan2() { document.body.appendChild(an); document.body.appendChild(cham); capNhat(); }
    if (document.body) gan2(); else document.addEventListener('DOMContentLoaded', gan2);
    nut.addEventListener('click', function () { setTimeout(capNhat, 0); });
    k.querySelector('#bphDong').addEventListener('click', function () { setTimeout(capNhat, 0); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setTimeout(capNhat, 0); });
    window.addEventListener('resize', capNhat); setInterval(capNhat, 2000);
    window.__botAn = { capNhat: capNhat, an: an, cham: cham };
  })();
  window.__botPh = { mo: moKhung, dong: dongKhung, hoi: hoi, viTri: viTri, moForm: moForm, CHE_DO: CHE_DO, cheDo: function () { return CHE_DO; }, kieu: function () { return KIEU; }, vaoLop: vaoLop };
})();
