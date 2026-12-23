---
title: "Batch, mini-batch and online learning"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Three ways a model can handle new data after it is trained, and how to choose between them."
---

A model is trained on the data available at one moment. In most systems, new data keeps arriving afterwards: emails, card payments, share prices. The question is what to do with it.

There are three answers:

- **Batch learning.** The model is trained once on all the data available, then left unchanged.
- **Mini-batch learning.** The model is updated at regular intervals, with the data gathered since the last update.
- **Online learning.** The model is updated with each new record as it arrives.

This is one way of sorting learning methods. It is independent of the sorting by what the data holds (answers, no answers, rewards), which separates [supervised, unsupervised and reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/). Most supervised models can be trained in any of the three ways. There is also a separate sorting into [instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). Which of batch, mini-batch or online fits a problem depends mostly on how fast the pattern in its data changes.

The figure below shows the same fifteen new records handled all three ways. Each row starts with a first model trained on historical data. The coloured bars mark updates. Batch: zero updates. Mini-batch: three, one at the end of each equal period (holding 3, then 7, then 4 records). Online: fifteen, one after every record. The fifteenth record arrives after the last mini-batch period, so it is picked up only by the online model.

```figure
bmo-timelines
Fifteen new records arriving at uneven moments, handled three ways. Batch: no updates. Mini-batch: an update at the end of each period. Online: an update after every record.
```

## Batch learning: train once, then freeze

