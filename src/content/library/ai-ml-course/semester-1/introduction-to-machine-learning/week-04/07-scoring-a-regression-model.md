---
title: "[Draft] Scoring a regression model: MAE, MSE, RMSE and R-squared"
date: 2026-11-21
description: "Four numbers say how good a fitted line is. Three give the size of a typical miss, each in its own units, and R-squared compares the line with a flat line at the mean."
---

Training ends with a line, from the closed form solution or from gradient descent, and the next step is to judge it. A score says in one number how close the line's predictions $\hat{y}$ are to the actual values $y$. Three scores, the mean absolute error, the mean squared error and the root mean squared error, give the size of a typical miss. The fourth, R-squared, says how much better the line is than a flat line at the mean of $y$.

The example is five deliveries: the distance in kilometres, $x$, and the time taken in minutes, $y$. The line fitted to them by least squares, the method that picks the line with the smallest sum of squared errors ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), is $\hat{y} = 1 + 2x$: one minute to set off and two minutes for each kilometre.

```figure
fit
Five deliveries and the fitted line. The ticked line from each dot to the line is that delivery's residual, in minutes.
```

A residual is the actual value minus the predicted value, $y - \hat{y}$, for one row. The 2 km delivery took 3 minutes where the line says 5, so its residual is $-2$. All four scores are built from these five residuals: $+1$, $-2$, $0$, $+2$ and $-1$.

## Why a separate score, when the cost already exists

The cost $J(\theta)$ already measures how far the predictions are from the true values. The scores use the same residuals in other ways, because a cost and a score have different jobs. The cost is built for training: it squares the residuals so that its lowest point is easy to find, and its factor of $1/2$ only tidies the calculus. Its value, in minutes squared and then halved, is awkward to read. A score is built for a person: it says how wrong the model is in units that mean something, such as minutes, and it lets two models be compared, such as a straight line against a curve.

A score can be computed on any set of rows. On the training rows it says how well the line fits what it has seen. On the test set, rows kept out of training ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), it says how well the line predicts, and that is the number to judge a model by. To compare two models, score both on the same unseen rows with the same formula.

## Mean absolute error

```figure
abs
Each residual with its sign dropped is a bar. The dashed line is their mean height, 1.2 minutes.
```

The **mean absolute error** (MAE) is the mean of the sizes of the residuals:

$$
\text{MAE} = \frac{1}{n} \sum_{i=1}^{n} \left| y^{(i)} - \hat{y}^{(i)} \right|
$$

Here $n$ is the number of rows, $y^{(i)}$ is the actual value in row $i$ and $\hat{y}^{(i)}$ is the prediction for it. The upright bars mean the absolute value, a number's size without its sign: $|{-2}| = 2$. The mean is the total divided by the count.

For the deliveries the sizes are 1, 2, 0, 2 and 1. They add to 6, so the MAE is $6 / 5 = 1.2$ minutes: the line is off by 1.2 minutes on average, early or late. The signs have to go first: left in, the residuals add to 0, and misses in opposite directions hide each other.

## Mean squared error

```figure
sq
A square built on each residual has the squared residual as its area. The average area is 2, and a square of that area has a side of 1.41.
```

The **mean squared error** (MSE) is the mean of the squared residuals:

$$
\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)^2
$$

Squaring removes the signs too: $(-2)^2 = 4$. The squares are 1, 4, 0, 4 and 1. They add to 10, the sum of squared errors (SSE), so the MSE is $10 / 5 = 2$. The MSE is the cost without its $1/2$ (here $J = 1$), so the line that training found is the line with the lowest MSE on the training rows.

Squaring changes two things. Large misses count for more: the two misses of 2 minutes supply 8 of the 10. And the units are squared: this MSE is 2 minutes squared, which cannot be set beside a delivery time.

## Root mean squared error

The **root mean squared error** (RMSE) is the square root of the MSE:

$$
\text{RMSE} = \sqrt{\text{MSE}}
$$

The square root of a number is the value that gives the number when multiplied by itself, so it undoes the squaring of the units. For the deliveries, $\sqrt{2} \approx 1.41$ minutes, the side of the average square in the figure above. The RMSE is in minutes, like the MAE, and still counts large misses for more, like the MSE. It is never smaller than the MAE on the same rows (1.41 against 1.2 here), and the two are equal only when every miss has the same size.

## Which to use

A report often gives all three together; they differ in units and in how much a large miss counts.

| Score | Units | A miss twice as large counts |
| --- | --- | --- |
| MAE | minutes | twice as much |
| MSE | minutes squared | four times as much |
| RMSE | minutes | as in the MSE, before the root |

Models A and B below have the same total miss, 6 minutes over five deliveries. Guess which score tells them apart before reading the numbers.

