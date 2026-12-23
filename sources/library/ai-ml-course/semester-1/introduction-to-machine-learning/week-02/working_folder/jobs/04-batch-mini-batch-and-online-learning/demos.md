=== driftrun
```js canvas title="Three models while the pattern drifts" size=340x486 hide-code
// A made-up stream of records with one feature, x, from 0 to 100.
// A record is in the upper class when x is above the true cut-off.
// The whole run of 120 days is worked out at once, so the buttons can
// move through it a day at a time. Nothing moves until "play" is tapped.
var PER_DAY = 400;      // records arriving each day
var DAYS = 120;         // length of a run
var START = 40;         // the true cut-off on day 0
var STEP = 0.5;         // how far the online model moves after a mistake
var SHOWN = 60;         // records drawn in the strip for each day
var FRAMES_PER_DAY = 4; // speed of "play"
var SEED = 3;           // a fixed start, so every run has the same records

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#2a2d3a', EDGE = '#454a5c', OFF = '#4a4e5c';
var BACK = '#0a0a0f', CHOSEN = '#262a36'; // button backgrounds
var BATCH = '#f2a65a', MINI = '#7895d8', ONLINE = '#7fd1a8';

// The choices: how fast the cut-off drifts, and how often the
// mini-batch model is updated.
var drifts = [
  { label: 'none', speed: 0 },
  { label: 'slow', speed: 0.1 },
  { label: 'fast', speed: 0.35 },
];
var periods = [7, 14, 30];
var drift = 2, period = 1;

// A reader who asked their device for less motion gets the last day
// at once from "play", with no animation.
var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The buttons, three rows of three, below the chart. Each one reacts
// to a tap a little outside its edges, so a finger finds it easily.
var buttons = [];
[0, 1, 2].forEach(function (row) {
  [0, 1, 2].forEach(function (i) {
    buttons.push({ row: row, i: i, x: 92 + i * 82, y: 346 + row * 50, w: 76, h: 34 });
  });
});

// A small random number generator with a fixed start (see SEED).
function seeded(a) {
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The cut-off that makes the fewest mistakes on a set of records.
function fit(records) {
  var sorted = records.slice().sort(function (a, b) { return a.x - b.x; });
  // Start with the cut-off below every record: all are called upper,
  // so every lower record is a mistake.
  var mistakes = 0;
  sorted.forEach(function (r) { if (!r.upper) mistakes++; });
  var best = mistakes, bestAt = 0;
  for (var i = 0; i < sorted.length; i++) {
    // Move the cut-off just above record i, which is now called lower.
    mistakes += sorted[i].upper ? 1 : -1;
    if (mistakes < best) { best = mistakes; bestAt = i + 1; }
  }
  if (bestAt === 0) return sorted[0].x;
  if (bestAt === sorted.length) return sorted[sorted.length - 1].x;
  return (sorted[bestAt - 1].x + sorted[bestAt].x) / 2;
}

// The share of a set of records that a cut-off gets right.
function score(records, cut) {
  var right = 0;
  records.forEach(function (r) { if ((r.x > cut) === r.upper) right++; });
  return right / records.length;
}

// The whole run for the chosen settings: for each day, the share each
// model got right, the cut-offs at the end of the day, and some records.
var run;
function compute() {
  var rand = seeded(SEED);
  var speed = drifts[drift].speed;
  function trueCut(d) { return START + speed * d; }
  function makeRecords(cut) {
    var list = [];
    for (var i = 0; i < PER_DAY; i++) {
      var x = rand() * 100;
      list.push({ x: x, upper: x > cut, jitter: rand() });
    }
    return list;
  }
  // The first model: fitted to 30 days of earlier records, before any drift.
  var past = [];
  for (var d = 0; d < 30; d++) past = past.concat(makeRecords(START));
  var first = fit(past);
  var batchCut = first, miniCut = first, onlineCut = first, gathered = [];
  run = { first: first, shown: past.slice(0, SHOWN), days: [] };
  for (var d = 0; d < DAYS; d++) {
    var records = makeRecords(trueCut(d));
    var row = { batch: score(records, batchCut), mini: score(records, miniCut) };
    // The online model answers each record, then learns from it.
    var right = 0;
    records.forEach(function (r) {
      var saysUpper = r.x > onlineCut;
      if (saysUpper === r.upper) { right++; return; }
      onlineCut += saysUpper ? STEP : -STEP; // move towards the record
    });
    row.online = right / records.length;
    // The mini-batch model gathers the records, and at the end of each
    // period is fitted again to the records of that period alone.
    gathered = gathered.concat(records);
    if ((d + 1) % periods[period] === 0) {
      miniCut = fit(gathered);
      gathered = [];
    }
    row.trueCut = trueCut(d);
    row.cuts = [batchCut, miniCut, onlineCut];
    row.shown = records.slice(0, SHOWN);
    run.days.push(row);
  }
}

// How many days have passed: 0 to 120. The demo opens on the last day.
var day = DAYS, playing = false, tick = 0;

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function frame() {
  if (!playing) return;
  tick++;
  if (tick % FRAMES_PER_DAY === 0) day++;
  if (day >= DAYS) { day = DAYS; playing = false; }
  draw();
  if (playing) requestAnimationFrame(frame);
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var b = buttons.find(function (b) {
    return p.x >= b.x - 3 && p.x <= b.x + b.w + 3 && p.y >= b.y - 8 && p.y <= b.y + b.h + 8;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (b.row === 0) { drift = b.i; compute(); }
  else if (b.row === 1) { period = b.i; compute(); }
  else if (b.i === 0) { playing = false; day = Math.max(0, day - 1); }
  else if (b.i === 2) { playing = false; day = Math.min(DAYS, day + 1); }
  else if (playing) playing = false;
  else if (still) day = DAYS;
  else {
    if (day >= DAYS) day = 0;
    playing = true;
    tick = 0;
    requestAnimationFrame(frame);
  }
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function line(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 1;
  ctx.setLineDash([]);
  ctx.textBaseline = 'middle';
  ctx.font = '12px monospace';

  // What the strip shows: before day 1, the earlier records and the first
  // model; after that, the latest day's records and the cut-offs it ended with.
  var last = day > 0 ? run.days[day - 1] : null;
  var shown = last ? last.shown : run.shown;
  var cut = last ? last.trueCut : START;
  var cuts = last ? last.cuts : [run.first, run.first, run.first];

  // The strip: some of the day's records, the true cut-off, each model's cut-off.
  var A0 = 20, A1 = 320;
  function sx(x) { return A0 + x / 100 * (A1 - A0); }
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText('day ' + day + ' of ' + DAYS, 8, 14);
  ctx.font = '12px monospace';
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.fillText('dashed: true cut-off', A1, 14);
  ctx.strokeStyle = EDGE;
  line(A0, 62, A1, 62);
  // Upper class: filled triangles. Lower class: hollow squares.
  shown.forEach(function (r) {
    var x = sx(r.x), y = 32 + r.jitter * 24;
    if (r.upper) {
      ctx.fillStyle = TEXT;
      ctx.beginPath();
      ctx.moveTo(x, y - 3);
      ctx.lineTo(x + 3.5, y + 3);
      ctx.lineTo(x - 3.5, y + 3);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.strokeStyle = DIM;
      ctx.strokeRect(x - 2.5, y - 2.5, 5, 5);
    }
  });
  // The true cut-off as a dashed line, drawn under the models' marks.
  ctx.strokeStyle = TEXT;
  ctx.setLineDash([4, 3]);
  line(sx(cut), 24, sx(cut), 114);
  ctx.setLineDash([]);
  var lanes = [
    { name: 'batch', key: 'batch', colour: BATCH, y: 78 },
    { name: 'mini-batch', key: 'mini', colour: MINI, y: 94 },
    { name: 'online', key: 'online', colour: ONLINE, y: 110 },
  ];
  ctx.textAlign = 'left';
  ctx.lineWidth = 3;
  lanes.forEach(function (lane, k) {
    ctx.fillStyle = lane.colour;
    ctx.fillText(lane.name, 8, lane.y);
    ctx.strokeStyle = lane.colour;
    line(sx(cuts[k]), lane.y - 6, sx(cuts[k]), lane.y + 6);
  });
  ctx.lineWidth = 1;

  // The chart: the share of each day's records that each model got right.
  var L = 44, R = 326, T = 166, B = 300;
  function cx(d) { return L + d / DAYS * (R - L); }
  function cy(a) { return B - (Math.max(0.5, a) - 0.5) / 0.5 * (B - T); }
  ctx.fillStyle = DIM;
  ctx.fillText("share of the day's records right", 8, 134);
  ctx.strokeStyle = GRID;
  [0.5, 0.6, 0.7, 0.8, 0.9, 1].forEach(function (a) {
    line(L, cy(a), R, cy(a));
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(a * 100) + '%', L - 6, cy(a));
  });
  ctx.textAlign = 'center';
  [0, 30, 60, 90, 120].forEach(function (d) { ctx.fillText(String(d), cx(d), B + 13); });
  ctx.textAlign = 'right';
  ctx.fillText('day', R, B + 29);
  // The day the strip shows, as a line across the chart.
  if (day < DAYS) {
    ctx.strokeStyle = EDGE;
    line(cx(day), T, cx(day), B);
  }
  ctx.lineWidth = 2;
  lanes.forEach(function (lane) {
    if (day < 2) return;
    ctx.strokeStyle = lane.colour;
    ctx.beginPath();
    for (var d = 0; d < day; d++) {
      var y = cy(run.days[d][lane.key]);
      if (d === 0) ctx.moveTo(cx(d), y); else ctx.lineTo(cx(d), y);
    }
    ctx.stroke();
  });
  ctx.lineWidth = 1;

  // The day's share for each model, as a legend.
  ctx.textAlign = 'left';
  [44, 124, 238].forEach(function (x, k) {
    ctx.fillStyle = lanes[k].colour;
    var value = last ? ' ' + Math.round(last[lanes[k].key] * 100) + '%' : '';
    ctx.fillText(lanes[k].name + value, x, 152);
  });

  // The buttons, with labels for their rows.
  ctx.fillStyle = DIM;
  ctx.fillText('drift', 8, 363);
  ctx.fillText('mini-batch', 8, 406);
  ctx.fillText('every', 8, 420);
  ctx.fillText('day', 8, 463);
  ctx.textAlign = 'center';
  buttons.forEach(function (b) {
    var label, on = false, off = false;
    if (b.row === 0) { label = drifts[b.i].label; on = b.i === drift; }
    else if (b.row === 1) { label = periods[b.i] + ' days'; on = b.i === period; }
    else if (b.i === 0) { label = 'back'; off = day === 0; }
    else if (b.i === 1) { label = playing ? 'pause' : 'play'; on = playing; }
    else { label = 'step'; off = day === DAYS; }
    ctx.fillStyle = on ? CHOSEN : BACK;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = on ? TEXT : EDGE;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
    ctx.fillStyle = off ? OFF : on ? TEXT : DIM;
    ctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 1);
  });
}

compute();
draw();
```
