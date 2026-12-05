---
title: "[Draft] The gradient, worked out, and the full algorithm"
date: 2026-11-21
description: "The slope that gradient descent needs for each parameter is the average of error times input. With that formula, an update of all parameters together, a convergence test and scaled features, the algorithm is complete."
---

Gradient descent lowers the cost $J(\theta)$ by moving each parameter a little way against the slope of the cost, again and again ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). In the update rule that slope is the symbol $\partial J / \partial \theta_j$. A program needs it as a formula it can compute from the rows of data. With that formula and three more pieces the algorithm is complete: the parameters are updated together, a test decides when the walk has converged, and scaled features keep the walk short.

The example is the five deliveries of that post, the distance in kilometres $x$ and the time in minutes $y$, with a line that does not fit yet: $\hat{y} = 2 + x$, so $\theta_0 = 2$ and $\theta_1 = 1$.

```figure
data
The five deliveries and the line 2 + x. The error of a row is its prediction minus its actual time: at 4 km the line is 5 minutes too low.
```

The error of row $i$ is $h_\theta(x^{(i)}) - y^{(i)}$, the prediction minus the actual value. It is the residual of [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) with its sign turned round, which the square in the cost removes.

## What has to be computed: one partial derivative per parameter

```figure
slices
The cost at the line 2 + x, cut two ways through the same point. When only the intercept moves, J falls at a slope of −2. When only the line's slope moves, it falls four times as fast.
```

The cost depends on two parameters, so it has two slopes at every point. A **partial derivative** is the slope of a function along one of its inputs while the others are held fixed. $\partial J / \partial \theta_0$ is the slope in the top panel and $\partial J / \partial \theta_1$ the slope in the bottom one. The curly $\partial$ replaces the $d$ of an ordinary derivative to show that other inputs exist and are held fixed.

A partial derivative is computed like any derivative, with the other inputs treated as numbers. For $f(a, b) = a^2 b$, holding $b$ fixed gives $2ab$, just as $7a^2$ gives $14a$. Holding $a$ fixed gives $a^2$.

The **gradient** is the list of all the partial derivatives, written $\nabla J$. At the line $2 + x$ it is $(-2, -8)$. A model with $d$ features has $d + 1$ parameters, so its gradient has $d + 1$ entries. The gradient points in the direction in which the cost rises fastest, and gradient descent steps the opposite way.

## The chain rule, refreshed

```figure
chain
A change in t reaches u × u in two stages, and the two rates multiply.
```

The cost squares an error, and the error contains the parameters, so the derivative has to pass through two layers. The **chain rule** is the rule for a function inside a function: differentiate the outer one, differentiate the inner one, and multiply the results.

$$
\frac{d}{dt} \, u^2 = 2u \, \frac{du}{dt}
$$

Here $u$ is any expression that contains $t$. For $u = 3t + 1$ the derivative of $u^2$ is $2(3t + 1) \times 3$, which is 24 at $t = 1$. A check with numbers: moving $t$ from 1 to 1.01 moves $u^2$ from 16 to 16.2409, about 24 times as far.

## Deriving the partial derivative step by step

```figure
row
The same chain for one delivery, 4 km in 11 minutes. A change in the line's slope reaches this row's squared error through the prediction and the error.
```

The derivation does in symbols, for every row and any parameter, what the figure does for one row. It starts from the cost, with the prediction written as the sum $\sum_k \theta_k x_k^{(i)}$, where $x_0^{(i)} = 1$ ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)):

$$
\frac{\partial J}{\partial \theta_j} = \frac{\partial}{\partial \theta_j} \left[ \frac{1}{2n} \sum_{i=1}^{n} \left( \sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)} \right)^2 \right]
$$

Here $i$ counts the $n$ rows, $k$ counts the $d + 1$ terms of one prediction, and $j$ is the one parameter whose slope is wanted.

