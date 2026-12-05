---
title: "[Draft] Closed form or gradient descent, and three ways to descend"
date: 2026-11-21
description: "The best parameters come from one formula or from many small updates. Gradient descent has three kinds, which differ in how many rows one update reads: all of them, one, or a small group. That number sets the cost of an update and the shape of the path."
---

The parameters $\theta$ with the lowest cost $J(\theta)$ can be found in two ways. [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) computes them with one formula, and [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) walks down the cost in many small updates. Gradient descent comes in three kinds, which differ in one thing: how many training rows an update reads before it changes the parameters. That number decides what an update costs, how much memory training needs and how smooth the walk is.

The example is the five deliveries of those posts: the distance in kilometres, $x$, and the time taken in minutes, $y$.

## Closed form against gradient descent

```figure
versus
Top: the five deliveries, numbered, with a starting line and the best line. Bottom: the cost of the lines through (3, 7). Gradient descent gets near the lowest point step by step, and the closed form computes it directly.
```

Every line in the figure passes through $(3, 7)$, the mean distance and the mean time, so its slope $\theta_1$ is its only parameter and its cost is $J(\theta_1) = (\theta_1 - 2)^2 + 1$. The closed form solves "the slope of $J$ is zero" and gives $\theta_1 = 2$ in one calculation, $\theta = (X^T X)^{-1} X^T y$. Gradient descent starts from the flat line and, with a learning rate $\alpha$ of 0.25, moves the slope to 1, 1.5, 1.75 and on, until a stopping rule ends it.

| | Closed form | Gradient descent |
| --- | --- | --- |
| Work | one formula | many iterations |
| Settings | none | $\alpha$, and $\epsilon$ if used |
| Result | exact | as close as the stopping rule asks |
| Many features | slow, about $d^3$ steps | works |
| New rows arrive | solve again | go on from the current $\theta$ |

The two settings of gradient descent are the learning rate $\alpha$ and, when a convergence test stops the walk, its threshold $\epsilon$.

The closed form pays in computation. Inverting $X^T X$ takes about $d^3$ steps for $d$ features, and the usual way to compute it holds every row at once, so it suits data with a modest number of features that fits in memory. Gradient descent needs only the slope of the cost at the current point, so it still works when the data is very large, in rows or in features.

Gradient descent can also learn incrementally: when new rows arrive, a few more updates on them adjust the current $\theta$. [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) describes models that keep learning this way after launch.

## What one update reads: all rows, one row, or a few

```figure
cut
One update of each kind. The marked boxes are the rows it reads before it changes the parameters.
```

The slope that gradient descent needs is an average, over rows, of error times input. The three kinds differ only in which rows go into that average.

- **Batch gradient descent** reads all $n$ training rows for every update.
- **Stochastic gradient descent** reads one row, picked at random, and updates at once. "Stochastic" means random.
- **Mini-batch gradient descent** reads a small group of $m$ rows for every update.

In all three, every update changes all the parameters together, each computed from the old values (the simultaneous update of [the post on the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)).

An iteration, as in the gradient descent post, is one update. An **epoch** is one pass's worth of rows, $n$ rows read. A batch epoch is 1 update and a stochastic epoch is $n$ updates. A mini-batch epoch is $n / m$ updates, rounded up: five rows in groups of two make groups of 2, 2 and 1, so 3 updates.

The three kinds here are the second sense of these words in the post on batch, mini-batch and online learning: pieces of the training data inside one training run.

## Batch gradient descent

```figure
batch
One batch update from the flat line at 7 minutes. Every row is read, and the mean of the last column is the slope of J.
```

A line through $(3, 7)$ predicts $\hat{y} = 7 + \theta_1 (x - 3)$, so the input that multiplies $\theta_1$ is $x - 3$, the distance from 3 km. At $\theta_1 = 0$ every prediction is 7. Each row gives an error, the prediction minus the actual time, and the error times its input. The mean of those products, $-4$, is the slope of $J$ at $\theta_1 = 0$.

This is the gradient descent of the earlier posts: choose starting parameters, then repeat the update until convergence, judged with the threshold $\epsilon$ or by watching the error, the cost or the accuracy.

Every batch update uses the true slope of $J$, so with a suitable $\alpha$ each update lowers $J$ and the walk is smooth. The price is that one update reads every row. With 5 million rows and 20 features that is about 100 million multiplications, and data that does not fit in memory has to be read from disk again for every update.

## Stochastic gradient descent

Before looking at the figure, decide where the line goes when an update reads only row 4, the delivery of 4 km in 11 minutes.

```figure
sgd
Three stochastic updates in a row, starting from the flat line, each from one row drawn at random. The dashed line is the line before the update.
```

Stochastic gradient descent draws one training row at random, updates all the parameters from that row alone, puts the row back and draws again. Putting the row back is sampling with replacement: a row can be drawn twice before another is drawn once. Many libraries shuffle the rows and take each once per epoch instead. The update has no sum and no $1/n$:

$$
\theta_j := \theta_j - \alpha \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

Here $i$ is the row that was drawn, $h_\theta(x^{(i)})$ is its prediction, $y^{(i)}$ its actual value and $x_j^{(i)}$ its value of feature $j$.

The error times the input of one row is the slope of half that row's squared error. Following it turns the line towards that one dot: update 2 puts the line exactly on the dot of row 1. In the table of the batch update the five products are $-6$, $-4$, 0, $-4$ and $-6$, and their mean is $-4$. One row gives one of the five, drawn at random. It is right on average, and off for most single draws, so the path zigzags. Row 3 gives 0 because every line here passes through its dot.

The next two draws, rows 5 and 2, move the slope back to 1.5 and then to 2.125 again. A stochastic walk with a fixed $\alpha$ never settles. At the best slope, 2, the rows still have errors of $-1$, 2, 0, $-2$ and 1, so every draw pulls the line towards its own dot: rows 1 and 5 towards a slope of 1.5, rows 2 and 4 towards 4. Lowering $\alpha$ as training goes on makes the jumps smaller.

Batch is smoother, and stochastic gradient descent is still used, for two reasons.

1. **The data is too large.** A stochastic update needs one row in memory, so the rows can be read from a disk or a stream one at a time. The five updates above cost the same arithmetic as the one batch update, and they brought $J$ from 5 to 1.02, where the batch update brought it to 2.
2. **Rows arrive one at a time.** Each new row gives an update as soon as it arrives, so the model keeps adjusting without going back over the old rows.

A study of a rare disease may have 50 patients and 10 features, a table of 50 × 10, and a split into training and test rows ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), 80 to 20, 70 to 30 or 60 to 40, leaves few rows to learn from. With so few rows every kind is cheap: one batch update is about 500 multiplications, and the closed form inverts an 11 × 11 matrix. Holding rows back for testing is a separate decision, since all three kinds train on the training rows only. A table too small to spare a fixed test set is handled with cross-validation ([From a notebook to a full pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/)), in which every row takes a turn as a test row.

## Mini-batch gradient descent

```figure
mini
One mini-batch update from the flat line: rows 1 and 2 only.
```

Mini-batch gradient descent divides the $n$ training rows into $N$ batches of $m$ rows each. It makes one update per batch, in turn, and the last batch ends the epoch. A common size is 32: rows 1 to 32 are the first batch, rows 33 to 64 the second, and so on. When $n$ is not a multiple of $m$ the last batch is smaller. The rows are usually shuffled before each epoch, so the batches differ from one epoch to the next.

One rule covers all three kinds:

$$
\theta_j := \theta_j - \alpha \, \frac{1}{m} \sum_{i \in B} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

Here $B$ is the set of rows that this update reads and $m$ is how many they are. With all $n$ rows in $B$ it is the batch update. With one row the sum and the $1/m$ disappear, which leaves the stochastic update.

A mean over $m$ rows is a less noisy estimate of the true slope than one row, and far cheaper than all $n$. With 5 million rows and $m = 32$, an update reads 32 rows, and an epoch is 156,250 updates where batch makes one. Only the current batch has to be in memory, so mini-batch is the usual choice for data that the machine cannot hold at once. The rows of a batch also go through one matrix product (the vectorization of the closed form post, linked at the top), which is faster than 32 one-row updates.

## How each path looks on the way down

Before looking at the figure, decide which kind gets near a slope of 2 after the fewest rows.

```figure
race
Fifteen rows read, three passes' worth, from the flat line at 7 minutes: the slope after every update, against the rows read so far.
```

After five rows batch has made one update, the stochastic walk is already near 2 and the mini-batch walk at 1.5. Batch moves steadily, each update halving the distance to 2. The stochastic walk is at 2.125 after three rows and then jumps between 1.5 and 2.59. The mini-batch walk jumps too, by less.

With both parameters free, a walk is a path on the contour map of the cost. The map below is the one of the post on the full algorithm with the distance standardized (each distance replaced by $(x - 3) / 1.41$, [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)), where the rings are circles: the intercept across and the weight on the distance up. The lowest point, at intercept 7 and weight 2.83, is the best line $1 + 2x$ written for the standardized distance, as that post shows. Every path starts from a flat line at 3 minutes and uses $\alpha = 0.25$; that post's walk starts elsewhere, with 0.1.

```figure
paths
The same 60 rows read, twelve passes, by each kind. Batch goes straight to the lowest point. The other two wander on the way and keep moving around it.
```

| Kind | An update reads | Path |
| --- | --- | --- |
| Batch | all $n$ rows | smooth |
| Stochastic | 1 row | zigzag |
| Mini-batch | $m$ rows | between |

All three head for the same lowest point, because the cost of linear regression is convex and has one global minimum ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). Batch settles on it. The other two reach its neighbourhood and, with a fixed $\alpha$, keep moving inside a small region around it, which is wider for stochastic. Because a stochastic or mini-batch update never shrinks to nothing, the cost is usually checked once per epoch, or training runs for a fixed number of epochs.

In the demo, choose a kind, then tap "step" for one update or "one pass" for an epoch. The lower plot shows the line and marks the rows that the last update read. The paths of the other kinds stay on the map in grey, and "start again" restarts the chosen kind with new random draws. Run twelve passes of each kind. Then step the stochastic walk near the centre until an update raises $J$.

