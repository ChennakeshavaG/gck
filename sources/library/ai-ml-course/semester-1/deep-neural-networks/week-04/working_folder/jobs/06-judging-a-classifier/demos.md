=== threshold
```js canvas title="Move the threshold" size=340x320 hide-code
// Ten scored points and a threshold. Each point has a score from 0 to 1,
// the model's chance that it is class 1. A point whose score is at or above
// the threshold is called 1. Move the threshold and the confusion matrix and
// the four scores are counted again.
//
// The same ten points as the figures: triangles are class 1, squares class 0.
var POS = [0.92, 0.84, 0.76, 0.54, 0.34];
var NEG = [0.66, 0.60, 0.44, 0.24, 0.12];
var STOPS = 51;              // threshold 0.00, 0.02, ... 1.00
var k = 25;                  // start at 0.50
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var BLUE = '#7895d8', ORANGE = '#f2a65a', WRONG = '#ff4d6d';
//
// Layout, in canvas units.
var PL = 28, PR = 312;        // score line: 0 at PL, 1 at PR
var AY = 104, MY = 88;        // axis, and the row the points sit on
var TL = 40, TR = 300, TRACK = 156;   // slider track
function X(s) { return PL + s * (PR - PL); }
function thr() { return k / (STOPS - 1); }
//
function tri(x, y, filled, col) {
  ctx.beginPath();
  ctx.moveTo(x, y - 6.5); ctx.lineTo(x + 6.5, y + 5); ctx.lineTo(x - 6.5, y + 5); ctx.closePath();
  if (filled) { ctx.fillStyle = col; ctx.fill(); }
  else { ctx.strokeStyle = WRONG; ctx.lineWidth = 2; ctx.stroke(); }
}
function sq(x, y, filled, col) {
  if (filled) { ctx.fillStyle = col; ctx.fillRect(x - 5.5, y - 5.5, 11, 11); }
  else { ctx.strokeStyle = WRONG; ctx.lineWidth = 2; ctx.strokeRect(x - 5.5, y - 5.5, 11, 11); }
}
//
// Count the four outcomes at threshold t.
function counts(t) {
  var c = { tp: 0, fn: 0, fp: 0, tn: 0 };
  POS.forEach(function (s) { if (s >= t - 1e-9) c.tp++; else c.fn++; });
  NEG.forEach(function (s) { if (s >= t - 1e-9) c.fp++; else c.tn++; });
  return c;
}
//
function text(str, x, y, col, size, align) {
  ctx.fillStyle = col;
  ctx.font = size + 'px monospace';
  ctx.textAlign = align || 'left';
  ctx.fillText(str, x, y);
}
//
function bar(x, y, value, col) {
  ctx.fillStyle = OFF;
  ctx.fillRect(x, y, 120, 5);
  if (value !== null) { ctx.fillStyle = col; ctx.fillRect(x, y, 120 * value, 5); }
}
//
function draw() {
  var t = thr(), c = counts(t);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  text('threshold ' + t.toFixed(2), 16, 24, TEXT, 15);
  // The side that says 1, tinted, and the threshold line.
  ctx.fillStyle = 'rgba(230, 230, 238, 0.08)';
  ctx.fillRect(X(t), 62, PR - X(t), AY - 62);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X(t), 56); ctx.lineTo(X(t), AY + 6); ctx.stroke();
  if (t > 0.12) text('says 0', X(t) - 6, 52, DIM, 12, 'right');
  if (t < 0.88) text('says 1', X(t) + 6, 52, DIM, 12, 'left');
  // The axis, marked at 0, 0.5 and 1.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL, AY + 0.5); ctx.lineTo(PR, AY + 0.5); ctx.stroke();
  [0, 0.5, 1].forEach(function (s) {
    ctx.beginPath(); ctx.moveTo(X(s), AY); ctx.lineTo(X(s), AY + 4); ctx.stroke();
    text(String(s), X(s), AY + 18, DIM, 12, 'center');
  });
  text('score', PL + 14, AY + 18, DIM, 12, 'left');
  // The points. A wrong one is a red outline of its own shape.
  POS.forEach(function (s) { tri(X(s), MY, s >= t - 1e-9, BLUE); });
  NEG.forEach(function (s) { sq(X(s), MY, s < t - 1e-9, ORANGE); });
  // The slider, its knob in the colour of the threshold line.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.arc(TL + t * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  text('drag to move the threshold', (TL + TR) / 2, TRACK + 26, DIM, 12, 'center');
  // The confusion matrix: rows actual, columns predicted.
  var MX = 64, MYT = 216, CW = 52, CH = 34;
  text('says 1', MX + CW / 2, MYT - 8, DIM, 12, 'center');
  text('says 0', MX + CW * 1.5 + 4, MYT - 8, DIM, 12, 'center');
  text('is 1', MX - 8, MYT + CH / 2 + 4, DIM, 12, 'right');
  text('is 0', MX - 8, MYT + CH * 1.5 + 8, DIM, 12, 'right');
  var cells = [['TP', c.tp, 0, 0, false], ['FN', c.fn, 1, 0, true], ['FP', c.fp, 0, 1, true], ['TN', c.tn, 1, 1, false]];
  cells.forEach(function (q) {
    var x = MX + q[2] * (CW + 4), y = MYT + q[3] * (CH + 4);
    ctx.strokeStyle = q[4] && q[1] > 0 ? WRONG : OFF;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.5, y + 0.5, CW, CH);
    text(q[0] + ' ' + q[1], x + CW / 2, y + CH / 2 + 5, TEXT, 13, 'center');
  });
  // The four scores, each with a bar from 0 to 1.
  var p = c.tp + c.fp ? c.tp / (c.tp + c.fp) : null;
  var r = c.tp / (c.tp + c.fn);
  var f1 = p !== null && p + r > 0 ? 2 * p * r / (p + r) : null;
  var acc = (c.tp + c.tn) / 10;
  var rows = [
    ['precision', p, p === null ? 'no 1s' : p.toFixed(3)],
    ['recall', r, r.toFixed(3)],
    ['F1', f1, f1 === null ? 'none' : f1.toFixed(3)],
    ['accuracy', acc, acc.toFixed(2)],
  ];
  rows.forEach(function (row, i) {
    var y = 210 + i * 30;
    text(row[0], 190, y, TEXT, 12, 'left');
    text(row[2], 310, y, TEXT, 12, 'right');
    bar(190, y + 6, row[1], i < 2 ? BLUE : DIM);
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var pt = e.touches ? e.touches[0] : e;
  return {
    x: (pt.clientX - rect.left) * (w / rect.width),
    y: (pt.clientY - rect.top) * (h / rect.height),
  };
}
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS - 1));
  k = Math.max(0, Math.min(STOPS - 1, i));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  dragging = false; // start clean, in case a drag was cut off without a release
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release); // the system took the touch away
//
draw();
```
