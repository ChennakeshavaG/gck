---
title: "The gradient, worked out, and the full algorithm"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The partial derivative of the cost, worked out step by step, then the simultaneous update, convergence test, norms, and feature scaling."
---

The [update rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) for gradient descent says: subtract the learning rate times the slope of the cost from each parameter. We wrote it as $\theta_j := \theta_j - \alpha \, \partial J / \partial \theta_j$. What we did not have was a formula for that slope, $\partial J / \partial \theta_j$, that a program can compute from the rows of data.

This post works out that formula, one step at a time, on the same five deliveries we have been using. With the formula in hand, three more pieces complete the algorithm: all parameters updated together, a test for convergence, and scaled features for a shorter walk.

## The example

Five deliveries. The input $x$ is the distance in km, and the output $y$ is the time in minutes: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10). The current line is $\hat{y} = 2 + x$, so $\theta_0 = 2$ and $\theta_1 = 1$. It does not fit yet: the [cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) is $J = 4$.

The gap of each row is prediction minus actual, $h_\theta(x^{(i)}) - y^{(i)}$, the same order used in the gradient descent post. ("Error" and "gap" mean the same thing here.) The [residual](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) is actual minus prediction, the opposite sign; squaring removes the difference in the cost.

The five gaps are $-1, +1, -2, -5, -3$. All but one are negative: the line is too low. At 4 km the prediction is $2 + 4 = 6$ while the actual time is 11, so the line is 5 minutes too low there.

```figure
data
Five deliveries as dots, the line 2 + x, and the gap of each row.
```

## One partial derivative per parameter

There are two parameters, $\theta_0$ and $\theta_1$, so at every point on the [contour map](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) the cost has two slopes: one for each parameter.

A **partial derivative** is the slope of a function along one of its inputs, with every other input held fixed. The notation uses a curly $\partial$ in place of $d$ as a reminder that other inputs exist and are being held still.

You compute it like any ordinary derivative, treating the other inputs as constants. For example, $f(a, b) = a^2 b$. Hold $b$ fixed and differentiate with respect to $a$: the result is $2ab$, the same way that $7a^2$ gives $14a$. Hold $a$ fixed and differentiate with respect to $b$: the result is $a^2$.

For a [deeper treatment of partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), see the maths notes.

The **gradient** of $J$, written $\nabla J$ and said "nabla J", is the list of all the partial derivatives. At the line $2 + x$, the gradient turns out to be $(-2, -8)$, as the worked example below will show.

With $d$ features, the [prediction is a weighted sum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) of $d + 1$ terms (including $x_0 = 1$), so there are $d + 1$ parameters and $d + 1$ entries in the gradient.

Where the gradient is not zero, it points in the direction in which the cost rises fastest. Gradient descent steps the opposite way. The [reason this is the best direction for a small step](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/) comes from a first-order approximation of the cost surface.

The figure below slices the cost surface through the point $(\theta_0, \theta_1) = (2, 1)$ in two directions. In the top panel the line's slope is fixed at 1 and only the intercept moves: the slope of $J$ there is $-2$. In the bottom panel the intercept is fixed at 2 and only the line's slope moves: the slope of $J$ there is $-8$, four times as steep. Both panels use the same scale.

```figure
slices
The cost surface at the line 2 + x, sliced two ways through the same point.
```

## The chain rule, a refresher

To differentiate the cost, we need the chain rule, because the cost squares a gap, and the gap contains the parameters. That is two layers: a function inside a function.

The **chain rule** says: for a function inside a function, take the derivative of the outer function (evaluated at the inner value) and multiply it by the derivative of the inner function. For a [slower walkthrough of the chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/), see the maths notes.

Applied to $u^2$ where $u$ is any expression in $t$ that has a derivative:

$$
\frac{d}{dt} \, u^2
  = 2u \, \frac{du}{dt}
$$

Take $u = 3t + 1$. The derivative of $u^2$ with respect to $t$ is $2(3t + 1) \times 3$. At $t = 1$ that gives $2 \times 4 \times 3 = 24$.

A quick check: when $t$ goes from 1 to 1.01, $u$ goes from 4 to 4.03, and $u^2$ goes from 16 to 16.2409. The change is 0.2409 over an interval of 0.01, which is about 24.

```figure
chain
The chain from t to u to u squared, with rates of change at each link.
```

## Differentiating one row

Before writing the full derivation in symbols, it helps to trace the chain rule through a single delivery. Take the 4 km delivery, which arrived in 11 minutes.

The line's slope is $\theta_1 = 1$. The prediction is $2 + 1 \times 4 = 6$. Because this row has 4 km, the prediction changes 4 times as fast as $\theta_1$ changes. The gap is $6 - 11 = -5$, which changes as fast as the prediction. The squared gap is 25, and by the chain rule its rate of change with respect to the gap is $2 \times (-5) = -10$. Multiply the rates through the chain: $4 \times 1 \times (-10) = -40$. That is how fast this row's squared gap changes when $\theta_1$ changes.

```figure
row
The chain rule applied to one delivery: 4 km in 11 minutes.
```

## The derivation, step by step

Now the same thing in symbols, for every row and any parameter $\theta_j$. Write the prediction as the sum $\sum_k \theta_k x_k^{(i)}$ with [$x_0^{(i)} = 1$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/):

$$
\begin{aligned}
&\frac{\partial J}{\partial \theta_j} = \\
&\frac{\partial}{\partial \theta_j}
  \Bigg[
    \frac{1}{2n}
    \sum_{i=1}^{n}
    \Big(
      \sum_{k=0}^{d}
        \theta_k x_k^{(i)} \\
&\qquad\qquad
      - y^{(i)}
    \Big)^{2}
  \Bigg]
\end{aligned}
$$

Here $i$ counts the $n$ rows, $k$ counts the $d + 1$ terms of one prediction, and $j$ is the one parameter whose slope we want.

**Step 1.** The constant $1/(2n)$ stays in front. The derivative of a sum is the sum of the derivatives. Let $u^{(i)}$ stand for the inner bracket, the gap of row $i$:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_j}
  &= \frac{1}{2n}
     \sum_{i=1}^{n}
     \frac{\partial}{\partial \theta_j}
     \left( u^{(i)} \right)^2
\end{aligned}
$$

**Step 2.** Apply the chain rule to the square:

$$
\begin{aligned}
\frac{\partial}{\partial \theta_j}
  \left( u^{(i)} \right)^2
  &= 2 \, u^{(i)} \,
     \frac{\partial u^{(i)}}
          {\partial \theta_j}
\end{aligned}
$$

**Step 3.** Inside the gap, $y^{(i)}$ is a number from the data. Every term $\theta_k x_k^{(i)}$ with $k \neq j$ is treated as a constant because $\theta_j$ is the only variable, and the derivative of a constant is 0. All those terms drop out. What remains is $\theta_j x_j^{(i)}$, whose derivative with respect to $\theta_j$ is:

$$
\frac{\partial u^{(i)}}
     {\partial \theta_j}
  = x_j^{(i)}
$$

**Step 4.** Put steps 2 and 3 back into step 1. The factor of 2 from the chain rule cancels the 2 in $1/(2n)$. That cancellation is [the reason the half is in the cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_j}
  &= \frac{1}{n}
     \sum_{i=1}^{n}
     \left(
       h_\theta(x^{(i)})
       - y^{(i)}
     \right)
     x_j^{(i)}
\end{aligned}
$$

In words: the slope of the cost for parameter $\theta_j$ is the average, over all the rows, of gap times that row's value of feature $j$.

The factor $x_j^{(i)}$ is the feature's contribution. A row with a large $x_j$ (positive or negative) has a prediction that moves further when $\theta_j$ changes, so its gap counts for more in the derivative.

This result tells you how fast the cost changes when $\theta_j$ changes slightly. It holds for this cost (squared gaps) and this model (prediction as a weighted sum). Another cost function or model has its own derivative. For [every line of this derivation with the matrix form](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/), see the full write-up.

## Working it out for the five deliveries

The figure below holds the full table for the line $2 + x$. The "error" column is each gap, and the last column multiplies each gap by that row's distance. The sums are $-10$ and $-40$. The means are $-2$ and $-8$: the two entries of the gradient.

```figure
grad
The five gaps and each gap times km, with the means that give the gradient.
```

The mean of the error column, $-2$, is the slope of $J$ for the intercept $\theta_0$. That is because the intercept's feature is $x_0 = 1$, so gap times feature is just the gap. The mean of the last column, $-8$, is the slope for $\theta_1$: each gap times $x_1$.

Notice that the sum of the last column, $-40$, is a different $-40$ from the one in the single-row chain earlier. There, $-40$ was the rate of change of one row's squared gap. The 4 km row contributes $-20$ to the sum here, half of its $-40$ from the chain, because the factor of 2 has been cancelled by the $1/(2n)$.

## The update

With the gradient in hand, the [update rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) becomes:

$$
\begin{aligned}
&\theta_j := \theta_j \\
  &\quad - \alpha \, \frac{1}{n}
  \sum_{i=1}^{n}
  \left(
    h_\theta(x^{(i)})
    - y^{(i)}
  \right)
  x_j^{(i)}
\end{aligned}
$$

Here $\alpha$ is the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) and $:=$ means "becomes".

For one feature, the two equations are:

