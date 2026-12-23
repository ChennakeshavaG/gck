=== trainlive
```js canvas title="One neuron, trained live" size=340x524 hide-code
// One linear neuron trained by batch gradient descent, as in the
// notebook: y_hat = w * x + b on standardized horsepower (x) and MPG (y),
// loss = mean of squared errors (no half), update w = w - rate * dw.
// The 34 cars are made up, with the shape of the Auto MPG data.
var CARS = [[51,37],[52,36],[55,38],[57,36],[61,35],[69,26],[71,30],[71,31],
  [72,24],[75,30],[76,29],[82,27],[82,28],[87,28],[89,23],[91,28],[97,27],
  [100,23],[102,21],[104,17],[105,34],[107,24],[108,19],[126,12],[132,24],
  [138,19],[148,19],[154,13],[156,13],[158,10],[186,18],[199,15],[227,14],[229,14]];
var RATES = [0.001, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 1, 1.05, 1.2, 1.5];
var ri = 4;          // the index of 0.05, the notebook's rate
var MAXE = 200;      // the notebook trains for 200 epochs

// Standardize both columns: subtract the mean, divide by the standard
// deviation (the population one, as StandardScaler does).
function stats(v) {
  var m = 0, s = 0, i;
  for (i = 0; i < v.length; i++) m += v[i];
  m /= v.length;
  for (i = 0; i < v.length; i++) s += (v[i] - m) * (v[i] - m);
  return { m: m, s: Math.sqrt(s / v.length) };
}
var HP = CARS.map(function (c) { return c[0]; });
var MPG = CARS.map(function (c) { return c[1]; });
var SX = stats(HP), SY = stats(MPG);
var XS = HP.map(function (v) { return (v - SX.m) / SX.s; });
var YS = MPG.map(function (v) { return (v - SY.m) / SY.s; });
var N = XS.length;

// The lowest MSE a straight line can reach: 1 - r^2, r = mean of x * y.
var R = 0;
for (var k = 0; k < N; k++) R += XS[k] * YS[k] / N;
var FLOOR = 1 - R * R;

var wt, bs, hist, ws;  // weight, bias, MSE after each epoch, weight after each epoch
function rate() { return RATES[ri]; }
function loss(wt, bs) {
  var s = 0;
  for (var i = 0; i < N; i++) { var e = YS[i] - (wt * XS[i] + bs); s += e * e; }
  return s / N;
}
function reset() { wt = 0; bs = 0; hist = [loss(0, 0)]; ws = [0]; }
function epochs() { return hist.length - 1; }
function lost() { return hist[hist.length - 1] > 1e6; }

// One epoch: every row's error, the two gradients, one update.
function epoch() {
  var dw = 0, db = 0;
  for (var i = 0; i < N; i++) {
    var e = YS[i] - (wt * XS[i] + bs);   // target minus prediction
    dw += -2 * e * XS[i] / N;
    db += -2 * e / N;
  }
  wt -= rate() * dw;
  bs -= rate() * db;
  hist.push(loss(wt, bs));
  ws.push(wt);
}
function run(n) {
  for (var i = 0; i < n; i++) {
    if (epochs() >= MAXE || lost()) return;
    epoch();
  }
}
reset();

// Layout, in canvas units.
var LX = 40, LW = 284;
var PT = 82, PH = 150;      // cars: 40 to 240 horsepower, 0 to 45 MPG
var LT = 268, LH = 90;      // loss: epochs 0 to 200, MSE 0 to 1.2
var TRACK = 404;            // the learning-rate track
var BY1 = 424, BY2 = 474, BH = 44;
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(hp) { return LX + (hp - 40) / 200 * LW; }
function py(m) { return PT + PH - m / 45 * PH; }
function lx(e) { return LX + e / MAXE * LW; }
function ly(v) { return LT + LH - v / 1.2 * LH; }
function trackX(i) { return 30 + i / (RATES.length - 1) * (w - 60); }
function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
// The line in horsepower and MPG, from the standardized weight and bias.
function lineMpg(hp) { return SY.m + SY.s * (wt * (hp - SX.m) / SX.s + bs); }

function setRate(i) {
  i = near(i, 0, RATES.length - 1);
  if (i !== ri) { ri = i; reset(); }
}
var buttons = [
  { label: 'lower', act: function () { setRate(ri - 1); }, x: 12, y: BY1, w: 152 },
  { label: 'higher', act: function () { setRate(ri + 1); }, x: 176, y: BY1, w: 152 },
  { label: '1 epoch', act: function () { run(1); }, x: 12, y: BY2, w: 100 },
  { label: '20 epochs', act: function () { run(20); }, x: 120, y: BY2, w: 100 },
  { label: 'start again', act: reset, x: 228, y: BY2, w: 100 },
];
function isOff(bt) {
  if (bt.label === 'lower') return ri === 0;
  if (bt.label === 'higher') return ri === RATES.length - 1;
  if (bt.label === 'start again') return epochs() === 0;
  return epochs() >= MAXE || lost();
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
function onTrack(pos) { return pos.y > TRACK - 24 && pos.y < TRACK + 19; }
function indexAt(pos) { return Math.round((pos.x - 30) / (w - 60) * (RATES.length - 1)); }

var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setRate(indexAt(pos));
    draw();
    return;
  }
  var bt = buttons.find(function (bt) {
    return pos.x >= bt.x && pos.x <= bt.x + bt.w && pos.y >= bt.y && pos.y <= bt.y + BH;
  });
  if (!bt) return;   // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!isOff(bt)) bt.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setRate(indexAt(getPos(e)));
  draw();
}
function release() { dragging = false; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a < 0.0005) return '0.000';
  if (a >= 100000) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  return v.toFixed(3);
}
// What the last epoch did, in words.
function say() {
  var n = epochs();
  if (n === 0) return 'start: w = 0, b = 0, a flat line';
  if (lost()) return 'MSE grew without limit: start again';
  var last = hist[n], prev = hist[n - 1];
  if (last > prev + 1e-12) return 'MSE rose: the rate is too large';
  if (Math.abs(last - prev) < 1e-9 && Math.abs(ws[n] - ws[n - 1]) > 1e-6) return 'line swings back and forth, MSE stuck';
  if (prev - last < 1e-7) return 'converged: MSE stays at ' + last.toFixed(3);
  return 'MSE fell by ' + (prev - last < 0.0005 ? 'less than 0.001' : show(prev - last));
}

function draw() {
  var i, n = epochs();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('rate ' + rate(), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('epoch ' + n, w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('w ' + show(wt) + '  b ' + show(bs), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('MSE ' + show(hist[n]), w - 16, 44);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 66);
  // Axes of both panels.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.moveTo(LX, LT + LH + 0.5); ctx.lineTo(LX + LW, LT + LH + 0.5);
  ctx.moveTo(LX + 0.5, LT + LH); ctx.lineTo(LX + 0.5, LT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [50, 100, 150, 200].forEach(function (v) { ctx.fillText(String(v), px(v), PT + PH + 15); });
  [0, 100, 200].forEach(function (v) { ctx.fillText(String(v), lx(v), LT + LH + 15); });
  ctx.textAlign = 'right';
  [10, 20, 30, 40].forEach(function (v) { ctx.fillText(String(v), LX - 5, py(v) + 4); });
  ctx.fillText('1.0', LX - 5, ly(1) + 4);
  ctx.fillText('horsepower', LX + LW, PT + PH + 30);
  ctx.fillText('epoch', LX + LW, LT + LH + 30);
  ctx.textAlign = 'left';
  ctx.fillText('MPG', LX + 6, PT - 4);
  ctx.fillText('training MSE', LX + 6, LT - 4);
  // The cars, the starting line (dashed) and the line as it is now.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = DIM;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(px(40), py(SY.m)); ctx.lineTo(px(240), py(SY.m));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(40), py(near(lineMpg(40), -1000, 1000)));
  ctx.lineTo(px(240), py(near(lineMpg(240), -1000, 1000)));
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = TEXT;
  for (i = 0; i < N; i++) {
    ctx.beginPath();
    ctx.arc(px(HP[i]), py(MPG[i]), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // The loss curve, the lowest possible MSE (dashed) and the current point.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, LT - 6, LW + 6, LH + 6);
  ctx.clip();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(LX, ly(FLOOR)); ctx.lineTo(LX + LW, ly(FLOOR));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i <= n; i++) {
    var yy = ly(near(hist[i], 0, 10));
    if (i === 0) ctx.moveTo(lx(i), yy); else ctx.lineTo(lx(i), yy);
  }
  ctx.stroke();
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(lx(n), ly(near(hist[n], 0, 1.25)), 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // The learning-rate track: one tick per rate, a knob at the current one.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('learning rate: 0.001 to 1.5', 16, TRACK - 14);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(0), TRACK); ctx.lineTo(trackX(RATES.length - 1), TRACK);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = 0; i < RATES.length; i++) { ctx.moveTo(trackX(i), TRACK - 4); ctx.lineTo(trackX(i), TRACK + 4); }
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(ri), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  // The buttons.
  buttons.forEach(function (bt) {
    var off = isOff(bt);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(bt.x + 0.5, bt.y + 0.5, bt.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(bt.label, bt.x + bt.w / 2, bt.y + 27);
  });
}

draw();
```