```figure
outlier
Same MAE, different RMSE. B's single miss of 6 minutes adds 36 to the sum of squares, where A's five misses add 10.
```

The MAE treats a minute of error the same wherever it falls, so it calls A and B equal. The RMSE nearly doubles for B. Choose the MAE when every minute of error costs the same, and the RMSE when one large miss is worse than several small ones, as a delivery 6 minutes late may be. The MSE is mostly used inside training, where its smooth shape helps.

An RMSE of 1.41 minutes is good for deliveries of 3 to 11 minutes and poor for a task measured in seconds. None of them says how the model compares with predicting the mean every time. R-squared, the fourth score, says that.

## R-squared: how much better than the mean line

R-squared compares the fitted line with the simplest prediction. With no distance to go on, the best single guess for every delivery is the mean time, $(4 + 3 + 7 + 11 + 10) / 5 = 7$ minutes. As a line, that guess is flat at 7, and it is called the **mean line**.

```figure
two
The five deliveries measured from the mean line and from the fitted line. The fitted line leaves much shorter distances.
```

Square the distances in each panel and add them. From the mean line the squares add to $9 + 16 + 0 + 16 + 9 = 50$; from the fitted line, to 10. **R-squared**, written $R^2$, is 1 minus the ratio of the two:

$$
R^2 = 1 - \frac{\text{SS}_{\text{res}}}{\text{SS}_{\text{tot}}} = 1 - \frac{10}{50} = 0.8
$$

Here $\text{SS}_{\text{res}}$ is the fitted line's sum and $\text{SS}_{\text{tot}}$ the mean line's; the next section defines both.

Before the next figure, decide whether a very good model makes the fraction $\text{SS}_{\text{res}} / \text{SS}_{\text{tot}}$ large or small.

```figure
scale
R-squared on a number line. The delivery line scores 0.8.
```

A very good model makes the fraction small: its residuals are short, so the top is small, while the bottom depends only on the data.

- **$R^2 = 1$** is a perfect fit: every residual is 0 and every dot lies on the line.
- **$R^2 = 0$** means the model is no better than the mean line. The fraction is 1, so $\text{SS}_{\text{res}} = \text{SS}_{\text{tot}}$. The model has learned nothing from the feature.
- **$R^2 < 0$** means the model is worse than the mean line: its squared misses add to more than those of the flat line.

The closer $R^2$ is to 1, the better the predictions. $R^2$ has no units, because minutes squared divided by minutes squared leaves a plain number, so it can be read without knowing what $y$ measures. It does depend on how spread out the data is, so compare it across data sets with care.

## Residual and total sums of squares

The two sums in the formula are

$$
\begin{aligned}
\text{SS}_{\text{res}} &= \sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)^2 \\
\text{SS}_{\text{tot}} &= \sum_{i=1}^{n} \left( y^{(i)} - \bar{y} \right)^2
\end{aligned}
$$

where $\bar{y}$, read "y bar", is the mean of the actual values.

The **residual sum of squares**, $\text{SS}_{\text{res}}$, uses the same residual as everywhere else on this page: actual minus predicted. It is the SSE under another name, $n$ times the MSE: the misses left after the model has learned its best parameters.

The **total sum of squares**, $\text{SS}_{\text{tot}}$, puts the mean $\bar{y}$ where the prediction was. The mean is one value for every row and uses nothing of $x$, so $\text{SS}_{\text{tot}}$ measures the misses of a prediction that took no effort.

The bottom of the fraction is usually the larger, and in one case it always is. A line fitted by least squares, scored on the rows it was fitted to, never has a larger sum of squares than the mean line, because the mean line is itself a candidate ($\theta_1 = 0$, $\theta_0 = \bar{y}$) and least squares picks the candidate with the lowest sum. Then $R^2$ lies between 0 and 1. On unseen rows, or for a line not fitted by least squares, the top can be the larger. The line $\hat{y} = 5x - 8$ has residuals 7, 1, 0, $-1$ and $-7$. Their squares add to 100, so $R^2 = 1 - 100 / 50 = -1$.

For a least squares line the total also splits in two. Each delivery's distance from the mean is its distance from the line plus the line's distance from the mean:

$$
y - \bar{y} = (y - \hat{y}) + (\hat{y} - \bar{y})
$$

The 4 km delivery took 11 minutes, the line says 9 and the mean is 7, so $4 = 2 + 2$. The first part, $y - \hat{y}$, is the **unexplained variation**: what the model does not capture. The second, $\hat{y} - \bar{y}$, is the **explained variation**: how far the model has moved its prediction from the mean because of $x$. Squared and added over the rows, the second part is the explained sum of squares:

