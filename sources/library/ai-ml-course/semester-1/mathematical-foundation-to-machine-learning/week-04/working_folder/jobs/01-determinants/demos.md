=== twocolumns
```js canvas title="Drag the two columns" size=340x396 hide-code
// The two columns of a 2 by 2 matrix, drawn as arrows from the origin.
// Drag a tip, or tap a point to move the nearer tip there. The
// parallelogram the columns span is filled, and its signed area,
// ad - bc, is written above the plot. The strip under the plot runs
// over every direction column 2 can point, measured from column 1,
// and marks the two directions where the area is 0.
var c1 = { x: 3, y: 1 };   // column 1 = (a, c)
var c2 = { x: 1, y: 2 };   // column 2 = (b, d)

// Colours chosen for the dark canvas. Column 1 is blue and solid,
// column 2 orange and dashed, so they differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var ONE = '#7895d8', TWO = '#f2a65a';

// The plot: x from -4.5 to 4.5, y from -3.5 to 3.5, one unit = 34 px.
var S = 34, OX = 170, OY = 186, PL = 17, PR = 323, PT = 67, PB = 305;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }

// The strip: angle 0 at TL, 360 degrees at TR.
var TL = 40, TR = 300, SY = 344;

// A number as text, with a real minus sign; brackets round a negative.
function fmt(v) { return (v < 0 ? '−' : '') + String(Math.abs(v)); }
function br(v) { return v < 0 ? '(' + fmt(v) + ')' : fmt(v); }

function det() { return c1.x * c2.y - c2.x * c1.y; }   // ad - bc

// The turn from column 1 to column 2, from 0 up to (not including) 2 pi.
function turn() {
  var t = Math.atan2(c2.y, c2.x) - Math.atan2(c1.y, c1.x);
  while (t < 0) t += 2 * Math.PI;
  while (t >= 2 * Math.PI) t -= 2 * Math.PI;
  return t;
}

function arrow(p, colour, dash) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(p.x), Y(p.y)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 7, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  var D = det();

  // Above the plot: the two columns, then ad - bc worked out.
  ctx.font = '14px monospace';
  ctx.fillStyle = ONE;
  ctx.fillText('col 1 = (' + fmt(c1.x) + ', ' + fmt(c1.y) + ')', 16, 22);
  ctx.fillStyle = TWO;
  ctx.fillText('col 2 = (' + fmt(c2.x) + ', ' + fmt(c2.y) + ')', 184, 22);
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('det = ' + br(c1.x) + '·' + br(c2.y) + ' − ' + br(c2.x) + '·' + br(c1.y) + ' = ' + fmt(D), 16, 48);

  // The grid, one line per unit, and the axes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (var i = -4; i <= 4; i++) { ctx.moveTo(X(i), PT); ctx.lineTo(X(i), PB); }
  for (var j = -3; j <= 3; j++) { ctx.moveTo(PL, Y(j)); ctx.lineTo(PR, Y(j)); }
  ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();

  // The parallelogram, tinted grey: blue and orange mean the columns only.
  if (D !== 0) {
    ctx.fillStyle = 'rgba(138,143,163,0.3)';
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(c1.x), Y(c1.y));
    ctx.lineTo(X(c1.x + c2.x), Y(c1.y + c2.y)); ctx.lineTo(X(c2.x), Y(c2.y));
    ctx.closePath(); ctx.fill();
  }
  arrow(c2, TWO, [8, 5]);
  arrow(c1, ONE, []);

  // What the sign means, under the plot.
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  var words = D > 0 ? 'area ' + D + ', order kept' : D < 0 ? 'area ' + (-D) + ', order flipped' : 'one line: area 0';
  ctx.fillText(words, 16, 316);

  // The strip: positive for the first half turn (solid), negative for
  // the second (dashed), both grey so they are not read as the columns.
  ctx.lineWidth = 6;
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(TL, SY); ctx.lineTo((TL + TR) / 2, SY); ctx.stroke();
  ctx.setLineDash([6, 4]);
  ctx.beginPath(); ctx.moveTo((TL + TR) / 2, SY); ctx.lineTo(TR, SY); ctx.stroke();
  ctx.setLineDash([]);
  // White ticks where the area is 0: same direction (0 and 360), opposite (180).
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  [TL, (TL + TR) / 2, TR].forEach(function (x) { ctx.moveTo(x, SY - 9); ctx.lineTo(x, SY + 9); });
  ctx.stroke();
  // Where the columns are now.
  var mx = TL + turn() / (2 * Math.PI) * (TR - TL);
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.moveTo(mx, SY - 10); ctx.lineTo(mx - 6, SY - 20); ctx.lineTo(mx + 6, SY - 20); ctx.closePath(); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('0', TL, SY + 22);
  ctx.fillText('0', (TL + TR) / 2, SY + 22);
  ctx.fillText('0', TR, SY + 22);
  ctx.fillText('positive', (3 * TL + TR) / 4, SY + 22);
  ctx.fillText('negative', (TL + 3 * TR) / 4, SY + 22);
  ctx.fillText('turn from col 1 to col 2', (TL + TR) / 2, SY + 42);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function inPlot(p) { return p.x >= PL && p.x <= PR && p.y >= PT && p.y <= PB; }
// The nearer tip to a point, and how far it is.
function nearest(p) {
  var d1 = Math.hypot(p.x - X(c1.x), p.y - Y(c1.y));
  var d2 = Math.hypot(p.x - X(c2.x), p.y - Y(c2.y));
  return d1 <= d2 ? { tip: c1, d: d1 } : { tip: c2, d: d2 };
}
// Move a tip to the grid point under p; never to the origin.
function place(tip, p) {
  var x = Math.max(-4, Math.min(4, Math.round((p.x - OX) / S)));
  var y = Math.max(-3, Math.min(3, Math.round((OY - p.y) / S)));
  if (x === 0 && y === 0) return;
  tip.x = x; tip.y = y;
  draw();
}

var dragging = null, tapAt = null, tapTip = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (!inPlot(p)) return;
  var n = nearest(p);
  // A press on a tip (within 28 units, over 44 px on a phone) drags it.
  if (n.d < 28) { e.preventDefault(); dragging = n.tip; return; }
  // Elsewhere a click moves the nearer tip there. A touch waits for
  // its end, so a finger that moves scrolls the page as usual.
  if (e.touches) { tapAt = p; tapTip = n.tip; }
  else place(n.tip, p);
}
function move(e) {
  if (!e.touches && Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (dragging) { e.preventDefault(); place(dragging, p); }
  else if (tapAt && Math.hypot(p.x - tapAt.x, p.y - tapAt.y) > 10) tapAt = null;
}
function release() { dragging = null; }
function touchEnd() {
  if (!dragging && tapAt) place(tapTip, tapAt);
  dragging = null; tapAt = null;
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', touchEnd);

draw();
```
