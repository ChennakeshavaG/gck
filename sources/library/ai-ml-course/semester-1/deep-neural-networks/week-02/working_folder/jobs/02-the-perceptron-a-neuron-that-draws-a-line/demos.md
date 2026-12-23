=== line
```js canvas title="Move the line over the four corners" size=340x420 hide-code
// The four rows of a two-input truth table, and the true output of each gate.
var ROWS = [[0, 0], [0, 1], [1, 0], [1, 1]];
var GATES = {
  AND:  [0, 0, 0, 1],
  OR:   [0, 1, 1, 1],
  NAND: [1, 1, 1, 0],
  NOR:  [1, 0, 0, 0],
  XOR:  [0, 1, 1, 0],
};
var NAMES = ['AND', 'OR', 'NAND', 'NOR', 'XOR'];

// The starting state: AND, with a bias that gets two rows wrong.
var START = { gate: 'AND', w1: 1, w2: 1, b: -0.5 };
var gate, w1, w2, b;
function reset() { gate = START.gate; w1 = START.w1; w2 = START.w2; b = START.b; }
reset();

// Colours chosen for the dark canvas. Rows whose true output is 1 are blue
// triangles and rows whose true output is 0 orange squares, as classes are
// drawn across the course.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var TRI = '#7895d8', SQ = '#f2a65a', GOOD = '#7ee787', BAD = '#ff4d6d';

// The plot: x1 and x2 from -0.5 to 1.5, in a square 160 units wide.
var PL = 14, PT = 12, PS = 160;
function px(x) { return PL + (x + 0.5) / 2 * PS; }
function py(y) { return PT + PS - (y + 0.5) / 2 * PS; }

// The perceptron: the weighted sum, then the step.
function zOf(p) { return w1 * p[0] + w2 * p[1] + b; }
function step(z) { return z >= 0 ? 1 : 0; }

// Walk round the plot's four corners and keep the part where z >= 0.
// Where z changes sign along an edge, the boundary z = 0 crosses that
// edge: those crossing points are also kept, to draw the line.
function cutPlot() {
  var box = [[-0.5, -0.5], [1.5, -0.5], [1.5, 1.5], [-0.5, 1.5]];
  var side = [], line = [];
  for (var i = 0; i < 4; i++) {
    var p = box[i], q = box[(i + 1) % 4];
    var zp = zOf(p), zq = zOf(q);
    if (zp >= 0) side.push(p);
    if ((zp >= 0) !== (zq >= 0)) {
      var t = zp / (zp - zq);
      var c = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
      side.push(c);
      line.push(c);
    }
  }
  return { side: side, line: line };
}

// Three sliders below the plot. Each band is 54 units tall, so a finger
// has at least 44 px to aim at even on a 320 px screen.
var SLIDERS = [
  { key: 'w1', min: -2, max: 2, y: 276 },
  { key: 'w2', min: -2, max: 2, y: 330 },
  { key: 'b',  min: -3, max: 3, y: 384 },
];
var TL = 120, TR = 320;               // the two ends of every track
function get(s) { return s.key === 'w1' ? w1 : s.key === 'w2' ? w2 : b; }
function put(s, v) {
  v = Math.max(s.min, Math.min(s.max, v));
  v = Math.round(v * 10) / 10 + 0;     // steps of 0.1; "+ 0" turns -0 into 0
  if (s.key === 'w1') w1 = v; else if (s.key === 'w2') w2 = v; else b = v;
}
function knobX(s) { return TL + (get(s) - s.min) / (s.max - s.min) * (TR - TL); }
function valueAt(s, x) { return s.min + (x - TL) / (TR - TL) * (s.max - s.min); }

// One row of buttons: the five gates and Reset.
var BY = 188, BH = 54, BW = 48, GAP = 4.8;
var buttons = NAMES.concat(['reset']).map(function (name, i) {
  return { name: name, x: 14 + i * (BW + GAP) };
});

// A corner the perceptron gets right is a filled shape; a corner it gets
// wrong is the same shape drawn as a red outline with no fill.
function shape(p, isOne, ok) {
  var x = px(p[0]), y = py(p[1]);
  ctx.beginPath();
  if (isOne) {                          // true output 1: a triangle
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 8, y + 6);
    ctx.lineTo(x - 8, y + 6);
    ctx.closePath();
    ctx.fillStyle = TRI;
  } else {                              // true output 0: a square
    ctx.rect(x - 6.5, y - 6.5, 13, 13);
    ctx.fillStyle = SQ;
  }
  if (ok) {
    ctx.fill();
  } else {
    ctx.strokeStyle = BAD;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
}

function draw() {
  var i, target = GATES[gate];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The side where the perceptron says 1, tinted, and the boundary z = 0.
  var cut = cutPlot();
  if (cut.side.length > 2) {
    ctx.beginPath();
    ctx.moveTo(px(cut.side[0][0]), py(cut.side[0][1]));
    for (i = 1; i < cut.side.length; i++) ctx.lineTo(px(cut.side[i][0]), py(cut.side[i][1]));
    ctx.closePath();
    ctx.fillStyle = 'rgba(120, 149, 216, 0.18)';
    ctx.fill();
  }
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PS - 1, PS - 1);

  // The axes through 0, with 0 and 1 marked.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(px(-0.5), py(0)); ctx.lineTo(px(1.5), py(0));
  ctx.moveTo(px(0), py(-0.5)); ctx.lineTo(px(0), py(1.5));
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('1', px(1), py(0) + 16);
  ctx.textAlign = 'right';
  ctx.fillText('1', px(0) - 6, py(1) + 4);
  ctx.fillText('x1', px(1.5) - 4, py(0) - 6);
  ctx.textAlign = 'left';
  ctx.fillText('x2', px(0) + 6, py(1.5) + 14);

  if (cut.line.length === 2) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px(cut.line[0][0]), py(cut.line[0][1]));
    ctx.lineTo(px(cut.line[1][0]), py(cut.line[1][1]));
    ctx.stroke();
  }

  // The four corners. A corner the perceptron gets wrong is a red outline.
  var right = 0;
  for (i = 0; i < 4; i++) {
    var ok = step(zOf(ROWS[i])) === target[i];
    if (ok) right++;
    shape(ROWS[i], target[i] === 1, ok);
  }

  // The table: each row with its z, the output and the true output.
  var COLS = [196, 222, 282, 304, 326];
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ['x1', 'x2', 'z', 'ŷ', 'y'].forEach(function (t, k) { ctx.fillText(t, COLS[k], 46); });
  for (i = 0; i < 4; i++) {
    var z = zOf(ROWS[i]), out = step(z), y = 72 + i * 24;
    ctx.fillStyle = TEXT;
    ctx.fillText(String(ROWS[i][0]), COLS[0], y);
    ctx.fillText(String(ROWS[i][1]), COLS[1], y);
    ctx.fillText((Math.round(z * 10) / 10 + 0).toFixed(1), COLS[2], y);
    ctx.fillStyle = out === target[i] ? GOOD : BAD;
    ctx.fillText(String(out), COLS[3], y);
    ctx.fillStyle = TEXT;
    ctx.fillText(String(target[i]), COLS[4], y);
  }
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = right === 4 ? GOOD : TEXT;
  ctx.fillText(gate + ': ' + right + ' of 4', 186, 22);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('tint: z ≥ 0, says 1', 186, 172);

  // The buttons. The chosen gate is filled.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  buttons.forEach(function (btn) {
    var on = btn.name === gate;
    ctx.fillStyle = on ? '#2c3142' : 'rgba(0, 0, 0, 0)';
    ctx.fillRect(btn.x, BY + 5, BW, BH - 10);
    ctx.strokeStyle = on ? TEXT : OFF;
    ctx.lineWidth = 1;
    ctx.strokeRect(btn.x + 0.5, BY + 5.5, BW - 1, BH - 11);
    ctx.fillStyle = on ? TEXT : DIM;
    ctx.fillText(btn.name, btn.x + BW / 2, BY + BH / 2 + 4);
  });

  // The sliders: a name and value, a track with a mark at 0, and a knob.
  SLIDERS.forEach(function (s) {
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = TEXT;
    ctx.fillText(s.key + ' = ' + get(s).toFixed(1), 14, s.y + 5);
    ctx.strokeStyle = OFF;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(TL, s.y); ctx.lineTo(TR, s.y);
    ctx.stroke();
    var zero = TL + (0 - s.min) / (s.max - s.min) * (TR - TL);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(zero, s.y - 9); ctx.lineTo(zero, s.y + 9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(knobX(s), s.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = TEXT;
    ctx.fill();
  });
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

var dragging = null, lastTouch = 0;
function press(e) {
  dragging = null; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var s = SLIDERS.find(function (s) { return Math.abs(pos.y - s.y) < 27 && pos.x > TL - 20; });
  if (s) {
    e.preventDefault();
    dragging = s;
    put(s, valueAt(s, pos.x));
    draw();
    return;
  }
  var btn = buttons.find(function (btn) {
    return pos.x >= btn.x && pos.x <= btn.x + BW && pos.y >= BY && pos.y <= BY + BH;
  });
  if (!btn) return; // a touch anywhere else still scrolls the page
  e.preventDefault();
  if (btn.name === 'reset') reset(); else gate = btn.name;
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  put(dragging, valueAt(dragging, getPos(e).x));
  draw();
}
function release() { dragging = null; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

draw();
```
