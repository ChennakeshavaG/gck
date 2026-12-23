---
title: "The closed form solution: the best line from one formula"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The normal equation solves linear regression exactly, in one calculation, using matrix products and an inverse."
---

Training a linear regression means finding the parameters $\theta$ that give the lowest [cost $J(\theta)$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/): half the mean squared gap between prediction and true value. One way to find them is to [step downhill repeatedly](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), adjusting the parameters a little at a time. This post is about the other way: a formula that gives the answer directly.

The idea is straightforward. At the [lowest point of the cost curve, the slope is zero](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/). For linear regression with squared errors, "slope of $J$ is zero" can be solved exactly, by algebra. The result is called the **closed form solution**: a formula giving the parameters in a fixed number of operations, with no starting guess and no search. It uses matrix products and one inverse.

The running example throughout is [the same five deliveries](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) from the earlier post: $x$ is distance in km, $y$ is time in minutes.

| km | min |
| --- | --- |
| 1 | 4 |
| 2 | 3 |
| 3 | 7 |
| 4 | 11 |
| 5 | 10 |

## Setting the slope to zero

Start with one parameter. Every line through the point (3, 7), the mean distance and mean time, can be written in terms of the slope $\theta_1$ alone. The cost, [worked out in the earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/), is the curve $J(\theta_1) = (\theta_1 - 2)^2 + 1$. Its slope is $2(\theta_1 - 2)$. Set that to zero:

$$
2(\theta_1 - 2) = 0, \quad \theta_1 = 2
$$

One equation, one unknown, no search.

```figure
flat
Cost plotted against the line's slope, with the flat tangent at slope 2 and cost 1.
```

A full line has two parameters: an intercept $\theta_0$ and a slope $\theta_1$. The cost has a [slope in each parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). Both must be zero at the same time, giving two equations in two unknowns. With $d$ features there are $d + 1$ parameters, hence $d + 1$ equations. Matrices let us write and solve them all together.

Could a zero slope also be a maximum? Not here. The cost $J$ is [convex](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) for any data, so any point where the slope is zero is guaranteed to be the minimum. (The [full derivation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/) includes the proof.)

## The data as a matrix and a vector

A [matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) is a grid of numbers. Its size is written rows times columns: 5 rows and 2 columns is $5 \times 2$. A **vector** is a matrix with one column.

To set up the formula, split the data into two pieces.

The times go into the vector $y$, one entry per delivery: size $5 \times 1$. For $n$ rows in general, $y$ is $n \times 1$.

The features go into $X$, the **design matrix**: one row per delivery, one column per feature. Distance alone would make $X$ five rows by one column, but it gets a second column of ones (explained in the next section).

Any table splits this way. Consider $n$ students with hours studied (5, 8, 20, ...) and CGPA, a grade average (5, 7.5, 8, ...). Which is the [independent variable](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)? Hours studied: it goes into $X$. CGPA depends on the hours: it is the [dependent variable](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), and goes into $y$.

```figure
data
The five deliveries as dots, alongside the matrix X and the vector y, with the fourth delivery marked in all three.
```

The figure already shows a column labelled x0, filled with ones. That column is the subject of the next section.

## The column of ones

The [hypothesis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) for one feature is $\hat{y} = \theta_0 + \theta_1 x$. This is a weighted sum of the inputs, but $\theta_0$ multiplies nothing. The fix is a feature [$x_0$ equal to 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) in every row. Then $\theta_0 \times 1 = \theta_0$, and the prediction is unchanged.

With this column in place, $X$ is $n \times 2$ and the parameter vector $\theta$ is $2 \times 1$, with entries $\theta_0$ and $\theta_1$.

### The matrix product

