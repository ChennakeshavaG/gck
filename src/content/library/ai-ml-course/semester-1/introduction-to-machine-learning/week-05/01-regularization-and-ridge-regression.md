---
title: "Regularization, and ridge regression"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A penalty on large weights reduces overfitting without removing any features."
---

## The overfitting problem

A model that fits its training rows very closely but predicts badly on rows it has not seen is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). Three ways to reduce it have come up already: collect more rows (a high degree curve that wanders with 15 rows stays close to the pattern with 100), use a simpler model (a lower degree, fewer features), or stop training early at the point where the error on [held-back rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) is lowest.

This post introduces a fourth way: **regularization**. Every feature stays in the model. Instead of removing complexity by hand, the [cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) charges for large parameters, so training settles on smaller ones. **Ridge regression** is linear regression with one particular charge: the sum of the squared parameters. The same idea applies later with logistic regression too.

## Watching a model overfit

To see the problem, take some made-up data: ten training rows and ten test rows sampled from one full wave, $\sin(2\pi x)$, with $x$ from 0 to 1 and noise added. Fit a [polynomial of degree $M$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/), which has terms $x, x^2, \dots, x^M$ and a parameter for each, plus the intercept $\theta_0$. A higher degree means a more complex model. Then measure both errors with [mean squared error](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/).

```figure
fits
Ten training rows (filled dots) and ten test rows (rings), with the dashed wave as the true pattern. Degree 1 is a straight line that misses the wave. Degree 4 follows it closely. Degree 9 passes through every training dot and swings wildly between them.
```

| Degree | Train | Test |
| ------ | ----- | ---- |
| 1 | 0.25 | 0.22 |
| 4 | 0.08 | 0.05 |
| 9 | 0.00 | 0.81 |

Degree 1 is a straight line, and both errors are high. That is [underfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/): the features of a line cannot capture a wave, so little is learned even from the training rows. The cure is more complexity, for example a quadratic in place of a line.

Degree 9 is the opposite. With ten parameters and ten training rows at different $x$ values, the curve can pass through every one, so the training error is 0. But it has the highest test error. Low training error beside a high test error is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). The cause is features that are noisy or unrelated to the target. Here they are the high powers of $x$, which let the curve follow the noise.

Degree 4 sits between them: moderate complexity, both errors low and close together.

## Bias and variance of a model

[Bias and variance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) have specific meanings when they describe a model. **Bias** is how far a kind of model misses on average, taken over many possible training sets. **Variance** is how much its predictions change from one training set to another. The degree 1 line has high bias and low variance. The degree 9 curve has low bias and high variance.

Is "bias" the same as the [bias term $b$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) of a linear model? No. The bias term is $\theta_0$, the constant that shifts the prediction up or down. A degree 1 line has a bias term and also a high bias: those are unrelated facts.

Is "variance" the same variance from statistics? Yes. It is the same formula, applied to the predictions that many trained models give for one input.

Regularization lowers the variance of a model and adds a little bias in exchange. That trade-off is worth it when the variance falls by more than the bias costs: for a model that overfits, with a well-chosen strength. A model that already underfits gets worse.

## Degree, weights, and the first demo

Before moving on, a question: across all nine degrees from 1 to 9, which one do you think gives the lowest test error? As you explore, also watch the largest weight (excluding $\theta_0$). Drag along the track, or tap less and more. The dotted curve is the true pattern, and the lower chart shows both errors at every degree.

```js canvas title="Change the degree, watch both errors" size=340x412 hide-code
// Ten training rows and ten test rows, made up: a wave with noise added.
var trainX = [0.03, 0.12, 0.23, 0.33, 0.44, 0.56, 0.62, 0.76, 0.82, 0.95];
var trainY = [0.73, 0.48, 1.10, 0.98, 0.66, -0.89, -0.69, -0.75, -1.21, -0.38];
var testX = [0.06, 0.17, 0.24, 0.37, 0.46, 0.53, 0.68, 0.77, 0.83, 0.95];
var testY = [0.69, 1.12, 1.24, 0.86, 0.09, -0.01, -0.76, -1.35, -0.58, -0.35];

// Fit a polynomial of the given degree to the training rows by least
// squares, with the ridge penalty lambda on every weight but the first.
// x is first moved to the range -1 to 1, so its powers stay small.
// Returns the weights theta[0] to theta[degree].
function fit(degree, lambda) {
  var n = trainX.length, m = degree + 1, A = [], b = [], r, c, k, i;
  for (r = 0; r < m; r++) { A.push([]); b.push(0); for (c = 0; c < m; c++) A[r].push(0); }
  for (i = 0; i < n; i++) {
    var t = 2 * trainX[i] - 1, p = [1];
    for (k = 1; k < m; k++) p.push(p[k - 1] * t);       // 1, t, t squared, ...
    for (r = 0; r < m; r++) {
      b[r] += p[r] * trainY[i] / n;
      for (c = 0; c < m; c++) A[r][c] += p[r] * p[c] / n;
    }
  }
  for (k = 1; k < m; k++) A[k][k] += lambda;            // the penalty, not on theta[0]
  // Solve A theta = b by elimination, taking the largest pivot each time.
  for (c = 0; c < m; c++) {
    var best = c;
    for (r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[best][c])) best = r;
    var rowA = A[c]; A[c] = A[best]; A[best] = rowA;
    var rowB = b[c]; b[c] = b[best]; b[best] = rowB;
    for (r = c + 1; r < m; r++) {
      var f = A[r][c] / A[c][c];
      b[r] -= f * b[c];
      for (k = c; k < m; k++) A[r][k] -= f * A[c][k];
    }
  }
  var theta = [];
  for (r = m - 1; r >= 0; r--) {
    var s = b[r];
    for (k = r + 1; k < m; k++) s -= A[r][k] * theta[k];
    theta[r] = s / A[r][r];
  }
  return theta;
}

// The model's prediction at x.
function predict(theta, x) {
  var t = 2 * x - 1, s = 0;
  for (var k = theta.length - 1; k >= 0; k--) s = s * t + theta[k];
  return s;
}

// Mean squared error of the model on a set of rows.
function error(theta, xs, ys) {
  var sum = 0;
  for (var i = 0; i < xs.length; i++) { var miss = ys[i] - predict(theta, xs[i]); sum += miss * miss; }
  return sum / xs.length;
}

// The largest weight, leaving out theta[0].
function largest(theta) {
  var big = 0;
  for (var k = 1; k < theta.length; k++) big = Math.max(big, Math.abs(theta[k]));
  return big;
}

// One model for each stop of the slider: degrees 1 to 9, no penalty.
var NAME = 'degree', STOPS = 9, START = 0, FAINT = null;
var LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
var models = LABELS.map(function (label, i) {
  var theta = fit(i + 1, 0);
  return { theta: theta, train: error(theta, trainX, trainY), test: error(theta, testX, testY), big: largest(theta) };
});
var stop = START;

// Layout, in canvas units: numbers on top, the fit, the error chart,
// then the slider and the buttons.
var LX = 16, LW = w - 32;
var PT = 56, PH = 130;                    // the fit: x from 0 to 1, y from -1.7 to 1.7
var ET = 212, EH = 64;                    // the error chart: 0 to 0.85
var TRACK = 318;                          // the slider track
var BY = h - 60, BH = 54;                 // the buttons, 54 tall so a tap target stays 44 px at 320 wide

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x * LW; }
function py(y) { return PT + PH / 2 - y * PH / 3.4; }
function stopX(i) { return 30 + i / (STOPS - 1) * (w - 60); }
function errY(e) { return ET + EH - Math.min(e, 0.85) / 0.85 * EH; }

var buttons = [
  { label: 'less',  act: function () { setStop(stop - 1); }, x: 16,  w: 92 },
  { label: 'reset', act: function () { setStop(START); },    x: 124, w: 92 },
  { label: 'more',  act: function () { setStop(stop + 1); }, x: 232, w: 92 },
];

function setStop(i) { stop = Math.max(0, Math.min(STOPS - 1, Math.round(i))); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// The track takes taps in a band 54 units tall, 44 px at 320 wide.
function onTrack(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 26; }
function stopAt(pos) { return (pos.x - 30) / (w - 60) * (STOPS - 1); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setStop(stopAt(pos));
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
  setStop(stopAt(getPos(e)));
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

// A curve of the model across the plot, cut off at the plot's edges.
function curve(theta, colour, width) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  for (var i = 0; i <= 200; i++) {
    var x = i / 200, y = Math.max(-9, Math.min(9, predict(theta, x)));
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();
}

function draw() {
  var m = models[stop];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(NAME + ' ' + LABELS[stop], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.font = '13px monospace';
  ctx.fillText('largest weight ' + (m.big < 10 ? m.big.toFixed(1) : m.big.toFixed(0)), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('training error ' + m.train.toFixed(2), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillStyle = NOW;
  ctx.fillText('test error ' + m.test.toFixed(2), w - 16, 44);

  // The fit plot: its frame, the true pattern (dotted), then the model.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(LX + 0.5, PT + 0.5, LW - 1, PH - 1);
  ctx.strokeStyle = DIM;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  for (var i = 0; i <= 100; i++) {
    var x = i / 100, y = Math.sin(2 * Math.PI * x);
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.setLineDash([]);
  if (FAINT) curve(FAINT, OFF, 1.5);
  curve(m.theta, LINE, 2);

  // Test rows are rings, training rows are filled dots.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  for (var i = 0; i < testX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(testX[i]), py(testY[i]), 3.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = TEXT;
  for (var i = 0; i < trainX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(trainX[i]), py(trainY[i]), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The error chart: one point per stop of the slider, for each error.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('error at every ' + NAME, 16, ET - 6);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, ET + EH + 0.5); ctx.lineTo(w - 16, ET + EH + 0.5);
  ctx.stroke();
  [['train', LINE], ['test', NOW]].forEach(function (pair) {
    ctx.strokeStyle = pair[1];
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i < STOPS; i++) {
      if (i === 0) ctx.moveTo(stopX(i), errY(models[i][pair[0]])); else ctx.lineTo(stopX(i), errY(models[i][pair[0]]));
    }
    ctx.stroke();
    ctx.fillStyle = pair[1];
    ctx.beginPath();
    ctx.arc(stopX(stop), errY(m[pair[0]]), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  // A thin line marks the current stop in the chart.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(stopX(stop) + 0.5, ET); ctx.lineTo(stopX(stop) + 0.5, ET + EH);
  ctx.stroke();
  ctx.setLineDash([]);

  // The slider: a track with a knob at the current stop, and its ends named.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(stopX(0), TRACK);
  ctx.lineTo(stopX(STOPS - 1), TRACK);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(stopX(stop), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText(LABELS[0], 16, TRACK - 16);
  ctx.textAlign = 'right';
  ctx.fillText(LABELS[STOPS - 1], w - 16, TRACK - 16);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && stop <= 0) || (b.label === 'more' && stop >= STOPS - 1);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 32);
  });
}

draw();
```

Here are the numbers at several stops. In both demos, $x$ is first scaled onto the range $-1$ to 1, and the weights shown are for that scaled $x$.

| Degree | Test | Largest wt |
| ------ | ---- | ---------- |
| 1 | 0.22 | 1.1 |
| 3 | 0.04 | 2.8 |
| 6 | 0.07 | 13 |
| 7 | 0.14 | 43 |
| 9 | 0.81 | 778 |

The test error is lowest at degree 3 and still low up to about 6. The training error, meanwhile, keeps falling to 0. The largest weight goes the other way: 2.8 at degree 3, 778 at degree 9. An overfitted model here has very large parameters. Regularization works on exactly those.

## The idea: large parameters cost something

A small running example will make this concrete. Five plants are measured: $x$ is water in a week (litres) and $y$ is growth (cm).

| Row | $x$ | $y$ |
| --- | --- | --- |
| train A | 1.0 | 1.5 |
| train B | 1.6 | 2.4 |
| test | 0.4 | 0.9 |
| test | 2.2 | 2.7 |
| test | 2.8 | 3.5 |

A line can always pass through two points with different $x$ values. Least squares finds $\hat{y} = 1.5x$, which has training error 0. On the three test plants it misses by 0.3, 0.6, and 0.7. The squares add up to $0.09 + 0.36 + 0.49 = 0.94$, its test [SSE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) (sum of squared errors).

Now consider a flatter line, $\hat{y} = 0.65 + x$. It misses both training plants by 0.15, so its training error is not zero. But on the test plants it misses by just 0.15, 0.15, and 0.05. Its test SSE is $0.0225 + 0.0225 + 0.0025 = 0.0475$, roughly twenty times smaller.

```figure
two
Five plants with the two lines. The steep line passes through both training rows (filled) but misses the test rows (hollow) by large amounts. The flatter line misses training rows slightly but stays close to the test rows.
```

Regularization adds a small penalty to the cost, one that grows with the size of the parameters. The closest fit to the training data is then no longer sure to be the cheapest line. The cost itself controls the complexity, automatically, without any feature taken out. This works well when there are many features and each adds a little to the prediction. The other route is to remove features, by hand or by a selection method.

## Slope and sensitivity

Recall that $h_\theta(x) = \theta_0 + \theta_1 x$, where the parameters are all that training estimates. The parameters $\theta_1, \theta_2, \dots$ are also called **weights**. The [slope](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) $\theta_1$ is the change in the prediction when $x$ goes up by one unit.

```figure
slope
Three lines with slopes 1, 3, and 0.3. One step across gives a rise of 1, 3, and 0.3 respectively.
```

A large slope means a small change in $x$ produces a large change in the prediction: a sensitive model. A small slope means less sensitivity. To pass exactly through noisy training rows, a flexible model usually needs large weights, as the degree 9 curve showed.

A large weight alone does not prove overfitting. A truly steep pattern needs a steep line, and the size of a weight depends on the units of its feature. The aim of the penalty is to bring slopes down. The price: a small miss on some training rows.

## The ridge cost function

Look at the two training plants close up. The steep line (slope 1.5) passes through both. The flatter line ($0.65 + x$, slope 1) misses each by 0.15.

```figure
zoom
The two training plants. The steep line passes through both; the flatter line misses each by 0.15.
```

Ridge regression scores a line on both its misses on training rows and its slope:

$$
\begin{aligned}
J(\theta) = {} &
  \frac{1}{2n}\sum_{i=1}^{n}
  \bigl(h_\theta(x^{(i)})
  - y^{(i)}\bigr)^2 \\
& + \frac{\lambda}{2}
  \sum_{j=1}^{d}\theta_j^2
\end{aligned}
$$

The first part is the usual [cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/): the squared misses over the $n$ training rows, averaged, halved. It measures fit to the data.

The second part is the **penalty**, or regularization term. It takes the squares of the weights $\theta_1$ through $\theta_d$ of the $d$ features, adds them, and multiplies by $\lambda/2$.

$\lambda$ (lambda) is the **regularization strength**. It is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): chosen before training, not learned by it. It must satisfy $\lambda \ge 0$. It sets how much a unit of squared weight costs against a unit of fit.

When $\lambda = 0$ the penalty vanishes and the cost is that of plain linear regression. As $\lambda$ grows, minimising the cost pulls the weights towards zero and the fitted line turns towards flat: smaller slope, less sensitive. The sum of squared weights at the minimum never rises as $\lambda$ grows, though a single weight can go up for a while when features are correlated.

Weights come close to zero but in general never reach exactly zero at any finite $\lambda$. Exact zero happens only by coincidence, or when the fit itself asks for 0. [Lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/), which penalises absolute values instead of squares, does reach zero.

Ridge regression is also called Tikhonov regularization.

> **Two alphas.** Scikit-learn calls the regularization strength `alpha`: `Ridge(alpha=1.0)`. It plays the part of $\lambda$ in this post. On these pages $\alpha$ is always the learning rate of gradient descent. For ridge, `alpha` and $\lambda$ are not the same number. Scikit-learn's `Ridge` cost equals SSE plus `alpha` times the sum of squared weights, with no $1/2n$ in front. Multiply the cost above by $2n$ to get SSE + $n\lambda$ times the sum of squares. The lowest point does not move, so `alpha` $= n\lambda$, where $n$ is the number of rows the model is fitted on. As a check: with the two training plants, $\lambda = 1$ and `Ridge(alpha=2)` both give slope 0.124 and intercept 1.789. For lasso the two numbers are the same. [Code for both in scikit-learn.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/)

## Worked example: 2.25 against 1.045

Why add the penalty at all? Without it the closest fit to the training rows always wins, including an overfitted one.