$$
\text{SS}_{\text{exp}} = \sum_{i=1}^{n} \left( \hat{y}^{(i)} - \bar{y} \right)^2
$$

The predictions are 3, 5, 7, 9 and 11, so $\text{SS}_{\text{exp}} = 16 + 4 + 0 + 4 + 16 = 40$.

```figure
share
The total, 50, is the explained part plus the residual part. R-squared is the explained share: 40 out of 50.
```

So $\text{SS}_{\text{tot}} = \text{SS}_{\text{exp}} + \text{SS}_{\text{res}}$, and $R^2 = \text{SS}_{\text{exp}} / \text{SS}_{\text{tot}}$, the share of the variation in $y$ that the model explains. That is why $R^2$ is called a measure of **goodness of fit**. The squares add up this neatly only for a least squares line scored on the rows it was fitted to; for any other line, use the formula with $\text{SS}_{\text{res}}$.

## Why the mean line is the baseline

The mean can look like a good line to predict with, since it sits in the middle of the values. Of all flat lines, the one at the mean has the lowest sum of squared errors. But it gives the same answer for every row, whatever its $x$, so it needs no model. That makes it the baseline, what a model has to beat to show that it learned something from the feature. If the mean line were the best fit, linear regression would have nothing to add. A line can also do far worse, as $\hat{y} = 5x - 8$ did, so the mean line marks zero on the scale, not its lowest end.

The tips of [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) show the gap on other data. Work out $R^2$ for line A from the two sums in the figure before reading on.

```figure
tips
Six meals, bill against tip. The mean line misses most dots by several dollars; line A, which uses the bill, passes much closer.
```

$R^2 = 1 - 30.1 / 120 \approx 0.75$: knowing the bill removes three quarters of the squared error of the mean line.

The bottom of the fraction is the variance in another form. The variance of a column is the average squared distance of its values from their mean, so $\text{SS}_{\text{tot}} / n$ is the variance of $y$: $120 / 6 = 20$ for the tips and $50 / 5 = 10$ for the deliveries. $\text{SS}_{\text{res}} / n$ is the MSE, so dividing top and bottom by $n$ gives

$$
R^2 = 1 - \frac{\text{MSE}}{\text{variance of } y}
$$

The bottom is the spread of the data before any model is fitted; the top is the spread left around the line after training.

## All four scores as the line tilts

The demo draws the five deliveries and a line that turns about the point $(3, 7)$, the mean distance and the mean time, which every least squares line passes through. Drag along the track, or tap "less" and "more", to change the slope; "mean" sets slope 0, the mean line (dashed), and "fit" sets slope 2, the fitted line. The note under the scores names the line. Look for a slope other than 0 where $R^2$ is 0, and for the slope with the lowest MAE.

