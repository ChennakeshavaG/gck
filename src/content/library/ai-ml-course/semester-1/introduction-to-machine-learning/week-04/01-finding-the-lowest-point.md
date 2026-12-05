---
title: "[Draft] Finding the lowest point: slope, minima and the cost surface"
date: 2026-11-21
description: "The slope of the cost curve at a point says on which side its lowest point lies: where the slope is positive, move left; where it is negative, move right. With two parameters the curve becomes a bowl, read from above as contour lines."
---

Training a linear regression means finding the parameters with the lowest cost $J(\theta)$, the number that says how far a line's predictions are from the true values ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). Drawn against a parameter, the cost is a convex curve, a single U, and the best line is at its bottom. Finding the bottom needs the curve's slope, which can be measured at any point: its sign says on which side the lowest point lies. Gradient descent, the step by step method of training, is built on that.

The example is the five deliveries of [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/): the distance in kilometres, $x$, and the time taken in minutes, $y$.

## One line, one point on the cost curve

```figure
lines
Top: five deliveries and three lines through the point (3, 7). Bottom: the cost of each line, one point each. The costs lie on a U whose lowest point is the line of slope 2.
```

A line has two parameters, the intercept $\theta_0$ and the slope $\theta_1$ ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). To draw the cost against one of them, the other has to be tied down. Here every line passes through $(3, 7)$, the mean distance and the mean time, so the slope alone decides the line, and the prediction is $\hat{y} = 7 + \theta_1 (x - 3)$. With slope 0 the line is flat at 7 minutes. The table shows the squared gap at each delivery:

| km | min | line | square |
| --- | --- | --- | --- |
| 1 | 4 | 7 | 9 |
| 2 | 3 | 7 | 16 |
| 3 | 7 | 7 | 0 |
| 4 | 11 | 7 | 16 |
| 5 | 10 | 7 | 9 |

The squares add to 50, and with $n = 5$ rows the cost is $J = 50 / (2 \times 5) = 5$. Slope 2 leaves squares of 1, 4, 0, 4 and 1, so $J = 10 / 10 = 1$, and slope 4 costs 5 again. For any slope, the gap at a row is $(y - 7) - \theta_1 (x - 3)$. The $y - 7$ are $-3, -4, 0, 4, 3$ and the $x - 3$ are $-2, -1, 0, 1, 2$: the squares of the first add to 50, their products to 20, and the squares of the second to 10. So the sum of squares is $50 - 2 \times 20\,\theta_1 + 10\theta_1^2$, which gives

$$
J(\theta_1) = (\theta_1 - 2)^2 + 1
$$

The lowest cost is 1, at $\theta_1 = 2$. It is above zero because the five dots do not lie on one line.

Two slopes appear from here on: $\theta_1$, the slope of a line through the deliveries, is a position along the cost curve's horizontal axis, and the slope of the cost curve is how steeply $J$ rises or falls there.

## The slope of a curve at a point

```figure
tangent
The cost curve with its tangent at three points. The curve falls where the tangent's slope is negative, is flat at the lowest point, and rises where the slope is positive.
```

The slope of a straight line is its rise over its run: how far it goes up for each unit it goes across. A line that climbs 2 for every 1 across has slope 2, and a line that drops has a negative slope ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)).

A curve is steeper in some places than in others, so it has a slope at each point. The **tangent** at a point is the straight line that touches the curve there and runs in the direction the curve has at that point. The slope of the curve at the point is the slope of its tangent.

The **derivative** of a function gives this slope at every point: the rate at which the output changes for a unit change in the input. For $y$ against $x$ it is written $dy/dx$, and for the cost curve $dJ/d\theta_1$. The derivative of a square $u^2$ with respect to $u$ is $2u$. Here $u = \theta_1 - 2$ grows one for one with $\theta_1$, and a constant such as the $+1$ adds nothing to a slope, so

$$
\frac{dJ}{d\theta_1} = 2(\theta_1 - 2)
$$

At $\theta_1 = 3$ this is 2, the triangle in the figure. The same number comes from the curve itself. From 3 to 3.1 the cost goes from 2 to 2.21, a rise of 0.21 over a run of 0.1, or 2.1. From 3 to 3.01 the ratio is 2.01. As the run shrinks the ratio settles at 2, and that limit is what the derivative means.

## Slope as the tan of an angle

```figure
angle
The slope of a line is the tan of the angle it makes with the horizontal axis. Up to 90 degrees the slope is positive and grows; past 90 degrees it is negative.
```

The run and the rise are the two short sides of a right triangle, and the tan of the angle at its base is the rise divided by the run. So the slope of a tangent is the tan of the angle it makes with the horizontal axis, measured anticlockwise, when both axes are drawn to the same scale.

- **Below 90 degrees** the line leans to the right and the slope is positive. At 45 degrees the rise equals the run, so the slope is 1.
- **At 90 degrees** the line is vertical. The run is zero, so the slope has no value: tan grows without limit as the angle approaches 90.
- **Past 90 degrees** the line leans to the left and the slope is negative. Just past 90 degrees it is a very large negative number, and at 135 degrees it is $-1$.
- **At 0 and at 180 degrees** the line is flat and the slope is 0.

The line's own slope $\theta_1$ follows the same rule: it is the tan of the angle the fitted line makes with the $x$ axis.

## Maxima and minima

```figure
extrema
At a maximum and at a minimum the tangent is flat. The slope changes sign as the curve passes through either.
```

A **maximum** is a point higher than the points beside it, the top of a hill. A **minimum** is a point lower than the points beside it, the bottom of a valley. At both, the tangent is parallel to the horizontal axis, so the slope is $\tan 0^\circ = 0$.

So a slope of zero does not say which of the two a point is, or whether it is either. The slope on either side does. Passing through a minimum from left to right, the slope goes from negative, through zero, to positive: the curve falls into the valley and rises out of it. Passing through a maximum it goes from positive, through zero, to negative.

Training looks for the minimum of the cost curve. The data is fixed, so the cost depends only on the parameters, and the parameters at its minimum give the line closest to the data. A maximum is never a target; on a curve with several valleys, the maxima are the hills between them. The cost of linear regression has no maximum at all: a line can always be tilted further from the dots.

## The rule: which way to move

The line's slope is 3, where the cost curve has a slope of $+2$. Decide whether $\theta_1$ should go up or down before looking at the figure.

```figure
rule
On either side of the lowest point, the sign of the cost curve's slope says which way the lowest point lies.
```

| Slope of J | The curve | Move |
| --- | --- | --- |
| positive | rises to the right | left: lower $\theta_1$ |
| negative | falls to the right | right: raise $\theta_1$ |
| zero | is flat | stay |

Either way the parameter moves against the sign of the slope. The rule uses only what can be measured at the current point, so it works without knowing the shape of the rest of the curve. How far to move each time is the subject of the post Gradient descent.

In the demo, drag along the track, or tap "less" and "more", to move the line's slope $\theta_1$. The tangent, the slope of $J$ and an arrow towards the lowest point follow. Watch what the slope of $J$ does as the point nears the bottom.