| | Plant A | Plant B |
| --- | ------- | ------- |
| water $x$ | 1.0 | 1.6 |
| growth $y$ | 1.5 | 2.4 |
| steep, $1.5x$ | 1.5 | 2.4 |
| flat, $0.65 + x$ | 1.65 | 2.25 |
| flat miss, $y - \hat{y}$ | $-0.15$ | $+0.15$ |

To keep the arithmetic short, leave out the constant factors $1/2n$ and $1/2$. The cost becomes squared misses added, plus $\lambda$ times the squared slope. Set $\lambda = 1$:

$$
\begin{aligned}
J_{\text{steep}} &= 0
  + 1 \times 1.5^2 \\
  &= 2.25 \\[4pt]
J_{\text{flat}} &= (-0.15)^2
  + 0.15^2 \\
  &\quad + 1 \times 1^2 \\
  &= 0.045 + 1 = 1.045
\end{aligned}
$$

The flatter line is now cheaper.

With $\lambda = 0$ the costs are 0 and 0.045, so the steep line is cheaper. The penalty reverses the order.

If you put the constant factors back, with $n = 2$ and $\lambda = 1$: the steep line costs $2.25/2 = 1.125$ and the flatter line costs $0.045/4 + 1/2 = 0.51125$. The order is the same. The factors never matter for the order at $\lambda = 0$, but they do change how strong a given $\lambda$ is. That difference shows up below, in the section on a very large and a very small strength.

```figure
cost
The cost of each line as a bar, split into fit and penalty parts, for lambda 0 and lambda 1.
```

## Why the intercept is not penalised

The penalty sum starts at $j = 1$: the intercept $\theta_0$ is left out. The intercept multiplies $x_0$, which is always 1, so there is no feature attached to it. It moves the whole prediction up or down without adding any sensitivity.

```figure
shift
Two parallel lines with different intercepts. For the same step across, both rise by the same amount.
```

### Scale the features first

All weights share one penalty sum, so their features should share one scale. Suppose the plant example measured water in millilitres instead of litres. The same steep line would then have slope 0.0015, and its squared slope would be 0.00000225: almost no penalty. Same line, same predictions, different units, different penalty. So [scale every feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) before applying ridge.

## The penalty as a length: the L2 norm

Take weights 3 and 4. The penalty sum is $9 + 16 = 25$. The distance of the point $(3, 4)$ from zero is 5. That distance is the [L2 norm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) of the weight vector: square each entry, add, and take the square root. The penalty sum is the L2 norm, squared:

$$
\begin{aligned}
\sum_{j=1}^{d}\theta_j^2
  &= \lVert \theta_{1:d} \rVert_2^2 \\
  &= \sum_{j=1}^{d}
     (\theta_j - 0)^2
\end{aligned}
$$

Here $\theta_{1:d}$ is the vector of the weights $\theta_1$ through $\theta_d$, without $\theta_0$. The last form shows it as the squared distance between the weight vector and the zero vector. Ridge pulls the weight vector towards the zero vector.

This is why ridge is also called **L2 regularization**. The [L1 norm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/) (sum of absolute values) is the penalty used by lasso. For weights 3 and 4 the L1 norm is 7.

```figure
norm
Two weights as a point in a plane. The length from zero is 5; the penalty sum (the squared length) is 25.
```

## A very large and a very small strength

What do different values of $\lambda$ do on the two training plants? The table shows the line with the lowest full ridge cost (constant factors included) at three strengths.

| $\lambda$ | Line | Test SSE |
| --- | --- | --- |
| 0 | $1.5x$ | 0.94 |
| 0.045 | $0.65 + x$ | 0.0475 |
| 1 | $1.79 + 0.12x$ | 3.15 |

```figure
lambda
The five plants three times. At lambda 0 the steep line passes through the training rows. At lambda 0.045 the flatter line sits close to all five. At lambda 1 the line is nearly flat.
```

The middle strength gives the lowest error on the test plants, and its line is the flatter line from the worked example.

A very small $\lambda$ gives almost the overfitted line: little gained. At $\lambda = 1$ the line is much flatter than in the worked example. There, only two given lines were compared, to show that a penalty can change which is cheaper. Here, the cheapest of all lines is found. Also, with the constant factors and $n = 2$, the full cost multiplied by 4 gives SSE + $2\lambda$ times the squared slope, so the penalty counts twice as much against the fit as in the short form.

A very large $\lambda$, say $10^{10}$, forces every weight almost to zero. In effect only $\theta_0$ is left: the prediction is a flat line at the [mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) growth of the training plants, $(1.5 + 2.4)/2 = 1.95$ cm. Its test SSE is 4.07, worse than no penalty at all. That is underfitting. For a polynomial the same thing happens: $\theta_1$ and up all shrink to nearly zero, leaving a flat line.

The penalty is meant for the large weights that make a model sensitive. A strength that flattens every weight is too high. So $\lambda$ has to be tuned: try several values, and keep the one with the lowest error on rows held back from training. Those are not the test rows (those are saved for one final score). That search, and cross-validation as a more careful form of it, are covered in the [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/).

### The strength demo

The demo below uses the same wave data, but this time the degree is fixed at 9. The slider changes $\lambda$: it starts at 0, then moves from 0.0000001 (shown as 1e-7), ten times larger at each stop, up to 100. The faint curve is the fit with no penalty.

Try to find the stop with the lowest test error. Then go all the way to 100.

```js canvas title="Change lambda, watch both errors" size=340x412 hide-code
// Ten training rows and ten test rows, made up: a wave with noise added.
var trainX = [0.03, 0.12, 0.23, 0.33, 0.44, 0.56, 0.62, 0.76, 0.82, 0.95];
var trainY = [0.73, 0.48, 1.10, 0.98, 0.66, -0.89, -0.69, -0.75, -1.21, -0.38];
var testX = [0.06, 0.17, 0.24, 0.37, 0.46, 0.53, 0.68, 0.77, 0.83, 0.95];
var testY = [0.69, 1.12, 1.24, 0.86, 0.09, -0.01, -0.76, -1.35, -0.58, -0.35];

// Fit a polynomial of the given degree to the training rows by least
// squares, with the ridge penalty lambda on every weight but the first.
// x is first moved to the range -1 to 1, so its powers stay small.
// Returns the weights theta[0] to theta[degree].
function fit(degree, lambda) {
  var n = trainX.length, m = degree + 1, A = [], b = [], r, c, k, i;
  for (r = 0; r < m; r++) { A.push([]); b.push(0); for (c = 0; c < m; c++) A[r].push(0); }
  for (i = 0; i < n; i++) {
    var t = 2 * trainX[i] - 1, p = [1];
    for (k = 1; k < m; k++) p.push(p[k - 1] * t);       // 1, t, t squared, ...
    for (r = 0; r < m; r++) {
      b[r] += p[r] * trainY[i] / n;
      for (c = 0; c < m; c++) A[r][c] += p[r] * p[c] / n;
    }
  }
  for (k = 1; k < m; k++) A[k][k] += lambda;            // the penalty, not on theta[0]
  // Solve A theta = b by elimination, taking the largest pivot each time.
  for (c = 0; c < m; c++) {
    var best = c;
    for (r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[best][c])) best = r;
    var rowA = A[c]; A[c] = A[best]; A[best] = rowA;
    var rowB = b[c]; b[c] = b[best]; b[best] = rowB;
    for (r = c + 1; r < m; r++) {
      var f = A[r][c] / A[c][c];
      b[r] -= f * b[c];
      for (k = c; k < m; k++) A[r][k] -= f * A[c][k];
    }
  }
  var theta = [];
  for (r = m - 1; r >= 0; r--) {
    var s = b[r];
    for (k = r + 1; k < m; k++) s -= A[r][k] * theta[k];
    theta[r] = s / A[r][r];
  }
  return theta;
}

// The model's prediction at x.
function predict(theta, x) {
  var t = 2 * x - 1, s = 0;
  for (var k = theta.length - 1; k >= 0; k--) s = s * t + theta[k];
  return s;
}

// Mean squared error of the model on a set of rows.
function error(theta, xs, ys) {
  var sum = 0;
  for (var i = 0; i < xs.length; i++) { var miss = ys[i] - predict(theta, xs[i]); sum += miss * miss; }
  return sum / xs.length;
}

// The largest weight, leaving out theta[0].
function largest(theta) {
  var big = 0;
  for (var k = 1; k < theta.length; k++) big = Math.max(big, Math.abs(theta[k]));
  return big;
}

// One model for each stop of the slider: always degree 9, with the
// strength of the penalty, lambda, growing ten times at every stop.
var NAME = 'lambda', STOPS = 11, START = 0;
var LAMBDAS = [0, 1e-7, 1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 1, 10, 100];
var LABELS = ['0', '1e-7', '1e-6', '1e-5', '0.0001', '0.001', '0.01', '0.1', '1', '10', '100'];
var models = LAMBDAS.map(function (lambda) {
  var theta = fit(9, lambda);
  return { theta: theta, train: error(theta, trainX, trainY), test: error(theta, testX, testY), big: largest(theta) };
});
var FAINT = models[0].theta;              // the fit with no penalty, drawn faintly
var stop = START;

// Layout, in canvas units: numbers on top, the fit, the error chart,
// then the slider and the buttons.
var LX = 16, LW = w - 32;
var PT = 56, PH = 130;                    // the fit: x from 0 to 1, y from -1.7 to 1.7
var ET = 212, EH = 64;                    // the error chart: 0 to 0.85
var TRACK = 318;                          // the slider track
var BY = h - 60, BH = 54;                 // the buttons, 54 tall so a tap target stays 44 px at 320 wide

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x * LW; }
function py(y) { return PT + PH / 2 - y * PH / 3.4; }
function stopX(i) { return 30 + i / (STOPS - 1) * (w - 60); }
function errY(e) { return ET + EH - Math.min(e, 0.85) / 0.85 * EH; }

var buttons = [
  { label: 'less',  act: function () { setStop(stop - 1); }, x: 16,  w: 92 },
  { label: 'reset', act: function () { setStop(START); },    x: 124, w: 92 },
  { label: 'more',  act: function () { setStop(stop + 1); }, x: 232, w: 92 },
];

function setStop(i) { stop = Math.max(0, Math.min(STOPS - 1, Math.round(i))); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// The track takes taps in a band 54 units tall, 44 px at 320 wide.
function onTrack(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 26; }
function stopAt(pos) { return (pos.x - 30) / (w - 60) * (STOPS - 1); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setStop(stopAt(pos));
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
  setStop(stopAt(getPos(e)));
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

// A curve of the model across the plot, cut off at the plot's edges.
function curve(theta, colour, width) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  for (var i = 0; i <= 200; i++) {
    var x = i / 200, y = Math.max(-9, Math.min(9, predict(theta, x)));
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();
}

function draw() {
  var m = models[stop];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(NAME + ' ' + LABELS[stop], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.font = '13px monospace';
  ctx.fillText('largest weight ' + (m.big < 10 ? m.big.toFixed(1) : m.big.toFixed(0)), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('training error ' + m.train.toFixed(2), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillStyle = NOW;
  ctx.fillText('test error ' + m.test.toFixed(2), w - 16, 44);

  // The fit plot: its frame, the true pattern (dotted), then the model.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(LX + 0.5, PT + 0.5, LW - 1, PH - 1);
  ctx.strokeStyle = DIM;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  for (var i = 0; i <= 100; i++) {
    var x = i / 100, y = Math.sin(2 * Math.PI * x);
    if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.setLineDash([]);
  if (FAINT) curve(FAINT, OFF, 1.5);
  curve(m.theta, LINE, 2);

  // Test rows are rings, training rows are filled dots.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  for (var i = 0; i < testX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(testX[i]), py(testY[i]), 3.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = TEXT;
  for (var i = 0; i < trainX.length; i++) {
    ctx.beginPath();
    ctx.arc(px(trainX[i]), py(trainY[i]), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The error chart: one point per stop of the slider, for each error.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('error at every ' + NAME, 16, ET - 6);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, ET + EH + 0.5); ctx.lineTo(w - 16, ET + EH + 0.5);
  ctx.stroke();
  [['train', LINE], ['test', NOW]].forEach(function (pair) {
    ctx.strokeStyle = pair[1];
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i < STOPS; i++) {
      if (i === 0) ctx.moveTo(stopX(i), errY(models[i][pair[0]])); else ctx.lineTo(stopX(i), errY(models[i][pair[0]]));
    }
    ctx.stroke();
    ctx.fillStyle = pair[1];
    ctx.beginPath();
    ctx.arc(stopX(stop), errY(m[pair[0]]), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  // A thin line marks the current stop in the chart.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(stopX(stop) + 0.5, ET); ctx.lineTo(stopX(stop) + 0.5, ET + EH);
  ctx.stroke();
  ctx.setLineDash([]);

  // The slider: a track with a knob at the current stop, and its ends named.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(stopX(0), TRACK);
  ctx.lineTo(stopX(STOPS - 1), TRACK);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(stopX(stop), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText(LABELS[0], 16, TRACK - 16);
  ctx.textAlign = 'right';
  ctx.fillText(LABELS[STOPS - 1], w - 16, TRACK - 16);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && stop <= 0) || (b.label === 'more' && stop >= STOPS - 1);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 32);
  });
}

draw();
```

The test error is lowest at $\lambda = 0.001$: 0.05, with a largest weight of 3.2. Without any penalty the same model gives 0.81 and a largest weight of 778. At $\lambda = 0.00001$ the test error is 0.09 and the largest weight 15. At $\lambda = 0.1$ the test error is 0.22 and the largest weight 0.9. At 100 the curve is flat, both errors are 0.68, and the largest weight rounds to 0.0.

A degree 9 model with the right penalty predicts about as well as the degree 3 model did (0.05 against 0.04). Training error only rises as $\lambda$ grows: with no penalty it is already as low as this model can make it, and a stronger penalty gives up more of the fit. It is 0.00 at $\lambda = 0$, 0.06 at 0.001 and 0.25 at 0.1. Here the demo picks $\lambda$ by its test rows, only to show the effect. A real choice uses held-back [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

### More noise, larger strength

A similar experiment with 20 training rows from the same wave, degree 15, scaled columns, and scikit-learn's `alpha`: 30 random data sets at each noise level. The best `alpha` is the one with the lowest error on new rows. The middle value (median) of the 30:

| Noise (std dev) | Best alpha, about |
| --- | --- |
| 0.05 | 0.00002 |
| 0.25 | 0.001 |
| 0.5 | 0.02 |

Noisier rows mean more to gain from not following them closely, so the best penalty is larger. This holds for this experiment, with the model and number of rows fixed. Single data sets vary around these values.

## The gradient step for ridge

Ridge is fitted by [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) as before: the update comes from differentiating this cost, and each parameter moves against the [partial derivative](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) of $J$.

The fit part has the same derivative as with no penalty. The penalty part contributes the derivative of $\frac{\lambda}{2}\theta_j^2$, which is $\lambda\theta_j$. (The derivative of $\theta_j^2$ is $2\theta_j$, and the $1/2$ in front cancels that 2.)

Let $g_j$ be the derivative of the fit part for parameter $j$, to keep the update short:

$$
g_j = \frac{1}{n}\sum_{i=1}^{n}
  \bigl(h_\theta(x^{(i)})
  - y^{(i)}\bigr)\,x_j^{(i)}
$$

For $j = 0$, $x_0^{(i)} = 1$, so $g_0$ is the plain mean of prediction minus truth. The update rules are:

$$
\begin{aligned}
\theta_0 &\leftarrow
  \theta_0 - \alpha\, g_0 \\[4pt]
\theta_j &\leftarrow
  \theta_j
  - \alpha[g_j + \lambda\theta_j] \\
  &= \theta_j(1 - \alpha\lambda)
  - \alpha\, g_j
\end{aligned}
$$

The second and third lines are for $j = 1$ to $d$. Here $\alpha$ is the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) and $x_j^{(i)}$ is the value of feature $j$ in row $i$. The step from line 2 to line 3 is just algebra: multiply out the bracket and collect the two terms that contain $\theta_j$. Notice that $\lambda\theta_j$ is inside the bracket, so it is multiplied by $\alpha$ too.

All parameters are updated at once, from the same old values. The update of the intercept $\theta_0$ is the same as with no penalty, because $\theta_0$ is not in the penalty. Every other weight has one change: the factor $(1 - \alpha\lambda)$. Each step first multiplies the weight by a number a little below 1, then takes the usual step from the data.

