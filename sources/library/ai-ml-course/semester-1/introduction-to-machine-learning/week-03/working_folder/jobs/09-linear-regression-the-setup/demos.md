=== line
```js canvas title="Two parameters, one line" size=340x380 hide-code
// Twelve made-up houses: size in square feet, price in thousands of dollars.
var sizes = [820, 950, 1100, 1250, 1380, 1500, 1650, 1800, 1950, 2150, 2400, 2650];
var prices = [185, 174, 240, 228, 287, 253, 306, 292, 358, 392, 395, 452];

// The two parameters of the line h(x) = theta0 + theta1 * x.
// The starting line is far too flat, so there is something to fix.
var theta0 = 250, theta1 = 0.02;
var T0_MIN = 0, T0_MAX = 300, T0_STEP = 5;
var T1_MIN = 0, T1_MAX = 0.3, T1_STEP = 0.005;

// The plot: size 0 to 3000 across, price 0 to 500 up.
var L = 52, R = 322, T = 62, B = 232;
function px(size) { return L + size / 3000 * (R - L); }
function py(price) { return B - price / 500 * (B - T); }

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', DOT = '#c3c8d6', LINE = '#f2a65a';

// The two sliders: a track from TX0 to TX1 at height y.
var TX0 = 72, TX1 = 316;
var sliders = [
  { sub: '0', y: 290, min: T0_MIN, max: T0_MAX, step: T0_STEP,
    get: function () { return theta0; }, set: function (v) { theta0 = v; } },
  { sub: '1', y: 344, min: T1_MIN, max: T1_MAX, step: T1_STEP,
    get: function () { return theta1; }, set: function (v) { theta1 = v; } },
];
var REACH = 24;     // a touch this close to a track, above or below, grabs it
var active = null;  // the slider being dragged
var lastTouch = 0;

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function sliderAt(p) {
  return sliders.find(function (s) {
    return Math.abs(p.y - s.y) <= REACH && p.x >= TX0 - 16 && p.x <= TX1 + 16;
  });
}

// Set a slider from a pointer's position along its track, in whole steps.
function setFrom(s, p) {
  var f = Math.max(0, Math.min(1, (p.x - TX0) / (TX1 - TX0)));
  var v = s.min + Math.round(f * (s.max - s.min) / s.step) * s.step;
  s.set(Math.min(s.max, v));
  draw();
}

function start(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var s = sliderAt(p);
  if (!s) return;        // a touch elsewhere still scrolls the page
  e.preventDefault();
  active = s;
  setFrom(s, p);         // a tap on the track moves the slider there
}

function move(e) {
  if (!active) return;
  e.preventDefault();
  setFrom(active, getPos(e));
}

function stop() {
  active = null;
  draw();
}

addListener(canvas, 'mousedown', start);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'mouseup', stop);
addListener(canvas, 'mouseleave', stop);
addListener(canvas, 'touchstart', start);
addListener(canvas, 'touchmove', move);
addListener(canvas, 'touchend', function () { lastTouch = Date.now(); stop(); });
addListener(canvas, 'touchcancel', stop);

function hyp(x) { return theta0 + theta1 * x; }

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The hypothesis and the prediction for the new house, at the top.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('h(x) = ' + theta0 + ' + ' + theta1.toFixed(3) + 'x', 16, 22);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('new house, 900 sq ft: ŷ = ' + Math.round(hyp(900)), 16, 42);

  // Axes, with a few values.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T - 6); ctx.lineTo(L, B); ctx.lineTo(R + 4, B);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [1000, 2000, 3000].forEach(function (v) { ctx.fillText(String(v), px(v), B + 16); });
  ctx.textAlign = 'right';
  [0, 250, 500].forEach(function (v) { ctx.fillText(String(v), L - 6, py(v) + 4); });
  ctx.fillText('size', R + 4, B - 8);
  ctx.textAlign = 'left';
  ctx.fillText('price', L + 6, T - 2);

  // The houses.
  ctx.fillStyle = DOT;
  for (var i = 0; i < sizes.length; i++) {
    ctx.beginPath();
    ctx.arc(px(sizes[i]), py(prices[i]), 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // The line, drawn from size 0 to 3000 and cut off at the top of the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(L, T - 6, R - L + 4, B - T + 6);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(0), py(hyp(0)));
  ctx.lineTo(px(3000), py(hyp(3000)));
  ctx.stroke();
  ctx.restore();

  // Where the line meets the price axis: theta0, the intercept.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(L, py(theta0), 4, 0, Math.PI * 2);
  ctx.stroke();

  // The new house, a hollow dot on the line at size 900.
  var ny = py(hyp(900));
  if (ny >= T - 6) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px(900), ny, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = TEXT;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('new', px(900), ny < T + 20 ? ny + 20 : ny - 10);
  }

  // The sliders.
  sliders.forEach(function (s) {
    var f = (s.get() - s.min) / (s.max - s.min);
    var x = TX0 + f * (TX1 - TX0);
    ctx.textAlign = 'left';
    ctx.fillStyle = TEXT;
    // theta with its number written lower and smaller, as a subscript
    ctx.font = '15px monospace';
    ctx.fillText('θ', 16, s.y + 5);
    ctx.font = '12px monospace';
    ctx.fillText(s.sub, 26, s.y + 9);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(TX0, s.y); ctx.lineTo(TX1, s.y);
    ctx.stroke();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(TX0, s.y); ctx.lineTo(x, s.y);
    ctx.stroke();
    ctx.fillStyle = LINE;
    ctx.beginPath();
    ctx.arc(x, s.y, active === s ? 11 : 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = DIM;
    ctx.font = '12px monospace';
    ctx.fillText(String(s.min), TX0 - 4, s.y + 24);
    ctx.textAlign = 'right';
    ctx.fillText(String(s.max), TX1 + 4, s.y + 24);
  });
}

draw();
```