$$
\begin{aligned}
&\theta_0 := \theta_0 \\
  &\quad - \alpha \, \frac{1}{n}
  \sum_{i=1}^{n}
  \left(
    h_\theta(x^{(i)})
    - y^{(i)}
  \right) \\
&\theta_1 := \theta_1 \\
  &\quad - \alpha \, \frac{1}{n}
  \sum_{i=1}^{n}
  \left(
    h_\theta(x^{(i)})
    - y^{(i)}
  \right)
  x^{(i)}
\end{aligned}
$$

With two features there would be three equations, identical in shape except for the last factor. A [worked iteration with two features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) follows the same pattern.

With $\alpha = 0.1$ on our data: $\theta_0 = 2 - 0.1 \times (-2) = 2.2$ and $\theta_1 = 1 - 0.1 \times (-8) = 1.8$. The cost falls from 4 to 1.22. Both slopes were negative, confirming that the line was too low on average. The largest gaps are on the long deliveries, where $x$ is large, so $\theta_1$ moves four times as far as $\theta_0$.

You will sometimes see the same equations written with weights $w_j$ in place of $\theta_j$ (also $\beta_j$), and $w_j'$ for the new value. With two features the prediction is $\hat{y} = w_0 + w_1 x_1 + w_2 x_2$.

## All parameters at once

The **simultaneous update** rule says: compute every partial derivative from the old parameters, and only then change any parameter.

The reason is that the gradient describes the cost surface at one point, so all its entries must be measured at that point. If you change $\theta_0$ first and then measure the slope for $\theta_1$, that second slope is measured at a point that is neither the old line nor the new one.

```figure
both
Two ways to apply one iteration: all at once, and one at a time.
```

Starting from $(\theta_0, \theta_1) = (2, 1)$ with $\alpha = 0.1$, the simultaneous update measures both slopes at $(2, 1)$, getting $-2$ and $-8$, and arrives at $(2.2, 1.8)$. Updating one at a time, $\theta_0$ moves first to 2.2. The slope for $\theta_1$ is then measured at $(2.2, 1)$, where it turns out to be $-7.4$, and the result is $(2.2, 1.74)$.

The one-at-a-time result is a different method. It can also reach the bottom: here its cost after the step is about 1.16, against 1.22 for the simultaneous update. So it does not always do worse. But it no longer follows the gradient, and its result depends on the order of the parameters.

In code, the fix is straightforward: compute the gaps once at the start of the iteration, store them, and have every update read from that stored array.

```java
// One iteration. x[i][0] is 1 for every row.
double[] error = new double[n];
for (int i = 0; i < n; i++) {
    error[i] = predict(theta, x[i]) - y[i];
}

double[] next = new double[d + 1];
for (int j = 0; j <= d; j++) {
    double slope = 0;
    for (int i = 0; i < n; i++) {
        slope += error[i] * x[i][j];
    }
    next[j] = theta[j] - alpha * slope / n;
}
theta = next;  // all parameters change together
```

The `predict` method returns the weighted sum of `theta` and one row. This has the same shape as an animation loop that computes every particle's next position from the previous frame, then swaps the frames.

## The full algorithm

1. Choose starting values for $\theta$.
2. Compute the gaps, then all the partial derivatives, from the current $\theta$.
3. Change all the parameters together.
4. Repeat steps 2 and 3 until convergence.

## Testing for convergence

We already know three [stopping rules](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): a good enough score, a fixed number of [epochs](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), or a threshold on the change in cost.

The threshold can also be put on the parameters themselves. After a simultaneous update, both the old and the new vector of parameters are at hand:

$$
\left\lVert
  \theta_{new} - \theta_{old}
\right\rVert_2
  < \epsilon
$$

The double bars with a subscript 2 are the L2 norm of the difference: its straight-line length, defined in the next section. The Greek letter $\epsilon$ (epsilon) is the threshold. If the length of the step falls below $\epsilon$, stop and assume convergence. Otherwise, run another iteration.

From $(2, 1)$ to $(2.2, 1.8)$, the step is $(0.2, 0.8)$:

$$
\sqrt{0.2^2 + 0.8^2}
  = \sqrt{0.68}
  \approx 0.82
$$

With $\epsilon = 0.05$ this is well above the threshold, so the walk continues.

```figure
length
The step from (2, 1) to (2.2, 1.8) in the parameter plane, with its length.
```

Is $\epsilon$ a constant? Yes, one constant for the entire run. Like the learning rate, it is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), set before training, not computed from the data. Someone who knows the application sets it, or finds it by trial and error.

How much error the application can accept decides how tight $\epsilon$ must be. A rough screening test might accept a margin of 20 percent. Radar data sent to aircraft might not accept even 1 percent. Those percentages are errors of the final result, not values of $\epsilon$: here $\epsilon$ is in the units of the parameters.

A caution: a short step means that the gradient is small or the learning rate is small. It does not guarantee that the bottom is near. The scaling section below gives an example.

## L1 and L2 norms

A **norm** is a rule that assigns a single number to a vector as a measure of its size.

The **L2 norm** of a vector $v$ is the square root of the sum of its squared entries. It is the straight-line length from the start of the vector to its end, which is the [Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/):

$$
\lVert v \rVert_2
  = \sqrt{v_1^2 + v_2^2 + \ldots}
$$

The **L1 norm** is the sum of the absolute values of the entries:

$$
\lVert v \rVert_1
  = \lvert v_1 \rvert
  + \lvert v_2 \rvert
  + \ldots
$$

Here $v_1, v_2, \ldots$ are the entries of $v$.

For the vector $(3, 4)$: the L2 norm is $\sqrt{9 + 16} = 5$ and the L1 norm is $3 + 4 = 7$. For the step $(0.2, 0.8)$ from the update above: the L1 norm is 1.0 and the L2 norm is about 0.82.

Squaring lets the largest entry dominate the L2 norm. The L1 norm counts every entry in proportion to its size.

```figure
norms
The vector (3, 4) on a grid: the straight line is 5 long, the route along the grid is 7.
```

Both norms return later as penalties on the size of the parameters. The L2 norm is [often chosen to hold overfitting down](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). The L1 norm is [often chosen when picking features and a readable model matter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/), since it can set some parameters to exactly zero; it also holds overfitting down. For [more on both norms](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/), see the depth post.

## Why feature scaling shortens the walk

Before looking at the figure, try to predict: if the distance column is standardized (zero mean, unit standard deviation), does gradient descent need fewer steps, more steps, or the same number to reach the bottom?

The answer is fewer, and the difference is dramatic.

The [z-score](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) of the distance column is $z = (x - \mu) / \sigma$. The mean is $\mu = 3$ and the standard deviation is $\sigma = \sqrt{2} \approx 1.41$ (dividing by $n$). The column becomes $-1.41, -0.71, 0, 0.71, 1.41$: mean 0, standard deviation 1.

The best-fit line in the original units is $\hat{y} = 1 + 2x$, which is the same line as $\hat{y} = 7 + 2.83z$ in standardized units. The starting line is $\hat{y} = 10 - x$, which is the same as $\hat{y} = 7 - 1.41z$, with a cost of $J = 10$.

With distance in km, the [contour rings](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) are long and narrow. The cost rises steeply across the valley and hardly at all along it. The learning rate has to suit the steep direction: above about 0.17 the walk diverges. Along the valley floor the slope of $J$ is tiny, and a small rate times a tiny slope makes a very short step.

With distance standardized, the rings are circles. The cost is equally steep in every direction from the lowest point, so the step against the gradient points straight towards it. Larger rates are safe: anything below 2 converges here. At $\alpha = 1$ the first step lands on the lowest point.

At the same starting line and $\alpha = 0.1$:

| Column | Steps to $J < 1.01$ | $J$ at step 33 |
| --- | --- | --- |
| km | 195 | about 3.46 |
| standardized | 33 | about 1.009 |

```figure
scale
Both contour maps on the same scale, with the path of gradient descent at a learning rate of 0.1. The intercept runs across and the weight on the distance column runs up. The rings are at costs 2, 5 and 10.
```

The more the scales of the columns differ, the narrower the valley. If distance were measured in metres instead of kilometres, the learning rate would have to stay below about 0.0000002.

The lowest cost is the same, $J = 1$, and the best-fit line is the same line. Scaling changes the walk, not the best fit. (This is true for plain linear regression with an intercept and no penalty.)

The convergence test is also affected. With $\epsilon = 0.05$ and $\alpha = 0.1$, the km walk stops at step 70 on the line $3.77 + 1.23x$, where $J$ is about 1.70, far from the best line. The steps are short because the valley is flat, not because the bottom is near. The standardized walk stops at step 22, where $J$ is about 1.09. Scaling makes the convergence test safer, and a smaller $\epsilon$ helps too.

The circles are exact here because there is only one feature. With several features, scaling makes the scales alike and usually makes the rings rounder, but [features that nearly repeat each other](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) still leave a valley.

Scaling here means [z-score standardization or min-max normalization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/).

The demo below shows both walks, one map above the other, with the same starting line and the same learning rate. Use "step" to advance one iteration, or "10 steps" to advance ten. Tap "lower" and "higher", or drag along the track, to change the rate (from 0.05 to 1 in steps of 0.05) and "start again" to reset. Watch both costs as you go.

