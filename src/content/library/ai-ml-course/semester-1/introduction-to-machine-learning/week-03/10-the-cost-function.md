---
title: "The cost function"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A single number that says how far a line's predictions are from the true values, and why the formula looks the way it does."
---

A [line](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) in linear regression predicts a number: $h_\theta(x) = \theta_0 + \theta_1 x$, where $\theta_0$ is the intercept and $\theta_1$ is the slope. Each pair of values for those two [parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) gives a different line, and training must choose one. To choose, training needs a single number that says how far a line's predictions are from the true values. That number is the **cost**, the same idea as the [loss](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) from an earlier post. The formula that computes it is the **cost function**. Training looks for the line with the lowest cost.

Here is the data for the post: six meals at a restaurant, with the total bill in dollars as the input $x$ and the tip in dollars as the target $y$.

| Meal | Bill | Tip |
|------|------|-----|
| 1 | 34 | 5 |
| 2 | 108 | 17 |
| 3 | 64 | 11 |
| 4 | 88 | 8 |
| 5 | 99 | 14 |
| 6 | 51 | 5 |

The mean bill is 74 dollars and the mean tip is 10 dollars.

Two candidate lines are drawn through these six points. Line A is solid, and line B is dashed and steeper. Before looking at any numbers: which line fits the tips better?

```figure
which
Six meals plotted as bill against tip, with line A solid and line B dashed and steeper.
```

Line A passes nearer to four of the six dots (meals 1, 3, 4, and 5), while line B passes nearer to the other two (meals 2 and 6). The eye alone cannot settle it. The lines here, A and B, are lines for the tips in this data, not the lines A through D drawn for the houses in [the post before](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/).

To build the cost step by step, it is easiest to start with the tips alone, without the bill. The result is a formula that works unchanged when the bill is brought back in.

## Residuals

With no bill, the six tips are 5, 17, 11, 8, 14, and 5. One guess that covers every meal is the [mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/): $60 / 6 = 10$ dollars. Written as a [hypothesis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), this is the flat line $h_\theta(x) = \theta_0$, with $\theta_0 = 10$ and no slope.

A **residual** is the difference between the true value and the predicted value for one row:

$$
y - \hat{y}
$$

Here $y$ is the tip actually left and $\hat{y}$ ("y hat") is the line's prediction. Residuals are also called errors.

For meal 2 the residual is $17 - 10 = +7$: the flat line predicted too little. For meal 1 it is $5 - 10 = -5$: the flat line predicted too much. All six residuals against the flat line at the mean are $-5, +7, +1, -2, +4, -5$.

A positive residual means the line predicted too little. A negative residual means the line predicted too much.

```figure
residuals
Each tip shown against the flat line at 10 dollars, with its residual drawn beside it as a line with end ticks. In these figures a line with end ticks marks a distance.
```

## Why the residuals cannot simply be added

Six numbers need to become one score. The obvious first try is to add them:

$$
-5 + 7 + 1 - 2 + 4 - 5 = 0
$$

A sum of zero would call the flat line a perfect fit. It misses meal 2 by 7 dollars. The positive residuals add to 12 and the negative residuals add to $-12$: they cancel exactly, and a plain sum lets misses in opposite directions hide each other.

This is not a coincidence for the mean. Write $\bar{y}$ ("y bar") for the mean of the $n$ true values, $y^{(i)}$ for the true value in row $i$ (the raised $(i)$ is a row number, not a power), and $\sum$ for adding over all rows. Then:

$$
\begin{aligned}
\sum (y^{(i)} - \bar{y})
  &= \sum y^{(i)} - n\bar{y}
\end{aligned}
$$

The mean is defined so that $n\bar{y} = \sum y^{(i)}$, which makes the difference zero. So the residuals around the flat line at the mean always cancel, for any data.

Other lines cancel too: every line that passes through the point of the two means, here $(74, 10)$, has residuals summing to zero regardless of its slope. Such a line could be far too high on one side and far too low on the other, and a plain sum would still score it zero.

## Squaring: the sum of squared errors

The fix is to square each residual before adding. Squaring removes the sign: $(-5)^2 = 25$ and $7^2 = 49$. A miss in either direction adds a positive amount to the total. The result is the **sum of squared errors (SSE)**:

$$
\text{SSE} = \sum_{i=1}^{n}
  ( y^{(i)} - \hat{y}^{(i)} )^2
$$

The index $i$ counts the $n$ rows. For the flat line at the mean:

$$
25 + 49 + 1 + 4 + 16 + 25 = 120
$$

The order matters. Square first, then add: 120. Add first, then square: $0^2 = 0$, the same fault as before.

```figure
squares
Top, residuals as bars that sum to zero. Bottom, a square built on each residual, all positive, summing to 120.
```

This is the same score used for [clusters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): there, the squared distance from each row to its cluster's [centroid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/); here, the squared distance from each row to the line.

Why squares, and not the absolute value $\lvert y - \hat{y} \rvert$, which also removes the sign? Two reasons favour the usual choice.

First, the square grows faster than the miss itself. A single miss of 4 costs $4^2 = 16$, while two misses of 2 cost $2 \times 4 = 8$. With absolute values both cases cost 4, so there is no distinction. Squaring punishes large misses the most.

Second, $u^2$ is a smooth curve, while $\lvert u \rvert$ has a sharp corner at zero where the slope is undefined. The lowest point of a sum of squares is easier to find with calculus.

The price of squaring is that a single [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) can pull the line a long way towards itself, because its large residual is amplified by the square.

## The mean is the best flat line

Of all flat lines, the flat line at the mean has the lowest sum of squared errors. A quick check with the tips: a flat line at 8 gives an SSE of 144, at 9 it gives 126, at 10 it gives 120, and at 11 it gives 126. The mean, 10, wins.

## The cost function $J$ and its $1/2n$

The cost function divides the SSE by $2n$:

$$
J(\theta) = \frac{1}{2n}
  \sum_{i=1}^{n}
  ( h_\theta(x^{(i)}) - y^{(i)} )^2
