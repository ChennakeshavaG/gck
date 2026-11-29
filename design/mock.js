// Mock-only behaviour: switching between "pages" and the light/dark switch.
// On the real site each page is its own URL; here they are views in one file
// so the whole blog fits behind a single link.
(function () {
  var views = [].slice.call(document.querySelectorAll('[data-view]'));

  // Which header link is "current" for each view.
  var SECTION = { notes: 'notes', sem1: 'notes', os: 'notes', algo: 'notes', lecture: 'notes', webinar: 'notes', projects: 'projects', lab: 'projects', lesson: 'projects', blog: 'blog', post: 'blog' };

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

  // Cross-fade between views where the browser supports it, as the real site will between pages.
  function go() {
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) {
      // A fade that is cut short by the next tap is not an error.
      var fade = document.startViewTransition(show);
      fade.ready.catch(function () {});
      fade.finished.catch(function () {});
    } else {
      show();
    }
  }

  window.addEventListener('hashchange', go);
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
    ['mark', 'Marker'],
    ['code-keyword', 'Code: keyword'],
    ['code-string', 'Code: string'],
    ['code-number', 'Code: number'],
    ['code-function', 'Code: function'],
    ['code-comment', 'Code: comment']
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

// ── Copy buttons on code blocks ──
(function () {
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var pre = button.closest('.code').querySelector('pre');
      function done(text) {
        button.textContent = text;
        setTimeout(function () { button.textContent = 'Copy'; }, 1500);
      }
      try {
        navigator.clipboard.writeText(pre.textContent).then(function () { done('Copied'); }, function () { done('Select the code'); });
      } catch (e) { done('Select the code'); }
    });
  });
})();

