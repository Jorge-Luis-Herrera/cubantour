/* ============================================================
   Cuba Yerdys Tour — i18n.js
   Motor de internacionalización (nl · es · en · it)
   - Diccionarios: js/lang/<code>.js  → window.CYT_I18N
   - Atributos en el HTML:
       data-i18n="clave"                → textContent
       data-i18n-html="clave"           → innerHTML (marcado simple)
       data-i18n-attr="alt:clave;placeholder:clave;…"
   - Persistencia: ?lang= + localStorage (clave 'cyt-lang')
   - API JS: window.CYT.t('clave'), window.CYT.lang()
   ============================================================ */
(function () {
  'use strict';

  var SUPPORTED = ['nl', 'es', 'en', 'it'];
  var STORE_KEY = 'cyt-lang';
  var LOCALE = { nl: 'nl_NL', es: 'es_ES', en: 'en_GB', it: 'it_IT' };

  var CYT = window.CYT = window.CYT || {};
  var dict = window.CYT_I18N = window.CYT_I18N || {};

  function isSupported(code) {
    return SUPPORTED.indexOf(code) > -1;
  }

  function detect() {
    var q = null;
    try { q = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    if (isSupported(q)) return q;
    try {
      var s = window.localStorage.getItem(STORE_KEY);
      if (isSupported(s)) return s;
    } catch (e) {}
    var nav = (navigator.language || 'nl').slice(0, 2).toLowerCase();
    return isSupported(nav) ? nav : 'nl';
  }

  function lookup(lang, key) {
    var table = dict[lang];
    if (table && Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    var nl = dict.nl;                                   /* fallback holandés */
    if (nl && Object.prototype.hasOwnProperty.call(nl, key)) return nl[key];
    return null;
  }

  CYT.lang = function () { return document.documentElement.getAttribute('lang') || 'nl'; };
  CYT.t = function (key, lang) { return lookup(lang || CYT.lang(), key) || key; };

  /* ---------- Aplicación al DOM ---------- */
  function applyText(el, val) {
    if (val == null) return;
    if (el.children.length) {
      /* contiene elementos (iconos svg): conserva nodos no textuales */
      var nodes = Array.prototype.slice.call(el.childNodes);
      var textNodes = nodes.filter(function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (textNodes.length) textNodes[0].textContent = val;
      else el.insertBefore(document.createTextNode(val), el.firstChild);
    } else {
      el.textContent = val;
    }
  }

  function apply(lang) {
    var l = isSupported(lang) ? lang : 'nl';
    document.documentElement.setAttribute('lang', l);

    var page = document.body.getAttribute('data-page') || 'home';
    var tTitle = lookup(l, page + '.meta.title');
    if (tTitle) document.title = tTitle;
    var tDesc = lookup(l, page + '.meta.desc');
    if (tDesc) {
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute('content', tDesc);
    }
    var og = document.querySelector('meta[property="og:locale"]');
    if (og) og.setAttribute('content', LOCALE[l] || 'nl_NL');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = lookup(l, el.getAttribute('data-i18n'));
      if (v != null) applyText(el, v);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = lookup(l, el.getAttribute('data-i18n-html'));
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var bits = pair.split(':');
        if (bits.length !== 2) return;
        var v = lookup(l, bits[1].trim());
        if (v != null) el.setAttribute(bits[0].trim(), v);
      });
    });

    /* botón del selector + opciones activas */
    document.querySelectorAll('[data-lang-label]').forEach(function (el) {
      el.textContent = l.toUpperCase();
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      var on = b.getAttribute('data-set-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    try { window.localStorage.setItem(STORE_KEY, l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('cyt:langchange', { detail: { lang: l } }));
  }

  function setLang(l, pushUrl) {
    apply(l);
    if (pushUrl !== false) {
      try {
        var u = new URL(window.location.href);
        u.searchParams.set('lang', l);
        window.history.replaceState({}, '', u.toString());
      } catch (e) {}
    }
  }
  CYT.setLang = setLang;

  /* ---------- Selector del header (desplegable) ---------- */
  function initSwitcher() {
    document.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
      var wrap = btn.closest('.lang-switch');
      var menu = wrap ? wrap.querySelector('.lang-switch__menu') : null;
      if (!menu) return;
      btn.setAttribute('aria-expanded', 'false');

      function close() {
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        document.removeEventListener('click', outside, true);
        document.removeEventListener('keydown', keydown, true);
      }
      function outside(e) {
        if (wrap && !wrap.contains(e.target)) close();
      }
      function keydown(e) {
        if (e.key === 'Escape') { close(); btn.focus(); }
      }
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (menu.hidden) {
          menu.hidden = false;
          btn.setAttribute('aria-expanded', 'true');
          document.addEventListener('click', outside, true);
          document.addEventListener('keydown', keydown, true);
          var first = menu.querySelector('[data-set-lang]');
          if (first) first.focus();
        } else close();
      });
    });
  }

  /* ---------- Enlaces / botones de idioma ---------- */
  function bindLangButtons() {
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        setLang(b.getAttribute('data-set-lang'));
      });
    });
  }

  function boot() {
    var initial = detect();
    apply(initial);
    /* sincroniza ?lang= con la URL tras restaurar desde localStorage */
    try {
      var u = new URL(window.location.href);
      if (!u.searchParams.get('lang') && initial !== 'nl') {
        u.searchParams.set('lang', initial);
        window.history.replaceState({}, '', u.toString());
      }
    } catch (e) {}
    initSwitcher();
    bindLangButtons();
  }

  if (document.body) boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
