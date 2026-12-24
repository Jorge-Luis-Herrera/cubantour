/* ============================================================
   Cuba Yerdys Tour — main.js
   Navegación accesible, drawer, reveal, formularios, utilidades
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Header: estado scroll + barra de progreso ---------- */
  var header = $('.site-header');
  var progress = $('.page-progress__bar');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      if (y > 24) header.classList.add('site-header--scrolled');
      else header.classList.remove('site-header--scrolled');
    }
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    if (toTop) {
      if (y > 700) toTop.classList.add('to-top--visible');
      else toTop.classList.remove('to-top--visible');
    }
  }
  var toTop = $('.to-top');
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Navegación activa ---------- */
  var currentPage = document.body.getAttribute('data-page');
  if (currentPage) {
    $$('a[data-nav="' + currentPage + '"]').forEach(function (a) {
      a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------- Drawer móvil accesible ---------- */
  var toggle = $('.menu-toggle');
  var drawer = $('.drawer');
  var overlay = $('.drawer__overlay');
  var drawerClose = $('.drawer__close');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('drawer--open');
    if (overlay) overlay.classList.add('drawer__overlay--open');
    document.body.style.overflow = 'hidden';
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    var first = drawer.querySelector('a, button');
    if (first) first.focus();
    document.addEventListener('keydown', drawerKeydown);
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('drawer--open');
    if (overlay) overlay.classList.remove('drawer__overlay--open');
    document.body.style.overflow = '';
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', drawerKeydown);
    if (lastFocus) lastFocus.focus();
  }

  function drawerKeydown(e) {
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (e.key !== 'Tab') return;
    var focusables = $$('a[href], button:not([disabled])', drawer)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      if (drawer.classList.contains('drawer--open')) closeDrawer();
      else openDrawer();
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  $$('.drawer__nav a').forEach(function (a) {
    a.addEventListener('click', closeDrawer);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1200 && drawer.classList && drawer.classList.contains('drawer--open')) closeDrawer();
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('reveal--visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- FAQ ---------- */
  $$('.faq__item').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        $$('details.faq__item').forEach(function (other) {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  /* ---------- Formulario de contacto (multiidioma) ---------- */
  var form = $('#contactForm');
  var setBtnText = function (btn, text) {
    var textNode = null;
    for (var i = 0; i < btn.childNodes.length; i++) {
      if (btn.childNodes[i].nodeType === 3 && btn.childNodes[i].textContent.trim()) {
        textNode = btn.childNodes[i]; break;
      }
    }
    if (textNode) textNode.textContent = text;
    else btn.insertBefore(document.createTextNode(text), btn.firstChild);
  };
  if (form) {
    var success = $('#formSuccess');
    var mailtoBtn = $('#mailtoBtn');

    function t(key) {
      return (window.CYT && window.CYT.t) ? window.CYT.t(key) : key;
    }

    var validators = {
      naam: function (v) { return v.trim().length >= 2 || t('form.err.naam'); },
      email: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || t('form.err.email');
      },
      bericht: function (v) { return v.trim().length >= 10 || t('form.err.bericht'); }
    };

    function validateField(input) {
      var validator = validators[input.name];
      if (!validator) return true;
      var result = validator(input.value);
      var group = input.closest('.form-group');
      var error = group && group.querySelector('.form-error');
      if (result === true) {
        input.removeAttribute('aria-invalid');
        if (group) group.classList.remove('has-error');
        return true;
      }
      input.setAttribute('aria-invalid', 'true');
      if (group) group.classList.add('has-error');
      if (error) error.querySelector('span').textContent = result;
      return false;
    }

    Object.keys(validators).forEach(function (name) {
      var input = form.querySelector('[name="' + name + '"]');
      if (!input) return;
      input.addEventListener('blur', function () { validateField(input); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') validateField(input);
      });
    });

    function collectData() {
      var data = {};
      $$('input, select, textarea', form).forEach(function (el) {
        if (el.name) data[el.name] = el.value.trim();
      });
      return data;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = true;
      Object.keys(validators).forEach(function (name) {
        var input = form.querySelector('[name="' + name + '"]');
        if (input && !validateField(input)) {
          if (allValid) input.focus();
          allValid = false;
        }
      });
      if (!allValid) return;

      var d = collectData();
      var topicMap = {
        'form.sel.1': t('mailto.topicTrip'),
        'form.sel.2': t('mailto.topicExc'),
        'form.sel.3': t('mailto.topicCustom')
      };
      /* el select ya está traducido: buscamos el tema por índice */
      var interesseEl = form.querySelector('[name="interesse"]');
      var topicKeys = ['mailto.topicTrip', 'mailto.topicExc', 'mailto.topicCustom', 'mailto.topicOther'];
      var topicIdx = interesseEl ? interesseEl.selectedIndex : 0;
      var topic = topicKeys[topicIdx] ? t(topicKeys[topicIdx]) : t('mailto.topicOther');

      var subject = (t('mailto.subject') || '').replace('{topic}', topic);
      var bodyLines = [
        t('mailto.name') + ': ' + d.naam,
        t('mailto.email') + ': ' + d.email,
        d.telefoon ? t('mailto.phone') + ': ' + d.telefoon : null,
        d.gezelschap ? t('mailto.party') + ': ' + d.gezelschap : null,
        d.land ? t('mailto.country') + ': ' + d.land : null,
        t('mailto.interest') + ': ' + (d.interesse || '-'),
        '',
        t('mailto.message'),
        d.bericht || ''
      ].filter(Boolean);
      var mailto = 'mailto:info@solutionsforcarbon.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\n'));

      if (mailtoBtn) mailtoBtn.href = mailto;
      if (success) {
        success.style.display = 'block';
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        setBtnText(submitBtn, t('form.submitDone'));
      }
    });

    /* Los inputs de interés pre-rellenan el mensaje (según idioma actual) */
    var interesse = form.querySelector('[name="interesse"]');
    var bericht = form.querySelector('[name="bericht"]');
    if (interesse && bericht) {
      var MSG_KEYS = { 1: 'msg.trip', 2: 'msg.exc', 3: 'msg.custom' };
      interesse.addEventListener('change', function () {
        if (!bericht.value.trim() || bericht.dataset.prefilled === '1') {
          var key = MSG_KEYS[interesse.selectedIndex];
          if (key) {
            bericht.value = t(key);
            bericht.dataset.prefilled = '1';
          }
        }
      });
      bericht.addEventListener('input', function () {
        bericht.dataset.prefilled = '';
      });
    }

    /* Si cambia el idioma, re-traduce el mensaje pre-rellenado */
    document.addEventListener('cyt:langchange', function (e) {
      if (interesse && bericht && bericht.dataset.prefilled === '1') {
        var key = MSG_KEYS[interesse.selectedIndex];
        if (key) bericht.value = t(key);
      }
      /* restaura el botón de envío si aún no se ha usado */
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn && !submitBtn.disabled) setBtnText(submitBtn, t('form.submit'));
    });
  }

  /* ---------- Año dinámico ---------- */
  $$('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