$$

Here $x^{(i)}$ is the input of row $i$, $h_\theta(x^{(i)})$ is the prediction for that row (the same as $\hat{y}^{(i)}$), and $\theta$ stands for all parameters together, here $\theta_0$ and $\theta_1$. $J(\theta)$ is read "J of theta."

One thing to note about the sign: inside the cost function the order is prediction minus actual, the opposite of a residual. Later posts call this the gap and keep this order. It makes no difference to the cost: $5 - 10 = -5$ and $10 - 5 = 5$ both square to 25.

For the flat line at the mean, with SSE = 120 and $n = 6$:

$$
J = 120 / (2 \times 6) = 120 / 12 = 10
$$

The cost is never negative. It reaches zero only when every row lies exactly on the line.

When there are two features, the [line becomes a flat plane](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), the residual is the vertical gap from each point to that [plane](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), and $J$ is computed the same way.

### Why divide by $n$

The SSE is a total. It grows with every row that is missed, so a data set of 1,000 rows would usually look worse than one of 10, even if the line fits equally well. Dividing by $n$ turns the total into an average: a cost per row. That average is the **mean squared error (MSE)**. For the tips: $120 / 6 = 20$. Without the average, costs computed on different numbers of rows cannot be compared.

### Why the extra $1/2$

The lowest point of $J$ is found with the derivative, the rate at which $J$ changes as a parameter changes. The derivative of a square brings down a 2: $\frac{d}{du}u^2 = 2u$. The half in front of the sum cancels that 2, leaving no stray 2 in the formulas of [week 4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).

Does the half change which line wins? No. Every cost is halved, like every price in a shop being halved: the cheapest item stays the cheapest. For the same data, SSE, MSE, and $J$ all pick the same best line. $J$ is half the MSE. Some textbooks and programs leave the half out, so a cost is twice as large, but the best line is the same.

### By hand, for any line

Computing the cost takes five steps.

1. Predict every row.
2. Compute the residual for every row.
3. Square each residual.
4. Add the squares (this is the SSE).
5. Divide by $2n$ (twice the number of rows).

Common slips: dividing by $n$ only, adding before squaring, or keeping a minus sign after squaring.

### Is the cost a variance?

Close. The [variance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) of a column is the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) squared, $\sigma^2$: the average squared distance from the mean, dividing by $n$ here (sample variance divides by $n - 1$).

The MSE of the flat line at the mean is exactly that. The variance of the tips is 20, and $J = 10$ is half of it. For any other line the MSE is the same kind of average, measured from the line in place of the mean: it captures how much the dots spread around the line.

Many machine learning methods come down to a few quantities already met: distance, variance, standard deviation, and correlation.

> **The cost function and activation functions.** Is the cost function the same thing as the functions inside a neural network? No. A neural network is a model of many layers of connected units, and an [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) is part of the model: it shapes the output of a unit before it is passed on. The cost function sits outside the model and scores its predictions against the true values. What carries over is the idea: a neural network too is trained by choosing weights that make a cost as small as possible, with a different model in place of $h_\theta(x)$ and often a different cost.

## A full example with a feature: bill and tip

Line A is $\hat{y} = 0.1462x - 0.8188$. Its slope $\theta_1 = 0.1462$ means about 15 cents of tip per dollar of bill, and its intercept is $\theta_0 = -0.8188$.

Take meal 1, with a bill of 34 dollars:

$$
\begin{aligned}
\hat{y} &= 0.1462 \times 34 - 0.8188 \\
        &= 4.15
\end{aligned}
$$

The residual is $5 - 4.15 = 0.85$, and its square is $0.72$.

The figure below shows every row worked out the same way.

```figure
bill
Line A applied to all six meals: predicted tip, residual, and squared residual for each, with the SSE and cost at the bottom.
```

The residuals add to zero before rounding, because line A passes through the point of the two means, $(74, 10)$. A plain sum would score line A and the flat line at the mean the same.

One meal gives more than half the SSE: meal 4 contributes 16.40 out of 30.10. This is squaring at work, amplifying the largest miss. With unrounded predictions the SSE is 30.07, but $J$ rounds to the same 2.51.

The cost of line A is $J = 30.10 / 12 = 2.51$. Compared with $J = 10$ for the flat line at the mean, the bill cuts the cost to about a quarter.

### Line B

Line B is $\hat{y} = 0.2x - 5$. Before reading on, try working out the cost yourself with the five steps.

The predictions are 1.8, 16.6, 7.8, 12.6, 14.8, and 5.2. The residuals are $3.2, 0.4, 3.2, -4.6, -0.8, -0.2$. The squares are 10.24, 0.16, 10.24, 21.16, 0.64, and 0.04. The SSE is 42.48.

$$
J = 42.48 / 12 = 3.54
$$

Line A costs 2.51 and line B costs 3.54, so line A fits these six meals better. That is the answer to the opening guess.

Line A is the lowest-cost line for these six meals, apart from rounding: its slope is rounded to four decimal places, and its intercept is worked out from that rounded slope, $10 - 0.1462 \times 74 = -0.8188$. Without rounding, the intercept of the best line is $-0.8203$, and the cost is still 2.51. How those parameters are found is the subject of week 4.

## $J$ as a curve: one line, one point

The [hypothesis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) $h_\theta(x)$ and the cost $J(\theta)$ are functions of different things. The hypothesis takes $\theta$ as fixed and varies the input $x$ to produce a prediction. The cost takes the data as fixed and varies the parameters to produce a single number. So every line in the [hypothesis space](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) maps to exactly one point on a graph of $J$ against $\theta$.

If you have benchmarked software, the idea is the same: the training rows are a fixed workload, each configuration $\theta$ is a run, and the cost is the number reported.

To draw $J$ on paper, only one parameter can vary. Take three rows: $(1, 1)$, $(2, 2)$, $(3, 3)$. All three lie on a line that passes through the origin with slope 1. Hold the intercept at $\theta_0 = 0$, so every candidate line goes through the origin: $h_\theta(x) = \theta_1 x$. With $n = 3$ the factor out front is $1/(2 \times 3) = 1/6$.

