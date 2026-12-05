(function () {
  'use strict';

  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };
  var clamp = function (value, min, max) { return Math.min(max, Math.max(min, value)); };
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var scriptElement = document.currentScript;
  var siteBase = '';
  if (scriptElement && scriptElement.src) {
    siteBase = scriptElement.src.replace(/assets\/js\/script\.js(?:\?.*)?$/, '');
  }

  var SOCIAL_ICONS = {
    github: 'M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z',
    linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z',
    facebook: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z',
    tiktok: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z',
    instagram: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.41-10.4a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z',
    x: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.29L17.61 20.65z',
    orcid: 'M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z',
    telegram: 'M23.91 3.79 20.3 20.84c-.25 1.21-.98 1.5-1.98.94l-5.47-4.03-2.64 2.54c-.29.29-.53.53-1.08.53l.39-5.56L19.8 6.3c.44-.39-.09-.61-.68-.22L6.44 13.92.99 12.22c-1.18-.37-1.2-1.18.25-1.75L22.4 2.16c.98-.36 1.84.22 1.51 1.63z',
    youtube: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z'
  };

  function reducedMotion() {
    return motionQuery.matches || document.documentElement.classList.contains('reduced-motion');
  }

  function focusables(scope) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', scope)
      .filter(function (element) { return element.offsetWidth > 0 || element.offsetHeight > 0 || element === document.activeElement; });
  }

  function onMediaChange(query, callback) {
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', callback);
    } else if (typeof query.addListener === 'function') {
      query.addListener(callback);
    }
  }

  var scrollTasks = [];
  var scrollFrame = null;

  function runScrollTasks() {
    scrollFrame = null;
    var x = window.scrollX;
    var y = window.scrollY;
    scrollTasks.forEach(function (task) { task(x, y); });
  }

  function requestScrollUpdate() {
    if (scrollFrame !== null) return;
    scrollFrame = window.requestAnimationFrame(runScrollTasks);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });

  function initScrollProgress() {
    var bar = document.getElementById('scrollProgress');
    if (!bar) return;
    scrollTasks.push(function (x, y) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? clamp(y / max, 0, 1) : 0;
      bar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    });
  }

  function initNavigation() {
    var nav = document.getElementById('siteNav');
    if (nav) {
      scrollTasks.push(function (x, y) {
        nav.classList.toggle('is-scrolled', y > 8);
      });
      nav.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    var links = $$('.nav-link').filter(function (link) {
      return link.hash && document.getElementById(link.hash.slice(1));
    });
    if (!links.length) return;

    var sections = links.map(function (link) {
      return { id: link.hash.slice(1), link: link, element: document.getElementById(link.hash.slice(1)) };
    });

    function setActive(id) {
      sections.forEach(function (item) {
        var active = item.id === id;
        item.link.classList.toggle('is-active', active);
        if (active) {
          item.link.setAttribute('aria-current', 'location');
        } else {
          item.link.removeAttribute('aria-current');
        }
      });
    }

    scrollTasks.push(function (x, y) {
      var current = '';
      var anchor = window.innerHeight * 0.38;
      sections.forEach(function (item) {
        if (item.element.getBoundingClientRect().top <= anchor) current = item.id;
      });
      setActive(current);
    });
  }

  function initMobileMenu() {
    var menu = document.getElementById('mobileMenu');
    var toggle = document.getElementById('menuToggle');
    var close = document.getElementById('menuClose');
    if (!menu || !toggle) return;

    var isOpen = false;
    var lastFocused = null;

    function handleKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;
      var items = focusables(menu);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function openMenu() {
      if (isOpen) return;
      isOpen = true;
      lastFocused = document.activeElement;
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.classList.add('menu-open');
      document.addEventListener('keydown', handleKeydown);
      window.requestAnimationFrame(function () {
        if (close) close.focus();
      });
    }

    function closeMenu() {
      if (!isOpen) return;
      isOpen = false;
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', handleKeydown);
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      } else {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () {
      if (isOpen) closeMenu();
      else openMenu();
    });
    if (close) close.addEventListener('click', closeMenu);
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });
    onMediaChange(window.matchMedia('(min-width: 941px)'), function (event) {
      if (event.matches) closeMenu();
    });
  }

  function initReveal() {
    var elements = $$('[data-reveal]');
    if (!elements.length) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      elements.forEach(function (element) { element.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    elements.forEach(function (element) { observer.observe(element); });
  }

  function initParallax() {
    var elements = $$('[data-parallax]');
    if (!elements.length) return;
    var items = elements.map(function (element) {
      return {
        element: element,
        speed: parseFloat(element.getAttribute('data-speed')) || 0,
        top: 0,
        height: 0
      };
    });

    function measure() {
      items.forEach(function (item) {
        item.element.style.transform = '';
        var rect = item.element.getBoundingClientRect();
        item.top = rect.top + window.scrollY;
        item.height = rect.height;
      });
    }

    function apply(x, y) {
      if (window.innerWidth <= 940 || reducedMotion()) {
        items.forEach(function (item) { item.element.style.transform = ''; });
        return;
      }
      var viewportCenter = y + window.innerHeight / 2;
      items.forEach(function (item) {
        var center = item.top + item.height / 2;
        var offset = center - viewportCenter;
        if (item.top + item.height < y - 240 || item.top > y + window.innerHeight + 240) return;
        item.element.style.transform = 'translate3d(0, ' + (offset * item.speed).toFixed(2) + 'px, 0)';
      });
    }

    measure();
    scrollTasks.push(apply);
    window.addEventListener('load', measure, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(function () {});
    }
    if ('ResizeObserver' in window) {
      var resizeObserver = new ResizeObserver(function () { measure(); requestScrollUpdate(); });
      resizeObserver.observe(document.body);
    }
    window.addEventListener('resize', function () {
      window.requestAnimationFrame(measure);
    });
  }

  function socialIcon(profile) {
    var pathData = SOCIAL_ICONS[profile.id];
    if (!pathData) return null;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    svg.appendChild(path);
    return svg;
  }

  function renderSocialLinks(profiles) {
    var containers = $$('[data-social-links]');
    if (!containers.length) return;
    var entries = profiles.filter(function (profile) {
      return profile && SOCIAL_ICONS[profile.id];
    });

    containers.forEach(function (container) {
      var listMode = container.getAttribute('data-social-layout') === 'list';
      container.textContent = '';
      if (!entries.length) {
        container.hidden = true;
        return;
      }
      container.hidden = false;

      entries.forEach(function (profile) {
        var active = Boolean(profile.url) && profile.verified !== false;
        var element = document.createElement(active ? 'a' : 'span');
        element.className = listMode ? 'channel-row' : 'social-icon';
        if (active) {
          element.href = profile.url;
          element.target = '_blank';
          element.rel = 'noopener noreferrer';
          element.setAttribute('aria-label', profile.label + ' (opens in a new tab)');
          element.setAttribute('title', profile.label);
        } else {
          element.classList.add('is-disabled');
          element.setAttribute('role', 'img');
          element.setAttribute('aria-disabled', 'true');
          element.setAttribute('aria-label', profile.label + ' profile link coming soon');
          element.setAttribute('title', profile.label + ': coming soon');
        }
        element.setAttribute('data-platform', profile.id);
        var icon = socialIcon(profile);
        if (icon) element.appendChild(icon);

        if (listMode) {
          var label = document.createElement('span');
          label.className = 'channel-label';
          label.textContent = profile.label;
          var meta = document.createElement('span');
          meta.className = 'channel-meta';
          meta.textContent = active ? 'OPEN PROFILE \u2197' : 'COMING SOON';
          element.appendChild(label);
          element.appendChild(meta);
          var item = document.createElement('li');
          item.appendChild(element);
          container.appendChild(item);
        } else {
          container.appendChild(element);
        }
      });
    });
  }

  function initSocialLinks() {
    var containers = $$('[data-social-links]');
    if (!containers.length) return;
    var fallback = [
      { id: 'telegram', label: 'Telegram', url: 'https://t.me/enochsergio', verified: true },
      { id: 'x', label: 'X', url: 'https://x.com/henokakriso', verified: true },
      { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@henokakriso', verified: true },
      { id: 'github', label: 'GitHub', url: 'https://github.com/henokakriso', verified: true },
      { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/henokakriso/', verified: true },
      { id: 'orcid', label: 'ORCID', url: 'https://orcid.org/0009-0001-4308-8140', verified: true }
    ];

    fetch(siteBase + 'data/social-links.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Social links unavailable');
        return response.json();
      })
      .then(function (data) {
        var profiles = data && Array.isArray(data.profiles) ? data.profiles : fallback;
        renderSocialLinks(profiles);
      })
      .catch(function () {
        renderSocialLinks(fallback);
      });
  }

  function initJournal() {
    var index = document.querySelector('[data-journal-index]');
    if (!index) return;
    var empty = document.getElementById('journalEmpty');
    var published = document.getElementById('journalPublished');
    var count = document.getElementById('journalCount');
    var filters = $$('.jp-filter');
    var activeFilter = 'all';
    var entries = [];

    function categorySlug(value) {
      var text = String(value || '').toLowerCase();
      if (text.indexOf('embedded') !== -1) return 'embedded';
      if (text.indexOf('ai') !== -1 || text.indexOf('artificial') !== -1) return 'ai';
      if (text.indexOf('security') !== -1 || text.indexOf('cyber') !== -1) return 'security';
      if (text.indexOf('ethiopia') !== -1) return 'ethiopia';
      return 'engineering';
    }

    function update() {
      var plannedVisible = 0;
      var publishedVisible = 0;
      $$('.journal-planned-list li').forEach(function (item) {
        var match = activeFilter === 'all' || item.getAttribute('data-category') === activeFilter;
        item.hidden = !match;
        if (match) plannedVisible += 1;
      });
      $$('.jp-card', published || index).forEach(function (card) {
        var match = activeFilter === 'all' || card.getAttribute('data-category') === activeFilter;
        card.hidden = !match;
        if (match) publishedVisible += 1;
      });
      if (published) published.hidden = publishedVisible === 0;
      if (empty) empty.hidden = publishedVisible !== 0;
      if (count) {
        count.textContent = publishedVisible + ' PUBLISHED / ' + plannedVisible + ' PLANNED';
      }
    }

    function render() {
      if (!published) return;
      published.textContent = '';
      entries.forEach(function (entry) {
        var article = document.createElement('article');
        article.className = 'jp-card';
        article.setAttribute('data-category', categorySlug(entry.category));
        var meta = document.createElement('div');
        meta.className = 'jp-card-meta';
        var category = document.createElement('span');
        category.textContent = entry.category || 'FIELD NOTE';
        var date = document.createElement('span');
        date.textContent = entry.date || 'PLANNED';
        meta.appendChild(category);
        meta.appendChild(date);
        var heading = document.createElement('h3');
        var link = document.createElement('a');
        link.href = entry.url || '#';
        link.textContent = entry.title || 'Untitled entry';
        heading.appendChild(link);
        var excerpt = document.createElement('p');
        excerpt.textContent = entry.excerpt || '';
        article.appendChild(meta);
        article.appendChild(heading);
        if (entry.excerpt) article.appendChild(excerpt);
        published.appendChild(article);
      });
      update();
    }

    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        activeFilter = button.getAttribute('data-filter') || 'all';
        filters.forEach(function (item) {
          item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
        });
        update();
      });
    });

    fetch('../data/journal.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Journal data unavailable');
        return response.json();
      })
      .then(function (data) {
        entries = data && Array.isArray(data.published) ? data.published : [];
        render();
      })
      .catch(function () {
        entries = [];
        render();
      });
  }

  function initMotionPreference() {
    onMediaChange(motionQuery, function (event) {
      document.documentElement.classList.toggle('reduced-motion', event.matches);
      if (event.matches) {
        $$('[data-reveal]').forEach(function (element) { element.classList.add('is-visible'); });
      }
      requestScrollUpdate();
    });
  }

  function init() {
    initScrollProgress();
    initNavigation();
    initMobileMenu();
    initReveal();
    initParallax();
    initSocialLinks();
    initJournal();
    initMotionPreference();
    runScrollTasks();
    window.addEventListener('load', requestScrollUpdate, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
