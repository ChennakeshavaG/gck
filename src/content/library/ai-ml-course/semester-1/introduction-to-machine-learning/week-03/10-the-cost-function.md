---
title: "[Draft] The cost function"
date: 2026-11-14
description: "A cost function scores a line with one number: half the average squared gap between its predictions and the true values. Training looks for the line with the lowest cost, and for linear regression that cost has a single lowest point."
---

Linear regression predicts a number with a straight line, $h_\theta(x) = \theta_0 + \theta_1 x$, with intercept $\theta_0$ and slope $\theta_1$ ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). Each pair of values gives a different line, and training has to choose one. To choose, it needs one number that says how far a line's predictions are from the true values. That number is the **cost**, the loss of [Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), and the formula that computes it is the **cost function**. Training looks for the line whose cost is lowest.

## The question: which line is best

Six meals at a restaurant give the data: the total bill and the tip left on it, in dollars. Guess which line fits the dots better, A or B.

```figure
which
Six meals, bill against tip. Lines A and B both pass close to the dots, and from the picture alone neither is clearly better.
```

A is closer to some dots and B to others, so looking cannot settle it. The cost is easiest to build on the tips alone, and it then carries over to lines A and B unchanged.

## Residuals

Without the bill, the only information is the six tips: 5, 17, 11, 8, 14 and 5 dollars. The best single guess for every meal is then their mean, the sum divided by the count ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)): $60 / 6 = 10$ dollars. Of all flat lines, the one at the mean has the lowest sum of squared errors, the score built below. As a hypothesis this is a flat line, $h_\theta(x) = \theta_0$ with $\theta_0 = 10$ and no slope.

```figure
residuals
Each tip against the flat line at the mean. The ticked line from a dot to the flat line is that meal's residual, written beside it.
```

A **residual** is the true value minus the predicted value, $y - \hat{y}$, for one row. Here $y$ is the tip actually left and $\hat{y}$, read "y hat", is the line's prediction. Meal 2 got 17 dollars where the line said 10, so its residual is $17 - 10 = +7$; meal 1 got 5, so its residual is $-5$. A positive residual means the line predicted too little, a negative one too much. Residuals are also called errors. In the figures, a line with end ticks is a distance, with its size written beside it.

## Why the residuals cannot simply be added

The residuals give six numbers, and a score needs one. The obvious way to get one is to add them up. For the flat line at the mean that gives

$$
-5 + 7 + 1 - 2 + 4 - 5 = 0
$$

which would call the line perfect, though it misses meal 2 by 7 dollars. The positive residuals add to 12 and the negative ones to $-12$, so they cancel.

For a line at the mean they always cancel, whatever the data. Write $y^{(i)}$ for the value in row $i$ (the raised $(i)$ is a row number, not a power), $\bar{y}$ for the mean of the $n$ values, and $\sum$ for a sum over all rows. The residuals add to $\sum (y^{(i)} - \bar{y}) = \sum y^{(i)} - n\bar{y}$; the mean is defined so that $n\bar{y}$ equals the total $\sum y^{(i)}$, so the difference is 0. Other lines can cancel too, such as a line far above the dots on one side and far below them on the other. A plain sum lets misses in opposite directions hide each other.

## Squaring: the sum of squared errors

```figure
squares
Top: the residuals as bars, which add to zero because those above the line cancel those below. Bottom: each residual squared is the area of a square built on it, and no area is negative, so the six add to 120.
```

Squaring each residual before adding removes the signs: $(-5)^2 = 25$ and $7^2 = 49$, so a miss in either direction adds to the total. The result is the **sum of squared errors** (SSE):

$$
\text{SSE} = \sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)^2
$$

Here $i$ counts through the $n$ rows, $y^{(i)}$ is the true value in row $i$ and $\hat{y}^{(i)}$ is the line's prediction for it. For the flat line at the mean, the SSE is $25 + 49 + 1 + 4 + 16 + 25 = 120$.

The same score measured clusters in [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), with the distance from each row to its cluster's centroid in place of the distance to the line.

The absolute value, $|y - \hat{y}|$, would also remove the signs. Squares are the usual choice for two reasons. A square grows faster than the miss: one miss of 4 costs 16, while two misses of 2 cost 8, so large misses are punished most. And $u^2$ is a smooth curve, while $|u|$ has a sharp corner at zero, so the lowest point of a sum of squares is easier to find with calculus. The price is that one outlier ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)) can pull the line a long way towards itself.