```js canvas title="Three kinds on one map" size=340x530 hide-code
// Gradient descent on the five deliveries, three ways. The distance is
// standardized, z = (km - 3) / 1.414, so the rings of the cost are circles.
// A point on the map is a line: its intercept across, its weight on z up.
// The kinds differ only in which rows one update reads:
//   batch       all 5 rows
//   mini-batch  2 rows (the rows are shuffled, then cut into 2, 2 and 1)
//   stochastic  1 row, drawn at random and put back
var KM = [1, 2, 3, 4, 5], MIN = [4, 3, 7, 11, 10], N = 5;
var Z = KM.map(function (x) { return (x - 3) / Math.SQRT2; });
var RATE = 0.25, CAP = 600;
var START = [3, 0];                    // a flat line at 3 minutes
var LOWEST = [7, 2 * Math.SQRT2];      // the best line, 1 + 2 km

// One walk for each kind: every point so far, the rows read so far, the
// rows of the last update, and (for mini-batch) the rows of this pass
// that have not been read yet.
function fresh() { return { path: [START], rows: 0, last: [], queue: [] }; }
var NAMES = ['batch', 'mini-batch', 'stochastic'];
var walks = [fresh(), fresh(), fresh()];
var sel = 0;                           // the kind the buttons act on

// The cost over all five rows.
function cost(p) {
  var s = 0;
  for (var i = 0; i < N; i++) {
    var e = p[0] + p[1] * Z[i] - MIN[i];
    s += e * e;
  }
  return s / (2 * N);
}
function now(wk) { return wk.path[wk.path.length - 1]; }

// The rows that the next update of this kind reads.
function nextRows(kind, wk) {
  var i, j, t;
  if (kind === 0) return [0, 1, 2, 3, 4];
  if (kind === 2) return [Math.floor(Math.random() * N)];
  if (wk.queue.length === 0) {
    // A new pass: shuffle the five rows.
    wk.queue = [0, 1, 2, 3, 4];
    for (i = N - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = wk.queue[i]; wk.queue[i] = wk.queue[j]; wk.queue[j] = t;
    }
  }
  return wk.queue.splice(0, 2);
}

// One update: the mean of error and of error times z over the rows read,
// then both parameters change together.
function update(kind) {
  var wk = walks[kind];
  if (wk.path.length > CAP) return;
  var rows = nextRows(kind, wk), p = now(wk), g0 = 0, g1 = 0;
  rows.forEach(function (i) {
    var e = p[0] + p[1] * Z[i] - MIN[i];
    g0 += e;
    g1 += e * Z[i];
  });
  wk.path.push([p[0] - RATE * g0 / rows.length, p[1] - RATE * g1 / rows.length]);
  wk.rows += rows.length;
  wk.last = rows;
}
// One pass: updates until the rows read reach the next multiple of five.
function pass(kind) {
  var wk = walks[kind];
  do { update(kind); } while (wk.rows % N !== 0 && wk.path.length <= CAP);
}

// Layout, in canvas units: the numbers, the map, the deliveries, and two
// rows of buttons. The map uses one scale across and up: 44 units for a
// change of 1 in a parameter.
var LX = 30, U = 44, AMIN = 2.4, AMAX = 8.8, BMIN = -0.5, BMAX = 4.5;
var LW = (AMAX - AMIN) * U, MT = 76, MH = (BMAX - BMIN) * U;
var DT = 326, DH = 76;
var BY1 = 426, BY2 = 478, BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function mx(a) { return LX + (a - AMIN) * U; }
function my(b) { return MT + (BMAX - b) * U; }
function dx(km) { return LX + km / 6 * LW; }
function dy(min) { return DT + DH - min / 14 * DH; }

var buttons = [
  { label: 'batch',       kind: 0, x: 12,  y: BY1, w: 100 },
  { label: 'mini-batch',  kind: 1, x: 120, y: BY1, w: 100 },
  { label: 'stochastic',  kind: 2, x: 228, y: BY1, w: 100 },
  { label: 'start again', act: function () { walks[sel] = fresh(); }, x: 12,  y: BY2, w: 112 },
  { label: 'step',        act: function () { update(sel); },          x: 132, y: BY2, w: 84 },
  { label: 'one pass',    act: function () { pass(sel); },            x: 224, y: BY2, w: 104 },
];
function isOff(b) {
  if (b.kind !== undefined) return false;
  if (b.label === 'start again') return walks[sel].path.length === 1;
  return walks[sel].path.length > CAP;
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (b.kind !== undefined) sel = b.kind;
  else if (!isOff(b)) b.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// What the last update read and what it did to the cost, in words.
function say() {
  var wk = walks[sel];
  if (wk.path.length === 1) return 'start: a flat line at 3 minutes';
  var r = wk.last.map(function (i) { return i + 1; });
  var read = r.length === N ? 'all 5 rows' : r.length === 1 ? 'row ' + r[0] : 'rows ' + r.join(' and ');
  var change = cost(now(wk)) - cost(wk.path[wk.path.length - 2]);
  // A change too small to show is reported as a change, with no direction.
  if (Math.abs(change) < 0.005) return 'read ' + read + ': J changed by under 0.01';
  return 'read ' + read + ': J ' + (change > 0 ? 'rose by ' : 'fell by ') + Math.abs(change).toFixed(2);
}

// One path on the map: a line through its points, and a dot on each.
function drawPath(wk, colour, last) {
  var i, p;
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i < wk.path.length; i++) {
    p = wk.path[i];
    if (i === 0) ctx.moveTo(mx(p[0]), my(p[1])); else ctx.lineTo(mx(p[0]), my(p[1]));
  }
  ctx.stroke();
  for (i = 1; i < wk.path.length; i++) {
    p = wk.path[i];
    ctx.beginPath();
    ctx.arc(mx(p[0]), my(p[1]), 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  if (last) {
    p = now(wk);
    ctx.beginPath();
    ctx.arc(mx(p[0]), my(p[1]), 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function draw() {
  var wk = walks[sel], p = now(wk), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText(NAMES[sel], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('updates ' + (wk.path.length - 1), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('rows read ' + wk.rows, 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('J ' + cost(p).toFixed(2), w - 16, 44);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 64);

  // The map: axes and their numbers.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, MT + MH + 0.5); ctx.lineTo(LX + LW, MT + MH + 0.5);
  ctx.moveTo(LX + 0.5, MT + MH); ctx.lineTo(LX + 0.5, MT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [3, 5, 7].forEach(function (a) { ctx.fillText(String(a), mx(a), MT + MH + 15); });
  ctx.textAlign = 'right';
  [0, 2, 4].forEach(function (b) { ctx.fillText(String(b), LX - 5, my(b) + 4); });
  ctx.fillText('intercept', LX + LW, MT + MH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('weight', LX + 6, MT + 12);

  // Rings, lowest point and paths, cut off at the edges of the map.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, MT, LW, MH);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  [1, 2, 3, 4, 5].forEach(function (r) {
    ctx.beginPath();
    ctx.arc(mx(LOWEST[0]), my(LOWEST[1]), r * U, 0, Math.PI * 2);
    ctx.stroke();
  });
  // The other kinds in grey, the chosen kind in orange on top.
  for (i = 0; i < 3; i++) if (i !== sel) drawPath(walks[i], OFF, false);
  drawPath(wk, NOW, true);
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(mx(LOWEST[0]), my(LOWEST[1]), 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The deliveries: axes, the best line (dashed) and the line as it is now.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, DT + DH + 0.5); ctx.lineTo(LX + LW, DT + DH + 0.5);
  ctx.moveTo(LX + 0.5, DT + DH); ctx.lineTo(LX + 0.5, DT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 1; i <= 5; i++) ctx.fillText(String(i), dx(i), DT + DH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('km', LX + LW, DT + DH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('minutes', LX + 6, DT + 10);
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, DT, LW, DH);
  ctx.clip();
  // A line with intercept a and weight b is a + b z; at 0 km z is
  // -3 / 1.414, and at 6 km it is 3 / 1.414.
  function at(q, km) { return q[0] + q[1] * (km - 3) / Math.SQRT2; }
  ctx.strokeStyle = DIM;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(dx(0), dy(at(LOWEST, 0))); ctx.lineTo(dx(6), dy(at(LOWEST, 6)));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(dx(0), dy(at(p, 0))); ctx.lineTo(dx(6), dy(at(p, 6)));
  ctx.stroke();
  ctx.restore();
  // The dots. A row that the last update read is orange with a ring.
  for (i = 0; i < N; i++) {
    var read = wk.last.indexOf(i) >= 0;
    ctx.fillStyle = read ? NOW : TEXT;
    ctx.beginPath();
    ctx.arc(dx(KM[i]), dy(MIN[i]), 4, 0, Math.PI * 2);
    ctx.fill();
    if (read) {
      ctx.strokeStyle = NOW;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(dx(KM[i]), dy(MIN[i]), 8, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // The buttons. The chosen kind is outlined in blue.
  buttons.forEach(function (b) {
    var off = isOff(b), on = b.kind === sel;
    ctx.strokeStyle = on ? LINE : off ? OFF : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = on ? LINE : off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

draw();
```

## Choosing among so many methods

```figure
tree
Two ways to find the parameters, and three kinds of the second.
```

Random starting values, the cost function, the closed form and three kinds of gradient descent can look like six methods. There are two approaches, and one of them has three kinds. The cost function is what both approaches minimise. Random selection is how gradient descent chooses its starting parameters.

On a real problem the data decides which to use. A table with few features that fits in memory can be solved directly: the closed form is one matrix calculation, and scikit-learn's `LinearRegression` does it ([Simple linear regression in Python, start to finish](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/)). Very many features, or more rows than memory holds, call for gradient descent: mini-batch as a rule, and stochastic when rows arrive one at a time, as in scikit-learn's `SGDRegressor`.

Batch gradient descent is the kind worked by hand. One iteration on three rows takes about 20 minutes with pen and paper ([One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/)), and a mini-batch of 32 rows would take far longer. A hand exercise states the starting parameters and the learning rate, since random starts would give every person different numbers. In practice a library runs the loop, and the work is choosing the method and its settings.

## What to remember

- The closed form is one calculation with no settings, exact, and slow with many features. Gradient descent is many updates with $\alpha$ and $\epsilon$ to choose, and it works on large data and on rows that keep arriving.
- Batch reads all $n$ rows per update, stochastic reads one row drawn at random, and mini-batch reads $m$ rows, often 32.
- An epoch is $n$ rows read: 1 batch update, $n$ stochastic updates, or $n / m$ mini-batch updates, rounded up.
- Batch moves smoothly and settles on the lowest point. Stochastic zigzags and keeps moving around it, and mini-batch is in between.

## Test yourself

