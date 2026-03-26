/* =============================================
   RELIABLE RUBBISH REMOVAL - Main JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* -----------------------------------------------
     1. STICKY HEADER
  ----------------------------------------------- */
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');

  function handleScroll() {
    if (window.scrollY > 50) {
      header && header.classList.add('scrolled');
      backToTop && backToTop.classList.add('show');
    } else {
      header && header.classList.remove('scrolled');
      backToTop && backToTop.classList.remove('show');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load

  /* -----------------------------------------------
     2. MOBILE MENU TOGGLE
  ----------------------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      // Prevent body scroll when menu open
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when clicking a nav link
    mobileMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (mobileMenu.classList.contains('open') &&
          !mobileMenu.contains(e.target) &&
          !hamburger.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* -----------------------------------------------
     3. ACTIVE NAV HIGHLIGHTING
  ----------------------------------------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* -----------------------------------------------
     4. SCROLL ANIMATIONS (Intersection Observer)
  ----------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* -----------------------------------------------
     5. SMOOTH SCROLL FOR ANCHOR LINKS
  ----------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* -----------------------------------------------
     6. BACK TO TOP
  ----------------------------------------------- */
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -----------------------------------------------
     7. SLIDE DOTS (hero section)
  ----------------------------------------------- */
  const dots = document.querySelectorAll('.dot');
  if (dots.length > 0) {
    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        dots.forEach(function (d) { d.classList.remove('active'); });
        dot.classList.add('active');
      });
    });

    // Rotate active dot every 4 seconds
    let dotIndex = 0;
    setInterval(function () {
      dots.forEach(function (d) { d.classList.remove('active'); });
      dotIndex = (dotIndex + 1) % dots.length;
      dots[dotIndex].classList.add('active');
    }, 4000);
  }

  /* -----------------------------------------------
     8. CONTACT FORM VALIDATION
  ----------------------------------------------- */
  const forms = document.querySelectorAll('.contact-form');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      const requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach(function (field) {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#dc3545';
          valid = false;
        }
      });

      // Basic email validation
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(emailField.value.trim())) {
          emailField.style.borderColor = '#dc3545';
          valid = false;
        }
      }

      const successAlert = form.querySelector('.alert-success');
      const errorAlert = form.querySelector('.alert-error');

      if (valid) {
        if (successAlert) {
          successAlert.style.display = 'block';
          setTimeout(function () {
            successAlert.style.display = 'none';
          }, 5000);
        }
        form.reset();
        requiredFields.forEach(function (f) { f.style.borderColor = ''; });
      } else {
        if (errorAlert) {
          errorAlert.style.display = 'block';
          setTimeout(function () {
            errorAlert.style.display = 'none';
          }, 4000);
        }
      }
    });

    // Clear error state on input
    form.querySelectorAll('.form-control').forEach(function (field) {
      field.addEventListener('input', function () {
        field.style.borderColor = '';
      });
    });
  });

  /* -----------------------------------------------
     9. GALLERY FILTER (Before & After page)
  ----------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = '';
            item.style.animation = 'fadeInUp 0.4s ease both';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* -----------------------------------------------
     10. LIGHTBOX (Before & After page)
  ----------------------------------------------- */
  const lightbox = document.querySelector('.lightbox');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxTitle = document.querySelector('.lightbox-title');

  if (lightbox) {
    // Open on gallery item click
    document.querySelectorAll('.gallery-item[data-job]').forEach(function (item) {
      item.addEventListener('click', function () {
        if (lightboxTitle) {
          lightboxTitle.textContent = item.querySelector('h4') ? item.querySelector('h4').textContent : '';
        }
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    // Close handlers
    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* -----------------------------------------------
     11. COUNTER ANIMATION (stats)
  ----------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  if (statNumbers.length > 0) {
    const statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          let count = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(function () {
            count += step;
            if (count >= target) {
              count = target;
              clearInterval(timer);
            }
            el.textContent = count + suffix;
          }, 25);
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
      statObserver.observe(el);
    });
  }

});
