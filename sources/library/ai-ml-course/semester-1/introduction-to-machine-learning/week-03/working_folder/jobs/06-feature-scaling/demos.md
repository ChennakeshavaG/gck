=== three-scales
```js canvas title="Two columns, three scales" size=340x300 hide-code
// Seven people, each with an age and an income. The demo draws both
// columns on one shared axis, as raw values, after min-max
// normalization, or after z-score standardization. "outlier" adds an
// eighth person with an income of 400,000.

var AGES = [18, 25, 27, 40, 52, 62, 70];
var INCOMES = [12000, 50000, 54000, 31000, 73600, 58000, 98000];
var EXTRA_AGE = 45, EXTRA_INCOME = 400000;

var mode = 'raw';     // 'raw', 'minmax' or 'z'
var outlier = false;

// Layout, in canvas units.
var L = 84, R = w - 20;          // the shared axis runs from L to R
var AGE_Y = 78, INCOME_Y = 132;  // the two rows of dots
var AXIS_Y = 180;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', AGE = '#f2a65a', INCOME = '#c8ccda';

// The four words drawn as buttons, with hit areas 46 units tall.
var BW = (w - 32 - 24) / 4;
var buttons = [
  { label: 'raw',     act: function () { mode = 'raw'; } },
  { label: 'min-max', act: function () { mode = 'minmax'; } },
  { label: 'z-score', act: function () { mode = 'z'; } },
  { label: 'outlier', act: function () { outlier = !outlier; } },
];
buttons.forEach(function (b, i) {
  b.x = 16 + i * (BW + 8); b.y = h - 52; b.w = BW; b.h = 46;
});

// The mean and the standard deviation of a column.
function mean(xs) {
  return xs.reduce(function (s, v) { return s + v; }, 0) / xs.length;
}
function sd(xs) {
  var m = mean(xs);
  return Math.sqrt(mean(xs.map(function (v) { return (v - m) * (v - m); })));
}

// One column, scaled as the current mode says.
function scale(xs) {
  if (mode === 'raw') return xs.slice();
  if (mode === 'minmax') {
    var lo = Math.min.apply(null, xs), hi = Math.max.apply(null, xs);
    return xs.map(function (v) { return (v - lo) / (hi - lo); });
  }
  var m = mean(xs), s = sd(xs);
  return xs.map(function (v) { return (v - m) / s; });
}

// 400000 written as "400,000"; small numbers with two decimals.
function show(v) {
  if (mode === 'raw') return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return v.toFixed(2);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h;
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

function draw() {
  var ages = outlier ? AGES.concat([EXTRA_AGE]) : AGES;
  var incomes = outlier ? INCOMES.concat([EXTRA_INCOME]) : INCOMES;
  var a = scale(ages), inc = scale(incomes);
  var n = INCOMES.length; // the seven usual people come first

  // The ends of the axis and its ticks.
  var lo, hi, ticks;
  if (mode === 'raw') {
    hi = outlier ? 400000 : 100000; lo = 0; ticks = [0, hi / 2, hi];
  } else if (mode === 'minmax') {
    lo = 0; hi = 1; ticks = [0, 0.5, 1];
  } else {
    lo = -3; hi = 3; ticks = [-3, -2, -1, 0, 1, 2, 3];
  }
  function x(v) { return L + (v - lo) / (hi - lo) * (R - L); }

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // The title says what the axis now holds.
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  var title = { raw: 'Raw values', minmax: 'Min-max: 0 to 1', z: 'Z-score: mean 0, sd 1' }[mode];
  ctx.fillText(title, 16, 24);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(outlier ? 'with one income of 400,000' : 'seven people', 16, 44);

  // Each row: its name, its dots, and the range of the seven usual values.
  function row(vals, y, colour, name) {
    ctx.fillStyle = colour;
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(name, 16, y + 4);
    for (var i = 0; i < vals.length; i++) {
      ctx.beginPath();
      ctx.arc(x(vals[i]), y, i >= n ? 5 : 4, 0, Math.PI * 2);
      ctx.fill();
    }
    var usual = vals.slice(0, n);
    ctx.fillStyle = DIM;
    ctx.fillText('usual 7: ' + show(Math.min.apply(null, usual)) + ' to ' +
      show(Math.max.apply(null, usual)), L, y + 24);
  }
  row(a, AGE_Y, AGE, 'age');
  row(inc, INCOME_Y, INCOME, 'income');

  // The shared axis.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, AXIS_Y);
  ctx.lineTo(R, AXIS_Y);
  ticks.forEach(function (t) {
    ctx.moveTo(x(t), AXIS_Y);
    ctx.lineTo(x(t), AXIS_Y + 5);
  });
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ticks.forEach(function (t, i) {
    var label = mode === 'raw' ? (t === 0 ? '0' : show(t)) : String(t);
    if (mode === 'raw' && i === ticks.length - 1) ctx.textAlign = 'right';
    ctx.fillText(label, mode === 'raw' && i === ticks.length - 1 ? R + 4 : x(t), AXIS_Y + 20);
    ctx.textAlign = 'center';
  });

  // The buttons. The chosen mode, and "outlier" when on, are outlined
  // in the age colour.
  buttons.forEach(function (b) {
    var on = (b.label === 'raw' && mode === 'raw') ||
      (b.label === 'min-max' && mode === 'minmax') ||
      (b.label === 'z-score' && mode === 'z') ||
      (b.label === 'outlier' && outlier);
    ctx.strokeStyle = on ? AGE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 7.5, b.w - 1, b.h - 15);
    ctx.fillStyle = TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 28);
  });
  ctx.lineWidth = 1;
}

draw();
```
