---
title: "Gradient descent: walking down the cost curve"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How gradient descent finds the best parameters by stepping downhill on the cost function, one iteration at a time."
---

The [cost function $J(\theta)$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) measures how far a line is from the data: lower cost, better fit. Finding the parameters that make it lowest is the whole game. We already know that [the slope of $J$ at any point tells us which direction is downhill](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/). One option is [the closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), a single formula that gives the answer directly, but it slows down when the data has many features.

**Gradient descent** is the alternative: a search. Start from some parameters, measure the slope of $J$ there, move a little downhill, repeat. It needs only the slope at the current point. That means it works with any number of features, and also with models whose cost has no formula to solve, as long as the cost has a slope at every point along the way. Most models trained today that learn weights learn them this way, or by a variant of it. Libraries hide the steps, which is why they are worth knowing.

A note on names: the parameters $\theta$ are also written $\beta$ or $w$, and also called regression coefficients or weights. They all mean the same thing.

## The idea

Think of walking downhill in fog. You cannot see the valley, but the ground underfoot tells you which way slopes down. That is gradient descent: feel the slope, take a small step against it, feel the slope again.

The loop has four parts:

1. Choose starting parameters. Any values will do. Often they are random.
2. Compute the slope of $J$ at the current parameters.
3. Move each parameter a small amount against its slope.
4. Repeat steps 2 and 3 until the cost stops falling.

One pass through steps 2 and 3 is called an **iteration**.

To make this concrete, recall [the five deliveries](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/): $x$ is distance in km, $y$ is time in minutes, and the five data points are $(1, 4)$, $(2, 3)$, $(3, 7)$, $(4, 11)$, $(5, 10)$. Only [lines through the mean point $(3, 7)$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) are considered, so the slope $\theta_1$ alone decides the line. Its cost function and cost-curve slope were worked out in that earlier post:

$$
\begin{aligned}
J(\theta_1) &= (\theta_1 - 2)^2 + 1 \\
\frac{dJ}{d\theta_1} &= 2(\theta_1 - 2)
\end{aligned}
$$

Be careful with two different slopes here. $\theta_1$ is the slope of the line through the dots. The slope of $J$ is the steepness of the cost curve. The slope of $J$ tells us where to go: [when it is positive the lowest point is to the left, and when it is negative the lowest point is to the right](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/).

Start with a flat line at 7 minutes: $\theta_1 = 0$, giving $J = 5$. The slope of $J$ there is $2(0 - 2) = -4$, so the way down is to the right.

```figure
start
Top: five deliveries, the flat starting line and the best line. Bottom: the starting point on the cost curve with its tangent, showing that the slope is all that is known about the way down.
```

Does the starting point matter? When the cost has [several valleys](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/), a random start is a weakness, because it determines which valley the walk reaches. But linear regression with squared errors has a [convex](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) cost function, so every start reaches the same lowest cost, as long as the learning rate is suitable. The start decides only how many iterations the walk takes.

One reason to start from a line that plainly does not fit: as the line improves, you can see that the method is working.

## Why the cost has a half in front

The cost function for linear regression is written with a factor of $\frac{1}{2}$:

$$
J(\theta) = \frac{1}{2n}
  \sum_{i=1}^{n}
  \left( h_\theta(x^{(i)})
  - y^{(i)} \right)^2
$$

Here $n$ is the number of rows, $h_\theta(x^{(i)})$ is the prediction for row $i$, and $y^{(i)}$ is the actual value. This is half the average squared gap between predictions and actual values.

The half is there for the derivative, which gradient descent computes at every iteration. When you differentiate $u^2$ you get $2u$, so a factor of 2 appears at the front. Each prediction is a [weighted sum $\theta^T x^{(i)}$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/).

A [partial derivative](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) $\partial J / \partial \theta_j$ gives the slope of $J$ for one parameter while the others are held fixed. Taking that derivative:

$$
\begin{aligned}
&\frac{\partial J}{\partial \theta} \\
&= \frac{1}{2n} \cdot 2
  \sum_{i=1}^{n}
  \left( \theta^T x^{(i)}
  - y^{(i)} \right) x^{(i)} \\
&= \frac{1}{n}
  \sum_{i=1}^{n}
  \left( \theta^T x^{(i)}
  - y^{(i)} \right) x^{(i)}
\end{aligned}
$$

The 2 from the derivative cancels the 2 underneath. What remains is the average of the gap times the input. The extra $x^{(i)}$ factor appears because the gap $\theta^T x^{(i)} - y^{(i)}$ has its own derivative with respect to $\theta$: since $y^{(i)}$ is a fixed number from the data, its derivative is 0, and the derivative of $\theta^T x^{(i)}$ with respect to $\theta$ is $x^{(i)}$. The full derivation is [worked out line by line in the full algorithm post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/).

Does the half move the lowest point? No. Without it the cost for the deliveries would be $2(\theta_1 - 2)^2 + 2$ with slope $4(\theta_1 - 2)$. With it the cost is $(\theta_1 - 2)^2 + 1$ with slope $2(\theta_1 - 2)$. Both slopes are zero at $\theta_1 = 2$, so the lowest point is in the same place. The lowest value differs (2 against 1), but the position does not.

```figure
half
Two U-shaped cost curves. The upper one is the cost without the half, the lower one with it. Every height is halved, but both are lowest at the same point.
```

The half does halve every slope: with the same learning rate $\alpha$, each step is half as long as it would be without the half. The learning rates in the rest of this post assume the half is present.

One more thing: the lowest cost is 0 only when every dot lies exactly on the line. Here it is 1. Gradient descent uses only the slope, never that value itself.

## One step: the update rule

The rule that changes a parameter in each iteration is called the **update rule**:

$$
\theta_1 := \theta_1
  - \alpha \frac{dJ}{d\theta_1}
$$

The symbol $:=$ means "becomes": the right side is computed with the old value of $\theta_1$, and the result is stored as the new one. In Java that would be `theta1 = theta1 - alpha * slope;`. The slope of $J$ is always taken at the old value, before the update.

The number $\alpha$ (alpha) is called the **learning rate**: a small positive number that scales the step. Here are three iterations starting from the flat line, with $\alpha = 0.25$, one row for each:

| old $\theta_1$ | slope | new $\theta_1$ | $J$ |
|-----------------|-------|-----------------|-----|
| 0 | $-4$ | 1 | 2 |
| 1 | $-2$ | 1.5 | 1.25 |
| 1.5 | $-1$ | 1.75 | 1.0625 |

At the start $J$ was 5. Step 1: $0 - 0.25 \times (-4) = 1$. Step 2: $1 - 0.25 \times (-2) = 1.5$. Step 3: $1.5 - 0.25 \times (-1) = 1.75$.

The learning rate is often called the step size, but the actual size of the step changes: it is $\alpha$ times the slope, so the steps here are 1, 0.5, and 0.25, because the slope of $J$ halves each time. Near the bottom the slope is near 0, so steps shrink by themselves even though $\alpha$ stays the same. This holds when the rate is small enough to settle and the cost is smooth.

```figure
steps
Three panels, one per iteration. Each shows the cost curve, the old point, and the new point after the update, with the calculation written out.
```

When there are more parameters, each $\theta_j$ has its own partial derivative, and the same rule applies to every one of them:

$$
\theta_j := \theta_j
  - \alpha
  \frac{\partial J}{\partial \theta_j}
$$

Here $j$ runs from 0 to $d$: the intercept $\theta_0$, plus one weight for each of the $d$ features. All slopes are computed from the old values before any parameter is changed. This is covered in [the full algorithm post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/).

## Why the minus sign does the right thing on both sides

Since $\alpha$ is always positive, the direction of the step comes entirely from the sign of the slope.

To the right of the lowest point the slope is positive, so a positive number is subtracted, and $\theta_1$ moves down (to the left). To the left of the lowest point the slope is negative, and minus times minus is plus, so $\theta_1$ moves up (to the right). Both directions point towards the lowest point.

With $\alpha = 0.25$: starting at $\theta_1 = 1$ where the slope is $-2$, the update gives $1 - 0.25 \times (-2) = 1.5$. Starting at $\theta_1 = 3$ where the slope is $+2$, it gives $3 - 0.25 \times (+2) = 2.5$. Another example: a slope of $+1.73$ (about the tangent of 60 degrees) produces $\theta_1 - 1.73\alpha$, which is smaller, while a slope of $-1.73$ produces $\theta_1 + 1.73\alpha$, which is larger.

At the lowest point the slope is 0, so nothing changes.

```figure
minus
The cost curve with two points, one on each side of the lowest point. Both arrows point inward, towards the bottom.
```

## Each step on the contour map is a new line

With both the intercept $\theta_0$ and slope $\theta_1$ free, every line corresponds to one point on the [contour map](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) of the cost. A larger ring means a higher cost.

Start with $\hat{y} = 10 - x$, so $\theta_0 = 10$ and $\theta_1 = -1$. This line falls with distance, while the actual delivery times rise. It sits on the ring of cost 10.

Before looking at the figure: will the next point land inside that ring, or outside it?

It lands inside. With a suitable learning rate the update lowers the cost, and a lower cost means a smaller ring.

With $\alpha = 0.1$:

| step | line (rounded) | $J$ |
|------|----------------|-----|
| 0 | $10 - x$ | 10 |
| 1 | $10 - 0.4x$ | about 8.4 |
| 20 | $7.5 + 0.2x$ | about 4.8 |
| 60 | $4.3 + 1.1x$ | about 2.0 |
| 300 | $1.05 + 1.98x$ | about 1.00 |