```js canvas title="The same walk, unscaled and scaled" size=340x520 hide-code
// Gradient descent on the five deliveries, run twice from the same starting
// line and with the same learning rate. Upper map: distance in km. Lower
// map: distance standardized, z = (km - 3) / 1.414. Each map shows the cost
// as rings over the two parameters, and the path the parameters take.
var KM = [1, 2, 3, 4, 5], MIN = [4, 3, 7, 11, 10], N = 5;
var Z = KM.map(function (x) { return (x - 3) / Math.SQRT2; });
var RMIN = 0.05, RMAX = 1, RSTEP = 0.05;
var rate = 0.1;

// One walk: its feature column, where it starts, and every point so far.
function walk(xs, start, lowest) {
  return { xs: xs, start: start, lowest: lowest, path: [start] };
}
// Both starts are the same line, 10 - 1 x km, written for each column.
var raw = walk(KM, [10, -1], [1, 2]);
var std = walk(Z, [7, -Math.SQRT2], [7, 2 * Math.SQRT2]);

function cost(wk, p) {
  var s = 0;
  for (var i = 0; i < N; i++) {
    var e = p[0] + p[1] * wk.xs[i] - MIN[i];
    s += e * e;
  }
  return s / (2 * N);
}
function now(wk) { return wk.path[wk.path.length - 1]; }
// A walk has left for good once its cost is past a million.
function lost(wk) { return cost(wk, now(wk)) > 1e6; }

// One iteration: both slopes of J are measured at the old point, then both
// parameters change together.
function stepWalk(wk) {
  if (lost(wk)) return;
  var p = now(wk), g0 = 0, g1 = 0;
  for (var i = 0; i < N; i++) {
    var e = p[0] + p[1] * wk.xs[i] - MIN[i];
    g0 += e;
    g1 += e * wk.xs[i];
  }
  wk.path.push([p[0] - rate * g0 / N, p[1] - rate * g1 / N]);
}
function step(times) {
  for (var k = 0; k < times; k++) { stepWalk(raw); stepWalk(std); }
}
function again() { raw.path = [raw.start]; std.path = [std.start]; }
function steps() { return std.path.length - 1; }

// A new learning rate starts both walks again.
function setRate(v) {
  v = Math.round(v / RSTEP) * RSTEP;
  v = Math.max(RMIN, Math.min(RMAX, v));
  v = Math.round(v * 100) / 100;
  if (v !== rate) { rate = v; again(); }
}

// Layout, in canvas units. Both maps use one scale: 13.5 units for a
// change of 1 in a parameter, across and up.
var LX = 24, U = 13.5, AMIN = -10, AMAX = 12, LW = (AMAX - AMIN) * U;
var maps = [
  { wk: raw, title: 'distance in km', top: 72, lo: -1.6, hi: 5.4, h11: 1, h12: 3, h22: 11 },
  { wk: std, title: 'distance standardized', top: 212, lo: -2.2, hi: 7.4, h11: 1, h12: 0, h22: 1 },
];
var TRACK = 394, BY1 = 416, BY2 = 468, BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function mx(a) { return LX + (a - AMIN) * U; }
function my(m, b) { return m.top + (m.hi - b) * U; }
function trackX(r) { return 30 + (r - RMIN) / (RMAX - RMIN) * (w - 60); }

var buttons = [
  { label: 'lower',       act: function () { setRate(rate - RSTEP); }, x: 12,  y: BY1, w: 152 },
  { label: 'higher',      act: function () { setRate(rate + RSTEP); }, x: 176, y: BY1, w: 152 },
  { label: 'start again', act: again,                                  x: 12,  y: BY2, w: 104 },
  { label: 'step',        act: function () { step(1); },               x: 124, y: BY2, w: 92 },
  { label: '10 steps',    act: function () { step(10); },              x: 224, y: BY2, w: 104 },
];
function isOff(b) {
  if (b.label === 'lower') return rate <= RMIN;
  if (b.label === 'higher') return rate >= RMAX;
  if (b.label === 'start again') return steps() === 0;
  return steps() >= 2000;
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
function onTrack(pos) { return pos.y > TRACK - 20 && pos.y < TRACK + 18; }
function rateAt(pos) { return RMIN + (pos.x - 30) / (w - 60) * (RMAX - RMIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setRate(rateAt(pos));
    draw();
    return;
  }
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!isOff(b)) b.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setRate(rateAt(getPos(e)));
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

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a >= 100000) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  return v.toFixed(2);
}
// A walk has arrived when its cost is within 0.01 of the lowest cost, 1.
function arrived(wk) { return cost(wk, now(wk)) < 1.01; }

// Where the two walks stand, in words.
function say() {
  if (steps() === 0) return 'the same starting line. Tap step.';
  if (lost(raw)) return 'km: J grows without limit';
  if (arrived(raw) && arrived(std)) return 'both are at the lowest point';
  var up = raw.path.length > 1 &&
    cost(raw, now(raw)) > cost(raw, raw.path[raw.path.length - 2]);
  if (up) return 'km: J is rising. The rate is too large';
  if (arrived(std)) return 'standardized has arrived; km has not';
  return 'neither has arrived yet';
}

// The ring of cost c on a map: an ellipse whose shape comes from the
// three numbers h11, h12, h22 (the means of 1, x and x squared).
function ring(m, c) {
  var l11 = Math.sqrt(m.h11), l21 = m.h12 / l11;
  var l22 = Math.sqrt(m.h22 - l21 * l21);
  var r = Math.sqrt(2 * (c - 1));
  ctx.beginPath();
  for (var i = 0; i <= 72; i++) {
    var t = Math.PI * 2 * i / 72;
    var d1 = r * Math.sin(t) / l22;
    var d0 = (r * Math.cos(t) - l21 * d1) / l11;
    var x = mx(m.wk.lowest[0] + d0), y = my(m, m.wk.lowest[1] + d1);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function drawMap(m) {
  var wk = m.wk, base = my(m, m.lo), i;
  // Axes and their numbers.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, base + 0.5); ctx.lineTo(LX + LW, base + 0.5);
  ctx.moveTo(LX + 0.5, base); ctx.lineTo(LX + 0.5, m.top);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [-10, 0, 10].forEach(function (a) { ctx.fillText(String(a), mx(a), base + 15); });
  ctx.textAlign = 'right';
  [0, 4].forEach(function (b) { ctx.fillText(String(b), LX - 5, my(m, b) + 4); });
  ctx.textAlign = 'center';
  ctx.fillText('intercept', mx(5), base + 15);

  // Rings, lowest point and path, cut off at the edges of the map.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, m.top, LW, base - m.top);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  [2, 5, 10].forEach(function (c) { ring(m, c); });
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(mx(wk.lowest[0]), my(m, wk.lowest[1]), 3, 0, Math.PI * 2);
  ctx.fill();
  // Far points are pulled in so the browser is not asked to draw at huge
  // coordinates.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i < wk.path.length; i++) {
    var x = mx(near(wk.path[i][0], -200, 200)), y = my(m, near(wk.path[i][1], -200, 200));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  var p = now(wk);
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(mx(near(p[0], -200, 200)), my(m, near(p[1], -200, 200)), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The title and the cost now, in a row above the map.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(m.title, 16, m.top - 8);
  ctx.textAlign = 'right';
  ctx.fillStyle = NOW;
  ctx.font = '15px monospace';
  ctx.fillText('J ' + show(cost(wk, p)), w - 16, m.top - 8);
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.textAlign = 'left';
  ctx.fillText('rate ' + rate.toFixed(2), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + steps(), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 42);

  maps.forEach(drawMap);

  // The slider: a track for the learning rate, with a knob at its value.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('learning rate', 16, TRACK - 16);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(RMIN), TRACK);
  ctx.lineTo(trackX(RMAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(rate), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = isOff(b);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

draw();
```

Three things to find in the demo: which cost falls faster at $\alpha = 0.1$; the first rate at which the cost of the km walk rises instead of falling; and the rate at which the standardized walk arrives at the bottom in one step.

> **Answers.** The standardized cost falls faster. The km walk's cost rises at a rate of 0.20. The standardized walk arrives in one step at a rate of 1.00.

## What else affects convergence

Whether gradient descent converges, and how soon, depends on five things. Scaling is one of them.

