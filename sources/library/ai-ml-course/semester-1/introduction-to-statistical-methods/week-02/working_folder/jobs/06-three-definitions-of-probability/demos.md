=== toss
```js canvas title="Toss a fair coin" size=340x320 hide-code
// A fair coin, tossed again and again. The line is the fraction of heads
// after each toss. The run starts with 5 heads in a row, which a fair coin
// does once in 32 runs, and each tap tosses as many again as there are
// so far, so the count doubles: 5, 10, 20, ... up to 10,240.
// The tosses axis steps by ten, so every doubling adds the same width.
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8';
//
// Layout, in canvas units.
var PL = 44, PR = 320, YT = 70, YB = 220;   // plot area
var MAX = 10240;                            // 5 doubled 11 times
var BX = 20, BY = 266, BW = 300, BH = 44;   // the one button
function X(n) { return PL + Math.log(n) / Math.log(MAX) * (PR - PL); }
function Y(f) { return YB - f * (YB - YT); }
//
// The tosses so far: 1 for heads, 0 for tails, and the running fraction.
var heads, frac;
function start() {
  heads = 0; frac = [];
  for (var i = 0; i < 5; i++) add(1);
}
function add(coin) {
  heads += coin;
  frac.push(heads / (frac.length + 1));
}
function tossMore() {
  if (frac.length >= MAX) { start(); return; }
  var more = frac.length;
  for (var i = 0; i < more; i++) add(Math.random() < 0.5 ? 1 : 0);
}
//
function draw() {
  var n = frac.length, f = frac[n - 1], i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The counts so far.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = CURVE;
  ctx.fillText('fraction of heads ' + f.toFixed(3), 16, 24);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(heads + ' heads in ' + n + ' tosses', 16, 46);
  // Axes.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PL, YT - 4); ctx.lineTo(PL, YB + 0.5); ctx.lineTo(PR + 4, YB + 0.5);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [1, 10, 100, 1000, 10000].forEach(function (m) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(m === 10000 ? '10k' : String(m), X(m), YB + 17);
  });
  ctx.fillText('tosses', (PL + PR) / 2, YB + 33);
  ctx.textAlign = 'right';
  [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(function (t) {
    ctx.fillText(t[1], PL - 6, Y(t[0]) + 4);
  });
  // The true probability, dashed, and two grey lines 0.05 either side of it.
  ctx.setLineDash([5, 3]);
  ctx.strokeStyle = TEXT;
  ctx.beginPath(); ctx.moveTo(PL, Y(0.5)); ctx.lineTo(PR, Y(0.5)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  [0.45, 0.55].forEach(function (b) {
    ctx.beginPath(); ctx.moveTo(PL, Y(b)); ctx.lineTo(PR, Y(b)); ctx.stroke();
  });
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'right';
  ctx.fillText('true 0.5', PR, Y(0.55) - 5);
  // The running fraction.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i < n; i++) {
    var px = X(i + 1), py = Y(frac[i]);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.fillStyle = CURVE;
  ctx.beginPath(); ctx.arc(X(n), Y(f), 4, 0, Math.PI * 2); ctx.fill();
  // The button, in the colour of the line it extends.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(BX + 0.5, BY + 0.5, BW, BH);
  ctx.fillStyle = CURVE;
  ctx.font = '15px monospace';
  ctx.textAlign = 'center';
  var label = n >= MAX ? 'start a new run' : 'toss ' + n + ' more';
  ctx.fillText(label, BX + BW / 2, BY + BH / 2 + 5);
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
function onButton(pos) {
  return pos.x > BX && pos.x < BX + BW && pos.y > BY - 4 && pos.y < BY + BH + 4;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  if (!onButton(getPos(e))) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  tossMore();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
start();
draw();
```
