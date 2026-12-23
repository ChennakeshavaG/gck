=== sheet
```js canvas title="Choose the free values" size=340x470 hide-code
// Every solution of the system is
//   x = (42, 8, 0, 0) + l1 * (8, 2, -1, 0) + mu * (4, -12, 0, 1).
// The two sliders choose l1 and mu. The demo writes out x, puts it into
// both rows of the system, and marks where the choice sits on the flat
// sheet of solutions (drawn as a slanted outline, as in the figure).
var MIN = -3, MAX = 3, STEP = 0.5;
var START_L = 0, START_M = -1;
var l1 = START_L, mu = START_M;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', OFF = '#4a4e5c';

// The sheet: the particular solution at P, one unit of l1 moves by V1,
// one unit of mu moves by V2 (screen units).
var P = { x: 150, y: 150 }, V1 = { x: 30, y: -7 }, V2 = { x: 10, y: -17 };
function sheet(a, b) { return { x: P.x + a * V1.x + b * V2.x, y: P.y + a * V1.y + b * V2.y }; }

// The sliders.
var TL = 60, TR = 316;
var LT = 372, MT = 440;            // track heights for l1 and mu, below row 2's result
function toX(v) { return TL + (v - MIN) / (MAX - MIN) * (TR - TL); }
function fromX(px) {
  var v = MIN + (px - TL) / (TR - TL) * (MAX - MIN);
  v = Math.round((v - MIN) / STEP) * STEP + MIN;
  return Math.max(MIN, Math.min(MAX, v));
}
// A number as text, with a real minus sign.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
// A number in brackets when it is negative, for "8·(−1)".
function par(v) { return v < 0 ? '(' + fmt(v) + ')' : fmt(v); }

function slider(name, value, y) {
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + fmt(value), 16, y - 14);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  // a tick at 0, so the particular solution is easy to find again
  ctx.beginPath(); ctx.moveTo(toX(0), y - 6); ctx.lineTo(toX(0), y + 6); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(value), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);
  var x1 = 42 + 8 * l1 + 4 * mu, x2 = 8 + 2 * l1 - 12 * mu, x3 = -l1, x4 = mu;

  // The solution, written out.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('x = (' + fmt(x1) + ', ' + fmt(x2) + ', ' + fmt(x3) + ', ' + fmt(x4) + ')', 16, 24);

  // The sheet outline over the slider ranges, and its two directions.
  var c = [sheet(MIN, MIN), sheet(MAX, MIN), sheet(MAX, MAX), sheet(MIN, MAX)];
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(c[0].x, c[0].y);
  for (var i = 1; i < 4; i++) ctx.lineTo(c[i].x, c[i].y);
  ctx.closePath();
  ctx.stroke();
  var a = sheet(1, 0), b = sheet(0, 1);
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(P.x, P.y); ctx.lineTo(a.x, a.y);
  ctx.moveTo(P.x, P.y); ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('λ1', a.x + 4, a.y + 4);
  ctx.fillText('μ', b.x - 12, b.y);
  // The particular solution: a filled dot. The current choice: a ring.
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.arc(P.x, P.y, 4, 0, Math.PI * 2); ctx.fill();
  var q = sheet(l1, mu);
  ctx.strokeStyle = MOVE;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(q.x, q.y, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.fillText('dot: (42, 8, 0, 0)', 16, 236);

  // Both rows, with the numbers put in.
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('row 1: x1 + 8x3 − 4x4', 16, 262);
  ctx.fillStyle = TEXT;
  ctx.fillText(' = ' + fmt(x1) + ' + 8·' + par(x3) + ' − 4·' + par(x4), 16, 280);
  ctx.fillText(' = ' + fmt(x1 + 8 * x3 - 4 * x4) + ', as it must be', 16, 298);
  ctx.fillStyle = DIM;
  ctx.fillText('row 2: x2 + 2x3 + 12x4', 16, 318);
  ctx.fillStyle = TEXT;
  ctx.fillText(' = ' + fmt(x2) + ' + 2·' + par(x3) + ' + 12·' + par(x4) + ' = ' + fmt(x2 + 2 * x3 + 12 * x4), 16, 336);

  slider('λ1', l1, LT);
  slider('μ', mu, MT);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
// Each track takes taps in a band 52 units tall, over 44 px at 320 wide.
function trackAt(pos) {
  if (Math.abs(pos.y - LT) < 26) return 'l';
  if (Math.abs(pos.y - MT) < 26) return 'm';
  return null;
}
function setFrom(which, pos) {
  if (which === 'l') l1 = fromX(pos.x);
  else mu = fromX(pos.x);
}

var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var which = trackAt(pos);
  if (which) {
    e.preventDefault();
    dragging = which;
    setFrom(which, pos);
    draw();
  }
  // A touch anywhere else still scrolls the page. The Reset in the bar
  // above the canvas starts the demo again from the default.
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

draw();
```
