=== degree
```js canvas title="Change the degree, watch both errors" size=340x412 hide-code
// Ten training rows and ten test rows, made up: a wave with noise added.
var trainX = [0.03, 0.12, 0.23, 0.33, 0.44, 0.56, 0.62, 0.76, 0.82, 0.95];
var trainY = [0.73, 0.48, 1.10, 0.98, 0.66, -0.89, -0.69, -0.75, -1.21, -0.38];
var testX = [0.06, 0.17, 0.24, 0.37, 0.46, 0.53, 0.68, 0.77, 0.83, 0.95];
var testY = [0.69, 1.12, 1.24, 0.86, 0.09, -0.01, -0.76, -1.35, -0.58, -0.35];

// Fit a polynomial of the given degree to the training rows by least
// squares, with the ridge penalty lambda on every weight but the first.
// x is first moved to the range -1 to 1, so its powers stay small.
// Returns the weights theta[0] to theta[degree].
function fit(degree, lambda) {
  var n = trainX.length, m = degree + 1, A = [], b = [], r, c, k, i;
  for (r = 0; r < m; r++) { A.push([]); b.push(0); for (c = 0; c < m; c++) A[r].push(0); }
  for (i = 0; i < n; i++) {
    var t = 2 * trainX[i] - 1, p = [1];
    for (k = 1; k < m; k++) p.push(p[k - 1] * t);       // 1, t, t squared, ...
    for (r = 0; r < m; r++) {
      b[r] += p[r] * trainY[i] / n;
      for (c = 0; c < m; c++) A[r][c] += p[r] * p[c] / n;
    }
  }
  for (k = 1; k < m; k++) A[k][k] += lambda;            // the penalty, not on theta[0]
  // Solve A theta = b by elimination, taking the largest pivot each time.
  for (c = 0; c < m; c++) {
    var best = c;
    for (r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[best][c])) best = r;
    var rowA = A[c]; A[c] = A[best]; A[best] = rowA;
    var rowB = b[c]; b[c] = b[best]; b[best] = rowB;
    for (r = c + 1; r < m; r++) {
      var f = A[r][c] / A[c][c];
      b[r] -= f * b[c];
      for (k = c; k < m; k++) A[r][k] -= f * A[c][k];
    }
  }
  var theta = [];
  for (r = m - 1; r >= 0; r--) {
    var s = b[r];
    for (k = r + 1; k < m; k++) s -= A[r][k] * theta[k];
    theta[r] = s / A[r][r];
  }
  return theta;
}

// The model's prediction at x.
function predict(theta, x) {
  var t = 2 * x - 1, s = 0;
  for (var k = theta.length - 1; k >= 0; k--) s = s * t + theta[k];
  return s;
}

// Mean squared error of the model on a set of rows.
function error(theta, xs, ys) {
  var sum = 0;
  for (var i = 0; i < xs.length; i++) { var miss = ys[i] - predict(theta, xs[i]); sum += miss * miss; }
  return sum / xs.length;
}

// The largest weight, leaving out theta[0].
function largest(theta) {
  var big = 0;
  for (var k = 1; k < theta.length; k++) big = Math.max(big, Math.abs(theta[k]));
  return big;
}

// One model for each stop of the slider: degrees 1 to 9, no penalty.
var NAME = 'degree', STOPS = 9, START = 0, FAINT = null;
var LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
var models = LABELS.map(function (label, i) {
  var theta = fit(i + 1, 0);
  return { theta: theta, train: error(theta, trainX, trainY), test: error(theta, testX, testY), big: largest(theta) };
});
var stop = START;

// Layout, in canvas units: numbers on top, the fit, the error chart,
// then the slider and the buttons.
var LX = 16, LW = w - 32;
var PT = 56, PH = 130;                    // the fit: x from 0 to 1, y from -1.7 to 1.7
var ET = 212, EH = 64;                    // the error chart: 0 to 0.85
var TRACK = 318;                          // the slider track
var BY = h - 60, BH = 54;                 // the buttons, 54 tall so a tap target stays 44 px at 320 wide

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x * LW; }
function py(y) { return PT + PH / 2 - y * PH / 3.4; }
function stopX(i) { return 30 + i / (STOPS - 1) * (w - 60); }
function errY(e) { return ET + EH - Math.min(e, 0.85) / 0.85 * EH; }

var buttons = [
  { label: 'less',  act: function () { setStop(stop - 1); }, x: 16,  w: 92 },
  { label: 'reset', act: function () { setStop(START); },    x: 124, w: 92 },
  { label: 'more',  act: function () { setStop(stop + 1); }, x: 232, w: 92 },
];

function setStop(i) { stop = Math.max(0, Math.min(STOPS - 1, Math.round(i))); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// The track takes taps in a band 54 units tall, 44 px at 320 wide.
function onTrack(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 26; }
function stopAt(pos) { return (pos.x - 30) / (w - 60) * (STOPS - 1); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setStop(stopAt(pos));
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
  setStop(stopAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// A curve of the model across the plot, cut off at the plot's edges.
function curve(theta, colour, width) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  for (var i = 0; i <= 200; i++) {
    var x = i / 200, y = Math.max(-9, Math.min(9, predict(theta, x)));
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();
}

function draw() {
  var m = models[stop];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(NAME + ' ' + LABELS[stop], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.font = '13px monospace';
  ctx.fillText('largest weight ' + (m.big < 10 ? m.big.toFixed(1) : m.big.toFixed(0)), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('training error ' + m.train.toFixed(2), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillStyle = NOW;
  ctx.fillText('test error ' + m.test.toFixed(2), w - 16, 44);

  // The fit plot: its frame, the true pattern (dotted), then the model.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(LX + 0.5, PT + 0.5, LW - 1, PH - 1);
  ctx.strokeStyle = DIM;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  for (var i = 0; i <= 100; i++) {
    var x = i / 100, y = Math.sin(2 * Math.PI * x);
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.setLineDash([]);
  if (FAINT) curve(FAINT, OFF, 1.5);
  curve(m.theta, LINE, 2);

  // Test rows are rings, training rows are filled dots.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  for (var i = 0; i < testX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(testX[i]), py(testY[i]), 3.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = TEXT;
  for (var i = 0; i < trainX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(trainX[i]), py(trainY[i]), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The error chart: one point per stop of the slider, for each error.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('error at every ' + NAME, 16, ET - 6);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, ET + EH + 0.5); ctx.lineTo(w - 16, ET + EH + 0.5);
  ctx.stroke();
  [['train', LINE], ['test', NOW]].forEach(function (pair) {
    ctx.strokeStyle = pair[1];
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i < STOPS; i++) {
      if (i === 0) ctx.moveTo(stopX(i), errY(models[i][pair[0]])); else ctx.lineTo(stopX(i), errY(models[i][pair[0]]));
    }
    ctx.stroke();
    ctx.fillStyle = pair[1];
    ctx.beginPath();
    ctx.arc(stopX(stop), errY(m[pair[0]]), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  // A thin line marks the current stop in the chart.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(stopX(stop) + 0.5, ET); ctx.lineTo(stopX(stop) + 0.5, ET + EH);
  ctx.stroke();
  ctx.setLineDash([]);

  // The slider: a track with a knob at the current stop, and its ends named.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(stopX(0), TRACK);
  ctx.lineTo(stopX(STOPS - 1), TRACK);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(stopX(stop), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText(LABELS[0], 16, TRACK - 16);
  ctx.textAlign = 'right';
  ctx.fillText(LABELS[STOPS - 1], w - 16, TRACK - 16);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && stop <= 0) || (b.label === 'more' && stop >= STOPS - 1);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 32);
  });
}

draw();
```

