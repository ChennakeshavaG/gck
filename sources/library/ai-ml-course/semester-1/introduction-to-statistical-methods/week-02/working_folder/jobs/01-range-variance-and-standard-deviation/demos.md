=== far
```js canvas title="Move the far value" size=340x300 hide-code
// Group 2 with its far value on a slider. Eight values stay put:
// 1, 2, 3, 3, 5, 5, 5, 6. The ninth starts at 15 and can be moved from 0
// to 25. For each position the demo works out the mean, the range, the
// sum of squares (SS), the sample variance SS / (n - 1) and the standard
// deviation, its square root, and draws the mean as a solid line with a
// line reaching one standard deviation either side of it.
var FIXED = [1, 2, 3, 3, 5, 5, 5, 6];
var LO = 0, HI = 25;            // where the ninth value can go
var v = 15;                     // start as group 2
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var PL = 20, PR = 320;          // the axis, values -2 to 26
var AX0 = -2, AX1 = 26;         // the axis reaches past 0, as mean - s can
var YB = 206;                   // axis height; dots sit on it
var YS = 112;                   // the line of one standard deviation each side
var TL = 40, TR = 300, TRACK = 266;   // slider track
function X(x) { return PL + (x - AX0) / (AX1 - AX0) * (PR - PL); }
//
// The numbers for the ninth value at x.
function stats(x) {
  var all = FIXED.concat([x]), n = all.length, sum = 0, i;
  for (i = 0; i < n; i++) sum += all[i];
  var mean = sum / n, ss = 0;
  for (i = 0; i < n; i++) ss += (all[i] - mean) * (all[i] - mean);
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  return {
    all: all, mean: mean, ss: ss, range: hi - lo,
    variance: ss / (n - 1), sd: Math.sqrt(ss / (n - 1)),
    own: (x - mean) * (x - mean),      // the ninth value's squared deviation
  };
}
function two(x) { return (Math.round(x * 100) / 100).toFixed(2); }
//
function tick(x, y) {
  ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5); ctx.stroke();
}
//
function draw() {
  var s = stats(v), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // The numbers.
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('range ' + s.range + '   variance ' + two(s.variance), 16, 22);
  ctx.fillText('s ' + two(s.sd) + '   mean ' + two(s.mean), 16, 42);
  ctx.fillStyle = MOVE;
  ctx.fillText('far value adds ' + Math.round(s.own) + ' of SS ' + Math.round(s.ss), 16, 62);
  // The axis, with marks every 5.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, YB + 0.5); ctx.lineTo(PR + 6, YB + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var m = LO; m <= HI; m += 5) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), YB + 18);
  }
  // One standard deviation either side of the mean, a line with end ticks.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  var a = X(s.mean - s.sd), b = X(s.mean + s.sd);
  ctx.beginPath(); ctx.moveTo(a, YS); ctx.lineTo(b, YS); ctx.stroke();
  tick(a, YS); tick(X(s.mean), YS); tick(b, YS);
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  ctx.fillText('one s each side', X(s.mean), YS - 12);
  // The mean, a solid line.
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X(s.mean), YB); ctx.lineTo(X(s.mean), YS + 10); ctx.stroke();
  // The dots: the eight fixed ones grey, stacked; the moved one in colour.
  var seen = {};
  for (i = 0; i < s.all.length; i++) {
    var x = s.all[i], k = seen[x] || 0;
    seen[x] = k + 1;
    ctx.fillStyle = (i === s.all.length - 1) ? MOVE : DIM;
    ctx.beginPath(); ctx.arc(X(x), YB - 6 - 11 * k, 5, 0, Math.PI * 2); ctx.fill();
  }
  // The slider: its knob is drawn in the colour of the value it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(TL + (v - LO) / (HI - LO) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('0', TL - 4, TRACK + 28);
  ctx.textAlign = 'center';
  ctx.fillText('move the far value', (TL + TR) / 2, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('25', TR + 4, TRACK + 28);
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
  var x = Math.round(LO + (pos.x - TL) / (TR - TL) * (HI - LO));
  v = Math.max(LO, Math.min(HI, x));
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
