---
title: "Fitting too little and too much: bias, variance and overfitting"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to tell whether a model is too simple or too complex, using training error and validation error, and what to change in each case."
---

A [polynomial of degree $M$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) can bend where a straight line cannot: the higher the degree, the more bends it can have. But the degree has to be chosen, and it can be wrong in two directions. Too low, and the model cannot take the shape of the pattern in the data. Too high, and it follows the random part of the training rows too, the part that will not repeat in new data. By the end of this post you will be able to look at two numbers, the training error and the validation error, name what is wrong with a model, and decide what to change.

## Six houses

Here are six houses, with size $x$ in thousands of square feet and price $y$ in lakhs.

| Size $x$ | Price $y$ |
|---|---|
| 1 | 22 |
| 2 | 46 |
| 3 | 59 |
| 4 | 62 |
| 5 | 75 |
| 6 | 78 |

The price rises fast for small houses and levels off for large ones.

```figure
data
Six houses: price rises fast at first and levels off.
```

All the errors reported for this data are [RMSE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/), the size of a typical miss, in lakhs. As a baseline, always predicting the mean price misses by 18.9 on the training rows.

## Three fits of the same data

We fit three least-squares polynomials to these six houses: degree 1, degree 2 and degree 5.

$$
\begin{aligned}
h_\theta(x) &= \theta_0 + \theta_1 x \\
h_\theta(x) &= \theta_0 + \theta_1 x
  + \theta_2 x^2 \\
h_\theta(x) &= \theta_0 + \theta_1 x
  + \dots + \theta_5 x^5
\end{aligned}
$$

Here $h_\theta(x)$ is the predicted price, each $\theta_j$ is a parameter chosen by training, and the degree is the highest power of $x$.

Their training errors are 5.5, 3.0 and 0.

Before you look at the figure below, ask yourself: which of the three would you use to price a seventh house?

```figure
fits
Three polynomials fitted to the six houses, with training errors 5.5, 3.0 and 0.
```

The degree 5 polynomial has six parameters and six training rows of different sizes, enough to pass through every dot. Its [cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) $J(\theta)$ on the training rows is 0. By training error alone, it looks like the best of the three.

Now bring in five more houses that had no part in the fitting: (1.5, 32), (2.5, 46), (3.5, 66), (4.5, 72) and (5.5, 70). These are a [validation set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): rows held back to choose a setting, here the degree. (A test set is kept apart from every choice and scored once at the end.)

The validation errors are 6.0, 3.7 and 7.6. The degree 5 curve predicts 82.2 for the house of size 5.5, whose actual price is 70: 12 lakhs off.

```figure
new
The same three curves scored on five new houses (hollow dots). Degree 5 misses the house at size 5.5 by 12 lakhs.
```

The fit to aim for is the middle one: degree 2.

**Underfitting** means the model is too simple to take the shape of the pattern. The straight line scores 5.5 on training and 6.0 on validation: bad on old and new data alike.

**Overfitting** (you may have [first met it with two classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)) means the model follows its training rows so closely that it fits their noise, and does worse on new rows. The degree 5 polynomial: 0 on training, 7.6 on validation.

An overfitted model is sensitive to its data. Add one more house at size 5.5, price 70, and the old curve misses it by 12. Train the degree 5 again on the original six plus that house, and its prediction at 5.5 changes from 82.2 to 73.5. The same rule as for the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): neither too little nor too much.

In software terms, the degree 5 curve acts like a lookup table of six rows. It is exact for the keys it holds, but unreliable for any other key.

| Errors | Problem | Change |
|---|---|---|
| Both high, close | Underfit: high bias | More features, higher degree, smaller $\lambda$ |
| Low on training, much higher on new rows | Overfit: high variance | More rows, simpler model, larger $\lambda$, early stopping |
| Both low, close | About right | Keep it |

The penalty strength $\lambda$ ("lambda") is a setting that controls [regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/), covered later in this post.

## A training cost of zero

What does $J = 0$ on the training rows mean for a least-squares model?

**Every training prediction equals its actual value.** True. $J$ is a mean of squared errors (or half of it), each zero or more, so the mean is zero only when every one of them is zero.

**New rows are predicted without error.** False. $J$ looks at training rows only. The degree 5 model has $J = 0$ and misses a new house by 12 lakhs.

**All the parameters $\theta$ must be zero.** False. If every $\theta$ were zero, every prediction would be zero, and the houses are not free.

The aim of training is a low cost that holds on new rows. A cost of zero is not always overfitting: data with no noise, matched by a model of the right shape, can reach zero fairly. On noisy data, though, a zero cost means the noise was fitted. (The [same statements can be checked for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/), where the reasoning goes statement by statement.)

## Bias and variance

Both of these show up when the same kind of model is trained on several different training sets. The house prices here are made up: each price sits on the curve $74 - 2(x - 6)^2$ (the pattern), then moved up or down by 1.5 to 4.5 lakhs at random (the noise). Because the rule is known, any number of training sets of six houses can be generated.

The figure below shows three such training sets. In the top panel, three straight lines are fitted, one per set. In the bottom panel, three degree 5 polynomials. The houses themselves are not drawn, only the fitted curves and the dashed pattern.

```figure
resample
Three training sets, three lines on top (nearly identical), three degree 5 curves below (widely spread). The dashed line is the true pattern.
```

The three lines almost coincide, and all miss the bend. The three degree 5 curves each pass through their own six houses and disagree.

**Bias** is defined as follows: take the average of a kind of model's predictions over many training sets. Bias is how far that average prediction is from the pattern. A straight line has high bias. For a house of size 3.5 (pattern price 61.5), the average line is about 6 lakhs too low. The three lines drawn are about 5 too low. No straight line can capture the bend, and more training sets will not remove the error.

**Variance** is how much the predictions change from one training set to another. A degree 5 polynomial has high variance. For a house of size 5.5, its three predictions are 16 lakhs apart; the three straight lines are only 3 apart. The degree 5 model's bias is low, because averaged over many training sets the wiggles cancel out. But only one training set is ever available, and a single curve can be far from the truth.

Two words to keep separate from their other uses. This bias is not the intercept $\theta_0$, also called the [bias term of a linear model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). And this variance is the [statistic](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) (average squared distance from the mean), applied to the predictions of many trained models for one input.

```figure
darts
Four dart boards. The centre is the true price of one house. Each cross is the prediction of a model trained on a different training set. Low bias and low variance: tight on the centre. High bias and low variance (underfit): tight but off to one side. Low bias and high variance (overfit): scattered around the centre. High bias and high variance: scattered and off to one side.
```

An underfitted model has high bias and low variance: its predictions agree with each other, but they are wrong together. An overfitted model has low bias and high variance: right on average, but scattered.

**Bias-variance trade-off.** A more flexible model usually has less bias and more variance; a simpler one, the reverse. The aim is the lowest error on new rows, the point where bias squared and variance together are smallest.

<details class="answers">
<summary>Deeper: the formula for expected error</summary>

For squared error, the expected squared error on a new row can be decomposed:

$$
\begin{aligned}
\text{miss}^2
  &= \text{bias}^2 \\
  &\quad + \text{variance} \\
  &\quad + \text{noise}^2
\end{aligned}
$$

The last term, $\text{noise}^2$, is the mean squared noise. The condition is that the noise averages to zero and the noise on the new row has nothing to do with the training rows. Here miss is the typical miss on a new row: its square is the expected squared error, so it is the square root of that sum.

Computed for these houses (six training rows at sizes 1 to 6, bias and spread as typical sizes over the whole range from 1 to 6, noise 3.1):

| Degree | 1 | 2 | 5 |
|---|---|---|---|
| Bias | 4.1 | 0 | 0 |
| Spread | 1.7 | 2.0 | 3.5 |
| Miss | 5.4 | 3.7 | 4.7 |

"Spread" is the square root of the variance. "Miss" is the typical miss on new rows: the square root of bias squared plus variance plus noise squared.

Check for degree 1:

$$
\begin{aligned}
&4.08^2 + 1.67^2 + 3.12^2 \\
&\quad \approx 29.2 \\
&\sqrt{29.2} \approx 5.4
\end{aligned}
$$

Bias is exactly 0 for degree 2 and degree 5, because the pattern itself is a degree 2 polynomial and both can represent it. The numbers are averages over all possible training sets. The particular set on this page is less lucky for degree 5, scoring 7.6. No model beats the noise (about 3.1) on average on new rows.

</details>

## As the model grows

**Model complexity** is how freely a model can bend to fit its training rows. For a polynomial it is the degree (one less than the number of parameters). More features also raise complexity. For a [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/) it is the number of questions, or the depth.

| Degree | Training | Validation |
|---|---|---|
| 1 | 5.5 | 6.0 |
| 2 | 3.0 | 3.7 |
| 3 | 2.2 | 4.4 |
| 4 | 1.5 | 6.0 |
| 5 | 0 | 7.6 |

The training error never rises with the degree, for least squares on the same training rows with no penalty. The reason is that degree 3 with $\theta_3 = 0$ is degree 2. Every lower degree is among the candidates of a higher one, and least squares picks the one with the lowest training error. So the training error can stay the same or fall, but never rise.

The validation error has the usual shape: it falls while the added complexity captures the pattern, then rises once the extra flexibility starts fitting noise. Choose the degree with the lowest validation error: degree 2.

Five validation houses are few. Which degree wins can be luck when two scores are close. A steadier estimate comes from [cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).

```figure
curves
Training error and validation error plotted against the degree. Training falls all the way. Validation dips at degree 2, then rises. The gap is widest at degree 5.
```

Which degree has the longest dotted misses on the new houses? Try it in the demo below. Use the slider to change the degree from 1 to 5, or tap "less", "more" and "reset". Filled dots are the training houses, hollow rings are the new houses. Dotted lines show each miss on the new ones, and the chart tracks both errors.

