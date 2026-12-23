=== inputs
```js canvas title="Move the inputs of the 2-3-2 network" size=340x470 hide-code
// The 2-3-2 network of this post, live. Two sliders set the inputs x1 and x2.
// The network is redrawn with every value: a hidden neuron whose z is 0 or
// less is switched off (ReLU gives 0), drawn grey, with its lines faded.
var W1 = [[0.5, 0.2], [-0.3, 0.8], [0.1, -0.4]], B1 = [0.1, -0.2, 0.3];
var W2 = [[0.4, -0.1, 0.6], [0.2, 0.7, -0.3]], B2 = [0.2, -0.1];
var Y = [1, 0];                      // the targets
var X_MIN = -1, X_MAX = 2, X_STEP = 0.1;
var x = [1.0, 0.5];                  // start at the worked example
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', LINE = '#6b7080';
var X1C = '#7895d8', X2C = '#f2a65a', OUTC = '#9fd3a8', SHUT = '#2a2d36';
//
// Layout, in canvas units.
var IN = [[44, 78], [44, 162]], HID = [[170, 48], [170, 120], [170, 192]], OUT = [[290, 84], [290, 156]];
var R = 19;
var TL = 70, TR = 316, T1 = 382, T2 = 440;   // slider tracks
//
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
function forward() {
  var z1 = [], a1 = [], z2 = [], a2 = [];
  for (var i = 0; i < 3; i++) {
    z1[i] = W1[i][0] * x[0] + W1[i][1] * x[1] + B1[i];
    a1[i] = Math.max(0, z1[i]);
  }
  for (var k = 0; k < 2; k++) {
    z2[k] = W2[k][0] * a1[0] + W2[k][1] * a1[1] + W2[k][2] * a1[2] + B2[k];
    a2[k] = sigmoid(z2[k]);
  }
  var loss = 0;
  for (k = 0; k < 2; k++) loss -= Y[k] * Math.log(a2[k]) + (1 - Y[k]) * Math.log(1 - a2[k]);
  return { z1: z1, a1: a1, z2: z2, a2: a2, loss: loss / 2 };
}
function fmt(v, d) {
  var s = v.toFixed(d);
  if (Number(s) === 0) s = (0).toFixed(d);   // no "-0.00"
  return s;
}
function line(p, q, colour, alpha, width) {
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  ctx.globalAlpha = 1;
}
function node(p, fill, stroke, label, colour) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label, p[0], p[1] + 4);
}
function draw() {
  var r = forward();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Connections first, under the nodes. Lines out of a switched-off neuron are faded.
  for (var j = 0; j < 2; j++) for (var i = 0; i < 3; i++) line(IN[j], HID[i], LINE, 0.8, 1);
  for (i = 0; i < 3; i++) for (var k = 0; k < 2; k++) line(HID[i], OUT[k], LINE, r.a1[i] > 0 ? 0.8 : 0.15, 1);
  // Nodes, each showing its value.
  node(IN[0], '#11131a', X1C, x[0].toFixed(1), X1C);
  node(IN[1], '#11131a', X2C, x[1].toFixed(1), X2C);
  for (i = 0; i < 3; i++) {
    var on = r.a1[i] > 0;
    node(HID[i], on ? '#11131a' : SHUT, on ? TEXT : OFF, on ? r.a1[i].toFixed(2) : '0', on ? TEXT : DIM);
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = on ? DIM : TEXT;
    ctx.fillText(on ? 'h' + (i + 1) : 'h' + (i + 1) + ' off', HID[i][0] + R + 6, HID[i][1] - R + 2);
  }
  for (k = 0; k < 2; k++) {
    node(OUT[k], '#11131a', OUTC, r.a2[k].toFixed(3), OUTC);
    ctx.fillStyle = DIM;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('y = ' + Y[k], OUT[k][0], OUT[k][1] + R + 16);
  }
  // Read-outs.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('z[1] = [' + fmt(r.z1[0], 2) + ', ' + fmt(r.z1[1], 2) + ', ' + fmt(r.z1[2], 2) + ']', 16, 248);
  ctx.fillText('a[1] = [' + fmt(r.a1[0], 2) + ', ' + fmt(r.a1[1], 2) + ', ' + fmt(r.a1[2], 2) + ']', 16, 270);
  ctx.fillText('z[2] = [' + fmt(r.z2[0], 3) + ', ' + fmt(r.z2[1], 3) + ']', 16, 292);
  ctx.fillStyle = OUTC;
  ctx.fillText('a[2] = [' + fmt(r.a2[0], 3) + ', ' + fmt(r.a2[1], 3) + ']', 16, 314);
  ctx.fillStyle = TEXT;
  ctx.fillText('loss = ' + r.loss.toFixed(3), 16, 336);
  slider('x1', x[0], T1, X1C);
  slider('x2', x[1], T2, X2C);
}
function slider(name, value, y, colour) {
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  var zero = TL + (0 - X_MIN) / (X_MAX - X_MIN) * (TR - TL);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(zero, y - 6); ctx.lineTo(zero, y + 6); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(TL + (value - X_MIN) / (X_MAX - X_MIN) * (TR - TL), y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(name, TL - 18, y + 5);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('-1', TL, y + 24);
  ctx.fillText('0', zero, y + 24);
  ctx.fillText('2', TR, y + 24);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
// Each slider takes touches in a band 52 units tall around its track.
function which(pos) {
  if (Math.abs(pos.y - T1) < 26) return 0;
  if (Math.abs(pos.y - T2) < 26) return 1;
  return -1;
}
function setFrom(i, pos) {
  var t = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  var v = Math.round((X_MIN + t * (X_MAX - X_MIN)) / X_STEP) * X_STEP;
  x[i] = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(1));
}
var active = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  active = -1; // a new press always starts with no slider held
  var pos = getPos(e);
  active = which(pos);
  if (active < 0) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  setFrom(active, pos);
  draw();
}
function move(e) {
  if (active < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(active, getPos(e));
  draw();
}
function release() { active = -1; }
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