1. From the flat line at 7 minutes ($\theta_1 = 0$) with $\alpha = 0.25$, do two stochastic updates by hand: first with row 5 (5 km, 10 minutes), then with row 4 (4 km, 11 minutes). Give the slope after each.
2. From the same flat line, do one mini-batch update with rows 2 and 3.
3. A training set has 1,000 rows. Give the number of updates in one epoch for batch, for stochastic, and for mini-batch with $m = 32$, and the size of the last mini-batch.
4. Which fits each case: (a) 300 rows and 4 features; (b) 40 million rows that do not fit in memory, with 50 features; (c) readings that arrive one at a time from a sensor, with a model that has to keep adjusting.
5. A run prints $J$ over all the rows after every update: 9.1, 6.0, 6.4, 4.2, 4.5, 3.1. For batch gradient descent a rise in $J$ means the learning rate is too large. Say which kinds can print this with a suitable rate, and why.
6. Draw from memory three contour maps with round rings, and on each the path of one kind of gradient descent from the same start.

> **Answers.**
>
> 1. Row 5: the prediction is 7, the error $7 - 10 = -3$, times $5 - 3 = 2$ gives $-6$, so $\theta_1 = 0 - 0.25 \times (-6) = 1.5$. Row 4: the prediction is $7 + 1.5 \times 1 = 8.5$, the error $-2.5$, times 1 gives $-2.5$, so $\theta_1 = 1.5 + 0.625 = 2.125$.
> 2. Row 2 gives $4 \times (-1) = -4$ and row 3 gives $0 \times 0 = 0$. The mean is $-2$, so $\theta_1 = 0 - 0.25 \times (-2) = 0.5$.
> 3. Batch: 1. Stochastic: 1,000. Mini-batch: 32, of which 31 hold 32 rows ($31 \times 32 = 992$) and the last holds 8.
> 4. (a) The closed form, or batch gradient descent: every method is cheap on so few rows, and the closed form is exact. (b) Mini-batch gradient descent: only one batch has to be in memory. (c) Stochastic gradient descent, which updates from each row as it arrives.
> 5. Stochastic and mini-batch. Each update follows the slope of the rows it read, which can raise the cost over all the rows, while the cost still falls over many updates.
> 6. Batch: evenly shrinking steps in a straight line to the centre. Stochastic: a zigzag with sharp turns that ends in a tangle around the centre. Mini-batch: a milder zigzag that ends in a smaller tangle.

## Figures

```html figure=versus
<svg viewBox="0 0 300 342" role="img" aria-label="Top: five deliveries as dots, numbered 1 to 5: 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. A flat line at 7 minutes is the start, with slope 0, and a dashed line of slope 2 is the best line. Bottom: the cost J against the slope of the line, a U-shaped curve with its lowest point at slope 2, cost 1. Gradient descent is drawn as four rings on the curve at slopes 0, 1, 1.5 and 1.75, each closer to the lowest point. The closed form is one filled dot at the lowest point, reached in one calculation.">
  <style>.versus-dot { fill: var(--fg); } .versus-low { fill: var(--accent); } .versus-step { fill: var(--bg); stroke: var(--fg); } .versus-dash { stroke-dasharray: 4 3; }</style>
  <path class="fig-line" d="M30 150 H253.2 M30 150 V16"/>
  <path class="fig-line" d="M26 102.5 H30"/>
  <text class="fig-note" x="23" y="106.5" text-anchor="end">5</text>
  <path class="fig-line" d="M26 55 H30"/>
  <text class="fig-note" x="23" y="59" text-anchor="end">10</text>
  <path class="fig-line" d="M66 150 V154"/>
  <text class="fig-note" x="66" y="166" text-anchor="middle">1</text>
  <path class="fig-line" d="M102 150 V154"/>
  <text class="fig-note" x="102" y="166" text-anchor="middle">2</text>
  <path class="fig-line" d="M138 150 V154"/>
  <text class="fig-note" x="138" y="166" text-anchor="middle">3</text>
  <path class="fig-line" d="M174 150 V154"/>
  <text class="fig-note" x="174" y="166" text-anchor="middle">4</text>
  <path class="fig-line" d="M210 150 V154"/>
  <text class="fig-note" x="210" y="166" text-anchor="middle">5</text>
  <text class="fig-note" x="36" y="22">minutes</text>
  <text class="fig-note" x="253.2" y="166" text-anchor="end">km</text>
  <path class="fig-line versus-dash" d="M40.8 134.8 L231.6 34.1"/>
  <text class="fig-note" x="250" y="30" text-anchor="end">best line: slope 2</text>
  <path class="fig-line" d="M40.8 83.5 L231.6 83.5"/>
  <text class="fig-note" x="40" y="77">start: slope 0</text>
  <g data-count="5"><circle class="versus-dot" data-item cx="66" cy="112" r="3.5"/><circle class="versus-dot" data-item cx="102" cy="121.5" r="3.5"/><circle class="versus-dot" data-item cx="138" cy="83.5" r="3.5"/><circle class="versus-dot" data-item cx="174" cy="45.5" r="3.5"/><circle class="versus-dot" data-item cx="210" cy="55" r="3.5"/></g>
  <text class="fig-note" x="57" y="110" text-anchor="end">1</text>
  <text class="fig-note" x="110" y="135" text-anchor="start">2</text>
  <text class="fig-note" x="144" y="99" text-anchor="start">3</text>
  <text class="fig-note" x="165" y="49" text-anchor="end">4</text>
  <text class="fig-note" x="219" y="66" text-anchor="start">5</text>
  <path class="fig-line" d="M30 306 H279.6 M30 306 V190"/>
  <path class="fig-line" d="M26 288 H30"/>
  <text class="fig-note" x="23" y="292" text-anchor="end">1</text>
  <path class="fig-line" d="M26 216 H30"/>
  <text class="fig-note" x="23" y="220" text-anchor="end">5</text>
  <path class="fig-line" d="M54 306 V310"/>
  <text class="fig-note" x="54" y="322" text-anchor="middle">0</text>
  <path class="fig-line" d="M102 306 V310"/>
  <text class="fig-note" x="102" y="322" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 306 V310"/>
  <text class="fig-note" x="150" y="322" text-anchor="middle">2</text>
  <path class="fig-line" d="M198 306 V310"/>
  <text class="fig-note" x="198" y="322" text-anchor="middle">3</text>
  <path class="fig-line" d="M246 306 V310"/>
  <text class="fig-note" x="246" y="322" text-anchor="middle">4</text>
  <text class="fig-note" x="279.6" y="336" text-anchor="end">line's slope</text>
  <text class="fig-note" x="36" y="196">cost J</text>
  <path class="fig-line" d="M44.4 200.9 L49.2 208.6 L54 216 L58.8 223 L63.6 229.7 L68.4 236 L73.2 241.9 L78 247.5 L82.8 252.7 L87.6 257.6 L92.4 262.1 L97.2 266.2 L102 270 L106.8 273.4 L111.6 276.5 L116.4 279.2 L121.2 281.5 L126 283.5 L130.8 285.1 L135.6 286.4 L140.4 287.3 L145.2 287.8 L150 288 L154.8 287.8 L159.6 287.3 L164.4 286.4 L169.2 285.1 L174 283.5 L178.8 281.5 L183.6 279.2 L188.4 276.5 L193.2 273.4 L198 270 L202.8 266.2 L207.6 262.1 L212.4 257.6 L217.2 252.7 L222 247.5 L226.8 241.9 L231.6 236 L236.4 229.7 L241.2 223 L246 216 L250.8 208.6 L255.6 200.9"/>
  <g data-count="4"><circle class="versus-step" data-item cx="54" cy="216" r="3.2"/><circle class="versus-step" data-item cx="102" cy="270" r="3.2"/><circle class="versus-step" data-item cx="126" cy="283.5" r="3.2"/><circle class="versus-step" data-item cx="138" cy="286.9" r="3.2"/></g>
  <text class="fig-note" x="68" y="208">gradient descent:</text>
  <text class="fig-note" x="68" y="222">one step at a time</text>
  <text class="fig-text" x="150" y="248" text-anchor="middle">closed form:</text>
  <text class="fig-text" x="150" y="262" text-anchor="middle">one calculation</text>
  <path class="fig-line" d="M150 267 V282"/>
  <circle class="versus-low" cx="150" cy="288" r="4.5"/>
</svg>
```

```html figure=cut
<svg viewBox="0 0 300 232" role="img" aria-label="The five deliveries as a row of five boxes, drawn three times. Batch: all five boxes are marked, because one update reads all 5 rows, and a pass over the rows is 1 update. Stochastic: one box is marked, the fourth, because one update reads 1 row, and a pass is 5 updates. Mini-batch: the first two boxes are marked, because one update reads 2 rows, and a pass is 3 updates, of 2, 2 and 1 rows.">
  <style>.cut-used { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">each box is one delivery: km, min</text>
  <text class="fig-text" x="8" y="38">batch: an update reads all 5 rows</text>
  <g data-count="5"><g data-item><rect class="cut-used" x="8" y="46" width="52" height="24" rx="4"/><text class="fig-text" x="34" y="62" text-anchor="middle">1, 4</text></g><g data-item><rect class="cut-used" x="65" y="46" width="52" height="24" rx="4"/><text class="fig-text" x="91" y="62" text-anchor="middle">2, 3</text></g><g data-item><rect class="cut-used" x="122" y="46" width="52" height="24" rx="4"/><text class="fig-text" x="148" y="62" text-anchor="middle">3, 7</text></g><g data-item><rect class="cut-used" x="179" y="46" width="52" height="24" rx="4"/><text class="fig-text" x="205" y="62" text-anchor="middle">4, 11</text></g><g data-item><rect class="cut-used" x="236" y="46" width="52" height="24" rx="4"/><text class="fig-text" x="262" y="62" text-anchor="middle">5, 10</text></g></g>
  <text class="fig-note" x="8" y="86">a pass over the rows: 1 update</text>
  <text class="fig-text" x="8" y="108">stochastic: an update reads 1 row</text>
  <g data-count="5"><g data-item><rect class="fig-box" x="8" y="116" width="52" height="24" rx="4"/><text class="fig-note" x="34" y="132" text-anchor="middle">1, 4</text></g><g data-item><rect class="fig-box" x="65" y="116" width="52" height="24" rx="4"/><text class="fig-note" x="91" y="132" text-anchor="middle">2, 3</text></g><g data-item><rect class="fig-box" x="122" y="116" width="52" height="24" rx="4"/><text class="fig-note" x="148" y="132" text-anchor="middle">3, 7</text></g><g data-item><rect class="cut-used" x="179" y="116" width="52" height="24" rx="4"/><text class="fig-text" x="205" y="132" text-anchor="middle">4, 11</text></g><g data-item><rect class="fig-box" x="236" y="116" width="52" height="24" rx="4"/><text class="fig-note" x="262" y="132" text-anchor="middle">5, 10</text></g></g>
  <text class="fig-note" x="8" y="156">a pass over the rows: 5 updates</text>
  <text class="fig-text" x="8" y="178">mini-batch: an update reads 2 rows</text>
  <g data-count="5"><g data-item><rect class="cut-used" x="8" y="186" width="52" height="24" rx="4"/><text class="fig-text" x="34" y="202" text-anchor="middle">1, 4</text></g><g data-item><rect class="cut-used" x="65" y="186" width="52" height="24" rx="4"/><text class="fig-text" x="91" y="202" text-anchor="middle">2, 3</text></g><g data-item><rect class="fig-box" x="122" y="186" width="52" height="24" rx="4"/><text class="fig-note" x="148" y="202" text-anchor="middle">3, 7</text></g><g data-item><rect class="fig-box" x="179" y="186" width="52" height="24" rx="4"/><text class="fig-note" x="205" y="202" text-anchor="middle">4, 11</text></g><g data-item><rect class="fig-box" x="236" y="186" width="52" height="24" rx="4"/><text class="fig-note" x="262" y="202" text-anchor="middle">5, 10</text></g></g>
  <text class="fig-note" x="8" y="226">a pass: 3 updates (2, 2 and 1 rows)</text>
</svg>
```