// ── Search: cards for the posts whose title or description match ──
// Same behaviour as the real site's src/scripts/search.js: nothing is shown
// until something is typed, title matches come first, matched words are marked.
(function () {
  var box = document.getElementById('search-box');
  var list = document.getElementById('search-list');
  var count = document.getElementById('search-count');
  var cards = [].slice.call(list.querySelectorAll('.card')).map(function (card, order) {
    var title = card.querySelector('.card-title');
    var text = card.querySelector('.card-text');
    return { card: card, order: order, title: title, text: text, titleWords: title.textContent, textWords: text.textContent };
  });

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function marked(words, typed) {
    var pattern = new RegExp('(' + typed.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    return words.split(pattern).map(function (part, i) { return i % 2 ? '<mark>' + esc(part) + '</mark>' : esc(part); }).join('');
  }

  function search() {
    var typed = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    var found = [];
    cards.forEach(function (item) {
      var title = item.titleWords.toLowerCase();
      var all = title + ' ' + item.textWords.toLowerCase();
      var match = typed.length > 0 && typed.every(function (w) { return all.indexOf(w) !== -1; });
      item.card.hidden = !match;
      if (!match) return;
      item.score = typed.filter(function (w) { return title.indexOf(w) !== -1; }).length;
      item.title.innerHTML = marked(item.titleWords, typed);
      item.text.innerHTML = marked(item.textWords, typed);
      found.push(item);
    });
    found.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    found.forEach(function (item) { list.appendChild(item.card); });
    count.textContent = !typed.length ? cards.length + ' posts'
      : found.length === 0 ? 'Nothing found'
      : found.length === 1 ? '1 result' : found.length + ' results';
  }

  box.addEventListener('input', search);
  search();
})();

// ── Canvas playground ──
// Finds every <figure class="demo">, adds a canvas and word controls, and runs
// the source in its <pre>. Demo code receives: canvas, ctx, w, h, addListener,
// requestAnimationFrame, cancelAnimationFrame. That is the same contract as the
// old site's playground, so its 142 demos would run unchanged.
(function () {
  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  document.querySelectorAll('.demo').forEach(function (demo) {
    var pre = demo.querySelector('pre');
    var original = pre.textContent;
    var code = original;
    var size = (demo.dataset.size || '500x300').split('x');
    var w = Number(size[0]);
    var h = Number(size[1]);

    var bar = make('div', 'code-bar');
    var controls = make('span', 'demo-controls');
    var playButton = make('button', 'label word', 'Pause');
    var runButton = make('button', 'label word', 'Run');
    var resetButton = make('button', 'label word', 'Reset');
    var editButton = make('button', 'label word', 'Edit');
    [playButton, runButton, resetButton, editButton].forEach(function (b) { b.type = 'button'; controls.appendChild(b); });
    bar.appendChild(make('span', 'label', demo.dataset.title || 'Demo'));
    bar.appendChild(controls);

    var canvas = make('canvas', 'demo-canvas');
    canvas.style.aspectRatio = w + ' / ' + h;
    canvas.style.maxWidth = w + 'px';
    var error = make('p', 'label demo-error');
    error.hidden = true;
    var editor = make('textarea', 'demo-editor');
    editor.hidden = true;
    editor.spellcheck = false;
    editor.setAttribute('aria-label', 'Demo source');

    demo.insertBefore(bar, pre);
    demo.insertBefore(canvas, pre);
    demo.insertBefore(error, pre);
    demo.appendChild(editor);

    var frames = [];      // callbacks waiting for the next animation frame
    var frameId = 0;
    var listeners = [];   // listeners the demo registered, removed on every restart
    var generation = 0;   // bumped on restart so callbacks from an old run are ignored
    var paused = true;
    var pausedByReader = false;
    var started = false;

    function fail(e) {
      error.textContent = 'Error: ' + e.message;
      error.hidden = false;
    }

    function tick(time) {
      frameId = 0;
      var due = frames;
      frames = [];
      due.forEach(function (f) {
        try { f.fn(time); } catch (e) { fail(e); }
      });
    }

    function schedule() {
      if (!frameId && frames.length && !paused) frameId = window.requestAnimationFrame(tick);
    }

    function stop() {
      generation++;
      frames = [];
      if (frameId) { window.cancelAnimationFrame(frameId); frameId = 0; }
      listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2]); });
      listeners = [];
    }

    function start() {
      stop();
      error.hidden = true;
      started = true;
      var ratio = window.devicePixelRatio || 1;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      var mine = generation;
      var nextId = 1;
      function raf(fn) {
        if (mine !== generation) return 0;
        var id = nextId++;
        frames.push({ id: id, fn: fn });
        schedule();
        return id;
      }
      function caf(id) {
        frames = frames.filter(function (f) { return f.id !== id; });
      }
      function addListener(target, type, fn) {
        target.addEventListener(type, fn);
        listeners.push([target, type, fn]);
      }

      try {
        new Function('canvas', 'ctx', 'w', 'h', 'addListener', 'requestAnimationFrame', 'cancelAnimationFrame', code)(
          canvas, ctx, w, h, addListener, raf, caf);
      } catch (e) { fail(e); }
    }

    function setPaused(value) {
      paused = value;
      playButton.textContent = value ? 'Play' : 'Pause';
      if (value) {
        if (frameId) { window.cancelAnimationFrame(frameId); frameId = 0; }
      } else {
        schedule();
      }
    }

    playButton.addEventListener('click', function () {
      pausedByReader = !paused;
      if (!started) start();
      setPaused(!paused);
    });

    runButton.addEventListener('click', function () {
      if (!editor.hidden) code = editor.value;
      pausedByReader = false;
      start();
      setPaused(false);
    });

    resetButton.addEventListener('click', function () {
      code = original;
      editor.value = original;
      pre.querySelector('code').textContent = original;
      pausedByReader = false;
      start();
      setPaused(false);
    });

    editButton.addEventListener('click', function () {
      if (editor.hidden) {
        editor.value = code;
        editor.hidden = false;
        pre.hidden = true;
        editButton.textContent = 'Done';
      } else {
        code = editor.value;
        pre.querySelector('code').textContent = code;
        editor.hidden = true;
        pre.hidden = false;
        editButton.textContent = 'Edit';
        start();
        setPaused(pausedByReader);
      }
    });

    // Run only while on screen.
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        if (!started) start();
        if (!pausedByReader) setPaused(false);
      } else {
        setPaused(true);
      }
    }, { rootMargin: '200px' }).observe(canvas);
  });
})();

