=== move
```js canvas title="Move the long tail" size=340x320 hide-code
// Marks out of 100, drawn as a smooth curve. The slider moves the long
// tail from the left side to the right. For each position the demo works
// out the mode, the median and the mean of the curve and draws them with
// the same lines as the figures: mode dotted, median dashed, mean solid.
//
// The curve is a beta curve, x^(a-1) (1-x)^(b-1) on 0 to 1, scaled to 0 to
// 100. With a = b it is symmetric; a < b puts the peak low and the tail on
// the right; a > b is the mirror image.
var STOPS = 21;                 // slider positions; the middle one is symmetric
var k = 10;                     // start symmetric
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var PL = 24, PR = 316, YB = 222, TOP = 124;   // plot: marks 0 to 100, curve peak at TOP
var ROW = { mode: 70, median: 86, mean: 102 }; // label rows
var TL = 40, TR = 300, TRACK = 282;           // slider track
function X(m) { return PL + m / 100 * (PR - PL); }
//
// Everything about the curve at slider position i.
var N = 1000;
function shapeAt(i) {
  var t = (i - (STOPS - 1) / 2) / ((STOPS - 1) / 2);   // -1 (tail left) to 1 (tail right)
  var a = 4.5 - 2.5 * t, b = 4.5 + 2.5 * t;
  var ys = [], total = 0, peak = 0;
  for (var j = 0; j < N; j++) {
    var x = (j + 0.5) / N;
    var y = Math.pow(x, a - 1) * Math.pow(1 - x, b - 1);
    ys.push(y); total += y; peak = Math.max(peak, y);
  }
  // Median: where the running total passes half of the whole area.
  var run = 0, med = 0.5;
  for (j = 0; j < N; j++) {
    run += ys[j];
    if (run >= total / 2) { med = (j + 1 - (run - total / 2) / ys[j]) / N; break; }
  }
  return {
    t: t, ys: ys, peak: peak,
    mode: 100 * (a - 1) / (a + b - 2),
    median: 100 * med,
    mean: 100 * a / (a + b),
  };
}
//
function one(v) { return (Math.round(v * 10) / 10).toFixed(1); }
//
// The three measures in their order from left to right, with their values.
function orderText(s) {
  var list = [['mode', s.mode], ['median', s.median], ['mean', s.mean]];
  list.sort(function (p, q) { return p[1] - q[1]; });
  if (one(list[0][1]) === one(list[2][1])) return 'mode = median = mean = ' + one(s.mean);
  return list.map(function (p) { return p[0] + ' ' + one(p[1]); }).join(' < ');
}
function shapeName(s) {
  if (Math.abs(s.t) < 0.01) return 'symmetric';
  return s.t > 0 ? 'right skew (positive)' : 'left skew (negative)';
}
//
function line(x, yTop, dash) {
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x, YB); ctx.lineTo(x, yTop); ctx.stroke();
  ctx.setLineDash([]);
}
//
function draw() {
  var s = shapeAt(k), j;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The name of the shape and the order of the three measures.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = CURVE;
  ctx.fillText(shapeName(s), 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(orderText(s), 16, 44);
  // The axis, with marks every 20.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, YB + 0.5); ctx.lineTo(PR + 6, YB + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var m = 0; m <= 100; m += 20) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), YB + 18);
  }
  ctx.fillText('marks', (PL + PR) / 2, YB + 34);
  // The curve, scaled so its peak is always at the same height.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (j = 0; j < N; j += 4) {
    var px = X(100 * (j + 0.5) / N), py = YB - s.ys[j] / s.peak * (YB - TOP);
    if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  // "long tail", over the thin side of the curve.
  if (Math.abs(s.t) > 0.01) {
    // Centre the words at 70 marks (or 30), and lift them clear of the
    // highest point of the curve under their width of about 64 units.
    var at = s.t > 0 ? 70 : 30, top = YB;
    for (j = 0; j < N; j++) {
      var mx = 100 * (j + 0.5) / N;
      if (Math.abs(X(mx) - X(at)) < 34) top = Math.min(top, YB - s.ys[j] / s.peak * (YB - TOP));
    }
    ctx.fillStyle = CURVE;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('long tail', X(at), Math.min(top - 8, YB - 14));
  }
  // The three lines and their labels. The mode's label goes on the side
  // away from the tail, the other two on the tail side, so no line crosses
  // a label.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.fillStyle = TEXT;
  ctx.font = '12px monospace';
  if (Math.abs(s.t) < 0.01) {
    line(X(s.mean), ROW.mode + 4, []);
    ctx.textAlign = 'center';
    ctx.fillText('all three', X(s.mean), ROW.mode);
  } else {
    var right = s.t > 0;
    line(X(s.mode), ROW.mode - 9, [2, 3]);
    line(X(s.median), ROW.median - 9, [6, 4]);
    line(X(s.mean), ROW.mean - 9, []);
    ctx.textAlign = right ? 'right' : 'left';
    ctx.fillText('mode', X(s.mode) + (right ? -4 : 4), ROW.mode);
    ctx.textAlign = right ? 'left' : 'right';
    ctx.fillText('median', X(s.median) + (right ? 4 : -4), ROW.median);
    ctx.fillText('mean', X(s.mean) + (right ? 4 : -4), ROW.mean);
  }
  // The slider: its knob is drawn in the colour of the curve it changes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  var mid = TL + (TR - TL) / 2;
  ctx.beginPath(); ctx.moveTo(mid, TRACK - 6); ctx.lineTo(mid, TRACK + 6); ctx.stroke();
  ctx.fillStyle = CURVE;
  ctx.beginPath(); ctx.arc(TL + k / (STOPS - 1) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('tail left', TL - 8, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('tail right', TR + 8, TRACK + 28);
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
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS - 1));
  k = Math.max(0, Math.min(STOPS - 1, i));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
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
//
draw();
```
