=== step
```js canvas title="One update at a time" size=340x504 hide-code
// Gradient descent on the cost curve of the five deliveries,
// J = (t - 2)^2 + 1, where t is the slope of a line through the point
// (3, 7). The reader sets the learning rate and presses "step". Each press
// applies the update rule once: t = t - rate * (slope of J at t).
var RMIN = 0.05, RMAX = 1.2, RSTEP = 0.05;
var rate = 0.25;
var path = [0];   // every value of t so far; the walk starts at t = 0

function cost(t) { return (t - 2) * (t - 2) + 1; }
function slopeOfJ(t) { return 2 * (t - 2); }

// Layout, in canvas units: the numbers, the cost curve, the deliveries,
// the track for the learning rate, and two rows of buttons.
var LX = 30, LW = 294;
var PT = 78, PH = 110;       // cost curve: t from -1.5 to 5.5, J from 0 to 10
var DT = 222, DH = 96;       // deliveries: 0 to 6 km, 0 to 14 minutes
var TRACK = 374;             // the slider track
var BY1 = 400, BY2 = 452, BH = 44;
var TMIN = -1.5, TMAX = 5.5, JMAX = 10, YMAX = 14;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(t) { return LX + (t - TMIN) / (TMAX - TMIN) * LW; }
function py(j) { return PT + PH - j / JMAX * PH; }
function dx(km) { return LX + km / 6 * LW; }
function dy(min) { return DT + DH - min / YMAX * DH; }
function trackX(r) { return 30 + (r - RMIN) / (RMAX - RMIN) * (w - 60); }

function now() { return path[path.length - 1]; }
// The walk has left for good once the cost is past a million.
function lost() { return cost(now()) > 1e6; }

// A new learning rate starts the walk again from t = 0.
function setRate(v) {
  v = Math.round(v / RSTEP) * RSTEP;
  v = Math.max(RMIN, Math.min(RMAX, v));
  v = Math.round(v * 100) / 100;
  if (v !== rate) { rate = v; path = [0]; }
}
function step() {
  if (lost()) return;
  var t = now();
  path.push(t - rate * slopeOfJ(t)); // the update rule
}

var buttons = [
  { label: 'lower',       act: function () { setRate(rate - RSTEP); }, x: 12,  y: BY1, w: 152 },
  { label: 'higher',      act: function () { setRate(rate + RSTEP); }, x: 176, y: BY1, w: 152 },
  { label: 'start again', act: function () { path = [0]; },            x: 12,  y: BY2, w: 152 },
  { label: 'step',        act: step,                                   x: 176, y: BY2, w: 152 },
];
function isOff(b) {
  if (b.label === 'lower') return rate <= RMIN;
  if (b.label === 'higher') return rate >= RMAX;
  if (b.label === 'start again') return path.length === 1;
  return lost();
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 20; }
function rateAt(pos) { return RMIN + (pos.x - 30) / (w - 60) * (RMAX - RMIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setRate(rateAt(pos));
    draw();
    return;
  }
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!isOff(b)) b.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setRate(rateAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a >= 100000) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  return v.toFixed(2);
}

// What the last step did, in words.
function say() {
  if (path.length === 1) return 'start: the flat line. Tap step.';
  if (lost()) return 'J has grown without limit: start again';
  var t = now(), before = path[path.length - 2];
  var fall = cost(before) - cost(t);
  var passed = (before - 2) * (t - 2) < 0;
  if (Math.abs(t - 2) < 0.005) return 'at the lowest point: slope of J is 0';
  if (fall < 0) return 'jumped past, and J rose by ' + show(-fall);
  if (fall === 0) return 'jumped past, to the same height';
  if (passed) return 'jumped past, and J fell by ' + show(fall);
  return 'J fell by ' + (fall < 0.005 ? 'less than 0.01' : show(fall));
}

function draw() {
  var t = now(), j = cost(t), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('rate ' + rate.toFixed(2), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + (path.length - 1), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText("line's slope " + show(t), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('J ' + show(j), w - 16, 44);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 64);

  // The axes of both plots.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.moveTo(LX, DT + DH + 0.5); ctx.lineTo(LX + LW, DT + DH + 0.5);
  ctx.moveTo(LX + 0.5, DT + DH); ctx.lineTo(LX + 0.5, DT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 3; i++) ctx.fillText(String(i), px(i), PT + PH + 15);
  for (i = 1; i <= 5; i++) ctx.fillText(String(i), dx(i), DT + DH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText('10', LX - 5, dy(10) + 4);
  ctx.fillText("line's slope", LX + LW, PT + PH + 15);
  ctx.fillText('km', LX + LW, DT + DH + 15);
  ctx.textAlign = 'center';
  ctx.fillText('cost J', px(2), PT + 8);
  ctx.textAlign = 'left';
  ctx.fillText('minutes', LX + 6, DT + 8);

  // The cost curve and the path, cut off at the edges of the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = TMIN; s <= TMAX + 0.001; s += 0.05) {
    if (s === TMIN) ctx.moveTo(px(s), py(cost(s)));
    else ctx.lineTo(px(s), py(cost(s)));
  }
  ctx.stroke();
  // A straight line for each step, from the old point to the new one. Only
  // the last 40 steps are drawn, and far points are pulled in so the
  // browser is not asked to draw at huge coordinates.
  var first = Math.max(0, path.length - 41);
  function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = first; i < path.length; i++) {
    var x = px(near(path[i], -50, 50)), y = py(near(cost(path[i]), 0, 500));
    if (i === first) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = TEXT;
  for (i = first; i < path.length - 1; i++) {
    ctx.beginPath();
    ctx.arc(px(near(path[i], -50, 50)), py(near(cost(path[i]), 0, 500)), 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(px(near(t, -50, 50)), py(near(j, 0, 500)), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The deliveries, the starting line (dashed) and the line as it is now.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, DT, LW, DH);
  ctx.clip();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(dx(0), dy(7)); ctx.lineTo(dx(6), dy(7));
  ctx.stroke();
  ctx.setLineDash([]);
  var tt = near(t, -1000, 1000);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(dx(0), dy(7 - 3 * tt)); ctx.lineTo(dx(6), dy(7 + 3 * tt));
  ctx.stroke();
  ctx.restore();
  var xs = [1, 2, 3, 4, 5], ys = [4, 3, 7, 11, 10];
  ctx.fillStyle = TEXT;
  for (i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(dx(xs[i]), dy(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // The slider: a track for the learning rate, with a knob at its value.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('learning rate', 16, TRACK - 18);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(RMIN), TRACK);
  ctx.lineTo(trackX(RMAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(rate), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = isOff(b);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

draw();
```
