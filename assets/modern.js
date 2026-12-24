/* Sunrise Imports & Exports — Modern Shaped UI Enhancements & Interactions */
(function () {
  const WA_NUMBER = '919879069976';

  document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu
    const menuBtn = document.querySelector('[data-mobile-toggle]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
      });
    }

    // Back to Top
    const topBtn = document.querySelector('[data-back-to-top]');
    if (topBtn) {
      window.addEventListener('scroll', () => {
        topBtn.classList.toggle('show', window.scrollY > 360);
      }, { passive: true });
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Scroll Reveal Animations
    const revealTargets = document.querySelectorAll(
      '.prod-card, .mini-card, .stat-card, .t-step, .verify-card, .faq-item, .photo-card, .rfq-card, .rfq-photo, .contact-card, .newsletter-banner'
    );
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
      revealTargets.forEach((el) => io.observe(el));

      // Animated Stat Counters
      const statNums = document.querySelectorAll('.stat-num');
      const countObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.textContent.trim();
          const m = raw.match(/^(\d+)(.*)$/);
          if (!m) return;
          const target = parseInt(m[1], 10);
          const suffix = m[2] || '';
          const duration = 900;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      }, { threshold: 0.35 });
      statNums.forEach((el) => countObs.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // Toast Helper
    const toast = document.querySelector('[data-toast]');
    const showToast = (msg) => {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => toast.classList.remove('show'), 3600);
    };

    // Catalog Category Filter Pills
    const pills = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('[data-cat]');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.getAttribute('data-filter');
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-cat') === filter;
          card.classList.toggle('hidden', !match);
          if (match) card.classList.add('is-visible');
        });
      });
    });

    // Quick "Get Quote" links scroll to RFQ form & preselect product
    const rfqProduct = document.querySelector('#rfq-product');
    const rfqSection = document.querySelector('#quote-form');
    document.querySelectorAll('[data-quote-product]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const prod = btn.getAttribute('data-quote-product') || '';
        if (rfqProduct && prod) {
          let found = false;
          for (const opt of rfqProduct.options) {
            if (opt.text.toLowerCase().includes(prod.toLowerCase())) {
              rfqProduct.value = opt.value;
              found = true;
              break;
            }
          }
          if (!found) {
            const opt = new Option(prod, prod, true, true);
            rfqProduct.add(opt);
          }
        }
        if (rfqSection) {
          rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => document.querySelector('#rfq-name')?.focus(), 550);
        }
      });
    });

    // RFQ Form Submit -> WhatsApp
    const rfqForm = document.querySelector('[data-rfq-form]');
    if (rfqForm) {
      rfqForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.querySelector('#rfq-name')?.value || '').trim();
        const company = (document.querySelector('#rfq-company')?.value || '').trim();
        const email = (document.querySelector('#rfq-email')?.value || '').trim();
        const phone = (document.querySelector('#rfq-phone')?.value || '').trim();
        const product = (document.querySelector('#rfq-product')?.value || '').trim();
        const qty = (document.querySelector('#rfq-qty')?.value || '').trim();
        const port = (document.querySelector('#rfq-port')?.value || '').trim();
        const notes = (document.querySelector('#rfq-notes')?.value || '').trim();

        const msg = [
          'Hello Sunrise Imports & Exports team,',
          'I would like to request a quotation:',
          product ? `Product / Service: ${product}` : '',
          qty ? `Quantity: ${qty}` : '',
          port ? `Delivery Location / Port: ${port}` : '',
          name ? `Name: ${name}` : '',
          company ? `Company: ${company}` : '',
          phone ? `Phone: ${phone}` : '',
          email ? `Email: ${email}` : '',
          notes ? `Details: ${notes}` : '',
        ].filter(Boolean).join('\n');

        window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        showToast('Opening WhatsApp with your quotation request...');
        rfqForm.reset();
      });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });

    // Newsletter Form
    const nlForm = document.querySelector('[data-newsletter-form]');
    if (nlForm) {
      nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed! You will receive Sunrise trade updates.');
        nlForm.reset();
      });
    }
  });
})();

