=== activations
```js canvas title="Move z through four activation functions" size=340x420 hide-code
// Four activation functions on the same axes, as in the figure above.
// The slider sets one value of z; a dot on each curve shows f(z), and
// the value is printed over each panel.
var ZMIN = -4, ZMAX = 4, STEP = 0.1;
var z = 1;                       // start at z = 1
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8', OFF = '#4a4e5c', DOT = '#f2a65a';
//
// The four functions, with the range each one gives.
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
var FUNCS = [
  { name: 'step',    f: function (v) { return v >= 0 ? 1 : 0; } },
  { name: 'sigmoid', f: sigmoid },
  { name: 'tanh',    f: function (v) { return Math.tanh(v); } },
  { name: 'ReLU',    f: function (v) { return Math.max(0, v); } },
];
//
// Layout, in canvas units: a 2 by 2 grid of plots, then the slider.
var PW = 128, PH = 96;                 // size of one plot
var COLS = [28, 192], ROWS = [70, 210]; // top left corner of each plot
var OMIN = -1.25, OMAX = 1.75;         // output range shown (ReLU runs off the top)
var TL = 40, TR = 300, TRACK = 362;    // slider track
//
function px(x0, v) { return x0 + (v - ZMIN) / (ZMAX - ZMIN) * PW; }
function py(y0, o) { return y0 + (OMAX - o) / (OMAX - OMIN) * PH; }
function fmt(v) { return (Math.round(v * 1000) / 1000).toFixed(3); }
//
function plot(k) {
  var fn = FUNCS[k], x0 = COLS[k % 2], y0 = ROWS[k < 2 ? 0 : 1], i, v;
  // Frame, the two axes, and dotted guides at 1 and -1.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(x0 + 0.5, y0 + 0.5, PW, PH);
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(x0, py(y0, 1)); ctx.lineTo(x0 + PW, py(y0, 1));
  ctx.moveTo(x0, py(y0, -1)); ctx.lineTo(x0 + PW, py(y0, -1));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(x0, py(y0, 0)); ctx.lineTo(x0 + PW, py(y0, 0));
  ctx.moveTo(px(x0, 0), y0); ctx.lineTo(px(x0, 0), y0 + PH);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1', x0 - 4, py(y0, 1) + 4);
  ctx.fillText('-1', x0 - 4, py(y0, -1) + 4);
  // The curve, cut off where it leaves the top of the plot.
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, PW, PH); ctx.clip();
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i <= 160; i++) {
    v = ZMIN + i * (ZMAX - ZMIN) / 160;
    var X = px(x0, v), Y = py(y0, fn.f(v));
    // The step jumps at 0: start a new piece there, so no slope is drawn.
    if (i === 0 || (k === 0 && v >= 0 && v - (ZMAX - ZMIN) / 160 < 0)) ctx.moveTo(X, Y);
    else ctx.lineTo(X, Y);
  }
  ctx.stroke();
  // A thin line at the chosen z, and the dot at (z, f(z)).
  ctx.strokeStyle = DOT;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(px(x0, z), y0); ctx.lineTo(px(x0, z), y0 + PH); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.restore();
  var out = fn.f(z);
  if (out <= OMAX) {
    ctx.fillStyle = DOT;
    ctx.beginPath(); ctx.arc(px(x0, z), py(y0, out), 5, 0, Math.PI * 2); ctx.fill();
  }
  // Name and value over the plot.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText(fn.name, x0, y0 - 24);
  ctx.fillStyle = DOT;
  ctx.fillText('= ' + fmt(out), x0, y0 - 8);
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = DOT;
  ctx.fillText('z = ' + z.toFixed(1), 16, 24);
  for (var k = 0; k < 4; k++) plot(k);
  // The slider: its knob has the colour of the dots it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  var mid = TL + (TR - TL) / 2;
  ctx.beginPath(); ctx.moveTo(mid, TRACK - 6); ctx.lineTo(mid, TRACK + 6); ctx.stroke();
  ctx.fillStyle = DOT;
  ctx.beginPath(); ctx.arc(TL + (z - ZMIN) / (ZMAX - ZMIN) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('-4', TL, TRACK + 28);
  ctx.fillText('0', mid, TRACK + 28);
  ctx.fillText('4', TR, TRACK + 28);
  ctx.fillText('z', mid, TRACK + 44);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var v = ZMIN + (pos.x - TL) / (TR - TL) * (ZMAX - ZMIN);
  v = Math.round(v / STEP) * STEP;
  z = Math.max(ZMIN, Math.min(ZMAX, v));
  if (Math.abs(z) < 1e-9) z = 0;
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
//
draw();
```
