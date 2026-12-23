=== thresholds
```js canvas title="Move the hidden thresholds" size=340x414 hide-code
// The XOR network of the figure, with the two hidden thresholds on sliders.
// h1 fires (gives 1) when x1 + x2 >= t1, h2 fires when x1 + x2 >= t2, and the
// output is step(h1 - h2 - 0.5): it says 1 only when h1 fires and h2 does not.
// Thresholds are kept in tenths (k1 = 10 * t1) so the comparisons are exact.
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ONE = '#7895d8', ZERO = '#f2a65a';
var C1 = '#b39ddb', C2 = '#80cbc4', BAD = '#ff4d6d';
//
// The four corners of XOR: inputs and the right answer.
var CORNERS = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
var MIN = -5, MAX = 25;            // threshold range, in tenths: -0.5 to 2.5
var k1, k2;
function reset() { k1 = 5; k2 = 25; }
//
// Layout, in canvas units.
var PY = 50, PS = 140;                       // panel top and size
var LX0 = 16, RX0 = 184;                     // left and right panel left edges
var SL = [{ y: 330, label: 'h1' }, { y: 392, label: 'h2' }];
var TX0 = 40, TX1 = 300;                     // slider track ends
function px(x0, v) { return x0 + 20 + v * 100; }   // value 0 to 1 -> 100 units
function py(v) { return PY + PS - 20 - v * 100; }
function tx(k) { return TX0 + (k - MIN) / (MAX - MIN) * (TX1 - TX0); }
function fmt(k) { return (k / 10).toFixed(1); }
//
// Run one corner through the network.
function run(c) {
  var s10 = (c[0] + c[1]) * 10;
  var h1 = s10 >= k1 ? 1 : 0, h2 = s10 >= k2 ? 1 : 0;
  var out = h1 - h2 - 0.5 >= 0 ? 1 : 0;
  return { h1: h1, h2: h2, out: out, ok: out === c[2] };
}
//
// A corner: a triangle where XOR gives 1, a square where it gives 0,
// filled in its class colour when the network gets it right, and drawn as an
// outline with no fill, in the "wrong" colour, when the network gets it wrong.
function mark(x, y, cls, bad) {
  ctx.beginPath();
  if (cls) { ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y + 5); ctx.lineTo(x - 6, y + 5); ctx.closePath(); }
  else ctx.rect(x - 5, y - 5, 10, 10);
  if (bad) {
    ctx.strokeStyle = BAD; ctx.lineWidth = 2; ctx.setLineDash([]);
    ctx.stroke();
  } else {
    ctx.fillStyle = cls ? ONE : ZERO;
    ctx.fill();
  }
}
// The line x1 + x2 = t in the input panel, clipped to the panel.
function sumLine(k, colour, dash) {
  var t = k / 10;
  ctx.save();
  ctx.beginPath(); ctx.rect(LX0, PY, PS, PS); ctx.clip();
  ctx.strokeStyle = colour; ctx.lineWidth = 2; ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(px(LX0, -1), py(t + 1)); ctx.lineTo(px(LX0, 2), py(t - 2)); ctx.stroke();
  ctx.restore();
}
//
function draw() {
  var res = CORNERS.map(run), right = res.filter(function (r) { return r.ok; }).length;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = right === 4 ? ONE : TEXT;
  ctx.fillText(right + ' of 4 corners right', 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('input: x1, x2', LX0 + PS / 2, PY - 8);
  ctx.fillText('hidden: h1, h2', RX0 + PS / 2, PY - 8);
  ctx.strokeStyle = DIM; ctx.lineWidth = 1; ctx.setLineDash([]);
  ctx.strokeRect(LX0 + 0.5, PY + 0.5, PS, PS);
  ctx.strokeRect(RX0 + 0.5, PY + 0.5, PS, PS);
  // Input panel: the band where the output is 1, then the two lines.
  if (k1 < k2) {
    var a = k1 / 10, b = k2 / 10;
    ctx.save();
    ctx.beginPath(); ctx.rect(LX0, PY, PS, PS); ctx.clip();
    ctx.fillStyle = 'rgba(120, 149, 216, 0.22)';
    ctx.beginPath();
    ctx.moveTo(px(LX0, -1), py(a + 1)); ctx.lineTo(px(LX0, 2), py(a - 2));
    ctx.lineTo(px(LX0, 2), py(b - 2)); ctx.lineTo(px(LX0, -1), py(b + 1));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  sumLine(k1, C1, []);
  sumLine(k2, C2, [6, 4]);
  // Hidden panel: the side where the output is 1, and the output line h1 - h2 = 0.5.
  ctx.save();
  ctx.beginPath(); ctx.rect(RX0, PY, PS, PS); ctx.clip();
  ctx.fillStyle = 'rgba(120, 149, 216, 0.22)';
  ctx.beginPath();
  ctx.moveTo(px(RX0, -0.5), py(-1)); ctx.lineTo(px(RX0, 2.5), py(2));
  ctx.lineTo(px(RX0, 2.5), py(-1)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = TEXT; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(px(RX0, -0.5), py(-1)); ctx.lineTo(px(RX0, 2.5), py(2)); ctx.stroke();
  ctx.restore();
  // The corners, in both panels. Corners that land on the same hidden point sit side by side.
  var seen = {};
  res.forEach(function (r) { var key = r.h1 + ',' + r.h2; seen[key] = (seen[key] || 0) + 1; });
  var placed = {};
  CORNERS.forEach(function (c, i) {
    var r = res[i];
    mark(px(LX0, c[0]), py(c[1]), c[2], !r.ok);
    var key = r.h1 + ',' + r.h2, n = seen[key], j = placed[key] || 0;
    placed[key] = j + 1;
    mark(px(RX0, r.h1) + (j - (n - 1) / 2) * 16, py(r.h2), c[2], !r.ok);
  });
  // One row per corner: where it lands and what the network says.
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  CORNERS.forEach(function (c, i) {
    var r = res[i], y = 222 + i * 17;
    ctx.fillStyle = r.ok ? TEXT : BAD;
    ctx.fillText('x ' + c[0] + ',' + c[1] + '  h ' + r.h1 + ',' + r.h2 + '  out ' + r.out +
      '  want ' + c[2] + '  ' + (r.ok ? 'right' : 'wrong'), 16, y);
  });
  // The two sliders, each in the colour of its line.
  [k1, k2].forEach(function (k, i) {
    var s = SL[i], col = i ? C2 : C1;
    ctx.fillStyle = col;
    ctx.font = '13px monospace';
    ctx.fillText(s.label + ' fires when x1 + x2 >= ' + fmt(k), 16, s.y - 20);
    ctx.strokeStyle = DIM; ctx.lineWidth = 2; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(TX0, s.y); ctx.lineTo(TX1, s.y); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(tx(k), s.y, 9, 0, Math.PI * 2); ctx.fill();
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
function setFrom(i, x) {
  var k = Math.round(MIN + (x - TX0) / (TX1 - TX0) * (MAX - MIN));
  k = Math.max(MIN, Math.min(MAX, k));
  if (i === 0) k1 = k; else k2 = k;
  draw();
}
var active = -1, lastTouch = 0;
function down(e) {
  active = -1; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  active = -1;
  SL.forEach(function (s, i) { if (Math.abs(p.y - s.y) < 24 && p.x > TX0 - 22 && p.x < TX1 + 22) active = i; });
  if (active < 0) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  setFrom(active, p.x);
}
function move(e) {
  if (active < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(active, getPos(e).x);
}
function up() { active = -1; }
addListener(canvas, 'mousedown', down);
addListener(canvas, 'touchstart', down);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', up);
addListener(window, 'touchend', up);
addListener(window, 'touchcancel', up);
//
reset();
draw();
```
