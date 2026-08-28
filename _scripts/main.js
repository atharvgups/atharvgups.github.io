document.addEventListener('DOMContentLoaded', function() {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncToggle() {
    if (!toggle) return;
    var night = root.classList.contains('night');
    toggle.setAttribute('aria-pressed', night ? 'true' : 'false');
    toggle.setAttribute('aria-label', night ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.textContent = night ? 'Day' : 'Night';
  }

  if (toggle) {
    syncToggle();
    toggle.addEventListener('click', function() {
      root.classList.toggle('night');
      try {
        localStorage.setItem('theme', root.classList.contains('night') ? 'night' : 'light');
      } catch (e) {}
      syncToggle();
    });
  }

  var intro = document.querySelector('.intro');
  var topButton = document.getElementById('top-button');

  if (intro && topButton) {
    var onScroll = function() {
      if (window.scrollY > intro.offsetHeight) {
        topButton.classList.add('is-visible');
      } else {
        topButton.classList.remove('is-visible');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    topButton.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(reveals, function(el) {
      el.classList.add('is-in');
    });
    return;
  }

  var io = new IntersectionObserver(
    function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  Array.prototype.forEach.call(reveals, function(el) {
    io.observe(el);
  });
});
