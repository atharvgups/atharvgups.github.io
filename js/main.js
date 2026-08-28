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
  var mast = document.querySelector('.mast');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (mast) {
      if (y > 8) {
        mast.classList.add('is-stuck');
      } else {
        mast.classList.remove('is-stuck');
      }
    }
    if (intro && topButton) {
      if (y > intro.offsetHeight) {
        topButton.classList.add('is-visible');
      } else {
        topButton.classList.remove('is-visible');
      }
    }
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (topButton) {
    topButton.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  var navLinks = document.querySelectorAll('.mast__nav a[href^="#"]');
  var sectionIds = [];
  Array.prototype.forEach.call(navLinks, function(link) {
    var id = link.getAttribute('href').slice(1);
    if (id && document.getElementById(id)) sectionIds.push(id);
  });

  function setCurrent(id) {
    Array.prototype.forEach.call(navLinks, function(link) {
      var match = link.getAttribute('href') === '#' + id;
      if (match) {
        link.classList.add('is-current');
      } else {
        link.classList.remove('is-current');
      }
    });
  }

  if (sectionIds.length && 'IntersectionObserver' in window) {
    var visible = {};
    var spy = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        var current = null;
        for (var i = 0; i < sectionIds.length; i++) {
          if (visible[sectionIds[i]]) current = sectionIds[i];
        }
        if (current) setCurrent(current);
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0 }
    );
    sectionIds.forEach(function(id) {
      spy.observe(document.getElementById(id));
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
