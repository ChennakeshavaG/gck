=== sliders
```js canvas title="Softmax: move the logits" size=340x552 hide-code
// Three logits z1, z2, z3 set by sliders, and the softmax of them
// drawn as three bars. The bars always add to 1.
// The buttons change all three logits at once: adding the same
// number leaves the bars as they are; doubling makes the largest
// take more; halving makes the bars more even.
var Z_MIN = -6, Z_MAX = 6, STEP = 0.1;
var z = [2.0, 1.0, 0.1];
var note = '';
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c';
// Bars: the bottom of the bars and the height that means 1.
var BASE = 244, FULL = 170, BW = 60, CX = [70, 170, 270];
// Sliders: the track ends, and the height of each track. Each track
// takes touches in a band 56 units tall (BAND above and below it), so
// the band stays at least 44 px tall on a 320 px phone.
var TL = 24, TR = 316, TRACK = [330, 390, 450], BAND = 28;
// Buttons: one row at the bottom, each 78 by 56.
var BY = 486, BH = 56, BWID = 78, BX = [8, 90, 172, 254];
var LABELS = ['+1 all', '−1 all', '×2 all', '÷2 all'];
function round1(v) { return Math.round(v * 10) / 10; }
// Removes the tiny errors that adding 1 to a decimal leaves behind.
function clean(v) { return Math.round(v * 1e9) / 1e9; }
// A number with at least one decimal, up to three, and a real minus sign.
function fmt(v) {
  var r = Math.round(v * 1000) / 1000;
  if (r === 0) r = 0;
  var text = Math.abs(r).toFixed(3).replace(/0+$/, '');
  if (text.charAt(text.length - 1) === '.') text += '0';
  return (r < 0 ? '−' : '') + text;
}
// A small positive number with two significant digits, so it never shows as 0.
function small(v, fixed) {
  return v < 0.01 ? v.toPrecision(2) : v.toFixed(fixed);
}
// Softmax, computed safely: subtract the largest logit first.
function softmax(v) {
  var m = Math.max(v[0], v[1], v[2]);
  var e = v.map(function (x) { return Math.exp(x - m); });
  var s = e[0] + e[1] + e[2];
  return e.map(function (x) { return x / s; });
}
// e to the z, written short enough to fit under a bar.
function expText(v) {
  var e = Math.exp(v);
  if (e >= 100) return e.toFixed(0);
  if (e >= 10) return e.toFixed(1);
  return small(e, 2);
}
function toX(v) { return TL + (v - Z_MIN) / (Z_MAX - Z_MIN) * (TR - TL); }
function fromX(px) {
  var v = Z_MIN + (px - TL) / (TR - TL) * (Z_MAX - Z_MIN);
  v = round1(Math.round(v / STEP) * STEP);
  return Math.max(Z_MIN, Math.min(Z_MAX, v));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var p = softmax(z);
  var best = 0, k;
  for (k = 1; k < 3; k++) if (p[k] > p[best]) best = k;
  // The top lines: the total, and the class argmax picks.
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('ŷ1 + ŷ2 + ŷ3 = ' + (p[0] + p[1] + p[2]).toFixed(3), 16, 22);
  ctx.fillText('argmax: class ' + (best + 1), 16, 42);
  if (note) {
    ctx.fillStyle = DIM; ctx.textAlign = 'right';
    ctx.fillText(note, 324, 42);
  }
  // The baseline under the bars.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(16, BASE + 0.5); ctx.lineTo(324, BASE + 0.5); ctx.stroke();
  for (k = 0; k < 3; k++) {
    var bh = p[k] * FULL;
    // The chosen class is drawn solid, the others fainter.
    ctx.globalAlpha = k === best ? 1 : 0.45;
    ctx.fillStyle = LINE;
    ctx.fillRect(CX[k] - BW / 2, BASE - bh, BW, bh);
    ctx.globalAlpha = 1;
    ctx.font = '14px monospace'; ctx.textAlign = 'center';
    ctx.fillStyle = TEXT;
    ctx.fillText(small(p[k], 3), CX[k], BASE - bh - 8);
    ctx.fillText('class ' + (k + 1), CX[k], BASE + 20);
    ctx.font = '12px monospace'; ctx.fillStyle = DIM;
    ctx.fillText('e^z = ' + expText(z[k]), CX[k], BASE + 38);
  }
  // The three sliders.
  for (k = 0; k < 3; k++) {
    var y = TRACK[k];
    ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
    ctx.fillText('z' + (k + 1) + ' = ' + fmt(z[k]), 16, y - 14);
    ctx.strokeStyle = OFF; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
    ctx.fillStyle = LINE;
    ctx.beginPath(); ctx.arc(toX(z[k]), y, 9, 0, Math.PI * 2); ctx.fill();
  }
  // The four buttons.
  for (k = 0; k < 4; k++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = TEXT;
    ctx.fillText(LABELS[k], BX[k] + BWID / 2, BY + 33);
  }
}
// Apply a button to all three logits, unless one would leave the slider.
function apply(which) {
  var next = z.map(function (v) {
    if (which === 0) return v + 1;
    if (which === 1) return v - 1;
    if (which === 2) return v * 2;
    return v / 2;
  }).map(clean);
  var ok = next.every(function (v) { return v >= Z_MIN && v <= Z_MAX; });
  if (ok) { z = next; note = ''; }
  else note = 'past ±6, not applied';
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The track whose touch band holds the pointer, or -1.
function trackAt(pos) {
  for (var k = 0; k < 3; k++) if (Math.abs(pos.y - TRACK[k]) < BAND) return k;
  return -1;
}
function buttonAt(pos) {
  if (pos.y < BY || pos.y > BY + BH) return -1;
  for (var k = 0; k < 4; k++) if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) return k;
  return -1;
}
var dragging = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts with no drag, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = -1;
  var pos = getPos(e);
  var b = buttonAt(pos);
  if (b >= 0) {
    e.preventDefault();
    apply(b);
    draw();
    return;
  }
  var k = trackAt(pos);
  if (k >= 0) {
    e.preventDefault();
    dragging = k;
    note = '';
    z[k] = fromX(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  z[dragging] = fromX(getPos(e).x);
  draw();
}
function release() { dragging = -1; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```
