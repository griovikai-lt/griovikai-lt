document.addEventListener('DOMContentLoaded', function () {

  // ── Reviews carousel ──────────────────────────────────────────────────────
  var track   = document.querySelector('.reviews-track');
  var prevBtn = document.querySelector('.rev-prev');
  var nextBtn = document.querySelector('.rev-next');

  if (track && prevBtn && nextBtn) {
    var cards   = track.querySelectorAll('.review-card');
    var total   = cards.length;
    var current = 0;

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });

    goTo(0);
  }

  // ── Smooth nav active state on scroll ─────────────────────────────────────
  const navLinks = document.querySelectorAll('nav ul li a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  // ── Contact form submit prevention (demo) ─────────────────────────────────
  document.querySelectorAll('form.cf').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Ačiū! Jūsų užklausa išsiųsta. Susisieksime per 1 darbo dieną.');
      form.reset();
    });
  });

});
