// ─── IMAGE / VIDEO PROTECTION ─────────────────────────────────
(function () {
  document.addEventListener('contextmenu', function (e) {
    if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (e.target.tagName === 'IMG') e.preventDefault();
  });
})();

// ─── NAV: scroll solidify + hamburger ────────────────────────
(function () {
  var nav = document.getElementById('mainNav');
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobileNav');

  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        // Only remove on homepage (not inner pages that start scrolled)
        if (!nav.dataset.alwaysScrolled) {
          nav.classList.remove('scrolled');
        }
      }
    });
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
})();

// ─── HOMEPAGE MODAL ───────────────────────────────────────────
(function () {
  var overlay = document.getElementById('featuredModal');
  if (!overlay) return;

  var COOKIE_KEY = 'a2g_modal_seen';
  var COOKIE_DAYS = 30;

  function getCookie(name) {
    var match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? match[1] : null;
  }
  function setCookie(name, value, days) {
    var expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + value + '; expires=' + expires + '; path=/';
  }

  function openModal() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setCookie(COOKIE_KEY, '1', COOKIE_DAYS);
  }

  // Show after 1.5s on every visit (temporary — client preview)
  setTimeout(openModal, 1500);

  // Close handlers
  var closeX = document.getElementById('modalCloseX');
  var closeBtn = document.getElementById('modalCloseBtnSecondary');
  if (closeX) closeX.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Click outside modal card
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });

  // Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();

// ─── PORTFOLIO FILTERS ────────────────────────────────────────
(function () {
  var pills = document.querySelectorAll('.filter-pill');
  var cards = document.querySelectorAll('.portfolio-card');
  if (!pills.length) return;

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      // Update active pill
      pills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');

      var filter = pill.dataset.filter;

      cards.forEach(function (card) {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

// ─── PORTFOLIO POPUP ──────────────────────────────────────────
(function () {
  var popup = document.getElementById('d11Popup');
  var closeBtn = document.getElementById('popupClose');
  if (!popup) return;

  // Close button
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      popup.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && popup.classList.contains('open')) {
      popup.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Deep link: if URL contains #d11, open on load
  if (window.location.hash === '#d11') {
    popup.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // Tab switching
  var tabs = document.querySelectorAll('.popup-tab');
  var sections = document.querySelectorAll('.popup-section');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      sections.forEach(function (s) { s.classList.remove('active'); });
      tab.classList.add('active');
      var target = document.getElementById('tab-' + tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
})();

// ─── INTEREST PILLS (contact form) ───────────────────────────
(function () {
  var pills = document.querySelectorAll('.interest-pill');
  if (!pills.length) return;

  pills.forEach(function (pill) {
    var cb = pill.querySelector('input[type="checkbox"]');
    pill.addEventListener('click', function () {
      pill.classList.toggle('selected');
      if (cb) cb.checked = pill.classList.contains('selected');
    });
    // Prevent double-fire from label default behaviour
    if (cb) {
      cb.addEventListener('click', function (e) { e.preventDefault(); });
    }
  });
})();

// ─── TEAM FLIP CARDS (story page) ────────────────────────────
(function () {
  var cards = document.querySelectorAll('.js-flip-card');
  if (!cards.length) return;

  var prefersHover = window.matchMedia('(hover: hover)').matches;

  function syncAria(card, flipped) {
    var front = card.querySelector('.flip-front');
    var back = card.querySelector('.flip-back');
    if (front) front.setAttribute('aria-hidden', flipped ? 'true' : 'false');
    if (back) back.setAttribute('aria-hidden', flipped ? 'false' : 'true');
  }

  cards.forEach(function (card) {
    syncAria(card, false);

    if (!prefersHover) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        var next = !card.classList.contains('is-flipped');
        card.classList.toggle('is-flipped', next);
        syncAria(card, next);
        if (next) card.classList.add('hint-dismissed');
      });
    }

    card.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      var next = !card.classList.contains('is-flipped');
      card.classList.toggle('is-flipped', next);
      syncAria(card, next);
      if (next) card.classList.add('hint-dismissed');
    });
  });
})();

// ─── INTERACTIVE TIMELINE (story page) ───────────────────────
(function () {
  var nodes = document.querySelectorAll('.tl-node');
  var panels = document.querySelectorAll('.tl-panel');
  if (!nodes.length) return;

  function activateNode(node) {
    nodes.forEach(function (n) { n.classList.remove('active'); });
    panels.forEach(function (p) { p.classList.remove('active'); });
    node.classList.add('active');
    var targetId = node.dataset.panel;
    var panel = document.getElementById(targetId);
    if (panel) panel.classList.add('active');
  }

  nodes.forEach(function (node) {
    node.addEventListener('click', function () { activateNode(node); });
    node.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activateNode(node); }
    });
    node.setAttribute('role', 'button');
    node.setAttribute('tabindex', '0');
  });
})();

// ─── SCROLL REVEAL (subtle fade-in) ──────────────────────────
(function () {
  if (!('IntersectionObserver' in window)) return;

  var style = document.createElement('style');
  style.textContent = '.reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.6s ease, transform 0.6s ease; } .reveal.visible { opacity: 1; transform: none; }';
  document.head.appendChild(style);

  var targets = document.querySelectorAll('.news-card, .founder-card, .solution-card, .step-item, .stat-item, .founder-profile, .tl-content, .flip-card');
  targets.forEach(function (el) { el.classList.add('reveal'); });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(function (el) { observer.observe(el); });
})();