For that factor to lie between 0 and 1, the product $\alpha\lambda$ must satisfy $0 < \alpha\lambda < 1$. If it is above 1, the factor is negative and the shrink part flips the sign of the weight at every step. If it is above 2, the shrink part alone makes the weight grow. So a large $\lambda$ needs a small $\alpha$.

### Two steps by hand

Set $\alpha = 0.1$, $\lambda = 1$, so the factor is 0.9. Start at the steep line: $\theta_0 = 0$, $\theta_1 = 1.5$.

**Step 1.** Every miss is 0, so $g_0 = g_1 = 0$. Plain gradient descent would not move at all. Ridge shrinks: $1.5 \times 0.9 = 1.35$. The intercept $\theta_0$ stays at 0.

**Step 2.** The line $1.35x$ predicts 1.35 and 2.16, which is under both plants by 0.15 and 0.24. Now:

$$
\begin{aligned}
g_1 &= \tfrac{1}{2}\bigl(-0.15 \times 1.0 \\
  &\qquad - 0.24 \times 1.6\bigr) \\
  &= -0.534\,/\,2 = -0.267
\end{aligned}
$$

The data part is $-\alpha g_1 = +0.0267$, about 0.027. The shrink part gives $1.35 \times 0.9 = 1.215$. So the slope after step 2 is $1.215 + 0.0267 = 1.2417$, about 1.24.

Meanwhile $\theta_0$ gets $g_0 = -0.195$, so $\theta_0$ becomes 0.0195: the intercept starts to rise, with no shrink.

```figure
shrink
A number line for the slope. Step 1 shrinks 1.5 to 1.35 with no data pull. Step 2 shrinks to 1.215, then the data part pushes it back up to 1.24.
```

The steps continue until shrinking and the pull of the data balance. That happens at slope 0.12 and intercept 1.79, the $\lambda = 1$ line from the table above.

A large weight loses more per step than a small one: a tenth of 1.5 is 0.15, while a tenth of 0.1 is only 0.01. Ridge brings large weights down the most. And multiplying by 0.9 never gives exactly zero, which is why ridge weights stop short of zero.

## Symbols

| Symbol | How to read it |
| --- | --- |
| $\theta_0$ | "theta nought", the intercept (not penalised) |
| $\theta_j$ | "theta j", the weight of feature $j$ (a slope) |
| $h_\theta(x)$, $\hat{y}$ | "h theta of x", "y hat", the prediction |
| $x^{(i)}$, $y^{(i)}$ | "x i", "y i", input and true value of row $i$ |
| $n$, $d$ | number of training rows, number of features |
| $J(\theta)$ | "J of theta", the cost (here with the penalty) |
| $\lambda$ | "lambda", regularization strength |
| $\alpha$ | "alpha", the learning rate |
| $g_j$ | "g j", derivative of the fit part for parameter $j$ |
| $\lVert \theta_{1:d} \rVert_2$ | "L2 norm of theta one to d", length of the weight vector |

## What to remember

Overfitting is a low training error beside a high test error, often with large weights. Ridge regression adds $\lambda/2$ times the sum of squared weights (the squared L2 norm) to the cost. The strength $\lambda$ is a hyperparameter (called `alpha` in scikit-learn, where for ridge `alpha` $= n\lambda$). At $\lambda = 0$ there is no penalty; a very large $\lambda$ leaves only $\theta_0$ and a flat model. The intercept $\theta_0$ is never penalised, and features should be scaled first. In gradient descent, each weight is multiplied by $(1 - \alpha\lambda)$ and then takes its usual step, so weights shrink towards zero but in general do not reach it.

## Test yourself

1. Line P passes through both of its training rows; its slope is 2. Line Q misses them by 0.3 and $-0.4$; its slope is 1. With constant factors left out, what is the ridge cost of each line for $\lambda = 1$ and for $\lambda = 0.05$? Which line is cheaper each time?

2. Weight $\theta_1 = 2$, learning rate $\alpha = 0.1$, strength $\lambda = 0.5$. The fit derivative $g_1$ is $-0.4$. What is $\theta_1$ after one ridge step?

3. Model A: training error 0.02, test error 0.90. Model B: training error 0.60, test error 0.62. Both are ridge models of the same degree on the same data. Whose $\lambda$ is too small, whose is too large, and what is the name of each condition?

4. At $\lambda = 10^{10}$ the model predicts the [mean of $y$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) for every row. What is its R-squared on the training rows?

5. Draw from memory: two training rows, a steep line through both, a flatter line. Mark what the fit part of the cost measures and what the penalty measures.

6. A ridge model is fitted with $\lambda = 0.01$ on 200 rows. Which `alpha` gives the same model in scikit-learn?

> **Answers.**
>
> 1. $\lambda = 1$: P costs $0 + 4 = 4$. Q costs $0.09 + 0.16 + 1 = 1.25$. Q is cheaper. $\lambda = 0.05$: P costs $0 + 0.05 \times 4 = 0.2$. Q costs $0.09 + 0.16 + 0.05 = 0.3$. P is cheaper.
>
> 2. The factor is $1 - 0.1 \times 0.5 = 0.95$. Shrink: $2 \times 0.95 = 1.9$. Data part: $-0.1 \times (-0.4) = 0.04$. Result: $1.9 + 0.04 = 1.94$.
>
> 3. A is overfitting: $\lambda$ is too small. B is underfitting: $\lambda$ is too large.
>
> 4. 0. It is the mean line, so its squared misses equal the total sum of squares.
>
> 5. The fit part measures the vertical distances from the training rows to the line, squared. The penalty measures the slope of the line, squared.
>
> 6. `alpha` $= n\lambda = 200 \times 0.01 = 2$.

## Figures