```js canvas title="Tilt the line, watch four scores" size=340x356 hide-code
// Five deliveries: distance in km against time in minutes. The line
// turns about the point (3, 7), the mean distance and the mean time,
// so slope 0 is the flat line at the mean and slope 2 is the fitted
// line 1 + 2x. The four scores are worked out again for every slope.
var xs = [1, 2, 3, 4, 5], ys = [4, 3, 7, 11, 10];
var MEAN_X = 3, MEAN_Y = 7;
var MIN = -1, MAX = 5, STEP = 0.1;
var slope = 2;

// The line's prediction for a distance x.
function predict(x) { return MEAN_Y + slope * (x - MEAN_X); }

// The four scores of the current line.
function scores() {
  var abs = 0, sq = 0, total = 0;
  for (var i = 0; i < xs.length; i++) {
    var r = ys[i] - predict(xs[i]);      // the residual of row i
    abs += Math.abs(r);
    sq += r * r;
    total += (ys[i] - MEAN_Y) * (ys[i] - MEAN_Y);
  }
  var n = xs.length;
  return { mae: abs / n, mse: sq / n, rmse: Math.sqrt(sq / n), r2: 1 - sq / total };
}

// A short note that names the current line, shown under the scores.
function note(s) {
  if (slope === 0) return 'the mean line';
  if (slope === 2) return 'the fitted line';
  if (Math.abs(s.r2) < 1e-9) return 'as bad as the mean line';
  if (s.r2 < 0) return 'worse than the mean line';
  return 'better than the mean line';
}

// Layout, in canvas units. The plot on top, the slider and buttons below.
var LX = 30, LW = 294, PT = 76, PH = 160; // x from 0 to 6 km, y from 0 to 14 minutes
var TRACK = 280;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x / 6 * LW; }
function py(y) { return PT + PH - y / 14 * PH; }
function trackX(t) { return 30 + (t - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'less', act: function () { setSlope(slope - STEP); }, x: 12,  w: 70 },
  { label: 'mean', act: function () { setSlope(0); },            x: 94,  w: 70 },
  { label: 'fit',  act: function () { setSlope(2); },            x: 176, w: 70 },
  { label: 'more', act: function () { setSlope(slope + STEP); }, x: 258, w: 70 },
];

function setSlope(t) {
  t = Math.round(t * 10) / 10; // steps of 0.1
  slope = Math.max(MIN, Math.min(MAX, t));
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

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 20; }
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

function draw() {
  var s = scores();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('slope ' + slope.toFixed(1), 16, 22);
  ctx.fillStyle = NOW;
  ctx.textAlign = 'right';
  ctx.fillText('R-squared ' + s.r2.toFixed(2), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('MAE ' + s.mae.toFixed(2) + '  MSE ' + s.mse.toFixed(2) + '  RMSE ' + s.rmse.toFixed(2), 16, 44);
  ctx.fillStyle = DIM;
  ctx.fillText(note(s), 16, 64);

  // The axes.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 1; v <= 5; v++) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('km', LX + LW, PT + PH + 15);
  ctx.fillText('10', LX - 5, py(10) + 4);
  ctx.textAlign = 'left';
  ctx.fillText('min', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The flat line at the mean, dashed.
  ctx.strokeStyle = DIM;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(LX, py(MEAN_Y) + 0.5); ctx.lineTo(LX + LW, py(MEAN_Y) + 0.5);
  ctx.stroke();

  // A residual for each row: from the dot to the line, straight up or down.
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.moveTo(px(xs[i]) + 0.5, py(ys[i]));
    ctx.lineTo(px(xs[i]) + 0.5, py(predict(xs[i])));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // The line.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(0), py(predict(0)));
  ctx.lineTo(px(6), py(predict(6)));
  ctx.stroke();
  ctx.restore();

  // The five rows.
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText('mean 7', LX + LW - 4, py(MEAN_Y) + 16);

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

At slope 4, $R^2$ is 0 again: the line is too steep by as much, in squared error, as the mean line is too flat. Past 4, or below 0, $R^2$ is negative. The MSE, the RMSE and $R^2$ are all best at slope 2, because least squares chooses the line by its squares. The MAE is lowest at slope 1.5, where it is 1.00, so two scores can disagree about which line is best, and the score has to be chosen before the lines are compared.

## What to remember

- Every score is built from the residuals, actual minus predicted. The score on unseen rows judges a model.
- MAE is the mean size of the residuals, in the units of $y$; every unit of error counts the same.
- MSE is the mean squared residual, in units squared, and twice the cost $J$; large misses count for more.
- RMSE is the square root of the MSE: in the units of $y$, weighted towards large misses, never below the MAE.
- $R^2$ compares the line with the mean line. 1 is a perfect fit, 0 is no better than the mean line, and below 0 is worse than it.
- The mean line is the baseline because it is the best prediction that ignores the feature. $\text{SS}_{\text{tot}} / n$ is the variance of $y$.

## Test yourself

1. A line predicts 10, 20, 30 and 40 for rows whose actual values are 12, 17, 30 and 45. Find the MAE, the MSE and the RMSE.
2. For the same four rows, find $\bar{y}$, $\text{SS}_{\text{tot}}$ and $R^2$.
3. A model scores $R^2 = -0.5$ on its test rows. What does that say about its squared misses, and which simple prediction would have scored better?
4. Two models of house prices have the same MAE, and model B has a much larger RMSE. What does that say about B's misses? If one very wrong price costs more than many slightly wrong ones, which score should choose the model?
5. In [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/), the flat line at the mean of the six tips had an SSE of 120. What are its MSE, its RMSE and its $R^2$?
6. Draw from memory five dots, a fitted line and the mean line. Mark one distance that goes into $\text{SS}_{\text{res}}$ and one that goes into $\text{SS}_{\text{tot}}$, and say which sum is on top of the fraction.

> **Answers.**
>
> 1. The residuals are 2, $-3$, 0 and 5. MAE $= 10 / 4 = 2.5$. MSE $= (4 + 9 + 0 + 25) / 4 = 9.5$. RMSE $= \sqrt{9.5} \approx 3.08$.
> 2. $\bar{y} = 104 / 4 = 26$. $\text{SS}_{\text{tot}} = 196 + 81 + 16 + 361 = 654$. $R^2 = 1 - 38 / 654 \approx 0.94$.
> 3. Its squared misses add to 1.5 times those of the mean line. Predicting the mean of $y$ for every row would have scored 0, which is better.
> 4. B's misses are uneven: a few are very large. The RMSE should choose, because it counts a large miss for more, and it picks the other model.
> 5. MSE $= 120 / 6 = 20$, RMSE $= \sqrt{20} \approx 4.47$ dollars, and $R^2 = 0$, since the line is the mean line itself. The MSE of the mean line is the variance of the tips, and its RMSE is their standard deviation.
> 6. A distance from a dot to the fitted line goes into $\text{SS}_{\text{res}}$, which is on top. A distance from a dot to the mean line goes into $\text{SS}_{\text{tot}}$.

## Figures

```html figure=fit
<svg viewBox="0 0 300 200" role="img" aria-label="Five deliveries as dots, distance in kilometres against time in minutes: 1 km took 4 minutes, 2 km took 3, 3 km took 7, 4 km took 11 and 5 km took 10. A straight line, predicted minutes = 1 + 2 times kilometres, runs through them. A ticked line joins each dot to the line, labelled with its residual: plus 1, minus 2, 0, plus 2, minus 1.">
  <style>.fit-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 176 H292 M36 176 V12"/>
  <path class="fig-line" d="M32 118.5 H36"/>
  <text class="fig-note" x="28" y="122.5" text-anchor="end">5</text>
  <path class="fig-line" d="M32 61 H36"/>
  <text class="fig-note" x="28" y="65" text-anchor="end">10</text>
  <text class="fig-note" x="28" y="180" text-anchor="end">0</text>
  <path class="fig-line" d="M74 176 V180"/>
  <text class="fig-note" x="74" y="192" text-anchor="middle">1</text>
  <path class="fig-line" d="M112 176 V180"/>
  <text class="fig-note" x="112" y="192" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 176 V180"/>
  <text class="fig-note" x="150" y="192" text-anchor="middle">3</text>
  <path class="fig-line" d="M188 176 V180"/>
  <text class="fig-note" x="188" y="192" text-anchor="middle">4</text>
  <path class="fig-line" d="M226 176 V180"/>
  <text class="fig-note" x="226" y="192" text-anchor="middle">5</text>
  <text class="fig-note" x="42" y="18">minutes</text>
  <text class="fig-note" x="292" y="170" text-anchor="end">km</text>
  <path class="fig-line fig-focus" d="M36 164.5 L241.2 40.3"/>
  <text class="fig-text" x="246.2" y="44.3">1 + 2x</text>
  <path class="fig-line" d="M71 130 H77 M74 130 V141.5 M71 141.5 H77"/>
  <text class="fig-text" x="66" y="132" text-anchor="end">+1</text>
  <circle class="fit-dot" cx="74" cy="130" r="3.5"/>
  <path class="fig-line" d="M109 141.5 H115 M112 141.5 V118.5 M109 118.5 H115"/>
  <text class="fig-text" x="120" y="147.5">−2</text>
  <circle class="fit-dot" cx="112" cy="141.5" r="3.5"/>
  <text class="fig-text" x="158" y="110.5">0</text>
  <circle class="fit-dot" cx="150" cy="95.5" r="3.5"/>
  <path class="fig-line" d="M185 49.5 H191 M188 49.5 V72.5 M185 72.5 H191"/>
  <text class="fig-text" x="180" y="51.5" text-anchor="end">+2</text>
  <circle class="fit-dot" cx="188" cy="49.5" r="3.5"/>
  <path class="fig-line" d="M223 61 H229 M226 61 V49.5 M223 49.5 H229"/>
  <text class="fig-text" x="234" y="67">−1</text>
  <circle class="fit-dot" cx="226" cy="61" r="3.5"/>
