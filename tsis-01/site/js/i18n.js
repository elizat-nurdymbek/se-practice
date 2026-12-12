/* Loads lang/*.json, replaces data-i18n texts, keeps the language choice in the URL and localStorage. */
(function () {
  'use strict';

  var STORAGE_KEY = 'elizat-site-lang';
  var DEFAULT_LANG = 'en';
  var LANGS = ['kk', 'ru', 'en'];

  var data = null;
  var current = DEFAULT_LANG;
  var resolveReady = null;
  var ready = new Promise(function (resolve) { resolveReady = resolve; });

  function normalize(lang) {
    lang = (lang || '').toLowerCase();
    return LANGS.indexOf(lang) !== -1 ? lang : null;
  }

  function detectLang() {
    try {
      var fromUrl = normalize(new URLSearchParams(window.location.search).get('lang'));
      if (fromUrl) return fromUrl;
    } catch (e) { /* ignore malformed URL */ }
    try {
      var stored = normalize(window.localStorage.getItem(STORAGE_KEY));
      if (stored) return stored;
    } catch (e) { /* storage can be blocked */ }
    return DEFAULT_LANG;
  }

  function lookup(path) {
    if (!data) return null;
    var value = data;
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i++) {
      if (value == null || typeof value !== 'object') return null;
      value = value[parts[i]];
    }
    return typeof value === 'string' ? value : null;
  }

  function apply() {
    if (!data) return;
    var nodes = document.querySelectorAll('[data-i18n], [data-i18n-placeholder], [data-i18n-aria], [data-i18n-alt]');
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var attrs = ['data-i18n', 'data-i18n-placeholder', 'data-i18n-aria', 'data-i18n-alt'];
      for (var a = 0; a < attrs.length; a++) {
        var key = node.getAttribute(attrs[a]);
        if (!key) continue;
        var value = lookup(key);
        if (value === null) continue;
        if (attrs[a] === 'data-i18n') {
          node.textContent = value;
        } else {
          var target = attrs[a] === 'data-i18n-aria' ? 'aria-label'
           : attrs[a] === 'data-i18n-alt' ? 'alt'
           : 'placeholder';
           node.setAttribute(target, value);
        }
      }
    }

    document.documentElement.setAttribute('lang', current);

    var page = document.body.getAttribute('data-page') || '';
    var pageData = data[page];
    if (pageData) {
      if (pageData.title) document.title = pageData.title;
      if (pageData.metaDesc) {
        var meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', pageData.metaDesc);
      }
    }

    var buttons = document.querySelectorAll('.lang-switch [data-lang]');
    for (var b = 0; b < buttons.length; b++) {
      var active = buttons[b].getAttribute('data-lang') === current;
      buttons[b].classList.toggle('is-active', active);
      buttons[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    document.dispatchEvent(new CustomEvent('i18n:applied', { detail: { lang: current } }));
    resolveReady(current);
  }

    function updateLinks() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var base = link.getAttribute('data-base-href');
      if (base === null) {
        base = link.getAttribute('href');
        /* only internal pages: no scheme, no protocol-relative URL, ends with .html */
        if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(base)) continue;
        if (!/\.html([?#]|$)/i.test(base)) continue;
        link.setAttribute('data-base-href', base);
      }

      var hash = '';
      var rest = base;
      var hashIndex = rest.indexOf('#');
      if (hashIndex !== -1) {
        hash = rest.slice(hashIndex);
        rest = rest.slice(0, hashIndex);
      }

      var query = '';
      var queryIndex = rest.indexOf('?');
      if (queryIndex !== -1) {
        query = rest.slice(queryIndex + 1);
        rest = rest.slice(0, queryIndex);
      }

      var params = new URLSearchParams(query);
      params.set('lang', current); /* current is always from the whitelist */
      link.setAttribute('href', rest + '?' + params.toString() + hash);
    }
  }

  function load(lang) {
    current = lang;
    updateLinks();
    fetch('lang/' + lang + '.json')
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (json) {
        data = json;
        apply();
      })
      .catch(function () {
        var note = document.getElementById('i18n-error');
        if (note) note.hidden = false;
      });
  }

  function setLang(lang) {
    lang = normalize(lang);
    if (!lang) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* storage can be blocked */ }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url);
    } catch (e) { /* keep the old URL */ }
    load(lang);
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-lang]');
    if (button) setLang(button.getAttribute('data-lang'));
  });

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.siteI18n = {
    get lang() { return current; },
    ready: ready,
    t: function (path) {
      var value = lookup(path);
      return value === null ? path : value;
    }
  };

  load(detectLang());
})();