**Slope 1.** Predictions: 1, 2, 3. Every difference is 0, so $J = 0$.

**Slope 0.5.** Predictions: 0.5, 1, 1.5.

$$
\begin{aligned}
J(0.5) &= \tfrac{1}{6}
  [(0.5 - 1)^2 \\
  &\quad+ (1 - 2)^2 \\
  &\quad+ (1.5 - 3)^2] \\
  &= \tfrac{1}{6}
  (0.25 + 1 + 2.25) \\
  &= 3.5/6 \approx 0.58
\end{aligned}
$$

**Slope 0.** The line is flat along the $x$-axis, predicting 0 for every row. What is the cost before you look at the answer?

$$
J = (1 + 4 + 9)/6 = 14/6 \approx 2.33
$$

```figure
panels
Three rows, each showing a line on the left and its cost as a point on the right. Points from earlier rows stay, hollow. The last row adds a dashed U through the costs of every slope.
```

The whole curve can be written as one formula. For this data each prediction is $\theta_1 x$ and the true value is $x$, so the difference is $(\theta_1 - 1)x$.

$$
\begin{aligned}
J(\theta_1) &= \tfrac{1}{6}
  (\theta_1 - 1)^2
  (1 + 4 + 9) \\
  &= \tfrac{7}{3}
  (\theta_1 - 1)^2
\end{aligned}
$$

This is a parabola: a U shape, lowest at $\theta_1 = 1$ and symmetric about it. A slope of 1.5 costs about 0.58, the same as a slope of 0.5, because both are the same distance from the best slope.

The demo below shows the same three rows. On the left is the line with its residuals; on the right, a dot on the $J$ graph for each slope you try. Drag the slider, or use the "less" and "more" buttons, to sweep the slope from $-0.5$ to 2.5. The "clear" button removes the earlier dots.

Before trying it: what is the cost at slope 2?

```js canvas title="One line, one point on J" size=340x316 hide-code
// Three rows, (1, 1), (2, 2) and (3, 3), and a line through the origin,
// y = slope * x (theta0 is held at 0). Left: the line and its residuals.
// Right: the cost J of every slope tried so far, one dot each.
var xs = [1, 2, 3], ys = [1, 2, 3];
var MIN = -0.5, MAX = 2.5, STEP = 0.1;
var slope = 0.5;
var tried = [0.5]; // the slopes tried, each leaves a dot on the J graph

// The cost of one slope: half the mean of the squared differences.
function cost(t) {
  var sum = 0;
  for (var i = 0; i < xs.length; i++) {
    var d = t * xs[i] - ys[i];
    sum += d * d;
  }
  return sum / (2 * xs.length);
}

// Layout, in canvas units. Two plots side by side, controls below.
var LX = 26, LW = 128, PT = 50, PH = 150; // left plot: x and y from 0 to 3.5
var RX = 196, RW = 132;                   // right plot: slope from -0.5 to 2.5, J from 0 to 6
var TRACK = 236;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function lx(v) { return LX + v / 3.5 * LW; }
function ly(v) { return PT + PH - v / 3.5 * PH; }
function rx(t) { return RX + (t - MIN) / (MAX - MIN) * RW; }
function ry(j) { return PT + PH - j / 6 * PH; }
function trackX(t) { return 30 + (t - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'less',  act: function () { setSlope(slope - STEP); }, x: 16,  w: 92 },
  { label: 'clear', act: function () { tried = [slope]; },        x: 124, w: 92 },
  { label: 'more',  act: function () { setSlope(slope + STEP); }, x: 232, w: 92 },
];

function setSlope(t) {
  t = Math.round(t * 20) / 20; // steps of 0.05
  slope = Math.max(MIN, Math.min(MAX, t));
  if (tried.indexOf(slope) < 0) tried.push(slope);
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

function onTrack(pos) { return pos.y > TRACK - 24 && pos.y < TRACK + 24; }
function slopeAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setSlope(slopeAt(pos));
    draw();
    return;
  }
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setSlope(slopeAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

// A horizontal axis from x0 to x1 at height y0, and a vertical one at xv.
function axes(x0, x1, y0, y1, xv) {
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, y0); ctx.lineTo(x1, y0);
  ctx.moveTo(xv + 0.5, y0); ctx.lineTo(xv + 0.5, y1);
  ctx.stroke();
}

function draw() {
  var j = cost(slope);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('slope ' + slope.toFixed(2), 16, 24);
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('J = ' + j.toFixed(2), w - 16, 24);

  // Left plot: the three rows, the line, and a residual for each row.
  axes(LX, LX + LW, PT + PH, PT, LX);
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT - 4, LW + 4, PH + 4);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lx(0), ly(0));
  ctx.lineTo(lx(3.5), ly(slope * 3.5));
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.moveTo(lx(xs[i]) + 0.5, ly(ys[i]));
    ctx.lineTo(lx(xs[i]) + 0.5, Math.max(PT - 4, ly(slope * xs[i])));
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(lx(xs[i]), ly(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 1; v <= 3; v++) ctx.fillText(String(v), lx(v), PT + PH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('y', LX + 6, PT + 6);
  ctx.textAlign = 'right';
  ctx.fillText('x', LX + LW, PT + PH - 6);

  // Right plot: the cost of every slope tried, and the current one.
  axes(rx(MIN), rx(MAX), PT + PH, PT, rx(0));
  ctx.fillStyle = LINE;
  tried.forEach(function (t) {
    ctx.beginPath();
    ctx.arc(rx(t), ry(cost(t)), 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(rx(slope), ry(j), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 0; v <= 2; v++) ctx.fillText(String(v), rx(v), PT + PH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('J', rx(0) + 6, PT + 6);
  ctx.textAlign = 'right';
  ctx.fillText('slope', rx(MAX), PT + PH - 6);

  // The slider: a track for the slope, with a knob at the current value.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(slope), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && slope <= MIN) || (b.label === 'more' && slope >= MAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  });
}

draw();
```