Quick reminder: the entry of a [matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $AB$ is a row of $A$ paired with a column of $B$, multiplied element by element and added (a [dot product](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). For $AB$ to work, $A$ needs as many columns as $B$ has rows. An $n \times m$ matrix times an $m \times p$ matrix gives an $n \times p$ result: the inner sizes match, the outer sizes stay.

$$
\begin{aligned}
&\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
\begin{bmatrix} 5 \\ 6 \end{bmatrix} \\
&= \begin{bmatrix}
1 \times 5 + 2 \times 6 \\
3 \times 5 + 4 \times 6
\end{bmatrix} \\
&= \begin{bmatrix} 17 \\ 39 \end{bmatrix}
\end{aligned}
$$

Now apply this to the deliveries. $X$ is $5 \times 2$ and $\theta$ is $2 \times 1$, so the product is $5 \times 1$, the same size as $y$. It gives one prediction per delivery:

$$
\hat{y} = X\theta
$$

Row 4 of $X$ is (1, 4). Its product with $\theta$ gives $\theta_0 + 4\theta_1$, the prediction for 4 km. For a single row $i$ written as a column $x^{(i)}$, the prediction is [$\theta^T x^{(i)}$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), a single number.

```figure
product
X times theta giving one prediction per row, with row 4 marked and the matching inner sizes shown.
```

Writing all predictions as one matrix product, instead of looping over rows and features, is called **vectorization**. It makes equations shorter and code faster: a matrix library runs the product in optimised native code, with no Java or Python loop over rows and features.

## From one feature to many

Real data has many features, so $X$ grows wide. It has the column $x_0$ of ones, then $d$ feature columns, each with its own $\theta$. The sizes are:

- $X$: $n \times (d + 1)$
- $\theta$: $(d + 1) \times 1$
- $X\theta$: $n \times 1$

(You will often see these written loosely as $n \times d$ and $d \times 1$, with the ones column left unsaid.)

Written entry by entry, the prediction for row $i$ is:

$$
h_\theta(x^{(i)})
= \sum_{j=0}^{d} \theta_j x_j^{(i)}
$$

Here $h_\theta(x^{(i)})$ is the prediction for row $i$, the same as entry $i$ of $\hat{y}$. The index $j$ runs over the columns, the independent variables: for the students example, that might be hours studied in the library, classes attended, assignments solved. The raised $(i)$ runs over rows, the observations: one student each. It is an index, not a power.

```figure
sizes
The wide block X, the short column theta, and the tall column y-hat, with row i and column j marked.
```

## A tiny example: three rows, two unknowns

Before bringing in the cost function, it helps to see what happens when you try to solve $X\theta = y$ directly. Take three rows with $x_1$ of 5, 3, 2 and $y$ of 6, 8, 9. The matrix $X$ and the vector $y$ are known; $\theta$ is not. There are two parameters, because one feature plus the intercept gives two columns.

$$
\begin{bmatrix}
1 & 5 \\ 1 & 3 \\ 1 & 2
\end{bmatrix}
\begin{bmatrix}
\theta_0 \\ \theta_1
\end{bmatrix}
= \begin{bmatrix}
6 \\ 8 \\ 9
\end{bmatrix}
$$

Multiplied out, this is one equation per row:

$$
\begin{aligned}
\theta_0 + 5\theta_1 &= 6 \\
\theta_0 + 3\theta_1 &= 8 \\
\theta_0 + 2\theta_1 &= 9
\end{aligned}
$$

Subtract the second from the first to remove $\theta_0$: $2\theta_1 = -2$, so $\theta_1 = -1$. Then $\theta_0 = 6 + 5 = 11$. The third equation, not used yet, agrees: $11 - 2 = 9$. That only works because these three points happen to lie on one line.

Usually, when there are more equations than unknowns, the equations contradict each other. The five deliveries do not lie on one line, so no $\theta$ satisfies all five equations at once. The aim, then, is the $\theta$ with the lowest cost, in place of an exact solution.

## The cost in matrix form

The cost function is:

$$
J(\theta) = \frac{1}{2n}
\sum_{i=1}^{n}
\bigl( h_\theta(x^{(i)}) - y^{(i)} \bigr)^2
$$

The vector $X\theta - y$ holds the gap of every row: prediction minus actual. This is the residual (actual minus prediction, [as defined earlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)) with its sign turned. Since squaring removes the difference, the cost comes out the same either way. The post on [the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) takes the gap as actual minus prediction; this one takes prediction minus actual, to match the order in $X\theta - y$.

The sum of squared gaps equals the gap vector's dot product with itself. A dot product can be written as a matrix product: a row times a column. To turn one copy of the gap vector into a row, take its **transpose**. The transpose $A^T$ swaps rows and columns:

$$
\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}^T
= \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}
$$

The transpose of a column is a row, so:

$$
J(\theta) = \frac{1}{2n}
(X\theta - y)^T (X\theta - y)
$$

