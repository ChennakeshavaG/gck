// Canvas playground. Finds every <figure class="demo"> on the page, adds a
// canvas and word controls above its code, and runs the code.
//
// Demo code is run as the body of a function that receives seven names:
//   canvas, ctx, w, h           the canvas, its drawing context, its logical size
//   addListener(target, type, fn)   an event listener that a restart removes
//   requestAnimationFrame(fn)       can be paused; ignores callbacks from an old run
//   cancelAnimationFrame(id)
// These are the same seven the old site provided, so its demos run unchanged.
//
// Without this script the code is still a normal, readable code block.

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ── Colouring ──
// After an edit the code is coloured again here, in the browser, with the
// same colour names the site's highlighter uses, so it follows both themes.
// This is a small reader for JavaScript only: enough for comments, strings,
// numbers, keywords, operators and function names. It is not a full parser:
// a regular expression that contains "//", or a template string nested in
// another, is coloured wrongly. The code still runs correctly.
const KEYWORDS = new Set(
  ('const let var function return if else for while do break continue switch case default new delete typeof ' +
    'instanceof in of class extends super this import export from async await yield try catch finally throw void').split(' '),
);
const CONSTANTS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);
const TOKEN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)', // 1 comment
    '("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`\\\\])*`)', // 2 string
    '(\\b\\d[\\d_]*\\.?\\d*(?:e[+-]?\\d+)?\\b|\\b0x[\\da-f]+\\b)', // 3 number
    '([A-Za-z_$][\\w$]*)', // 4 word
    '([{}()\\[\\];,.])', // 5 punctuation
    '([=+\\-*/%<>!&|?:^~]+)', // 6 operator
  ].join('|'),
  'gi',
);

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const paint = (name, text) => `<span style="color:var(--astro-code-token-${name})">${escapeHtml(text)}</span>`;

