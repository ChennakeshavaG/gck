=== block
```js canvas title="Convolution, ReLU and pooling" size=340x556 hide-code
// Convolution, ReLU and pooling on the 6 x 6 image. The image and the
// filter are drawn on top, the feature map and the pooled map under them.
// Step and Back move the window one position; "all" fills the whole map.
// Tap a pixel or a map cell to jump there, or drag the outlined window.
// ReLU and pool change how the map is shown and what pooling receives.
// The lines under the maps show the multiply-and-add for this position.
var IMG = [
  [1, 0, 0, 0, 0, 1],
  [0, 1, 0, 0, 1, 0],
  [0, 0, 1, 1, 0, 0],
  [1, 0, 0, 0, 1, 0],
  [0, 1, 0, 0, 1, 0],
  [0, 0, 1, 0, 1, 0]
];
var FILTERS = [
  { name: 'filter 2: vertical line', k: [[-1, 1, -1], [-1, 1, -1], [-1, 1, -1]] },
  { name: 'filter 1: diagonal', k: [[1, -1, -1], [-1, 1, -1], [-1, -1, 1]] }
];
var POOLS = ['off', 'max', 'average'];
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c';
var BRIGHT = '#c9ccd6', DARK = '#1d1f27', POS = '#7895d8', NEG = '#f2a65a', WIN = '#f4d35e';
// Layout, in canvas units.
var IX = 8, IY = 32, IC = 24;          // image: 6 cells of 24
var KX = 196, KY = 32, KC = 24;        // filter: 3 cells of 24
var MX = 8, MY = 214, MC = 32;         // feature map: 4 cells of 32
var PX = 196, PY = 214, PC = 48;       // pooled map: 2 cells of 48
var SUM_Y = 368;
var BH = 54, ROW1 = 438, ROW2 = 496;
var B1 = [8, 91, 174, 257], BW1 = 75;  // filter, back, step, all
var B2 = [8, 174], BW2 = 158;          // ReLU, pool
var fIndex = 0, pos = 0, relu = false, pool = 0;

function kernel() { return FILTERS[fIndex].k; }
// The convolution value at map cell (r, c): multiply and add.
function conv(r, c) {
  var k = kernel(), sum = 0;
  for (var i = 0; i < 3; i++)
    for (var j = 0; j < 3; j++) sum += k[i][j] * IMG[r + i][c + j];
  return sum;
}
// The value the map shows: after ReLU when ReLU is on.
function shown(r, c) { var v = conv(r, c); return relu ? Math.max(0, v) : v; }
function minus(v) { return v < 0 ? '−' + (-v) : String(v); }
// One line per filter row: the three products and their sum.
function rowLine(r, c, i) {
  var k = kernel(), line = 'row ' + i + ': ', sum = 0;
  for (var j = 0; j < 3; j++) {
    var wt = k[i][j], px = IMG[r + i][c + j];
    sum += wt * px;
    var term = Math.abs(wt) + '×' + px;
    if (j === 0) line += (wt < 0 ? '−' : '') + term;
    else line += (wt < 0 ? ' − ' : ' + ') + term;
  }
  return { text: line + ' = ' + minus(sum), sum: sum };
}
// The pooled value of block (bi, bj), or null while a cell is missing.
function pooled(bi, bj) {
  if ((2 * bi + 1) * 4 + (2 * bj + 1) > pos) return null;
  var vals = [];
  for (var i = 0; i < 2; i++)
    for (var j = 0; j < 2; j++) vals.push(shown(2 * bi + i, 2 * bj + j));
  if (POOLS[pool] === 'max') return Math.max.apply(null, vals);
  return (vals[0] + vals[1] + vals[2] + vals[3]) / 4;
}
function cellColour(v) { return v > 0 ? POS : (v < 0 ? NEG : null); }
function drawCell(x, y, c, v, show) {
  ctx.strokeStyle = GRID; ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, c - 1, c - 1);
  if (!show) return;
  var col = cellColour(v);
  if (col) {
    ctx.globalAlpha = Math.min(1, 0.35 + Math.abs(v) / 5);
    ctx.fillStyle = col; ctx.fillRect(x + 1, y + 1, c - 2, c - 2);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = TEXT; ctx.font = '13px monospace'; ctx.textAlign = 'center';
  ctx.fillText(minus(v), x + c / 2, y + c / 2 + 1);
}
function button(x, y, bw, label) {
  ctx.strokeStyle = DIM; ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, bw - 2, BH - 2);
  ctx.fillStyle = TEXT; ctx.font = '13px monospace'; ctx.textAlign = 'center';
  ctx.fillText(label, x + bw / 2, y + BH / 2 + 1);
}
function draw() {
  var pr = Math.floor(pos / 4), pc = pos % 4, r, c;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText(FILTERS[fIndex].name, 8, 14);
  // The image: 1s light, 0s dark, the value in each pixel.
  for (r = 0; r < 6; r++) {
    for (c = 0; c < 6; c++) {
      var v = IMG[r][c], x = IX + c * IC, y = IY + r * IC;
      ctx.fillStyle = v ? BRIGHT : DARK; ctx.fillRect(x, y, IC, IC);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, IC - 1, IC - 1);
      ctx.fillStyle = v ? DARK : DIM; ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(v), x + IC / 2, y + IC / 2 + 1);
    }
  }
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(IX + pc * IC + 1.5, IY + pr * IC + 1.5, 3 * IC - 3, 3 * IC - 3);
  // The filter, its weights coloured by sign.
  var k = kernel();
  for (r = 0; r < 3; r++)
    for (c = 0; c < 3; c++) drawCell(KX + c * KC, KY + r * KC, KC, k[r][c], true);
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = DIM;
  ctx.fillText('stride 1', KX, KY + 3 * KC + 18);
  ctx.fillText('window at (' + pr + ', ' + pc + ')', KX, KY + 3 * KC + 38);
  // The feature map, filled up to the current position.
  ctx.fillStyle = TEXT; ctx.textAlign = 'left';
  ctx.fillText(relu ? 'after ReLU, 4 by 4' : 'feature map, 4 by 4', MX, MY - 14);
  for (r = 0; r < 4; r++)
    for (c = 0; c < 4; c++) drawCell(MX + c * MC, MY + r * MC, MC, shown(r, c), r * 4 + c <= pos);
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(MX + pc * MC + 1.5, MY + pr * MC + 1.5, MC - 3, MC - 3);
  // The pooled map, or a note when pooling is off.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  if (pool === 0) {
    ctx.fillStyle = DIM;
    ctx.fillText('pooling off', PX, PY - 14);
  } else {
    ctx.fillText(POOLS[pool] + ', 2 by 2', PX, PY - 14);
    ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(MX + 2 * MC, MY); ctx.lineTo(MX + 2 * MC, MY + 4 * MC);
    ctx.moveTo(MX, MY + 2 * MC); ctx.lineTo(MX + 4 * MC, MY + 2 * MC);
    ctx.stroke();
    for (r = 0; r < 2; r++)
      for (c = 0; c < 2; c++) {
        var pv = pooled(r, c);
        drawCell(PX + c * PC, PY + r * PC, PC, pv === null ? 0 : pv, pv !== null);
      }
  }
  // The multiply-and-add for the current position.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  var sums = [];
  for (var i = 0; i < 3; i++) {
    var line = rowLine(pr, pc, i);
    sums.push(minus(line.sum));
    ctx.fillText(line.text, 8, SUM_Y + 18 * i);
  }
  var total = conv(pr, pc);
  var last = 'total: ' + sums.join(' + ').replace(/\+ −/g, '− ') + ' = ' + minus(total);
  if (relu) last += ', ReLU ' + Math.max(0, total);
  ctx.fillText(last, 8, SUM_Y + 54);
  // The buttons.
  button(B1[0], ROW1, BW1, 'filter');
  button(B1[1], ROW1, BW1, 'back');
  button(B1[2], ROW1, BW1, 'step');
  button(B1[3], ROW1, BW1, 'all');
  button(B2[0], ROW2, BW2, relu ? 'ReLU: on' : 'ReLU: off');
  button(B2[1], ROW2, BW2, 'pool: ' + POOLS[pool]);
}
function act(b) {
  if (b === 0) { fIndex = (fIndex + 1) % FILTERS.length; pos = 0; }
  if (b === 1) pos = Math.max(0, pos - 1);
  if (b === 2) pos = Math.min(15, pos + 1);
  if (b === 3) pos = 15;
  if (b === 4) relu = !relu;
  if (b === 5) pool = (pool + 1) % POOLS.length;
  draw();
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(p) {
  var i;
  if (p.y >= ROW1 && p.y <= ROW1 + BH)
    for (i = 0; i < 4; i++) if (p.x >= B1[i] && p.x <= B1[i] + BW1) return i;
  if (p.y >= ROW2 && p.y <= ROW2 + BH)
    for (i = 0; i < 2; i++) if (p.x >= B2[i] && p.x <= B2[i] + BW2) return 4 + i;
  return -1;
}
// The window position for a point on the image (window centred on the
// point, kept inside) or on the map (that cell), or -1.
function posAt(p) {
  var r, c;
  if (p.x >= IX && p.x < IX + 6 * IC && p.y >= IY && p.y < IY + 6 * IC) {
    r = Math.floor((p.y - IY) / IC) - 1;
    c = Math.floor((p.x - IX) / IC) - 1;
  } else if (p.x >= MX && p.x < MX + 4 * MC && p.y >= MY && p.y < MY + 4 * MC) {
    r = Math.floor((p.y - MY) / MC);
    c = Math.floor((p.x - MX) / MC);
  } else return -1;
  r = Math.max(0, Math.min(3, r));
  c = Math.max(0, Math.min(3, c));
  return r * 4 + c;
}
// True when the point is inside the current window on the image.
function onWindow(p) {
  var x = IX + (pos % 4) * IC, y = IY + Math.floor(pos / 4) * IC;
  return p.x >= x && p.x <= x + 3 * IC && p.y >= y && p.y <= y + 3 * IC;
}
var dragging = false, tapStart = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts clean, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = false; tapStart = null;
  var p = getPos(e);
  var b = buttonAt(p);
  if (b >= 0) { e.preventDefault(); act(b); return; }
  if (onWindow(p)) { e.preventDefault(); dragging = true; return; }
  if (posAt(p) < 0) return;
  if (e.touches) { tapStart = p; return; }   // a touch may still be a scroll
  pos = posAt(p); dragging = true; draw();   // a mouse jumps at once
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var q = posAt(getPos(e));
  if (q >= 0 && q !== pos) { pos = q; draw(); }
}
function release(e) {
  if (tapStart && e.changedTouches) {
    var p = getPos(e);
    // A short touch that did not move is a tap: jump there.
    if (Math.abs(p.x - tapStart.x) < 12 && Math.abs(p.y - tapStart.y) < 12) {
      var q = posAt(p);
      if (q >= 0) { pos = q; draw(); }
    }
  }
  dragging = false; tapStart = null;
}
function cancel() { dragging = false; tapStart = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', cancel);
draw();
```
