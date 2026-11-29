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

function setUp(demo) {
  const pre = demo.querySelector('pre');
  const original = pre.textContent;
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
  let pausedByReader = false;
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
    const ratio = window.devicePixelRatio || 1;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const mine = generation;
    let nextId = 1;
    function raf(fn) {
      if (mine !== generation) return 0;
      const id = nextId++;
      frames.push({ id, fn });
      schedule();
      return id;
    }
    function caf(id) {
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
    pre.querySelector('code').textContent = original;
    pausedByReader = false;
    start();
    setPaused(false);
  });

  // Edit swaps the coloured code for a plain text box; Done swaps back and restarts.
  editButton.addEventListener('click', () => {
    if (editor.hidden) {
      editor.value = code;
      editor.hidden = false;
      pre.hidden = true;
      editButton.textContent = 'Done';
    } else {
      code = editor.value;
      pre.querySelector('code').textContent = code;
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
      if (entries[0].isIntersecting) {
        if (!started) start();
        if (!pausedByReader) setPaused(false);
      } else {
        setPaused(true);
      }
    },
    { rootMargin: '200px' },
  ).observe(demo);
}

document.querySelectorAll('.demo').forEach(setUp);