/* Extra Creative Interactions: Scroll Progress, Sticky Shadow, Hero Switcher */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const prog = document.querySelector('[data-scroll-progress]');
    const header = document.querySelector('.site-header');

    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (prog && docH > 0) {
        prog.style.width = `${Math.min(100, (top / docH) * 100)}%`;
      }
      if (header) {
        header.classList.toggle('scrolled', top > 18);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Interactive Hero Showcase Switcher
    const heroImg = document.querySelector('[data-hero-img]');
    const heroTitle = document.querySelector('[data-hero-badge-title]');
    const heroSub = document.querySelector('[data-hero-badge-sub]');
    const tabs = document.querySelectorAll('[data-hero-tab]');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.classList.contains('active')) return;
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        if (!heroImg) return;
        heroImg.classList.add('is-switching');
        setTimeout(() => {
          heroImg.src = tab.getAttribute('data-img') || heroImg.src;
          heroImg.alt = tab.getAttribute('data-title') || heroImg.alt;
          if (heroTitle) heroTitle.textContent = tab.getAttribute('data-title') || '';
          if (heroSub) heroSub.textContent = tab.getAttribute('data-sub') || '';
          heroImg.classList.remove('is-switching');
        }, 180);
      });
    });
  });
})();

/* Client-side Inspect / Right-Click / Shortcut Deterrence (All Pages) */
(function () {
  // Disable right-click context menu
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    return false;
  }, false);

  // Disable image dragging
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName === 'IMG') {
      e.preventDefault();
      return false;
    }
  }, false);

  // Disable common copy/cut outside form fields
  ['copy', 'cut'].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        return false;
      }
    }, false);
  });

  // Disable DevTools / Inspect / View Source / Save shortcuts (on both window & document)
  function blockShortcuts(e) {
    var key = (e.key || '').toUpperCase();
    var code = e.code || '';
    var kc = e.keyCode || e.which || 0;
    var ctrl = e.ctrlKey || e.metaKey;

    if (key === 'F12' || code === 'F12' || kc === 123) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return false;
    }
    if (ctrl && e.shiftKey && (
      ['I', 'J', 'C', 'K'].indexOf(key) !== -1 ||
      ['KeyI', 'KeyJ', 'KeyC', 'KeyK'].indexOf(code) !== -1 ||
      [73, 74, 67, 75].indexOf(kc) !== -1
    )) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return false;
    }
    if (ctrl && (
      ['U', 'S', 'P'].indexOf(key) !== -1 ||
      ['KeyU', 'KeyS', 'KeyP'].indexOf(code) !== -1 ||
      [85, 83, 80].indexOf(kc) !== -1
    )) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return false;
    }
    if (e.metaKey && e.altKey && (
      ['I', 'J', 'C', 'U'].indexOf(key) !== -1 ||
      ['KeyI', 'KeyJ', 'KeyC', 'KeyU'].indexOf(code) !== -1
    )) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return false;
    }
  }
  window.addEventListener('keydown', blockShortcuts, true);
  document.addEventListener('keydown', blockShortcuts, true);

  // Clear console periodically when opened
  try {
    console.clear();
  } catch (err) {}
})();

/* DevTools Docked Detection Overlay (all pages) */
(function () {
  var overlayId = 'sunrise-devtools-guard';
  var threshold = 180;

  function showGuard() {
    if (document.getElementById(overlayId)) return;
    var el = document.createElement('div');
    el.id = overlayId;
    el.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:999999',
      'background:linear-gradient(135deg,#07311a 0%,#041f10 100%)',
      'color:#ffffff',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'padding:2rem',
      'text-align:center',
      'font-family:Outfit,Inter,system-ui,sans-serif'
    ].join(';');
    el.innerHTML =
      '<div style="max-width:440px;background:rgba(255,255,255,0.06);border:1px solid rgba(234,179,62,0.35);border-radius:24px;padding:2.25rem 2rem;backdrop-filter:blur(10px);">' +
      '<div style="font-size:2.2rem;margin-bottom:0.75rem;">🔒</div>' +
      '<h2 style="margin:0 0 0.6rem;font-size:1.45rem;color:#ffffff;">Developer Tools Detected</h2>' +
      '<p style="margin:0;font-size:0.88rem;line-height:1.6;color:#cce0d3;">Inspection is restricted on this website. Please close Developer Tools to continue browsing Sunrise Imports &amp; Exports.</p>' +
      '</div>';
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
  }

  function hideGuard() {
    var el = document.getElementById(overlayId);
    if (el) {
      el.remove();
      document.body.style.overflow = '';
    }
  }

  function checkDevTools() {
    // Only check on desktop-sized windows to avoid mobile browser bar false positives
    if (!document.body || window.outerWidth < 768) {
      hideGuard();
      return;
    }
    var widthDiff = window.outerWidth - window.innerWidth;
    var heightDiff = window.outerHeight - window.innerHeight;
    if (widthDiff > threshold || heightDiff > threshold) {
      showGuard();
    } else {
      hideGuard();
    }
  }

  window.addEventListener('resize', checkDevTools);
  document.addEventListener('DOMContentLoaded', function () {
    checkDevTools();
    setInterval(checkDevTools, 800);
  });
})();