```figure
map
Top: four lines over the five deliveries, from the falling start to nearly the best line at step 300. Bottom: the same four as points on the contour rings, with the path from the outer ring to the centre.
```

The first step changes only $\theta_1$. At the start the five gaps (prediction minus actual: $5, 5, 0, -5, -5$) add to 0, so the partial derivative for $\theta_0$ is 0. By step 20 the line is nearly flat and misses most of the dots. By step 60 it rises. By step 300 it is almost the best line, $\hat{y} = 1 + 2x$.

Why does it take hundreds of steps? After the first step the path runs along the floor of a long narrow valley, where the slope is small. [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) makes the contour rings rounder and [the walk shorter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/).

A question readers sometimes ask: at the centre of the rings, is $\theta_1$ zero? No. The centre is where $J$ is smallest. On this path $\theta_1$ passes through 0 near step 14 and keeps rising to 2. The parameter $\theta_1$ is a weight: it multiplies $x$ in $\hat{y} = \theta_0 + \theta_1 x$. Its best value is whatever the data needs, which here is 2 minutes per km.

The same picture applies with other data. Imagine house prices (thousands of dollars against square feet, rough numbers): start with $\hat{y} = 900 - 0.1x$, a line that falls while prices rise. Later the line flattens. Near the end it becomes something like $\hat{y} = 250 + 0.1x$.

## The learning rate: too small, too large, about right

Which is better: large steps or small steps? Small steps are safe but slow. Large steps are quick but risk missing the bottom.

Using the same starting point ($\theta_1 = 0$, $J = 5$), here are three different rates:

**Too small, $\alpha = 0.05$.** Every step goes the right way, but there are very many iterations. After ten steps $\theta_1$ is about 1.30 and $J$ about 1.49.

**Too large, $\alpha = 1.1$.** The walk jumps past the lowest point to the other arm, and each landing is higher than the last. $\theta_1$ goes 0, 4.4, $-0.88$, 5.46, with $J$ at 5, 6.76, 9.29, 12.9.

**About right, $\alpha = 0.25$.** After ten steps $J$ is 1.00.

This is sometimes called the Goldilocks principle: neither too small nor too large.

```figure
rates
Three panels of the cost curve, one per learning rate. Too small: steps packed together on one arm. About right: steps that reach the bottom. Too large: steps that bounce between the arms, climbing higher each time.
```

A walk that settles at the lowest point **converges**. A walk that moves away without limit **diverges**.

On this curve each update multiplies the distance to the lowest point, $\theta_1 - 2$, by $1 - 2\alpha$. You can see why by subtracting 2 from both sides of the update rule $\theta_1 := \theta_1 - \alpha \times 2(\theta_1 - 2)$. That gives [exact borders for the learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/):

| $\alpha$ | Each step | The walk |
|-----------|-----------|----------|
| below 0.5 | stops short | converges |
| exactly 0.5 | lands on the lowest point | done in one step |
| above 0.5, below 1 | overshoots, lands lower | converges |
| exactly 1 | overshoots, same height | never settles |
| above 1 | overshoots, lands higher | diverges |

Jumping past the bottom is not by itself a failure. With $\alpha$ between 0.5 and 1 the walk overshoots every time, yet it still converges. With $\alpha$ exactly 1 from $\theta_1 = 0$, the values bounce: 0, 4, 0, 4, with $J = 5$ each time.

These borders belong to this curve only. A steeper curve has smaller borders. So a suitable rate depends on the data.

How is it chosen? The learning rate is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): it is set before training, and training cannot learn it from the data. The usual approach is trial: train with several rates, keep the one with the best fit.

Is 0.01 a sensible default? It is a common first try when nothing else is known, and the default starting rate of scikit-learn's `SGDRegressor`. The value 0.05 is another common try, though it would be too small for the deliveries. Neither is a rule. No rule gives good hyperparameters for every problem.

A name clash to watch for: in scikit-learn the learning rate parameter is called `eta0`. Its `alpha` is something else entirely, the strength of the [regularization penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). Some textbooks write the learning rate as $\eta$ (eta).

How to check whether a rate is working: print $J$ after every iteration. When every update uses all the rows and the rate suits, $J$ falls each time. If it rises, lower $\alpha$. If it is still far from settled after many iterations, raise $\alpha$.

## How the learning rate changes the fitted line

Each iteration gives one line. The three rates produce very different sequences of lines.

With $\alpha = 0.05$ the lines fan out slowly from the flat start. The tenth line has a slope of about 1.30, still well short of the best slope of 2.

With $\alpha = 0.25$ the fourth line (slope 1.875) is hard to tell from the best one.

With $\alpha = 1.1$ the lines swing to slopes of 4.4, $-0.88$, and 5.46, each further from the best line than the one before.

```figure
fits
Lines after each step for the three rates, with a dashed starting line. Too small: lines fan slowly. About right: lines converge quickly. Too large: lines swing wider each time.
```

The demo below shows this in action. Set the learning rate on the track, or with "lower" and "higher" (from 0.05 to 1.2, in steps of 0.05). Press "step" to do one update. "Start again", or choosing a new rate, restarts the walk from the flat line. The upper plot shows the path on the cost curve; the lower plot shows the line over the dots.

