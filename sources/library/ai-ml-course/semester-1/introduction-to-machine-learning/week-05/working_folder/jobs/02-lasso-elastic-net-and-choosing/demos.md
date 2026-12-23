=== weights
```js canvas title="Ten weights under ridge and lasso" size=340x340 hide-code
// Ten weights of a model whose features are scaled and uncorrelated.
// With no penalty they are the numbers in T. For such features each
// weight can be worked out on its own:
//   ridge: t / (1 + lambda)
//   lasso: t moved towards 0 by lambda, stopping at 0
var T = [4, 1, -3, 0.5, 2, -0.8, 6, -1.5, 0.3, -5];
var MIN = 0, MAX = 6;
var lambda = 1, mode = 'lasso';

// The weight of one feature under the chosen penalty.
function weight(t) {
  if (mode === 'ridge') return t / (1 + lambda);
  var size = Math.max(Math.abs(t) - lambda, 0);
  return t > 0 ? size : -size;
}

// Layout, in canvas units: bars on top, the slider and buttons below.
var BASE = 146, UNIT = 12;      // the zero line, and pixels per unit of weight
var X0 = 24, PITCH = 30, BW = 20;
var TRACK = 252;                // the slider track
var BY = h - 60, BH = 54;       // the buttons: 54 units stay 44 px at 320 wide

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', RIDGE = '#7895d8', LASSO = '#f2a65a';

function trackX(l) { return 30 + (l - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'ridge', act: function () { mode = 'ridge'; },               x: 16,  w: 92 },
  { label: 'lasso', act: function () { mode = 'lasso'; },               x: 124, w: 92 },
  { label: 'reset', act: function () { mode = 'lasso'; lambda = 1; },   x: 232, w: 92 },
];

function setLambda(l) {
  l = Math.round(l * 10) / 10; // steps of 0.1
  lambda = Math.max(MIN, Math.min(MAX, l));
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

function onTrack(pos) { return pos.y > TRACK - 27 && pos.y < TRACK + 27; }
function lambdaAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setLambda(lambdaAt(pos));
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
  setLambda(lambdaAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

function draw() {
  var colour = mode === 'ridge' ? RIDGE : LASSO;
  var zeros = 0;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The zero line.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X0 - 8, BASE + 0.5); ctx.lineTo(w - 16, BASE + 0.5);
  ctx.stroke();

  for (var i = 0; i < T.length; i++) {
    var x = X0 + i * PITCH;
    var now = weight(T[i]);

    // The weight with no penalty, as an outline.
    ctx.strokeStyle = DIM;
    ctx.strokeRect(x + 0.5, BASE + 0.5, BW, -T[i] * UNIT);

    // The weight under the penalty, filled.
    if (Math.abs(now) < 1e-9) {
      zeros++;
      ctx.fillStyle = TEXT;
      ctx.font = '13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('0', x + BW / 2, T[i] > 0 ? BASE + 15 : BASE - 6);
    } else {
      ctx.fillStyle = colour;
      ctx.fillRect(x, BASE, BW, -now * UNIT);
    }

    // The feature's number.
    ctx.fillStyle = DIM;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x + BW / 2, 224);
  }

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = colour;
  ctx.fillText(mode + ', strength ' + lambda.toFixed(1), 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('weights at 0: ' + zeros + ' of 10', 16, 42);

  // The slider: a track for the strength, with a knob at the current value.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(trackX(lambda), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons. The chosen penalty is drawn in its colour.
  buttons.forEach(function (b) {
    var on = b.label === mode;
    ctx.strokeStyle = on ? colour : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = on ? colour : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 32);
  });
}

draw();
```
