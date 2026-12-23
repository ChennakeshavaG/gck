=== arrows
```js canvas title="Two arrows and their combinations" size=340x420 hide-code
// Two arrows from the origin, x1 and x2, with tips on whole-number points.
// The dots are the combinations a*x1 + b*x2 for whole a, b from -3 to 3.
// When x1 and x2 lie on one line, every dot lands on that line, and the
// text below names a combination other than 0, 0 that gives (0, 0).
var U = { x: 1, y: 1 }, V = { x: 2, y: 1 };
var START_U = { x: 1, y: 1 }, START_V = { x: 2, y: 1 };
// Colours chosen for the dark canvas: x1 blue, x2 orange; the
// combinations are pale dots.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', BLUE = '#7895d8', ORANGE = '#f2a65a';
// The plot: x and y from -6 to 6, one unit = 26 px, origin in the middle.
var S = 26, OX = 170, OY = 190, LIM = 6;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }
// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function vec(p) { return '(' + fmt(p.x) + ', ' + fmt(p.y) + ')'; }
// Dependent when the two arrows lie on one line through the origin.
function dependent() { return U.x * V.y - U.y * V.x === 0; }
function gcd(a, b) { return b === 0 ? Math.abs(a) : gcd(b, a % b); }
// One combination other than 0, 0 that gives (0, 0), for a dependent pair,
// in whole numbers: -v*x1 + u*x2, where u, v are one component of x1, x2
// and u is not 0, divided by their greatest common divisor.
function relation() {
  if (U.x === 0 && U.y === 0) return '1·x1 + 0·x2 = (0, 0)';
  var u = U.x !== 0 ? U.x : U.y, v = U.x !== 0 ? V.x : V.y;
  var g = gcd(u, v) * (u < 0 ? -1 : 1);
  return fmt(-v / g) + '·x1 + ' + fmt(u / g) + '·x2 = (0, 0)';
}
function arrow(p, colour, name) {
  var x1 = X(p.x), y1 = Y(p.y);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.beginPath(); ctx.arc(x1, y1, 7, 0, Math.PI * 2); ctx.fill();
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + vec(p), name === 'x1' ? 16 : 180, 22);
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // Frame and axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(X(-LIM) + 0.5, Y(LIM) + 0.5, 2 * LIM * S - 1, 2 * LIM * S - 1);
  ctx.beginPath();
  ctx.moveTo(X(-LIM), Y(0)); ctx.lineTo(X(LIM), Y(0));
  ctx.moveTo(X(0), Y(-LIM)); ctx.lineTo(X(0), Y(LIM));
  ctx.stroke();
  // The combinations, clipped to the plot.
  ctx.save();
  ctx.beginPath(); ctx.rect(X(-LIM), Y(LIM), 2 * LIM * S, 2 * LIM * S); ctx.clip();
  var dep = dependent();
  if (dep && !(U.x === 0 && U.y === 0 && V.x === 0 && V.y === 0)) {
    // The one line every combination lies on, dashed.
    var d = (U.x !== 0 || U.y !== 0) ? U : V;
    ctx.strokeStyle = TEXT; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(X(-20 * d.x), Y(-20 * d.y)); ctx.lineTo(X(20 * d.x), Y(20 * d.y));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = DIM;
  for (var a = -3; a <= 3; a++) {
    for (var b = -3; b <= 3; b++) {
      var px = a * U.x + b * V.x, py = a * U.y + b * V.y;
      ctx.beginPath(); ctx.arc(X(px), Y(py), 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  arrow(U, BLUE, 'x1');
  arrow(V, ORANGE, 'x2');
  // What the arrows are, in words.
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  var zero = U.x === 0 && U.y === 0 && V.x === 0 && V.y === 0;
  if (dep) {
    ctx.fillText(zero ? 'dependent: one point' : 'dependent: one line', 16, 368);
    ctx.fillStyle = DIM;
    ctx.fillText(relation(), 16, 390);
  } else {
    ctx.fillText('independent: whole plane', 16, 368);
    ctx.fillStyle = DIM;
    ctx.fillText('only 0·x1 + 0·x2 = (0, 0)', 16, 390);
  }
  ctx.fillText('tap or drag to move a tip', 16, 412);
  ctx.fillStyle = TEXT;
  ctx.fillText('reset', 280, 412);
}
// The word "reset", with a hit area of at least 44 by 44.
function onReset(pos) { return pos.x >= 250 && pos.y >= 380; }
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The whole-number point under the pointer, kept inside the plot.
function snap(pos) {
  var gx = Math.round((pos.x - OX) / S), gy = Math.round((OY - pos.y) / S);
  return { x: Math.max(-LIM, Math.min(LIM, gx)), y: Math.max(-LIM, Math.min(LIM, gy)) };
}
function inPlot(pos) {
  return pos.x >= X(-LIM) - 10 && pos.x <= X(LIM) + 10 && pos.y >= Y(LIM) - 10 && pos.y <= Y(-LIM) + 10;
}
// The tip nearer the pointer is the one that moves.
function nearer(pos) {
  var du = Math.hypot(pos.x - X(U.x), pos.y - Y(U.y));
  var dv = Math.hypot(pos.x - X(V.x), pos.y - Y(V.y));
  return du <= dv ? U : V;
}
var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onReset(pos)) {
    e.preventDefault();
    U.x = START_U.x; U.y = START_U.y; V.x = START_V.x; V.y = START_V.y;
    draw();
    return;
  }
  if (!inPlot(pos)) return;
  e.preventDefault();
  dragging = nearer(pos);
  var p = snap(pos);
  dragging.x = p.x; dragging.y = p.y;
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var p = snap(getPos(e));
  dragging.x = p.x; dragging.y = p.y;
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
