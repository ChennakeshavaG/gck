=== salaries-demo
```js canvas title="Mean and median of five salaries" size=340x270 hide-code
// Five monthly salaries in dollars. The fourth can be moved along the
// line by dragging or tapping; the mean and the median are worked out
// again after every move.
var fixed = [2000, 1000, 10000, 5000];
var START = 200000;   // where the fourth salary starts
var MAX = 250000;     // the right end of the line
var moving = START;

// Layout, in canvas units.
var L = 20, R = w - 20;
var LINE = 132;                    // the number line
var BAND_TOP = 96, BAND_BOTTOM = 176; // a touch here moves the salary

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MEAN = '#f2a65a', MEDIAN = '#7895d8';

// A salary to its place on the line, and a place back to a salary
// rounded to the nearest 1,000.
function toX(v) { return L + (R - L) * v / MAX; }
function toValue(px) {
  var v = Math.round((px - L) / (R - L) * MAX / 1000) * 1000;
  return Math.max(0, Math.min(MAX, v));
}

// 43600 written as "43,600".
function withCommas(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

var reset = { x: R - 84, y: h - 44, w: 84, h: 32 };

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function onReset(p) {
  return p.x >= reset.x && p.x <= reset.x + reset.w && p.y >= reset.y && p.y <= reset.y + reset.h;
}
function onBand(p) {
  return p.y >= BAND_TOP && p.y <= BAND_BOTTOM && p.x >= L - 12 && p.x <= R + 12;
}

var dragging = false;
var lastTouch = 0;

function down(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (onReset(p)) {
    e.preventDefault();
    moving = START;
    draw();
    return;
  }
  if (!onBand(p)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  moving = toValue(p.x);
  draw();
}

function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  moving = toValue(getPos(e).x);
  draw();
}

function up() { dragging = false; }

addListener(canvas, 'mousedown', down);
addListener(canvas, 'touchstart', down);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', up);
addListener(canvas, 'touchend', up);

function draw() {
  var all = fixed.concat([moving]);
  var sorted = all.slice().sort(function (a, b) { return a - b; });
  var sum = all.reduce(function (a, b) { return a + b; }, 0);
  var mean = sum / all.length;
  var median = sorted[2]; // the middle of five sorted values

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // The two numbers, at the top.
  ctx.font = '15px monospace';
  ctx.fillStyle = MEAN;
  ctx.fillText('Mean    ' + withCommas(mean), L, 26);
  ctx.fillStyle = MEDIAN;
  ctx.fillText('Median  ' + withCommas(median), L, 48);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('salary 4: ' + withCommas(moving), L, 70);

  // The number line, from 0 to 250,000.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, LINE);
  ctx.lineTo(R, LINE);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('0', L - 3, LINE + 52);
  ctx.textAlign = 'right';
  ctx.fillText(withCommas(MAX), R, LINE + 52);
  ctx.textAlign = 'left';

  // The four fixed salaries, staggered up and down so they do not hide
  // each other where they bunch together near 0.
  fixed.slice().sort(function (a, b) { return a - b; }).forEach(function (v, i) {
    ctx.beginPath();
    ctx.arc(toX(v), LINE - 8 - (i % 2) * 8, 3, 0, Math.PI * 2);
    ctx.fillStyle = TEXT;
    ctx.fill();
  });

  // The salary that moves: larger, with a ring round it.
  ctx.beginPath();
  ctx.arc(toX(moving), LINE - 12, 6, 0, Math.PI * 2);
  ctx.fillStyle = TEXT;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(toX(moving), LINE - 12, 10, 0, Math.PI * 2);
  ctx.strokeStyle = DIM;
  ctx.stroke();

  // The median as a ring on the line, the mean as a cross.
  var mx = toX(median);
  ctx.beginPath();
  ctx.arc(mx, LINE, 5, 0, Math.PI * 2);
  ctx.strokeStyle = MEDIAN;
  ctx.lineWidth = 2;
  ctx.stroke();
  var ax = toX(mean);
  ctx.strokeStyle = MEAN;
  ctx.beginPath();
  ctx.moveTo(ax - 5, LINE - 5);
  ctx.lineTo(ax + 5, LINE + 5);
  ctx.moveTo(ax - 5, LINE + 5);
  ctx.lineTo(ax + 5, LINE - 5);
  ctx.stroke();
  ctx.lineWidth = 1;

  // Labels under the marks. The median's sits lower, so the two do not
  // overlap when the marks are close.
  ctx.font = '12px monospace';
  ctx.fillStyle = MEAN;
  ctx.textAlign = ax > R - 30 ? 'right' : 'center';
  ctx.fillText('mean', ax, LINE + 20);
  ctx.fillStyle = MEDIAN;
  ctx.textAlign = mx < L + 30 ? 'left' : 'center';
  ctx.fillText('median', mx < L + 30 ? L : mx, LINE + 32);
  ctx.textAlign = 'left';

  // The five salaries sorted, the middle one in the median's colour.
  for (var i = 0; i < 5; i++) {
    ctx.fillStyle = i === 2 ? MEDIAN : DIM;
    ctx.textAlign = 'center';
    ctx.fillText(withCommas(sorted[i]), L + 30 + i * 60, 212);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('tap or drag on the line', L, h - 23);

  // The reset button.
  ctx.strokeStyle = DIM;
  ctx.strokeRect(reset.x, reset.y, reset.w, reset.h);
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('reset', reset.x + reset.w / 2, reset.y + 21);
  ctx.textAlign = 'left';
}

draw();
```
