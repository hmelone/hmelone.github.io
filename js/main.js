// Reveal-on-scroll using IntersectionObserver.
// No dependencies. Respects prefers-reduced-motion.
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
    return;
  }
  // Show anything already on screen right away so the first view never waits on the fade.
  const pending = [];
  targets.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
    else pending.push(el);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px 15% 0px', threshold: 0 });
  pending.forEach(el => io.observe(el));
})();
