=== knnline
```js canvas title="Three nearest neighbours and a straight boundary" size=340x370 hide-code
// 22 labelled samples: feature 1, feature 2, and the label,
// 't' for triangle or 's' for square.
var samples = [
  [2, 7, 't'], [3, 5, 't'], [5, 6, 't'],     // A, B, D in the figures
  [6, 2, 's'], [8, 4, 's'], [9, 2, 's'],     // C, E, F in the figures
  [1, 8, 't'], [1, 5.8, 't'], [3, 8.2, 't'], [4.5, 7.5, 't'],
  [6.5, 8.2, 't'], [0.6, 3.2, 't'], [1.2, 1.8, 't'],
  [7.4, 5.1, 't'], [8, 5.7, 't'],            // two triangles among the squares
  [7, 0.8, 's'], [9, 6.5, 's'], [9.6, 8, 's'], [4.4, 0.6, 's'],
  [7.4, 2.9, 's'], [8.5, 5, 's'],
  [1.8, 6.6, 's'],                           // one square among the triangles
];
var NAME = { t: 'triangle', s: 'square' };

// The model: the straight boundary -x1 + x2 + 1 = 0.
// A positive left side is the triangle side.
function side(x1, x2) {
  return -x1 + x2 + 1 > 0 ? 't' : 's';
}

// The plot: feature 1 runs from 0 to 10 across, feature 2 from 0 to 9 up,
// at 30 canvas units per step.
var U = 30, L = 30, T = 78;
var R = L + 10 * U, B = T + 9 * U;
function px(v) { return L + v * U; }
function py(v) { return B - v * U; }

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3';
var TRI = '#7895d8', SQ = '#f2a65a';

var q = { x: 4, y: 4 };   // the new sample, drawn as a hollow dot
var DOT = 6;              // the dot's radius
var dragging = false;
var lastTouch = 0;        // time of the last touch, see start()

// Every sample with its distance to the new sample, nearest first.
function byDistance() {
  return samples
    .map(function (s) {
      return { s: s, d: Math.hypot(s[0] - q.x, s[1] - q.y) };
    })
    .sort(function (a, b) { return a.d - b.d; });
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

// Move the new sample to a canvas position, kept inside the plot.
function moveTo(p) {
  q.x = Math.max(0, Math.min(10, (p.x - L) / U));
  q.y = Math.max(0, Math.min(9, (B - p.y) / U));
  draw();
}

function start(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  // Dragging starts only on the new sample, so that a swipe elsewhere
  // still scrolls the page.
  var reach = e.touches ? 32 : 16;
  if (Math.hypot(p.x - px(q.x), p.y - py(q.y)) > reach) return;
  e.preventDefault();
  dragging = true;
  draw();
}

function move(e) {
  if (!dragging) return;
  e.preventDefault();
  moveTo(getPos(e));
}

function stop() {
  if (!dragging) return;
  dragging = false;
  draw();
}

// A tap or a click in the plot moves the new sample there.
function place(e) {
  var p = getPos(e);
  if (p.x >= L && p.x <= R && p.y >= T && p.y <= B) moveTo(p);
}

addListener(canvas, 'mousedown', start);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'mouseup', stop);
addListener(canvas, 'mouseleave', stop);
addListener(canvas, 'touchstart', start);
addListener(canvas, 'touchmove', move);
addListener(canvas, 'touchend', function () { lastTouch = Date.now(); stop(); });
addListener(canvas, 'touchcancel', stop);
addListener(canvas, 'click', place);

function drawTriangle(x, y) {
  ctx.beginPath();
  ctx.moveTo(x, y - 7);
  ctx.lineTo(x - 6.5, y + 4.5);
  ctx.lineTo(x + 6.5, y + 4.5);
  ctx.closePath();
  ctx.fill();
}

function drawSquare(x, y) {
  ctx.fillRect(x - 5.5, y - 5.5, 11, 11);
}

function draw() {
  var sorted = byDistance();
  var near = sorted.slice(0, 3);
  var votes = { t: 0, s: 0 };
  near.forEach(function (n) { votes[n.s[2]]++; });
  var vote = votes.t > votes.s ? 't' : 's';
  var line = side(q.x, q.y);
  var cx = px(q.x), cy = py(q.y);

  ctx.clearRect(0, 0, w, h);

  // The two answers, at the top.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('new sample at (' + q.x.toFixed(1) + ', ' + q.y.toFixed(1) + ')', L, 18);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('3 nearest vote: ' + NAME[vote] + ', ' +
    Math.max(votes.t, votes.s) + ' to ' + Math.min(votes.t, votes.s), L, 38);
  ctx.fillText('boundary: ' + NAME[line] + ' side', L, 58);
  if (vote !== line) {
    ctx.textAlign = 'right';
    ctx.fillText('they differ', R, 58);
  }

  // Axes and their names, and a hint below the plot.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B);
  ctx.stroke();
  ctx.font = '11px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('feature 2', L + 6, T + 12);
  ctx.fillText('tap the plot, or drag the dot', L, B + 16);
  ctx.textAlign = 'right';
  ctx.fillText('feature 1', R, B + 16);
  ctx.fillText('boundary', R - 18, T + 12);   // beside the top end of the line

  // The boundary line, from (1, 0) to (10, 9).
  ctx.setLineDash([6, 4]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(px(1), py(0));
  ctx.lineTo(px(10), py(9));
  ctx.stroke();

  // A dashed circle halfway between the third and fourth nearest,
  // kept inside the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(L, T, R - L, B - T);
  ctx.clip();
  ctx.setLineDash([3, 3]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, (sorted[2].d + sorted[3].d) / 2 * U, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.setLineDash([]);

  // A line from the edge of the new sample's dot to each of the three nearest.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  near.forEach(function (n) {
    var tx = px(n.s[0]), ty = py(n.s[1]);
    var len = Math.hypot(tx - cx, ty - cy) || 1;
    ctx.beginPath();
    ctx.moveTo(cx + (tx - cx) / len * DOT, cy + (ty - cy) / len * DOT);
    ctx.lineTo(tx, ty);
    ctx.stroke();
  });

  // The samples: the three nearest at full strength, the rest dimmer.
  samples.forEach(function (s) {
    var isNear = near.some(function (n) { return n.s === s; });
    ctx.globalAlpha = isNear ? 1 : 0.5;
    ctx.fillStyle = s[2] === 't' ? TRI : SQ;
    if (s[2] === 't') drawTriangle(px(s[0]), py(s[1]));
    else drawSquare(px(s[0]), py(s[1]));
  });
  ctx.globalAlpha = 1;

  // The new sample: a hollow dot labelled "new". The label goes on the
  // side away from the three nearest, so the lines do not cross it, and
  // stays inside the canvas.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = dragging ? 3 : 2;
  ctx.beginPath();
  ctx.arc(cx, cy, DOT, 0, Math.PI * 2);
  ctx.stroke();
  var mx = 0, my = 0;
  near.forEach(function (n) { mx += px(n.s[0]) - cx; my += py(n.s[1]) - cy; });
  var onLeft = mx > 0;
  if (onLeft && cx - 40 < 0) onLeft = false;
  if (!onLeft && cx + 40 > w) onLeft = true;
  ctx.font = '12px monospace';
  ctx.fillStyle = TEXT;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = onLeft ? 'right' : 'left';
  ctx.fillText('new', cx + (onLeft ? -10 : 10), cy + (my > 0 ? -9 : 17));
}

draw();
```