```html figure=fits
<svg viewBox="0 0 300 326" role="img" aria-label="Three panels with the same ten training rows, ten test rows and a dashed wave, the true pattern. Degree 1 is a straight line that misses the wave: training error 0.25, test error 0.22. Degree 4 follows the wave: training error 0.08, test error 0.05. Degree 9 passes through every training row and swings far off between them: training error 0.00, test error 0.81.">
  <style>.fits-train { fill: var(--fg); } .fits-test { fill: var(--bg); stroke: var(--muted); } .fits-true { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M10 92 H196 M10 92 V8"/>
  <path class="fig-line fits-true" d="M10 50 L11.9 48.4 L13.7 46.9 L15.6 45.4 L17.4 43.9 L19.3 42.4 L21.2 40.9 L23 39.5 L24.9 38.1 L26.7 36.8 L28.6 35.5 L30.5 34.3 L32.3 33.1 L34.2 32 L36 31 L37.9 30 L39.8 29.1 L41.6 28.4 L43.5 27.6 L45.3 27 L47.2 26.5 L49.1 26.1 L50.9 25.7 L52.8 25.5 L54.6 25.3 L56.5 25.3 L58.4 25.3 L60.2 25.5 L62.1 25.7 L63.9 26.1 L65.8 26.5 L67.7 27 L69.5 27.6 L71.4 28.4 L73.2 29.1 L75.1 30 L77 31 L78.8 32 L80.7 33.1 L82.5 34.3 L84.4 35.5 L86.3 36.8 L88.1 38.1 L90 39.5 L91.8 40.9 L93.7 42.4 L95.6 43.9 L97.4 45.4 L99.3 46.9 L101.1 48.4 L103 50 L104.9 51.6 L106.7 53.1 L108.6 54.6 L110.4 56.1 L112.3 57.6 L114.2 59.1 L116 60.5 L117.9 61.9 L119.7 63.2 L121.6 64.5 L123.5 65.7 L125.3 66.9 L127.2 68 L129 69 L130.9 70 L132.8 70.9 L134.6 71.6 L136.5 72.4 L138.3 73 L140.2 73.5 L142.1 73.9 L143.9 74.3 L145.8 74.5 L147.6 74.7 L149.5 74.7 L151.4 74.7 L153.2 74.5 L155.1 74.3 L156.9 73.9 L158.8 73.5 L160.7 73 L162.5 72.4 L164.4 71.6 L166.2 70.9 L168.1 70 L170 69 L171.8 68 L173.7 66.9 L175.5 65.7 L177.4 64.5 L179.3 63.2 L181.1 61.9 L183 60.5 L184.8 59.1 L186.7 57.6 L188.6 56.1 L190.4 54.6 L192.3 53.1 L194.1 51.6 L196 50"/>
  <path class="fig-line fig-focus" d="M10 23.1 L10.2 23.2 L10.4 23.2 L10.6 23.3 L10.7 23.3 L10.9 23.4 L11.1 23.5 L11.3 23.5 L11.5 23.6 L11.7 23.6 L11.9 23.7 L12 23.7 L12.2 23.8 L12.4 23.8 L12.6 23.9 L12.8 24 L13 24 L13.2 24.1 L13.3 24.1 L13.5 24.2 L13.7 24.2 L13.9 24.3 L14.1 24.3 L14.3 24.4 L14.5 24.5 L14.7 24.5 L14.8 24.6 L15 24.6 L15.2 24.7 L15.4 24.7 L15.6 24.8 L15.8 24.8 L16 24.9 L16.1 24.9 L16.3 25 L16.5 25.1 L16.7 25.1 L16.9 25.2 L17.1 25.2 L17.3 25.3 L17.4 25.3 L17.6 25.4 L17.8 25.4 L18 25.5 L18.2 25.6 L18.4 25.6 L18.6 25.7 L18.7 25.7 L18.9 25.8 L19.1 25.8 L19.3 25.9 L19.5 25.9 L19.7 26 L19.9 26.1 L20 26.1 L20.2 26.2 L20.4 26.2 L20.6 26.3 L20.8 26.3 L21 26.4 L21.2 26.4 L21.3 26.5 L21.5 26.5 L21.7 26.6 L21.9 26.7 L22.1 26.7 L22.3 26.8 L22.5 26.8 L22.6 26.9 L22.8 26.9 L23 27 L23.2 27 L23.4 27.1 L23.6 27.2 L23.8 27.2 L23.9 27.3 L24.1 27.3 L24.3 27.4 L24.5 27.4 L24.7 27.5 L24.9 27.5 L25.1 27.6 L25.3 27.6 L25.4 27.7 L25.6 27.8 L25.8 27.8 L26 27.9 L26.2 27.9 L26.4 28 L26.6 28 L26.7 28.1 L26.9 28.1 L27.1 28.2 L27.3 28.3 L27.5 28.3 L27.7 28.4 L27.9 28.4 L28 28.5 L28.2 28.5 L28.4 28.6 L28.6 28.6 L28.8 28.7 L29 28.8 L29.2 28.8 L29.3 28.9 L29.5 28.9 L29.7 29 L29.9 29 L30.1 29.1 L30.3 29.1 L30.5 29.2 L30.6 29.2 L30.8 29.3 L31 29.4 L31.2 29.4 L31.4 29.5 L31.6 29.5 L31.8 29.6 L31.9 29.6 L32.1 29.7 L32.3 29.7 L32.5 29.8 L32.7 29.9 L32.9 29.9 L33.1 30 L33.3 30 L33.4 30.1 L33.6 30.1 L33.8 30.2 L34 30.2 L34.2 30.3 L34.4 30.4 L34.6 30.4 L34.7 30.5 L34.9 30.5 L35.1 30.6 L35.3 30.6 L35.5 30.7 L35.7 30.7 L35.9 30.8 L36 30.8 L36.2 30.9 L36.4 31 L36.6 31 L36.8 31.1 L37 31.1 L37.2 31.2 L37.3 31.2 L37.5 31.3 L37.7 31.3 L37.9 31.4 L38.1 31.5 L38.3 31.5 L38.5 31.6 L38.6 31.6 L38.8 31.7 L39 31.7 L39.2 31.8 L39.4 31.8 L39.6 31.9 L39.8 32 L39.9 32 L40.1 32.1 L40.3 32.1 L40.5 32.2 L40.7 32.2 L40.9 32.3 L41.1 32.3 L41.2 32.4 L41.4 32.4 L41.6 32.5 L41.8 32.6 L42 32.6 L42.2 32.7 L42.4 32.7 L42.5 32.8 L42.7 32.8 L42.9 32.9 L43.1 32.9 L43.3 33 L43.5 33.1 L43.7 33.1 L43.9 33.2 L44 33.2 L44.2 33.3 L44.4 33.3 L44.6 33.4 L44.8 33.4 L45 33.5 L45.2 33.5 L45.3 33.6 L45.5 33.7 L45.7 33.7 L45.9 33.8 L46.1 33.8 L46.3 33.9 L46.5 33.9 L46.6 34 L46.8 34 L47 34.1 L47.2 34.2 L47.4 34.2 L47.6 34.3 L47.8 34.3 L47.9 34.4 L48.1 34.4 L48.3 34.5 L48.5 34.5 L48.7 34.6 L48.9 34.7 L49.1 34.7 L49.2 34.8 L49.4 34.8 L49.6 34.9 L49.8 34.9 L50 35 L50.2 35 L50.4 35.1 L50.5 35.1 L50.7 35.2 L50.9 35.3 L51.1 35.3 L51.3 35.4 L51.5 35.4 L51.7 35.5 L51.9 35.5 L52 35.6 L52.2 35.6 L52.4 35.7 L52.6 35.8 L52.8 35.8 L53 35.9 L53.2 35.9 L53.3 36 L53.5 36 L53.7 36.1 L53.9 36.1 L54.1 36.2 L54.3 36.3 L54.5 36.3 L54.6 36.4 L54.8 36.4 L55 36.5 L55.2 36.5 L55.4 36.6 L55.6 36.6 L55.8 36.7 L55.9 36.7 L56.1 36.8 L56.3 36.9 L56.5 36.9 L56.7 37 L56.9 37 L57.1 37.1 L57.2 37.1 L57.4 37.2 L57.6 37.2 L57.8 37.3 L58 37.4 L58.2 37.4 L58.4 37.5 L58.5 37.5 L58.7 37.6 L58.9 37.6 L59.1 37.7 L59.3 37.7 L59.5 37.8 L59.7 37.9 L59.8 37.9 L60 38 L60.2 38 L60.4 38.1 L60.6 38.1 L60.8 38.2 L61 38.2 L61.2 38.3 L61.3 38.3 L61.5 38.4 L61.7 38.5 L61.9 38.5 L62.1 38.6 L62.3 38.6 L62.5 38.7 L62.6 38.7 L62.8 38.8 L63 38.8 L63.2 38.9 L63.4 39 L63.6 39 L63.8 39.1 L63.9 39.1 L64.1 39.2 L64.3 39.2 L64.5 39.3 L64.7 39.3 L64.9 39.4 L65.1 39.4 L65.2 39.5 L65.4 39.6 L65.6 39.6 L65.8 39.7 L66 39.7 L66.2 39.8 L66.4 39.8 L66.5 39.9 L66.7 39.9 L66.9 40 L67.1 40.1 L67.3 40.1 L67.5 40.2 L67.7 40.2 L67.8 40.3 L68 40.3 L68.2 40.4 L68.4 40.4 L68.6 40.5 L68.8 40.6 L69 40.6 L69.1 40.7 L69.3 40.7 L69.5 40.8 L69.7 40.8 L69.9 40.9 L70.1 40.9 L70.3 41 L70.5 41 L70.6 41.1 L70.8 41.2 L71 41.2 L71.2 41.3 L71.4 41.3 L71.6 41.4 L71.8 41.4 L71.9 41.5 L72.1 41.5 L72.3 41.6 L72.5 41.7 L72.7 41.7 L72.9 41.8 L73.1 41.8 L73.2 41.9 L73.4 41.9 L73.6 42 L73.8 42 L74 42.1 L74.2 42.2 L74.4 42.2 L74.5 42.3 L74.7 42.3 L74.9 42.4 L75.1 42.4 L75.3 42.5 L75.5 42.5 L75.7 42.6 L75.8 42.6 L76 42.7 L76.2 42.8 L76.4 42.8 L76.6 42.9 L76.8 42.9 L77 43 L77.1 43 L77.3 43.1 L77.5 43.1 L77.7 43.2 L77.9 43.3 L78.1 43.3 L78.3 43.4 L78.4 43.4 L78.6 43.5 L78.8 43.5 L79 43.6 L79.2 43.6 L79.4 43.7 L79.6 43.8 L79.8 43.8 L79.9 43.9 L80.1 43.9 L80.3 44 L80.5 44 L80.7 44.1 L80.9 44.1 L81.1 44.2 L81.2 44.2 L81.4 44.3 L81.6 44.4 L81.8 44.4 L82 44.5 L82.2 44.5 L82.4 44.6 L82.5 44.6 L82.7 44.7 L82.9 44.7 L83.1 44.8 L83.3 44.9 L83.5 44.9 L83.7 45 L83.8 45 L84 45.1 L84.2 45.1 L84.4 45.2 L84.6 45.2 L84.8 45.3 L85 45.3 L85.1 45.4 L85.3 45.5 L85.5 45.5 L85.7 45.6 L85.9 45.6 L86.1 45.7 L86.3 45.7 L86.4 45.8 L86.6 45.8 L86.8 45.9 L87 46 L87.2 46 L87.4 46.1 L87.6 46.1 L87.7 46.2 L87.9 46.2 L88.1 46.3 L88.3 46.3 L88.5 46.4 L88.7 46.5 L88.9 46.5 L89 46.6 L89.2 46.6 L89.4 46.7 L89.6 46.7 L89.8 46.8 L90 46.8 L90.2 46.9 L90.4 46.9 L90.5 47 L90.7 47.1 L90.9 47.1 L91.1 47.2 L91.3 47.2 L91.5 47.3 L91.7 47.3 L91.8 47.4 L92 47.4 L92.2 47.5 L92.4 47.6 L92.6 47.6 L92.8 47.7 L93 47.7 L93.1 47.8 L93.3 47.8 L93.5 47.9 L93.7 47.9 L93.9 48 L94.1 48.1 L94.3 48.1 L94.4 48.2 L94.6 48.2 L94.8 48.3 L95 48.3 L95.2 48.4 L95.4 48.4 L95.6 48.5 L95.7 48.5 L95.9 48.6 L96.1 48.7 L96.3 48.7 L96.5 48.8 L96.7 48.8 L96.9 48.9 L97 48.9 L97.2 49 L97.4 49 L97.6 49.1 L97.8 49.2 L98 49.2 L98.2 49.3 L98.3 49.3 L98.5 49.4 L98.7 49.4 L98.9 49.5 L99.1 49.5 L99.3 49.6 L99.5 49.7 L99.7 49.7 L99.8 49.8 L100 49.8 L100.2 49.9 L100.4 49.9 L100.6 50 L100.8 50 L101 50.1 L101.1 50.1 L101.3 50.2 L101.5 50.3 L101.7 50.3 L101.9 50.4 L102.1 50.4 L102.3 50.5 L102.4 50.5 L102.6 50.6 L102.8 50.6 L103 50.7 L103.2 50.8 L103.4 50.8 L103.6 50.9 L103.7 50.9 L103.9 51 L104.1 51 L104.3 51.1 L104.5 51.1 L104.7 51.2 L104.9 51.2 L105 51.3 L105.2 51.4 L105.4 51.4 L105.6 51.5 L105.8 51.5 L106 51.6 L106.2 51.6 L106.3 51.7 L106.5 51.7 L106.7 51.8 L106.9 51.9 L107.1 51.9 L107.3 52 L107.5 52 L107.7 52.1 L107.8 52.1 L108 52.2 L108.2 52.2 L108.4 52.3 L108.6 52.4 L108.8 52.4 L109 52.5 L109.1 52.5 L109.3 52.6 L109.5 52.6 L109.7 52.7 L109.9 52.7 L110.1 52.8 L110.3 52.8 L110.4 52.9 L110.6 53 L110.8 53 L111 53.1 L111.2 53.1 L111.4 53.2 L111.6 53.2 L111.7 53.3 L111.9 53.3 L112.1 53.4 L112.3 53.5 L112.5 53.5 L112.7 53.6 L112.9 53.6 L113 53.7 L113.2 53.7 L113.4 53.8 L113.6 53.8 L113.8 53.9 L114 54 L114.2 54 L114.3 54.1 L114.5 54.1 L114.7 54.2 L114.9 54.2 L115.1 54.3 L115.3 54.3 L115.5 54.4 L115.6 54.4 L115.8 54.5 L116 54.6 L116.2 54.6 L116.4 54.7 L116.6 54.7 L116.8 54.8 L116.9 54.8 L117.1 54.9 L117.3 54.9 L117.5 55 L117.7 55.1 L117.9 55.1 L118.1 55.2 L118.3 55.2 L118.4 55.3 L118.6 55.3 L118.8 55.4 L119 55.4 L119.2 55.5 L119.4 55.6 L119.6 55.6 L119.7 55.7 L119.9 55.7 L120.1 55.8 L120.3 55.8 L120.5 55.9 L120.7 55.9 L120.9 56 L121 56 L121.2 56.1 L121.4 56.2 L121.6 56.2 L121.8 56.3 L122 56.3 L122.2 56.4 L122.3 56.4 L122.5 56.5 L122.7 56.5 L122.9 56.6 L123.1 56.7 L123.3 56.7 L123.5 56.8 L123.6 56.8 L123.8 56.9 L124 56.9 L124.2 57 L124.4 57 L124.6 57.1 L124.8 57.1 L124.9 57.2 L125.1 57.3 L125.3 57.3 L125.5 57.4 L125.7 57.4 L125.9 57.5 L126.1 57.5 L126.3 57.6 L126.4 57.6 L126.6 57.7 L126.8 57.8 L127 57.8 L127.2 57.9 L127.4 57.9 L127.6 58 L127.7 58 L127.9 58.1 L128.1 58.1 L128.3 58.2 L128.5 58.3 L128.7 58.3 L128.9 58.4 L129 58.4 L129.2 58.5 L129.4 58.5 L129.6 58.6 L129.8 58.6 L130 58.7 L130.2 58.7 L130.3 58.8 L130.5 58.9 L130.7 58.9 L130.9 59 L131.1 59 L131.3 59.1 L131.5 59.1 L131.6 59.2 L131.8 59.2 L132 59.3 L132.2 59.4 L132.4 59.4 L132.6 59.5 L132.8 59.5 L132.9 59.6 L133.1 59.6 L133.3 59.7 L133.5 59.7 L133.7 59.8 L133.9 59.9 L134.1 59.9 L134.2 60 L134.4 60 L134.6 60.1 L134.8 60.1 L135 60.2 L135.2 60.2 L135.4 60.3 L135.6 60.3 L135.7 60.4 L135.9 60.5 L136.1 60.5 L136.3 60.6 L136.5 60.6 L136.7 60.7 L136.9 60.7 L137 60.8 L137.2 60.8 L137.4 60.9 L137.6 61 L137.8 61 L138 61.1 L138.2 61.1 L138.3 61.2 L138.5 61.2 L138.7 61.3 L138.9 61.3 L139.1 61.4 L139.3 61.5 L139.5 61.5 L139.6 61.6 L139.8 61.6 L140 61.7 L140.2 61.7 L140.4 61.8 L140.6 61.8 L140.8 61.9 L140.9 61.9 L141.1 62 L141.3 62.1 L141.5 62.1 L141.7 62.2 L141.9 62.2 L142.1 62.3 L142.2 62.3 L142.4 62.4 L142.6 62.4 L142.8 62.5 L143 62.6 L143.2 62.6 L143.4 62.7 L143.5 62.7 L143.7 62.8 L143.9 62.8 L144.1 62.9 L144.3 62.9 L144.5 63 L144.7 63 L144.8 63.1 L145 63.2 L145.2 63.2 L145.4 63.3 L145.6 63.3 L145.8 63.4 L146 63.4 L146.2 63.5 L146.3 63.5 L146.5 63.6 L146.7 63.7 L146.9 63.7 L147.1 63.8 L147.3 63.8 L147.5 63.9 L147.6 63.9 L147.8 64 L148 64 L148.2 64.1 L148.4 64.2 L148.6 64.2 L148.8 64.3 L148.9 64.3 L149.1 64.4 L149.3 64.4 L149.5 64.5 L149.7 64.5 L149.9 64.6 L150.1 64.6 L150.2 64.7 L150.4 64.8 L150.6 64.8 L150.8 64.9 L151 64.9 L151.2 65 L151.4 65 L151.5 65.1 L151.7 65.1 L151.9 65.2 L152.1 65.3 L152.3 65.3 L152.5 65.4 L152.7 65.4 L152.8 65.5 L153 65.5 L153.2 65.6 L153.4 65.6 L153.6 65.7 L153.8 65.8 L154 65.8 L154.2 65.9 L154.3 65.9 L154.5 66 L154.7 66 L154.9 66.1 L155.1 66.1 L155.3 66.2 L155.5 66.2 L155.6 66.3 L155.8 66.4 L156 66.4 L156.2 66.5 L156.4 66.5 L156.6 66.6 L156.8 66.6 L156.9 66.7 L157.1 66.7 L157.3 66.8 L157.5 66.9 L157.7 66.9 L157.9 67 L158.1 67 L158.2 67.1 L158.4 67.1 L158.6 67.2 L158.8 67.2 L159 67.3 L159.2 67.3 L159.4 67.4 L159.5 67.5 L159.7 67.5 L159.9 67.6 L160.1 67.6 L160.3 67.7 L160.5 67.7 L160.7 67.8 L160.8 67.8 L161 67.9 L161.2 68 L161.4 68 L161.6 68.1 L161.8 68.1 L162 68.2 L162.1 68.2 L162.3 68.3 L162.5 68.3 L162.7 68.4 L162.9 68.5 L163.1 68.5 L163.3 68.6 L163.4 68.6 L163.6 68.7 L163.8 68.7 L164 68.8 L164.2 68.8 L164.4 68.9 L164.6 68.9 L164.8 69 L164.9 69.1 L165.1 69.1 L165.3 69.2 L165.5 69.2 L165.7 69.3 L165.9 69.3 L166.1 69.4 L166.2 69.4 L166.4 69.5 L166.6 69.6 L166.8 69.6 L167 69.7 L167.2 69.7 L167.4 69.8 L167.5 69.8 L167.7 69.9 L167.9 69.9 L168.1 70 L168.3 70.1 L168.5 70.1 L168.7 70.2 L168.8 70.2 L169 70.3 L169.2 70.3 L169.4 70.4 L169.6 70.4 L169.8 70.5 L170 70.5 L170.1 70.6 L170.3 70.7 L170.5 70.7 L170.7 70.8 L170.9 70.8 L171.1 70.9 L171.3 70.9 L171.4 71 L171.6 71 L171.8 71.1 L172 71.2 L172.2 71.2 L172.4 71.3 L172.6 71.3 L172.8 71.4 L172.9 71.4 L173.1 71.5 L173.3 71.5 L173.5 71.6 L173.7 71.7 L173.9 71.7 L174.1 71.8 L174.2 71.8 L174.4 71.9 L174.6 71.9 L174.8 72 L175 72 L175.2 72.1 L175.4 72.1 L175.5 72.2 L175.7 72.3 L175.9 72.3 L176.1 72.4 L176.3 72.4 L176.5 72.5 L176.7 72.5 L176.8 72.6 L177 72.6 L177.2 72.7 L177.4 72.8 L177.6 72.8 L177.8 72.9 L178 72.9 L178.1 73 L178.3 73 L178.5 73.1 L178.7 73.1 L178.9 73.2 L179.1 73.2 L179.3 73.3 L179.4 73.4 L179.6 73.4 L179.8 73.5 L180 73.5 L180.2 73.6 L180.4 73.6 L180.6 73.7 L180.7 73.7 L180.9 73.8 L181.1 73.9 L181.3 73.9 L181.5 74 L181.7 74 L181.9 74.1 L182.1 74.1 L182.2 74.2 L182.4 74.2 L182.6 74.3 L182.8 74.4 L183 74.4 L183.2 74.5 L183.4 74.5 L183.5 74.6 L183.7 74.6 L183.9 74.7 L184.1 74.7 L184.3 74.8 L184.5 74.8 L184.7 74.9 L184.8 75 L185 75 L185.2 75.1 L185.4 75.1 L185.6 75.2 L185.8 75.2 L186 75.3 L186.1 75.3 L186.3 75.4 L186.5 75.5 L186.7 75.5 L186.9 75.6 L187.1 75.6 L187.3 75.7 L187.4 75.7 L187.6 75.8 L187.8 75.8 L188 75.9 L188.2 76 L188.4 76 L188.6 76.1 L188.7 76.1 L188.9 76.2 L189.1 76.2 L189.3 76.3 L189.5 76.3 L189.7 76.4 L189.9 76.4 L190 76.5 L190.2 76.6 L190.4 76.6 L190.6 76.7 L190.8 76.7 L191 76.8 L191.2 76.8 L191.3 76.9 L191.5 76.9 L191.7 77 L191.9 77.1 L192.1 77.1 L192.3 77.2 L192.5 77.2 L192.7 77.3 L192.8 77.3 L193 77.4 L193.2 77.4 L193.4 77.5 L193.6 77.6 L193.8 77.6 L194 77.7 L194.1 77.7 L194.3 77.8 L194.5 77.8 L194.7 77.9 L194.9 77.9 L195.1 78 L195.3 78 L195.4 78.1 L195.6 78.2 L195.8 78.2 L196 78.3"/>
  <circle class="fits-test" cx="21.2" cy="33" r="3"/>
  <circle class="fits-test" cx="41.6" cy="22.3" r="3"/>
  <circle class="fits-test" cx="54.6" cy="19.4" r="3"/>
  <circle class="fits-test" cx="78.8" cy="28.8" r="3"/>
  <circle class="fits-test" cx="95.6" cy="47.8" r="3"/>
  <circle class="fits-test" cx="108.6" cy="50.2" r="3"/>
  <circle class="fits-test" cx="136.5" cy="68.8" r="3"/>
  <circle class="fits-test" cx="153.2" cy="83.4" r="3"/>
  <circle class="fits-test" cx="164.4" cy="64.3" r="3"/>
  <circle class="fits-test" cx="186.7" cy="58.6" r="3"/>
  <circle class="fits-train" cx="15.6" cy="32" r="3"/>
  <circle class="fits-train" cx="32.3" cy="38.1" r="3"/>
  <circle class="fits-train" cx="52.8" cy="22.8" r="3"/>
  <circle class="fits-train" cx="71.4" cy="25.8" r="3"/>
  <circle class="fits-train" cx="91.8" cy="33.7" r="3"/>
  <circle class="fits-train" cx="114.2" cy="72" r="3"/>
  <circle class="fits-train" cx="125.3" cy="67" r="3"/>
  <circle class="fits-train" cx="151.4" cy="68.5" r="3"/>
  <circle class="fits-train" cx="162.5" cy="79.9" r="3"/>
  <circle class="fits-train" cx="186.7" cy="59.4" r="3"/>
  <text class="fig-note" x="206" y="22">degree 1</text>
  <text class="fig-note" x="206" y="38">underfit</text>
  <text class="fig-note" x="206" y="60">train 0.25</text>
  <text class="fig-text" x="206" y="76">test 0.22</text>
  <text class="fig-note" x="10" y="105">x</text>
  <path class="fig-line" d="M10 198 H196 M10 198 V114"/>
  <path class="fig-line fits-true" d="M10 156 L11.9 154.4 L13.7 152.9 L15.6 151.4 L17.4 149.9 L19.3 148.4 L21.2 146.9 L23 145.5 L24.9 144.1 L26.7 142.8 L28.6 141.5 L30.5 140.3 L32.3 139.1 L34.2 138 L36 137 L37.9 136 L39.8 135.1 L41.6 134.4 L43.5 133.6 L45.3 133 L47.2 132.5 L49.1 132.1 L50.9 131.7 L52.8 131.5 L54.6 131.3 L56.5 131.3 L58.4 131.3 L60.2 131.5 L62.1 131.7 L63.9 132.1 L65.8 132.5 L67.7 133 L69.5 133.6 L71.4 134.4 L73.2 135.1 L75.1 136 L77 137 L78.8 138 L80.7 139.1 L82.5 140.3 L84.4 141.5 L86.3 142.8 L88.1 144.1 L90 145.5 L91.8 146.9 L93.7 148.4 L95.6 149.9 L97.4 151.4 L99.3 152.9 L101.1 154.4 L103 156 L104.9 157.6 L106.7 159.1 L108.6 160.6 L110.4 162.1 L112.3 163.6 L114.2 165.1 L116 166.5 L117.9 167.9 L119.7 169.2 L121.6 170.5 L123.5 171.7 L125.3 172.9 L127.2 174 L129 175 L130.9 176 L132.8 176.9 L134.6 177.6 L136.5 178.4 L138.3 179 L140.2 179.5 L142.1 179.9 L143.9 180.3 L145.8 180.5 L147.6 180.7 L149.5 180.7 L151.4 180.7 L153.2 180.5 L155.1 180.3 L156.9 179.9 L158.8 179.5 L160.7 179 L162.5 178.4 L164.4 177.6 L166.2 176.9 L168.1 176 L170 175 L171.8 174 L173.7 172.9 L175.5 171.7 L177.4 170.5 L179.3 169.2 L181.1 167.9 L183 166.5 L184.8 165.1 L186.7 163.6 L188.6 162.1 L190.4 160.6 L192.3 159.1 L194.1 157.6 L196 156"/>
  <path class="fig-line fig-focus" d="M10 146.4 L10.2 146.3 L10.4 146.2 L10.6 146 L10.7 145.9 L10.9 145.7 L11.1 145.6 L11.3 145.4 L11.5 145.3 L11.7 145.2 L11.9 145 L12 144.9 L12.2 144.8 L12.4 144.6 L12.6 144.5 L12.8 144.4 L13 144.2 L13.2 144.1 L13.3 144 L13.5 143.8 L13.7 143.7 L13.9 143.6 L14.1 143.4 L14.3 143.3 L14.5 143.2 L14.7 143.1 L14.8 142.9 L15 142.8 L15.2 142.7 L15.4 142.6 L15.6 142.4 L15.8 142.3 L16 142.2 L16.1 142.1 L16.3 141.9 L16.5 141.8 L16.7 141.7 L16.9 141.6 L17.1 141.5 L17.3 141.3 L17.4 141.2 L17.6 141.1 L17.8 141 L18 140.9 L18.2 140.8 L18.4 140.6 L18.6 140.5 L18.7 140.4 L18.9 140.3 L19.1 140.2 L19.3 140.1 L19.5 140 L19.7 139.9 L19.9 139.8 L20 139.7 L20.2 139.5 L20.4 139.4 L20.6 139.3 L20.8 139.2 L21 139.1 L21.2 139 L21.3 138.9 L21.5 138.8 L21.7 138.7 L21.9 138.6 L22.1 138.5 L22.3 138.4 L22.5 138.3 L22.6 138.2 L22.8 138.1 L23 138 L23.2 137.9 L23.4 137.8 L23.6 137.7 L23.8 137.6 L23.9 137.5 L24.1 137.4 L24.3 137.4 L24.5 137.3 L24.7 137.2 L24.9 137.1 L25.1 137 L25.3 136.9 L25.4 136.8 L25.6 136.7 L25.8 136.6 L26 136.6 L26.2 136.5 L26.4 136.4 L26.6 136.3 L26.7 136.2 L26.9 136.1 L27.1 136.1 L27.3 136 L27.5 135.9 L27.7 135.8 L27.9 135.7 L28 135.7 L28.2 135.6 L28.4 135.5 L28.6 135.4 L28.8 135.4 L29 135.3 L29.2 135.2 L29.3 135.1 L29.5 135.1 L29.7 135 L29.9 134.9 L30.1 134.8 L30.3 134.8 L30.5 134.7 L30.6 134.6 L30.8 134.6 L31 134.5 L31.2 134.4 L31.4 134.4 L31.6 134.3 L31.8 134.2 L31.9 134.2 L32.1 134.1 L32.3 134.1 L32.5 134 L32.7 133.9 L32.9 133.9 L33.1 133.8 L33.3 133.8 L33.4 133.7 L33.6 133.6 L33.8 133.6 L34 133.5 L34.2 133.5 L34.4 133.4 L34.6 133.4 L34.7 133.3 L34.9 133.3 L35.1 133.2 L35.3 133.2 L35.5 133.1 L35.7 133.1 L35.9 133 L36 133 L36.2 132.9 L36.4 132.9 L36.6 132.8 L36.8 132.8 L37 132.7 L37.2 132.7 L37.3 132.6 L37.5 132.6 L37.7 132.6 L37.9 132.5 L38.1 132.5 L38.3 132.4 L38.5 132.4 L38.6 132.4 L38.8 132.3 L39 132.3 L39.2 132.3 L39.4 132.2 L39.6 132.2 L39.8 132.2 L39.9 132.1 L40.1 132.1 L40.3 132.1 L40.5 132 L40.7 132 L40.9 132 L41.1 131.9 L41.2 131.9 L41.4 131.9 L41.6 131.9 L41.8 131.8 L42 131.8 L42.2 131.8 L42.4 131.8 L42.5 131.7 L42.7 131.7 L42.9 131.7 L43.1 131.7 L43.3 131.6 L43.5 131.6 L43.7 131.6 L43.9 131.6 L44 131.6 L44.2 131.6 L44.4 131.5 L44.6 131.5 L44.8 131.5 L45 131.5 L45.2 131.5 L45.3 131.5 L45.5 131.5 L45.7 131.4 L45.9 131.4 L46.1 131.4 L46.3 131.4 L46.5 131.4 L46.6 131.4 L46.8 131.4 L47 131.4 L47.2 131.4 L47.4 131.4 L47.6 131.4 L47.8 131.4 L47.9 131.4 L48.1 131.4 L48.3 131.4 L48.5 131.4 L48.7 131.4 L48.9 131.4 L49.1 131.4 L49.2 131.4 L49.4 131.4 L49.6 131.4 L49.8 131.4 L50 131.4 L50.2 131.4 L50.4 131.4 L50.5 131.4 L50.7 131.4 L50.9 131.4 L51.1 131.4 L51.3 131.4 L51.5 131.4 L51.7 131.5 L51.9 131.5 L52 131.5 L52.2 131.5 L52.4 131.5 L52.6 131.5 L52.8 131.5 L53 131.6 L53.2 131.6 L53.3 131.6 L53.5 131.6 L53.7 131.6 L53.9 131.6 L54.1 131.7 L54.3 131.7 L54.5 131.7 L54.6 131.7 L54.8 131.7 L55 131.8 L55.2 131.8 L55.4 131.8 L55.6 131.8 L55.8 131.9 L55.9 131.9 L56.1 131.9 L56.3 131.9 L56.5 132 L56.7 132 L56.9 132 L57.1 132.1 L57.2 132.1 L57.4 132.1 L57.6 132.2 L57.8 132.2 L58 132.2 L58.2 132.3 L58.4 132.3 L58.5 132.3 L58.7 132.4 L58.9 132.4 L59.1 132.4 L59.3 132.5 L59.5 132.5 L59.7 132.6 L59.8 132.6 L60 132.6 L60.2 132.7 L60.4 132.7 L60.6 132.8 L60.8 132.8 L61 132.8 L61.2 132.9 L61.3 132.9 L61.5 133 L61.7 133 L61.9 133.1 L62.1 133.1 L62.3 133.2 L62.5 133.2 L62.6 133.3 L62.8 133.3 L63 133.4 L63.2 133.4 L63.4 133.5 L63.6 133.5 L63.8 133.6 L63.9 133.6 L64.1 133.7 L64.3 133.7 L64.5 133.8 L64.7 133.8 L64.9 133.9 L65.1 134 L65.2 134 L65.4 134.1 L65.6 134.1 L65.8 134.2 L66 134.3 L66.2 134.3 L66.4 134.4 L66.5 134.4 L66.7 134.5 L66.9 134.6 L67.1 134.6 L67.3 134.7 L67.5 134.8 L67.7 134.8 L67.8 134.9 L68 135 L68.2 135 L68.4 135.1 L68.6 135.2 L68.8 135.2 L69 135.3 L69.1 135.4 L69.3 135.4 L69.5 135.5 L69.7 135.6 L69.9 135.7 L70.1 135.7 L70.3 135.8 L70.5 135.9 L70.6 135.9 L70.8 136 L71 136.1 L71.2 136.2 L71.4 136.3 L71.6 136.3 L71.8 136.4 L71.9 136.5 L72.1 136.6 L72.3 136.6 L72.5 136.7 L72.7 136.8 L72.9 136.9 L73.1 137 L73.2 137 L73.4 137.1 L73.6 137.2 L73.8 137.3 L74 137.4 L74.2 137.5 L74.4 137.6 L74.5 137.6 L74.7 137.7 L74.9 137.8 L75.1 137.9 L75.3 138 L75.5 138.1 L75.7 138.2 L75.8 138.3 L76 138.3 L76.2 138.4 L76.4 138.5 L76.6 138.6 L76.8 138.7 L77 138.8 L77.1 138.9 L77.3 139 L77.5 139.1 L77.7 139.2 L77.9 139.3 L78.1 139.4 L78.3 139.5 L78.4 139.6 L78.6 139.6 L78.8 139.7 L79 139.8 L79.2 139.9 L79.4 140 L79.6 140.1 L79.8 140.2 L79.9 140.3 L80.1 140.4 L80.3 140.5 L80.5 140.6 L80.7 140.7 L80.9 140.8 L81.1 140.9 L81.2 141 L81.4 141.2 L81.6 141.3 L81.8 141.4 L82 141.5 L82.2 141.6 L82.4 141.7 L82.5 141.8 L82.7 141.9 L82.9 142 L83.1 142.1 L83.3 142.2 L83.5 142.3 L83.7 142.4 L83.8 142.5 L84 142.6 L84.2 142.8 L84.4 142.9 L84.6 143 L84.8 143.1 L85 143.2 L85.1 143.3 L85.3 143.4 L85.5 143.5 L85.7 143.6 L85.9 143.8 L86.1 143.9 L86.3 144 L86.4 144.1 L86.6 144.2 L86.8 144.3 L87 144.4 L87.2 144.6 L87.4 144.7 L87.6 144.8 L87.7 144.9 L87.9 145 L88.1 145.1 L88.3 145.3 L88.5 145.4 L88.7 145.5 L88.9 145.6 L89 145.7 L89.2 145.9 L89.4 146 L89.6 146.1 L89.8 146.2 L90 146.3 L90.2 146.5 L90.4 146.6 L90.5 146.7 L90.7 146.8 L90.9 147 L91.1 147.1 L91.3 147.2 L91.5 147.3 L91.7 147.4 L91.8 147.6 L92 147.7 L92.2 147.8 L92.4 147.9 L92.6 148.1 L92.8 148.2 L93 148.3 L93.1 148.4 L93.3 148.6 L93.5 148.7 L93.7 148.8 L93.9 149 L94.1 149.1 L94.3 149.2 L94.4 149.3 L94.6 149.5 L94.8 149.6 L95 149.7 L95.2 149.9 L95.4 150 L95.6 150.1 L95.7 150.2 L95.9 150.4 L96.1 150.5 L96.3 150.6 L96.5 150.8 L96.7 150.9 L96.9 151 L97 151.2 L97.2 151.3 L97.4 151.4 L97.6 151.6 L97.8 151.7 L98 151.8 L98.2 152 L98.3 152.1 L98.5 152.2 L98.7 152.4 L98.9 152.5 L99.1 152.6 L99.3 152.8 L99.5 152.9 L99.7 153 L99.8 153.2 L100 153.3 L100.2 153.4 L100.4 153.6 L100.6 153.7 L100.8 153.8 L101 154 L101.1 154.1 L101.3 154.2 L101.5 154.4 L101.7 154.5 L101.9 154.6 L102.1 154.8 L102.3 154.9 L102.4 155.1 L102.6 155.2 L102.8 155.3 L103 155.5 L103.2 155.6 L103.4 155.7 L103.6 155.9 L103.7 156 L103.9 156.2 L104.1 156.3 L104.3 156.4 L104.5 156.6 L104.7 156.7 L104.9 156.8 L105 157 L105.2 157.1 L105.4 157.3 L105.6 157.4 L105.8 157.5 L106 157.7 L106.2 157.8 L106.3 158 L106.5 158.1 L106.7 158.2 L106.9 158.4 L107.1 158.5 L107.3 158.6 L107.5 158.8 L107.7 158.9 L107.8 159.1 L108 159.2 L108.2 159.3 L108.4 159.5 L108.6 159.6 L108.8 159.8 L109 159.9 L109.1 160 L109.3 160.2 L109.5 160.3 L109.7 160.5 L109.9 160.6 L110.1 160.7 L110.3 160.9 L110.4 161 L110.6 161.1 L110.8 161.3 L111 161.4 L111.2 161.6 L111.4 161.7 L111.6 161.8 L111.7 162 L111.9 162.1 L112.1 162.3 L112.3 162.4 L112.5 162.5 L112.7 162.7 L112.9 162.8 L113 163 L113.2 163.1 L113.4 163.2 L113.6 163.4 L113.8 163.5 L114 163.6 L114.2 163.8 L114.3 163.9 L114.5 164.1 L114.7 164.2 L114.9 164.3 L115.1 164.5 L115.3 164.6 L115.5 164.7 L115.6 164.9 L115.8 165 L116 165.2 L116.2 165.3 L116.4 165.4 L116.6 165.6 L116.8 165.7 L116.9 165.8 L117.1 166 L117.3 166.1 L117.5 166.3 L117.7 166.4 L117.9 166.5 L118.1 166.7 L118.3 166.8 L118.4 166.9 L118.6 167.1 L118.8 167.2 L119 167.3 L119.2 167.5 L119.4 167.6 L119.6 167.7 L119.7 167.9 L119.9 168 L120.1 168.1 L120.3 168.3 L120.5 168.4 L120.7 168.5 L120.9 168.7 L121 168.8 L121.2 168.9 L121.4 169.1 L121.6 169.2 L121.8 169.3 L122 169.5 L122.2 169.6 L122.3 169.7 L122.5 169.8 L122.7 170 L122.9 170.1 L123.1 170.2 L123.3 170.4 L123.5 170.5 L123.6 170.6 L123.8 170.7 L124 170.9 L124.2 171 L124.4 171.1 L124.6 171.3 L124.8 171.4 L124.9 171.5 L125.1 171.6 L125.3 171.8 L125.5 171.9 L125.7 172 L125.9 172.1 L126.1 172.3 L126.3 172.4 L126.4 172.5 L126.6 172.6 L126.8 172.8 L127 172.9 L127.2 173 L127.4 173.1 L127.6 173.2 L127.7 173.4 L127.9 173.5 L128.1 173.6 L128.3 173.7 L128.5 173.8 L128.7 174 L128.9 174.1 L129 174.2 L129.2 174.3 L129.4 174.4 L129.6 174.5 L129.8 174.7 L130 174.8 L130.2 174.9 L130.3 175 L130.5 175.1 L130.7 175.2 L130.9 175.4 L131.1 175.5 L131.3 175.6 L131.5 175.7 L131.6 175.8 L131.8 175.9 L132 176 L132.2 176.1 L132.4 176.2 L132.6 176.4 L132.8 176.5 L132.9 176.6 L133.1 176.7 L133.3 176.8 L133.5 176.9 L133.7 177 L133.9 177.1 L134.1 177.2 L134.2 177.3 L134.4 177.4 L134.6 177.5 L134.8 177.6 L135 177.7 L135.2 177.8 L135.4 177.9 L135.6 178 L135.7 178.1 L135.9 178.2 L136.1 178.3 L136.3 178.4 L136.5 178.5 L136.7 178.6 L136.9 178.7 L137 178.8 L137.2 178.9 L137.4 179 L137.6 179.1 L137.8 179.2 L138 179.3 L138.2 179.4 L138.3 179.5 L138.5 179.5 L138.7 179.6 L138.9 179.7 L139.1 179.8 L139.3 179.9 L139.5 180 L139.6 180.1 L139.8 180.2 L140 180.2 L140.2 180.3 L140.4 180.4 L140.6 180.5 L140.8 180.6 L140.9 180.7 L141.1 180.7 L141.3 180.8 L141.5 180.9 L141.7 181 L141.9 181.1 L142.1 181.1 L142.2 181.2 L142.4 181.3 L142.6 181.4 L142.8 181.4 L143 181.5 L143.2 181.6 L143.4 181.6 L143.5 181.7 L143.7 181.8 L143.9 181.9 L144.1 181.9 L144.3 182 L144.5 182.1 L144.7 182.1 L144.8 182.2 L145 182.2 L145.2 182.3 L145.4 182.4 L145.6 182.4 L145.8 182.5 L146 182.6 L146.2 182.6 L146.3 182.7 L146.5 182.7 L146.7 182.8 L146.9 182.8 L147.1 182.9 L147.3 182.9 L147.5 183 L147.6 183.1 L147.8 183.1 L148 183.2 L148.2 183.2 L148.4 183.2 L148.6 183.3 L148.8 183.3 L148.9 183.4 L149.1 183.4 L149.3 183.5 L149.5 183.5 L149.7 183.6 L149.9 183.6 L150.1 183.6 L150.2 183.7 L150.4 183.7 L150.6 183.7 L150.8 183.8 L151 183.8 L151.2 183.8 L151.4 183.9 L151.5 183.9 L151.7 183.9 L151.9 184 L152.1 184 L152.3 184 L152.5 184.1 L152.7 184.1 L152.8 184.1 L153 184.1 L153.2 184.1 L153.4 184.2 L153.6 184.2 L153.8 184.2 L154 184.2 L154.2 184.2 L154.3 184.2 L154.5 184.3 L154.7 184.3 L154.9 184.3 L155.1 184.3 L155.3 184.3 L155.5 184.3 L155.6 184.3 L155.8 184.3 L156 184.3 L156.2 184.3 L156.4 184.3 L156.6 184.3 L156.8 184.3 L156.9 184.3 L157.1 184.3 L157.3 184.3 L157.5 184.3 L157.7 184.3 L157.9 184.3 L158.1 184.3 L158.2 184.3 L158.4 184.3 L158.6 184.3 L158.8 184.3 L159 184.2 L159.2 184.2 L159.4 184.2 L159.5 184.2 L159.7 184.2 L159.9 184.1 L160.1 184.1 L160.3 184.1 L160.5 184.1 L160.7 184 L160.8 184 L161 184 L161.2 184 L161.4 183.9 L161.6 183.9 L161.8 183.9 L162 183.8 L162.1 183.8 L162.3 183.7 L162.5 183.7 L162.7 183.7 L162.9 183.6 L163.1 183.6 L163.3 183.5 L163.4 183.5 L163.6 183.4 L163.8 183.4 L164 183.3 L164.2 183.3 L164.4 183.2 L164.6 183.2 L164.8 183.1 L164.9 183 L165.1 183 L165.3 182.9 L165.5 182.9 L165.7 182.8 L165.9 182.7 L166.1 182.7 L166.2 182.6 L166.4 182.5 L166.6 182.5 L166.8 182.4 L167 182.3 L167.2 182.2 L167.4 182.1 L167.5 182.1 L167.7 182 L167.9 181.9 L168.1 181.8 L168.3 181.7 L168.5 181.6 L168.7 181.6 L168.8 181.5 L169 181.4 L169.2 181.3 L169.4 181.2 L169.6 181.1 L169.8 181 L170 180.9 L170.1 180.8 L170.3 180.7 L170.5 180.6 L170.7 180.5 L170.9 180.4 L171.1 180.2 L171.3 180.1 L171.4 180 L171.6 179.9 L171.8 179.8 L172 179.7 L172.2 179.5 L172.4 179.4 L172.6 179.3 L172.8 179.2 L172.9 179 L173.1 178.9 L173.3 178.8 L173.5 178.7 L173.7 178.5 L173.9 178.4 L174.1 178.2 L174.2 178.1 L174.4 178 L174.6 177.8 L174.8 177.7 L175 177.5 L175.2 177.4 L175.4 177.2 L175.5 177.1 L175.7 176.9 L175.9 176.8 L176.1 176.6 L176.3 176.4 L176.5 176.3 L176.7 176.1 L176.8 176 L177 175.8 L177.2 175.6 L177.4 175.4 L177.6 175.3 L177.8 175.1 L178 174.9 L178.1 174.7 L178.3 174.6 L178.5 174.4 L178.7 174.2 L178.9 174 L179.1 173.8 L179.3 173.6 L179.4 173.4 L179.6 173.2 L179.8 173 L180 172.8 L180.2 172.6 L180.4 172.4 L180.6 172.2 L180.7 172 L180.9 171.8 L181.1 171.6 L181.3 171.4 L181.5 171.2 L181.7 171 L181.9 170.7 L182.1 170.5 L182.2 170.3 L182.4 170.1 L182.6 169.8 L182.8 169.6 L183 169.4 L183.2 169.1 L183.4 168.9 L183.5 168.7 L183.7 168.4 L183.9 168.2 L184.1 167.9 L184.3 167.7 L184.5 167.4 L184.7 167.2 L184.8 166.9 L185 166.7 L185.2 166.4 L185.4 166.2 L185.6 165.9 L185.8 165.6 L186 165.4 L186.1 165.1 L186.3 164.8 L186.5 164.6 L186.7 164.3 L186.9 164 L187.1 163.7 L187.3 163.4 L187.4 163.2 L187.6 162.9 L187.8 162.6 L188 162.3 L188.2 162 L188.4 161.7 L188.6 161.4 L188.7 161.1 L188.9 160.8 L189.1 160.5 L189.3 160.2 L189.5 159.9 L189.7 159.6 L189.9 159.3 L190 158.9 L190.2 158.6 L190.4 158.3 L190.6 158 L190.8 157.6 L191 157.3 L191.2 157 L191.3 156.6 L191.5 156.3 L191.7 156 L191.9 155.6 L192.1 155.3 L192.3 154.9 L192.5 154.6 L192.7 154.2 L192.8 153.9 L193 153.5 L193.2 153.2 L193.4 152.8 L193.6 152.4 L193.8 152.1 L194 151.7 L194.1 151.3 L194.3 151 L194.5 150.6 L194.7 150.2 L194.9 149.8 L195.1 149.4 L195.3 149 L195.4 148.7 L195.6 148.3 L195.8 147.9 L196 147.5"/>
  <circle class="fits-test" cx="21.2" cy="139" r="3"/>
  <circle class="fits-test" cx="41.6" cy="128.3" r="3"/>
  <circle class="fits-test" cx="54.6" cy="125.4" r="3"/>
  <circle class="fits-test" cx="78.8" cy="134.8" r="3"/>
  <circle class="fits-test" cx="95.6" cy="153.8" r="3"/>
  <circle class="fits-test" cx="108.6" cy="156.2" r="3"/>
  <circle class="fits-test" cx="136.5" cy="174.8" r="3"/>
  <circle class="fits-test" cx="153.2" cy="189.4" r="3"/>
  <circle class="fits-test" cx="164.4" cy="170.3" r="3"/>
  <circle class="fits-test" cx="186.7" cy="164.6" r="3"/>
  <circle class="fits-train" cx="15.6" cy="138" r="3"/>
  <circle class="fits-train" cx="32.3" cy="144.1" r="3"/>
  <circle class="fits-train" cx="52.8" cy="128.8" r="3"/>
  <circle class="fits-train" cx="71.4" cy="131.8" r="3"/>
  <circle class="fits-train" cx="91.8" cy="139.7" r="3"/>
  <circle class="fits-train" cx="114.2" cy="178" r="3"/>
  <circle class="fits-train" cx="125.3" cy="173" r="3"/>
  <circle class="fits-train" cx="151.4" cy="174.5" r="3"/>
  <circle class="fits-train" cx="162.5" cy="185.9" r="3"/>
  <circle class="fits-train" cx="186.7" cy="165.4" r="3"/>
  <text class="fig-note" x="206" y="128">degree 4</text>
  <text class="fig-note" x="206" y="144">good fit</text>
  <text class="fig-note" x="206" y="166">train 0.08</text>
  <text class="fig-text" x="206" y="182">test 0.05</text>
  <text class="fig-note" x="10" y="211">x</text>
  <path class="fig-line" d="M10 304 H196 M10 304 V220"/>
  <path class="fig-line fits-true" d="M10 262 L11.9 260.4 L13.7 258.9 L15.6 257.4 L17.4 255.9 L19.3 254.4 L21.2 252.9 L23 251.5 L24.9 250.1 L26.7 248.8 L28.6 247.5 L30.5 246.3 L32.3 245.1 L34.2 244 L36 243 L37.9 242 L39.8 241.1 L41.6 240.4 L43.5 239.6 L45.3 239 L47.2 238.5 L49.1 238.1 L50.9 237.7 L52.8 237.5 L54.6 237.3 L56.5 237.3 L58.4 237.3 L60.2 237.5 L62.1 237.7 L63.9 238.1 L65.8 238.5 L67.7 239 L69.5 239.6 L71.4 240.4 L73.2 241.1 L75.1 242 L77 243 L78.8 244 L80.7 245.1 L82.5 246.3 L84.4 247.5 L86.3 248.8 L88.1 250.1 L90 251.5 L91.8 252.9 L93.7 254.4 L95.6 255.9 L97.4 257.4 L99.3 258.9 L101.1 260.4 L103 262 L104.9 263.6 L106.7 265.1 L108.6 266.6 L110.4 268.1 L112.3 269.6 L114.2 271.1 L116 272.5 L117.9 273.9 L119.7 275.2 L121.6 276.5 L123.5 277.7 L125.3 278.9 L127.2 280 L129 281 L130.9 282 L132.8 282.9 L134.6 283.6 L136.5 284.4 L138.3 285 L140.2 285.5 L142.1 285.9 L143.9 286.3 L145.8 286.5 L147.6 286.7 L149.5 286.7 L151.4 286.7 L153.2 286.5 L155.1 286.3 L156.9 285.9 L158.8 285.5 L160.7 285 L162.5 284.4 L164.4 283.6 L166.2 282.9 L168.1 282 L170 281 L171.8 280 L173.7 278.9 L175.5 277.7 L177.4 276.5 L179.3 275.2 L181.1 273.9 L183 272.5 L184.8 271.1 L186.7 269.6 L188.6 268.1 L190.4 266.6 L192.3 265.1 L194.1 263.6 L196 262"/>
  <path class="fig-line fig-focus" d="M15 227.6 L15.2 233.3 L15.4 238.8 L15.6 244 L15.8 248.9 L16 253.6 L16.1 258 L16.3 262.2 L16.5 266.2 L16.7 269.9 L16.9 273.4 L17.1 276.7 L17.3 279.8 L17.4 282.7 L17.6 285.4 L17.8 288 L18 290.3 L18.2 292.5 L18.4 294.5 L18.6 296.4 L18.7 298.1 L18.9 299.6 L19.1 301 M23.9 301.5 L24.1 300.7 L24.3 299.7 L24.5 298.8 L24.7 297.8 L24.9 296.8 L25.1 295.7 L25.3 294.7 L25.4 293.6 L25.6 292.4 L25.8 291.3 L26 290.1 L26.2 289 L26.4 287.8 L26.6 286.6 L26.7 285.4 L26.9 284.1 L27.1 282.9 L27.3 281.7 L27.5 280.4 L27.7 279.2 L27.9 277.9 L28 276.7 L28.2 275.4 L28.4 274.2 L28.6 273 L28.8 271.7 L29 270.5 L29.2 269.3 L29.3 268 L29.5 266.8 L29.7 265.6 L29.9 264.4 L30.1 263.2 L30.3 262.1 L30.5 260.9 L30.6 259.8 L30.8 258.6 L31 257.5 L31.2 256.4 L31.4 255.3 L31.6 254.3 L31.8 253.2 L31.9 252.2 L32.1 251.1 L32.3 250.1 L32.5 249.2 L32.7 248.2 L32.9 247.2 L33.1 246.3 L33.3 245.4 L33.4 244.5 L33.6 243.6 L33.8 242.8 L34 241.9 L34.2 241.1 L34.4 240.3 L34.6 239.6 L34.7 238.8 L34.9 238.1 L35.1 237.4 L35.3 236.7 L35.5 236 L35.7 235.4 L35.9 234.7 L36 234.1 L36.2 233.5 L36.4 233 L36.6 232.4 L36.8 231.9 L37 231.4 L37.2 230.9 L37.3 230.4 L37.5 230 L37.7 229.6 L37.9 229.2 L38.1 228.8 L38.3 228.4 L38.5 228.1 L38.6 227.7 L38.8 227.4 L39 227.1 L39.2 226.8 L39.4 226.6 L39.6 226.3 L39.8 226.1 L39.9 225.9 L40.1 225.7 L40.3 225.5 L40.5 225.4 L40.7 225.2 L40.9 225.1 L41.1 225 L41.2 224.9 L41.4 224.8 L41.6 224.7 L41.8 224.7 L42 224.6 L42.2 224.6 L42.4 224.6 L42.5 224.6 L42.7 224.6 L42.9 224.6 L43.1 224.6 L43.3 224.7 L43.5 224.7 L43.7 224.8 L43.9 224.9 L44 225 L44.2 225.1 L44.4 225.2 L44.6 225.3 L44.8 225.4 L45 225.5 L45.2 225.7 L45.3 225.8 L45.5 226 L45.7 226.1 L45.9 226.3 L46.1 226.5 L46.3 226.7 L46.5 226.8 L46.6 227 L46.8 227.2 L47 227.4 L47.2 227.6 L47.4 227.9 L47.6 228.1 L47.8 228.3 L47.9 228.5 L48.1 228.8 L48.3 229 L48.5 229.2 L48.7 229.5 L48.9 229.7 L49.1 229.9 L49.2 230.2 L49.4 230.4 L49.6 230.7 L49.8 230.9 L50 231.2 L50.2 231.4 L50.4 231.7 L50.5 231.9 L50.7 232.2 L50.9 232.4 L51.1 232.7 L51.3 232.9 L51.5 233.1 L51.7 233.4 L51.9 233.6 L52 233.9 L52.2 234.1 L52.4 234.4 L52.6 234.6 L52.8 234.8 L53 235.1 L53.2 235.3 L53.3 235.5 L53.5 235.7 L53.7 236 L53.9 236.2 L54.1 236.4 L54.3 236.6 L54.5 236.8 L54.6 237 L54.8 237.2 L55 237.4 L55.2 237.6 L55.4 237.8 L55.6 238 L55.8 238.2 L55.9 238.3 L56.1 238.5 L56.3 238.7 L56.5 238.8 L56.7 239 L56.9 239.1 L57.1 239.3 L57.2 239.4 L57.4 239.6 L57.6 239.7 L57.8 239.8 L58 240 L58.2 240.1 L58.4 240.2 L58.5 240.3 L58.7 240.4 L58.9 240.5 L59.1 240.6 L59.3 240.7 L59.5 240.8 L59.7 240.8 L59.8 240.9 L60 241 L60.2 241 L60.4 241.1 L60.6 241.2 L60.8 241.2 L61 241.2 L61.2 241.3 L61.3 241.3 L61.5 241.3 L61.7 241.4 L61.9 241.4 L62.1 241.4 L62.3 241.4 L62.5 241.4 L62.6 241.4 L62.8 241.4 L63 241.4 L63.2 241.4 L63.4 241.4 L63.6 241.3 L63.8 241.3 L63.9 241.3 L64.1 241.3 L64.3 241.2 L64.5 241.2 L64.7 241.1 L64.9 241.1 L65.1 241 L65.2 241 L65.4 240.9 L65.6 240.8 L65.8 240.8 L66 240.7 L66.2 240.6 L66.4 240.6 L66.5 240.5 L66.7 240.4 L66.9 240.3 L67.1 240.2 L67.3 240.1 L67.5 240 L67.7 240 L67.8 239.9 L68 239.8 L68.2 239.7 L68.4 239.6 L68.6 239.5 L68.8 239.3 L69 239.2 L69.1 239.1 L69.3 239 L69.5 238.9 L69.7 238.8 L69.9 238.7 L70.1 238.6 L70.3 238.5 L70.5 238.4 L70.6 238.2 L70.8 238.1 L71 238 L71.2 237.9 L71.4 237.8 L71.6 237.7 L71.8 237.6 L71.9 237.4 L72.1 237.3 L72.3 237.2 L72.5 237.1 L72.7 237 L72.9 236.9 L73.1 236.8 L73.2 236.7 L73.4 236.6 L73.6 236.5 L73.8 236.4 L74 236.3 L74.2 236.2 L74.4 236.1 L74.5 236 L74.7 235.9 L74.9 235.8 L75.1 235.7 L75.3 235.6 L75.5 235.6 L75.7 235.5 L75.8 235.4 L76 235.3 L76.2 235.3 L76.4 235.2 L76.6 235.1 L76.8 235.1 L77 235 L77.1 235 L77.3 234.9 L77.5 234.9 L77.7 234.8 L77.9 234.8 L78.1 234.7 L78.3 234.7 L78.4 234.7 L78.6 234.7 L78.8 234.6 L79 234.6 L79.2 234.6 L79.4 234.6 L79.6 234.6 L79.8 234.6 L79.9 234.6 L80.1 234.6 L80.3 234.6 L80.5 234.7 L80.7 234.7 L80.9 234.7 L81.1 234.8 L81.2 234.8 L81.4 234.8 L81.6 234.9 L81.8 234.9 L82 235 L82.2 235.1 L82.4 235.1 L82.5 235.2 L82.7 235.3 L82.9 235.4 L83.1 235.5 L83.3 235.6 L83.5 235.7 L83.7 235.8 L83.8 235.9 L84 236 L84.2 236.2 L84.4 236.3 L84.6 236.4 L84.8 236.6 L85 236.7 L85.1 236.9 L85.3 237 L85.5 237.2 L85.7 237.3 L85.9 237.5 L86.1 237.7 L86.3 237.9 L86.4 238.1 L86.6 238.3 L86.8 238.5 L87 238.7 L87.2 238.9 L87.4 239.1 L87.6 239.3 L87.7 239.5 L87.9 239.8 L88.1 240 L88.3 240.2 L88.5 240.5 L88.7 240.7 L88.9 241 L89 241.2 L89.2 241.5 L89.4 241.8 L89.6 242.1 L89.8 242.3 L90 242.6 L90.2 242.9 L90.4 243.2 L90.5 243.5 L90.7 243.8 L90.9 244.1 L91.1 244.4 L91.3 244.7 L91.5 245 L91.7 245.4 L91.8 245.7 L92 246 L92.2 246.4 L92.4 246.7 L92.6 247 L92.8 247.4 L93 247.7 L93.1 248.1 L93.3 248.4 L93.5 248.8 L93.7 249.2 L93.9 249.5 L94.1 249.9 L94.3 250.3 L94.4 250.6 L94.6 251 L94.8 251.4 L95 251.8 L95.2 252.1 L95.4 252.5 L95.6 252.9 L95.7 253.3 L95.9 253.7 L96.1 254.1 L96.3 254.5 L96.5 254.9 L96.7 255.3 L96.9 255.7 L97 256.1 L97.2 256.5 L97.4 256.9 L97.6 257.3 L97.8 257.7 L98 258.1 L98.2 258.5 L98.3 258.9 L98.5 259.3 L98.7 259.7 L98.9 260.1 L99.1 260.5 L99.3 260.9 L99.5 261.3 L99.7 261.7 L99.8 262.1 L100 262.5 L100.2 262.9 L100.4 263.3 L100.6 263.7 L100.8 264.1 L101 264.5 L101.1 264.9 L101.3 265.3 L101.5 265.7 L101.7 266.1 L101.9 266.5 L102.1 266.9 L102.3 267.3 L102.4 267.7 L102.6 268.1 L102.8 268.5 L103 268.8 L103.2 269.2 L103.4 269.6 L103.6 270 L103.7 270.3 L103.9 270.7 L104.1 271.1 L104.3 271.4 L104.5 271.8 L104.7 272.1 L104.9 272.5 L105 272.8 L105.2 273.2 L105.4 273.5 L105.6 273.9 L105.8 274.2 L106 274.5 L106.2 274.8 L106.3 275.2 L106.5 275.5 L106.7 275.8 L106.9 276.1 L107.1 276.4 L107.3 276.7 L107.5 277 L107.7 277.3 L107.8 277.6 L108 277.9 L108.2 278.1 L108.4 278.4 L108.6 278.7 L108.8 278.9 L109 279.2 L109.1 279.4 L109.3 279.7 L109.5 279.9 L109.7 280.1 L109.9 280.4 L110.1 280.6 L110.3 280.8 L110.4 281 L110.6 281.2 L110.8 281.4 L111 281.6 L111.2 281.8 L111.4 282 L111.6 282.2 L111.7 282.3 L111.9 282.5 L112.1 282.7 L112.3 282.8 L112.5 283 L112.7 283.1 L112.9 283.2 L113 283.4 L113.2 283.5 L113.4 283.6 L113.6 283.7 L113.8 283.8 L114 283.9 L114.2 284 L114.3 284.1 L114.5 284.1 L114.7 284.2 L114.9 284.3 L115.1 284.3 L115.3 284.4 L115.5 284.4 L115.6 284.5 L115.8 284.5 L116 284.5 L116.2 284.6 L116.4 284.6 L116.6 284.6 L116.8 284.6 L116.9 284.6 L117.1 284.6 L117.3 284.6 L117.5 284.5 L117.7 284.5 L117.9 284.5 L118.1 284.4 L118.3 284.4 L118.4 284.3 L118.6 284.3 L118.8 284.2 L119 284.1 L119.2 284.1 L119.4 284 L119.6 283.9 L119.7 283.8 L119.9 283.7 L120.1 283.6 L120.3 283.5 L120.5 283.4 L120.7 283.3 L120.9 283.2 L121 283 L121.2 282.9 L121.4 282.8 L121.6 282.6 L121.8 282.5 L122 282.3 L122.2 282.2 L122.3 282 L122.5 281.9 L122.7 281.7 L122.9 281.5 L123.1 281.4 L123.3 281.2 L123.5 281 L123.6 280.8 L123.8 280.6 L124 280.5 L124.2 280.3 L124.4 280.1 L124.6 279.9 L124.8 279.7 L124.9 279.5 L125.1 279.3 L125.3 279 L125.5 278.8 L125.7 278.6 L125.9 278.4 L126.1 278.2 L126.3 278 L126.4 277.7 L126.6 277.5 L126.8 277.3 L127 277.1 L127.2 276.9 L127.4 276.6 L127.6 276.4 L127.7 276.2 L127.9 275.9 L128.1 275.7 L128.3 275.5 L128.5 275.2 L128.7 275 L128.9 274.8 L129 274.6 L129.2 274.3 L129.4 274.1 L129.6 273.9 L129.8 273.6 L130 273.4 L130.2 273.2 L130.3 273 L130.5 272.8 L130.7 272.5 L130.9 272.3 L131.1 272.1 L131.3 271.9 L131.5 271.7 L131.6 271.5 L131.8 271.3 L132 271.1 L132.2 270.9 L132.4 270.7 L132.6 270.5 L132.8 270.3 L132.9 270.1 L133.1 269.9 L133.3 269.7 L133.5 269.5 L133.7 269.4 L133.9 269.2 L134.1 269 L134.2 268.9 L134.4 268.7 L134.6 268.5 L134.8 268.4 L135 268.3 L135.2 268.1 L135.4 268 L135.6 267.9 L135.7 267.7 L135.9 267.6 L136.1 267.5 L136.3 267.4 L136.5 267.3 L136.7 267.2 L136.9 267.1 L137 267 L137.2 266.9 L137.4 266.9 L137.6 266.8 L137.8 266.7 L138 266.7 L138.2 266.6 L138.3 266.6 L138.5 266.6 L138.7 266.5 L138.9 266.5 L139.1 266.5 L139.3 266.5 L139.5 266.5 L139.6 266.5 L139.8 266.5 L140 266.6 L140.2 266.6 L140.4 266.6 L140.6 266.7 L140.8 266.7 L140.9 266.8 L141.1 266.8 L141.3 266.9 L141.5 267 L141.7 267.1 L141.9 267.2 L142.1 267.3 L142.2 267.4 L142.4 267.5 L142.6 267.6 L142.8 267.8 L143 267.9 L143.2 268.1 L143.4 268.2 L143.5 268.4 L143.7 268.6 L143.9 268.7 L144.1 268.9 L144.3 269.1 L144.5 269.3 L144.7 269.5 L144.8 269.7 L145 269.9 L145.2 270.2 L145.4 270.4 L145.6 270.6 L145.8 270.9 L146 271.1 L146.2 271.4 L146.3 271.7 L146.5 271.9 L146.7 272.2 L146.9 272.5 L147.1 272.8 L147.3 273.1 L147.5 273.4 L147.6 273.7 L147.8 274 L148 274.3 L148.2 274.6 L148.4 274.9 L148.6 275.3 L148.8 275.6 L148.9 275.9 L149.1 276.3 L149.3 276.6 L149.5 276.9 L149.7 277.3 L149.9 277.6 L150.1 278 L150.2 278.4 L150.4 278.7 L150.6 279.1 L150.8 279.4 L151 279.8 L151.2 280.2 L151.4 280.5 L151.5 280.9 L151.7 281.3 L151.9 281.6 L152.1 282 L152.3 282.4 L152.5 282.7 L152.7 283.1 L152.8 283.5 L153 283.8 L153.2 284.2 L153.4 284.5 L153.6 284.9 L153.8 285.2 L154 285.6 L154.2 285.9 L154.3 286.3 L154.5 286.6 L154.7 287 L154.9 287.3 L155.1 287.6 L155.3 287.9 L155.5 288.2 L155.6 288.5 L155.8 288.8 L156 289.1 L156.2 289.4 L156.4 289.7 L156.6 290 L156.8 290.2 L156.9 290.5 L157.1 290.7 L157.3 290.9 L157.5 291.2 L157.7 291.4 L157.9 291.6 L158.1 291.8 L158.2 291.9 L158.4 292.1 L158.6 292.2 L158.8 292.4 L159 292.5 L159.2 292.6 L159.4 292.7 L159.5 292.8 L159.7 292.9 L159.9 292.9 L160.1 293 L160.3 293 L160.5 293 L160.7 293 L160.8 293 L161 292.9 L161.2 292.9 L161.4 292.8 L161.6 292.7 L161.8 292.6 L162 292.4 L162.1 292.3 L162.3 292.1 L162.5 291.9 L162.7 291.7 L162.9 291.4 L163.1 291.2 L163.3 290.9 L163.4 290.6 L163.6 290.3 L163.8 289.9 L164 289.6 L164.2 289.2 L164.4 288.8 L164.6 288.3 L164.8 287.9 L164.9 287.4 L165.1 286.9 L165.3 286.4 L165.5 285.8 L165.7 285.2 L165.9 284.6 L166.1 284 L166.2 283.4 L166.4 282.7 L166.6 282 L166.8 281.3 L167 280.5 L167.2 279.7 L167.4 278.9 L167.5 278.1 L167.7 277.3 L167.9 276.4 L168.1 275.5 L168.3 274.6 L168.5 273.7 L168.7 272.7 L168.8 271.7 L169 270.7 L169.2 269.6 L169.4 268.6 L169.6 267.5 L169.8 266.4 L170 265.3 L170.1 264.1 L170.3 263 L170.5 261.8 L170.7 260.6 L170.9 259.4 L171.1 258.1 L171.3 256.8 L171.4 255.6 L171.6 254.3 L171.8 253 L172 251.6 L172.2 250.3 L172.4 248.9 L172.6 247.6 L172.8 246.2 L172.9 244.8 L173.1 243.4 L173.3 242 L173.5 240.6 L173.7 239.2 L173.9 237.7 L174.1 236.3 L174.2 234.9 L174.4 233.4 L174.6 232 L174.8 230.6 L175 229.1 L175.2 227.7 L175.4 226.3 L175.5 224.9 L175.7 223.5 L175.9 222.1 M184.7 224.3 L184.8 227.4 L185 230.7 L185.2 234.2 L185.4 238 L185.6 242 L185.8 246.2 L186 250.7 L186.1 255.5 L186.3 260.5 L186.5 265.8 L186.7 271.4 L186.9 277.3 L187.1 283.5 L187.3 290 L187.4 296.8"/>
  <circle class="fits-test" cx="21.2" cy="245" r="3"/>
  <circle class="fits-test" cx="41.6" cy="234.3" r="3"/>
  <circle class="fits-test" cx="54.6" cy="231.4" r="3"/>
  <circle class="fits-test" cx="78.8" cy="240.8" r="3"/>
  <circle class="fits-test" cx="95.6" cy="259.8" r="3"/>
  <circle class="fits-test" cx="108.6" cy="262.2" r="3"/>
  <circle class="fits-test" cx="136.5" cy="280.8" r="3"/>
  <circle class="fits-test" cx="153.2" cy="295.4" r="3"/>
  <circle class="fits-test" cx="164.4" cy="276.3" r="3"/>
  <circle class="fits-test" cx="186.7" cy="270.6" r="3"/>
  <circle class="fits-train" cx="15.6" cy="244" r="3"/>
  <circle class="fits-train" cx="32.3" cy="250.1" r="3"/>
  <circle class="fits-train" cx="52.8" cy="234.8" r="3"/>
  <circle class="fits-train" cx="71.4" cy="237.8" r="3"/>
  <circle class="fits-train" cx="91.8" cy="245.7" r="3"/>
  <circle class="fits-train" cx="114.2" cy="284" r="3"/>
  <circle class="fits-train" cx="125.3" cy="279" r="3"/>
  <circle class="fits-train" cx="151.4" cy="280.5" r="3"/>
  <circle class="fits-train" cx="162.5" cy="291.9" r="3"/>
  <circle class="fits-train" cx="186.7" cy="271.4" r="3"/>
  <text class="fig-note" x="206" y="234">degree 9</text>
  <text class="fig-note" x="206" y="250">overfit</text>
  <text class="fig-note" x="206" y="272">train 0.00</text>
  <text class="fig-text" x="206" y="288">test 0.81</text>
  <text class="fig-note" x="10" y="317">x</text>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 296" role="img" aria-label="Five plants, water in litres against growth in centimetres. Training rows: 1.0 litre grew 1.5 cm, 1.6 litres grew 2.4 cm. Test rows: 0.4 litres grew 0.9, 2.2 litres grew 2.7, 2.8 litres grew 3.5. Top: the steep line 1.5x passes through both training rows and misses the test rows by 0.3, 0.6 and 0.7; test sum of squared errors 0.94. Bottom: the flatter line 0.65 + x misses the test rows by 0.15, 0.15 and 0.05; test sum of squared errors 0.0475, about 0.05.">
  <style>.two-train { fill: var(--fg); } .two-test { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">steep line, 1.5x</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">test SSE 0.94</text>
  <path class="fig-line" d="M30 122 H260.4 M30 122 V20.8"/>
  <path class="fig-line" d="M102 122 V125"/>
  <text class="fig-note" x="102" y="136" text-anchor="middle">1</text>
  <path class="fig-line" d="M174 122 V125"/>
  <text class="fig-note" x="174" y="136" text-anchor="middle">2</text>
  <path class="fig-line" d="M246 122 V125"/>
  <text class="fig-note" x="246" y="136" text-anchor="middle">3</text>
  <path class="fig-line" d="M27 78 H30"/>
  <text class="fig-note" x="24" y="82" text-anchor="end">2</text>
  <path class="fig-line" d="M27 34 H30"/>
  <text class="fig-note" x="24" y="38" text-anchor="end">4</text>
  <text class="fig-note" x="297" y="136" text-anchor="end">litres</text>
  <text class="fig-note" x="36" y="29.8">cm</text>
  <path class="fig-line fig-focus" d="M30 122 L249.6 21.4"/>
  <path class="fig-line" d="M55.8 102.2 H61.8 M58.8 102.2 V108.8 M55.8 108.8 H61.8"/>
  <text class="fig-text" x="51.8" y="99.2" text-anchor="end">0.3</text>
  <circle class="two-test" cx="58.8" cy="102.2" r="3.5"/>
  <path class="fig-line" d="M185.4 62.6 H191.4 M188.4 62.6 V49.4 M185.4 49.4 H191.4"/>
  <text class="fig-text" x="195.4" y="63.6">0.6</text>
  <circle class="two-test" cx="188.4" cy="62.6" r="3.5"/>
  <path class="fig-line" d="M228.6 45 H234.6 M231.6 45 V29.6 M228.6 29.6 H234.6"/>
  <text class="fig-text" x="238.6" y="46">0.7</text>
  <circle class="two-test" cx="231.6" cy="45" r="3.5"/>
  <circle class="two-train" cx="102" cy="89" r="3.5"/>
  <circle class="two-train" cx="145.2" cy="69.2" r="3.5"/>
  <text class="fig-note" x="94" y="77" text-anchor="end">training</text>
  <path class="fig-line" d="M96 77 L100 85"/>
  <text class="fig-note" x="196.4" y="78.6">test</text>
  <text class="fig-text" x="8" y="162">flatter line, 0.65 + x</text>
  <text class="fig-note" x="292" y="162" text-anchor="end">test SSE 0.05</text>
  <path class="fig-line" d="M30 270 H260.4 M30 270 V168.8"/>
  <path class="fig-line" d="M102 270 V273"/>
  <text class="fig-note" x="102" y="284" text-anchor="middle">1</text>
  <path class="fig-line" d="M174 270 V273"/>
  <text class="fig-note" x="174" y="284" text-anchor="middle">2</text>
  <path class="fig-line" d="M246 270 V273"/>
  <text class="fig-note" x="246" y="284" text-anchor="middle">3</text>
  <path class="fig-line" d="M27 226 H30"/>
  <text class="fig-note" x="24" y="230" text-anchor="end">2</text>
  <path class="fig-line" d="M27 182 H30"/>
  <text class="fig-note" x="24" y="186" text-anchor="end">4</text>
  <text class="fig-note" x="297" y="284" text-anchor="end">litres</text>
  <text class="fig-note" x="36" y="177.8">cm</text>
  <path class="fig-line fig-focus" d="M30 255.7 L249.6 188.6"/>
  <circle class="two-test" cx="58.8" cy="250.2" r="3.5"/>
  <circle class="two-test" cx="188.4" cy="210.6" r="3.5"/>
  <circle class="two-test" cx="231.6" cy="193" r="3.5"/>
  <circle class="two-train" cx="102" cy="237" r="3.5"/>
  <circle class="two-train" cx="145.2" cy="217.2" r="3.5"/>
  <text class="fig-note" x="292" y="256" text-anchor="end">test misses 0.15, 0.15, 0.05</text>
</svg>
```

