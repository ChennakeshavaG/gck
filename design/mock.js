// Mock-only behaviour: switching between "pages" and the light/dark switch.
// On the real site each page is its own URL; here they are views in one file
// so the whole blog fits behind a single link.
(function () {
  var views = [].slice.call(document.querySelectorAll('[data-view]'));

  // Which header link is "current" for each view.
  var SECTION = { notes: 'notes', sem1: 'notes', os: 'notes', algo: 'notes', lecture: 'notes', webinar: 'notes', projects: 'projects', blog: 'blog', post: 'blog' };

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

  // ── Colour tuning ──
  // Each token can be changed per mode. Changes are written into one <style>
  // element that redefines the tokens, so every page of the mock updates.
  var TOKENS = [
    ['bg', 'Page'],
    ['surface', 'Code background'],
    ['fg', 'Text'],
    ['muted', 'Muted text'],
    ['line', 'Lines'],
    ['accent', 'Links'],
    ['mark', 'Marker']
  ];
  var TUNE_KEY = 'gck-tune';
  var dock = document.getElementById('tune');
  var grid = document.getElementById('tune-grid');
  var out = document.getElementById('tune-out');
  var tuneStyle = document.createElement('style');
  // Added last in the page, so its values win over the stylesheet's.
  document.body.appendChild(tuneStyle);

  // Read the approved value of every token in a given mode.
  function defaultsFor(mode) {
    var was = root.getAttribute('data-theme');
    var held = tuneStyle.textContent;
    tuneStyle.textContent = '';
    root.setAttribute('data-theme', mode);
    var cs = getComputedStyle(root);
    var set = {};
    TOKENS.forEach(function (t) { set[t[0]] = cs.getPropertyValue('--' + t[0]).trim(); });
    if (was) root.setAttribute('data-theme', was); else root.removeAttribute('data-theme');
    tuneStyle.textContent = held;
    return set;
  }

  var DEFAULTS = { light: defaultsFor('light'), dark: defaultsFor('dark') };
  var tuned = { light: {}, dark: {} };
  try {
    var kept = JSON.parse(localStorage.getItem(TUNE_KEY));
    if (kept && kept.light && kept.dark) tuned = kept;
  } catch (e) {}

  function value(mode, name) {
    return tuned[mode][name] || DEFAULTS[mode][name];
  }

  function block(mode) {
    return TOKENS.map(function (t) { return '--' + t[0] + ': ' + value(mode, t[0]) + ';'; }).join(' ');
  }

  // Standard accessibility contrast between two colours. 4.5 is the minimum for body text.
  function luminance(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }).reduce(function (sum, v, i) { return sum + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  function contrast(a, b) {
    var la = luminance(a), lb = luminance(b);
    return ((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)).toFixed(1);
  }

  function summary() {
    return ['light', 'dark'].map(function (mode) {
      return mode.toUpperCase() + '\n' + TOKENS.map(function (t) {
        var v = value(mode, t[0]);
        var changed = v.toLowerCase() !== DEFAULTS[mode][t[0]].toLowerCase();
        return ('--' + t[0] + ':').padEnd(12) + v + (changed ? '   (was ' + DEFAULTS[mode][t[0]] + ')' : '');
      }).join('\n');
    }).join('\n\n');
  }

  function applyTune() {
    tuneStyle.textContent =
      ':root { ' + block('light') + ' }\n' +
      "@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) { " + block('dark') + ' } }\n' +
      ":root[data-theme='dark'] { " + block('dark') + ' }';
    try { localStorage.setItem(TUNE_KEY, JSON.stringify(tuned)); } catch (e) {}
    out.textContent = summary();
  }

  function renderTune() {
    var mode = current();
    document.getElementById('tune-mode').textContent = 'Tuning ' + mode + ' mode';
    document.getElementById('tune-flip').textContent = 'Switch to ' + (mode === 'dark' ? 'light' : 'dark');
    grid.textContent = '';
    TOKENS.forEach(function (t) {
      var row = document.createElement('label');
      var input = document.createElement('input');
      input.type = 'color';
      input.id = 'tune-' + t[0];
      input.value = value(mode, t[0]);
      var name = document.createElement('span');
      name.className = 'label';
      name.textContent = t[1];
      var hex = document.createElement('output');
      hex.textContent = input.value;
      input.addEventListener('input', function () {
        tuned[mode][t[0]] = input.value;
        hex.textContent = input.value;
        applyTune();
        readout();
      });
      row.appendChild(input);
      row.appendChild(name);
      row.appendChild(hex);
      grid.appendChild(row);
    });
    readout();
  }

  function readout() {
    var mode = current();
    var bg = value(mode, 'bg');
    document.getElementById('tune-read').textContent =
      'Contrast on page: text ' + contrast(value(mode, 'fg'), bg) +
      ', muted ' + contrast(value(mode, 'muted'), bg) +
      ', links ' + contrast(value(mode, 'accent'), bg) +
      '. Minimum for reading is 4.5.';
  }

  // Keep the page's last lines reachable above the dock.
  function reserve() {
    document.body.style.paddingBottom = dock.hidden ? '' : dock.offsetHeight + 'px';
  }

  document.getElementById('tune-open').addEventListener('click', function () {
    dock.hidden = false;
    renderTune();
    reserve();
  });
  document.getElementById('tune-close').addEventListener('click', function () {
    dock.hidden = true;
    reserve();
  });
  document.getElementById('tune-flip').addEventListener('click', function () {
    button.click();
    renderTune();
    reserve();
  });
  button.addEventListener('click', function () {
    if (!dock.hidden) renderTune();
  });
  document.getElementById('tune-reset').addEventListener('click', function () {
    tuned[current()] = {};
    applyTune();
    renderTune();
  });
  document.getElementById('tune-copy').addEventListener('click', function () {
    var btn = this;
    function done(text) {
      btn.textContent = text;
      setTimeout(function () { btn.textContent = 'Copy both palettes'; }, 1500);
    }
    function fallback() {
      out.hidden = false;
      reserve();
      var range = document.createRange();
      range.selectNodeContents(out);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      done('Selected: copy it');
    }
    try {
      navigator.clipboard.writeText(out.textContent).then(function () { done('Copied'); }, fallback);
    } catch (e) { fallback(); }
  });

  applyTune();
})();
