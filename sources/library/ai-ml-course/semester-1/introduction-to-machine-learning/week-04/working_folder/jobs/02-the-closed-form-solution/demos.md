=== closed
```js canvas title="The line follows the data at once" size=340x372 hide-code
// Five deliveries at 1 to 5 km. The reader moves a dot up or down, and the
// closed form solution is computed again from scratch each time: there is
// no search and there are no steps.
var xs = [1, 2, 3, 4, 5];
var ys = [4, 3, 7, 11, 10];
var sel = 3;      // the dot that the buttons move
var YMAX = 14;

// The closed form for one feature. X has a column of ones and a column of
// x, so X^T X = [[n, sx], [sx, sxx]] and X^T y = [sy, sxy]. The inverse of
// a 2 by 2 matrix is written out here: swap the diagonal, change the sign
// of the other two, divide by the determinant.
function solve() {
  var n = xs.length, sx = 0, sxx = 0, sy = 0, sxy = 0, i;
  for (i = 0; i < n; i++) {
    sx += xs[i]; sxx += xs[i] * xs[i];
    sy += ys[i]; sxy += xs[i] * ys[i];
  }
  var det = n * sxx - sx * sx;
  var t0 = (sxx * sy - sx * sxy) / det;
  var t1 = (n * sxy - sx * sy) / det;
  var sse = 0;
  for (i = 0; i < n; i++) {
    var g = t0 + t1 * xs[i] - ys[i];
    sse += g * g;
  }
  return { t0: t0, t1: t1, sy: sy, sxy: sxy, J: sse / (2 * n) };
}

// Layout, in canvas units. The plot on top, the buttons below.
var LX = 34, LW = 290, PT = 78, PH = 196;
var BY = h - 52, BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x / 6 * LW; }
function py(y) { return PT + PH - y / YMAX * PH; }

function setY(i, v) { ys[i] = Math.max(0, Math.min(YMAX, Math.round(v))); }

var buttons = [
  { label: 'down', act: function () { setY(sel, ys[sel] - 1); }, x: 12,  w: 152 },
  { label: 'up',   act: function () { setY(sel, ys[sel] + 1); }, x: 176, w: 152 },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}

// The dot under the pointer, or -1. The hit area is larger than the dot.
function dotAt(pos) {
  for (var i = 0; i < xs.length; i++) {
    if (Math.abs(pos.x - px(xs[i])) < 24 && Math.abs(pos.y - py(ys[i])) < 24) return i;
  }
  return -1;
}

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var i = dotAt(pos);
  if (i >= 0) {
    e.preventDefault();
    sel = i;
    dragging = true;
    draw();
    return;
  }
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setY(sel, (PT + PH - getPos(e).y) / PH * YMAX);
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// Two decimals, without a minus sign on a rounded zero.
function f2(v) { var s = v.toFixed(2); return s === '-0.00' ? '0.00' : s; }

function draw() {
  var s = solve(), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('intercept ' + f2(s.t0), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('slope ' + f2(s.t1), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('cost J ' + f2(s.J), 16, 44);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('sum of y ' + s.sy + '   sum of x times y ' + s.sxy, 16, 64);

  // The axes.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i < xs.length; i++) ctx.fillText(String(xs[i]), px(xs[i]), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText('10', LX - 5, py(10) + 4);
  ctx.fillText('km', LX + LW, PT + PH + 30);
  ctx.textAlign = 'left';
  ctx.fillText('minutes', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT - 8, LW, PH + 8);
  ctx.clip();

  // The gap of each dot: a thin line from the dot to the fitted line.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = 0; i < xs.length; i++) {
    ctx.moveTo(px(xs[i]), py(ys[i]));
    ctx.lineTo(px(xs[i]), py(s.t0 + s.t1 * xs[i]));
  }
  ctx.stroke();

  // The fitted line.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(0), py(s.t0));
  ctx.lineTo(px(6), py(s.t0 + 6 * s.t1));
  ctx.stroke();
  ctx.restore();

  // The dots. The chosen one is orange with a ring.
  for (i = 0; i < xs.length; i++) {
    ctx.fillStyle = i === sel ? NOW : TEXT;
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 5, 0, Math.PI * 2);
    ctx.fill();
    if (i === sel) {
      ctx.strokeStyle = NOW;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px(xs[i]), py(ys[i]), 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // The buttons move the chosen dot one minute at a time.
  buttons.forEach(function (b) {
    var off = (b.label === 'down' && ys[sel] <= 0) || (b.label === 'up' && ys[sel] >= YMAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  });
}

draw();
```
