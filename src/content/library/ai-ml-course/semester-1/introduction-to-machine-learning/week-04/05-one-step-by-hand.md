---
title: "One step of gradient descent, by hand"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Three worked examples of one iteration of gradient descent, with every number shown, and a check that the step helped."
---

You already know the [update rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) and the [formula for the slope of the cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). You know that every [iteration](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) reads the old parameters, computes a slope, and writes new ones. What you have not done yet is sit down with a few rows of data and turn every symbol in that rule into a number.

That is what this post does. Three examples, same method each time: one feature, two features, then two features after scaling. At the end of each example we check whether the step actually helped, because the rule on its own does not say.

## The recipe

The [update rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), for every parameter $\theta_j$:

$$
\begin{aligned}
&\theta_j := \theta_j \\
&\quad - \alpha \, \frac{1}{n}
  \sum_{i=1}^{n}
  \bigl( h_\theta(x^{(i)})
  - y^{(i)} \bigr)
  \, x_j^{(i)}
\end{aligned}
$$

Here $n$ is the number of rows. $h_\theta(x^{(i)})$ is the prediction for row $i$, also written $\hat{y}^{(i)}$. $y^{(i)}$ is the actual value. $x_j^{(i)}$ is row $i$'s value of feature $j$. $\alpha$ is the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). The symbol $:=$ means "becomes".

Every example below follows the same four steps:

1. A prediction for every row, using the old parameters.
2. A gap for every row: prediction minus actual, $h_\theta(x^{(i)}) - y^{(i)}$, in the same order as in the [formula for the slope](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). (The figures call this "error". Error and gap mean the same thing here.)
3. For each parameter: multiply the gaps by that parameter's feature column, add, divide by $n$ (this is the [slope of the cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)), multiply by $\alpha$, subtract from the old value.
4. Check: compute $J$ with the old parameters and again with the new ones.

All updates read the same gaps, computed from the old parameters. This is [simultaneous update](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/): you work out all the gaps first, then update. Any other order that uses only the old parameters gives the same result.

Notice that the uses of the rule differ only in the last factor, $x_j^{(i)}$: it is 1 for the intercept, the value of feature 1 for $\theta_1$, the value of feature 2 for $\theta_2$, and so on.

The [cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) for the check at the end:

$$
J = \frac{1}{2n}
  \sum_{i=1}^{n}
  \bigl( h_\theta(x^{(i)})
  - y^{(i)} \bigr)^2
$$

## One feature: file uploads

Three file uploads. The feature $x$ is size in GB, and $y$ is the upload time in minutes: (1, 3), (2, 5), (4, 6). The model is $\hat{y} = \theta_0 + \theta_1 x$. Start with $\theta_0 = 1$, $\theta_1 = 1$, $\alpha = 0.1$.

**Step 1: predictions.** Each prediction is $1 + 1 \cdot x$: that gives 2, 3, 5.

**Step 2: gaps.** Prediction minus actual: $2 - 3 = -1$, $3 - 5 = -2$, $5 - 6 = -1$. All three are negative, so all three are predicted too low.