</svg>
```

```html figure=abs
<svg viewBox="0 0 300 140" role="img" aria-label="The five residuals, plus 1, minus 2, 0, plus 2 and minus 1, drawn as bars of their sizes: 1, 2, 0, 2 and 1. The sizes add to 6. A dashed line at height 1.2 marks their mean, 6 divided by 5.">
  <style>.abs-bar { fill: var(--muted); fill-opacity: 0.5; } .abs-mean { stroke-dasharray: 5 4; }</style>
  <text class="fig-note" x="8" y="16">minutes off, sign dropped</text>
  <path class="fig-line" d="M8 100 H208"/>
  <rect class="abs-bar" x="19" y="76" width="22" height="24" data-value="1" data-dim="h"/>
  <text class="fig-note" x="30" y="114" text-anchor="middle">+1</text>
  <text class="fig-text" x="30" y="130" text-anchor="middle">1</text>
  <rect class="abs-bar" x="59" y="52" width="22" height="48" data-value="2" data-dim="h"/>
  <text class="fig-note" x="70" y="114" text-anchor="middle">−2</text>
  <text class="fig-text" x="70" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="114" text-anchor="middle">0</text>
  <text class="fig-text" x="110" y="130" text-anchor="middle">0</text>
  <rect class="abs-bar" x="139" y="52" width="22" height="48" data-value="2" data-dim="h"/>
  <text class="fig-note" x="150" y="114" text-anchor="middle">+2</text>
  <text class="fig-text" x="150" y="130" text-anchor="middle">2</text>
  <rect class="abs-bar" x="179" y="76" width="22" height="24" data-value="1" data-dim="h"/>
  <text class="fig-note" x="190" y="114" text-anchor="middle">−1</text>
  <text class="fig-text" x="190" y="130" text-anchor="middle">1</text>
  <path class="fig-line fig-focus abs-mean" d="M8 71.2 H208"/>
  <text class="fig-text" x="214" y="75.2">mean 1.2</text>
  <text class="fig-note" x="214" y="114">residual</text>
  <text class="fig-text" x="214" y="130">size, sum 6</text>
