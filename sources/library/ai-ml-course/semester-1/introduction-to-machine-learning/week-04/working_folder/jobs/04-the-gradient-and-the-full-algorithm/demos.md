=== scaling
```js canvas title="The same walk, unscaled and scaled" size=340x520 hide-code
// Gradient descent on the five deliveries, run twice from the same starting
// line and with the same learning rate. Upper map: distance in km. Lower
// map: distance standardized, z = (km - 3) / 1.414. Each map shows the cost
// as rings over the two parameters, and the path the parameters take.
var KM = [1, 2, 3, 4, 5], MIN = [4, 3, 7, 11, 10], N = 5;
var Z = KM.map(function (x) { return (x - 3) / Math.SQRT2; });
var RMIN = 0.05, RMAX = 1, RSTEP = 0.05;
var rate = 0.1;

// One walk: its feature column, where it starts, and every point so far.
function walk(xs, start, lowest) {
  return { xs: xs, start: start, lowest: lowest, path: [start] };
}
// Both starts are the same line, 10 - 1 x km, written for each column.
var raw = walk(KM, [10, -1], [1, 2]);
var std = walk(Z, [7, -Math.SQRT2], [7, 2 * Math.SQRT2]);

function cost(wk, p) {
  var s = 0;
  for (var i = 0; i < N; i++) {
    var e = p[0] + p[1] * wk.xs[i] - MIN[i];
    s += e * e;
  }
  return s / (2 * N);
}
function now(wk) { return wk.path[wk.path.length - 1]; }
// A walk has left for good once its cost is past a million.
function lost(wk) { return cost(wk, now(wk)) > 1e6; }

// One iteration: both slopes of J are measured at the old point, then both
// parameters change together.
function stepWalk(wk) {
  if (lost(wk)) return;
  var p = now(wk), g0 = 0, g1 = 0;
  for (var i = 0; i < N; i++) {
    var e = p[0] + p[1] * wk.xs[i] - MIN[i];
    g0 += e;
    g1 += e * wk.xs[i];
  }
  wk.path.push([p[0] - rate * g0 / N, p[1] - rate * g1 / N]);
}
function step(times) {
  for (var k = 0; k < times; k++) { stepWalk(raw); stepWalk(std); }
}
function again() { raw.path = [raw.start]; std.path = [std.start]; }
function steps() { return std.path.length - 1; }

// A new learning rate starts both walks again.
function setRate(v) {
  v = Math.round(v / RSTEP) * RSTEP;
  v = Math.max(RMIN, Math.min(RMAX, v));
  v = Math.round(v * 100) / 100;
  if (v !== rate) { rate = v; again(); }
}

// Layout, in canvas units. Both maps use one scale: 13.5 units for a
// change of 1 in a parameter, across and up.
var LX = 24, U = 13.5, AMIN = -10, AMAX = 12, LW = (AMAX - AMIN) * U;
var maps = [
  { wk: raw, title: 'distance in km', top: 72, lo: -1.6, hi: 5.4, h11: 1, h12: 3, h22: 11 },
  { wk: std, title: 'distance standardized', top: 212, lo: -2.2, hi: 7.4, h11: 1, h12: 0, h22: 1 },
];
var TRACK = 394, BY1 = 416, BY2 = 468, BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function mx(a) { return LX + (a - AMIN) * U; }
function my(m, b) { return m.top + (m.hi - b) * U; }
function trackX(r) { return 30 + (r - RMIN) / (RMAX - RMIN) * (w - 60); }

var buttons = [
  { label: 'lower',       act: function () { setRate(rate - RSTEP); }, x: 12,  y: BY1, w: 152 },
  { label: 'higher',      act: function () { setRate(rate + RSTEP); }, x: 176, y: BY1, w: 152 },
  { label: 'start again', act: again,                                  x: 12,  y: BY2, w: 104 },
  { label: 'step',        act: function () { step(1); },               x: 124, y: BY2, w: 92 },
  { label: '10 steps',    act: function () { step(10); },              x: 224, y: BY2, w: 104 },
];
function isOff(b) {
  if (b.label === 'lower') return rate <= RMIN;
  if (b.label === 'higher') return rate >= RMAX;
  if (b.label === 'start again') return steps() === 0;
  return steps() >= 2000;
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
function onTrack(pos) { return pos.y > TRACK - 20 && pos.y < TRACK + 18; }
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
// A walk has arrived when its cost is within 0.01 of the lowest cost, 1.
function arrived(wk) { return cost(wk, now(wk)) < 1.01; }

// Where the two walks stand, in words.
function say() {
  if (steps() === 0) return 'the same starting line. Tap step.';
  if (lost(raw)) return 'km: J grows without limit';
  if (arrived(raw) && arrived(std)) return 'both are at the lowest point';
  var up = raw.path.length > 1 &&
    cost(raw, now(raw)) > cost(raw, raw.path[raw.path.length - 2]);
  if (up) return 'km: J is rising. The rate is too large';
  if (arrived(std)) return 'standardized has arrived; km has not';
  return 'neither has arrived yet';
}

// The ring of cost c on a map: an ellipse whose shape comes from the
// three numbers h11, h12, h22 (the means of 1, x and x squared).
function ring(m, c) {
  var l11 = Math.sqrt(m.h11), l21 = m.h12 / l11;
  var l22 = Math.sqrt(m.h22 - l21 * l21);
  var r = Math.sqrt(2 * (c - 1));
  ctx.beginPath();
  for (var i = 0; i <= 72; i++) {
    var t = Math.PI * 2 * i / 72;
    var d1 = r * Math.sin(t) / l22;
    var d0 = (r * Math.cos(t) - l21 * d1) / l11;
    var x = mx(m.wk.lowest[0] + d0), y = my(m, m.wk.lowest[1] + d1);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function drawMap(m) {
  var wk = m.wk, base = my(m, m.lo), i;
  // Axes and their numbers.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, base + 0.5); ctx.lineTo(LX + LW, base + 0.5);
  ctx.moveTo(LX + 0.5, base); ctx.lineTo(LX + 0.5, m.top);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [-10, 0, 10].forEach(function (a) { ctx.fillText(String(a), mx(a), base + 15); });
  ctx.textAlign = 'right';
  [0, 4].forEach(function (b) { ctx.fillText(String(b), LX - 5, my(m, b) + 4); });
  ctx.textAlign = 'center';
  ctx.fillText('intercept', mx(5), base + 15);

  // Rings, lowest point and path, cut off at the edges of the map.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, m.top, LW, base - m.top);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  [2, 5, 10].forEach(function (c) { ring(m, c); });
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(mx(wk.lowest[0]), my(m, wk.lowest[1]), 3, 0, Math.PI * 2);
  ctx.fill();
  // Far points are pulled in so the browser is not asked to draw at huge
  // coordinates.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i < wk.path.length; i++) {
    var x = mx(near(wk.path[i][0], -200, 200)), y = my(m, near(wk.path[i][1], -200, 200));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  var p = now(wk);
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(mx(near(p[0], -200, 200)), my(m, near(p[1], -200, 200)), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The title and the cost now, in a row above the map.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(m.title, 16, m.top - 8);
  ctx.textAlign = 'right';
  ctx.fillStyle = NOW;
  ctx.font = '15px monospace';
  ctx.fillText('J ' + show(cost(wk, p)), w - 16, m.top - 8);
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.textAlign = 'left';
  ctx.fillText('rate ' + rate.toFixed(2), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + steps(), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 42);

  maps.forEach(drawMap);

  // The slider: a track for the learning rate, with a knob at its value.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('learning rate', 16, TRACK - 16);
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
