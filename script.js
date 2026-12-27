/* ==========================================================================
   Chakali Bharath — Minimalist Developer Portfolio JavaScript
   Pure Vanilla JS (No external libraries or paid services)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. EASY CONFIGURATION — Update these placeholders when ready!
     ------------------------------------------------------------------------ */
  const CONFIG = {
    email: 'chakalibharath86@gmail.com',
    // Set to true once you place your PDF at assets/Chakali_Bharath_Resume.pdf
    resumeUploaded: false,
    resumePath: 'assets/Chakali_Bharath_Resume.pdf',
    // Paste your actual project URLs below to activate the live buttons
    projectLinks: {
      github: '', // e.g., 'https://github.com/bharathram-21/ai-resume-screening'
      demo: '',   // e.g., 'https://your-demo-link.streamlit.app'
    },
  };

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id], #certificates'));
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const skillCards = Array.from(document.querySelectorAll('.skill-pill-card'));
  const downloadCvBtn = document.getElementById('downloadCvBtn');
  const downloadCvMobile = document.getElementById('downloadCvMobile');
  const placeholderLinks = Array.from(document.querySelectorAll('[data-placeholder-link]'));
  const openModalBtn = document.getElementById('openProjectModal');
  const closeModalBtn = document.getElementById('closeProjectModal');
  const projectModal = document.getElementById('projectModal');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const backToTopBtn = document.getElementById('backToTop');
  const currentYearEl = document.getElementById('currentYear');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     3. UTILITY: TOAST NOTIFICATION
     ------------------------------------------------------------------------ */
  function showToast(message, duration = 3400) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;

    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, duration);
  }

  /* ------------------------------------------------------------------------
     4. SCROLL PROGRESS BAR & STICKY HEADER STATE
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (header) {
      header.classList.toggle('scrolled', scrollTop > 16);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     5. ACTIVE NAV LINK HIGHLIGHTING (IntersectionObserver)
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     6. RESPONSIVE MOBILE NAVIGATION
     ------------------------------------------------------------------------ */
  function setMenuOpen(isOpen) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isExpanded);
    });
  }

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Close mobile menu when clicking outside the header
  document.addEventListener('click', (event) => {
    if (
      navMenu &&
      navMenu.classList.contains('open') &&
      header &&
      !header.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     7. SCROLL ENTRANCE ANIMATIONS (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     8. SKILL CATEGORY FILTER
     ------------------------------------------------------------------------ */
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !shouldShow);

        // Ensure newly filtered cards are always visible
        if (shouldShow) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. PROJECT PLACEHOLDER LINKS (Activate automatically once URLs are set)
     ------------------------------------------------------------------------ */
  placeholderLinks.forEach((link) => {
    const type = link.getAttribute('data-placeholder-link');
    const configuredUrl = CONFIG.projectLinks[type];

    if (configuredUrl) {
      link.setAttribute('href', configuredUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      // Remove "(Placeholder)" text from the button label if present
      link.innerHTML = link.innerHTML.replace(/\s*\(Placeholder\)/i, '');
      return;
    }

    link.addEventListener('click', (event) => {
      event.preventDefault();
      const label = type === 'github' ? 'GitHub repository' : 'Live Demo';
      showToast(`${label} link placeholder — add your URL in CONFIG.projectLinks inside script.js.`);
    });
  });

  /* ------------------------------------------------------------------------
     10. DOWNLOAD CV HANDLER
     ------------------------------------------------------------------------ */
  function handleCvDownload(event) {
    setMenuOpen(false);
    if (!CONFIG.resumeUploaded) {
      event.preventDefault();
      showToast(
        'CV placeholder: Save your PDF as assets/Chakali_Bharath_Resume.pdf and set resumeUploaded: true in script.js.',
        4500
      );
    }
  }

  if (downloadCvBtn) downloadCvBtn.addEventListener('click', handleCvDownload);
  if (downloadCvMobile) downloadCvMobile.addEventListener('click', handleCvDownload);

  /* ------------------------------------------------------------------------
     11. PROJECT DETAILS MODAL
     ------------------------------------------------------------------------ */
  let lastFocusedElement = null;

  function openModal() {
    if (!projectModal) return;
    lastFocusedElement = document.activeElement;
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeModal() {
    if (!projectModal) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (openModalBtn) openModalBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) closeModal();
    });
  }

  // Shared Escape-key handler for mobile menu & modal
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (projectModal && !projectModal.hidden) {
      closeModal();
    } else if (navMenu && navMenu.classList.contains('open')) {
      setMenuOpen(false);
      if (navToggle) navToggle.focus();
    }
  });

  /* ------------------------------------------------------------------------
     12. COPY EMAIL ADDRESS
     ------------------------------------------------------------------------ */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        showToast(`Email copied: ${CONFIG.email}`);
      } catch {
        // Fallback for older browsers or file:// restrictions
        const tempInput = document.createElement('input');
        tempInput.value = CONFIG.email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(`Email copied: ${CONFIG.email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. BACK TO TOP & FOOTER YEAR
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
