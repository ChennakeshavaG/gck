---
title: "[Draft] Batch, mini-batch and online learning"
date: 2026-10-31
description: "A model can be trained once and then left unchanged, updated on a schedule, or updated with every new record. Which of the three suits a problem depends mostly on how fast the pattern in its data changes."
---

A model is trained on the data available at one moment, but in most systems new data keeps arriving after that: new emails, new card payments, new share prices. Batch, mini-batch and online learning are three ways of using training data over time, and so three ways of handling that new data. In batch learning, the model is trained once on all the data available and then left unchanged. In mini-batch learning, it is updated at regular intervals with the data gathered since the last update. In online learning, it is updated with each new record as it arrives.

How a method uses its training data over time is one way of sorting learning methods. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) sorts them another way, by what the data holds: answers, no answers, or rewards. The two ways of sorting are independent, so a supervised model can be trained in any of the three ways described here. [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) gives a third way of sorting.

## Batch learning: train once, then freeze

In **batch learning**, the model is trained on all the training data available at once. Before training starts, the data is split into a training set and a test set. The model learns from the training set, and the test set is kept back to check it at the end; [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) explains why. "All the data" here means all of the training set, with nothing in it held back.

Training is seldom done only once. The first model is rarely the best one, so a person changes the settings that are chosen before training (the hyperparameters, which the same post explains), trains the model again, checks the result, and repeats until the results are good enough. Each of these runs reads all the training data again. Suppose there is 50 GB of training data and one run takes three hours: trying twenty settings then takes 60 hours of computing. Every later change, even a small one, means another full run over all the data.

Because it is so costly, batch training is done **offline**: away from the live system, before the model is put into use. When the results are good, the model is frozen, which means its learned numbers no longer change, and it is launched into production. From then on it learns nothing more. It only gives answers for the new records it is shown.

A batch model can still take in new data, but only by being trained again from scratch on the old and the new data together, checked, and swapped in for the old model. Some systems do this on a schedule, every night or every week. [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) shows this loop for a spam filter: new data is added, the model is trained again, and the loop can be automated. Each turn of the loop is a full training run.

Batch learning suits problems whose pattern stays the same over time. A model that reads handwritten digits is an example: a 7 written next year looks like a 7 written last year, so a model trained once keeps working. Batch learning does not suit live data that changes quickly, such as share prices. A model frozen last month knows nothing of what has happened since, and training it again on everything each time the market moves costs too much.

## When new data keeps arriving

When data flows in all the time and the patterns in it change, the model has to keep learning after it is launched. There are two ways to do that.

In **mini-batch learning**, new data is collected for a period, such as a day, a week or a fortnight. At the end of the period, all the records collected are treated as one batch, and the model is updated with that batch. Then collection starts again. The length of the period is the designer's choice. No fixed amount of data makes a mini-batch: the period is chosen from how fast the pattern changes and how much data a period brings in.

In **online learning**, also called **incremental learning**, each new record is fed to the model as it arrives, and the model changes a little with each one. Learning becomes a continuous process.

Both change the model's parameters, the numbers it learned in training ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) shows what they are). The only difference between the two is when the updates happen. Mini-batch learning updates the model periodically, and online learning updates it with every record.

```figure
timelines
Three ways to handle new data after the first training run. Small dots are new records arriving; a highlighted mark is a moment when the model is updated.
```

The three work like three ways of processing records in a data pipeline. Batch learning is like a batch job that reads the whole table each time it runs. Mini-batch learning is like a scheduled job that picks up only the records added since its last run. Online learning is like a stream processor that handles each record as it arrives and keeps a running state; here the running state is the model.

Every timeline in the figure starts in the same way, with a first model trained on historical data. A fraud detection model has to be trained on past transactions before it can judge the first new one, and that is as true of an online model as of a batch one. The first model is always trained on the data already held, usually by batch training. Only after launch does it carry on as a batch, mini-batch or online model. The three names describe what happens after that first training run.

