=== count
```js canvas title="Quartile positions as the count changes" size=340x300 hide-code
// A sorted row of values whose count can be changed with "fewer" and
// "more". For the first n values the demo works out the three quartile
// positions k(n + 1) / 4 and the value at each, read from the two values
// on either side: lower value + fraction x gap. The first 8 values are the
// eight of the worked example, the first 9 the nine of the example before it.
var POOL = [11, 12, 13, 16, 16, 17, 17, 18, 21, 22, 24, 27];
var START = 8, MIN_N = 4, MAX_N = 12;
var n = START;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', Q = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units: a row of boxes, 22 wide, one every 26 units.
var BX = 15, BW = 22, STEP = 26, BY = 140, BH = 24;
function centre(p) { return BX + BW / 2 + (p - 1) * STEP; }  // position p, from 1
//
// Up to two decimals, without trailing zeros: 12.25, 16, 17.5.
function num(v) { return String(Math.round(v * 100) / 100); }
//
// 1st, 2nd, 3rd, 4th ... for the positions 1 to 12.
function nth(i) { return i + (i === 1 ? 'st' : i === 2 ? 'nd' : i === 3 ? 'rd' : 'th'); }
//
// Position and value of quartile k for the first n values.
function quartile(k) {
  var p = k * (n + 1) / 4;
  var i = Math.floor(p), f = p - i;
  var lo = POOL[i - 1];
  if (f === 0) return { p: p, i: i, f: 0, v: lo, text: 'the ' + nth(i) + ' value = ' + num(lo) };
  var hi = POOL[i], gap = hi - lo;
  return { p: p, i: i, f: f, v: lo + f * gap,
           text: num(lo) + ' + ' + num(f) + ' x ' + num(gap) + ' = ' + num(lo + f * gap) };
}
//
var buttons = [
  { label: 'fewer', act: function () { n = Math.max(MIN_N, n - 1); }, x: 16,  y: 244, w: 96, h: 44 },
  { label: 'more',  act: function () { n = Math.min(MAX_N, n + 1); }, x: 122, y: 244, w: 96, h: 44 },
  { label: 'reset', act: function () { n = START; },                  x: 228, y: 244, w: 96, h: 44 },
];
//
function draw() {
  var qs = [quartile(1), quartile(2), quartile(3)];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The count and the three positions with their values, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('n = ' + n + ', positions k(n + 1) / 4', 16, 22);
  ctx.font = '13px monospace';
  ['Q1', 'Q2', 'Q3'].forEach(function (name, j) {
    var q = qs[j];
    ctx.fillStyle = j === 1 ? TEXT : Q;
    ctx.fillText(name + ' at ' + num(q.p), 16, 48 + j * 20);
    ctx.fillStyle = TEXT;
    ctx.fillText(q.text, 120, 48 + j * 20);
  });
  // The boxes. The values a quartile is read from are outlined in its colour.
  var near = {};
  qs.forEach(function (q, j) {
    near[q.i] = j;
    if (q.f > 0) near[q.i + 1] = j;
  });
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var i = 1; i <= n; i++) {
    var x = BX + (i - 1) * STEP;
    var j = near[i];
    ctx.lineWidth = j === undefined ? 1 : 2;
    ctx.strokeStyle = j === undefined ? OFF : (j === 1 ? TEXT : Q);
    ctx.strokeRect(x + 0.5, BY + 0.5, BW - 1, BH - 1);
    ctx.fillStyle = TEXT;
    ctx.fillText(String(POOL[i - 1]), x + BW / 2, BY + 16);
    ctx.fillStyle = DIM;
    ctx.fillText(String(i), x + BW / 2, BY + BH + 16);
  }
  ctx.fillText('position', BX + (n * STEP) / 2, BY + BH + 32);
  // A marker above the row at each quartile position: Q1 and Q3 solid
  // blue, the median dashed white, as in the figures.
  qs.forEach(function (q, j) {
    var x = centre(q.p);
    ctx.strokeStyle = j === 1 ? TEXT : Q;
    ctx.lineWidth = 1.5;
    ctx.setLineDash(j === 1 ? [5, 3] : []);
    ctx.beginPath(); ctx.moveTo(x, 116); ctx.lineTo(x, BY - 3); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = j === 1 ? TEXT : Q;
    ctx.font = '12px monospace';
    ctx.fillText('Q' + (j + 1), x, 110);
  });
  // The buttons. One that can do nothing more is drawn dim.
  buttons.forEach(function (b) {
    var off = (b.label === 'fewer' && n === MIN_N) || (b.label === 'more' && n === MAX_N);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 4.5, b.w - 1, b.h - 9);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}
//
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
  for (var i = 0; i < buttons.length; i++) {
    var b = buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return b;
  }
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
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
//
draw();
```