```js canvas title="One slider for the degree, two errors" size=340x400 hide-code
// Six training houses (filled dots) and five new ones (rings, the
// validation set): size in
// thousands of square feet against price in lakhs. For each degree from
// 1 to 5 a polynomial is fitted to the six training houses by least
// squares, and scored on both sets.
var xs = [1, 2, 3, 4, 5, 6], ys = [22, 46, 59, 62, 75, 78];
var tx = [1.5, 2.5, 3.5, 4.5, 5.5], ty = [32, 46, 66, 72, 70];
var MIN = 1, MAX = 5;
var degree = 1;

// Solve the linear system A t = b by elimination. A is small: at most 6 by 6.
function solve(A, b) {
  var n = b.length, M = [];
  for (var i = 0; i < n; i++) M.push(A[i].concat([b[i]]));
  for (var c = 0; c < n; c++) {
    var p = c; // the row with the largest value in column c
    for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    var swap = M[c]; M[c] = M[p]; M[p] = swap;
    for (var r = 0; r < n; r++) {
      if (r === c) continue;
      var f = M[r][c] / M[c][c];
      for (var k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  var t = [];
  for (var i = 0; i < n; i++) t.push(M[i][n] / M[i][i]);
  return t;
}

// The columns of one row: 1, u, u squared, and so on, where u is the
// size measured from the middle of the range. That keeps the numbers small.
function columns(x, d) {
  var u = x - 3.5, row = [1];
  for (var j = 1; j <= d; j++) row.push(row[j - 1] * u);
  return row;
}

// Least squares: the parameters that solve (X^T X) theta = X^T y.
function fit(d) {
  var X = xs.map(function (x) { return columns(x, d); });
  var A = [], b = [];
  for (var a = 0; a <= d; a++) {
    A.push([]);
    for (var c = 0; c <= d; c++) {
      var s = 0;
      for (var i = 0; i < xs.length; i++) s += X[i][a] * X[i][c];
      A[a].push(s);
    }
    var t = 0;
    for (var i = 0; i < xs.length; i++) t += X[i][a] * ys[i];
    b.push(t);
  }
  return solve(A, b);
}

function predict(theta, x) {
  var row = columns(x, theta.length - 1), s = 0;
  for (var j = 0; j < theta.length; j++) s += theta[j] * row[j];
  return s;
}

// Root mean squared error of one fitted model on a set of rows.
function rmse(theta, px_, py_) {
  var s = 0;
  for (var i = 0; i < px_.length; i++) {
    var r = py_[i] - predict(theta, px_[i]);
    s += r * r;
  }
  return Math.sqrt(s / px_.length);
}

// Fit every degree once, and keep its two errors.
var models = [];
for (var d = MIN; d <= MAX; d++) {
  var theta = fit(d);
  models[d] = { theta: theta, train: rmse(theta, xs, ys), test: rmse(theta, tx, ty) };
}

// Layout, in canvas units: the plot, the small chart of the two errors,
// the slider under it, then the buttons.
var LX = 30, LW = 294, PT = 56, PH = 140;   // plot: size 0.5 to 6.5, price 10 to 90
var CT = 230, CH = 70;                      // chart: error 0 to 8
var TRACK = 328;                            // the slider track
var BY = h - 52, BH = 44;                   // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + (x - 0.5) / 6 * LW; }
function py(y) { return PT + PH - (y - 10) / 80 * PH; }
function degX(d) { return 60 + (d - MIN) / (MAX - MIN) * (w - 120); } // shared by chart and slider
function errY(e) { return CT + CH - e / 8 * CH; }

var buttons = [
  { label: 'less',  act: function () { setDegree(degree - 1); }, x: 16,  w: 92 },
  { label: 'reset', act: function () { setDegree(1); },          x: 124, w: 92 },
  { label: 'more',  act: function () { setDegree(degree + 1); }, x: 232, w: 92 },
];

function setDegree(d) { degree = Math.max(MIN, Math.min(MAX, Math.round(d))); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 18; }
function degreeAt(pos) { return MIN + (pos.x - 60) / (w - 120) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setDegree(degreeAt(pos));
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
  setDegree(degreeAt(getPos(e)));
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

function draw() {
  var m = models[degree];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('degree ' + degree, 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('training error ' + m.train.toFixed(1), 16, 44);
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('validation error ' + m.test.toFixed(1), w - 16, 44);

  // The axes of the plot.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 1; v <= 6; v++) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('50', LX - 5, py(50) + 4);
  ctx.textAlign = 'left';
  ctx.fillText('price', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The miss on each new house: from the ring to the curve, straight up or down.
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = NOW;
  for (var i = 0; i < tx.length; i++) {
    ctx.beginPath();
    ctx.moveTo(px(tx[i]) + 0.5, py(ty[i]));
    ctx.lineTo(px(tx[i]) + 0.5, py(predict(m.theta, tx[i])));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // The fitted curve.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = 0; s <= 120; s++) {
    var x = 0.5 + s / 120 * 6;
    var y = Math.max(-40, Math.min(140, predict(m.theta, x)));
    if (s === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();

  // The six training houses, filled, and the five new ones, as rings.
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  for (var i = 0; i < tx.length; i++) {
    ctx.beginPath();
    ctx.arc(px(tx[i]), py(ty[i]), 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // The small chart: both errors for every degree.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, CT + CH + 0.5); ctx.lineTo(LX + LW, CT + CH + 0.5);
  ctx.stroke();
  // The marker for the current degree.
  ctx.strokeStyle = LINE;
  ctx.beginPath();
  ctx.moveTo(degX(degree) + 0.5, CT - 4); ctx.lineTo(degX(degree) + 0.5, CT + CH);
  ctx.stroke();
  // Training error, dashed.
  ctx.strokeStyle = TEXT;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  for (var d = MIN; d <= MAX; d++) {
    if (d === MIN) ctx.moveTo(degX(d), errY(models[d].train)); else ctx.lineTo(degX(d), errY(models[d].train));
  }
  ctx.stroke();
  ctx.setLineDash([]);
  // Validation error, solid.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var d = MIN; d <= MAX; d++) {
    if (d === MIN) ctx.moveTo(degX(d), errY(models[d].test)); else ctx.lineTo(degX(d), errY(models[d].test));
  }
  ctx.stroke();
  for (var d = MIN; d <= MAX; d++) {
    ctx.fillStyle = TEXT;
    ctx.beginPath(); ctx.arc(degX(d), errY(models[d].train), 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = NOW;
    ctx.beginPath(); ctx.arc(degX(d), errY(models[d].test), 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  // The validation label sits above the last point, where it has room.
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('validation', w - 8, errY(models[5].test) - 10);
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('train', degX(5) + 10, errY(models[5].train) - 4);
  ctx.fillStyle = DIM;
  ctx.fillText('error', 16, CT + 8);

  // The slider: one stop for each degree, under the chart's points.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(degX(MIN), TRACK);
  ctx.lineTo(degX(MAX), TRACK);
  ctx.stroke();
  ctx.textAlign = 'center';
  for (var d = MIN; d <= MAX; d++) {
    ctx.fillStyle = DIM;
    ctx.beginPath(); ctx.arc(degX(d), TRACK, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(String(d), degX(d), TRACK - 12);
  }
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(degX(degree), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && degree <= MIN) || (b.label === 'more' && degree >= MAX);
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

From degree 3 upward the curve bends towards single houses. Each step closer to the training dots, further from the rings. The answer: degree 5, at size 5.5. (The same choice of degree can be made [in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/).)

## Reading the two errors

This is the main skill of the post. Three steps, every time:

1. Write down the training error, the validation error, and the gap between them.
2. Name the problem: underfitting, overfitting, or about right.
3. Choose a change that suits that side.

The sign of overfitting is the gap. A low training error alone does not prove it. A high validation error alone does not either: an underfitted model can have a high validation error too.

What counts as "high" depends on the task. Compare with the error the job can tolerate, with the size of the noise if known, and with the error of [always predicting the mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). For the houses, predicting the mean misses by 18.9 on training. The line's 5.5 is far below that and still high: the noise is about 3, and degree 2 reaches 3.0.

Both problems can appear at once: a model with a high training error and a wide gap has high bias and high variance. That is the fourth board in the dart figure above.

For scores where higher is better (accuracy, R-squared), turn the reading around. Both low: underfitting. Training high, validation much lower: overfitting. Log loss is an error, so lower is better, and the same reading as RMSE applies.

One last note: validation error may come out a little below training error. That is luck of the rows, not a fault.

### Worked example: four models for one task

Monthly electricity use of flats, in units. RMSE. Always predicting the mean misses by 60. The job needs about 20. (These numbers are made up.)

| Model | Train | Validation |
|---|---|---|
| A: line, 2 features | 48 | 51 |
| B: degree 6, 12 features | 4 | 57 |
| C: B with moderate penalty | 15 | 19 |
| D: B with strong penalty | 44 | 46 |

Before reading on: what is wrong with model A and model B?

**Model A.** Training 48, validation 51, gap 3. Both high. High bias, low variance: underfitted. To improve it: more features or a higher degree. More training rows would not help.

**Model B.** Training 4, validation 57, gap 53. Low bias, high variance: overfitted. To improve it: more rows, fewer features or a lower degree, a penalty, or early stopping.

**Model C.** Training 15, validation 19, gap 4. This is the one to use: the lowest validation error of the four.

**Model D.** Training 44, validation 46, gap 2. High bias again, even though the degree is high: the penalty has flattened the model. The fix is a smaller $\lambda$. A larger $\lambda$ would make it worse. Choose $\lambda$ on validation rows or by [cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).

Notice that model B has the lowest training error and the highest validation error of the four.

### Worked example: a classifier

Accuracy: model E scores 0.97 on training rows, 0.74 on validation rows. Model F scores 0.71 and 0.69. The job needs about 0.85.

**Model E.** Gap 0.23. Training high, validation much lower: overfitted, high variance. Other signs for E: log loss 0.09 on training, 0.80 on validation; some weights are very large; the weights change a lot when a few rows are changed. Remedies: a penalty, fewer features, more rows, or early stopping.

Why do weights grow large in logistic regression? When a boundary separates the training classes perfectly, scaling all the weights up by the same factor always lowers the training log loss, and nothing in the [cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) holds them back without a penalty.

**Model F.** Gap 0.02, both low. Underfitted, high bias. The fix: a more complex model, such as a higher degree or more features.

### Worked example: "always take the higher degree"

Someone says: always take the higher degree, because its training error is lower. Degree 2 and degree 9 on the same 60 rows: training RMSE 6.1 and 2.4, validation RMSE 6.8 and 11.9.

The statement about training error is correct (for least squares on the same rows with no penalty, it can never be higher at a higher degree). The advice is wrong. The gaps are 0.7 and 9.5. Degree 9 has fitted noise and would do worse on new rows. Choose degree 2, on validation error.

Ways to keep degree 9 and still generalize better: a penalty ([ridge](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) or [lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)), more rows from the same source, or early stopping.

[Cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/) measures the problem and helps choose. It does not change a model by itself.

## Handling overfitting: more data

The most direct remedy is a larger training set, keeping the same model.

```figure
more
Degree 5 fitted to 6, 15 and 100 houses from the same pattern. The curve drifts from the pattern by 4.3, 2.5 and 0.7 lakhs.
```

Why does this work? Six parameters can absorb all the noise of six houses. With 100 houses, houses of nearly the same size have noise in both directions. The curve cannot pass through all of them, so least squares runs between them, close to the pattern. A high degree needs a large training set.

<details class="answers">
<summary>Deeper: a noisy wave with degree 15</summary>

Another case: a single noisy wave, noise 0.25, polynomial of degree 15, no penalty.

| Rows | Training | New rows |
|---|---|---|
| 20 | 0.17 | 0.99 |
| 30 | 0.18 | 0.30 |
| 40 | 0.20 | 0.28 |
| 60 | 0.20 | 0.25 |

At 60 rows the error on new rows is down to the size of the noise: enough here. How many rows are enough depends on the model and the noise.

</details>

### Learning curves

A **learning curve** plots both errors against the number of training rows, with the model kept the same. (The name is also used for the cost against [iterations](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): read the axis.)

```figure
learning
Learning curves for degree 1 and degree 5 on the house pattern. Degree 1: the two errors meet early and stay high. Degree 5: they start far apart and close slowly, ending lower than degree 1.
```

These curves were computed by simulation on the house pattern, averaged over many training sets of each size, and scored on a large validation set drawn the same way.

As the number of rows grows (all from the same source), the training error tends to rise (more rows are harder to fit), the validation error tends to fall, and the gap closes. Variance falls. Bias stays about the same.

**Degree 1.** The two curves come close by about 30 rows and stay high: 4.8 and 4.9 at 80 rows. Underfitted. More rows do not help.

**Degree 5.** Training error is 0 up to six rows, and the validation error is off the chart below 15 rows. The gap closes; both end near 3 (3.0 and 3.2 at 80 rows). That is about the size of the noise, and lower than what the line reaches at 80 rows.

With few rows, the simpler model is the safer choice. With many rows, the higher degree can be afforded.

How to tell from the chart whether more rows would help: if the gap is still wide and closing, yes. If the two curves have already come together and both are high, no.

### When more data did not help

A team doubles its training set from 400 to 800 rows. Training RMSE goes from 9 to 7. Validation RMSE stays at 30.

Name it: 7 against 30, gap 23. Low bias, high variance: still overfitted. "So more data never helps" does not follow. More rows from the same source reduce variance on average. Possible reasons it did not work here:

- The new rows come from another source than the rows to be predicted.
- The new rows are noisier, or have wrong labels.
- The new rows are copies of old ones, adding nothing new.
- The model is still too flexible for 800 rows.

Shown on the houses with degree 5: enter the six houses twice (12 rows, same curve). Training error 0, validation error 7.6, the same as before. Or add six more houses of the same sizes from a town where each is 20 lakhs cheaper. Training error 10.0, validation error 10.6, worse than the original 7.6.

What to do: check where the new rows came from and their quality. Then try a lower degree, fewer features, or a penalty.

The other case: both errors high and close. Then rows were never the problem. The model has high bias.

## A simpler model

Use a lower degree, or fewer features. The pattern of the houses is quadratic, so degree 2 matches it. A polynomial of degree 300 fitted to quadratic data zigzags between the dots and shoots off at both ends.

Come down in degree, even though a higher degree never gives a higher training error. But do not go below what the pattern needs: a straight line is too low for a quadratic pattern, and $x^2$ is too low for a cubic one.

## Early stopping

Same model, same data, but end training sooner. This applies to models trained step by step, such as [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). It does not apply to the closed-form solution, which has no steps.

Start from parameters of zero: a flat, simple model. Each iteration moves the curve closer to the training rows, so a model in training acts more complex as it goes.

The run: degree 5 on the six houses, 2,000 iterations, sizes [rescaled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) to run from $-1$ to 1, learning rate 0.3, [cost $J(\theta)$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) with $1/2n$, the five new houses as the validation set.

```figure
stop
Training and validation error over 2,000 iterations. Validation reaches its lowest (5.4) around iteration 200, then rises. Training keeps falling.
```

Both errors fall fast at first. After about iteration 200 the training error keeps falling, but the validation error turns and rises.

**Early stopping** means ending training where the validation error is lowest and keeping the parameters of that iteration. Here that is iteration 194: validation 5.4, training 1.6. At iteration 2,000: validation 6.0, training 1.3. After 100,000 iterations the model converges to the exact fit: 0 and 7.6.

The turn is seen only after it has passed. In practice, keep a copy of the best parameters so far and stop when no better score comes for a set number of checks (this is called [patience](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)). With [epochs](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) on the horizontal axis, the idea is the same. (The name "early stopping" is also used for [stopping a tree from growing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/).)

Early stopping helps here: 5.4 against the full run's 7.6. On this data it is still not as good as degree 2, which scores 3.7.

Why does it help? The parameters have had less time to grow into the shape of the noise. For linear and logistic regression started at zero, they stay smaller, an effect much like a penalty.

## Handling underfitting

If the model is too simple, make it more complex. Add features. Raise the degree. Use a smaller $\lambda$ if there is a penalty. Run more iterations if gradient descent was stopped too soon.

For the houses, going from degree 1 to degree 2 cuts the validation error from 6.0 to 3.7. If the kind of model must stay a straight line, give it more useful features: for example, 15 in place of 2.

More rows do not cure underfitting (the degree 1 learning curve shows this). Neither does a stronger penalty: it makes things worse.

## Regularization

A fourth way to handle overfitting: **regularization**. It keeps the high degree but adds a penalty for large parameters to the cost, so training itself prefers a smoother curve. The strength $\lambda$ controls how strong the penalty is. Larger $\lambda$: simpler. Smaller $\lambda$: more flexible. The two main forms are [ridge](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) and [lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) (which can set weights to exactly zero). Both are covered in their own posts.

## Which way each change pushes

| Change | Training error | Bias and variance |
|---|---|---|
| Higher degree or more features | Falls or stays | Bias falls, variance rises |
| More rows, same source | Tends to rise | Bias about the same, variance falls |
| Larger $\lambda$ | Rises or stays | Bias rises, variance falls |
| More steps, from zero | Falls | Bias falls, variance rises |

These are the usual directions for linear and polynomial regression. The last row is about more iterations of gradient descent, and assumes a learning rate small enough to converge.

For rows 1, 3 and 4 the validation error usually falls and then rises, so there is a best point. For row 2 (more training rows) it tends to fall toward a level.

How a line, logistic regression and a decision tree react to columns of random numbers and to outliers is covered in the [trees post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/).

## Symbols

| Symbol | How to say it |
|---|---|
| $h_\theta(x)$ | "h theta of x": the predicted price |
| $\theta_j$ | "theta j": the parameter of $x^j$; $\theta_0$ is the intercept |
| $J(\theta)$ | "J of theta": the cost on the training rows |
| $\lambda$ | "lambda": strength of the penalty |

## What to remember

- Underfitted: too simple, both errors high. Overfitted: noise fitted, training error low, validation error much higher. Write both numbers and the gap.
- Bias: how far the average prediction over many training sets is from the pattern. Variance: how much predictions change from one training set to another. Underfitting is high bias; overfitting is high variance.
- As complexity grows: training error never rises (least squares, same rows, no penalty). Validation error usually falls, then rises. Choose the lowest validation error.
- As rows grow: the gap closes. Helps high variance, not high bias.
- Overfitting: more data, simpler model, early stopping, regularization. Underfitting: more features or a higher degree, smaller penalty.
- A training cost of 0 says nothing about new rows.

## Test yourself

1. One model has training RMSE 0.4 and validation RMSE 6.1. Another has 5.8 and 6.0. What is wrong with each in terms of bias and variance, and how would you fix each one?

2. From the degree table: which degree would the training error choose, which would the validation error choose, and why can the training error never rise with the degree?

3. A team doubles its training set. Both errors stay near 4.8. What is wrong, and what should they change?

4. Validation error is 9, 6, 5.2, 5.6, 6.3 at iterations 100, 200, 300, 400 and 500. Where does early stopping end up, and which parameters are kept?

5. Degree 2 predictions for the five new houses: 33.8, 50.0, 62.5, 71.2, 76.1. Actual prices: 32, 46, 66, 72, 70. What is the RMSE?

6. Ridge regression gives training RMSE 31, validation RMSE 32. The job needs 12. Bias or variance? Raise or lower $\lambda$? Would twice as many rows help?

7. Two learning curves, RMSE at 20, 60 and 200 rows. Model P: training 14, 16, 17; validation 21, 18, 17.5. Model Q: training 2, 5, 8; validation 40, 19, 12. Which is simpler, which gains most from still more rows, and which would you use at 20 rows?

8. Draw from memory: two error curves against model complexity. Mark the underfitted end, the overfitted end, the complexity to choose, and the gap.

> **Answers.**
>
> 1. First model: gap 5.7, overfitted, low bias, high variance. Remedies: more data, lower degree, early stopping or regularization. Second model: gap 0.2, both high, underfitted, high bias, low variance. Remedy: a more complex model, such as a higher degree or more features.
>
> 2. Training error chooses degree 5 (error 0). Validation error chooses degree 2 (error 3.7). Training error can never rise because a higher degree includes every lower degree as the case where the extra parameters are zero, so least squares does at least as well on the same training rows.
>
> 3. Underfitted. Both errors high, close together, and more rows did not move them. They should use more features or a higher degree.
>
> 4. The lowest validation error checked is 5.2 at iteration 300. Keep the parameters of iteration 300. The rise at 400 and 500 is the sign that the model passed the best point.
>
> 5. Actual minus predicted: $-1.8$, $-4.0$, 3.5, 0.8, $-6.1$. Squares: 3.24, 16, 12.25, 0.64, 37.21. Sum 69.3, mean 13.9, square root about 3.7 lakhs.
>
> 6. Gap 1, both high: high bias. Lower $\lambda$. If that is not enough, add features. More rows would not help.
>
> 7. P is the simpler model: its errors are close together early and both stay high. Q gains most from more rows: gap still 4 at 200 rows and closing. At 20 rows use P (validation 21 against 40). At 200 rows use Q (validation 12 against 17.5).
>
> 8. The training curve falls all the way from left to right. The validation curve falls, turns, and rises. Underfitting is at the low-complexity end (both curves high). Overfitting is at the high-complexity end (gap widest). Choose the lowest point of the validation curve.

## Figures

```html figure=data
<svg viewBox="0 0 300 200" role="img" aria-label="Six houses as dots, size in thousands of square feet against price in lakhs: size 1 costs 22, size 2 costs 46, size 3 costs 59, size 4 costs 62, size 5 costs 75 and size 6 costs 78. The prices rise quickly at first and then level off.">
  <style>.data-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 162 H286 M36 162 V16"/>
  <path class="fig-line" d="M32 143.8 H36"/>
  <text class="fig-note" x="28" y="147.8" text-anchor="end">20</text>
  <path class="fig-line" d="M32 107.2 H36"/>
  <text class="fig-note" x="28" y="111.2" text-anchor="end">40</text>
  <path class="fig-line" d="M32 70.8 H36"/>
  <text class="fig-note" x="28" y="74.8" text-anchor="end">60</text>
  <path class="fig-line" d="M32 34.2 H36"/>
  <text class="fig-note" x="28" y="38.2" text-anchor="end">80</text>
  <path class="fig-line" d="M56.8 162 V166"/>
  <text class="fig-note" x="56.8" y="178" text-anchor="middle">1</text>
  <path class="fig-line" d="M98.5 162 V166"/>
  <text class="fig-note" x="98.5" y="178" text-anchor="middle">2</text>
  <path class="fig-line" d="M140.2 162 V166"/>
  <text class="fig-note" x="140.2" y="178" text-anchor="middle">3</text>
  <path class="fig-line" d="M181.8 162 V166"/>
  <text class="fig-note" x="181.8" y="178" text-anchor="middle">4</text>
  <path class="fig-line" d="M223.5 162 V166"/>
  <text class="fig-note" x="223.5" y="178" text-anchor="middle">5</text>
  <path class="fig-line" d="M265.2 162 V166"/>
  <text class="fig-note" x="265.2" y="178" text-anchor="middle">6</text>
  <text class="fig-note" x="42" y="14">price (lakhs)</text>
  <text class="fig-note" x="286" y="194" text-anchor="end">size (1,000 sq ft)</text>
  <text class="fig-text" x="56.8" y="131.1" text-anchor="middle">22</text>
  <text class="fig-text" x="98.5" y="87.3" text-anchor="middle">46</text>
  <text class="fig-text" x="140.2" y="63.6" text-anchor="middle">59</text>
  <text class="fig-text" x="181.8" y="58.1" text-anchor="middle">62</text>
  <text class="fig-text" x="223.5" y="34.4" text-anchor="middle">75</text>
  <text class="fig-text" x="265.2" y="28.9" text-anchor="middle">78</text>
  <circle class="data-dot" cx="56.8" cy="140.1" r="3.5"/>
  <circle class="data-dot" cx="98.5" cy="96.3" r="3.5"/>
  <circle class="data-dot" cx="140.2" cy="72.6" r="3.5"/>
  <circle class="data-dot" cx="181.8" cy="67.1" r="3.5"/>
  <circle class="data-dot" cx="223.5" cy="43.4" r="3.5"/>
  <circle class="data-dot" cx="265.2" cy="37.9" r="3.5"/>