```html figure=slope
<svg viewBox="0 0 300 130" role="img" aria-label="Three lines. With slope 1, one step across gives one step up. With slope 3, one step across gives three steps up. With slope 0.3, one step across gives 0.3 of a step up.">
  <style>.slope-step { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M12 104 H92 M12 104 V20"/>
  <path class="fig-line fig-focus" d="M12 104 L92 24"/>
  <path class="fig-line slope-step" d="M40.8 75.2 H64.8 V51.2"/>
  <text class="fig-note" x="18" y="12">slope 1</text>
  <text class="fig-note" x="12" y="122">up 1</text>
  <path class="fig-line" d="M110 104 H190 M110 104 V20"/>
  <path class="fig-line fig-focus" d="M110 104 L138 20"/>
  <path class="fig-line slope-step" d="M113.6 93.2 H137.6 V21.2"/>
  <text class="fig-text" x="116" y="12">slope 3</text>
  <text class="fig-note" x="110" y="122">up 3</text>
  <path class="fig-line" d="M208 104 H288 M208 104 V20"/>
  <path class="fig-line fig-focus" d="M208 104 L288 80"/>
  <path class="fig-line slope-step" d="M236.8 95.4 H260.8 V88.2"/>
  <text class="fig-note" x="214" y="12">slope 0.3</text>
  <text class="fig-note" x="208" y="122">up 0.3</text>
</svg>
```

