=== orsteps
```js canvas title="OR, learned one row at a time" size=340x480 hide-code
// The OR gate learned by the perceptron rule, one row at a time.
// The run is computed here from the rule itself: learning rate 1, weights
// and bias start at 0, rows in table order, stop after a pass with no change.
var rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
var targets = [0, 1, 1, 1];          // OR

function step(z) { return z >= 0 ? 1 : 0; }

// Every state of the run: the start, then one state after each row visited.
var states = [{ w: [0, 0], b: 0, epoch: 0 }];
(function run() {
  var w = [0, 0], b = 0;
  for (var epoch = 1; epoch <= 20; epoch++) {
    var changes = 0;
    for (var r = 0; r < 4; r++) {
      var x = rows[r];
      var z = w[0] * x[0] + w[1] * x[1] + b;
      var yHat = step(z);
      var d = targets[r] - yHat;      // +1, -1 or 0
      if (d !== 0) {
        w = [w[0] + d * x[0], w[1] + d * x[1]];
        b = b + d;
        changes++;
      }
      states.push({ w: w, b: b, epoch: epoch, row: r, z: z, yHat: yHat, d: d, last: r === 3 && changes === 0 });
    }
    if (changes === 0) break;
  }
})();

var k = 0;                            // which state is shown
var BLUE = '#7895d8', ORANGE = '#f2a65a', GREY = '#8a8a99', TEXT = '#e6e6e6', OFF = '#4a4e5c', BAD = '#ff4d6d';
canvas.style.touchAction = 'manipulation'; // no double-tap zoom on quick taps

// The plot: the unit square with a margin, inputs from -0.35 to 1.35.
var S = 140, PAD = 0.35 * S, BOX = S + 2 * PAD;
var X0 = (w - BOX) / 2, Y0 = 160;
function px(v) { return X0 + PAD + v * S; }
function py(v) { return Y0 + PAD + (1 - v) * S; }
var LO = -0.35, HI = 1.35;

function fmt(v) { return v < 0 ? '−' + (-v) : String(v); }
function pair(a) { return '(' + fmt(a[0]) + ', ' + fmt(a[1]) + ')'; }

// Shade the part of the square where z >= 0, by clipping the square.
function shade(wt, b) {
  var sq = [[LO, LO], [HI, LO], [HI, HI], [LO, HI]], out = [];
  function f(p) { return wt[0] * p[0] + wt[1] * p[1] + b; }
  for (var i = 0; i < 4; i++) {
    var P = sq[i], Q = sq[(i + 1) % 4], fp = f(P), fq = f(Q);
    if (fp >= 0) out.push(P);
    if ((fp >= 0) !== (fq >= 0)) {
      var t = fp / (fp - fq);
      out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
    }
  }
  if (out.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(px(out[0][0]), py(out[0][1]));
  for (var j = 1; j < out.length; j++) ctx.lineTo(px(out[j][0]), py(out[j][1]));
  ctx.closePath();
  ctx.fillStyle = 'rgba(120, 149, 216, 0.18)';
  ctx.fill();
}

// The line z = 0, cut to the square.
function boundary(wt, b) {
  if (wt[0] === 0 && wt[1] === 0) return;
  var pts = [];
  if (wt[1] !== 0) [LO, HI].forEach(function (x) {
    var y = -(wt[0] * x + b) / wt[1];
    if (y >= LO - 1e-9 && y <= HI + 1e-9) pts.push([x, y]);
  });
  if (wt[0] !== 0) [LO, HI].forEach(function (y) {
    var x = -(wt[1] * y + b) / wt[0];
    if (x >= LO - 1e-9 && x <= HI + 1e-9) pts.push([x, y]);
  });
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(px(pts[0][0]), py(pts[0][1]));
  ctx.lineTo(px(pts[pts.length - 1][0]), py(pts[pts.length - 1][1]));
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.stroke();
}

// A row: a blue triangle if its output should be 1, an orange square if 0.
// A row the current weights get right is filled; a row they get wrong is
// the same shape drawn as a red outline with no fill.
function corner(r, ok) {
  var x = px(rows[r][0]), y = py(rows[r][1]);
  ctx.beginPath();
  if (targets[r] === 1) { ctx.moveTo(x, y - 9); ctx.lineTo(x + 8, y + 6); ctx.lineTo(x - 8, y + 6); ctx.closePath(); ctx.fillStyle = BLUE; }
  else { ctx.rect(x - 7, y - 7, 14, 14); ctx.fillStyle = ORANGE; }
  if (ok) {
    ctx.fill();
  } else {
    ctx.strokeStyle = BAD;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
}

var BY = h - 44, BW = 96, BH = 32;
var buttons = [
  { label: 'back', x: 16, act: function () { if (k > 0) k--; } },
  { label: 'next', x: 122, act: function () { if (k < states.length - 1) k++; } },
  { label: 'end', x: 228, act: function () { k = states.length - 1; } }
];
function off(btn) { return btn.label === 'back' ? k === 0 : k === states.length - 1; }

// The small table of the four rows: its columns, and the height of a row.
var COLS = [20, 64, 150, 200, 250], TY = 42, TH = 16;

function draw() {
  var s = states[k], r;
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = 'left';

  // Top line: where the run is.
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(k === 0 ? 'start' : 'epoch ' + s.epoch + ', row ' + (s.row + 1) + ' of 4', 16, 20);

  // The table. The row being checked sits on a highlighted band and shows
  // its z and y-hat, worked out with the weights before its update.
  ctx.font = '12px monospace';
  ctx.fillStyle = GREY;
  ['row', 'input', 'y', 'z', 'ŷ'].forEach(function (t, i) { ctx.fillText(t, COLS[i], TY); });
  for (r = 0; r < 4; r++) {
    var ry = TY + TH * (r + 1), checked = k > 0 && r === s.row;
    if (checked) {
      ctx.fillStyle = 'rgba(138, 138, 153, 0.28)';
      ctx.fillRect(12, ry - 12, w - 24, TH);
    }
    ctx.fillStyle = checked ? TEXT : GREY;
    ctx.fillText(String(r + 1), COLS[0], ry);
    ctx.fillText(pair(rows[r]), COLS[1], ry);
    ctx.fillText(String(targets[r]), COLS[2], ry);
    if (checked) {
      ctx.fillText(fmt(s.z), COLS[3], ry);
      ctx.fillText(String(s.yHat), COLS[4], ry);
    }
  }

  // Under the table: what this row did.
  var LY = TY + TH * 5 + 10;
  if (k === 0) {
    ctx.fillStyle = GREY;
    ctx.fillText('w = (0, 0), b = 0, learning rate 1', 16, LY);
    ctx.fillText('tap next to check the first row', 16, LY + 18);
  } else {
    ctx.fillStyle = s.d === 0 ? GREY : TEXT;
    ctx.fillText(s.d === 0 ? 'right: no change' : 'wrong: w = ' + pair(s.w) + ', b = ' + fmt(s.b), 16, LY);
    if (s.last) {
      ctx.fillStyle = TEXT;
      ctx.fillText('a whole epoch with no change: stop', 16, LY + 18);
    }
  }

  // The plot, with the weights after this row.
  shade(s.w, s.b);
  ctx.strokeStyle = '#3a3a48';
  ctx.lineWidth = 1;
  ctx.strokeRect(X0, Y0, BOX, BOX);
  boundary(s.w, s.b);
  for (r = 0; r < 4; r++) {
    var z = s.w[0] * rows[r][0] + s.w[1] * rows[r][1] + s.b;
    corner(r, step(z) === targets[r]);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = GREY;
  ctx.fillText('shaded: the perceptron says 1', w / 2, Y0 + BOX + 22);

  // The buttons.
  buttons.forEach(function (btn) {
    var dim = off(btn);
    ctx.strokeStyle = dim ? OFF : GREY;
    ctx.lineWidth = 1;
    ctx.strokeRect(btn.x, BY, BW, BH);
    ctx.fillStyle = dim ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.fillText(btn.label, btn.x + BW / 2, BY + 21);
  });
}

// A tap or a click on a button. Each hit area reaches 4 units to each side
// and 9 above and below the button, so a finger has about 44 pixels to aim
// at on a phone, and the hit areas of two buttons never touch.
addListener(canvas, 'click', function (e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (w / rect.width);
  var y = (e.clientY - rect.top) * (h / rect.height);
  buttons.forEach(function (btn) {
    if (x >= btn.x - 4 && x <= btn.x + BW + 4 && y >= BY - 9 && y <= BY + BH + 9 && !off(btn)) {
      btn.act();
      draw();
    }
  });
});

// Keyboard: Tab to the canvas, then the arrow keys step back and forward.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  if (e.key === 'ArrowRight' && k < states.length - 1) k++;
  else if (e.key === 'ArrowLeft' && k > 0) k--;
  else return;
  e.preventDefault();
  draw();
});

draw();
```
