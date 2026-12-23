=== binning
```js canvas title="Binning the 24 values" size=340x300 hide-code
// The 24 values of the worked example, sorted, binned two ways. Tap
// "fewer" and "more" to change the number of bins, and "width" or
// "depth" to change the method.
var VALUES = [53, 56, 57, 63, 66, 67, 67, 67, 68, 69, 70, 70,
              70, 70, 72, 73, 75, 75, 76, 76, 78, 79, 80, 81];
var MIN = 53, MAX = 81, N = VALUES.length;

var bins = 3;          // start with the worked example: 3 bins
var method = 'width';  // 'width' or 'depth'

// Layout, in canvas units.
var L = 24, R = w - 24;   // the number line runs from MIN at L to MAX at R
var AXIS = 196;           // the line the dots stand on
var TOP = 72;             // top of the bin bands
function x(v) { return L + (v - MIN) / (MAX - MIN) * (R - L); }

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', MARK = '#f2a65a';
var BAND = ['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.0)'];
var DOT = ['#e6e6ee', '#8a8fa3'];

// The bin of each value (by its place in the sorted list), for the
// current method and number of bins.
function binOf(i) {
  if (method === 'width') {
    var width = (MAX - MIN) / bins;
    // Round down; the largest value would land in bin "bins", so it is
    // put in the last bin, which is closed at both ends.
    return Math.min(bins - 1, Math.floor((VALUES[i] - MIN) / width + 1e-9));
  }
  // Equal depth: the sorted values are dealt out in runs of N / bins.
  return Math.floor(i * bins / N);
}

// The edges between bins, as positions on the number line.
function edges() {
  var e = [];
  if (method === 'width') {
    var width = (MAX - MIN) / bins;
    for (var k = 1; k < bins; k++) e.push({ at: MIN + k * width, split: false });
    return e;
  }
  // Between the last value of one bin and the first of the next. If the
  // two are equal, the edge cuts through a stack of equal values.
  for (var i = 1; i < N; i++) {
    if (binOf(i) !== binOf(i - 1)) {
      var a = VALUES[i - 1], b = VALUES[i];
      e.push({ at: (a + b) / 2, split: a === b });
    }
  }
  return e;
}

// The four words drawn as buttons, 70 by 40 units each.
var BY = h - 46;
var buttons = [
  { label: 'fewer', act: function () { bins = Math.max(2, bins - 1); }, x: 16 },
  { label: 'width', act: function () { method = 'width'; }, x: 96 },
  { label: 'depth', act: function () { method = 'depth'; }, x: 176 },
  { label: 'more',  act: function () { bins = Math.min(8, bins + 1); }, x: 256 },
];
buttons.forEach(function (b) { b.y = BY; b.w = 70; b.h = 40; });

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// A tap counts a few units outside a button too, so the area that
// answers a finger is at least 44 units tall.
function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x - 4 && pos.x <= b.x + b.w + 4 && pos.y >= b.y - 4 && pos.y <= b.y + b.h + 4;
  });
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// 9.333 written as "9.33", 7 as "7".
function short(v) {
  return String(Math.round(v * 100) / 100);
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // Which bin each value is in, and how many each bin holds.
  var of = [], counts = [];
  for (var k = 0; k < bins; k++) counts.push(0);
  for (var i = 0; i < N; i++) { of.push(binOf(i)); counts[of[i]]++; }
  var cut = edges();

  // The heading and the rule used.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('Equal ' + method + ', ' + bins + ' bins', 16, 24);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  if (method === 'width') {
    ctx.fillText('width = 28 / ' + bins + ' = ' + short(28 / bins), 16, 44);
  } else {
    ctx.fillText('depth = 24 / ' + bins + ' = ' + short(24 / bins), 16, 44);
  }

  // The bands of the bins, shaded in turn, and the count over each.
  var bounds = [MIN].concat(cut.map(function (c) { return c.at; })).concat([MAX]);
  for (var k = 0; k < bins; k++) {
    var x1 = k === 0 ? L - 8 : x(bounds[k]);
    var x2 = k === bins - 1 ? R + 8 : x(bounds[k + 1]);
    ctx.fillStyle = BAND[k % 2];
    ctx.fillRect(x1, TOP, x2 - x1, AXIS - TOP + 4);
    ctx.fillStyle = TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(counts[k]), (x1 + x2) / 2, TOP + 18);
  }

  // The edges, dashed. An edge through equal values is drawn in orange.
  var anySplit = false;
  cut.forEach(function (c) {
    ctx.strokeStyle = c.split ? MARK : DIM;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x(c.at), TOP);
    ctx.lineTo(x(c.at), AXIS + 4);
    ctx.stroke();
    ctx.setLineDash([]);
    if (c.split) anySplit = true;
  });

  // The values as stacked dots, shaded by bin.
  var seen = {};
  for (var i = 0; i < N; i++) {
    var v = VALUES[i];
    var level = seen[v] || 0;
    seen[v] = level + 1;
    ctx.beginPath();
    ctx.arc(x(v), AXIS - 6 - level * 10, 4, 0, Math.PI * 2);
    ctx.fillStyle = DOT[of[i] % 2];
    ctx.fill();
  }

  // The number line, with its two ends and the edges marked.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(L - 8, AXIS);
  ctx.lineTo(R + 8, AXIS);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('53', L, AXIS + 16);
  ctx.fillText('81', R, AXIS + 16);
  if (method === 'width') {
    // Edge values on two rows when there are many, so they do not touch.
    cut.forEach(function (c, k) {
      var row = bins > 4 ? k % 2 : 0;
      ctx.fillText(short(c.at), x(c.at), AXIS + 16 + row * 14);
    });
  }
  if (anySplit) {
    ctx.fillStyle = MARK;
    ctx.fillText('orange edge: equal values split', w / 2, AXIS + 32);
  }

  // The buttons. The method in use is outlined in orange; a button that
  // can go no further is dimmed.
  buttons.forEach(function (b) {
    var off = (b.label === 'fewer' && bins === 2) || (b.label === 'more' && bins === 8);
    var on = b.label === method;
    ctx.strokeStyle = off ? OFF : on ? MARK : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.lineWidth = 1;
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 25);
  });
}

draw();
```