// ── Interactive figure: round-robin, one quantum per step ──
(function () {
  var QUANTUM = 2;
  var cpu = document.getElementById('rr-cpu');
  var queue = document.getElementById('rr-queue');
  var done = document.getElementById('rr-done');
  var status = document.getElementById('rr-status');
  var state;

  function reset() {
    state = {
      running: null,
      ready: [{ name: 'P1', left: 5 }, { name: 'P2', left: 3 }, { name: 'P3', left: 1 }, { name: 'P4', left: 4 }],
      finished: [],
      clock: 0,
      note: 'Four processes are waiting. Nothing has run yet.'
    };
    draw();
  }

  function chips(target, list, withTime) {
    target.textContent = '';
    list.forEach(function (p) {
      var chip = document.createElement('span');
      chip.className = 'rr-chip';
      chip.textContent = withTime ? p.name + ' · ' + p.left : p.name;
      target.appendChild(chip);
    });
  }

  function draw() {
    chips(cpu, state.running ? [state.running] : [], true);
    chips(queue, state.ready, true);
    chips(done, state.finished, false);
    status.textContent = 'Time ' + state.clock + '. ' + state.note;
  }

  function step() {
    if (state.running) {
      if (state.running.left > 0) state.ready.push(state.running);
      else state.finished.push(state.running);
      state.running = null;
    }
    if (!state.ready.length) {
      state.note = 'Everything has finished.';
      draw();
      return;
    }
    var p = state.ready.shift();
    var ran = Math.min(QUANTUM, p.left);
    p.left -= ran;
    state.clock += ran;
    state.running = p;
    state.note = p.name + ' ran for ' + ran + '. ' + (p.left > 0 ? 'It still needs ' + p.left + ', so it goes to the back next.' : 'It is done.');
    draw();
  }

  document.getElementById('rr-step').addEventListener('click', step);
  document.getElementById('rr-reset').addEventListener('click', reset);
  reset();
})();