```js canvas title="One update at a time" size=340x504 hide-code
// Gradient descent on the cost curve of the five deliveries,
// J = (t - 2)^2 + 1, where t is the slope of a line through the point
// (3, 7). The reader sets the learning rate and presses "step". Each press
// applies the update rule once: t = t - rate * (slope of J at t).
var RMIN = 0.05, RMAX = 1.2, RSTEP = 0.05;
var rate = 0.25;
var path = [0];   // every value of t so far; the walk starts at t = 0

function cost(t) { return (t - 2) * (t - 2) + 1; }
function slopeOfJ(t) { return 2 * (t - 2); }

// Layout, in canvas units: the numbers, the cost curve, the deliveries,
// the track for the learning rate, and two rows of buttons.
var LX = 30, LW = 294;
var PT = 78, PH = 110;       // cost curve: t from -1.5 to 5.5, J from 0 to 10
var DT = 222, DH = 96;       // deliveries: 0 to 6 km, 0 to 14 minutes
var TRACK = 374;             // the slider track
var BY1 = 400, BY2 = 452, BH = 44;
var TMIN = -1.5, TMAX = 5.5, JMAX = 10, YMAX = 14;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(t) { return LX + (t - TMIN) / (TMAX - TMIN) * LW; }
function py(j) { return PT + PH - j / JMAX * PH; }
function dx(km) { return LX + km / 6 * LW; }
function dy(min) { return DT + DH - min / YMAX * DH; }
function trackX(r) { return 30 + (r - RMIN) / (RMAX - RMIN) * (w - 60); }

function now() { return path[path.length - 1]; }
// The walk has left for good once the cost is past a million.
function lost() { return cost(now()) > 1e6; }

// A new learning rate starts the walk again from t = 0.
function setRate(v) {
  v = Math.round(v / RSTEP) * RSTEP;
  v = Math.max(RMIN, Math.min(RMAX, v));
  v = Math.round(v * 100) / 100;
  if (v !== rate) { rate = v; path = [0]; }
}
function step() {
  if (lost()) return;
  var t = now();
  path.push(t - rate * slopeOfJ(t)); // the update rule
}

var buttons = [
  { label: 'lower',       act: function () { setRate(rate - RSTEP); }, x: 12,  y: BY1, w: 152 },
  { label: 'higher',      act: function () { setRate(rate + RSTEP); }, x: 176, y: BY1, w: 152 },
  { label: 'start again', act: function () { path = [0]; },            x: 12,  y: BY2, w: 152 },
  { label: 'step',        act: step,                                   x: 176, y: BY2, w: 152 },
];
function isOff(b) {
  if (b.label === 'lower') return rate <= RMIN;
  if (b.label === 'higher') return rate >= RMAX;
  if (b.label === 'start again') return path.length === 1;
  return lost();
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

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 20; }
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

// What the last step did, in words.
function say() {
  if (path.length === 1) return 'start: the flat line. Tap step.';
  if (lost()) return 'J has grown without limit: start again';
  var t = now(), before = path[path.length - 2];
  var fall = cost(before) - cost(t);
  var passed = (before - 2) * (t - 2) < 0;
  if (Math.abs(t - 2) < 0.005) return 'at the lowest point: slope of J is 0';
  if (fall < 0) return 'jumped past, and J rose by ' + show(-fall);
  if (fall === 0) return 'jumped past, to the same height';
  if (passed) return 'jumped past, and J fell by ' + show(fall);
  return 'J fell by ' + (fall < 0.005 ? 'less than 0.01' : show(fall));
}

function draw() {
  var t = now(), j = cost(t), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('rate ' + rate.toFixed(2), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + (path.length - 1), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText("line's slope " + show(t), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('J ' + show(j), w - 16, 44);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 64);

  // The axes of both plots.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.moveTo(LX, DT + DH + 0.5); ctx.lineTo(LX + LW, DT + DH + 0.5);
  ctx.moveTo(LX + 0.5, DT + DH); ctx.lineTo(LX + 0.5, DT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 3; i++) ctx.fillText(String(i), px(i), PT + PH + 15);
  for (i = 1; i <= 5; i++) ctx.fillText(String(i), dx(i), DT + DH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText('10', LX - 5, dy(10) + 4);
  ctx.fillText("line's slope", LX + LW, PT + PH + 15);
  ctx.fillText('km', LX + LW, DT + DH + 15);
  ctx.textAlign = 'center';
  ctx.fillText('cost J', px(2), PT + 8);
  ctx.textAlign = 'left';
  ctx.fillText('minutes', LX + 6, DT + 8);

  // The cost curve and the path, cut off at the edges of the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = TMIN; s <= TMAX + 0.001; s += 0.05) {
    if (s === TMIN) ctx.moveTo(px(s), py(cost(s)));
    else ctx.lineTo(px(s), py(cost(s)));
  }
  ctx.stroke();
  // A straight line for each step, from the old point to the new one. Only
  // the last 40 steps are drawn, and far points are pulled in so the
  // browser is not asked to draw at huge coordinates.
  var first = Math.max(0, path.length - 41);
  function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = first; i < path.length; i++) {
    var x = px(near(path[i], -50, 50)), y = py(near(cost(path[i]), 0, 500));
    if (i === first) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = TEXT;
  for (i = first; i < path.length - 1; i++) {
    ctx.beginPath();
    ctx.arc(px(near(path[i], -50, 50)), py(near(cost(path[i]), 0, 500)), 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(px(near(t, -50, 50)), py(near(j, 0, 500)), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The deliveries, the starting line (dashed) and the line as it is now.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, DT, LW, DH);
  ctx.clip();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(dx(0), dy(7)); ctx.lineTo(dx(6), dy(7));
  ctx.stroke();
  ctx.setLineDash([]);
  var tt = near(t, -1000, 1000);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(dx(0), dy(7 - 3 * tt)); ctx.lineTo(dx(6), dy(7 + 3 * tt));
  ctx.stroke();
  ctx.restore();
  var xs = [1, 2, 3, 4, 5], ys = [4, 3, 7, 11, 10];
  ctx.fillStyle = TEXT;
  for (i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(dx(xs[i]), dy(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // The slider: a track for the learning rate, with a knob at its value.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('learning rate', 16, TRACK - 18);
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

Try to find: the rate that reaches the bottom in exactly one step; a rate that jumps past the bottom and still converges; and the smallest rate on the track that makes $J$ grow.

> **Answers.** 0.5 reaches the bottom in one step. Anything from 0.55 to 0.95 jumps past and still converges. 1.05 is the smallest rate on the track that makes $J$ grow. Why does 0.5 work in one step? Because $1 - 2\alpha = 0$ when $\alpha = 0.5$, so the distance to the lowest point is multiplied by zero. This is special to this curve. With more than one parameter, in general no single rate lands on the best values for all of them in one step.

## When to stop

With $\alpha = 0.25$ each step halves the distance to the lowest point. The walk gets ever closer but never arrives exactly. A **stopping rule** ends the walk. Three are in common use.

**A score that is good enough.** Train until the score reaches a target. For a classifier this might be accuracy; for regression it might be an error such as [RMSE, or R-squared](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). The score should be taken on rows kept out of training, because a near-perfect score on the training rows can be [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

**A fixed number of epochs.** An **epoch** is one pass over all the training rows. Here every update uses all the rows, so one epoch is one iteration. That is [not so when an update reads only some rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/). The number of epochs, perhaps 100 or 200, comes from experience with similar runs.

**A threshold $\epsilon$ (epsilon).** Compare the cost before and after an iteration. Stop when the change is smaller than $\epsilon$, a small number set by how much error the application can accept.

With $\epsilon = 0.01$ and $\alpha = 0.25$:

| step | $J$ | fell by |
|------|-----|---------|
| 1 | 2 | 3 |
| 2 | 1.25 | 0.75 |
| 3 | 1.0625 | 0.1875 |
| 4 | 1.0156 | 0.0469 |
| 5 | 1.0039 | 0.0117 |
| 6 | 1.0010 | 0.0029 |

Step 5 still fell by more than 0.01. The walk stops at step 6.

```figure
stop
The cost after each iteration, falling fast then flattening. Step 6 is marked where the fall drops below the threshold.
```

Stopping there counts as convergence: close enough to the lowest point, not exactly on it.

A caution: a small change shows that the steps have become small, not necessarily that the bottom is near. A tiny learning rate gives tiny changes from the start. With $\alpha = 0.0005$ the first step lowers $J$ from 5 by about 0.008, which is already under 0.01. The walk would stop after one step, still almost at the flat line.

[The usual form of the convergence test](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) looks at how far the parameters moved, rather than how much the cost changed.

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $\theta_0$, $\theta_1$, $\theta_j$ | "theta nought", "theta one", "theta j": intercept, slope of the line, any one parameter |
| $J(\theta)$ | "J of theta": the cost, half the average squared gap |
| $dJ/d\theta_1$ | "d J by d theta one": slope of the cost curve |
| $\partial J / \partial \theta_j$ | "partial J by partial theta j": slope of $J$ for that parameter, others held fixed |
| $:=$ | "becomes": store the right side as the new value |
| $\alpha$ | "alpha": learning rate |
| $\epsilon$ | "epsilon": stopping threshold |
| $h_\theta(x^{(i)})$, $y^{(i)}$ | "h theta of x i", "y i": prediction and actual value for row $i$ |
| $n$, $d$ | number of rows, number of features |

## What to remember

- Start from some parameters, then repeat $\theta_j := \theta_j - \alpha \, \partial J / \partial \theta_j$.
- The minus sign points against the slope of $J$. The step is $\alpha$ times the slope, so steps shrink near the bottom.
- Rate too small: very many iterations. Too large: jumps past the lowest point, can diverge.
- When every update uses all the rows and the rate suits, $J$ falls in every iteration.
- The rate is a hyperparameter, found by trying several values.
- Stop on a good enough score, after a fixed number of epochs, or when the cost changes by less than $\epsilon$.

## Test yourself

1. Deliveries, slope of $J$ is $2(\theta_1 - 2)$. Start $\theta_1 = 4$, $\alpha = 0.25$, two updates. What are $\theta_1$ and $J$ after each?

2. From $\theta_1 = 0$ with $\alpha = 0.75$, three updates. What is $\theta_1$ after each? Does it converge? How does the path differ from $\alpha = 0.25$?

3. Three runs on other data, every update on all rows. $J$ after each iteration. A: 40, 39.6, 39.2. B: 40, 55, 81. C: 40, 22, 13. What does each show about its rate? How would you find a better one?

4. $\alpha = 0.25$ from $\theta_1 = 0$: cost 5, 2, 1.25, 1.0625, 1.0156. With $\epsilon = 0.1$ on the change in cost, the walk stops at which step?

5. On a contour map of the cost a point moves from a large ring to a small one. What happened to its line? What are $\theta_0$ and $\theta_1$ at the centre for the deliveries?

6. Draw from memory a U-shaped cost curve twice. First: four steps with a rate that is too small. Second: three steps with a rate that is too large.

> **Answers.**
>
> 1. Slope $+4$, so $\theta_1 = 4 - 0.25 \times 4 = 3$, $J = (3-2)^2 + 1 = 2$. Slope $+2$, so $\theta_1 = 3 - 0.25 \times 2 = 2.5$, $J = (0.5)^2 + 1 = 1.25$.
>
> 2. Slopes: $-4$, $+2$, $-1$. Values of $\theta_1$: 3, 1.5, 2.25. It converges: each step jumps past 2 and lands half as far from it. With 0.25 the path stays on one side of the lowest point.
>
> 3. A: falls very slowly, rate probably too small. B: rises, rate too large. C: falls fast and the falls shrink, rate is suitable. The rate is a hyperparameter, not learned from the data: run again with other values.
>
> 4. The falls are 3, 0.75, 0.1875, 0.0469. The first fall below 0.1 is the fourth (0.0469), so the walk stops at step 4.
>
> 5. The cost fell, so the line fits the dots better. At the centre, $\theta_0 = 1$ and $\theta_1 = 2$. That is where $J$ is smallest; the parameters themselves are not zero.
>
> 6. First: four points close together on one arm of the U, far from the bottom. Second: points on alternate arms, each higher than the last.

## Figures

```html figure=start
<svg viewBox="0 0 300 342" role="img" aria-label="Top: five deliveries as dots, 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. A flat line at 7 minutes is the start, with slope 0, and a dashed line of slope 2 is the best line. Bottom: the cost J against the slope of the line, a U-shaped curve. The start is the point at slope 0 with cost 5, where the curve has a slope of −4. The lowest point is at slope 2 with cost 1.">
  <style>.start-dot { fill: var(--fg); } .start-low { fill: var(--accent); } .start-ring { fill: var(--bg); stroke: var(--fg); } .start-dash { stroke-dasharray: 4 3; }</style>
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
  <path class="fig-line start-dash" d="M40.8 134.8 L231.6 34.1"/>
  <text class="fig-note" x="196" y="30" text-anchor="end">best: slope 2</text>
  <path class="fig-line fig-focus" d="M40.8 83.5 L231.6 83.5"/>
  <text class="fig-text" x="40" y="77">start: slope 0</text>
  <circle class="start-dot" cx="66" cy="112" r="3.5"/>
  <circle class="start-dot" cx="102" cy="121.5" r="3.5"/>
  <circle class="start-dot" cx="138" cy="83.5" r="3.5"/>
  <circle class="start-dot" cx="174" cy="45.5" r="3.5"/>
  <circle class="start-dot" cx="210" cy="55" r="3.5"/>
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
  <text class="fig-note" x="100" y="196">cost J</text>
  <text class="fig-note" x="279.6" y="336" text-anchor="end">line's slope</text>
  <path class="fig-line" d="M44.4 200.9 L49.2 208.6 L54 216 L58.8 223 L63.6 229.7 L68.4 236 L73.2 241.9 L78 247.5 L82.8 252.7 L87.6 257.6 L92.4 262.1 L97.2 266.2 L102 270 L106.8 273.4 L111.6 276.5 L116.4 279.2 L121.2 281.5 L126 283.5 L130.8 285.1 L135.6 286.4 L140.4 287.3 L145.2 287.8 L150 288 L154.8 287.8 L159.6 287.3 L164.4 286.4 L169.2 285.1 L174 283.5 L178.8 281.5 L183.6 279.2 L188.4 276.5 L193.2 273.4 L198 270 L202.8 266.2 L207.6 262.1 L212.4 257.6 L217.2 252.7 L222 247.5 L226.8 241.9 L231.6 236 L236.4 229.7 L241.2 223 L246 216 L250.8 208.6 L255.6 200.9"/>
  <path class="fig-line fig-focus" d="M44.4 201.6 L82.8 259.2"/>
  <circle class="start-ring" cx="54" cy="216" r="4"/>
  <text class="fig-text" x="68" y="212">start: J = 5</text>
  <text class="fig-note" x="76" y="227">slope of J: −4</text>
  <circle class="start-low" cx="150" cy="288" r="4.5"/>
  <text class="fig-note" x="150" y="278" text-anchor="middle">J = 1</text>
