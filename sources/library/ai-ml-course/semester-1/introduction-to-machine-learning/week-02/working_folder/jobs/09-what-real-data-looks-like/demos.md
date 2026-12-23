=== scan
```js canvas title="One scan at six resolutions" size=340x300 hide-code
// A made-up scan: an organ with a small bright tumour. Each pixel shows
// the average of the scan over the square it covers, so fewer pixels
// means coarser detail.

// The scan, sampled finely once: 256 by 256 values from 0 (dark) to 1.
var BASE = 256;
var scan = [];
for (var j = 0; j < BASE; j++) {
  for (var i = 0; i < BASE; i++) {
    var x = (i + 0.5) / BASE, y = (j + 0.5) / BASE;
    var v = 0.08; // outside the body
    var ex = (x - 0.5) / 0.4, ey = (y - 0.52) / 0.34;
    if (ex * ex + ey * ey < 1) v = 0.42 + 0.06 * Math.sin(9 * x) * Math.cos(7 * y); // the organ
    var tx = x - 0.62, ty = y - 0.44;
    if (tx * tx + ty * ty < 0.022 * 0.022) v = 1; // the tumour, a few millimetres across
    scan.push(v);
  }
}

// Random error for each pixel, made once with a fixed seed, so the
// noise looks the same each time it is switched on.
var seed = 5;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
var noise = [];
for (var k = 0; k < 128 * 128; k++) noise.push((rand() + rand() + rand() - 1.5) * 0.3);

var sizes = [4, 8, 16, 32, 64, 128]; // pixels along each side
var step = 3;                        // start at 32 by 32
var noisy = false;

// Layout, in canvas units.
var IMG = 180, IX = (w - IMG) / 2 - 30, IY = 36;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MARK = '#f2a65a';

// The three words drawn as buttons.
var buttons = [
  { label: 'coarser', act: function () { step = Math.max(0, step - 1); }, x: 16,  y: h - 46, w: 96, h: 32 },
  { label: 'noise',   act: function () { noisy = !noisy; },             x: 122, y: h - 46, w: 96, h: 32 },
  { label: 'finer',   act: function () { step = Math.min(sizes.length - 1, step + 1); }, x: 228, y: h - 46, w: 96, h: 32 },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h;
  });
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// 1024 written as "1,024".
function withCommas(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function draw() {
  var n = sizes[step];
  var block = BASE / n;      // scan samples per pixel, along each side
  var cell = IMG / n;        // canvas units per pixel

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText(n + ' by ' + n + ' pixels = ' + withCommas(n * n) + ' columns', 16, 22);

  // Each pixel: the average of the scan samples it covers.
  for (var pj = 0; pj < n; pj++) {
    for (var pi = 0; pi < n; pi++) {
      var sum = 0;
      for (var j = pj * block; j < (pj + 1) * block; j++) {
        for (var i = pi * block; i < (pi + 1) * block; i++) sum += scan[j * BASE + i];
      }
      var v = sum / (block * block);
      if (noisy) v += noise[pj * n + pi];
      v = Math.max(0, Math.min(1, v));
      var g = Math.round(20 + v * 225);
      ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')';
      ctx.fillRect(IX + pi * cell, IY + pj * cell, cell + 0.5, cell + 0.5);
    }
  }

  // A pointer to where the tumour is, whether or not it can be seen.
  var tx = IX + 0.62 * IMG, ty = IY + 0.44 * IMG;
  ctx.strokeStyle = MARK;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(IX + IMG + 8, IY + 50);
  ctx.lineTo(tx + 8, ty - 4);
  ctx.stroke();
  ctx.fillStyle = MARK;
  ctx.font = '12px monospace';
  ctx.fillText('tumour', IX + IMG + 12, IY + 54);
  ctx.fillStyle = DIM;
  ctx.fillText('noise: ' + (noisy ? 'on' : 'off'), IX + IMG + 12, IY + IMG);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'coarser' && step === 0) || (b.label === 'finer' && step === sizes.length - 1);
    var on = b.label === 'noise' && noisy;
    ctx.strokeStyle = off ? '#4a4e5c' : on ? MARK : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? '#4a4e5c' : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
    ctx.textAlign = 'left';
  });
}

draw();
```

