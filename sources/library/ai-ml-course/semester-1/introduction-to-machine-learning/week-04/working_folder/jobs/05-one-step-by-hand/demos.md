=== steps
```js canvas title="More steps on the three patients" size=340x408 hide-code
// Gradient descent on the three patients, from the given starting values:
// intercept 5, both weights -0.03. Three walks can be chosen: the given
// learning rate 0.02, a much smaller rate, and standardized columns.
var BMI = [35, 25, 30], DIA = [80, 80, 100], RISK = [1.81, 1.22, 1.71], N = 3;

// Mean and standard deviation of a column, for standardizing it.
function mean(a) { return (a[0] + a[1] + a[2]) / N; }
function sd(a) {
  var m = mean(a), s = 0;
  for (var i = 0; i < N; i++) s += (a[i] - m) * (a[i] - m);
  return Math.sqrt(s / N);
}
var M1 = mean(BMI), S1 = sd(BMI), M2 = mean(DIA), S2 = sd(DIA);
var Z1 = BMI.map(function (v) { return (v - M1) / S1; });
var Z2 = DIA.map(function (v) { return (v - M2) / S2; });

// Each walk: its two feature columns, its rate, and its starting point.
// The scaled walk starts on the same plane, written for the new columns.
var walks = [
  { label: 'rate 0.02', x1: BMI, x2: DIA, rate: 0.02, start: [5, -0.03, -0.03], scaled: false },
  { label: 'rate 0.0001', x1: BMI, x2: DIA, rate: 0.0001, start: [5, -0.03, -0.03], scaled: false },
  { label: 'scaled', x1: Z1, x2: Z2, rate: 0.5,
    start: [5 - 0.03 * M1 - 0.03 * M2, -0.03 * S1, -0.03 * S2], scaled: true },
];
var wk = walks[0];
var theta, costs;

function cost(t) {
  var s = 0;
  for (var i = 0; i < N; i++) {
    var e = t[0] + t[1] * wk.x1[i] + t[2] * wk.x2[i] - RISK[i];
    s += e * e;
  }
  return s / (2 * N);
}
function again() { theta = wk.start.slice(); costs = [cost(theta)]; }
function choose(k) { wk = walks[k]; again(); }
function steps() { return costs.length - 1; }
function lost() { return costs[costs.length - 1] > 1e12; }

// One iteration: the three errors come from the old parameters, then all
// three parameters change together.
function stepOnce() {
  if (lost() || steps() >= 200) return;
  var g = [0, 0, 0];
  for (var i = 0; i < N; i++) {
    var e = theta[0] + theta[1] * wk.x1[i] + theta[2] * wk.x2[i] - RISK[i];
    g[0] += e;
    g[1] += e * wk.x1[i];
    g[2] += e * wk.x2[i];
  }
  theta = theta.map(function (t, j) { return t - wk.rate * g[j] / N; });
  costs.push(cost(theta));
}
function step(times) { for (var k = 0; k < times; k++) stepOnce(); }

// The parameters for the columns as measured, whichever walk is running.
function measured() {
  if (!wk.scaled) return theta;
  return [theta[0] - theta[1] * M1 / S1 - theta[2] * M2 / S2, theta[1] / S1, theta[2] / S2];
}

again();

// Layout, in canvas units.
var CL = 52, CR = 328, CT = 170, CB = 286, BY1 = 304, BY2 = 356, BH = 44;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

var buttons = [
  { label: 'rate 0.02',   act: function () { choose(0); }, pick: 0, x: 12,  y: BY1, w: 100 },
  { label: 'rate 0.0001', act: function () { choose(1); }, pick: 1, x: 120, y: BY1, w: 116 },
  { label: 'scaled',      act: function () { choose(2); }, pick: 2, x: 244, y: BY1, w: 84 },
  { label: 'start again', act: again,                      x: 12,  y: BY2, w: 116 },
  { label: 'step',        act: function () { step(1); },   x: 136, y: BY2, w: 84 },
  { label: '10 steps',    act: function () { step(10); },  x: 228, y: BY2, w: 100 },
];
function isOff(b) {
  if (b.pick !== undefined) return false;
  if (b.label === 'start again') return steps() === 0;
  return lost() || steps() >= 200;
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
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!isOff(b)) b.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a >= 1e6) return v.toExponential(2);
  if (a >= 100) return v.toFixed(1);
  return v.toFixed(4);
}
// The label of a power of ten on the chart's scale.
function power(k) {
  if (k >= 0 && k <= 4) return String(Math.pow(10, k));
  if (k < 0 && k >= -4) return (1 / Math.pow(10, -k)).toFixed(-k);
  return '1e' + k;
}
// The chart plots the power of ten of J; a cost of 0 is drawn at the floor.
function lg(c) { return Math.max(-8, Math.log(c) / Math.LN10); }

// Where the walk stands, in words.
function say() {
  var k = costs.length - 1;
  if (k === 0) return 'the starting values. Tap step.';
  if (lost()) return 'J grows without limit';
  if (costs[k] > costs[k - 1]) return 'J rose: the step was too long';
  if (costs[k] < 0.0001) return 'the plane meets all three rows';
  if (costs[k] > costs[k - 1] * 0.99) return 'J is falling, very slowly';
  return 'J is falling';
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var k = steps(), i;

  // The walk and the step count, then the message.
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.textAlign = 'left';
  ctx.fillText(wk.label, 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + k, w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 42);

  // The three parameters and the cost.
  var t = measured();
  var names = ['intercept', 'BMI weight', 'diastolic weight'];
  for (i = 0; i < 3; i++) {
    ctx.fillStyle = DIM;
    ctx.textAlign = 'left';
    ctx.fillText(names[i], 16, 66 + 20 * i);
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'right';
    ctx.fillText(show(t[i]), w - 16, 66 + 20 * i);
  }
  ctx.font = '15px monospace';
  ctx.fillStyle = NOW;
  ctx.textAlign = 'left';
  ctx.fillText('cost J', 16, 132);
  ctx.textAlign = 'right';
  ctx.fillText(show(costs[k]), w - 16, 132);

  // The chart: J after each step, on a scale of powers of ten.
  var lo = Infinity, hi = -Infinity;
  for (i = 0; i <= k; i++) { lo = Math.min(lo, lg(costs[i])); hi = Math.max(hi, lg(costs[i])); }
  lo = Math.floor(lo); hi = Math.ceil(hi);
  if (hi === lo) hi = lo + 1;
  function px(i) { return CL + 8 + (k === 0 ? 0 : i * Math.min(24, (CR - CL - 16) / k)); }
  function py(c) { return CB - (lg(c) - lo) / (hi - lo) * (CB - CT); }
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CL + 0.5, CT); ctx.lineTo(CL + 0.5, CB + 0.5); ctx.lineTo(CR, CB + 0.5);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText(power(hi), CL - 5, CT + 9);
  ctx.fillText(power(lo), CL - 5, CB);
  ctx.textAlign = 'left';
  ctx.fillText('J after each step', CL + 8, CT - 8);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i <= k; i++) {
    if (i === 0) ctx.moveTo(px(i), py(costs[i])); else ctx.lineTo(px(i), py(costs[i]));
  }
  ctx.stroke();
  ctx.fillStyle = NOW;
  for (i = 0; i <= k; i++) {
    if (k > 24 && i !== k) continue; // many steps: mark only the latest
    ctx.beginPath();
    ctx.arc(px(i), py(costs[i]), i === k ? 4.5 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The buttons. The chosen walk is drawn in the colour of its name above.
  buttons.forEach(function (b) {
    var off = isOff(b), on = b.pick !== undefined && walks[b.pick] === wk;
    ctx.strokeStyle = off ? OFF : on ? LINE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : on ? LINE : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

draw();
```
