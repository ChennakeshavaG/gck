=== filter
```js canvas title="Prior and likelihoods on 1,000 emails" size=340x420 hide-code
// 1,000 emails, one small square each. The three sliders set the prior
// P(spam), the likelihood P(offer | spam) and the likelihood
// P(offer | not spam). Bright squares contain the word "offer", dim ones
// do not. Spam is blue and fills the grid from the left, column by
// column; not spam is orange. The posterior P(spam | offer) is the share
// of the bright squares that are blue.
var vals = [0.30, 0.80, 0.10];     // start at the filter's numbers
var NAMES = ['P(spam)', 'P(offer | spam)', 'P(offer | not spam)'];
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var SPAM = '#7895d8', SPAM_DIM = '#33405f', HAM = '#f2a65a', HAM_DIM = '#54483c';
var KNOB = [SPAM, SPAM, HAM];      // each slider in the colour of what it changes
//
// Layout, in canvas units. The grid is 40 columns by 25 rows of 8-unit cells.
var COLS = 40, ROWS = 25, CELL = 8, SQ = 6.5, GX = 10, GY = 56;
var TRACKS = [306, 354, 402], TL = 24, TR = 316;
//
// Probabilities run from 0.01 to 0.99 in steps of 0.01.
function knobX(v) { return TL + (v - 0.01) / 0.98 * (TR - TL); }
function valueAt(x) {
  var v = Math.round(((x - TL) / (TR - TL)) * 98 + 1) / 100;
  return Math.max(0.01, Math.min(0.99, v));
}
//
function draw() {
  var p = vals[0], l1 = vals[1], l2 = vals[2];
  // Whole emails for the picture.
  var spam = Math.round(1000 * p);
  var spamOffer = Math.round(spam * l1);
  var hamOffer = Math.round((1000 - spam) * l2);
  // The posterior itself, from the probabilities, not the rounded counts.
  var post = p * l1 / (p * l1 + (1 - p) * l2);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  // The posterior is never exactly 0 or 1 here, so the ends are not
  // printed as 0.000 or 1.000, which would read as certainty.
  var shown = post > 0.9995 ? '> 0.999' : post < 0.0005 ? '< 0.001' : '= ' + post.toFixed(3);
  ctx.fillText('P(spam | offer) ' + shown, 10, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('offer: ' + spamOffer + ' spam of ' + (spamOffer + hamOffer) + ' emails', 10, 42);
  // The grid: spam with offer, spam without, not spam with, not spam without.
  for (var k = 0; k < 1000; k++) {
    var c = Math.floor(k / ROWS), r = k % ROWS;
    if (k < spamOffer) ctx.fillStyle = SPAM;
    else if (k < spam) ctx.fillStyle = SPAM_DIM;
    else if (k < spam + hamOffer) ctx.fillStyle = HAM;
    else ctx.fillStyle = HAM_DIM;
    ctx.fillRect(GX + c * CELL, GY + r * CELL, SQ, SQ);
  }
  ctx.font = '12px monospace';
  ctx.fillStyle = SPAM;
  ctx.fillText('spam from the left', 10, GY + ROWS * CELL + 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = HAM;
  ctx.fillText('not spam', 330, GY + ROWS * CELL + 14);
  // The three sliders, each with its name and value above the track.
  for (var i = 0; i < 3; i++) {
    var y = TRACKS[i];
    ctx.textAlign = 'left';
    ctx.font = '13px monospace';
    ctx.fillStyle = KNOB[i];
    ctx.fillText(NAMES[i] + ' = ' + vals[i].toFixed(2), TL - 14, y - 14);
    ctx.strokeStyle = OFF;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
    ctx.fillStyle = KNOB[i];
    ctx.beginPath(); ctx.arc(knobX(vals[i]), y, 9, 0, Math.PI * 2); ctx.fill();
  }
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var pt = e.touches ? e.touches[0] : e;
  return {
    x: (pt.clientX - rect.left) * (w / rect.width),
    y: (pt.clientY - rect.top) * (h / rect.height),
  };
}
// Each slider takes touches in a band 48 units tall around its track.
function sliderAt(pos) {
  for (var i = 0; i < 3; i++) if (Math.abs(pos.y - TRACKS[i]) < 24) return i;
  return -1;
}
//
var active = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  active = sliderAt(pos);
  if (active < 0) return;    // a touch elsewhere still scrolls the page
  e.preventDefault();
  vals[active] = valueAt(pos.x);
  draw();
}
function move(e) {
  if (active < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  vals[active] = valueAt(getPos(e).x);
  draw();
}
function release() { active = -1; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
// On the window, so a mouse drag past the canvas edge still moves the knob.
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
//
draw();
```