## Two meanings of "mini-batch"

The word "mini-batch" is used in two senses. When later weeks train models step by step, they use the second.

The first sense is an update schedule for a model in use, as described so far. A batch is the data of one period, and its size is however many records arrived in that period.

The second sense is about a single training run. Many models are trained step by step: the learning algorithm looks at some of the training data, adjusts the model a little, and repeats. In this sense, batch learning adjusts the model once, after reading all the training data. Mini-batch learning cuts the training data into small pieces and adjusts the model after each piece. Online learning adjusts it after every single record. A common default size for a piece is 32 records. That is only a default: pieces from a few records to many thousands are used.

```figure
pieces
The second sense: the same 100 records fed through one training run in three ways. Each highlighted mark is a moment when the model is adjusted.
```

Cutting the training data into pieces also lets a model learn from a data set too large for the memory of one machine. The data is chopped into pieces, and the pieces are fed to the learning algorithm one after another, offline. All the data exists from the start; it is fed in pieces only because it does not fit in memory at once.

The short definition often given for the three terms fits both senses: batch learning uses all the available data at a time during training, mini-batch learning uses a subset of it at a time, and online learning uses a single record at a time. Which sense is meant has to be read from the context. A period of time, such as "every week", points to the first; a number of records, such as "32 per batch", points to the second.

| | First sense: an update schedule | Second sense: inside one training run |
| --- | --- | --- |
| When it happens | After the model is launched | While the model is being trained |
| What a batch is | The records of one period, such as a week | A small piece of the training data |
| Size of a batch | However many records arrived in the period | Chosen in advance; 32 is a common default |
| How often the model changes | Once per period | After every piece |

## What changes, and what stays the same

New data arrives in almost every system, so "the data keeps changing" needs pinning down. Three different things can change, and each calls for a different response.

1. New records arrive that follow the same pattern as the old ones. The handwritten digits are like this. A frozen model keeps working, and more data only refines it.
2. The pattern changes while the features stay the same. The model sees the same columns as before, but the relation between those columns and the right answer has moved. This is the case that mini-batch and online learning are for.
3. The features themselves change: a new column is added, or one stops being recorded. The model was built for the old set of columns, so a new model has to be built and trained, whatever the update schedule.

**Concept drift** is the name for the second case: a change over time in the relation between the features and the answer. A model trained before the drift keeps giving the answers that were right before it, so its results get worse although every new record has the same columns as the old ones.

A share price model shows it. Its features are fixed when it is designed, for example recent prices and trading volumes. When a prominent politician makes a statement, the market reacts, and the patterns the model learned from past prices stop holding as well as they did. The statement itself is not one of the features. The model does not read it, and the step that turns raw data into features (feature extraction, which [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains) stays the same. Only the pattern in the market data changes. Spam and fraud drift in the same way, because spammers and fraudsters change their methods once the old ones get caught.

Concept drift also breaks an assumption met in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): that the new records a model meets after training come from the same distribution as the records it was trained on. [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) explains that assumption.

How fast the data changes is a rough guide to the approach. Reference data that rarely changes, such as the facts in a textbook, suits batch learning. Transaction data that keeps flowing in often needs mini-batch or online learning. What decides it is whether the pattern drifts. Transactions arrive every second, but if the pattern behind them holds, a batch model trained again now and then is enough.

The demo below shows concept drift and the three ways of handling it, on made-up data. Each record has one feature, $x$, between 0 and 100, and belongs to one of two classes: the upper class when $x$ is above a cut-off, and the lower class otherwise. A cut-off on one feature is the simplest kind of classifier, and [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) calls it a threshold. Each day 400 records arrive, for 120 days, and the true cut-off moves at the speed you choose.

On day 0, three models start from the same first model, trained on 30 days of earlier records. The batch model is never changed. The mini-batch model is fitted again to the records gathered since its last update, every 7, 14 or 30 days. The online model moves its cut-off a small step towards each record it gets wrong. The strip at the top shows some of the day's records (filled dots for the upper class, rings for the lower), the true cut-off as a dashed line, and each model's cut-off as a mark below. The chart shows, for each day, the share of that day's records each model got right, which is its accuracy.