**Step 3: updates.** For the intercept, the gaps are multiplied by 1 (the intercept's feature is always 1), so they go in unchanged. They add to $-4$. The slope of $J$ for the intercept is $-4/3 = -1.3333$. The new intercept:

$$
\begin{aligned}
\theta_0 &= 1 - 0.1 \times (-1.3333) \\
         &= 1.1333
\end{aligned}
$$

For the line's slope, each gap is multiplied by that row's $x$: $-1 \times 1 = -1$, $-2 \times 2 = -4$, $-1 \times 4 = -4$. They add to $-9$. The slope of $J$ is $-9/3 = -3$. The new slope:

$$
\begin{aligned}
\theta_1 &= 1 - 0.1 \times (-3) \\
         &= 1.3
\end{aligned}
$$

The whole table is below. Each column of the bottom section works the same way: sum the products, divide by $n$, multiply by $\alpha$, subtract from the old value.

```figure
single
One step for a line through three file uploads, from start to new parameters.
```

**Step 4: did the step help?** The cost before:

$$
\begin{aligned}
J &= \frac{1^2 + 2^2 + 1^2}{2 \times 3} \\
  &= \frac{6}{6} = 1
\end{aligned}
$$

The cost after: predictions with the new parameters are 2.4333, 3.7333, 6.3333. Gaps are $-0.5667$, $-1.2667$, $0.3333$. Squaring and adding: $0.3211 + 1.6044 + 0.1111 = 2.0367$. So $J = 2.0367 / 6 \approx 0.339$.

The cost fell from 1 to about 0.34. This step helped. The third row is now predicted too high, while the other two are still too low. One step does not give the best line: that one is about $\hat{y} = 2.5 + 0.93x$, with $J \approx 0.107$.

## Two features: three patients

Now a model with two features. We want to predict the relative risk of coronary heart disease ($y$) from BMI ($x_1$) and diastolic blood pressure in mm Hg ($x_2$). The assumption is that risk depends on these two only, and linearly. (The same patients also have a systolic pressure and a waist measurement, but those are not used by this model, so they do not appear in the table.)

The model:

$$
\hat{y} = \theta_0
  + \theta_1 x_1
  + \theta_2 x_2
$$

Here $\theta_0$ is the intercept, $\theta_1$ is the BMI weight, and $\theta_2$ is the diastolic weight. Some books write these as $w_0, w_1, w_2$, or as $\beta_0, \beta_1, \beta_2$. Three letters, same parameters. With $w$, the values after the update are often written $w_0', w_1', w_2'$.

The starting values are given, not picked at random: $\theta_0 = 5$, and the slope of each feature is $-0.03$, so $\theta_1 = \theta_2 = -0.03$. The learning rate is $\alpha = 0.02$. We will do one iteration.

The three rows are (BMI, diastolic, risk): (35, 80, 1.81), (25, 80, 1.22), (30, 100, 1.71).

```figure
data
Three patients, with the column of ones highlighted.
```

One thing to notice in that table: the column of ones. It is $x_0$, a feature that equals 1 in every row. It gives the intercept a feature of its own, so the [prediction becomes a weighted sum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/): $\theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2$, one term per parameter. That lets it be written as the dot product [$\theta^T x$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), and all three parameters follow the same rule.

### Step 1: predictions

Each feature is multiplied by its weight, then the terms are added. Row 1:

$$
\begin{aligned}
\hat{y} &= 5 + (-0.03)(35) \\
&\quad + (-0.03)(80) \\
&= 5 - 1.05 - 2.40 \\
&= 1.55
\end{aligned}
$$

Row 2: $5 - 0.75 - 2.40 = 1.85$. Row 3: $5 - 0.90 - 3.00 = 1.10$.

```figure
predict
The prediction for each patient, broken into three terms.
```

### Step 2: gaps

Prediction minus actual for each row: $1.55 - 1.81 = -0.26$. $1.85 - 1.22 = 0.63$. $1.10 - 1.71 = -0.61$.

A negative gap means the model predicted too low. Rows 1 and 3 are too low; row 2 is too high.

```figure
errors
Each gap as a line between the prediction (ring) and the actual value (dot).
```

### Step 3: the three updates

For the intercept, each gap is multiplied by 1, so the gaps go in unchanged. For $\theta_1$, each gap is multiplied by that row's BMI. For $\theta_2$, each gap is multiplied by that row's diastolic pressure.

```figure
updates
One column per parameter, from the three gaps to the three new values.
```

The row labelled "divided by 3" holds the three partial derivatives: the [slopes of $J$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). They are $-0.08$, $-3.8833$, and $-10.4667$.

Written out for $\theta_2$:

$$
\begin{aligned}
\theta_2 &= -0.03
  - \tfrac{0.02}{3}
  \times (-31.4) \\
&= -0.03 + 0.2093 \\
&= 0.1793
\end{aligned}
$$

Result: $\theta_0 = 5.0016$, $\theta_1 = 0.0477$, $\theta_2 = 0.1793$.

(The exact value of $\theta_1$ is $0.047666\ldots$; cut off after four decimal places without rounding, it reads 0.0476.)

### What changed, and which way

All three parameters went up. Every slope of $J$ was negative, and minus times minus is plus.

The slopes are negative because, in each of the three sums, the two rows predicted too low outweigh the one predicted too high.

But the distances are very different. The same three gaps were multiplied by 1 for the intercept, by numbers near 30 for BMI, and by numbers near 90 for diastolic pressure. A column with large values tends to get a large slope.

```figure
moved
How far one step moved each parameter. The diastolic weight rose about 130 times as far as the intercept.
```

### Step 4: did the cost fall?

One iteration does not tell you how many more are needed. It can tell you whether this step helped. Before you look at the figure below: do you expect $J$ to have fallen?

The cost before:

$$
\begin{aligned}
J &= \frac{0.26^2 + 0.63^2
  + 0.61^2}{2 \times 3} \\
&= \frac{0.8366}{6}
  \approx 0.14
\end{aligned}
$$

```figure
cost
Predictions before and after the step, beside the actual values, and the cost.
```

The cost after: predictions are 21.02, 20.54, 24.36. The gaps are 19.21, 19.32, 22.65. $J = 209.23$. It rose, by a lot.

What happened? The diastolic weight went up by 0.2093, and that weight is multiplied by a pressure of 80 or 100. That alone lifts each prediction by 17 to 21. The step went past the lowest point and landed much higher on the other side. A rate of 0.02 is too large for these columns. A walk that keeps this rate [diverges](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).

The reason is that the columns are unscaled. The cost surface is a narrow valley, and the rate has to suit its [steepest direction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). From this starting point on these three rows, the cost falls at every step only for a rate below about 0.000235. Where such a [limit comes from](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/) is a topic for later.

The arithmetic of the step is still correct. Computing $J$ before and after is exactly how a wrong rate gets found.

## The same step on scaled columns

[Standardize](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) each feature column first: $z = (x - \mu) / \sigma$, where $\mu$ is the mean and $\sigma$ the standard deviation of the column (dividing by $n$). The column of ones and $y$ stay as they are.

BMI: $\mu = 30$, $\sigma \approx 4.0825$. The [z-scores](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) for $z_1$: $1.2247$, $-1.2247$, $0$.

Diastolic: $\mu \approx 86.6667$, $\sigma \approx 9.4281$. The z-scores for $z_2$: $-0.7071$, $-0.7071$, $1.4142$.

The model on scaled columns is $\hat{y} = \theta_0 + \theta_1 z_1 + \theta_2 z_2$. Its parameters have different values than those for the columns as measured.

To compare fairly with the unscaled walk, we start on the same plane, rewritten in terms of the scaled columns. The intercept absorbs the means:

$$
\begin{aligned}
\theta_0 &= 5 - 0.03 \times 30 \\
&\quad - 0.03 \times 86.6667 \\
&= 1.5
\end{aligned}
$$

Each weight absorbs its column's standard deviation: $\theta_1 = -0.03 \times 4.0825 = -0.1225$, $\theta_2 = -0.03 \times 9.4281 = -0.2828$.

**Steps 1 and 2: predictions and gaps.** Same plane, so same predictions and same gaps: $-0.26$, $0.63$, $-0.61$. The cost is the same $J \approx 0.14$.

**Step 3: updates.** Now take a much larger learning rate: $\alpha = 0.5$.

```figure
scaled
The same step on standardized columns, with a learning rate of 0.5.
```

The sums are $-0.24$, $-1.0900$, $-1.1243$. The slopes are $-0.08$, $-0.3633$, $-0.3748$. Notice that the two feature weights now have slopes of about the same size. Before scaling they were $-3.88$ and $-10.47$.

New parameters: $\theta_0 = 1.54$, $\theta_1 = 0.0592$, $\theta_2 = -0.0955$.

**Step 4: did the cost fall?** After the step: predictions 1.68, 1.535, 1.405. Gaps $-0.13$, $0.315$, $-0.305$: each is exactly half of what it was before. Squares add to 0.2092, so $J = 0.2092/6 \approx 0.0349$, a quarter of 0.1394 (half the gap, squared). It fell.

The exact halving of the gaps belongs to these particular rows: the two scaled columns happen to be uncorrelated, and the plane can pass through all three points. In general, scaling makes a larger rate safe, but there is no such exact factor.

If an exercise gives you scaled columns with its own starting values, use those directly. The rewriting above is only for comparing with the unscaled walk. And remember: a new data row must be scaled with the same $\mu$ and $\sigma$ before it is used.

## Three walks side by side

The demo below runs the same iteration over and over, from the same starting plane, on three walks: rate 0.02 (unscaled), rate 0.0001 (unscaled), and rate 0.5 (scaled). It shows the three parameters, $J$, and a chart of $J$ after each step. The chart's vertical scale goes up in powers of ten.

The parameters are always shown for the columns as measured, so the three walks can be compared. For the scaled walk they are therefore not the numbers shown in the scaled-columns figure above.

Try this: choose "rate 0.02" and tap "step" until the walk stops (it stops once $J$ passes a million million, at step 4). Then choose "rate 0.0001" and tap "10 steps" a few times. Then do the same with "scaled". (After 6 steps of the scaled walk the demo says that the plane meets all three rows: every gap is then below 0.01.)

```js canvas title="More steps on the three patients" size=340x408 hide-code
// Gradient descent on the three patients, from the given starting values:
// intercept 5, both weights -0.03. Three walks can be chosen: the given
// learning rate 0.02, a much smaller rate, and standardized columns.
var BMI = [35, 25, 30], DIA = [80, 80, 100], RISK = [1.81, 1.22, 1.71], N = 3;

// Mean and standard deviation of a column, for standardizing it.
function mean(a) { return (a[0] + a[1] + a[2]) / N; }
function sd(a) {
  var m = mean(a), s = 0;
  for (var i = 0; i < N; i++) s += (a[i] - m) * (a[i] - m);
  return Math.sqrt(s / N);
}
var M1 = mean(BMI), S1 = sd(BMI), M2 = mean(DIA), S2 = sd(DIA);
var Z1 = BMI.map(function (v) { return (v - M1) / S1; });
var Z2 = DIA.map(function (v) { return (v - M2) / S2; });

// Each walk: its two feature columns, its rate, and its starting point.
// The scaled walk starts on the same plane, written for the new columns.
var walks = [
  { label: 'rate 0.02', x1: BMI, x2: DIA, rate: 0.02, start: [5, -0.03, -0.03], scaled: false },
  { label: 'rate 0.0001', x1: BMI, x2: DIA, rate: 0.0001, start: [5, -0.03, -0.03], scaled: false },
  { label: 'scaled', x1: Z1, x2: Z2, rate: 0.5,
    start: [5 - 0.03 * M1 - 0.03 * M2, -0.03 * S1, -0.03 * S2], scaled: true },
];
var wk = walks[0];
var theta, costs;

function cost(t) {
  var s = 0;
  for (var i = 0; i < N; i++) {
    var e = t[0] + t[1] * wk.x1[i] + t[2] * wk.x2[i] - RISK[i];
    s += e * e;
  }
  return s / (2 * N);
}
function again() { theta = wk.start.slice(); costs = [cost(theta)]; }
function choose(k) { wk = walks[k]; again(); }
function steps() { return costs.length - 1; }
function lost() { return costs[costs.length - 1] > 1e12; }

// One iteration: the three errors come from the old parameters, then all
// three parameters change together.
function stepOnce() {
  if (lost() || steps() >= 200) return;
  var g = [0, 0, 0];
  for (var i = 0; i < N; i++) {
    var e = theta[0] + theta[1] * wk.x1[i] + theta[2] * wk.x2[i] - RISK[i];
    g[0] += e;
    g[1] += e * wk.x1[i];
    g[2] += e * wk.x2[i];
  }
  theta = theta.map(function (t, j) { return t - wk.rate * g[j] / N; });
  costs.push(cost(theta));
}
function step(times) { for (var k = 0; k < times; k++) stepOnce(); }

// The parameters for the columns as measured, whichever walk is running.
function measured() {
  if (!wk.scaled) return theta;
  return [theta[0] - theta[1] * M1 / S1 - theta[2] * M2 / S2, theta[1] / S1, theta[2] / S2];
}

again();

// Layout, in canvas units.
var CL = 52, CR = 328, CT = 170, CB = 286, BY1 = 304, BY2 = 356, BH = 44;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

var buttons = [
  { label: 'rate 0.02',   act: function () { choose(0); }, pick: 0, x: 12,  y: BY1, w: 100 },
  { label: 'rate 0.0001', act: function () { choose(1); }, pick: 1, x: 120, y: BY1, w: 116 },
  { label: 'scaled',      act: function () { choose(2); }, pick: 2, x: 244, y: BY1, w: 84 },
  { label: 'start again', act: again,                      x: 12,  y: BY2, w: 116 },
  { label: 'step',        act: function () { step(1); },   x: 136, y: BY2, w: 84 },
  { label: '10 steps',    act: function () { step(10); },  x: 228, y: BY2, w: 100 },
];
function isOff(b) {
  if (b.pick !== undefined) return false;
  if (b.label === 'start again') return steps() === 0;
  return lost() || steps() >= 200;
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
  if (!isOff(b)) b.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a >= 1e6) return v.toExponential(2);
  if (a >= 100) return v.toFixed(1);
  return v.toFixed(4);
}
// The label of a power of ten on the chart's scale.
function power(k) {
  if (k >= 0 && k <= 4) return String(Math.pow(10, k));
  if (k < 0 && k >= -4) return (1 / Math.pow(10, -k)).toFixed(-k);
  return '1e' + k;
}
// The chart plots the power of ten of J; a cost of 0 is drawn at the floor.
function lg(c) { return Math.max(-8, Math.log(c) / Math.LN10); }

// Where the walk stands, in words.
function say() {
  var k = costs.length - 1;
  if (k === 0) return 'the starting values. Tap step.';
  if (lost()) return 'J grows without limit';
  if (costs[k] > costs[k - 1]) return 'J rose: the step was too long';
  if (costs[k] < 0.0001) return 'the plane meets all three rows';
  if (costs[k] > costs[k - 1] * 0.99) return 'J is falling, very slowly';
  return 'J is falling';
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var k = steps(), i;

  // The walk and the step count, then the message.
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.textAlign = 'left';
  ctx.fillText(wk.label, 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + k, w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 42);

  // The three parameters and the cost.
  var t = measured();
  var names = ['intercept', 'BMI weight', 'diastolic weight'];
  for (i = 0; i < 3; i++) {
    ctx.fillStyle = DIM;
    ctx.textAlign = 'left';
    ctx.fillText(names[i], 16, 66 + 20 * i);
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'right';
    ctx.fillText(show(t[i]), w - 16, 66 + 20 * i);
  }
  ctx.font = '15px monospace';
  ctx.fillStyle = NOW;
  ctx.textAlign = 'left';
  ctx.fillText('cost J', 16, 132);
  ctx.textAlign = 'right';
  ctx.fillText(show(costs[k]), w - 16, 132);

  // The chart: J after each step, on a scale of powers of ten.
  var lo = Infinity, hi = -Infinity;
  for (i = 0; i <= k; i++) { lo = Math.min(lo, lg(costs[i])); hi = Math.max(hi, lg(costs[i])); }
  lo = Math.floor(lo); hi = Math.ceil(hi);
  if (hi === lo) hi = lo + 1;
  function px(i) { return CL + 8 + (k === 0 ? 0 : i * Math.min(24, (CR - CL - 16) / k)); }
  function py(c) { return CB - (lg(c) - lo) / (hi - lo) * (CB - CT); }
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CL + 0.5, CT); ctx.lineTo(CL + 0.5, CB + 0.5); ctx.lineTo(CR, CB + 0.5);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText(power(hi), CL - 5, CT + 9);
  ctx.fillText(power(lo), CL - 5, CB);
  ctx.textAlign = 'left';
  ctx.fillText('J after each step', CL + 8, CT - 8);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i <= k; i++) {
    if (i === 0) ctx.moveTo(px(i), py(costs[i])); else ctx.lineTo(px(i), py(costs[i]));
  }
  ctx.stroke();
  ctx.fillStyle = NOW;
  for (i = 0; i <= k; i++) {
    if (k > 24 && i !== k) continue; // many steps: mark only the latest
    ctx.beginPath();
    ctx.arc(px(i), py(costs[i]), i === k ? 4.5 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The buttons. The chosen walk is drawn in the colour of its name above.
  buttons.forEach(function (b) {
    var off = isOff(b), on = b.pick !== undefined && walks[b.pick] === wk;
    ctx.strokeStyle = off ? OFF : on ? LINE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : on ? LINE : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

draw();
```

| walk | $J$ after 1 step | after 10 |
|---|---|---|
| rate 0.02 | 209.23 | $2.6 \times 10^{42}$ |
| rate 0.0001 | 0.1323 | 0.1320 |
| scaled, 0.5 | 0.0349 | 0.0000001 |

$J$ at the start is 0.1394. Rate 0.02: the second step takes $J$ to 5.96 million, and it keeps rising. Rate 0.0001: $J$ falls in every step, but creeps after the first; after 100 steps it is still 0.1315. One step from the start gives $\theta_0 = 5.000008$, $\theta_1 = -0.029612$, $\theta_2 = -0.028953$. Scaled: each step cuts $J$ to a quarter.

The lowest possible $J$ here is 0: three rows, three parameters, and one plane passes through all three points. That exact fit is $\hat{y} = -1.035 + 0.059 \, x_1 + 0.00975 \, x_2$. Row 1: $-1.035 + 2.065 + 0.78 = 1.81$. With more rows than parameters, the lowest cost is usually above 0.

## The same step with a ridge penalty

Back to the three file uploads from the start of the post, same four steps.

Some cost functions add a penalty on the weights to keep them small. This is [ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). Say the cost has $\frac{\lambda}{2n}\theta_1^2$ added, where $\lambda$ ("lambda") is the strength of the penalty. Its derivative with respect to $\theta_1$ is $\frac{\lambda}{n}\theta_1$, which gets added to the slope for $\theta_1$. The intercept has no penalty, so its update is unchanged.

**Steps 1 and 2: predictions and gaps.** The penalty does not touch them. The predictions are again 2, 3, 5 and the gaps $-1$, $-2$, $-1$.

**Step 3: updates.** With the three uploads and $\lambda = 3$: the extra slope is $\frac{3}{3} \times 1 = 1$, using the old $\theta_1 = 1$. The total slope for $\theta_1$ is $-3 + 1 = -2$. So $\theta_1 = 1 - 0.1 \times (-2) = 1.2$, in place of 1.3 without the penalty. $\theta_0 = 1.1333$, unchanged.

**Step 4: did the cost fall?** The cost now includes the penalty term, both times. Before:

$$
1 + \tfrac{3}{6} \times 1^2 = 1.5
$$

After, with $\theta_1 = 1.2$: predictions are 2.3333, 3.5333, 5.9333. Gaps are $-0.6667$, $-1.4667$, $-0.0667$. Their squares add to 2.6, and $2.6/6 = 0.4333$. Penalty: $\frac{3}{6} \times 1.44 = 0.72$. Total: about 1.153. It fell.

The constant in front of the penalty differs between books. The [ridge post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) writes $\frac{\lambda}{2}\theta_1^2$ where this section has $\frac{\lambda}{2n}\theta_1^2$, and its [derivative is $\lambda \theta_1$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). Use the constant of the cost that is in front of you.

## What the size of a slope says

If $\partial J / \partial \theta_1$ is large and $\partial J / \partial \theta_2$ is near zero, the usual reading is: $\theta_1$ is still far from its best value, while $\theta_2$ is near its best value for now, or its feature has little effect on the prediction.

More exactly: a slope says how much $J$ changes per small change of that one parameter, the others held where they are. A slope near zero can change later, once the other parameters have moved.

Comparing slopes between parameters only makes sense when features are on similar scales. In the unscaled patient data, the diastolic weight has the largest slope, $-10.47$, even though with the other two held fixed its best value is $-0.0286$, close to $-0.03$. The slope is large simply because the column holds 80 and 100.

The intercept slope is $-0.08$: with the two weights held at $-0.03$, the best intercept is 5.08, close to 5. But in the exact fit the intercept is $-1.035$, far away. A slope near zero means "near best for now", never "finished".

## What the size of a coefficient says

A coefficient $\theta_j$ tells you the change in the prediction when feature $j$ rises by one unit, the other features held the same. After training, a large magnitude is usually read as: this feature has a large effect. A small one: it counts for less. If the BMI weight ends up large and the diastolic weight small, BMI is probably the more important feature for this prediction.

That reading holds only under two conditions.

**The walk has converged.** After the one unscaled step, $\theta_2 = 0.1793$ is the larger weight only because diastolic pressure has the largest values and the step went too far. Even at the safe rate of 0.0001, it moves furthest. That says nothing about how much diastolic pressure matters.

**Features are on the same scale.** A coefficient is per unit of its feature. If diastolic pressure were recorded in units ten times larger (8, 8, 10 instead of 80, 80, 100), the weight in the exact fit would be 0.0975, larger than the BMI weight of 0.059, and the model would make the same predictions. A change of unit rescales the coefficient and changes no prediction (in plain linear regression without a penalty).

With [standardized](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) columns, each weight is the change in prediction for one standard deviation of its feature, so weights can be compared. Here one standard deviation of BMI (4.08) adds 0.241 to the prediction, while one standard deviation of diastolic pressure (9.43) adds 0.092. BMI counts for more in these three rows, by a factor of 2.6.

```figure
scale
Weights of the exact fit. As measured, the BMI weight is six times the diastolic weight. Standardized, it is 2.6 times.
```

Even then, a caution: when features strongly overlap (they are correlated), they share the weight between them, and one weight alone says little. And three rows are far too few to say anything about patients in general.

## Who does this in practice

A question you might have: nobody trains a model by hand, so can the weights inside a library's model still be seen? Yes.

A library, or a [loop of your own](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), runs the iterations. In your own loop, print the parameters and $J$ after every iteration. In a fitted scikit-learn linear model, the weights are in [`intercept_` and `coef_`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/).

Two usual ways to let the system run: set a number of [epochs](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) (passes over all the rows), say 200, let it finish, and keep the parameters with the best score. Or, with experience in the field: the error to expect is known, set it as the threshold, and take the weights where training stopped.

It is worth looking at the weights. Whoever has checked them against a calculation like this one knows what the model is doing, and notices at once when $J$ rises after a step.

The same table of gaps and products works for [logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/) with the usual cost (log loss): only the prediction changes, because the weighted sum goes through the sigmoid function first.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $\theta_j$ | "theta j": parameter $j$. $\theta_0$ is the intercept. Also written $w_j$ or $\beta_j$ |
| $\hat{y}$, $h_\theta(x^{(i)})$ | "y hat", "h theta of x i": the prediction |
| $x_j^{(i)}$ | "x j, i": value of feature $j$ in row $i$. $x_0$ is always 1 |
| $\alpha$ | "alpha": learning rate |
| $J$ | "J": the cost |
| $n$ | "n": number of rows |
| $z_1$, $z_2$ | "z one", "z two": the standardized columns |
| $\mu$, $\sigma$ | "mu", "sigma": mean and standard deviation of a column |
| $\lambda$ | "lambda": strength of the ridge penalty |

## What to remember

- One iteration: predictions for all rows, gaps for all rows, then one update per parameter, all from the old parameters.
- Update of $\theta_j$: subtract $\alpha$ times the mean of (gap times $x_j$). For the intercept, $x_0 = 1$.
- $w$, $\theta$, $\beta$: three names for the same parameters.
- The patients: from 5, $-0.03$, $-0.03$ with $\alpha = 0.02$ to 5.0016, 0.0477, 0.1793.
- Compute $J$ before and after. There it rose from 0.14 to 209.23: rate too large for unscaled columns. Scaled, rate 0.5: fell to 0.035.
- Ridge penalty: one extra term in the slope of each weight, none for the intercept.
- The size of a coefficient shows how much its feature counts only after convergence and only with features on the same scale.

## Test yourself

1. Two rows: $x = 1$, $y = 3$ and $x = 3$, $y = 5$. Start $\theta_0 = 0$, $\theta_1 = 1$, $\alpha = 0.1$. Find both predictions, both gaps, both new parameters, and $J$ before and after.

2. Same rows and start, with $\frac{\lambda}{2n}\theta_1^2$ added to the cost, $\lambda = 2$. New parameters, cost before and after?

3. Two features, centred and on similar scales. Rows $(z_1, z_2, y)$: $(-1, 1, 2)$, $(0, -2, 3)$, $(1, 1, 7)$. Start $\theta_0 = 1$, $\theta_1 = 1$, $\theta_2 = 0$, $\alpha = 0.3$. New parameters, $J$ before and after?

4. The three patients with $\alpha = 0.0001$, using the slopes from the "divided by 3" row of the figure. New parameters?

5. Why did the diastolic weight move about 130 times as far as the intercept, from the same three gaps?

6. A fitted model: weight 0.5 for age in years, 0.0001 for income in rupees a year. Which feature has the larger effect, or what is missing to decide?

7. $J$ is higher after an iteration than before. Two repairs?

8. Four features. How many columns does the table of updates have beside the error column, and what does the first multiply the gaps by?

9. Draw from memory the table that turns three gaps into three new parameters.

> **Answers.**
>
> 1. Predictions 1 and 3. Gaps $-2$, $-2$. Sums: $-4$ and $-2 + (-6) = -8$, divided by 2: $-2$ and $-4$. $\theta_0 = 0.2$, $\theta_1 = 1.4$. $J$ before: $(4 + 4)/4 = 2$. After: predictions 1.6, 4.4, gaps $-1.4$, $-0.6$, $J = (1.96 + 0.36)/4 = 0.58$.
>
> 2. Extra slope: $\frac{2}{2} \times 1 = 1$. Slope for $\theta_1$: $-4 + 1 = -3$. $\theta_0 = 0.2$ unchanged, $\theta_1 = 1.3$. Before: $2 + \frac{2}{4} \times 1 = 2.5$. After: predictions 1.5, 4.1, gaps $-1.5$, $-0.9$. $(2.25 + 0.81)/4 = 0.765$. Penalty: $\frac{2}{4} \times 1.69 = 0.845$. Total: 1.61.
>
> 3. Predictions 0, 1, 2. Gaps $-2, -2, -5$. Sums: $-9$; $2 + 0 + (-5) = -3$; $-2 + 4 + (-5) = -3$. Slopes: $-3, -1, -1$. New: $\theta_0 = 1.9$, $\theta_1 = 1.3$, $\theta_2 = 0.3$. Before: $33/6 = 5.5$. After: predictions 0.9, 1.3, 3.5, gaps $-1.1, -1.7, -3.5$. Squares: $1.21 + 2.89 + 12.25 = 16.35$. $J = 2.725$.
>
> 4. Steps are $0.0001$ times $-0.08$, $-3.8833$, $-10.4667$. New: 5.000008, $-0.029612$, $-0.028953$.
>
> 5. Each gap is multiplied by the parameter's own feature before the sum: 1 for the intercept, 80 or 100 for diastolic pressure.
>
> 6. Cannot be decided from the weights: 0.5 is per year and 0.0001 is per rupee. Standardize both columns, fit again, and compare those weights.
>
> 7. Lower the learning rate. Or scale the features and then choose the rate again. (First check the arithmetic and the sign of the gap.)
>
> 8. Five, for $\theta_0$ to $\theta_4$. The first multiplies the gaps by $x_0 = 1$.
>
> 9. Columns: error, error times 1, error times feature 1, error times feature 2. Rows: one per data row, the sum, the sum divided by $n$, that times $\alpha$, the old value, the new value (old minus the step).

## Figures

```html figure=single
<svg viewBox="0 0 300 206" role="img" aria-label="One step for a line. Rows x, y, predicted, error, error times x: 1, 3, 2, −1, −1. Then 2, 5, 3, −2, −4. Then 4, 6, 5, −1, −4. The errors add up to −4 and the products to −9. Divided by 3: −1.3333 and −3. Times the learning rate 0.1: −0.1333 and −0.3. Old values 1 and 1 minus these give the new intercept 1.1333 and the new slope 1.3.">
  <style>.single-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="22" y="16" text-anchor="middle">x</text>
  <text class="fig-note" x="70" y="16" text-anchor="middle">y</text>
  <text class="fig-note" x="124" y="16" text-anchor="middle">predicted</text>
  <text class="fig-note" x="186" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="254" y="16" text-anchor="middle">error × x</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="22" y="42" text-anchor="middle">1</text><text class="fig-note" x="70" y="42" text-anchor="middle">3</text><text class="fig-note" x="124" y="42" text-anchor="middle">2</text><text class="fig-note" x="186" y="42" text-anchor="middle">−1</text><text class="fig-note" x="254" y="42" text-anchor="middle">−1</text></g>
  <g data-item><text class="fig-note" x="22" y="60" text-anchor="middle">2</text><text class="fig-note" x="70" y="60" text-anchor="middle">5</text><text class="fig-note" x="124" y="60" text-anchor="middle">3</text><text class="fig-note" x="186" y="60" text-anchor="middle">−2</text><text class="fig-note" x="254" y="60" text-anchor="middle">−4</text></g>
  <g data-item><text class="fig-note" x="22" y="78" text-anchor="middle">4</text><text class="fig-note" x="70" y="78" text-anchor="middle">6</text><text class="fig-note" x="124" y="78" text-anchor="middle">5</text><text class="fig-note" x="186" y="78" text-anchor="middle">−1</text><text class="fig-note" x="254" y="78" text-anchor="middle">−4</text></g>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">sum</text><text class="fig-note" x="186" y="106" text-anchor="middle">−4</text><text class="fig-note" x="254" y="106" text-anchor="middle">−9</text>
  <text class="fig-note" x="8" y="124">divided by 3</text><text class="fig-note" x="186" y="124" text-anchor="middle">−1.3333</text><text class="fig-note" x="254" y="124" text-anchor="middle">−3</text>
  <text class="fig-note" x="8" y="142">times 0.1</text><text class="fig-note" x="186" y="142" text-anchor="middle">−0.1333</text><text class="fig-note" x="254" y="142" text-anchor="middle">−0.3</text>
  <path class="fig-line" d="M8 150 H292"/>
  <text class="fig-note" x="8" y="168">old value</text><text class="fig-note" x="186" y="168" text-anchor="middle">1</text><text class="fig-note" x="254" y="168" text-anchor="middle">1</text>
  <rect class="single-cell" x="156" y="177" width="60" height="22" rx="4"/>
  <rect class="single-cell" x="224" y="177" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="192">new value</text><text class="fig-text" x="186" y="192" text-anchor="middle">1.1333</text><text class="fig-text" x="254" y="192" text-anchor="middle">1.3</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 118" role="img" aria-label="A table of three patients. Each row has a 1 in the column of ones, x0, then BMI as x1, diastolic pressure as x2, and the relative risk of coronary heart disease as y. Row 1: 1, 35, 80, 1.81. Row 2: 1, 25, 80, 1.22. Row 3: 1, 30, 100, 1.71. The column of ones is highlighted.">
  <style>.data-ones { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="data-ones" x="60" y="6" width="48" height="104" rx="4"/>
  <text class="fig-note" x="28" y="22" text-anchor="middle">row</text>
  <text class="fig-text" x="84" y="22" text-anchor="middle">ones</text>
  <text class="fig-note" x="140" y="22" text-anchor="middle">BMI</text>
  <text class="fig-note" x="200" y="22" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="262" y="22" text-anchor="middle">risk</text>
  <text class="fig-note" x="84" y="38" text-anchor="middle">x<tspan dy="3">0</tspan></text>
  <text class="fig-note" x="140" y="38" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="200" y="38" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="262" y="38" text-anchor="middle">y</text>
  <path class="fig-line" d="M8 46 H292"/>
  <g data-item><text class="fig-note" x="28" y="64" text-anchor="middle">1</text><text class="fig-text" x="84" y="64" text-anchor="middle">1</text><text class="fig-note" x="140" y="64" text-anchor="middle">35</text><text class="fig-note" x="200" y="64" text-anchor="middle">80</text><text class="fig-note" x="262" y="64" text-anchor="middle">1.81</text></g>
  <g data-item><text class="fig-note" x="28" y="82" text-anchor="middle">2</text><text class="fig-text" x="84" y="82" text-anchor="middle">1</text><text class="fig-note" x="140" y="82" text-anchor="middle">25</text><text class="fig-note" x="200" y="82" text-anchor="middle">80</text><text class="fig-note" x="262" y="82" text-anchor="middle">1.22</text></g>
  <g data-item><text class="fig-note" x="28" y="100" text-anchor="middle">3</text><text class="fig-text" x="84" y="100" text-anchor="middle">1</text><text class="fig-note" x="140" y="100" text-anchor="middle">30</text><text class="fig-note" x="200" y="100" text-anchor="middle">100</text><text class="fig-note" x="262" y="100" text-anchor="middle">1.71</text></g>
</svg>
```

```html figure=predict
<svg viewBox="0 0 300 154" role="img" aria-label="The prediction for each patient, as three terms added up. Row 1: 5, minus 0.03 times 35 which is −1.05, minus 0.03 times 80 which is −2.40, gives 1.55. Row 2: 5, −0.75 and −2.40 give 1.85. Row 3: 5, −0.90 and −3.00 give 1.10.">
  <text class="fig-note" x="38" y="16" text-anchor="middle">intercept</text>
  <text class="fig-note" x="100" y="16" text-anchor="middle">BMI</text>
  <text class="fig-note" x="182" y="16" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="262" y="16" text-anchor="middle">predicted</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="38" y="42" text-anchor="middle">5</text><text class="fig-note" x="100" y="42" text-anchor="middle">−0.03 × 35</text><text class="fig-note" x="182" y="42" text-anchor="middle">−0.03 × 80</text></g>
  <text class="fig-note" x="38" y="58" text-anchor="middle">5</text><text class="fig-note" x="100" y="58" text-anchor="middle">−1.05</text><text class="fig-note" x="182" y="58" text-anchor="middle">−2.40</text><text class="fig-text" x="262" y="58" text-anchor="middle">1.55</text>
  <path class="fig-line" d="M8 68 H292"/>
  <g data-item><text class="fig-note" x="38" y="86" text-anchor="middle">5</text><text class="fig-note" x="100" y="86" text-anchor="middle">−0.03 × 25</text><text class="fig-note" x="182" y="86" text-anchor="middle">−0.03 × 80</text></g>
  <text class="fig-note" x="38" y="102" text-anchor="middle">5</text><text class="fig-note" x="100" y="102" text-anchor="middle">−0.75</text><text class="fig-note" x="182" y="102" text-anchor="middle">−2.40</text><text class="fig-text" x="262" y="102" text-anchor="middle">1.85</text>
  <path class="fig-line" d="M8 112 H292"/>
  <g data-item><text class="fig-note" x="38" y="130" text-anchor="middle">5</text><text class="fig-note" x="100" y="130" text-anchor="middle">−0.03 × 30</text><text class="fig-note" x="182" y="130" text-anchor="middle">−0.03 × 100</text></g>
  <text class="fig-note" x="38" y="146" text-anchor="middle">5</text><text class="fig-note" x="100" y="146" text-anchor="middle">−0.90</text><text class="fig-note" x="182" y="146" text-anchor="middle">−3.00</text><text class="fig-text" x="262" y="146" text-anchor="middle">1.10</text>
</svg>
```

```html figure=errors
<svg viewBox="0 0 300 194" role="img" aria-label="Three number lines of relative risk, one per patient, each with a ring at the prediction and a dot at the actual value. Row 1: predicted 1.55, actual 1.81, error −0.26. Row 2: predicted 1.85, actual 1.22, error 0.63. Row 3: predicted 1.10, actual 1.71, error −0.61.">
  <style>.errors-dot { fill: var(--fg); } .errors-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .errors-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="8" y="44">row 1</text>
  <path class="fig-line" d="M60 40 H284"/>
  <path class="errors-gap" d="M183.2 28 H241.4 M183.2 24 V32 M241.4 24 V32"/>
  <text class="fig-text" x="212.32" y="22" text-anchor="middle">−0.26</text>
  <circle class="errors-ring" cx="183.2" cy="40" r="4.5"/>
  <circle class="errors-dot" cx="241.4" cy="40" r="4"/>
  <text class="fig-note" x="183.2" y="58" text-anchor="middle">1.55</text>
  <text class="fig-note" x="241.44" y="58" text-anchor="middle">1.81</text>
  <text class="fig-note" x="183.2" y="72" text-anchor="middle">predicted</text>
  <text class="fig-note" x="241.44" y="72" text-anchor="middle">actual</text>
  <text class="fig-note" x="8" y="114">row 2</text>
  <path class="fig-line" d="M60 110 H284"/>
  <path class="errors-gap" d="M109.3 98 H250.4 M109.3 94 V102 M250.4 94 V102"/>
  <text class="fig-text" x="179.84" y="92" text-anchor="middle">0.63</text>
  <circle class="errors-ring" cx="250.4" cy="110" r="4.5"/>
  <circle class="errors-dot" cx="109.3" cy="110" r="4"/>
  <text class="fig-note" x="250.4" y="128" text-anchor="middle">1.85</text>
  <text class="fig-note" x="109.28" y="128" text-anchor="middle">1.22</text>
  <text class="fig-note" x="8" y="170">row 3</text>
  <path class="fig-line" d="M60 166 H284"/>
  <path class="errors-gap" d="M82.4 154 H219.0 M82.4 150 V158 M219.0 150 V158"/>
  <text class="fig-text" x="150.72" y="148" text-anchor="middle">−0.61</text>
  <circle class="errors-ring" cx="82.4" cy="166" r="4.5"/>
  <circle class="errors-dot" cx="219.0" cy="166" r="4"/>
  <text class="fig-note" x="82.4" y="184" text-anchor="middle">1.10</text>
  <text class="fig-note" x="219.04" y="184" text-anchor="middle">1.71</text>
</svg>
```

```html figure=updates
<svg viewBox="0 0 300 246" role="img" aria-label="A table that turns the three errors into the three new parameters. Errors: −0.26, 0.63, −0.61. Times 1 they add up to −0.24. Times BMI 35, 25, 30 they are −9.10, 15.75, −18.30, which add up to −11.65. Times diastolic pressure 80, 80, 100 they are −20.80, 50.40, −61.00, which add up to −31.40. Divided by 3: −0.08, −3.8833, −10.4667. Times the learning rate 0.02: −0.0016, −0.0777, −0.2093. Old values 5, −0.03 and −0.03 minus these give the new values 5.0016, 0.0477 and 0.1793.">
  <style>.updates-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="44" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="122" y="16" text-anchor="middle">× 1</text>
  <text class="fig-note" x="186" y="16" text-anchor="middle">× BMI</text>
  <text class="fig-note" x="254" y="16" text-anchor="middle">× diastolic</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="186" y="40" text-anchor="middle">× 35</text><text class="fig-note" x="254" y="40" text-anchor="middle">× 80</text><text class="fig-note" x="44" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="122" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="186" y="54" text-anchor="middle">−9.10</text><text class="fig-note" x="254" y="54" text-anchor="middle">−20.80</text></g>
  <g data-item><text class="fig-note" x="186" y="72" text-anchor="middle">× 25</text><text class="fig-note" x="254" y="72" text-anchor="middle">× 80</text><text class="fig-note" x="44" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="122" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="186" y="86" text-anchor="middle">15.75</text><text class="fig-note" x="254" y="86" text-anchor="middle">50.40</text></g>
  <g data-item><text class="fig-note" x="186" y="104" text-anchor="middle">× 30</text><text class="fig-note" x="254" y="104" text-anchor="middle">× 100</text><text class="fig-note" x="44" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="122" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="186" y="118" text-anchor="middle">−18.30</text><text class="fig-note" x="254" y="118" text-anchor="middle">−61.00</text></g>
  <path class="fig-line" d="M8 128 H292"/>
  <text class="fig-note" x="8" y="146">sum</text><text class="fig-note" x="122" y="146" text-anchor="middle">−0.24</text><text class="fig-note" x="186" y="146" text-anchor="middle">−11.65</text><text class="fig-note" x="254" y="146" text-anchor="middle">−31.40</text>
  <text class="fig-note" x="8" y="164">divided by 3</text><text class="fig-note" x="122" y="164" text-anchor="middle">−0.08</text><text class="fig-note" x="186" y="164" text-anchor="middle">−3.8833</text><text class="fig-note" x="254" y="164" text-anchor="middle">−10.4667</text>
  <text class="fig-note" x="8" y="182">times 0.02</text><text class="fig-note" x="122" y="182" text-anchor="middle">−0.0016</text><text class="fig-note" x="186" y="182" text-anchor="middle">−0.0777</text><text class="fig-note" x="254" y="182" text-anchor="middle">−0.2093</text>
  <path class="fig-line" d="M8 190 H292"/>
  <text class="fig-note" x="8" y="208">old value</text><text class="fig-note" x="122" y="208" text-anchor="middle">5</text><text class="fig-note" x="186" y="208" text-anchor="middle">−0.03</text><text class="fig-note" x="254" y="208" text-anchor="middle">−0.03</text>
  <rect class="updates-cell" x="92" y="217" width="60" height="22" rx="4"/>
  <rect class="updates-cell" x="156" y="217" width="60" height="22" rx="4"/>
  <rect class="updates-cell" x="224" y="217" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="232">new value</text><text class="fig-text" x="122" y="232" text-anchor="middle">5.0016</text><text class="fig-text" x="186" y="232" text-anchor="middle">0.0477</text><text class="fig-text" x="254" y="232" text-anchor="middle">0.1793</text>
</svg>
```

```html figure=moved
<svg viewBox="0 0 300 154" role="img" aria-label="How far one step moved each parameter, as bars on one scale. The intercept rose by 0.0016, from 5 to 5.0016. The BMI weight rose by 0.0777, from −0.03 to 0.0477. The diastolic weight rose by 0.2093, from −0.03 to 0.1793, the longest bar.">
  <style>.moved-bar { fill: var(--muted); } .moved-top { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">intercept</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">5 to 5.0016</text>
  <rect class="moved-bar" x="8" y="26" width="1.152" height="12" data-value="0.001600" data-dim="w"/>
  <text class="fig-note" x="15.152" y="36">+0.0016</text>
  <text class="fig-note" x="8" y="68">BMI weight</text>
  <text class="fig-note" x="292" y="68" text-anchor="end">−0.03 to 0.0477</text>
  <rect class="moved-bar" x="8" y="76" width="55.920" height="12" data-value="0.077667" data-dim="w"/>
  <text class="fig-note" x="69.92" y="86">+0.0777</text>
  <text class="fig-text" x="8" y="118">diastolic weight</text>
  <text class="fig-note" x="292" y="118" text-anchor="end">−0.03 to 0.1793</text>
  <rect class="moved-top" x="8" y="126" width="150.720" height="12" data-value="0.209333" data-dim="w"/>
  <text class="fig-text" x="164.72" y="136">+0.2093</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 124" role="img" aria-label="Predictions before and after the step, beside the actual values. Row 1: actual 1.81, before 1.55, after 21.02. Row 2: actual 1.22, before 1.85, after 20.54. Row 3: actual 1.71, before 1.10, after 24.36. The cost J rose from 0.14 to 209.23.">
  <style>.cost-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="28" y="16" text-anchor="middle">row</text>
  <text class="fig-note" x="100" y="16" text-anchor="middle">actual</text>
  <text class="fig-note" x="180" y="16" text-anchor="middle">before</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">after</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="28" y="42" text-anchor="middle">1</text><text class="fig-note" x="100" y="42" text-anchor="middle">1.81</text><text class="fig-note" x="180" y="42" text-anchor="middle">1.55</text><text class="fig-note" x="256" y="42" text-anchor="middle">21.02</text></g>
  <g data-item><text class="fig-note" x="28" y="60" text-anchor="middle">2</text><text class="fig-note" x="100" y="60" text-anchor="middle">1.22</text><text class="fig-note" x="180" y="60" text-anchor="middle">1.85</text><text class="fig-note" x="256" y="60" text-anchor="middle">20.54</text></g>
  <g data-item><text class="fig-note" x="28" y="78" text-anchor="middle">3</text><text class="fig-note" x="100" y="78" text-anchor="middle">1.71</text><text class="fig-note" x="180" y="78" text-anchor="middle">1.10</text><text class="fig-note" x="256" y="78" text-anchor="middle">24.36</text></g>
  <path class="fig-line" d="M8 86 H292"/>
  <rect class="cost-cell" x="222" y="95" width="68" height="22" rx="4"/>
  <text class="fig-text" x="8" y="110">cost J</text><text class="fig-note" x="180" y="110" text-anchor="middle">0.14</text><text class="fig-text" x="256" y="110" text-anchor="middle">209.23</text>
</svg>
```

```html figure=scaled
<svg viewBox="0 0 300 246" role="img" aria-label="The same step on standardized columns. The errors are again −0.26, 0.63 and −0.61. Times 1 they add up to −0.24. Times standardized BMI, 1.2247, −1.2247 and 0, they add up to −1.0900. Times standardized diastolic pressure, −0.7071, −0.7071 and 1.4142, they add up to −1.1243. Divided by 3: −0.0800, −0.3633, −0.3748. Times the learning rate 0.5: −0.0400, −0.1817, −0.1874. Old values 1.5, −0.1225 and −0.2828 minus these give the new values 1.54, 0.0592 and −0.0955.">
  <style>.scaled-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="44" y="16" text-anchor="middle">error</text><text class="fig-note" x="122" y="16" text-anchor="middle">× 1</text><text class="fig-note" x="186" y="16" text-anchor="middle">× z<tspan dy="3">1</tspan></text><text class="fig-note" x="254" y="16" text-anchor="middle">× z<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="186" y="40" text-anchor="middle">× 1.2247</text><text class="fig-note" x="254" y="40" text-anchor="middle">× −0.7071</text><text class="fig-note" x="44" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="122" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="186" y="54" text-anchor="middle">−0.3184</text><text class="fig-note" x="254" y="54" text-anchor="middle">0.1838</text></g>
  <g data-item><text class="fig-note" x="186" y="72" text-anchor="middle">× −1.2247</text><text class="fig-note" x="254" y="72" text-anchor="middle">× −0.7071</text><text class="fig-note" x="44" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="122" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="186" y="86" text-anchor="middle">−0.7716</text><text class="fig-note" x="254" y="86" text-anchor="middle">−0.4455</text></g>
  <g data-item><text class="fig-note" x="186" y="104" text-anchor="middle">× 0</text><text class="fig-note" x="254" y="104" text-anchor="middle">× 1.4142</text><text class="fig-note" x="44" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="122" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="186" y="118" text-anchor="middle">0</text><text class="fig-note" x="254" y="118" text-anchor="middle">−0.8627</text></g>
  <path class="fig-line" d="M8 128 H292"/>
  <text class="fig-note" x="8" y="146">sum</text><text class="fig-note" x="122" y="146" text-anchor="middle">−0.24</text><text class="fig-note" x="186" y="146" text-anchor="middle">−1.0900</text><text class="fig-note" x="254" y="146" text-anchor="middle">−1.1243</text>
  <text class="fig-note" x="8" y="164">divided by 3</text><text class="fig-note" x="122" y="164" text-anchor="middle">−0.08</text><text class="fig-note" x="186" y="164" text-anchor="middle">−0.3633</text><text class="fig-note" x="254" y="164" text-anchor="middle">−0.3748</text>
  <text class="fig-note" x="8" y="182">times 0.5</text><text class="fig-note" x="122" y="182" text-anchor="middle">−0.04</text><text class="fig-note" x="186" y="182" text-anchor="middle">−0.1817</text><text class="fig-note" x="254" y="182" text-anchor="middle">−0.1874</text>
  <path class="fig-line" d="M8 190 H292"/>
  <text class="fig-note" x="8" y="208">old value</text><text class="fig-note" x="122" y="208" text-anchor="middle">1.5</text><text class="fig-note" x="186" y="208" text-anchor="middle">−0.1225</text><text class="fig-note" x="254" y="208" text-anchor="middle">−0.2828</text>
  <rect class="scaled-cell" x="92" y="217" width="60" height="22" rx="4"/>
  <rect class="scaled-cell" x="156" y="217" width="60" height="22" rx="4"/>
  <rect class="scaled-cell" x="224" y="217" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="232">new value</text><text class="fig-text" x="122" y="232" text-anchor="middle">1.54</text><text class="fig-text" x="186" y="232" text-anchor="middle">0.0592</text><text class="fig-text" x="254" y="232" text-anchor="middle">−0.0955</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 156" role="img" aria-label="The weights of the model that fits the three patients exactly, as bars on one scale. As measured, the BMI weight is 0.059 and the diastolic weight 0.00975, six times smaller. With both columns standardized the weights are 0.241 and 0.092, and the BMI weight is 2.6 times larger.">
  <style>.scale-bar { fill: var(--muted); } .scale-top { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">as measured</text>
  <text class="fig-note" x="8" y="40">BMI weight</text>
  <rect class="scale-bar" x="124" y="30" width="31.86" height="12" data-value="0.05900" data-dim="w"/>
  <text class="fig-note" x="161.86" y="40">0.059</text>
  <text class="fig-note" x="8" y="62">diastolic weight</text>
  <rect class="scale-bar" x="124" y="52" width="5.265" height="12" data-value="0.00975" data-dim="w"/>
  <text class="fig-note" x="135.27" y="62">0.00975</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-text" x="8" y="102">standardized</text>
  <text class="fig-note" x="8" y="124">BMI weight</text>
  <rect class="scale-top" x="124" y="114" width="130.07" height="12" data-value="0.24087" data-dim="w"/>
  <text class="fig-text" x="260.07" y="124">0.241</text>
  <text class="fig-note" x="8" y="146">diastolic weight</text>
  <rect class="scale-top" x="124" y="136" width="49.64" height="12" data-value="0.09192" data-dim="w"/>
  <text class="fig-text" x="179.64" y="146">0.092</text>
</svg>
```