```js canvas title="The slope says which way to move" size=340x356 hide-code
// The cost curve of the five deliveries, J = (t - 2)^2 + 1, where t is the
// slope of a line through the point (3, 7). The reader moves t. The demo
// draws the tangent at that point, prints its slope (the derivative,
// 2(t - 2)) and draws an arrow towards the lowest point.
var MIN = -1, MAX = 5, STEP = 0.1;
var t = 4;

function cost(t) { return (t - 2) * (t - 2) + 1; }
function slopeOfJ(t) { return 2 * (t - 2); }

// Layout, in canvas units. The plot on top, the slider and buttons below.
var LX = 30, LW = 294, PT = 76, PH = 160; // t from -1 to 5, J from 0 to 10
var TRACK = 280;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(t) { return LX + (t - MIN) / (MAX - MIN) * LW; }
function py(j) { return PT + PH - j / 10 * PH; }
function trackX(t) { return 30 + (t - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'less', act: function () { setT(t - STEP); }, x: 12,  w: 152 },
  { label: 'more', act: function () { setT(t + STEP); }, x: 176, w: 152 },
];

function setT(v) {
  v = Math.round(v * 10) / 10; // steps of 0.1
  t = Math.max(MIN, Math.min(MAX, v));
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
function tAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setT(tAt(pos));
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
  setT(tAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// A number with its sign, so that +2.0 and -2.0 line up.
function signed(v) { return (v > 0 ? '+' : v < 0 ? '-' : ' ') + Math.abs(v).toFixed(1); }

function draw() {
  var j = cost(t), m = slopeOfJ(t);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText("line's slope " + t.toFixed(1), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('J ' + j.toFixed(2), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('slope of J ' + signed(m), 16, 44);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  var say = m > 0 ? 'J rises to the right: move left'
          : m < 0 ? 'J falls to the right: move right'
          : 'flat: this is the lowest point';
  ctx.fillText(say, 16, 64);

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
  for (var v = 0; v <= 4; v++) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText("line's slope", LX + LW, PT + PH + 30);
  ctx.textAlign = 'left';
  ctx.fillText('cost J', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The cost curve.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = MIN; s <= MAX + 0.001; s += 0.05) {
    if (s === MIN) ctx.moveTo(px(s), py(cost(s)));
    else ctx.lineTo(px(s), py(cost(s)));
  }
  ctx.stroke();

  // The tangent at the current point: a straight line with the curve's slope.
  ctx.strokeStyle = NOW;
  ctx.beginPath();
  ctx.moveTo(px(t - 1.2), py(j - 1.2 * m));
  ctx.lineTo(px(t + 1.2), py(j + 1.2 * m));
  ctx.stroke();
  ctx.restore();

  // The current point.
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(px(t), py(j), 5, 0, Math.PI * 2);
  ctx.fill();

  // The arrow: from under the point, towards the lowest point.
  if (m !== 0) {
    var dir = m > 0 ? -1 : 1, ax = px(t), ay = PT + PH - 12;
    ctx.strokeStyle = NOW;
    ctx.fillStyle = NOW;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ax, ay); ctx.lineTo(ax + dir * 36, ay);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ax + dir * 44, ay);
    ctx.lineTo(ax + dir * 34, ay - 6);
    ctx.lineTo(ax + dir * 34, ay + 6);
    ctx.closePath();
    ctx.fill();
  }

  // The slider: a track for the line's slope, with a knob at the current value.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(t), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && t <= MIN) || (b.label === 'more' && t >= MAX);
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

The slope of $J$ is $+4$ at $\theta_1 = 4$ and shrinks to 0 at $\theta_1 = 2$. On this curve the size of the slope also says how far away the bottom is, and the sign flips as soon as the point passes it.

## Local and global minima, and why the start matters

```figure
valleys
The rule only walks downhill. On a convex curve every start ends at the same point; on a curve with several valleys the start decides which valley is reached.
```

The **global minimum** is the lowest point of the whole curve, and a **local minimum** is the bottom of a valley that is higher than the global one ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). A curve can have many minima, but only one lowest value. The rule moves downhill and stops where the slope is zero, so a search that follows it ends at the bottom of the valley it started in. Start 1 ends in a local minimum, and nothing measured there shows that a lower valley exists, because the slope is zero at the bottom of every valley.

Measured with the sizes of the errors in place of their squares, the cost of a straight line is convex too, so a curve with several valleys, like the lower one in the figure, comes from models other than a line.

So on such a curve the global minimum cannot be read off from one run. It is found by trial and error: start from several values, follow each down, and keep the lowest end point. Three starting values give three end points, and the best of the three may still be a local minimum. Knowing the problem well helps to choose starting values that are already close.

A search is needed because the parameters are not in the data. The data gives only $x$, the independent variable, and $y$, the dependent variable ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)), which in regression is a number and not a class label. The parameters have to be estimated from them. Textbooks call them parameters, regression coefficients or weights, and mean the same thing.

## Two parameters: the bowl and its contour lines

```figure
bowl
Top: the cost of every line, with the intercept and the slope on the floor and the cost as the height. Bottom: the same surface seen from above. Each ring joins the lines that have the same cost.
```

With the intercept $\theta_0$ free as well, each line is a point on a floor with $\theta_0$ along one side and $\theta_1$ along the other. The third axis is the cost, the error of the line, drawn as a height above that point, so the lowest point of the surface is the line with the least error. The heights form the **cost surface**, and for linear regression it is a bowl. Its lowest point is at $\theta_0 = 1$, $\theta_1 = 2$, the line $\hat{y} = 1 + 2x$, where $J = 1$.

A **contour line** joins the points of the surface that have the same height. Slicing the bowl level at one height gives an ellipse, and seen from above the slices are rings, one inside the other. A walking map shows hills the same way, with a line for each height. The larger the ring, the higher the cost, and the lowest point is inside the smallest ring.

Start A is the line $\hat{y} = 4 + x$, on the ring of cost 2, and start B is $\hat{y} = 5x - 8$, on the ring of cost 10. B begins with five times the cost of A and has much further to go, so a good start is one on a small ring. Gradient descent walks inward from the start, across the rings, to the centre.

Cutting the bowl straight down gives a U like the curve in the first figure. The dashed line holds the lines that pass through $(3, 7)$, and the cost along it is $(\theta_1 - 2)^2 + 1$.

Two parameters are the most that can be drawn. A real data set has $d$ features and so $d + 1$ parameters, and its cost is a bowl in more dimensions than a picture can show. The rule is the same for each parameter.

## Why a convex cost is good news

A function is convex when the straight segment between any two points of its graph lies on or above the graph ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). The cost of linear regression with squared errors is convex however many features there are. Each row adds one squared gap, each squared gap is convex in the parameters, and a sum of convex functions is convex. So the surface has no local minima: every start reaches the lowest cost, and the start decides only how long that takes.

The cost surfaces of other models have many hills and valleys. A search on such a surface is like standing on a hill, walking down to the nearest valley, and from there looking again for lower ground close by.

## What this is for on real data

```figure
rows
Ten students whose CGPA is known, and an eleventh whose CGPA has to be predicted.
```

A data set has $n$ rows, each with $d$ features and one value to predict. Ten students have three features and a CGPA on record: hours studied, hours in the library and assignments solved. An eleventh has the features and no CGPA yet. With four numbers to a row the points cannot be drawn on a page, but the pattern in the ten known rows can still be fitted, as a line is fitted to a scatter of points.

The fit is a weighted sum of the features:

$$
\hat{y} = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_3
$$

Here $x_1$, $x_2$ and $x_3$ are the three features of a student and the four $\theta$ values are the weights. Once the weights are known, predicting the eleventh CGPA is one calculation. The weights are the ones at the lowest point of $J$, and two methods find that point. The closed form solution sets the slope of $J$ to zero and solves for the weights with matrix multiplications. Gradient descent starts from chosen weights and applies the rule above repeatedly until the cost stops falling.

## What to remember

- The slope of a curve at a point is the slope of its tangent there, and the derivative gives it. It is the tan of the angle the tangent makes with the horizontal axis.
- At a maximum and at a minimum the slope is zero. Through a minimum it goes from negative to positive.
- Where the slope of $J$ is positive, decrease the parameter. Where it is negative, increase it.
- A local minimum is the bottom of a valley; the global minimum is the lowest of all. The start decides which valley a search ends in and how long it takes.
- With two parameters the cost is a surface, drawn from above as contour lines. Larger rings mean higher cost.
- The cost of linear regression is convex, so it has no local minima, and any start reaches its lowest cost.

## Test yourself

1. For the deliveries, $J(\theta_1) = (\theta_1 - 2)^2 + 1$. Find the slope of $J$ at $\theta_1 = 0.5$, and say which way $\theta_1$ should move.
2. Another data set has $J(\theta_1) = 3(\theta_1 - 4)^2 + 2$, whose slope is $6(\theta_1 - 4)$. Where is its minimum, what is the cost there, and which way should a search move from $\theta_1 = 6$?
3. A tangent makes an angle of 135 degrees with the horizontal axis. What is its slope, and is the curve rising or falling there?
4. At a point the slope of a curve is zero. Just to its left the slope is positive, and just to its right it is negative. Is the point a maximum or a minimum?
5. The flat line at the mean of the five delivery times has a sum of squared errors of 50. What is its cost $J$, what are its $\theta_0$ and $\theta_1$, and which ring of the contour map is it on?
6. A search on a model that is not linear regression is run twice from different starts and ends at costs of 4.1 and 2.7. What does that say about each end point?
7. Draw from memory a contour map with three rings. Mark the lowest point, a start with a low cost and a start with a high cost.

> **Answers.**
>
> 1. $2(0.5 - 2) = -3$. The slope is negative, so $\theta_1$ should increase.
> 2. The slope is zero at $\theta_1 = 4$, where the cost is 2. At $\theta_1 = 6$ the slope is $+12$, so the search should move left, to a smaller $\theta_1$.
> 3. $\tan 135^\circ = -1$. The curve is falling.
> 4. A maximum: the curve rises up to it and falls after it.
> 5. $J = 50 / (2 \times 5) = 5$. The line is $\theta_0 = 7$, $\theta_1 = 0$, and it lies on the ring of cost 5, the middle ring.
> 6. The end point with cost 4.1 is a local minimum, because a lower point exists. The one with cost 2.7 may be the global minimum or another local one; two runs cannot tell.
> 7. Three rings, one inside the other, with the lowest point inside the smallest. The start with the low cost is on or inside the smallest ring, and the start with the high cost is on the largest.

## Figures

```html figure=lines
<svg viewBox="0 0 300 330" role="img" aria-label="Top: five deliveries as dots, 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10, with three lines through the point 3 km, 7 minutes: slope 0, slope 2 and slope 4. Bottom: the cost J of each line against its slope. Slope 0 costs 5, slope 2 costs 1 and slope 4 costs 5; the points lie on a U-shaped curve with its lowest point at slope 2.">
  <style>.lines-dot { fill: var(--fg); } .lines-best { fill: var(--accent); } .lines-ring { fill: none; stroke: var(--muted); } .lines-curve { stroke-dasharray: 4 3; }</style>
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
  <path class="fig-line" d="M40.8 83.5 L231.6 83.5"/>
  <text class="fig-note" x="236.6" y="87.5">slope 0</text>
  <path class="fig-line" d="M84 140.5 L195.6 22.7"/>
  <text class="fig-note" x="185.6" y="28.7" text-anchor="end">slope 4</text>
  <path class="fig-line fig-focus" d="M40.8 134.8 L231.6 34.1"/>
  <text class="fig-text" x="236.6" y="38.1">slope 2</text>
  <circle class="lines-ring" cx="138" cy="83.5" r="7.5"/>
  <text class="fig-note" x="148" y="103.5">(3, 7)</text>
  <circle class="lines-dot" cx="66" cy="112" r="3.5"/>
  <circle class="lines-dot" cx="102" cy="121.5" r="3.5"/>
  <circle class="lines-dot" cx="138" cy="83.5" r="3.5"/>
  <circle class="lines-dot" cx="174" cy="45.5" r="3.5"/>
  <circle class="lines-dot" cx="210" cy="55" r="3.5"/>
  <path class="fig-line" d="M30.0 306 H279.6 M30.0 306 V190"/>
  <path class="fig-line" d="M26.0 288 H30.0"/>
  <text class="fig-note" x="23" y="292" text-anchor="end">1</text>
  <path class="fig-line" d="M26.0 216 H30.0"/>
  <text class="fig-note" x="23" y="220" text-anchor="end">5</text>
  <path class="fig-line" d="M54.0 306 V310"/>
  <text class="fig-note" x="54" y="322" text-anchor="middle">0</text>
  <path class="fig-line" d="M102.0 306 V310"/>
  <text class="fig-note" x="102" y="322" text-anchor="middle">1</text>
  <path class="fig-line" d="M150.0 306 V310"/>
  <text class="fig-note" x="150" y="322" text-anchor="middle">2</text>
  <path class="fig-line" d="M198.0 306 V310"/>
  <text class="fig-note" x="198" y="322" text-anchor="middle">3</text>
  <path class="fig-line" d="M246.0 306 V310"/>
  <text class="fig-note" x="246" y="322" text-anchor="middle">4</text>
  <text class="fig-note" x="36" y="196">cost J</text>
  <text class="fig-note" x="279.6" y="299" text-anchor="end">line's slope</text>
  <path class="fig-line lines-curve" d="M44.4 200.9 L49.2 208.6 L54 216 L58.8 223 L63.6 229.7 L68.4 236 L73.2 241.9 L78 247.5 L82.8 252.7 L87.6 257.6 L92.4 262.1 L97.2 266.2 L102 270 L106.8 273.4 L111.6 276.5 L116.4 279.2 L121.2 281.5 L126 283.5 L130.8 285.1 L135.6 286.4 L140.4 287.3 L145.2 287.8 L150 288 L154.8 287.8 L159.6 287.3 L164.4 286.4 L169.2 285.1 L174 283.5 L178.8 281.5 L183.6 279.2 L188.4 276.5 L193.2 273.4 L198 270 L202.8 266.2 L207.6 262.1 L212.4 257.6 L217.2 252.7 L222 247.5 L226.8 241.9 L231.6 236 L236.4 229.7 L241.2 223 L246 216 L250.8 208.6 L255.6 200.9"/>
  <circle class="lines-dot" cx="54.0" cy="216" r="3.5"/>
  <text class="fig-note" x="62" y="220">J = 5</text>
  <circle class="lines-dot" cx="246.0" cy="216" r="3.5"/>
  <text class="fig-note" x="238" y="220" text-anchor="end">J = 5</text>
  <circle class="lines-best" cx="150.0" cy="288" r="4.5"/>
  <text class="fig-text" x="150" y="278" text-anchor="middle">J = 1</text>