function colour(source) {
  let html = '';
  let last = 0;
  for (const match of source.matchAll(TOKEN)) {
    html += escapeHtml(source.slice(last, match.index));
    const [text, comment, string, number, word, punctuation, operator] = match;
    // A word straight after a dot is a property (obj.default), never a keyword.
    const property = word && source[match.index - 1] === '.';
    if (comment) html += paint('comment', text);
    else if (string) html += paint('string', text);
    else if (number) html += paint('constant', text);
    else if (punctuation) html += paint('punctuation', text);
    else if (operator) html += paint('keyword', text); // as the build-time colouring does
    else if (!property && KEYWORDS.has(word)) html += paint('keyword', text);
    else if (!property && CONSTANTS.has(word)) html += paint('constant', text);
    // A word followed by "(" is a function being called or defined.
    else if (/^\s*\(/.test(source.slice(match.index + text.length))) html += paint('function', text);
    else html += escapeHtml(text);
    last = match.index + text.length;
  }
  return html + escapeHtml(source.slice(last));
}

// ── One coordinate system for demo code ──
// The canvas is drawn at the screen's real pixel density (2 or 3 times as many
// pixels on a phone), with everything scaled up to match, so that demo code can
// think in plain w by h units. A few canvas calls ignore that scaling and work
// in raw pixels. Left alone, a demo that resets the transform would shrink to
// half size on a phone, and a hit test would look in the wrong place. So those
// calls are adjusted here, once per canvas, to speak the same w by h units:
//   setTransform, resetTransform, getTransform, isPointInPath, isPointInStroke,
//   getImageData, putImageData
// With these, a demo that reads a 200 by 200 block of pixels gets 200 by 200
// values, and one that writes them back sees them land where it asked, at the
// size it asked, on a laptop and on a phone alike.
function plainUnits(ctx, ratioOf) {
  if (ctx.plainUnits) return; // already done for this canvas
  ctx.plainUnits = true;
  const set = ctx.setTransform.bind(ctx);
  const get = ctx.getTransform.bind(ctx);
  const inPath = ctx.isPointInPath.bind(ctx);
  const inStroke = ctx.isPointInStroke.bind(ctx);

  ctx.setTransform = (a, b, c, d, e, f) => {
    const r = ratioOf();
    if (a === undefined) return set(r, 0, 0, r, 0, 0);
    if (typeof a === 'object') return set(a.a * r, a.b * r, a.c * r, a.d * r, a.e * r, a.f * r); // a matrix
    return set(a * r, b * r, c * r, d * r, e * r, f * r);
  };
  ctx.resetTransform = () => ctx.setTransform();
  ctx.getTransform = () => {
    const r = ratioOf();
    const m = get();
    return new DOMMatrix([m.a / r, m.b / r, m.c / r, m.d / r, m.e / r, m.f / r]);
  };
  // (x, y), (x, y, rule), (path, x, y) or (path, x, y, rule)
  const scaled = (args) => {
    const at = typeof args[0] === 'object' ? 1 : 0;
    args[at] *= ratioOf();
    args[at + 1] *= ratioOf();
    return args;
  };
  ctx.isPointInPath = (...args) => inPath(...scaled(args));
  ctx.isPointInStroke = (...args) => inStroke(...scaled(args));

  const getData = ctx.getImageData.bind(ctx);
  const putData = ctx.putImageData.bind(ctx);

  // Reading: take the block of real pixels and keep one for each unit square.
  ctx.getImageData = (x, y, width, height, settings) => {
    const r = ratioOf();
    if (r === 1) return getData(x, y, width, height, settings);
    const real = getData(Math.round(x * r), Math.round(y * r), Math.max(1, Math.round(width * r)), Math.max(1, Math.round(height * r)), settings);
    const out = new ImageData(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
    for (let j = 0; j < out.height; j++) {
      const row = Math.min(real.height - 1, Math.floor(j * r)) * real.width;
      for (let i = 0; i < out.width; i++) {
        const from = (row + Math.min(real.width - 1, Math.floor(i * r))) * 4;
        const to = (j * out.width + i) * 4;
        out.data[to] = real.data[from];
        out.data[to + 1] = real.data[from + 1];
        out.data[to + 2] = real.data[from + 2];
        out.data[to + 3] = real.data[from + 3];
      }
    }
    return out;
  };

  // Writing: the values go onto a small canvas of their own, which is then
  // placed at the asked position and enlarged to this screen's density, with
  // hard edges. As with the real call, the current transform, transparency
  // and shadow are ignored and the pixels underneath are replaced.
  let stamp = null;
  ctx.putImageData = (image, x, y, dirtyX = 0, dirtyY = 0, dirtyWidth = image.width, dirtyHeight = image.height) => {
    const r = ratioOf();
    if (r === 1) return putData(image, x, y, dirtyX, dirtyY, dirtyWidth, dirtyHeight);
    stamp = stamp || document.createElement('canvas');
    stamp.width = image.width;
    stamp.height = image.height;
    stamp.getContext('2d').putImageData(image, 0, 0);
    ctx.save();
    set(r, 0, 0, r, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowColor = 'transparent';
    ctx.filter = 'none';
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(x + dirtyX, y + dirtyY, dirtyWidth, dirtyHeight);
    ctx.drawImage(stamp, dirtyX, dirtyY, dirtyWidth, dirtyHeight, x + dirtyX, y + dirtyY, dirtyWidth, dirtyHeight);
    ctx.restore();
  };
}

function setUp(demo) {
  const pre = demo.querySelector('pre');
  const original = pre.textContent;
  const originalHtml = pre.querySelector('code').innerHTML; // as coloured at build time
  const flags = (demo.dataset.flags || '').split(' ');
  let code = original;
  let [w, h] = (demo.dataset.size || '500x300').split('x').map(Number);

  // The bar: the demo's title, then its controls as words.
  const bar = make('div', 'code-bar');
  const controls = make('span', 'demo-controls');
  const playButton = make('button', 'label word', 'Pause');
  const runButton = make('button', 'label word', 'Run');
  const resetButton = make('button', 'label word', 'Reset');
  const editButton = make('button', 'label word', 'Edit');
  const buttons = flags.includes('readonly') ? [playButton, resetButton] : [playButton, runButton, resetButton, editButton];
  for (const button of buttons) {
    button.type = 'button';
    controls.appendChild(button);
  }
  bar.appendChild(make('span', 'label', demo.dataset.title || 'Demo'));
  bar.appendChild(controls);

  const canvas = make('canvas', 'demo-canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `Demo: ${demo.dataset.title || 'canvas'}`);
  const error = make('p', 'label demo-error');
  error.hidden = true;
  const editor = make('textarea', 'demo-editor');
  editor.hidden = true;
  editor.spellcheck = false;
  editor.setAttribute('aria-label', 'Demo source');

  demo.insertBefore(bar, pre);
  demo.insertBefore(canvas, pre);
  demo.insertBefore(error, pre);
  demo.appendChild(editor);
  if (flags.includes('hide-code')) pre.hidden = true;

  // "fluid": the canvas takes the full width, and w is whatever that turns out to be.
  if (flags.includes('fluid')) w = Math.round(canvas.getBoundingClientRect().width) || w;
  else canvas.style.maxWidth = w + 'px';
  canvas.style.aspectRatio = `${w} / ${h}`;

  let frames = []; // callbacks waiting for the next animation frame
  let frameId = 0;
  let listeners = []; // listeners the demo registered, removed on every restart
  let generation = 0; // bumped on restart so callbacks from an old run are ignored
  let paused = true;
  // A reader who asked their device for less motion starts with demos paused.
  let pausedByReader = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ratio = 1; // real pixels per unit on this screen, set at each start
  let nextId = 1; // never reset, so an id from an old run cannot cancel a new frame
  let started = false;

  function fail(e) {
    error.textContent = 'Error: ' + e.message;
    error.hidden = false;
  }

  function tick(time) {
    frameId = 0;
    const due = frames;
    frames = [];
    for (const frame of due) {
      try {
        frame.fn(time);
      } catch (e) {
        fail(e);
      }
    }
  }

  function schedule() {
    if (!frameId && frames.length && !paused) frameId = window.requestAnimationFrame(tick);
  }

  function stop() {
    generation++;
    frames = [];
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
    for (const [target, type, fn] of listeners) target.removeEventListener(type, fn);
    listeners = [];
  }

  function start() {
    stop();
    error.hidden = true;
    started = true;
    // Draw at the screen's real pixel density, so lines are sharp on a phone.
    ratio = window.devicePixelRatio || 1;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    const ctx = canvas.getContext('2d');
    plainUnits(ctx, () => ratio);
    ctx.setTransform(1, 0, 0, 1, 0, 0); // the plain w by h units, at this screen's density

    const mine = generation;
    function raf(fn) {
      if (mine !== generation) return 0;
      const id = nextId++;
      frames.push({ id, fn });
      schedule();
      return id;
    }
    function caf(id) {
      if (mine !== generation) return; // a leftover from an earlier run
      frames = frames.filter((frame) => frame.id !== id);
    }
    function addListener(target, type, fn) {
      target.addEventListener(type, fn);
      listeners.push([target, type, fn]);
    }

    try {
      new Function('canvas', 'ctx', 'w', 'h', 'addListener', 'requestAnimationFrame', 'cancelAnimationFrame', code)(
        canvas, ctx, w, h, addListener, raf, caf,
      );
    } catch (e) {
      fail(e);
    }
  }

  function setPaused(value) {
    paused = value;
    playButton.textContent = value ? 'Play' : 'Pause';
    if (value) {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    } else {
      schedule();
    }
  }

  playButton.addEventListener('click', () => {
    pausedByReader = !paused;
    if (!started) start();
    setPaused(!paused);
  });

  runButton.addEventListener('click', () => {
    if (!editor.hidden) code = editor.value;
    pausedByReader = false;
    start();
    setPaused(false);
  });

  resetButton.addEventListener('click', () => {
    code = original;
    editor.value = original;
    pre.querySelector('code').innerHTML = originalHtml;
    pausedByReader = false;
    start();
    setPaused(false);
  });

  // Edit swaps the coloured code for a plain text box; Done swaps back,
  // colours the new code and restarts.
  editButton.addEventListener('click', () => {
    if (editor.hidden) {
      editor.value = code;
      editor.hidden = false;
      pre.hidden = true;
      editButton.textContent = 'Done';
    } else {
      code = editor.value;
      pre.querySelector('code').innerHTML = colour(code);
      editor.hidden = true;
      pre.hidden = flags.includes('hide-code');
      editButton.textContent = 'Edit';
      start();
      setPaused(pausedByReader);
    }
  });

  // Run only while on screen: start when the demo comes near, pause when it leaves.
  new IntersectionObserver(
    (entries) => {
      // Several changes can arrive together; the last one is where things stand now.
      if (entries[entries.length - 1].isIntersecting) {
        if (!started) start();
        if (!pausedByReader) setPaused(false);
      } else {
        setPaused(true);
      }
    },
    { rootMargin: '200px' },
  ).observe(demo);
}

// One broken demo must not stop the others on the page from starting.
document.querySelectorAll('.demo').forEach((demo) => {
  try {
    setUp(demo);
  } catch (e) {
    console.error('[playground]', e);
  }
});