</svg>
```

```html figure=fits
<svg viewBox="0 0 300 322" role="img" aria-label="The six houses drawn three times with a different fitted curve. Degree 1, a straight line, misses the bend: training error 5.5. Degree 2, a curve that rises and levels off, passes close to every dot: training error 3. Degree 5, a wiggly curve, passes through every dot: training error 0.">
  <style>.fits-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M12 98 H188 M12 98 V10"/>
  <path class="fig-line fig-focus" d="M19.3 78.3 L22 77.2 L24.7 76.1 L27.4 75.1 L30.1 74 L32.8 72.9 L35.5 71.9 L38.2 70.8 L40.8 69.8 L43.5 68.7 L46.2 67.6 L48.9 66.6 L51.6 65.5 L54.3 64.4 L57 63.4 L59.7 62.3 L62.4 61.2 L65 60.2 L67.7 59.1 L70.4 58 L73.1 57 L75.8 55.9 L78.5 54.8 L81.2 53.8 L83.9 52.7 L86.6 51.6 L89.2 50.6 L91.9 49.5 L94.6 48.4 L97.3 47.4 L100 46.3 L102.7 45.2 L105.4 44.2 L108.1 43.1 L110.8 42 L113.4 41 L116.1 39.9 L118.8 38.8 L121.5 37.8 L124.2 36.7 L126.9 35.6 L129.6 34.6 L132.3 33.5 L135 32.4 L137.6 31.4 L140.3 30.3 L143 29.2 L145.7 28.2 L148.4 27.1 L151.1 26 L153.8 25 L156.5 23.9 L159.2 22.8 L161.8 21.8 L164.5 20.7 L167.2 19.7 L169.9 18.6 L172.6 17.5 L175.3 16.5 L178 15.4 L180.7 14.3"/>
  <circle class="fits-dot" cx="26.7" cy="84.8" r="3.5"/>
  <circle class="fits-dot" cx="56" cy="58.4" r="3.5"/>
  <circle class="fits-dot" cx="85.3" cy="44.1" r="3.5"/>
  <circle class="fits-dot" cx="114.7" cy="40.8" r="3.5"/>
  <circle class="fits-dot" cx="144" cy="26.5" r="3.5"/>
  <circle class="fits-dot" cx="173.3" cy="23.2" r="3.5"/>
  <text class="fig-text" x="200" y="28">degree 1</text>
  <text class="fig-note" x="200" y="50">training error</text>
  <text class="fig-text" x="200" y="66">5.5</text>
  <path class="fig-line" d="M12 204 H188 M12 204 V116"/>
  <path class="fig-line fig-focus" d="M19.3 193.9 L22 191.8 L24.7 189.7 L27.4 187.7 L30.1 185.7 L32.8 183.8 L35.5 181.8 L38.2 180 L40.8 178.1 L43.5 176.3 L46.2 174.5 L48.9 172.8 L51.6 171.1 L54.3 169.4 L57 167.8 L59.7 166.2 L62.4 164.6 L65 163.1 L67.7 161.6 L70.4 160.1 L73.1 158.7 L75.8 157.3 L78.5 155.9 L81.2 154.6 L83.9 153.3 L86.6 152 L89.2 150.8 L91.9 149.6 L94.6 148.5 L97.3 147.4 L100 146.3 L102.7 145.2 L105.4 144.2 L108.1 143.2 L110.8 142.3 L113.4 141.4 L116.1 140.5 L118.8 139.7 L121.5 138.9 L124.2 138.1 L126.9 137.4 L129.6 136.7 L132.3 136 L135 135.4 L137.6 134.8 L140.3 134.2 L143 133.7 L145.7 133.2 L148.4 132.7 L151.1 132.3 L153.8 131.9 L156.5 131.5 L159.2 131.2 L161.8 130.9 L164.5 130.7 L167.2 130.5 L169.9 130.3 L172.6 130.1 L175.3 130 L178 129.9 L180.7 129.9"/>
  <circle class="fits-dot" cx="26.7" cy="190.8" r="3.5"/>
  <circle class="fits-dot" cx="56" cy="164.4" r="3.5"/>
  <circle class="fits-dot" cx="85.3" cy="150.1" r="3.5"/>
  <circle class="fits-dot" cx="114.7" cy="146.8" r="3.5"/>
  <circle class="fits-dot" cx="144" cy="132.5" r="3.5"/>
  <circle class="fits-dot" cx="173.3" cy="129.2" r="3.5"/>
  <text class="fig-text" x="200" y="134">degree 2</text>
  <text class="fig-note" x="200" y="156">training error</text>
  <text class="fig-text" x="200" y="172">3.0</text>
  <path class="fig-line" d="M12 310 H188 M12 310 V222"/>
  <path class="fig-line fig-focus" d="M19.3 298.2 L22 298.3 L24.7 297.6 L27.4 296.4 L30.1 294.7 L32.8 292.7 L35.5 290.3 L38.2 287.8 L40.8 285.1 L43.5 282.4 L46.2 279.6 L48.9 277 L51.6 274.4 L54.3 271.9 L57 269.6 L59.7 267.4 L62.4 265.4 L65 263.7 L67.7 262.1 L70.4 260.7 L73.1 259.5 L75.8 258.5 L78.5 257.6 L81.2 256.9 L83.9 256.4 L86.6 255.9 L89.2 255.6 L91.9 255.3 L94.6 255.1 L97.3 254.9 L100 254.7 L102.7 254.5 L105.4 254.3 L108.1 254 L110.8 253.6 L113.4 253.1 L116.1 252.4 L118.8 251.7 L121.5 250.8 L124.2 249.8 L126.9 248.6 L129.6 247.3 L132.3 245.9 L135 244.3 L137.6 242.7 L140.3 240.9 L143 239.1 L145.7 237.4 L148.4 235.7 L151.1 234 L153.8 232.6 L156.5 231.4 L159.2 230.5 L161.8 230 L164.5 230 L167.2 230.7 L169.9 232.1 L172.6 234.4 L175.3 237.7 L178 242.2 L180.7 248.1"/>
  <circle class="fits-dot" cx="26.7" cy="296.8" r="3.5"/>
  <circle class="fits-dot" cx="56" cy="270.4" r="3.5"/>
  <circle class="fits-dot" cx="85.3" cy="256.1" r="3.5"/>
  <circle class="fits-dot" cx="114.7" cy="252.8" r="3.5"/>
  <circle class="fits-dot" cx="144" cy="238.5" r="3.5"/>
  <circle class="fits-dot" cx="173.3" cy="235.2" r="3.5"/>
  <text class="fig-text" x="200" y="240">degree 5</text>
  <text class="fig-note" x="200" y="262">training error</text>
  <text class="fig-text" x="200" y="278">0</text>