At slope 2 the cost is about 2.33, the same as at slope 0. Too steep by 1 misses by exactly as much as too flat by 1.

## The lowest point is the best line

The goal of training, in one line:

$$
\min_{\theta_0, \theta_1}
  J(\theta_0, \theta_1)
$$

Read this as "the smallest value of $J$ over all choices of $\theta_0$ and $\theta_1$." The parameters that reach it give the best-fit line.

The lowest cost is wanted, never the highest, because the cost measures how wrong a line is.

**Least squares** is the name for fitting by making the sum of squared errors as small as possible. In the three-row example, the lowest cost was $J = 0$ at slope 1. With real data the lowest cost is almost always above zero, because real points rarely all fall exactly on one line.

Here is a summary of the four parts that make up linear regression so far.

| Part | What it is |
|------|------------|
| Hypothesis | $h_\theta(x) = \theta_0 + \theta_1 x$ |
| Parameters | $\theta_0$, $\theta_1$, learned in training |
| Cost | $J(\theta_0, \theta_1)$, the SSE divided by $2n$ |
| Goal | The $\theta_0$ and $\theta_1$ with the lowest $J$ |

### Convex

A **convex** function is one where the straight segment between any two points on its graph lies on or above the graph. Its graph is a single bowl with no other dips.

On a convex curve, a point where every small step leads uphill is the lowest point of all: the **global minimum**.

A function that is not convex can have a higher dip called a **local minimum**. A search that stops once every small step leads uphill can get stuck there, never reaching the true bottom.

```figure
bowl
Left, a convex curve with one lowest point. Right, a non-convex curve with the global minimum and a higher dip.
```

The cost of linear regression with squared errors is convex, for any data and any number of features. When both $\theta_0$ and $\theta_1$ are free to vary, the graph of $J$ is a bowl-shaped surface over the $(\theta_0, \theta_1)$ plane, with no higher dips.

For a line with one feature there is exactly one lowest point, and therefore one best line, as long as the $x$ values are not all the same. If every bill were 50 dollars, many different lines would tie for the lowest cost.

## What comes next

Two methods find the lowest point of $J$. The [closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) is a formula that computes the answer directly. [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) takes small steps downhill. For a line, both find the same $\theta_0$ and $\theta_1$ when there is one best line; gradient descent reaches as many decimal places as wanted, given a suitable step size.

Week 4 also covers how the [sign of the slope of the cost curve, positive or negative, tells which way to move a parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/).

## Symbols

| Symbol | How to say it and what it means |
|--------|---------------------------------|
| $y^{(i)}$ | "y i", true value in row $i$ |
| $\hat{y}^{(i)}$ | "y hat i", prediction for row $i$, same as $h_\theta(x^{(i)})$ |
| $\bar{y}$ | "y bar", mean of the true values |
| $n$ | "n", number of rows |
| $\sum$ | "sum", add over all rows |
| SSE | "S S E", sum of squared errors |
| MSE | "M S E", mean squared error, SSE divided by $n$ |
| $J(\theta)$ | "J of theta", cost, SSE divided by $2n$ |
| $\min$ | "min", the smallest value over all choices |

## What to remember

- Residual = true minus predicted, $y - \hat{y}$, one per row.
- Not simply added: opposite misses cancel. Around the mean, always zero.
- SSE: square each, then add. $J = \text{SSE} / 2n$ = half the MSE. Dividing by $n$ gives a cost per row. The $1/2$ cancels a 2 in later calculus. Neither changes which line is best.
- $J$ is a function of the parameters, with the data fixed. Each line maps to one point on its graph.
- Linear regression with squared errors: $J$ is convex, one bowl, no higher dips. The lowest point is the best-fit line.

## Test yourself

1. Line $\hat{y} = 2 + x$, rows $(1, 4)$, $(2, 3)$, $(3, 6)$. What are the residuals, the SSE, and $J$?

2. Residuals $3, -3, 3, -3$. What is their sum? What is the SSE? What does the plain sum hide?

3. SSE is 48 on 8 rows. What are the MSE and $J$? Now every row is copied once, giving 16 rows with the same line. Which of SSE, MSE, and $J$ change?

4. Draw from memory the $J$ curve for $(1, 1)$, $(2, 2)$, $(3, 3)$ with $\theta_0 = 0$. Mark slopes 0, 0.5, 1, and 1.5 with their costs.

5. SSE scored [clusters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) in an earlier post. What plays the part of the line there?

6. A model with many parameters has $J = 0$ on its training rows. Is it a good model?

7. Rows $(0, 2)$, $(1, 3)$, $(2, 4)$, $(4, 10)$. Line P: $\hat{y} = 1 + 2x$. Line Q: $\hat{y} = 3 + x$. Find the sum of residuals and $J$ for each. Which fits better, and what would the plain sum have said?

> **Answers.**
>
> 1. Predictions 3, 4, 5. Residuals $1, -1, 1$. SSE = 3. $J = 3 / (2 \times 3) = 0.5$.
>
> 2. Sum is 0. SSE is $9 \times 4 = 36$. The plain sum hides that every row is missed by 3.
>
> 3. MSE = $48 / 8 = 6$. $J = 48 / 16 = 3$. With 16 rows the SSE doubles to 96. MSE and $J$ stay the same, because they are averages per row.
>
> 4. A U with its bottom at slope 1. Costs: 2.33, 0.58, 0, 0.58. The curve is $J = \frac{7}{3}(\theta_1 - 1)^2$.
>
> 5. The centroid of each cluster: the SSE is the sum of squared distances from each row to its centroid.
>
> 6. Not necessarily. The model can fit the training rows exactly and still be wrong on new rows. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). The cost on rows kept out of training shows how good the model really is.
>
> 7. P: predictions 1, 3, 5, 9. Residuals $1, 0, -1, 1$. Sum = 1. SSE = 3. $J = 3/8 = 0.375$. Q: predictions 3, 4, 5, 7. Residuals $-1, -1, -1, 3$. Sum = 0. SSE = 12. $J = 12/8 = 1.5$. P fits better. The plain sum would have picked Q, because its sum is 0.

