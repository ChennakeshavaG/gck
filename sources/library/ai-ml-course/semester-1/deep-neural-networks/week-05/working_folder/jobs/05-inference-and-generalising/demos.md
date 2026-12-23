=== epochs
```js canvas title="Train, then classify a new point" size=340x440 hide-code
// The tiny data set: four points, three classes (1, 2, 3 stored as 0, 1, 2).
// Each row of X starts with a 1 for the bias.
var X = [[1, 1, 2], [1, 2, 1], [1, 2, 3], [1, 3, 2]];
var Y = [0, 1, 0, 2];
// The starting weights: rows bias, x1, x2; columns classes 1, 2, 3.
var W0 = [[0.1, -0.1, 0.2], [0.2, 0.1, -0.1], [-0.1, 0.2, 0.1]];
var STOPS = [1, 10, 50, 100, 500];
var ETA = 0.1;
// Colours for the dark canvas: class 1 orange triangle, class 2 blue square,
// class 3 green diamond; a wrongly classified point is a red outline.
// Each region also carries its class number, so colour is not the only cue.
var COL = ['#f2a65a', '#7895d8', '#7cc49a'];
var FILL = ['rgba(242, 166, 90, 0.20)', 'rgba(120, 149, 216, 0.24)', 'rgba(124, 196, 154, 0.20)'];
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', WRONG = '#ff4d6d';
// z_k = w0k + w1k*x1 + w2k*x2 for each class k.
function logits(W, x) {
  var z = [], k;
  for (k = 0; k < 3; k++) z.push(W[0][k] * x[0] + W[1][k] * x[1] + W[2][k] * x[2]);
  return z;
}
// Softmax, with the largest logit taken off first so exp never overflows.
function softmax(z) {
  var m = Math.max(z[0], z[1], z[2]);
  var e = [Math.exp(z[0] - m), Math.exp(z[1] - m), Math.exp(z[2] - m)];
  var s = e[0] + e[1] + e[2];
  return [e[0] / s, e[1] / s, e[2] / s];
}
function argmax(v) {
  var best = 0, k;
  for (k = 1; k < v.length; k++) if (v[k] > v[best]) best = k;
  return best;
}
// One mini-batch step: W <- W - (eta / B) * X_B^T (Yhat_B - Y_B).
function step(W, rows) {
  var G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], r, j, k;
  for (r = 0; r < rows.length; r++) {
    var i = rows[r], p = softmax(logits(W, X[i]));
    for (k = 0; k < 3; k++) {
      var err = p[k] - (Y[i] === k ? 1 : 0);
      for (j = 0; j < 3; j++) G[j][k] += X[i][j] * err;
    }
  }
  var out = [];
  for (j = 0; j < 3; j++) {
    out.push([]);
    for (k = 0; k < 3; k++) out[j].push(W[j][k] - ETA / rows.length * G[j][k]);
  }
  return out;
}
function loss(W) {
  var s = 0, i;
  for (i = 0; i < 4; i++) s -= Math.log(softmax(logits(W, X[i]))[Y[i]]);
  return s / 4;
}
// Train once at the start: batches of 2 (examples 1 and 2, then 3 and 4),
// in order, and keep the weights at each stop of the slider.
var SNAP = [];
(function () {
  var W = W0, ep, s = 0;
  for (ep = 1; ep <= 500; ep++) {
    W = step(W, [0, 1]);
    W = step(W, [2, 3]);
    if (ep === STOPS[s]) { SNAP.push(W); s++; }
  }
})();
var stop = 4;                      // start at 500 epochs
var newPt = [5, 10];               // the new point
// The plot: x1 from 0 to 6, x2 from 0 to 11.
var PL = 34, PT = 54, UX = 48, UY = 20, PR = PL + 6 * UX, PB = PT + 11 * UY;
function SX(v) { return PL + v * UX; }
function SY(v) { return PB - v * UY; }
// The slider.
var TL = 60, TR = 316, TY = 384;
function stopX(i) { return TL + i * (TR - TL) / (STOPS.length - 1); }
// Keep the part of a polygon where a*x1 + b*x2 + c >= 0.
function clip(poly, a, b, c) {
  var out = [], i;
  for (i = 0; i < poly.length; i++) {
    var P = poly[i], Q = poly[(i + 1) % poly.length];
    var fp = a * P[0] + b * P[1] + c, fq = a * Q[0] + b * Q[1] + c;
    if (fp >= 0) out.push(P);
    if ((fp >= 0) !== (fq >= 0)) {
      var t = fp / (fp - fq);
      out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
    }
  }
  return out;
}
// The region of class k: where z_k is at least every other logit.
function region(W, k) {
  var poly = [[0, 0], [6, 0], [6, 11], [0, 11]], j;
  for (j = 0; j < 3; j++) {
    if (j === k) continue;
    poly = clip(poly, W[1][k] - W[1][j], W[2][k] - W[2][j], W[0][k] - W[0][j]);
  }
  return poly;
}
function shape(k, x, y, wrong) {
  ctx.beginPath();
  if (k === 0) { ctx.moveTo(x, y - 8); ctx.lineTo(x + 8, y + 6); ctx.lineTo(x - 8, y + 6); ctx.closePath(); }
  else if (k === 1) { ctx.rect(x - 6, y - 6, 12, 12); }
  else { ctx.moveTo(x, y - 8); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 8); ctx.lineTo(x - 8, y); ctx.closePath(); }
  if (wrong) { ctx.strokeStyle = WRONG; ctx.lineWidth = 2; ctx.stroke(); }
  else { ctx.fillStyle = COL[k]; ctx.fill(); }
}
function f3(v) { return v.toFixed(3); }
// A probability above 0.999 is shown as "> 0.999", so it never reads as a certain 1.000.
function fp(v) { return v > 0.999 ? '> 0.999' : v.toFixed(3); }
function draw() {
  var W = SNAP[stop], i, k;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // How many training points the model gets right.
  var right = 0;
  for (i = 0; i < 4; i++) if (argmax(logits(W, X[i])) === Y[i]) right++;
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('epoch ' + STOPS[stop] + '   loss ' + f3(loss(W)), 16, 22);
  ctx.fillStyle = right === 4 ? TEXT : DIM;
  ctx.fillText('training points right: ' + right + ' of 4', 16, 42);
  // The three regions, each with its edge.
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  for (k = 0; k < 3; k++) {
    var poly = region(W, k);
    if (poly.length < 3) continue;
    ctx.beginPath();
    ctx.moveTo(SX(poly[0][0]), SY(poly[0][1]));
    for (i = 1; i < poly.length; i++) ctx.lineTo(SX(poly[i][0]), SY(poly[i][1]));
    ctx.closePath();
    ctx.fillStyle = FILL[k]; ctx.fill();
    ctx.strokeStyle = TEXT; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // The class number in each region, at the average of its corners.
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  for (k = 0; k < 3; k++) {
    var rp = region(W, k), cx = 0, cy = 0;
    if (rp.length < 3) continue;
    for (i = 0; i < rp.length; i++) { cx += rp[i][0]; cy += rp[i][1]; }
    // Kept a little inside the plot, so a thin region's number is not cut off.
    cx = Math.max(0.3, Math.min(5.7, cx / rp.length));
    cy = Math.max(0.8, Math.min(10.4, cy / rp.length));
    ctx.fillStyle = COL[k];
    ctx.fillText(String(k + 1), SX(cx), SY(cy) + 6);
  }
  ctx.restore();
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  // Axis numbers.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 6; i += 2) ctx.fillText(String(i), SX(i), PB + 16);
  ctx.textAlign = 'right';
  for (i = 0; i <= 10; i += 5) ctx.fillText(String(i), PL - 6, SY(i) + 4);
  // The axis names, inside the plot: x1 across, x2 up.
  ctx.fillStyle = TEXT;
  ctx.fillText('x1', PR - 6, PB - 6);
  ctx.textAlign = 'left';
  ctx.fillText('x2', PL + 6, PT + 16);
  // The training points: filled when right, a red outline when wrong.
  for (i = 0; i < 4; i++) {
    var ok = argmax(logits(W, X[i])) === Y[i];
    shape(Y[i], SX(X[i][1]), SY(X[i][2]), !ok);
  }
  // The new point and what the model says about it.
  var p = softmax(logits(W, [1, newPt[0], newPt[1]])), c = argmax(p);
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(SX(newPt[0]), SY(newPt[1]), 7, 0, Math.PI * 2); ctx.stroke();
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('new (' + newPt[0] + ', ' + newPt[1] + '): class ' + (c + 1), 16, PB + 40);
  ctx.fillStyle = DIM;
  ctx.fillText('p(1,2,3): ' + fp(p[0]) + ', ' + fp(p[1]) + ', ' + fp(p[2]), 16, PB + 60);
  // The epoch slider: five stops.
  ctx.fillStyle = TEXT;
  ctx.fillText('epochs', 16, TY - 18);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (i = 0; i < STOPS.length; i++) {
    ctx.fillStyle = i === stop ? TEXT : DIM;
    ctx.fillText(String(STOPS[i]), stopX(i), TY + 26);
    ctx.beginPath(); ctx.arc(stopX(i), TY, i === stop ? 9 : 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('tap the plot or drag the new point', 16, TY + 50);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function setStop(pos) {
  var best = 0, i;
  for (i = 1; i < STOPS.length; i++) if (Math.abs(pos.x - stopX(i)) < Math.abs(pos.x - stopX(best))) best = i;
  stop = best;
}
function setNew(pos) {
  var a = Math.round((pos.x - PL) / UX * 2) / 2, b = Math.round((PB - pos.y) / UY * 2) / 2;
  newPt = [Math.max(0, Math.min(6, a)), Math.max(0, Math.min(11, b))];
}
function inPlot(pos) { return pos.x >= PL && pos.x <= PR && pos.y >= PT && pos.y <= PB; }
// mode: 'slider' or 'handle' while dragging; 'tap' for a press on the plot
// that moves the new point only if it ends where it began.
var mode = null, start = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  mode = null; start = null;               // a new press always starts clean
  var pos = getPos(e);
  if (Math.abs(pos.y - TY) < 26 && pos.x > TL - 24 && pos.x < TR + 24) {
    e.preventDefault(); mode = 'slider'; setStop(pos); draw();
  } else if (Math.hypot(pos.x - SX(newPt[0]), pos.y - SY(newPt[1])) < 24) {
    e.preventDefault(); mode = 'handle';
  } else if (inPlot(pos)) {
    mode = 'tap'; start = pos;             // the page may still scroll
  }
}
function move(e) {
  if (!e.touches && Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (mode === 'slider') { e.preventDefault(); setStop(pos); draw(); }
  else if (mode === 'handle') { e.preventDefault(); setNew(pos); draw(); }
  else if (mode === 'tap' && Math.hypot(pos.x - start.x, pos.y - start.y) > 10) mode = null;
}
function release(e) {
  if (!e.changedTouches && Date.now() - lastTouch < 800) return;
  if (mode === 'tap') {
    var pos = getPos(e);
    if (inPlot(pos) && Math.hypot(pos.x - start.x, pos.y - start.y) <= 10) { setNew(pos); draw(); }
  }
  mode = null; start = null;
}
function cancel() { mode = null; start = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', cancel);
draw();
```