The demo starts with fast drift. The batch model falls further behind every day. The mini-batch model drops between updates and jumps back at each one. The online model follows the cut-off closely. Tap "30 days" and the mini-batch model's drops grow deeper; tap "7 days" and they shrink. Tap "none" and the true cut-off stays still: the three models stay level near 100 percent, because with no drift a model trained once keeps working.

```js canvas title="Three models while the pattern drifts" size=340x438
// A made-up stream of records with one feature, x, from 0 to 100.
// A record is in the upper class when x is above the true cut-off.
var PER_DAY = 400;      // records arriving each day
var DAYS = 120;         // length of a run
var START = 40;         // the true cut-off on day 0
var STEP = 0.5;         // how far the online model moves after a mistake
var FRAMES_PER_DAY = 4; // animation speed

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#2a2d3a', EDGE = '#454a5c';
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

// The buttons, two rows of three.
var buttons = [];
[0, 1, 2].forEach(function (i) {
  buttons.push({ row: 0, i: i, x: 92 + i * 82, y: 6, w: 76, h: 34 });
  buttons.push({ row: 1, i: i, x: 92 + i * 82, y: 46, w: 76, h: 34 });
});

// The state of one run.
var day, batchCut, miniCut, onlineCut, gathered, history, today, wait, tick = 0;

function trueCut(d) { return START + drifts[drift].speed * d; }

// One day's records, labelled by a given cut-off.
function makeRecords(cut) {
  var list = [];
  for (var i = 0; i < PER_DAY; i++) {
    var x = Math.random() * 100;
    list.push({ x: x, upper: x > cut, jitter: Math.random() });
  }
  return list;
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

function reset() {
  // The first model: fitted to 30 days of earlier records, before any drift.
  var past = [];
  for (var d = 0; d < 30; d++) past = past.concat(makeRecords(START));
  batchCut = miniCut = onlineCut = fit(past);
  day = 0;
  gathered = [];
  history = [];
  today = past.slice(0, 60);
  wait = 0;
}

// One day passes.
function step() {
  var records = makeRecords(trueCut(day));
  var row = { batch: score(records, batchCut), mini: score(records, miniCut) };
  // The online model answers each record, then learns from it.
  var right = 0;
  records.forEach(function (r) {
    var saysUpper = r.x > onlineCut;
    if (saysUpper === r.upper) { right++; return; }
    onlineCut += saysUpper ? STEP : -STEP; // move towards the record
  });
  row.online = right / records.length;
  history.push(row);
  // The mini-batch model gathers the records, and at the end of each
  // period is fitted again to the records of that period.
  gathered = gathered.concat(records);
  if ((day + 1) % periods[period] === 0) {
    miniCut = fit(gathered);
    gathered = [];
  }
  today = records.slice(0, 60);
  day++;
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var b = buttons.find(function (b) {
    return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (b.row === 0) drift = b.i; else period = b.i;
  reset();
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

  // The buttons, with labels for their rows.
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('drift', 8, 23);
  ctx.font = '11px monospace';
  ctx.fillText('mini-batch', 8, 57);
  ctx.fillText('every', 8, 70);
  ctx.textAlign = 'center';
  ctx.font = '12px monospace';
  buttons.forEach(function (b) {
    var on = b.row === 0 ? b.i === drift : b.i === period;
    ctx.fillStyle = on ? CHOSEN : BACK;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = on ? TEXT : EDGE;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
    ctx.fillStyle = on ? TEXT : DIM;
    var label = b.row === 0 ? drifts[b.i].label : periods[b.i] + ' days';
    ctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 1);
  });

  // The strip: some of today's records, the true cut-off, each model's cut-off.
  var A0 = 20, A1 = 320;
  function sx(x) { return A0 + x / 100 * (A1 - A0); }
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('day ' + day + ' of ' + DAYS, 8, 98);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.font = '11px monospace';
  ctx.fillText('dashed: true cut-off', A1, 98);
  ctx.strokeStyle = EDGE;
  line(A0, 146, A1, 146);
  today.forEach(function (r) {
    ctx.beginPath();
    ctx.arc(sx(r.x), 112 + r.jitter * 28, 2.5, 0, Math.PI * 2);
    if (r.upper) { ctx.fillStyle = TEXT; ctx.fill(); }
    else { ctx.strokeStyle = DIM; ctx.stroke(); }
  });
  // The true cut-off as a dashed line, drawn under the models' marks.
  ctx.strokeStyle = TEXT;
  ctx.setLineDash([4, 3]);
  var c = sx(trueCut(Math.max(0, day - 1)));
  line(c, 106, c, 194);
  ctx.setLineDash([]);
  var lanes = [
    { name: 'batch', cut: batchCut, colour: BATCH, y: 160 },
    { name: 'mini-batch', cut: miniCut, colour: MINI, y: 174 },
    { name: 'online', cut: onlineCut, colour: ONLINE, y: 188 },
  ];
  ctx.textAlign = 'left';
  ctx.font = '10px monospace';
  ctx.lineWidth = 3;
  lanes.forEach(function (lane) {
    ctx.fillStyle = lane.colour;
    ctx.fillText(lane.name, 8, lane.y);
    ctx.strokeStyle = lane.colour;
    line(sx(lane.cut), lane.y - 5, sx(lane.cut), lane.y + 5);
  });
  ctx.lineWidth = 1;

  // The chart: share of each day's records that each model got right.
  var L = 44, R = 326, T = 234, B = 400;
  function cx(d) { return L + d / DAYS * (R - L); }
  function cy(a) { return B - (Math.max(0.5, a) - 0.5) / 0.5 * (B - T); }
  ctx.fillStyle = DIM;
  ctx.font = '11px monospace';
  ctx.fillText("share of the day's records right", 8, 208);
  ctx.font = '10px monospace';
  ctx.strokeStyle = GRID;
  [0.5, 0.6, 0.7, 0.8, 0.9, 1].forEach(function (a) {
    line(L, cy(a), R, cy(a));
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(a * 100) + '%', L - 6, cy(a));
  });
  ctx.textAlign = 'center';
  [0, 30, 60, 90, 120].forEach(function (d) { ctx.fillText(String(d), cx(d), B + 12); });
  ctx.textAlign = 'right';
  ctx.fillText('day', R, B + 28);
  ctx.lineWidth = 2;
  ['batch', 'mini', 'online'].forEach(function (key, k) {
    if (history.length < 2) return;
    ctx.strokeStyle = lanes[k].colour;
    ctx.beginPath();
    history.forEach(function (row, d) {
      if (d === 0) ctx.moveTo(cx(d), cy(row[key]));
      else ctx.lineTo(cx(d), cy(row[key]));
    });
    ctx.stroke();
  });
  ctx.lineWidth = 1;

  // Today's share for each model, as a legend.
  var last = history[history.length - 1];
  ctx.textAlign = 'left';
  ctx.font = '11px monospace';
  [['batch', 'batch', 44], ['mini-batch', 'mini', 128], ['online', 'online', 238]].forEach(function (item, k) {
    ctx.fillStyle = lanes[k].colour;
    var value = last ? ' ' + Math.round(last[item[1]] * 100) + '%' : '';
    ctx.fillText(item[0] + value, item[2], 222);
  });
}

function frame() {
  tick++;
  if (day < DAYS) {
    if (tick % FRAMES_PER_DAY === 0) step();
  } else if (++wait > 150) {
    reset(); // hold the finished chart for a moment, then start again
  }
  draw();
  requestAnimationFrame(frame);
}

reset();
draw();
requestAnimationFrame(frame);
```