**Step 1.** The constant $1/(2n)$ stays in front, and the derivative of a sum is the sum of the derivatives. Write $u^{(i)}$ for the inner bracket, the error of row $i$:

$$
\frac{\partial J}{\partial \theta_j} = \frac{1}{2n} \sum_{i=1}^{n} \frac{\partial}{\partial \theta_j} \left( u^{(i)} \right)^2
$$

**Step 2.** The chain rule turns each squared error into twice the error, times the derivative of the error:

$$
\frac{\partial}{\partial \theta_j} \left( u^{(i)} \right)^2 = 2 \, u^{(i)} \, \frac{\partial u^{(i)}}{\partial \theta_j}
$$

**Step 3.** Inside the error, $y^{(i)}$ is a number from the data, and every term $\theta_k x_k^{(i)}$ with $k \neq j$ is held fixed. The derivative of a constant is 0, so they all drop out. Only the term $\theta_j x_j^{(i)}$ changes with $\theta_j$, and its derivative is $x_j^{(i)}$:

$$
\frac{\partial u^{(i)}}{\partial \theta_j} = x_j^{(i)}
$$

**Step 4.** Put steps 2 and 3 into step 1. The 2 from the chain rule cancels the 2 in $1/(2n)$, which is what the half in the cost is for:

$$
\frac{\partial J}{\partial \theta_j} = \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

The partial derivative for $\theta_j$ is the average, over the rows, of the error times that row's value of feature $j$. The factor $x_j^{(i)}$ is the feature's contribution: a row with a large $x_j$ is moved further by a change in $\theta_j$, so its error counts for more.

## The update for each parameter

```figure
grad
Both partial derivatives at the line 2 + x, from the five rows. The mean error is the slope of J for the intercept. The mean of error times km is the slope of J for the line's slope.
```

Put into the update rule, the derivative gives the step that the loop runs:

$$
\theta_j := \theta_j - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

Here $\alpha$ is the learning rate and $:=$ means "becomes". For the intercept the feature is $x_0 = 1$, so its slope is the plain mean of the errors. For $\theta_1$ each error is multiplied by $x_1$, for $\theta_2$ by $x_2$, and so on. A model with two features has three such equations, alike except for that last factor. With one feature there are two:

$$
\begin{aligned}
\theta_0 &:= \theta_0 - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) \\
\theta_1 &:= \theta_1 - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x^{(i)}
\end{aligned}
$$

With $\alpha = 0.1$ and the two means of the figure, $\theta_0$ becomes $2 - 0.1 \times (-2) = 2.2$ and $\theta_1$ becomes $1 - 0.1 \times (-8) = 1.8$. The cost falls from 4 to 1.22. Both slopes are negative because the line is too low. It is furthest below on the long deliveries, where $x$ is large, so the line's slope moves four times as far as the intercept. In the table the 4 km row gives $-20$, half the row figure's $-40$: the chain rule's 2 cancelled the 2 in $1/(2n)$.

The same equations are also written with weights $w_j$ in place of $\theta_j$ and $w_j'$ for the new value. For two features the prediction is then $\hat{y} = w_0 + w_1 x_1 + w_2 x_2$.

## Update all parameters at once

```figure
both
One iteration from (intercept, line's slope) = (2, 1), applied two ways. Taken one at a time, the second slope is measured after the intercept has already moved, and the result is a different point.
```

A **simultaneous update** computes every partial derivative from the old parameters, and only then changes any of them. The gradient describes the cost surface at one point, so all its entries have to be measured at that point. If $\theta_0$ is overwritten first, the slope for $\theta_1$ is measured on a line that is neither the old one nor the new one.

In code, the errors are computed once at the start of the iteration and stored, and every update reads them:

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

The full algorithm is: choose starting values for $\theta$, then repeat this iteration until convergence. An animation loop has the same shape when it computes every particle's next position from the previous frame and then swaps the frames.

## Testing for convergence

