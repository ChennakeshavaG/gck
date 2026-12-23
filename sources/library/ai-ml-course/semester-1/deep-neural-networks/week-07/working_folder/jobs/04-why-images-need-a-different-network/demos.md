=== parameters
```js canvas title="Parameters of one layer, as the image grows" size=340x366 hide-code
// Parameters of one layer, as the image grows.
// Top bar: a fully connected layer of 1,000 neurons, every neuron joined
// to every input value. Bottom bar: a convolution layer of 64 filters,
// each 3 x 3 and as deep as the image has channels. Both on a log scale.
// The slider sets the side of a square image; the button turns colour
// (3 channels) on and off.
var SMIN = 28, SMAX = 1024;
var side = 224, colour = true;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var FC = '#f2a65a', CONV = '#7895d8';
//
// Layout, in canvas units.
var X0 = 16, X1 = 324;              // the log axis runs from 10^2 to 10^10
var LMIN = 2, LMAX = 10;
var TL = 40, TR = 300, TRACK = 292; // slider track
var BX = 100, BY = 322, BW = 140, BH = 36; // colour button
//
function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
function ax(v) { return X0 + (Math.log10(v) - LMIN) / (LMAX - LMIN) * (X1 - X0); }
//
function draw() {
  var c = colour ? 3 : 1;
  var inputs = side * side * c;
  var fc = inputs * 1000 + 1000;     // weights plus one bias per neuron
  var conv = (3 * 3 * c + 1) * 64;   // 9 weights per channel plus a bias, per filter
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('image ' + side + ' x ' + side + ' x ' + c, X0, 26);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(fmt(inputs) + ' input values', X0, 46);
  // The two bars, each with its name above and its count below.
  bar(80, 'fully connected, 1,000 neurons', fc, FC);
  bar(152, 'convolution, 64 filters 3 x 3', conv, CONV);
  // The axis: one tick per factor of 1,000.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X0, 216.5); ctx.lineTo(X1, 216.5);
  [1e3, 1e6, 1e9].forEach(function (v) { ctx.moveTo(ax(v) + 0.5, 216); ctx.lineTo(ax(v) + 0.5, 222); });
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('thousand', ax(1e3), 236);
  ctx.fillText('million', ax(1e6), 236);
  ctx.fillText('billion', ax(1e9), 236);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('ratio: ' + fmt(fc / conv) + ' to 1', X0, 262);
  // The slider: its knob has the colour of the bar it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = FC;
  ctx.beginPath();
  ctx.arc(TL + (side - SMIN) / (SMAX - SMIN) * (TR - TL), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText(String(SMIN), TL, TRACK + 24);
  ctx.fillText('side', (TL + TR) / 2, TRACK + 24);
  ctx.fillText(String(SMAX), TR, TRACK + 24);
  // The colour button.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(BX + 0.5, BY + 0.5, BW, BH);
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText(colour ? 'colour: on' : 'colour: off', BX + BW / 2, BY + 23);
}
//
function bar(y, name, value, col) {
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(name, X0, y);
  ctx.fillStyle = OFF;
  ctx.fillRect(X0, y + 8, X1 - X0, 18);
  ctx.fillStyle = col;
  ctx.fillRect(X0, y + 8, ax(value) - X0, 18);
  ctx.fillText(fmt(value), X0, y + 44);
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
// the button takes touches on its box, widened to 44 units tall.
function onSlider(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 22; }
function onButton(pos) {
  return pos.x > BX && pos.x < BX + BW && pos.y > BY - 4 && pos.y < BY + BH + 4;
}
function setFrom(pos) {
  var t = (pos.x - TL) / (TR - TL);
  t = Math.max(0, Math.min(1, t));
  side = Math.round(SMIN + t * (SMAX - SMIN));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onButton(pos)) {
    e.preventDefault();
    colour = !colour;
    draw();
    return;
  }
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
