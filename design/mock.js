// Mock-only behaviour: switching between "pages" and the light/dark switch.
// On the real site each page is its own URL; here they are views in one file
// so the whole blog fits behind a single link.
(function () {
  var views = [].slice.call(document.querySelectorAll('[data-view]'));

  // Which header link is "current" for each view.
  var SECTION = { notes: 'notes', os: 'notes', lecture: 'notes', projects: 'projects', blog: 'blog', post: 'blog' };

  function show() {
    var name = location.hash.slice(1);
    var known = views.some(function (v) { return v.dataset.view === name; });
    if (!known) name = 'home';

    views.forEach(function (v) { v.hidden = v.dataset.view !== name; });

    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === SECTION[name]) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', show);
  show();

  // Light/dark switch. Starts from the device setting; a tap overrides it and
  // the choice is remembered on this device.
  var root = document.documentElement;
  var button = document.getElementById('theme-switch');
  var KEY = 'gck-theme';

  function current() {
    var forced = root.getAttribute('data-theme');
    if (forced) return forced;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // The button names the theme you would switch to.
  function label() {
    button.textContent = current() === 'dark' ? 'Light' : 'Dark';
  }

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}

  button.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
    label();
  });

  label();
})();
