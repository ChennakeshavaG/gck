=== fences-demo
```js canvas title="The fences follow the quartiles" size=340x300 hide-code
// The twelve values of the worked example, as dots on a number line, with
// their box plot below. Drag a dot, or tap it to select it and use the
// buttons; a tap on the number line moves the selected dot there.
// The quartiles are worked out as in the worked example: Q2 is the median
// of all the values, Q1 the median of the lower half, Q3 of the upper half.

var START = [10, 12, 11, 15, 11, 14, 13, 17, 12, 22, 14, 11];
var values = START.slice();
var selected = 9;          // the 22 starts selected
var dragging = false;
var MIN = 0, MAX = 30;      // the range a value can take

// Layout, in canvas units.
var L = 20, R = w - 20;
var BASE = 140;             // where the lowest dot of a stack sits
var AXIS = 156;             // the number line
var BOX_TOP = 188, BOX_H = 24;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', DOT = '#7895d8', MARK = '#f2a65a', OFF = '#4a4e5c';

function x(v) { return L + (v - MIN) / (MAX - MIN) * (R - L); }
function valueAt(px) {
  var v = Math.round(MIN + (px - L) / (R - L) * (MAX - MIN));
  return Math.max(MIN, Math.min(MAX, v));
}

// The median of a sorted list.
function median(a) {
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}

// Q1, Q2, Q3, the IQR and the two fences of the current values.
function summary() {
  var s = values.slice().sort(function (a, b) { return a - b; });
  var half = Math.floor(s.length / 2);
  var lower = s.slice(0, half);
  var upper = s.slice(s.length % 2 ? half + 1 : half);
  var q1 = median(lower), q2 = median(s), q3 = median(upper);
  var iqr = q3 - q1;
  return { q1: q1, q2: q2, q3: q3, iqr: iqr, lo: q1 - 1.5 * iqr, hi: q3 + 1.5 * iqr };
}

// Where each dot is drawn: equal values are stacked upwards.
function positions() {
  var seen = {};
  return values.map(function (v) {
    var k = seen[v] || 0;
    seen[v] = k + 1;
    return { x: x(v), y: BASE - k * 12 };
  });
}

// Up to two decimals, without trailing zeros: 5.75, 19.75, 11.
function num(v) { return String(Math.round(v * 100) / 100); }

var buttons = [
  { label: 'lower',  act: function () { values[selected] = Math.max(MIN, values[selected] - 1); }, x: 16,  y: h - 46, w: 96, h: 32 },
  { label: 'higher', act: function () { values[selected] = Math.min(MAX, values[selected] + 1); }, x: 122, y: h - 46, w: 96, h: 32 },
  { label: 'reset',  act: function () { values = START.slice(); selected = 9; },                   x: 228, y: h - 46, w: 96, h: 32 },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function buttonAt(p) {
  return buttons.find(function (b) {
    return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  });
}

// The dot nearest the pointer, if one is within reach of a finger.
function dotAt(p) {
  var best = -1, bestD = 18;
  positions().forEach(function (d, i) {
    var dist = Math.hypot(d.x - p.x, d.y - p.y);
    if (dist < bestD) { best = i; bestD = dist; }
  });
  return best;
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var b = buttonAt(p);
  if (b) { e.preventDefault(); b.act(); draw(); return; }
  var i = dotAt(p);
  if (i >= 0) { e.preventDefault(); selected = i; dragging = true; draw(); return; }
  // A tap on the number line moves the selected dot there.
  if (p.y > AXIS - 10 && p.y < AXIS + 24) {
    e.preventDefault();
    values[selected] = valueAt(p.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}

function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  values[selected] = valueAt(getPos(e).x);
  draw();
}

function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

function draw() {
  var s = summary();
  var out = function (v) { return v < s.lo || v > s.hi; };
  var flagged = values.filter(out).sort(function (a, b) { return a - b; });

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // The numbers, at the top.
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText('Q1 ' + num(s.q1) + '   Q3 ' + num(s.q3) + '   IQR ' + num(s.iqr), L, 22);
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('fences ' + num(s.lo) + ' and ' + num(s.hi), L, 42);
  ctx.fillStyle = flagged.length ? MARK : DIM;
  ctx.fillText('outliers: ' + (flagged.length ? flagged.join(', ') : 'none'), L, 60);

  // The fences, as dashed lines across the dots and the box plot.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  [s.lo, s.hi].forEach(function (f) {
    if (f < MIN || f > MAX) return;
    // Broken around the numbers under the number line, so they stay readable.
    ctx.beginPath();
    ctx.moveTo(x(f), 72);
    ctx.lineTo(x(f), AXIS - 2);
    ctx.moveTo(x(f), AXIS + 24);
    ctx.lineTo(x(f), BOX_TOP + BOX_H + 6);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // The dots: blue, or orange with a ring when outside the fences.
  // The selected dot has a white ring.
  positions().forEach(function (d, i) {
    var isOut = out(values[i]);
    ctx.beginPath();
    ctx.arc(d.x, d.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = isOut ? MARK : DOT;
    ctx.fill();
    if (isOut) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, 8, 0, Math.PI * 2);
      ctx.strokeStyle = MARK;
      ctx.stroke();
    }
    if (i === selected) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, 11, 0, Math.PI * 2);
      ctx.strokeStyle = TEXT;
      ctx.stroke();
    }
  });

  // The number line.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(L, AXIS);
  ctx.lineTo(R, AXIS);
  for (var t = 0; t <= MAX; t += 5) {
    ctx.moveTo(x(t), AXIS);
    ctx.lineTo(x(t), AXIS + 4);
  }
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var t2 = 0; t2 <= MAX; t2 += 10) ctx.fillText(String(t2), x(t2), AXIS + 18);

  // The box plot: a box from Q1 to Q3, a line at the median, and whiskers
  // out to the smallest and largest values inside the fences.
  var inside = values.filter(function (v) { return !out(v); });
  var lowW = Math.min.apply(null, inside), highW = Math.max.apply(null, inside);
  var mid = BOX_TOP + BOX_H / 2;
  ctx.strokeStyle = TEXT;
  ctx.strokeRect(x(s.q1), BOX_TOP, x(s.q3) - x(s.q1), BOX_H);
  ctx.beginPath();
  ctx.moveTo(x(s.q2), BOX_TOP);
  ctx.lineTo(x(s.q2), BOX_TOP + BOX_H);
  ctx.moveTo(x(lowW), mid);
  ctx.lineTo(x(s.q1), mid);
  ctx.moveTo(x(s.q3), mid);
  ctx.lineTo(x(highW), mid);
  ctx.moveTo(x(lowW), mid - 6);
  ctx.lineTo(x(lowW), mid + 6);
  ctx.moveTo(x(highW), mid - 6);
  ctx.lineTo(x(highW), mid + 6);
  ctx.stroke();
  flagged.forEach(function (v) {
    ctx.beginPath();
    ctx.arc(x(v), mid, 4, 0, Math.PI * 2);
    ctx.fillStyle = MARK;
    ctx.fill();
  });

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'lower' && values[selected] === MIN) || (b.label === 'higher' && values[selected] === MAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
  });
}

draw();
```
