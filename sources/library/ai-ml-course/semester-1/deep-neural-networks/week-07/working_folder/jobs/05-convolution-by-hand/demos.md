=== slide
```js canvas title="Slide a kernel over an image" size=340x596 hide-code
// A kernel sliding over a small image. The image is drawn on top and
// the feature map under it, each map value under the middle of the
// window that made it. Step and Back move the window one position;
// "all" fills the whole map. Tap a pixel or a map cell to jump there,
// or drag the outlined window. The line at the bottom shows the
// multiply-and-add for the current position.
var IMAGES = [
  { name: '5 by 5, as worked above', n: 5, at: function (r, c) { return c < 3 ? 10 : 0; } },
  { name: '8 by 8, a diagonal edge', n: 8, at: function (r, c) { return c <= r ? 10 : 0; } }
];
var KERNELS = [
  { name: '1 by 3: 0 1 −1', k: [[0, 1, -1]] },
  { name: '3 by 3 vertical edge', k: [[1, 0, -1], [1, 0, -1], [1, 0, -1]] },
  { name: '3 by 3 horizontal edge', k: [[1, 1, 1], [0, 0, 0], [-1, -1, -1]] }
];
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c';
var BRIGHT = '#c9ccd6', DARK = '#1d1f27', POS = '#7895d8', NEG = '#f2a65a', WIN = '#f4d35e';
// Layout, in canvas units: image from y = 48, map from y = 272,
// the sum lines from y = 488, one row of buttons at the bottom.
var IMG_Y = 48, MAP_Y = 272, SUM_Y = 488;
var BY = 540, BH = 50, BW = 60, BX = [8, 74, 140, 206, 272];
var LABELS = ['image', 'kernel', 'back', 'step', 'all'];
var imgIndex = 0, kerIndex = 0, pos = 0;

// Everything that depends on the chosen image and kernel.
function setup() {
  var im = IMAGES[imgIndex], ker = KERNELS[kerIndex].k;
  var n = im.n, kh = ker.length, kw = ker[0].length;
  var c = n === 5 ? 36 : 24;              // cell size
  var x0 = Math.round((w - n * c) / 2);
  return {
    n: n, c: c, x0: x0, kh: kh, kw: kw, ker: ker, im: im,
    rows: n - kh + 1, cols: n - kw + 1,
    // a map cell sits under the middle of its window
    mx0: x0 + c * (kw - 1) / 2, my0: MAP_Y
  };
}
// The value of the map at window (r, c): multiply and add.
function value(s, r, c) {
  var sum = 0;
  for (var i = 0; i < s.kh; i++)
    for (var j = 0; j < s.kw; j++) sum += s.ker[i][j] * s.im.at(r + i, c + j);
  return sum;
}
function minus(v) { return v < 0 ? '−' + (-v) : String(v); }
// The multiply-and-add as text, one line per kernel row.
function sumLines(s, r, c) {
  var lines = [], first = true;
  for (var i = 0; i < s.kh; i++) {
    var line = '';
    for (var j = 0; j < s.kw; j++) {
      var wgt = s.ker[i][j], px = s.im.at(r + i, c + j);
      var term = Math.abs(wgt) + '×' + px;
      if (first) { line += (wgt < 0 ? '−' : '') + term; first = false; }
      else if (j === 0) line += (wgt < 0 ? '− ' : '+ ') + term;
      else line += (wgt < 0 ? ' − ' : ' + ') + term;
    }
    lines.push(line);
  }
  lines[lines.length - 1] += ' = ' + minus(value(s, r, c));
  return lines;
}
function draw() {
  var s = setup();
  var total = s.rows * s.cols;
  if (pos > total - 1) pos = total - 1;
  var pr = Math.floor(pos / s.cols), pc = pos % s.cols;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('image: ' + s.im.name, 8, 14);
  ctx.fillText('kernel: ' + KERNELS[kerIndex].name, 8, 32);
  // The image: bright pixels light, dark pixels dark, value in each.
  var r, c;
  for (r = 0; r < s.n; r++) {
    for (c = 0; c < s.n; c++) {
      var v = s.im.at(r, c), x = s.x0 + c * s.c, y = IMG_Y + r * s.c;
      ctx.fillStyle = v ? BRIGHT : DARK;
      ctx.fillRect(x, y, s.c, s.c);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, s.c - 1, s.c - 1);
      ctx.fillStyle = v ? DARK : DIM;
      ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(v), x + s.c / 2, y + s.c / 2 + 1);
    }
  }
  // The window at the current position.
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(s.x0 + pc * s.c + 1.5, IMG_Y + pr * s.c + 1.5, s.kw * s.c - 3, s.kh * s.c - 3);
  // The map: computed cells coloured by sign, the rest empty.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('feature map, ' + s.rows + ' by ' + s.cols + ': position ' + (pos + 1) + ' of ' + total, 8, MAP_Y - 14);
  for (r = 0; r < s.rows; r++) {
    for (c = 0; c < s.cols; c++) {
      var k = r * s.cols + c, mx = s.mx0 + c * s.c, my = s.my0 + r * s.c;
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(mx + 0.5, my + 0.5, s.c - 1, s.c - 1);
      if (k > pos) continue;
      var mv = value(s, r, c);
      if (mv !== 0) {
        ctx.globalAlpha = Math.max(0.3, Math.min(1, Math.abs(mv) / 30));
        ctx.fillStyle = mv > 0 ? POS : NEG;
        ctx.fillRect(mx + 1, my + 1, s.c - 2, s.c - 2);
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = TEXT; ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(minus(mv), mx + s.c / 2, my + s.c / 2 + 1);
    }
  }
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(s.mx0 + pc * s.c + 1.5, s.my0 + pr * s.c + 1.5, s.c - 3, s.c - 3);
  // The multiply-and-add for this position.
  var lines = sumLines(s, pr, pc);
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  for (var i = 0; i < lines.length; i++) ctx.fillText(lines[i], 8, SUM_Y + 18 * i);
  // The buttons.
  for (i = 0; i < 5; i++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[i] + 1, BY + 1, BW - 2, BH - 2);
    ctx.fillStyle = TEXT; ctx.textAlign = 'center';
    ctx.fillText(LABELS[i], BX[i] + BW / 2, BY + BH / 2 + 1);
  }
}
function act(b) {
  var s = setup(), total = s.rows * s.cols;
  if (b === 0) { imgIndex = (imgIndex + 1) % IMAGES.length; pos = 0; }
  if (b === 1) { kerIndex = (kerIndex + 1) % KERNELS.length; pos = 0; }
  if (b === 2) pos = Math.max(0, pos - 1);
  if (b === 3) pos = Math.min(total - 1, pos + 1);
  if (b === 4) pos = total - 1;
  draw();
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(p) {
  if (p.y < BY || p.y > BY + BH) return -1;
  for (var i = 0; i < 5; i++) if (p.x >= BX[i] && p.x <= BX[i] + BW) return i;
  return -1;
}
// The window position for a point on the image (window centred on the
// point, kept inside) or on the map (that cell), or -1.
function posAt(p) {
  var s = setup(), r, c;
  if (p.x >= s.x0 && p.x < s.x0 + s.n * s.c && p.y >= IMG_Y && p.y < IMG_Y + s.n * s.c) {
    r = Math.floor((p.y - IMG_Y) / s.c) - Math.floor(s.kh / 2);
    c = Math.floor((p.x - s.x0) / s.c) - Math.floor(s.kw / 2);
  } else if (p.x >= s.mx0 && p.x < s.mx0 + s.cols * s.c && p.y >= s.my0 && p.y < s.my0 + s.rows * s.c) {
    r = Math.floor((p.y - s.my0) / s.c);
    c = Math.floor((p.x - s.mx0) / s.c);
  } else return -1;
  r = Math.max(0, Math.min(s.rows - 1, r));
  c = Math.max(0, Math.min(s.cols - 1, c));
  return r * s.cols + c;
}
// True when the point is inside the current window on the image.
function onWindow(p) {
  var s = setup(), pr = Math.floor(pos / s.cols), pc = pos % s.cols;
  var x = s.x0 + pc * s.c, y = IMG_Y + pr * s.c;
  return p.x >= x && p.x <= x + s.kw * s.c && p.y >= y && p.y <= y + s.kh * s.c;
}
var dragging = false, tapStart = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts clean, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = false; tapStart = null;
  var p = getPos(e);
  var b = buttonAt(p);
  if (b >= 0) { e.preventDefault(); act(b); return; }
  if (onWindow(p)) { e.preventDefault(); dragging = true; return; }
  if (posAt(p) < 0) return;
  if (e.touches) { tapStart = p; return; }   // a touch may still be a scroll
  pos = posAt(p); dragging = true; draw();   // a mouse jumps at once
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var q = posAt(getPos(e));
  if (q >= 0 && q !== pos) { pos = q; draw(); }
}
function release(e) {
  if (tapStart && e.changedTouches) {
    var p = getPos(e);
    // A short touch that did not move is a tap: jump there.
    if (Math.abs(p.x - tapStart.x) < 12 && Math.abs(p.y - tapStart.y) < 12) {
      var q = posAt(p);
      if (q >= 0) { pos = q; draw(); }
    }
  }
  dragging = false; tapStart = null;
}
function cancel() { dragging = false; tapStart = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', cancel);
draw();
```