The sizes confirm this works: $1 \times n$ times $n \times 1$ gives $1 \times 1$, a single number.

To see it concretely, take the flat line that predicts 7 minutes for every delivery. Its gaps are 3, 4, 0, $-4$, $-3$, and their squares 9, 16, 0, 16, 9 add up to 50. So $J = 50 / (2 \times 5) = 5$.

```figure
cost
The flat line's gaps, their squares, and the cost J equal to 5.
```

## The formula, step by step

The [full derivation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/), with every line of algebra and its reason, is in a separate post. What follows here are the main steps.

### Step 1: multiply out the brackets

Move $2n$ to the left to keep it out of the way:

$$
\begin{aligned}
2n\, J(\theta)
&= (X\theta - y)^T (X\theta - y) \\
&= \theta^T X^T X \theta - y^T X \theta \\
&\quad - \theta^T X^T y + y^T y \\
&= \theta^T X^T X \theta \\
&\quad - 2\theta^T X^T y \\
&\quad + y^T y
\end{aligned}
$$

The rule used is $(AB)^T = B^T A^T$: the order reverses. So $(X\theta)^T = \theta^T X^T$. After that, the expansion works like $(a - b)(a - b)$. The two middle terms, $y^T X\theta$ and $\theta^T X^T y$, are each $1 \times 1$, and each is the transpose of the other. A single number is its own transpose, so the two terms are equal and merge into $2\theta^T X^T y$.

### Step 2: the slope

The vector $\partial J / \partial \theta$ holds the [slope of $J$ in each parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), with the other parameters held still. Each term in $2n\,J$ behaves like its one-variable counterpart:

| Term | Slope |
| --- | --- |
| $\theta^T X^T X \theta$, like $a\theta^2$ | $2X^T X\theta$, like $2a\theta$ |
| $\theta^T X^T y$, like $b\theta$ | $X^T y$, like $b$ |
| $y^T y$, a constant | 0 |

The first row's rule requires that the matrix in the middle equals its own transpose. $X^T X$ always does. Putting the terms together and dividing by $2n$, the 2 cancels:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta}
&= \frac{1}{n}
\bigl( X^T X \theta - X^T y \bigr) \\
&= \frac{1}{n}
X^T (X\theta - y)
\end{aligned}
$$

### What those sums mean

The expression $X^T(X\theta - y)$ has a concrete reading. For the five deliveries, $X^T$ has two rows: a row of ones and a row of distances. So the product computes two sums: the gaps added plainly, and the gaps each multiplied by its distance then added.

Consider the flat line ($\hat{y} = 7$, that is, $\theta_0 = 7$ and $\theta_1 = 0$). The gaps are 3, 4, 0, $-4$, $-3$. Their plain sum is 0 and the distance-weighted sum is $-20$. Divided by $n = 5$, the two slopes of $J$ are 0 and $-4$. The slope in $\theta_1$ is negative, which means raising $\theta_1$ lowers the cost.

Now take the best line, $\hat{y} = 1 + 2x$. The gaps are $-1$, 2, 0, $-2$, 1. Both sums are 0, and both slopes of $J$ are 0.

```figure
zero
The two sums for the flat line and the best line, showing that both sums reach zero at the best line.
```

### Step 3: set the slope to zero

The factor $1/n$ drops out when the left side is zero. The result is called the **normal equation**:

$$
X^T X \theta = X^T y
$$

### Step 4: solve for theta

To get $\theta$ alone, undo the multiplication by $X^T X$. That requires an inverse.

The **inverse** of a square matrix $A$ is the matrix $A^{-1}$ satisfying $A^{-1} A = I$, where $I$ is the identity matrix: ones on the diagonal, zeros elsewhere. Multiplying by $I$ changes nothing, like multiplying a number by 1.

Only square matrices can have an inverse, and [not all of them do](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/). The matrix $X$ itself is usually not square. But $X^T X$ always is: its size is $(d + 1) \times (d + 1)$.

For a $2 \times 2$ matrix (this size only; for [other sizes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/), a different method is needed):

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1}
= \frac{1}{ad - bc}
\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

Swap the diagonal pair, change the sign of the other two, and divide by $ad - bc$. (This $d$ is a matrix entry, not the number of features.) The quantity $ad - bc$ is the **determinant**. If it is 0, division is impossible and no inverse exists.