## Figures

```html figure=which
<svg viewBox="0 0 300 200" role="img" aria-label="Six meals as dots, total bill against tip: bills 34 to 108 dollars, tips 5 to 17 dollars. Two straight lines run through the dots. Line A is tip = 0.1462 times bill minus 0.8188. Line B, dashed and steeper, is tip = 0.2 times bill minus 5. Both pass close to the dots.">
  <style>.which-dot { fill: var(--fg); } .which-b { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M40 170.0 H292 M40 170.0 V14"/>
  <path class="fig-line" d="M36 95.0 H40"/>
  <text class="fig-note" x="32" y="99.0" text-anchor="end">10</text>
  <path class="fig-line" d="M36 20.0 H40"/>
  <text class="fig-note" x="32" y="24.0" text-anchor="end">20</text>
  <text class="fig-note" x="32" y="171.0" text-anchor="end">0</text>
  <path class="fig-line" d="M40 170.0 V174.0"/>
  <text class="fig-note" x="38" y="187.0" text-anchor="start">20</text>
  <path class="fig-line" d="M90.0 170.0 V174.0"/>
  <text class="fig-note" x="90.0" y="186.0" text-anchor="middle">40</text>
  <path class="fig-line" d="M190.0 170.0 V174.0"/>
  <text class="fig-note" x="190.0" y="186.0" text-anchor="middle">80</text>
  <path class="fig-line" d="M290.0 170.0 V174.0"/>
  <text class="fig-note" x="296" y="186.0" text-anchor="end">120</text>
  <text class="fig-note" x="46" y="18">tip ($)</text>
  <text class="fig-note" x="292" y="164.0" text-anchor="end">bill ($)</text>
  <path class="fig-line" d="M60.0 145.4 L280.0 48.9"/>
  <path class="fig-line which-b" d="M65.0 162.5 L280.0 33.5"/>
  <text class="fig-text" x="285.0" y="56.9">A</text>
  <text class="fig-text" x="285.0" y="37.5">B</text>
  <circle class="which-dot" cx="75.0" cy="132.5" r="3.5"/>
  <circle class="which-dot" cx="260.0" cy="42.5" r="3.5"/>
  <circle class="which-dot" cx="150.0" cy="87.5" r="3.5"/>
  <circle class="which-dot" cx="210.0" cy="110.0" r="3.5"/>
  <circle class="which-dot" cx="237.5" cy="65.0" r="3.5"/>
  <circle class="which-dot" cx="117.5" cy="132.5" r="3.5"/>
</svg>
```

```html figure=residuals
<svg viewBox="0 0 300 196" role="img" aria-label="Tips for six meals as dots: 5, 17, 11, 8, 14 and 5 dollars. A flat line at the mean, 10 dollars, predicts every tip. A ticked line joins each dot to the flat line, labelled with its residual: minus 5, plus 7, plus 1, minus 2, plus 4, minus 5.">
  <style>.residuals-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M30 176.0 H292 M30 176.0 V12"/>
  <text class="fig-note" x="24" y="180.0" text-anchor="end">0</text>
  <text class="fig-note" x="24" y="95.0" text-anchor="end">10</text>
  <path class="fig-line" d="M26 91.0 H30"/>
  <text class="fig-note" x="50" y="191.0" text-anchor="middle">1</text>
  <text class="fig-note" x="94" y="191.0" text-anchor="middle">2</text>
  <text class="fig-note" x="138" y="191.0" text-anchor="middle">3</text>
  <text class="fig-note" x="182" y="191.0" text-anchor="middle">4</text>
  <text class="fig-note" x="226" y="191.0" text-anchor="middle">5</text>
  <text class="fig-note" x="270" y="191.0" text-anchor="middle">6</text>
  <text class="fig-note" x="36" y="16">tip ($)</text>
  <text class="fig-note" x="292" y="170.0" text-anchor="end">meal</text>
  <path class="fig-line fig-focus" d="M30 91.0 H292"/>
  <text class="fig-text" x="36" y="85.0">mean 10</text>
  <path class="fig-line" d="M57 133.5 H63 M60 133.5 V91.0 M57 91.0 H63"/>
  <text class="fig-text" x="66" y="116.25">−5</text>
  <circle class="residuals-dot" cx="50" cy="133.5" r="3.5"/>
  <path class="fig-line" d="M101 31.5 H107 M104 31.5 V91.0 M101 91.0 H107"/>
  <text class="fig-text" x="110" y="65.25">+7</text>
  <circle class="residuals-dot" cx="94" cy="31.5" r="3.5"/>
  <path class="fig-line" d="M145 82.5 H151 M148 82.5 V91.0 M145 91.0 H151"/>
  <text class="fig-text" x="154" y="76.5">+1</text>
  <circle class="residuals-dot" cx="138" cy="82.5" r="3.5"/>
  <path class="fig-line" d="M189 108.0 H195 M192 108.0 V91.0 M189 91.0 H195"/>
  <text class="fig-text" x="198" y="103.5">−2</text>
  <circle class="residuals-dot" cx="182" cy="108.0" r="3.5"/>
  <path class="fig-line" d="M233 57.0 H239 M236 57.0 V91.0 M233 91.0 H239"/>
  <text class="fig-text" x="242" y="78.0">+4</text>
  <circle class="residuals-dot" cx="226" cy="57.0" r="3.5"/>
  <path class="fig-line" d="M277 133.5 H283 M280 133.5 V91.0 M277 91.0 H283"/>
  <text class="fig-text" x="274" y="116.25" text-anchor="end">−5</text>
  <circle class="residuals-dot" cx="270" cy="133.5" r="3.5"/>
</svg>
```