Two things in real systems favour the slower schedules, and the demo leaves both out. In many real systems the right answer for a record comes days later, while the demo gives every record its correct class at once. Real updates and training runs also take computing time and need checking, while in the demo they cost nothing.

## Choosing an approach for a problem

Most problems can be handled with any of the three approaches, and the right choice depends on what the system is for. Four things decide it:

- How fast the pattern changes. With no drift, batch learning is enough. The faster the drift, the more often the model needs updating.
- How often new labelled data arrives. An update needs records with their right answers. If answers arrive once a fortnight, updating every hour has nothing new to learn from.
- What an update or a training run costs, in computing time and in checking that the new model is still good.
- What a stale model costs: fraud missed, spam let through, poor recommendations.

**Try it.** Decide which approach suits each of these before reading the answers.

1. Predicting share prices.
2. Filtering spam email.
3. Recommending what to watch next on a video streaming service.
4. Detecting fraud in card payments.
5. Recommending things in general: films and books, or shares to buy.

> **Answers.**
>
> 1. Online. Prices change by the second, and the pattern behind them shifts quickly, for example after a public statement. The right answer for each prediction, the actual next price, arrives moments later, so the model can learn from every record as it comes.
> 2. Mini-batch, with an update every day or so; batch training repeated on a schedule also works. Spammers change their wording to get past filters, so the pattern drifts, but slowly, over days. New labels come from users marking mail as spam. [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) describes why a spam filter lags behind new tricks.
> 3. Mostly mini-batch, with online updates where the recommendations must react at once. The word "streaming" in "streaming service" describes how the video is delivered, and says nothing about how the model learns. A viewer's tastes change slowly, so a model updated on a schedule covers most of the need. Reacting within minutes to what someone has just watched needs online updates.
> 4. Mini-batch at least, and online where the cost of a missed fraud justifies it. Fraud patterns change as fraudsters adapt. The next section goes into the details.
> 5. It depends on what is recommended. Tastes in films and books change slowly, so batch or mini-batch learning is enough. Share prices change quickly, so share recommendations need mini-batch or online learning.

