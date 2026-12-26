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

/* ===== Nút Gọi/Zalo nổi: bấm vào hiện tên + số của 2 người, bấm số nào đi tới số đó ===== */
(function () {
  'use strict';
  var box = document.querySelector('.quick-contact');
  if (!box) return;
  var people = [
    { name: 'John Phan', tel: '0338851369', show: '0338 851 369' },
    { name: 'Anh Công', tel: '0379299299', show: '0379 299 299' }
  ];
  var phoneIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>';
  var sheet = document.createElement('div');
  sheet.className = 'qc-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.hidden = true;
  document.body.appendChild(sheet);
  var mode = '';
  function open(m) {
    mode = m;
    var isCall = m === 'call';
    var html = '<button type="button" class="qc-sheet-close" aria-label="Đóng">\u00d7</button>' +
      '<h2>' + (isCall ? 'Gọi cho ai?' : 'Nhắn Zalo cho ai?') + '</h2>';
    people.forEach(function (x) {
      html += '<a class="qc-person ' + (isCall ? 'call' : 'zalo') + '" href="' +
        (isCall ? 'tel:' + x.tel : 'https://zalo.me/' + x.tel) + '"' +
        (isCall ? '' : ' target="_blank" rel="noopener"') + '>' +
        '<span class="qc-ico">' + (isCall ? phoneIcon : 'Zalo') + '</span>' +
        '<div><strong>' + x.name + '</strong><span>' + x.show + '</span></div></a>';
    });
    sheet.innerHTML = html;
    sheet.hidden = false;
    sheet.querySelector('.qc-sheet-close').addEventListener('click', close);
    sheet.querySelector('.qc-person').focus();
  }
  function close() { sheet.hidden = true; mode = ''; }
  box.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    var m = a.classList.contains('qc-call') ? 'call' : 'zalo';
    if (!sheet.hidden && mode === m) close(); else open(m);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {
    if (!sheet.hidden && !sheet.contains(e.target) && !box.contains(e.target)) close();
  });
})();
