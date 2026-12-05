/* ---------------------------------------------------------------------
   Gemeinsames Skript für alle Seiten (vorher Inline-Skripte).
   Als externe Datei, damit die Content-Security-Policy Inline-Skripte
   komplett verbieten kann.
   Scroll-Reveal, Jahr im Footer, Back-to-Top, Scrollspy
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {

  /* 1. Scroll-Reveal ------------------------------------------------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          // leichte Staffelung innerhalb eines Viewports
          el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 2. Aktuelles Jahr im Footer -------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* 3. Back-to-Top ---------------------------------------------------- */
  var toTop = document.getElementById('to-top');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (toTop) {
    var toggleToTop = function () {
      var visible = window.scrollY > 600;
      toTop.classList.toggle('opacity-0', !visible);
      toTop.classList.toggle('translate-y-4', !visible);
      toTop.classList.toggle('pointer-events-none', !visible);
      toTop.classList.toggle('opacity-100', visible);
      toTop.classList.toggle('translate-y-0', visible);
      // Unsichtbar = auch per Tastatur/Screenreader nicht erreichbar
      toTop.tabIndex = visible ? 0 : -1;
      toTop.setAttribute('aria-hidden', visible ? 'false' : 'true');
    };

    window.addEventListener('scroll', toggleToTop, { passive: true });
    toggleToTop();

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      var main = document.getElementById('main');
      if (main) { main.focus({ preventScroll: true }); }
    });
  }

  /* 4. Aktiver Navigationspunkt beim Scrollen (Scrollspy) -------------- */
  var spyIds = ['team', 'leistungen', 'impulse', 'kontakt'];
  var spySections = spyIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var desktopLinks = document.querySelectorAll('header nav a[data-spy].nav-link');
  var mobileLinks = document.querySelectorAll('#mobile-menu nav a[data-spy]');

  function setActiveNav(activeId) {
    desktopLinks.forEach(function (link) {
      var isActive = link.getAttribute('data-spy') === activeId;
      link.classList.toggle('nav-link-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    mobileLinks.forEach(function (link) {
      var isActive = link.getAttribute('data-spy') === activeId;
      link.classList.toggle('mobile-link-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && spySections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.getAttribute('id'));
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    spySections.forEach(function (section) { navObserver.observe(section); });

    // Beim Klick sofort aktiv setzen (für direktes Feedback)
    document.querySelectorAll('header a[data-spy]').forEach(function (link) {
      link.addEventListener('click', function () {
        setActiveNav(link.getAttribute('data-spy'));
      });
    });
  }
});