```html figure=squares
<svg viewBox="0 0 300 212" role="img" aria-label="Top: the six residuals as bars from a baseline, up for plus 7, plus 1 and plus 4, down for minus 5, minus 2 and minus 5. The bars above add to 12 and those below to minus 12, so the sum is 0. Bottom: a square built on each residual, with areas 25, 49, 1, 4, 16 and 25, which add to 120.">
  <style>.squares-bar { fill: var(--muted); fill-opacity: 0.5; } .squares-sq { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">residuals</text>
  <path class="fig-line" d="M8 76 H206"/>
  <rect class="squares-bar" x="19.5" y="76" width="10" height="25"/>
  <text class="fig-note" x="24.5" y="113" text-anchor="middle">−5</text>
  <rect class="squares-bar" x="61.5" y="41" width="10" height="35"/>
  <text class="fig-note" x="66.5" y="36" text-anchor="middle">+7</text>
  <rect class="squares-bar" x="93.5" y="71" width="10" height="5"/>
  <text class="fig-note" x="98.5" y="66" text-anchor="middle">+1</text>
  <rect class="squares-bar" x="113.0" y="76" width="10" height="10"/>
  <text class="fig-note" x="118.0" y="98" text-anchor="middle">−2</text>
  <rect class="squares-bar" x="140.0" y="56" width="10" height="20"/>
  <text class="fig-note" x="145.0" y="51" text-anchor="middle">+4</text>
  <rect class="squares-bar" x="174.5" y="76" width="10" height="25"/>
  <text class="fig-note" x="179.5" y="113" text-anchor="middle">−5</text>
  <text class="fig-text" x="214" y="80">sum 0</text>
  <text class="fig-text" x="8" y="134">squared</text>
  <path class="fig-line" d="M8 202 H206"/>
  <rect class="squares-sq" x="12" y="177" width="25" height="25"/>
  <text class="fig-note" x="24.5" y="172" text-anchor="middle">25</text>
  <rect class="squares-sq" x="49" y="167" width="35" height="35"/>
  <text class="fig-note" x="66.5" y="162" text-anchor="middle">49</text>
  <rect class="squares-sq" x="96" y="197" width="5" height="5"/>
  <text class="fig-note" x="98.5" y="192" text-anchor="middle">1</text>
  <rect class="squares-sq" x="113" y="192" width="10" height="10"/>
  <text class="fig-note" x="118.0" y="187" text-anchor="middle">4</text>
  <rect class="squares-sq" x="135" y="182" width="20" height="20"/>
  <text class="fig-note" x="145.0" y="177" text-anchor="middle">16</text>
  <rect class="squares-sq" x="167" y="177" width="25" height="25"/>
  <text class="fig-note" x="179.5" y="172" text-anchor="middle">25</text>
  <text class="fig-text" x="214" y="198">sum 120</text>
</svg>
```

```html figure=bill
<svg viewBox="0 0 300 226" role="img" aria-label="A table for line A, predicted tip = 0.1462 times bill minus 0.8188. Bill 34, tip 5, predicted 4.15, residual 0.85, squared 0.72. Bill 108, tip 17, predicted 14.97, residual 2.03, squared 4.12. Bill 64, tip 11, predicted 8.54, residual 2.46, squared 6.05. Bill 88, tip 8, predicted 12.05, residual minus 4.05, squared 16.40. Bill 99, tip 14, predicted 13.66, residual 0.34, squared 0.12. Bill 51, tip 5, predicted 6.64, residual minus 1.64, squared 2.69. Before rounding the residuals add to 0; the squares add to 30.10. J = 30.10 divided by 12 = 2.51.">
  <style>.fig-text.bill-j { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">A: 0.1462 x − 0.8188</text>
  <text class="fig-note" x="40" y="40" text-anchor="end">bill</text>
  <text class="fig-note" x="80" y="40" text-anchor="end">tip</text>
  <text class="fig-note" x="152" y="40" text-anchor="end">predicted</text>
  <text class="fig-note" x="218" y="40" text-anchor="end">residual</text>
  <text class="fig-note" x="288" y="40" text-anchor="end">squared</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-text" x="40" y="66" text-anchor="end">34</text>
  <text class="fig-text" x="80" y="66" text-anchor="end">5</text>
  <text class="fig-text" x="152" y="66" text-anchor="end">4.15</text>
  <text class="fig-text" x="218" y="66" text-anchor="end">0.85</text>
  <text class="fig-text" x="288" y="66" text-anchor="end">0.72</text>
  <text class="fig-text" x="40" y="86" text-anchor="end">108</text>
  <text class="fig-text" x="80" y="86" text-anchor="end">17</text>
  <text class="fig-text" x="152" y="86" text-anchor="end">14.97</text>
  <text class="fig-text" x="218" y="86" text-anchor="end">2.03</text>
  <text class="fig-text" x="288" y="86" text-anchor="end">4.12</text>
  <text class="fig-text" x="40" y="106" text-anchor="end">64</text>
  <text class="fig-text" x="80" y="106" text-anchor="end">11</text>
  <text class="fig-text" x="152" y="106" text-anchor="end">8.54</text>
  <text class="fig-text" x="218" y="106" text-anchor="end">2.46</text>
  <text class="fig-text" x="288" y="106" text-anchor="end">6.05</text>
  <text class="fig-text" x="40" y="126" text-anchor="end">88</text>
  <text class="fig-text" x="80" y="126" text-anchor="end">8</text>
  <text class="fig-text" x="152" y="126" text-anchor="end">12.05</text>
  <text class="fig-text" x="218" y="126" text-anchor="end">−4.05</text>
  <text class="fig-text" x="288" y="126" text-anchor="end">16.40</text>
  <text class="fig-text" x="40" y="146" text-anchor="end">99</text>
  <text class="fig-text" x="80" y="146" text-anchor="end">14</text>
  <text class="fig-text" x="152" y="146" text-anchor="end">13.66</text>
  <text class="fig-text" x="218" y="146" text-anchor="end">0.34</text>
  <text class="fig-text" x="288" y="146" text-anchor="end">0.12</text>
  <text class="fig-text" x="40" y="166" text-anchor="end">51</text>
  <text class="fig-text" x="80" y="166" text-anchor="end">5</text>
  <text class="fig-text" x="152" y="166" text-anchor="end">6.64</text>
  <text class="fig-text" x="218" y="166" text-anchor="end">−1.64</text>
  <text class="fig-text" x="288" y="166" text-anchor="end">2.69</text>
  <path class="fig-line" d="M8 176 H292"/>
  <text class="fig-note" x="8" y="194">sum</text>
  <text class="fig-text" x="218" y="194" text-anchor="end">0</text>
  <text class="fig-text" x="288" y="194" text-anchor="end">30.10</text>
  <text class="fig-text bill-j" x="288" y="216" text-anchor="end">J = 30.10 / 12 = 2.51</text>
</svg>
```

