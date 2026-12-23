=== slope
```js canvas title="One line, one point on J" size=340x316 hide-code
// Three rows, (1, 1), (2, 2) and (3, 3), and a line through the origin,
// y = slope * x (theta0 is held at 0). Left: the line and its residuals.
// Right: the cost J of every slope tried so far, one dot each.
var xs = [1, 2, 3], ys = [1, 2, 3];
var MIN = -0.5, MAX = 2.5, STEP = 0.1;
var slope = 0.5;
var tried = [0.5]; // the slopes tried, each leaves a dot on the J graph

// The cost of one slope: half the mean of the squared differences.
function cost(t) {
  var sum = 0;
  for (var i = 0; i < xs.length; i++) {
    var d = t * xs[i] - ys[i];
    sum += d * d;
  }
  return sum / (2 * xs.length);
}

// Layout, in canvas units. Two plots side by side, controls below.
var LX = 26, LW = 128, PT = 50, PH = 150; // left plot: x and y from 0 to 3.5
var RX = 196, RW = 132;                   // right plot: slope from -0.5 to 2.5, J from 0 to 6
var TRACK = 236;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function lx(v) { return LX + v / 3.5 * LW; }
function ly(v) { return PT + PH - v / 3.5 * PH; }
function rx(t) { return RX + (t - MIN) / (MAX - MIN) * RW; }
function ry(j) { return PT + PH - j / 6 * PH; }
function trackX(t) { return 30 + (t - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'less',  act: function () { setSlope(slope - STEP); }, x: 16,  w: 92 },
  { label: 'clear', act: function () { tried = [slope]; },        x: 124, w: 92 },
  { label: 'more',  act: function () { setSlope(slope + STEP); }, x: 232, w: 92 },
];

function setSlope(t) {
  t = Math.round(t * 20) / 20; // steps of 0.05
  slope = Math.max(MIN, Math.min(MAX, t));
  if (tried.indexOf(slope) < 0) tried.push(slope);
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

function onTrack(pos) { return pos.y > TRACK - 24 && pos.y < TRACK + 24; }
function slopeAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setSlope(slopeAt(pos));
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
  setSlope(slopeAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// A horizontal axis from x0 to x1 at height y0, and a vertical one at xv.
function axes(x0, x1, y0, y1, xv) {
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, y0); ctx.lineTo(x1, y0);
  ctx.moveTo(xv + 0.5, y0); ctx.lineTo(xv + 0.5, y1);
  ctx.stroke();
}

function draw() {
  var j = cost(slope);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('slope ' + slope.toFixed(2), 16, 24);
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('J = ' + j.toFixed(2), w - 16, 24);

  // Left plot: the three rows, the line, and a residual for each row.
  axes(LX, LX + LW, PT + PH, PT, LX);
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT - 4, LW + 4, PH + 4);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lx(0), ly(0));
  ctx.lineTo(lx(3.5), ly(slope * 3.5));
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.moveTo(lx(xs[i]) + 0.5, ly(ys[i]));
    ctx.lineTo(lx(xs[i]) + 0.5, Math.max(PT - 4, ly(slope * xs[i])));
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(lx(xs[i]), ly(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 1; v <= 3; v++) ctx.fillText(String(v), lx(v), PT + PH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('y', LX + 6, PT + 6);
  ctx.textAlign = 'right';
  ctx.fillText('x', LX + LW, PT + PH - 6);

  // Right plot: the cost of every slope tried, and the current one.
  axes(rx(MIN), rx(MAX), PT + PH, PT, rx(0));
  ctx.fillStyle = LINE;
  tried.forEach(function (t) {
    ctx.beginPath();
    ctx.arc(rx(t), ry(cost(t)), 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(rx(slope), ry(j), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 0; v <= 2; v++) ctx.fillText(String(v), rx(v), PT + PH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('J', rx(0) + 6, PT + 6);
  ctx.textAlign = 'right';
  ctx.fillText('slope', rx(MAX), PT + PH - 6);

  // The slider: a track for the slope, with a knob at the current value.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(slope), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && slope <= MIN) || (b.label === 'more' && slope >= MAX);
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