## Fraud detection, and a new kind of fraud

Fraud detection is the hardest of the five to place, because several separate questions meet in it.

The reason to update a fraud model often is concept drift. Fraudsters change their methods once the old ones get caught, so a model trained last year misses this year's tricks.

Fraud is also rare, so new examples of it arrive slowly. Suppose one card payment in 50,000 is a fraud. A bank that handles a million card payments a day then sees about $1{,}000{,}000 / 50{,}000 = 20$ frauds a day. A fraud is often confirmed only when the customer reports it, which can be days or weeks later, and even a genuine payment is known to be genuine only after time passes with no complaint. Whatever the schedule, the model can learn only from payments whose answer is known, and for fraud those answers come in slowly.

How often to update is then a matter of cost. For one company, each fraud may be so costly that learning from every newly confirmed case at once is worth it. For another, a weekly update is enough. Each company trains its fraud model on its own data and weighs its own costs, so two companies can rightly choose differently for what looks like the same problem.

How many false alarms a company will accept is a separate question. A false positive, here a genuine payment flagged as fraud, is explained in [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). A fraud model usually gives each payment a score, and a payment is flagged when its score is above a cut-off. A company that would rather check a hundred genuine payments than miss one fraud sets that cut-off low, so that more payments are flagged. That choice decides how many payments are flagged. It does not decide how often the model learns.

A model trained on historical data sorts payments into the classes it was trained with, say genuine (A) and fraud (B). When a new kind of fraud appears, the question is whether the model can learn to put it into a new class, C. No update schedule makes that possible, because a classifier can only give the classes it was trained with. Mini-batch and online updates move the decision boundary between A and B (the border between the regions given one class and the other, explained in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)), but they cannot add a class. Two cases follow:

- If the new kind of fraud only needs to be caught as fraud, updates can teach the existing model to call it B, once labelled examples of it arrive.
- If it must be told apart as a class of its own, labelled examples of C have to be collected, and a new model trained with three classes.

