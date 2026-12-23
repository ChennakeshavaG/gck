=== selftrain
```js canvas title="Self-training, round by round" size=340x340 hide-code
// The points of the band figure above, in plot units: x runs from 0 to 320
// to the right, and y from 0 to 200 downwards.
var dots = [
  // the upper band
  [20, 24], [26, 66], [54, 28], [66, 50], [54, 74], [82, 24], [96, 62],
  [78, 80], [112, 42], [120, 68], [102, 90], [136, 54], [146, 78], [126, 100],
  [162, 66], [176, 84], [146, 112], [188, 76], [178, 108], [198, 96],
  // the lower band
  [22, 176], [40, 188], [58, 170], [74, 182], [110, 188], [128, 174], [146, 188],
  [184, 184], [202, 170], [220, 186], [238, 168], [256, 182], [274, 166], [294, 180],
  [270, 146], [290, 132], [268, 120], [296, 110], [300, 80], [278, 66], [302, 52],
  [284, 38]
];
var TRIANGLE = 1, SQUARE = 2;
// The seven labelled points: x, y and class.
var seeds = [
  [40, 48, TRIANGLE], [94, 40, TRIANGLE], [30, 92, TRIANGLE],
  [160, 176, SQUARE], [92, 174, SQUARE], [286, 56, SQUARE], [275, 189, SQUARE]
];
var newPoint = [162, 100];   // the new point, drawn as a hollow white dot labelled new

var X0 = 10, Y0 = 64;        // where the plot's top left corner sits on the canvas

// Colours for a dark canvas.
var BLUE = '#7895d8', ORANGE = '#f2a65a', GREY = '#8a8a99', TEXT = '#e6e6e6', OFF = '#4a4e5c';
var CANVAS = '#0a0a0f';   // the canvas background, from the site's styles

var labelled;   // every labelled point: x, y, class, the point it took its label from, and its dot
var done;       // done[i] is true once dot i has a label
var round, running, lastStep;

function setUp() {
  labelled = seeds.map(function (s) { return [s[0], s[1], s[2], -1, -1]; });
  done = dots.map(function () { return false; });
  round = 0;
  running = false;
  lastStep = 0;
}

function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

// One round of self-training. The classifier gives a dot the class of its
// nearest labelled point, and it is surest about the unlabelled dot that is
// closest to any labelled point. That one dot gets its label.
function step() {
  if (round === dots.length) return;
  var best = null;
  for (var i = 0; i < dots.length; i++) {
    if (done[i]) continue;
    for (var j = 0; j < labelled.length; j++) {
      var d = dist(dots[i], labelled[j]);
      if (!best || d < best.d) best = { i: i, j: j, d: d };
    }
  }
  done[best.i] = true;
  labelled.push([dots[best.i][0], dots[best.i][1], labelled[best.j][2], best.j, best.i]);
  round++;
}

// Undo the last round.
function back() {
  if (round === 0) return;
  var last = labelled.pop();
  done[last[4]] = false;
  round--;
}

// The index of the labelled point nearest to p, among the first n of them.
function nearest(p, n) {
  var best = 0;
  for (var j = 1; j < n; j++) {
    if (dist(p, labelled[j]) < dist(p, labelled[best])) best = j;
  }
  return best;
}

function colourOf(c) { return c === TRIANGLE ? BLUE : ORANGE; }
function nameOf(c) { return c === TRIANGLE ? 'triangle' : 'square'; }

function dot(p, r, colour) {
  ctx.beginPath();
  ctx.arc(X0 + p[0], Y0 + p[1], r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

// A labelled point from the start: a triangle or a square.
function seedShape(s) {
  var x = X0 + s[0], y = Y0 + s[1];
  ctx.fillStyle = colourOf(s[2]);
  ctx.beginPath();
  if (s[2] === TRIANGLE) {
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 7, y + 5);
    ctx.lineTo(x - 7, y + 5);
    ctx.closePath();
  } else {
    ctx.rect(x - 6, y - 6, 12, 12);
  }
  ctx.fill();
}

// One line of text at the top: a grey label, then a class name in its colour.
function answerLine(label, c, y) {
  ctx.fillStyle = GREY;
  ctx.fillText(label, X0, y);
  ctx.fillStyle = colourOf(c);
  ctx.fillText(nameOf(c), X0 + 200, y);
}

// The three buttons under the plot. Each one's hit area reaches 9 units
// above and below it, so a finger has about 44 pixels to aim at on a phone.
var BY = h - 44, BW = 96, BH = 32;
var buttons = [
  { label: 'back', x: 16,  act: function () { running = false; back(); } },
  { label: 'step', x: 122, act: function () { running = false; step(); } },
  { label: 'all',  x: 228, act: function () { runAll(); } }
];

function buttonOff(b) {
  if (b.label === 'back') return round === 0;
  return round === dots.length;
}

function draw() {
  var i, j;
  ctx.clearRect(0, 0, w, h);

  // The axes.
  ctx.strokeStyle = '#3a3a48';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X0, Y0);
  ctx.lineTo(X0, Y0 + 200);
  ctx.lineTo(X0 + 320, Y0 + 200);
  ctx.stroke();

  // Dots that have no label yet.
  for (i = 0; i < dots.length; i++) {
    if (!done[i]) dot(dots[i], 3, GREY);
  }

  // Dots labelled by self-training, each with a faint line to the point
  // it took its label from. Until the last round, the dot labelled last
  // is drawn larger.
  for (j = seeds.length; j < labelled.length; j++) {
    var a = labelled[j], b = labelled[a[3]];
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = colourOf(a[2]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X0 + a[0], Y0 + a[1]);
    ctx.lineTo(X0 + b[0], Y0 + b[1]);
    ctx.stroke();
    ctx.globalAlpha = 1;
    var newest = j === labelled.length - 1 && round < dots.length;
    dot(a, newest ? 6.5 : 4, colourOf(a[2]));
  }

  // The seven labelled points.
  for (j = 0; j < seeds.length; j++) seedShape(seeds[j]);

  // The new point: a hollow white dot labelled new, with a dashed line to
  // its nearest labelled point.
  var before = labelled[nearest(newPoint, seeds.length)][2];
  var nowIndex = nearest(newPoint, labelled.length);
  var now = labelled[nowIndex][2];
  var x = X0 + newPoint[0], y = Y0 + newPoint[1];
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = colourOf(now);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(X0 + labelled[nowIndex][0], Y0 + labelled[nowIndex][1]);
  ctx.stroke();
  ctx.setLineDash([]);
  // Clear the inside of the dot, so it is hollow whatever lies under it.
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.stroke();
  // The label, with a rim in the canvas colour so it reads over any dot.
  var lx = x > X0 + 290 ? x - 10 : x + 10;
  ctx.font = '12px monospace';
  ctx.textAlign = x > X0 + 290 ? 'right' : 'left';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 4;
  ctx.strokeStyle = CANVAS;
  ctx.strokeText('new', lx, y - 8);
  ctx.fillStyle = TEXT;
  ctx.fillText('new', lx, y - 8);

  // The text at the top and under the plot.
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('round ' + round + ' of ' + dots.length, X0, 18);
  ctx.font = '12px monospace';
  answerLine('new point, 7 labels alone:', before, 37);
  answerLine('new point, labels so far:', now, 54);
  ctx.textAlign = 'center';
  ctx.fillStyle = GREY;
  ctx.fillText('tap the plot to move the new point', w / 2, Y0 + 218);

  // The buttons.
  buttons.forEach(function (b) {
    var off = buttonOff(b);
    ctx.strokeStyle = off ? OFF : GREY;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x, BY, BW, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.fillText(b.label === 'all' && running ? 'stop' : b.label, b.x + BW / 2, BY + 21);
  });
}

// "all" runs the remaining rounds, one every 120 ms, and a second tap stops
// them. A reader who asked their device for less motion gets the end at once.
var lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function runAll() {
  if (running) { running = false; return; }
  if (lessMotion) {
    while (round < dots.length) step();
    return;
  }
  running = true;
  lastStep = 0;
  requestAnimationFrame(frame);
}

function frame(time) {
  if (!running) return;
  if (time - lastStep > 120) {
    step();
    lastStep = time;
  }
  if (round === dots.length) running = false;
  draw();
  if (running) requestAnimationFrame(frame);
}

// Move the new point to (x, y) in canvas units, kept inside the plot.
function moveNewPoint(x, y) {
  newPoint = [Math.max(0, Math.min(320, x - X0)), Math.max(0, Math.min(200, y - Y0))];
  draw();
}

// A tap or a click: on a button it presses the button, on the plot it moves
// the new point there. A click event does not stop a finger from scrolling.
addListener(canvas, 'click', function (e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (w / rect.width);
  var y = (e.clientY - rect.top) * (h / rect.height);
  for (var k = 0; k < buttons.length; k++) {
    var b = buttons[k];
    if (x >= b.x - 5 && x <= b.x + BW + 5 && y >= BY - 9 && y <= BY + BH + 9) {
      if (!buttonOff(b) || (b.label === 'all' && running)) b.act();
      draw();
      return;
    }
  }
  if (y > Y0 - 8 && y < Y0 + 208) moveNewPoint(x, y);
});

// Keyboard: move to the canvas with Tab, then the arrow keys move the new point.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  var move = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
  if (!move) return;
  e.preventDefault();
  moveNewPoint(X0 + newPoint[0] + move[0], Y0 + newPoint[1] + move[1]);
});

setUp();
draw();
```