</svg>
```

```html figure=new
<svg viewBox="0 0 300 322" role="img" aria-label="The same three curves with five new houses added as hollow dots, at sizes 1.5, 2.5, 3.5, 4.5 and 5.5 with prices 32, 46, 66, 72 and 70. Underfit, degree 1: training error 5.5, validation error 6. Good fit, degree 2: training error 3, validation error 3.7. Overfit, degree 5: training error 0, validation error 7.6; its curve is 12 lakhs above the new house of size 5.5.">
  <style>.new-dot { fill: var(--fg); } .new-new { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 98 H188 M12 98 V10"/>
  <path class="fig-line fig-focus" d="M19.3 78.3 L22 77.2 L24.7 76.1 L27.4 75.1 L30.1 74 L32.8 72.9 L35.5 71.9 L38.2 70.8 L40.8 69.8 L43.5 68.7 L46.2 67.6 L48.9 66.6 L51.6 65.5 L54.3 64.4 L57 63.4 L59.7 62.3 L62.4 61.2 L65 60.2 L67.7 59.1 L70.4 58 L73.1 57 L75.8 55.9 L78.5 54.8 L81.2 53.8 L83.9 52.7 L86.6 51.6 L89.2 50.6 L91.9 49.5 L94.6 48.4 L97.3 47.4 L100 46.3 L102.7 45.2 L105.4 44.2 L108.1 43.1 L110.8 42 L113.4 41 L116.1 39.9 L118.8 38.8 L121.5 37.8 L124.2 36.7 L126.9 35.6 L129.6 34.6 L132.3 33.5 L135 32.4 L137.6 31.4 L140.3 30.3 L143 29.2 L145.7 28.2 L148.4 27.1 L151.1 26 L153.8 25 L156.5 23.9 L159.2 22.8 L161.8 21.8 L164.5 20.7 L167.2 19.7 L169.9 18.6 L172.6 17.5 L175.3 16.5 L178 15.4 L180.7 14.3"/>
  <circle class="new-dot" cx="26.7" cy="84.8" r="3.5"/>
  <circle class="new-dot" cx="56" cy="58.4" r="3.5"/>
  <circle class="new-dot" cx="85.3" cy="44.1" r="3.5"/>
  <circle class="new-dot" cx="114.7" cy="40.8" r="3.5"/>
  <circle class="new-dot" cx="144" cy="26.5" r="3.5"/>
  <circle class="new-dot" cx="173.3" cy="23.2" r="3.5"/>
  <circle class="new-new" cx="41.3" cy="73.8" r="3.5"/>
  <circle class="new-new" cx="70.7" cy="58.4" r="3.5"/>
  <circle class="new-new" cx="100" cy="36.4" r="3.5"/>
  <circle class="new-new" cx="129.3" cy="29.8" r="3.5"/>
  <circle class="new-new" cx="158.7" cy="32" r="3.5"/>
  <text class="fig-text" x="200" y="28">underfit</text>
  <text class="fig-note" x="200" y="50">training 5.5</text>
  <text class="fig-note" x="200" y="66">validation 6.0</text>
  <path class="fig-line" d="M12 204 H188 M12 204 V116"/>
  <path class="fig-line fig-focus" d="M19.3 193.9 L22 191.8 L24.7 189.7 L27.4 187.7 L30.1 185.7 L32.8 183.8 L35.5 181.8 L38.2 180 L40.8 178.1 L43.5 176.3 L46.2 174.5 L48.9 172.8 L51.6 171.1 L54.3 169.4 L57 167.8 L59.7 166.2 L62.4 164.6 L65 163.1 L67.7 161.6 L70.4 160.1 L73.1 158.7 L75.8 157.3 L78.5 155.9 L81.2 154.6 L83.9 153.3 L86.6 152 L89.2 150.8 L91.9 149.6 L94.6 148.5 L97.3 147.4 L100 146.3 L102.7 145.2 L105.4 144.2 L108.1 143.2 L110.8 142.3 L113.4 141.4 L116.1 140.5 L118.8 139.7 L121.5 138.9 L124.2 138.1 L126.9 137.4 L129.6 136.7 L132.3 136 L135 135.4 L137.6 134.8 L140.3 134.2 L143 133.7 L145.7 133.2 L148.4 132.7 L151.1 132.3 L153.8 131.9 L156.5 131.5 L159.2 131.2 L161.8 130.9 L164.5 130.7 L167.2 130.5 L169.9 130.3 L172.6 130.1 L175.3 130 L178 129.9 L180.7 129.9"/>
  <circle class="new-dot" cx="26.7" cy="190.8" r="3.5"/>
  <circle class="new-dot" cx="56" cy="164.4" r="3.5"/>
  <circle class="new-dot" cx="85.3" cy="150.1" r="3.5"/>
  <circle class="new-dot" cx="114.7" cy="146.8" r="3.5"/>
  <circle class="new-dot" cx="144" cy="132.5" r="3.5"/>
  <circle class="new-dot" cx="173.3" cy="129.2" r="3.5"/>
  <circle class="new-new" cx="41.3" cy="179.8" r="3.5"/>
  <circle class="new-new" cx="70.7" cy="164.4" r="3.5"/>
  <circle class="new-new" cx="100" cy="142.4" r="3.5"/>
  <circle class="new-new" cx="129.3" cy="135.8" r="3.5"/>
  <circle class="new-new" cx="158.7" cy="138" r="3.5"/>
  <text class="fig-text" x="200" y="134">good fit</text>
  <text class="fig-note" x="200" y="156">training 3.0</text>
  <text class="fig-note" x="200" y="172">validation 3.7</text>
  <path class="fig-line" d="M12 310 H188 M12 310 V222"/>
  <path class="fig-line fig-focus" d="M19.3 298.2 L22 298.3 L24.7 297.6 L27.4 296.4 L30.1 294.7 L32.8 292.7 L35.5 290.3 L38.2 287.8 L40.8 285.1 L43.5 282.4 L46.2 279.6 L48.9 277 L51.6 274.4 L54.3 271.9 L57 269.6 L59.7 267.4 L62.4 265.4 L65 263.7 L67.7 262.1 L70.4 260.7 L73.1 259.5 L75.8 258.5 L78.5 257.6 L81.2 256.9 L83.9 256.4 L86.6 255.9 L89.2 255.6 L91.9 255.3 L94.6 255.1 L97.3 254.9 L100 254.7 L102.7 254.5 L105.4 254.3 L108.1 254 L110.8 253.6 L113.4 253.1 L116.1 252.4 L118.8 251.7 L121.5 250.8 L124.2 249.8 L126.9 248.6 L129.6 247.3 L132.3 245.9 L135 244.3 L137.6 242.7 L140.3 240.9 L143 239.1 L145.7 237.4 L148.4 235.7 L151.1 234 L153.8 232.6 L156.5 231.4 L159.2 230.5 L161.8 230 L164.5 230 L167.2 230.7 L169.9 232.1 L172.6 234.4 L175.3 237.7 L178 242.2 L180.7 248.1"/>
  <circle class="new-dot" cx="26.7" cy="296.8" r="3.5"/>
  <circle class="new-dot" cx="56" cy="270.4" r="3.5"/>
  <circle class="new-dot" cx="85.3" cy="256.1" r="3.5"/>
  <circle class="new-dot" cx="114.7" cy="252.8" r="3.5"/>
  <circle class="new-dot" cx="144" cy="238.5" r="3.5"/>
  <circle class="new-dot" cx="173.3" cy="235.2" r="3.5"/>
  <circle class="new-new" cx="41.3" cy="285.8" r="3.5"/>
  <circle class="new-new" cx="70.7" cy="270.4" r="3.5"/>
  <circle class="new-new" cx="100" cy="248.4" r="3.5"/>
  <circle class="new-new" cx="129.3" cy="241.8" r="3.5"/>
  <circle class="new-new" cx="158.7" cy="244" r="3.5"/>
  <text class="fig-text" x="200" y="240">overfit</text>
  <text class="fig-note" x="200" y="262">training 0</text>
  <text class="fig-text" x="200" y="278">validation 7.6</text>
  <path class="fig-line" d="M155.7 230.6 H161.7 M158.7 230.6 V240.5 M155.7 240.5 H161.7"/>
  <text class="fig-note" x="160.7" y="288" text-anchor="middle">12 off</text>
  <path class="fig-line" d="M158.7 276 V250"/>
</svg>
```

```html figure=resample
<svg viewBox="0 0 300 274" role="img" aria-label="Two panels, each with the dashed pattern the prices were made from and three models fitted to three different sets of six houses. Top, degree 1: three straight lines that almost coincide, all about 5 lakhs below the pattern at size 3.5. Bottom, degree 5: three wiggly curves that differ widely; at size 5.5 their predictions are 16 lakhs apart.">
  <style>.resample-true { stroke-dasharray: 5 4; }</style>
  <text class="fig-text" x="12" y="18">degree 1, three training sets</text>
  <path class="fig-line" d="M12 126 H288 M12 126 V26"/>
  <path class="fig-line resample-true" d="M23.5 114.9 L27.7 112.5 L31.9 110.2 L36.1 107.9 L40.4 105.6 L44.6 103.4 L48.8 101.2 L53 99.1 L57.2 97 L61.5 95 L65.7 92.9 L69.9 91 L74.1 89.1 L78.3 87.2 L82.5 85.3 L86.8 83.5 L91 81.8 L95.2 80.1 L99.4 78.4 L103.6 76.8 L107.8 75.2 L112 73.6 L116.3 72.1 L120.5 70.7 L124.7 69.3 L128.9 67.9 L133.1 66.5 L137.3 65.3 L141.6 64 L145.8 62.8 L150 61.6 L154.2 60.5 L158.4 59.4 L162.6 58.4 L166.9 57.4 L171.1 56.4 L175.3 55.5 L179.5 54.6 L183.7 53.8 L188 53 L192.2 52.3 L196.4 51.6 L200.6 50.9 L204.8 50.3 L209 49.7 L213.2 49.2 L217.5 48.7 L221.7 48.2 L225.9 47.8 L230.1 47.4 L234.3 47.1 L238.5 46.8 L242.8 46.6 L247 46.4 L251.2 46.2 L255.4 46.1 L259.6 46 L263.9 46 L268.1 46 L272.3 46.1 L276.5 46.2"/>
  <path class="fig-line fig-focus" d="M23.5 103.6 L27.7 102.4 L31.9 101.2 L36.1 100 L40.4 98.7 L44.6 97.5 L48.8 96.3 L53 95.1 L57.2 93.9 L61.5 92.7 L65.7 91.5 L69.9 90.3 L74.1 89.1 L78.3 87.8 L82.5 86.6 L86.8 85.4 L91 84.2 L95.2 83 L99.4 81.8 L103.6 80.6 L107.8 79.4 L112 78.2 L116.3 76.9 L120.5 75.7 L124.7 74.5 L128.9 73.3 L133.1 72.1 L137.3 70.9 L141.6 69.7 L145.8 68.5 L150 67.2 L154.2 66 L158.4 64.8 L162.6 63.6 L166.9 62.4 L171.1 61.2 L175.3 60 L179.5 58.8 L183.7 57.6 L188 56.3 L192.2 55.1 L196.4 53.9 L200.6 52.7 L204.8 51.5 L209 50.3 L213.2 49.1 L217.5 47.9 L221.7 46.7 L225.9 45.4 L230.1 44.2 L234.3 43 L238.5 41.8 L242.8 40.6 L247 39.4 L251.2 38.2 L255.4 37 L259.6 35.8 L263.9 34.5 L268.1 33.3 L272.3 32.1 L276.5 30.9"/>
  <path class="fig-line fig-focus" d="M23.5 101.8 L27.7 100.7 L31.9 99.6 L36.1 98.4 L40.4 97.3 L44.6 96.1 L48.8 95 L53 93.9 L57.2 92.7 L61.5 91.6 L65.7 90.5 L69.9 89.3 L74.1 88.2 L78.3 87 L82.5 85.9 L86.8 84.8 L91 83.6 L95.2 82.5 L99.4 81.3 L103.6 80.2 L107.8 79.1 L112 77.9 L116.3 76.8 L120.5 75.6 L124.7 74.5 L128.9 73.4 L133.1 72.2 L137.3 71.1 L141.6 69.9 L145.8 68.8 L150 67.7 L154.2 66.5 L158.4 65.4 L162.6 64.2 L166.9 63.1 L171.1 62 L175.3 60.8 L179.5 59.7 L183.7 58.6 L188 57.4 L192.2 56.3 L196.4 55.1 L200.6 54 L204.8 52.9 L209 51.7 L213.2 50.6 L217.5 49.4 L221.7 48.3 L225.9 47.2 L230.1 46 L234.3 44.9 L238.5 43.7 L242.8 42.6 L247 41.5 L251.2 40.3 L255.4 39.2 L259.6 38 L263.9 36.9 L268.1 35.8 L272.3 34.6 L276.5 33.5"/>
  <path class="fig-line fig-focus" d="M23.5 107 L27.7 105.6 L31.9 104.3 L36.1 103 L40.4 101.7 L44.6 100.4 L48.8 99.1 L53 97.8 L57.2 96.5 L61.5 95.2 L65.7 93.9 L69.9 92.5 L74.1 91.2 L78.3 89.9 L82.5 88.6 L86.8 87.3 L91 86 L95.2 84.7 L99.4 83.4 L103.6 82.1 L107.8 80.8 L112 79.5 L116.3 78.1 L120.5 76.8 L124.7 75.5 L128.9 74.2 L133.1 72.9 L137.3 71.6 L141.6 70.3 L145.8 69 L150 67.7 L154.2 66.4 L158.4 65 L162.6 63.7 L166.9 62.4 L171.1 61.1 L175.3 59.8 L179.5 58.5 L183.7 57.2 L188 55.9 L192.2 54.6 L196.4 53.3 L200.6 52 L204.8 50.6 L209 49.3 L213.2 48 L217.5 46.7 L221.7 45.4 L225.9 44.1 L230.1 42.8 L234.3 41.5 L238.5 40.2 L242.8 38.9 L247 37.5 L251.2 36.2 L255.4 34.9 L259.6 33.6 L263.9 32.3 L268.1 31 L272.3 29.7 L276.5 28.4"/>
  <path class="fig-line" d="M147 61.6 H153 M150 61.6 V67.5 M147 67.5 H153"/>
  <text class="fig-text" x="158" y="81">5 too low</text>
  <path class="fig-line" d="M160 70 L151 66.6"/>
  <text class="fig-note" x="44.2" y="51">pattern (dashed)</text>
  <text class="fig-text" x="12" y="156">degree 5, three training sets</text>
  <path class="fig-line" d="M12 264 H288 M12 264 V164"/>
  <path class="fig-line resample-true" d="M23.5 252.9 L27.7 250.5 L31.9 248.2 L36.1 245.9 L40.4 243.6 L44.6 241.4 L48.8 239.2 L53 237.1 L57.2 235 L61.5 233 L65.7 230.9 L69.9 229 L74.1 227.1 L78.3 225.2 L82.5 223.3 L86.8 221.5 L91 219.8 L95.2 218.1 L99.4 216.4 L103.6 214.8 L107.8 213.2 L112 211.6 L116.3 210.1 L120.5 208.7 L124.7 207.3 L128.9 205.9 L133.1 204.5 L137.3 203.3 L141.6 202 L145.8 200.8 L150 199.6 L154.2 198.5 L158.4 197.4 L162.6 196.4 L166.9 195.4 L171.1 194.4 L175.3 193.5 L179.5 192.6 L183.7 191.8 L188 191 L192.2 190.3 L196.4 189.6 L200.6 188.9 L204.8 188.3 L209 187.7 L213.2 187.2 L217.5 186.7 L221.7 186.2 L225.9 185.8 L230.1 185.4 L234.3 185.1 L238.5 184.8 L242.8 184.6 L247 184.4 L251.2 184.2 L255.4 184.1 L259.6 184 L263.9 184 L268.1 184 L272.3 184.1 L276.5 184.2"/>
  <path class="fig-line fig-focus" d="M23.5 250.6 L27.7 250.7 L31.9 249.9 L36.1 248.6 L40.4 246.6 L44.6 244.3 L48.8 241.6 L53 238.7 L57.2 235.7 L61.5 232.6 L65.7 229.5 L69.9 226.5 L74.1 223.5 L78.3 220.7 L82.5 218.1 L86.8 215.6 L91 213.4 L95.2 211.3 L99.4 209.5 L103.6 207.9 L107.8 206.6 L112 205.4 L116.3 204.5 L120.5 203.7 L124.7 203 L128.9 202.5 L133.1 202.2 L137.3 201.8 L141.6 201.6 L145.8 201.4 L150 201.2 L154.2 201 L158.4 200.7 L162.6 200.3 L166.9 199.9 L171.1 199.3 L175.3 198.6 L179.5 197.8 L183.7 196.8 L188 195.6 L192.2 194.3 L196.4 192.8 L200.6 191.1 L204.8 189.4 L209 187.5 L213.2 185.5 L217.5 183.5 L221.7 181.5 L225.9 179.5 L230.1 177.7 L234.3 176 L238.5 174.6 L242.8 173.6 L247 173.1 L251.2 173.1 L255.4 173.9 L259.6 175.5 L263.9 178.1 L268.1 181.9 L272.3 187 L276.5 193.7"/>
  <path class="fig-line fig-focus" d="M23.5 264 L27.7 258.4 L31.9 249.4 L36.1 242.2 L40.4 236.4 L44.6 231.9 L48.8 228.4 L53 225.8 L57.2 224 L61.5 222.6 L65.7 221.7 L69.9 221.1 L74.1 220.7 L78.3 220.4 L82.5 220.2 L86.8 219.9 L91 219.5 L95.2 219.1 L99.4 218.5 L103.6 217.7 L107.8 216.8 L112 215.6 L116.3 214.3 L120.5 212.8 L124.7 211.2 L128.9 209.4 L133.1 207.6 L137.3 205.6 L141.6 203.6 L145.8 201.6 L150 199.5 L154.2 197.6 L158.4 195.7 L162.6 193.9 L166.9 192.3 L171.1 190.8 L175.3 189.6 L179.5 188.6 L183.7 187.8 L188 187.2 L192.2 187 L196.4 186.9 L200.6 187.1 L204.8 187.6 L209 188.2 L213.2 189 L217.5 189.9 L221.7 190.9 L225.9 191.8 L230.1 192.6 L234.3 193.3 L238.5 193.6 L242.8 193.5 L247 192.7 L251.2 191.3 L255.4 188.9 L259.6 185.4 L263.9 180.6 L268.1 174.2 L272.3 166 L276.5 164"/>
  <path class="fig-line fig-focus" d="M23.5 246.9 L27.7 248.9 L31.9 250 L36.1 250.3 L40.4 249.8 L44.6 248.8 L48.8 247.3 L53 245.4 L57.2 243.2 L61.5 240.7 L65.7 238.1 L69.9 235.3 L74.1 232.5 L78.3 229.6 L82.5 226.7 L86.8 223.9 L91 221.1 L95.2 218.5 L99.4 215.9 L103.6 213.5 L107.8 211.2 L112 209.1 L116.3 207.1 L120.5 205.3 L124.7 203.6 L128.9 202.1 L133.1 200.6 L137.3 199.4 L141.6 198.2 L145.8 197.1 L150 196.1 L154.2 195.2 L158.4 194.3 L162.6 193.5 L166.9 192.6 L171.1 191.9 L175.3 191.1 L179.5 190.3 L183.7 189.5 L188 188.6 L192.2 187.7 L196.4 186.8 L200.6 185.9 L204.8 184.9 L209 183.9 L213.2 182.9 L217.5 181.9 L221.7 180.9 L225.9 179.9 L230.1 179 L234.3 178.2 L238.5 177.6 L242.8 177.1 L247 176.9 L251.2 177 L255.4 177.5 L259.6 178.4 L263.9 179.8 L268.1 181.8 L272.3 184.5 L276.5 188"/>
  <path class="fig-line" d="M239 173.8 H245 M242 173.8 V193.5 M239 193.5 H245"/>
  <text class="fig-text" x="234" y="226.5" text-anchor="end">16 apart</text>
  <path class="fig-line" d="M232 215.5 L241 189.7"/>
</svg>
```

```html figure=darts
<svg viewBox="0 0 300 258" role="img" aria-label="Four dartboards. The centre of each is the true price of one house, and each of five crosses is the prediction of a model trained on a different training set. Low bias and low variance: the crosses are tight on the centre, the aim. Low bias and high variance: the crosses are scattered widely around the centre, an overfit. High bias and low variance: the crosses are tight but off to one side, an underfit. High bias and high variance: scattered and off to one side.">
  <style>.darts-ring { fill: none; } .darts-c { fill: var(--muted); } .darts-x { fill: none; stroke: var(--accent); stroke-width: 1.8; }</style>
  <circle class="fig-line darts-ring" cx="78" cy="44" r="34"/>
  <circle class="fig-line darts-ring" cx="78" cy="44" r="22"/>
  <circle class="fig-line darts-ring" cx="78" cy="44" r="10"/>
  <circle class="darts-c" cx="78" cy="44" r="2"/>
  <path class="darts-x" d="M71 43.3 L77 49.3 M71 49.3 L77 43.3 M76.6 40.7 L82.6 46.7 M76.6 46.7 L82.6 40.7 M71.6 44.5 L77.6 50.5 M71.6 50.5 L77.6 44.5 M78.7 41.1 L84.7 47.1 M78.7 47.1 L84.7 41.1 M75.1 37.8 L81.1 43.8 M75.1 43.8 L81.1 37.8"/>
  <text class="fig-text" x="78" y="94" text-anchor="middle">the aim</text>
  <text class="fig-note" x="78" y="108" text-anchor="middle">low bias,</text>
  <text class="fig-note" x="78" y="122" text-anchor="middle">low variance</text>
  <circle class="fig-line darts-ring" cx="222" cy="44" r="34"/>
  <circle class="fig-line darts-ring" cx="222" cy="44" r="22"/>
  <circle class="fig-line darts-ring" cx="222" cy="44" r="10"/>
  <circle class="darts-c" cx="222" cy="44" r="2"/>
  <path class="darts-x" d="M202 30 L208 36 M202 36 L208 30 M233 25 L239 31 M233 31 L239 25 M239 49 L245 55 M239 55 L245 49 M213 60 L219 66 M213 66 L219 60 M208 41 L214 47 M208 47 L214 41"/>
  <text class="fig-text" x="222" y="94" text-anchor="middle">overfit</text>
  <text class="fig-note" x="222" y="108" text-anchor="middle">low bias,</text>
  <text class="fig-note" x="222" y="122" text-anchor="middle">high variance</text>
  <circle class="fig-line darts-ring" cx="78" cy="168" r="34"/>
  <circle class="fig-line darts-ring" cx="78" cy="168" r="22"/>
  <circle class="fig-line darts-ring" cx="78" cy="168" r="10"/>
  <circle class="darts-c" cx="78" cy="168" r="2"/>
  <path class="darts-x" d="M97.4 150.4 L103.4 156.4 M97.4 156.4 L103.4 150.4 M87.9 155.8 L93.9 161.8 M87.9 161.8 L93.9 155.8 M91.4 152.6 L97.4 158.6 M91.4 158.6 L97.4 152.6 M90.1 151.8 L96.1 157.8 M90.1 157.8 L96.1 151.8 M96.4 148.8 L102.4 154.8 M96.4 154.8 L102.4 148.8"/>
  <text class="fig-text" x="78" y="218" text-anchor="middle">underfit</text>
  <text class="fig-note" x="78" y="232" text-anchor="middle">high bias,</text>
  <text class="fig-note" x="78" y="246" text-anchor="middle">low variance</text>
  <circle class="fig-line darts-ring" cx="222" cy="168" r="34"/>
  <circle class="fig-line darts-ring" cx="222" cy="168" r="22"/>
  <circle class="fig-line darts-ring" cx="222" cy="168" r="10"/>
  <circle class="darts-c" cx="222" cy="168" r="2"/>
  <path class="darts-x" d="M217 143 L223 149 M217 149 L223 143 M248 138 L254 144 M248 144 L254 138 M254 162 L260 168 M254 168 L260 162 M228 173 L234 179 M228 179 L234 173 M223 154 L229 160 M223 160 L229 154"/>
  <text class="fig-text" x="222" y="218" text-anchor="middle">both wrong</text>
  <text class="fig-note" x="222" y="232" text-anchor="middle">high bias,</text>
  <text class="fig-note" x="222" y="246" text-anchor="middle">high variance</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 202" role="img" aria-label="Training error and validation error of the house model for polynomial degrees 1 to 5. Training error falls all the way: 5.5, 3, 2.2, 1.5, 0. Validation error falls from 6 at degree 1 to its lowest, 3.7, at degree 2, then rises: 4.4, 6 and 7.6. Degree 1 is marked underfit and degree 5 overfit, where the gap between the two errors is widest.">
  <style>.curves-train { stroke-dasharray: 5 4; } .curves-trdot { fill: var(--muted); } .curves-tedot { fill: var(--accent); } .curves-best { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 150 H272 M36 150 V20"/>
  <path class="fig-line" d="M32 117.5 H36"/>
  <text class="fig-note" x="28" y="121.5" text-anchor="end">2</text>
  <path class="fig-line" d="M32 85 H36"/>
  <text class="fig-note" x="28" y="89" text-anchor="end">4</text>
  <path class="fig-line" d="M32 52.5 H36"/>
  <text class="fig-note" x="28" y="56.5" text-anchor="end">6</text>
  <path class="fig-line" d="M32 20 H36"/>
  <text class="fig-note" x="28" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="28" y="154" text-anchor="end">0</text>
  <path class="fig-line" d="M55.7 150 V154"/>
  <text class="fig-note" x="55.7" y="166" text-anchor="middle">1</text>
  <path class="fig-line" d="M104.8 150 V154"/>
  <text class="fig-note" x="104.8" y="166" text-anchor="middle">2</text>
  <path class="fig-line" d="M154 150 V154"/>
  <text class="fig-note" x="154" y="166" text-anchor="middle">3</text>
  <path class="fig-line" d="M203.2 150 V154"/>
  <text class="fig-note" x="203.2" y="166" text-anchor="middle">4</text>
  <path class="fig-line" d="M252.3 150 V154"/>
  <text class="fig-note" x="252.3" y="166" text-anchor="middle">5</text>
  <text class="fig-note" x="42" y="14">error (RMSE)</text>
  <text class="fig-note" x="154" y="182" text-anchor="middle">degree of the polynomial</text>
  <text class="fig-note" x="55.7" y="196" text-anchor="middle">underfit</text>
  <text class="fig-note" x="252.3" y="196" text-anchor="middle">overfit</text>
  <path class="fig-line curves-train" d="M55.7 59.9 L104.8 101.7 L154 113.9 L203.2 125.3 L252.3 150"/>
  <path class="fig-line fig-focus" d="M55.7 52 L104.8 89.2 L154 78.1 L203.2 53.3 L252.3 26.5"/>
  <circle class="curves-trdot" cx="55.7" cy="59.9" r="3"/>
  <circle class="curves-tedot" cx="55.7" cy="52" r="3"/>
  <circle class="curves-trdot" cx="104.8" cy="101.7" r="3"/>
  <circle class="curves-tedot" cx="104.8" cy="89.2" r="3"/>
  <circle class="curves-trdot" cx="154" cy="113.9" r="3"/>
  <circle class="curves-tedot" cx="154" cy="78.1" r="3"/>
  <circle class="curves-trdot" cx="203.2" cy="125.3" r="3"/>
  <circle class="curves-tedot" cx="203.2" cy="53.3" r="3"/>
  <circle class="curves-trdot" cx="252.3" cy="150" r="3"/>
  <circle class="curves-tedot" cx="252.3" cy="26.5" r="3"/>
  <circle class="curves-best" cx="104.8" cy="89.2" r="7"/>
  <text class="fig-text" x="98.8" y="45.2">lowest</text>
  <text class="fig-text" x="98.8" y="59.2">validation</text>
  <path class="fig-line" d="M104.8 63.2 V80.2"/>
  <text class="fig-text" x="213" y="31.4" text-anchor="end">validation</text>
  <text class="fig-note" x="158.9" y="131.9" text-anchor="middle">training</text>
  <path class="fig-line" d="M261.3 26.5 H267.3 M264.3 26.5 V150 M261.3 150 H267.3"/>
  <text class="fig-note" x="258.3" y="91.5" text-anchor="end">gap</text>
</svg>
```

```html figure=more
<svg viewBox="0 0 300 322" role="img" aria-label="A polynomial of degree 5 fitted to 6, 15 and 100 houses drawn from the same dashed pattern. With 6 houses the curve wiggles through every dot and is off the pattern by 4.3 lakhs on average. With 15 it is off by 2.5. With 100 it lies almost on the pattern, off by 0.7.">
  <style>.more-dot { fill: var(--fg); } .more-true { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M12 98 H188 M12 98 V10"/>
  <path class="fig-line more-true" d="M19.3 88.2 L22 86.1 L24.7 84.1 L27.4 82.1 L30.1 80.1 L32.8 78.1 L35.5 76.2 L38.2 74.3 L40.8 72.5 L43.5 70.7 L46.2 68.9 L48.9 67.2 L51.6 65.5 L54.3 63.8 L57 62.2 L59.7 60.6 L62.4 59.1 L65 57.6 L67.7 56.1 L70.4 54.7 L73.1 53.3 L75.8 51.9 L78.5 50.6 L81.2 49.3 L83.9 48.1 L86.6 46.9 L89.2 45.7 L91.9 44.5 L94.6 43.4 L97.3 42.4 L100 41.3 L102.7 40.4 L105.4 39.4 L108.1 38.5 L110.8 37.6 L113.4 36.8 L116.1 36 L118.8 35.2 L121.5 34.5 L124.2 33.8 L126.9 33.1 L129.6 32.5 L132.3 31.9 L135 31.4 L137.6 30.9 L140.3 30.4 L143 29.9 L145.7 29.6 L148.4 29.2 L151.1 28.9 L153.8 28.6 L156.5 28.3 L159.2 28.1 L161.8 27.9 L164.5 27.8 L167.2 27.7 L169.9 27.6 L172.6 27.6 L175.3 27.6 L178 27.7 L180.7 27.7"/>
  <path class="fig-line fig-focus" d="M26.7 84.8 L29.1 83.4 L31.6 81.6 L34 79.6 L36.4 77.4 L38.9 75.1 L41.3 72.6 L43.8 70.1 L46.2 67.6 L48.7 65.2 L51.1 62.8 L53.6 60.6 L56 58.4 L58.4 56.4 L60.9 54.5 L63.3 52.8 L65.8 51.2 L68.2 49.8 L70.7 48.6 L73.1 47.5 L75.6 46.5 L78 45.7 L80.4 45.1 L82.9 44.5 L85.3 44.1 L87.8 43.7 L90.2 43.5 L92.7 43.2 L95.1 43.1 L97.6 42.9 L100 42.7 L102.4 42.5 L104.9 42.3 L107.3 42 L109.8 41.7 L112.2 41.3 L114.7 40.8 L117.1 40.2 L119.6 39.5 L122 38.6 L124.4 37.7 L126.9 36.6 L129.3 35.4 L131.8 34.1 L134.2 32.7 L136.7 31.3 L139.1 29.7 L141.6 28.1 L144 26.5 L146.4 24.9 L148.9 23.3 L151.3 21.9 L153.8 20.6 L156.2 19.5 L158.7 18.6 L161.1 18.1 L163.6 18 L166 18.3 L168.4 19.2 L170.9 20.8 L173.3 23.2"/>
  <g data-count="6">
    <circle class="more-dot" cx="26.7" cy="84.8" r="3.5" data-item/>
    <circle class="more-dot" cx="56" cy="58.4" r="3.5" data-item/>
    <circle class="more-dot" cx="85.3" cy="44.1" r="3.5" data-item/>
    <circle class="more-dot" cx="114.7" cy="40.8" r="3.5" data-item/>
    <circle class="more-dot" cx="144" cy="26.5" r="3.5" data-item/>
    <circle class="more-dot" cx="173.3" cy="23.2" r="3.5" data-item/>
  </g>
  <text class="fig-text" x="200" y="28">6 houses</text>
  <text class="fig-note" x="200" y="50">off the pattern</text>
  <text class="fig-note" x="200" y="66">by 4.3</text>
  <path class="fig-line" d="M12 204 H188 M12 204 V116"/>
  <path class="fig-line more-true" d="M19.3 194.2 L22 192.1 L24.7 190.1 L27.4 188.1 L30.1 186.1 L32.8 184.1 L35.5 182.2 L38.2 180.3 L40.8 178.5 L43.5 176.7 L46.2 174.9 L48.9 173.2 L51.6 171.5 L54.3 169.8 L57 168.2 L59.7 166.6 L62.4 165.1 L65 163.6 L67.7 162.1 L70.4 160.7 L73.1 159.3 L75.8 157.9 L78.5 156.6 L81.2 155.3 L83.9 154.1 L86.6 152.9 L89.2 151.7 L91.9 150.5 L94.6 149.4 L97.3 148.4 L100 147.3 L102.7 146.4 L105.4 145.4 L108.1 144.5 L110.8 143.6 L113.4 142.8 L116.1 142 L118.8 141.2 L121.5 140.5 L124.2 139.8 L126.9 139.1 L129.6 138.5 L132.3 137.9 L135 137.4 L137.6 136.9 L140.3 136.4 L143 135.9 L145.7 135.6 L148.4 135.2 L151.1 134.9 L153.8 134.6 L156.5 134.3 L159.2 134.1 L161.8 133.9 L164.5 133.8 L167.2 133.7 L169.9 133.6 L172.6 133.6 L175.3 133.6 L178 133.7 L180.7 133.7"/>
  <path class="fig-line fig-focus" d="M26.7 187 L29.1 183.5 L31.6 180.6 L34 178.1 L36.4 176.1 L38.9 174.5 L41.3 173.1 L43.8 171.9 L46.2 170.9 L48.7 170.1 L51.1 169.3 L53.6 168.6 L56 167.9 L58.4 167.3 L60.9 166.6 L63.3 165.9 L65.8 165.1 L68.2 164.3 L70.7 163.4 L73.1 162.5 L75.6 161.5 L78 160.4 L80.4 159.2 L82.9 158 L85.3 156.7 L87.8 155.4 L90.2 154 L92.7 152.6 L95.1 151.2 L97.6 149.8 L100 148.4 L102.4 147 L104.9 145.6 L107.3 144.3 L109.8 143.1 L112.2 141.9 L114.7 140.8 L117.1 139.8 L119.6 138.8 L122 138 L124.4 137.3 L126.9 136.7 L129.3 136.2 L131.8 135.8 L134.2 135.5 L136.7 135.3 L139.1 135.2 L141.6 135.2 L144 135.2 L146.4 135.2 L148.9 135.2 L151.3 135.2 L153.8 135.1 L156.2 134.9 L158.7 134.5 L161.1 133.9 L163.6 133.1 L166 131.9 L168.4 130.4 L170.9 128.3 L173.3 125.7"/>
  <g data-count="15">
    <circle class="more-dot" cx="29.6" cy="182" r="2.5" data-item/>
    <circle class="more-dot" cx="44.3" cy="174.3" r="2.5" data-item/>
    <circle class="more-dot" cx="64.8" cy="166.6" r="2.5" data-item/>
    <circle class="more-dot" cx="67.7" cy="158.9" r="2.5" data-item/>
    <circle class="more-dot" cx="73.6" cy="163.3" r="2.5" data-item/>
    <circle class="more-dot" cx="82.4" cy="157.8" r="2.5" data-item/>
    <circle class="more-dot" cx="100" cy="150.1" r="2.5" data-item/>
    <circle class="more-dot" cx="102.9" cy="150.1" r="2.5" data-item/>
    <circle class="more-dot" cx="123.5" cy="135.8" r="2.5" data-item/>
    <circle class="more-dot" cx="129.3" cy="134.7" r="2.5" data-item/>
    <circle class="more-dot" cx="135.2" cy="133.6" r="2.5" data-item/>
    <circle class="more-dot" cx="138.1" cy="132.5" r="2.5" data-item/>
    <circle class="more-dot" cx="144" cy="139.1" r="2.5" data-item/>
    <circle class="more-dot" cx="149.9" cy="136.9" r="2.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="130.3" r="2.5" data-item/>
  </g>
  <text class="fig-text" x="200" y="134">15 houses</text>
  <text class="fig-note" x="200" y="156">off the pattern</text>
  <text class="fig-note" x="200" y="172">by 2.5</text>
  <path class="fig-line" d="M12 310 H188 M12 310 V222"/>
  <path class="fig-line more-true" d="M19.3 300.2 L22 298.1 L24.7 296.1 L27.4 294.1 L30.1 292.1 L32.8 290.1 L35.5 288.2 L38.2 286.3 L40.8 284.5 L43.5 282.7 L46.2 280.9 L48.9 279.2 L51.6 277.5 L54.3 275.8 L57 274.2 L59.7 272.6 L62.4 271.1 L65 269.6 L67.7 268.1 L70.4 266.7 L73.1 265.3 L75.8 263.9 L78.5 262.6 L81.2 261.3 L83.9 260.1 L86.6 258.9 L89.2 257.7 L91.9 256.5 L94.6 255.4 L97.3 254.4 L100 253.3 L102.7 252.4 L105.4 251.4 L108.1 250.5 L110.8 249.6 L113.4 248.8 L116.1 248 L118.8 247.2 L121.5 246.5 L124.2 245.8 L126.9 245.1 L129.6 244.5 L132.3 243.9 L135 243.4 L137.6 242.9 L140.3 242.4 L143 241.9 L145.7 241.6 L148.4 241.2 L151.1 240.9 L153.8 240.6 L156.5 240.3 L159.2 240.1 L161.8 239.9 L164.5 239.8 L167.2 239.7 L169.9 239.6 L172.6 239.6 L175.3 239.6 L178 239.7 L180.7 239.7"/>
  <path class="fig-line fig-focus" d="M26.7 298 L29.1 295.3 L31.6 292.8 L34 290.4 L36.4 288.1 L38.9 286 L41.3 284 L43.8 282.1 L46.2 280.3 L48.7 278.6 L51.1 277 L53.6 275.5 L56 274 L58.4 272.6 L60.9 271.3 L63.3 270 L65.8 268.8 L68.2 267.6 L70.7 266.4 L73.1 265.3 L75.6 264.2 L78 263.1 L80.4 262.1 L82.9 261.1 L85.3 260.1 L87.8 259.1 L90.2 258.1 L92.7 257.2 L95.1 256.2 L97.6 255.3 L100 254.4 L102.4 253.5 L104.9 252.7 L107.3 251.8 L109.8 251 L112.2 250.2 L114.7 249.3 L117.1 248.6 L119.6 247.8 L122 247.1 L124.4 246.3 L126.9 245.6 L129.3 245 L131.8 244.4 L134.2 243.8 L136.7 243.2 L139.1 242.7 L141.6 242.2 L144 241.7 L146.4 241.3 L148.9 241 L151.3 240.7 L153.8 240.5 L156.2 240.3 L158.7 240.1 L161.1 240.1 L163.6 240.1 L166 240.1 L168.4 240.3 L170.9 240.5 L173.3 240.7"/>
  <g data-count="100">
    <circle class="more-dot" cx="26.7" cy="299" r="1.5" data-item/>
    <circle class="more-dot" cx="29.6" cy="294.6" r="1.5" data-item/>
    <circle class="more-dot" cx="32.5" cy="286.9" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="291.3" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="284.7" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="291.3" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="284.7" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="290.2" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="290.2" r="1.5" data-item/>
    <circle class="more-dot" cx="35.5" cy="291.3" r="1.5" data-item/>
    <circle class="more-dot" cx="38.4" cy="289.1" r="1.5" data-item/>
    <circle class="more-dot" cx="41.3" cy="285.8" r="1.5" data-item/>
    <circle class="more-dot" cx="44.3" cy="280.3" r="1.5" data-item/>
    <circle class="more-dot" cx="44.3" cy="284.7" r="1.5" data-item/>
    <circle class="more-dot" cx="47.2" cy="278.1" r="1.5" data-item/>
    <circle class="more-dot" cx="50.1" cy="274.8" r="1.5" data-item/>
    <circle class="more-dot" cx="53.1" cy="281.4" r="1.5" data-item/>
    <circle class="more-dot" cx="53.1" cy="273.7" r="1.5" data-item/>
    <circle class="more-dot" cx="56" cy="279.2" r="1.5" data-item/>
    <circle class="more-dot" cx="58.9" cy="269.3" r="1.5" data-item/>
    <circle class="more-dot" cx="58.9" cy="277" r="1.5" data-item/>
    <circle class="more-dot" cx="58.9" cy="275.9" r="1.5" data-item/>
    <circle class="more-dot" cx="58.9" cy="269.3" r="1.5" data-item/>
    <circle class="more-dot" cx="61.9" cy="267.1" r="1.5" data-item/>
    <circle class="more-dot" cx="64.8" cy="266" r="1.5" data-item/>
    <circle class="more-dot" cx="64.8" cy="272.6" r="1.5" data-item/>
    <circle class="more-dot" cx="64.8" cy="267.1" r="1.5" data-item/>
    <circle class="more-dot" cx="67.7" cy="266" r="1.5" data-item/>
    <circle class="more-dot" cx="70.7" cy="263.8" r="1.5" data-item/>
    <circle class="more-dot" cx="70.7" cy="262.7" r="1.5" data-item/>
    <circle class="more-dot" cx="73.6" cy="268.2" r="1.5" data-item/>
    <circle class="more-dot" cx="73.6" cy="261.6" r="1.5" data-item/>
    <circle class="more-dot" cx="73.6" cy="261.6" r="1.5" data-item/>
    <circle class="more-dot" cx="76.5" cy="261.6" r="1.5" data-item/>
    <circle class="more-dot" cx="76.5" cy="261.6" r="1.5" data-item/>
    <circle class="more-dot" cx="76.5" cy="268.2" r="1.5" data-item/>
    <circle class="more-dot" cx="85.3" cy="261.6" r="1.5" data-item/>
    <circle class="more-dot" cx="85.3" cy="261.6" r="1.5" data-item/>
    <circle class="more-dot" cx="85.3" cy="262.7" r="1.5" data-item/>
    <circle class="more-dot" cx="85.3" cy="263.8" r="1.5" data-item/>
    <circle class="more-dot" cx="88.3" cy="256.1" r="1.5" data-item/>
    <circle class="more-dot" cx="91.2" cy="259.4" r="1.5" data-item/>
    <circle class="more-dot" cx="94.1" cy="258.3" r="1.5" data-item/>
    <circle class="more-dot" cx="97.1" cy="258.3" r="1.5" data-item/>
    <circle class="more-dot" cx="97.1" cy="259.4" r="1.5" data-item/>
    <circle class="more-dot" cx="97.1" cy="257.2" r="1.5" data-item/>
    <circle class="more-dot" cx="97.1" cy="259.4" r="1.5" data-item/>
    <circle class="more-dot" cx="97.1" cy="251.7" r="1.5" data-item/>
    <circle class="more-dot" cx="97.1" cy="250.6" r="1.5" data-item/>
    <circle class="more-dot" cx="100" cy="248.4" r="1.5" data-item/>
    <circle class="more-dot" cx="100" cy="257.2" r="1.5" data-item/>
    <circle class="more-dot" cx="102.9" cy="257.2" r="1.5" data-item/>
    <circle class="more-dot" cx="102.9" cy="257.2" r="1.5" data-item/>
    <circle class="more-dot" cx="105.9" cy="249.5" r="1.5" data-item/>
    <circle class="more-dot" cx="105.9" cy="247.3" r="1.5" data-item/>
    <circle class="more-dot" cx="105.9" cy="253.9" r="1.5" data-item/>
    <circle class="more-dot" cx="111.7" cy="246.2" r="1.5" data-item/>
    <circle class="more-dot" cx="111.7" cy="252.8" r="1.5" data-item/>
    <circle class="more-dot" cx="111.7" cy="253.9" r="1.5" data-item/>
    <circle class="more-dot" cx="111.7" cy="253.9" r="1.5" data-item/>
    <circle class="more-dot" cx="111.7" cy="247.3" r="1.5" data-item/>
    <circle class="more-dot" cx="111.7" cy="246.2" r="1.5" data-item/>
    <circle class="more-dot" cx="114.7" cy="251.7" r="1.5" data-item/>
    <circle class="more-dot" cx="114.7" cy="244" r="1.5" data-item/>
    <circle class="more-dot" cx="117.6" cy="251.7" r="1.5" data-item/>
    <circle class="more-dot" cx="117.6" cy="245.1" r="1.5" data-item/>
    <circle class="more-dot" cx="120.5" cy="250.6" r="1.5" data-item/>
    <circle class="more-dot" cx="126.4" cy="242.9" r="1.5" data-item/>
    <circle class="more-dot" cx="126.4" cy="249.5" r="1.5" data-item/>
    <circle class="more-dot" cx="129.3" cy="239.6" r="1.5" data-item/>
    <circle class="more-dot" cx="132.3" cy="240.7" r="1.5" data-item/>
    <circle class="more-dot" cx="132.3" cy="248.4" r="1.5" data-item/>
    <circle class="more-dot" cx="135.2" cy="246.2" r="1.5" data-item/>
    <circle class="more-dot" cx="135.2" cy="239.6" r="1.5" data-item/>
    <circle class="more-dot" cx="135.2" cy="245.1" r="1.5" data-item/>
    <circle class="more-dot" cx="135.2" cy="245.1" r="1.5" data-item/>
    <circle class="more-dot" cx="141.1" cy="244" r="1.5" data-item/>
    <circle class="more-dot" cx="144" cy="244" r="1.5" data-item/>
    <circle class="more-dot" cx="146.9" cy="238.5" r="1.5" data-item/>
    <circle class="more-dot" cx="146.9" cy="238.5" r="1.5" data-item/>
    <circle class="more-dot" cx="146.9" cy="239.6" r="1.5" data-item/>
    <circle class="more-dot" cx="146.9" cy="239.6" r="1.5" data-item/>
    <circle class="more-dot" cx="152.8" cy="245.1" r="1.5" data-item/>
    <circle class="more-dot" cx="155.7" cy="237.4" r="1.5" data-item/>
    <circle class="more-dot" cx="155.7" cy="242.9" r="1.5" data-item/>
    <circle class="more-dot" cx="158.7" cy="244" r="1.5" data-item/>
    <circle class="more-dot" cx="158.7" cy="235.2" r="1.5" data-item/>
    <circle class="more-dot" cx="158.7" cy="244" r="1.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="235.2" r="1.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="235.2" r="1.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="241.8" r="1.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="241.8" r="1.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="241.8" r="1.5" data-item/>
    <circle class="more-dot" cx="167.5" cy="244" r="1.5" data-item/>
    <circle class="more-dot" cx="170.4" cy="241.8" r="1.5" data-item/>
    <circle class="more-dot" cx="170.4" cy="242.9" r="1.5" data-item/>
    <circle class="more-dot" cx="170.4" cy="236.3" r="1.5" data-item/>
    <circle class="more-dot" cx="173.3" cy="242.9" r="1.5" data-item/>
    <circle class="more-dot" cx="173.3" cy="237.4" r="1.5" data-item/>
    <circle class="more-dot" cx="173.3" cy="241.8" r="1.5" data-item/>
  </g>
  <text class="fig-text" x="200" y="240">100 houses</text>
  <text class="fig-note" x="200" y="262">off the pattern</text>
  <text class="fig-note" x="200" y="278">by 0.7</text>
</svg>
```

```html figure=learning
<svg viewBox="0 0 300 306" role="img" aria-label="Two charts of error against the number of houses in the training set, from 0 to 80. Degree 1, lower order: the training error rises and the validation error falls until they are close by about 30 houses, and they end near 4.8 and 4.9. Degree 5, higher order: the training error is 0 up to 6 houses and rises to 3.0; the validation error is off the chart below 15 houses and falls to 3.2, lower than the degree 1 model reaches. Both charts are averages over many simulated training sets.">
  <style>.learning-train { stroke-dasharray: 5 4; }</style>
  <text class="fig-text" x="36" y="18">degree 1, lower order</text>
  <path class="fig-line" d="M36 120 H242 M36 120 V28"/>
  <path class="fig-line" d="M32 74 H36"/>
  <text class="fig-note" x="28" y="78" text-anchor="end">4</text>
  <path class="fig-line" d="M32 28 H36"/>
  <text class="fig-note" x="28" y="32" text-anchor="end">8</text>
  <path class="fig-line" d="M87.5 120 V124"/>
  <text class="fig-note" x="87.5" y="136" text-anchor="middle">20</text>
  <path class="fig-line" d="M139 120 V124"/>
  <text class="fig-note" x="139" y="136" text-anchor="middle">40</text>
  <path class="fig-line" d="M190.5 120 V124"/>
  <text class="fig-note" x="190.5" y="136" text-anchor="middle">60</text>
  <path class="fig-line" d="M242 120 V124"/>
  <text class="fig-note" x="242" y="136" text-anchor="middle">80</text>
  <path class="fig-line learning-train" d="M41.2 120 L43.7 98.2 L46.3 88.5 L48.9 83.2 L51.5 79.5 L54 77.1 L56.6 75.2 L59.2 73.8 L61.8 72.7 L64.3 71.9 L66.9 71.2 L69.5 70.6 L72.1 70.1 L74.6 69.6 L77.2 69.3 L79.8 68.9 L82.4 68.6 L84.9 68.4 L87.5 68.1 L92.7 67.8 L100.4 67.3 L113.3 66.8 L126.1 66.4 L139 66.1 L164.8 65.7 L190.5 65.4 L216.3 65.3 L242 65.1"/>
  <path class="fig-line fig-focus" d="M44.9 28 L46.3 37.5 L48.9 44.5 L51.5 48.9 L54 51.6 L56.6 53.6 L59.2 55.1 L61.8 56.2 L64.3 57.1 L66.9 57.8 L69.5 58.3 L72.1 58.8 L74.6 59.2 L77.2 59.6 L79.8 59.9 L82.4 60.2 L84.9 60.4 L87.5 60.6 L92.7 61 L100.4 61.4 L113.3 61.8 L126.1 62.2 L139 62.4 L164.8 62.8 L190.5 63 L216.3 63.2 L242 63.3"/>
  <text class="fig-text" x="113.2" y="52.1">validation</text>
  <text class="fig-note" x="113.2" y="83.2">training</text>
  <text class="fig-note" x="246" y="68">4.9, 4.8</text>
  <text class="fig-text" x="36" y="160">degree 5, higher order</text>
  <path class="fig-line" d="M36 262 H242 M36 262 V170"/>
  <path class="fig-line" d="M32 216 H36"/>
  <text class="fig-note" x="28" y="220" text-anchor="end">4</text>
  <path class="fig-line" d="M32 170 H36"/>
  <text class="fig-note" x="28" y="174" text-anchor="end">8</text>
  <path class="fig-line" d="M87.5 262 V266"/>
  <text class="fig-note" x="87.5" y="278" text-anchor="middle">20</text>
  <path class="fig-line" d="M139 262 V266"/>
  <text class="fig-note" x="139" y="278" text-anchor="middle">40</text>
  <path class="fig-line" d="M190.5 262 V266"/>
  <text class="fig-note" x="190.5" y="278" text-anchor="middle">60</text>
  <path class="fig-line" d="M242 262 V266"/>
  <text class="fig-note" x="242" y="278" text-anchor="middle">80</text>
  <path class="fig-line learning-train" d="M51.5 262 L54 250.9 L56.6 245.7 L59.2 242.5 L61.8 240.3 L64.3 238.6 L66.9 237.3 L69.5 236.3 L72.1 235.4 L74.6 234.6 L77.2 234 L79.8 233.5 L82.4 233 L84.9 232.6 L87.5 232.3 L92.7 231.7 L100.4 230.9 L113.3 230.1 L126.1 229.5 L139 229.1 L164.8 228.5 L190.5 228.1 L216.3 227.8 L242 227.6"/>
  <path class="fig-line fig-focus" d="M75.5 170 L77.2 177.1 L79.8 192 L82.4 198.7 L84.9 204.1 L87.5 207.1 L92.7 211.5 L100.4 215.6 L113.3 219.5 L126.1 221.2 L139 222.3 L164.8 223.4 L190.5 224 L216.3 224.4 L242 224.7"/>
  <text class="fig-text" x="97.8" y="203.3">validation</text>
  <text class="fig-note" x="113.2" y="245.9">training</text>
  <text class="fig-note" x="246" y="230.3">3.2, 3.0</text>
  <text class="fig-note" x="242" y="298" text-anchor="end">houses in the training set</text>
</svg>
```

```html figure=stop
<svg viewBox="0 0 300 190" role="img" aria-label="Training error and validation error of the degree 5 model over 2,000 iterations of gradient descent. Both fall fast at first. The training error keeps falling slowly, to 1.3. The validation error reaches its lowest, 5.4, at about iteration 200, marked stop here, then rises slowly to 6.">
  <style>.stop-train { stroke-dasharray: 5 4; } .stop-at { stroke-dasharray: 2 3; } .stop-best { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M36 150 H272 M36 150 V20"/>
  <path class="fig-line" d="M32 117.5 H36"/>
  <text class="fig-note" x="28" y="121.5" text-anchor="end">2</text>
  <path class="fig-line" d="M32 85 H36"/>
  <text class="fig-note" x="28" y="89" text-anchor="end">4</text>
  <path class="fig-line" d="M32 52.5 H36"/>
  <text class="fig-note" x="28" y="56.5" text-anchor="end">6</text>
  <path class="fig-line" d="M32 20 H36"/>
  <text class="fig-note" x="28" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="28" y="154" text-anchor="end">0</text>
  <path class="fig-line" d="M95 150 V154"/>
  <text class="fig-note" x="95" y="166" text-anchor="middle">500</text>
  <path class="fig-line" d="M154 150 V154"/>
  <text class="fig-note" x="154" y="166" text-anchor="middle">1,000</text>
  <path class="fig-line" d="M213 150 V154"/>
  <text class="fig-note" x="213" y="166" text-anchor="middle">1,500</text>
  <path class="fig-line" d="M272 150 V154"/>
  <text class="fig-note" x="272" y="166" text-anchor="middle">2,000</text>
  <text class="fig-note" x="42" y="14">error (RMSE)</text>
  <text class="fig-note" x="272" y="182" text-anchor="end">iterations of gradient descent</text>
  <path class="fig-line stop-train" d="M37.7 20 L37.8 27.3 L37.9 35.1 L38 42.3 L38.1 48.9 L38.2 55 L38.4 60.6 L38.5 65.8 L38.6 70.5 L38.7 74.8 L38.8 78.7 L39 82.3 L39.1 85.6 L39.2 88.5 L39.3 91.3 L39.4 93.7 L39.5 96 L39.7 98 L39.8 99.8 L39.9 101.5 L40 103 L40.1 104.4 L40.2 105.6 L40.4 106.7 L40.5 107.7 L40.6 108.6 L40.7 109.5 L40.8 110.2 L41 110.9 L41.1 111.5 L41.2 112.1 L41.3 112.6 L41.4 113.1 L41.5 113.5 L41.7 113.9 L41.8 114.3 L41.9 114.6 L42 115 L42.1 115.3 L42.3 115.6 L42.4 115.8 L42.5 116.1 L42.6 116.3 L42.7 116.5 L42.8 116.7 L43 116.9 L43.1 117.1 L43.2 117.3 L43.3 117.5 L43.4 117.6 L43.6 117.8 L43.7 118 L43.8 118.1 L43.9 118.3 L44 118.4 L44.1 118.5 L44.3 118.7 L44.4 118.8 L44.5 118.9 L44.6 119 L44.7 119.1 L44.9 119.2 L45 119.3 L45.1 119.4 L45.2 119.5 L45.3 119.6 L45.4 119.7 L45.6 119.8 L45.7 119.9 L45.8 120 L45.9 120.1 L46 120.2 L46.1 120.2 L46.3 120.3 L46.4 120.4 L46.5 120.5 L46.6 120.5 L46.7 120.6 L46.9 120.7 L47 120.7 L47.1 120.8 L47.2 120.9 L47.3 120.9 L47.4 121 L47.6 121 L47.7 121.1 L47.8 121.2 L50.8 122.2 L53.7 122.7 L56.6 123 L59.6 123.3 L62.5 123.5 L65.5 123.6 L68.5 123.8 L71.4 123.9 L74.3 124 L77.3 124.2 L80.2 124.3 L83.2 124.4 L86.2 124.5 L89.1 124.6 L92 124.7 L95 124.9 L98 125 L100.9 125.1 L103.8 125.2 L106.8 125.3 L109.8 125.4 L112.7 125.5 L115.7 125.6 L118.6 125.6 L121.5 125.7 L124.5 125.8 L127.5 125.9 L130.4 126 L133.3 126.1 L136.3 126.2 L139.2 126.2 L142.2 126.3 L145.2 126.4 L148.1 126.5 L151.1 126.6 L154 126.6 L156.9 126.7 L159.9 126.8 L162.8 126.9 L165.8 126.9 L168.8 127 L171.7 127.1 L174.7 127.2 L177.6 127.2 L180.6 127.3 L183.5 127.4 L186.4 127.4 L189.4 127.5 L192.3 127.6 L195.3 127.6 L198.2 127.7 L201.2 127.8 L204.2 127.8 L207.1 127.9 L210.1 128 L213 128 L215.9 128.1 L218.9 128.1 L221.8 128.2 L224.8 128.3 L227.8 128.3 L230.7 128.4 L233.7 128.5 L236.6 128.5 L239.6 128.6 L242.5 128.6 L245.4 128.7 L248.4 128.8 L251.3 128.8 L254.3 128.9 L257.2 128.9 L260.2 129 L263.1 129 L266.1 129.1 L269.1 129.2 L272 129.2"/>
  <path class="fig-line fig-focus" d="M38.2 20 L38.2 22.2 L38.4 25.7 L38.5 28.7 L38.6 31.4 L38.7 33.9 L38.8 36.1 L39 38 L39.1 39.8 L39.2 41.4 L39.3 42.8 L39.4 44 L39.5 45.2 L39.7 46.2 L39.8 47.1 L39.9 47.9 L40 48.7 L40.1 49.4 L40.2 50 L40.4 50.6 L40.5 51.1 L40.6 51.6 L40.7 52 L40.8 52.5 L41 52.8 L41.1 53.2 L41.2 53.5 L41.3 53.8 L41.4 54.1 L41.5 54.4 L41.7 54.7 L41.8 54.9 L41.9 55.2 L42 55.4 L42.1 55.6 L42.3 55.8 L42.4 56 L42.5 56.2 L42.6 56.4 L42.7 56.6 L42.8 56.7 L43 56.9 L43.1 57.1 L43.2 57.2 L43.3 57.4 L43.4 57.5 L43.6 57.6 L43.7 57.8 L43.8 57.9 L43.9 58 L44 58.2 L44.1 58.3 L44.3 58.4 L44.4 58.5 L44.5 58.6 L44.6 58.7 L44.7 58.8 L44.9 58.9 L45 59 L45.1 59.1 L45.2 59.2 L45.3 59.3 L45.4 59.4 L45.6 59.5 L45.7 59.6 L45.8 59.7 L45.9 59.8 L46 59.8 L46.1 59.9 L46.3 60 L46.4 60.1 L46.5 60.1 L46.6 60.2 L46.7 60.3 L46.9 60.4 L47 60.4 L47.1 60.5 L47.2 60.5 L47.3 60.6 L47.4 60.7 L47.6 60.7 L47.7 60.8 L47.8 60.8 L50.8 61.9 L53.7 62.4 L56.6 62.6 L59.6 62.6 L62.5 62.6 L65.5 62.4 L68.5 62.2 L71.4 62 L74.3 61.8 L77.3 61.5 L80.2 61.3 L83.2 61 L86.2 60.8 L89.1 60.5 L92 60.3 L95 60.1 L98 59.8 L100.9 59.6 L103.8 59.4 L106.8 59.2 L109.8 58.9 L112.7 58.7 L115.7 58.5 L118.6 58.3 L121.5 58.1 L124.5 58 L127.5 57.8 L130.4 57.6 L133.3 57.4 L136.3 57.2 L139.2 57.1 L142.2 56.9 L145.2 56.7 L148.1 56.6 L151.1 56.4 L154 56.3 L156.9 56.1 L159.9 56 L162.8 55.8 L165.8 55.7 L168.8 55.6 L171.7 55.4 L174.7 55.3 L177.6 55.2 L180.6 55 L183.5 54.9 L186.4 54.8 L189.4 54.7 L192.3 54.6 L195.3 54.4 L198.2 54.3 L201.2 54.2 L204.2 54.1 L207.1 54 L210.1 53.9 L213 53.8 L215.9 53.7 L218.9 53.6 L221.8 53.5 L224.8 53.4 L227.8 53.3 L230.7 53.2 L233.7 53.1 L236.6 53 L239.6 52.9 L242.5 52.8 L245.4 52.7 L248.4 52.6 L251.3 52.6 L254.3 52.5 L257.2 52.4 L260.2 52.3 L263.1 52.2 L266.1 52.1 L269.1 52.1 L272 52"/>
  <path class="fig-line stop-at" d="M58.9 66.6 V150"/>
  <circle class="stop-best" cx="58.9" cy="62.6" r="4.5"/>
  <text class="fig-text" x="68.9" y="80.6">stop here: 5.4</text>
  <text class="fig-text" x="272" y="44" text-anchor="end">validation 6.0</text>
  <text class="fig-note" x="272" y="121.2" text-anchor="end">training 1.3</text>
</svg>
```