```html figure=batch
<svg viewBox="0 0 300 178" role="img" aria-label="A table of all five deliveries for the flat line at 7 minutes, slope 0. Columns: row, km minus 3, minutes, error, and error times km minus 3. Row 1: −2, 4, 3, −6. Row 2: −1, 3, 4, −4. Row 3: 0, 7, 0, 0. Row 4: 1, 11, −4, −4. Row 5: 2, 10, −3, −6. The mean of the last column is −4, so the new slope is 0 − 0.25 × (−4) = 1.">
  <style>.batch-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="26" y="16" text-anchor="middle">row</text>
  <text class="fig-note" x="80" y="16" text-anchor="middle">km − 3</text>
  <text class="fig-note" x="134" y="16" text-anchor="middle">min</text>
  <text class="fig-note" x="192" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">× (km − 3)</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-count="5"><g data-item><text class="fig-note" x="26" y="42" text-anchor="middle">1</text><text class="fig-note" x="80" y="42" text-anchor="middle">−2</text><text class="fig-note" x="134" y="42" text-anchor="middle">4</text><text class="fig-note" x="192" y="42" text-anchor="middle">3</text><text class="fig-note" x="256" y="42" text-anchor="middle">−6</text></g><g data-item><text class="fig-note" x="26" y="60" text-anchor="middle">2</text><text class="fig-note" x="80" y="60" text-anchor="middle">−1</text><text class="fig-note" x="134" y="60" text-anchor="middle">3</text><text class="fig-note" x="192" y="60" text-anchor="middle">4</text><text class="fig-note" x="256" y="60" text-anchor="middle">−4</text></g><g data-item><text class="fig-note" x="26" y="78" text-anchor="middle">3</text><text class="fig-note" x="80" y="78" text-anchor="middle">0</text><text class="fig-note" x="134" y="78" text-anchor="middle">7</text><text class="fig-note" x="192" y="78" text-anchor="middle">0</text><text class="fig-note" x="256" y="78" text-anchor="middle">0</text></g><g data-item><text class="fig-note" x="26" y="96" text-anchor="middle">4</text><text class="fig-note" x="80" y="96" text-anchor="middle">1</text><text class="fig-note" x="134" y="96" text-anchor="middle">11</text><text class="fig-note" x="192" y="96" text-anchor="middle">−4</text><text class="fig-note" x="256" y="96" text-anchor="middle">−4</text></g><g data-item><text class="fig-note" x="26" y="114" text-anchor="middle">5</text><text class="fig-note" x="80" y="114" text-anchor="middle">2</text><text class="fig-note" x="134" y="114" text-anchor="middle">10</text><text class="fig-note" x="192" y="114" text-anchor="middle">−3</text><text class="fig-note" x="256" y="114" text-anchor="middle">−6</text></g></g>
  <path class="fig-line" d="M8 122 H292"/>
  <text class="fig-note" x="192" y="140" text-anchor="middle">mean</text>
  <rect class="batch-cell" x="234" y="125" width="44" height="22" rx="4"/>
  <text class="fig-text" x="256" y="140" text-anchor="middle">−4</text>
  <text class="fig-text" x="150" y="168" text-anchor="middle">new slope: 0 − 0.25 × (−4) = 1</text>
</svg>
```

```html figure=sgd
<svg viewBox="0 0 300 350" role="img" aria-label="Three panels, each with the five deliveries, the line before the update (dashed) and after it. Update 1 reads row 4, 4 km in 11 minutes: the line predicts 7, the error is −4, times 4 − 3 it is −4, and the slope goes from 0 to 1. Update 2 reads row 1, 1 km in 4 minutes: the line predicts 5, the error is 1, times 1 − 3 it is −2, and the slope goes from 1 to 1.5. Update 3 reads row 2, 2 km in 3 minutes: the line predicts 5.5, the error is 2.5, times 2 − 3 it is −2.5, and the slope goes from 1.5 to 2.125. Each new line is turned towards the one dot that was read.">
  <style>.sgd-dot { fill: var(--fg); } .sgd-read { fill: var(--accent); } .sgd-dash { stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="16">update 1 reads row 4: 4 km, 11 min</text>
  <path class="fig-line" d="M14 110 H140 M14 110 V26"/>
  <path class="fig-line sgd-dash" d="M20.3 68 L133.7 68"/>
  <path class="fig-line fig-focus" d="M20.3 84.2 L133.7 51.8"/>
  <circle class="sgd-dot" cx="35" cy="86" r="3"/>
  <circle class="sgd-dot" cx="56" cy="92" r="3"/>
  <circle class="sgd-dot" cx="77" cy="68" r="3"/>
  <circle class="sgd-read" cx="98" cy="44" r="5"/>
  <circle class="sgd-dot" cx="119" cy="50" r="3"/>
  <text class="fig-note" x="152" y="50">error: 7 − 11 = −4</text>
  <text class="fig-note" x="152" y="66">× (4 − 3): −4</text>
  <text class="fig-text" x="152" y="88">slope: 0 to 1</text>
  <text class="fig-note" x="8" y="132">update 2 reads row 1: 1 km, 4 min</text>
  <path class="fig-line" d="M14 226 H140 M14 226 V142"/>
  <path class="fig-line sgd-dash" d="M20.3 200.2 L133.7 167.8"/>
  <path class="fig-line fig-focus" d="M20.3 208.3 L133.7 159.7"/>
  <circle class="sgd-read" cx="35" cy="202" r="5"/>
  <circle class="sgd-dot" cx="56" cy="208" r="3"/>
  <circle class="sgd-dot" cx="77" cy="184" r="3"/>
  <circle class="sgd-dot" cx="98" cy="160" r="3"/>
  <circle class="sgd-dot" cx="119" cy="166" r="3"/>
  <text class="fig-note" x="152" y="166">error: 5 − 4 = 1</text>
  <text class="fig-note" x="152" y="182">× (1 − 3): −2</text>
  <text class="fig-text" x="152" y="204">slope: 1 to 1.5</text>
  <text class="fig-note" x="8" y="248">update 3 reads row 2: 2 km, 3 min</text>
  <path class="fig-line" d="M14 342 H140 M14 342 V258"/>
  <path class="fig-line sgd-dash" d="M20.3 324.3 L133.7 275.7"/>
  <path class="fig-line fig-focus" d="M20.3 334.4 L133.7 265.6"/>
  <circle class="sgd-dot" cx="35" cy="318" r="3"/>
  <circle class="sgd-read" cx="56" cy="324" r="5"/>
  <circle class="sgd-dot" cx="77" cy="300" r="3"/>
  <circle class="sgd-dot" cx="98" cy="276" r="3"/>
  <circle class="sgd-dot" cx="119" cy="282" r="3"/>
  <text class="fig-note" x="152" y="282">error: 5.5 − 3 = 2.5</text>
  <text class="fig-note" x="152" y="298">× (2 − 3): −2.5</text>
  <text class="fig-text" x="152" y="320">slope: 1.5 to 2.125</text>
</svg>
```

```html figure=mini
<svg viewBox="0 0 300 124" role="img" aria-label="A table of the first two deliveries for the flat line at 7 minutes, slope 0. Columns: row, km minus 3, minutes, error, and error times km minus 3. Row 1: −2, 4, 3, −6. Row 2: −1, 3, 4, −4. The mean of the last column is −5, so the new slope is 0 − 0.25 × (−5) = 1.25.">
  <style>.mini-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="26" y="16" text-anchor="middle">row</text>
  <text class="fig-note" x="80" y="16" text-anchor="middle">km − 3</text>
  <text class="fig-note" x="134" y="16" text-anchor="middle">min</text>
  <text class="fig-note" x="192" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">× (km − 3)</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-count="2"><g data-item><text class="fig-note" x="26" y="42" text-anchor="middle">1</text><text class="fig-note" x="80" y="42" text-anchor="middle">−2</text><text class="fig-note" x="134" y="42" text-anchor="middle">4</text><text class="fig-note" x="192" y="42" text-anchor="middle">3</text><text class="fig-note" x="256" y="42" text-anchor="middle">−6</text></g><g data-item><text class="fig-note" x="26" y="60" text-anchor="middle">2</text><text class="fig-note" x="80" y="60" text-anchor="middle">−1</text><text class="fig-note" x="134" y="60" text-anchor="middle">3</text><text class="fig-note" x="192" y="60" text-anchor="middle">4</text><text class="fig-note" x="256" y="60" text-anchor="middle">−4</text></g></g>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="192" y="86" text-anchor="middle">mean</text>
  <rect class="mini-cell" x="234" y="71" width="44" height="22" rx="4"/>
  <text class="fig-text" x="256" y="86" text-anchor="middle">−5</text>
  <text class="fig-text" x="150" y="114" text-anchor="middle">new slope: 0 − 0.25 × (−5) = 1.25</text>
</svg>
```

