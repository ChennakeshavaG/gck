=== follow
```js canvas title="Gram-Schmidt on two vectors" size=340x400 hide-code
// Two basis vectors v1 and v2 (orange, the things you move) and the orthonormal
// pair q1, q2 (blue) that Gram-Schmidt makes from them:
// q1 = v1 / |v1|, w = v2 - (v2 . q1) q1, q2 = w / |w|.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
// The plot: x from -2.6 to 3.8, y from -2.6 to 3.0, one unit = 50 px.
var PL = 10, PR = 330, PT = 10, PB = 290, S = 50;
var OX = PL + 2.6 * S, OY = PT + 3.0 * S;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }
var v = [[3, 1], [2, 2]];                // the two handles, snapped to 0.5
//
function fmt(n) {
  var r = Math.round(n * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x, y, colour, width) {
  var tx = X(x), ty = Y(y), ang = Math.atan2(ty - OY, tx - OX);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(tx - 10 * Math.cos(ang - 0.4), ty - 10 * Math.sin(ang - 0.4));
  ctx.lineTo(tx - 10 * Math.cos(ang + 0.4), ty - 10 * Math.sin(ang + 0.4));
  ctx.closePath(); ctx.fill();
}
function label(text, x, y, colour) {
  ctx.font = '14px monospace'; ctx.fillStyle = colour; ctx.textAlign = 'left';
  ctx.fillText(text, X(x) + 6, Y(y) - 6);
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // frame, axes and the unit circle
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.beginPath(); ctx.moveTo(PL, OY); ctx.lineTo(PR, OY); ctx.moveTo(OX, PT); ctx.lineTo(OX, PB); ctx.stroke();
  ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.arc(OX, OY, S, 0, Math.PI * 2); ctx.stroke();
  var a = v[0], b = v[1];
  var la = Math.hypot(a[0], a[1]);
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  if (la === 0) {
    arrow(b[0], b[1], MOVE, 2);
    ctx.setLineDash([]);
    ctx.fillStyle = TEXT;
    ctx.fillText('v1 is the zero vector:', 16, 318);
    ctx.fillText('not part of a basis', 16, 338);
    handles();
    return;
  }
  var q1 = [a[0] / la, a[1] / la];
  var s = b[0] * q1[0] + b[1] * q1[1];          // shadow of v2 on q1
  var wv = [b[0] - s * q1[0], b[1] - s * q1[1]];  // the part at a right angle
  var lw = Math.hypot(wv[0], wv[1]);
  // the shadow: a dashed drop from v2 to the line of v1
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(X(b[0]), Y(b[1])); ctx.lineTo(X(s * q1[0]), Y(s * q1[1])); ctx.stroke();
  ctx.setLineDash([]);
  arrow(a[0], a[1], MOVE, 2); label('v1', a[0], a[1], MOVE);
  arrow(b[0], b[1], MOVE, 2); label('v2', b[0], b[1], MOVE);
  arrow(q1[0], q1[1], ONE, 3); label('q1', q1[0], q1[1], ONE);
  ctx.fillStyle = MOVE;
  ctx.fillText('v1 = (' + fmt(a[0]) + ', ' + fmt(a[1]) + ')  v2 = (' + fmt(b[0]) + ', ' + fmt(b[1]) + ')', 16, 314);
  ctx.fillStyle = ONE;
  ctx.fillText('q1 = (' + fmt(q1[0]) + ', ' + fmt(q1[1]) + ')', 16, 336);
  if (lw < 1e-9) {
    ctx.fillStyle = TEXT;
    ctx.fillText('v2 is on the line of v1:', 16, 358);
    ctx.fillText('nothing is left for q2', 16, 378);
  } else {
    var q2 = [wv[0] / lw, wv[1] / lw];
    arrow(q2[0], q2[1], ONE, 3); label('q2', q2[0], q2[1], ONE);
    // a right-angle mark between q1 and q2
    var k = 0.18;
    ctx.strokeStyle = ONE; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(k * q1[0]), Y(k * q1[1]));
    ctx.lineTo(X(k * q1[0] + k * q2[0]), Y(k * q1[1] + k * q2[1]));
    ctx.lineTo(X(k * q2[0]), Y(k * q2[1]));
    ctx.stroke();
    ctx.fillStyle = ONE;
    ctx.fillText('q2 = (' + fmt(q2[0]) + ', ' + fmt(q2[1]) + ')', 16, 358);
    ctx.fillStyle = DIM;
    ctx.fillText('q1·q2 = 0, both of length 1', 16, 380);
  }
  handles();
}
function handles() {
  for (var i = 0; i < 2; i++) {
    ctx.fillStyle = MOVE;
    ctx.beginPath(); ctx.arc(X(v[i][0]), Y(v[i][1]), 7, 0, Math.PI * 2); ctx.fill();
  }
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches && e.touches.length ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function snap(n) { return Math.round(n * 2) / 2; }
function inPlot(p) { return p.x >= PL && p.x <= PR && p.y >= PT && p.y <= PB; }
function place(i, p) {
  var x = snap((p.x - OX) / S), y = snap((OY - p.y) / S);
  v[i] = [Math.max(-2.5, Math.min(3.5, x)), Math.max(-2.5, Math.min(2.5, y))];
}
function nearest(p) {
  var best = 0, bd = Infinity;
  for (var i = 0; i < 2; i++) {
    var d = Math.hypot(p.x - X(v[i][0]), p.y - Y(v[i][1]));
    if (d < bd) { bd = d; best = i; }
  }
  return { i: best, d: bd };
}
var dragging = -1, tapStart = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e), n = nearest(p);
  if (n.d < 26) {                         // a handle: 52 units across, over 44 px
    e.preventDefault();
    dragging = n.i;
  } else if (inPlot(p)) {
    tapStart = { x: p.x, y: p.y, t: Date.now() };  // maybe a tap; the page may still scroll
  }
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  place(dragging, getPos(e));
  draw();
}
function release(e) {
  if (dragging < 0 && tapStart) {
    var p = getPos(e);
    if (Math.hypot(p.x - tapStart.x, p.y - tapStart.y) < 10 && Date.now() - tapStart.t < 500 && inPlot(p)) {
      place(nearest(p).i, p);
      draw();
    }
  }
  dragging = -1; tapStart = null;
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', function (e) { if (Date.now() - lastTouch >= 800) release(e); });
addListener(canvas, 'touchend', release);
draw();
```
