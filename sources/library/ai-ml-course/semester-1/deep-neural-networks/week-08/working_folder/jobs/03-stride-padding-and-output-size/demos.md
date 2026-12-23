=== positions-row
```js canvas title="Kernel positions along one row" size=340x532 hide-code
// The output-size formula on one row of an image. The row holds n
// pixels with p zeros of padding at each end. A kernel k cells wide
// starts at the left and jumps s cells at a time; each place it fits is
// drawn as a bracket above the row and gives one output cell below it.
// Cells that no position covers are marked "unused". Tap - and + to
// change n, k, p and s; "start again" goes back to the first setting.
var START = { n: 6, k: 3, p: 0, s: 2 };
var LIMITS = { n: [3, 12], k: [1, 7], p: [0, 3], s: [1, 4] };
var v = {};
function reset() { for (var key in START) v[key] = START[key]; }
reset();
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c', CELL = '#2a2d38';
var PAD = '#1d1f27', WIN = '#f4d35e', OUT = '#7895d8', BAD = '#ff4d6d';
// Layout, in canvas units.
var ROW_Y = 160, OUT_Y = 236, SUM_Y = 300;
var GROUPS = [
  { key: 'n', x: 8, y: 372 }, { key: 'k', x: 176, y: 372 },
  { key: 'p', x: 8, y: 426 }, { key: 's', x: 176, y: 426 }
];
var BTN = 44, RESET = { x: 8, y: 480, w: 140, h: 44 };
var NAMES = { n: 'n', k: 'k', p: 'p', s: 's' };
var COLOURS = { n: TEXT, k: WIN, p: DIM, s: TEXT };

// Everything the picture needs, worked out from n, k, p and s.
function work() {
  var N = v.n + 2 * v.p;                  // the padded row
  var r = { N: N, fits: v.k <= N, starts: [], covered: [] };
  for (var i = 0; i < N; i++) r.covered.push(false);
  if (!r.fits) return r;
  r.room = N - v.k;                       // how far the left edge can move
  r.steps = Math.floor(r.room / v.s);     // whole jumps that still fit
  r.out = r.steps + 1;                    // + 1 for the starting position
  for (i = 0; i < r.out; i++) {
    var st = i * v.s;
    r.starts.push(st);
    for (var j = st; j < st + v.k; j++) r.covered[j] = true;
  }
  r.unused = r.covered.filter(function (c) { return !c; }).length;
  return r;
}
function nice(x) { return Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100); }

function draw() {
  var r = work();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('n = ' + v.n + ', k = ' + v.k + ', p = ' + v.p + ', s = ' + v.s, 8, 16);
  // The row: padding zeros dark and dashed, image pixels numbered.
  var c = Math.min(30, Math.floor((w - 16) / r.N));
  var x0 = Math.round((w - r.N * c) / 2);
  for (var i = 0; i < r.N; i++) {
    var pad = i < v.p || i >= r.N - v.p, x = x0 + i * c;
    ctx.fillStyle = pad ? PAD : CELL;
    ctx.fillRect(x, ROW_Y, c, c);
    ctx.setLineDash(pad ? [3, 2] : []);
    ctx.strokeStyle = GRID; ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, ROW_Y + 0.5, c - 1, c - 1);
    ctx.setLineDash([]);
    ctx.fillStyle = DIM; ctx.font = '12px monospace'; ctx.textAlign = 'center';
    ctx.fillText(pad ? '0' : String(i - v.p + 1), x + c / 2, ROW_Y + c / 2 + 1);
    if (r.fits && !r.covered[i]) {
      ctx.strokeStyle = BAD; ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, ROW_Y + 2, c - 4, c - 4);
    }
  }
  if (r.fits && r.unused > 0) {
    ctx.fillStyle = BAD; ctx.font = '12px monospace'; ctx.textAlign = 'right';
    ctx.fillText('unused: ' + r.unused, w - 8, ROW_Y + c + 14);
  }
  // One bracket per kernel position, stacked above the row.
  if (r.fits) {
    var gap = Math.min(8, Math.floor(104 / r.out));
    ctx.strokeStyle = WIN; ctx.lineWidth = 2;
    r.starts.forEach(function (st, k) {
      var y = ROW_Y - 10 - gap * (r.out - 1 - k);
      var a = x0 + st * c + 2, b = x0 + (st + v.k) * c - 2;
      ctx.beginPath(); ctx.moveTo(a, y + 5); ctx.lineTo(a, y); ctx.lineTo(b, y); ctx.lineTo(b, y + 5); ctx.stroke();
    });
    ctx.fillStyle = WIN; ctx.font = '12px monospace'; ctx.textAlign = 'left';
    ctx.fillText('kernel positions: ' + r.out, 8, 38);
  }
  // The output row: one cell per position.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  if (r.fits) {
    ctx.fillText('output: ' + r.out + (r.out === 1 ? ' value' : ' values'), 8, OUT_Y - 14);
    var oc = Math.min(30, Math.floor((w - 16) / r.out));
    var ox = Math.round((w - r.out * oc) / 2);
    for (i = 0; i < r.out; i++) {
      ctx.fillStyle = OUT; ctx.globalAlpha = 0.35;
      ctx.fillRect(ox + i * oc + 1, OUT_Y + 1, oc - 2, oc - 2);
      ctx.globalAlpha = 1; ctx.strokeStyle = OUT; ctx.lineWidth = 1;
      ctx.strokeRect(ox + i * oc + 0.5, OUT_Y + 0.5, oc - 1, oc - 1);
      ctx.fillStyle = TEXT; ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(i + 1), ox + i * oc + oc / 2, OUT_Y + oc / 2 + 1);
    }
  } else {
    ctx.fillStyle = BAD;
    ctx.fillText('the kernel is wider than the padded row', 8, OUT_Y);
  }
  // The formula with the numbers put in.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('O = floor((n + 2p − k) / s) + 1', 8, SUM_Y);
  ctx.fillText('  = floor((' + v.n + ' + ' + 2 * v.p + ' − ' + v.k + ') / ' + v.s + ') + 1', 8, SUM_Y + 20);
  if (r.fits) {
    var q = r.room / v.s;
    var line = Number.isInteger(q)
      ? '  = ' + q + ' + 1 = ' + r.out
      : '  = floor(' + nice(q) + ') + 1 = ' + r.steps + ' + 1 = ' + r.out;
    ctx.fillText(line, 8, SUM_Y + 40);
    ctx.fillStyle = Number.isInteger(q) ? DIM : BAD;
    ctx.fillText(Number.isInteger(q) ? 'exact: the last jump ends at the edge' : 'not exact: rounded down', 8, SUM_Y + 60);
  }
  // The controls: - and + for each of n, k, p and s.
  GROUPS.forEach(function (g) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(g.x + 1, g.y + 1, BTN - 2, BTN - 2);
    ctx.strokeRect(g.x + 116 + 1, g.y + 1, BTN - 2, BTN - 2);
    ctx.fillStyle = TEXT; ctx.font = '18px monospace'; ctx.textAlign = 'center';
    ctx.fillText('−', g.x + BTN / 2, g.y + BTN / 2 + 1);
    ctx.fillText('+', g.x + 116 + BTN / 2, g.y + BTN / 2 + 1);
    ctx.fillStyle = COLOURS[g.key]; ctx.font = '14px monospace';
    ctx.fillText(NAMES[g.key] + ' = ' + v[g.key], g.x + 80, g.y + BTN / 2 + 1);
  });
  ctx.strokeStyle = DIM; ctx.lineWidth = 2;
  ctx.strokeRect(RESET.x + 1, RESET.y + 1, RESET.w - 2, RESET.h - 2);
  ctx.fillStyle = TEXT; ctx.font = '14px monospace'; ctx.textAlign = 'center';
  ctx.fillText('start again', RESET.x + RESET.w / 2, RESET.y + RESET.h / 2 + 1);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function inside(p, x, y, bw, bh) { return p.x >= x && p.x <= x + bw && p.y >= y && p.y <= y + bh; }
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e), hit = false;
  GROUPS.forEach(function (g) {
    var lim = LIMITS[g.key];
    if (inside(p, g.x, g.y, BTN, BTN)) { v[g.key] = Math.max(lim[0], v[g.key] - 1); hit = true; }
    if (inside(p, g.x + 116, g.y, BTN, BTN)) { v[g.key] = Math.min(lim[1], v[g.key] + 1); hit = true; }
  });
  if (inside(p, RESET.x, RESET.y, RESET.w, RESET.h)) { reset(); hit = true; }
  if (!hit) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
draw();
```
