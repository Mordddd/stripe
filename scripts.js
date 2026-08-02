/* =============================================
   STRIPE REPLICA — scripts.js
   ============================================= */

(function () {
  'use strict';

  /* ── REVEAL ON SCROLL ── */
  function checkReveals() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
      var rect = reveals[i].getBoundingClientRect();
      var trigger = window.innerHeight * 0.9;
      if (rect.top < trigger) {
        reveals[i].classList.add('visible');
      }
    }
  }

  /* ── HERO GRAPHIC ANIMATION ── */
  function animateHeroGraphic() {
    var bars = document.querySelectorAll('.hero-graphic-bar span');
    if (!bars.length) return;
    for (var i = 0; i < bars.length; i++) {
      var h = 20 + Math.random() * 40;
      bars[i].style.height = h + 'px';
      bars[i].style.transition = 'height 1.5s cubic-bezier(0.4, 0, 0.1, 1)';
    }
  }

  /* ── NAV SCROLL EFFECT ── */
  function initNav() {
    var nav = document.querySelector('nav');
    if (!nav) return;
    var lastScroll = 0;

    window.addEventListener('scroll', function () {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;

      // Add shadow on scroll
      if (scrollY > 10) {
        nav.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
      } else {
        nav.style.boxShadow = 'none';
      }

      lastScroll = scrollY;
    });
  }

  /* ── MOBILE MENU ── */
  function initMobileMenu() {
    var btn = document.querySelector('.nav-mobile-btn');
    if (!btn) return;

    var menuHtml = document.createElement('div');
    menuHtml.className = 'mobile-menu';
    menuHtml.innerHTML =
      '<div class="mobile-menu-inner">' +
        '<a href="#">Products</a>' +
        '<a href="#">Solutions</a>' +
        '<a href="#">Developers</a>' +
        '<a href="#">Resources</a>' +
        '<a href="#">Pricing</a>' +
        '<hr style="border:none;border-top:1px solid rgba(255,255,255,0.1);margin:16px 0;">' +
        '<a href="#">Sign in</a>' +
        '<a href="#" style="background:#533afd;color:#fff;padding:10px 16px;border-radius:4px;text-align:center;margin-top:8px;">Start now</a>' +
      '</div>';
    menuHtml.style.cssText =
      'position:fixed;top:64px;left:0;right:0;bottom:0;z-index:49;' +
      'background:rgba(28,30,84,0.98);backdrop-filter:blur(20px);' +
      'opacity:0;pointer-events:none;transition:opacity 0.3s;';
    menuHtml.querySelector('.mobile-menu-inner').style.cssText =
      'padding:32px 24px;display:flex;flex-direction:column;gap:16px;' +
      'font-size:18px;font-weight:300;color:rgba(255,255,255,0.8);';

    document.body.appendChild(menuHtml);

    var open = false;
    btn.addEventListener('click', function () {
      open = !open;
      menuHtml.style.opacity = open ? '1' : '0';
      menuHtml.style.pointerEvents = open ? 'auto' : 'none';
      document.body.style.overflow = open ? 'hidden' : '';
      btn.classList.toggle('active');
      if (btn.classList.contains('active')) {
        btn.querySelectorAll('span').forEach(function(s, i) {
          if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
          if (i === 1) s.style.transform = 'rotate(-45deg)';
        });
      } else {
        btn.querySelectorAll('span').forEach(function(s) {
          s.style.transform = '';
        });
      }
    });

    menuHtml.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        open = false;
        menuHtml.style.opacity = '0';
        menuHtml.style.pointerEvents = 'none';
        document.body.style.overflow = '';
        btn.classList.remove('active');
        btn.querySelectorAll('span').forEach(function(s) { s.style.transform = ''; });
      });
    });
  }

  /* ── SMOOTH ANCHOR ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ── INTERSECTION OBSERVER for counters ── */
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (!target) return;
    var current = 0;
    var duration = 2000;
    var start = performance.now();

    function tick(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(eased * target);
      el.textContent = '$' + value.toLocaleString() + '+';
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ── INIT ── */
  function init() {
    checkReveals();
    animateHeroGraphic();
    initNav();
    initMobileMenu();
    initCounters();

    window.addEventListener('scroll', checkReveals);
    window.addEventListener('resize', checkReveals);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
