=== inside
```js canvas title="Does it stay inside?" size=340x560 hide-code
// A candidate set in the plane, two points u and v on it, a scalar k
// (lambda). The demo draws u + v (a ring) and k*u (a square) and says
// whether each is still in the set: check (a) and check (b).
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', SET = '#7895d8', OFF = '#4a4e5c';

// The plot: x from -3.85 to 3.85, y from -3.25 to 3.25, 40 px per unit.
var PL = 16, PR = 324, PT = 56, PB = 316, S = 40;
var OX = (PL + PR) / 2, OY = (PT + PB) / 2;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }
function fromPx(px, py) { return [(px - OX) / S, (OY - py) / S]; }

// The four sets. inside(p) says whether p is in the set; onto(p) moves
// a point to the nearest point of the set, so u and v always stay on it.
var EPS = 1e-9;
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function snap(v) { return Math.round(v * 10) / 10; }
var SETS = [
  { name: 'y-axis',
    inside: function (p) { return Math.abs(p[0]) < EPS; },
    onto: function (p) { return [0, snap(clamp(p[1], -2, 2))]; },
    u: [0, 1], v: [0, 1.5] },
  { name: 'x = 1',
    inside: function (p) { return Math.abs(p[0] - 1) < EPS; },
    onto: function (p) { return [1, snap(clamp(p[1], -2, 2))]; },
    u: [1, 1], v: [1, 2] },
  { name: 'square',
    inside: function (p) { return Math.abs(p[0]) <= 1 + EPS && Math.abs(p[1]) <= 1 + EPS; },
    onto: function (p) { return [snap(clamp(p[0], -1, 1)), snap(clamp(p[1], -1, 1))]; },
    u: [1, 1], v: [0.5, 0.5] },
  { name: 'two axes',
    inside: function (p) { return Math.abs(p[0]) < EPS || Math.abs(p[1]) < EPS; },
    onto: function (p) {
      // Onto the nearer axis.
      if (Math.abs(p[0]) < Math.abs(p[1])) return [0, snap(clamp(p[1], -2, 2))];
      return [snap(clamp(p[0], -2, 2)), 0];
    },
    u: [1, 0], v: [0, 1] }
];
var which = 0;
var u = SETS[0].u.slice(), v = SETS[0].v.slice();
var K_MIN = -2, K_MAX = 2, K_STEP = 0.5, k = -2;

// The slider for k and the row of set buttons.
var TL = 60, TR = 316, KT = 446;
var BY = 500, BH = 44, BW = 77, BX = 16;
function toX(val) { return TL + (val - K_MIN) / (K_MAX - K_MIN) * (TR - TL); }
function kFromX(px) {
  var val = K_MIN + (px - TL) / (TR - TL) * (K_MAX - K_MIN);
  val = Math.round(val / K_STEP) * K_STEP;
  return clamp(val, K_MIN, K_MAX);
}

// A number as text, with a real minus sign and at most two decimals.
function fmt(n) {
  var r = Math.round(n * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function pt(p) { return '(' + fmt(p[0]) + ', ' + fmt(p[1]) + ')'; }

// Draw the set itself in blue.
function drawSet() {
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  ctx.strokeStyle = SET; ctx.lineWidth = 3;
  ctx.beginPath();
  if (which === 0) { ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB); }
  if (which === 1) { ctx.moveTo(X(1), PT); ctx.lineTo(X(1), PB); }
  if (which === 3) {
    ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
    ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  }
  ctx.stroke();
  if (which === 2) {
    ctx.lineWidth = 2;
    ctx.strokeRect(X(-1), Y(1), 2 * S, 2 * S);
  }
  ctx.restore();
}

// A point drawn only if it is on the plot.
function onPlot(p) { return X(p[0]) >= PL && X(p[0]) <= PR && Y(p[1]) >= PT && Y(p[1]) <= PB; }

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  var set = SETS[which];
  var sum = [u[0] + v[0], u[1] + v[1]];
  var mul = [k * u[0], k * u[1]];
  var sumIn = set.inside(sum), mulIn = set.inside(mul);

  ctx.font = '15px monospace';
  ctx.fillStyle = SET;
  ctx.fillText('set: ' + set.name, 16, 22);
  ctx.fillStyle = DIM;
  ctx.font = '13px monospace';
  ctx.fillText('holds 0: ' + (set.inside([0, 0]) ? 'yes' : 'no, so not a subspace'), 16, 42);

  // Frame and axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();
  drawSet();

  // u + v as an orange ring, k*u as an orange square outline.
  ctx.strokeStyle = MOVE; ctx.lineWidth = 2;
  if (onPlot(sum)) { ctx.beginPath(); ctx.arc(X(sum[0]), Y(sum[1]), 8, 0, Math.PI * 2); ctx.stroke(); }
  if (onPlot(mul)) { ctx.strokeRect(X(mul[0]) - 7, Y(mul[1]) - 7, 14, 14); }

  // u and v as white dots with their names.
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  [[u, 'u'], [v, 'v']].forEach(function (a) {
    ctx.beginPath(); ctx.arc(X(a[0][0]), Y(a[0][1]), 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(a[1], X(a[0][0]) + 10, Y(a[0][1]) - 8);
  });

  // The results in words.
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('u = ' + pt(u) + '  v = ' + pt(v), 16, 340);
  ctx.fillStyle = sumIn ? TEXT : MOVE;
  ctx.fillText('(a) u + v = ' + pt(sum) + (sumIn ? ' in' : ' OUT'), 16, 364);
  ctx.fillStyle = mulIn ? TEXT : MOVE;
  ctx.fillText('(b) ' + fmt(k) + 'u = ' + pt(mul) + (mulIn ? ' in' : ' OUT'), 16, 388);

  // Slider for k.
  ctx.fillStyle = MOVE;
  ctx.font = '14px monospace';
  ctx.fillText('λ = ' + fmt(k), 16, KT - 16);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, KT); ctx.lineTo(TR, KT); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(k), KT, 9, 0, Math.PI * 2); ctx.fill();

  // Set buttons.
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var i = 0; i < SETS.length; i++) {
    var bx = BX + i * BW;
    ctx.strokeStyle = i === which ? SET : OFF;
    ctx.lineWidth = i === which ? 2 : 1;
    ctx.strokeRect(bx + 2, BY, BW - 4, BH);
    ctx.fillStyle = i === which ? SET : DIM;
    ctx.fillText(SETS[i].name, bx + BW / 2, BY + 27);
  }
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function dist(a, px, py) { return Math.hypot(X(a[0]) - px, Y(a[1]) - py); }
function moveNearer(pos) {
  var p = SETS[which].onto(fromPx(pos.x, pos.y));
  if (dist(u, pos.x, pos.y) <= dist(v, pos.x, pos.y)) u = p; else v = p;
}

var dragging = null, lastTouch = 0, tapStart = null;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  // Set buttons.
  if (pos.y >= BY - 4 && pos.y <= BY + BH + 4) {
    var i = Math.floor((pos.x - BX) / BW);
    if (i >= 0 && i < SETS.length) {
      e.preventDefault();
      which = i; u = SETS[i].u.slice(); v = SETS[i].v.slice();
      draw();
    }
    return;
  }
  // The slider takes touches in a band 52 units tall.
  if (Math.abs(pos.y - KT) < 26) {
    e.preventDefault(); dragging = 'k'; k = kFromX(pos.x); draw(); return;
  }
  // A handle: within 26 units of u or v.
  if (dist(u, pos.x, pos.y) < 26) { e.preventDefault(); dragging = 'u'; return; }
  if (dist(v, pos.x, pos.y) < 26) { e.preventDefault(); dragging = 'v'; return; }
  // Anywhere else on the plot: a tap moves the nearer point there, and
  // a touch that moves scrolls the page as usual.
  if (pos.y >= PT && pos.y <= PB) tapStart = pos;
}
function move(e) {
  if (!e.touches && Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (tapStart && Math.hypot(pos.x - tapStart.x, pos.y - tapStart.y) > 10) tapStart = null;
  if (!dragging) return;
  e.preventDefault();
  if (dragging === 'k') k = kFromX(pos.x);
  else {
    var p = SETS[which].onto(fromPx(pos.x, pos.y));
    if (dragging === 'u') u = p; else v = p;
  }
  draw();
}
function release(e) {
  if (tapStart) { moveNearer(tapStart); draw(); }
  tapStart = null; dragging = null;
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

draw();
```
