/* Lawn Systems, Inc. — main.js */

(function () {
  'use strict';

  /* ============================================================
     HEADER — scroll state + sticky shadow
     ============================================================ */
  const header = document.getElementById('site-header');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============================================================
     MOBILE MENU
     ============================================================ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav  = document.querySelector('.mobile-nav');

  if (menuToggle && mobileNav) {
    const toggleMenu = (open) => {
      menuToggle.classList.toggle('open', open);
      mobileNav.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      menuToggle.setAttribute('aria-expanded', open);
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      toggleMenu(!isOpen);
    });

    // Close on nav link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => toggleMenu(false));
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        toggleMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ============================================================
     FORM HANDLER — all lead forms
     ============================================================ */
  const handleForm = (form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = form.querySelector('[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending…';
      }

      // Simulate brief delay then show thank-you state
      setTimeout(() => {
        const formInner = form.querySelector('.form-inner') || form;
        const thanks    = form.querySelector('.form-thanks');

        if (thanks) {
          formInner.style.display = 'none';
          thanks.classList.add('visible');
        } else {
          // Inline replacement if no .form-thanks element
          form.innerHTML = `
            <div class="form-thanks visible" style="display:block; text-align:center; padding:2rem">
              <div class="form-thanks-icon" aria-hidden="true">✅</div>
              <h3 style="font-family:var(--font-display);color:var(--navy);margin-bottom:.5rem">
                We received your request!
              </h3>
              <p style="color:var(--text-secondary);font-size:.875rem">
                A member of our team will follow up within one business day.
                For same-day emergencies call <a href="tel:6363496640" style="color:var(--navy);font-weight:700">636-349-6640</a>.
              </p>
            </div>`;
        }
      }, 800);
    });
  };

  document.querySelectorAll('form[data-lead]').forEach(handleForm);

  /* ============================================================
     SCROLL REVEAL — Intersection Observer
     ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => observer.observe(el));
  }

  /* ============================================================
     GALLERY FILTER TABS
     ============================================================ */
  const filterTabs    = document.querySelectorAll('.filter-tab');
  const galleryItems  = document.querySelectorAll('.gallery-item[data-cat]');

  if (filterTabs.length && galleryItems.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.cat;

        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        galleryItems.forEach(item => {
          const match = cat === 'all' || item.dataset.cat === cat;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ============================================================
     SMOOTH ANCHOR SCROLLING (respects sticky header offset)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id  = anchor.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      const offset = (header?.offsetHeight ?? 72) + 16;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ============================================================
     COUNTER ANIMATION (Stats Band)
     ============================================================ */
  const counters = document.querySelectorAll('[data-count]');

  if (counters.length) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el     = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          const duration = 1200;
          const start  = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease     = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(ease * target) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => countObserver.observe(el));
  }

})();
