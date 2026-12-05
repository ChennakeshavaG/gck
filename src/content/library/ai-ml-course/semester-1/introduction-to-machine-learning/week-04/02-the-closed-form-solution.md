---
title: "[Draft] The closed form solution: the best line from one formula"
date: 2026-11-21
description: "With the data written as a matrix X and a vector y, one formula gives the parameters of the best line, with no search. It needs a matrix that can be inverted, and it becomes slow when the data has many features."
---

Training a linear regression means estimating the parameters $\theta$ that make the cost $J(\theta)$ as small as possible, and at the lowest point of the cost its slope is zero ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)). For linear regression the equation "the slope of $J$ is zero" can be solved exactly. The result is a **closed form solution**: a formula that gives the parameters in a fixed number of operations, with no starting guess and no search.

The example is the five deliveries of that post: the distance in kilometres, $x$, and the time taken in minutes, $y$.

## The idea: set the slope of the cost to zero and solve

```figure
flat
The cost of the lines through (3, 7), against the line's slope. At the lowest point the tangent is flat.
```

For the lines through $(3, 7)$, the mean distance and the mean time, that post works out the cost as $J(\theta_1) = (\theta_1 - 2)^2 + 1$, and the slope of that curve is $2(\theta_1 - 2)$. Setting the slope to zero gives one equation with one unknown, $2(\theta_1 - 2) = 0$, so $\theta_1 = 2$.

A line has two parameters, the intercept $\theta_0$ and the slope $\theta_1$. The cost has a slope in each, and both must be zero: two equations, two unknowns. With $d$ features there are $d + 1$ of each, and matrices write and solve them all together. A point of zero slope is the minimum here, never a maximum, because the cost of linear regression is convex ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)).

## The data as a matrix and a vector

```figure
data
Each delivery is one dot, one row of X and one entry of y. The fourth delivery, 4 km in 11 minutes, is marked in all three.
```

A **matrix** is a grid of numbers. Its size is written rows × columns, so a matrix with 5 rows and 2 columns is 5 × 2. A matrix with one column is a **vector**.

The times go into the vector $y$, one entry per delivery: 5 × 1, or $n \times 1$ for $n$ rows. The features go into the matrix $X$, called the **design matrix**, with one row per delivery and one column per feature. With the distance alone, $X$ would be $n \times 1$; the second column, $x_0$, is explained next. Any table splits this way: for $n$ students, the hours studied (5, 8, 20 and so on) are the independent variable and fill $X$, and the CGPA (5, 7.5, 8 and so on) is the dependent variable, which depends on the hours, and fills $y$.

## The column of ones for $x_0$

```figure
product
X times θ. Each row of X meets the column θ and gives one prediction. Row 4, which holds 1 and 4, gives θ0 + 4θ1.
```

The hypothesis for one feature is $\hat{y} = \theta_0 + \theta_1 x$, a weighted sum of the inputs in which $\theta_0$ has nothing to multiply. Giving it a feature $x_0$ that is 1 in every row fixes that ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). So $X$ is $n \times 2$, and the parameters form the vector $\theta$ of size 2 × 1.

A matrix product works row by column. Each entry of $AB$ is the dot product of a row of $A$ with a column of $B$: multiply pair by pair, then add. So $A$ must have as many columns as $B$ has rows, and an $n \times m$ matrix times an $m \times p$ matrix is $n \times p$:

$$
\begin{aligned}
\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \begin{bmatrix} 5 \\ 6 \end{bmatrix} &= \begin{bmatrix} 1 \times 5 + 2 \times 6 \\ 3 \times 5 + 4 \times 6 \end{bmatrix} \\
&= \begin{bmatrix} 17 \\ 39 \end{bmatrix}
\end{aligned}
$$

$X$ is 5 × 2 and $\theta$ is 2 × 1, so $X\theta$ is 5 × 1, the size of $y$, with one prediction per delivery:

$$
\hat{y} = X\theta
$$

Row $i$ alone gives the single prediction $\theta^T x^{(i)}$. Writing all the rows as one product is called vectorization. The equations are shorter and the code is faster: a matrix library runs the product in native code instead of a loop over rows and features.

## From one feature to $d$ features

```figure
sizes
The shapes for n rows and d features. X is n by (d + 1), θ is (d + 1) by 1, and their product has one entry per row.
```

Real data has many features, so $X$ grows wide: the column $x_0$ and then $d$ feature columns, each with its own $\theta$. So $\theta$ is $(d + 1) \times 1$ and $X$ is $n \times (d + 1)$. (The sizes are often written loosely as $n \times d$ and $d \times 1$.) Entry by entry, the model is

$$
h_\theta(x^{(i)}) = \sum_{j=0}^{d} \theta_j x_j^{(i)}
$$

Here $j$ runs over the columns, the independent variables: for students, the hours studied in the library, the classes attended, the assignments solved. The raised $(i)$ runs over the rows, the observations: one student each.

## A tiny example: three rows, two unknowns

Three rows have $x_1$ of 5, 3 and 2 and $y$ of 6, 8 and 9. $X$ and $y$ are known and $\theta$ is not:

$$
\begin{bmatrix} 1 & 5 \\ 1 & 3 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} = \begin{bmatrix} 6 \\ 8 \\ 9 \end{bmatrix}
$$

Multiplying out gives one equation per row:

$$
\begin{aligned}
\theta_0 + 5\theta_1 &= 6 \\
\theta_0 + 3\theta_1 &= 8 \\
\theta_0 + 2\theta_1 &= 9
\end{aligned}
$$

The first minus the second is $2\theta_1 = -2$, so $\theta_1 = -1$ and $\theta_0 = 11$. The third equation agrees, $11 - 2 = 9$, because these three points lie on one line.

More equations than unknowns usually contradict each other. The five deliveries do not lie on one line, so no $\theta$ satisfies all five of their equations. The best $\theta$ is then the one with the lowest cost.

## The cost in matrix form

```figure
cost
The flat line at 7 minutes. Its gaps, each multiplied by itself and added, come to 50, so its cost is 5.
```

