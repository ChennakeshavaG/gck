=== replace

```js canvas title="Does putting it back matter?" size=340x270 hide-code
// A group of N people, nine in ten of them right-handed. Three are picked.
// The slider sets N, from 10 to 300 in steps of 10, so 0.9 N is a whole
// number. The demo draws the chance that all three picks are right-handed:
//   with replacement:    0.9 x 0.9 x 0.9 = 0.729, whatever N is;
//   without replacement: R/N x (R-1)/(N-1) x (R-2)/(N-2), with R = 0.9 N.
// Both bars are on one scale from 0 to 1, so the gap between them is drawn
// to size, and its value is written beside them.
var STOPS = 30;                 // N = 10, 20, ..., 300
var k = 0;                      // start at N = 10, where the gap is largest
//
// Colours chosen for the dark canvas.
// "with" is grey and "without" blue, as in the figure above the demo.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', WITH = '#858990', WO = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var BX = 84, BW = 240;          // bars: 0 at BX, 1 at BX + BW
var TL = 40, TR = 300, TRACK = 230;   // slider track
//
function groupAt(i) {
  var n = 10 * (i + 1), r = 0.9 * n;
  var wo = (r / n) * ((r - 1) / (n - 1)) * ((r - 2) / (n - 2));
  return { n: n, r: r, wo: wo };
}
//
function bar(y, value, colour, name) {
  ctx.fillStyle = OFF;
  ctx.fillRect(BX, y, BW, 18);                  // the whole scale, 0 to 1
  ctx.fillStyle = colour;
  ctx.fillRect(BX, y, value * BW, 18);
  ctx.fillStyle = colour;
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(name, BX - 8, y + 14);
}
//
function draw() {
  var g = groupAt(k);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('group of ' + g.n + ', ' + g.r + ' right-handed', 12, 24);
  // With replacement: the same chance at every pick.
  bar(44, 0.729, WITH, 'with');
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('0.9 x 0.9 x 0.9 = 0.729', BX, 80);
  // Without replacement: each pick from a smaller group.
  bar(98, g.wo, WO, 'without');
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(g.r + '/' + g.n + ' x ' + (g.r - 1) + '/' + (g.n - 1) + ' x ' + (g.r - 2) + '/' + (g.n - 2), BX, 134);
  ctx.fillText('= ' + g.wo.toFixed(3), BX, 150);
  // The gap, in numbers.
  var gap = 0.729 - g.wo;
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('gap ' + (gap < 0.001 ? gap.toFixed(4) : gap.toFixed(3)), 12, 184);
  // The slider: its knob is drawn in the colour of the bar it changes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = WO;
  ctx.beginPath(); ctx.arc(TL + k / (STOPS - 1) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('10', TL - 8, TRACK + 28);
  ctx.textAlign = 'center';
  ctx.fillText('group size', (TL + TR) / 2, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('300', TR + 8, TRACK + 28);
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
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS - 1));
  k = Math.max(0, Math.min(STOPS - 1, i));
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
