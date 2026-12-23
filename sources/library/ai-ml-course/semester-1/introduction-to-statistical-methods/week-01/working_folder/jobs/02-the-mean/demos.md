=== mark
```js canvas title="Move one mark" size=340x240 hide-code
// Ten marks out of 100. Nine stay where they are; the tenth, drawn
// in blue, moves wherever the line is touched or dragged. The solid line
// is the mean of all ten, worked out again after every move.
var NINE = [58, 62, 64, 66, 67, 68, 69, 70, 70];
var START = 70;                 // where the tenth mark begins
var tenth = START;
var SUM9 = 594;                 // 58 + 62 + ... + 70, the nine fixed marks
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#7895d8';
//
// Layout, in canvas units.
var PL = 24, PR = 316, YB = 168;   // axis: marks 50 to 100
var LO = 50, HI = 100;
function X(m) { return PL + (m - LO) / (HI - LO) * (PR - PL); }
//
function one(v) { return (Math.round(v * 10) / 10).toFixed(1); }
//
function draw() {
  var mean = (SUM9 + tenth) / 10;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // What changed, in words.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('tenth mark: ' + tenth, 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('mean of the ten: ' + one(mean), 16, 44);
  ctx.fillStyle = DIM;
  var moved = tenth - START;
  ctx.fillText('mark moved ' + moved + ', mean moved ' + one(moved / 10), 16, 64);
  // The axis, with marks every 10.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, YB + 0.5); ctx.lineTo(PR + 6, YB + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var m = LO; m <= HI; m += 10) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), YB + 18);
  }
  ctx.fillText('marks', (PL + PR) / 2, YB + 34);
  // The mean: a solid line, as in the figures, with its value above it.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X(mean), YB); ctx.lineTo(X(mean), 100); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  ctx.fillText('mean ' + one(mean), X(mean), 94);
  // The dots: equal marks stack upwards. The tenth goes on top of its stack.
  var count = {};
  function dot(v, colour, r) {
    var k = count[v] || 0;
    count[v] = k + 1;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.arc(X(v), YB - 6 - k * 7, r, 0, Math.PI * 2); ctx.fill();
  }
  for (var i = 0; i < NINE.length; i++) dot(NINE[i], DIM, 2.8);
  dot(tenth, MOVE, 5);
  // How to use it.
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.font = '12px monospace';
  ctx.fillText('touch or drag along the line', w / 2, YB + 58);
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
// The band that takes touches: from above the dots to just below the axis,
// 100 units tall, so a finger has room. A touch elsewhere scrolls the page.
function onBand(pos) { return pos.y > YB - 72 && pos.y < YB + 28; }
function setFrom(pos) {
  var m = Math.round(LO + (pos.x - PL) / (PR - PL) * (HI - LO));
  tenth = Math.max(LO, Math.min(HI, m));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onBand(pos)) return;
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