```html figure=panels
<svg viewBox="0 0 300 376" role="img" aria-label="Three rows, each a line on the left and its cost on the right. The data are three points, (1, 1), (2, 2) and (3, 3). Row 1: slope 1, the line passes through all three, residuals 0, J = 0 / 6 = 0, a point at slope 1, J 0. Row 2: slope 0.5, the line runs below the points, residuals 0.5, 1 and 1.5, J = 3.5 / 6 = 0.58, a second point. Row 3: slope 0, a flat line along the bottom, residuals 1, 2 and 3, J = 14 / 6 = 2.33, a third point, and a dashed U-shaped curve through all three points with its lowest point at slope 1.">
  <style>.panels-dot { fill: var(--fg); } .panels-j { fill: var(--accent); } .panels-old { fill: var(--bg); stroke: var(--muted); } .panels-curve { stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="20">slope 1</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">J = 0 / 6 = 0</text>
  <path class="fig-line" d="M28 108 H109.6 M28 108 V26.400000000000006"/>
  <path class="fig-line" d="M52 108 V111"/>
  <text class="fig-note" x="52" y="121" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 108 V111"/>
  <text class="fig-note" x="76" y="121" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 108 V111"/>
  <text class="fig-note" x="100" y="121" text-anchor="middle">3</text>
  <text class="fig-note" x="22" y="40" text-anchor="end">3</text>
  <path class="fig-line" d="M25 36 H28"/>
  <path class="fig-line fig-focus" d="M28 108 L107.2 28.8"/>
  <circle class="panels-dot" cx="52" cy="84" r="3"/>
  <circle class="panels-dot" cx="76" cy="60" r="3"/>
  <circle class="panels-dot" cx="100" cy="36" r="3"/>
  <path class="fig-line" d="M150.0 108 H288.0 M173.0 108 V26.4"/>
  <path class="fig-line" d="M219.0 108 V111"/>
  <text class="fig-note" x="219.0" y="121" text-anchor="middle">1</text>
  <path class="fig-line" d="M265.0 108 V111"/>
  <text class="fig-note" x="265.0" y="121" text-anchor="middle">2</text>
  <text class="fig-note" x="173.0" y="121" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.0 60 H173.0"/>
  <text class="fig-note" x="167.0" y="64" text-anchor="end">2</text>
  <circle class="panels-j" cx="219.0" cy="108.0" r="4"/>
  <text class="fig-note" x="34" y="37">y</text>
  <text class="fig-note" x="113.6" y="112">x</text>
  <text class="fig-note" x="179.0" y="30.4">J</text>
  <text class="fig-note" x="288.0" y="102" text-anchor="end">slope</text>
  <text class="fig-text" x="8" y="144">slope 0.5</text>
  <text class="fig-text" x="292" y="144" text-anchor="end">J = 3.5 / 6 = 0.58</text>
  <path class="fig-line" d="M28 232 H109.6 M28 232 V150.4"/>
  <path class="fig-line" d="M52 232 V235"/>
  <text class="fig-note" x="52" y="245" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 232 V235"/>
  <text class="fig-note" x="76" y="245" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 232 V235"/>
  <text class="fig-note" x="100" y="245" text-anchor="middle">3</text>
  <text class="fig-note" x="22" y="164" text-anchor="end">3</text>
  <path class="fig-line" d="M25 160 H28"/>
  <path class="fig-line fig-focus" d="M28 232 L107.2 192.4"/>
  <path class="fig-line" d="M54 208 H60 M57 208 V220.0 M54 220.0 H60"/>
  <circle class="panels-dot" cx="52" cy="208" r="3"/>
  <path class="fig-line" d="M78 184 H84 M81 184 V208.0 M78 208.0 H84"/>
  <circle class="panels-dot" cx="76" cy="184" r="3"/>
  <path class="fig-line" d="M102 160 H108 M105 160 V196.0 M102 196.0 H108"/>
  <circle class="panels-dot" cx="100" cy="160" r="3"/>
  <path class="fig-line" d="M150.0 232 H288.0 M173.0 232 V150.4"/>
  <path class="fig-line" d="M219.0 232 V235"/>
  <text class="fig-note" x="219.0" y="245" text-anchor="middle">1</text>
  <path class="fig-line" d="M265.0 232 V235"/>
  <text class="fig-note" x="265.0" y="245" text-anchor="middle">2</text>
  <text class="fig-note" x="173.0" y="245" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.0 184 H173.0"/>
  <text class="fig-note" x="167.0" y="188" text-anchor="end">2</text>
  <circle class="panels-old" cx="219.0" cy="232.0" r="3.5"/>
  <circle class="panels-j" cx="196.0" cy="218.0" r="4"/>
  <text class="fig-text" x="8" y="268">slope 0</text>
  <text class="fig-text" x="292" y="268" text-anchor="end">J = 14 / 6 = 2.33</text>
  <path class="fig-line" d="M28 356 H109.6 M28 356 V274.4"/>
  <path class="fig-line" d="M52 356 V359"/>
  <text class="fig-note" x="52" y="369" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 356 V359"/>
  <text class="fig-note" x="76" y="369" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 356 V359"/>
  <text class="fig-note" x="100" y="369" text-anchor="middle">3</text>
  <text class="fig-note" x="22" y="288" text-anchor="end">3</text>
  <path class="fig-line" d="M25 284 H28"/>
  <path class="fig-line fig-focus" d="M28 356 L107.2 356.0"/>
  <path class="fig-line" d="M54 332 H60 M57 332 V356.0 M54 356.0 H60"/>
  <circle class="panels-dot" cx="52" cy="332" r="3"/>
  <path class="fig-line" d="M78 308 H84 M81 308 V356.0 M78 356.0 H84"/>
  <circle class="panels-dot" cx="76" cy="308" r="3"/>
  <path class="fig-line" d="M102 284 H108 M105 284 V356.0 M102 356.0 H108"/>
  <circle class="panels-dot" cx="100" cy="284" r="3"/>
  <path class="fig-line" d="M150.0 356 H288.0 M173.0 356 V274.4"/>
  <path class="fig-line" d="M219.0 356 V359"/>
  <text class="fig-note" x="219.0" y="369" text-anchor="middle">1</text>
  <path class="fig-line" d="M265.0 356 V359"/>
  <text class="fig-note" x="265.0" y="369" text-anchor="middle">2</text>
  <text class="fig-note" x="173.0" y="369" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.0 308 H173.0"/>
  <text class="fig-note" x="167.0" y="312" text-anchor="end">2</text>
  <polyline class="fig-line panels-curve" points="166.1,281.9 168.4,288.2 170.7,294.3 173.0,300.0 175.3,305.5 177.6,310.6 179.9,315.5 182.2,320.2 184.5,324.5 186.8,328.6 189.1,332.3 191.4,335.8 193.7,339.1 196.0,342.0 198.3,344.7 200.6,347.0 202.9,349.1 205.2,351.0 207.5,352.5 209.8,353.8 212.1,354.7 214.4,355.4 216.7,355.9 219.0,356.0 221.3,355.9 223.6,355.4 225.9,354.7 228.2,353.8 230.5,352.5 232.8,351.0 235.1,349.1 237.4,347.0 239.7,344.7 242.0,342.0 244.3,339.1 246.6,335.8 248.9,332.3 251.2,328.6 253.5,324.5 255.8,320.2 258.1,315.5 260.4,310.6 262.7,305.5 265.0,300.0 267.3,294.3 269.6,288.2 271.9,281.9"/>
  <circle class="panels-old" cx="219.0" cy="356.0" r="3.5"/>
  <circle class="panels-old" cx="196.0" cy="342.0" r="3.5"/>
  <circle class="panels-j" cx="173.0" cy="300.0" r="4"/>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 132" role="img" aria-label="Left, convex: a U-shaped curve with one lowest point, marked with a ring. Right, not convex: a wavy curve with two dips; the left dip is the lowest point, and the right dip is higher, with the curve rising on both sides of it.">
  <style>.bowl-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .bowl-dip { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">convex</text>
  <text class="fig-text" x="160" y="16">not convex</text>
  <polyline class="fig-line fig-focus" points="12.0,28.0 15.2,35.8 18.3,43.2 21.4,50.2 24.6,56.8 27.8,63.0 30.9,68.8 34.0,74.2 37.2,79.2 40.4,83.8 43.5,88.0 46.7,91.8 49.8,95.2 53.0,98.2 56.1,100.8 59.2,103.0 62.4,104.8 65.5,106.2 68.7,107.2 71.8,107.8 75.0,108.0 78.2,107.8 81.3,107.2 84.4,106.2 87.6,104.8 90.8,103.0 93.9,100.8 97.1,98.2 100.2,95.2 103.3,91.8 106.5,88.0 109.7,83.8 112.8,79.2 115.9,74.2 119.1,68.8 122.2,63.0 125.4,56.8 128.6,50.2 131.7,43.2 134.8,35.8 138.0,28.0"/>
  <circle class="bowl-ring" cx="75" cy="108" r="4"/>
  <text class="fig-note" x="75" y="126" text-anchor="middle">one lowest point</text>
  <polyline class="fig-line fig-focus" points="162.0,39.8 163.6,50.7 165.2,60.3 166.8,68.9 168.4,76.4 170.0,83.0 171.6,88.6 173.2,93.4 174.8,97.5 176.4,100.7 178.0,103.4 179.6,105.3 181.2,106.7 182.8,107.6 184.4,108.0 186.0,108.0 187.6,107.5 189.2,106.7 190.8,105.6 192.4,104.2 194.0,102.6 195.6,100.8 197.2,98.9 198.8,96.8 200.4,94.6 202.0,92.3 203.6,90.0 205.2,87.6 206.8,85.3 208.4,83.0 210.0,80.8 211.6,78.6 213.2,76.5 214.8,74.5 216.4,72.6 218.0,70.9 219.6,69.3 221.2,67.9 222.8,66.6 224.4,65.5 226.0,64.6 227.6,63.8 229.2,63.3 230.8,62.9 232.4,62.7 234.0,62.6 235.6,62.8 237.2,63.1 238.8,63.5 240.4,64.1 242.0,64.8 243.6,65.7 245.2,66.7 246.8,67.7 248.4,68.8 250.0,70.0 251.6,71.2 253.2,72.5 254.8,73.7 256.4,74.9 258.0,76.0 259.6,77.0 261.2,77.9 262.8,78.6 264.4,79.2 266.0,79.5 267.6,79.6 269.2,79.3 270.8,78.7 272.4,77.7 274.0,76.3 275.6,74.5 277.2,72.1 278.8,69.1 280.4,65.5 282.0,61.3 283.6,56.3 285.2,50.5 286.8,43.9 288.4,36.4 290.0,28.0"/>
  <circle class="bowl-ring" cx="184.4" cy="108.0" r="4"/>
  <circle class="bowl-dip" cx="267.6" cy="79.6" r="4"/>
  <text class="fig-note" x="184.4" y="126" text-anchor="middle">lowest</text>
  <text class="fig-note" x="292" y="99.6" text-anchor="end">higher dip</text>
</svg>
```
