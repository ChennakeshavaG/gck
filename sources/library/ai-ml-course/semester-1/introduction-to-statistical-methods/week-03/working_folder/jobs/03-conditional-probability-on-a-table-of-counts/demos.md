=== condition-table
```js canvas title="Condition the table" size=340x400 hide-code
// The loan table on a canvas. Tap an age group's row, or the "no" or
// "yes" heading, to make it the condition; tap it again, or the total
// row, to go back to everyone. Everything outside the condition greys
// out. Underneath, each cell that is left is shown twice: its count over
// the condition's total (a conditional probability) and its count over
// all 46687 people (the chance of both).
var AGES = ['young', 'middle-aged', 'senior citizens'];
var SHORT = ['young', 'middle', 'senior'];
var COLS = ['no', 'yes'];
var COUNT = [[10503, 3586], [27368, 4851], [259, 120]];   // [age][default]
var ALL = 46687;
// The condition: { kind: 'row' or 'col', i: index }, or null for everyone.
var cond = { kind: 'row', i: 1 };   // start on the middle-aged row
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ACC = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units. Rows are 44 tall, one finger wide.
var LX = 8, CX = [166, 234, 302];       // label left edge; centres of no, yes, total
var HEAD = 36, ROWH = 44;               // top of the heading row; row height
function rowTop(r) { return HEAD + ROWH * (r + 1); }   // r = 0, 1, 2 ages; 3 total
var TOTAL_H = 38;
var OUT = rowTop(3) + TOTAL_H + 26;     // first line of the readout
//
function rowTotal(r) { return COUNT[r][0] + COUNT[r][1]; }
function colTotal(c) { return COUNT[0][c] + COUNT[1][c] + COUNT[2][c]; }
function inCond(r, c) {
  if (!cond) return true;
  return cond.kind === 'row' ? cond.i === r : cond.i === c;
}
function condTotal() {
  if (!cond) return ALL;
  return cond.kind === 'row' ? rowTotal(cond.i) : colTotal(cond.i);
}
function condName() {
  if (!cond) return 'no condition: everyone';
  if (cond.kind === 'row') return 'given ' + AGES[cond.i];
  return cond.i === 0 ? 'given no default' : 'given defaulted';
}
function four(p) { return p.toFixed(4); }
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // What is chosen, and its total.
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = ACC;
  ctx.fillText(condName(), LX, 22);
  // The outline round the condition: a row, a column or the whole table.
  ctx.strokeStyle = ACC;
  ctx.lineWidth = 2;
  if (!cond) ctx.strokeRect(2, HEAD + 4, w - 4, rowTop(3) + TOTAL_H - HEAD - 4);
  else if (cond.kind === 'row') ctx.strokeRect(2, rowTop(cond.i) + 3, w - 4, ROWH - 6);
  else ctx.strokeRect(CX[cond.i] - 32, HEAD + 4, 64, rowTop(3) + TOTAL_H - HEAD - 4);
  // The headings no and yes are buttons: drawn with a frame.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  for (var c = 0; c < 2; c++) {
    var on = cond && cond.kind === 'col' && cond.i === c;
    ctx.strokeStyle = on ? ACC : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(CX[c] - 26, HEAD + 10, 52, ROWH - 18);
    ctx.fillStyle = on ? ACC : TEXT;
    ctx.fillText(COLS[c], CX[c], HEAD + 31);
  }
  ctx.fillStyle = DIM;
  ctx.fillText('total', CX[2], HEAD + 31);
  ctx.textAlign = 'left';
  ctx.fillText('default:', LX, HEAD + 31);
  // The three age rows, then the total row.
  for (var r = 0; r < 3; r++) {
    var y = rowTop(r) + 27;
    var rowOn = cond && cond.kind === 'row' && cond.i === r;
    ctx.textAlign = 'left';
    ctx.font = '13px monospace';
    ctx.fillStyle = rowOn ? ACC : TEXT;
    ctx.fillText(AGES[r], LX, y);
    ctx.textAlign = 'center';
    for (c = 0; c < 2; c++) {
      ctx.fillStyle = inCond(r, c) ? TEXT : OFF;
      ctx.fillText(String(COUNT[r][c]), CX[c], y);
    }
    ctx.fillStyle = rowOn || !cond ? TEXT : OFF;
    ctx.fillText(String(rowTotal(r)), CX[2], y);
  }
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(LX, rowTop(3) + 0.5); ctx.lineTo(w - 8, rowTop(3) + 0.5); ctx.stroke();
  var ty = rowTop(3) + 25;
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('total', LX, ty);
  ctx.textAlign = 'center';
  for (c = 0; c < 2; c++) {
    var colOn = cond && cond.kind === 'col' && cond.i === c;
    ctx.fillStyle = colOn || !cond ? TEXT : OFF;
    ctx.fillText(String(colTotal(c)), CX[c], ty);
  }
  ctx.fillStyle = cond ? OFF : TEXT;
  ctx.fillText(String(ALL), CX[2], ty);
  // The readout: each cell left, over the condition's total and over all.
  var tot = condTotal();
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('cell', LX, OUT);
  ctx.fillText('over ' + tot, 110, OUT);
  ctx.textAlign = 'right';
  ctx.fillText('over ' + ALL, w - 8, OUT);
  var line = 0;
  for (r = 0; r < 3; r++) {
    for (c = 0; c < 2; c++) {
      if (!inCond(r, c)) continue;
      var yy = OUT + 20 + line * 18;
      var name = !cond ? SHORT[r] + ', ' + COLS[c]
        : cond.kind === 'row' ? (c === 0 ? 'no default' : 'defaulted') : AGES[r].replace(' citizens', '');
      ctx.textAlign = 'left';
      ctx.fillStyle = TEXT;
      ctx.fillText(name, LX, yy);
      ctx.fillStyle = ACC;
      ctx.fillText(COUNT[r][c] + '/' + tot + ' = ' + four(COUNT[r][c] / tot), 110, yy);
      ctx.textAlign = 'right';
      ctx.fillStyle = DIM;
      ctx.fillText(four(COUNT[r][c] / ALL), w - 8, yy);
      line++;
    }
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
// What a point is on: a heading, an age row, the total row, or nothing.
function hit(pos) {
  if (pos.y >= HEAD && pos.y < rowTop(0)) {
    for (var c = 0; c < 2; c++) if (Math.abs(pos.x - CX[c]) <= 34) return { kind: 'col', i: c };
    return null;
  }
  for (var r = 0; r < 3; r++) {
    if (pos.y >= rowTop(r) && pos.y < rowTop(r) + ROWH) return { kind: 'row', i: r };
  }
  if (pos.y >= rowTop(3) && pos.y < rowTop(3) + TOTAL_H + 6) return { kind: 'all' };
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
  if (t.kind === 'all' || (cond && cond.kind === t.kind && cond.i === t.i)) cond = null;
  else cond = t;
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```
