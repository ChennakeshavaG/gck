=== turn
```js canvas title="Turn x around the circle" size=340x440 hide-code
// A vector x of length 1 turns around a circle; the demo draws x and Ax.
// Drag the slider (or the tip of x) to turn x. The strip under the slider
// marks the angles where Ax lies on the line of x: the eigenvector
// directions. Near one of those angles the slider snaps onto it exactly.
// The three boxes at the bottom choose the matrix.
var MATS = [
  { label: '[3 −2; 1 0]', m: [3, -2, 1, 0], dirs: [[2, 1], [1, 1]] },
  { label: '[1 1; 1 1]', m: [1, 1, 1, 1], dirs: [[1, 1], [1, -1]] },
  { label: 'turn 90°', m: [0, -1, 1, 0], dirs: [] },
];
// Colours chosen for the dark canvas: x is orange and solid, Ax blue and
// dashed, so the two arrows differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
var CX = 170, CY = 150, U = 30;          // plot centre, and pixels per unit
var PT = 36, PB = 264;                   // top and bottom of the plot
var TL = 40, TR = 316, TY = 346;         // slider track
var BY = 396, BH = 36;                   // top and height of the matrix boxes
var which = 0, deg = 60;
//
// The angles (0 to 360) of every eigenvector direction of a matrix:
// each direction and its opposite.
function eigenAngles(mat) {
  var out = [];
  mat.dirs.forEach(function (d) {
    var a = Math.atan2(d[1], d[0]) * 180 / Math.PI;
    out.push((a + 360) % 360, (a + 540) % 360);
  });
  return out.sort(function (p, q) { return p - q; });
}
// A number with a real minus sign and two decimals at most.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x0, y0, x1, y1, colour, dash, width) {
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  if (L < 4) return;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 10 * Math.cos(a - 0.4), y1 - 10 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 10 * Math.cos(a + 0.4), y1 - 10 * Math.sin(a + 0.4));
  ctx.closePath(); ctx.fill();
}
function toX(d) { return TL + d / 360 * (TR - TL); }
//
function draw() {
  var mat = MATS[which], m = mat.m;
  var t = deg * Math.PI / 180;
  var x = [Math.cos(t), Math.sin(t)];
  var ax = [m[0] * x[0] + m[1] * x[1], m[2] * x[0] + m[3] * x[1]];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('A = ' + mat.label, 16, 22);
  // The plot: frame, axes, the unit circle, and the line of x.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(16.5, PT + 0.5, 307, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(16, CY); ctx.lineTo(324, CY);
  ctx.moveTo(CX, PT); ctx.lineTo(CX, PB);
  ctx.stroke();
  ctx.setLineDash([3, 4]); ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.arc(CX, CY, U, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.beginPath(); ctx.rect(16, PT, 308, PB - PT); ctx.clip();
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CX - 400 * x[0], CY + 400 * x[1]);
  ctx.lineTo(CX + 400 * x[0], CY - 400 * x[1]);
  ctx.stroke();
  arrow(CX, CY, CX + U * ax[0], CY - U * ax[1], ONE, [6, 4], 2.5);
  arrow(CX, CY, CX + U * x[0], CY - U * x[1], MOVE, [], 2.5);
  ctx.restore();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(CX + U * x[0], CY - U * x[1], 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.fillText('x', CX + (U + 12) * x[0] - 4, CY - (U + 12) * x[1] + 4);
  var la = Math.hypot(ax[0], ax[1]);
  if (la > 0.3) {
    ctx.fillStyle = ONE;
    ctx.fillText('Ax', CX + (U * la + 14) * ax[0] / la - 8, CY - (U * la + 14) * ax[1] / la + 4);
  }
  // The readout: x, Ax, and whether they line up.
  var cross = x[0] * ax[1] - x[1] * ax[0], dot = x[0] * ax[0] + x[1] * ax[1];
  ctx.font = '13px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('x = (' + fmt(x[0]) + ', ' + fmt(x[1]) + ')', 16, 286);
  ctx.fillStyle = ONE;
  ctx.fillText('Ax = (' + fmt(ax[0]) + ', ' + fmt(ax[1]) + ')', 176, 286);
  ctx.fillStyle = TEXT;
  if (Math.abs(cross) < 1e-9) {
    ctx.fillText('lined up: Ax = ' + fmt(dot) + 'x, eigenvalue ' + fmt(dot), 16, 308);
  } else {
    var off = Math.abs(Math.atan2(cross, dot) * 180 / Math.PI);
    ctx.fillText('not lined up: ' + Math.round(off) + '° between', 16, 308);
  }
  // The slider, and under it the strip of eigenvector angles.
  ctx.fillStyle = MOVE;
  ctx.fillText('angle of x: ' + Math.round(deg * 10) / 10 + '°', 16, 330);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  var marks = eigenAngles(mat);
  ctx.strokeStyle = ONE; ctx.lineWidth = 4;
  marks.forEach(function (a) {
    ctx.beginPath(); ctx.moveTo(toX(a), TY + 10); ctx.lineTo(toX(a), TY + 22); ctx.stroke();
  });
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(deg), TY, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(marks.length ? 'blue marks: x and Ax line up' : 'no marks: never lines up', TL, TY + 38);
  // The three matrix boxes.
  for (var i = 0; i < MATS.length; i++) {
    var bx = 16 + i * 104;
    ctx.strokeStyle = i === which ? TEXT : OFF;
    ctx.lineWidth = i === which ? 2 : 1;
    ctx.strokeRect(bx + 0.5, BY + 0.5, 96, BH);
    ctx.fillStyle = i === which ? TEXT : DIM;
    ctx.textAlign = 'center';
    ctx.font = '12px monospace';
    ctx.fillText(MATS[i].label, bx + 48, BY + 23);
    ctx.textAlign = 'left';
  }
}
//
// Set the angle, snapping onto an eigenvector angle within 3 degrees.
function setDeg(d) {
  d = ((d % 360) + 360) % 360;
  eigenAngles(MATS[which]).forEach(function (a) {
    if (Math.abs(a - d) < 3) d = a;
  });
  deg = d;
}
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
var dragging = null, lastTouch = 0;
function fromTrack(pos) { setDeg((Math.max(TL, Math.min(TR, pos.x)) - TL) / (TR - TL) * 360); }
function fromTip(pos) { setDeg(Math.atan2(CY - pos.y, pos.x - CX) * 180 / Math.PI); }
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e), t = deg * Math.PI / 180;
  var tipX = CX + U * Math.cos(t), tipY = CY - U * Math.sin(t);
  if (Math.abs(pos.y - TY) < 24) {
    e.preventDefault(); dragging = 'track'; fromTrack(pos); draw();
  } else if (Math.hypot(pos.x - tipX, pos.y - tipY) < 26) {
    e.preventDefault(); dragging = 'tip'; draw();
  } else if (pos.y > BY - 8 && pos.y < BY + BH + 8) {
    var i = Math.floor((pos.x - 16) / 104);
    if (i >= 0 && i < MATS.length) { e.preventDefault(); which = i; setDeg(deg); draw(); }
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  if (dragging === 'track') fromTrack(getPos(e)); else fromTip(getPos(e));
  draw();
}
function release() { dragging = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
draw();
```
