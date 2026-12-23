=== neck
```js canvas title="How narrow to make the bottleneck" size=340x320 hide-code
// A 1 x 1 reduction in front of a 5 x 5 convolution.
// The input is 28 x 28 x 192 and the 5 x 5 layer gives 32 maps of
// 28 x 28 (same padding). The slider sets c, the number of channels
// the 1 x 1 layer squeezes the input to. The bars count multiplications
// on one linear scale: one per weight, at each of the 28 x 28 positions.
var CMIN = 4, CMAX = 192, STEP = 4;
var c = 16;
var POS = 28 * 28;
var DIRECT = POS * 32 * 25 * 192;   // 5 x 5 x 192 weights per output value
var MAX = 160e6;                     // right end of the scale
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var BIG = '#f2a65a', ONE = '#7895d8', FIVE = '#b9c7ea';
//
// Layout, in canvas units.
var X0 = 16, X1 = 324;
var TL = 40, TR = 300, TRACK = 290;
//
function sx(v) { return X0 + v / MAX * (X1 - X0); }
function m(v) { return (v / 1e6).toFixed(1) + ' M'; }
//
function draw() {
  var one = POS * c * 192;          // 1 x 1: 192 weights per output value
  var five = POS * 32 * 25 * c;     // 5 x 5 on c channels
  var total = one + five;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('in 28x28x192, out 28x28x32', X0, 22);
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('squeeze to c = ' + c + ' channels', X0, 46);
  // Bar 1: the 5 x 5 convolution straight on 192 channels.
  ctx.font = '13px monospace';
  ctx.fillText('direct 5 x 5', X0, 80);
  ctx.fillStyle = OFF;
  ctx.fillRect(X0, 88, X1 - X0, 18);
  ctx.fillStyle = BIG;
  ctx.fillRect(X0, 88, sx(DIRECT) - X0, 18);
  ctx.fillStyle = TEXT;
  ctx.fillText(m(DIRECT), X0, 124);
  // Bar 2: the 1 x 1 part, then the 5 x 5 part, end to end.
  ctx.fillText('1 x 1 to ' + c + ', then 5 x 5', X0, 158);
  ctx.fillStyle = OFF;
  ctx.fillRect(X0, 166, X1 - X0, 18);
  ctx.fillStyle = ONE;
  ctx.fillRect(X0, 166, sx(one) - X0, 18);
  ctx.fillStyle = FIVE;
  ctx.fillRect(sx(one), 166, sx(total) - sx(one), 18);
  // A tick where the direct bar ends, for comparison.
  ctx.strokeStyle = BIG;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sx(DIRECT), 160); ctx.lineTo(sx(DIRECT), 190);
  ctx.stroke();
  // Key: a swatch of each shade, named, with its share of the work.
  ctx.fillStyle = ONE;
  ctx.fillRect(X0, 193, 12, 12);
  ctx.fillStyle = FIVE;
  ctx.fillRect(X0 + 156, 193, 12, 12);
  ctx.fillStyle = TEXT;
  ctx.fillText('1x1 ' + m(one), X0 + 18, 204);
  ctx.fillText('5x5 ' + m(five), X0 + 174, 204);
  ctx.fillText('together ' + m(total), X0, 226);
  // How the two compare.
  ctx.font = '15px monospace';
  var r = DIRECT / total;
  ctx.fillText(r >= 1 ? r.toFixed(1) + ' times fewer' : (1 / r).toFixed(2) + ' times more', X0, 256);
  // The slider: its knob has the colour of the 1 x 1 part it changes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = ONE;
  ctx.beginPath();
  ctx.arc(TL + (c - CMIN) / (CMAX - CMIN) * (TR - TL), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText(String(CMIN), TL, TRACK + 24);
  ctx.fillText('c', (TL + TR) / 2, TRACK + 24);
  ctx.fillText(String(CMAX), TR, TRACK + 24);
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
// The slider takes touches in a band 44 units tall around its track;
// tapping anywhere on the band moves the knob there.
function onSlider(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 22; }
function setFrom(pos) {
  var t = (pos.x - TL) / (TR - TL);
  t = Math.max(0, Math.min(1, t));
  c = CMIN + Math.round(t * (CMAX - CMIN) / STEP) * STEP;
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new press never inherits an old drag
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
addListener(canvas, 'touchcancel', release);
//
draw();
```