```figure
length
One iteration moves the parameters from the old point to the new one. The convergence test measures the length of that move.
```

A walk can stop on a good enough score, after a fixed number of epochs (passes over all the rows), or on a threshold ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). The threshold can also be applied to the parameters. A simultaneous update leaves both the old vector of parameters and the new one in hand, and the test is on the distance between them:

$$
\left\| \theta_{new} - \theta_{old} \right\|_2 < \epsilon
$$

The double bars with a 2 are the L2 norm of the difference, its straight-line length (next section). $\epsilon$ (epsilon) is the threshold. Once the length is below $\epsilon$, the parameters have almost stopped moving and convergence is assumed. The step in the figure is $\sqrt{0.2^2 + 0.8^2} \approx 0.82$ long, so with $\epsilon = 0.05$ this walk goes on.

$\epsilon$ is one constant for the whole run. Like the learning rate it is a hyperparameter, a setting chosen before training ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). It does not come from the data: someone who knows the application sets it, or it is found by trial and error. It states how much error the application can accept, and so how tight $\epsilon$ must be: a rough screening test might accept a margin of 20 percent. Radar data sent to aircraft could not accept even 1 percent.

## L1 and L2 norms

```figure
norms
Two lengths of the vector (3, 4). The straight line is its L2 norm, 5. The route along the grid is its L1 norm, 7.
```

A **norm** is a rule that gives a vector one number for its size. The **L2 norm** is the square root of the sum of the squared entries:

$$
\|v\|_2 = \sqrt{v_1^2 + v_2^2 + \ldots}
$$

Here $v_1, v_2, \ldots$ are the entries of the vector $v$. This is the Euclidean distance ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) from the start of the vector to its end. For $(3, 4)$ it is $\sqrt{9 + 16} = 5$. The **L1 norm** adds the absolute values of the entries:

$$
\|v\|_1 = |v_1| + |v_2| + \ldots
$$

For $(3, 4)$ it is $3 + 4 = 7$, and for the step $(0.2, 0.8)$ it is 1.0 against an L2 norm of 0.82. Squaring lets the largest entry dominate the L2 norm, while the L1 norm counts every entry in proportion.

Both norms are used again as penalties on the size of the parameters: the L2 norm where overfitting has to be held down ([Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)), and the L1 norm where choosing features and a model that is easy to read come first ([Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)).

## Why feature scaling makes gradient descent faster

Decide whether gradient descent needs fewer steps, more, or the same number once the distance column is standardized, before looking at the figure.

```figure
scale
The same data, starting line and learning rate, drawn on one scale. With distance in km the path creeps along a narrow valley. With distance standardized the rings are circles and the path runs straight to the centre. Each map has the intercept across and the weight on the distance column up.
```

Z-score standardization replaces each distance by $z = (x - \mu) / \sigma$, where $\mu = 3$ is the mean of the column and $\sigma \approx 1.41$ its standard deviation ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). The column becomes $-1.41$, $-0.71$, 0, 0.71, 1.41. The best line is then $\hat{y} = 7 + 2.83z$, which is the line $1 + 2x$ written for the new column, and the starting line $10 - x$ is $7 - 1.41z$.

With distance in km the rings of the contour map ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)) are long and narrow: the cost rises steeply across the valley and hardly at all along it. The learning rate has to suit the steep direction: above about 0.17 this walk diverges. Along the valley floor the slope of $J$ is tiny, and a small rate times a tiny slope is a very short step. At $\alpha = 0.1$ the walk needs 195 steps to bring $J$ below 1.01.

With distance standardized the cost is equally steep in every direction, so the gradient points straight away from the lowest point, and the same rate needs 33 steps. A larger rate is safe as well: at $\alpha = 1$ the first step lands on the lowest point.

The more the scales of the columns differ, the narrower the valley. With distance in metres the rate would have to stay below about 0.0000002.

