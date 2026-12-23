=== sample-size
```js canvas title="How many points keep the shapes" size=340x250 hide-code
// The full data: 8,000 points. Half of them lie along six shapes (a U, an
// upside-down U, a tilted T, a tilted L, a C and a tilted upside-down T),
// and half are spread evenly over the frame. A sample of n points is n of
// these 8,000, picked at random.

// A small random number generator with a fixed starting value, so the
// full data is the same every time the demo runs.
function seeded(a) {
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The pattern is laid out in a frame 284 by 64 units, as in the figure.
var FW = 284, FH = 64, S = 11, JIT = 2.2;

function rot(pts, deg) {
  var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
  return pts.map(function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; });
}

// Each shape is a list of lines, each line a list of corners.
var shapes = [
  [[[-S, -S], [-S, S], [S, S], [S, -S]]],
  [[[-S, S], [-S, -S], [S, -S], [S, S]]],
  [rot([[-S, -S], [S, -S]], 25), rot([[0, -S], [0, S]], 25)],
  [rot([[-S * 0.6, -S], [-S * 0.6, S], [S, S]], -30)],
  [[[S, -S], [-S, -S], [-S, S], [S, S]]],
  [rot([[0, -S], [0, S]], -20), rot([[-S, S], [S, S]], -20)],
];

// Every straight piece of every shape, placed in the frame.
var segs = [], total = 0;
shapes.forEach(function (shape, i) {
  var cx = FW * (i + 0.5) / 6, cy = FH / 2;
  shape.forEach(function (line) {
    for (var k = 0; k + 1 < line.length; k++) {
      var a = line[k], b = line[k + 1];
      var len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      segs.push({ x1: cx + a[0], y1: cy + a[1], x2: cx + b[0], y2: cy + b[1], len: len });
      total += len;
    }
  });
});

var rand = seeded(1);
var full = [];
for (var n = 0; n < 8000; n++) {
  if (rand() < 0.5) {
    // A point on a shape: pick a spot along all the pieces, then nudge it.
    var u = rand() * total, seg = segs[0];
    for (var k = 0; k < segs.length; k++) {
      seg = segs[k];
      if (u <= seg.len) break;
      u -= seg.len;
    }
    var t = u / seg.len;
    full.push([
      seg.x1 + (seg.x2 - seg.x1) * t + (rand() * 2 - 1) * JIT,
      seg.y1 + (seg.y2 - seg.y1) * t + (rand() * 2 - 1) * JIT,
    ]);
  } else {
    full.push([rand() * FW, rand() * FH]); // a point anywhere
  }
}

// A sample of n is the first n points of a shuffled copy of the data.
// "new sample" shuffles again.
var order = full.map(function (p, i) { return i; });
var pick = seeded(42);
function shuffle() {
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(pick() * (i + 1));
    var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }
}
shuffle();

var sizes = [50, 100, 250, 500, 1000, 2000, 4000, 8000];
var step = 3; // start at 500

// Layout, in canvas units.
var SCALE = (w - 20) / FW;
var PX = 10, PY = 40, PH = FH * SCALE;
var TL = 34, TR = w - 34, TY = PY + PH + 46; // the slider's track
var BTN = { x: (w - 140) / 2, y: h - 52, w: 140, h: 40 };

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#4a4e5c', DOT = '#e6e6ee', MARK = '#f2a65a';

function stopX(i) { return TL + (TR - TL) * i / (sizes.length - 1); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}

function onSlider(pos) { return pos.y > TY - 26 && pos.y < TY + 30; }
function onButton(pos) { return pos.x >= BTN.x && pos.x <= BTN.x + BTN.w && pos.y >= BTN.y && pos.y <= BTN.y + BTN.h; }

// The nearest stop to a point on the track.
function setFrom(pos) {
  var best = 0;
  for (var i = 1; i < sizes.length; i++) {
    if (Math.abs(pos.x - stopX(i)) < Math.abs(pos.x - stopX(best))) best = i;
  }
  if (best !== step) { step = best; draw(); }
}

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onSlider(pos)) {
    e.preventDefault();
    dragging = true;
    setFrom(pos);
  } else if (onButton(pos)) {
    e.preventDefault();
    shuffle();
    draw();
  } // a touch anywhere else still scrolls the page
}
function move(e) {
  if (!dragging) return;
  e.preventDefault();
  setFrom(getPos(e));
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

function draw() {
  var n = sizes[step];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('Sample: ' + n + ' of 8000 points', PX, 24);

  // The frame and the sampled points.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.strokeRect(PX, PY, FW * SCALE, PH);
  ctx.fillStyle = DOT;
  var r = 0.7;
  for (var i = 0; i < n; i++) {
    var p = full[order[i]];
    ctx.fillRect(PX + p[0] * SCALE - r, PY + p[1] * SCALE - r, 2 * r, 2 * r);
  }

  // The slider: a track with a stop for each size.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(TL, TY);
  ctx.lineTo(TR, TY);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var s = 0; s < sizes.length; s++) {
    ctx.fillStyle = s === step ? MARK : DIM;
    ctx.beginPath();
    ctx.arc(stopX(s), TY, s === step ? 8 : 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(String(sizes[s]), stopX(s), TY + 24);
  }
  ctx.fillStyle = DIM;
  ctx.fillText('points in the sample', w / 2, TY - 16);

  // The button.
  ctx.strokeStyle = DIM;
  ctx.strokeRect(BTN.x, BTN.y, BTN.w, BTN.h);
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('new sample', w / 2, BTN.y + 25);
}

draw();
```
