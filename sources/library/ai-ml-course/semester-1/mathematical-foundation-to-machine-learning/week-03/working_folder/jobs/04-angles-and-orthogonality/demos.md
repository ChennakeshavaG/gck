=== twoarrows
```js canvas title="Two arrows and their angle" size=340x470 hide-code
// Two vectors from the origin. The reader drags a tip (or taps a point
// to move the nearer tip there); tips snap to whole-number grid points,
// so 0, 90 and 180 degrees can be reached exactly. Below the plot the
// demo writes x, y, the dot product, the lengths, cos(theta) and theta,
// and a strip from -1 to 1 shows where cos(theta) sits.
var X0 = [2, 1], Y0 = [1, 3];
var vx = X0.slice(), vy = Y0.slice();
// Colours for the dark canvas: x is white and solid, y orange and dashed.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
// The plot: -4 to 4 on both axes, one unit = 26 px, centred.
var S = 26, CX = 170, CY = 124, R = 4;
function PX(v) { return CX + v * S; }
function PY(v) { return CY - v * S; }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function len(a) { return Math.sqrt(dot(a, a)); }
// A number as text: a real minus sign, at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function vecText(a) { return '(' + fmt(a[0]) + ', ' + fmt(a[1]) + ')'; }
function arrow(a, colour, dash) {
  var ex = PX(a[0]), ey = PY(a[1]);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = 2.5;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.setLineDash([]);
  // The arrowhead, pointing along the vector.
  var t = Math.atan2(ey - CY, ex - CX);
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(ex - 10 * Math.cos(t - 0.4), ey - 10 * Math.sin(t - 0.4));
  ctx.lineTo(ex - 10 * Math.cos(t + 0.4), ey - 10 * Math.sin(t + 0.4));
  ctx.closePath(); ctx.fill();
  // A ring at the tip shows where to drag.
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.stroke();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // Grid, then axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  for (var i = -R; i <= R; i++) {
    ctx.globalAlpha = i === 0 ? 1 : 0.35;
    ctx.beginPath();
    ctx.moveTo(PX(i), PY(R)); ctx.lineTo(PX(i), PY(-R));
    ctx.moveTo(PX(-R), PY(i)); ctx.lineTo(PX(R), PY(i));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.font = '12px monospace'; ctx.fillStyle = DIM; ctx.textAlign = 'left';
  ctx.fillText('4', PX(4) - 10, PY(0) + 14);
  ctx.fillText('4', PX(0) + 4, PY(4) + 10);
  // The two arrows; a zero vector is drawn as a ring at the origin.
  if (len(vx) > 0) arrow(vx, TEXT, []); else { ctx.strokeStyle = TEXT; ctx.beginPath(); ctx.arc(CX, CY, 7, 0, Math.PI * 2); ctx.stroke(); }
  if (len(vy) > 0) arrow(vy, MOVE, [7, 5]); else { ctx.strokeStyle = MOVE; ctx.beginPath(); ctx.arc(CX, CY, 10, 0, Math.PI * 2); ctx.stroke(); }
  // The numbers.
  var d = dot(vx, vy), nx = len(vx), ny = len(vy);
  var y0 = 254;
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = TEXT; ctx.fillText('x = ' + vecText(vx), 16, y0);
  ctx.fillStyle = MOVE; ctx.fillText('y = ' + vecText(vy), 180, y0);
  ctx.fillStyle = TEXT;
  ctx.fillText('xᵀy = ' + fmt(d), 16, y0 + 24);
  ctx.fillText('|x||y| = ' + fmt(nx * ny), 180, y0 + 24);
  var name, c = null;
  if (nx === 0 || ny === 0) {
    name = 'zero vector: xᵀy = 0, no angle';
  } else {
    c = d / (nx * ny);
    c = Math.max(-1, Math.min(1, c));
    var th = Math.acos(c) * 180 / Math.PI;
    ctx.fillText('cos θ = ' + fmt(c), 16, y0 + 48);
    ctx.fillText('θ = ' + fmt(th) + '°', 180, y0 + 48);
    if (Math.abs(d) < 1e-9) name = '90°: perpendicular';
    else if (Math.abs(c - 1) < 1e-9) name = '0°: same direction';
    else if (Math.abs(c + 1) < 1e-9) name = '180°: opposite directions';
    else if (d > 0) name = 'under 90°: xᵀy > 0';
    else name = 'over 90°: xᵀy < 0';
  }
  ctx.fillStyle = ONE; ctx.fillText(name, 16, y0 + 74);
  // The strip: cos(theta) from -1 to 1, with the three cases marked.
  var L = 40, Rr = 300, SY = 384;
  ctx.strokeStyle = OFF; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(L, SY); ctx.lineTo(Rr, SY); ctx.stroke();
  ctx.font = '12px monospace'; ctx.fillStyle = DIM; ctx.textAlign = 'center';
  var marks = [[-1, '−1', '180°'], [0, '0', '90°'], [1, '1', '0°']];
  for (var m = 0; m < 3; m++) {
    var mx = L + (marks[m][0] + 1) / 2 * (Rr - L);
    ctx.strokeStyle = DIM; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(mx, SY - 9); ctx.lineTo(mx, SY + 9); ctx.stroke();
    ctx.fillText(marks[m][1], mx, SY + 24);
    ctx.fillText(marks[m][2], mx, SY + 40);
  }
  ctx.textAlign = 'left';
  ctx.fillText('cos θ', L, SY - 16);
  if (c !== null) {
    var cx = L + (c + 1) / 2 * (Rr - L);
    ctx.fillStyle = ONE;
    ctx.beginPath(); ctx.arc(cx, SY, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = DIM; ctx.textAlign = 'left';
  ctx.fillText('angle under each value', L, SY + 60);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The grid point under a position, kept inside the plot.
function snap(pos) {
  var gx = Math.round((pos.x - CX) / S), gy = Math.round((CY - pos.y) / S);
  return [Math.max(-R, Math.min(R, gx)), Math.max(-R, Math.min(R, gy))];
}
function inPlot(pos) {
  return pos.x > PX(-R) - 13 && pos.x < PX(R) + 13 && pos.y > PY(R) - 13 && pos.y < PY(-R) + 13;
}
function dist(pos, a) { return Math.hypot(pos.x - PX(a[0]), pos.y - PY(a[1])); }
var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!inPlot(pos)) return;
  var which = dist(pos, vx) <= dist(pos, vy) ? 'x' : 'y';
  var near = Math.min(dist(pos, vx), dist(pos, vy)) < 26;
  // Starting on a tip drags it, and only then is page scrolling blocked.
  // A tap elsewhere moves the nearer tip to that grid point.
  if (near) { e.preventDefault(); dragging = which; }
  if (which === 'x') vx = snap(pos); else vy = snap(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var p = snap(getPos(e));
  if (dragging === 'x') vx = p; else vy = p;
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