```html figure=race
<svg viewBox="0 0 300 347" role="img" aria-label="Three charts of the line's slope against the number of rows read, from 0 to 15, three passes over the five rows. A dashed line marks the best slope, 2. Batch: 3 updates, to 1 after 5 rows, 1.5 after 10 and 1.75 after 15, each closer to 2. Stochastic: 15 updates, one after every row: 1, 1.5, 2.125, 1.5, 2.125, 2.125, 1.5, 2.125, 2.59, 1.5, 2.125, 2.125, 1.5, 1.5, 2.125. It reaches 1.5 after two rows and then jumps to and fro across 2. Mini-batch: 9 updates: 1.25, 1.59, 1.5, 1.81, 1.66, 2.24, 2.09, 1.8, 2.35. It moves in smaller jumps than the stochastic walk.">
  <style>.race-dot { fill: var(--accent); } .race-start { fill: var(--bg); stroke: var(--fg); } .race-dash { stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="14">batch: 3 updates</text>
  <path class="fig-line" d="M34 90 H288 M34 90 V22"/>
  <path class="fig-line race-dash" d="M34 46 H288"/>
  <text class="fig-note" x="30" y="50" text-anchor="end">2</text>
  <text class="fig-note" x="26" y="94" text-anchor="end">0</text>
  <path class="fig-line" d="M116.5 90 V94"/>
  <text class="fig-note" x="116.5" y="105" text-anchor="middle">5</text>
  <path class="fig-line" d="M199 90 V94"/>
  <text class="fig-note" x="199" y="105" text-anchor="middle">10</text>
  <path class="fig-line" d="M281.5 90 V94"/>
  <text class="fig-note" x="281.5" y="105" text-anchor="middle">15</text>
  <path class="fig-line fig-focus" d="M34 90 L116.5 68 L199 57 L281.5 51.5"/>
  <g data-count="3"><circle class="race-dot" data-item cx="116.5" cy="68" r="2.2"/><circle class="race-dot" data-item cx="199" cy="57" r="2.2"/><circle class="race-dot" data-item cx="281.5" cy="51.5" r="2.2"/></g>
  <circle class="race-start" cx="34" cy="90" r="3.2"/>
  <text class="fig-note" x="116.5" y="83" text-anchor="middle">1</text>
  <text class="fig-note" x="199" y="72" text-anchor="middle">1.5</text>
  <text class="fig-note" x="281.5" y="66.5" text-anchor="middle">1.75</text>
  <text class="fig-text" x="8" y="124">stochastic: 15 updates</text>
  <path class="fig-line" d="M34 200 H288 M34 200 V132"/>
  <path class="fig-line race-dash" d="M34 156 H288"/>
  <text class="fig-note" x="30" y="160" text-anchor="end">2</text>
  <text class="fig-note" x="26" y="204" text-anchor="end">0</text>
  <path class="fig-line" d="M116.5 200 V204"/>
  <text class="fig-note" x="116.5" y="215" text-anchor="middle">5</text>
  <path class="fig-line" d="M199 200 V204"/>
  <text class="fig-note" x="199" y="215" text-anchor="middle">10</text>
  <path class="fig-line" d="M281.5 200 V204"/>
  <text class="fig-note" x="281.5" y="215" text-anchor="middle">15</text>
  <path class="fig-line fig-focus" d="M34 200 L50.5 178 L67 167 L83.5 153.2 L100 167 L116.5 153.2 L133 153.2 L149.5 167 L166 153.2 L182.5 142.9 L199 167 L215.5 153.2 L232 153.2 L248.5 167 L265 167 L281.5 153.2"/>
  <g data-count="15"><circle class="race-dot" data-item cx="50.5" cy="178" r="2.2"/><circle class="race-dot" data-item cx="67" cy="167" r="2.2"/><circle class="race-dot" data-item cx="83.5" cy="153.2" r="2.2"/><circle class="race-dot" data-item cx="100" cy="167" r="2.2"/><circle class="race-dot" data-item cx="116.5" cy="153.2" r="2.2"/><circle class="race-dot" data-item cx="133" cy="153.2" r="2.2"/><circle class="race-dot" data-item cx="149.5" cy="167" r="2.2"/><circle class="race-dot" data-item cx="166" cy="153.2" r="2.2"/><circle class="race-dot" data-item cx="182.5" cy="142.9" r="2.2"/><circle class="race-dot" data-item cx="199" cy="167" r="2.2"/><circle class="race-dot" data-item cx="215.5" cy="153.2" r="2.2"/><circle class="race-dot" data-item cx="232" cy="153.2" r="2.2"/><circle class="race-dot" data-item cx="248.5" cy="167" r="2.2"/><circle class="race-dot" data-item cx="265" cy="167" r="2.2"/><circle class="race-dot" data-item cx="281.5" cy="153.2" r="2.2"/></g>
  <circle class="race-start" cx="34" cy="200" r="3.2"/>
  <text class="fig-note" x="45.5" y="173" text-anchor="end">1</text>
  <text class="fig-note" x="83.5" y="145.2" text-anchor="middle">2.125</text>
  <text class="fig-note" x="182.5" y="134.9" text-anchor="middle">2.59</text>
  <text class="fig-note" x="199" y="181" text-anchor="middle">1.5</text>
  <text class="fig-text" x="8" y="234">mini-batch: 9 updates</text>
  <path class="fig-line" d="M34 310 H288 M34 310 V242"/>
  <path class="fig-line race-dash" d="M34 266 H288"/>
  <text class="fig-note" x="30" y="270" text-anchor="end">2</text>
  <text class="fig-note" x="26" y="314" text-anchor="end">0</text>
  <path class="fig-line" d="M116.5 310 V314"/>
  <text class="fig-note" x="116.5" y="325" text-anchor="middle">5</text>
  <path class="fig-line" d="M199 310 V314"/>
  <text class="fig-note" x="199" y="325" text-anchor="middle">10</text>
  <path class="fig-line" d="M281.5 310 V314"/>
  <text class="fig-note" x="281.5" y="325" text-anchor="middle">15</text>
  <path class="fig-line fig-focus" d="M34 310 L67 282.5 L100 274.9 L116.5 277 L149.5 270.1 L182.5 273.6 L199 260.7 L232 264 L265 270.5 L281.5 258.4"/>
  <g data-count="9"><circle class="race-dot" data-item cx="67" cy="282.5" r="2.2"/><circle class="race-dot" data-item cx="100" cy="274.9" r="2.2"/><circle class="race-dot" data-item cx="116.5" cy="277" r="2.2"/><circle class="race-dot" data-item cx="149.5" cy="270.1" r="2.2"/><circle class="race-dot" data-item cx="182.5" cy="273.6" r="2.2"/><circle class="race-dot" data-item cx="199" cy="260.7" r="2.2"/><circle class="race-dot" data-item cx="232" cy="264" r="2.2"/><circle class="race-dot" data-item cx="265" cy="270.5" r="2.2"/><circle class="race-dot" data-item cx="281.5" cy="258.4" r="2.2"/></g>
  <circle class="race-start" cx="34" cy="310" r="3.2"/>
  <text class="fig-note" x="71" y="295.5" text-anchor="start">1.25</text>
  <text class="fig-note" x="281.5" y="250.4" text-anchor="middle">2.35</text>
  <text class="fig-note" x="288" y="339" text-anchor="end">rows read</text>
  <text class="fig-note" x="34" y="339">height: the line's slope</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 302" role="img" aria-label="Three small contour maps of the cost with distance standardized: the intercept across, the weight on the distance up, and round rings around the lowest point. Each shows a path from the same starting line after 60 rows have been read, twelve passes. Batch, 12 updates: a straight row of points, each a quarter closer to the lowest point, ending on it. Mini-batch, 36 updates: a path that wobbles towards the lowest point and ends in a small tangle around it. Stochastic, 60 updates: a zigzag path with sharp turns that ends in a wider tangle around the lowest point.">
  <style>.paths-dot { fill: var(--accent); } .paths-start { fill: var(--bg); stroke: var(--fg); } .paths-low { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="17">batch</text>
  <rect class="fig-line" x="8" y="22" width="134" height="110"/>
  <path class="fig-line" d="M125.6 57.1 L125.6 56 L125.5 54.9 L125.3 53.8 L125.1 52.7 L124.9 51.7 L124.6 50.6 L124.2 49.6 L123.8 48.6 L123.3 47.6 L122.8 46.6 L122.2 45.7 L121.6 44.8 L120.9 43.9 L120.2 43.1 L119.4 42.3 L118.7 41.5 L117.8 40.8 L116.9 40.1 L116 39.5 L115.1 38.9 L114.1 38.4 L113.1 37.9 L112.1 37.5 L111.1 37.1 L110 36.8 L109 36.6 L107.9 36.4 L106.8 36.2 L105.7 36.1 L104.6 36.1 L103.5 36.1 L102.4 36.2 L101.3 36.4 L100.2 36.6 L99.2 36.8 L98.1 37.1 L97.1 37.5 L96.1 37.9 L95.1 38.4 L94.1 38.9 L93.2 39.5 L92.3 40.1 L91.4 40.8 L90.5 41.5 L89.8 42.3 L89 43.1 L88.3 43.9 L87.6 44.8 L87 45.7 L86.4 46.6 L85.9 47.6 L85.4 48.6 L85 49.6 L84.6 50.6 L84.3 51.7 L84.1 52.7 L83.9 53.8 L83.7 54.9 L83.6 56 L83.6 57.1 L83.6 58.2 L83.7 59.3 L83.9 60.4 L84.1 61.5 L84.3 62.5 L84.6 63.6 L85 64.6 L85.4 65.6 L85.9 66.6 L86.4 67.6 L87 68.5 L87.6 69.4 L88.3 70.3 L89 71.2 L89.8 72 L90.5 72.7 L91.4 73.4 L92.3 74.1 L93.2 74.7 L94.1 75.3 L95.1 75.8 L96.1 76.3 L97.1 76.7 L98.1 77.1 L99.2 77.4 L100.2 77.6 L101.3 77.8 L102.4 78 L103.5 78.1 L104.6 78.1 L105.7 78.1 L106.8 78 L107.9 77.8 L109 77.6 L110 77.4 L111.1 77.1 L112.1 76.7 L113.1 76.3 L114.1 75.8 L115.1 75.3 L116 74.7 L116.9 74.1 L117.8 73.4 L118.7 72.7 L119.4 72 L120.2 71.2 L120.9 70.3 L121.6 69.4 L122.2 68.5 L122.8 67.6 L123.3 66.6 L123.8 65.6 L124.2 64.6 L124.6 63.6 L124.9 62.5 L125.1 61.5 L125.3 60.4 L125.5 59.3 L125.6 58.2 L125.6 57.1"/>
  <path class="fig-line" d="M141 36.1 L139.8 34.2 L138.6 32.4 L137.2 30.7 L135.8 29 L134.3 27.4 L132.7 25.9 L131 24.5 L129.3 23.1 M79.9 23.1 L78.2 24.5 L76.5 25.9 L74.9 27.4 L73.4 29 L72 30.7 L70.6 32.4 L69.4 34.2 L68.2 36.1 L67.2 38 L66.2 40 L65.4 42.1 L64.7 44.1 L64 46.2 L63.5 48.4 L63.1 50.5 L62.8 52.7 L62.7 54.9 L62.6 57.1 L62.7 59.3 L62.8 61.5 L63.1 63.7 L63.5 65.8 L64 68 L64.7 70.1 L65.4 72.2 L66.2 74.2 L67.2 76.2 L68.2 78.1 L69.4 80 L70.6 81.8 L72 83.5 L73.4 85.2 L74.9 86.8 L76.5 88.3 L78.2 89.7 L79.9 91.1 L81.7 92.3 L83.6 93.5 L85.5 94.5 L87.5 95.5 L89.5 96.3 L91.6 97 L93.7 97.7 L95.9 98.2 L98 98.6 L100.2 98.9 L102.4 99 L104.6 99.1 L106.8 99 L109 98.9 L111.2 98.6 L113.3 98.2 L115.5 97.7 L117.6 97 L119.7 96.3 L121.7 95.5 L123.7 94.5 L125.6 93.5 L127.5 92.3 L129.3 91.1 L131 89.7 L132.7 88.3 L134.3 86.8 L135.8 85.2 L137.2 83.5 L138.6 81.8 L139.8 80 L141 78.1"/>
  <path class="fig-line" d="M51.8 22.8 L50 25.6 L48.5 28.5 L47 31.5 L45.8 34.5 L44.7 37.6 L43.7 40.8 L43 44 L42.4 47.2 L41.9 50.5 L41.7 53.8 L41.6 57.1 L41.7 60.4 L41.9 63.7 L42.4 67 L43 70.2 L43.7 73.4 L44.7 76.6 L45.8 79.7 L47 82.7 L48.5 85.7 L50 88.6 L51.8 91.4 L53.6 94.1 L55.6 96.8 L57.8 99.3 L60.1 101.7 L62.4 103.9 L65 106.1 L67.6 108.1 L70.3 109.9 L73.1 111.7 L76 113.2 L79 114.7 L82 115.9 L85.1 117 L88.3 118 L91.5 118.7 L94.7 119.3 L98 119.8 L101.3 120 L104.6 120.1 L107.9 120 L111.2 119.8 L114.5 119.3 L117.7 118.7 L120.9 118 L124.1 117 L127.2 115.9 L130.2 114.7 L133.2 113.2 L136.1 111.7 L138.9 109.9"/>
  <path class="fig-line" d="M27.9 22.9 L26.2 27 L24.7 31.1 L23.5 35.4 L22.4 39.6 L21.6 44 L21.1 48.3 L20.7 52.7 L20.6 57.1 L20.7 61.5 L21.1 65.9 L21.6 70.2 L22.4 74.6 L23.5 78.8 L24.7 83.1 L26.2 87.2 L27.9 91.3 L29.8 95.2 L31.9 99.1 L34.2 102.9 L36.6 106.5 L39.3 110 L42.2 113.3 L45.2 116.5 L48.4 119.5 L51.7 122.4 L55.2 125.1 L58.9 127.6 L62.6 129.8"/>
  <path class="fig-line" d="M8.7 99.8 L11 104.8 L13.7 109.6 L16.5 114.3 L19.7 118.8 L23 123.2 L26.6 127.4 L30.4 131.3"/>
  <path class="fig-line fig-focus" d="M20.6 116.5 L41.6 101.7 L57.4 90.5 L69.2 82.2 L78 75.9 L84.7 71.2 L89.6 67.7 L93.4 65 L96.2 63 L98.3 61.6 L99.9 60.4 L101.1 59.6 L101.9 59"/>
  <g data-count="12"><circle class="paths-dot" data-item cx="41.6" cy="101.7" r="1.5"/><circle class="paths-dot" data-item cx="57.4" cy="90.5" r="1.5"/><circle class="paths-dot" data-item cx="69.2" cy="82.2" r="1.5"/><circle class="paths-dot" data-item cx="78" cy="75.9" r="1.5"/><circle class="paths-dot" data-item cx="84.7" cy="71.2" r="1.5"/><circle class="paths-dot" data-item cx="89.6" cy="67.7" r="1.5"/><circle class="paths-dot" data-item cx="93.4" cy="65" r="1.5"/><circle class="paths-dot" data-item cx="96.2" cy="63" r="1.5"/><circle class="paths-dot" data-item cx="98.3" cy="61.6" r="1.5"/><circle class="paths-dot" data-item cx="99.9" cy="60.4" r="1.5"/><circle class="paths-dot" data-item cx="101.1" cy="59.6" r="1.5"/><circle class="paths-dot" data-item cx="101.9" cy="59" r="1.5"/></g>
  <circle class="paths-low" cx="104.6" cy="57.1" r="2.5"/>
  <circle class="paths-start" cx="20.6" cy="116.5" r="3.5"/>
  <text class="fig-note" x="8" y="146">12 updates</text>
  <text class="fig-text" x="158" y="17">mini-batch</text>
  <rect class="fig-line" x="158" y="22" width="134" height="110"/>
  <path class="fig-line" d="M275.6 57.1 L275.6 56 L275.5 54.9 L275.3 53.8 L275.1 52.7 L274.9 51.7 L274.6 50.6 L274.2 49.6 L273.8 48.6 L273.3 47.6 L272.8 46.6 L272.2 45.7 L271.6 44.8 L270.9 43.9 L270.2 43.1 L269.4 42.3 L268.7 41.5 L267.8 40.8 L266.9 40.1 L266 39.5 L265.1 38.9 L264.1 38.4 L263.1 37.9 L262.1 37.5 L261.1 37.1 L260 36.8 L259 36.6 L257.9 36.4 L256.8 36.2 L255.7 36.1 L254.6 36.1 L253.5 36.1 L252.4 36.2 L251.3 36.4 L250.2 36.6 L249.2 36.8 L248.1 37.1 L247.1 37.5 L246.1 37.9 L245.1 38.4 L244.1 38.9 L243.2 39.5 L242.3 40.1 L241.4 40.8 L240.5 41.5 L239.8 42.3 L239 43.1 L238.3 43.9 L237.6 44.8 L237 45.7 L236.4 46.6 L235.9 47.6 L235.4 48.6 L235 49.6 L234.6 50.6 L234.3 51.7 L234.1 52.7 L233.9 53.8 L233.7 54.9 L233.6 56 L233.6 57.1 L233.6 58.2 L233.7 59.3 L233.9 60.4 L234.1 61.5 L234.3 62.5 L234.6 63.6 L235 64.6 L235.4 65.6 L235.9 66.6 L236.4 67.6 L237 68.5 L237.6 69.4 L238.3 70.3 L239 71.2 L239.8 72 L240.5 72.7 L241.4 73.4 L242.3 74.1 L243.2 74.7 L244.1 75.3 L245.1 75.8 L246.1 76.3 L247.1 76.7 L248.1 77.1 L249.2 77.4 L250.2 77.6 L251.3 77.8 L252.4 78 L253.5 78.1 L254.6 78.1 L255.7 78.1 L256.8 78 L257.9 77.8 L259 77.6 L260 77.4 L261.1 77.1 L262.1 76.7 L263.1 76.3 L264.1 75.8 L265.1 75.3 L266 74.7 L266.9 74.1 L267.8 73.4 L268.7 72.7 L269.4 72 L270.2 71.2 L270.9 70.3 L271.6 69.4 L272.2 68.5 L272.8 67.6 L273.3 66.6 L273.8 65.6 L274.2 64.6 L274.6 63.6 L274.9 62.5 L275.1 61.5 L275.3 60.4 L275.5 59.3 L275.6 58.2 L275.6 57.1"/>
  <path class="fig-line" d="M291 36.1 L289.8 34.2 L288.6 32.4 L287.2 30.7 L285.8 29 L284.3 27.4 L282.7 25.9 L281 24.5 L279.3 23.1 M229.9 23.1 L228.2 24.5 L226.5 25.9 L224.9 27.4 L223.4 29 L222 30.7 L220.6 32.4 L219.4 34.2 L218.2 36.1 L217.2 38 L216.2 40 L215.4 42.1 L214.7 44.1 L214 46.2 L213.5 48.4 L213.1 50.5 L212.8 52.7 L212.7 54.9 L212.6 57.1 L212.7 59.3 L212.8 61.5 L213.1 63.7 L213.5 65.8 L214 68 L214.7 70.1 L215.4 72.2 L216.2 74.2 L217.2 76.2 L218.2 78.1 L219.4 80 L220.6 81.8 L222 83.5 L223.4 85.2 L224.9 86.8 L226.5 88.3 L228.2 89.7 L229.9 91.1 L231.7 92.3 L233.6 93.5 L235.5 94.5 L237.5 95.5 L239.5 96.3 L241.6 97 L243.7 97.7 L245.9 98.2 L248 98.6 L250.2 98.9 L252.4 99 L254.6 99.1 L256.8 99 L259 98.9 L261.2 98.6 L263.3 98.2 L265.5 97.7 L267.6 97 L269.7 96.3 L271.7 95.5 L273.7 94.5 L275.6 93.5 L277.5 92.3 L279.3 91.1 L281 89.7 L282.7 88.3 L284.3 86.8 L285.8 85.2 L287.2 83.5 L288.6 81.8 L289.8 80 L291 78.1"/>
  <path class="fig-line" d="M201.8 22.8 L200 25.6 L198.5 28.5 L197 31.5 L195.8 34.5 L194.7 37.6 L193.7 40.8 L193 44 L192.4 47.2 L191.9 50.5 L191.7 53.8 L191.6 57.1 L191.7 60.4 L191.9 63.7 L192.4 67 L193 70.2 L193.7 73.4 L194.7 76.6 L195.8 79.7 L197 82.7 L198.5 85.7 L200 88.6 L201.8 91.4 L203.6 94.1 L205.6 96.8 L207.8 99.3 L210.1 101.7 L212.4 103.9 L215 106.1 L217.6 108.1 L220.3 109.9 L223.1 111.7 L226 113.2 L229 114.7 L232 115.9 L235.1 117 L238.3 118 L241.5 118.7 L244.7 119.3 L248 119.8 L251.3 120 L254.6 120.1 L257.9 120 L261.2 119.8 L264.5 119.3 L267.7 118.7 L270.9 118 L274.1 117 L277.2 115.9 L280.2 114.7 L283.2 113.2 L286.1 111.7 L288.9 109.9"/>
  <path class="fig-line" d="M177.9 22.9 L176.2 27 L174.7 31.1 L173.5 35.4 L172.4 39.6 L171.6 44 L171.1 48.3 L170.7 52.7 L170.6 57.1 L170.7 61.5 L171.1 65.9 L171.6 70.2 L172.4 74.6 L173.5 78.8 L174.7 83.1 L176.2 87.2 L177.9 91.3 L179.8 95.2 L181.9 99.1 L184.2 102.9 L186.6 106.5 L189.3 110 L192.2 113.3 L195.2 116.5 L198.4 119.5 L201.7 122.4 L205.2 125.1 L208.9 127.6 L212.6 129.8"/>
  <path class="fig-line" d="M158.7 99.8 L161 104.8 L163.7 109.6 L166.5 114.3 L169.7 118.8 L173 123.2 L176.6 127.4 L180.4 131.3"/>
  <path class="fig-line fig-focus" d="M170.6 116.5 L202.1 101.7 L215.2 86.8 L209.3 82.6 L218.8 88 L222.6 75.1 L244.3 59.8 L252.3 55 L252.9 63.5 L241.7 55.6 L242.7 59.5 L243.5 60.5 L257.4 50.7 L255.7 51.9 L251.9 57.2 L263.1 49.2 L265.5 46.8 L262.9 47.1 L252 62.5 L252.7 54.4 L250.1 58.4 L256 66.8 L256.5 67.8 L249.1 64.7 L262.3 55.3 L263.3 58.1 L261.2 50.6 L252 63.6 L254.1 66.1 L254.2 57.6 L249.2 64.6 L251.9 67.4 L257.9 63.5 L245.5 54.7 L242.7 51.9 L245.7 61.9 L259.3 52.3"/>
  <g data-count="36"><circle class="paths-dot" data-item cx="202.1" cy="101.7" r="1.5"/><circle class="paths-dot" data-item cx="215.2" cy="86.8" r="1.5"/><circle class="paths-dot" data-item cx="209.3" cy="82.6" r="1.5"/><circle class="paths-dot" data-item cx="218.8" cy="88" r="1.5"/><circle class="paths-dot" data-item cx="222.6" cy="75.1" r="1.5"/><circle class="paths-dot" data-item cx="244.3" cy="59.8" r="1.5"/><circle class="paths-dot" data-item cx="252.3" cy="55" r="1.5"/><circle class="paths-dot" data-item cx="252.9" cy="63.5" r="1.5"/><circle class="paths-dot" data-item cx="241.7" cy="55.6" r="1.5"/><circle class="paths-dot" data-item cx="242.7" cy="59.5" r="1.5"/><circle class="paths-dot" data-item cx="243.5" cy="60.5" r="1.5"/><circle class="paths-dot" data-item cx="257.4" cy="50.7" r="1.5"/><circle class="paths-dot" data-item cx="255.7" cy="51.9" r="1.5"/><circle class="paths-dot" data-item cx="251.9" cy="57.2" r="1.5"/><circle class="paths-dot" data-item cx="263.1" cy="49.2" r="1.5"/><circle class="paths-dot" data-item cx="265.5" cy="46.8" r="1.5"/><circle class="paths-dot" data-item cx="262.9" cy="47.1" r="1.5"/><circle class="paths-dot" data-item cx="252" cy="62.5" r="1.5"/><circle class="paths-dot" data-item cx="252.7" cy="54.4" r="1.5"/><circle class="paths-dot" data-item cx="250.1" cy="58.4" r="1.5"/><circle class="paths-dot" data-item cx="256" cy="66.8" r="1.5"/><circle class="paths-dot" data-item cx="256.5" cy="67.8" r="1.5"/><circle class="paths-dot" data-item cx="249.1" cy="64.7" r="1.5"/><circle class="paths-dot" data-item cx="262.3" cy="55.3" r="1.5"/><circle class="paths-dot" data-item cx="263.3" cy="58.1" r="1.5"/><circle class="paths-dot" data-item cx="261.2" cy="50.6" r="1.5"/><circle class="paths-dot" data-item cx="252" cy="63.6" r="1.5"/><circle class="paths-dot" data-item cx="254.1" cy="66.1" r="1.5"/><circle class="paths-dot" data-item cx="254.2" cy="57.6" r="1.5"/><circle class="paths-dot" data-item cx="249.2" cy="64.6" r="1.5"/><circle class="paths-dot" data-item cx="251.9" cy="67.4" r="1.5"/><circle class="paths-dot" data-item cx="257.9" cy="63.5" r="1.5"/><circle class="paths-dot" data-item cx="245.5" cy="54.7" r="1.5"/><circle class="paths-dot" data-item cx="242.7" cy="51.9" r="1.5"/><circle class="paths-dot" data-item cx="245.7" cy="61.9" r="1.5"/><circle class="paths-dot" data-item cx="259.3" cy="52.3" r="1.5"/></g>
  <circle class="paths-low" cx="254.6" cy="57.1" r="2.5"/>
  <circle class="paths-start" cx="170.6" cy="116.5" r="3.5"/>
  <text class="fig-note" x="158" y="146">36 updates</text>
  <text class="fig-text" x="8" y="167">stochastic</text>
  <rect class="fig-line" x="8" y="172" width="134" height="110"/>
  <path class="fig-line" d="M125.6 207.1 L125.6 206 L125.5 204.9 L125.3 203.8 L125.1 202.7 L124.9 201.7 L124.6 200.6 L124.2 199.6 L123.8 198.6 L123.3 197.6 L122.8 196.6 L122.2 195.7 L121.6 194.8 L120.9 193.9 L120.2 193.1 L119.4 192.3 L118.7 191.5 L117.8 190.8 L116.9 190.1 L116 189.5 L115.1 188.9 L114.1 188.4 L113.1 187.9 L112.1 187.5 L111.1 187.1 L110 186.8 L109 186.6 L107.9 186.4 L106.8 186.2 L105.7 186.1 L104.6 186.1 L103.5 186.1 L102.4 186.2 L101.3 186.4 L100.2 186.6 L99.2 186.8 L98.1 187.1 L97.1 187.5 L96.1 187.9 L95.1 188.4 L94.1 188.9 L93.2 189.5 L92.3 190.1 L91.4 190.8 L90.5 191.5 L89.8 192.3 L89 193.1 L88.3 193.9 L87.6 194.8 L87 195.7 L86.4 196.6 L85.9 197.6 L85.4 198.6 L85 199.6 L84.6 200.6 L84.3 201.7 L84.1 202.7 L83.9 203.8 L83.7 204.9 L83.6 206 L83.6 207.1 L83.6 208.2 L83.7 209.3 L83.9 210.4 L84.1 211.5 L84.3 212.5 L84.6 213.6 L85 214.6 L85.4 215.6 L85.9 216.6 L86.4 217.6 L87 218.5 L87.6 219.4 L88.3 220.3 L89 221.2 L89.8 222 L90.5 222.7 L91.4 223.4 L92.3 224.1 L93.2 224.7 L94.1 225.3 L95.1 225.8 L96.1 226.3 L97.1 226.7 L98.1 227.1 L99.2 227.4 L100.2 227.6 L101.3 227.8 L102.4 228 L103.5 228.1 L104.6 228.1 L105.7 228.1 L106.8 228 L107.9 227.8 L109 227.6 L110 227.4 L111.1 227.1 L112.1 226.7 L113.1 226.3 L114.1 225.8 L115.1 225.3 L116 224.7 L116.9 224.1 L117.8 223.4 L118.7 222.7 L119.4 222 L120.2 221.2 L120.9 220.3 L121.6 219.4 L122.2 218.5 L122.8 217.6 L123.3 216.6 L123.8 215.6 L124.2 214.6 L124.6 213.6 L124.9 212.5 L125.1 211.5 L125.3 210.4 L125.5 209.3 L125.6 208.2 L125.6 207.1"/>
  <path class="fig-line" d="M141 186.1 L139.8 184.2 L138.6 182.4 L137.2 180.7 L135.8 179 L134.3 177.4 L132.7 175.9 L131 174.5 L129.3 173.1 M79.9 173.1 L78.2 174.5 L76.5 175.9 L74.9 177.4 L73.4 179 L72 180.7 L70.6 182.4 L69.4 184.2 L68.2 186.1 L67.2 188 L66.2 190 L65.4 192.1 L64.7 194.1 L64 196.2 L63.5 198.4 L63.1 200.5 L62.8 202.7 L62.7 204.9 L62.6 207.1 L62.7 209.3 L62.8 211.5 L63.1 213.7 L63.5 215.8 L64 218 L64.7 220.1 L65.4 222.2 L66.2 224.2 L67.2 226.2 L68.2 228.1 L69.4 230 L70.6 231.8 L72 233.5 L73.4 235.2 L74.9 236.8 L76.5 238.3 L78.2 239.7 L79.9 241.1 L81.7 242.3 L83.6 243.5 L85.5 244.5 L87.5 245.5 L89.5 246.3 L91.6 247 L93.7 247.7 L95.9 248.2 L98 248.6 L100.2 248.9 L102.4 249 L104.6 249.1 L106.8 249 L109 248.9 L111.2 248.6 L113.3 248.2 L115.5 247.7 L117.6 247 L119.7 246.3 L121.7 245.5 L123.7 244.5 L125.6 243.5 L127.5 242.3 L129.3 241.1 L131 239.7 L132.7 238.3 L134.3 236.8 L135.8 235.2 L137.2 233.5 L138.6 231.8 L139.8 230 L141 228.1"/>
  <path class="fig-line" d="M51.8 172.8 L50 175.6 L48.5 178.5 L47 181.5 L45.8 184.5 L44.7 187.6 L43.7 190.8 L43 194 L42.4 197.2 L41.9 200.5 L41.7 203.8 L41.6 207.1 L41.7 210.4 L41.9 213.7 L42.4 217 L43 220.2 L43.7 223.4 L44.7 226.6 L45.8 229.7 L47 232.7 L48.5 235.7 L50 238.6 L51.8 241.4 L53.6 244.1 L55.6 246.8 L57.8 249.3 L60.1 251.7 L62.4 253.9 L65 256.1 L67.6 258.1 L70.3 259.9 L73.1 261.7 L76 263.2 L79 264.7 L82 265.9 L85.1 267 L88.3 268 L91.5 268.7 L94.7 269.3 L98 269.8 L101.3 270 L104.6 270.1 L107.9 270 L111.2 269.8 L114.5 269.3 L117.7 268.7 L120.9 268 L124.1 267 L127.2 265.9 L130.2 264.7 L133.2 263.2 L136.1 261.7 L138.9 259.9"/>
  <path class="fig-line" d="M27.9 172.9 L26.2 177 L24.7 181.1 L23.5 185.4 L22.4 189.6 L21.6 194 L21.1 198.3 L20.7 202.7 L20.6 207.1 L20.7 211.5 L21.1 215.9 L21.6 220.2 L22.4 224.6 L23.5 228.8 L24.7 233.1 L26.2 237.2 L27.9 241.3 L29.8 245.2 L31.9 249.1 L34.2 252.9 L36.6 256.5 L39.3 260 L42.2 263.3 L45.2 266.5 L48.4 269.5 L51.7 272.4 L55.2 275.1 L58.9 277.6 L62.6 279.8"/>
  <path class="fig-line" d="M8.7 249.8 L11 254.8 L13.7 259.6 L16.5 264.3 L19.7 268.8 L23 273.2 L26.6 277.4 L30.4 281.3"/>
  <path class="fig-line fig-focus" d="M20.6 266.5 L20.6 266.5 L41.6 266.5 L41.6 266.5 L78.4 240.5 L101.3 224.3 L88.6 215.3 L95 224.3 L96.6 226.5 L96.9 227.1 L112.9 215.8 L108.6 221.8 L107.6 221.8 L106.9 220.8 L93.4 211.3 L92.4 212.7 L92.2 213 L95.3 213 L97.6 213 L87.8 206.1 L97.6 219.9 L99.4 219.9 L87.9 211.8 L95.7 222.8 L97.9 222.8 L99.6 222.8 L87.6 214.3 L80 209 L86.2 209 L90.8 209 L94.2 209 L101.4 219.1 L101.2 219.4 L102.1 219.4 L115.4 210 L108.5 219.8 L94.7 210.1 L86.2 204 L80.8 200.3 L96.1 189.5 L98.2 189.5 L111.3 208 L104.7 217.3 L104.7 217.3 L106.3 219.6 L105.9 219.6 L104.7 221.2 L104.7 221.2 L104.4 221.6 L91.4 212.4 L106.1 202 L115.3 195.5 L103.3 212.5 L103.6 212.5 L115.3 204.2 L122.6 199.1 L109 189.5 L100.6 183.5 L101.6 183.5 L102.3 183.5 L116.5 203.5"/>
  <g data-count="60"><circle class="paths-dot" data-item cx="20.6" cy="266.5" r="1.5"/><circle class="paths-dot" data-item cx="41.6" cy="266.5" r="1.5"/><circle class="paths-dot" data-item cx="41.6" cy="266.5" r="1.5"/><circle class="paths-dot" data-item cx="78.4" cy="240.5" r="1.5"/><circle class="paths-dot" data-item cx="101.3" cy="224.3" r="1.5"/><circle class="paths-dot" data-item cx="88.6" cy="215.3" r="1.5"/><circle class="paths-dot" data-item cx="95" cy="224.3" r="1.5"/><circle class="paths-dot" data-item cx="96.6" cy="226.5" r="1.5"/><circle class="paths-dot" data-item cx="96.9" cy="227.1" r="1.5"/><circle class="paths-dot" data-item cx="112.9" cy="215.8" r="1.5"/><circle class="paths-dot" data-item cx="108.6" cy="221.8" r="1.5"/><circle class="paths-dot" data-item cx="107.6" cy="221.8" r="1.5"/><circle class="paths-dot" data-item cx="106.9" cy="220.8" r="1.5"/><circle class="paths-dot" data-item cx="93.4" cy="211.3" r="1.5"/><circle class="paths-dot" data-item cx="92.4" cy="212.7" r="1.5"/><circle class="paths-dot" data-item cx="92.2" cy="213" r="1.5"/><circle class="paths-dot" data-item cx="95.3" cy="213" r="1.5"/><circle class="paths-dot" data-item cx="97.6" cy="213" r="1.5"/><circle class="paths-dot" data-item cx="87.8" cy="206.1" r="1.5"/><circle class="paths-dot" data-item cx="97.6" cy="219.9" r="1.5"/><circle class="paths-dot" data-item cx="99.4" cy="219.9" r="1.5"/><circle class="paths-dot" data-item cx="87.9" cy="211.8" r="1.5"/><circle class="paths-dot" data-item cx="95.7" cy="222.8" r="1.5"/><circle class="paths-dot" data-item cx="97.9" cy="222.8" r="1.5"/><circle class="paths-dot" data-item cx="99.6" cy="222.8" r="1.5"/><circle class="paths-dot" data-item cx="87.6" cy="214.3" r="1.5"/><circle class="paths-dot" data-item cx="80" cy="209" r="1.5"/><circle class="paths-dot" data-item cx="86.2" cy="209" r="1.5"/><circle class="paths-dot" data-item cx="90.8" cy="209" r="1.5"/><circle class="paths-dot" data-item cx="94.2" cy="209" r="1.5"/><circle class="paths-dot" data-item cx="101.4" cy="219.1" r="1.5"/><circle class="paths-dot" data-item cx="101.2" cy="219.4" r="1.5"/><circle class="paths-dot" data-item cx="102.1" cy="219.4" r="1.5"/><circle class="paths-dot" data-item cx="115.4" cy="210" r="1.5"/><circle class="paths-dot" data-item cx="108.5" cy="219.8" r="1.5"/><circle class="paths-dot" data-item cx="94.7" cy="210.1" r="1.5"/><circle class="paths-dot" data-item cx="86.2" cy="204" r="1.5"/><circle class="paths-dot" data-item cx="80.8" cy="200.3" r="1.5"/><circle class="paths-dot" data-item cx="96.1" cy="189.5" r="1.5"/><circle class="paths-dot" data-item cx="98.2" cy="189.5" r="1.5"/><circle class="paths-dot" data-item cx="111.3" cy="208" r="1.5"/><circle class="paths-dot" data-item cx="104.7" cy="217.3" r="1.5"/><circle class="paths-dot" data-item cx="104.7" cy="217.3" r="1.5"/><circle class="paths-dot" data-item cx="106.3" cy="219.6" r="1.5"/><circle class="paths-dot" data-item cx="105.9" cy="219.6" r="1.5"/><circle class="paths-dot" data-item cx="104.7" cy="221.2" r="1.5"/><circle class="paths-dot" data-item cx="104.7" cy="221.2" r="1.5"/><circle class="paths-dot" data-item cx="104.4" cy="221.6" r="1.5"/><circle class="paths-dot" data-item cx="91.4" cy="212.4" r="1.5"/><circle class="paths-dot" data-item cx="106.1" cy="202" r="1.5"/><circle class="paths-dot" data-item cx="115.3" cy="195.5" r="1.5"/><circle class="paths-dot" data-item cx="103.3" cy="212.5" r="1.5"/><circle class="paths-dot" data-item cx="103.6" cy="212.5" r="1.5"/><circle class="paths-dot" data-item cx="115.3" cy="204.2" r="1.5"/><circle class="paths-dot" data-item cx="122.6" cy="199.1" r="1.5"/><circle class="paths-dot" data-item cx="109" cy="189.5" r="1.5"/><circle class="paths-dot" data-item cx="100.6" cy="183.5" r="1.5"/><circle class="paths-dot" data-item cx="101.6" cy="183.5" r="1.5"/><circle class="paths-dot" data-item cx="102.3" cy="183.5" r="1.5"/><circle class="paths-dot" data-item cx="116.5" cy="203.5" r="1.5"/></g>
  <circle class="paths-low" cx="104.6" cy="207.1" r="2.5"/>
  <circle class="paths-start" cx="20.6" cy="266.5" r="3.5"/>
  <text class="fig-note" x="8" y="296">60 updates</text>
  <text class="fig-note" x="158" y="186">in all three:</text>
  <text class="fig-note" x="158" y="204">the same start</text>
  <text class="fig-note" x="158" y="220">the same rate, 0.25</text>
  <text class="fig-note" x="158" y="236">60 rows read</text>
  <circle class="paths-start" cx="164" cy="258" r="3.5"/>
  <text class="fig-note" x="174" y="262">start</text>
  <circle class="paths-low" cx="164" cy="276" r="2.5"/>
  <text class="fig-note" x="174" y="280">lowest cost</text>
</svg>
```

