/* Chuyển động tinh tế cho website Đồng Tâm D&T Coffee.
   - Menu thu gọn nhẹ khi cuộn trang.
   - Khối nội dung hiện dần khi cuộn tới (chỉ khi người dùng không tắt chuyển động).
   Không có tệp này website vẫn dùng bình thường. */
(function () {
  'use strict';

  var header = document.querySelector('header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var selectors = [
    '.product-card', '.step-card', '.feature-item',
    '.about-content > *', '.contact-container > *', '.agent-inner > *',
    '.process-step', '.gallery-grid figure', '.visit-info', '.visit-map'
  ];
  var els = document.querySelectorAll(selectors.join(','));
  var viewH = window.innerHeight;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  Array.prototype.forEach.call(els, function (el) {
    // Phần đã thấy sẵn khi mở trang thì để yên, tránh nhấp nháy
    if (el.getBoundingClientRect().top <= viewH * 0.92) return;
    var pos = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--d', (pos % 3) * 90 + 'ms');
    el.classList.add('reveal');
    io.observe(el);
  });

  // Đường nối ba bước quy trình được vẽ dần khi cuộn tới
  var line = document.querySelector('.process-steps');
  if (line) {
    line.classList.add('line-pending');
    var lineIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          line.classList.remove('line-pending');
          lineIo.disconnect();
        }
      });
    }, { threshold: 0.3 });
    lineIo.observe(line);
  }

  // Phòng hờ: sau 4 giây hiện nốt mọi thứ còn ẩn
  setTimeout(function () {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) {
      el.classList.add('in');
    });
    if (line) line.classList.remove('line-pending');
  }, 4000);
})();

/* ===== Nút Gọi/Zalo nổi: bấm vào sẽ hỏi muốn liên hệ ai (John Phan hoặc Anh Công) ===== */
(function () {
  'use strict';
  var box = document.querySelector('.quick-contact');
  if (!box) return;
  var people = [
    { name: 'John Phan', role: 'Founder', tel: '0338851369', show: '0338 851 369' },
    { name: 'Anh Công', role: 'Quản trị viên', tel: '0379299299', show: '0379 299 299' }
  ];
  var sheet = document.createElement('div');
  sheet.className = 'qc-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-label', 'Chọn người để liên hệ');
  sheet.hidden = true;
  var html = '<button type="button" class="qc-sheet-close" aria-label="Đóng">\u00d7</button><h2>Bạn muốn liên hệ ai?</h2>';
  people.forEach(function (x) {
    html += '<div class="qc-person"><div><strong>' + x.name + '</strong><span>' + x.role + ' <br>' + x.show + '</span></div>' +
      '<a href="tel:' + x.tel + '" class="qc-p-call">Gọi</a>' +
      '<a href="https://zalo.me/' + x.tel + '" target="_blank" rel="noopener" class="qc-p-zalo">Zalo</a></div>';
  });
  sheet.innerHTML = html;
  document.body.appendChild(sheet);
  function close() { sheet.hidden = true; }
  box.addEventListener('click', function (e) {
    if (!e.target.closest('a')) return;
    e.preventDefault();
    sheet.hidden = !sheet.hidden;
  });
  sheet.querySelector('.qc-sheet-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {
    if (!sheet.hidden && !sheet.contains(e.target) && !box.contains(e.target)) close();
  });
})();
