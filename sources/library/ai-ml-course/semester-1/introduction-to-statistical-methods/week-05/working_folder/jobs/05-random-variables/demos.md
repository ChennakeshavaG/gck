=== choose
```js canvas title="Choose the random variable" size=340x510 hide-code
// Two dice give 36 outcomes, drawn as a 6 by 6 grid: first die across,
// second die down. Tap a rule under the picture. The rule is the random
// variable X: it gives each of the 36 cells one number. Each cell shows its
// number and is shaded by it, and the bars show P(X = x), the number of
// cells out of 36 that get each value x. The cells never change; only the
// rule does, and the bars follow from it.
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BLUE = '#7895d8', INK = '#14161d';
//
// The pairs numbered 1 to 36: by their sum, and pairs with the same sum
// by the first die, so (1,1) is 1, (1,2) is 2, (2,1) is 3, (1,3) is 4.
var PAIRS = [];
for (var a0 = 1; a0 <= 6; a0++) for (var b0 = 1; b0 <= 6; b0++) PAIRS.push([a0, b0]);
PAIRS.sort(function (p, q) { return (p[0] + p[1]) - (q[0] + q[1]) || p[0] - q[0]; });
var NUMBER = {};
PAIRS.forEach(function (p, i) { NUMBER[p[0] + ',' + p[1]] = i + 1; });
//
// The five rules, in the order of the buttons.
var RULES = [
  { label: 'sum', say: 'X = the sum of the faces',
    f: function (a, b) { return a + b; } },
  { label: 'larger face', say: 'X = the larger face',
    f: function (a, b) { return Math.max(a, b); } },
  { label: 'sixes', say: 'X = the number of sixes',
    f: function (a, b) { return (a === 6 ? 1 : 0) + (b === 6 ? 1 : 0); } },
  { label: 'first die', say: 'X = the first die',
    f: function (a, b) { return a; } },
  { label: 'pair number', say: 'X = the pair\'s number',
    f: function (a, b) { return NUMBER[a + ',' + b]; } },
];
var pick = 0;   // start with the sum, as in the figure above
//
// Layout, in canvas units.
var GX = 88, GY = 62, CELL = 28, PITCH = 30;   // the grid
var BASE = 376, TALL = 88, MAXN = 25;         // bars: 25 cells is the tallest
var BL = 20, BR = 320;                         // bars run across this width
// Buttons: three on the first row, two on the second. Each is 32 tall and
// takes taps over 44 units.
var BUTTONS = [
  { x: 10, y: 424, w: 100 }, { x: 120, y: 424, w: 100 }, { x: 230, y: 424, w: 100 },
  { x: 10, y: 468, w: 155 }, { x: 175, y: 468, w: 155 },
];
//
// A shade from dark (smallest value) to light blue (largest value).
function shade(t) {
  var lo = [38, 43, 58], hi = [120, 149, 216];
  var c = lo.map(function (v, i) { return Math.round(v + (hi[i] - v) * t); });
  return 'rgb(' + c.join(',') + ')';
}
//
function draw() {
  var rule = RULES[pick];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The values of X on the grid, and how many cells get each.
  var count = {}, vals = [];
  for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) {
    var v = rule.f(a, b);
    if (!(v in count)) { count[v] = 0; vals.push(v); }
    count[v]++;
  }
  vals.sort(function (p, q) { return p - q; });
  var lo = vals[0], hi = vals[vals.length - 1];
  function t(v) { return hi === lo ? 0.5 : (v - lo) / (hi - lo); }
  // The rule in words.
  ctx.font = '15px monospace';
  ctx.fillStyle = BLUE;
  ctx.textAlign = 'left';
  ctx.fillText(rule.say, 12, 22);
  // Grid labels.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('first die', GX + 3 * PITCH - 1, 40);
  for (var i = 0; i < 6; i++) {
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), GX + i * PITCH + CELL / 2, GY - 6);
    ctx.textAlign = 'right';
    ctx.fillText(String(i + 1), GX - 8, GY + i * PITCH + CELL / 2 + 4);
  }
  ctx.textAlign = 'left';
  ctx.fillText('second', 10, GY + 82);
  ctx.fillText('die', 10, GY + 98);
  // The 36 cells, each shaded by its value and showing it.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  for (a = 1; a <= 6; a++) for (b = 1; b <= 6; b++) {
    v = rule.f(a, b);
    var x = GX + (a - 1) * PITCH, y = GY + (b - 1) * PITCH;
    ctx.fillStyle = shade(t(v));
    ctx.fillRect(x, y, CELL, CELL);
    ctx.fillStyle = t(v) > 0.55 ? INK : TEXT;
    ctx.fillText(String(v), x + CELL / 2, y + CELL / 2 + 5);
  }
  // The bars: one per value, as tall as its number of cells, in the shade of
  // its cells.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('P(X = x): cells out of 36', 12, 260);
  // One bar scale for every rule, so heights compare across rules.
  ctx.textAlign = 'right';
  ctx.fillText('fixed scale', 328, 260);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(BL - 6, BASE + 0.5); ctx.lineTo(BR + 6, BASE + 0.5); ctx.stroke();
  var n = vals.length, step = (BR - BL) / n, bw = Math.max(3, step * 0.7);
  vals.forEach(function (v, k) {
    var cx = BL + step * (k + 0.5), bh = count[v] / MAXN * TALL;
    ctx.fillStyle = shade(t(v));
    ctx.fillRect(cx - bw / 2, BASE - bh, bw, bh);
    ctx.strokeStyle = DIM;
    ctx.strokeRect(cx - bw / 2 + 0.5, BASE - bh + 0.5, bw - 1, bh - 1);
    if (n <= 12) {
      ctx.fillStyle = TEXT;
      ctx.textAlign = 'center';
      ctx.fillText(String(count[v]), cx, BASE - bh - 5);
      ctx.fillStyle = DIM;
      ctx.fillText(String(v), cx, BASE + 16);
    }
  });
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  if (n > 12) {
    ctx.fillStyle = TEXT;
    ctx.fillText('1 cell each: 1/36', (BL + BR) / 2, BASE - 14);
    ctx.fillStyle = DIM;
    ctx.fillText('1', BL + step / 2, BASE + 16);
    ctx.fillText('36', BR - step / 2, BASE + 16);
  }
  ctx.fillText('value x', (BL + BR) / 2, BASE + 34);
  // The buttons; the chosen rule is filled.
  ctx.font = '13px monospace';
  BUTTONS.forEach(function (bt, k) {
    var on = k === pick;
    ctx.fillStyle = on ? BLUE : 'rgba(0,0,0,0)';
    ctx.strokeStyle = on ? BLUE : DIM;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(bt.x + 0.5, bt.y + 0.5, bt.w - 1, 31);
    if (on) ctx.fill();
    ctx.stroke();
    ctx.fillStyle = on ? INK : TEXT;
    ctx.textAlign = 'center';
    ctx.fillText(RULES[k].label, bt.x + bt.w / 2, bt.y + 21);
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// Which button a point is on, with 6 units of extra height above and below.
function buttonAt(pos) {
  for (var k = 0; k < BUTTONS.length; k++) {
    var bt = BUTTONS[k];
    if (pos.x >= bt.x && pos.x <= bt.x + bt.w && pos.y >= bt.y - 6 && pos.y <= bt.y + 38) return k;
  }
  return -1;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var k = buttonAt(getPos(e));
  if (k < 0) return;   // a touch elsewhere still scrolls the page
  e.preventDefault();
  pick = k;
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```
