=== score
```js canvas title="Score a message" size=340x420 hide-code
// Score a message made of the four words of the email table. Tap - and +
// to set how often each word appears, and tap a value of alpha, the number
// added to every count (alpha 0 is no smoothing). The demo multiplies the
// prior by one factor per word of the message, for each class, and shows
// the two products and the two posteriors (each product over their sum).
//
// The counts of the 24 training emails: normal, spam.
var WORDS = ['Dear', 'Friend', 'Lunch', 'Money'];
var COUNT = { normal: [8, 5, 3, 1], spam: [2, 1, 0, 4] };
var TOTAL = { normal: 17, spam: 7 };
// Priors from the emails, 17 of 24 normal and 7 of 24 spam. They are not smoothed.
var PRIOR = { normal: 17 / 24, spam: 7 / 24 };
var ALPHAS = [0, 0.5, 1, 2];
//
// Start with Lunch once, Money four times, and no smoothing.
var msg = [0, 0, 1, 4];
var ai = 0;
//
// Colours and the font come from the page's tokens, read again on every
// draw, so the demo follows the light or dark theme. Normal is the accent
// colour and spam grey (muted), as in the figures; every mark is also labelled.
var BG, SURF, TEXT, DIM, OFF, MONO, CLS;
function readTokens() {
  var cs = getComputedStyle(document.documentElement);
  function tok(name) { return cs.getPropertyValue(name).trim(); }
  BG = tok('--bg'); SURF = tok('--surface'); TEXT = tok('--fg');
  DIM = tok('--muted'); OFF = tok('--line'); MONO = tok('--font-mono');
  CLS = { normal: tok('--accent'), spam: DIM };
}
function font(px) { return px + 'px ' + MONO; }
//
// Layout, in canvas units.
var BX0 = 98, BX1 = 254;          // posterior bars: 0 to 1
var ROW0 = 176, ROWH = 46;        // first word row, and the row pitch
var BTN = 38;                     // drawn button size; each hit area is 54 by 46
var MINUS_X = 150, PLUS_X = 270;  // centres of the - and + buttons
var AROW = ROW0 + 4 * ROWH + 10;  // the alpha row
var AX = [126, 180, 234, 288];    // centres of the alpha buttons
//
// The product for one class: prior times (count + alpha) / (total + 4 alpha),
// once for every time a word appears in the message.
function term(c) {
  var a = ALPHAS[ai], p = PRIOR[c];
  for (var i = 0; i < 4; i++) {
    p *= Math.pow((COUNT[c][i] + a) / (TOTAL[c] + 4 * a), msg[i]);
  }
  return p;
}
//
// A number as text: plain when it is 0.001 or more, otherwise as m x 10 to a power.
function drawNum(v, x, y, colour) {
  ctx.fillStyle = colour;
  ctx.textAlign = 'left';
  ctx.font = font(13);
  if (v === 0) { ctx.fillText('0', x, y); return; }
  if (v >= 0.001) { ctx.fillText(v.toPrecision(3), x, y); return; }
  var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
  if (m >= 9.995) { m = 1; e += 1; }
  var base = m.toFixed(2) + ' \u00d7 10';
  ctx.fillText(base, x, y);
  var bw = ctx.measureText(base).width;   // measured in the 13px font it was drawn in
  ctx.font = font(12);
  ctx.fillText('\u2212' + String(-e), x + bw + 2, y - 6);
}
//
// A square button: filled with the text colour when chosen, otherwise outlined.
function button(cx, cy, label, on) {
  ctx.fillStyle = on ? TEXT : SURF;
  ctx.strokeStyle = on ? TEXT : DIM;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.rect(cx - BTN / 2, cy - BTN / 2, BTN, BTN);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = on ? BG : TEXT;
  ctx.font = font(15);
  ctx.textAlign = 'center';
  ctx.fillText(label, cx, cy + 5);
}
//
function draw() {
  var n = term('normal'), s = term('spam'), sum = n + s;
  readTokens();
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The message, as words and counts.
  var parts = [];
  for (var i = 0; i < 4; i++) if (msg[i] > 0) parts.push(WORDS[i] + (msg[i] > 1 ? ' x' + msg[i] : ''));
  ctx.font = font(13);
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText(parts.length ? parts.join(', ') : 'no words', 12, 22);
  // The two products.
  ctx.fillStyle = DIM;
  ctx.fillText('normal term', 12, 46);
  ctx.fillText('spam term', 12, 66);
  drawNum(n, 120, 46, CLS.normal);
  drawNum(s, 120, 66, CLS.spam);
  // The two posteriors as bars on one scale from 0 to 1.
  var list = [['normal', n], ['spam', s]];
  for (var k = 0; k < 2; k++) {
    var c = list[k][0], y = 88 + k * 26;
    var p = sum > 0 ? list[k][1] / sum : 0;
    ctx.fillStyle = DIM;
    ctx.font = font(13);
    ctx.textAlign = 'left';
    ctx.fillText('P(' + c + ')', 12, y + 13);
    // The track from 0 to 1 is an outline; the posterior fills it.
    ctx.strokeStyle = OFF;
    ctx.lineWidth = 1;
    ctx.strokeRect(BX0 + 0.5, y + 0.5, BX1 - BX0 - 1, 17);
    ctx.fillStyle = CLS[c];
    ctx.fillRect(BX0, y, p * (BX1 - BX0), 18);
    ctx.fillStyle = TEXT;
    ctx.fillText(sum > 0 ? p.toFixed(4) : '-', BX1 + 8, y + 13);
  }
  // The verdict, and where the priors come from.
  ctx.font = font(13);
  ctx.textAlign = 'left';
  if (sum === 0) { ctx.fillStyle = TEXT; ctx.fillText('both terms are 0: no decision', 12, 160); }
  else {
    var win = n >= s ? 'normal' : 'spam';
    ctx.fillStyle = CLS[win];
    ctx.fillText(win + ' wins', 12, 160);
  }
  ctx.fillStyle = DIM;
  ctx.font = font(12);
  ctx.textAlign = 'right';
  ctx.fillText('priors 17/24, 7/24', w - 12, 160);
  // One row per word: its name, - , the count, + .
  for (i = 0; i < 4; i++) {
    var cy = ROW0 + i * ROWH + ROWH / 2;
    ctx.fillStyle = TEXT;
    ctx.font = font(14);
    ctx.textAlign = 'left';
    ctx.fillText(WORDS[i], 16, cy + 5);
    button(MINUS_X, cy, '\u2212', false);
    button(PLUS_X, cy, '+', false);
    ctx.fillStyle = TEXT;
    ctx.font = font(15);
    ctx.textAlign = 'center';
    ctx.fillText(String(msg[i]), (MINUS_X + PLUS_X) / 2, cy + 5);
  }
  // The alpha row.
  var acy = AROW + ROWH / 2;
  ctx.fillStyle = TEXT;
  ctx.font = font(14);
  ctx.textAlign = 'left';
  ctx.fillText('alpha', 16, acy + 5);
  for (i = 0; i < 4; i++) button(AX[i], acy, String(ALPHAS[i]), i === ai);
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
// Which control a point is on, if any. Each hit area is at least 46 units square.
function hit(pos) {
  for (var i = 0; i < 4; i++) {
    var top = ROW0 + i * ROWH;
    if (pos.y >= top && pos.y < top + ROWH) {
      if (Math.abs(pos.x - MINUS_X) <= 27) return { word: i, step: -1 };
      if (Math.abs(pos.x - PLUS_X) <= 27) return { word: i, step: 1 };
    }
  }
  if (pos.y >= AROW && pos.y < AROW + ROWH) {
    for (i = 0; i < 4; i++) if (Math.abs(pos.x - AX[i]) <= 27) return { alpha: i };
  }
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var c = hit(getPos(e));
  if (!c) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (c.alpha !== undefined) ai = c.alpha;
  else msg[c.word] = Math.max(0, Math.min(5, msg[c.word] + c.step));
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
// Draw again when the theme changes: after a tap on the theme switch (any
// click on the page), and when the device switches between light and dark.
addListener(document, 'click', draw);
addListener(window.matchMedia('(prefers-color-scheme: dark)'), 'change', draw);
//
draw();
```
