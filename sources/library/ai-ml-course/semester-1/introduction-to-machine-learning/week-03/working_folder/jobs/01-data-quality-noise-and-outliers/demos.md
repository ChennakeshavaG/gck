=== noise
```js canvas title="One signal, more and more noise" size=340x260 hide-code
// The signal: two waves added together, read 241 times over half a second.
// Noise: a random error for each reading, drawn from a bell-shaped
// distribution and scaled by the noise level.

var N = 241;
function signal(t) {
  return Math.sin(2 * Math.PI * 6 * t) + Math.sin(2 * Math.PI * 18 * t);
}

// A small random number generator with a starting value, so that the
// same noise comes back until "new noise" is tapped.
function seeded(a) {
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// One random error per reading, with a standard deviation of 1 (Box-Muller method).
var seed = 3;
var errors = [];
function makeErrors() {
  var rand = seeded(seed);
  errors = [];
  for (var i = 0; i < N; i++) {
    var u = 1 - rand(), v = rand();
    errors.push(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v));
  }
}
makeErrors();

var levels = [0, 0.1, 0.25, 0.5, 0.75, 1, 1.5, 2];
var step = 2;

// Layout, in canvas units. The plot shows values from -3 to 3.
var L = 16, R = w - 16, MID = 116, SCALE = 16;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c';

var buttons = [
  { label: 'less',      act: function () { step = Math.max(0, step - 1); },                 x: 16,  y: h - 46, w: 96, h: 32 },
  { label: 'new noise', act: function () { seed += 1; makeErrors(); },                     x: 122, y: h - 46, w: 96, h: 32 },
  { label: 'more',      act: function () { step = Math.min(levels.length - 1, step + 1); }, x: 228, y: h - 46, w: 96, h: 32 },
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

function draw() {
  var level = levels[step];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('Noise: ' + level, L, 24);
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('each of the two waves peaks at 1', L, 44);

  // The zero line.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, MID);
  ctx.lineTo(R, MID);
  ctx.stroke();

  // The readings, joined by a line. Values beyond -3 and 3 are cut off.
  ctx.save();
  ctx.beginPath();
  ctx.rect(L, MID - 3 * SCALE, R - L, 6 * SCALE);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (var i = 0; i < N; i++) {
    var t = 0.5 * i / (N - 1);
    var value = signal(t) + level * errors[i];
    var x = L + (R - L) * i / (N - 1);
    var y = MID - value * SCALE;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('half a second of readings', (L + R) / 2, MID + 3 * SCALE + 18);

  buttons.forEach(function (b) {
    var off = (b.label === 'less' && step === 0) || (b.label === 'more' && step === levels.length - 1);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
  });
}

draw();
```
