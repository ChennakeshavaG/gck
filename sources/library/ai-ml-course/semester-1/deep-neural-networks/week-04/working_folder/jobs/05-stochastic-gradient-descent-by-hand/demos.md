=== sgd
```js canvas title="SGD on four students" size=340x468 hide-code
// Stochastic gradient descent on the four students: one sigmoid neuron,
// y_hat = sigmoid(w0 + w1 * hours), binary cross-entropy loss.
// "one step" picks one student at random and updates the weights from that
// student alone: w = w - rate * (y_hat - y) * x, with x = (1, hours).
// "one epoch" shuffles the four and takes one step on each, in that order.
var HOURS = [1, 2, 3, 4], LABEL = [0, 0, 1, 1];
var RATES = [0.05, 0.1, 0.25, 0.5, 1, 2, 4];
var ri = 3;                   // the index of 0.5, the rate of the worked example
var w0, w1, hist, steps, epochs, msg;
function sig(z) { return 1 / (1 + Math.exp(-z)); }
function pred(i) { return sig(w0 + w1 * HOURS[i]); }
// The loss on all four: the mean of -log(chance given to the true label).
function loss() {
  var s = 0;
  for (var i = 0; i < 4; i++) {
    var p = Math.min(1 - 1e-12, Math.max(1e-12, pred(i)));
    s -= LABEL[i] === 1 ? Math.log(p) : Math.log(1 - p);
  }
  return s / 4;
}
function reset() {
  w0 = 0; w1 = 0; steps = 0; epochs = 0;
  hist = [loss()];
  msg = 'start: w = (0, 0), every prediction 0.5';
}
// One SGD step on student i: forward, error, gradient, update.
function step(i) {
  var e = pred(i) - LABEL[i];
  w0 -= RATES[ri] * e;
  w1 -= RATES[ri] * e * HOURS[i];
  steps++;
  hist.push(loss());
  msg = 'step on student ' + (i + 1) + ' (' + (LABEL[i] ? 'pass' : 'fail') + '), error ' + e.toFixed(3);
}
function oneStep() { step(Math.floor(Math.random() * 4)); }
function oneEpoch() {
  var order = [0, 1, 2, 3];
  for (var k = 3; k > 0; k--) {           // shuffle: swap each place with a random earlier one
    var j = Math.floor(Math.random() * (k + 1));
    var t = order[k]; order[k] = order[j]; order[j] = t;
  }
  for (var n = 0; n < 4; n++) step(order[n]);
  epochs++;
  msg = 'epoch in the order ' + order.map(function (i) { return i + 1; }).join(', ');
}
reset();
// Layout, in canvas units.
var LX = 44, LW = 276;            // hours 0.5 to 4.5 across
var PT = 84, PH = 130;            // predictions 0 to 1
var LT = 296, LH = 56;            // loss 0 to 1.5, after each update
var TRACK = 390;
var BY = 412, BH = 44;
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BLUE = '#7895d8', ORANGE = '#f2a65a', BAD = '#ff4d6d', OFF = '#4a4e5c', NOW = '#f2a65a';
function hx(v) { return LX + (v - 0.5) / 4 * LW; }
function py(p) { return PT + PH - p * PH; }
function trackX(i) { return 40 + i / (RATES.length - 1) * (w - 80); }
var buttons = [
  { label: 'one step', act: oneStep, x: 12, w: 100 },
  { label: 'one epoch', act: oneEpoch, x: 120, w: 100 },
  { label: 'start again', act: reset, x: 228, w: 100 },
];
function setRate(i) {
  i = Math.max(0, Math.min(RATES.length - 1, i));
  if (i !== ri) { ri = i; reset(); }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 18; }
function indexAt(pos) { return Math.round((pos.x - 40) / (w - 80) * (RATES.length - 1)); }
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false;           // a cancelled drag never carries over to the next press
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) { e.preventDefault(); dragging = true; setRate(indexAt(pos)); draw(); return; }
  var bt = buttons.find(function (b) { return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH; });
  if (!bt) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (bt.label !== 'start again' || steps > 0) bt.act();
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
// A student: an orange square if it failed (label 0), a blue triangle if it
// passed (label 1). Filled when the 0.5 rule gets it right, a red outline if not.
function mark(i, x, y) {
  var right = (pred(i) >= 0.5) === (LABEL[i] === 1);
  ctx.beginPath();
  if (LABEL[i] === 1) { ctx.moveTo(x, y - 8); ctx.lineTo(x + 7, y + 6); ctx.lineTo(x - 7, y + 6); ctx.closePath(); }
  else ctx.rect(x - 6, y - 6, 12, 12);
  if (right) { ctx.fillStyle = LABEL[i] === 1 ? BLUE : ORANGE; ctx.fill(); }
  else { ctx.lineWidth = 2; ctx.strokeStyle = BAD; ctx.stroke(); }
}
function draw() {
  var i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left'; ctx.fillStyle = BLUE;
  ctx.fillText('rate ' + RATES[ri], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('updates ' + steps, w - 16, 22);
  ctx.textAlign = 'left'; ctx.fillStyle = NOW;
  ctx.fillText('w = (' + w0.toFixed(2) + ', ' + w1.toFixed(2) + ')', 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('loss ' + hist[hist.length - 1].toFixed(3), w - 16, 44);
  ctx.textAlign = 'left'; ctx.fillStyle = DIM; ctx.font = '13px monospace';
  ctx.fillText(msg, 16, 66);
  // The prediction panel: axes, the 0.5 line, the curve, the four students.
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(LX, PT); ctx.lineTo(LX, PT + PH); ctx.lineTo(LX + LW, PT + PH); ctx.stroke();
  ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.moveTo(LX, py(0.5)); ctx.lineTo(LX + LW, py(0.5)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = DIM; ctx.textAlign = 'right';
  ctx.fillText('1', LX - 6, py(1) + 4);
  ctx.fillText('0.5', LX - 6, py(0.5) + 4);
  ctx.fillText('0', LX - 6, py(0) + 4);
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i <= 80; i++) {
    var v = 0.5 + 4 * i / 80, y = py(sig(w0 + w1 * v));
    if (i === 0) ctx.moveTo(hx(v), y); else ctx.lineTo(hx(v), y);
  }
  ctx.stroke();
  ctx.textAlign = 'center';
  for (i = 0; i < 4; i++) {
    mark(i, hx(HOURS[i]), py(pred(i)));
    ctx.fillStyle = TEXT; ctx.fillText(pred(i).toFixed(3), hx(HOURS[i]), PT + PH + 18);
    ctx.fillStyle = DIM; ctx.fillText(HOURS[i] + ' h', hx(HOURS[i]), PT + PH + 34);
  }
  // The loss on all four after every update so far.
  ctx.textAlign = 'left'; ctx.fillStyle = DIM;
  ctx.fillText('loss on all four, after each update', LX, LT - 10);
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(LX, LT); ctx.lineTo(LX, LT + LH); ctx.lineTo(LX + LW, LT + LH); ctx.stroke();
  ctx.textAlign = 'right';
  ctx.fillText('0', LX - 6, LT + LH + 4);
  ctx.fillText('1.5', LX - 6, LT + 8);
  var n = hist.length - 1, span = Math.max(20, n);
  ctx.strokeStyle = NOW; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i <= n; i++) {
    var lx = LX + i / span * LW, ly = LT + LH - Math.min(1.5, hist[i]) / 1.5 * LH;
    if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
  }
  ctx.stroke();
  // The learning-rate track.
  ctx.strokeStyle = OFF; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(trackX(0), TRACK); ctx.lineTo(trackX(RATES.length - 1), TRACK); ctx.stroke();
  ctx.lineCap = 'butt';
  for (i = 0; i < RATES.length; i++) {
    ctx.fillStyle = i === ri ? BLUE : DIM;
    ctx.beginPath(); ctx.arc(trackX(i), TRACK, i === ri ? 9 : 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = DIM; ctx.textAlign = 'left';
  ctx.fillText('0.05', 16, TRACK - 14);
  ctx.textAlign = 'center';
  ctx.fillText('learning rate', w / 2, TRACK - 14);
  ctx.textAlign = 'right';
  ctx.fillText('4', w - 16, TRACK - 14);
  // The buttons.
  ctx.font = '14px monospace'; ctx.textAlign = 'center';
  for (i = 0; i < buttons.length; i++) {
    var b = buttons[i], off = b.label === 'start again' && steps === 0;
    ctx.strokeStyle = off ? OFF : BLUE; ctx.lineWidth = 1.5;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  }
}
draw();
```
