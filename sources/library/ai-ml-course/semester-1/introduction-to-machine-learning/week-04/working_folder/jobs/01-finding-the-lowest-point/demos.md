=== move
```js canvas title="The slope says which way to move" size=340x356 hide-code
// The cost curve of the five deliveries, J = (t - 2)^2 + 1, where t is the
// slope of a line through the point (3, 7). The reader moves t. The demo
// draws the tangent at that point, prints its slope (the derivative,
// 2(t - 2)) and draws an arrow towards the lowest point.
var MIN = -1, MAX = 5, STEP = 0.1;
var t = 4;

function cost(t) { return (t - 2) * (t - 2) + 1; }
function slopeOfJ(t) { return 2 * (t - 2); }

// Layout, in canvas units. The plot on top, the slider and buttons below.
var LX = 30, LW = 294, PT = 76, PH = 160; // t from -1 to 5, J from 0 to 10
var TRACK = 280;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(t) { return LX + (t - MIN) / (MAX - MIN) * LW; }
function py(j) { return PT + PH - j / 10 * PH; }
function trackX(t) { return 30 + (t - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'less', act: function () { setT(t - STEP); }, x: 12,  w: 152 },
  { label: 'more', act: function () { setT(t + STEP); }, x: 176, w: 152 },
];

function setT(v) {
  v = Math.round(v * 10) / 10; // steps of 0.1
  t = Math.max(MIN, Math.min(MAX, v));
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 20; }
function tAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setT(tAt(pos));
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
  setT(tAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// A number with its sign, so that +2.0 and -2.0 line up.
function signed(v) { return (v > 0 ? '+' : v < 0 ? '-' : ' ') + Math.abs(v).toFixed(1); }

function draw() {
  var j = cost(t), m = slopeOfJ(t);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText("line's slope " + t.toFixed(1), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('J ' + j.toFixed(2), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('slope of J ' + signed(m), 16, 44);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  var say = m > 0 ? 'J rises to the right: move left'
          : m < 0 ? 'J falls to the right: move right'
          : 'flat: this is the lowest point';
  ctx.fillText(say, 16, 64);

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
  for (var v = 0; v <= 4; v++) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText("line's slope", LX + LW, PT + PH + 30);
  ctx.textAlign = 'left';
  ctx.fillText('cost J', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The cost curve.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = MIN; s <= MAX + 0.001; s += 0.05) {
    if (s === MIN) ctx.moveTo(px(s), py(cost(s)));
    else ctx.lineTo(px(s), py(cost(s)));
  }
  ctx.stroke();

  // The tangent at the current point: a straight line with the curve's slope.
  ctx.strokeStyle = NOW;
  ctx.beginPath();
  ctx.moveTo(px(t - 1.2), py(j - 1.2 * m));
  ctx.lineTo(px(t + 1.2), py(j + 1.2 * m));
  ctx.stroke();
  ctx.restore();

  // The current point.
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(px(t), py(j), 5, 0, Math.PI * 2);
  ctx.fill();

  // The arrow: from under the point, towards the lowest point.
  if (m !== 0) {
    var dir = m > 0 ? -1 : 1, ax = px(t), ay = PT + PH - 12;
    ctx.strokeStyle = NOW;
    ctx.fillStyle = NOW;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ax, ay); ctx.lineTo(ax + dir * 36, ay);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ax + dir * 44, ay);
    ctx.lineTo(ax + dir * 34, ay - 6);
    ctx.lineTo(ax + dir * 34, ay + 6);
    ctx.closePath();
    ctx.fill();
  }

  // The slider: a track for the line's slope, with a knob at the current value.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(t), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && t <= MIN) || (b.label === 'more' && t >= MAX);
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