</svg>
```

```html figure=sq
<svg viewBox="0 0 300 108" role="img" aria-label="A square built on each residual, with areas 1, 4, 0, 4 and 1, which add to 10. To the right, the average square: area 2, which is 10 divided by 5, with a side of 1.41.">
  <style>.sq-sq { fill: var(--muted); fill-opacity: 0.3; stroke: var(--muted); } .sq-avg { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">each residual, squared</text>
  <text class="fig-text" x="188" y="16">average square</text>
  <path class="fig-line" d="M8 84 H164"/>
  <rect class="sq-sq" x="12" y="66" width="18" height="18" data-value="1" data-dim="w"/>
  <text class="fig-note" x="21" y="61" text-anchor="middle">1</text>
  <rect class="sq-sq" x="40" y="48" width="36" height="36" data-value="2" data-dim="w"/>
  <text class="fig-note" x="58" y="43" text-anchor="middle">4</text>
  <path class="fig-line" d="M90 80 V84"/>
  <text class="fig-note" x="90" y="75" text-anchor="middle">0</text>
  <rect class="sq-sq" x="104" y="48" width="36" height="36" data-value="2" data-dim="w"/>
  <text class="fig-note" x="122" y="43" text-anchor="middle">4</text>
  <rect class="sq-sq" x="150" y="66" width="18" height="18" data-value="1" data-dim="w"/>
  <text class="fig-note" x="159" y="61" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="100">areas add to 10</text>
  <rect class="sq-avg" x="188" y="58.5" width="25.5" height="25.5"/>
  <path class="fig-line" d="M219.5 58.5 H225.5 M222.5 58.5 V84 M219.5 84 H225.5"/>
  <text class="fig-text" x="229.5" y="75.3">side 1.41</text>
  <text class="fig-text" x="188" y="100">area 2</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 220" role="img" aria-label="Two models with the same total miss. Model A misses by 1, 2, 0, 2 and 1 minutes: MAE 1.2, RMSE 1.41. Model B is exact on four deliveries and misses the fifth by 6 minutes: MAE 1.2, RMSE 2.68.">
  <style>.outlier-bar { fill: var(--muted); fill-opacity: 0.5; } .outlier-big { fill: var(--accent); fill-opacity: 0.6; }</style>
  <text class="fig-text" x="8" y="16">A: small misses</text>
  <path class="fig-line" d="M8 62 H168"/>
  <rect class="outlier-bar" x="14" y="50" width="20" height="12" data-value="1" data-dim="h"/>
  <text class="fig-note" x="24" y="76" text-anchor="middle">1</text>
  <rect class="outlier-bar" x="46" y="38" width="20" height="24" data-value="2" data-dim="h"/>
  <text class="fig-note" x="56" y="76" text-anchor="middle">2</text>
  <text class="fig-note" x="88" y="76" text-anchor="middle">0</text>
  <rect class="outlier-bar" x="110" y="38" width="20" height="24" data-value="2" data-dim="h"/>
  <text class="fig-note" x="120" y="76" text-anchor="middle">2</text>
  <rect class="outlier-bar" x="142" y="50" width="20" height="12" data-value="1" data-dim="h"/>
  <text class="fig-note" x="152" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="184" y="44">MAE 1.2</text>
  <text class="fig-text" x="184" y="60">RMSE 1.41</text>
  <text class="fig-text" x="8" y="104">B: one big miss</text>
  <path class="fig-line" d="M8 196 H168"/>
  <text class="fig-note" x="24" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="88" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="120" y="210" text-anchor="middle">0</text>
  <rect class="outlier-big" x="142" y="124" width="20" height="72" data-value="6" data-dim="h"/>
  <text class="fig-note" x="152" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="184" y="178">MAE 1.2</text>
  <text class="fig-text" x="184" y="194">RMSE 2.68</text>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 286" role="img" aria-label="The five deliveries drawn twice on the same scale. Top: distances from each dot to the flat line at the mean, 7 minutes: minus 3, minus 4, 0, plus 4 and plus 3; their squares add to 50. Bottom: distances from each dot to the fitted line 1 + 2x: plus 1, minus 2, 0, plus 2 and minus 1; their squares add to 10.">
  <style>.two-dot { fill: var(--fg); } .two-mean { stroke-dasharray: 5 4; }</style>
  <text class="fig-note" x="8" y="14">from the mean line</text>
  <text class="fig-text" x="292" y="14" text-anchor="end">squared, sum 50</text>
  <path class="fig-line" d="M30 122 H240 M30 122 V24"/>
  <text class="fig-note" x="24" y="126" text-anchor="end">0</text>
  <path class="fig-line" d="M26 52 H30"/>
  <text class="fig-note" x="24" y="56" text-anchor="end">10</text>
  <path class="fig-line" d="M66 122 V125"/>
  <text class="fig-note" x="66" y="136" text-anchor="middle">1</text>
  <path class="fig-line" d="M102 122 V125"/>
  <text class="fig-note" x="102" y="136" text-anchor="middle">2</text>
  <path class="fig-line" d="M138 122 V125"/>
  <text class="fig-note" x="138" y="136" text-anchor="middle">3</text>
  <path class="fig-line" d="M174 122 V125"/>
  <text class="fig-note" x="174" y="136" text-anchor="middle">4</text>
  <path class="fig-line" d="M210 122 V125"/>
  <text class="fig-note" x="210" y="136" text-anchor="middle">5</text>
  <path class="fig-line fig-focus two-mean" d="M30 73 H232"/>
  <text class="fig-text" x="238" y="77">mean 7</text>
  <path class="fig-line" d="M63 94 H69 M66 94 V73 M63 73 H69"/>
  <text class="fig-note" x="73" y="87.5">−3</text>
  <circle class="two-dot" cx="66" cy="94" r="3.5"/>
  <path class="fig-line" d="M99 101 H105 M102 101 V73 M99 73 H105"/>
  <text class="fig-note" x="109" y="91">−4</text>
  <circle class="two-dot" cx="102" cy="101" r="3.5"/>
  <text class="fig-note" x="145" y="66">0</text>
  <circle class="two-dot" cx="138" cy="73" r="3.5"/>
  <path class="fig-line" d="M171 45 H177 M174 45 V73 M171 73 H177"/>
  <text class="fig-note" x="181" y="63">+4</text>
  <circle class="two-dot" cx="174" cy="45" r="3.5"/>
  <path class="fig-line" d="M207 52 H213 M210 52 V73 M207 73 H213"/>
  <text class="fig-note" x="217" y="66.5">+3</text>
  <circle class="two-dot" cx="210" cy="52" r="3.5"/>
  <text class="fig-note" x="8" y="158">from the fitted line</text>
  <text class="fig-text" x="292" y="158" text-anchor="end">squared, sum 10</text>
  <path class="fig-line" d="M30 266 H240 M30 266 V168"/>
  <text class="fig-note" x="24" y="270" text-anchor="end">0</text>
  <path class="fig-line" d="M26 196 H30"/>
  <text class="fig-note" x="24" y="200" text-anchor="end">10</text>
  <path class="fig-line" d="M66 266 V269"/>
  <text class="fig-note" x="66" y="280" text-anchor="middle">1</text>
  <path class="fig-line" d="M102 266 V269"/>
  <text class="fig-note" x="102" y="280" text-anchor="middle">2</text>
  <path class="fig-line" d="M138 266 V269"/>
  <text class="fig-note" x="138" y="280" text-anchor="middle">3</text>
  <path class="fig-line" d="M174 266 V269"/>
  <text class="fig-note" x="174" y="280" text-anchor="middle">4</text>
  <path class="fig-line" d="M210 266 V269"/>
  <text class="fig-note" x="210" y="280" text-anchor="middle">5</text>
  <path class="fig-line fig-focus" d="M30 259 L231.6 180.6"/>
  <text class="fig-text" x="238" y="184.6">1 + 2x</text>
  <path class="fig-line" d="M63 238 H69 M66 238 V245 M63 245 H69"/>
  <text class="fig-note" x="59" y="240" text-anchor="end">+1</text>
  <circle class="two-dot" cx="66" cy="238" r="3.5"/>
  <path class="fig-line" d="M99 245 H105 M102 245 V231 M99 231 H105"/>
  <text class="fig-note" x="109" y="252">−2</text>
  <circle class="two-dot" cx="102" cy="245" r="3.5"/>
  <text class="fig-note" x="145" y="231">0</text>
  <circle class="two-dot" cx="138" cy="217" r="3.5"/>
  <path class="fig-line" d="M171 189 H177 M174 189 V203 M171 203 H177"/>
  <text class="fig-note" x="167" y="191" text-anchor="end">+2</text>
  <circle class="two-dot" cx="174" cy="189" r="3.5"/>
  <path class="fig-line" d="M207 196 H213 M210 196 V189 M207 189 H213"/>
  <text class="fig-note" x="217" y="203">−1</text>
  <circle class="two-dot" cx="210" cy="196" r="3.5"/>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 84" role="img" aria-label="A number line for R-squared from minus 1 to 1. At 1: perfect fit. At 0: same as the mean line. Below 0: worse than the mean line. The delivery line is marked at 0.8.">
  <style>.scale-mark { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M30 40 H270"/>
  <path class="fig-line" d="M30 34 V46"/>
  <text class="fig-note" x="30" y="60" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 34 V46"/>
  <text class="fig-note" x="150" y="60" text-anchor="middle">0</text>
  <path class="fig-line" d="M270 34 V46"/>
  <text class="fig-note" x="270" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="90" y="28" text-anchor="middle">worse than mean</text>
  <text class="fig-text" x="150" y="76" text-anchor="middle">same as the mean</text>
  <text class="fig-text" x="292" y="76" text-anchor="end">perfect fit</text>
  <circle class="scale-mark" cx="246" cy="40" r="4.5"/>
  <text class="fig-text" x="246" y="24" text-anchor="middle">0.8</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 84" role="img" aria-label="A bar for the total sum of squares, 50, split into two parts: explained by the line, 40, and residual, 10. The explained part is four fifths of the bar.">
  <style>.share-exp { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); } .share-res { fill: var(--muted); fill-opacity: 0.3; stroke: var(--muted); }</style>
  <path class="fig-line" d="M25 20 V26 M25 23 H275 M275 20 V26"/>
  <text class="fig-note" x="150" y="16" text-anchor="middle">total 50</text>
  <rect class="share-exp" x="25" y="34" width="200" height="22" data-value="40" data-dim="w"/>
  <rect class="share-res" x="225" y="34" width="50" height="22" data-value="10" data-dim="w"/>
  <text class="fig-text" x="125" y="74" text-anchor="middle">explained 40</text>
  <text class="fig-note" x="250" y="74" text-anchor="middle">residual 10</text>
</svg>
```

```html figure=tips
<svg viewBox="0 0 300 196" role="img" aria-label="Six meals as dots, bill against tip. A dashed flat line at the mean tip, 10 dollars, has a sum of squared errors of 120. Line A, which rises with the bill, passes closer to the dots and has a sum of squared errors of 30.1.">
  <style>.tips-dot { fill: var(--fg); } .tips-mean { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M40 170 H292 M40 170 V12"/>
  <path class="fig-line" d="M36 95 H40"/>
  <text class="fig-note" x="32" y="99" text-anchor="end">10</text>
  <path class="fig-line" d="M36 20 H40"/>
  <text class="fig-note" x="32" y="24" text-anchor="end">20</text>
  <text class="fig-note" x="32" y="174" text-anchor="end">0</text>
  <path class="fig-line" d="M80 170 V174"/>
  <text class="fig-note" x="80" y="186" text-anchor="middle">40</text>
  <path class="fig-line" d="M160 170 V174"/>
  <text class="fig-note" x="160" y="186" text-anchor="middle">80</text>
  <path class="fig-line" d="M240 170 V174"/>
  <text class="fig-note" x="240" y="186" text-anchor="middle">120</text>
  <text class="fig-note" x="46" y="18">tip ($)</text>
  <text class="fig-note" x="292" y="164" text-anchor="end">bill ($)</text>
  <path class="fig-line tips-mean" d="M40 95 H232"/>
  <text class="fig-note" x="237" y="99">mean 10</text>
  <path class="fig-line fig-focus" d="M56 145.4 L232 48.9"/>
  <text class="fig-text" x="237" y="52.9">line A</text>
  <text class="fig-text" x="64" y="34">line A: SSE 30.1</text>
  <text class="fig-note" x="64" y="50">mean line: SSE 120</text>
  <circle class="tips-dot" cx="68" cy="132.5" r="3.5"/>
  <circle class="tips-dot" cx="216" cy="42.5" r="3.5"/>
  <circle class="tips-dot" cx="128" cy="87.5" r="3.5"/>
  <circle class="tips-dot" cx="176" cy="110" r="3.5"/>
  <circle class="tips-dot" cx="198" cy="65" r="3.5"/>
  <circle class="tips-dot" cx="102" cy="132.5" r="3.5"/>
</svg>
```
