=== intercept
```js canvas title="A line with and without an intercept" size=340x452 hide-code
// A line y = m*x + c and three points that lie on y = 0.5x + 2.5.
// The sliders set m and c. The button switches the intercept off,
// which pins c at 0, so the line has to pass through the origin.
// The text at the top gives the mean squared error of the line.
var M_MIN = -1, M_MAX = 3, C_MIN = -2, C_MAX = 4, STEP = 0.1;
var START_M = 1, START_C = 0.5;
var m = START_M, c = START_C, biasOn = true;
var PTS = [[1, 3], [2, 3.5], [3, 4]];
// Colours chosen for the dark canvas: text light, the line blue.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c';
// The plot: x from -1 to 6 and y from -1 to 5, one unit = 44 px.
var PL = 16, PR = 324, PT = 64, S = 44, PB = PT + 6 * S;
function X(v) { return PL + (v + 1) * S; }
function Y(v) { return PB - (v + 1) * S; }
// The two sliders, and the button at the top right.
var TL = 24, TR = 316, MT = 372, CT = 422;
var BX = 220, BY = 8, BW = 104, BH = 46;
function toX(v, min, max) { return TL + (v - min) / (max - min) * (TR - TL); }
function fromX(px, min, max) {
  var v = min + (px - TL) / (TR - TL) * (max - min);
  v = Math.round(v / STEP) * STEP;
  v = Math.round(v * 10) / 10;
  return Math.max(min, Math.min(max, v));
}
// A number as text with one decimal and a real minus sign.
function fmt(v) {
  var r = Math.round(v * 10) / 10;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + Math.abs(r).toFixed(1);
}
function cNow() { return biasOn ? c : 0; }
function mse() {
  var s = 0, i;
  for (i = 0; i < PTS.length; i++) {
    var d = m * PTS[i][0] + cNow() - PTS[i][1];
    s += d * d;
  }
  return s / PTS.length;
}
function drawAxes() {
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();
  ctx.font = '12px monospace'; ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  var i;
  for (i = 1; i <= 5; i++) ctx.fillText(String(i), X(i), Y(0) + 16);
  ctx.textAlign = 'right';
  for (i = 1; i <= 4; i++) ctx.fillText(String(i), X(0) - 6, Y(i) + 4);
  ctx.fillText('0', X(0) - 6, Y(0) + 16);
}
function drawLine() {
  var cc = cNow();
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  // The gaps between each point and the line.
  ctx.strokeStyle = DIM; ctx.lineWidth = 1.5;
  var i;
  for (i = 0; i < PTS.length; i++) {
    var p = PTS[i];
    ctx.beginPath(); ctx.moveTo(X(p[0]), Y(p[1])); ctx.lineTo(X(p[0]), Y(m * p[0] + cc)); ctx.stroke();
  }
  // The line itself, across the whole plot.
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(X(-1), Y(-m + cc)); ctx.lineTo(X(6), Y(6 * m + cc)); ctx.stroke();
  // A ring where the line crosses the y axis: the intercept.
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(X(0), Y(cc), 6, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // The points, as dots.
  ctx.fillStyle = TEXT;
  for (i = 0; i < PTS.length; i++) {
    ctx.beginPath(); ctx.arc(X(PTS[i][0]), Y(PTS[i][1]), 5, 0, Math.PI * 2); ctx.fill();
  }
}
function slider(label, value, y, min, max, on) {
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = on ? TEXT : DIM;
  ctx.fillText(label, 16, y - 14);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = on ? LINE : OFF;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var cc = cNow(), e = mse();
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('y = ' + fmt(m) + 'x ' + (cc < 0 ? '− ' : '+ ') + fmt(Math.abs(cc)), 16, 24);
  ctx.fillStyle = e < 0.005 ? TEXT : DIM;
  ctx.fillText('error: ' + e.toFixed(2), 16, 46);
  // The button.
  ctx.strokeStyle = biasOn ? LINE : DIM; ctx.lineWidth = 2;
  ctx.strokeRect(BX + 1, BY + 1, BW - 2, BH - 2);
  ctx.fillStyle = biasOn ? TEXT : DIM; ctx.textAlign = 'center';
  ctx.fillText(biasOn ? 'bias: on' : 'bias: off', BX + BW / 2, BY + 28);
  drawAxes();
  drawLine();
  slider('slope m = ' + fmt(m), m, MT, M_MIN, M_MAX, true);
  slider(biasOn ? 'intercept c = ' + fmt(c) : 'c = 0, bias off', cc, CT, C_MIN, C_MAX, biasOn);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// Each track takes touches in a band 48 units tall.
function trackAt(pos) {
  if (Math.abs(pos.y - MT) < 24) return 'm';
  if (biasOn && Math.abs(pos.y - CT) < 24) return 'c';
  return null;
}
function setFrom(which, pos) {
  if (which === 'm') m = fromX(pos.x, M_MIN, M_MAX);
  else c = fromX(pos.x, C_MIN, C_MAX);
}
var dragging = null, lastTouch = 0;
function press(e) {
  dragging = null; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (pos.x >= BX && pos.x <= BX + BW && pos.y >= BY && pos.y <= BY + BH) {
    e.preventDefault();
    biasOn = !biasOn;
    draw();
    return;
  }
  var which = trackAt(pos);
  if (which) {
    e.preventDefault();
    dragging = which;
    setFrom(which, pos);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(dragging, getPos(e));
  draw();
}
function release() { dragging = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```
