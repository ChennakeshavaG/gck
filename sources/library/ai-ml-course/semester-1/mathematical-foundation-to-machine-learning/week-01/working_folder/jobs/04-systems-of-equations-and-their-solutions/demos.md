=== lines
```js canvas title="Move the second line" size=340x460 hide-code
// Two lines. The first, x + 2y = 4, stays where it is. The second,
// x + b*y = c, moves: the two sliders set b and c. Below the plot the
// demo writes what elimination leaves (second equation minus first)
// and which of the three cases that means.
var B_MIN = -3, B_MAX = 3, B_STEP = 0.5;
var C_MIN = 0, C_MAX = 8, C_STEP = 1;
var START_B = -2, START_C = 4;
var b = START_B, c = START_C;

// Colours chosen for the dark canvas. The fixed line is white and solid,
// the moving line orange and dashed, so they differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';

// The plot: x from -2 to 8 and y from -2.4 to 3.4, one unit = 30.8 px.
var PL = 16, PR = 324, PT = 58, PB = 237, S = 30.8;
function X(x) { return PL + (x + 2) * S; }
function Y(y) { return PT + (3.4 - y) * S; }

// The sliders: a track, and under it a strip that shows the case.
var TL = 60, TR = 316;
var BT = 334, CT = 410;            // track heights for b and c
function stops(min, max, step) { return Math.round((max - min) / step); }
function toX(v, min, max) { return TL + (v - min) / (max - min) * (TR - TL); }
function fromX(px, min, max, step) {
  var v = min + (px - TL) / (TR - TL) * (max - min);
  v = Math.round((v - min) / step) * step + min;
  return Math.max(min, Math.min(max, v));
}


// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
// "x + 2y = 4", "x − 2y = 4" or "x = 4" for x + b*y = c.
function lineText(b, c) {
  if (b === 0) return 'x = ' + fmt(c);
  var sign = b < 0 ? ' − ' : ' + ';
  var k = Math.abs(b) === 1 ? '' : fmt(Math.abs(b));
  return 'x' + sign + k + 'y = ' + fmt(c);
}
// The case for a pair (b, c): the second equation minus the first
// leaves (b - 2)y = c - 4.
function caseOf(b, c) {
  if (b !== 2) return 'one';
  return c === 4 ? 'same' : 'none';
}

// Draw the line x + b*y = c across the plot, clipped to its frame.
function drawLine(bb, cc, colour, dash, width) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(PL, PT, PR - PL, PB - PT);
  ctx.clip();
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  if (bb === 0) {
    ctx.moveTo(X(cc), PT); ctx.lineTo(X(cc), PB);
  } else {
    ctx.moveTo(X(-2), Y((cc + 2) / bb)); ctx.lineTo(X(8), Y((cc - 8) / bb));
  }
  ctx.stroke();
  ctx.restore();
}

// One strip under a slider: the case at every stop of that slider.
function strip(y, min, max, step, caseAt) {
  var n = stops(min, max, step), i;
  for (i = 0; i <= n; i++) {
    var v = min + i * step, k = caseAt(v), x = toX(v, min, max);
    var half = (TR - TL) / n / 2;
    ctx.setLineDash(k === 'none' ? [3, 3] : []);
    ctx.strokeStyle = k === 'one' ? ONE : k === 'none' ? DIM : TEXT;
    ctx.lineWidth = k === 'same' ? 8 : 4;
    ctx.beginPath();
    ctx.moveTo(Math.max(TL, x - half), y); ctx.lineTo(Math.min(TR, x + half), y);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}
// The words under a strip: what it shows apart from the usual case.
function stripWords(y, words) {
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText(words, TL, y);
}

function slider(name, value, y, min, max) {
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + fmt(value), 16, y - 14);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The two equations, each in the colour and style of its line.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('x + 2y = 4', 16, 22);
  ctx.fillStyle = MOVE;
  ctx.fillText(lineText(b, c), 16, 44);

  // The plot: frame, axes through 0, then the two lines.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('x', PR - 14, Y(0) - 6);
  ctx.fillText('y', X(0) - 14, PB - 8);
  drawLine(2, 4, TEXT, [], 2);           // the fixed line x + 2y = 4
  drawLine(b, c, MOVE, [7, 5], 2);

  // What elimination leaves, and the case.
  var k = caseOf(b, c), d = b - 2, left;
  if (d === 0) left = '0';
  else left = (d === 1 ? '' : d === -1 ? '−' : fmt(d)) + 'y';
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('second − first: ' + left + ' = ' + fmt(c - 4), 16, 262);
  ctx.fillStyle = TEXT;
  if (k === 'one') {
    var yy = (c - 4) / d, xx = 4 - 2 * yy;
    var seen = xx >= -2 && xx <= 8 && yy >= -2.4 && yy <= 3.4;
    ctx.fillText('one point: (' + fmt(xx) + ', ' + fmt(yy) + ')' + (seen ? '' : ', off the plot'), 16, 284);
    if (seen) {
      ctx.strokeStyle = TEXT;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(xx), Y(yy), 6, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (k === 'none') {
    ctx.fillText('0 = ' + fmt(c - 4) + ' is false: parallel, no point', 16, 284);
  } else {
    ctx.fillText('0 = 0 is true: one line, every point', 16, 284);
  }

  // The sliders, each with its strip of cases.
  slider('b', b, BT, B_MIN, B_MAX);
  strip(BT + 16, B_MIN, B_MAX, B_STEP, function (v) { return caseOf(v, c); });
  stripWords(BT + 34, c === 4 ? 'white: same line, at b = 2' : 'grey: no point, at b = 2');
  slider('c', c, CT, C_MIN, C_MAX);
  strip(CT + 16, C_MIN, C_MAX, C_STEP, function (v) { return caseOf(b, v); });
  stripWords(CT + 34, b === 2 ? 'white at c = 4: same line' : 'blue: one point for every c');
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
// Each track takes taps in a band 52 units tall, over 44 px at 320 wide.
function trackAt(pos) {
  if (Math.abs(pos.y - BT) < 26) return 'b';
  if (Math.abs(pos.y - CT) < 26) return 'c';
  return null;
}
function setFrom(which, pos) {
  if (which === 'b') b = fromX(pos.x, B_MIN, B_MAX, B_STEP);
  else c = fromX(pos.x, C_MIN, C_MAX, C_STEP);
}

var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var which = trackAt(pos);
  if (which) {
    e.preventDefault();
    dragging = which;
    setFrom(which, pos);
    draw();
  }
  // A touch anywhere else still scrolls the page. The Reset in the bar
  // above the canvas starts the demo again from the default.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(dragging, getPos(e));
  draw();
}
function release() { dragging = null; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

draw();
```
