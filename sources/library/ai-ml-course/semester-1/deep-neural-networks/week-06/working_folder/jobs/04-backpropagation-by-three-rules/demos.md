=== stepper
```js canvas title="Train the 2-3-2-1 network" size=340x532 hide-code
// The 2-3-2-1 sigmoid network of this post, trained on its one example:
// input (0.5, 0.8), target 0.9, loss (o - t)^2 / 2, learning rate 0.5.
// "forward" computes every neuron's output, "backward" every error term d
// by Rules 1 and 2, and "update" moves all 20 parameters by Rule 3.
// "10 steps" and "100 steps" run whole steps. The chart plots the output
// after each update.
var X = [0.5, 0.8], T = 0.9, ETA = 0.5, MAX_STEPS = 5000;
// Colours chosen for the dark canvas: blue for forward values,
// orange for error terms.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', FWD = '#7895d8', BACK = '#f2a65a', OFF = '#4a4e5c', NODE = '#16161d';
var P, steps, phase, fw, bk, outs;
var PHASES = ['forward', 'backward', 'update'];
function startValues() {
  return {
    WA: [[0.2, -0.4, 0.3], [0.5, 0.1, -0.2]], bA: [0.1, -0.1, 0.2],
    WB: [[0.3, -0.2], [0.1, 0.4], [-0.5, 0.2]], bB: [0.05, -0.05],
    Wo: [[0.6], [-0.3]], bo: [0.1]
  };
}
function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
// One layer: each neuron adds input times weight over its inputs, adds
// its bias, and applies the sigmoid. W[i][j] is the weight from i to j.
function layer(hIn, W, b) {
  var out = [];
  for (var j = 0; j < b.length; j++) {
    var z = b[j];
    for (var i = 0; i < hIn.length; i++) z += hIn[i] * W[i][j];
    out.push(sigmoid(z));
  }
  return out;
}
function forward() {
  var a = layer(X, P.WA, P.bA);
  var b = layer(a, P.WB, P.bB);
  var o = layer(b, P.Wo, P.bo);
  return { a: a, b: b, o: o, L: 0.5 * (o[0] - T) * (o[0] - T) };
}
// Rule 2 for one layer: the carried error (each next d times the weight
// joining them, added up) times this neuron's slope, out(1 - out).
function rule2(hOut, W, dNext) {
  var d = [];
  for (var j = 0; j < hOut.length; j++) {
    var carried = 0;
    for (var k = 0; k < dNext.length; k++) carried += dNext[k] * W[j][k];
    d.push(carried * hOut[j] * (1 - hOut[j]));
  }
  return d;
}
function backward(f) {
  var o = f.o[0];
  var dO = [(o - T) * o * (1 - o)]; // Rule 1
  var dB = rule2(f.b, P.Wo, dO);
  var dA = rule2(f.a, P.WB, dB);
  return { o: dO, b: dB, a: dA };
}
// Rule 3 and the update: each weight moves by eta times the output it
// comes from times the d it goes into; each bias by eta times its d.
function move(W, b, hIn, d) {
  for (var j = 0; j < d.length; j++) {
    for (var i = 0; i < hIn.length; i++) W[i][j] -= ETA * hIn[i] * d[j];
    b[j] -= ETA * d[j];
  }
}
function update(f, g) {
  move(P.WA, P.bA, X, g.a);
  move(P.WB, P.bB, f.a, g.b);
  move(P.Wo, P.bo, f.b, g.o);
  steps++;
  outs.push(forward().o[0]);
}
function fullStep() {
  if (steps >= MAX_STEPS) return;
  var f = forward();
  update(f, backward(f));
}
function reset() {
  P = startValues(); steps = 0; phase = 0; fw = null; bk = null;
  outs = [forward().o[0]];
}
// Where things are drawn.
var R = 14;
var POS = {
  x: [[40, 119], [40, 185]],
  a: [[128, 86], [128, 152], [128, 218]],
  b: [[216, 119], [216, 185]],
  o: [[300, 152]]
};
var NAMES = { x: ['x1', 'x2'], a: ['a1', 'a2', 'a3'], b: ['b1', 'b2'], o: ['o'] };
var CL = 56, CR = 320, CT = 276, CB = 372, Y_LO = 0.5, Y_HI = 0.95;
var BH = 56, BWID = 104, BX = [8, 118, 228], BY = [404, 468];
var LABELS = [['forward', 'backward', 'update'], ['10 steps', '100 steps', 'reset']];
function wires(from, to) {
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  for (var i = 0; i < from.length; i++) for (var j = 0; j < to.length; j++) {
    ctx.beginPath(); ctx.moveTo(from[i][0], from[i][1]); ctx.lineTo(to[j][0], to[j][1]); ctx.stroke();
  }
}
function drawNodes(key, outsOf, dsOf) {
  var list = POS[key];
  for (var i = 0; i < list.length; i++) {
    var x = list[i][0], y = list[i][1];
    ctx.fillStyle = NODE;
    ctx.strokeStyle = dsOf ? BACK : (outsOf ? FWD : DIM);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = DIM;
    ctx.fillText(NAMES[key][i], x, y + 4);
    ctx.font = '12px monospace';
    if (outsOf) { ctx.fillStyle = key === 'x' ? TEXT : FWD; ctx.fillText(outsOf[i].toFixed(3), x, y - 20); }
    if (dsOf) { ctx.fillStyle = BACK; ctx.fillText(dsOf[i].toPrecision(3), x, y + 30); }
  }
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Status lines.
  ctx.font = '14px monospace'; ctx.fillStyle = TEXT;
  ctx.textAlign = 'left'; ctx.fillText('updates: ' + steps, 12, 20);
  ctx.textAlign = 'right'; ctx.fillText('next: ' + PHASES[phase], 328, 20);
  ctx.textAlign = 'left';
  if (fw) { ctx.fillStyle = FWD; ctx.fillText('o = ' + fw.o[0].toFixed(6) + '  L = ' + fw.L.toFixed(6), 12, 44); }
  else { ctx.fillStyle = DIM; ctx.fillText('press forward for o and L', 12, 44); }
  // The network.
  wires(POS.x, POS.a); wires(POS.a, POS.b); wires(POS.b, POS.o);
  drawNodes('x', X, null);
  drawNodes('a', fw && fw.a, bk && bk.a);
  drawNodes('b', fw && fw.b, bk && bk.b);
  drawNodes('o', fw && fw.o, bk && bk.o);
  ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = DIM;
  ctx.fillText('t = 0.9', 300, 204);
  // The chart of the output after each update.
  var span = Math.max(50, steps);
  function cx(k) { return CL + k / span * (CR - CL); }
  function cy(v) { return CB - (Math.max(Y_LO, Math.min(Y_HI, v)) - Y_LO) / (Y_HI - Y_LO) * (CB - CT); }
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(CL, CT); ctx.lineTo(CL, CB); ctx.lineTo(CR, CB); ctx.stroke();
  ctx.fillStyle = DIM; ctx.font = '12px monospace';
  ctx.textAlign = 'right'; ctx.fillText('0.9', CL - 6, cy(0.9) + 4); ctx.fillText('0.5', CL - 6, CB + 4);
  ctx.textAlign = 'left'; ctx.fillText('output o', CL + 6, CT - 4);
  ctx.textAlign = 'center'; ctx.fillText('0', CL, CB + 18); ctx.fillText(String(span), CR - 12, CB + 18);
  ctx.fillText('updates', (CL + CR) / 2, CB + 18);
  ctx.strokeStyle = DIM; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(CL, cy(0.9)); ctx.lineTo(CR, cy(0.9)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = FWD; ctx.lineWidth = 2; ctx.beginPath();
  for (var k = 0; k < outs.length; k++) {
    if (k === 0) ctx.moveTo(cx(k), cy(outs[k])); else ctx.lineTo(cx(k), cy(outs[k]));
  }
  ctx.stroke();
  // The buttons. In the top row only the next step is bright.
  for (var r = 0; r < 2; r++) for (k = 0; k < 3; k++) {
    var on = r === 1 || k === phase;
    ctx.strokeStyle = on ? DIM : OFF; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY[r] + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = on ? TEXT : OFF;
    ctx.fillText(LABELS[r][k], BX[k] + BWID / 2, BY[r] + 33);
  }
}
function pressButton(r, k) {
  if (r === 0) {
    if (k !== phase) return; // the steps go in order
    if (k === 0) { fw = forward(); bk = null; phase = 1; }
    else if (k === 1) { bk = backward(fw); phase = 2; }
    else { update(fw, bk); fw = null; bk = null; phase = 0; }
  } else if (k === 2) {
    reset();
  } else {
    // Whole steps start from the current values and leave the
    // nodes blank until the next "forward".
    fw = null; bk = null; phase = 0;
    var n = k === 0 ? 10 : 100;
    for (var i = 0; i < n; i++) fullStep();
  }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  for (var r = 0; r < 2; r++) {
    if (pos.y < BY[r] || pos.y > BY[r] + BH) continue;
    for (var k = 0; k < 3; k++) {
      if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) {
        e.preventDefault();
        pressButton(r, k);
        draw();
        return;
      }
    }
  }
  // A touch anywhere else still scrolls the page.
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
reset();
draw();
```
