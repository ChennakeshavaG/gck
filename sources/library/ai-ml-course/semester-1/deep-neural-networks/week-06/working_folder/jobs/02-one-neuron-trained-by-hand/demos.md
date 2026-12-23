=== trainer
```js canvas title="Train one neuron" size=340x484 hide-code
// One sigmoid neuron trained on one example: x = 2, target t = 0.8,
// starting from w = 0.5 and b = 0.1, with the loss L = (y - t)^2 / 2.
// The weight is called wgt and the bias bias, because w and h are the
// canvas width and height.
// Each training step is a forward pass, a backward pass and an update,
// at the learning rate set by the slider. The sigmoid is computed at
// full precision, so the numbers match the table above the demo.
var X = 2, T = 0.8, W0 = 0.5, B0 = 0.1, LIMIT = 0.0001, MAX_STEPS = 5000;
var RATE_MIN = 0.1, RATE_MAX = 5;
var wgt, bias, steps, losses, firstBelow;
var rate = 0.1;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c', GOAL = '#f2a65a';
// The line for y: the values at its ends and where it is drawn.
var Y_MIN = 0.74, Y_MAX = 0.81, NL = 24, NR = 316, NY = 112;
// The loss chart: its box, and the loss at the top of the box.
var CL = 64, CR = 320, CT = 166, CB = 300, L_TOP = 0.00125;
// The slider: track ends and height. It takes touches in a band 56
// units tall, so the band stays at least 44 px tall on a 320 px phone.
var TL = 24, TR = 316, TRACK = 396, BAND = 28;
// Buttons: one row at the bottom, each 104 by 56.
var BY = 422, BH = 56, BWID = 104, BX = [8, 118, 228];
var LABELS = ['1 step', '10 steps', 'reset'];
function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
function forward() {
  var z = wgt * X + bias;
  var y = sigmoid(z);
  return { z: z, y: y, L: 0.5 * (y - T) * (y - T) };
}
function reset() {
  wgt = W0; bias = B0; steps = 0; firstBelow = -1;
  losses = [forward().L];
}
// One training step.
function step() {
  if (steps >= MAX_STEPS) return;
  var f = forward();
  // The slope of L at z: dL/dy times dy/dz, that is (y - t) times y(1 - y).
  var dz = (f.y - T) * f.y * (1 - f.y);
  wgt -= rate * dz * X; // dL/dw is dz times x
  bias -= rate * dz;     // dL/db is dz times 1
  steps++;
  var L = forward().L;
  losses.push(L);
  if (firstBelow < 0 && L < LIMIT) firstBelow = steps;
}
function fmtL(L) { return L >= 0.000001 ? L.toFixed(6) : L.toExponential(1); }
function toYX(y) { return NL + (y - Y_MIN) / (Y_MAX - Y_MIN) * (NR - NL); }
function rateX(r) { return TL + (r - RATE_MIN) / (RATE_MAX - RATE_MIN) * (TR - TL); }
function rateFrom(px) {
  var r = RATE_MIN + (px - TL) / (TR - TL) * (RATE_MAX - RATE_MIN);
  r = Math.round(r * 10) / 10;
  return Math.max(RATE_MIN, Math.min(RATE_MAX, r));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  var f = forward();
  ctx.textBaseline = 'alphabetic';
  // The numbers after the last step.
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('updates: ' + steps, 16, 22);
  ctx.fillText('w = ' + wgt.toFixed(6) + '   b = ' + bias.toFixed(6), 16, 44);
  ctx.fillText('y = ' + f.y.toFixed(6) + '   L = ' + fmtL(f.L), 16, 66);
  // The line from 0.74 to 0.81, with the target and the output on it.
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(NL, NY); ctx.lineTo(NR, NY); ctx.stroke();
  ctx.font = '12px monospace'; ctx.textAlign = 'center';
  ctx.fillStyle = DIM; ctx.fillText('0.75', toYX(0.75), NY + 22);
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(toYX(0.75), NY - 5); ctx.lineTo(toYX(0.75), NY + 5); ctx.stroke();
  ctx.strokeStyle = GOAL; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(toYX(T), NY - 10); ctx.lineTo(toYX(T), NY + 10); ctx.stroke();
  ctx.fillStyle = GOAL; ctx.fillText('target 0.8', toYX(T), NY + 22);
  var yx = toYX(Math.max(Y_MIN, Math.min(Y_MAX, f.y)));
  ctx.fillStyle = LINE;
  ctx.beginPath(); ctx.arc(yx, NY, 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = '14px monospace'; ctx.fillText('y', yx, NY - 12);
  // The loss chart: axes, the threshold, and the loss after each update.
  var span = Math.max(100, steps);
  function cx(k) { return CL + k / span * (CR - CL); }
  function cy(L) { return CB - Math.min(L, L_TOP) / L_TOP * (CB - CT); }
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(CL, CT); ctx.lineTo(CL, CB); ctx.lineTo(CR, CB); ctx.stroke();
  ctx.font = '12px monospace'; ctx.fillStyle = DIM;
  ctx.textAlign = 'left'; ctx.fillText('loss L', CL + 6, CT - 6);
  ctx.textAlign = 'right'; ctx.fillText('0.00125', CL - 4, CT + 4);
  ctx.fillText('0', CL - 4, CB + 4);
  ctx.textAlign = 'center';
  ctx.fillText('0', CL, CB + 18);
  ctx.fillText(String(span), CR - 12, CB + 18);
  ctx.fillText('updates', (CL + CR) / 2, CB + 18);
  ctx.strokeStyle = DIM; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(CL, cy(LIMIT)); ctx.lineTo(CR, cy(LIMIT)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.textAlign = 'right'; ctx.fillText('0.0001', CR, cy(LIMIT) - 6);
  ctx.strokeStyle = LINE; ctx.lineWidth = 2;
  ctx.beginPath();
  for (var k = 0; k < losses.length; k++) {
    if (k === 0) ctx.moveTo(cx(k), cy(losses[k])); else ctx.lineTo(cx(k), cy(losses[k]));
  }
  ctx.stroke();
  // When the loss first went below the threshold.
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = firstBelow >= 0 ? TEXT : DIM;
  ctx.fillText(firstBelow >= 0 ? 'below 0.0001 after ' + firstBelow + ' updates' : 'not below 0.0001 yet', 16, 346);
  // The slider for the learning rate.
  ctx.fillStyle = TEXT;
  ctx.fillText('learning rate = ' + rate.toFixed(1), 16, TRACK - 16);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath(); ctx.arc(rateX(rate), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  // The three buttons.
  for (k = 0; k < 3; k++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = TEXT;
    ctx.fillText(LABELS[k], BX[k] + BWID / 2, BY + 33);
  }
}
function press_button(k) {
  if (k === 0) step();
  else if (k === 1) for (var i = 0; i < 10; i++) step();
  else reset();
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(pos) {
  if (pos.y < BY || pos.y > BY + BH) return -1;
  for (var k = 0; k < 3; k++) if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) return k;
  return -1;
}
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts with no drag, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = false;
  var pos = getPos(e);
  var k = buttonAt(pos);
  if (k >= 0) {
    e.preventDefault();
    press_button(k);
    draw();
    return;
  }
  if (Math.abs(pos.y - TRACK) < BAND) {
    e.preventDefault();
    dragging = true;
    rate = rateFrom(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  rate = rateFrom(getPos(e).x);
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
reset();
draw();
```