=== distances
```js canvas title="Distances as features are added" size=340x300 hide-code
// 200 rows, each with up to 1,000 features. Every feature is a random
// number between 0 and 1. With p features, the demo uses the first p of
// each row and measures the straight-line distance from row 0, the
// chosen row, to each of the other 199.

// A small random number generator with a fixed starting value, so that
// the demo shows the same rows, and the same numbers as the figure
// above, every time it runs.
function seeded(a) {
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

var N = 200, MAX = 1000;
var rand = seeded(7);
var rows = [];
for (var i = 0; i < N; i++) {
  var row = [];
  for (var j = 0; j < MAX; j++) row.push(rand());
  rows.push(row);
}

// A height for each dot, so that dots at the same distance do not
// hide each other. The height means nothing.
var jitterRand = seeded(11);
var jitter = [];
for (var i = 0; i < N; i++) jitter.push(jitterRand());

// The numbers of features to step through.
var steps = [1, 2, 3, 5, 10, 20, 50, 100, 200, 500, 1000];
var step = 0;

// The distance from row 0 to row i, using the first p features.
function distance(i, p) {
  var sum = 0;
  for (var j = 0; j < p; j++) {
    var diff = rows[i][j] - rows[0][j];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

// Layout, in canvas units.
var L = 20, R = w - 20;
var T = 84, B = 186;        // the band the dots sit in
var AXIS = 200;             // the distance axis

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3';
var DOT = '#7895d8', NEAR = '#f2a65a';

// The two words drawn as buttons.
var buttons = [
  { label: 'fewer', change: -1, x: L,      y: h - 46, w: 84, h: 32 },
  { label: 'more',  change: 1,  x: R - 84, y: h - 46, w: 84, h: 32 },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h;
  });
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap moves one step.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  step = Math.max(0, Math.min(steps.length - 1, step + b.change));
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function draw() {
  var p = steps[step];
  var dists = [];
  for (var i = 1; i < N; i++) dists.push(distance(i, p));
  var near = Math.min.apply(null, dists);
  var far = Math.max.apply(null, dists);

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('Features: ' + p, L, 26);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('Nearest ' + near.toFixed(2) + '   Farthest ' + far.toFixed(2), L, 48);
  ctx.fillStyle = TEXT;
  ctx.fillText('Nearest / farthest: ' + (near / far).toFixed(2), L, 66);

  // One dot per row, placed by its distance from the chosen row (row 0).
  // The axis runs from 0 to the farthest distance.
  function x(dist) { return L + dist / far * (R - L); }
  for (var i = 0; i < dists.length; i++) {
    ctx.beginPath();
    ctx.arc(x(dists[i]), T + jitter[i + 1] * (B - T), 2.5, 0, Math.PI * 2);
    ctx.fillStyle = DOT;
    ctx.fill();
  }
  // The nearest row, larger and in another colour.
  var k = dists.indexOf(near);
  ctx.beginPath();
  ctx.arc(x(near), T + jitter[k + 1] * (B - T), 5, 0, Math.PI * 2);
  ctx.fillStyle = NEAR;
  ctx.fill();

  // The axis, with 0 at the left and the farthest distance at the right.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, AXIS);
  ctx.lineTo(R, AXIS);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('0', L, AXIS + 16);
  ctx.textAlign = 'right';
  ctx.fillText(far.toFixed(2), R, AXIS + 16);
  ctx.textAlign = 'center';
  ctx.fillText('distance from the chosen row', (L + R) / 2, AXIS + 16);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.change < 0 && step === 0) || (b.change > 0 && step === steps.length - 1);
    ctx.strokeStyle = off ? '#4a4e5c' : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? '#4a4e5c' : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
  });
}

draw();
```
