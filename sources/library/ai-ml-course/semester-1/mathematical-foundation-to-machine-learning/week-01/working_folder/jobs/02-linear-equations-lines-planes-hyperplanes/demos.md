=== boundary
```js canvas title="Turn and shift the boundary" size=340x468 hide-code
// A linear classifier with two features. The boundary is the line
// w1*x1 + w2*x2 + b = 0. The turn slider sets the direction:
// w1 = cos(turn), w2 = sin(turn). The shift slider sets b = -shift.
// A point is called a square where w1*x1 + w2*x2 + b > 0, and a
// triangle where it is below 0. Points on the wrong side get a ring.
var T_MIN = 0, T_MAX = 180, T_STEP = 15;
var S_MIN = 0, S_MAX = 10, S_STEP = 0.5;
var START_T = 90, START_S = 3;
var turn = START_T, shift = START_S;

// The same twelve points as the figure above.
var TRI = [[1, 1], [1, 2.8], [2.5, 0.5], [3.5, 1.5], [0.8, 5], [2, 2.2]];
var SQ = [[6, 4], [7, 2], [8, 5], [9, 1], [5, 5], [5.5, 3.5]];

// Colours chosen for the dark canvas: triangles orange, squares blue,
// as in every demo of the course; the boundary white.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', TRIC = '#f2a65a', SQC = '#7895d8', OFF = '#4a4e5c';

// The plot: x1 from 0 to 10 and x2 from 0 to 6, one unit = 30.8 px.
var PL = 16, PR = 324, PT = 58, S = 30.8, PB = PT + 6 * S;
function X(v) { return PL + v * S; }
function Y(v) { return PB - v * S; }

// The sliders: a track, and under it a row of bars.
var TL = 60, TR = 316;
var TT = 330, ST = 404;            // track heights for turn and shift
function stops(min, max, step) { return Math.round((max - min) / step); }
function toX(v, min, max) { return TL + (v - min) / (max - min) * (TR - TL); }
function fromX(px, min, max, step) {
  var v = min + (px - TL) / (TR - TL) * (max - min);
  v = Math.round((v - min) / step) * step + min;
  return Math.max(min, Math.min(max, v));
}

// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function weights(t) {
  var a = t * Math.PI / 180;
  return [Math.cos(a), Math.sin(a)];
}
// The value w1*x1 + w2*x2 + b for one point.
function value(p, t, s) {
  var w = weights(t);
  return w[0] * p[0] + w[1] * p[1] - s;
}
// How many points sit on the wrong side (a value of exactly 0 counts as wrong).
function wrongCount(t, s) {
  var n = 0, i;
  for (i = 0; i < TRI.length; i++) if (value(TRI[i], t, s) >= -1e-9) n++;
  for (i = 0; i < SQ.length; i++) if (value(SQ[i], t, s) <= 1e-9) n++;
  return n;
}

function drawTri(p, wrong) {
  var x = X(p[0]), y = Y(p[1]);
  ctx.fillStyle = TRIC;
  ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 7, y + 5); ctx.lineTo(x - 7, y + 5); ctx.closePath(); ctx.fill();
  if (wrong) ring(x, y);
}
function drawSq(p, wrong) {
  var x = X(p[0]), y = Y(p[1]);
  ctx.fillStyle = SQC;
  ctx.fillRect(x - 5.5, y - 5.5, 11, 11);
  if (wrong) ring(x, y);
}
function ring(x, y) {
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.stroke();
}

// The square side, shaded faintly, and the boundary line.
function drawBoundary() {
  var w = weights(turn);
  // p0 is the point of the line nearest (0, 0); d runs along the line.
  var p0 = [w[0] * shift, w[1] * shift], d = [-w[1], w[0]], F = 40;
  var a = [p0[0] - F * d[0], p0[1] - F * d[1]];
  var c = [p0[0] + F * d[0], p0[1] + F * d[1]];
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  ctx.fillStyle = 'rgba(120, 149, 216, 0.14)';
  ctx.beginPath();
  ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(c[0]), Y(c[1]));
  ctx.lineTo(X(c[0] + F * w[0]), Y(c[1] + F * w[1]));
  ctx.lineTo(X(a[0] + F * w[0]), Y(a[1] + F * w[1]));
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(c[0]), Y(c[1])); ctx.stroke();
  ctx.restore();
}

// One row of bars under a slider: the number of wrong points at every
// stop of that slider, with the other slider held where it is.
function bars(y, min, max, step, countAt) {
  var n = stops(min, max, step), i;
  for (i = 0; i <= n; i++) {
    var v = min + i * step, k = countAt(v), x = toX(v, min, max);
    if (k === 0) {
      ctx.fillStyle = TEXT;
      ctx.beginPath(); ctx.arc(x, y - 3, 3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = DIM;
      ctx.fillRect(x - 2.5, y - k * 1.6, 5, k * 1.6);
    }
  }
}
function slider(name, value, y, min, max) {
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText(name, 16, y - 14);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var wt = weights(turn), k = wrongCount(turn, shift), i;

  // The boundary's equation, and how many points are on the wrong side.
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(fmt(wt[0]) + '·x1 + ' + fmt(wt[1]) + '·x2 − ' + fmt(shift) + ' = 0', 16, 22);
  ctx.fillStyle = k === 0 ? TEXT : DIM;
  ctx.fillText(k === 0 ? 'every point on its own side' : 'wrong side: ' + k + ' of 12', 16, 44);

  // The plot: frame, the square side shaded, the boundary, then the points.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  drawBoundary();
  for (i = 0; i < TRI.length; i++) drawTri(TRI[i], value(TRI[i], turn, shift) >= -1e-9);
  for (i = 0; i < SQ.length; i++) drawSq(SQ[i], value(SQ[i], turn, shift) <= 1e-9);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('shaded: value above 0, square side', 16, PB + 20);

  // The sliders, each with its row of bars.
  slider('turn = ' + turn + '°', turn, TT, T_MIN, T_MAX);
  bars(TT + 38, T_MIN, T_MAX, T_STEP, function (v) { return wrongCount(v, shift); });
  slider('shift = ' + fmt(shift), shift, ST, S_MIN, S_MAX);
  bars(ST + 38, S_MIN, S_MAX, S_STEP, function (v) { return wrongCount(turn, v); });
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('bars: wrong points; dot: none', 16, ST + 54);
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
  if (Math.abs(pos.y - TT) < 26) return 't';
  if (Math.abs(pos.y - ST) < 26) return 's';
  return null;
}
function setFrom(which, pos) {
  if (which === 't') turn = fromX(pos.x, T_MIN, T_MAX, T_STEP);
  else shift = fromX(pos.x, S_MIN, S_MAX, S_STEP);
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