</svg>
```

```html figure=tangent
<svg viewBox="0 0 300 208" role="img" aria-label="The U-shaped cost curve with a tangent line drawn at three points. At slope 1 the curve is falling and its tangent has slope −2. At slope 2, the lowest point, the tangent is flat, slope 0. At slope 3 the curve is rising and its tangent has slope plus 2: a triangle on it shows a run of 1 and a rise of 2.">
  <style>.tangent-dot { fill: var(--fg); } .tangent-flat { fill: var(--accent); }</style>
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
  <path class="fig-line" d="M59.2 26 L63.6 36.8 L68 47 L72.4 56.8 L76.8 66 L81.2 74.8 L85.6 83 L90 90.8 L94.4 98 L98.8 104.7 L103.2 111 L107.6 116.8 L112 122 L116.4 126.8 L120.8 131 L125.2 134.8 L129.6 138 L134 140.8 L138.4 143 L142.8 144.8 L147.2 146 L151.6 146.8 L156 147 L160.4 146.8 L164.8 146 L169.2 144.8 L173.6 143 L178 140.8 L182.4 138 L186.8 134.8 L191.2 131 L195.6 126.8 L200 122 L204.4 116.8 L208.8 111 L213.2 104.8 L217.6 98 L222 90.8 L226.4 83 L230.8 74.7 L235.2 66 L239.6 56.7 L244 47 L248.4 36.8 L252.8 26"/>
  <path class="fig-line fig-focus" d="M85.6 92 L138.4 152"/>
  <path class="fig-line fig-focus" d="M123 147 L189 147"/>
  <path class="fig-line fig-focus" d="M175.8 149.5 L249.3 66"/>
  <path class="fig-line" d="M200 119 V125 M200 122 H244 M244 119 V125"/>
  <path class="fig-line" d="M241 122 H247 M244 122 V72 M241 72 H247"/>
  <text class="fig-note" x="222" y="137" text-anchor="middle">run 1</text>
  <text class="fig-note" x="251" y="101">rise 2</text>
  <circle class="tangent-dot" cx="112" cy="122" r="3.5"/>
  <circle class="tangent-flat" cx="156" cy="147" r="4"/>
  <circle class="tangent-dot" cx="200" cy="122" r="3.5"/>
  <text class="fig-text" x="102" y="144.8" text-anchor="end">falling: −2</text>
  <text class="fig-text" x="156" y="164" text-anchor="middle">flat: 0</text>
  <text class="fig-text" x="211" y="82.2" text-anchor="end">rising: +2</text>