## The cost function J and its 1/2n

The cost function of linear regression is the SSE divided by $2n$:

$$
J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

$x^{(i)}$ is the input in row $i$, so $h_\theta(x^{(i)})$ is the line's prediction for that row, the same as $\hat{y}^{(i)}$. $\theta$ stands for all the parameters together, here $\theta_0$ and $\theta_1$, and $J(\theta)$ is read "J of theta". The difference is written as prediction minus truth, the other way round from a residual; once it is squared, the order makes no difference. For the flat line at the mean, $J = 120 / (2 \times 6) = 120 / 12 = 10$. With two features the line becomes a flat plane, and each residual is the vertical gap from a point to the plane; $J$ is computed the same way.

The $1/n$ turns the sum into an average. SSE divided by $n$ is the **mean squared error** (MSE), the cost per row: for the tips, $120 / 6 = 20$. A sum grows with every row added, so without the average a data set of 1,000 rows would usually look worse than one of 10, and costs on different numbers of rows could not be compared.

The $1/2$ is a convenience for later. Finding the lowest point of $J$ uses its derivative, the rate at which $J$ changes as a parameter changes. The derivative of a square brings down a factor of 2, as $\frac{d}{du}u^2 = 2u$, and the $1/2$ cancels it, so the formulas of week 4 come out without a stray 2.

Halving every cost does not change which line costs least, as halving every price does not change which item is cheapest. So SSE, MSE and $J$ all pick the same best line.

The cost is close to a variance. The **variance** of a column is its standard deviation squared, $\sigma^2$ ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)): the average squared distance from its mean, here dividing by $n$ (the sample variance divides by $n - 1$). The MSE of the flat line is exactly that average, so the variance of the tips is 20 and $J = 10$ is half of it. For any other line the MSE is the same average measured from the line: the spread of the dots around it. Many machine learning methods come down in the same way to a few quantities met already: distance, variance, standard deviation and correlation.

> **The cost function and activation functions.** A neural network, a model built from many layers of simple connected units, also contains functions, called activation functions, but they do a different job. An activation function is part of the model: it shapes the output of each unit before that output is passed on. The cost function sits outside the model and scores the model's predictions against the true values, as $J$ does here. Choosing parameters by their cost carries over unchanged: a neural network is also trained by choosing the weights that make a cost function as small as possible, only with a different model in place of $h_\theta(x)$, and often a different cost.

## A full example with a feature: bill and tip

With the bill as the input $x$, line A predicts the tip as $\hat{y} = 0.1462x - 0.8188$. Its slope, $\theta_1 = 0.1462$, is about 15 cents of tip for each dollar of bill, and its intercept is $\theta_0 = -0.8188$. For meal 1, with a bill of 34 dollars, the prediction is $0.1462 \times 34 - 0.8188 = 4.15$ and the residual is $5 - 4.15 = 0.85$.

```figure
bill
Line A, worked for every meal. The residuals add to zero again (before rounding), and the squares add to 30.10, so line A costs 2.51.
```

Line A costs 2.51, against 10 for the flat line at the mean, so knowing the bill cuts the cost to a quarter. Its residuals add to zero, as the flat line's did, so a plain sum would have scored the two lines the same. Computed without rounding the predictions, the SSE is 30.07, and $J$ is still 2.51.

Line B, $\hat{y} = 0.2x - 5$, worked the same way, has residuals 3.2, 0.4, 3.2, $-4.6$, $-0.8$ and $-0.2$, an SSE of 42.48 and a cost of $42.48 / 12 = 3.54$. So line A fits better than line B. Line A's $\theta_0$ and $\theta_1$ are those of the lowest-cost line for these six meals, rounded to four decimal places; how they are found is taught in week 4.

## J as a curve: one line, one point

$h_\theta(x)$ and $J(\theta)$ are functions of different things. For a fixed $\theta$, $h_\theta(x)$ takes an input $x$ and gives a prediction. $J$ holds the data fixed and takes the parameters: each line gives one cost, so every line is one point on a graph of $J$ against $\theta$. In software terms, $J$ is a benchmark: it runs the fixed set of training rows under one configuration $\theta$ and reports one number.