A batch model is trained on all the training data at once. "All" here means all of the training set, after the [split into training, validation and test sets](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). The first model is rarely the best. A person changes the **hyperparameters** (settings chosen before training, covered in that [same post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), trains again, and repeats until the result is good enough. Every run reads all the training data again.

Say you have 50 GB of data, each training run takes 3 hours, and it takes twenty runs to get a model you are happy with. How long does that take?

```figure
bmo-offline
Twenty training runs of 3 hours each, 60 hours in all, every run reading all 50 GB. The last run is launched as a frozen model that answers new records and learns nothing.
```

$20 \times 3 = 60$ hours of computing, every run over all 50 GB. The last run, good enough, is frozen and launched. In production it answers new records and learns nothing. Because of the cost, training is done **offline**: away from the live system, before the model is put to use.

A **frozen** model is one whose learned numbers no longer change. Any later change to a batch model, even one small setting, means another full run on the whole dataset.

To take in new data you train again from scratch on old and new data together, check the result, and swap the new model in. The [retraining loop of a spam filter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) does exactly this, every night or every week.

Batch learning suits a pattern that stays the same over time. Reading handwritten digits is a good example: a 7 written next year looks like a 7 written last year. It does not suit fast-changing data such as share prices. A model frozen last month knows nothing of what happened since, and full retraining at each move of the market costs too much.

## Updating after launch

When data keeps flowing in and its patterns change, the model has to go on learning after launch. There are two ways to do this.

**Mini-batch learning** collects records for a period (a day, a week, a fortnight), updates the model with that batch, then starts collecting again. The designer chooses the period based on how fast the pattern changes and how much data a period brings. There is no fixed number of records that makes a mini-batch in this sense.

**Online learning**, also called **incremental learning**, changes the model a little with each record. Learning never stops.

Both mini-batch and online updates change the model's **parameters**: the numbers it learned in training. Here they differ only in when the updates happen.

A model is updated every week. How much data does the fourth update read? Think about the answer, then look at the figure.

```figure
bmo-reads
Batch, retrained weekly, reads everything so far: the bars grow. Mini-batch, weekly, reads only the latest week: the bars stay the same size.
```

The batch model retrained weekly reads everything so far. Its fourth run reads the historical data plus all four weeks. The mini-batch model reads only the latest week. Its fourth update reads week 4 alone.

This is the key distinction: batch training repeated every week is still batch learning. Mini-batch learning means each update reads only the new records.

If you work with data pipelines, the analogy is direct. Batch learning is a job that reads the whole table on each run. Mini-batch learning is a scheduled job that picks up only the records added since its last run. Online learning is a stream processor whose running state is the model.

The three names describe what comes after the first training run. That first run is usually batch training on historical data, for all three. An online model could start blank, but its first answers would be guesses. A fraud detection system cannot afford that, so the fraud model is trained on past payments first.

## Two meanings of "mini-batch"

The word "mini-batch" has a second sense that comes up in later weeks, where models are trained step by step. Inside a single training run, the training data is [cut into small pieces, often of 32 records, and the model is adjusted a little after each piece](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/). The number 32 is a common default, not a rule.

Suppose you have 20 training records and make one pass through them. How many adjustments does the model get if the records are fed as one whole batch? In pieces of 4? One at a time?

```figure
bmo-pieces
Twenty records fed through one pass three ways. Whole batch: 1 adjustment. Pieces of 4: 5 adjustments. One at a time: 20 adjustments.
```

Whole batch: 1 adjustment. Pieces of 4: $20 / 4 = 5$ adjustments. One at a time: 20 adjustments. The first row is batch learning in this second sense; the last row is online learning in it. Training typically repeats the pass many times.

Telling the two senses apart: a period of time ("every week") points to the update-schedule sense. A number of records ("32 per batch") points to the inside-training-run sense.

| | Update schedule | Inside one run |
| --- | --- | --- |
| When | After launch | During training |
| A batch is | Records of one period | A piece of training data |
| Its size | However many arrived | Chosen, often 32 |
| The model changes | Once per period | After every piece |

## What can change

"The data keeps changing" can mean three different things, and each one calls for a different response. New records with the same pattern, a pattern that moves, or columns that change. Which one can no update schedule fix? Consider your answer, then read on.

```figure
bmo-changes
Three kinds of change. Triangles are records of the upper class on one feature, x, and squares the lower class. The dashed line is where the classes really divide, and the coloured mark below is the old model's cut-off. 1, same pattern: model and true cut-off agree. 2, pattern moves: true cut-off has moved, three records between the two are now wrong. 3, columns change: a new column appears, the model has no input for it.
```

**Same pattern.** The true cut-off and the model's cut-off agree. The model already works. New records only refine it.

**Pattern moves.** The true cut-off has moved up, but the model's has not. The three records between the two cut-offs are now classified wrong. The model needs updating.

**Columns change.** A new column appears (say, the type of device used). The model has no input for that column. No amount of updating helps; a new model has to be built. The same applies when a column stops being recorded. The model was built for the old columns, whatever the update schedule.

The second case is the one mini-batch and online learning are mainly for. It has a name: **concept drift**, a change over time in the relation between the [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) and the answer. A model trained before the drift goes on giving the old answers. Results get worse even though the columns are unchanged.

Take share prices. The features are fixed when the model is designed: recent prices, trading volumes. Then a prominent politician makes a statement, the market reacts, and the learned patterns hold less well. Do the columns change too? No. The statement is not a feature; the model never reads it. [Feature extraction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) stays the same. Only the pattern in the market data changes.

Spam and fraud drift in the same way. Spammers and fraudsters change their methods once the old ones get caught. That is [why a spam filter is always a little behind new tricks](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/).

Drift breaks an assumption: that new records come from the same distribution as the training records. That assumption was [first mentioned in week 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) and is [explained under IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/).

You might wonder: is it simply textbook facts for batch, transactions for the other two? That is a rough guide only. **Reference data**, data that rarely changes such as facts in a textbook, suits batch learning. Transaction data often needs updates. But what really decides is whether the pattern drifts. Transactions may arrive every second, but if their pattern holds, a batch model retrained now and then is enough.

## Watching drift happen

To see how the three approaches perform when the pattern drifts, consider a made-up dataset. One feature, $x$, spread evenly from 0 to 100. A record belongs to the upper class when $x$ is above a [cut-off (threshold)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), the simplest possible classifier. There are 400 records a day over 120 days, and the true cut-off moves.

All three models start from the same first model, fitted to 30 earlier days. After that:

- **Batch:** never changes.
- **Mini-batch:** every 7, 14 or 30 days, its cut-off is fitted again to the records since its last update and no others.
- **Online:** for each record it gets wrong, its cut-off moves a small step towards that record.

**Accuracy** for a day is the share of that day's 400 records the model gets right.

Under fast drift, which model falls furthest behind?

```figure
bmo-run
Fast drift over 120 days with a mini-batch update every 14 days. Top: the true cut-off climbs from 40 to about 82, the batch model stays flat, the mini-batch climbs in steps, and the online model tracks the true cut-off. Bottom: accuracy for each day.
```

The true cut-off (dashed) climbs from 40 to about 82. The batch model's cut-off stays at 40, so its accuracy falls from 100% to about 60%. The records are spread evenly over 0 to 100, so each unit of gap between a model's cut-off and the true one costs about 1% accuracy. By the end, the batch model's gap is about 42 units, so you would expect about 58% accuracy; the chart shows about 60% on that day's 400 records.

The mini-batch model climbs in steps, ending at about 76. Its accuracy drops between updates and jumps back at each one, but never falls below 90%.

The online model stays within one unit of the true cut-off throughout. Its accuracy never drops below 99%. It can change after any record, whenever it gets one wrong. The rings in the chart are samples every 12 days, not its update moments.

The demo below shows the same run, finished, with controls to explore it. The buttons let you choose the drift speed (none, slow, fast) and the mini-batch interval (every 7, 14 or 30 days). The strip above the chart shows some of that day's records, the true cut-off as a dashed line, and each model's cut-off. Use back, play and step to move through the days.

Before you tap "30 days", predict: what happens to the mini-batch model's accuracy drops?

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

The drops get deeper. Under fast drift, the lowest daily accuracy of the mini-batch model is about 95% with updates every 7 days, about 90% with updates every 14 days, and about 80% with updates every 30 days. A longer wait means a deeper drop.

Switch to no drift: all three models stay near 100%. A model trained once keeps working when the pattern does not move.

Two things left out of the demo that favour slower schedules in real systems: the right answer often arrives days later (in the demo it arrives at once), and an update costs computing time and checking (in the demo it costs nothing).

## Choosing an approach

Most problems can be handled with any of the three. The choice depends on what the system is for, and there are four things to weigh:

| What to weigh | Update less often | Update more often |
| --- | --- | --- |
| Drift speed | Slowly, or not at all | Quickly |
| When answers arrive | Late | Soon |
| Cost of an update | High | Low |
| Cost of a stale model | Low | High |

The second row matters because an update needs records with their right answers. If answers come once a fortnight, hourly updates have nothing new to learn from. In the last row, a stale model is one that has fallen behind the pattern, and its cost is the fraud or the spam it misses.

> **Try it.** Which approach suits each problem? Think through your answers before opening them.
>
> 1. Predicting share prices.
> 2. Filtering spam.
> 3. Recommending what to watch next on a video streaming service.
> 4. Detecting fraud in card payments.
> 5. Recommending things in general: films and books, or shares to buy.

> **Answers.**
>
> 1. **Online.** Prices change by the second, the pattern shifts quickly (as after a public statement), and the right answer (the next price) arrives moments later, so every record can be learned from.
> 2. **Mini-batch, every day or so, or batch training repeated on a schedule.** Spammers change their wording, so the pattern drifts, but over days. Labels come from users marking mail as spam. This is [why a filter is always behind new tricks](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/).
> 3. **Mostly mini-batch.** "Streaming" describes how the video is delivered, not how the model learns. Tastes change slowly. Reacting at once to what was just watched means giving that viewing to the model as input; the model itself is unchanged. Online updates matter only where the model itself must change quickly.
> 4. **Mini-batch at least. Online where a missed fraud costs enough.** Fraudsters adapt. (More on this below.)
> 5. **It depends on what is recommended.** Tastes in films and books change slowly: batch or mini-batch. Share prices change quickly: mini-batch or online.

## Fraud detection, and a new kind of fraud

Fraud detection is the hardest of the five to place, because several separate questions meet.

**Question 1: drift.** A model trained last year misses this year's tricks. That is the reason to update often.

**Question 2: how fast do answers arrive?** Fraud is rare. One fraud in 50,000 payments, at a bank with a million card payments a day, gives $1{,}000{,}000 / 50{,}000 = 20$ frauds a day. A fraud is often confirmed only when the customer reports it, days or weeks later. A genuine payment is known to be genuine only after time passes with no complaint.

Can an update made today learn from yesterday's payments?

```figure
bmo-labels
One column per day, from 30 days ago to today. The filled part is the share of payments whose right answer is known. Nearly all for the oldest days, none for today. The shape is made up.
```

Very little. The figure shows that for the most recent days almost no answers are known yet. Nearly all answers are known only for payments made weeks ago. Whatever the update schedule, the model learns only from payments whose answer is known.

**Question 3: cost.** One company may learn from every confirmed fraud at once; another may update weekly. Both can be right. Each trains on its own data and weighs its own costs.

**Question 4: how many [false alarms](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) to accept.** A false positive here is a genuine payment flagged as fraud. The model scores each payment and flags those above a cut-off. A company that would rather check a hundred genuine payments than miss one fraud sets the cut-off low. The cut-off decides how many payments are flagged. It says nothing about how often the model learns. This question is separate from the update schedule.

**Question 5: a new kind of fraud.** A classifier can give only the classes it was trained with. Say class A is genuine and class B is fraud. Can updates teach it a third class, C, for a new kind of fraud?

```figure
bmo-newclass
Top: an update moves the boundary to include new fraud as class B. Bottom: a class of its own for the new fraud needs a new model, with three classes and two boundaries.
```

The **decision boundary** is the border between the region given one class and the region given another. Updates change the parameters, which moves the boundary. But for a classifier whose list of classes was fixed when it was built, no update schedule adds a class.

If the new kind of fraud only needs to be caught as fraud, updates can teach the model to call it B, once labelled examples arrive. The boundary moves to include the new records.

If the new kind must be a class of its own, you have to collect labelled examples of C and train a new model with three classes and two boundaries.

Until labelled examples exist, [anomaly detection](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) can help: flagging payments that do not fit the usual pattern. It often catches the new kind, though not always. A person reviews the flags. The confirmed frauds become the labelled examples the classifier needs.

## What to remember

- **Batch:** trained once on all the training data, offline. The launched model learns nothing more.
- **Mini-batch:** a launched model updated each period with that period's data. **Online (incremental):** with every record. All three normally start from a first model trained on historical data.
- "Mini-batch" also means a piece of the training data inside one training run, often 32 records. That is the sense later weeks use.
- **Concept drift** is a change over time in the relation between the features and the answer. It is the main reason to update. New columns need a new model, not an update.
- How often to update depends on: how fast the pattern drifts, how soon answers arrive, the cost of an update, and the cost of a stale model.
- Updates move a classifier's decision boundary. They do not add a class to a fixed list.

## Test yourself

1. A model reads the amounts handwritten on bank cheques. Which approach, and why?
2. A shop's demand forecast was batch-trained a year ago. The columns are unchanged, but errors have been growing month by month. What has most likely happened, and what should change?
3. A bank adds a column to its payment records: the type of device used. Can its online fraud model start using the new column through normal updates?
4. "The model is updated with a mini-batch every Sunday." "Training uses mini-batches of 64." Which sense of mini-batch is each?
5. Which assumption does concept drift break, and what does that assumption say about the new records a model meets? ([IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/))
6. Draw the three timelines from memory: the first training run, new records arriving, and when each kind of model is updated.

> **Answers.**
>
> 1. **Batch.** The way people write digits does not change from year to year. There is no drift, so a model trained once keeps working.
> 2. **Concept drift:** the relation between the features and demand has changed over time. Retrain on recent data, then update regularly: weekly by mini-batch, or online if sales figures arrive all the time.
> 3. **In general, no.** The model was built for the old columns. Updates adjust only the parameters it already has. A new model has to be built and trained with the new column included.
> 4. First: the update-schedule sense. The batch is a week's worth of records. Second: the inside-training-run sense. Each piece is 64 records, with an adjustment after each.
> 5. The assumption that new records come from the same distribution as the training records, which is part of IID. Concept drift means the distribution has changed, so the assumption no longer holds.
> 6. Each starts with a training box, then records arriving over time. Batch: no updates after the training box. Mini-batch: one update at the end of each period. Online: one update after every record.

## Figures

```html figure=bmo-timelines
<svg viewBox="0 0 300 230" role="img" aria-label="Three timelines that share the same new records, grey dots arriving at uneven moments, each after a first training run. Batch: no updates. Mini-batch: an update at the end of each equal period, three in all, after 3, 7 and 4 records. Online: an update after every record, fifteen in all.">
  <style>.bmo-timelines-rec { fill: var(--muted); } .bmo-timelines-upd { fill: var(--accent); }</style>
  <defs><marker id="bmo-timelines-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- batch -->
  <text class="fig-text" x="8" y="20">batch</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">no updates</text>
  <rect class="fig-box" x="8" y="30" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="45" text-anchor="middle">train</text>
  <path class="fig-line" d="M52 41 H290" marker-end="url(#bmo-timelines-arrow)"/>
  <g data-count="15">
    <circle class="bmo-timelines-rec" cx="67" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="88" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="110" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="131" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="141" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="150" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="160" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="169" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="178" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="188" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="210" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="226" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="239" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="255" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="276" cy="41" r="2.5" data-item/>
  </g>
  <!-- mini-batch -->
  <text class="fig-text" x="8" y="96">mini-batch</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">update each period</text>
  <rect class="fig-box" x="8" y="106" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="121" text-anchor="middle">train</text>
  <path class="fig-line" d="M52 117 H290" marker-end="url(#bmo-timelines-arrow)"/>
  <g data-count="15">
    <circle class="bmo-timelines-rec" cx="67" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="88" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="110" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="131" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="141" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="150" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="160" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="169" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="178" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="188" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="210" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="226" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="239" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="255" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="276" cy="117" r="2.5" data-item/>
  </g>
  <g data-count="3">
    <rect class="bmo-timelines-upd" x="122.5" y="108" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="194.5" y="108" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="266.5" y="108" width="3" height="18" data-item/>
  </g>
  <path class="fig-line" d="M53 134 H123 M53 131 V137 M123 131 V137"/>
  <text class="fig-note" x="88" y="148" text-anchor="middle">one period</text>
  <!-- online -->
  <text class="fig-text" x="8" y="172">online</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">update per record</text>
  <rect class="fig-box" x="8" y="182" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="197" text-anchor="middle">train</text>
  <path class="fig-line" d="M52 193 H290" marker-end="url(#bmo-timelines-arrow)"/>
  <g data-count="15">
    <circle class="bmo-timelines-rec" cx="67" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="88" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="110" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="131" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="141" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="150" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="160" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="169" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="178" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="188" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="210" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="226" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="239" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="255" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="276" cy="193" r="2.5" data-item/>
  </g>
  <g data-count="15">
    <rect class="bmo-timelines-upd" x="70.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="91.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="113.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="134.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="144.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="153.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="163.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="172.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="181.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="191.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="213.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="229.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="242.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="258.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="279.5" y="184" width="3" height="18" data-item/>
  </g>
  <text class="fig-note" x="290" y="216" text-anchor="end">time</text>
</svg>
```

```html figure=bmo-offline
<svg viewBox="0 0 300 96" role="img" aria-label="Offline: twenty training runs drawn as equal blocks along a time line, 3 hours each and 60 hours in all, each reading all 50 GB. The last block, good enough, leads by an arrow marked launch to a box, the frozen model, in production. It answers new records and learns nothing.">
  <style>.bmo-offline-run { fill: none; stroke: var(--muted); } .bmo-offline-kept { fill: var(--accent); stroke: var(--accent); }</style>
  <defs><marker id="bmo-offline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="14">offline</text>
  <text class="fig-text" x="196" y="14">in production</text>
  <g data-count="20">
    <rect class="bmo-offline-run" x="8.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="15.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="22.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="29.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="36.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="43.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="50.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="57.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="64.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="71.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="78.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="85.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="92.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="99.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="106.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="113.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="120.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="127.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="134.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-kept" x="141.5" y="28.5" width="4" height="23" data-item/>
  </g>
  <path class="fig-line" d="M8 60 H146 M8 57 V63 M146 57 V63"/>
  <text class="fig-note" x="77" y="74" text-anchor="middle">20 runs of 3 h = 60 h</text>
  <text class="fig-note" x="77" y="88" text-anchor="middle">each reads all 50 GB</text>
  <path class="fig-line" d="M149 40 H196" marker-end="url(#bmo-offline-arrow)" data-to="bmo-offline-model"/>
  <text class="fig-note" x="171" y="33" text-anchor="middle">launch</text>
  <rect class="fig-box" id="bmo-offline-model" x="196" y="28" width="96" height="24" rx="3"/>
  <text class="fig-text" x="244" y="44" text-anchor="middle">frozen model</text>
  <text class="fig-note" x="292" y="70" text-anchor="end">answers new records</text>
  <text class="fig-note" x="292" y="84" text-anchor="end">learns nothing</text>
</svg>
```

```html figure=bmo-reads
<svg viewBox="0 0 300 250" role="img" aria-label="Two panels on one time axis: historical data, then weeks 1 to 4. Each bar is the data one run reads. Batch, retrained weekly: after the first training on the historical data, each weekly run reads from the start up to that week, so the bars grow. Mini-batch, weekly: after the same first training, each update reads only its own week.">
  <style>.bmo-reads-all { fill: var(--muted); } .bmo-reads-new { fill: var(--accent); } .bmo-reads-first { fill: var(--surface); stroke: var(--muted); }</style>
  <!-- batch -->
  <text class="fig-text" x="8" y="12">batch</text>
  <text class="fig-note" x="292" y="12" text-anchor="end">retrained weekly, reads all</text>
  <rect class="bmo-reads-first" x="8.5" y="20.5" width="83" height="13" rx="2"/>
  <text class="fig-note" x="50" y="31" text-anchor="middle">train</text>
  <g data-count="4">
    <rect class="bmo-reads-all" x="8.5" y="38" width="133" height="14" rx="2" data-item/>
    <rect class="bmo-reads-all" x="8.5" y="56" width="183" height="14" rx="2" data-item/>
    <rect class="bmo-reads-all" x="8.5" y="74" width="233" height="14" rx="2" data-item/>
    <rect class="bmo-reads-all" x="8.5" y="92" width="283" height="14" rx="2" data-item/>
  </g>
  <!-- mini-batch -->
  <text class="fig-text" x="8" y="128">mini-batch</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">weekly, reads one week</text>
  <rect class="bmo-reads-first" x="8.5" y="136.5" width="83" height="13" rx="2"/>
  <text class="fig-note" x="50" y="147" text-anchor="middle">train</text>
  <g data-count="4">
    <rect class="bmo-reads-new" x="92.5" y="154" width="49" height="14" rx="2" data-item/>
    <rect class="bmo-reads-new" x="142.5" y="172" width="49" height="14" rx="2" data-item/>
    <rect class="bmo-reads-new" x="192.5" y="190" width="49" height="14" rx="2" data-item/>
    <rect class="bmo-reads-new" x="242.5" y="208" width="49" height="14" rx="2" data-item/>
  </g>
  <path class="fig-line" d="M8 232 H292 M8 229 V235 M92 229 V235 M142 229 V235 M192 229 V235 M242 229 V235 M292 229 V235"/>
  <text class="fig-note" x="50" y="246" text-anchor="middle">historical</text>
  <text class="fig-note" x="117" y="246" text-anchor="middle">week 1</text>
  <text class="fig-note" x="167" y="246" text-anchor="middle">week 2</text>
  <text class="fig-note" x="217" y="246" text-anchor="middle">week 3</text>
  <text class="fig-note" x="267" y="246" text-anchor="middle">week 4</text>
</svg>
```

```html figure=bmo-pieces
<svg viewBox="0 0 300 176" role="img" aria-label="20 training records as dots, fed through one pass three ways. Whole batch: one box round all 20, one adjustment after it. Pieces of 4: five boxes of four, an adjustment after each, 5 in all. One at a time: an adjustment after every record, 20 in all.">
  <style>.bmo-pieces-rec { fill: var(--muted); } .bmo-pieces-box { fill: none; stroke: var(--muted); } .bmo-pieces-adj { fill: var(--accent); }</style>
  <!-- whole batch -->
  <text class="fig-text" x="8" y="14">whole batch</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">1 adjustment</text>
  <rect class="bmo-pieces-box" x="9.25" y="28.5" width="270" height="19" rx="3"/>
  <g data-count="20">
    <circle class="bmo-pieces-rec" cx="16" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="29.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="43" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="56.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="70" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="83.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="97" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="110.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="124" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="137.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="151" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="164.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="178" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="191.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="205" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="218.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="232" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="245.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="259" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="272.5" cy="38" r="2.5" data-item/>
  </g>
  <g data-count="1">
    <rect class="bmo-pieces-adj" x="278" y="27" width="2.5" height="22" data-item/>
  </g>
  <!-- pieces of 4 -->
  <text class="fig-text" x="8" y="74">pieces of 4</text>
  <text class="fig-note" x="292" y="74" text-anchor="end">5 adjustments</text>
  <rect class="bmo-pieces-box" x="9.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="63.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="117.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="171.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="225.25" y="88.5" width="54" height="19" rx="3"/>
  <g data-count="20">
    <circle class="bmo-pieces-rec" cx="16" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="29.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="43" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="56.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="70" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="83.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="97" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="110.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="124" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="137.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="151" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="164.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="178" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="191.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="205" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="218.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="232" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="245.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="259" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="272.5" cy="98" r="2.5" data-item/>
  </g>
  <g data-count="5">
    <rect class="bmo-pieces-adj" x="62" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="116" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="170" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="224" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="278" y="87" width="2.5" height="22" data-item/>
  </g>
  <!-- one at a time -->
  <text class="fig-text" x="8" y="134">one at a time</text>
  <text class="fig-note" x="292" y="134" text-anchor="end">20 adjustments</text>
  <g data-count="20">
    <circle class="bmo-pieces-rec" cx="16" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="29.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="43" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="56.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="70" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="83.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="97" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="110.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="124" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="137.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="151" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="164.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="178" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="191.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="205" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="218.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="232" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="245.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="259" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="272.5" cy="158" r="2.5" data-item/>
  </g>
  <g data-count="20">
    <rect class="bmo-pieces-adj" x="21.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="35" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="48.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="62" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="75.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="89" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="102.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="116" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="129.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="143" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="156.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="170" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="183.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="197" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="210.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="224" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="237.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="251" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="264.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="278" y="147" width="2.5" height="22" data-item/>
  </g>
</svg>
```

```html figure=bmo-changes
<svg viewBox="0 0 300 222" role="img" aria-label="Three kinds of change. 1, same pattern: twelve new records on feature x, squares below the true cut-off at 40 and triangles above it, and the model cut-off at 40 too: keep the model. 2, pattern moves: the same records, but the true cut-off is now at 62, so the three records between 40 and 62 are squares that the model, still at 40, calls upper: three records wrong, update the model. 3, columns change: the columns are now x, device and class, with device new; the model has no input for it: build a new model.">
  <style>.bmo-changes-up { fill: var(--fg); } .bmo-changes-low { fill: var(--bg); stroke: var(--fg); } .bmo-changes-true { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; } .bmo-changes-model { fill: var(--accent); } .bmo-changes-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .bmo-changes-new { fill: var(--surface); stroke: var(--accent); }</style>
  <!-- 1 same pattern -->
  <text class="fig-text" x="8" y="14">1 same pattern</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">keep the model</text>
  <path class="fig-line" d="M16 44 H284"/>
  <g data-count="12">
    <rect class="bmo-changes-low" x="29.08" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="50.52" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="74.64" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="96.08" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="109.48" y="33" width="6" height="6" data-item/>
    <path class="bmo-changes-up" d="M139.28 32.95 L142.78 39.05 L135.78 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M158.04 32.95 L161.54 39.05 L154.54 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M171.44 32.95 L174.94 39.05 L167.94 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M195.56 32.95 L199.06 39.05 L192.06 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M214.32 32.95 L217.82 39.05 L210.82 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M243.8 32.95 L247.3 39.05 L240.3 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M265.24 32.95 L268.74 39.05 L261.74 39.05 Z" data-item/>
  </g>
  <path class="bmo-changes-true" d="M123.2 24 V44"/>
  <rect class="bmo-changes-model" x="121.7" y="46" width="3" height="12"/>
  <text class="fig-note" x="129.2" y="26">true cut-off</text>
  <text class="fig-note" x="129.2" y="56">model</text>
  <!-- 2 pattern moves -->
  <text class="fig-text" x="8" y="86">2 pattern moves</text>
  <text class="fig-note" x="292" y="86" text-anchor="end">update the model</text>
  <path class="fig-line" d="M16 116 H284"/>
  <g data-count="12">
    <rect class="bmo-changes-low" x="29.08" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="50.52" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="74.64" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="96.08" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="109.48" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-wrong" x="136.28" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-wrong" x="155.04" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-wrong" x="168.44" y="105" width="6" height="6" data-item/>
    <path class="bmo-changes-up" d="M195.56 104.95 L199.06 111.05 L192.06 111.05 Z" data-item/>
    <path class="bmo-changes-up" d="M214.32 104.95 L217.82 111.05 L210.82 111.05 Z" data-item/>
    <path class="bmo-changes-up" d="M243.8 104.95 L247.3 111.05 L240.3 111.05 Z" data-item/>
    <path class="bmo-changes-up" d="M265.24 104.95 L268.74 111.05 L261.74 111.05 Z" data-item/>
  </g>
  <path class="bmo-changes-true" d="M182.16 96 V116"/>
  <rect class="bmo-changes-model" x="121.7" y="118" width="3" height="12"/>
  <path class="fig-line" d="M127.2 124 H182.16 M182.16 121 V127"/>
  <text class="fig-text" x="154.68" y="138" text-anchor="middle">3 records wrong</text>
  <!-- 3 columns change -->
  <text class="fig-text" x="8" y="168">3 columns change</text>
  <text class="fig-note" x="292" y="168" text-anchor="end">build a new model</text>
  <rect class="fig-box" x="16.5" y="178.5" width="31" height="21"/>
  <text class="fig-note" x="32" y="193" text-anchor="middle">x</text>
  <rect class="bmo-changes-new" x="48.5" y="178.5" width="55" height="21"/>
  <text class="fig-note" x="76" y="193" text-anchor="middle">device</text>
  <rect class="fig-box" x="104.5" y="178.5" width="47" height="21"/>
  <text class="fig-note" x="128" y="193" text-anchor="middle">class</text>
  <text class="fig-note" x="16" y="216">the model has no input for it</text>
</svg>
```

```html figure=bmo-run
<svg viewBox="0 0 300 252" role="img" aria-label="One run of 120 days with fast drift and an update every 14 days. Top, the cut-offs: the true cut-off climbs in a straight dashed line from 40 to 82; the batch model stays flat at 40; the mini-batch model climbs in steps, one every 14 days, ending at 76; the online model, which can change after any record, drawn as a ring every 12 days, stays on the true cut-off. Bottom, accuracy from 50 to 100 percent: online stays near 100, mini-batch between 90 and 100, and batch falls from 100 to about 60.">
  <style>.bmo-run-true { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; } .bmo-run-batch { stroke: var(--muted); fill: none; } .bmo-run-mini { stroke: var(--accent); fill: none; stroke-width: 1.5; } .bmo-run-online { stroke: var(--fg); fill: none; } .bmo-run-ring { fill: var(--bg); stroke: var(--fg); }</style>
  <!-- top: the cut-offs -->
  <text class="fig-text" x="8" y="12">cut-off</text>
  <path class="fig-line" d="M36 18 V104 H288"/>
  <text class="fig-note" x="30" y="101.69" text-anchor="end">40</text>
  <path class="fig-line" d="M33 97.69 H36"/>
  <text class="fig-note" x="30" y="70.15" text-anchor="end">60</text>
  <path class="fig-line" d="M33 66.15 H36"/>
  <text class="fig-note" x="30" y="38.62" text-anchor="end">80</text>
  <path class="fig-line" d="M33 34.62 H36"/>
  <path class="bmo-run-true" d="M36 97.69 L38.1 97.69 L288 32.01"/>
  <path class="bmo-run-batch" d="M36 97.7 H288"/>
  <path class="bmo-run-mini" d="M36 97.7 H65.4 V94.5 H94.8 V87.67 H124.2 V79.03 H153.6 V70.61 H183 V63.52 H212.4 V55.51 H241.8 V47.87 H271.2 V40.42 H288"/>
  <g data-count="10">
    <circle class="bmo-run-ring" cx="61.2" cy="91.39" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="86.4" cy="84.3" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="111.6" cy="78.78" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="136.8" cy="71.68" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="162" cy="64.59" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="187.2" cy="59.07" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="212.4" cy="52.76" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="237.6" cy="44.87" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="262.8" cy="38.57" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="288" cy="32.26" r="2.5" data-item/>
  </g>
  <text class="fig-note" x="288" y="23.46" text-anchor="end">true cut-off</text>
  <text class="fig-note" x="156" y="58.59" text-anchor="end">online</text>
  <text class="fig-text" x="170.4" y="84.61">mini-batch</text>
  <text class="fig-note" x="288" y="92.7" text-anchor="end">batch</text>
  <!-- bottom: accuracy -->
  <text class="fig-text" x="8" y="132">accuracy</text>
  <path class="fig-line" d="M36 138 V222 H288"/>
  <text class="fig-note" x="30" y="146" text-anchor="end">100%</text>
  <path class="fig-line" d="M33 142 H36"/>
  <text class="fig-note" x="30" y="186" text-anchor="end">75%</text>
  <path class="fig-line" d="M33 182 H36"/>
  <text class="fig-note" x="30" y="226" text-anchor="end">50%</text>
  <path class="fig-line" d="M33 222 H36"/>
  <path class="bmo-run-batch" d="M36 142 L38.1 142.4 L40.2 143.2 L42.3 142.8 L44.4 144.8 L46.5 144.8 L48.6 145.2 L50.7 144.8 L52.8 145.6 L54.9 146.8 L57 148.8 L59.1 148.8 L61.2 146.4 L63.3 150.8 L65.4 149.6 L67.5 149.6 L69.6 148 L71.7 149.2 L73.8 153.2 L75.9 155.2 L78 154.4 L80.1 150.4 L82.2 152.4 L84.3 155.2 L86.4 153.2 L88.5 156.4 L90.6 162.8 L92.7 159.2 L94.8 159.2 L96.9 157.6 L99 158.8 L101.1 163.2 L103.2 161.6 L105.3 162.4 L107.4 159.2 L109.5 158 L111.6 164 L113.7 161.2 L115.8 160 L117.9 165.6 L120 160 L122.1 166 L124.2 164 L126.3 163.2 L128.4 165.6 L130.5 166 L132.6 176.4 L134.7 166 L136.8 169.6 L138.9 172 L141 164.8 L143.1 167.6 L145.2 171.2 L147.3 173.6 L149.4 176 L151.5 176.8 L153.6 171.6 L155.7 178.4 L157.8 178.4 L159.9 180 L162 177.2 L164.1 172.4 L166.2 174 L168.3 179.6 L170.4 174 L172.5 177.6 L174.6 176 L176.7 180.4 L178.8 181.2 L180.9 176 L183 180.8 L185.1 177.6 L187.2 181.6 L189.3 187.2 L191.4 183.6 L193.5 184 L195.6 186 L197.7 184.4 L199.8 190.4 L201.9 188.8 L204 180 L206.1 188.8 L208.2 189.6 L210.3 186.8 L212.4 183.6 L214.5 186.4 L216.6 190 L218.7 192.4 L220.8 193.6 L222.9 199.6 L225 186.8 L227.1 190.4 L229.2 195.2 L231.3 195.6 L233.4 195.6 L235.5 198 L237.6 196.4 L239.7 197.6 L241.8 190.4 L243.9 196.4 L246 194.4 L248.1 196 L250.2 199.6 L252.3 199.2 L254.4 202.4 L256.5 206.8 L258.6 202.4 L260.7 205.6 L262.8 200.4 L264.9 206 L267 208 L269.1 207.2 L271.2 202.8 L273.3 206.8 L275.4 197.6 L277.5 208.4 L279.6 213.6 L281.7 206.4 L283.8 210.4 L285.9 205.6"/>
  <path class="bmo-run-online" d="M36 142 L38.1 142.4 L40.2 142.8 L42.3 142 L44.4 142.4 L46.5 143.6 L48.6 142 L50.7 142.4 L52.8 142.4 L54.9 142.4 L57 142 L59.1 142.4 L61.2 142 L63.3 142.4 L65.4 142 L67.5 142.8 L69.6 142 L71.7 142 L73.8 142 L75.9 143.2 L78 142 L80.1 142.4 L82.2 142 L84.3 142.8 L86.4 142 L88.5 142.4 L90.6 142 L92.7 142.4 L94.8 142.8 L96.9 142.8 L99 142 L101.1 142.4 L103.2 142 L105.3 142.8 L107.4 142.8 L109.5 142 L111.6 142.4 L113.7 142.4 L115.8 142.4 L117.9 142.8 L120 142.4 L122.1 142.4 L124.2 142 L126.3 142.4 L128.4 142.4 L130.5 142 L132.6 142.4 L134.7 142.4 L136.8 142.8 L138.9 142.8 L141 142 L143.1 142.4 L145.2 142 L147.3 142.4 L149.4 142.4 L151.5 142.4 L153.6 142.4 L155.7 142 L157.8 142.4 L159.9 142.4 L162 142 L164.1 142.4 L166.2 142 L168.3 142.4 L170.4 142.4 L172.5 142 L174.6 142 L176.7 142.8 L178.8 142 L180.9 142.4 L183 142.4 L185.1 143.6 L187.2 143.6 L189.3 142 L191.4 142 L193.5 142.4 L195.6 142.4 L197.7 142.4 L199.8 142.4 L201.9 142 L204 142.4 L206.1 142 L208.2 142.4 L210.3 142 L212.4 142.8 L214.5 142.8 L216.6 142.4 L218.7 142.4 L220.8 142.4 L222.9 142.8 L225 142.4 L227.1 142 L229.2 142.4 L231.3 142.4 L233.4 142.4 L235.5 143.2 L237.6 142 L239.7 142.4 L241.8 142.4 L243.9 142.8 L246 142.4 L248.1 142.4 L250.2 142 L252.3 142.4 L254.4 142.4 L256.5 142.4 L258.6 142 L260.7 142.4 L262.8 142 L264.9 142.4 L267 142.4 L269.1 142.8 L271.2 142.4 L273.3 142.4 L275.4 142.4 L277.5 142 L279.6 142.4 L281.7 142.4 L283.8 143.6 L285.9 142.4"/>
  <path class="bmo-run-mini" d="M36 142 L38.1 142.4 L40.2 143.2 L42.3 142.8 L44.4 144.8 L46.5 144.8 L48.6 145.2 L50.7 144.8 L52.8 145.6 L54.9 146.8 L57 148.8 L59.1 148.8 L61.2 146.4 L63.3 150.8 L65.4 146.4 L67.5 146.8 L69.6 146.4 L71.7 146.4 L73.8 148.4 L75.9 150 L78 151.6 L80.1 148 L82.2 148.8 L84.3 152 L86.4 150 L88.5 151.6 L90.6 156.8 L92.7 157.2 L94.8 145.6 L96.9 147.2 L99 148.4 L101.1 150.8 L103.2 151.6 L105.3 151.2 L107.4 151.2 L109.5 151.2 L111.6 152.4 L113.7 153.2 L115.8 148 L117.9 158 L120 152.4 L122.1 156 L124.2 147.2 L126.3 146 L128.4 146 L130.5 147.2 L132.6 153.2 L134.7 151.6 L136.8 150 L138.9 148 L141 148 L143.1 148.8 L145.2 154 L147.3 152.8 L149.4 155.6 L151.5 155.2 L153.6 144.8 L155.7 149.2 L157.8 147.6 L159.9 146.8 L162 149.6 L164.1 148.4 L166.2 144.8 L168.3 149.2 L170.4 147.2 L172.5 151.2 L174.6 151.6 L176.7 152 L178.8 155.2 L180.9 151.2 L183 147.2 L185.1 145.6 L187.2 149.2 L189.3 147.2 L191.4 150.4 L193.5 148.4 L195.6 150.8 L197.7 150 L199.8 150.8 L201.9 152.4 L204 151.2 L206.1 152.8 L208.2 153.2 L210.3 152.8 L212.4 147.2 L214.5 148.8 L216.6 148 L218.7 150.8 L220.8 149.2 L222.9 150.8 L225 147.6 L227.1 148.4 L229.2 150.8 L231.3 151.6 L233.4 153.2 L235.5 150 L237.6 150 L239.7 152 L241.8 146.4 L243.9 146.8 L246 148.4 L248.1 148 L250.2 148.4 L252.3 147.6 L254.4 148.8 L256.5 152 L258.6 150.8 L260.7 152.8 L262.8 152.4 L264.9 154.4 L267 157.2 L269.1 152 L271.2 144.8 L273.3 148.8 L275.4 147.2 L277.5 146 L279.6 150.8 L281.7 148 L283.8 149.2 L285.9 151.2"/>
  <text class="fig-note" x="288" y="136" text-anchor="end">online</text>
  <text class="fig-text" x="288" y="170" text-anchor="end">mini-batch</text>
  <text class="fig-note" x="246" y="184.8" text-anchor="middle">batch</text>
  <text class="fig-note" x="36" y="236" text-anchor="middle">0</text>
  <path class="fig-line" d="M36 222 V225"/>
  <text class="fig-note" x="162" y="236" text-anchor="middle">60</text>
  <path class="fig-line" d="M162 222 V225"/>
  <text class="fig-note" x="288" y="236" text-anchor="end">120 days</text>
  <path class="fig-line" d="M288 222 V225"/>
</svg>
```

```html figure=bmo-labels
<svg viewBox="0 0 300 118" role="img" aria-label="Thirty-one columns, one per day from 30 days ago to today. The filled part of each column is the share of that day's payments whose right answer is known: nearly all for the oldest days, falling to none for today. The shape is made up.">
  <style>.bmo-labels-day { fill: none; stroke: var(--muted); } .bmo-labels-known { fill: var(--muted); }</style>
  <text class="fig-text" x="16" y="20">answer known</text>
  <text class="fig-text" x="284" y="20" text-anchor="end">not known yet</text>
  <g data-count="31">
    <rect class="bmo-labels-day" x="16.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="16" y="30.43" width="6" height="63.57"/>
    <rect class="bmo-labels-day" x="25.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="24.8" y="30.51" width="6" height="63.49"/>
    <rect class="bmo-labels-day" x="34.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="33.6" y="30.6" width="6" height="63.4"/>
    <rect class="bmo-labels-day" x="42.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="42.4" y="30.71" width="6" height="63.29"/>
    <rect class="bmo-labels-day" x="51.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="51.2" y="30.84" width="6" height="63.16"/>
    <rect class="bmo-labels-day" x="60.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="60" y="30.99" width="6" height="63.01"/>
    <rect class="bmo-labels-day" x="69.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="68.8" y="31.17" width="6" height="62.83"/>
    <rect class="bmo-labels-day" x="78.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="77.6" y="31.38" width="6" height="62.62"/>
    <rect class="bmo-labels-day" x="86.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="86.4" y="31.64" width="6" height="62.36"/>
    <rect class="bmo-labels-day" x="95.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="95.2" y="31.93" width="6" height="62.07"/>
    <rect class="bmo-labels-day" x="104.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="104" y="32.28" width="6" height="61.72"/>
    <rect class="bmo-labels-day" x="113.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="112.8" y="32.7" width="6" height="61.3"/>
    <rect class="bmo-labels-day" x="122.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="121.6" y="33.19" width="6" height="60.81"/>
    <rect class="bmo-labels-day" x="130.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="130.4" y="33.76" width="6" height="60.24"/>
    <rect class="bmo-labels-day" x="139.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="139.2" y="34.45" width="6" height="59.55"/>
    <rect class="bmo-labels-day" x="148.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="148" y="35.25" width="6" height="58.75"/>
    <rect class="bmo-labels-day" x="157.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="156.8" y="36.21" width="6" height="57.79"/>
    <rect class="bmo-labels-day" x="166.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="165.6" y="37.33" width="6" height="56.67"/>
    <rect class="bmo-labels-day" x="174.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="174.4" y="38.66" width="6" height="55.34"/>
    <rect class="bmo-labels-day" x="183.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="183.2" y="40.23" width="6" height="53.77"/>
    <rect class="bmo-labels-day" x="192.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="192" y="42.09" width="6" height="51.91"/>
    <rect class="bmo-labels-day" x="201.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="200.8" y="44.28" width="6" height="49.72"/>
    <rect class="bmo-labels-day" x="210.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="209.6" y="46.87" width="6" height="47.13"/>
    <rect class="bmo-labels-day" x="218.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="218.4" y="49.93" width="6" height="44.07"/>
    <rect class="bmo-labels-day" x="227.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="227.2" y="53.54" width="6" height="40.46"/>
    <rect class="bmo-labels-day" x="236.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="236" y="57.81" width="6" height="36.19"/>
    <rect class="bmo-labels-day" x="245.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="244.8" y="62.86" width="6" height="31.14"/>
    <rect class="bmo-labels-day" x="254.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="253.6" y="68.82" width="6" height="25.18"/>
    <rect class="bmo-labels-day" x="262.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="262.4" y="75.86" width="6" height="18.14"/>
    <rect class="bmo-labels-day" x="271.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="271.2" y="84.17" width="6" height="9.83"/>
    <rect class="bmo-labels-day" x="280.5" y="30.5" width="5" height="63" data-item/>
  </g>
  <path class="fig-line" d="M16 98 H284"/>
  <text class="fig-note" x="16" y="112">30 days ago</text>
  <text class="fig-note" x="284" y="112" text-anchor="end">today</text>
</svg>
```

```html figure=bmo-newclass
<svg viewBox="0 0 300 262" role="img" aria-label="Two panels with the same payments on two features. Squares, class A, genuine, sit on the left; triangles, class B, fraud, on the right; four payments of a new kind of fraud sit in the middle. An update: the new payments are labelled B, and the boundary moves from its old place, dashed, to the left of them. A new class: the new payments are diamonds, class C, and a new model with three classes has two boundaries, A, then C, then B.">
  <style>.bmo-newclass-a { fill: var(--bg); stroke: var(--fg); } .bmo-newclass-b { fill: var(--fg); } .bmo-newclass-c { fill: var(--accent); } .bmo-newclass-old { stroke: var(--muted); stroke-dasharray: 4 3; fill: none; }</style>
  <!-- panel 1 -->
  <text class="fig-text" x="8" y="14">an update</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">the boundary moves</text>
  <g data-count="6">
    <rect class="bmo-newclass-a" x="32.5" y="42.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="56.5" y="72.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="72.5" y="36.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="90.5" y="62.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="48.5" y="88.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="78.5" y="90.5" width="7" height="7" data-item/>
  </g>
  <g data-count="5">
    <path class="bmo-newclass-b" d="M222 40.09 L226.5 47.91 L217.5 47.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M246 68.08 L250.5 75.92 L241.5 75.92 Z" data-item/>
    <path class="bmo-newclass-b" d="M266 42.09 L270.5 49.91 L261.5 49.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M232 90.08 L236.5 97.92 L227.5 97.92 Z" data-item/>
    <path class="bmo-newclass-b" d="M272 86.08 L276.5 93.92 L267.5 93.92 Z" data-item/>
  </g>
  <g data-count="4">
    <path class="bmo-newclass-c" d="M140 44.09 L144.5 51.91 L135.5 51.91 Z" data-item/>
    <path class="bmo-newclass-c" d="M152 70.08 L156.5 77.92 L147.5 77.92 Z" data-item/>
    <path class="bmo-newclass-c" d="M136 82.08 L140.5 89.92 L131.5 89.92 Z" data-item/>
    <path class="bmo-newclass-c" d="M160 92.08 L164.5 99.92 L155.5 99.92 Z" data-item/>
  </g>
  <path class="bmo-newclass-old" d="M196 24 L176 108"/>
  <path class="fig-line fig-focus" d="M128 24 L108 108"/>
  <text class="fig-note" x="198" y="34">old</text>
  <text class="fig-note" x="110" y="34" text-anchor="end">moved</text>
  <text class="fig-note" x="8" y="122">A genuine</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">B fraud</text>
  <text class="fig-text" x="150" y="122" text-anchor="middle">new fraud, as B</text>
  <!-- panel 2 -->
  <text class="fig-text" x="8" y="146">a new class</text>
  <text class="fig-note" x="292" y="146" text-anchor="end">a new model, 3 classes</text>
  <g data-count="6">
    <rect class="bmo-newclass-a" x="32.5" y="174.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="56.5" y="204.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="72.5" y="168.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="90.5" y="194.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="48.5" y="220.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="78.5" y="222.5" width="7" height="7" data-item/>
  </g>
  <g data-count="5">
    <path class="bmo-newclass-b" d="M222 172.09 L226.5 179.91 L217.5 179.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M246 200.09 L250.5 207.91 L241.5 207.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M266 174.09 L270.5 181.91 L261.5 181.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M232 222.09 L236.5 229.91 L227.5 229.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M272 218.09 L276.5 225.91 L267.5 225.91 Z" data-item/>
  </g>
  <g data-count="4">
    <path class="bmo-newclass-c" d="M140 175.8 L144.2 180 L140 184.2 L135.8 180 Z" data-item/>
    <path class="bmo-newclass-c" d="M152 201.8 L156.2 206 L152 210.2 L147.8 206 Z" data-item/>
    <path class="bmo-newclass-c" d="M136 213.8 L140.2 218 L136 222.2 L131.8 218 Z" data-item/>
    <path class="bmo-newclass-c" d="M160 223.8 L164.2 228 L160 232.2 L155.8 228 Z" data-item/>
  </g>
  <path class="fig-line" d="M128 156 L108 240"/>
  <path class="fig-line" d="M196 156 L176 240"/>
  <text class="fig-note" x="8" y="254">A genuine</text>
  <text class="fig-note" x="292" y="254" text-anchor="end">B fraud</text>
  <text class="fig-text" x="150" y="254" text-anchor="middle">C new kind</text>
</svg>
```
