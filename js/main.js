(function () {
  const root = document.documentElement;
  const input = document.getElementById('switch');
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (input) {
    input.checked = root.classList.contains('night');
    input.addEventListener('change', function () {
      root.classList.toggle('night', input.checked);
      try {
        localStorage.setItem('theme', input.checked ? 'night' : 'light');
      } catch (e) {}
    });
  }

  const menuBtn = document.querySelector('.rail__menu');
  const links = document.getElementById('rail-links');
  if (menuBtn && links) {
    menuBtn.addEventListener('click', function () {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      document.body.classList.toggle('nav-open', !open);
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });
  }

  const ids = ['about', 'now', 'work', 'path'];
  const sections = ids
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.rail__links a[href^="#"]');

  function setActive() {
    let current = null;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.38) {
        current = section.id;
      }
    });
    navLinks.forEach(function (a) {
      const match = current && a.getAttribute('href') === '#' + current;
      a.classList.toggle('is-active', Boolean(match));
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  if (reduceMotion) {
    root.style.scrollBehavior = 'auto';
  }
})();
