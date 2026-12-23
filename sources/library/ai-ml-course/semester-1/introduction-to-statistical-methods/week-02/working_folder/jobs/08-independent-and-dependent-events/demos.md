=== ondie
```js canvas title="Independent or not, on one die" size=340x330 hide-code
// One die. Tap a face in row A or row B to put it in that event or take
// it out. The third row shows the faces in both. Underneath, the demo
// gives B's share of the whole die and B's share of the faces in A (when
// A has a face, equal shares mean independent), then the product test:
// P(A) P(B) against P(A and B), the chance of both, which decides.
// Each face has chance 1/6, so with a faces in A, b in B and c in both:
//   P(A) P(B) = (a/6)(b/6) = ab/36   and   P(A and B) = c/6 = 6c/36.
// Both are written over 36 only so that they can be compared.
// Start with A = {1, 2, 3, 4, 5} and B = {4, 5, 6}. Index 0 is unused.
var inA = [false, true, true, true, true, true, false];
var inB = [false, false, false, false, true, true, true];
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ACOL = '#7895d8', BCOL = '#f2a65a', BOTH = '#e6e6ee', OFF = '#4a4e5c', BG = '#1d1f27';
//
// Layout, in canvas units. Each face is a 44 by 44 cell, one finger wide.
var X0 = 44, STEP = 49, CELL = 44;
var ROWS = { A: 16, B: 76, both: 136 };   // top edge of each row of cells
function cellX(f) { return X0 + (f - 1) * STEP; }
//
function count(arr) { var n = 0; for (var f = 1; f <= 6; f++) if (arr[f]) n++; return n; }
function bothCount() { var n = 0; for (var f = 1; f <= 6; f++) if (inA[f] && inB[f]) n++; return n; }
function list(arr) {
  var s = [];
  for (var f = 1; f <= 6; f++) if (arr[f]) s.push(f);
  return '{' + s.join(', ') + '}';
}
// A fraction p/q in lowest terms: 3/6 becomes 1/2, 0/5 becomes 0, 4/4 becomes 1.
function gcd(p, q) { return q === 0 ? p : gcd(q, p % q); }
function frac(p, q) {
  if (p === 0) return '0';
  var g = gcd(p, q);
  return q / g === 1 ? String(p / g) : (p / g) + '/' + (q / g);
}
//
function drawRow(top, on, colour, label) {
  ctx.textAlign = 'left';
  ctx.font = label.length > 1 ? '12px monospace' : '15px monospace';
  ctx.fillStyle = colour;
  ctx.fillText(label, 8, top + 27);
  for (var f = 1; f <= 6; f++) {
    var x = cellX(f);
    if (on(f)) {
      ctx.fillStyle = colour;
      ctx.fillRect(x, top, CELL, CELL);
      ctx.fillStyle = BG;
    } else {
      ctx.strokeStyle = OFF;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 0.75, top + 0.75, CELL - 1.5, CELL - 1.5);
      ctx.fillStyle = DIM;
    }
    ctx.textAlign = 'center';
    ctx.font = '16px monospace';
    ctx.fillText(String(f), x + CELL / 2, top + 28);
  }
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  drawRow(ROWS.A, function (f) { return inA[f]; }, ACOL, 'A');
  drawRow(ROWS.B, function (f) { return inB[f]; }, BCOL, 'B');
  drawRow(ROWS.both, function (f) { return inA[f] && inB[f]; }, BOTH, 'both');
  //
  var a = count(inA), b = count(inB), c = bothCount();
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  // The two shares. With no face in A there is nothing to take a share
  // of, so the second line says so rather than divide by zero, and the
  // product test below decides alone.
  ctx.fillText('B\'s share of the die: ' + b + ' of 6 = ' + frac(b, 6), 8, 206);
  ctx.fillText(a === 0 ? 'A is empty: only the product decides'
    : 'B\'s share of A: ' + c + ' of A\'s ' + a + ' faces = ' + frac(c, a), 8, 226);
  // The product test, both sides over 36.
  ctx.fillText('product  ' + a + '/6 x ' + b + '/6 = ' + (a * b) + '/36', 8, 252);
  ctx.fillText('both     ' + list(inA.map(function (v, f) { return v && inB[f]; })) + ' = ' + c + '/6 = ' + (6 * c) + '/36', 8, 272);
  // The verdict, and a second line when A and B share no face.
  var indep = a * b === 6 * c;
  ctx.font = '15px monospace';
  ctx.fillStyle = indep ? ACOL : BCOL;
  ctx.fillText(indep ? 'product = both: independent' : 'product differs: dependent', 8, 300);
  if (c === 0) {
    ctx.font = '13px monospace';
    ctx.fillStyle = DIM;
    ctx.fillText('no face in both: mutually exclusive', 8, 320);
  }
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
// Which face of which row a point is on; the hit area is the whole column
// of a cell, 49 wide, and 56 tall around the row.
function hit(pos) {
  var f = Math.floor((pos.x - X0 + (STEP - CELL) / 2) / STEP) + 1;
  if (f < 1 || f > 6) return null;
  if (pos.y > ROWS.A - 6 && pos.y < ROWS.A + CELL + 6) return { row: inA, f: f };
  if (pos.y > ROWS.B - 6 && pos.y < ROWS.B + CELL + 6) return { row: inB, f: f };
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var t = hit(getPos(e));
  if (!t) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  t.row[t.f] = !t.row[t.f];
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```
