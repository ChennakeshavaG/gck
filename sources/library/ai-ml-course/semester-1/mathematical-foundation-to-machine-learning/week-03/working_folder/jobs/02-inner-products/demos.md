=== shadowmove
```js canvas title="Move y and watch its shadow" size=340x380 hide-code
// x = (2, 1) is fixed. The reader moves y by dragging its tip or by
// tapping a point. The demo draws the shadow of y on the line of x
// and writes the dot product, the shadow's length and the projection.
var XV = [2, 1];
var y = [1, 2];
// Colours chosen for the dark canvas: x white, y orange, shadow blue.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
// The plot: from -3 to 3 across and -2.5 to 3 up, 50 px a unit.
var PL = 20, PT = 16, S = 50;
var PR = PL + 6 * S, PB = PT + 5.5 * S;
function X(v) { return PL + (v + 3) * S; }
function Y(v) { return PT + (3 - v) * S; }
function fromPx(px, py) {
  // Snap to halves so the numbers stay short.
  var a = Math.round(((px - PL) / S - 3) * 2) / 2;
  var b = Math.round((3 - (py - PT) / S) * 2) / 2;
  return [Math.max(-3, Math.min(3, a)), Math.max(-2.5, Math.min(3, b))];
}
// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x0, y0, x1, y1, colour) {
  var a = Math.atan2(y1 - y0, x1 - x0);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 10 * Math.cos(a - 0.4), y1 - 10 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 10 * Math.cos(a + 0.4), y1 - 10 * Math.sin(a + 0.4));
  ctx.fill();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // Grid at whole numbers, then the axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  var i;
  for (i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(X(i), PT); ctx.lineTo(X(i), PB); ctx.stroke(); }
  for (i = -2; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(PL, Y(i)); ctx.lineTo(PR, Y(i)); ctx.stroke(); }
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0)); ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB); ctx.stroke();
  // The line through x, dashed, across the whole plot.
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(X(-3), Y(-1.5)); ctx.lineTo(X(3), Y(1.5)); ctx.stroke();
  // The projection p = (x.y / x.x) x, and the drop from y to p.
  var d = XV[0] * y[0] + XV[1] * y[1];
  var t = d / 5;
  var p = [t * XV[0], t * XV[1]];
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(X(y[0]), Y(y[1])); ctx.lineTo(X(p[0]), Y(p[1])); ctx.stroke();
  ctx.setLineDash([]);
  // The shadow, thick and blue, from the origin to p.
  ctx.strokeStyle = ONE; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(p[0]), Y(p[1])); ctx.stroke();
  arrow(X(0), Y(0), X(XV[0]), Y(XV[1]), TEXT);
  if (y[0] !== 0 || y[1] !== 0) arrow(X(0), Y(0), X(y[0]), Y(y[1]), MOVE);
  // The handle on the tip of y.
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(X(y[0]), Y(y[1]), 7, 0, Math.PI * 2); ctx.fill();
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = TEXT; ctx.fillText('x', X(XV[0]) + 6, Y(XV[1]) + 16);
  ctx.fillStyle = MOVE; ctx.fillText('y', X(y[0]) + 10, Y(y[1]) - 8);
  // The numbers under the plot.
  // Four lines, 20 px apart, so the last one ends inside the canvas.
  var base = PB + 18;
  ctx.fillStyle = MOVE;
  ctx.fillText('y = (' + fmt(y[0]) + ', ' + fmt(y[1]) + ')', 16, base);
  ctx.fillStyle = TEXT;
  // The zero vector has no angle, so it gets its own words.
  var zero = y[0] === 0 && y[1] === 0;
  ctx.fillText('x·y = ' + fmt(d) + (zero ? ': y is the zero vector' : d > 0 ? ': along x' : d < 0 ? ': behind' : ': at right angles'), 16, base + 20);
  ctx.fillStyle = ONE;
  ctx.fillText('shadow = ' + fmt(d) + ' / 2.24 = ' + fmt(d / Math.sqrt(5)), 16, base + 40);
  ctx.fillStyle = DIM;
  ctx.fillText('projection (' + fmt(p[0]) + ', ' + fmt(p[1]) + ')', 16, base + 60);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches && e.touches.length ? e.touches[0] : e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function inPlot(pos) { return pos.x >= PL && pos.x <= PR && pos.y >= PT && pos.y <= PB; }
var dragging = false, start = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  // A touch on the handle (a 44 px wide target) drags y and stops scrolling.
  if (Math.hypot(pos.x - X(y[0]), pos.y - Y(y[1])) < 22) {
    e.preventDefault(); dragging = true; return;
  }
  // Anywhere else the page still scrolls; a tap without movement places y.
  start = inPlot(pos) ? pos : null;
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var pos = getPos(e);
  y = fromPx(pos.x, pos.y);
  draw();
}
function release(e) {
  if (!e.changedTouches && e.type === 'mouseup' && Date.now() - lastTouch < 800) return;
  if (!dragging && start) {
    var pos = getPos(e);
    if (Math.hypot(pos.x - start.x, pos.y - start.y) < 10) { y = fromPx(pos.x, pos.y); draw(); }
  }
  dragging = false; start = null;
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
draw();
```
