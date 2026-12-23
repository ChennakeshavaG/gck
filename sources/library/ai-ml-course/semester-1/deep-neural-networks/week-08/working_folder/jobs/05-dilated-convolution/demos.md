=== rate-buttons
```js canvas title="A 3 by 3 kernel at rates 1 to 4" size=340x480 hide-code
// A 3 by 3 kernel at dilation rates 1 to 4 on a 9 by 9 grid. The kernel
// sits at the centre of the grid. Its nine taps (the pixels under its
// weights) are filled; the outline is its span, k_eff by k_eff. The lines
// under the grid work out k_eff, the weights, how many pixels of the span
// are used, and the size of the map on a 9 by 9 input. Tap a rate button.
var N = 9, K = 3;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c', CELL = '#1d1f27';
var TAP = '#7895d8', SPAN = '#f4d35e';
// Layout, in canvas units.
var C = 30, GX = Math.round((w - N * C) / 2), GY = 34;
var LY = GY + N * C + 24;            // first line of working
var BY = h - 62, BH = 54, BW = 74, BX = [8, 92, 176, 260];
var rate = 2;
function draw() {
  var keff = K + (K - 1) * (rate - 1);
  var mid = (N - 1) / 2, half = (keff - 1) / 2;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('3 by 3 kernel, rate ' + rate, 8, 16);
  // The grid, with the taps filled: rows and columns mid - rate, mid, mid + rate.
  for (var r = 0; r < N; r++) {
    for (var c = 0; c < N; c++) {
      var dr = r - mid, dc = c - mid;
      var tap = Math.abs(dr) <= rate && Math.abs(dc) <= rate && dr % rate === 0 && dc % rate === 0;
      var x = GX + c * C, y = GY + r * C;
      ctx.fillStyle = tap ? TAP : CELL;
      ctx.fillRect(x, y, C, C);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, C - 1, C - 1);
    }
  }
  // The span of the kernel.
  ctx.strokeStyle = SPAN; ctx.lineWidth = 3;
  ctx.strokeRect(GX + (mid - half) * C + 1.5, GY + (mid - half) * C + 1.5, keff * C - 3, keff * C - 3);
  // The working.
  var lines = [
    'k_eff = 3 + 2 × (' + rate + ' − 1) = ' + keff,
    'weights: 9, at every rate',
    'pixels used in the span: 9 of ' + keff * keff,
    'no padding: map ' + (N - keff + 1) + ' by ' + (N - keff + 1),
    'padding ' + rate + ': map ' + N + ' by ' + N + ', full size'
  ];
  ctx.font = '13px monospace'; ctx.textAlign = 'left';
  for (var i = 0; i < lines.length; i++) {
    ctx.fillStyle = i === 0 ? TEXT : DIM;
    ctx.fillText(lines[i], 8, LY + 20 * i);
  }
  // The rate buttons; the chosen one is outlined in the tap colour.
  for (i = 0; i < 4; i++) {
    var on = rate === i + 1;
    ctx.strokeStyle = on ? TAP : DIM; ctx.lineWidth = on ? 3 : 1.5;
    ctx.strokeRect(BX[i] + 1.5, BY + 1.5, BW - 3, BH - 3);
    ctx.fillStyle = on ? TAP : TEXT; ctx.font = '14px monospace'; ctx.textAlign = 'center';
    ctx.fillText('rate ' + (i + 1), BX[i] + BW / 2, BY + BH / 2 + 1);
  }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (p.y < BY || p.y > BY + BH) return;   // a touch elsewhere still scrolls
  for (var i = 0; i < 4; i++) {
    if (p.x >= BX[i] && p.x <= BX[i] + BW) {
      e.preventDefault();
      rate = i + 1;
      draw();
      return;
    }
  }
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
draw();
```
