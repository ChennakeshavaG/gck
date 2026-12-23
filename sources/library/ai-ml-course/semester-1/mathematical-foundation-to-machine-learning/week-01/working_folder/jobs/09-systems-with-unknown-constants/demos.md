=== pair
```js canvas title="Choose λ and µ" size=340x450 hide-code
// The system x + y + z = 3, 2x + λy + 3z = µ, 3x + 4y + 5z = 9, reduced
// to echelon form. The sliders set λ and µ. The demo writes the last row
// of the reduced augmented matrix, the two ranks and the case, and marks
// the pair (λ, µ) on a map of every pair from λ = 0 to 5 and µ = 2 to 10.
var L_MIN = 0, L_MAX = 5, L_STEP = 0.25;
var M_MIN = 2, M_MAX = 10, M_STEP = 1;
var START_L = 3, START_M = 7;
var lam = START_L, mu = START_M;

// Colours for the dark canvas: text white, the chosen pair orange,
// the line of no solution grey and dashed, the many point a white ring.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';

// The map: λ across from 0 to 5, µ up from 2 to 10.
var ML = 40, MR = 320, MT = 150, MB = 290;
function X(l) { return ML + (l - L_MIN) / (L_MAX - L_MIN) * (MR - ML); }
function Y(m) { return MB - (m - M_MIN) / (M_MAX - M_MIN) * (MB - MT); }

// The sliders.
var TL = 60, TR = 316;
var LT = 350, MUT = 418;           // track heights for λ and µ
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

// The last row of the reduced matrix is (0, 0, 5 - 2λ | µ - 6).
// The case follows from the ranks of A and of [A | b].
function caseOf(l, m) {
  var c = 5 - 2 * l, r = m - 6;
  var rankA = c !== 0 ? 3 : 2;
  var rankAb = (c !== 0 || r !== 0) ? 3 : 2;
  if (rankA !== rankAb) return { name: 'none', rankA: rankA, rankAb: rankAb };
  if (rankA === 3) return { name: 'one', rankA: 3, rankAb: 3 };
  return { name: 'many', rankA: 2, rankAb: 2 };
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
  ctx.textAlign = 'left';
  var c = 5 - 2 * lam, r = mu - 6, k = caseOf(lam, mu);

  // The last row, and the equation it stands for.
  ctx.font = '14px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('last row:', 16, 22);
  ctx.fillStyle = TEXT;
  ctx.fillText('0   0   ' + fmt(c) + '  |  ' + fmt(r), 110, 22);
  ctx.fillStyle = DIM;
  ctx.fillText('means ' + fmt(c) + '·z = ' + fmt(r), 16, 46);
  ctx.fillText('ranks: A ' + k.rankA + ', [A | b] ' + k.rankAb, 16, 70);
  ctx.fillStyle = TEXT;
  if (k.name === 'one') {
    var z = r / c, y = -2 * z, x = 3 - y - z;
    ctx.fillText('one: (' + fmt(x) + ', ' + fmt(y) + ', ' + fmt(z) + ')', 16, 96);
  } else if (k.name === 'none') {
    ctx.fillText('none: 0 = ' + fmt(r) + ' is false', 16, 96);
  } else {
    ctx.fillText('many: 0 = 0, a whole line', 16, 96);
  }

  // The map: every pair gives one solution, except the dashed line
  // λ = 5/2 (none) and the ringed point (5/2, 6) (many).
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('every pair (λ, µ):', 16, 130);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(ML + 0.5, MT + 0.5, MR - ML - 1, MB - MT - 1);
  ctx.fillText('dot blue: one solution', ML + 6, MT + 16);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(X(2.5), MT); ctx.lineTo(X(2.5), MB); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = TEXT;
  ctx.beginPath(); ctx.arc(X(2.5), Y(6), 6, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('0', X(0), MB + 14);
  ctx.fillText('5/2', X(2.5), MB + 14);
  ctx.fillText('5', X(5), MB + 14);
  ctx.textAlign = 'right';
  ctx.fillText('2', ML - 6, MB);
  ctx.fillText('6', ML - 6, Y(6) + 4);
  ctx.fillText('10', ML - 6, MT + 10);
  // The chosen pair: a filled dot, blue where there is one solution.
  ctx.fillStyle = k.name === 'one' ? ONE : MOVE;
  ctx.beginPath(); ctx.arc(X(lam), Y(mu), 5, 0, Math.PI * 2); ctx.fill();

  slider('λ', lam, LT, L_MIN, L_MAX);
  slider('µ', mu, MUT, M_MIN, M_MAX);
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
  if (Math.abs(pos.y - LT) < 26) return 'l';
  if (Math.abs(pos.y - MUT) < 26) return 'm';
  return null;
}
function setFrom(which, pos) {
  if (which === 'l') lam = fromX(pos.x, L_MIN, L_MAX, L_STEP);
  else mu = fromX(pos.x, M_MIN, M_MAX, M_STEP);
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
  // A touch anywhere else still scrolls the page.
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