```html figure=zoom
<svg viewBox="0 0 300 196" role="img" aria-label="The two training plants close up: A at 1.0 litre and 1.5 cm, B at 1.6 litres and 2.4 cm. The steep line, slope 1.5, passes through both. The flatter line, 0.65 + x with slope 1, passes 0.15 above A and 0.15 below B.">
  <style>.zoom-train { fill: var(--fg); } .zoom-flat { stroke-dasharray: 6 3; }</style>
  <path class="fig-line" d="M40 172 H250 M40 172 V16"/>
  <path class="fig-line" d="M80 172 V176"/>
  <text class="fig-note" x="80" y="188" text-anchor="middle">1.0</text>
  <path class="fig-line" d="M200 172 V176"/>
  <text class="fig-note" x="200" y="188" text-anchor="middle">1.6</text>
  <path class="fig-line" d="M36 142 H40"/>
  <text class="fig-note" x="33" y="146" text-anchor="end">1.5</text>
  <path class="fig-line" d="M36 52 H40"/>
  <text class="fig-note" x="33" y="56" text-anchor="end">2.4</text>
  <text class="fig-note" x="292" y="188" text-anchor="end">litres</text>
  <text class="fig-note" x="8" y="22">cm</text>
  <path class="fig-line zoom-flat" d="M40 147 L240 47"/>
  <path class="fig-line fig-focus" d="M40 172 L240 22"/>
  <path class="fig-line" d="M77 127 H83 M80 127 V142"/>
  <text class="fig-text" x="70" y="118" text-anchor="end">0.15</text>
  <path class="fig-line" d="M72 120 L78 126"/>
  <path class="fig-line" d="M197 67 H203 M200 67 V52"/>
  <text class="fig-text" x="207" y="84">0.15</text>
  <circle class="zoom-train" cx="80" cy="142" r="3.5"/>
  <circle class="zoom-train" cx="200" cy="52" r="3.5"/>
  <text class="fig-note" x="89" y="154">A</text>
  <text class="fig-note" x="191" y="46" text-anchor="end">B</text>
  <text class="fig-text" x="200" y="30" text-anchor="end">steep, slope 1.5</text>
  <text class="fig-note" x="242" y="74">flatter,</text>
  <text class="fig-note" x="242" y="88">slope 1</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 178" role="img" aria-label="The cost of each line as a bar. With lambda 0 the steep line costs 0 and the flatter line 0.045, so the steep line is cheaper. With lambda 1 the steep line costs 0 for fit plus 2.25 for penalty, 2.25 in all; the flatter line costs 0.045 for fit plus 1 for penalty, 1.045 in all, so the flatter line is cheaper.">
  <style>.cost-fit { fill: var(--fg); } .cost-pen { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">lambda 0: no penalty</text>
  <text class="fig-note" x="8" y="34">steep</text>
  <path class="fig-line" d="M66 22 V38"/>
  <text class="fig-text" x="72" y="34">0</text>
  <text class="fig-note" x="8" y="56">flatter</text>
  <rect class="cost-fit" x="66" y="44" width="3.6" height="16" data-value="0.045" data-dim="w"/>
  <text class="fig-note" x="76" y="56">0.045</text>
  <text class="fig-note" x="8" y="88">lambda 1</text>
  <text class="fig-note" x="8" y="108">steep</text>
  <rect class="cost-pen" x="66" y="96" width="180" height="16" data-value="2.25" data-dim="w"/>
  <text class="fig-note" x="252" y="108">2.25</text>
  <text class="fig-note" x="66" y="126">fit 0 + penalty 2.25</text>
  <text class="fig-note" x="8" y="150">flatter</text>
  <rect class="cost-fit" x="66" y="138" width="3.6" height="16" data-value="0.045" data-dim="w"/>
  <rect class="cost-pen" x="69.6" y="138" width="80" height="16" data-value="1" data-dim="w"/>
  <text class="fig-text" x="156" y="150">1.045</text>
  <text class="fig-note" x="66" y="168">fit 0.045 + penalty 1</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 130" role="img" aria-label="Two parallel lines, one with a low intercept and one with a high intercept. For the same step across, both rise by the same amount.">
  <style>.shift-step { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M40 110 H250 M40 110 V10"/>
  <path class="fig-line fig-focus" d="M40 93.2 L230.4 45.6"/>
  <path class="fig-line fig-focus" d="M40 59.6 L230.4 12"/>
  <path class="fig-line shift-step" d="M118.4 73.6 H174.4 V59.6"/>
  <path class="fig-line shift-step" d="M118.4 40 H174.4 V26"/>
  <text class="fig-note" x="236.4" y="49.6">low</text>
  <text class="fig-note" x="236.4" y="16">high</text>
  <text class="fig-text" x="180.4" y="78.6">same rise</text>
  <text class="fig-note" x="46" y="18">prediction</text>
  <text class="fig-note" x="250" y="124" text-anchor="end">x</text>
</svg>
```

