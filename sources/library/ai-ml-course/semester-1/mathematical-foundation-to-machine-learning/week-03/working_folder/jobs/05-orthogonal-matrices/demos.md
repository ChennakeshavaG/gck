=== turnplane
```js canvas title="Turn the plane" size=340x440 hide-code
// A rotation through theta degrees. The slider sets theta; the canvas
// shows the matrix R(theta), where (1, 0) and (0, 1) land, the unit
// square, and the arrow (2, 1). Below it: the lengths of the columns,
// their dot product, and the length of the turned arrow, which never change.
var T_MIN = 0, T_MAX = 360, T_STEP = 15, START_T = 45;
var t = START_T;

// Colours chosen for the dark canvas. The two columns are orange, the
// arrow (2, 1) blue; the original axes are grey and dashed.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', COL = '#f2a65a', ARR = '#7895d8', OFF = '#4a4e5c';

// The plot: a square from -2.4 to 2.4 on both axes, centred at (170, 196).
var CX = 170, CY = 196, S = 48;
function X(x) { return CX + x * S; }
function Y(y) { return CY - y * S; }

// The slider track.
var TL = 40, TR = 300, TY = 404;
function toX(v) { return TL + (v - T_MIN) / (T_MAX - T_MIN) * (TR - TL); }
function fromX(px) {
  var v = T_MIN + (px - TL) / (TR - TL) * (T_MAX - T_MIN);
  v = Math.round(v / T_STEP) * T_STEP;
  return Math.max(T_MIN, Math.min(T_MAX, v));
}

// A number as text, with a real minus sign and two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + Math.abs(r).toFixed(2);
}

function arrow(x, y, colour, dash, width) {
  var x0 = X(0), y0 = Y(0), x1 = X(x), y1 = Y(y);
  var a = Math.atan2(y1 - y0, x1 - x0);
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 9 * Math.cos(a - 0.4), y1 - 9 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 9 * Math.cos(a + 0.4), y1 - 9 * Math.sin(a + 0.4));
  ctx.closePath(); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var rad = t * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);

  // The matrix, in two rows, the columns in orange.
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('R(' + t + '°) =', 16, 34);
  ctx.textAlign = 'right';
  ctx.fillStyle = COL;
  ctx.fillText(fmt(c), 196, 24); ctx.fillText(fmt(-s), 260, 24);
  ctx.fillText(fmt(s), 196, 46); ctx.fillText(fmt(c), 260, 46);
  ctx.textAlign = 'left';

  // Axes, and the plot frame.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X(-2.4), Y(0)); ctx.lineTo(X(2.4), Y(0));
  ctx.moveTo(X(0), Y(-2.4)); ctx.lineTo(X(0), Y(2.4));
  ctx.stroke();

  // The unit square before (dashed grey) and after (solid orange).
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = DIM;
  ctx.strokeRect(X(0), Y(1), S, S);
  ctx.setLineDash([]);
  ctx.strokeStyle = COL;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(c), Y(s));
  ctx.lineTo(X(c - s), Y(s + c)); ctx.lineTo(X(-s), Y(c)); ctx.closePath();
  ctx.stroke();

  // The original axes (dashed grey) and where they land (the columns).
  arrow(1, 0, DIM, [4, 4], 1.5);
  arrow(0, 1, DIM, [4, 4], 1.5);
  arrow(c, s, COL, [], 2.5);
  arrow(-s, c, COL, [], 2.5);
  // The arrow (2, 1) and where it lands.
  arrow(2 * c - s, 2 * s + c, ARR, [], 2);

  // What stays fixed.
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('column lengths: ' + fmt(Math.hypot(c, s)) + ', ' + fmt(Math.hypot(-s, c)), 16, 336);
  ctx.fillText('columns dotted: ' + fmt(-c * s + s * c), 16, 354);
  ctx.fillStyle = ARR;
  ctx.fillText('(2, 1) turned: length ' + fmt(Math.hypot(2 * c - s, 2 * s + c)), 16, 372);

  // The slider.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  ctx.fillStyle = COL;
  ctx.beginPath(); ctx.arc(toX(t), TY, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('0°', TL - 8, TY + 26);
  ctx.textAlign = 'right';
  ctx.fillText('360°', TR + 12, TY + 26);
  ctx.textAlign = 'left';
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
// The track takes taps in a band 52 units tall, over 44 px at 320 wide.
function onTrack(pos) { return Math.abs(pos.y - TY) < 26; }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    t = fromX(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  t = fromX(getPos(e).x);
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

draw();
```
