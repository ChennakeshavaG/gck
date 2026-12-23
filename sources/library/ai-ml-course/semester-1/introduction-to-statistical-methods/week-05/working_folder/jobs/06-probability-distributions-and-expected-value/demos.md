=== drag
```js canvas title="Drag the probabilities" size=340x320 hide-code
// A distribution as bars, one per value of X. Drag a bar up or down to
// change its probability. The other bars grow or shrink in proportion, so
// the probabilities always add to 1 and none goes below 0: every position
// is a valid distribution. The solid line and the triangle under the axis
// mark the expected value, the sum of each value times its probability.
// Two buttons load the driving test (3 values) and a fair die (6 values).
var DRIVE = [3 / 6, 2 / 6, 1 / 6];
var DIE = [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6];
var p = DRIVE.slice();
var mode = 'drive';
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BAR = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var PL = 30, PR = 310;          // the axis runs between these
var YB = 218, H = 150;          // baseline, and the height of a probability of 1
var BTN_Y = 266, BTN_H = 44;    // the two buttons
var BTNS = [
  { key: 'drive', label: 'driving test', x: 20, w: 146 },
  { key: 'die', label: 'die', x: 174, w: 146 },
];
//
function colW() { return (PR - PL) / p.length; }
// Canvas x of the value v (1, 2, ...); also works between values.
function X(v) { return PL + (v - 0.5) * colW(); }
function expected() {
  var e = 0;
  for (var i = 0; i < p.length; i++) e += (i + 1) * p[i];
  return e;
}
function total() {
  var s = 0;
  for (var i = 0; i < p.length; i++) s += p[i];
  return s;
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var e = expected();
  // The two checks, and the expected value.
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('sum ' + total().toFixed(2) + ', none below 0: valid', 16, 22);
  ctx.font = '15px monospace';
  ctx.fillStyle = BAR;
  ctx.fillText('E(X) = ' + e.toFixed(2), 16, 44);
  // The labels above the bars are rounded, so they may not add to exactly 1.00.
  ctx.textAlign = 'right';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('labels rounded', w - 16, 44);
  ctx.textAlign = 'left';
  // The expected value: a solid line, drawn first so the bars cover it.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X(e), YB); ctx.lineTo(X(e), 56); ctx.stroke();
  // The bars, with their probabilities above them.
  var bw = Math.min(40, colW() - 12);
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var i = 0; i < p.length; i++) {
    var c = X(i + 1), top = YB - p[i] * H;
    ctx.fillStyle = BAR;
    ctx.fillRect(c - bw / 2, top, bw, YB - top);
    // Clear a gap behind the label, so the expected-value line never runs through it.
    ctx.clearRect(c - 16, top - 18, 32, 18);
    ctx.fillStyle = TEXT;
    ctx.fillText(p[i].toFixed(2), c, top - 6);
  }
  // The axis, the values of X, and the balance point under it.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 10, YB + 0.5); ctx.lineTo(PR + 10, YB + 0.5); ctx.stroke();
  ctx.fillStyle = DIM;
  for (i = 0; i < p.length; i++) ctx.fillText(String(i + 1), X(i + 1), YB + 22);
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.moveTo(X(e), YB + 1); ctx.lineTo(X(e) - 6, YB + 11); ctx.lineTo(X(e) + 6, YB + 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = DIM;
  ctx.fillText('drag a bar up or down', w / 2, YB + 40);
  // The two buttons; the one in use is filled.
  for (var b = 0; b < BTNS.length; b++) {
    var B = BTNS[b], on = B.key === mode;
    ctx.fillStyle = on ? OFF : 'rgba(0,0,0,0)';
    ctx.strokeStyle = DIM;
    ctx.beginPath();
    ctx.rect(B.x + 0.5, BTN_Y + 0.5, B.w, BTN_H - 6);
    if (on) ctx.fill();
    ctx.stroke();
    ctx.fillStyle = TEXT;
    ctx.font = '13px monospace';
    ctx.fillText(B.label, B.x + B.w / 2, BTN_Y + 24);
  }
}
//
// Set bar i to v and rescale the others so that all of them add to 1.
function setBar(i, v) {
  v = Math.max(0, Math.min(1, v));
  var rest = 0, j;
  for (j = 0; j < p.length; j++) if (j !== i) rest += p[j];
  for (j = 0; j < p.length; j++) {
    if (j === i) continue;
    p[j] = rest > 0 ? p[j] * (1 - v) / rest : (1 - v) / (p.length - 1);
  }
  p[i] = v;
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
function onPlot(pos) { return pos.y > 52 && pos.y < YB + 14 && pos.x > PL && pos.x < PR; }
function buttonAt(pos) {
  for (var b = 0; b < BTNS.length; b++) {
    var B = BTNS[b];
    if (pos.x >= B.x && pos.x <= B.x + B.w && pos.y >= BTN_Y - 4 && pos.y <= BTN_Y + BTN_H) return B;
  }
  return null;
}
//
var dragging = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e), B = buttonAt(pos);
  if (B) {
    e.preventDefault();
    mode = B.key;
    p = (B.key === 'die' ? DIE : DRIVE).slice();
    draw();
    return;
  }
  if (!onPlot(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  mode = ''; // a dragged distribution is neither the driving test nor the die
  dragging = Math.max(0, Math.min(p.length - 1, Math.floor((pos.x - PL) / colW())));
  setBar(dragging, (YB - pos.y) / H);
  draw();
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setBar(dragging, (YB - getPos(e).y) / H);
  draw();
}
function release() { dragging = -1; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
//
draw();
```