Multiply both sides of the normal equation on the left by $(X^T X)^{-1}$. The left side becomes $I\theta = \theta$:

$$
\theta = (X^T X)^{-1} X^T y
$$

This is the closed form solution. It requires that $X^T X$ has an inverse (more on when it does not, later). One product gives the whole parameter vector, $\theta_0$ through $\theta_d$. Put in $X$ and $y$, and nothing else is needed.

## Worked example: the five deliveries

**Step 1.** Form $X^T X$. However many rows there are, the result is $2 \times 2$. Its entries are: the number of rows (5), the sum of distances (15, appearing twice), and the sum of squared distances (55).

$$
X^T X = \begin{bmatrix}
5 & 15 \\ 15 & 55
\end{bmatrix}
$$

**Step 2.** Form $X^T y$. The first entry is the sum of times, $4 + 3 + 7 + 11 + 10 = 35$. The second is the sum of distance times time: $4 + 6 + 21 + 44 + 50 = 125$.

**Step 3.** Invert. The determinant is $5 \times 55 - 15 \times 15 = 275 - 225 = 50$. Swap 5 and 55, change the sign of both 15s, and divide every entry by 50:

$$
(X^T X)^{-1} = \begin{bmatrix}
1.1 & -0.3 \\ -0.3 & 0.1
\end{bmatrix}
$$

**Step 4.** Multiply by $X^T y$:

$$
\begin{aligned}
\theta_0 &= 1.1 \times 35 \\
&\quad - 0.3 \times 125 = 1 \\
\theta_1 &= -0.3 \times 35 \\
&\quad + 0.1 \times 125 = 2
\end{aligned}
$$

The best line is $\hat{y} = 1 + 2x$, with cost $J = 1$. The same answer as in the earlier posts on [the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/).

```figure
steps
The four steps drawn, one product at a time, ending with theta 0 equal to 1 and theta 1 equal to 2.
```

## Try it: drag the dots

The demo below shows the five deliveries with the fitted line and the gaps. Drag a dot up or down (or tap it and use "down" and "up") to change its time in whole minutes, from 0 to 14. The formula runs again on every change, and the display updates the intercept, slope, cost $J$, the sum of $y$, and the sum of $x$ times $y$.

It starts at intercept 1, slope 2, $J = 1$, with sums 35 and 125.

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
addListener(canvas, 'touchcancel', release);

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

Moving a dot changes only $X^T y$, because $X^T X$ and its inverse depend on the distances alone. Try setting the times to 2, 3, 4, 5, 6: those are the numbers of the salary example worked out next, and the demo draws its line.

## Worked example: experience and salary

Five employees have 1, 2, 3, 4, 5 years of experience and salaries of 2, 3, 4, 5, 6 lakh rupees a year (1 lakh = 100,000). Experience is the independent variable; salary is what we want to estimate.

The years are the same numbers as the distances of the deliveries (1 through 5), so $X^T X$ and its inverse are already computed. Before looking at the answer, work out $X^T y$ and $\theta$ yourself.

$X^T y$ has entries $2 + 3 + 4 + 5 + 6 = 20$ and $2 + 6 + 12 + 20 + 30 = 70$. Then:

$$
\begin{aligned}
\theta_0 &= 1.1 \times 20 \\
&\quad - 0.3 \times 70 = 1 \\
\theta_1 &= -0.3 \times 20 \\
&\quad + 0.1 \times 70 = 1
\end{aligned}
$$

The line is salary $= 1 +$ years. The data is exactly linear: it starts from 1, and each year adds 1. Every row fits perfectly, so $J = 0$.

```figure
salary
The product computed in a different order: the 2 by 5 matrix from X alone, times the salary vector, giving the same theta.
```

The figure multiplies in a different order: it forms $(X^T X)^{-1} X^T$ first, a $2 \times 5$ matrix built from $X$ alone, and then multiplies by $y$. The result is the same $\theta$, because the grouping of a matrix product may change but the order of the factors may not. The two rows of that $2 \times 5$ matrix are weights on the five salaries. Row 1: $0.8, 0.5, 0.2, -0.1, -0.4$, giving $1.6 + 1.5 + 0.8 - 0.5 - 2.4 = 1$. Row 2: $-0.2, -0.1, 0, 0.1, 0.2$, giving $-0.4 - 0.3 + 0 + 0.5 + 1.2 = 1$.

