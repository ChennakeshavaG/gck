=== stack-builder
```js canvas title="Build a stack and watch the receptive field" size=340x600 hide-code
// Build a stack of layers and watch the receptive field grow. Each button
// adds a layer at the top of the stack. The grid is a 40 x 40 input; the
// orange square is the patch one value of the last layer sees, and the
// grey outlines are the patches of the layers below it.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ORANGE = '#f2a65a', OFF = '#4a4e5c', GRIDLINE = '#2c2f3a';
var GN = 40, CELL = 6, GX = 50, GY = 30;     // the input grid
var MAX = 6;                                  // the most layers the table shows
var EXAMPLE = [['conv 3x3', 3, 1], ['pool 2x2', 2, 2], ['conv 3x3', 3, 1], ['conv 3x3', 3, 1]];
var stack = [];
function example() { stack = EXAMPLE.slice(); }
example();
//
// Walk up the stack with RF_l = RF_(l-1) + (k - 1) x J_(l-1) and J_l = J_(l-1) x s.
function walk() {
  var rf = 1, j = 1, rows = [];
  stack.forEach(function (layer) {
    var k = layer[1], s = layer[2];
    var before = rf, jBefore = j;
    rf = rf + (k - 1) * j;
    j = j * s;
    rows.push({ name: layer[0], k: k, s: s, j: j, rf: rf, before: before, jBefore: jBefore });
  });
  return rows;
}
//
// The buttons, in two rows under the table.
var BW = 104, BH = 56;   // 56 units shows as about 45 px on a 320 px screen
var buttons = [
  { x: 8, y: 470, text: 'conv 3x3', add: ['conv 3x3', 3, 1] },
  { x: 118, y: 470, text: 'conv 5x5', add: ['conv 5x5', 5, 1] },
  { x: 228, y: 470, text: 'pool 2x2', add: ['pool 2x2', 2, 2] },
  { x: 8, y: 534, text: 'undo', act: function () { stack.pop(); } },
  { x: 118, y: 534, text: 'clear', act: function () { stack = []; } },
  { x: 228, y: 534, text: 'example', act: example }
];
function enabled(b) {
  if (b.add) return stack.length < MAX;
  if (b.text === 'undo' || b.text === 'clear') return stack.length > 0;
  return true;
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var hit = buttons.find(function (b) { return p.x >= b.x && p.x <= b.x + BW && p.y >= b.y && p.y <= b.y + BH; });
  if (!hit) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!enabled(hit)) return;
  if (hit.add) stack.push(hit.add); else hit.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
// A square of side n input pixels, centred in the grid and cut off at its edge.
function square(n) {
  var left = Math.floor((GN - n) / 2);
  var a = Math.max(0, left), b = Math.min(GN, left + n);
  return { x: GX + a * CELL, y: GY + a * CELL, size: (b - a) * CELL };
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('tap a button to add a layer', 8, 18);
  //
  // The input grid, one cell per pixel.
  ctx.strokeStyle = GRIDLINE;
  ctx.lineWidth = 1;
  for (var i = 0; i <= GN; i++) {
    ctx.beginPath();
    ctx.moveTo(GX + i * CELL + 0.5, GY); ctx.lineTo(GX + i * CELL + 0.5, GY + GN * CELL);
    ctx.moveTo(GX, GY + i * CELL + 0.5); ctx.lineTo(GX + GN * CELL, GY + i * CELL + 0.5);
    ctx.stroke();
  }
  var rows = walk();
  // The patches of the earlier layers, as grey outlines.
  rows.forEach(function (row, idx) {
    if (idx === rows.length - 1) return;
    var sq = square(row.rf);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(sq.x + 0.5, sq.y + 0.5, sq.size, sq.size);
  });
  // The patch of the last layer, filled.
  var last = rows[rows.length - 1];
  var rf = last ? last.rf : 1;
  var sq = square(rf);
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = ORANGE;
  ctx.fillRect(sq.x, sq.y, sq.size, sq.size);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = ORANGE;
  ctx.lineWidth = 2;
  ctx.strokeRect(sq.x + 1, sq.y + 1, sq.size - 1, sq.size - 1);
  //
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  var msg = last ? 'one value sees ' + rf + ' × ' + rf + ' inputs' : 'no layers: a pixel sees itself';
  ctx.fillText(msg, 8, 292);
  if (rf > GN) {
    ctx.font = '13px monospace';
    ctx.fillStyle = DIM;
    ctx.fillText('(wider than this 40 × 40 input)', 8, 310);
  }
  //
  // The running table: kernel, stride, jump after the layer, receptive field.
  var COLS = [8, 128, 168, 216, 276];
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ['layer', 'k', 's', 'jump', 'RF'].forEach(function (t, c) { ctx.fillText(t, COLS[c], 334); });
  rows.forEach(function (row, idx) {
    var y = 354 + idx * 18;
    ctx.fillStyle = idx === rows.length - 1 ? ORANGE : TEXT;
    [row.name, row.k, row.s, row.j, row.rf].forEach(function (t, c) { ctx.fillText(String(t), COLS[c], y); });
  });
  // The step that made the last row.
  if (last) {
    ctx.fillStyle = ORANGE;
    ctx.fillText('RF = ' + last.before + ' + (' + last.k + ' - 1) × ' + last.jBefore + ' = ' + last.rf, 8, 460);
  }
  //
  buttons.forEach(function (b) {
    var on = enabled(b);
    ctx.strokeStyle = on ? DIM : OFF;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, BW, BH);
    ctx.fillStyle = on ? TEXT : OFF;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.text, b.x + BW / 2, b.y + 33);
    ctx.textAlign = 'left';
  });
}
draw();
```