To draw that graph on paper, only one parameter may vary. Take three rows, $(1, 1)$, $(2, 2)$ and $(3, 3)$. They lie on a line that gives $y = 0$ when $x = 0$, and $\theta_0$ is the value of $y$ at $x = 0$, so the data puts the intercept at $\theta_0 = 0$. Fix it there, so that every line passes through the origin and $h_\theta(x) = \theta_1 x$. With $n = 3$ the factor in front is $1 / (2 \times 3) = 1/6$. Work out $J$ for slope 0 before looking at the last row of the figure.

```figure
panels
Three slopes, three costs. Each row draws a line on the left and its cost as a filled point on the right; points from earlier rows stay, hollow. In the last row a dashed curve joins the costs of every slope.
```

For slope 0.5 the predictions are 0.5, 1 and 1.5, and

$$
\begin{aligned}
J(0.5) &= \tfrac{1}{6}\left[ (0.5 - 1)^2 + (1 - 2)^2 \right. \\
&\qquad \left. + \, (1.5 - 3)^2 \right] \\
&= \tfrac{1}{6}(0.25 + 1 + 2.25) \\
&= \tfrac{3.5}{6} \approx 0.58
\end{aligned}
$$

The whole curve can be written down. With slope $\theta_1$, the prediction for a row is $\theta_1 x$ and the true value is $x$, so each difference is $(\theta_1 - 1)x$. Squaring and adding over $x = 1, 2, 3$ gives

$$
\begin{aligned}
J(\theta_1) &= \tfrac{1}{6} (\theta_1 - 1)^2 (1 + 4 + 9) \\
&= \tfrac{7}{3} (\theta_1 - 1)^2
\end{aligned}
$$

This is a parabola, a U, with its lowest point at $\theta_1 = 1$. It is symmetric about that point: slope 1.5 costs 0.58, the same as slope 0.5.

The demo below draws the same three rows. Drag along the track, or tap "less" and "more", to change the slope. Each slope tried leaves a dot on the $J$ graph, so the U appears as the slope moves; "clear" removes the dots. Predict the cost at slope 2 before trying it.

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

Slope 2 costs 2.33, the same as slope 0: a line too steep misses by as much as a line equally too flat.

## The lowest point is the best line

The goal of training is written

$$
\min_{\theta_0, \theta_1} J(\theta_0, \theta_1)
$$

which is read "the smallest value of $J$ over all choices of $\theta_0$ and $\theta_1$". The parameters that reach it give the best fit line. Fitting a line by making the sum of squared errors as small as possible is called the method of **least squares**. In the three-row example the answer is $\theta_1 = 1$ with $J = 0$. For real data the lowest cost is almost always above zero, because real points rarely all lie on one straight line.

The four parts of linear regression, side by side:

| Part | In linear regression |
| --- | --- |
| Hypothesis | $h_\theta(x) = \theta_0 + \theta_1 x$, the line |
| Parameters | $\theta_0$ and $\theta_1$, learned in training |
| Cost function | $J(\theta_0, \theta_1)$, the SSE divided by $2n$ |
| Goal | the $\theta_0$ and $\theta_1$ with the lowest $J$ |

```figure
bowl
A convex curve has one lowest point. A curve that is not convex can have a dip that is higher than the lowest point, where every small step leads uphill.
```

A function is **convex** when the straight segment between any two points of its graph lies on or above the graph. Its graph is then one bowl with no other dips, so a point from which every direction leads uphill is the lowest point of all, the **global minimum**. A curve that is not convex can have a higher dip, called a **local minimum**, where a search that stops once every step leads uphill can get stuck.

The cost of linear regression with squared errors is convex. With both $\theta_0$ and $\theta_1$ free, $J$ is a bowl-shaped surface over the plane of $(\theta_0, \theta_1)$ values, and it still has one lowest point: the line that training looks for.

## What comes next

Two methods find the lowest point of $J$: the **closed form solution** and **gradient descent**. For a straight line both find the same $\theta_0$ and $\theta_1$ (gradient descent to as many decimal places as wanted), and week 4 teaches how each one works. Week 4 also uses the sign of the slope of $J$, positive or negative, to tell which way to move a parameter to get closer to the lowest point.