```html figure=norm
<svg viewBox="0 0 300 172" role="img" aria-label="A plane with weight 1 across and weight 2 up. The weights 3 and 4 are a point. Its distance from zero is 5, and the sum of its squares, 9 plus 16, is 25, the square of that distance.">
  <style>.norm-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .norm-dash { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M40 150 H196 M40 150 V12"/>
  <path class="fig-line" d="M70 150 V153"/>
  <text class="fig-note" x="70" y="164" text-anchor="middle">1</text>
  <path class="fig-line" d="M100 150 V153"/>
  <text class="fig-note" x="100" y="164" text-anchor="middle">2</text>
  <path class="fig-line" d="M130 150 V153"/>
  <text class="fig-note" x="130" y="164" text-anchor="middle">3</text>
  <path class="fig-line" d="M160 150 V153"/>
  <text class="fig-note" x="160" y="164" text-anchor="middle">4</text>
  <path class="fig-line" d="M190 150 V153"/>
  <text class="fig-note" x="190" y="164" text-anchor="middle">5</text>
  <path class="fig-line" d="M37 120 H40"/>
  <text class="fig-note" x="34" y="124" text-anchor="end">1</text>
  <path class="fig-line" d="M37 90 H40"/>
  <text class="fig-note" x="34" y="94" text-anchor="end">2</text>
  <path class="fig-line" d="M37 60 H40"/>
  <text class="fig-note" x="34" y="64" text-anchor="end">3</text>
  <path class="fig-line" d="M37 30 H40"/>
  <text class="fig-note" x="34" y="34" text-anchor="end">4</text>
  <text class="fig-note" x="34" y="164" text-anchor="end">0</text>
  <text class="fig-note" x="292" y="164" text-anchor="end">weight 1</text>
  <text class="fig-note" x="46" y="18">weight 2</text>
  <path class="fig-line norm-dash" d="M130 150 V30 H40"/>
  <path class="fig-line fig-focus" d="M40 150 L130 30"/>
  <circle class="norm-ring" cx="130" cy="30" r="4.5"/>
  <text class="fig-text" x="48" y="52">length 5</text>
  <text class="fig-text" x="140" y="34">weights (3, 4)</text>
  <text class="fig-note" x="140" y="50">penalty sum:</text>
  <text class="fig-note" x="140" y="64">9 + 16 = 25</text>
</svg>
```

