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
    '.about-content > *', '.contact-container > *', '.agent-inner > *'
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

  // Phòng hờ: sau 4 giây hiện nốt mọi thứ còn ẩn
  setTimeout(function () {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) {
      el.classList.add('in');
    });
  }, 4000);
})();