### Two common questions

*Is all the training data used together in one equation?* Yes. Every training row is inside $X$ and $y$.

*So nothing is repeated, just one calculation?* Yes. No starting value, no setting to tune. The result is exact (up to the computer's floating-point rounding), because it comes from the condition "slope is zero" itself. Exact here means the lowest cost possible for a line, not that the line passes through every point.

## When the formula cannot be used

The formula requires $(X^T X)^{-1}$ to exist. A square matrix whose determinant is 0 is called **singular**: it has no inverse. For example, the matrix with rows (1, 2) and (2, 4) has determinant $1 \times 4 - 2 \times 2 = 0$, because the second row is twice the first.

The matrix to check is $X^T X$, not $X$. There are two causes.

### A redundant feature

A column is [redundant](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) when it can be worked out as a weighted sum of the other columns, the ones column included. Suppose $x_1$ is the distance in km and $x_2$ is twice the distance. Then the line $1 + 2x_1 + 0x_2$ and the line $1 + 0x_1 + 1x_2$ give the same five predictions. Weight can be moved from $x_1$ to $x_2$, half as much, with no prediction changing. Endlessly many $\theta$ share the lowest cost, so no formula can name "the" best one.

```figure
singular
A singular 2 by 2 matrix, and the table with the redundant column x2 equal to twice x1.
```

The cure is to remove the redundant column. Only weighted sums count: $x^2$ is computed from $x$ too, but it is allowed when $x$ takes at least three different values.

This is about independence between columns. [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) is about independence between rows, a different thing.

There is also a subtler version: columns that nearly repeat each other. An inverse exists, but the determinant is close to 0, and small changes in the data or in rounding move $\theta$ a lot.

### Too few rows

When there are fewer rows than parameters ($n < d + 1$), $X^T X$ is always singular. With one delivery and two parameters, every line through that dot has cost 0. For the row (1, 4), $X^T X$ has rows (1, 4) and (4, 16), with determinant $1 \times 16 - 4 \times 4 = 0$.

Having at least as many rows as parameters is necessary, but not enough by itself: a redundant column still breaks it. In practice, $n$ is far larger than $d$. Keeping the number of features in check is part of [feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/). When columns outnumber rows, the problem is called ["small n, large p"](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/), where the curse of dimensionality is felt most.

### The pseudo inverse

When $X^T X$ is singular and the columns have to stay, there is a fallback. The **pseudo inverse** of $X$ takes the place of the whole expression $(X^T X)^{-1} X^T$, not only of the inverse part. It exists for every matrix. When $(X^T X)^{-1}$ does exist, the pseudo inverse equals $(X^T X)^{-1} X^T$. Otherwise, among all $\theta$ with the lowest cost, it gives the one whose entries have the smallest sum of squares. The data is not changed.

On the redundant-column example above, the pseudo inverse gives $\theta = (1, 0.4, 0.8)$: $0.4x_1 + 0.8 \times 2x_1 = 2x_1$, the same predictions of 3, 5, 7, 9, 11.

In Python, `@` is the matrix product and `.T` the transpose:

```python
import numpy as np
theta = np.linalg.inv(X.T @ X) @ X.T @ y   # the formula as written
theta = np.linalg.pinv(X) @ y              # the pseudo inverse
```

In practice, nobody types the formula by hand. [scikit-learn's `LinearRegression`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/) finds the same lowest-cost $\theta$ directly, by a route that never forms the inverse. The work is in choosing the right method.

## When it costs too much

The formula has two expensive parts.

**Forming $X^T X$** takes about $n \times d^2$ multiplications. With 500 rows and 20 features, that is about 200,000. It grows in step with the number of rows: 5 million rows, a common size for real data, still with 20 features, means about 2 billion multiplications.

**Inverting** takes about $d^3$ steps, regardless of how many rows there are. The usual method clears $d$ columns; clearing one changes up to $d$ rows, each with $d$ numbers. (Exactly $d + 1$ in place of $d$, which makes no difference at these sizes.)

| Features $d$ | $X^T X$ entries | Inversion steps |
| --- | --- | --- |
| 20 | 400 | 8,000 |
| 1,000 | 1 million | 1 billion |
| 100,000 | 10 billion | $10^{15}$ |

At 100,000 features, $X^T X$ alone is 80 GB at 8 bytes per number. Inverting it would take a long time even on a powerful computer.

Some texts say the inverse takes about $n^3$ steps. There, $n$ means the size of the matrix being inverted. In our notation, that size is set by the features, not the rows: many features make the inverse slow, while many rows only make $X^T X$ slower to form.

The closed form suits a modest number of features. With very many, the parameters are found [step by step](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) instead. The [comparison post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) discusses how to choose.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $n$, $d$ | "n", "d": number of rows, number of features |
| $X$ | "capital X": the design matrix, $n \times (d+1)$, first column ones |
| $\theta$ | "theta": the vector of parameters, $(d+1) \times 1$ |
| $y$, $\hat{y}$ | "y", "y hat": the true values, the predictions, both $n \times 1$ |
| $x_j^{(i)}$ | "x j of row i": feature $j$ of row $i$ |
| $J(\theta)$ | "J of theta": the cost, half the mean squared gap |
| $A^T$ | "A transpose": rows turned into columns |
| $A^{-1}$ | "A inverse": undoes multiplying by $A$ |
| $I$ | "the identity": ones on the diagonal, zeros elsewhere |
| $\partial J / \partial \theta$ | "partial J by theta": the slope of the cost in each parameter |

## What to remember

- The slope of $J$ is set to zero and solved for $\theta$. The result is exact, uses all the data together, and nothing is repeated.
- $X$ is $n \times (d + 1)$, with the first column all ones. $X\theta$ gives the vector of predictions.
- The normal equation is $X^T X \theta = X^T y$. Its solution is $\theta = (X^T X)^{-1} X^T y$.
- $X^T X$ must have an inverse: no redundant columns, and at least as many rows as parameters (in practice, many more). Otherwise, remove features or use the pseudo inverse.
- The inverse costs about $d^3$ steps, so the formula suits a modest number of features.

## Test yourself

1. Three rows, $x$ of 1, 2, 3 and $y$ of 2, 4, 6. Find $X^T X$, its inverse, $X^T y$, and $\theta$.

2. The fifth delivery took 15 minutes instead of 10. Using the inverse already found for the deliveries, what is the new best line?

3. The line $\hat{y} = 2 + x$ on the five deliveries. What are the gaps, the two sums in $X^T(X\theta - y)$, the two slopes of $J$, and which way should each parameter move?

4. Closed form or another method? (a) 2,000 rows, 10 features. (b) A million rows, 200,000 features. (c) One column with a price in rupees and another with the same price in paise (100 paise = 1 rupee).

5. A table with 8 rows and 12 features. Why does the formula fail, and what helps?

6. Draw from memory the blocks $X$, $\theta$ and $y$ for $n$ rows and $d$ features, with sizes, and mark the column of ones.

> **Answers.**
>
> 1. $X^T X$ has rows (3, 6) and (6, 14). Determinant: $42 - 36 = 6$. Inverse: rows $(14, -6)$ and $(-6, 3)$, each divided by 6. $X^T y = (12, 28)$. $\theta_0 = (168 - 168)/6 = 0$. $\theta_1 = (-72 + 84)/6 = 2$. The line is $\hat{y} = 2x$.
>
> 2. $X^T y$ becomes $(40, 150)$. $\theta_0 = 1.1 \times 40 - 0.3 \times 150 = -1$. $\theta_1 = -0.3 \times 40 + 0.1 \times 150 = 3$. The line is $\hat{y} = 3x - 1$.
>
> 3. Gaps: $-1, 1, -2, -5, -3$. Plain sum: $-10$. Distance-weighted sum: $-40$. Divided by 5: slopes $-2$ and $-8$. Both negative, so raise both $\theta_0$ and $\theta_1$.
>
> 4. (a) Closed form: $X^T X$ is $11 \times 11$. (b) Gradient descent: the inverse would take about $200{,}000^3 = 8 \times 10^{15}$ steps. (c) Redundant columns ($X^T X$ is singular): drop one column, or use the pseudo inverse.
>
> 5. There are 13 parameters but only 8 rows, so $X^T X$ is $13 \times 13$ and singular. Use fewer features, get more rows, or use the pseudo inverse.
>
> 6. A wide block $X$, size $n \times (d + 1)$, first column ones. A short column $\theta$, size $(d + 1) \times 1$. A tall column $y$, size $n \times 1$.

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