</svg>
```

```html figure=half
<svg viewBox="0 0 300 232" role="img" aria-label="Two U-shaped curves against the slope of the line. The upper one is the cost without the half, the mean squared error: 10 at slope 0, lowest value 2 at slope 2. The lower one is the cost J with the half: 5 at slope 0, lowest value 1 at slope 2. Every height of the lower curve is half that of the upper, and both are lowest at slope 2.">
  <style>.half-low { fill: var(--accent); } .half-top { fill: var(--fg); } .half-dash { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M24 190 H270 M24 190 V20"/>
  <path class="fig-line" d="M20 174 H24"/>
  <text class="fig-note" x="18" y="178" text-anchor="end">1</text>
  <path class="fig-line" d="M20 158 H24"/>
  <text class="fig-note" x="18" y="162" text-anchor="end">2</text>
  <path class="fig-line" d="M20 110 H24"/>
  <text class="fig-note" x="18" y="114" text-anchor="end">5</text>
  <path class="fig-line" d="M20 30 H24"/>
  <text class="fig-note" x="18" y="34" text-anchor="end">10</text>
  <path class="fig-line" d="M68 190 V194"/>
  <text class="fig-note" x="68" y="206" text-anchor="middle">0</text>
  <path class="fig-line" d="M112 190 V194"/>
  <text class="fig-note" x="112" y="206" text-anchor="middle">1</text>
  <path class="fig-line" d="M156 190 V194"/>
  <text class="fig-note" x="156" y="206" text-anchor="middle">2</text>
  <path class="fig-line" d="M200 190 V194"/>
  <text class="fig-note" x="200" y="206" text-anchor="middle">3</text>
  <path class="fig-line" d="M244 190 V194"/>
  <text class="fig-note" x="244" y="206" text-anchor="middle">4</text>
  <text class="fig-note" x="270" y="224" text-anchor="end">line's slope</text>
  <path class="fig-line" d="M68 30 L72 41.4 L76 52.2 L80 62.5 L84 72.3 L88 81.6 L92 90.3 L96 98.5 L100 106.2 L104 113.3 L108 119.9 L112 126 L116 131.6 L120 136.6 L124 141.1 L128 145 L132 148.5 L136 151.4 L140 153.8 L144 155.6 L148 156.9 L152 157.7 L156 158 L160 157.7 L164 156.9 L168 155.6 L172 153.8 L176 151.4 L180 148.5 L184 145 L188 141.1 L192 136.6 L196 131.6 L200 126 L204 119.9 L208 113.3 L212 106.2 L216 98.5 L220 90.3 L224 81.6 L228 72.3 L232 62.5 L236 52.2 L240 41.4 L244 30"/>
  <path class="fig-line fig-focus" d="M59.2 96.6 L63.6 103.4 L68 110 L72.4 116.2 L76.8 122.2 L81.2 127.8 L85.6 133 L90 138 L94.4 142.6 L98.8 147 L103.2 151 L107.6 154.6 L112 158 L116.4 161 L120.8 163.8 L125.2 166.2 L129.6 168.2 L134 170 L138.4 171.4 L142.8 172.6 L147.2 173.4 L151.6 173.8 L156 174 L160.4 173.8 L164.8 173.4 L169.2 172.6 L173.6 171.4 L178 170 L182.4 168.2 L186.8 166.2 L191.2 163.8 L195.6 161 L200 158 L204.4 154.6 L208.8 151 L213.2 147 L217.6 142.6 L222 138 L226.4 133 L230.8 127.8 L235.2 122.2 L239.6 116.2 L244 110 L248.4 103.4 L252.8 96.6"/>
  <path class="fig-line half-dash" d="M156 190 V158"/>
  <circle class="half-top" cx="156" cy="158" r="3.5"/>
  <circle class="half-low" cx="156" cy="174" r="4"/>
  <text class="fig-note" x="156" y="56" text-anchor="middle">without the half</text>
  <text class="fig-text" x="292" y="184" text-anchor="end">with the half: J</text>
  <path class="fig-line" d="M240 173 L205 160"/>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 402" role="img" aria-label="Three panels, each with the U-shaped cost curve against the slope of the line, for a learning rate of 0.25. Step 1: at slope 0 the slope of J is −4, so the new slope is 0 − 0.25 × (−4) = 1, and J falls from 5 to 2. Step 2: at slope 1 the slope of J is −2, so the new slope is 1 − 0.25 × (−2) = 1.5, and J falls from 2 to 1.25. Step 3: at slope 1.5 the slope of J is −1, so the new slope is 1.5 − 0.25 × (−1) = 1.75, and J falls from 1.25 to 1.06. The steps are 1, 0.5 and 0.25 wide.">
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="steps-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.steps-head { fill: var(--accent); } .steps-new { fill: var(--accent); } .steps-old { fill: var(--bg); stroke: var(--fg); } .steps-past { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">step 1: the slope of J is −4</text>
  <path class="fig-line" d="M30 100 H270 M30 100 V22"/>
  <path class="fig-line" d="M62 100 V104"/>
  <text class="fig-note" x="62" y="116" text-anchor="middle">0</text>
  <path class="fig-line" d="M106 100 V104"/>
  <text class="fig-note" x="106" y="116" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 100 V104"/>
  <text class="fig-note" x="150" y="116" text-anchor="middle">2</text>
  <path class="fig-line" d="M194 100 V104"/>
  <text class="fig-note" x="194" y="116" text-anchor="middle">3</text>
  <path class="fig-line" d="M238 100 V104"/>
  <text class="fig-note" x="238" y="116" text-anchor="middle">4</text>
  <path class="fig-line" d="M53.2 21.2 L57.6 27 L62 32.5 L66.4 37.8 L70.8 42.8 L75.2 47.5 L79.6 51.9 L84 56.1 L88.4 60 L92.8 63.7 L97.2 67.1 L101.6 70.2 L106 73 L110.4 75.6 L114.8 77.9 L119.2 79.9 L123.6 81.6 L128 83.1 L132.4 84.3 L136.8 85.3 L141.2 86 L145.6 86.4 L150 86.5 L154.4 86.4 L158.8 86 L163.2 85.3 L167.6 84.3 L172 83.1 L176.4 81.6 L180.8 79.9 L185.2 77.9 L189.6 75.6 L194 73 L198.4 70.2 L202.8 67.1 L207.2 63.7 L211.6 60 L216 56.1 L220.4 51.9 L224.8 47.5 L229.2 42.8 L233.6 37.8 L238 32.5 L242.4 27 L246.8 21.2"/>
  <path class="fig-line fig-focus" d="M64.9 35.2 L102.3 69.6" marker-end="url(#steps-arrow)"/>
  <circle class="steps-old" cx="62" cy="32.5" r="3.5"/>
  <circle class="steps-new" cx="106" cy="73" r="4"/>
  <text class="fig-text" x="150" y="28.5" text-anchor="middle">0 − 0.25 × (−4) = 1</text>
  <text class="fig-note" x="150" y="44.7" text-anchor="middle">J: 5 to 2</text>
  <text class="fig-note" x="8" y="142">step 2: the slope of J is −2</text>
  <path class="fig-line" d="M30 228 H270 M30 228 V150"/>
  <path class="fig-line" d="M62 228 V232"/>
  <text class="fig-note" x="62" y="244" text-anchor="middle">0</text>
  <path class="fig-line" d="M106 228 V232"/>
  <text class="fig-note" x="106" y="244" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 228 V232"/>
  <text class="fig-note" x="150" y="244" text-anchor="middle">2</text>
  <path class="fig-line" d="M194 228 V232"/>
  <text class="fig-note" x="194" y="244" text-anchor="middle">3</text>
  <path class="fig-line" d="M238 228 V232"/>
  <text class="fig-note" x="238" y="244" text-anchor="middle">4</text>
  <path class="fig-line" d="M53.2 149.2 L57.6 155 L62 160.5 L66.4 165.8 L70.8 170.8 L75.2 175.5 L79.6 179.9 L84 184.1 L88.4 188 L92.8 191.7 L97.2 195.1 L101.6 198.2 L106 201 L110.4 203.6 L114.8 205.9 L119.2 207.9 L123.6 209.6 L128 211.1 L132.4 212.3 L136.8 213.3 L141.2 214 L145.6 214.4 L150 214.5 L154.4 214.4 L158.8 214 L163.2 213.3 L167.6 212.3 L172 211.1 L176.4 209.6 L180.8 207.9 L185.2 205.9 L189.6 203.6 L194 201 L198.4 198.2 L202.8 195.1 L207.2 191.7 L211.6 188 L216 184.1 L220.4 179.9 L224.8 175.5 L229.2 170.8 L233.6 165.8 L238 160.5 L242.4 155 L246.8 149.2"/>
  <circle class="steps-past" cx="62" cy="160.5" r="2.5"/>
  <path class="fig-line fig-focus" d="M109.6 202.7 L123.5 209" marker-end="url(#steps-arrow)"/>
  <circle class="steps-old" cx="106" cy="201" r="3.5"/>
  <circle class="steps-new" cx="128" cy="211.1" r="4"/>
  <text class="fig-text" x="150" y="156.4" text-anchor="middle">1 − 0.25 × (−2) = 1.5</text>
  <text class="fig-note" x="150" y="172.7" text-anchor="middle">J: 2 to 1.25</text>
  <text class="fig-note" x="8" y="270">step 3: the slope of J is −1</text>
  <path class="fig-line" d="M30 356 H270 M30 356 V278"/>
  <path class="fig-line" d="M62 356 V360"/>
  <text class="fig-note" x="62" y="372" text-anchor="middle">0</text>
  <path class="fig-line" d="M106 356 V360"/>
  <text class="fig-note" x="106" y="372" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 356 V360"/>
  <text class="fig-note" x="150" y="372" text-anchor="middle">2</text>
  <path class="fig-line" d="M194 356 V360"/>
  <text class="fig-note" x="194" y="372" text-anchor="middle">3</text>
  <path class="fig-line" d="M238 356 V360"/>
  <text class="fig-note" x="238" y="372" text-anchor="middle">4</text>
  <path class="fig-line" d="M53.2 277.2 L57.6 283 L62 288.5 L66.4 293.8 L70.8 298.8 L75.2 303.5 L79.6 307.9 L84 312.1 L88.4 316 L92.8 319.7 L97.2 323.1 L101.6 326.2 L106 329 L110.4 331.6 L114.8 333.9 L119.2 335.9 L123.6 337.6 L128 339.1 L132.4 340.3 L136.8 341.3 L141.2 342 L145.6 342.4 L150 342.5 L154.4 342.4 L158.8 342 L163.2 341.3 L167.6 340.3 L172 339.1 L176.4 337.6 L180.8 335.9 L185.2 333.9 L189.6 331.6 L194 329 L198.4 326.2 L202.8 323.1 L207.2 319.7 L211.6 316 L216 312.1 L220.4 307.9 L224.8 303.5 L229.2 298.8 L233.6 293.8 L238 288.5 L242.4 283 L246.8 277.2"/>
  <circle class="steps-past" cx="62" cy="288.5" r="2.5"/>
  <circle class="steps-past" cx="106" cy="329" r="2.5"/>
  <path class="fig-line fig-focus" d="M131.9 340 L134.1 340.5" marker-end="url(#steps-arrow)"/>
  <circle class="steps-old" cx="128" cy="339.1" r="3.5"/>
  <circle class="steps-new" cx="139" cy="341.7" r="4"/>
  <text class="fig-text" x="150" y="284.4" text-anchor="middle">1.5 − 0.25 × (−1) = 1.75</text>
  <text class="fig-note" x="150" y="300.6" text-anchor="middle">J: 1.25 to 1.06</text>
  <text class="fig-note" x="270" y="396" text-anchor="end">line's slope</text>
</svg>
```

```html figure=minus
<svg viewBox="0 0 300 250" role="img" aria-label="The U-shaped cost curve with a learning rate of 0.25. On the left, at slope 1, the slope of J is −2: the rule gives 1 − 0.25 × (−2) = 1.5, so the slope of the line goes up, towards the lowest point at 2. On the right, at slope 3, the slope of J is plus 2: the rule gives 3 − 0.25 × (+2) = 2.5, so the slope of the line goes down, towards the same lowest point.">
  <defs><marker id="minus-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="minus-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.minus-dot { fill: var(--fg); } .minus-low { fill: none; stroke: var(--muted); } .minus-head { fill: var(--accent); }</style>
  <path class="fig-line" d="M24 172 H270.4 M24 172 V18"/>
  <path class="fig-line" d="M20 147 H24"/>
  <text class="fig-note" x="18" y="151" text-anchor="end">1</text>
  <path class="fig-line" d="M20 47 H24"/>
  <text class="fig-note" x="18" y="51" text-anchor="end">5</text>
  <path class="fig-line" d="M68 172 V176"/>
  <text class="fig-note" x="68" y="188" text-anchor="middle">0</text>
  <path class="fig-line" d="M112 172 V176"/>
  <text class="fig-note" x="112" y="188" text-anchor="middle">1</text>
  <path class="fig-line" d="M156 172 V176"/>
  <text class="fig-note" x="156" y="188" text-anchor="middle">2</text>
  <path class="fig-line" d="M200 172 V176"/>
  <text class="fig-note" x="200" y="188" text-anchor="middle">3</text>
  <path class="fig-line" d="M244 172 V176"/>
  <text class="fig-note" x="244" y="188" text-anchor="middle">4</text>
  <text class="fig-note" x="30" y="24">cost J</text>
  <text class="fig-note" x="270.4" y="202" text-anchor="end">line's slope</text>
  <path class="fig-line" d="M59.2 26 L63.6 36.8 L68 47 L72.4 56.8 L76.8 66 L81.2 74.8 L85.6 83 L90 90.8 L94.4 98 L98.8 104.7 L103.2 111 L107.6 116.8 L112 122 L116.4 126.8 L120.8 131 L125.2 134.8 L129.6 138 L134 140.8 L138.4 143 L142.8 144.8 L147.2 146 L151.6 146.8 L156 147 L160.4 146.8 L164.8 146 L169.2 144.8 L173.6 143 L178 140.8 L182.4 138 L186.8 134.8 L191.2 131 L195.6 126.8 L200 122 L204.4 116.8 L208.8 111 L213.2 104.8 L217.6 98 L222 90.8 L226.4 83 L230.8 74.7 L235.2 66 L239.6 56.7 L244 47 L248.4 36.7 L252.8 26"/>
  <path class="fig-line" d="M90 97 L134 147"/>
  <path class="fig-line" d="M178 147 L222 97"/>
  <path class="fig-line fig-focus" d="M120 122 H134.0" marker-end="url(#minus-arrow)"/>
  <path class="fig-line fig-focus" d="M192 122 H178.0" marker-end="url(#minus-arrow)"/>
  <circle class="minus-dot" cx="112" cy="122" r="3.5"/>
  <circle class="minus-dot" cx="200" cy="122" r="3.5"/>
  <circle class="minus-low" cx="156" cy="147" r="4"/>
  <text class="fig-note" x="156" y="164" text-anchor="middle">lowest</text>
  <text class="fig-note" x="100" y="142" text-anchor="end">slope −2</text>
  <text class="fig-text" x="100" y="157" text-anchor="end">goes up</text>
  <text class="fig-note" x="212" y="142">slope +2</text>
  <text class="fig-text" x="212" y="157">goes down</text>
  <text class="fig-note" x="8" y="226">left:</text>
  <text class="fig-text" x="60" y="226">1 − 0.25 × (−2) = 1.5</text>
  <text class="fig-note" x="8" y="244">right:</text>
  <text class="fig-text" x="60" y="244">3 − 0.25 × (+2) = 2.5</text>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 402" role="img" aria-label="Top: the five deliveries with four lines. The start, 10 minus 1 times km, falls from left to right. At step 20 the line is nearly flat, 7.5 plus 0.2 times km. At step 60 it rises, 4.3 plus 1.1 times km. At step 300 it is 1.05 plus 1.98 times km and runs through the dots. Bottom: a contour map of the cost with the intercept across and the slope up, with rings at costs 2, 5 and 10 around the lowest point at intercept 1, slope 2. The start is on the ring of cost 10 at intercept 10, slope −1. The path goes straight up for one step, then runs inward along the long axis of the rings through the points of step 20 and step 60 to the lowest point at step 300.">
  <style>.map-dot { fill: var(--fg); } .map-low { fill: var(--accent); } .map-start { fill: var(--bg); stroke: var(--fg); } .map-dash { stroke-dasharray: 4 3; }</style>
  <path class="fig-line" d="M30 150 H232 M30 150 V16"/>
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
  <text class="fig-note" x="232" y="166" text-anchor="end">km</text>
  <path class="fig-line map-dash" d="M40.8 57.9 L231.6 108.2"/>
  <text class="fig-note" x="236.6" y="112.2">start</text>
  <path class="fig-line" d="M40.8 78.2 L231.6 68.1"/>
  <text class="fig-note" x="236.6" y="72.1">step 20</text>
  <path class="fig-line" d="M40.8 106.2 L231.6 51.3"/>
  <text class="fig-note" x="236.6" y="55.3">step 60</text>
  <path class="fig-line fig-focus" d="M40.8 134.3 L231.6 34.4"/>
  <text class="fig-text" x="236.6" y="38.4">step 300</text>
  <circle class="map-dot" cx="66" cy="112" r="3.5"/>
  <circle class="map-dot" cx="102" cy="121.5" r="3.5"/>
  <circle class="map-dot" cx="138" cy="83.5" r="3.5"/>
  <circle class="map-dot" cx="174" cy="45.5" r="3.5"/>
  <circle class="map-dot" cx="210" cy="55" r="3.5"/>
  <path class="fig-line" d="M56 364 H284 M56 364 V202"/>
  <path class="fig-line" d="M73.5 364 V368"/>
  <text class="fig-note" x="73.5" y="380" text-anchor="middle">−10</text>
  <path class="fig-line" d="M161.2 364 V368"/>
  <text class="fig-note" x="161.2" y="380" text-anchor="middle">0</text>
  <path class="fig-line" d="M248.9 364 V368"/>
  <text class="fig-note" x="248.9" y="380" text-anchor="middle">10</text>
  <path class="fig-line" d="M52 318 H56"/>
  <text class="fig-note" x="49" y="322" text-anchor="end">0</text>
  <path class="fig-line" d="M52 278 H56"/>
  <text class="fig-note" x="49" y="282" text-anchor="end">2</text>
  <path class="fig-line" d="M52 238 H56"/>
  <text class="fig-note" x="49" y="242" text-anchor="end">4</text>
  <text class="fig-note" x="284" y="394" text-anchor="end">intercept</text>
  <text class="fig-note" x="49" y="208" text-anchor="end">slope</text>
  <path class="fig-line" d="M199 296.4 L199 295.4 L198.6 294.3 L197.9 293 L196.9 291.6 L195.6 289.9 L194.1 288.2 L192.2 286.3 L190.1 284.4 L187.8 282.4 L185.3 280.3 L182.7 278.2 L179.9 276.1 L177 274.1 L174 272 L170.9 270.1 L167.9 268.2 L164.9 266.4 L161.9 264.8 L159 263.3 L156.3 262 L153.7 260.8 L151.2 259.8 L149 259.1 L147 258.5 L145.3 258.1 L143.8 258 L142.6 258.1 L141.7 258.4 L141.2 258.9 L140.9 259.6 L141 260.6 L141.3 261.7 L142 263 L143 264.4 L144.3 266.1 L145.9 267.8 L147.7 269.7 L149.8 271.6 L152.1 273.6 L154.6 275.7 L157.3 277.8 L160.1 279.9 L163 281.9 L166 284 L169 285.9 L172.1 287.8 L175.1 289.6 L178 291.2 L180.9 292.7 L183.7 294 L186.3 295.2 L188.7 296.2 L190.9 296.9 L192.9 297.5 L194.7 297.9 L196.1 298 L197.3 297.9 L198.2 297.6 L198.8 297.1 L199 296.4 Z"/>
  <path class="fig-line" d="M228.1 314.7 L228 312.9 L227.2 310.6 L225.9 308 L223.9 305.1 L221.3 301.9 L218.1 298.4 L214.5 294.7 L210.3 290.8 L205.7 286.8 L200.7 282.6 L195.4 278.5 L189.8 274.3 L183.9 270.1 L178 266.1 L171.9 262.2 L165.8 258.4 L159.8 254.9 L153.8 251.6 L148.1 248.6 L142.6 245.9 L137.4 243.6 L132.5 241.6 L128.1 240.1 L124.1 239 L120.6 238.3 L117.6 238 L115.3 238.2 L113.5 238.8 L112.3 239.8 L111.8 241.3 L111.9 243.1 L112.7 245.4 L114.1 248 L116.1 250.9 L118.7 254.1 L121.8 257.6 L125.5 261.3 L129.6 265.2 L134.2 269.2 L139.2 273.4 L144.6 277.5 L150.2 281.7 L156 285.9 L162 289.9 L168 293.8 L174.1 297.6 L180.2 301.1 L186.1 304.4 L191.9 307.4 L197.4 310.1 L202.6 312.4 L207.4 314.4 L211.9 315.9 L215.9 317 L219.4 317.7 L222.3 318 L224.7 317.8 L226.4 317.2 L227.6 316.2 L228.1 314.7 Z"/>
  <path class="fig-line" d="M257.2 333.1 L257 330.3 L255.9 326.9 L253.8 323 L250.8 318.7 L246.9 313.8 L242.2 308.6 L236.7 303 L230.5 297.2 L223.6 291.1 L216.1 285 L208.1 278.7 L199.7 272.4 L190.9 266.2 L182 260.1 L172.9 254.2 L163.7 248.6 L154.7 243.3 L145.8 238.4 L137.1 233.9 L128.9 229.9 L121 226.4 L113.8 223.5 L107.1 221.2 L101.1 219.5 L95.9 218.4 L91.5 218 L87.9 218.3 L85.3 219.2 L83.5 220.7 L82.8 222.9 L82.9 225.7 L84.1 229.1 L86.1 233 L89.1 237.3 L93 242.2 L97.7 247.4 L103.2 253 L109.5 258.8 L116.4 264.9 L123.9 271 L131.9 277.3 L140.3 283.6 L149 289.8 L158 295.9 L167.1 301.8 L176.2 307.4 L185.3 312.7 L194.2 317.6 L202.8 322.1 L211.1 326.1 L218.9 329.6 L226.2 332.5 L232.8 334.8 L238.8 336.5 L244.1 337.6 L248.5 338 L252 337.7 L254.7 336.8 L256.4 335.3 L257.2 333.1 Z"/>
  <path class="fig-line fig-focus" d="M248.9 338 L248.9 326 L247.3 327.2 L246.1 326 L244.8 325.3 L243.5 324.4 L237.5 320.7 L232 317.2 L226.9 314 L222.3 311 L218 308.3 L214.1 305.8 L210.5 303.6 L207.1 301.5 L204.1 299.6 L201.3 297.8 L198.8 296.2 L196.4 294.7 L194.2 293.3 L192.3 292.1 L190.4 290.9 L188.8 289.9 L187.2 288.9 L185.8 288 L184.5 287.2 L183.3 286.4 L182.2 285.8 L181.2 285.1 L180.3 284.5 L179.5 284 L178.7 283.5 L178 283.1 L177.3 282.6 L176.7 282.3 L176.2 281.9 L175.7 281.6 L175.2 281.3 L174.8 281 L174.4 280.8 L174 280.6 L173.7 280.4 L173.4 280.2 L173.1 280 L172.9 279.8 L172.6 279.7 L172.4 279.5 L172.2 279.4 L172 279.3 L171.9 279.2 L171.7 279.1 L171.6 279 L171.4 278.9 L171.3 278.8 L171.2 278.8 L171.1 278.7 L171 278.7 L170.9 278.6 L170.8 278.6 L170.8 278.5 L170.7 278.5 L170.6 278.4 L170.6 278.4 L170.5 278.4 L170.5 278.3 L170.5 278.3"/>
  <path class="fig-line" d="M223.9 311 L229.9 317 M223.9 317 L229.9 311"/>
  <path class="fig-line" d="M195.8 293.2 L201.8 299.2 M195.8 299.2 L201.8 293.2"/>
  <circle class="map-start" cx="248.9" cy="338" r="3.5"/>
  <circle class="map-low" cx="170.5" cy="278.3" r="4"/>
  <text class="fig-note" x="241" y="352" text-anchor="end">start</text>
  <path class="fig-line" d="M200.8 292.2 L244 230"/>
  <text class="fig-note" x="292" y="228" text-anchor="end">step 60</text>
  <path class="fig-line" d="M228.9 310 L244 250"/>
  <text class="fig-note" x="292" y="252" text-anchor="end">step 20</text>
  <path class="fig-line" d="M167 281 L130.5 303"/>
  <text class="fig-text" x="127.5" y="313" text-anchor="end">step 300</text>
  <text class="fig-note" x="292" y="208" text-anchor="end">rings: J = 2, 5, 10</text>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 432" role="img" aria-label="Three panels of the same U-shaped cost curve, each starting at slope 0 where J is 5. Learning rate 0.05, too small: ten steps packed close together on the left arm, reaching only slope 1.30, where J is 1.49. Learning rate 0.25, about right: the steps halve each time and after ten J is 1.00, at the lowest point. Learning rate 1.1, too large: the first step jumps across to slope 4.4 where J is 6.76, the second jumps back to slope −0.88 where J is 9.29, and the third leaves the plot at J 12.9.">
  <defs><marker id="rates-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="rates-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.rates-head { fill: var(--accent); } .rates-end { fill: var(--accent); } .rates-start { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">rate 0.05: too small</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">10 steps: J = 1.49</text>
  <path class="fig-line" d="M20 106 H280 M20 106 V24"/>
  <path class="fig-line" d="M42 106 V110"/>
  <text class="fig-note" x="42" y="122" text-anchor="middle">−1</text>
  <path class="fig-line" d="M78 106 V110"/>
  <text class="fig-note" x="78" y="122" text-anchor="middle">0</text>
  <path class="fig-line" d="M114 106 V110"/>
  <text class="fig-note" x="114" y="122" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 106 V110"/>
  <text class="fig-note" x="150" y="122" text-anchor="middle">2</text>
  <path class="fig-line" d="M186 106 V110"/>
  <text class="fig-note" x="186" y="122" text-anchor="middle">3</text>
  <path class="fig-line" d="M222 106 V110"/>
  <text class="fig-note" x="222" y="122" text-anchor="middle">4</text>
  <path class="fig-line" d="M258 106 V110"/>
  <text class="fig-note" x="258" y="122" text-anchor="middle">5</text>
  <path class="fig-line" d="M42 26 L46.3 31.6 L50.6 37.1 L55 42.2 L59.3 47.2 L63.6 51.9 L67.9 56.4 L72.2 60.7 L76.6 64.7 L80.9 68.5 L85.2 72.1 L89.5 75.4 L93.8 78.5 L98.2 81.4 L102.5 84.1 L106.8 86.5 L111.1 88.7 L115.4 90.6 L119.8 92.4 L124.1 93.9 L128.4 95.1 L132.7 96.2 L137 97 L141.4 97.5 L145.7 97.9 L150 98 L154.3 97.9 L158.6 97.5 L163 97 L167.3 96.2 L171.6 95.1 L175.9 93.9 L180.2 92.4 L184.6 90.6 L188.9 88.7 L193.2 86.5 L197.5 84.1 L201.8 81.4 L206.2 78.5 L210.5 75.4 L214.8 72.1 L219.1 68.5 L223.4 64.7 L227.8 60.7 L232.1 56.4 L236.4 51.9 L240.7 47.2 L245 42.2 L249.4 37.1 L253.7 31.6 L258 26"/>
  <path class="fig-line" d="M82.7 69.6 L87.7 74.6 M82.7 74.6 L87.7 69.6"/>
  <path class="fig-line" d="M89.2 74.5 L94.2 79.5 M89.2 79.5 L94.2 74.5"/>
  <path class="fig-line" d="M95 78.5 L100 83.5 M95 83.5 L100 78.5"/>
  <path class="fig-line" d="M100.3 81.7 L105.3 86.7 M100.3 86.7 L105.3 81.7"/>
  <path class="fig-line" d="M105 84.3 L110 89.3 M105 89.3 L110 84.3"/>
  <path class="fig-line" d="M109.2 86.5 L114.2 91.5 M109.2 91.5 L114.2 86.5"/>
  <path class="fig-line" d="M113.1 88.2 L118.1 93.2 M113.1 93.2 L118.1 88.2"/>
  <path class="fig-line" d="M116.5 89.6 L121.5 94.6 M116.5 94.6 L121.5 89.6"/>
  <path class="fig-line" d="M119.6 90.7 L124.6 95.7 M119.6 95.7 L124.6 90.7"/>
  <circle class="rates-end" cx="124.9" cy="94.1" r="4"/>
  <circle class="rates-start" cx="78" cy="66" r="3.5"/>
  <text class="fig-text" x="8" y="152">rate 0.25: about right</text>
  <text class="fig-note" x="292" y="152" text-anchor="end">10 steps: J = 1.00</text>
  <path class="fig-line" d="M20 244 H280 M20 244 V162"/>
  <path class="fig-line" d="M42 244 V248"/>
  <text class="fig-note" x="42" y="260" text-anchor="middle">−1</text>
  <path class="fig-line" d="M78 244 V248"/>
  <text class="fig-note" x="78" y="260" text-anchor="middle">0</text>
  <path class="fig-line" d="M114 244 V248"/>
  <text class="fig-note" x="114" y="260" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 244 V248"/>
  <text class="fig-note" x="150" y="260" text-anchor="middle">2</text>
  <path class="fig-line" d="M186 244 V248"/>
  <text class="fig-note" x="186" y="260" text-anchor="middle">3</text>
  <path class="fig-line" d="M222 244 V248"/>
  <text class="fig-note" x="222" y="260" text-anchor="middle">4</text>
  <path class="fig-line" d="M258 244 V248"/>
  <text class="fig-note" x="258" y="260" text-anchor="middle">5</text>
  <path class="fig-line" d="M42 164 L46.3 169.6 L50.6 175.1 L55 180.2 L59.3 185.2 L63.6 189.9 L67.9 194.4 L72.2 198.7 L76.6 202.7 L80.9 206.5 L85.2 210.1 L89.5 213.4 L93.8 216.5 L98.2 219.4 L102.5 222.1 L106.8 224.5 L111.1 226.7 L115.4 228.6 L119.8 230.4 L124.1 231.9 L128.4 233.1 L132.7 234.2 L137 235 L141.4 235.5 L145.7 235.9 L150 236 L154.3 235.9 L158.6 235.5 L163 235 L167.3 234.2 L171.6 233.1 L175.9 231.9 L180.2 230.4 L184.6 228.6 L188.9 226.7 L193.2 224.5 L197.5 222.1 L201.8 219.4 L206.2 216.5 L210.5 213.4 L214.8 210.1 L219.1 206.5 L223.4 202.7 L227.8 198.7 L232.1 194.4 L236.4 189.9 L240.7 185.2 L245 180.2 L249.4 175.1 L253.7 169.6 L258 164"/>
  <path class="fig-line" d="M111.5 225.5 L116.5 230.5 M111.5 230.5 L116.5 225.5"/>
  <path class="fig-line" d="M129.5 231.5 L134.5 236.5 M129.5 236.5 L134.5 231.5"/>
  <path class="fig-line" d="M138.5 233 L143.5 238 M138.5 238 L143.5 233"/>
  <path class="fig-line" d="M143 233.4 L148 238.4 M143 238.4 L148 233.4"/>
  <path class="fig-line" d="M145.2 233.5 L150.2 238.5 M145.2 238.5 L150.2 233.5"/>
  <path class="fig-line" d="M146.4 233.5 L151.4 238.5 M146.4 238.5 L151.4 233.5"/>
  <path class="fig-line" d="M146.9 233.5 L151.9 238.5 M146.9 238.5 L151.9 233.5"/>
  <path class="fig-line" d="M147.2 233.5 L152.2 238.5 M147.2 238.5 L152.2 233.5"/>
  <path class="fig-line" d="M147.4 233.5 L152.4 238.5 M147.4 238.5 L152.4 233.5"/>
  <circle class="rates-end" cx="149.9" cy="236" r="4"/>
  <circle class="rates-start" cx="78" cy="204" r="3.5"/>
  <text class="fig-text" x="8" y="290">rate 1.1: too large</text>
  <text class="fig-note" x="292" y="290" text-anchor="end">3 steps: J = 12.9</text>
  <path class="fig-line" d="M20 382 H280 M20 382 V300"/>
  <path class="fig-line" d="M42 382 V386"/>
  <text class="fig-note" x="42" y="398" text-anchor="middle">−1</text>
  <path class="fig-line" d="M78 382 V386"/>
  <text class="fig-note" x="78" y="398" text-anchor="middle">0</text>
  <path class="fig-line" d="M114 382 V386"/>
  <text class="fig-note" x="114" y="398" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 382 V386"/>
  <text class="fig-note" x="150" y="398" text-anchor="middle">2</text>
  <path class="fig-line" d="M186 382 V386"/>
  <text class="fig-note" x="186" y="398" text-anchor="middle">3</text>
  <path class="fig-line" d="M222 382 V386"/>
  <text class="fig-note" x="222" y="398" text-anchor="middle">4</text>
  <path class="fig-line" d="M258 382 V386"/>
  <text class="fig-note" x="258" y="398" text-anchor="middle">5</text>
  <path class="fig-line" d="M42 302 L46.3 307.6 L50.6 313.1 L55 318.2 L59.3 323.2 L63.6 327.9 L67.9 332.4 L72.2 336.7 L76.6 340.7 L80.9 344.5 L85.2 348.1 L89.5 351.4 L93.8 354.5 L98.2 357.4 L102.5 360.1 L106.8 362.5 L111.1 364.7 L115.4 366.6 L119.8 368.4 L124.1 369.9 L128.4 371.1 L132.7 372.2 L137 373 L141.4 373.5 L145.7 373.9 L150 374 L154.3 373.9 L158.6 373.5 L163 373 L167.3 372.2 L171.6 371.1 L175.9 369.9 L180.2 368.4 L184.6 366.6 L188.9 364.7 L193.2 362.5 L197.5 360.1 L201.8 357.4 L206.2 354.5 L210.5 351.4 L214.8 348.1 L219.1 344.5 L223.4 340.7 L227.8 336.7 L232.1 332.4 L236.4 327.9 L240.7 323.2 L245 318.2 L249.4 313.1 L253.7 307.6 L258 302"/>
  <path class="fig-line fig-focus" d="M78 342 L236.4 327.9"/>
  <path class="fig-line fig-focus" d="M236.4 327.9 L46.3 307.6"/>
  <path class="fig-line fig-focus" d="M46.3 307.6 L90.4 302" marker-end="url(#rates-arrow)"/>
  <path class="fig-line" d="M233.4 324.9 L239.4 330.9 M233.4 330.9 L239.4 324.9"/>
  <path class="fig-line" d="M43.3 304.6 L49.3 310.6 M43.3 310.6 L49.3 304.6"/>
  <circle class="rates-start" cx="78" cy="342" r="3.5"/>
  <text class="fig-note" x="280" y="426" text-anchor="end">line's slope</text>
</svg>
```

```html figure=fits
<svg viewBox="0 0 300 402" role="img" aria-label="Three panels of the five deliveries, each with a dashed flat starting line at 7 minutes and the line after every step. Learning rate 0.05: ten lines fan out slowly from the start, and the last has slope 1.30, still well short of the dots. Learning rate 0.25: the lines move quickly to slope 2 and the last runs through the dots. Learning rate 1.1: the lines swing from slope 4.4 to slope −0.88 to slope 5.46, each further from the dots than the one before.">
  <style>.fits-dot { fill: var(--fg); } .fits-dash { stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="14">rate 0.05: too small</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">10 steps: slope 1.30</text>
  <path class="fig-line" d="M40 102 H276 M40 102 V20"/>
  <path class="fig-line" d="M78 102 V106"/>
  <text class="fig-note" x="78" y="118" text-anchor="middle">1</text>
  <path class="fig-line" d="M116 102 V106"/>
  <text class="fig-note" x="116" y="118" text-anchor="middle">2</text>
  <path class="fig-line" d="M154 102 V106"/>
  <text class="fig-note" x="154" y="118" text-anchor="middle">3</text>
  <path class="fig-line" d="M192 102 V106"/>
  <text class="fig-note" x="192" y="118" text-anchor="middle">4</text>
  <path class="fig-line" d="M230 102 V106"/>
  <text class="fig-note" x="230" y="118" text-anchor="middle">5</text>
  <path class="fig-line" d="M36 72 H40"/>
  <text class="fig-note" x="33" y="76" text-anchor="end">5</text>
  <path class="fig-line" d="M36 42 H40"/>
  <text class="fig-note" x="33" y="46" text-anchor="end">10</text>
  <path class="fig-line fits-dash" d="M55.2 60 L252.8 60"/>
  <path class="fig-line" d="M55.2 63.1 L252.8 56.9"/>
  <path class="fig-line" d="M55.2 65.9 L252.8 54.1"/>
  <path class="fig-line" d="M55.2 68.5 L252.8 51.5"/>
  <path class="fig-line" d="M55.2 70.7 L252.8 49.3"/>
  <path class="fig-line" d="M55.2 72.8 L252.8 47.2"/>
  <path class="fig-line" d="M55.2 74.6 L252.8 45.4"/>
  <path class="fig-line" d="M55.2 76.3 L252.8 43.7"/>
  <path class="fig-line" d="M55.2 77.8 L252.8 42.2"/>
  <path class="fig-line" d="M55.2 79.1 L252.8 40.9"/>
  <path class="fig-line fig-focus" d="M55.2 80.3 L252.8 39.7"/>
  <circle class="fits-dot" cx="78" cy="78" r="3"/>
  <circle class="fits-dot" cx="116" cy="84" r="3"/>
  <circle class="fits-dot" cx="154" cy="60" r="3"/>
  <circle class="fits-dot" cx="192" cy="36" r="3"/>
  <circle class="fits-dot" cx="230" cy="42" r="3"/>
  <text class="fig-text" x="8" y="148">rate 0.25: about right</text>
  <text class="fig-note" x="292" y="148" text-anchor="end">10 steps: slope 2.00</text>
  <path class="fig-line" d="M40 236 H276 M40 236 V154"/>
  <path class="fig-line" d="M78 236 V240"/>
  <text class="fig-note" x="78" y="252" text-anchor="middle">1</text>
  <path class="fig-line" d="M116 236 V240"/>
  <text class="fig-note" x="116" y="252" text-anchor="middle">2</text>
  <path class="fig-line" d="M154 236 V240"/>
  <text class="fig-note" x="154" y="252" text-anchor="middle">3</text>
  <path class="fig-line" d="M192 236 V240"/>
  <text class="fig-note" x="192" y="252" text-anchor="middle">4</text>
  <path class="fig-line" d="M230 236 V240"/>
  <text class="fig-note" x="230" y="252" text-anchor="middle">5</text>
  <path class="fig-line" d="M36 206 H40"/>
  <text class="fig-note" x="33" y="210" text-anchor="end">5</text>
  <path class="fig-line" d="M36 176 H40"/>
  <text class="fig-note" x="33" y="180" text-anchor="end">10</text>
  <path class="fig-line fits-dash" d="M55.2 194 L252.8 194"/>
  <path class="fig-line" d="M55.2 209.6 L252.8 178.4"/>
  <path class="fig-line" d="M55.2 217.4 L252.8 170.6"/>
  <path class="fig-line" d="M55.2 221.3 L252.8 166.7"/>
  <path class="fig-line" d="M55.2 223.2 L252.8 164.8"/>
  <path class="fig-line" d="M55.2 224.2 L252.8 163.8"/>
  <path class="fig-line" d="M55.2 224.7 L252.8 163.3"/>
  <path class="fig-line" d="M55.2 225 L252.8 163"/>
  <path class="fig-line" d="M55.2 225.1 L252.8 162.9"/>
  <path class="fig-line" d="M55.2 225.1 L252.8 162.9"/>
  <path class="fig-line fig-focus" d="M55.2 225.2 L252.8 162.8"/>
  <circle class="fits-dot" cx="78" cy="212" r="3"/>
  <circle class="fits-dot" cx="116" cy="218" r="3"/>
  <circle class="fits-dot" cx="154" cy="194" r="3"/>
  <circle class="fits-dot" cx="192" cy="170" r="3"/>
  <circle class="fits-dot" cx="230" cy="176" r="3"/>
  <text class="fig-text" x="8" y="282">rate 1.1: too large</text>
  <text class="fig-note" x="292" y="282" text-anchor="end">3 steps: slope 5.46</text>
  <path class="fig-line" d="M40 370 H276 M40 370 V288"/>
  <path class="fig-line" d="M78 370 V374"/>
  <text class="fig-note" x="78" y="386" text-anchor="middle">1</text>
  <path class="fig-line" d="M116 370 V374"/>
  <text class="fig-note" x="116" y="386" text-anchor="middle">2</text>
  <path class="fig-line" d="M154 370 V374"/>
  <text class="fig-note" x="154" y="386" text-anchor="middle">3</text>
  <path class="fig-line" d="M192 370 V374"/>
  <text class="fig-note" x="192" y="386" text-anchor="middle">4</text>
  <path class="fig-line" d="M230 370 V374"/>
  <text class="fig-note" x="230" y="386" text-anchor="middle">5</text>
  <path class="fig-line" d="M36 340 H40"/>
  <text class="fig-note" x="33" y="344" text-anchor="end">5</text>
  <path class="fig-line" d="M36 310 H40"/>
  <text class="fig-note" x="33" y="314" text-anchor="end">10</text>
  <path class="fig-line fits-dash" d="M55.2 328 L252.8 328"/>
  <path class="fig-line" d="M93.5 370 L210.1 289"/>
  <path class="fig-line" d="M55.2 314.3 L252.8 341.7"/>
  <path class="fig-line fig-focus" d="M105.2 370 L199.3 289"/>
  <circle class="fits-dot" cx="78" cy="346" r="3"/>
  <circle class="fits-dot" cx="116" cy="352" r="3"/>
  <circle class="fits-dot" cx="154" cy="328" r="3"/>
  <circle class="fits-dot" cx="192" cy="304" r="3"/>
  <circle class="fits-dot" cx="230" cy="310" r="3"/>
  <text class="fig-note" x="276" y="398" text-anchor="end">km</text>
</svg>
```

```html figure=stop
<svg viewBox="0 0 300 204" role="img" aria-label="The cost J after each iteration, with a learning rate of 0.25. It starts at 5, falls to 2 after one step, 1.25 after two, 1.06 after three and then flattens just above 1. The first step lowers it by 3, the second by 0.75, the third by 0.19. Step 6 lowers it by only 0.003, which is under a threshold of 0.01, so the walk stops there.">
  <style>.stop-dot { fill: var(--fg); } .stop-end { fill: var(--accent); }</style>
  <path class="fig-line" d="M30 164 H276 M30 164 V24"/>
  <path class="fig-line" d="M26 138 H30"/>
  <text class="fig-note" x="23" y="142" text-anchor="end">1</text>
  <path class="fig-line" d="M26 34 H30"/>
  <text class="fig-note" x="23" y="38" text-anchor="end">5</text>
  <path class="fig-line" d="M44 164 V168"/>
  <text class="fig-note" x="44" y="180" text-anchor="middle">0</text>
  <path class="fig-line" d="M72 164 V168"/>
  <text class="fig-note" x="72" y="180" text-anchor="middle">1</text>
  <path class="fig-line" d="M100 164 V168"/>
  <text class="fig-note" x="100" y="180" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 164 V168"/>
  <text class="fig-note" x="128" y="180" text-anchor="middle">3</text>
  <path class="fig-line" d="M156 164 V168"/>
  <text class="fig-note" x="156" y="180" text-anchor="middle">4</text>
  <path class="fig-line" d="M184 164 V168"/>
  <text class="fig-note" x="184" y="180" text-anchor="middle">5</text>
  <path class="fig-line" d="M212 164 V168"/>
  <text class="fig-note" x="212" y="180" text-anchor="middle">6</text>
  <path class="fig-line" d="M240 164 V168"/>
  <text class="fig-note" x="240" y="180" text-anchor="middle">7</text>
  <path class="fig-line" d="M268 164 V168"/>
  <text class="fig-note" x="268" y="180" text-anchor="middle">8</text>
  <text class="fig-note" x="100" y="30">cost J</text>
  <text class="fig-note" x="276" y="198" text-anchor="end">iterations</text>
  <path class="fig-line" d="M44 34 L72 112 L100 131.5 L128 136.4 L156 137.6 L184 137.9 L212 138 L240 138 L268 138"/>
  <circle class="stop-dot" cx="44" cy="34" r="3"/>
  <circle class="stop-dot" cx="72" cy="112" r="3"/>
  <circle class="stop-dot" cx="100" cy="131.5" r="3"/>
  <circle class="stop-dot" cx="128" cy="136.4" r="3"/>
  <circle class="stop-dot" cx="156" cy="137.6" r="3"/>
  <circle class="stop-dot" cx="184" cy="137.9" r="3"/>
  <circle class="stop-end" cx="212" cy="138" r="4"/>
  <circle class="stop-dot" cx="240" cy="138" r="3"/>
  <circle class="stop-dot" cx="268" cy="138" r="3"/>
  <text class="fig-note" x="66" y="74">fell by 3</text>
  <text class="fig-note" x="92" y="116">by 0.75</text>
  <text class="fig-note" x="128" y="128" text-anchor="middle">by 0.19</text>
  <path class="fig-line" d="M212 132 V96"/>
  <text class="fig-text" x="212" y="72" text-anchor="middle">step 6: fell by 0.003</text>
  <text class="fig-note" x="212" y="88" text-anchor="middle">under 0.01: stop</text>
</svg>
```
