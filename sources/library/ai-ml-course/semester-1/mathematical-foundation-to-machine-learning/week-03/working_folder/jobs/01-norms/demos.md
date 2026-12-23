=== movep
```js canvas title="Move p" size=340x404 hide-code
// The unit circle of the p-norm: every vector (a, b) with length 1 when
// lengths are measured with the p the slider sets. The grey dashed shapes
// are p = 1 (diamond), p = 2 (circle) and p = infinity (square). The ring
// is (3, 4) divided by its p-norm, which lies on the orange shape.
var STOPS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 15, 20, Infinity];
var k = 4;                          // the slider starts at p = 2
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', OFF = '#4a4e5c';
//
// The plot: centre (100, 168), one unit = 62 px, from -1.4 to 1.4.
var CX = 100, CY = 168, S = 62;
function X(a) { return CX + a * S; }
function Y(b) { return CY - b * S; }
//
// The slider track, and the strip under it.
var TL = 40, TR = 316, TRACK = 300;
function stopX(i) { return TL + i / (STOPS.length - 1) * (TR - TL); }
function stripY(v) { return 374 - (v - 4) * 12; }   // length 4 low, 7 high
//
// The p-norm of (a, b).
function norm(a, b, p) {
  a = Math.abs(a); b = Math.abs(b);
  if (p === Infinity) return Math.max(a, b);
  return Math.pow(Math.pow(a, p) + Math.pow(b, p), 1 / p);
}
function pText(p) { return p === Infinity ? 'infinity' : String(p); }
//
// Draw the unit circle of p: in each direction, go out until length is 1.
function shape(p, colour, dash, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  for (var i = 0; i <= 720; i++) {
    var t = i / 720 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
    var r = 1 / norm(c, s, p);
    if (i === 0) ctx.moveTo(X(r * c), Y(r * s));
    else ctx.lineTo(X(r * c), Y(r * s));
  }
  ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);
}
//
function draw() {
  var p = STOPS[k], len = norm(3, 4, p);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // The value of p, and the length of (3, 4) under it.
  ctx.font = '16px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('p = ' + pText(p), 16, 24);
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('length of (3, 4): ' + len.toFixed(2), 16, 48);
  // Axes, the three grey shapes, then the shape for p.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X(-1.4), CY); ctx.lineTo(X(1.4), CY);
  ctx.moveTo(CX, Y(1.4)); ctx.lineTo(CX, Y(-1.4));
  ctx.stroke();
  shape(1, DIM, [3, 4], 1);
  shape(2, DIM, [3, 4], 1);
  shape(Infinity, DIM, [3, 4], 1);
  shape(p, MOVE, [], 2.5);
  // The ring: (3, 4) scaled to length 1 under this p.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CX, CY); ctx.lineTo(X(3 / len), Y(4 / len));
  ctx.stroke();
  ctx.beginPath(); ctx.arc(X(3 / len), Y(4 / len), 5, 0, Math.PI * 2); ctx.stroke();
  // Words beside the plot.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('grey dashed:', 196, 104);
  ctx.fillText('p = 1, 2 and', 196, 120);
  ctx.fillText('infinity', 196, 136);
  ctx.fillStyle = TEXT;
  ctx.fillText('ring: (3, 4)', 196, 184);
  ctx.fillText('divided by', 196, 200);
  ctx.fillText('its length', 196, 216);
  // The slider.
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('p', 16, TRACK + 5);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(stopX(k), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  // The strip: the length of (3, 4) at every stop of the slider.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (var i = 0; i < STOPS.length; i++) {
    var y = stripY(norm(3, 4, STOPS[i]));
    if (i === 0) ctx.moveTo(stopX(i), y); else ctx.lineTo(stopX(i), y);
  }
  ctx.stroke();
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(TL, stripY(4)); ctx.lineTo(TR, stripY(4)); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(stopX(k), stripY(len), 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('7', 24, stripY(7) + 4);
  ctx.fillText('4', 24, stripY(4) + 4);
  ctx.fillText('length of (3, 4) for each p', TL, 398);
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
// The slider and the strip under it both take taps: from y 274 to 386.
function onSlider(pos) { return pos.y > TRACK - 26 && pos.y < 386; }
function setFrom(pos) {
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS.length - 1));
  k = Math.max(0, Math.min(STOPS.length - 1, i));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onSlider(pos)) {
    e.preventDefault();
    dragging = true;
    setFrom(pos);
    draw();
  }
  // A touch anywhere else still scrolls the page.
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
//
draw();
```