```html figure=lambda
<svg viewBox="0 0 300 444" role="img" aria-label="The five plants three times, each with the line that has the lowest ridge cost on the two training rows. With lambda 0 the line has slope 1.5 and a test sum of squared errors of 0.94. With lambda 0.045 it is the flatter line, 0.65 + x, slope 1, and its test sum is 0.05. With lambda 1 it is almost flat, slope 0.12, and its test sum is 3.15.">
  <style>.lambda-train { fill: var(--fg); } .lambda-test { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">lambda 0: slope 1.5</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">test SSE 0.94</text>
  <path class="fig-line" d="M30 122 H260.4 M30 122 V20.8"/>
  <path class="fig-line" d="M102 122 V125"/>
  <text class="fig-note" x="102" y="136" text-anchor="middle">1</text>
  <path class="fig-line" d="M174 122 V125"/>
  <text class="fig-note" x="174" y="136" text-anchor="middle">2</text>
  <path class="fig-line" d="M246 122 V125"/>
  <text class="fig-note" x="246" y="136" text-anchor="middle">3</text>
  <path class="fig-line" d="M27 78 H30"/>
  <text class="fig-note" x="24" y="82" text-anchor="end">2</text>
  <path class="fig-line" d="M27 34 H30"/>
  <text class="fig-note" x="24" y="38" text-anchor="end">4</text>
  <text class="fig-note" x="297" y="136" text-anchor="end">litres</text>
  <text class="fig-note" x="36" y="29.8">cm</text>
  <path class="fig-line fig-focus" d="M30 122 L249.6 21.4"/>
  <circle class="lambda-test" cx="58.8" cy="102.2" r="3.5"/>
  <circle class="lambda-test" cx="188.4" cy="62.6" r="3.5"/>
  <circle class="lambda-test" cx="231.6" cy="45" r="3.5"/>
  <circle class="lambda-train" cx="102" cy="89" r="3.5"/>
  <circle class="lambda-train" cx="145.2" cy="69.2" r="3.5"/>
  <text class="fig-text" x="8" y="162">lambda 0.045: slope 1</text>
  <text class="fig-note" x="292" y="162" text-anchor="end">test SSE 0.05</text>
  <path class="fig-line" d="M30 270 H260.4 M30 270 V168.8"/>
  <path class="fig-line" d="M102 270 V273"/>
  <text class="fig-note" x="102" y="284" text-anchor="middle">1</text>
  <path class="fig-line" d="M174 270 V273"/>
  <text class="fig-note" x="174" y="284" text-anchor="middle">2</text>
  <path class="fig-line" d="M246 270 V273"/>
  <text class="fig-note" x="246" y="284" text-anchor="middle">3</text>
  <path class="fig-line" d="M27 226 H30"/>
  <text class="fig-note" x="24" y="230" text-anchor="end">2</text>
  <path class="fig-line" d="M27 182 H30"/>
  <text class="fig-note" x="24" y="186" text-anchor="end">4</text>
  <text class="fig-note" x="297" y="284" text-anchor="end">litres</text>
  <text class="fig-note" x="36" y="177.8">cm</text>
  <path class="fig-line fig-focus" d="M30 255.7 L249.6 188.6"/>
  <circle class="lambda-test" cx="58.8" cy="250.2" r="3.5"/>
  <circle class="lambda-test" cx="188.4" cy="210.6" r="3.5"/>
  <circle class="lambda-test" cx="231.6" cy="193" r="3.5"/>
  <circle class="lambda-train" cx="102" cy="237" r="3.5"/>
  <circle class="lambda-train" cx="145.2" cy="217.2" r="3.5"/>
  <text class="fig-text" x="8" y="310">lambda 1: slope 0.12</text>
  <text class="fig-note" x="292" y="310" text-anchor="end">test SSE 3.15</text>
  <path class="fig-line" d="M30 418 H260.4 M30 418 V316.8"/>
  <path class="fig-line" d="M102 418 V421"/>
  <text class="fig-note" x="102" y="432" text-anchor="middle">1</text>
  <path class="fig-line" d="M174 418 V421"/>
  <text class="fig-note" x="174" y="432" text-anchor="middle">2</text>
  <path class="fig-line" d="M246 418 V421"/>
  <text class="fig-note" x="246" y="432" text-anchor="middle">3</text>
  <path class="fig-line" d="M27 374 H30"/>
  <text class="fig-note" x="24" y="378" text-anchor="end">2</text>
  <path class="fig-line" d="M27 330 H30"/>
  <text class="fig-note" x="24" y="334" text-anchor="end">4</text>
  <text class="fig-note" x="297" y="432" text-anchor="end">litres</text>
  <text class="fig-note" x="36" y="325.8">cm</text>
  <path class="fig-line fig-focus" d="M30 378.6 L249.6 370.3"/>
  <circle class="lambda-test" cx="58.8" cy="398.2" r="3.5"/>
  <circle class="lambda-test" cx="188.4" cy="358.6" r="3.5"/>
  <circle class="lambda-test" cx="231.6" cy="341" r="3.5"/>
  <circle class="lambda-train" cx="102" cy="385" r="3.5"/>
  <circle class="lambda-train" cx="145.2" cy="365.2" r="3.5"/>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 142" role="img" aria-label="A number line for the slope. Step 1: the slope 1.5 is multiplied by 0.9 and becomes 1.35; the data part adds nothing. Step 2: 1.35 is multiplied by 0.9 and becomes 1.215, then the data part adds 0.027 and the slope ends at 1.24.">
  <style>.shrink-go { marker-end: url(#shrink-arrow); }</style>
  <defs><marker id="shrink-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <path class="fig-line" d="M40 118 H276"/>
  <path class="fig-line" d="M40 118 V122"/>
  <text class="fig-note" x="40" y="134" text-anchor="middle">1.1</text>
  <path class="fig-line" d="M96 118 V122"/>
  <text class="fig-note" x="96" y="134" text-anchor="middle">1.2</text>
  <path class="fig-line" d="M152 118 V122"/>
  <text class="fig-note" x="152" y="134" text-anchor="middle">1.3</text>
  <path class="fig-line" d="M208 118 V122"/>
  <text class="fig-note" x="208" y="134" text-anchor="middle">1.4</text>
  <path class="fig-line" d="M264 118 V122"/>
  <text class="fig-note" x="264" y="134" text-anchor="middle">1.5</text>
  <text class="fig-note" x="8" y="110">slope</text>
  <text class="fig-note" x="8" y="30">step 1</text>
  <path class="fig-line shrink-go" d="M264 26 H181"/>
  <text class="fig-text" x="222" y="18" text-anchor="middle">× 0.9</text>
  <text class="fig-note" x="174" y="30" text-anchor="end">1.35</text>
  <path class="fig-line" d="M264 20 V32"/>
  <text class="fig-note" x="8" y="74">step 2</text>
  <path class="fig-line" d="M180 64 V76"/>
  <path class="fig-line shrink-go" d="M180 70 H105.4"/>
  <text class="fig-text" x="142.2" y="62" text-anchor="middle">× 0.9</text>
  <path class="fig-line shrink-go fig-focus" d="M104.4 86 H118.4"/>
  <text class="fig-text" x="125.4" y="90">data + 0.027</text>
  <text class="fig-note" x="125.4" y="104">ends at 1.24</text>
  <path class="fig-line" d="M104.4 64 V92"/>
</svg>
```