The cost is $J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} (h_\theta(x^{(i)}) - y^{(i)})^2$. The vector $X\theta - y$ holds the gap of every row, the prediction minus the actual value: the residual with its sign turned, which squaring removes.

The sum of the squared gaps is the dot product of the gap vector with itself, and a dot product is a row times a column. The **transpose** $A^T$ of a matrix turns its rows into columns:

$$
\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}^T = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}
$$

The transpose of a column vector is a row. So

$$
J(\theta) = \frac{1}{2n} (X\theta - y)^T (X\theta - y)
$$

The row is $1 \times n$ and the column $n \times 1$, so their product is 1 × 1, a single number.

## The formula $\theta = (X^T X)^{-1} X^T y$, step by step

```figure
zero
The gaps of two lines, added plainly and added after multiplying each by its distance. For the best line both sums are 0.
```

The two sums in the figure are the slope of the cost in $\theta_0$ and in $\theta_1$, apart from a factor of $1/n$. First the brackets are multiplied out, with the $2n$ moved to the left:

$$
\begin{aligned}
2n J(\theta) &= (X\theta - y)^T (X\theta - y) \\
&= \theta^T X^T X \theta - y^T X \theta \\
&\quad - \theta^T X^T y + y^T y \\
&= \theta^T X^T X \theta - 2\theta^T X^T y + y^T y
\end{aligned}
$$

The first step uses the rule $(AB)^T = B^T A^T$, so $(X\theta)^T = \theta^T X^T$, and multiplies out like $(a - b)(a - b)$. The two middle terms are each 1 × 1, and each is the transpose of the other. A single number is its own transpose, so they are equal and merge.

$\partial J / \partial \theta$ is the vector that holds the slope of $J$ in each parameter, with the others held still (the post The gradient, worked out, and the full algorithm). Each term behaves like a term in one variable. The derivative of $a\theta^2$ is $2a\theta$, and that of $\theta^T X^T X \theta$ is $2 X^T X \theta$, because $X^T X$ is its own transpose. The derivative of $b\theta$ is $b$, and that of $\theta^T X^T y$ is $X^T y$. $y^T y$ has no $\theta$, so its derivative is 0. Dividing by $2n$ again, the 2 cancels:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta} &= \frac{1}{n} \left( X^T X \theta - X^T y \right) \\
&= \frac{1}{n} X^T (X\theta - y)
\end{aligned}
$$

$X^T$ has a row of ones and a row of distances, so $X^T (X\theta - y)$ is the two sums of the figure. For the flat line it is $(0, -20)$: the slope in $\theta_1$ is $-20 / 5 = -4$, negative, so raising $\theta_1$ lowers the cost. For the best line it is $(0, 0)$.

Setting the slope to zero gives the **normal equation**:

$$
X^T X \theta = X^T y
$$

Solving it needs an inverse. The **inverse** of a square matrix $A$ is the matrix $A^{-1}$ for which $A^{-1} A = I$. $I$ is the identity matrix, with ones on its diagonal and zeros elsewhere; multiplying by it changes nothing, as multiplying by 1 does. For a 2 × 2 matrix:

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

The number $ad - bc$ is the **determinant**. The rule divides by it, so a matrix whose determinant is 0 has no inverse. Multiplying both sides of the normal equation by $(X^T X)^{-1}$ leaves $\theta$ alone on the left:

$$
\theta = (X^T X)^{-1} X^T y
$$

This one product gives the whole vector, $\theta_0$ to $\theta_d$: plug in $X$ and $y$.

## Worked example: five deliveries, then experience and salary

```figure
steps
The formula applied to the five deliveries, one product at a time.
```

1. $X^T X$ is 2 × 2 however many rows there are: the number of rows, 5, the sum of the distances, 15, and the sum of their squares, 55.
2. $X^T y$ holds the sum of the times, 35, and the sum of each distance times its time, 125.
3. The determinant is $5 \times 55 - 15 \times 15 = 50$. Swap 5 and 55, change the sign of both 15s, divide by 50.
4. $1.1 \times 35 - 0.3 \times 125 = 1$ and $-0.3 \times 35 + 0.1 \times 125 = 2$.

The line is $\hat{y} = 1 + 2x$, the best line of the earlier posts, with $J = 1$.

A second data set has the years of experience of five employees, 1 to 5, as the independent variable, and their salaries, 2, 3, 4, 5 and 6 lakh rupees, as the value to estimate. Its $X$ is the $X$ of the deliveries, so steps 1 and 3 are already done. Work out $X^T y$ and $\theta$ before looking at the figure.

```figure
salary
The salary example. The 2 by 5 matrix comes from X alone, and each of its rows is a set of weights on the five salaries.
```

$X^T y$ is $(20, 70)$, so $\theta_0 = 1.1 \times 20 - 0.3 \times 70 = 1$ and $\theta_1 = -0.3 \times 20 + 0.1 \times 70 = 1$. This data is exactly linear: the salary starts from 1 and each year adds 1, so every row fits and $J = 0$. The figure multiplies in another order, $(X^T X)^{-1} X^T$ first, which gives the same $\theta$.

Every training row is inside $X$ and $y$, so the formula takes all of the data together. It is one calculation with nothing repeated: no starting value and no setting to tune. The result is exact, because it comes from the condition that the slope is zero.

In the demo, drag a dot up or down, or tap it and use "down" and "up". The line is computed again with the formula on every change. Put the five dots at 2, 3, 4, 5 and 6 to get the salary line.

