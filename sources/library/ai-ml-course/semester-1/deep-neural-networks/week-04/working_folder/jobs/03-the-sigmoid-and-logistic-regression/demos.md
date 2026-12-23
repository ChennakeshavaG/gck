=== sliders
```js canvas title="Move the weight and the bias" size=340x400 hide-code
// The curve y-hat = sigmoid(w x + b) for one feature x, as in the figure above.
// Two sliders set the weight w and the bias b. The ring marks where the curve
// crosses 0.5: the decision boundary, at x = -b / w.
var W_MIN = -3, W_MAX = 3, W_STEP = 0.1;
var B_MIN = -6, B_MAX = 6, B_STEP = 0.5;
var wt = 1.5, bias = -3;              // start: boundary at x = 2
var XMIN = -6, XMAX = 6;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8', OFF = '#4a4e5c', BKNOB = '#f2a65a';
//
// Layout, in canvas units.
var PL = 40, PR = 324, PT = 70, PB = 230;  // plot area: x from PL to PR, y-hat 1 at PT, 0 at PB
var TL = 60, TR = 316;                     // slider tracks
var WT = 306, BT = 368;                    // the w track and the b track
//
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
function px(x) { return PL + (x - XMIN) / (XMAX - XMIN) * (PR - PL); }
function py(v) { return PB - v * (PB - PT); }
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Read-outs at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = CURVE;
  ctx.fillText('w = ' + wt.toFixed(1), 16, 24);
  ctx.fillStyle = BKNOB;
  ctx.fillText('b = ' + bias.toFixed(1), 130, 24);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  var cross = null;
  if (Math.abs(wt) < 1e-9) {
    ctx.fillText('w = 0: flat at ' + sigmoid(bias).toFixed(3) + ', no boundary', 16, 48);
  } else {
    cross = -bias / wt;
    ctx.fillText('boundary: x = -b/w = ' + cross.toFixed(2), 16, 48);
  }
  // Shade the side the neuron calls class 1 (y-hat at least 0.5).
  if (cross !== null) {
    var cx = Math.max(PL, Math.min(PR, px(cross)));
    ctx.fillStyle = 'rgba(120, 149, 216, 0.12)';
    if (wt > 0) ctx.fillRect(cx, PT, PR - cx, PB - PT);
    else ctx.fillRect(PL, PT, cx - PL, PB - PT);
  } else if (sigmoid(bias) >= 0.5) {
    ctx.fillStyle = 'rgba(120, 149, 216, 0.12)';
    ctx.fillRect(PL, PT, PR - PL, PB - PT);
  }
  // Frame, the guide at 0.5, and the axis labels.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL, PB - PT);
  ctx.strokeStyle = DIM;
  ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.moveTo(PL, py(0.5)); ctx.lineTo(PR, py(0.5)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1', PL - 6, py(1) + 4);
  ctx.fillText('0.5', PL - 6, py(0.5) + 4);
  ctx.fillText('0', PL - 6, py(0) + 4);
  ctx.textAlign = 'center';
  ctx.fillText('-6', px(-6), PB + 16);
  ctx.fillText('0', px(0), PB + 16);
  ctx.fillText('6', px(6), PB + 16);
  ctx.fillText('x', px(3), PB + 16);
  // The curve.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (var i = 0; i <= 200; i++) {
    var x = XMIN + i * (XMAX - XMIN) / 200;
    var X = px(x), Y = py(sigmoid(wt * x + bias));
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke();
  // The boundary: a dashed upright line and a ring on the 0.5 guide.
  if (cross !== null && cross >= XMIN && cross <= XMAX) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath(); ctx.moveTo(px(cross), PT); ctx.lineTo(px(cross), PB); ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 2;
    ctx.fillStyle = '#0a0a0f';
    ctx.beginPath(); ctx.arc(px(cross), py(0.5), 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cross !== null) {
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'center';
    ctx.fillText('boundary off the plot', (PL + PR) / 2, PT + 18);
  }
  // Which side is which.
  ctx.font = '12px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  ctx.fillText('shaded: class 1, y-hat >= 0.5', (PL + PR) / 2, PB + 34);
  // The two sliders.
  slider('w', wt, W_MIN, W_MAX, WT, CURVE);
  slider('b', bias, B_MIN, B_MAX, BT, BKNOB);
}
//
function slider(name, value, lo, hi, y, colour) {
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  var mid = (TL + TR) / 2;
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(mid, y - 6); ctx.lineTo(mid, y + 6); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(TL + (value - lo) / (hi - lo) * (TR - TL), y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(name, TL - 18, y + 5);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText(String(lo), TL, y + 26);
  ctx.fillText('0', mid, y + 26);
  ctx.fillText(String(hi), TR, y + 26);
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
// Each slider takes touches in a band 56 units tall around its track.
function which(pos) {
  if (Math.abs(pos.y - WT) < 28) return 'w';
  if (Math.abs(pos.y - BT) < 28) return 'b';
  return null;
}
function setFrom(name, pos) {
  var t = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  if (name === 'w') {
    wt = Math.round((W_MIN + t * (W_MAX - W_MIN)) / W_STEP) * W_STEP;
    if (Math.abs(wt) < 1e-9) wt = 0;
  } else {
    bias = Math.round((B_MIN + t * (B_MAX - B_MIN)) / B_STEP) * B_STEP;
    if (Math.abs(bias) < 1e-9) bias = 0;
  }
}
//
var active = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  active = null; // a new press always starts with no slider held
  var pos = getPos(e);
  active = which(pos);
  if (!active) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  setFrom(active, pos);
  draw();
}
function move(e) {
  if (!active) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(active, getPos(e));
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