</svg>
```

```html figure=angle
<svg viewBox="0 0 300 138" role="img" aria-label="Nine lines drawn from one point at angles from 0 to 180 degrees to the horizontal, each labelled with its slope, the tan of the angle. 0 degrees: 0. 30 degrees: 0.58. 45 degrees: 1. 60 degrees: 1.73. 90 degrees: no value. 120 degrees: −1.73. 135 degrees: −1. 150 degrees: −0.58. 180 degrees: 0. Lines leaning right have a positive slope and lines leaning left a negative one.">
  <style>.angle-up { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M150 110 L220 110"/>
  <text class="fig-note" x="227" y="114">0°: 0</text>
  <path class="fig-line" d="M150 110 L210.6 75"/>
  <text class="fig-note" x="216.7" y="80.5">30°: 0.58</text>
  <path class="fig-line fig-focus" d="M150 110 L199.5 60.5"/>
  <text class="fig-text" x="204.4" y="62.6">45°: 1</text>
  <path class="fig-line" d="M150 110 L185 49.4"/>
  <text class="fig-note" x="188.5" y="41.3">60°: 1.73</text>
  <path class="fig-line angle-up" d="M150 110 L150 40"/>
  <text class="fig-note" x="150" y="28" text-anchor="middle">90°: no value</text>
  <path class="fig-line" d="M150 110 L115 49.4"/>
  <text class="fig-note" x="111.5" y="41.3" text-anchor="end">120°: −1.73</text>
  <path class="fig-line" d="M150 110 L100.5 60.5"/>
  <text class="fig-note" x="95.6" y="62.6" text-anchor="end">135°: −1</text>
  <path class="fig-line" d="M150 110 L89.4 75"/>
  <text class="fig-note" x="83.3" y="80.5" text-anchor="end">150°: −0.58</text>
  <path class="fig-line" d="M150 110 L80 110"/>
  <text class="fig-note" x="73" y="114" text-anchor="end">180°: 0</text>
  <text class="fig-note" x="292" y="132" text-anchor="end">leaning right: positive</text>
  <text class="fig-note" x="8" y="132">left: negative</text>
</svg>
```

```html figure=extrema
<svg viewBox="0 0 300 152" role="img" aria-label="A curve with two hilltops and a valley between them. At each hilltop, a maximum, and at the valley bottom, the minimum, the tangent is flat. The curve falls into the valley with a negative slope and rises out of it with a positive slope.">
  <style>.extrema-dot { fill: var(--fg); } .extrema-min { fill: var(--accent); }</style>
  <path class="fig-line" d="M20 55.9 L23.2 52.7 L26.5 49.8 L29.8 47.3 L33 45.1 L36.2 43.2 L39.5 41.8 L42.8 40.8 L46 40.2 L49.2 40 L52.5 40.3 L55.7 40.9 L59 42 L62.2 43.5 L65.5 45.4 L68.8 47.7 L72 50.3 L75.2 53.3 L78.5 56.5 L81.8 60 L85 63.7 L88.2 67.6 L91.5 71.7 L94.8 75.9 L98 80.1 L101.2 84.3 L104.5 88.5 L107.8 92.7 L111 96.7 L114.2 100.6 L117.5 104.3 L120.8 107.8 L124 111 L127.2 113.9 L130.5 116.5 L133.8 118.8 L137 120.6 L140.2 122.1 L143.5 123.1 L146.8 123.8 L150 124 L153.3 123.8 L156.5 123.1 L159.8 122.1 L163 120.6 L166.2 118.8 L169.5 116.5 L172.8 113.9 L176 111 L179.2 107.8 L182.5 104.3 L185.8 100.6 L189 96.7 L192.2 92.7 L195.5 88.5 L198.8 84.3 L202 80.1 L205.2 75.9 L208.5 71.7 L211.7 67.6 L215 63.7 L218.2 60 L221.5 56.5 L224.8 53.3 L228 50.3 L231.2 47.7 L234.5 45.4 L237.8 43.5 L241 42 L244.2 40.9 L247.5 40.3 L250.8 40 L254 40.2 L257.2 40.8 L260.5 41.8 L263.8 43.2 L267 45.1 L270.2 47.3 L273.5 49.8 L276.8 52.7 L280 55.9"/>
  <path class="fig-line" d="M26.9 40 H70.9"/>
  <circle class="extrema-dot" cx="48.9" cy="40" r="3.5"/>
  <text class="fig-note" x="48.9" y="30" text-anchor="middle">maximum</text>
  <path class="fig-line" d="M229.1 40 H273.1"/>
  <circle class="extrema-dot" cx="251.1" cy="40" r="3.5"/>
  <text class="fig-note" x="251.1" y="30" text-anchor="middle">maximum</text>
  <path class="fig-line fig-focus" d="M128 124 H172"/>
  <circle class="extrema-min" cx="150" cy="124" r="4"/>
  <text class="fig-text" x="150" y="142" text-anchor="middle">minimum</text>
  <text class="fig-note" x="110" y="112" text-anchor="end">slope negative</text>
  <text class="fig-note" x="190" y="112">slope positive</text>
</svg>
```

```html figure=rule
<svg viewBox="0 0 300 208" role="img" aria-label="The U-shaped cost curve with two points on it. At slope 1 the cost curve has slope −2, and an arrow points right, towards the lowest point at slope 2. At slope 3 the cost curve has slope plus 2, and an arrow points left, towards the same lowest point.">
  <defs><marker id="rule-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rule-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.rule-dot { fill: var(--fg); } .rule-low { fill: none; stroke: var(--muted); } .rule-head { fill: var(--accent); }</style>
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
  <path class="fig-line" d="M59.2 26 L63.6 36.8 L68 47 L72.4 56.8 L76.8 66 L81.2 74.8 L85.6 83 L90 90.8 L94.4 98 L98.8 104.7 L103.2 111 L107.6 116.8 L112 122 L116.4 126.8 L120.8 131 L125.2 134.8 L129.6 138 L134 140.8 L138.4 143 L142.8 144.8 L147.2 146 L151.6 146.8 L156 147 L160.4 146.8 L164.8 146 L169.2 144.8 L173.6 143 L178 140.8 L182.4 138 L186.8 134.8 L191.2 131 L195.6 126.8 L200 122 L204.4 116.8 L208.8 111 L213.2 104.8 L217.6 98 L222 90.8 L226.4 83 L230.8 74.7 L235.2 66 L239.6 56.7 L244 47 L248.4 36.8 L252.8 26"/>
  <path class="fig-line" d="M90 97 L134 147"/>
  <path class="fig-line" d="M178 147 L222 97"/>
  <path class="fig-line fig-focus" d="M120 122 H150" marker-end="url(#rule-arrow)"/>
  <path class="fig-line fig-focus" d="M192 122 H162" marker-end="url(#rule-arrow)"/>
  <circle class="rule-dot" cx="112" cy="122" r="3.5"/>
  <circle class="rule-dot" cx="200" cy="122" r="3.5"/>
  <circle class="rule-low" cx="156" cy="147" r="4"/>
  <text class="fig-note" x="156" y="164" text-anchor="middle">lowest</text>
  <text class="fig-note" x="100" y="142" text-anchor="end">slope −2</text>
  <text class="fig-text" x="100" y="157" text-anchor="end">move right</text>
  <text class="fig-note" x="212" y="142">slope +2</text>
  <text class="fig-text" x="212" y="157">move left</text>
</svg>
```

```html figure=valleys
<svg viewBox="0 0 300 334" role="img" aria-label="Two cost curves, each with the cost J up the side and a parameter along the bottom. Top: a convex curve with one valley; two starts, one on each side, both walk down to the same lowest point. Bottom: a curve with three valleys; start 1 walks down into a shallow valley, a local minimum, and start 2 walks down into the deepest valley, the global minimum.">
  <style>.valleys-start { fill: var(--bg); stroke: var(--muted); } .valleys-end { fill: var(--accent); } .valleys-local { fill: var(--fg); }</style>
  <path class="fig-line" d="M8 34 V130 H292"/>
  <text class="fig-note" x="14" y="40">cost J</text>
  <text class="fig-note" x="292" y="143" text-anchor="end">a parameter</text>
  <path class="fig-line" d="M8 180 V314 H292"/>
  <text class="fig-note" x="14" y="186">cost J</text>
  <text class="fig-note" x="292" y="327" text-anchor="end">a parameter</text>
  <text class="fig-note" x="8" y="14">convex: one valley</text>
  <path class="fig-line" d="M16 51.3 L19 54.4 L22 57.5 L24.9 60.4 L27.9 63.3 L30.9 66.1 L33.9 68.9 L36.8 71.6 L39.8 74.2 L42.8 76.8 L45.8 79.2 L48.8 81.6 L51.7 84 L54.7 86.3 L57.7 88.5 L60.7 90.6 L63.6 92.6 L66.6 94.6 L69.6 96.6 L72.6 98.4 L75.6 100.2 L78.5 101.9 L81.5 103.5 L84.5 105.1 L87.5 106.6 L90.4 108 L93.4 109.4 L96.4 110.7 L99.4 111.9 L102.4 113.1 L105.3 114.1 L108.3 115.2 L111.3 116.1 L114.3 117 L117.2 117.8 L120.2 118.5 L123.2 119.2 L126.2 119.8 L129.2 120.3 L132.1 120.7 L135.1 121.1 L138.1 121.4 L141.1 121.7 L144 121.9 L147 122 L150 122 L153 122 L156 121.9 L158.9 121.7 L161.9 121.4 L164.9 121.1 L167.9 120.7 L170.8 120.3 L173.8 119.8 L176.8 119.2 L179.8 118.5 L182.8 117.8 L185.7 117 L188.7 116.1 L191.7 115.2 L194.7 114.1 L197.6 113.1 L200.6 111.9 L203.6 110.7 L206.6 109.4 L209.6 108 L212.5 106.6 L215.5 105.1 L218.5 103.5 L221.5 101.9 L224.4 100.2 L227.4 98.4 L230.4 96.6 L233.4 94.6 L236.4 92.6 L239.3 90.6 L242.3 88.5 L245.3 86.3 L248.3 84 L251.2 81.6 L254.2 79.2 L257.2 76.8 L260.2 74.2 L263.2 71.6 L266.1 68.9 L269.1 66.1 L272.1 63.3 L275.1 60.4 L278 57.5 L281 54.4 L284 51.3"/>
  <path class="fig-line" d="M62.6 91 L68.6 97 M62.6 97 L68.6 91"/>
  <path class="fig-line" d="M83.7 103.2 L89.7 109.2 M83.7 109.2 L89.7 103.2"/>
  <path class="fig-line" d="M104.8 112 L110.8 118 M104.8 118 L110.8 112"/>
  <path class="fig-line" d="M125.9 117.2 L131.9 123.2 M125.9 123.2 L131.9 117.2"/>
  <circle class="valleys-start" cx="44.5" cy="78.2" r="4"/>
  <text class="fig-note" x="53.5" y="82.2">start</text>
  <path class="fig-line" d="M231.4 91 L237.4 97 M231.4 97 L237.4 91"/>
  <path class="fig-line" d="M210.3 103.2 L216.3 109.2 M210.3 109.2 L216.3 103.2"/>
  <path class="fig-line" d="M189.2 112 L195.2 118 M189.2 118 L195.2 112"/>
  <path class="fig-line" d="M168.1 117.2 L174.1 123.2 M168.1 123.2 L174.1 117.2"/>
  <circle class="valleys-start" cx="255.5" cy="78.2" r="4"/>
  <text class="fig-note" x="246.5" y="82.2" text-anchor="end">start</text>
  <circle class="valleys-end" cx="150" cy="122" r="4.5"/>
  <text class="fig-text" x="150" y="140" text-anchor="middle">both end here</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">not convex: three valleys</text>
  <path class="fig-line" d="M16 195.4 L19 195.3 L22 196 L24.9 197.5 L27.9 200 L30.9 203.3 L33.9 207.5 L36.8 212.5 L39.8 218.2 L42.8 224.4 L45.8 231 L48.8 237.7 L51.7 244.4 L54.7 250.8 L57.7 256.8 L60.7 262.3 L63.6 267 L66.6 270.8 L69.6 273.6 L72.6 275.5 L75.6 276.4 L78.5 276.3 L81.5 275.3 L84.5 273.5 L87.5 271.1 L90.4 268.3 L93.4 265.2 L96.4 262 L99.4 258.9 L102.4 256.2 L105.3 254 L108.3 252.4 L111.3 251.6 L114.3 251.6 L117.2 252.5 L120.2 254.4 L123.2 257.1 L126.2 260.6 L129.2 264.8 L132.1 269.5 L135.1 274.6 L138.1 279.8 L141.1 285.1 L144 290.1 L147 294.7 L150 298.8 L153 302.1 L156 304.5 L158.9 306 L161.9 306.5 L164.9 306 L167.9 304.5 L170.8 302.2 L173.8 299 L176.8 295.3 L179.8 291 L182.8 286.5 L185.7 281.8 L188.7 277.3 L191.7 273.1 L194.7 269.4 L197.6 266.3 L200.6 264 L203.6 262.5 L206.6 261.9 L209.6 262.2 L212.5 263.4 L215.5 265.4 L218.5 268.1 L221.5 271.4 L224.4 275 L227.4 278.8 L230.4 282.6 L233.4 286.2 L236.4 289.5 L239.3 292.1 L242.3 294 L245.3 295.1 L248.3 295.2 L251.2 294.4 L254.2 292.5 L257.2 289.6 L260.2 285.9 L263.2 281.4 L266.1 276.2 L269.1 270.5 L272.1 264.6 L275.1 258.5 L278 252.5 L281 246.8 L284 241.6"/>
  <path class="fig-line" d="M43.4 229.3 L49.4 235.3 M43.4 235.3 L49.4 229.3"/>
  <path class="fig-line" d="M51 246.3 L57 252.3 M51 252.3 L57 246.3"/>
  <path class="fig-line" d="M58.6 260.8 L64.6 266.8 M58.6 266.8 L64.6 260.8"/>
  <path class="fig-line" d="M66.1 270.3 L72.1 276.3 M66.1 276.3 L72.1 270.3"/>
  <circle class="valleys-start" cx="38.8" cy="216.2" r="4"/>
  <text class="fig-note" x="47.8" y="212.2">start 1</text>
  <path class="fig-line" d="M133.4 273.9 L139.4 279.9 M133.4 279.9 L139.4 273.9"/>
  <path class="fig-line" d="M139.8 285.1 L145.8 291.1 M139.8 291.1 L145.8 285.1"/>
  <path class="fig-line" d="M146.2 294.7 L152.2 300.7 M146.2 300.7 L152.2 294.7"/>
  <path class="fig-line" d="M152.5 301.2 L158.5 307.2 M152.5 307.2 L158.5 301.2"/>
  <circle class="valleys-start" cx="130" cy="266.1" r="4"/>
  <text class="fig-note" x="139" y="262.1">start 2</text>
  <circle class="valleys-local" cx="76.7" cy="276.4" r="4"/>
  <text class="fig-note" x="76.7" y="294.4" text-anchor="middle">local minimum</text>
  <circle class="valleys-end" cx="161.9" cy="306.5" r="4.5"/>
  <text class="fig-text" x="161.9" y="324.5" text-anchor="middle">global minimum</text>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 398" role="img" aria-label="Top: the cost of the five deliveries drawn as a bowl over the intercept and the slope of the line, with the cost as the height. Rings run round the bowl at costs 2, 5 and 10, and the lowest point, cost 1, is at the bottom. Bottom: the same bowl seen from above, as a contour map with the intercept across and the slope up. The rings are long, tilted ellipses around the lowest point at intercept 1, slope 2. Start A, at intercept 4 and slope 1, lies on the ring of cost 2. Start B, at intercept minus 8 and slope 5, lies on the ring of cost 10. A dashed line through B, the lowest point and A marks the lines that pass through the point 3 km, 7 minutes.">
  <style>.bowl-low { fill: var(--accent); } .bowl-start { fill: var(--bg); stroke: var(--fg); } .bowl-cut { stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="14">the bowl: height is the cost J</text>
  <path class="fig-line" d="M194.8 152.9 L194 152.3 L192.8 151.6 L191.2 150.9 L189.2 150.1 L186.9 149.4 L184.2 148.6 L181.2 147.8 L177.9 147.1 L174.4 146.4 L170.7 145.7 L166.8 145 L162.8 144.4 L158.7 143.9 L154.6 143.3 L150.5 142.9 L146.5 142.5 L142.6 142.2 L138.8 142 L135.2 141.8 L131.9 141.8 L128.8 141.8 L126 141.8 L123.5 142 L121.4 142.2 L119.7 142.6 L118.3 142.9 L117.4 143.4 L116.9 143.9 L116.8 144.5 L117.2 145.1 L118 145.7 L119.2 146.4 L120.8 147.1 L122.8 147.9 L125.1 148.6 L127.8 149.4 L130.8 150.2 L134.1 150.9 L137.6 151.6 L141.3 152.3 L145.2 153 L149.2 153.6 L153.3 154.1 L157.4 154.7 L161.5 155.1 L165.5 155.5 L169.4 155.8 L173.2 156 L176.8 156.2 L180.1 156.2 L183.2 156.2 L186 156.2 L188.5 156 L190.6 155.8 L192.3 155.4 L193.7 155.1 L194.6 154.6 L195.1 154.1 L195.2 153.5 L194.8 152.9 Z"/>
  <path class="fig-line" d="M233.6 123.9 L232.1 122.5 L229.7 121.1 L226.5 119.7 L222.5 118.2 L217.8 116.7 L212.4 115.2 L206.4 113.7 L199.8 112.2 L192.8 110.8 L185.4 109.4 L177.6 108.1 L169.6 106.8 L161.5 105.7 L153.3 104.7 L145.1 103.8 L137 103.1 L129.2 102.4 L121.6 102 L114.5 101.7 L107.7 101.5 L101.6 101.5 L96 101.7 L91 102 L86.8 102.5 L83.3 103.1 L80.7 103.9 L78.8 104.8 L77.8 105.8 L77.7 106.9 L78.4 108.1 L79.9 109.5 L82.3 110.9 L85.5 112.3 L89.5 113.8 L94.2 115.3 L99.6 116.8 L105.6 118.3 L112.2 119.8 L119.2 121.2 L126.6 122.6 L134.4 123.9 L142.4 125.2 L150.5 126.3 L158.7 127.3 L166.9 128.2 L175 128.9 L182.8 129.6 L190.4 130 L197.5 130.3 L204.3 130.5 L210.4 130.5 L216 130.3 L221 130 L225.2 129.5 L228.7 128.9 L231.3 128.1 L233.2 127.2 L234.2 126.2 L234.3 125.1 L233.6 123.9 Z"/>
  <path class="fig-line" d="M272.4 72.8 L270.1 70.8 L266.5 68.7 L261.7 66.6 L255.7 64.3 L248.7 62.1 L240.6 59.8 L231.6 57.5 L221.7 55.3 L211.2 53.1 L200 51.1 L188.4 49.1 L176.4 47.2 L164.2 45.6 L151.9 44 L139.6 42.7 L127.6 41.6 L115.8 40.7 L104.5 40 L93.7 39.5 L83.6 39.3 L74.3 39.3 L65.9 39.5 L58.5 40 L52.2 40.7 L47 41.7 L43 42.8 L40.2 44.1 L38.7 45.7 L38.5 47.4 L39.6 49.2 L41.9 51.2 L45.5 53.3 L50.3 55.4 L56.3 57.7 L63.3 59.9 L71.4 62.2 L80.4 64.5 L90.3 66.7 L100.8 68.9 L112 70.9 L123.6 72.9 L135.6 74.8 L147.8 76.4 L160.1 78 L172.4 79.3 L184.4 80.4 L196.2 81.3 L207.5 82 L218.3 82.5 L228.4 82.7 L237.7 82.7 L246.1 82.5 L253.5 82 L259.8 81.3 L265 80.3 L269 79.2 L271.8 77.9 L273.3 76.3 L273.5 74.6 L272.4 72.8 Z"/>
  <path class="fig-line" d="M156 160 L153.4 159.6 L150.8 159.2 L148.2 158.6 L145.5 158 L142.9 157.2 L140.3 156.3 L137.7 155.4 L135.1 154.3 L132.5 153.2 L129.9 152 L127.3 150.6 L124.6 149.2 L122 147.6 L119.4 146 L116.8 144.3 L114.2 142.4 L111.6 140.5 L109 138.5 L106.4 136.4 L103.7 134.1 L101.1 131.8 L98.5 129.4 L95.9 126.9 L93.3 124.3 L90.7 121.5 L88.1 118.7 L85.5 115.8 L82.8 112.8 L80.2 109.7 L77.6 106.5 L75 103.2 L72.4 99.8 L69.8 96.3 L67.2 92.7 L64.6 89.1 L61.9 85.3 L59.3 81.4 L56.7 77.4 L54.1 73.3 L51.5 69.1 L48.9 64.9 L46.3 60.5 L43.7 56 L41 51.5 L38.4 46.8"/>
  <path class="fig-line" d="M156 160 L158.6 160.3 L161.2 160.4 L163.8 160.5 L166.5 160.5 L169.1 160.4 L171.7 160.1 L174.3 159.8 L176.9 159.4 L179.5 158.9 L182.1 158.3 L184.7 157.6 L187.4 156.7 L190 155.8 L192.6 154.8 L195.2 153.7 L197.8 152.5 L200.4 151.2 L203 149.8 L205.6 148.4 L208.3 146.8 L210.9 145.1 L213.5 143.3 L216.1 141.4 L218.7 139.4 L221.3 137.3 L223.9 135.2 L226.5 132.9 L229.2 130.5 L231.8 128 L234.4 125.5 L237 122.8 L239.6 120 L242.2 117.2 L244.8 114.2 L247.4 111.2 L250.1 108 L252.7 104.8 L255.3 101.4 L257.9 98 L260.5 94.4 L263.1 90.8 L265.7 87 L268.3 83.2 L271 79.2 L273.6 75.2"/>
  <path class="fig-line fig-focus bowl-cut" d="M42.6 42.9 L46.4 50 L50.2 56.9 L54 63.6 L57.7 70 L61.5 76.2 L65.3 82.2 L69.1 88 L72.9 93.5 L76.6 98.8 L80.4 104 L84.2 108.9 L88 113.5 L91.8 118 L95.5 122.2 L99.3 126.2 L103.1 130 L106.9 133.6 L110.6 136.9 L114.4 140.1 L118.2 143 L122 145.7 L125.8 148.1 L129.5 150.4 L133.3 152.4 L137.1 154.2 L140.9 155.8 L144.7 157.2 L148.4 158.4 L152.2 159.3 L156 160 L159.8 160.5 L163.6 160.8 L167.3 160.8 L171.1 160.6 L174.9 160.3 L178.7 159.7 L182.5 158.8 L186.2 157.8 L190 156.5 L193.8 155 L197.6 153.3 L201.4 151.4 L205.1 149.2 L208.9 146.9 L212.7 144.3 L216.5 141.5 L220.2 138.4 L224 135.2 L227.8 131.7 L231.6 128 L235.4 124.1 L239.1 120 L242.9 115.7 L246.7 111.1 L250.5 106.3 L254.3 101.3 L258 96.1 L261.8 90.6 L265.6 85 L269.4 79.1"/>
  <circle class="bowl-start" cx="42.6" cy="42.9" r="3.5"/>
  <text class="fig-note" x="34.6" y="46.9" text-anchor="end">B</text>
  <circle class="bowl-start" cx="193.8" cy="155" r="3.5"/>
  <text class="fig-note" x="201.8" y="167">A</text>
  <circle class="bowl-low" cx="156" cy="160" r="4"/>
  <text class="fig-text" x="156" y="177" text-anchor="middle">lowest</text>
  <path class="fig-line" d="M22 160 V53"/>
  <path class="fig-line" d="M18 160 H22"/>
  <text class="fig-note" x="15" y="164" text-anchor="end">1</text>
  <path class="fig-line" d="M18 116 H22"/>
  <text class="fig-note" x="15" y="120" text-anchor="end">5</text>
  <path class="fig-line" d="M18 61 H22"/>
  <text class="fig-note" x="15" y="65" text-anchor="end">10</text>
  <text class="fig-note" x="8" y="204">from above: one ring per cost</text>
  <path class="fig-line" d="M56.0 358.0 H284 M56.0 358.0 V216.0"/>
  <path class="fig-line" d="M73.5 358.0 V362.0"/>
  <text class="fig-note" x="73.5" y="374" text-anchor="middle">−10</text>
  <path class="fig-line" d="M161.2 358.0 V362.0"/>
  <text class="fig-note" x="161.2" y="374" text-anchor="middle">0</text>
  <path class="fig-line" d="M248.9 358.0 V362.0"/>
  <text class="fig-note" x="248.9" y="374" text-anchor="middle">10</text>
  <path class="fig-line" d="M52.0 328.0 H56.0"/>
  <text class="fig-note" x="49" y="332" text-anchor="end">0</text>
  <path class="fig-line" d="M52.0 288.0 H56.0"/>
  <text class="fig-note" x="49" y="292" text-anchor="end">2</text>
  <path class="fig-line" d="M52.0 248.0 H56.0"/>
  <text class="fig-note" x="49" y="252" text-anchor="end">4</text>
  <text class="fig-note" x="170" y="388" text-anchor="middle">intercept</text>
  <text class="fig-note" x="49" y="222" text-anchor="end">slope</text>
  <path class="fig-line" d="M199.1 306.4 L199 305.4 L198.6 304.3 L197.9 303 L196.9 301.6 L195.7 299.9 L194.1 298.2 L192.2 296.3 L190.2 294.4 L187.9 292.4 L185.4 290.3 L182.7 288.2 L179.9 286.1 L177 284.1 L174 282 L171 280.1 L167.9 278.2 L164.9 276.4 L161.9 274.8 L159.1 273.3 L156.3 272 L153.7 270.8 L151.3 269.8 L149 269.1 L147 268.5 L145.3 268.1 L143.8 268 L142.7 268.1 L141.8 268.4 L141.2 268.9 L140.9 269.6 L141 270.6 L141.4 271.7 L142.1 273 L143.1 274.4 L144.3 276.1 L145.9 277.8 L147.8 279.7 L149.8 281.6 L152.1 283.6 L154.6 285.7 L157.3 287.8 L160.1 289.9 L163 291.9 L166 294 L169 295.9 L172.1 297.8 L175.1 299.6 L178.1 301.2 L180.9 302.7 L183.7 304 L186.3 305.2 L188.7 306.2 L191 306.9 L193 307.5 L194.7 307.9 L196.2 308 L197.3 307.9 L198.2 307.6 L198.8 307.1 L199.1 306.4 Z"/>
  <path class="fig-line" d="M228.1 324.7 L228 322.9 L227.3 320.6 L225.9 318 L223.9 315.1 L221.3 311.9 L218.2 308.4 L214.5 304.7 L210.3 300.8 L205.7 296.8 L200.7 292.6 L195.4 288.5 L189.8 284.3 L184 280.1 L178 276.1 L171.9 272.2 L165.8 268.4 L159.8 264.9 L153.9 261.6 L148.1 258.6 L142.6 255.9 L137.4 253.6 L132.5 251.6 L128.1 250.1 L124.1 249 L120.6 248.3 L117.7 248 L115.3 248.2 L113.5 248.8 L112.4 249.8 L111.9 251.3 L112 253.1 L112.7 255.4 L114.1 258 L116.1 260.9 L118.7 264.1 L121.8 267.6 L125.5 271.3 L129.7 275.2 L134.3 279.2 L139.3 283.4 L144.6 287.5 L150.2 291.7 L156 295.9 L162 299.9 L168.1 303.8 L174.2 307.6 L180.2 311.1 L186.1 314.4 L191.9 317.4 L197.4 320.1 L202.6 322.4 L207.5 324.4 L211.9 325.9 L215.9 327 L219.4 327.7 L222.3 328 L224.7 327.8 L226.5 327.2 L227.6 326.2 L228.1 324.7 Z"/>
  <path class="fig-line" d="M257.2 343.1 L257 340.3 L255.9 336.9 L253.8 333 L250.8 328.7 L247 323.8 L242.2 318.6 L236.7 313 L230.5 307.2 L223.6 301.1 L216.1 295 L208.1 288.7 L199.7 282.4 L191 276.2 L182 270.1 L172.9 264.2 L163.8 258.6 L154.7 253.3 L145.8 248.4 L137.2 243.9 L128.9 239.9 L121.1 236.4 L113.8 233.5 L107.1 231.2 L101.1 229.5 L95.9 228.4 L91.5 228 L88 228.3 L85.3 229.2 L83.6 230.7 L82.8 232.9 L83 235.7 L84.1 239.1 L86.2 243 L89.2 247.3 L93 252.2 L97.8 257.4 L103.3 263 L109.5 268.8 L116.4 274.9 L123.9 281 L131.9 287.3 L140.3 293.6 L149 299.8 L158 305.9 L167.1 311.8 L176.2 317.4 L185.3 322.7 L194.2 327.6 L202.8 332.1 L211.1 336.1 L218.9 339.6 L226.2 342.5 L232.9 344.8 L238.9 346.5 L244.1 347.6 L248.5 348 L252 347.7 L254.7 346.8 L256.4 345.3 L257.2 343.1 Z"/>
  <path class="fig-line fig-focus bowl-cut" d="M91.1 228.0 L248.9 348.0"/>
  <circle class="bowl-start" cx="91.1" cy="228.0" r="3.5"/>
  <text class="fig-note" x="100.1" y="223">start B</text>
  <circle class="bowl-start" cx="196.3" cy="308.0" r="3.5"/>
  <path class="fig-line" d="M196.3 311.5 V340.0"/>
  <text class="fig-note" x="192.3" y="352" text-anchor="end">start A</text>
  <circle class="bowl-low" cx="170" cy="288.0" r="4"/>
  <path class="fig-line" d="M167 291.0 L130.5 313.0"/>
  <text class="fig-text" x="127.5" y="323" text-anchor="end">lowest</text>
  <text class="fig-note" x="292" y="242" text-anchor="end">rings: J = 2, 5, 10</text>
</svg>
```

```html figure=rows
<svg viewBox="0 0 300 172" role="img" aria-label="A table of students. Three feature columns, hours studied, hours in the library and assignments solved, are grouped as X, and the last column, CGPA, is y. Student 1: 6, 2, 8 and CGPA 7.5. Student 2: 3, 1, 4 and 5.0. Student 3: 9, 4, 10 and 8.8. Seven more rows follow. Student 11 is new: 7, 3, 9, and the CGPA is not known.">
  <style>.rows-new { fill: none; stroke: var(--accent); } .rows-ask { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); }</style>
  <path class="fig-line" d="M34 24 V18 H218 V24"/>
  <text class="fig-note" x="126" y="13" text-anchor="middle">X: three features</text>
  <text class="fig-note" x="254" y="13" text-anchor="middle">y</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">hours</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">library</text>
  <text class="fig-note" x="188" y="40" text-anchor="middle">solved</text>
  <text class="fig-note" x="254" y="40" text-anchor="middle">CGPA</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="20" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="66" text-anchor="middle">6</text>
  <text class="fig-note" x="126" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="188" y="66" text-anchor="middle">8</text>
  <text class="fig-note" x="254" y="66" text-anchor="middle">7.5</text>
  <text class="fig-note" x="20" y="86" text-anchor="middle">2</text>
  <text class="fig-note" x="64" y="86" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="86" text-anchor="middle">1</text>
  <text class="fig-note" x="188" y="86" text-anchor="middle">4</text>
  <text class="fig-note" x="254" y="86" text-anchor="middle">5.0</text>
  <text class="fig-note" x="20" y="106" text-anchor="middle">3</text>
  <text class="fig-note" x="64" y="106" text-anchor="middle">9</text>
  <text class="fig-note" x="126" y="106" text-anchor="middle">4</text>
  <text class="fig-note" x="188" y="106" text-anchor="middle">10</text>
  <text class="fig-note" x="254" y="106" text-anchor="middle">8.8</text>
  <text class="fig-note" x="150" y="128" text-anchor="middle">7 more rows</text>
  <rect class="rows-new" x="8" y="142" width="284" height="24" rx="3"/>
  <rect class="rows-ask" x="232" y="145" width="44" height="18" rx="3"/>
  <text class="fig-text" x="20" y="158" text-anchor="middle">11</text>
  <text class="fig-text" x="64" y="158" text-anchor="middle">7</text>
  <text class="fig-text" x="126" y="158" text-anchor="middle">3</text>
  <text class="fig-text" x="188" y="158" text-anchor="middle">9</text>
  <text class="fig-text" x="254" y="158" text-anchor="middle">?</text>
</svg>
```