// ── Structure explainer ──
// A list of file paths, and the same rules the real site will use to turn
// them into pages. Every page shown is computed from the list.
(function () {
  var P = 'section/parent-folder';
  var EXAMPLES = [
    {
      name: 'Mixed',
      about: 'One child folder has an index.md and two do not. The parent page shows a link for the first and headings for the other two.',
      start: P,
      entries: ['section/index', P + '/index', P + '/loose-file',
        P + '/child-folder/index', P + '/child-folder/01-file', P + '/child-folder/02-file',
        P + '/group-one/01-file', P + '/group-one/02-file', P + '/group-one/03-file',
        P + '/group-two/file-a', P + '/group-two/file-b']
    },
    {
      name: 'Every child has an index',
      about: 'All three child folders have an index.md, so each is its own page. The parent page is just three links; none of their files appear on it.',
      start: P,
      entries: ['section/index', P + '/index',
        P + '/child-a/index', P + '/child-a/01-file', P + '/child-a/02-file',
        P + '/child-b/index', P + '/child-b/01-file',
        P + '/child-c/index', P + '/child-c/file-x', P + '/child-c/file-y']
    },
    {
      name: 'No child has an index',
      about: 'None of the three child folders has an index.md, so none is a page. The parent page carries everything: three headings with their files under them.',
      start: P,
      entries: ['section/index', P + '/index',
        P + '/group-a/01-file', P + '/group-a/02-file',
        P + '/group-b/01-file',
        P + '/group-c/file-x', P + '/group-c/file-y']
    },
    {
      name: 'Headings inside headings',
      about: 'A folder with no index.md holds two more folders with no index.md. All of it lands on the parent page, with headings that show the nesting.',
      start: P,
      entries: ['section/index', P + '/index',
        P + '/group/loose-file',
        P + '/group/part-one/01-file', P + '/group/part-one/02-file',
        P + '/group/part-two/01-file']
    },
    {
      name: 'Index inside no index',
      about: 'A folder with no index.md holds a child folder that does have one. The child is a link under the heading, and has its own page.',
      start: P,
      entries: ['section/index', P + '/index',
        P + '/group/loose-file',
        P + '/group/child-folder/index', P + '/group/child-folder/01-file', P + '/group/child-folder/02-file']
    },
    {
      name: 'Files only',
      about: 'The simplest case: a folder with an index.md and files, no child folders. One numbered list.',
      start: P,
      entries: ['section/index', P + '/index',
        P + '/01-file', P + '/02-file', P + '/03-file', P + '/04-file']
    }
  ];

  var example = 0;
  var entries;
  var current;

  var tree = document.getElementById('st-tree');
  var page = document.getElementById('st-page');
  var why = document.getElementById('st-why');
  var address = document.getElementById('st-address');
  var about = document.getElementById('st-about');
  var picker = document.getElementById('st-examples');

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // ── The rules ──
  function last(path) { return path.split('/').pop(); }
  function parentOf(path) { return path.split('/').slice(0, -1).join('/'); }
  function hasIndex(folder) { return entries.indexOf(folder + '/index') !== -1; }
  function isFolder(path) { return entries.some(function (e) { return e.indexOf(path + '/') === 0; }); }
  function numberOf(path) { var m = /^(\d+)-/.exec(last(path)); return m ? m[1] : ''; }
  function titleOf(path) {
    var words = last(path).replace(/^\d+-/, '').replace(/-/g, ' ');
    return words.charAt(0).toUpperCase() + words.slice(1);
  }
  function filesUnder(folder) {
    return entries.filter(function (e) { return e.indexOf(folder + '/') === 0 && last(e) !== 'index'; });
  }

  // A parent finds its children by path prefix.
  function childrenOf(folder) {
    var files = [];
    var folders = [];
    entries.forEach(function (e) {
      if (e.indexOf(folder + '/') !== 0) return;
      var rest = e.slice(folder.length + 1).split('/');
      if (rest.length === 1) {
        if (rest[0] !== 'index') files.push(e);
      } else if (folders.indexOf(folder + '/' + rest[0]) === -1) {
        folders.push(folder + '/' + rest[0]);
      }
    });
    return { files: files.sort(), folders: folders.sort() };
  }

  // A child finds its parents from its own path.
  function parentsOf(path) {
    var parts = path.split('/').slice(0, -1);
    return parts.map(function (_, i) { return parts.slice(0, i + 1).join('/'); });
  }

  // ── Drawing ──
  function link(path, text) {
    var a = make('a', null, text);
    a.href = '#structure';
    a.addEventListener('click', function (event) { event.preventDefault(); select(path); });
    return a;
  }

  function labelLine(path) {
    var line = make('p', 'label');
    parentsOf(path).forEach(function (folder, i) {
      if (i) line.appendChild(document.createTextNode(' · '));
      if (hasIndex(folder)) {
        var a = link(folder, titleOf(folder));
        a.className = 'label';
        line.appendChild(a);
      } else {
        line.appendChild(document.createTextNode(titleOf(folder)));
      }
    });
    if (numberOf(path)) line.appendChild(document.createTextNode(' ' + numberOf(path)));
    return line;
  }

  function fileList(files) {
    var numbered = files.every(numberOf);
    var list = make(numbered ? 'ol' : 'ul', numbered ? 'lecture-list' : 'post-list');
    files.forEach(function (file) {
      var item = make('li');
      if (numbered) item.appendChild(make('span', 'label', numberOf(file)));
      item.appendChild(link(file, titleOf(file)));
      list.appendChild(item);
    });
    return list;
  }

  // Lists what is inside a folder: its files, links to child folders that
  // have their own page, then a heading for each child folder that does not,
  // going down until a folder with an index.md is reached.
  function drawInside(folder, trail, found) {
    var kids = childrenOf(folder);
    if (kids.files.length) page.appendChild(fileList(kids.files));

    var pages = kids.folders.filter(hasIndex);
    if (pages.length) {
      var list = make('ul', 'index-list');
      pages.forEach(function (sub) {
        var item = make('li');
        item.appendChild(link(sub, titleOf(sub)));
        item.appendChild(make('span', 'label', filesUnder(sub).length + ' files'));
        list.appendChild(item);
        found.links.push((trail.length ? trail.join(' / ') + ' / ' : '') + last(sub));
      });
      page.appendChild(list);
    }

    kids.folders.filter(function (f) { return !hasIndex(f); }).forEach(function (sub) {
      var words = trail.concat(titleOf(sub));
      page.appendChild(make('span', 'label group-label', words.join(' / ')));
      found.headings.push(words.join(' / '));
      drawInside(sub, words, found);
    });
  }

  function drawFolderPage(folder) {
    var found = { links: [], headings: [] };
    if (parentsOf(folder).length) page.appendChild(labelLine(folder));
    page.appendChild(make('h3', null, titleOf(folder)));
    page.appendChild(make('p', 'st-words', 'The words written in ' + last(folder) + '/index.md appear here.'));
    drawInside(folder, [], found);

    var direct = childrenOf(folder).files;
    explain([
      'Asked the list for every path starting with "' + folder + '/". Found ' + filesUnder(folder).length + ' files.',
      direct.length ? 'Files directly inside it are listed first: ' + direct.map(last).join(', ') + '.' : 'No files sit directly inside it.',
      found.links.length ? 'Folders with an index.md became links to their own pages: ' + found.links.join(', ') + '. Their files are not shown here.' : 'No folder below it has an index.md, so there are no links to sub-pages.',
      found.headings.length ? 'Folders without an index.md became headings, with their files listed under them: ' + found.headings.join('; ') + '.' : 'No folder below it lacks an index.md, so there are no headings.',
      'The index.md was not edited to make any of this appear.'
    ]);
  }

  function drawFilePage(file) {
    // Previous and next exist only for numbered files, among the numbered
    // files of the same folder.
    var numbered = !!numberOf(file);
    var siblings = childrenOf(parentOf(file)).files.filter(function (f) { return numberOf(f); });
    var at = siblings.indexOf(file);
    page.appendChild(labelLine(file));
    page.appendChild(make('h3', null, titleOf(file)));
    page.appendChild(make('p', 'st-words', 'The words written in ' + last(file) + '.md appear here.'));

    var pager = make('nav', 'pager');
    [['Previous', siblings[at - 1], ''], ['Next', siblings[at + 1], 'next']].forEach(function (side) {
      var slot = make(side[1] ? 'a' : 'span', side[2]);
      if (side[1]) {
        slot.href = '#structure';
        slot.addEventListener('click', function (event) { event.preventDefault(); select(side[1]); });
        slot.appendChild(make('span', 'label', side[0]));
        slot.appendChild(document.createTextNode(titleOf(side[1])));
      }
      pager.appendChild(slot);
    });
    if (numbered && siblings.length > 1) page.appendChild(pager);

    var plain = parentsOf(file).filter(function (f) { return !hasIndex(f); }).map(last);
    explain([
      'Parents come from its own path, read right to left: ' + parentsOf(file).map(last).reverse().join(', ') + '.',
      plain.length ? 'In the label line, ' + plain.join(' and ') + ' ' + (plain.length > 1 ? 'are' : 'is') + ' plain words, because ' + (plain.length > 1 ? 'they have' : 'it has') + ' no index.md and so no page to link to. The others are links.' : 'Every parent has an index.md, so every part of the label line is a link.',
      numberOf(file) ? 'Number ' + numberOf(file) + ' comes from the digits at the start of the file name.' : 'The file name starts with no digits, so it has no number.',
      numbered
        ? (siblings.length > 1
            ? 'Previous and next are its neighbours among the ' + siblings.length + ' numbered files in "' + parentOf(file) + '/", in number order.'
            : 'It is the only numbered file in "' + parentOf(file) + '/", so there is no previous or next.')
        : 'It has no number, so it stands alone: no previous or next.'
    ]);
  }

  function explain(lines) {
    why.textContent = '';
    lines.forEach(function (text) { why.appendChild(make('li', null, text)); });
  }

  function act(row, text, fn) {
    var button = make('button', 'label word tree-act', text);
    button.type = 'button';
    button.addEventListener('click', fn);
    row.appendChild(button);
  }

  function drawTree() {
    tree.textContent = '';
    var nodes = {};
    entries.forEach(function (e) {
      nodes[e] = last(e) === 'index' ? 'index' : 'file';
      parentsOf(e).forEach(function (folder) { nodes[folder] = 'folder'; });
    });
    // index.md first inside each folder
    var paths = Object.keys(nodes).sort(function (a, b) {
      var ka = a.replace(/\/index$/, '/ index');
      var kb = b.replace(/\/index$/, '/ index');
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });
    paths.forEach(function (path) {
      var kind = nodes[path];
      var target = kind === 'index' ? parentOf(path) : path;
      var isPage = kind === 'file' || kind === 'index' || hasIndex(path);
      var row = make('div', 'tree-row');
      row.style.paddingLeft = 14 + (path.split('/').length - 1) * 16 + 'px';
      if (path === current) row.setAttribute('aria-current', 'true');

      var words = last(path) + (kind === 'folder' ? '/' : '.md');
      if (isPage) {
        var pick = make('button', 'tree-pick tree-name', words);
        pick.type = 'button';
        pick.addEventListener('click', function () { select(target); });
        row.appendChild(pick);
      } else {
        row.appendChild(make('span', 'tree-name', words));
      }
      row.appendChild(make('span', 'tree-tag',
        kind === 'file' ? 'file: a page'
          : kind === 'index' ? "that folder's own words"
          : hasIndex(path) ? 'folder with index.md: a page'
          : 'folder without index.md: a heading'));

      if (kind === 'folder' && path !== 'section') {
        act(row, hasIndex(path) ? 'remove index.md' : 'add index.md', function () {
          var at = entries.indexOf(path + '/index');
          if (at === -1) entries.push(path + '/index'); else entries.splice(at, 1);
          select(current);
        });
        act(row, 'add file', function () {
          var files = childrenOf(path).files;
          var numbered = !files.length || files.every(numberOf);
          var n = files.length + 1;
          entries.push(path + '/' + (numbered ? (n < 10 ? '0' : '') + n + '-file' : 'file-' + n));
          select(current);
        });
      }
      tree.appendChild(row);
    });
  }

  function select(path) {
    // If the chosen thing is no longer a page, fall back to the nearest page above it.
    function isPage(p) { return (entries.indexOf(p) !== -1 && last(p) !== 'index') || hasIndex(p); }
    while (path && !isPage(path)) path = parentOf(path);
    current = path || 'section';
    page.textContent = '';
    address.textContent = 'Address: /' + current + '/';
    if (isFolder(current)) drawFolderPage(current); else drawFilePage(current);
    drawTree();
  }

  function load(index) {
    example = index;
    entries = EXAMPLES[index].entries.slice();
    about.textContent = EXAMPLES[index].about;
    [].forEach.call(picker.children, function (button, i) {
      button.setAttribute('aria-pressed', String(i === index));
    });
    select(EXAMPLES[index].start);
  }

  EXAMPLES.forEach(function (item, index) {
    var button = make('button', 'label theme-switch', item.name);
    button.type = 'button';
    button.addEventListener('click', function () { load(index); });
    picker.appendChild(button);
  });

  document.getElementById('st-reset').addEventListener('click', function () { load(example); });
  load(0);
})();