Scaling also makes the threshold test safer. With $\epsilon = 0.05$ the walk in km stops at step 70, on the line $3.77 + 1.23x$ with a cost of 1.70: its steps are short because the valley is flat, while the lowest point is still far away. The standardized walk stops at step 22 with a cost of 1.09.

In the demo, both walks start from the same line and use the same learning rate. Tap "step" or "10 steps" and compare the two costs. Then raise the rate, and find the first rate at which the walk in km rises, and the rate at which the standardized walk arrives in one step.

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

## What else affects convergence

Scaling is one of five things that decide whether gradient descent converges, and how soon.

- **The features chosen.** Two columns that nearly repeat each other stretch the cost surface into a valley, as unscaled ones do, so feature selection comes first.
- **The rows.** They should be independent and identically distributed, IID ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)).
- **The starting parameters.** On the convex cost of linear regression every start reaches the global minimum, after more or fewer iterations.
- **The hyperparameters** $\alpha$ and $\epsilon$, set before the run.
- **Feature scaling**, by normalization or standardization.

## What to remember

- The partial derivative of the cost for $\theta_j$ is the average, over the rows, of error times feature $j$. For $\theta_0$ the feature is 1.
- All parameters are updated together, from errors computed with the old parameters.
- Convergence is assumed when $\| \theta_{new} - \theta_{old} \|_2 < \epsilon$. $\epsilon$ is a hyperparameter set by the application.
- The L2 norm is the square root of the sum of squares. The L1 norm is the sum of absolute values.
- Scaled features make the rings of the cost round, so the walk is shorter and a larger learning rate is safe.

## Test yourself

1. For the line $\hat{y} = x$ ($\theta_0 = 0$, $\theta_1 = 1$) on the five deliveries, work out the five errors, both partial derivatives, and both parameters after one update with $\alpha = 0.1$.
2. Differentiate $(5 - 2t)^2$ with the chain rule and give its value at $t = 1$.
3. Give the L1 and L2 norms of $(-6, 8)$. Then: an iteration moves the parameters from $(1.5, 1.9)$ to $(1.47, 1.94)$. With $\epsilon = 0.1$, does the loop stop?
4. A loop computes the slope for `theta[0]`, stores the new value in `theta[0]`, and then computes the slope for `theta[1]`. Say which rule this breaks and how to repair it.
5. A table has age, 18 to 70, and income, 12,000 to 98,000. Describe the contour map of the cost for a model fitted to both, what gradient descent does on it, and the repair.
6. Draw from memory the two contour maps of the same data, unscaled and scaled, with the path of gradient descent on each.

> **Answers.**
>
> 1. The errors are $-3$, $-1$, $-4$, $-7$, $-5$, with a mean of $-4$. Times $x$ they are $-3$, $-2$, $-12$, $-28$, $-25$, with a mean of $-14$. So $\theta_0 = 0 + 0.4 = 0.4$ and $\theta_1 = 1 + 1.4 = 2.4$.
> 2. With $u = 5 - 2t$ the derivative is $2u \times (-2) = -4(5 - 2t)$, which is $-12$ at $t = 1$.
> 3. L1: $6 + 8 = 14$. L2: $\sqrt{36 + 64} = 10$. The change is $(-0.03, 0.04)$, with an L2 norm of 0.05, which is below 0.1, so the loop stops.
> 4. It breaks the simultaneous update: the second slope is measured with a new $\theta_0$ and an old $\theta_1$. Compute all the errors first and store them, compute both new values from them, then assign both.
> 5. The rings are very long, narrow ellipses, because the incomes are far larger numbers than the ages. The learning rate has to be tiny to keep the walk from diverging, and the walk then creeps along the valley. Scale both columns first.
> 6. Unscaled: long narrow ellipses, with a path that drops into the valley and then creeps along its floor in many small steps. Scaled: circles, with a path that goes straight to the centre in a few steps.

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
