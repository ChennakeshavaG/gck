=== degree
```js canvas title="One slider for the degree, two errors" size=340x400 hide-code
// Six training houses (filled dots) and five new ones (rings, the
// validation set): size in
// thousands of square feet against price in lakhs. For each degree from
// 1 to 5 a polynomial is fitted to the six training houses by least
// squares, and scored on both sets.
var xs = [1, 2, 3, 4, 5, 6], ys = [22, 46, 59, 62, 75, 78];
var tx = [1.5, 2.5, 3.5, 4.5, 5.5], ty = [32, 46, 66, 72, 70];
var MIN = 1, MAX = 5;
var degree = 1;

// Solve the linear system A t = b by elimination. A is small: at most 6 by 6.
function solve(A, b) {
  var n = b.length, M = [];
  for (var i = 0; i < n; i++) M.push(A[i].concat([b[i]]));
  for (var c = 0; c < n; c++) {
    var p = c; // the row with the largest value in column c
    for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    var swap = M[c]; M[c] = M[p]; M[p] = swap;
    for (var r = 0; r < n; r++) {
      if (r === c) continue;
      var f = M[r][c] / M[c][c];
      for (var k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  var t = [];
  for (var i = 0; i < n; i++) t.push(M[i][n] / M[i][i]);
  return t;
}

// The columns of one row: 1, u, u squared, and so on, where u is the
// size measured from the middle of the range. That keeps the numbers small.
function columns(x, d) {
  var u = x - 3.5, row = [1];
  for (var j = 1; j <= d; j++) row.push(row[j - 1] * u);
  return row;
}

// Least squares: the parameters that solve (X^T X) theta = X^T y.
function fit(d) {
  var X = xs.map(function (x) { return columns(x, d); });
  var A = [], b = [];
  for (var a = 0; a <= d; a++) {
    A.push([]);
    for (var c = 0; c <= d; c++) {
      var s = 0;
      for (var i = 0; i < xs.length; i++) s += X[i][a] * X[i][c];
      A[a].push(s);
    }
    var t = 0;
    for (var i = 0; i < xs.length; i++) t += X[i][a] * ys[i];
    b.push(t);
  }
  return solve(A, b);
}

function predict(theta, x) {
  var row = columns(x, theta.length - 1), s = 0;
  for (var j = 0; j < theta.length; j++) s += theta[j] * row[j];
  return s;
}

// Root mean squared error of one fitted model on a set of rows.
function rmse(theta, px_, py_) {
  var s = 0;
  for (var i = 0; i < px_.length; i++) {
    var r = py_[i] - predict(theta, px_[i]);
    s += r * r;
  }
  return Math.sqrt(s / px_.length);
}

// Fit every degree once, and keep its two errors.
var models = [];
for (var d = MIN; d <= MAX; d++) {
  var theta = fit(d);
  models[d] = { theta: theta, train: rmse(theta, xs, ys), test: rmse(theta, tx, ty) };
}

// Layout, in canvas units: the plot, the small chart of the two errors,
// the slider under it, then the buttons.
var LX = 30, LW = 294, PT = 56, PH = 140;   // plot: size 0.5 to 6.5, price 10 to 90
var CT = 230, CH = 70;                      // chart: error 0 to 8
var TRACK = 328;                            // the slider track
var BY = h - 52, BH = 44;                   // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + (x - 0.5) / 6 * LW; }
function py(y) { return PT + PH - (y - 10) / 80 * PH; }
function degX(d) { return 60 + (d - MIN) / (MAX - MIN) * (w - 120); } // shared by chart and slider
function errY(e) { return CT + CH - e / 8 * CH; }

var buttons = [
  { label: 'less',  act: function () { setDegree(degree - 1); }, x: 16,  w: 92 },
  { label: 'reset', act: function () { setDegree(1); },          x: 124, w: 92 },
  { label: 'more',  act: function () { setDegree(degree + 1); }, x: 232, w: 92 },
];

function setDegree(d) { degree = Math.max(MIN, Math.min(MAX, Math.round(d))); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 18; }
function degreeAt(pos) { return MIN + (pos.x - 60) / (w - 120) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setDegree(degreeAt(pos));
    draw();
    return;
  }
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setDegree(degreeAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

function draw() {
  var m = models[degree];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('degree ' + degree, 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('training error ' + m.train.toFixed(1), 16, 44);
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('validation error ' + m.test.toFixed(1), w - 16, 44);

  // The axes of the plot.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 1; v <= 6; v++) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('50', LX - 5, py(50) + 4);
  ctx.textAlign = 'left';
  ctx.fillText('price', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The miss on each new house: from the ring to the curve, straight up or down.
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = NOW;
  for (var i = 0; i < tx.length; i++) {
    ctx.beginPath();
    ctx.moveTo(px(tx[i]) + 0.5, py(ty[i]));
    ctx.lineTo(px(tx[i]) + 0.5, py(predict(m.theta, tx[i])));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // The fitted curve.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = 0; s <= 120; s++) {
    var x = 0.5 + s / 120 * 6;
    var y = Math.max(-40, Math.min(140, predict(m.theta, x)));
    if (s === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();

  // The six training houses, filled, and the five new ones, as rings.
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  for (var i = 0; i < tx.length; i++) {
    ctx.beginPath();
    ctx.arc(px(tx[i]), py(ty[i]), 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // The small chart: both errors for every degree.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, CT + CH + 0.5); ctx.lineTo(LX + LW, CT + CH + 0.5);
  ctx.stroke();
  // The marker for the current degree.
  ctx.strokeStyle = LINE;
  ctx.beginPath();
  ctx.moveTo(degX(degree) + 0.5, CT - 4); ctx.lineTo(degX(degree) + 0.5, CT + CH);
  ctx.stroke();
  // Training error, dashed.
  ctx.strokeStyle = TEXT;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  for (var d = MIN; d <= MAX; d++) {
    if (d === MIN) ctx.moveTo(degX(d), errY(models[d].train)); else ctx.lineTo(degX(d), errY(models[d].train));
  }
  ctx.stroke();
  ctx.setLineDash([]);
  // Validation error, solid.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var d = MIN; d <= MAX; d++) {
    if (d === MIN) ctx.moveTo(degX(d), errY(models[d].test)); else ctx.lineTo(degX(d), errY(models[d].test));
  }
  ctx.stroke();
  for (var d = MIN; d <= MAX; d++) {
    ctx.fillStyle = TEXT;
    ctx.beginPath(); ctx.arc(degX(d), errY(models[d].train), 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = NOW;
    ctx.beginPath(); ctx.arc(degX(d), errY(models[d].test), 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  // The validation label sits above the last point, where it has room.
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('validation', w - 8, errY(models[5].test) - 10);
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('train', degX(5) + 10, errY(models[5].train) - 4);
  ctx.fillStyle = DIM;
  ctx.fillText('error', 16, CT + 8);

  // The slider: one stop for each degree, under the chart's points.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(degX(MIN), TRACK);
  ctx.lineTo(degX(MAX), TRACK);
  ctx.stroke();
  ctx.textAlign = 'center';
  for (var d = MIN; d <= MAX; d++) {
    ctx.fillStyle = DIM;
    ctx.beginPath(); ctx.arc(degX(d), TRACK, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(String(d), degX(d), TRACK - 12);
  }
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(degX(degree), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && degree <= MIN) || (b.label === 'more' && degree >= MAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  });
}

draw();
```
