=== build
```js canvas title="Build two events" size=340x372 hide-code
// One die. Tap a face to move it to the next of four places: in neither
// event, in A only, in B only, in both. The Venn picture places each face
// in its region, and the lines below list the complement of A, the union
// and the intersection, and say whether A and B are mutually exclusive.
//
// The place of each face 1 to 6: 0 neither, 1 A only, 2 B only, 3 both.
var place = [1, 3, 1, 2, 0, 2];   // A = {1, 2, 3}, B = {2, 4, 6}
//
// Colours chosen for the dark canvas: A blue, B orange.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ACOL = '#7895d8', BCOL = '#f2a65a';
//
// Layout, in canvas units.
var TILE = 48, GAP = 8, TX = 6, TY = 28;       // six tiles of 48 across 340
var CA = 135, CB = 205, CY = 172, R = 58;      // the two circles
var RX = 10, RY = 106, RW = 320, RH = 132;     // the frame for S
var LINE0 = 266, STEP = 18;                    // the lines of text
//
// Where the numbers of each region go: the middle of the region.
var MID = [44, 112, 228, 170];                 // neither, A only, B only, both
//
function inA(k) { return place[k] === 1 || place[k] === 3; }
function inB(k) { return place[k] === 2 || place[k] === 3; }
//
// The faces for which test(k) is true, written as a set.
function setText(test) {
  var out = [];
  for (var k = 0; k < 6; k++) if (test(k)) out.push(k + 1);
  return out.length ? '{' + out.join(', ') + '}' : '{ }, empty';
}
//
function draw() {
  var k;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('tap a face: neither, A, B, both', 6, 16);
  // The six faces, with the events each one is in written under it.
  for (k = 0; k < 6; k++) {
    var x = TX + k * (TILE + GAP);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, TY + 0.5, TILE - 1, TILE - 1);
    ctx.fillStyle = TEXT;
    ctx.font = '18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(k + 1), x + TILE / 2, TY + TILE / 2 + 6);
    ctx.font = '13px monospace';
    if (inA(k)) { ctx.fillStyle = ACOL; ctx.fillText('A', x + TILE / 2 - 9, TY + TILE + 16); }
    if (inB(k)) { ctx.fillStyle = BCOL; ctx.fillText('B', x + TILE / 2 + 9, TY + TILE + 16); }
    if (!inA(k) && !inB(k)) { ctx.fillStyle = DIM; ctx.fillText('none', x + TILE / 2, TY + TILE + 16); }
  }
  // The Venn picture: the frame is S, the circles are A and B.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(RX + 0.5, RY + 0.5, RW, RH);
  ctx.lineWidth = 2;
  ctx.strokeStyle = ACOL;
  ctx.beginPath(); ctx.arc(CA, CY, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = BCOL;
  ctx.beginPath(); ctx.arc(CB, CY, R, 0, Math.PI * 2); ctx.stroke();
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = ACOL; ctx.fillText('A', 78, 126);
  ctx.fillStyle = BCOL; ctx.fillText('B', 262, 126);
  ctx.fillStyle = DIM; ctx.textAlign = 'right'; ctx.fillText('S', RX + RW - 8, RY + RH - 8);
  // Each face's number in its region, two to a row.
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  for (var p = 0; p < 4; p++) {
    var here = [];
    for (k = 0; k < 6; k++) if (place[k] === p) here.push(k + 1);
    var rows = Math.ceil(here.length / 2);
    for (var i = 0; i < here.length; i++) {
      var row = Math.floor(i / 2);
      var alone = here.length % 2 === 1 && i === here.length - 1;
      var nx = MID[p] + (alone ? 0 : (i % 2 === 0 ? -9 : 9));
      var ny = CY + (row - (rows - 1) / 2) * 18 + 5;
      ctx.fillText(String(here[i]), nx, ny);
    }
  }
  // The lines of text.
  var lines = [
    ['A        = ', setText(inA), ACOL],
    ['B        = ', setText(inB), BCOL],
    ['not A    = ', setText(function (k) { return !inA(k); }), TEXT],
    ['A or B   = ', setText(function (k) { return inA(k) || inB(k); }), TEXT],
    ['A and B  = ', setText(function (k) { return inA(k) && inB(k); }), TEXT],
  ];
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  for (i = 0; i < lines.length; i++) {
    ctx.fillStyle = lines[i][2];
    ctx.fillText(lines[i][0] + lines[i][1], 16, LINE0 + i * STEP);
  }
  var both = 0;
  for (k = 0; k < 6; k++) if (inA(k) && inB(k)) both++;
  ctx.fillStyle = both === 0 ? ACOL : DIM;
  ctx.fillText('mutually exclusive: ' + (both === 0 ? 'yes' : 'no'), 16, LINE0 + 5 * STEP);
}
//
// A tap or click on a face (or on the letters under it) moves that face on.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (w / rect.width),
    y: (e.clientY - rect.top) * (h / rect.height),
  };
}
addListener(canvas, 'click', function (e) {
  var pos = getPos(e);
  if (pos.y < TY - 6 || pos.y > TY + TILE + 24) return;
  var k = Math.floor((pos.x - TX + GAP / 2) / (TILE + GAP));
  if (k < 0 || k > 5) return;
  place[k] = (place[k] + 1) % 4;
  draw();
});
//
draw();
```