```js canvas title="The line follows the data at once" size=340x372 hide-code
// Five deliveries at 1 to 5 km. The reader moves a dot up or down, and the
// closed form solution is computed again from scratch each time: there is
// no search and there are no steps.
var xs = [1, 2, 3, 4, 5];
var ys = [4, 3, 7, 11, 10];
var sel = 3;      // the dot that the buttons move
var YMAX = 14;

// The closed form for one feature. X has a column of ones and a column of
// x, so X^T X = [[n, sx], [sx, sxx]] and X^T y = [sy, sxy]. The inverse of
// a 2 by 2 matrix is written out here: swap the diagonal, change the sign
// of the other two, divide by the determinant.
function solve() {
  var n = xs.length, sx = 0, sxx = 0, sy = 0, sxy = 0, i;
  for (i = 0; i < n; i++) {
    sx += xs[i]; sxx += xs[i] * xs[i];
    sy += ys[i]; sxy += xs[i] * ys[i];
  }
  var det = n * sxx - sx * sx;
  var t0 = (sxx * sy - sx * sxy) / det;
  var t1 = (n * sxy - sx * sy) / det;
  var sse = 0;
  for (i = 0; i < n; i++) {
    var g = t0 + t1 * xs[i] - ys[i];
    sse += g * g;
  }
  return { t0: t0, t1: t1, sy: sy, sxy: sxy, J: sse / (2 * n) };
}

// Layout, in canvas units. The plot on top, the buttons below.
var LX = 34, LW = 290, PT = 78, PH = 196;
var BY = h - 52, BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x / 6 * LW; }
function py(y) { return PT + PH - y / YMAX * PH; }

function setY(i, v) { ys[i] = Math.max(0, Math.min(YMAX, Math.round(v))); }

var buttons = [
  { label: 'down', act: function () { setY(sel, ys[sel] - 1); }, x: 12,  w: 152 },
  { label: 'up',   act: function () { setY(sel, ys[sel] + 1); }, x: 176, w: 152 },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}

// The dot under the pointer, or -1. The hit area is larger than the dot.
function dotAt(pos) {
  for (var i = 0; i < xs.length; i++) {
    if (Math.abs(pos.x - px(xs[i])) < 24 && Math.abs(pos.y - py(ys[i])) < 24) return i;
  }
  return -1;
}

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var i = dotAt(pos);
  if (i >= 0) {
    e.preventDefault();
    sel = i;
    dragging = true;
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
  setY(sel, (PT + PH - getPos(e).y) / PH * YMAX);
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

// Two decimals, without a minus sign on a rounded zero.
function f2(v) { var s = v.toFixed(2); return s === '-0.00' ? '0.00' : s; }

function draw() {
  var s = solve(), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('intercept ' + f2(s.t0), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('slope ' + f2(s.t1), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('cost J ' + f2(s.J), 16, 44);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('sum of y ' + s.sy + '   sum of x times y ' + s.sxy, 16, 64);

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
  for (i = 0; i < xs.length; i++) ctx.fillText(String(xs[i]), px(xs[i]), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText('10', LX - 5, py(10) + 4);
  ctx.fillText('km', LX + LW, PT + PH + 30);
  ctx.textAlign = 'left';
  ctx.fillText('minutes', LX + 6, PT + 8);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT - 8, LW, PH + 8);
  ctx.clip();

  // The gap of each dot: a thin line from the dot to the fitted line.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = 0; i < xs.length; i++) {
    ctx.moveTo(px(xs[i]), py(ys[i]));
    ctx.lineTo(px(xs[i]), py(s.t0 + s.t1 * xs[i]));
  }
  ctx.stroke();

  // The fitted line.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(0), py(s.t0));
  ctx.lineTo(px(6), py(s.t0 + 6 * s.t1));
  ctx.stroke();
  ctx.restore();

  // The dots. The chosen one is orange with a ring.
  for (i = 0; i < xs.length; i++) {
    ctx.fillStyle = i === sel ? NOW : TEXT;
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 5, 0, Math.PI * 2);
    ctx.fill();
    if (i === sel) {
      ctx.strokeStyle = NOW;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px(xs[i]), py(ys[i]), 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // The buttons move the chosen dot one minute at a time.
  buttons.forEach(function (b) {
    var off = (b.label === 'down' && ys[sel] <= 0) || (b.label === 'up' && ys[sel] >= YMAX);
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

Moving a dot changes only $X^T y$: $X^T X$ and its inverse depend on the distances alone.

## When the formula cannot be used, or costs too much

```figure
singular
Top: a matrix with no inverse. Bottom: a feature that repeats another, which leaves the formula with such a matrix.
```

A matrix whose determinant is 0 is **singular**. The formula inverts $X^T X$, so it fails when $X^T X$ is singular, which happens in two cases.

- **A redundant feature.** A column that can be worked out from the others adds nothing ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). In the figure, a weight on $x_1$ can be traded for half as much on $x_2$ without changing any prediction, so endlessly many $\theta$ share the lowest cost. The cure is to remove the column. This is independence between columns; the independence in IID ([Data and IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)) is between rows.
- **Too few rows.** With one delivery and two parameters, every line through that one dot has a cost of 0. The formula needs at least as many rows as parameters. In practice $n$ should be far larger than $d$, and keeping the features in check is part of [feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/). More columns than rows is the "small n, large p" case, where the curse of dimensionality applies ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)).

When $X^T X$ is singular and the columns have to stay, the **pseudo inverse** of $X$ takes the place of $(X^T X)^{-1} X^T$. It exists for every matrix, equals $(X^T X)^{-1} X^T$ whenever that inverse exists, and otherwise picks, among the equally good $\theta$, the one whose entries have the smallest sum of squares. The data itself is not changed. In Python, with numpy:

```python
import numpy as np
theta = np.linalg.inv(X.T @ X) @ X.T @ y   # the formula as written
theta = np.linalg.pinv(X) @ y              # the pseudo inverse
```

In practice the formula is not typed out: scikit-learn's `LinearRegression` finds the same lowest-cost $\theta$ directly, by a route that avoids the inverse, and the work is choosing that method ([Simple linear regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/)).

The other limit is cost. With 500 rows and 20 features, forming $X^T X$ takes about $n \times d^2$ multiplications, 200,000. That grows in step with the rows: 5 million rows, a common size for real data, take about 2 billion. The inverse grows fastest:

| Features $d$ | Numbers in $X^T X$ | Steps to invert |
| --- | --- | --- |
| 20 | 400 | 8,000 |
| 1,000 | 1 million | 1 billion |
| 100,000 | 10 billion | $10^{15}$ |

Inverting a $d \times d$ matrix takes about $d^3$ steps: the usual method clears $d$ columns, clearing one changes up to $d$ rows, and each row has $d$ numbers. With 100,000 features, $X^T X$ alone is 80 GB at 8 bytes a number, and inverting it takes a powerful computer a long time.

So the closed form suits data with a modest number of features. With very many, the parameters are found step by step (the post Gradient descent).

## What to remember

- The closed form solution sets the slope of $J$ to zero and solves for $\theta$. It is exact, takes all the data together and repeats nothing.
- $X$ is $n \times (d + 1)$ with a first column of ones, and $X\theta$ is the vector of predictions.
- The normal equation is $X^T X \theta = X^T y$, and its solution is $\theta = (X^T X)^{-1} X^T y$.
- $X^T X$ must be invertible: no redundant columns, and at least as many rows as parameters (in practice many more). Otherwise remove features or use the pseudo inverse.
- Inverting costs about $d^3$ steps, so the formula suits data with few features.

## Test yourself

1. Three rows have $x$ of 1, 2, 3 and $y$ of 2, 4, 6. Work out $X^T X$, its inverse, $X^T y$ and $\theta$.
2. The fifth delivery took 15 minutes, not 10. Using the inverse from step 3, find the new best line.
3. Which fits each case, the closed form or another choice: (a) 2,000 rows and 10 features; (b) a million rows and 200,000 features; (c) a table with one column for a price in rupees and another for the same price in paise.
4. Draw from memory the blocks $X$, $\theta$ and $y$ for $n$ rows and $d$ features, with their sizes, and mark the column of ones.

> **Answers.**
>
> 1. $X^T X$ has the rows $(3, 6)$ and $(6, 14)$, with determinant 6. Its inverse has the rows $(14, -6)$ and $(-6, 3)$, each divided by 6. $X^T y = (12, 28)$, so $\theta_0 = 0$ and $\theta_1 = 12 / 6 = 2$: the line $\hat{y} = 2x$.
> 2. $X^T y$ becomes $(40, 150)$. $\theta_0 = 1.1 \times 40 - 0.3 \times 150 = -1$ and $\theta_1 = -0.3 \times 40 + 0.1 \times 150 = 3$, so $\hat{y} = 3x - 1$.
> 3. (a) The closed form: $X^T X$ is 11 × 11. (b) Gradient descent: the inverse would cost about $200{,}000^3$ steps. (c) The columns are redundant, so $X^T X$ is singular: drop one, or use the pseudo inverse.
> 4. A wide block $X$, $n \times (d + 1)$, first column all ones; a short $\theta$, $(d + 1) \times 1$; a tall $y$, $n \times 1$.

## Figures

```html figure=flat
<svg viewBox="0 0 300 188" role="img" aria-label="The U-shaped cost curve of the lines through the point 3 km, 7 minutes, drawn against the line's slope. Its lowest point is at slope 2, where the cost is 1. The tangent there is flat: the slope of the cost curve is 0.">
  <style>.flat-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .flat-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .flat-low { fill: var(--accent); }</style>
  <path class="fig-line" d="M24 150 H270 M24 150 V14"/>
  <path class="fig-line" d="M20 124 H24"/>
  <text class="fig-note" x="18" y="128" text-anchor="end">1</text>
  <path class="fig-line" d="M20 20 H24"/>
  <text class="fig-note" x="18" y="24" text-anchor="end">5</text>
  <path class="fig-line" d="M68 150 V154"/>
  <text class="fig-note" x="68" y="166" text-anchor="middle">0</text>
  <path class="fig-line" d="M112 150 V154"/>
  <text class="fig-note" x="112" y="166" text-anchor="middle">1</text>
  <path class="fig-line" d="M156 150 V154"/>
  <text class="fig-note" x="156" y="166" text-anchor="middle">2</text>
  <path class="fig-line" d="M200 150 V154"/>
  <text class="fig-note" x="200" y="166" text-anchor="middle">3</text>
  <path class="fig-line" d="M244 150 V154"/>
  <text class="fig-note" x="244" y="166" text-anchor="middle">4</text>
  <text class="fig-note" x="30" y="20">cost J</text>
  <text class="fig-note" x="270" y="180" text-anchor="end">line's slope</text>
  <path class="fig-line" d="M72.4 30.1 L76.8 39.8 L81.2 48.9 L85.6 57.4 L90 65.5 L94.4 73 L98.8 80.1 L103.2 86.6 L107.6 92.5 L112 98 L116.4 102.9 L120.8 107.4 L125.2 111.3 L129.6 114.6 L134 117.5 L138.4 119.8 L142.8 121.7 L147.2 123 L151.6 123.7 L156 124 L160.4 123.7 L164.8 123 L169.2 121.7 L173.6 119.8 L178 117.5 L182.4 114.6 L186.8 111.3 L191.2 107.4 L195.6 102.9 L200 98 L204.4 92.5 L208.8 86.6 L213.2 80.1 L217.6 73 L222 65.5 L226.4 57.4 L230.8 48.9 L235.2 39.8 L239.6 30.1"/>
  <path class="fig-line fig-focus" d="M120.8 124 H191.2"/>
  <circle class="flat-low" cx="156" cy="124" r="4"/>
  <text class="fig-text" x="156" y="142" text-anchor="middle">slope of J is 0</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 176" role="img" aria-label="Left: five deliveries as dots, 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. Right: the same data as a matrix X with 5 rows and 2 columns, a column x0 of ones and a column x1 of the distances 1 to 5, and a vector y of the five times, 4, 3, 7, 11, 10. The fourth delivery is marked as a dot, as the row 1, 4 of X and as the entry 11 of y.">
  <style>.data-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .data-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .data-dot { fill: var(--fg); } .data-hit { fill: var(--accent); }</style>
  <path class="fig-line" d="M28 138 H146 M28 138 V20"/>
  <path class="fig-line" d="M48 138 V142"/>
  <text class="fig-note" x="48" y="154" text-anchor="middle">1</text>
  <path class="fig-line" d="M68 138 V142"/>
  <text class="fig-note" x="68" y="154" text-anchor="middle">2</text>
  <path class="fig-line" d="M88 138 V142"/>
  <text class="fig-note" x="88" y="154" text-anchor="middle">3</text>
  <path class="fig-line" d="M108 138 V142"/>
  <text class="fig-note" x="108" y="154" text-anchor="middle">4</text>
  <path class="fig-line" d="M128 138 V142"/>
  <text class="fig-note" x="128" y="154" text-anchor="middle">5</text>
  <path class="fig-line" d="M24 93 H28"/>
  <text class="fig-note" x="21" y="97" text-anchor="end">5</text>
  <path class="fig-line" d="M24 48 H28"/>
  <text class="fig-note" x="21" y="52" text-anchor="end">10</text>
  <text class="fig-note" x="34" y="26">min</text>
  <text class="fig-note" x="146" y="168" text-anchor="end">km</text>
  <path class="fig-line" d="M108 39 L180 109"/>
  <circle class="data-dot" cx="48" cy="102" r="3.5"/>
  <circle class="data-dot" cx="68" cy="111" r="3.5"/>
  <circle class="data-dot" cx="88" cy="75" r="3.5"/>
  <circle class="data-hit" cx="108" cy="39" r="4.5"/>
  <circle class="data-dot" cx="128" cy="48" r="3.5"/>
  <text class="fig-text" x="117" y="35">(4, 11)</text>
  <path class="fig-line" d="M190 44 H186 V138 H190 M232 44 H236 V138 H232"/>
  <text class="fig-note" x="201" y="59" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="59" text-anchor="middle">1</text>
  <text class="fig-note" x="201" y="77" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="77" text-anchor="middle">2</text>
  <text class="fig-note" x="201" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="95" text-anchor="middle">3</text>
  <text class="fig-note" x="201" y="113" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="113" text-anchor="middle">4</text>
  <text class="fig-note" x="201" y="131" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="131" text-anchor="middle">5</text>
  <path class="fig-line" d="M260 44 H256 V138 H260 M284 44 H288 V138 H284"/>
  <text class="fig-note" x="272" y="59" text-anchor="middle">4</text>
  <text class="fig-note" x="272" y="77" text-anchor="middle">3</text>
  <text class="fig-note" x="272" y="95" text-anchor="middle">7</text>
  <text class="fig-note" x="272" y="113" text-anchor="middle">11</text>
  <text class="fig-note" x="272" y="131" text-anchor="middle">10</text>
  <rect class="fig-line fig-focus" x="180" y="100" width="112" height="18" rx="3"/>
  <text class="fig-text" x="211" y="18" text-anchor="middle">X</text>
  <text class="fig-text" x="272" y="18" text-anchor="middle">y</text>
  <text class="fig-note" x="201" y="36" text-anchor="middle">x0</text>
  <text class="fig-note" x="221" y="36" text-anchor="middle">x1</text>
  <text class="fig-note" x="211" y="156" text-anchor="middle">5 × 2</text>
  <text class="fig-note" x="272" y="156" text-anchor="middle">5 × 1</text>
