=== push
```js canvas title="Push the largest value out" size=340x300 hide-code
// The nine values 11, 12, 13, 16, 16, 17, 17, 18 and one more, with their
// box plot and both pairs of fences. The slider moves the largest value
// from 18 out to 40. The quartiles come from positions 2.5, 5 and 7.5 of
// the nine sorted values, and the largest value sits at position 9, so
// moving it leaves the box and the fences where they are.
//
// A value beyond an inner fence (1.5 IQR outside the box) is an outlier;
// beyond an outer fence (3 IQR outside the box) it is a major outlier.
// A whisker reaches the furthest value that is still inside the inner
// fences, and a value beyond them is drawn on its own.
var REST = [11, 12, 13, 16, 16, 17, 17, 18];
var LOW = 18, HIGH = 40;        // the range of the moving value
var big = 21;                   // start where the data start
//
var Q1 = 12.5, Q2 = 16, Q3 = 17.5, IQR = Q3 - Q1;
var IN_LO = Q1 - 1.5 * IQR, IN_HI = Q3 + 1.5 * IQR;   // 5 and 25
var OUT_LO = Q1 - 3 * IQR, OUT_HI = Q3 + 3 * IQR;     // -2.5 and 32.5
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', DOT = '#7895d8', MARK = '#f2a65a', OFF = '#4a4e5c';
//
// Layout, in canvas units: the number line runs from -10 to 40.
var PL = 20, PR = 320;
var BASE = 116, AXIS = 128, BOX = 162, BOXH = 18;
var TL = 40, TR = 300, TRACK = 262;
function X(v) { return PL + (v + 10) / 50 * (PR - PL); }
function minus(v) { return String(v).replace('-', '−'); }
//
function state(v) {
  if (v > OUT_HI) return 'major';
  if (v > IN_HI) return 'outlier';
  return 'inside';
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var st = state(big);
  var col = st === 'inside' ? DOT : MARK;
  // What the moving value is now.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = col;
  ctx.fillText('largest value: ' + big, 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  var say = { inside: 'inside the fences', outlier: 'outlier: beyond 25', major: 'major outlier: beyond 32.5' };
  ctx.fillText(say[st], 16, 42);
  // The four fences, dashed, with their values above.
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  [[OUT_LO, 'outer'], [IN_LO, 'inner'], [IN_HI, 'inner'], [OUT_HI, 'outer']].forEach(function (p) {
    ctx.fillStyle = DIM;
    ctx.fillText(p[1], X(p[0]), 62);
    ctx.fillStyle = TEXT;
    ctx.fillText(minus(p[0]), X(p[0]), 76);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(X(p[0]), 82); ctx.lineTo(X(p[0]), BOX + BOXH + 6); ctx.stroke();
    ctx.setLineDash([]);
  });
  // The dots: equal values stack upwards. The moving one is drawn last.
  var seen = {};
  REST.forEach(function (v) {
    var k = seen[v] || 0; seen[v] = k + 1;
    ctx.beginPath(); ctx.arc(X(v), BASE - k * 7, 3, 0, Math.PI * 2);
    ctx.fillStyle = DIM; ctx.fill();
  });
  var kb = seen[big] || 0;
  ctx.beginPath(); ctx.arc(X(big), BASE - kb * 7, 4, 0, Math.PI * 2);
  ctx.fillStyle = col; ctx.fill();
  // The number line.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, AXIS + 0.5); ctx.lineTo(PR + 6, AXIS + 0.5); ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  for (var t = -10; t <= 40; t += 10) {
    ctx.beginPath(); ctx.moveTo(X(t), AXIS); ctx.lineTo(X(t), AXIS + 4); ctx.stroke();
    if (t > -10 && t < 40) ctx.fillText(minus(t), X(t), AXIS + 18);
  }
  // The box plot. The upper whisker stops at the largest value still
  // inside the inner fence: the moving value, or 18 once it is beyond.
  var top = st === 'inside' ? big : 18;
  var mid = BOX + BOXH / 2;
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(X(Q1), BOX, X(Q3) - X(Q1), BOXH);
  ctx.setLineDash([5, 3]);
  ctx.beginPath(); ctx.moveTo(X(Q2), BOX); ctx.lineTo(X(Q2), BOX + BOXH); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(X(11), mid); ctx.lineTo(X(Q1), mid);
  ctx.moveTo(X(Q3), mid); ctx.lineTo(X(top), mid);
  ctx.moveTo(X(11), mid - 6); ctx.lineTo(X(11), mid + 6);
  ctx.moveTo(X(top), mid - 6); ctx.lineTo(X(top), mid + 6);
  ctx.stroke();
  if (st !== 'inside') {
    // An outlier is drawn on its own: a ring, filled for a major outlier.
    ctx.beginPath(); ctx.arc(X(big), mid, 5, 0, Math.PI * 2);
    ctx.strokeStyle = MARK; ctx.lineWidth = 1.5; ctx.stroke();
    if (st === 'major') { ctx.fillStyle = MARK; ctx.fill(); }
  }
  // The zones, named under the box.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('inside', X(15), 206);
  ctx.fillText('outlier', X(28.75), 206);
  ctx.fillText('major', X(36.25), 222);
  // The slider: its knob is coloured like the dot it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(TL + (big - LOW) / (HIGH - LOW) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('18', TL - 8, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('40', TR + 8, TRACK + 28);
  ctx.textAlign = 'center';
  ctx.fillText('drag to move the largest value', (TL + TR) / 2, TRACK + 28);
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
  var v = Math.round(LOW + (pos.x - TL) / (TR - TL) * (HIGH - LOW));
  big = Math.max(LOW, Math.min(HIGH, v));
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