```html figure=tree
<svg viewBox="0 0 300 204" role="img" aria-label="A tree. At the top: the parameters with the lowest cost J. Under it, two ways to find them: the closed form, which is one calculation, and gradient descent, which is many updates. Under gradient descent, three kinds: batch, where one update reads all rows, mini-batch, where it reads a few rows, and stochastic, where it reads 1 row.">
  <rect class="fig-box" x="8" y="8" width="284" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">parameters with the lowest cost J</text>
  <path class="fig-line" d="M22 34 V97 M22 59 H36 M22 97 H36"/>
  <rect class="fig-box" x="36" y="46" width="92" height="26" rx="4"/>
  <text class="fig-text" x="82" y="63" text-anchor="middle">closed form</text>
  <text class="fig-note" x="136" y="63">one calculation</text>
  <rect class="fig-box" x="36" y="84" width="126" height="26" rx="4"/>
  <text class="fig-text" x="99" y="101" text-anchor="middle">gradient descent</text>
  <text class="fig-note" x="170" y="101">many updates</text>
  <path class="fig-line" d="M99 110 V122 M67 122 H253 M67 122 V134 M160 122 V134 M253 122 V134"/>
  <rect class="fig-box" x="36" y="134" width="62" height="26" rx="4"/>
  <text class="fig-note" x="67" y="151" text-anchor="middle">batch</text>
  <rect class="fig-box" x="120" y="134" width="80" height="26" rx="4"/>
  <text class="fig-note" x="160" y="151" text-anchor="middle">mini-batch</text>
  <rect class="fig-box" x="214" y="134" width="78" height="26" rx="4"/>
  <text class="fig-note" x="253" y="151" text-anchor="middle">stochastic</text>
  <text class="fig-note" x="67" y="176" text-anchor="middle">all rows</text>
  <text class="fig-note" x="160" y="176" text-anchor="middle">a few rows</text>
  <text class="fig-note" x="253" y="176" text-anchor="middle">1 row</text>
  <text class="fig-note" x="8" y="196">bottom line: the rows one update reads</text>
</svg>
```