</svg>
```

```html figure=product
<svg viewBox="0 0 300 174" role="img" aria-label="The matrix X, with rows 1 1, 1 2, 1 3, 1 4 and 1 5, times the column theta 0, theta 1, gives a column of five predictions: theta 0 plus 1 theta 1, theta 0 plus 2 theta 1, and so on to theta 0 plus 5 theta 1. Row 4 of X, 1 and 4, gives the fourth: theta 0 plus 4 theta 1. The sizes are 5 by 2 times 2 by 1, giving 5 by 1; the two inner numbers must match.">
  <style>.product-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .product-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M16 30 H12 V124 H16 M58 30 H62 V124 H58"/>
  <text class="fig-note" x="27" y="45" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="45" text-anchor="middle">1</text>
  <text class="fig-note" x="27" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="63" text-anchor="middle">2</text>
  <text class="fig-note" x="27" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="81" text-anchor="middle">3</text>
  <text class="fig-note" x="27" y="99" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="99" text-anchor="middle">4</text>
  <text class="fig-note" x="27" y="117" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="117" text-anchor="middle">5</text>
  <path class="fig-line" d="M78 57 H74 V97 H78 M102 57 H106 V97 H102"/>
  <g transform="translate(86.7 67.6) skewX(-12)"><ellipse class="product-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="90" y="74.5">0</text>
  <g transform="translate(86.7 85.6) skewX(-12)"><ellipse class="product-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="90" y="92.5">1</text>
  <text class="fig-note" x="118" y="81" text-anchor="middle">=</text>
  <path class="fig-line" d="M134 30 H130 V124 H134 M212 30 H216 V124 H212"/>
  <g transform="translate(149.9 40.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="47.5">0</text>
  <text class="fig-note" x="166.4" y="45">+ 1</text>
  <g transform="translate(189.5 40.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="47.5">1</text>
  <g transform="translate(149.9 58.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="65.5">0</text>
  <text class="fig-note" x="166.4" y="63">+ 2</text>
  <g transform="translate(189.5 58.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="65.5">1</text>
  <g transform="translate(149.9 76.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="83.5">0</text>
  <text class="fig-note" x="166.4" y="81">+ 3</text>
  <g transform="translate(189.5 76.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="83.5">1</text>
  <g transform="translate(149.9 94.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="101.5">0</text>
  <text class="fig-note" x="166.4" y="99">+ 4</text>
  <g transform="translate(189.5 94.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="101.5">1</text>
  <g transform="translate(149.9 112.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="119.5">0</text>
  <text class="fig-note" x="166.4" y="117">+ 5</text>
  <g transform="translate(189.5 112.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="119.5">1</text>
  <rect class="fig-line fig-focus" x="14" y="86" width="46" height="18" rx="3"/>
  <rect class="fig-line fig-focus" x="132" y="86" width="82" height="21" rx="3"/>
  <text class="fig-text" x="37" y="20" text-anchor="middle">X</text>
  <g transform="translate(90 15.6) skewX(-12)"><ellipse class="product-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="173" y="20" text-anchor="middle">predictions</text>
  <text class="fig-note" x="37" y="142" text-anchor="middle">5 × 2</text>
  <text class="fig-note" x="90" y="142" text-anchor="middle">2 × 1</text>
  <text class="fig-note" x="173" y="142" text-anchor="middle">5 × 1</text>
  <path class="fig-line" d="M50.2 146 V152 H76.8 V146"/>
  <text class="fig-note" x="63.5" y="166" text-anchor="middle">must match</text>
  <text class="fig-text" x="226" y="99">row 4</text>