Until then, a new kind of fraud is often caught by anomaly detection: a method that, without labels, flags payments unlike anything seen before. It is a kind of unsupervised learning, which [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) introduces. A person reviews the flagged payments, and those confirmed as fraud become the labelled examples that the classifier needs.

## What to remember

- Batch learning trains on all the training data at once, offline, and the launched model does not learn after that. Taking in new data means another full training run.
- Mini-batch learning, in the update sense, updates a launched model at regular intervals with the data gathered since the last update. Online (incremental) learning updates it with every new record.
- All three start from a first model trained on historical data.
- "Mini-batch" also means a small piece of the training data inside one training run, often 32 records. Later weeks use this sense.
- Concept drift is a change over time in the relation between the features and the answer. It is the reason for mini-batch and online learning. New records that follow the old pattern need no update, and new features need a new model.
- The choice depends on how fast the pattern drifts, how often labelled data arrives, what an update costs, and what a stale model costs.
- Updates move a classifier's decision boundary. They cannot add a new class.

## Test yourself

1. A model reads the amounts handwritten on bank cheques. Which approach suits it, and why?
2. A shop's demand forecast was trained by batch learning a year ago. Its columns are unchanged, but its errors have grown month by month. What has most likely happened, and what would you change?
3. A bank adds a new column to its payment records: the type of device used for the payment. Can its online fraud model start using the column through its normal updates?
4. One sentence says "the model is updated with a mini-batch every Sunday". Another says "training uses mini-batches of 64". Which sense of mini-batch does each use?

> **Answers.**
>
> 1. Batch learning. The way people write digits does not change from year to year, so the pattern does not drift, and a model trained once keeps working.
> 2. Concept drift: the relation between the features and the demand has changed since the model was trained. Train it again on recent data, and from then on update it regularly: every week with mini-batch learning, or online if new sales figures arrive all the time.
> 3. In general, no. The model was built for the old set of columns, and its updates adjust only the parameters it already has. A new model has to be built and trained with the new column included.
> 4. The first uses the update-schedule sense: the batch is a week's records. The second uses the training sense: the training data is cut into pieces of 64 records, and the model is adjusted after each piece.

## Figures

```html figure=timelines
<svg viewBox="0 0 360 294" role="img" aria-label="Three timelines, each starting with a first training run on historical data. Batch: new records arrive along the line and the model never changes. Mini-batch: new records arrive, and the model is updated at regular intervals with the records gathered since the last update. Online: the model is updated with every new record.">
  <style>
    .timelines-rec { fill: var(--muted); }
    .timelines-upd { fill: var(--accent); }
    .timelines-mark { stroke-width: 2; }
  </style>
  <defs>
    <marker id="timelines-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
    <pattern id="timelines-recs" x="74" y="0" width="10" height="8" patternUnits="userSpaceOnUse">
      <circle class="timelines-rec" cx="5" cy="4" r="1.6"/>
    </pattern>
    <pattern id="timelines-upds" x="74" y="0" width="10" height="8" patternUnits="userSpaceOnUse">
      <circle class="timelines-upd" cx="5" cy="4" r="2.2"/>
    </pattern>
  </defs>
  <text class="fig-text" x="10" y="12">Batch: train once, then freeze</text>
  <text class="fig-note" x="344" y="26" text-anchor="end">time</text>
  <rect class="fig-box fig-focus" x="10" y="23" width="56" height="26" rx="4"/>
  <text class="fig-text" x="38" y="40" text-anchor="middle">train</text>
  <path class="fig-line" d="M66 36 H344" marker-end="url(#timelines-arrow)"/>
  <rect x="74" y="32" width="262" height="8" fill="url(#timelines-recs)"/>
  <text class="fig-note" x="10" y="66">the model never changes; it only gives answers</text>
  <text class="fig-text" x="10" y="108">Mini-batch: update on a schedule</text>
  <rect class="fig-box fig-focus" x="10" y="119" width="56" height="26" rx="4"/>
  <text class="fig-text" x="38" y="136" text-anchor="middle">train</text>
  <path class="fig-line" d="M66 132 H344" marker-end="url(#timelines-arrow)"/>
  <rect x="74" y="128" width="262" height="8" fill="url(#timelines-recs)"/>
  <path class="fig-line fig-focus timelines-mark" d="M136 121 V143 M206 121 V143 M276 121 V143"/>
  <path class="fig-line" d="M76 148 V152 H132 V148"/>
  <text class="fig-note" x="104" y="164" text-anchor="middle">one period</text>
  <text class="fig-note" x="10" y="182">each update uses the records since the last one</text>
  <text class="fig-text" x="10" y="204">Online: update with every record</text>
  <rect class="fig-box fig-focus" x="10" y="215" width="56" height="26" rx="4"/>
  <text class="fig-text" x="38" y="232" text-anchor="middle">train</text>
  <path class="fig-line" d="M66 228 H344" marker-end="url(#timelines-arrow)"/>
  <rect x="74" y="224" width="262" height="8" fill="url(#timelines-upds)"/>
  <text class="fig-note" x="10" y="258">every new record changes the model a little</text>
  <text class="fig-note" x="10" y="286">train: the first model, from historical data</text>
</svg>
```

