=== pick-a-case
```js canvas title="Pick a case" size=340x604 hide-code
// The 100 students on three circles: A plays cricket, B football, C tennis.
// Tap a case. Its top, the students in both the event and the condition,
// is filled; the condition, the new whole, has a dashed outline (with no
// condition the whole is S, the frame). Under the circles: the counts of
// the regions on top and in the condition, and the top over the bottom.
//
// A region is named by a mask: 1 for A, 2 for B, 4 for C, added up.
// So 0 is no sport, 3 is A and B only, 7 is all three.
var COUNT = { 0: 20, 1: 18, 2: 14, 3: 10, 4: 12, 5: 9, 6: 7, 7: 10 };
var ALL = [0, 1, 2, 3, 4, 5, 6, 7];
// Each case: its button, its words, the regions of the event, and the
// regions of the condition (ALL when there is none).
var CASES = [
  { key: 'A', words: 'cricket', ev: [1, 3, 5, 7], cond: ALL },
  { key: 'A and B', words: 'cricket and football', ev: [3, 7], cond: ALL },
  { key: 'B or C', words: 'football or tennis', ev: [2, 3, 4, 5, 6, 7], cond: ALL },
  { key: 'not A', words: 'no cricket', ev: [0, 2, 4, 6], cond: ALL },
  { key: 'A | B', words: 'cricket, given football', ev: [1, 3, 5, 7], cond: [2, 3, 6, 7] },
  { key: 'A | B and C', words: 'cricket, given football and tennis', ev: [1, 3, 5, 7], cond: [6, 7] },
  { key: 'A | B or C', words: 'cricket, given football or tennis', ev: [1, 3, 5, 7], cond: [2, 3, 4, 5, 6, 7] },
  { key: 'not A | not B', words: 'no cricket, given no football', ev: [0, 2, 4, 6], cond: [0, 1, 4, 5] },
  { key: 'A | not B, not C', words: 'cricket, given no football, no tennis', ev: [1, 3, 5, 7], cond: [0, 1] },
  { key: 'none | not A', words: 'no sport, given no cricket', ev: [0], cond: [0, 2, 4, 6] },
];
var pick = 6; // start on A given B or C
//
// Colours and the font come from the page's tokens, read again on every
// draw, so the demo follows the light or dark theme. The top is filled and
// the condition dashed, so the two differ by more than colour.
var BG, SURF, TEXT, DIM, ACC, MONO;
function readTokens() {
  var cs = getComputedStyle(document.documentElement);
  function tok(name) { return cs.getPropertyValue(name).trim(); }
  BG = tok('--bg'); SURF = tok('--surface'); TEXT = tok('--fg');
  DIM = tok('--muted'); ACC = tok('--accent'); MONO = tok('--font-mono');
}
function font(px) { return px + 'px ' + MONO; }
//
// Layout, in canvas units: the frame S, three circles of radius 54.
var FR = { x: 8, y: 8, w: 324, h: 188 };
var CIRC = [{ x: 141, y: 76.89, r: 54 }, { x: 199, y: 76.89, r: 54 }, { x: 170, y: 127.11, r: 54 }];
// Where each region's count is written.
var SPOT = { 1: [118, 64], 2: [222, 64], 4: [170, 154], 3: [170, 55], 5: [137, 113], 6: [203, 113], 7: [170, 93], 0: [318, 188] };
// The buttons: five rows of two. A button is 54 units tall, so at least
// 44 px on a 320 px phone, where the canvas is drawn about 278 px wide.
var BTOP = 304, ROWH = 60, BW = 158, BH = 54, BX = [8, 174];
//
// Geometry: the boundary of a set of regions is made of circle arcs. Each
// circle is cut at its crossing points; an arc is on the boundary when the
// region just inside it and the region just outside it are not both in
// the set, or both out.
var TAU = Math.PI * 2;
function isIn(c, x, y) { return (x - c.x) * (x - c.x) + (y - c.y) * (y - c.y) < c.r * c.r; }
function cuts(c, i) {
  var ts = [];
  for (var j = 0; j < 3; j++) {
    if (j === i) continue;
    var o = CIRC[j], dx = o.x - c.x, dy = o.y - c.y, d = Math.sqrt(dx * dx + dy * dy);
    var base = Math.atan2(dy, dx), half = Math.acos((d * d + c.r * c.r - o.r * o.r) / (2 * d * c.r));
    ts.push(((base - half) % TAU + TAU) % TAU, ((base + half) % TAU + TAU) % TAU);
  }
  return ts.sort(function (a, b) { return a - b; });
}
// Split every arc into those on the boundary of the set and the rest.
function arcs(set) {
  var on = [], off = [];
  for (var i = 0; i < 3; i++) {
    var c = CIRC[i], ts = cuts(c, i);
    for (var k = 0; k < ts.length; k++) {
      var t0 = ts[k], t1 = k + 1 < ts.length ? ts[k + 1] : ts[0] + TAU, tm = (t0 + t1) / 2;
      var x = c.x + c.r * Math.cos(tm), y = c.y + c.r * Math.sin(tm), m = 0;
      for (var j = 0; j < 3; j++) if (j !== i && isIn(CIRC[j], x, y)) m |= 1 << j;
      var a = set.indexOf(m | (1 << i)) >= 0, b = set.indexOf(m) >= 0;
      (a !== b ? on : off).push({ i: i, t0: t0, t1: t1 });
    }
  }
  return { on: on, off: off };
}
function end(a, t) { var c = CIRC[a.i]; return [c.x + c.r * Math.cos(t), c.y + c.r * Math.sin(t)]; }
function same(p, q) { return Math.abs(p[0] - q[0]) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6; }
// Join boundary arcs into closed loops and add them to the current path.
function tracePath(list) {
  var left = list.slice();
  while (left.length) {
    var a = left.shift(), start = end(a, a.t0), at = end(a, a.t1);
    var p0 = start;
    ctx.moveTo(p0[0], p0[1]);
    ctx.arc(CIRC[a.i].x, CIRC[a.i].y, CIRC[a.i].r, a.t0, a.t1, false);
    var guard = 0;
    while (!same(at, start) && guard++ < 20) {
      for (var k = 0; k < left.length; k++) {
        var b = left[k], c = CIRC[b.i];
        if (same(end(b, b.t0), at)) { ctx.arc(c.x, c.y, c.r, b.t0, b.t1, false); at = end(b, b.t1); break; }
        if (same(end(b, b.t1), at)) { ctx.arc(c.x, c.y, c.r, b.t1, b.t0, true); at = end(b, b.t0); break; }
      }
      left.splice(k, 1);
    }
    ctx.closePath();
  }
}
//
function both(a, b) { return a.filter(function (m) { return b.indexOf(m) >= 0; }); }
function total(set) { var s = 0; set.forEach(function (m) { s += COUNT[m]; }); return s; }
function sumText(set) {
  var parts = set.map(function (m) { return String(COUNT[m]); });
  return parts.length > 1 ? parts.join(' + ') + ' = ' + total(set) : parts[0] || '0';
}
// Fit a line of text in the width left, from 13 units down to 12.
function fitFont(text, room) {
  ctx.font = font(13);
  if (ctx.measureText(text).width > room) ctx.font = font(12);
}
//
function draw() {
  readTokens();
  var cs = CASES[pick], top = both(cs.ev, cs.cond), whole = cs.cond.length === 8;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The top, filled.
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = ACC;
  ctx.beginPath();
  tracePath(arcs(top).on);
  if (top.indexOf(0) >= 0) ctx.rect(FR.x, FR.y, FR.w, FR.h);
  ctx.fill('evenodd');
  ctx.restore();
  // The circles, solid where they are not the condition's edge.
  var cond = arcs(cs.cond);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([]);
  cond.off.forEach(function (a) {
    var c = CIRC[a.i];
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, a.t0, a.t1, false);
    ctx.stroke();
  });
  // The frame S: dashed when it is the condition's edge.
  var frameDashed = cs.cond.indexOf(0) >= 0;
  ctx.strokeStyle = frameDashed ? ACC : DIM;
  ctx.lineWidth = frameDashed ? 2.5 : 1;
  ctx.setLineDash(frameDashed ? [7, 4] : []);
  ctx.strokeRect(FR.x, FR.y, FR.w, FR.h);
  // The condition's edge, dashed.
  ctx.strokeStyle = ACC;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 4]);
  ctx.beginPath();
  tracePath(cond.on);
  ctx.stroke();
  ctx.setLineDash([]);
  // Names and counts. A count on top is bold; one outside the condition is grey.
  ctx.font = font(13);
  ctx.fillStyle = top.indexOf(0) >= 0 ? TEXT : DIM; // full contrast on the fill
  ctx.textAlign = 'left';
  ctx.fillText('A cricket', 16, 26);
  ctx.fillText('S', 16, 190);
  ctx.fillText('C tennis', 30, 170);
  ctx.textAlign = 'right';
  ctx.fillText('B football', 324, 26);
  ctx.textAlign = 'center';
  ALL.forEach(function (m) {
    var on = top.indexOf(m) >= 0, inCond = cs.cond.indexOf(m) >= 0;
    ctx.font = (on ? 'bold ' : '') + font(on ? 15 : 13);
    ctx.fillStyle = inCond ? TEXT : DIM;
    var s = SPOT[m];
    if (m === 0) { ctx.textAlign = 'right'; ctx.fillText('no sport ' + COUNT[0], s[0], s[1]); ctx.textAlign = 'center'; }
    else ctx.fillText(String(COUNT[m]), s[0], s[1] + 5);
  });
  // The readout: the case in words, the top, the bottom, the value.
  var t = total(top), b = total(cs.cond);
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  fitFont(cs.words, w - 24);
  ctx.fillText(cs.words, 12, 222);
  // A small filled square for the top, a dashed one for the bottom.
  ctx.globalAlpha = 0.28; ctx.fillStyle = ACC; ctx.fillRect(12, 233, 12, 12); ctx.globalAlpha = 1;
  ctx.strokeStyle = ACC; ctx.lineWidth = 2; ctx.setLineDash([3, 2]);
  ctx.strokeRect(13, 254, 10, 10); ctx.setLineDash([]);
  ctx.fillStyle = TEXT;
  var tl = 'top ' + sumText(top), bl = whole ? 'bottom: all 100 students' : 'bottom ' + sumText(cs.cond);
  fitFont(tl, w - 44); ctx.fillText(tl, 32, 244);
  fitFont(bl, w - 44); ctx.fillText(bl, 32, 264);
  ctx.font = 'bold ' + font(15);
  var v = t / b;
  ctx.fillText(t + ' / ' + b + ' = ' + (b === 100 ? v.toFixed(2) : v.toFixed(3)), 12, 290);
  // The buttons, two to a row. The chosen one is filled.
  for (var i = 0; i < CASES.length; i++) {
    var x = BX[i % 2], y = BTOP + Math.floor(i / 2) * ROWH + (ROWH - BH) / 2, onB = i === pick;
    ctx.fillStyle = onB ? TEXT : SURF;
    ctx.strokeStyle = onB ? TEXT : DIM;
    ctx.lineWidth = 1.5;
    ctx.fillRect(x, y, BW, BH);
    ctx.strokeRect(x, y, BW, BH);
    ctx.fillStyle = onB ? BG : TEXT;
    ctx.font = font(14);
    ctx.textAlign = 'center';
    ctx.fillText(CASES[i].key, x + BW / 2, y + BH / 2 + 5);
  }
}
//
// Click position in canvas units.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  return { x: (e.clientX - rect.left) * (w / rect.width), y: (e.clientY - rect.top) * (h / rect.height) };
}
// Which button a point is on: each hit area is a full row, 60 units tall, half the width.
function hit(pos) {
  if (pos.y < BTOP || pos.y >= BTOP + 5 * ROWH) return -1;
  return Math.floor((pos.y - BTOP) / ROWH) * 2 + (pos.x < w / 2 ? 0 : 1);
}
// A tap gives a click at once (the canvas has touch-action: manipulation),
// and a swipe that starts on the buttons still scrolls the page.
function press(e) {
  var i = hit(getPos(e));
  if (i < 0) return;
  pick = i;
  draw();
}
addListener(canvas, 'click', press);
// Draw again when the theme changes: after a tap on the theme switch (any
// click on the page), and when the device switches between light and dark.
addListener(document, 'click', draw);
addListener(window.matchMedia('(prefers-color-scheme: dark)'), 'change', draw);
//
draw();
```
