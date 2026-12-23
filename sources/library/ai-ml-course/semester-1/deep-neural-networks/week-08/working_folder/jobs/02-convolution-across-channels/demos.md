=== channels
```js canvas title="One filter across two channels" size=340x520 hide-code
// One filter on a two-channel input. Each channel is drawn with the
// window of its kernel slice outlined; the slices are under them. Step
// moves the window one position and fills three small maps: what
// channel 1 gives, what channel 2 gives, and the output, which is the
// two added plus the bias. "example" switches between three inputs.
var EXAMPLES = [
  { name: '3×3×2 filter, b = 0, as worked above', b: 0,
    c1: [[1,2,3,0],[4,5,6,1],[7,8,9,2],[0,1,2,3]],
    c2: [[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]],
    k1: [[1,0,-1],[1,0,-1],[1,0,-1]],
    k2: [[0,1,0],[1,0,1],[0,1,0]] },
  { name: 'second input, 3×3×2 filter, b = 1', b: 1,
    c1: [[1,2,0,1],[0,1,3,1],[2,1,0,0],[1,0,1,2]],
    c2: [[0,1,1,0],[1,0,2,1],[0,2,1,1],[1,1,0,0]],
    k1: [[1,0,-1],[1,0,-1],[1,0,-1]],
    k2: [[0,1,0],[1,1,1],[0,1,0]] },
  { name: '4×4×2, 2×2×2 filter, b = 2', b: 2,
    c1: [[1,2,3,0],[4,5,6,1],[7,8,9,2],[0,1,2,3]],
    c2: [[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]],
    k1: [[1,0],[0,-1]],
    k2: [[1,1],[1,1]] }
];
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c', WIN = '#f4d35e';
var CELL = '#262833', KER = '#33406a', POS = '#7895d8', NEG = '#f2a65a';
// Layout, in canvas units.
var GX = [20, 180], GY = 52, GC = 30;          // the two channels
var KY = 210, KC = 24;                          // the two slices
var SUM_Y = 314;                                // the sum lines
var MX = [10, 122, 234], MY = 372, MC = 26;     // the three small maps
var BY = 464, BH = 48, BW = 78, BX = [8, 90, 172, 254];
var LABELS = ['example', 'back', 'step', 'all'];
var ex = 0, pos = 0;
function minus(v) { return v < 0 ? '−' + (-v) : String(v); }
function info() {
  var e = EXAMPLES[ex], k = e.k1.length, o = 4 - k + 1;
  return { e: e, k: k, o: o, total: o * o };
}
// The multiply-and-add of one slice over one channel at window (r, c).
function part(img, ker, r, c) {
  var s = 0;
  for (var i = 0; i < ker.length; i++)
    for (var j = 0; j < ker.length; j++) s += img[r + i][c + j] * ker[i][j];
  return s;
}
function cellText(v, x, y, size, color) {
  ctx.fillStyle = color; ctx.textAlign = 'center';
  ctx.fillText(minus(v), x + size / 2, y + size / 2 + 1);
}
function drawGrid(vals, x0, y0, size, fill) {
  for (var r = 0; r < vals.length; r++) {
    for (var c = 0; c < vals[r].length; c++) {
      var x = x0 + c * size, y = y0 + r * size;
      ctx.fillStyle = fill; ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
      cellText(vals[r][c], x, y, size, TEXT);
    }
  }
}
function draw() {
  var s = info(), e = s.e;
  var pr = Math.floor(pos / s.o), pc = pos % s.o;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle'; ctx.font = '13px monospace';
  ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText(e.name, 8, 14);
  ctx.fillText('position (' + pr + ', ' + pc + '): ' + (pos + 1) + ' of ' + s.total, 8, 32);
  // The two channels, each with its window.
  var chans = [e.c1, e.c2], kers = [e.k1, e.k2], parts = [];
  for (var ch = 0; ch < 2; ch++) {
    ctx.font = '12px monospace';
    drawGrid(chans[ch], GX[ch], GY, GC, CELL);
    ctx.strokeStyle = WIN; ctx.lineWidth = 3;
    ctx.strokeRect(GX[ch] + pc * GC + 1.5, GY + pr * GC + 1.5, s.k * GC - 3, s.k * GC - 3);
    ctx.fillStyle = DIM; ctx.textAlign = 'left'; ctx.font = '12px monospace';
    ctx.fillText('channel ' + (ch + 1), GX[ch], GY + 4 * GC + 12);
    // The slice, centred under its channel.
    var kx = GX[ch] + (4 * GC - s.k * KC) / 2;
    drawGrid(kers[ch], kx, KY, KC, KER);
    ctx.fillStyle = DIM; ctx.textAlign = 'left';
    ctx.fillText('slice ' + (ch + 1), kx, KY + s.k * KC + 12);
    parts.push(part(chans[ch], kers[ch], pr, pc));
  }
  // The sum for this position.
  var out = parts[0] + parts[1] + e.b;
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('channel 1 gives ' + minus(parts[0]) + ', channel 2 gives ' + minus(parts[1]), 8, SUM_Y);
  ctx.fillText('output = ' + minus(parts[0]) + ' + ' + minus(parts[1]) + ' + ' + e.b + ' = ' + minus(out), 8, SUM_Y + 20);
  // The three small maps, filled up to the current position.
  var titles = ['channel 1', 'channel 2', 'output'];
  ctx.font = '12px monospace';
  for (var m = 0; m < 3; m++) {
    ctx.fillStyle = DIM; ctx.textAlign = 'left';
    ctx.fillText(titles[m], MX[m], MY - 12);
    for (var r = 0; r < s.o; r++) {
      for (var c = 0; c < s.o; c++) {
        var x = MX[m] + c * MC, y = MY + r * MC, k = r * s.o + c;
        ctx.strokeStyle = GRID; ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, MC - 1, MC - 1);
        if (k > pos) continue;
        var a = part(e.c1, e.k1, r, c), b = part(e.c2, e.k2, r, c);
        var v = m === 0 ? a : m === 1 ? b : a + b + e.b;
        // Output values are tinted by sign: orange below 0, blue above, 0 plain.
        if (m === 2 && v !== 0) {
          ctx.fillStyle = v < 0 ? NEG : POS; ctx.globalAlpha = 0.45;
          ctx.fillRect(x + 1, y + 1, MC - 2, MC - 2); ctx.globalAlpha = 1;
        }
        cellText(v, x, y, MC, TEXT);
      }
    }
    ctx.strokeStyle = WIN; ctx.lineWidth = 2;
    ctx.strokeRect(MX[m] + pc * MC + 1, MY + pr * MC + 1, MC - 2, MC - 2);
  }
  ctx.fillStyle = TEXT; ctx.textAlign = 'center'; ctx.font = '14px monospace';
  var midY = MY + s.o * MC / 2;
  ctx.fillText('+', (MX[0] + s.o * MC + MX[1]) / 2, midY);
  ctx.fillText('+b=', (MX[1] + s.o * MC + MX[2]) / 2, midY);
  // The buttons.
  ctx.font = '13px monospace';
  for (var i = 0; i < 4; i++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[i] + 1, BY + 1, BW - 2, BH - 2);
    ctx.fillStyle = TEXT; ctx.textAlign = 'center';
    ctx.fillText(LABELS[i], BX[i] + BW / 2, BY + BH / 2 + 1);
  }
}
function act(b) {
  var s = info();
  if (b === 0) { ex = (ex + 1) % EXAMPLES.length; pos = 0; }
  if (b === 1) pos = Math.max(0, pos - 1);
  if (b === 2) pos = Math.min(s.total - 1, pos + 1);
  if (b === 3) pos = s.total - 1;
  draw();
}
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(p) {
  if (p.y < BY || p.y > BY + BH) return -1;
  for (var i = 0; i < 4; i++) if (p.x >= BX[i] && p.x <= BX[i] + BW) return i;
  return -1;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  // Only a press on a button is taken; anywhere else the page scrolls.
  if (b >= 0) { e.preventDefault(); act(b); }
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
draw();
```
