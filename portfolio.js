(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  const yearEl = document.getElementById('year');

  // Current year in footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav bar shadow on scroll
  function onScroll() {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Elements that should animate into view
  const animatedSections = document.querySelectorAll('.section');
  const animatedCards = document.querySelectorAll('.skill-card, .project-card, .hobby-card');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  animatedSections.forEach(function (el) {
    observer.observe(el);
  });
  animatedCards.forEach(function (el) {
    observer.observe(el);
  });

  // Background that reacts to cursor movement (entire screen)
  const pageBg = document.querySelector('.page-bg');
  const heroBg = document.querySelector('.hero-bg');
  const bgTarget = pageBg || heroBg;

  if (bgTarget) {
    const updateBackgroundPosition = (event) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      bgTarget.style.setProperty('--cursor-x', `${x}%`);
      bgTarget.style.setProperty('--cursor-y', `${y}%`);
    };

    window.addEventListener('pointermove', updateBackgroundPosition);
  }

  // Hero typewriter tagline
  const rolesEl = document.getElementById('heroRoles');
  if (rolesEl) {
    const roles = [
      'web development',
      'data structures & algorithms',
      'clean, animated UIs',
      'learning by building projects'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = roles[roleIndex];
      if (!isDeleting) {
        charIndex++;
        rolesEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          setTimeout(function () {
            isDeleting = true;
          }, 1200);
        }
      } else {
        charIndex--;
        rolesEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      const baseDelay = isDeleting ? 80 : 120;
      setTimeout(type, baseDelay);
    }

    type();
  }
})();
