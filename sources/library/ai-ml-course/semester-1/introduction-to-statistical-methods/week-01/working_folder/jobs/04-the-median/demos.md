=== move
```js canvas title="Move the largest time" size=340x300 hide-code
// The ten times of the worked example, in minutes. The largest, 52, can be
// moved along the line by dragging it or tapping the line. After every move
// the ten values are sorted again, and the median and the mean are worked
// out again. The median line is dashed and the mean line solid, as in the
// figures.
var fixed = [29, 31, 35, 39, 39, 40, 43, 44, 44];
var START = 52;              // where the moved time starts
var LO = 20, HI = 140;       // the ends of the number line, in minutes
var moving = START;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVED = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var L = 20, R = 320;                   // the number line runs from L to R
var LINE = 206;                        // its height on the canvas
var BAND_TOP = 160, BAND_BOTTOM = 244; // a touch in this band moves the time
var CX = 15, CW = 28, CSTEP = 31, CY = 60, CH = 24; // the sorted row of cells
function X(m) { return L + (m - LO) / (HI - LO) * (R - L); }
function toValue(px) {
  var m = Math.round(LO + (px - L) / (R - L) * (HI - LO));
  return Math.max(LO, Math.min(HI, m));
}
//
// "39.5" for a half, "39" for a whole number.
function num(v) { return (Math.round(v * 10) / 10).toString(); }
//
var reset = { x: R - 84, y: h - 42, w: 84, h: 32 };
//
function draw() {
  // Sort the ten values, remembering which one is the moved time.
  var all = fixed.map(function (v) { return { v: v, moved: false }; });
  all.push({ v: moving, moved: true });
  all.sort(function (a, b) { return a.v - b.v || (a.moved - b.moved); });
  var sum = all.reduce(function (s, p) { return s + p.v; }, 0);
  var mean = sum / 10;
  var median = (all[4].v + all[5].v) / 2;   // positions 5 and 6 of 10
  //
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // The two numbers, at the top.
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('median ' + num(median), 16, 22);
  ctx.fillText('mean   ' + num(mean), 16, 44);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText('moved time: ' + moving, R, 44);
  //
  // The sorted row. The middle pair is outlined in white, the moved time
  // is filled blue.
  ctx.textAlign = 'center';
  for (var i = 0; i < 10; i++) {
    var x = CX + i * CSTEP;
    if (all[i].moved) {
      ctx.fillStyle = MOVED;
      ctx.fillRect(x, CY, CW, CH);
    }
    ctx.lineWidth = (i === 4 || i === 5) ? 2 : 1;
    ctx.strokeStyle = (i === 4 || i === 5) ? TEXT : OFF;
    ctx.strokeRect(x + 0.5, CY + 0.5, CW - 1, CH - 1);
    ctx.font = '13px monospace';
    ctx.fillStyle = all[i].moved ? '#14161c' : TEXT;
    ctx.fillText(String(all[i].v), x + CW / 2, CY + 17);
  }
  // A bracket under the 5th and 6th cells.
  var b1 = CX + 4 * CSTEP, b2 = CX + 5 * CSTEP + CW;
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(b1, CY + CH + 6); ctx.lineTo(b2, CY + CH + 6);
  ctx.moveTo(b1, CY + CH + 2); ctx.lineTo(b1, CY + CH + 10);
  ctx.moveTo(b2, CY + CH + 2); ctx.lineTo(b2, CY + CH + 10);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('middle pair, 5th and 6th', (b1 + b2) / 2, CY + CH + 24);
  //
  // The number line, with marks every 20 minutes.
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(L - 6, LINE + 0.5); ctx.lineTo(R + 6, LINE + 0.5); ctx.stroke();
  for (var m = LO; m <= HI; m += 20) {
    ctx.beginPath(); ctx.moveTo(X(m), LINE); ctx.lineTo(X(m), LINE + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), LINE + 18);
  }
  ctx.fillText('minutes', (L + R) / 2, LINE + 34);
  //
  // The median and mean lines. The label of the larger goes on its right,
  // the other on its left, so the two labels never meet.
  var meanRight = mean >= median;
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 4]);
  ctx.beginPath(); ctx.moveTo(X(median), LINE); ctx.lineTo(X(median), 128); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(X(mean), LINE); ctx.lineTo(X(mean), 146); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.textAlign = meanRight ? 'right' : 'left';
  ctx.fillText('median', X(median) + (meanRight ? -4 : 4), 137);
  ctx.textAlign = meanRight ? 'left' : 'right';
  ctx.fillText('mean', X(mean) + (meanRight ? 4 : -4), 155);
  //
  // The nine fixed times as grey dots; equal times stack upwards.
  var seen = {};
  fixed.forEach(function (v) {
    var k = seen[v] || 0;
    seen[v] = k + 1;
    ctx.beginPath();
    ctx.arc(X(v), LINE - 6 - k * 7, 3, 0, Math.PI * 2);
    ctx.fillStyle = DIM;
    ctx.fill();
  });
  // The moved time, a larger blue dot on the line.
  ctx.beginPath();
  ctx.arc(X(moving), LINE, 7, 0, Math.PI * 2);
  ctx.fillStyle = MOVED;
  ctx.fill();
  //
  // The hint and the Reset button.
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('drag the blue dot', 16, h - 22);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(reset.x + 0.5, reset.y + 0.5, reset.w - 1, reset.h - 1);
  ctx.textAlign = 'center';
  ctx.fillStyle = TEXT;
  ctx.fillText('Reset', reset.x + reset.w / 2, reset.y + 20);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
function onReset(p) {
  return p.x >= reset.x && p.x <= reset.x + reset.w && p.y >= reset.y && p.y <= reset.y + reset.h;
}
function onBand(p) {
  return p.y >= BAND_TOP && p.y <= BAND_BOTTOM && p.x >= L - 14 && p.x <= R + 14;
}
//
var dragging = false, lastTouch = 0;
function down(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (onReset(p)) {
    e.preventDefault();
    moving = START;
    draw();
    return;
  }
  if (!onBand(p)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  moving = toValue(p.x);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  moving = toValue(getPos(e).x);
  draw();
}
function up() { dragging = false; }
//
addListener(canvas, 'mousedown', down);
addListener(canvas, 'touchstart', down);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', up);
addListener(canvas, 'touchend', up);
//
draw();
```
