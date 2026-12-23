=== calculator
```js canvas title="Shapes through a small CNN" size=340x600 hide-code
// Shapes through a small CNN. Tap a box to step its setting to the next
// value. Each stage shows the shape it gives out and how many parameters it
// learns (weights plus one bias per filter); pooling learns none.
var SIDES = [28, 32, 64, 224], CHANS = [1, 3];
var SIZES = [1, 3, 5, 7], COUNTS = [1, 3, 6, 8, 12, 16, 32, 64], STRIDES = [1, 2];

// The settings, as positions in the lists above.
var start = { side: 1, chan: 1, f1: 2, n1: 2, s1: 0, p1: 1, f2: 2, n2: 5, s2: 0, p2: 1 };
var set = {};
function reset() { for (var k in start) set[k] = start[k]; picked = null; }
var picked = null;
reset();

// Layout, in canvas units. Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BLUE = '#7895d8', ORANGE = '#f2a65a', OFF = '#4a4e5c';
// Boxes are 62 units tall, so they stay over 44 px tall on a 320 px screen.
var ROW0 = 34, ROWH = 88, CH = 62, CX = [76, 164, 252], CW = 80;

// The boxes: which setting each one steps, and how it reads.
function boxes() {
  var b = [];
  function add(row, col, key, list, text) {
    b.push({ x: CX[col], y: ROW0 + row * ROWH, key: key, list: list, text: text });
  }
  add(0, 0, 'side', SIDES, function (v) { return v + ' x ' + v; });
  add(0, 1, 'chan', CHANS, function (v) { return v + (v === 1 ? ' channel' : ' channels'); });
  [1, 3].forEach(function (row, i) {
    var k = String(i + 1);
    add(row, 0, 'f' + k, SIZES, function (v) { return v + ' x ' + v; });
    add(row, 1, 'n' + k, COUNTS, function (v) { return v + (v === 1 ? ' filter' : ' filters'); });
    add(row, 2, 's' + k, STRIDES, function (v) { return 'stride ' + v; });
    add(row + 1, 0, 'p' + k, [0, 1], function (v) { return v ? '2 x 2 max' : 'off'; });
  });
  return b;
}

function fmt(n) { return n.toLocaleString('en-US'); }
function shape(s) { return s.side + ' x ' + s.side + ' x ' + s.c; }

// Work out every stage from the current settings.
function stages() {
  var s = { side: SIDES[set.side], c: CHANS[set.chan] };
  var rows = [{ text: shape(s) + ' = ' + fmt(s.side * s.side * s.c) + ' numbers' }];
  var total = 0, broken = false;
  for (var i = 1; i <= 2; i++) {
    var k = SIZES[set['f' + i]], n = COUNTS[set['n' + i]], st = STRIDES[set['s' + i]];
    if (broken) { rows.push({ text: '' }); } else if (k > s.side) {
      broken = true;
      rows.push({ text: 'the filter is larger than its input', bad: true });
    } else {
      var params = (k * k * s.c + 1) * n;      // each filter spans every channel, plus a bias
      total += params;
      s = { side: Math.floor((s.side - k) / st) + 1, c: n };
      rows.push({ text: 'gives ' + shape(s) + ', ' + fmt(params) + ' parameters' });
    }
    if (broken) { rows.push({ text: '' }); } else if (set['p' + i]) {
      if (s.side < 2) { broken = true; rows.push({ text: 'too small to pool', bad: true }); }
      else { s = { side: Math.floor(s.side / 2), c: s.c }; rows.push({ text: 'gives ' + shape(s) + ', no parameters' }); }
    } else rows.push({ text: 'no pooling here' });
  }
  return { rows: rows, last: broken ? null : s, total: total };
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
var RESET = { x: 8, y: 528, w: 120, h: CH };
var lastTouch = 0;
function inside(p, b, bw, bh) { return p.x >= b.x && p.x <= b.x + bw && p.y >= b.y && p.y <= b.y + bh; }
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var hit = boxes().find(function (b) { return inside(p, b, CW, CH); });
  if (hit) {
    e.preventDefault();
    set[hit.key] = (set[hit.key] + 1) % hit.list.length;
    picked = hit.key;
  } else if (inside(p, RESET, RESET.w, RESET.h)) {
    e.preventDefault();
    reset();
  } else return; // a touch elsewhere still scrolls the page
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('tap a box to change it', 8, 20);

  var names = ['input', 'conv 1', 'pool 1', 'conv 2', 'pool 2'];
  var st = stages();
  names.forEach(function (name, r) {
    var y = ROW0 + r * ROWH;
    ctx.font = '14px monospace';
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'left';
    ctx.fillText(name, 8, y + 36);
    var row = st.rows[r];
    ctx.font = '13px monospace';
    ctx.fillStyle = row.bad ? '#ff4d6d' : ORANGE;
    ctx.fillText(row.text, 8, y + 80);
  });

  boxes().forEach(function (b) {
    var on = picked === b.key;
    ctx.strokeStyle = on ? BLUE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, CW, CH);
    ctx.fillStyle = on ? BLUE : TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.text(b.list[set[b.key]]), b.x + CW / 2, b.y + 36);
  });

  // The flattened length, and the parameters of both convolution layers.
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  if (st.last) {
    var s = st.last;
    ctx.fillText('flatten: ' + fmt(s.side * s.side * s.c) + ' numbers', 8, 494);
  } else {
    ctx.fillStyle = OFF;
    ctx.fillText('flatten: none', 8, 494);
  }
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('parameters in conv 1 and 2: ' + fmt(st.total), 8, 514);

  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(RESET.x + 0.5, RESET.y + 0.5, RESET.w, RESET.h);
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('start again', RESET.x + RESET.w / 2, RESET.y + 36);
}

draw();
```