```html figure=pieces
<svg viewBox="0 0 360 236" role="img" aria-label="100 records fed through one training run in three ways: as one batch with one adjustment at the end, as ten mini-batches of 10 with an adjustment after each, and one record at a time with an adjustment after every record.">
  <style>
    .pieces-dot { fill: var(--accent); }
  </style>
  <defs>
    <pattern id="pieces-ticks" x="10" y="0" width="3.4" height="24" patternUnits="userSpaceOnUse">
      <path class="fig-line fig-focus" d="M1.7 0 V24"/>
    </pattern>
  </defs>
  <text class="fig-text" x="10" y="14">Batch: all 100 records at once</text>
  <rect class="fig-box" x="10" y="22" width="340" height="24" rx="3"/>
  <text class="fig-note" x="180" y="38" text-anchor="middle">100 records</text>
  <circle class="pieces-dot" cx="350" cy="55" r="3"/>
  <text class="fig-note" x="342" y="59" text-anchor="end">1 adjustment</text>
  <text class="fig-text" x="10" y="92">Mini-batch: ten pieces of 10</text>
  <rect class="fig-box" x="10" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="44" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="78" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="112" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="146" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="180" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="214" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="248" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="282" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="316" y="100" width="34" height="24" rx="3"/>
  <text class="fig-note" x="25.5" y="116" text-anchor="middle">10</text>
  <text class="fig-note" x="59.5" y="116" text-anchor="middle">10</text>
  <text class="fig-note" x="93.5" y="116" text-anchor="middle">10</text>
  <circle class="pieces-dot" cx="41" cy="133" r="3"/>
  <circle class="pieces-dot" cx="75" cy="133" r="3"/>
  <circle class="pieces-dot" cx="109" cy="133" r="3"/>
  <circle class="pieces-dot" cx="143" cy="133" r="3"/>
  <circle class="pieces-dot" cx="177" cy="133" r="3"/>
  <circle class="pieces-dot" cx="211" cy="133" r="3"/>
  <circle class="pieces-dot" cx="245" cy="133" r="3"/>
  <circle class="pieces-dot" cx="279" cy="133" r="3"/>
  <circle class="pieces-dot" cx="313" cy="133" r="3"/>
  <circle class="pieces-dot" cx="350" cy="133" r="3"/>
  <text class="fig-note" x="10" y="150">10 adjustments, one after each piece</text>
  <text class="fig-text" x="10" y="180">Online: one record at a time</text>
  <rect x="10" y="188" width="340" height="24" fill="url(#pieces-ticks)"/>
  <text class="fig-note" x="10" y="229">100 adjustments, one after every record</text>
</svg>
```