</svg>
```

```html figure=sizes
<svg viewBox="0 0 300 174" role="img" aria-label="Three blocks. X is a wide block with n rows and d plus 1 columns, x0 to xd; row i, one sample, and column j, one feature, are marked. Theta is a short column of d plus 1 entries. Their product, y-hat, is a column of n entries, and its entry i comes from row i of X.">
  <style>.sizes-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .sizes-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .sizes-blk { fill: var(--surface); stroke: var(--muted); } .sizes-col { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <rect class="sizes-blk" x="64" y="44" width="120" height="90" rx="3"/>
  <rect class="sizes-col" x="130" y="44" width="14" height="90"/>
  <rect class="fig-line fig-focus" x="64" y="82" width="120" height="14" rx="3"/>
  <text class="fig-note" x="73" y="36" text-anchor="middle">x0</text>
  <text class="fig-note" x="93" y="36" text-anchor="middle">x1</text>
  <text class="fig-note" x="137" y="36" text-anchor="middle">xj</text>
  <text class="fig-note" x="175" y="36" text-anchor="middle">xd</text>
  <text class="fig-text" x="124" y="18" text-anchor="middle">X</text>
  <text class="fig-note" x="56" y="60" text-anchor="end">n rows</text>
  <text class="fig-text" x="56" y="93" text-anchor="end">row i</text>
  <text class="fig-note" x="137" y="148" text-anchor="middle">column j</text>
  <text class="fig-note" x="124" y="166" text-anchor="middle">n × (d + 1)</text>
  <rect class="sizes-blk" x="216" y="44" width="16" height="50" rx="3"/>
  <g transform="translate(224 13.6) skewX(-12)"><ellipse class="sizes-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="sizes-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="224" y="110" text-anchor="middle">(d + 1) × 1</text>
  <text class="fig-note" x="250" y="74" text-anchor="middle">=</text>
  <rect class="sizes-blk" x="266" y="44" width="16" height="90" rx="3"/>
  <rect class="fig-line fig-focus" x="266" y="82" width="16" height="14" rx="3"/>
  <text class="fig-text" x="274" y="18" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="274" y="148" text-anchor="middle">n × 1</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 138" role="img" aria-label="A table for the flat line that predicts 7 minutes for every delivery. Predictions: 7, 7, 7, 7, 7. Minutes: 4, 3, 7, 11, 10. Gap, prediction minus minutes: 3, 4, 0, −4, −3. Gap times gap: 9, 16, 0, 16, 9. The sum is 50, so J is 50 divided by 2 times 5, which is 5.">
  <style>.cost-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .cost-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="18">prediction</text>
  <text class="fig-note" x="124" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="160" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="196" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="232" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="268" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="8" y="36">minutes</text>
  <text class="fig-note" x="124" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="160" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="196" y="36" text-anchor="middle">7</text>
  <text class="fig-note" x="232" y="36" text-anchor="middle">11</text>
  <text class="fig-note" x="268" y="36" text-anchor="middle">10</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-text" x="8" y="62">gap</text>
  <text class="fig-text" x="124" y="62" text-anchor="middle">3</text>
  <text class="fig-text" x="160" y="62" text-anchor="middle">4</text>
  <text class="fig-text" x="196" y="62" text-anchor="middle">0</text>
  <text class="fig-text" x="232" y="62" text-anchor="middle">-4</text>
  <text class="fig-text" x="268" y="62" text-anchor="middle">-3</text>
  <text class="fig-note" x="8" y="80">gap × gap</text>
  <text class="fig-note" x="124" y="80" text-anchor="middle">9</text>
  <text class="fig-note" x="160" y="80" text-anchor="middle">16</text>
  <text class="fig-note" x="196" y="80" text-anchor="middle">0</text>
  <text class="fig-note" x="232" y="80" text-anchor="middle">16</text>
  <text class="fig-note" x="268" y="80" text-anchor="middle">9</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">sum</text>
  <text class="fig-note" x="196" y="106" text-anchor="middle">9 + 16 + 0 + 16 + 9 = 50</text>
  <text class="fig-text" x="150" y="128" text-anchor="middle">J = 50 / (2 × 5) = 5</text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 178" role="img" aria-label="Two tables. Flat line, 7 plus 0 times km: the gaps are 3, 4, 0, −4, −3 and add to 0; km times gap is 3, 8, 0, −16, −15 and adds to −20. Best line, 1 plus 2 times km: the gaps are −1, 2, 0, −2, 1 and add to 0; km times gap is −1, 4, 0, −8, 5 and adds to 0. Both sums of the best line are 0.">
  <style>.zero-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .zero-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14">flat line: 7 + 0 × km</text>
  <text class="fig-note" x="276" y="14" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 20 H292"/>
  <text class="fig-note" x="8" y="36">km</text>
  <text class="fig-note" x="112" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="36" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="54">gap</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">3</text>
  <text class="fig-note" x="144" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="54" text-anchor="middle">-4</text>
  <text class="fig-note" x="240" y="54" text-anchor="middle">-3</text>
  <text class="fig-note" x="8" y="72">km × gap</text>
  <text class="fig-note" x="112" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="144" y="72" text-anchor="middle">8</text>
  <text class="fig-note" x="176" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="72" text-anchor="middle">-16</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">-15</text>
  <text class="fig-note" x="276" y="54" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="72" text-anchor="middle">-20</text>
  <text class="fig-text" x="8" y="110">best line: 1 + 2 × km</text>
  <text class="fig-note" x="276" y="110" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-note" x="8" y="132">km</text>
  <text class="fig-note" x="112" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="132" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="132" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="132" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="132" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="150">gap</text>
  <text class="fig-note" x="112" y="150" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="150" text-anchor="middle">-2</text>
  <text class="fig-note" x="240" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="168">km × gap</text>
  <text class="fig-note" x="112" y="168" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="168" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="168" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="168" text-anchor="middle">-8</text>
  <text class="fig-note" x="240" y="168" text-anchor="middle">5</text>
  <text class="fig-text" x="276" y="150" text-anchor="middle">0</text>
  <text class="fig-text" x="276" y="168" text-anchor="middle">0</text>
  <rect class="fig-line fig-focus" x="262" y="138" width="28" height="36" rx="3"/>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 354" role="img" aria-label="Four steps for the five deliveries. Step 1: X transposed, with rows 1 1 1 1 1 and 1 2 3 4 5, times X gives the 2 by 2 matrix 5, 15, 15, 55. Step 2: X transposed times y, the times 4, 3, 7, 11, 10, gives 35 and 125. Step 3: the inverse of 5, 15, 15, 55, whose determinant is 50, is 1.1, −0.3, −0.3, 0.1. Step 4: that inverse times 35, 125 gives theta 0 = 1 and theta 1 = 2.">
  <style>.steps-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .steps-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <g transform="translate(0 4)">
  <text class="fig-text" x="8" y="14">step 1: X</text>
  <text class="fig-text" x="67.4" y="10">T</text>
  <text class="fig-text" x="74" y="14">X</text>
  <path class="fig-line" d="M12 40 H8 V76 H12 M84 40 H88 V76 H84"/>
  <text class="fig-note" x="20" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="20" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="70" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="70" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="70" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="70" text-anchor="middle">5</text>
  <path class="fig-line" d="M104 24 H100 V93 H104 M138 24 H142 V93 H138"/>
  <text class="fig-note" x="113" y="36.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="36.5" text-anchor="middle">1</text>
  <text class="fig-note" x="113" y="49.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="49.5" text-anchor="middle">2</text>
  <text class="fig-note" x="113" y="62.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="62.5" text-anchor="middle">3</text>
  <text class="fig-note" x="113" y="75.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="75.5" text-anchor="middle">4</text>
  <text class="fig-note" x="113" y="88.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="88.5" text-anchor="middle">5</text>
  <text class="fig-note" x="154" y="62" text-anchor="middle">=</text>
  <path class="fig-line" d="M170 40 H166 V76 H170 M220 40 H224 V76 H220"/>
  <text class="fig-note" x="183" y="54" text-anchor="middle">5</text>
  <text class="fig-note" x="207" y="54" text-anchor="middle">15</text>
  <text class="fig-note" x="183" y="70" text-anchor="middle">15</text>
  <text class="fig-note" x="207" y="70" text-anchor="middle">55</text>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="116">step 2: X</text>
  <text class="fig-text" x="67.4" y="112">T</text>
  <text class="fig-text" x="74" y="116">y</text>
  <path class="fig-line" d="M12 142 H8 V178 H12 M84 142 H88 V178 H84"/>
  <text class="fig-note" x="20" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="20" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="172" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="172" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="172" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="172" text-anchor="middle">5</text>
  <path class="fig-line" d="M104 126 H100 V195 H104 M128 126 H132 V195 H128"/>
  <text class="fig-note" x="116" y="138.5" text-anchor="middle">4</text>
  <text class="fig-note" x="116" y="151.5" text-anchor="middle">3</text>
  <text class="fig-note" x="116" y="164.5" text-anchor="middle">7</text>
  <text class="fig-note" x="116" y="177.5" text-anchor="middle">11</text>
  <text class="fig-note" x="116" y="190.5" text-anchor="middle">10</text>
  <text class="fig-note" x="144" y="164" text-anchor="middle">=</text>
  <path class="fig-line" d="M160 142 H156 V178 H160 M190 142 H194 V178 H190"/>
  <text class="fig-note" x="175" y="156" text-anchor="middle">35</text>
  <text class="fig-note" x="175" y="172" text-anchor="middle">125</text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="218">step 3: invert X</text>
  <text class="fig-text" x="113.6" y="214">T</text>
  <text class="fig-text" x="120.2" y="218">X</text>
  <path class="fig-line" d="M12 230 H8 V266 H12 M62 230 H66 V266 H62"/>
  <text class="fig-note" x="25" y="244" text-anchor="middle">5</text>
  <text class="fig-note" x="49" y="244" text-anchor="middle">15</text>
  <text class="fig-note" x="25" y="260" text-anchor="middle">15</text>
  <text class="fig-note" x="49" y="260" text-anchor="middle">55</text>
  <text class="fig-note" x="68" y="238">-1</text>
  <text class="fig-note" x="94" y="252" text-anchor="middle">=</text>
  <path class="fig-line" d="M110 230 H106 V266 H110 M176 230 H180 V266 H176"/>
  <text class="fig-note" x="127" y="244" text-anchor="middle">1.1</text>
  <text class="fig-note" x="159" y="244" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="127" y="260" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="159" y="260" text-anchor="middle">0.1</text>
  <text class="fig-note" x="292" y="218" text-anchor="end">determinant 50</text>
  <path class="fig-line" d="M8 276 H292"/>
  <text class="fig-text" x="8" y="292">step 4: multiply</text>
  <path class="fig-line" d="M12 304 H8 V340 H12 M78 304 H82 V340 H78"/>
  <text class="fig-note" x="29" y="318" text-anchor="middle">1.1</text>
  <text class="fig-note" x="61" y="318" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="29" y="334" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="61" y="334" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M96 304 H92 V340 H96 M126 304 H130 V340 H126"/>
  <text class="fig-note" x="111" y="318" text-anchor="middle">35</text>
  <text class="fig-note" x="111" y="334" text-anchor="middle">125</text>
  <text class="fig-note" x="142" y="326" text-anchor="middle">=</text>
  <path class="fig-line" d="M158 304 H154 V340 H158 M176 304 H180 V340 H176"/>
  <text class="fig-text" x="167" y="318" text-anchor="middle">1</text>
  <text class="fig-text" x="167" y="334" text-anchor="middle">2</text>
  <rect class="fig-line fig-focus" x="151" y="301" width="32" height="42" rx="3"/>
  <g transform="translate(197.3 313.6) skewX(-12)"><ellipse class="steps-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="steps-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="200.6" y="320.5">0</text>
  <text class="fig-text" x="213.8" y="318">= 1</text>
  <g transform="translate(197.3 329.6) skewX(-12)"><ellipse class="steps-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="steps-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="200.6" y="336.5">1</text>
  <text class="fig-text" x="213.8" y="334">= 2</text>
  </g>
</svg>
```

```html figure=salary
<svg viewBox="0 0 300 162" role="img" aria-label="The 2 by 5 matrix made from X alone, with rows 0.8, 0.5, 0.2, −0.1, −0.4 and −0.2, −0.1, 0, 0.1, 0.2, times the salaries 2, 3, 4, 5, 6, gives theta 0 = 1 and theta 1 = 1. Row one: 1.6 + 1.5 + 0.8 − 0.5 − 2.4 = 1. Row two: −0.4 − 0.3 + 0 + 0.5 + 1.2 = 1.">
  <style>.salary-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .salary-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M12 52 H8 V88 H12 M164 52 H168 V88 H164"/>
  <text class="fig-note" x="28" y="66" text-anchor="middle">0.8</text>
  <text class="fig-note" x="58" y="66" text-anchor="middle">0.5</text>
  <text class="fig-note" x="88" y="66" text-anchor="middle">0.2</text>
  <text class="fig-note" x="118" y="66" text-anchor="middle">-0.1</text>
  <text class="fig-note" x="148" y="66" text-anchor="middle">-0.4</text>
  <text class="fig-note" x="28" y="82" text-anchor="middle">-0.2</text>
  <text class="fig-note" x="58" y="82" text-anchor="middle">-0.1</text>
  <text class="fig-note" x="88" y="82" text-anchor="middle">0</text>
  <text class="fig-note" x="118" y="82" text-anchor="middle">0.1</text>
  <text class="fig-note" x="148" y="82" text-anchor="middle">0.2</text>
  <path class="fig-line" d="M182 28 H178 V112 H182 M200 28 H204 V112 H200"/>
  <text class="fig-note" x="191" y="42" text-anchor="middle">2</text>
  <text class="fig-note" x="191" y="58" text-anchor="middle">3</text>
  <text class="fig-note" x="191" y="74" text-anchor="middle">4</text>
  <text class="fig-note" x="191" y="90" text-anchor="middle">5</text>
  <text class="fig-note" x="191" y="106" text-anchor="middle">6</text>
  <text class="fig-note" x="216" y="74" text-anchor="middle">=</text>
  <path class="fig-line" d="M232 52 H228 V88 H232 M250 52 H254 V88 H250"/>
  <text class="fig-text" x="241" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="241" y="82" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="225" y="49" width="32" height="42" rx="3"/>
  <text class="fig-note" x="58.3" y="42">(X</text>
  <text class="fig-note" x="71.5" y="38">T</text>
  <text class="fig-note" x="78.1" y="42">X)</text>
  <text class="fig-note" x="91.3" y="38">−1</text>
  <text class="fig-note" x="104.5" y="42">X</text>
  <text class="fig-note" x="111.1" y="38">T</text>
  <text class="fig-text" x="191" y="18" text-anchor="middle">y</text>
  <g transform="translate(241 37.6) skewX(-12)"><ellipse class="salary-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="salary-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="150" y="134" text-anchor="middle">1.6 + 1.5 + 0.8 − 0.5 − 2.4 = 1</text>
  <text class="fig-note" x="150" y="152" text-anchor="middle">−0.4 − 0.3 + 0 + 0.5 + 1.2 = 1</text>
</svg>
```

```html figure=singular
<svg viewBox="0 0 300 200" role="img" aria-label="Top: the matrix 1, 2, 2, 4. Its second row is twice its first, its determinant is 1 times 4 minus 2 times 2, which is 0, and it has no inverse. Bottom: a table with three columns, x0 always 1, x1 the distance in km, 1 to 5, and x2 twice the distance, 2 to 10. The line 1 + 2 x1 + 0 x2 and the line 1 + 0 x1 + 1 x2 give the same five predictions, so there is no single best line.">
  <style>.singular-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .singular-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M12 10 H8 V46 H12 M50 10 H54 V46 H50"/>
  <text class="fig-note" x="22" y="24" text-anchor="middle">1</text>
  <text class="fig-note" x="40" y="24" text-anchor="middle">2</text>
  <text class="fig-note" x="22" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="40" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="70" y="20">row 2 is 2 × row 1</text>
  <text class="fig-text" x="70" y="38">1 × 4 − 2 × 2 = 0</text>
  <text class="fig-note" x="70" y="56">determinant 0: no inverse</text>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="22" y="88" text-anchor="middle">x0</text>
  <text class="fig-note" x="22" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="88" text-anchor="middle">x1</text>
  <text class="fig-note" x="52" y="104" text-anchor="middle">km</text>
  <text class="fig-note" x="88" y="88" text-anchor="middle">x2</text>
  <text class="fig-note" x="88" y="104" text-anchor="middle">2 × km</text>
  <path class="fig-line" d="M8 110 H112"/>
  <text class="fig-note" x="22" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="126" text-anchor="middle">2</text>
  <text class="fig-note" x="22" y="141" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="141" text-anchor="middle">2</text>
  <text class="fig-note" x="88" y="141" text-anchor="middle">4</text>
  <text class="fig-note" x="22" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="88" y="156" text-anchor="middle">6</text>
  <text class="fig-note" x="22" y="171" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="171" text-anchor="middle">4</text>
  <text class="fig-note" x="88" y="171" text-anchor="middle">8</text>
  <text class="fig-note" x="22" y="186" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="186" text-anchor="middle">5</text>
  <text class="fig-note" x="88" y="186" text-anchor="middle">10</text>
  <rect class="fig-line fig-focus" x="66" y="76" width="44" height="118" rx="3"/>
  <text class="fig-note" x="124" y="126">1 + 2 × x1 + 0 × x2</text>
  <text class="fig-note" x="124" y="144">1 + 0 × x1 + 1 × x2</text>
  <text class="fig-text" x="124" y="166">same five predictions</text>
  <text class="fig-note" x="124" y="184">so no single best line</text>
</svg>
```
