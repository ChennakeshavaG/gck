=== signal
```js canvas title="How much of the signal reaches each layer going back" size=340x418 hide-code
// How much of the error signal reaches each layer going back, for three
// activation functions. Every weight is 1, and every neuron sits at the
// same z, so each layer multiplies the signal by that function's slope.
// Bars are on a log scale: the top line is 1, the bottom line 1e-16.
var depth = 10;                  // layers the signal passes back through
var z = 1;                       // where every neuron sits
var DMIN = 1, DMAX = 20, ZMIN = 0, ZMAX = 3, ZSTEP = 0.1;
var FLOOR = 16;                  // decades shown below 1
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BAR = '#7895d8', OFF = '#4a4e5c', FIRST = '#f2a65a';
//
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
var FUNCS = [
  { name: 'sigmoid', slope: function (v) { var s = sigmoid(v); return s * (1 - s); } },
  { name: 'tanh', slope: function (v) { var t = Math.tanh(v); return 1 - t * t; } },
  // ReLU on its active side (z above 0): the slope is 1.
  { name: 'ReLU (z > 0)', slope: function () { return 1; } },
];
//
// Layout, in canvas units.
var BL = 14, BR = 290;           // bar area, left and right
var ROW_TOP = [8, 102, 196];     // top of each row
var BAR_TOP = 26, BAR_H = 56;    // bars sit under the row's title line
var TRACK_D = 340, TRACK_Z = 392, TL = 40, TR = 300;
//
function fmt(v) {
  if (v >= 0.01) return v.toFixed(3);
  if (v < Math.pow(10, -FLOOR)) return 'below 1e-' + FLOOR;
  return v.toExponential(1);
}
//
function row(k) {
  var fn = FUNCS[k], y0 = ROW_TOP[k], s = fn.slope(z);
  var top = y0 + BAR_TOP, base = top + BAR_H;
  var first = Math.pow(s, depth);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(fn.name + '  slope ' + s.toFixed(3), BL, y0 + 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = FIRST;
  ctx.fillText('first: ' + fmt(first), 336, y0 + 14);
  // Guides at 1, 1e-8 and 1e-16, labelled on the right.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(BL, top + 0.5); ctx.lineTo(BR, top + 0.5);
  ctx.moveTo(BL, top + BAR_H / 2 + 0.5); ctx.lineTo(BR, top + BAR_H / 2 + 0.5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(BL, base + 0.5); ctx.lineTo(BR, base + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('1', BR + 6, top + 4);
  ctx.fillText('1e-8', BR + 6, top + BAR_H / 2 + 4);
  ctx.fillText('1e-16', BR + 6, base + 4);
  // One bar per layer: the first hidden layer on the left, the layer
  // next to the output on the right.
  var slot = (BR - BL) / depth, bw = Math.max(2, slot * 0.7);
  for (var i = 0; i < depth; i++) {
    var back = depth - i;                    // layers passed back
    var v = Math.pow(s, back);
    var dec = v > 0 ? Math.log(v) / Math.LN10 : -999;
    var hgt = Math.max(0, (dec + FLOOR) / FLOOR) * BAR_H;
    ctx.fillStyle = i === 0 ? FIRST : BAR;
    ctx.fillRect(BL + i * slot + (slot - bw) / 2, base - hgt, bw, hgt);
  }
}
//
function slider(y, frac, label) {
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText(label, TL - 26, y - 16);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = FIRST;
  ctx.beginPath(); ctx.arc(TL + frac * (TR - TL), y, 9, 0, Math.PI * 2); ctx.fill();
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  for (var k = 0; k < 3; k++) row(k);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('first layer', BL, 300);
  ctx.textAlign = 'right';
  ctx.fillText('output side', BR, 300);
  slider(TRACK_D, (depth - DMIN) / (DMAX - DMIN), 'layers back: ' + depth);
  slider(TRACK_Z, (z - ZMIN) / (ZMAX - ZMIN), 'z of every neuron: ' + z.toFixed(1));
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
// Each slider takes touches in a band 52 units tall around its track.
function which(pos) {
  if (Math.abs(pos.y - TRACK_D) < 26) return 'd';
  if (Math.abs(pos.y - TRACK_Z) < 26) return 'z';
  return null;
}
function setFrom(pos) {
  var f = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  if (active === 'd') depth = Math.round(DMIN + f * (DMAX - DMIN));
  else z = Math.round((ZMIN + f * (ZMAX - ZMIN)) / ZSTEP) * ZSTEP;
}
//
var active = null, lastTouch = 0;
function press(e) {
  active = null; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var s = which(pos);
  if (!s) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  active = s;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!active) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { active = null; }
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
