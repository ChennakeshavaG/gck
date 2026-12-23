=== sizes
```js canvas title="How the error's size changes going back" size=340x430 hide-code
// How the size of the error changes as it is passed back through the
// layers. Each layer back multiplies it by (weight norm) x (largest slope
// of the activation): 0.25 for sigmoid, 1 for tanh (at z = 0) and 1 for
// ReLU (active side). Bars are on a log scale, measured from the line for 1:
// a bar hanging down means the error shrank, a bar going up means it grew.
var layers = 4;                  // layers with weights; the last is the output
var norm = 0.8;                  // spectral norm of every weight matrix
var act = 0;                     // 0 sigmoid, 1 tanh, 2 ReLU
var ACTS = [
  { name: 'sigmoid', slope: 0.25 },
  { name: 'tanh', slope: 1 },
  { name: 'ReLU', slope: 1 },
];
var LMIN = 1, LMAX = 50, NMIN = 0.5, NMAX = 1.5, NSTEP = 0.05;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BAR = '#7895d8', OFF = '#4a4e5c', FIRST = '#f2a65a';
//
// Layout, in canvas units.
var PL = 14, PR = 280;           // plot area, left and right
var PT = 44, PB = 224;           // plot area, top and bottom
var BTN_Y = 262, BTN_H = 34, BTN_W = 96, BTN_X = [14, 122, 230];
var TRACK_L = 352, TRACK_N = 408, TL = 40, TR = 300;
//
function fmt(v) {
  if (v >= 0.001 && v < 1000) return String(Math.round(v * 1000) / 1000);
  return v.toExponential(1);
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  var f = norm * ACTS[act].slope;            // factor per layer back
  // Size of the error at layer l (1 to layers): f to the power layers - l.
  var logs = [];
  for (var l = 1; l <= layers; l++) logs.push((layers - l) * Math.log(f) / Math.LN10);
  // The scale fits the values, always showing at least 0.001 to 10.
  var lo = Math.min(-3, Math.floor(Math.min.apply(null, logs)));
  var hi = Math.max(1, Math.ceil(Math.max.apply(null, logs)));
  function yOf(d) { return PT + (hi - d) / (hi - lo) * (PB - PT); }
  //
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText('per layer: ' + norm.toFixed(2) + ' x ' + ACTS[act].slope + ' = ' + f.toFixed(3), PL, 16);
  ctx.fillStyle = FIRST;
  ctx.fillText('layer 1 gets ' + fmt(Math.pow(10, logs[0])), PL, 34);
  //
  // Guides: the top, the line for 1, and the bottom, labelled on the right.
  ctx.lineWidth = 1;
  ctx.strokeStyle = OFF;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(PL, yOf(hi) + 0.5); ctx.lineTo(PR, yOf(hi) + 0.5);
  ctx.moveTo(PL, yOf(lo) + 0.5); ctx.lineTo(PR, yOf(lo) + 0.5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(PL, yOf(0) + 0.5); ctx.lineTo(PR, yOf(0) + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('1e' + hi, PR + 4, yOf(hi) + 4);
  ctx.fillText('1', PR + 4, yOf(0) + 4);
  ctx.fillText('1e' + lo, PR + 4, yOf(lo) + 4);
  //
  // One bar per layer: layer 1 on the left, the output on the right.
  var slot = (PR - PL) / layers, bw = Math.max(2, slot * 0.7);
  for (var i = 0; i < layers; i++) {
    var y1 = yOf(0), y2 = yOf(logs[i]);
    var top = Math.min(y1, y2), hgt = Math.max(1, Math.abs(y2 - y1));
    ctx.fillStyle = i === 0 ? FIRST : BAR;
    ctx.fillRect(PL + i * slot + (slot - bw) / 2, top, bw, hgt);
  }
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('layer 1', PL, PB + 18);
  ctx.textAlign = 'right';
  ctx.fillText('output', PR, PB + 18);
  //
  // Three buttons for the activation function.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  for (var k = 0; k < 3; k++) {
    ctx.strokeStyle = k === act ? FIRST : OFF;
    ctx.lineWidth = k === act ? 2 : 1;
    ctx.strokeRect(BTN_X[k] + 0.5, BTN_Y + 0.5, BTN_W, BTN_H);
    ctx.fillStyle = k === act ? TEXT : DIM;
    ctx.fillText(ACTS[k].name, BTN_X[k] + BTN_W / 2, BTN_Y + 22);
  }
  slider(TRACK_L, (layers - LMIN) / (LMAX - LMIN), 'layers with weights: ' + layers);
  slider(TRACK_N, (norm - NMIN) / (NMAX - NMIN), 'weight norm: ' + norm.toFixed(2));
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
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// Buttons take touches over their whole height plus 5 units above and
// below (44 in all); each slider takes a band 44 units tall.
function which(pos) {
  if (Math.abs(pos.y - TRACK_L) < 22) return 'l';
  if (Math.abs(pos.y - TRACK_N) < 22) return 'n';
  if (pos.y > BTN_Y - 5 && pos.y < BTN_Y + BTN_H + 5) {
    for (var k = 0; k < 3; k++) {
      if (pos.x >= BTN_X[k] - 4 && pos.x <= BTN_X[k] + BTN_W + 4) return 'b' + k;
    }
  }
  return null;
}
function setFrom(pos) {
  var f = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  if (active === 'l') layers = Math.round(LMIN + f * (LMAX - LMIN));
  else if (active === 'n') norm = Math.round((NMIN + f * (NMAX - NMIN)) / NSTEP) * NSTEP;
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
  if (s.charAt(0) === 'b') { act = Number(s.charAt(1)); draw(); return; }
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