=== strength
```js canvas title="Change lambda, watch both errors" size=340x412 hide-code
// Ten training rows and ten test rows, made up: a wave with noise added.
var trainX = [0.03, 0.12, 0.23, 0.33, 0.44, 0.56, 0.62, 0.76, 0.82, 0.95];
var trainY = [0.73, 0.48, 1.10, 0.98, 0.66, -0.89, -0.69, -0.75, -1.21, -0.38];
var testX = [0.06, 0.17, 0.24, 0.37, 0.46, 0.53, 0.68, 0.77, 0.83, 0.95];
var testY = [0.69, 1.12, 1.24, 0.86, 0.09, -0.01, -0.76, -1.35, -0.58, -0.35];

// Fit a polynomial of the given degree to the training rows by least
// squares, with the ridge penalty lambda on every weight but the first.
// x is first moved to the range -1 to 1, so its powers stay small.
// Returns the weights theta[0] to theta[degree].
function fit(degree, lambda) {
  var n = trainX.length, m = degree + 1, A = [], b = [], r, c, k, i;
  for (r = 0; r < m; r++) { A.push([]); b.push(0); for (c = 0; c < m; c++) A[r].push(0); }
  for (i = 0; i < n; i++) {
    var t = 2 * trainX[i] - 1, p = [1];
    for (k = 1; k < m; k++) p.push(p[k - 1] * t);       // 1, t, t squared, ...
    for (r = 0; r < m; r++) {
      b[r] += p[r] * trainY[i] / n;
      for (c = 0; c < m; c++) A[r][c] += p[r] * p[c] / n;
    }
  }
  for (k = 1; k < m; k++) A[k][k] += lambda;            // the penalty, not on theta[0]
  // Solve A theta = b by elimination, taking the largest pivot each time.
  for (c = 0; c < m; c++) {
    var best = c;
    for (r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[best][c])) best = r;
    var rowA = A[c]; A[c] = A[best]; A[best] = rowA;
    var rowB = b[c]; b[c] = b[best]; b[best] = rowB;
    for (r = c + 1; r < m; r++) {
      var f = A[r][c] / A[c][c];
      b[r] -= f * b[c];
      for (k = c; k < m; k++) A[r][k] -= f * A[c][k];
    }
  }
  var theta = [];
  for (r = m - 1; r >= 0; r--) {
    var s = b[r];
    for (k = r + 1; k < m; k++) s -= A[r][k] * theta[k];
    theta[r] = s / A[r][r];
  }
  return theta;
}

// The model's prediction at x.
function predict(theta, x) {
  var t = 2 * x - 1, s = 0;
  for (var k = theta.length - 1; k >= 0; k--) s = s * t + theta[k];
  return s;
}

// Mean squared error of the model on a set of rows.
function error(theta, xs, ys) {
  var sum = 0;
  for (var i = 0; i < xs.length; i++) { var miss = ys[i] - predict(theta, xs[i]); sum += miss * miss; }
  return sum / xs.length;
}

// The largest weight, leaving out theta[0].
function largest(theta) {
  var big = 0;
  for (var k = 1; k < theta.length; k++) big = Math.max(big, Math.abs(theta[k]));
  return big;
}

// One model for each stop of the slider: always degree 9, with the
// strength of the penalty, lambda, growing ten times at every stop.
var NAME = 'lambda', STOPS = 11, START = 0;
var LAMBDAS = [0, 1e-7, 1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 1, 10, 100];
var LABELS = ['0', '1e-7', '1e-6', '1e-5', '0.0001', '0.001', '0.01', '0.1', '1', '10', '100'];
var models = LAMBDAS.map(function (lambda) {
  var theta = fit(9, lambda);
  return { theta: theta, train: error(theta, trainX, trainY), test: error(theta, testX, testY), big: largest(theta) };
});
var FAINT = models[0].theta;              // the fit with no penalty, drawn faintly
var stop = START;

// Layout, in canvas units: numbers on top, the fit, the error chart,
// then the slider and the buttons.
var LX = 16, LW = w - 32;
var PT = 56, PH = 130;                    // the fit: x from 0 to 1, y from -1.7 to 1.7
var ET = 212, EH = 64;                    // the error chart: 0 to 0.85
var TRACK = 318;                          // the slider track
var BY = h - 60, BH = 54;                 // the buttons, 54 tall so a tap target stays 44 px at 320 wide

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x * LW; }
function py(y) { return PT + PH / 2 - y * PH / 3.4; }
function stopX(i) { return 30 + i / (STOPS - 1) * (w - 60); }
function errY(e) { return ET + EH - Math.min(e, 0.85) / 0.85 * EH; }

var buttons = [
  { label: 'less',  act: function () { setStop(stop - 1); }, x: 16,  w: 92 },
  { label: 'reset', act: function () { setStop(START); },    x: 124, w: 92 },
  { label: 'more',  act: function () { setStop(stop + 1); }, x: 232, w: 92 },
];

function setStop(i) { stop = Math.max(0, Math.min(STOPS - 1, Math.round(i))); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// The track takes taps in a band 54 units tall, 44 px at 320 wide.
function onTrack(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 26; }
function stopAt(pos) { return (pos.x - 30) / (w - 60) * (STOPS - 1); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setStop(stopAt(pos));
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
  setStop(stopAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// A curve of the model across the plot, cut off at the plot's edges.
function curve(theta, colour, width) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  for (var i = 0; i <= 200; i++) {
    var x = i / 200, y = Math.max(-9, Math.min(9, predict(theta, x)));
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();
}

function draw() {
  var m = models[stop];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(NAME + ' ' + LABELS[stop], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.font = '13px monospace';
  ctx.fillText('largest weight ' + (m.big < 10 ? m.big.toFixed(1) : m.big.toFixed(0)), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('training error ' + m.train.toFixed(2), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillStyle = NOW;
  ctx.fillText('test error ' + m.test.toFixed(2), w - 16, 44);

  // The fit plot: its frame, the true pattern (dotted), then the model.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(LX + 0.5, PT + 0.5, LW - 1, PH - 1);
  ctx.strokeStyle = DIM;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  for (var i = 0; i <= 100; i++) {
    var x = i / 100, y = Math.sin(2 * Math.PI * x);
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.setLineDash([]);
  if (FAINT) curve(FAINT, OFF, 1.5);
  curve(m.theta, LINE, 2);

  // Test rows are rings, training rows are filled dots.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  for (var i = 0; i < testX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(testX[i]), py(testY[i]), 3.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = TEXT;
  for (var i = 0; i < trainX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(trainX[i]), py(trainY[i]), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The error chart: one point per stop of the slider, for each error.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('error at every ' + NAME, 16, ET - 6);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, ET + EH + 0.5); ctx.lineTo(w - 16, ET + EH + 0.5);
  ctx.stroke();
  [['train', LINE], ['test', NOW]].forEach(function (pair) {
    ctx.strokeStyle = pair[1];
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i < STOPS; i++) {
      if (i === 0) ctx.moveTo(stopX(i), errY(models[i][pair[0]])); else ctx.lineTo(stopX(i), errY(models[i][pair[0]]));
    }
    ctx.stroke();
    ctx.fillStyle = pair[1];
    ctx.beginPath();
    ctx.arc(stopX(stop), errY(m[pair[0]]), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  // A thin line marks the current stop in the chart.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(stopX(stop) + 0.5, ET); ctx.lineTo(stopX(stop) + 0.5, ET + EH);
  ctx.stroke();
  ctx.setLineDash([]);

  // The slider: a track with a knob at the current stop, and its ends named.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(stopX(0), TRACK);
  ctx.lineTo(stopX(STOPS - 1), TRACK);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(stopX(stop), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText(LABELS[0], 16, TRACK - 16);
  ctx.textAlign = 'right';
  ctx.fillText(LABELS[STOPS - 1], w - 16, TRACK - 16);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && stop <= 0) || (b.label === 'more' && stop >= STOPS - 1);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 32);
  });
}

draw();
```