## What to remember

- A residual is the true value minus the predicted value, $y - \hat{y}$, one for each row.
- Residuals cannot simply be added: misses in opposite directions cancel, and around the mean they always add to zero.
- The sum of squared errors squares each residual, then adds. $J(\theta) = \text{SSE} / 2n$, which is the mean squared error divided by 2. The $1/n$ makes it a cost per row; the $1/2$ cancels a 2 in later calculus. Neither changes which line is best.
- $J$ is a function of the parameters with the data held fixed. Each line is one point on its graph.
- For linear regression $J$ is convex: one bowl, one lowest point, and that point is the best fit line.

## Test yourself

1. The line $\hat{y} = 2 + x$ is fitted to the rows $(1, 4)$, $(2, 3)$ and $(3, 6)$. Find the residuals, the SSE and $J$.
2. A line has residuals 3, $-3$, 3 and $-3$. What do they add to, and what is the SSE? What does the plain sum hide?
3. A line has an SSE of 48 on 8 rows. What are its MSE and $J$? If every row is copied once, making 16 rows, which of SSE, MSE and $J$ change for the same line?
4. Draw from memory the $J$ curve for the rows $(1, 1)$, $(2, 2)$ and $(3, 3)$ with $\theta_0 = 0$. Mark slopes 0, 0.5, 1 and 1.5 with their costs.
5. In [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), the SSE scored clusters. What plays the part of the line there?
6. A model with many parameters reaches $J = 0$ on its training rows. Does that show it is a good model?

> **Answers.**
>
> 1. The predictions are 3, 4 and 5, so the residuals are 1, $-1$ and 1. The SSE is $1 + 1 + 1 = 3$, and $J = 3 / (2 \times 3) = 0.5$.
> 2. They add to 0. The SSE is $9 + 9 + 9 + 9 = 36$. The sum hides a miss of 3 on every row.
> 3. MSE $= 48 / 8 = 6$ and $J = 48 / 16 = 3$. With the rows copied, the SSE doubles to 96, while MSE and $J$ stay at 6 and 3: they are averages per row.
> 4. A U with its bottom at slope 1: slope 0 costs 2.33, 0.5 costs 0.58, 1 costs 0 and 1.5 costs 0.58. The formula is $J = \frac{7}{3}(\theta_1 - 1)^2$.
> 5. The centroid of each cluster: SSE adds the squared distance from each row to its centroid, where here it adds the squared distance to the line.
> 6. No. A model can fit its training rows exactly and still be wrong on new rows, which is overfitting ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Its cost on rows kept out of training shows how good it is.

## Figures

```html figure=which
<svg viewBox="0 0 300 200" role="img" aria-label="Six meals as dots, total bill against tip: bills 34 to 108 dollars, tips 5 to 17 dollars. Two straight lines run through the dots. Line A is tip = 0.1462 times bill minus 0.8188. Line B, dashed and steeper, is tip = 0.2 times bill minus 5. Both pass close to the dots.">
  <style>.which-dot { fill: var(--fg); } .which-b { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M40 170.0 H292 M40 170.0 V14"/>
  <path class="fig-line" d="M36 95.0 H40"/>
  <text class="fig-note" x="32" y="99.0" text-anchor="end">10</text>
  <path class="fig-line" d="M36 20.0 H40"/>
  <text class="fig-note" x="32" y="24.0" text-anchor="end">20</text>
  <text class="fig-note" x="32" y="174.0" text-anchor="end">0</text>
  <path class="fig-line" d="M40 170.0 V174.0"/>
  <text class="fig-note" x="40" y="186.0" text-anchor="middle">20</text>
  <path class="fig-line" d="M90.0 170.0 V174.0"/>
  <text class="fig-note" x="90.0" y="186.0" text-anchor="middle">40</text>
  <path class="fig-line" d="M190.0 170.0 V174.0"/>
  <text class="fig-note" x="190.0" y="186.0" text-anchor="middle">80</text>
  <path class="fig-line" d="M290.0 170.0 V174.0"/>
  <text class="fig-note" x="290.0" y="186.0" text-anchor="middle">120</text>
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
  <text class="fig-text" x="286" y="116.25">−5</text>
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
  <text class="fig-note" x="34" y="30.4">y</text>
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