1. **Features chosen.** Two columns that nearly repeat each other stretch the surface into a valley, even when scaled, so feature selection comes first. Exact repeats mean there is [no single lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/).
2. **Rows.** They should be independent and identically distributed, [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). With updates that read all the rows, the walk goes down the same way without it, but the lowest point may then be a poor fit for new rows.
3. **Starting parameters.** For the [convex cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) of linear regression with a suitable rate, every start reaches the lowest cost, after more or fewer iterations. Other models: the start can decide [which valley](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) the walk ends in.
4. **Hyperparameters** $\alpha$ and $\epsilon$, set before the run.
5. **Feature scaling:** [normalization or standardization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\partial J / \partial \theta_j$ | "partial J by partial theta j": slope of $J$ for that parameter, others held fixed |
| $\nabla J$ | "nabla J": the gradient, all the partial derivatives in a list |
| $h_\theta(x^{(i)}) - y^{(i)}$ | "h theta of x i, minus y i": gap of row $i$, prediction minus actual |
| $x_j^{(i)}$ | "x j, i": value of feature $j$ in row $i$; $x_0$ is always 1 |
| $\alpha$ | "alpha": learning rate |
| $\epsilon$ | "epsilon": threshold of the convergence test |
| $\lVert v \rVert_2$, $\lVert v \rVert_1$ | "L2 norm of v", "L1 norm of v" |
| $\mu$, $\sigma$ | "mu", "sigma": mean and standard deviation of a column |

## What to remember

- The slope of $J$ for $\theta_j$ is the average over the rows of gap times feature $j$. For $\theta_0$ the feature is 1.
- All parameters are updated together, from gaps computed with the old parameters.
- Stop when $\lVert \theta_{new} - \theta_{old} \rVert_2 < \epsilon$. The threshold $\epsilon$ is a hyperparameter, set for the application.
- L2 norm: square root of the sum of squares. L1 norm: sum of absolute values.
- Features on similar scales usually give rounder contour rings, a shorter walk, and a larger safe learning rate.

## Test yourself

1. Start from the line $\hat{y} = x$ ($\theta_0 = 0$, $\theta_1 = 1$), with the same five deliveries and $\alpha = 0.1$. What are the five gaps, both partial derivatives, and both parameters after one update?

2. Differentiate $(5 - 2t)^2$ with the chain rule. What is the value at $t = 1$?

3. What are the L1 and L2 norms of $(-6, 8)$? Then: the parameters move from $(1.5, 1.9)$ to $(1.47, 1.94)$, and $\epsilon = 0.1$. Does the loop stop?

4. A loop computes the slope for `theta[0]`, stores the new value in `theta[0]`, then computes the slope for `theta[1]`. Which rule does it break, and how would you repair it?

5. A table has two columns: age (18 to 70) and income (12,000 to 98,000). Describe the contour map of the cost, what gradient descent does on it, and the repair.

6. Draw from memory the two contour maps of the same data, unscaled and scaled, with the path on each.

> **Answers.**
>
> 1. Gaps: $-3, -1, -4, -7, -5$. Mean of the gaps: $-4$. Gaps times $x$: $-3, -2, -12, -28, -25$, mean $-14$. Update: $\theta_0 = 0 - 0.1 \times (-4) = 0.4$. $\theta_1 = 1 - 0.1 \times (-14) = 2.4$.
>
> 2. Let $u = 5 - 2t$. Then $d(u^2)/dt = 2u \times (-2)$, which is $-4(5 - 2t)$. At $t = 1$: $-4 \times 3 = -12$.
>
> 3. L1: $6 + 8 = 14$. L2: $\sqrt{36 + 64} = 10$. The change is $(-0.03, 0.04)$, with L2 norm $\sqrt{0.0009 + 0.0016} = 0.05$. That is below 0.1, so the loop stops.
>
> 4. It breaks the simultaneous update rule. The second slope is measured with a new $\theta_0$ and an old $\theta_1$, so the two slopes together are not the gradient at any single point. Repair: compute and store all gaps first, compute both new values from them, then assign both.
>
> 5. Very long narrow ellipses, because incomes are far larger numbers than ages. The learning rate must be tiny or the walk diverges across the narrow direction, and then it creeps along the valley in many small steps. Repair: scale both columns first (z-score or min-max).
>
> 6. Unscaled: long narrow ellipses, path drops into the valley and then creeps along its floor in many small steps. Scaled: circles, path goes straight to the centre in few steps.

## Figures

```html figure=data
<svg viewBox="0 0 300 176" role="img" aria-label="Five deliveries as dots: 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. The line 2 plus 1 times km runs below most of them. The error of each row, prediction minus actual, is drawn as a gap: −1, +1, −2, −5 and −3 minutes.">
  <style>.data-dot { fill: var(--fg); } .data-gap { stroke: var(--fg); }</style>
  <path class="fig-line" d="M30 152 H262 M30 152 V14"/>
  <path class="fig-line" d="M26 97 H30"/>
  <text class="fig-note" x="23" y="101" text-anchor="end">5</text>
  <path class="fig-line" d="M26 42 H30"/>
  <text class="fig-note" x="23" y="46" text-anchor="end">10</text>
  <path class="fig-line" d="M70 152 V156"/>
  <text class="fig-note" x="70" y="168" text-anchor="middle">1</text>
  <path class="fig-line" d="M110 152 V156"/>
  <text class="fig-note" x="110" y="168" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 152 V156"/>
  <text class="fig-note" x="150" y="168" text-anchor="middle">3</text>
  <path class="fig-line" d="M190 152 V156"/>
  <text class="fig-note" x="190" y="168" text-anchor="middle">4</text>
  <path class="fig-line" d="M230 152 V156"/>
  <text class="fig-note" x="230" y="168" text-anchor="middle">5</text>
  <text class="fig-note" x="36" y="20">minutes</text>
  <text class="fig-note" x="262" y="168" text-anchor="end">km</text>
  <path class="fig-line fig-focus" d="M38 127.8 L250 69.5"/>
  <text class="fig-note" x="255" y="73.5">2 + x</text>
  <path class="fig-line data-gap" d="M70 119 V108 M67 119 H73 M67 108 H73"/>
  <text class="fig-note" x="70" y="100" text-anchor="middle">−1</text>
  <circle class="data-dot" cx="70" cy="108" r="3.5"/>
  <path class="fig-line data-gap" d="M110 108 V119 M107 108 H113 M107 119 H113"/>
  <text class="fig-note" x="110" y="136" text-anchor="middle">+1</text>
  <circle class="data-dot" cx="110" cy="119" r="3.5"/>
  <path class="fig-line data-gap" d="M150 97 V75 M147 97 H153 M147 75 H153"/>
  <text class="fig-note" x="158" y="88">−2</text>
  <circle class="data-dot" cx="150" cy="75" r="3.5"/>
  <path class="fig-line data-gap" d="M190 86 V31 M187 86 H193 M187 31 H193"/>
  <text class="fig-text" x="198" y="60.5">−5</text>
  <circle class="data-dot" cx="190" cy="31" r="3.5"/>
  <path class="fig-line data-gap" d="M230 75 V42 M227 75 H233 M227 42 H233"/>
  <text class="fig-note" x="238" y="60.5">−3</text>
  <circle class="data-dot" cx="230" cy="42" r="3.5"/>
  <text class="fig-text" x="182" y="62.5" text-anchor="end">error</text>
</svg>
```

```html figure=slices
<svg viewBox="0 0 300 324" role="img" aria-label="Two panels with the same scales, each a U-shaped curve of the cost J. Top: the line's slope is fixed at 1 and the intercept moves. At intercept 2 the cost is 4 and the curve has a slope of −2. Bottom: the intercept is fixed at 2 and the line's slope moves. At a line's slope of 1 the cost is 4 and the curve has a slope of −8, four times as steep.">
  <style>.slices-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">line's slope fixed at 1</text>
  <path class="fig-line" d="M30 118 H278 M30 118 V22"/>
  <path class="fig-line" d="M26 86 H30"/>
  <text class="fig-note" x="23" y="90" text-anchor="end">4</text>
  <path class="fig-line" d="M26 54 H30"/>
  <text class="fig-note" x="23" y="58" text-anchor="end">8</text>
  <path class="fig-line" d="M30 118 V122"/>
  <text class="fig-note" x="30" y="134" text-anchor="middle">0</text>
  <path class="fig-line" d="M90 118 V122"/>
  <text class="fig-note" x="90" y="134" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 118 V122"/>
  <text class="fig-note" x="150" y="134" text-anchor="middle">4</text>
  <path class="fig-line" d="M210 118 V122"/>
  <text class="fig-note" x="210" y="134" text-anchor="middle">6</text>
  <path class="fig-line" d="M270 118 V122"/>
  <text class="fig-note" x="270" y="134" text-anchor="middle">8</text>
  <text class="fig-note" x="278" y="148" text-anchor="end">intercept</text>
  <path class="fig-line" d="M30 38 L36 44.2 L42 50.2 L48 55.8 L54 61 L60 66 L66 70.6 L72 75 L78 79 L84 82.6 L90 86 L96 89 L102 91.8 L108 94.2 L114 96.2 L120 98 L126 99.4 L132 100.6 L138 101.4 L144 101.8 L150 102 L156 101.8 L162 101.4 L168 100.6 L174 99.4 L180 98 L186 96.2 L192 94.2 L198 91.8 L204 89 L210 86 L216 82.6 L222 79 L228 75 L234 70.6 L240 66 L246 61 L252 55.8 L258 50.2 L264 44.2 L270 38"/>
  <path class="fig-line fig-focus" d="M54 66.8 L126 105.2"/>
  <circle class="slices-at" cx="90" cy="86" r="4"/>
  <text class="fig-text" x="120" y="40">slope of J: −2</text>
  <text class="fig-note" x="8" y="174">intercept fixed at 2</text>
  <path class="fig-line" d="M30 278 H278 M30 278 V182"/>
  <path class="fig-line" d="M26 246 H30"/>
  <text class="fig-note" x="23" y="250" text-anchor="end">4</text>
  <path class="fig-line" d="M26 214 H30"/>
  <text class="fig-note" x="23" y="218" text-anchor="end">8</text>
  <path class="fig-line" d="M30 278 V282"/>
  <text class="fig-note" x="30" y="294" text-anchor="middle">0</text>
  <path class="fig-line" d="M90 278 V282"/>
  <text class="fig-note" x="90" y="294" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 278 V282"/>
  <text class="fig-note" x="150" y="294" text-anchor="middle">4</text>
  <path class="fig-line" d="M210 278 V282"/>
  <text class="fig-note" x="210" y="294" text-anchor="middle">6</text>
  <path class="fig-line" d="M270 278 V282"/>
  <text class="fig-note" x="270" y="294" text-anchor="middle">8</text>
  <text class="fig-note" x="278" y="308" text-anchor="end">line's slope</text>
  <path class="fig-line" d="M40.5 185.8 L42.6 193.9 L44.6 201.6 L46.7 208.9 L48.8 215.8 L50.8 222.3 L52.9 228.3 L54.9 233.9 L57 239.2 L59.1 244 L61.1 248.3 L63.2 252.3 L65.2 255.9 L67.3 259 L69.4 261.7 L71.4 264 L73.5 265.9 L75.6 267.4 L77.6 268.4 L79.7 269.1 L81.8 269.3 L83.8 269.1 L85.9 268.5 L87.9 267.4 L90 266 L92.1 264.1 L94.1 261.9 L96.2 259.2 L98.3 256.1 L100.3 252.6 L102.4 248.6 L104.4 244.3 L106.5 239.5 L108.6 234.3 L110.6 228.7 L112.7 222.7 L114.8 216.3 L116.8 209.4 L118.9 202.1 L120.9 194.5 L123 186.4"/>
  <path class="fig-line fig-focus" d="M46.5 217.2 L73.5 274.8"/>
  <circle class="slices-at" cx="60" cy="246" r="4"/>
  <text class="fig-text" x="140" y="200">slope of J: −8</text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 194" role="img" aria-label="A chain of three boxes for t equal to 1. The first holds t = 1. The second holds u = 3t + 1 = 4, which changes 3 times as fast as t. The third holds u times u = 16, which changes 2u = 8 times as fast as u. So u times u changes 3 times 8 = 24 times as fast as t.">
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-box0" x="8" y="8" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="26">t = 1</text>
  <path class="fig-line" d="M40 36 V70" marker-end="url(#chain-arrow)" data-to="chain-box1"/>
  <text class="fig-note" x="52" y="57">3 times as fast as t</text>
  <rect class="fig-box" id="chain-box1" x="8" y="70" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="88">u = 3t + 1 = 4</text>
  <path class="fig-line" d="M40 98 V132" marker-end="url(#chain-arrow)" data-to="chain-box2"/>
  <text class="fig-note" x="52" y="119">2u = 8 times as fast as u</text>
  <rect class="fig-box" id="chain-box2" x="8" y="132" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="150">u × u = 16</text>
  <text class="fig-text" x="8" y="182">t to u × u: 3 × 8 = 24</text>
</svg>
```

```html figure=row
<svg viewBox="0 0 300 256" role="img" aria-label="The same chain for the delivery of 4 km in 11 minutes and the line 2 plus 1 times km. The line's slope is 1. The prediction, 2 + 1 times 4 = 6, changes 4 times as fast as the line's slope, because this row has 4 km. The error, 6 − 11 = −5, changes as fast as the prediction. The squared error, 25, changes 2 times −5 = −10 times as fast as the error. So the squared error of this row changes 4 times 1 times −10 = −40 times as fast as the line's slope.">
  <defs><marker id="row-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="row-box0" x="8" y="8" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="26">line's slope: 1</text>
  <path class="fig-line" d="M40 36 V70" marker-end="url(#row-arrow)" data-to="row-box1"/>
  <text class="fig-note" x="52" y="57">4 times as fast (4 km)</text>
  <rect class="fig-box" id="row-box1" x="8" y="70" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="88">prediction: 2 + 1 × 4 = 6</text>
  <path class="fig-line" d="M40 98 V132" marker-end="url(#row-arrow)" data-to="row-box2"/>
  <text class="fig-note" x="52" y="119">1 times as fast</text>
  <rect class="fig-box" id="row-box2" x="8" y="132" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="150">error: 6 − 11 = −5</text>
  <path class="fig-line" d="M40 160 V194" marker-end="url(#row-arrow)" data-to="row-box3"/>
  <text class="fig-note" x="52" y="181">2 × (−5) = −10 times as fast</text>
  <rect class="fig-box" id="row-box3" x="8" y="194" width="196" height="28" rx="4"/>
  <text class="fig-note" x="18" y="212">squared error: 25</text>
  <text class="fig-text" x="8" y="244">4 × 1 × (−10) = −40</text>
</svg>
```

```html figure=grad
<svg viewBox="0 0 300 176" role="img" aria-label="A table of the five deliveries for the line 2 plus 1 times km. Columns: km, minutes, prediction, error, and error times km. Row 1: 1, 4, 3, −1, −1. Row 2: 2, 3, 4, 1, 2. Row 3: 3, 7, 5, −2, −6. Row 4: 4, 11, 6, −5, −20. Row 5: 5, 10, 7, −3, −15. The errors add up to −10 and their mean is −2, the slope of J for the intercept. The errors times km add up to −40 and their mean is −8, the slope of J for the line's slope.">
  <style>.grad-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="36" y="16" text-anchor="middle">km</text>
  <text class="fig-note" x="92" y="16" text-anchor="middle">min</text>
  <text class="fig-note" x="148" y="16" text-anchor="middle">2 + km</text>
  <text class="fig-note" x="204" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="262" y="16" text-anchor="middle">× km</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="36" y="42" text-anchor="middle">1</text><text class="fig-note" x="92" y="42" text-anchor="middle">4</text><text class="fig-note" x="148" y="42" text-anchor="middle">3</text><text class="fig-note" x="204" y="42" text-anchor="middle">−1</text><text class="fig-note" x="262" y="42" text-anchor="middle">−1</text></g>
  <g data-item><text class="fig-note" x="36" y="60" text-anchor="middle">2</text><text class="fig-note" x="92" y="60" text-anchor="middle">3</text><text class="fig-note" x="148" y="60" text-anchor="middle">4</text><text class="fig-note" x="204" y="60" text-anchor="middle">1</text><text class="fig-note" x="262" y="60" text-anchor="middle">2</text></g>
  <g data-item><text class="fig-note" x="36" y="78" text-anchor="middle">3</text><text class="fig-note" x="92" y="78" text-anchor="middle">7</text><text class="fig-note" x="148" y="78" text-anchor="middle">5</text><text class="fig-note" x="204" y="78" text-anchor="middle">−2</text><text class="fig-note" x="262" y="78" text-anchor="middle">−6</text></g>
  <g data-item><text class="fig-note" x="36" y="96" text-anchor="middle">4</text><text class="fig-note" x="92" y="96" text-anchor="middle">11</text><text class="fig-note" x="148" y="96" text-anchor="middle">6</text><text class="fig-note" x="204" y="96" text-anchor="middle">−5</text><text class="fig-note" x="262" y="96" text-anchor="middle">−20</text></g>
  <g data-item><text class="fig-note" x="36" y="114" text-anchor="middle">5</text><text class="fig-note" x="92" y="114" text-anchor="middle">10</text><text class="fig-note" x="148" y="114" text-anchor="middle">7</text><text class="fig-note" x="204" y="114" text-anchor="middle">−3</text><text class="fig-note" x="262" y="114" text-anchor="middle">−15</text></g>
  <path class="fig-line" d="M8 122 H292"/>
  <text class="fig-note" x="148" y="138" text-anchor="middle">sum</text>
  <text class="fig-note" x="204" y="138" text-anchor="middle">−10</text>
  <text class="fig-note" x="262" y="138" text-anchor="middle">−40</text>
  <text class="fig-note" x="148" y="162" text-anchor="middle">mean</text>
  <rect class="grad-cell" x="182" y="147" width="44" height="22" rx="4"/>
  <rect class="grad-cell" x="240" y="147" width="44" height="22" rx="4"/>
  <text class="fig-text" x="204" y="162" text-anchor="middle">−2</text>
  <text class="fig-text" x="262" y="162" text-anchor="middle">−8</text>
</svg>
```

```html figure=both
<svg viewBox="0 0 300 220" role="img" aria-label="Two ways to apply one iteration from intercept 2 and line's slope 1, with a learning rate of 0.1. All at once: both slopes of J, −2 and −8, are measured at (2, 1), and the result is (2.2, 1.8). One at a time: the intercept moves first, to 2.2; the slope of J for the line's slope is then measured at (2.2, 1), where it is −7.4, and the result is (2.2, 1.74).">
  <defs><marker id="both-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.both-ok { stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">all at once</text>
  <rect class="fig-box" id="both-b1" x="8" y="34" width="56" height="28" rx="4"/>
  <text class="fig-note" x="36" y="52" text-anchor="middle">(2, 1)</text>
  <path class="fig-line" d="M64 48 H196" marker-end="url(#both-arrow)" data-to="both-b2"/>
  <text class="fig-note" x="130" y="40" text-anchor="middle">−2 and −8</text>
  <rect class="fig-box both-ok" id="both-b2" x="196" y="34" width="96" height="28" rx="4"/>
  <text class="fig-text" x="244" y="52" text-anchor="middle">(2.2, 1.8)</text>
  <text class="fig-note" x="8" y="82">both slopes measured at (2, 1)</text>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="124">one at a time</text>
  <rect class="fig-box" id="both-b3" x="8" y="142" width="56" height="28" rx="4"/>
  <text class="fig-note" x="36" y="160" text-anchor="middle">(2, 1)</text>
  <path class="fig-line" d="M64 156 H100" marker-end="url(#both-arrow)" data-to="both-b4"/>
  <text class="fig-note" x="82" y="148" text-anchor="middle">−2</text>
  <rect class="fig-box" id="both-b4" x="100" y="142" width="68" height="28" rx="4"/>
  <text class="fig-note" x="134" y="160" text-anchor="middle">(2.2, 1)</text>
  <path class="fig-line" d="M168 156 H204" marker-end="url(#both-arrow)" data-to="both-b5"/>
  <text class="fig-note" x="186" y="148" text-anchor="middle">−7.4</text>
  <rect class="fig-box" id="both-b5" x="204" y="142" width="88" height="28" rx="4"/>
  <text class="fig-note" x="248" y="160" text-anchor="middle">(2.2, 1.74)</text>
  <text class="fig-note" x="8" y="190">−7.4 is measured at (2.2, 1):</text>
  <text class="fig-note" x="8" y="206">a new intercept, an old slope</text>
</svg>
```

```html figure=length
<svg viewBox="0 0 300 232" role="img" aria-label="The plane of the two parameters, intercept across and line's slope up. The old parameters are the point (2, 1) and the new ones the point (2.2, 1.8). The straight line between them, the step, is 0.82 long.">
  <style>.length-new { fill: var(--accent); } .length-old { fill: var(--bg); stroke: var(--fg); } .length-step { stroke: var(--fg); }</style>
  <path class="fig-line" d="M60 196 H284 M60 196 V12"/>
  <path class="fig-line" d="M120 196 V200"/>
  <text class="fig-note" x="120" y="212" text-anchor="middle">2</text>
  <path class="fig-line" d="M160 196 V200"/>
  <text class="fig-note" x="160" y="212" text-anchor="middle">2.2</text>
  <path class="fig-line" d="M200 196 V200"/>
  <text class="fig-note" x="200" y="212" text-anchor="middle">2.4</text>
  <path class="fig-line" d="M56 176 H60"/>
  <text class="fig-note" x="53" y="180" text-anchor="end">1</text>
  <path class="fig-line" d="M56 96 H60"/>
  <text class="fig-note" x="53" y="100" text-anchor="end">1.4</text>
  <path class="fig-line" d="M56 16 H60"/>
  <text class="fig-note" x="53" y="20" text-anchor="end">1.8</text>
  <text class="fig-note" x="284" y="226" text-anchor="end">intercept</text>
  <text class="fig-note" x="66" y="20">line's slope</text>
  <path class="fig-line length-step" d="M120 176 L160 16 M115.5 174.9 L124.5 177.1 M155.5 14.9 L164.5 17.1"/>
  <circle class="length-old" cx="120" cy="176" r="4"/>
  <circle class="length-new" cx="160" cy="16" r="4.5"/>
  <text class="fig-note" x="132" y="180">old (2, 1)</text>
  <text class="fig-note" x="172" y="20">new (2.2, 1.8)</text>
  <text class="fig-text" x="154" y="100">step: 0.82 long</text>
</svg>
```

```html figure=norms
<svg viewBox="0 0 300 236" role="img" aria-label="The vector (3, 4) drawn on a grid from the origin. The straight line from start to end is 5 long: the L2 norm. The route along the grid, 3 across and then 4 up, is 7 long: the L1 norm.">
  <style>.norms-end { fill: var(--accent); } .norms-start { fill: var(--bg); stroke: var(--fg); } .norms-dash { stroke-dasharray: 4 3; stroke: var(--fg); }</style>
  <path class="fig-line" d="M60 204 V28 M104 204 V28 M148 204 V28 M192 204 V28 M60 204 H192 M60 160 H192 M60 116 H192 M60 72 H192 M60 28 H192"/>
  <text class="fig-note" x="60" y="220" text-anchor="middle">0</text>
  <text class="fig-note" x="104" y="220" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="220" text-anchor="middle">2</text>
  <text class="fig-note" x="192" y="220" text-anchor="middle">3</text>
  <text class="fig-note" x="50" y="164" text-anchor="end">1</text>
  <text class="fig-note" x="50" y="120" text-anchor="end">2</text>
  <text class="fig-note" x="50" y="76" text-anchor="end">3</text>
  <text class="fig-note" x="50" y="32" text-anchor="end">4</text>
  <path class="fig-line norms-dash" d="M60 204 H192 V28"/>
  <path class="fig-line fig-focus" d="M60 204 L192 28"/>
  <circle class="norms-start" cx="60" cy="204" r="4"/>
  <circle class="norms-end" cx="192" cy="28" r="4.5"/>
  <text class="fig-text" x="66" y="98">L2: 5</text>
  <text class="fig-text" x="202" y="138">L1: 3 + 4 = 7</text>
  <text class="fig-note" x="202" y="32">(3, 4)</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 346" role="img" aria-label="Two contour maps of the cost on the same scale, intercept across and the weight on the distance column up, with rings at costs 2, 5 and 10, and the path of gradient descent from the same starting line with a learning rate of 0.1. Top, distance in km: the rings are long narrow ellipses; the path jumps up once and then creeps along the valley, and after 33 steps the cost is still 3.46. Bottom, distance standardized: the rings are circles; the path goes straight to the centre, and after 33 steps the cost is 1.009.">
  <style>.scale-dot { fill: var(--accent); } .scale-start { fill: var(--bg); stroke: var(--fg); } .scale-low { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">distance in km</text>
  <path class="fig-line" d="M28 122.4 H292 M28 122.4 V24"/>
  <path class="fig-line" d="M28 122.4 V126.4"/>
  <text class="fig-note" x="28" y="138.4" text-anchor="middle">−10</text>
  <path class="fig-line" d="M148 122.4 V126.4"/>
  <text class="fig-note" x="148" y="138.4" text-anchor="middle">0</text>
  <path class="fig-line" d="M268 122.4 V126.4"/>
  <text class="fig-note" x="268" y="138.4" text-anchor="middle">10</text>
  <path class="fig-line" d="M24 88.8 H28"/>
  <text class="fig-note" x="21" y="92.8" text-anchor="end">0</text>
  <path class="fig-line" d="M24 64.8 H28"/>
  <text class="fig-note" x="21" y="68.8" text-anchor="end">2</text>
  <path class="fig-line" d="M24 40.8 H28"/>
  <text class="fig-note" x="21" y="44.8" text-anchor="end">4</text>
  <text class="fig-note" x="292" y="152.4" text-anchor="end">intercept</text>
  <path class="fig-line" d="M177 64.8 L173.1 63.5 L169.1 62.3 L165 61.1 L160.9 59.9 L156.7 58.8 L152.6 57.7 L148.5 56.8 L144.6 55.9 L140.9 55.1 L137.3 54.4 L134 53.8 L131 53.4 L128.3 53.1 L126 52.9 L124 52.8 L122.4 52.9 L121.3 53.1 L120.5 53.4 L120.2 53.8 L120.3 54.4 L120.9 55.1 L121.9 55.9 L123.3 56.8 L125.1 57.7 L127.3 58.8 L129.9 59.9 L132.7 61.1 L135.9 62.3 L139.4 63.5 L143 64.8 L146.9 66.1 L150.9 67.3 L155 68.5 L159.1 69.7 L163.3 70.8 L167.4 71.9 L171.5 72.8 L175.4 73.7 L179.1 74.5 L182.7 75.2 L186 75.8 L189 76.2 L191.7 76.5 L194 76.7 L196 76.8 L197.6 76.7 L198.7 76.5 L199.5 76.2 L199.8 75.8 L199.7 75.2 L199.1 74.5 L198.1 73.7 L196.7 72.8 L194.9 71.9 L192.7 70.8 L190.1 69.7 L187.3 68.5 L184.1 67.3 L180.6 66.1 L177 64.8 Z"/>
  <path class="fig-line" d="M193.9 64.8 L186.2 62.3 L178.2 59.8 L170 57.4 L161.7 55 L153.4 52.8 L145.1 50.7 L137 48.7 L129.2 47 L121.7 45.4 L114.6 44 L108 42.9 L102 42 L96.6 41.3 L91.9 40.9 L88 40.8 L84.8 40.9 L82.5 41.3 L81 42 L80.4 42.9 L80.7 44 L81.8 45.4 L83.8 47 L86.6 48.7 L90.2 50.7 L94.6 52.8 L99.7 55 L105.5 57.4 L111.8 59.8 L118.7 62.3 L126.1 64.8 L133.8 67.3 L141.8 69.8 L150 72.2 L158.3 74.6 L166.6 76.8 L174.9 78.9 L183 80.9 L190.8 82.6 L198.3 84.2 L205.4 85.6 L212 86.7 L218 87.6 L223.4 88.3 L228.1 88.7 L232 88.8 L235.2 88.7 L237.5 88.3 L239 87.6 L239.6 86.7 L239.3 85.6 L238.2 84.2 L236.2 82.6 L233.4 80.9 L229.8 78.9 L225.4 76.8 L220.3 74.6 L214.5 72.2 L208.2 69.8 L201.3 67.3 L193.9 64.8 Z"/>
  <path class="fig-line" d="M210.9 64.8 L199.3 61 L187.3 57.3 L175 53.7 L162.6 50.2 L150.1 46.8 L137.7 43.6 L125.6 40.7 L113.8 38 L102.6 35.7 L91.9 33.6 L82 31.9 L73 30.6 L64.9 29.6 L57.9 29 L52 28.8 L47.3 29 L43.8 29.6 L41.6 30.6 L40.6 31.9 L41 33.6 L42.7 35.7 L45.7 38 L49.9 40.7 L55.3 43.6 L61.9 46.8 L69.6 50.2 L78.2 53.7 L87.7 57.3 L98.1 61 L109.1 64.8 L120.7 68.6 L132.7 72.3 L145 75.9 L157.4 79.4 L169.9 82.8 L182.3 86 L194.4 88.9 L206.2 91.6 L217.4 93.9 L228.1 96 L238 97.7 L247 99 L255.1 100 L262.1 100.6 L268 100.8 L272.7 100.6 L276.2 100 L278.4 99 L279.4 97.7 L279 96 L277.3 93.9 L274.3 91.6 L270.1 88.9 L264.7 86 L258.1 82.8 L250.4 79.4 L241.8 75.9 L232.3 72.3 L221.9 68.6 L210.9 64.8 Z"/>
  <path class="fig-line fig-focus" d="M268 100.8 L268 93.6 L265.8 94.3 L264.1 93.6 L262.3 93.2 L260.6 92.7 L258.9 92.2 L257.2 91.7 L255.6 91.3 L254 90.8 L252.4 90.4 L250.8 90 L249.3 89.5 L247.8 89.1 L246.3 88.7 L244.8 88.3 L243.4 87.9 L242 87.5 L240.6 87.1 L239.2 86.8 L237.9 86.4 L236.6 86 L235.3 85.7 L234 85.3 L232.8 85 L231.5 84.6 L230.3 84.3 L229.1 84 L228 83.6 L226.8 83.3 L225.7 83 L224.6 82.7 L223.5 82.4 L222.4 82.1 L221.4 81.8 L220.3 81.5 L219.3 81.2 L218.3 80.9 L217.3 80.7 L216.4 80.4 L215.4 80.1 L214.5 79.9 L213.5 79.6 L212.6 79.4 L211.7 79.1 L210.9 78.9 L210 78.7 L209.2 78.4 L208.3 78.2 L207.5 78 L206.7 77.7 L205.9 77.5 L205.1 77.3 L204.4 77.1 L203.6 76.9 L202.9 76.7 L202.2 76.5 L201.5 76.3 L200.8 76.1 L200.1 75.9 L199.4 75.7 L198.7 75.5 L198.1 75.3 L197.4 75.2 L196.8 75 L196.2 74.8 L195.6 74.7 L195 74.5 L194.4 74.3 L193.8 74.2 L193.2 74 L192.7 73.8 L192.1 73.7 L191.6 73.5 L191 73.4 L190.5 73.2 L190 73.1 L189.5 73 L189 72.8 L188.5 72.7 L188 72.6 L187.5 72.4 L187.1 72.3 L186.6 72.2 L186.2 72 L185.7 71.9 L185.3 71.8 L184.9 71.7 L184.4 71.6 L184 71.5 L183.6 71.3 L183.2 71.2 L182.8 71.1 L182.4 71 L182.1 70.9 L181.7 70.8 L181.3 70.7 L181 70.6 L180.6 70.5 L180.3 70.4 L179.9 70.3 L179.6 70.2 L179.2 70.1 L178.9 70 L178.6 70 L178.3 69.9 L178 69.8 L177.7 69.7 L177.4 69.6 L177.1 69.5 L176.8 69.5 L176.5 69.4 L176.2 69.3 L176 69.2 L175.7 69.1 L175.4 69.1 L175.2 69 L174.9 68.9 L174.7 68.9 L174.4 68.8 L174.2 68.7 L173.9 68.7 L173.7 68.6 L173.5 68.5 L173.2 68.5 L173 68.4 L172.8 68.3 L172.6 68.3 L172.4 68.2 L172.1 68.2 L171.9 68.1 L171.7 68.1 L171.5 68 L171.3 67.9 L171.2 67.9 L171 67.8 L170.8 67.8 L170.6 67.7 L170.4 67.7 L170.2 67.6 L170.1 67.6 L169.9 67.5 L169.7 67.5 L169.6 67.5 L169.4 67.4 L169.2 67.4 L169.1 67.3 L168.9 67.3 L168.8 67.2 L168.6 67.2 L168.5 67.2 L168.3 67.1 L168.2 67.1 L168.1 67 L167.9 67 L167.8 67 L167.7 66.9 L167.5 66.9 L167.4 66.9 L167.3 66.8 L167.2 66.8 L167 66.7 L166.9 66.7 L166.8 66.7 L166.7 66.7 L166.6 66.6 L166.5 66.6 L166.4 66.6 L166.2 66.5 L166.1 66.5 L166 66.5 L165.9 66.4 L165.8 66.4 L165.7 66.4 L165.6 66.4 L165.5 66.3 L165.5 66.3 L165.4 66.3 L165.3 66.3 L165.2 66.2 L165.1 66.2 L165 66.2 L164.9 66.2 L164.8 66.1 L164.8 66.1 L164.7 66.1 L164.6 66.1 L164.5 66.1 L164.4 66 L164.4 66 L164.3 66 L164.2 66 L164.1 65.9 L164.1 65.9 L164 65.9 L163.9 65.9 L163.9 65.9 L163.8 65.9 L163.7 65.8 L163.7 65.8 L163.6 65.8 L163.6 65.8 L163.5 65.8 L163.4 65.8 L163.4 65.7 L163.3 65.7 L163.3 65.7 L163.2 65.7 L163.2 65.7 L163.1 65.7 L163.1 65.6 L163 65.6 L163 65.6 L162.9 65.6 L162.9 65.6 L162.8 65.6 L162.8 65.6 L162.7 65.6 L162.7 65.5 L162.6 65.5 L162.6 65.5 L162.5 65.5 L162.5 65.5 L162.4 65.5 L162.4 65.5 L162.4 65.5 L162.3 65.4 L162.3 65.4 L162.2 65.4 L162.2 65.4 L162.2 65.4 L162.1 65.4 L162.1 65.4 L162.1 65.4 L162 65.4 L162 65.4 L162 65.3 L161.9 65.3 L161.9 65.3 L161.9 65.3 L161.8 65.3 L161.8 65.3 L161.8 65.3 L161.7 65.3 L161.7 65.3 L161.7 65.3 L161.7 65.3 L161.6 65.3 L161.6 65.2 L161.6 65.2 L161.5 65.2 L161.5 65.2 L161.5 65.2 L161.5 65.2 L161.4 65.2 L161.4 65.2 L161.4 65.2 L161.4 65.2 L161.3 65.2 L161.3 65.2 L161.3 65.2 L161.3 65.2 L161.3 65.1 L161.2 65.1 L161.2 65.1 L161.2 65.1 L161.2 65.1 L161.2 65.1 L161.1 65.1 L161.1 65.1 L161.1 65.1 L161.1 65.1 L161.1 65.1 L161 65.1 L161 65.1 L161 65.1 L161 65.1 L161 65.1 L161 65.1 L160.9 65.1 L160.9 65.1 L160.9 65.1 L160.9 65 L160.9 65 L160.9 65 L160.8 65 L160.8 65 L160.8 65 L160.8 65 L160.8 65 L160.8 65 L160.8 65 L160.8 65 L160.7 65 L160.7 65 L160.7 65 L160.7 65 L160.7 65 L160.7 65 L160.7 65 L160.7 65"/>
  <g data-count="33"><circle class="scale-dot" data-item cx="268" cy="93.6" r="1.6"/><circle class="scale-dot" data-item cx="265.8" cy="94.3" r="1.6"/><circle class="scale-dot" data-item cx="264.1" cy="93.6" r="1.6"/><circle class="scale-dot" data-item cx="262.3" cy="93.2" r="1.6"/><circle class="scale-dot" data-item cx="260.6" cy="92.7" r="1.6"/><circle class="scale-dot" data-item cx="258.9" cy="92.2" r="1.6"/><circle class="scale-dot" data-item cx="257.2" cy="91.7" r="1.6"/><circle class="scale-dot" data-item cx="255.6" cy="91.3" r="1.6"/><circle class="scale-dot" data-item cx="254" cy="90.8" r="1.6"/><circle class="scale-dot" data-item cx="252.4" cy="90.4" r="1.6"/><circle class="scale-dot" data-item cx="250.8" cy="90" r="1.6"/><circle class="scale-dot" data-item cx="249.3" cy="89.5" r="1.6"/><circle class="scale-dot" data-item cx="247.8" cy="89.1" r="1.6"/><circle class="scale-dot" data-item cx="246.3" cy="88.7" r="1.6"/><circle class="scale-dot" data-item cx="244.8" cy="88.3" r="1.6"/><circle class="scale-dot" data-item cx="243.4" cy="87.9" r="1.6"/><circle class="scale-dot" data-item cx="242" cy="87.5" r="1.6"/><circle class="scale-dot" data-item cx="240.6" cy="87.1" r="1.6"/><circle class="scale-dot" data-item cx="239.2" cy="86.8" r="1.6"/><circle class="scale-dot" data-item cx="237.9" cy="86.4" r="1.6"/><circle class="scale-dot" data-item cx="236.6" cy="86" r="1.6"/><circle class="scale-dot" data-item cx="235.3" cy="85.7" r="1.6"/><circle class="scale-dot" data-item cx="234" cy="85.3" r="1.6"/><circle class="scale-dot" data-item cx="232.8" cy="85" r="1.6"/><circle class="scale-dot" data-item cx="231.5" cy="84.6" r="1.6"/><circle class="scale-dot" data-item cx="230.3" cy="84.3" r="1.6"/><circle class="scale-dot" data-item cx="229.1" cy="84" r="1.6"/><circle class="scale-dot" data-item cx="228" cy="83.6" r="1.6"/><circle class="scale-dot" data-item cx="226.8" cy="83.3" r="1.6"/><circle class="scale-dot" data-item cx="225.7" cy="83" r="1.6"/><circle class="scale-dot" data-item cx="224.6" cy="82.7" r="1.6"/><circle class="scale-dot" data-item cx="223.5" cy="82.4" r="1.6"/><circle class="scale-dot" data-item cx="222.4" cy="82.1" r="1.6"/></g>
  <circle class="scale-low" cx="160" cy="64.8" r="2.5"/>
  <circle class="scale-start" cx="268" cy="100.8" r="3.5"/>
  <text class="fig-note" x="268" y="117.8" text-anchor="middle">start</text>
  <path class="fig-line" d="M222.4 79.1 L222.4 39.6"/>
  <text class="fig-text" x="292" y="34.6" text-anchor="end">33 steps: J = 3.46</text>
  <text class="fig-note" x="8" y="172">distance standardized</text>
  <path class="fig-line" d="M28 307.2 H292 M28 307.2 V180"/>
  <path class="fig-line" d="M28 307.2 V311.2"/>
  <text class="fig-note" x="28" y="323.2" text-anchor="middle">−10</text>
  <path class="fig-line" d="M148 307.2 V311.2"/>
  <text class="fig-note" x="148" y="323.2" text-anchor="middle">0</text>
  <path class="fig-line" d="M268 307.2 V311.2"/>
  <text class="fig-note" x="268" y="323.2" text-anchor="middle">10</text>
  <path class="fig-line" d="M24 268.8 H28"/>
  <text class="fig-note" x="21" y="272.8" text-anchor="end">0</text>
  <path class="fig-line" d="M24 244.8 H28"/>
  <text class="fig-note" x="21" y="248.8" text-anchor="end">2</text>
  <path class="fig-line" d="M24 220.8 H28"/>
  <text class="fig-note" x="21" y="224.8" text-anchor="end">4</text>
  <path class="fig-line" d="M24 196.8 H28"/>
  <text class="fig-note" x="21" y="200.8" text-anchor="end">6</text>
  <text class="fig-note" x="292" y="337.2" text-anchor="end">intercept</text>
  <path class="fig-line" d="M249 234.9 L248.9 233.1 L248.6 231.3 L248.1 229.6 L247.5 228 L246.7 226.4 L245.7 224.9 L244.6 223.5 L243.4 222.2 L242 221.1 L240.5 220.2 L238.9 219.4 L237.2 218.7 L235.5 218.3 L233.8 218 L232 217.9 L230.2 218 L228.5 218.3 L226.8 218.7 L225.1 219.4 L223.5 220.2 L222 221.1 L220.6 222.2 L219.4 223.5 L218.3 224.9 L217.3 226.4 L216.5 228 L215.9 229.6 L215.4 231.3 L215.1 233.1 L215 234.9 L215.1 236.6 L215.4 238.4 L215.9 240.1 L216.5 241.8 L217.3 243.3 L218.3 244.8 L219.4 246.2 L220.6 247.5 L222 248.6 L223.5 249.6 L225.1 250.4 L226.8 251 L228.5 251.5 L230.2 251.7 L232 251.8 L233.8 251.7 L235.5 251.5 L237.2 251 L238.9 250.4 L240.5 249.6 L242 248.6 L243.4 247.5 L244.6 246.2 L245.7 244.8 L246.7 243.3 L247.5 241.8 L248.1 240.1 L248.6 238.4 L248.9 236.6 L249 234.9 Z"/>
  <path class="fig-line" d="M265.9 234.9 L265.8 231.3 L265.2 227.8 L264.3 224.4 L263 221.1 L261.4 217.9 L259.5 214.9 L257.2 212.1 L254.7 209.6 L252 207.4 L249 205.5 L245.8 203.9 L242.5 202.6 L239.1 201.7 L235.5 201.1 L232 200.9 L228.5 201.1 L224.9 201.7 L221.5 202.6 L218.2 203.9 L215 205.5 L212 207.4 L209.3 209.6 L206.8 212.1 L204.5 214.9 L202.6 217.9 L201 221.1 L199.7 224.4 L198.8 227.8 L198.2 231.3 L198.1 234.9 L198.2 238.4 L198.8 241.9 L199.7 245.3 L201 248.7 L202.6 251.8 L204.5 254.8 L206.8 257.6 L209.3 260.1 L212 262.3 L215 264.3 L218.2 265.9 L221.5 267.1 L224.9 268.1 L228.5 268.6 L232 268.8 L235.5 268.6 L239.1 268.1 L242.5 267.1 L245.8 265.9 L249 264.3 L252 262.3 L254.7 260.1 L257.2 257.6 L259.5 254.8 L261.4 251.8 L263 248.7 L264.3 245.3 L265.2 241.9 L265.8 238.4 L265.9 234.9 Z"/>
  <path class="fig-line" d="M282.9 234.9 L282.6 229.5 L281.8 224.3 L280.4 219.1 L278.5 214.2 L276.1 209.4 L273.2 204.9 L269.8 200.8 L266.1 197 L261.9 193.7 L257.5 190.8 L252.7 188.3 L247.7 186.4 L242.6 185.1 L237.3 184.2 L232 183.9 L226.7 184.2 L221.4 185.1 L216.3 186.4 L211.3 188.3 L206.5 190.8 L202.1 193.7 L197.9 197 L194.2 200.8 L190.8 204.9 L187.9 209.4 L185.5 214.2 L183.6 219.1 L182.2 224.3 L181.4 229.5 L181.1 234.9 L181.4 240.2 L182.2 245.4 L183.6 250.6 L185.5 255.6 L187.9 260.3 L190.8 264.8 L194.2 268.9 L197.9 272.7 L202.1 276 L206.5 278.9 L211.3 281.4 L216.3 283.3 L221.4 284.7 L226.7 285.5 L232 285.8 L237.3 285.5 L242.6 284.7 L247.7 283.3 L252.7 281.4 L257.5 278.9 L261.9 276 L266.1 272.7 L269.8 268.9 L273.2 264.8 L276.1 260.3 L278.5 255.6 L280.4 250.6 L281.8 245.4 L282.6 240.2 L282.9 234.9 Z"/>
  <path class="fig-line fig-focus" d="M232 285.8 L232 280.7 L232 276.1 L232 272 L232 268.3 L232 264.9 L232 261.9 L232 259.2 L232 256.8 L232 254.6 L232 252.6 L232 250.8 L232 249.2 L232 247.8 L232 246.5 L232 245.3 L232 244.3 L232 243.3 L232 242.5 L232 241.7 L232 241 L232 240.4 L232 239.9 L232 239.4 L232 238.9 L232 238.5 L232 238.1 L232 237.8 L232 237.5 L232 237.3 L232 237 L232 236.8 L232 236.6 L232 236.4 L232 236.3 L232 236.1 L232 236 L232 235.9 L232 235.8 L232 235.7 L232 235.6 L232 235.5 L232 235.5 L232 235.4 L232 235.4 L232 235.3 L232 235.3 L232 235.2 L232 235.2 L232 235.2 L232 235.1 L232 235.1 L232 235.1 L232 235.1 L232 235 L232 235 L232 235 L232 235 L232 235 L232 235 L232 235 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9 L232 234.9"/>
  <g data-count="33"><circle class="scale-dot" data-item cx="232" cy="280.7" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="276.1" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="272" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="268.3" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="264.9" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="261.9" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="259.2" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="256.8" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="254.6" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="252.6" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="250.8" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="249.2" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="247.8" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="246.5" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="245.3" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="244.3" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="243.3" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="242.5" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="241.7" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="241" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="240.4" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="239.9" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="239.4" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="238.9" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="238.5" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="238.1" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="237.8" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="237.5" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="237.3" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="237" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="236.8" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="236.6" r="1.6"/><circle class="scale-dot" data-item cx="232" cy="236.4" r="1.6"/></g>
  <circle class="scale-low" cx="232" cy="234.9" r="2.5"/>
  <circle class="scale-start" cx="232" cy="285.8" r="3.5"/>
  <text class="fig-note" x="232" y="302.8" text-anchor="middle">start</text>
  <path class="fig-line" d="M228 236.4 L155.2 236.4"/>
  <text class="fig-text" x="151.2" y="240.4" text-anchor="end">33 steps:</text>
  <text class="fig-text" x="151.2" y="254.4" text-anchor="end">J = 1.009</text>
</svg>
```
