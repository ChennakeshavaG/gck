---
title: "[Draft] The dot product and inner products"
date: 2026-11-21
description: "How the dot product turns two vectors into one number, the three conditions that make any such product an inner product, how a symmetric positive definite matrix gives a new one, and how length comes from it."
---

An inner product takes two vectors and gives one number. The dot product is the one met at school, and machine learning uses it constantly: a linear model's prediction $\theta^\top x$ is the dot product of its weights with a row's features ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). An inner product gives a norm, the length of a vector from the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/), and from it come angles and projections.

## The dot product, worked

Before reading on, work out the dot product of $x = \hat i + \hat j$ and $y = \hat i - 2\hat j$. Here $\hat i$ and $\hat j$, said "i hat" and "j hat", are the unit vectors along the two axes ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)).

> **Answers.**
>
> $$
> \begin{aligned}
> &x \cdot y \\
> &= \hat i \cdot \hat i - 2\,\hat i \cdot \hat j + \hat j \cdot \hat i - 2\,\hat j \cdot \hat j \\
> &= 1 - 0 + 0 - 2 = -1
> \end{aligned}
> $$
>
> The mixed products are 0 because the axes are perpendicular, and $\hat i \cdot \hat i = \hat j \cdot \hat j = 1$. What is left is the $\hat i$ parts multiplied, plus the $\hat j$ parts multiplied.

The same vectors written as columns give the same number by matrix multiplication. $x^\top$, said "x transpose", is $x$ turned into a row ([the transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)), and a row times a column is one number.

```figure
xty
The row x transpose times the column y: first entry with first entry, second with second, then add. The total, −1, is the dot product found above.
```

The first form is the vector notation, $x \cdot y$; the second is the matrix notation, $x^\top y$. For any two vectors with the same number $n$ of entries:

$$
\begin{aligned}
x^\top y &= x_1 y_1 + x_2 y_2 \\
&\quad + \dots + x_n y_n \\
&= \sum_{i=1}^{n} x_i y_i
\end{aligned}
$$

$x_i$ is entry $i$ of $x$, and $\sum_{i=1}^{n}$, said "the sum for i from 1 to n", adds the term after it for $i = 1, 2, \dots, n$. Vectors with different numbers of entries have no dot product.

## Why code uses the matrix form

Algorithms write the dot product as $x^\top y$. In either notation it is one loop over the entries: $n$ multiplications and $n - 1$ additions.

```js
// The dot product: one loop, one running sum.
function dot(x, y) {
  let sum = 0;
  for (let i = 0; i < x.length; i++) sum += x[i] * y[i];
  return sum;
}

dot([1, 1], [1, -2]); // -1
```

The gain of the matrix form is that many dot products become one matrix product: with the rows of a data set stacked in a matrix $X$, $X\theta$ is every row's prediction at once. Libraries run such products in compiled code that handles many entries per step, far faster than a hand-written loop; such code is called **vectorised**. $x^\top y$ comes back in nearly every later topic.

## What makes an inner product

The dot product is one way to multiply two vectors into a number; three conditions decide which other ways also give sensible lengths and angles. An operation that takes two vectors $x, y$ of a vector space $V$ and gives a real number, written $\langle x, y \rangle$ and said "the inner product of x and y", is an **inner product** when it is bilinear (the first two lines), symmetric (the third) and positive definite (the fourth):

$$
\begin{aligned}
\langle \lambda x + \psi z, y \rangle &= \lambda \langle x, y \rangle \\
&\quad + \psi \langle z, y \rangle \\
\langle x, y \rangle &= \langle y, x \rangle \\
\langle x, x \rangle &> 0 \ \text{ if } x \neq 0
\end{aligned}
$$

$\lambda$ and $\psi$ (said "lambda" and "psi") are any real numbers, and $x, y, z$ any vectors of $V$.

- **Bilinear** means linear in each slot while the other is held fixed: scaling a vector scales the result, and a sum splits into a sum. The line above shows the first slot; with symmetry the second follows. With the dot product, $(2,2) \cdot (1,-2) = -2$, which is $2 \times (-1)$.
- **Symmetric** means the order does not matter. A symmetric matrix is one equal to its own transpose, $A^\top = A$; the two meet below.
- **Positive definite** means a vector times itself is positive unless the vector is zero. The zero vector always gives 0, because bilinearity gives $\langle 0, 0 \rangle = 0 \cdot \langle 0, 0 \rangle$.

A vector space together with an inner product, written $(V, \langle \cdot, \cdot \rangle)$, is an **inner product space**.

With $e_1 = (1, 0)$ and $e_2 = (0, 1)$, the standard basis vectors of $\mathbb{R}^2$, each of these products breaks one condition and only that one:

- $(x_1y_1)^2 + (x_2y_2)^2$ is not bilinear: doubling $x$ multiplies it by 4.
- $x_1y_1 + x_1y_2 + x_2y_2$ is not symmetric: $\langle e_1, e_2 \rangle = 1$ but $\langle e_2, e_1 \rangle = 0$.
- $x_1y_1 - x_2y_2$ is not positive definite: $\langle e_2, e_2 \rangle = -1$.

A related word, **positive semi-definite**, allows $\langle x, x \rangle = 0$ for a non-zero $x$ ($\ge 0$ in place of $> 0$); that is not enough for an inner product, since a non-zero vector would then have length 0.

Sort these products on $\mathbb{R}^2$: which are inner products? (a) $2x_1y_1 + 5x_2y_2$. (b) $x_1y_1 + x_2y_2 + 1$. (c) $x_1y_1$.

> **Answers.**
>
> (a) Yes: bilinear, symmetric, and $2x_1^2 + 5x_2^2 > 0$ unless $x = 0$. (b) No: doubling $x$ does not double it, so it is not bilinear. (c) No: it is not positive definite, since $\langle e_2, e_2 \rangle = 0$ with $e_2 \neq 0$.

## The dot product as a shadow

Shine a light straight down onto the line through $x$: $y$ casts a shadow on that line, and $x^\top y$ is the length of $x$ times the length of that shadow.

```figure
shadow
Two pairs on the same scale. Left: the dot product, 4, is the length of x, √5 or about 2.24, times the shadow, 1.79. Right: the shadow falls behind the start of x, so the dot product is negative, −1.
```

The shadow's length carries a sign: positive when it falls along $x$, negative when it falls behind, and zero when $y$ is perpendicular to $x$ (angles are the subject of [post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/)). The point where the shadow ends is the **projection** of $y$ on $x$:

$$
\operatorname{proj}_x y = \frac{x^\top y}{x^\top x}\, x
$$

$\operatorname{proj}_x y$, said "the projection of y on x", is a vector along $x$. For the left pair it is $\tfrac45(2, 1) = (1.6, 0.8)$. The picture holds because $y$ splits into its projection $p$ plus a drop $r$ that is perpendicular to $x$, so $x^\top r = 0$ and $x^\top y = x^\top p$. The proof of the Cauchy-Schwarz inequality ([post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/)) and the Gram-Schmidt process ([post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/)) both use this projection.

In the demo, $x = (2, 1)$ stays fixed and $y$ moves: drag its orange tip, or tap a point to put it there. Find a place for $y$ where $x^\top y$ is 0, and one where it is negative.

```js canvas title="Move y and watch its shadow" size=340x380 hide-code
// x = (2, 1) is fixed. The reader moves y by dragging its tip or by
// tapping a point. The demo draws the shadow of y on the line of x
// and writes the dot product, the shadow's length and the projection.
var XV = [2, 1];
var y = [1, 2];
// Colours chosen for the dark canvas: x white, y orange, shadow blue.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
// The plot: from -3 to 3 across and -2.5 to 3 up, 50 px a unit.
var PL = 20, PT = 16, S = 50;
var PR = PL + 6 * S, PB = PT + 5.5 * S;
function X(v) { return PL + (v + 3) * S; }
function Y(v) { return PT + (3 - v) * S; }
function fromPx(px, py) {
  // Snap to halves so the numbers stay short.
  var a = Math.round(((px - PL) / S - 3) * 2) / 2;
  var b = Math.round((3 - (py - PT) / S) * 2) / 2;
  return [Math.max(-3, Math.min(3, a)), Math.max(-2.5, Math.min(3, b))];
}
// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x0, y0, x1, y1, colour) {
  var a = Math.atan2(y1 - y0, x1 - x0);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 10 * Math.cos(a - 0.4), y1 - 10 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 10 * Math.cos(a + 0.4), y1 - 10 * Math.sin(a + 0.4));
  ctx.fill();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // Grid at whole numbers, then the axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  var i;
  for (i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(X(i), PT); ctx.lineTo(X(i), PB); ctx.stroke(); }
  for (i = -2; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(PL, Y(i)); ctx.lineTo(PR, Y(i)); ctx.stroke(); }
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0)); ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB); ctx.stroke();
  // The line through x, dashed, across the whole plot.
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(X(-3), Y(-1.5)); ctx.lineTo(X(3), Y(1.5)); ctx.stroke();
  // The projection p = (x.y / x.x) x, and the drop from y to p.
  var d = XV[0] * y[0] + XV[1] * y[1];
  var t = d / 5;
  var p = [t * XV[0], t * XV[1]];
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(X(y[0]), Y(y[1])); ctx.lineTo(X(p[0]), Y(p[1])); ctx.stroke();
  ctx.setLineDash([]);
  // The shadow, thick and blue, from the origin to p.
  ctx.strokeStyle = ONE; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(p[0]), Y(p[1])); ctx.stroke();
  arrow(X(0), Y(0), X(XV[0]), Y(XV[1]), TEXT);
  if (y[0] !== 0 || y[1] !== 0) arrow(X(0), Y(0), X(y[0]), Y(y[1]), MOVE);
  // The handle on the tip of y.
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(X(y[0]), Y(y[1]), 7, 0, Math.PI * 2); ctx.fill();
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = TEXT; ctx.fillText('x', X(XV[0]) + 6, Y(XV[1]) + 16);
  ctx.fillStyle = MOVE; ctx.fillText('y', X(y[0]) + 10, Y(y[1]) - 8);
  // The numbers under the plot.
  // Four lines, 20 px apart, so the last one ends inside the canvas.
  var base = PB + 18;
  ctx.fillStyle = MOVE;
  ctx.fillText('y = (' + fmt(y[0]) + ', ' + fmt(y[1]) + ')', 16, base);
  ctx.fillStyle = TEXT;
  // The zero vector has no angle, so it gets its own words.
  var zero = y[0] === 0 && y[1] === 0;
  ctx.fillText('x·y = ' + fmt(d) + (zero ? ': y is the zero vector' : d > 0 ? ': along x' : d < 0 ? ': behind' : ': at right angles'), 16, base + 20);
  ctx.fillStyle = ONE;
  ctx.fillText('shadow = ' + fmt(d) + ' / 2.24 = ' + fmt(d / Math.sqrt(5)), 16, base + 40);
  ctx.fillStyle = DIM;
  ctx.fillText('projection (' + fmt(p[0]) + ', ' + fmt(p[1]) + ')', 16, base + 60);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches && e.touches.length ? e.touches[0] : e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function inPlot(pos) { return pos.x >= PL && pos.x <= PR && pos.y >= PT && pos.y <= PB; }
var dragging = false, start = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  // A touch on the handle (a 44 px wide target) drags y and stops scrolling.
  if (Math.hypot(pos.x - X(y[0]), pos.y - Y(y[1])) < 22) {
    e.preventDefault(); dragging = true; return;
  }
  // Anywhere else the page still scrolls; a tap without movement places y.
  start = inPlot(pos) ? pos : null;
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var pos = getPos(e);
  y = fromPx(pos.x, pos.y);
  draw();
}
function release(e) {
  if (!e.changedTouches && e.type === 'mouseup' && Date.now() - lastTouch < 800) return;
  if (!dragging && start) {
    var pos = getPos(e);
    if (Math.hypot(pos.x - start.x, pos.y - start.y) < 10) { y = fromPx(pos.x, pos.y); draw(); }
  }
  dragging = false; start = null;
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
draw();
```

## Coordinates in another basis

An inner product can also be computed from coordinates in a basis other than the standard one. A refresher on coordinates ([Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/)): in the standard basis, also called the canonical or ordered basis, the point $(2, 1)$ is

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

and its coordinates are the multipliers: 2, the x coordinate, and 1, the y coordinate. Now take the basis $b_1 = (1, 1)$, $b_2 = (1, -1)$. It is a basis: neither vector is a multiple of the other, and two independent vectors span $\mathbb{R}^2$. Before looking, find the multipliers $c_1$ and $c_2$ with $(2, 1) = c_1 b_1 + c_2 b_2$.

```figure
coordsa
Matching the entries of c1 b1 + c2 b2 with (2, 1) gives two equations; adding them removes c2. On the plot, 3/2 of b1 and then 1/2 of b2 reach the point (2, 1).
```

In this basis the coordinates of $(2, 1)$ form the **coordinate vector** $\hat x = (\tfrac32, \tfrac12)$. This hat has nothing to do with the hat on $\hat i$.

## An inner product through a matrix

With coordinates, an inner product can be written with a matrix in the middle:

$$
\langle x, y \rangle = \hat x^\top A \hat y
$$

$\hat x$ and $\hat y$ are the coordinate vectors of $x$ and $y$ in a basis $b_1, \dots, b_n$, taken in that order (an ordered basis), and $A$ is a symmetric, positive definite matrix. Its entries are the inner products of the basis vectors, $a_{ij} = \langle b_i, b_j \rangle$, and bilinearity is what makes this work. For two vectors:

$$
\begin{aligned}
\langle x, y \rangle &= \langle \hat x_1 b_1 + \hat x_2 b_2, \\
&\qquad \hat y_1 b_1 + \hat y_2 b_2 \rangle \\
&= \textstyle\sum_{i} \sum_{j} \hat x_i \hat y_j \langle b_i, b_j \rangle \\
&= \hat x^\top A \hat y
\end{aligned}
$$

For the dot product in the basis $(1, 1), (1, -1)$: $b_1 \cdot b_1 = 2$, $b_1 \cdot b_2 = 0$ and $b_2 \cdot b_2 = 2$, so $A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$. A check with $x = (2, 1)$ and $\hat x = (\tfrac32, \tfrac12)$:

$$
\begin{aligned}
\hat x^\top A \hat x &= 2 \cdot \tfrac94 + 2 \cdot \tfrac14 \\
&= 5 = 2^2 + 1^2
\end{aligned}
$$

In the standard basis $\hat x = x$ and $e_i \cdot e_j$ is 1 when $i = j$ and 0 otherwise, so $A = I$ and $\hat x^\top A \hat y = x^\top y$: the dot product is the case $A = I$. $I$ qualifies: it is symmetric, and $a^\top I a = a_1^2 + a_2^2 > 0$ for $a \neq 0$.

The other way round, any symmetric positive definite matrix $A$ makes $\hat x^\top A \hat y$ an inner product: it is bilinear because matrix products are, symmetric because $A^\top = A$, and positive definite by the definition in the next section.

A matrix that is easy to reach for here is the basis vectors written as columns, $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$. It is symmetric; the next section tests whether it is positive definite.

## Testing a matrix for positive definite

A symmetric matrix $A$ is **positive definite** when $a^\top A a > 0$ for every non-zero vector $a$. To test it, write $a = (a_1, a_2)$, multiply out $a^\top A a$, and try to write the result as a sum of squares. Before the figure, guess whether the matrix of basis vectors passes. Step 1 is two row-into-column products; for the left matrix:

$$
\begin{aligned}
&a^\top A a \\
&= \begin{bmatrix} a_1 & a_2 \end{bmatrix} \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix} \\
&= a_1(a_1 + a_2) + a_2(a_1 - a_2)
\end{aligned}
$$

```figure
pdtest
The same three steps on two symmetric matrices. The difference first shows in step 2: the left result has a square taken away, the right one only adds squares. At a = (0, 1) the left gives −1, so it fails.
```

So the basis vectors written as columns give no inner product; in that basis the dot product's matrix is $2I$, found above. One vector with $a^\top A a \le 0$ is enough to show that a matrix is not positive definite. One vector with a positive result shows nothing: the test is about every non-zero $a$, which is why the squares are needed. For a $2 \times 2$ symmetric matrix there is a shortcut: it is positive definite exactly when its top left entry and its determinant are both positive. The left matrix has determinant $-2$, the right one $5$.

Why does step 2 of the right column prove that the value is positive for every non-zero $a$?

> **Answers.**
>
> A square is never negative, so the sum is at least 0. It is 0 only if every square is 0, which needs $a_1 = 0$ and $a_2 = 0$. So any non-zero $a$ gives a positive value.

## A second basis, and a new inner product

Take the basis $b_1 = (1, 1)$, $b_2 = (0, 1)$, and two vectors, $x = (2, 1)$ and $y = (1, 2)$.

```figure
coordsb
Two of b1 and then minus one b2 reach x = (2, 1); one b1 and one b2 reach y = (1, 2).
```

So $\hat x = (2, -1)$ and $\hat y = (1, 1)$. With $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$, which passed the test above, $\hat x^\top A \hat y$ is an inner product. Before the figure, work out its value, and the matrix of the dot product in this basis, whose entries are $b_i \cdot b_j$.

```figure
through
The same coordinates through two matrices: A gives 2, a value of a new inner product; the dot product's matrix gives 4, which is (2, 1)·(1, 2).
```

The second matrix, $\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, only rewrites the dot product in the new basis; $A$ defines another inner product on $\mathbb{R}^2$, so the same pair gets a different number. A space can carry any number of inner products, one for each symmetric positive definite matrix. In code:

```js
// An inner product through a matrix: xHat^T A yHat, using dot() above.
function inner(xHat, A, yHat) {
  const Ay = A.map(row => dot(row, yHat)); // row into column
  return dot(xHat, Ay);
}

inner([2, -1], [[2, 1], [1, 3]], [1, 1]); // 2: the new inner product
inner([2, -1], [[2, 1], [1, 1]], [1, 1]); // 4: the dot product
```

## Length from an inner product

An inner product gives a length, the norm it induces:

$$
\|x\| = \sqrt{\langle x, x \rangle}
$$

With the dot product this is the $L_2$ norm: $\|x\|^2 = x^\top x$, so $\|(2, 1)\| = \sqrt5$. With $A$ from the previous section and $\hat x = (2, -1)$, the sum of squares from the test is $1 + 4 + 2 = 7$, so the same vector has length $\sqrt7$. Now find the length of $y$, with $\hat y = (1, 1)$, under $A$.

> **Answers.**
>
> $(1 + 1)^2 + 1^2 + 2 \cdot 1^2 = 7$, so $\|y\| = \sqrt7$ under $A$, while $y \cdot y = 5$ gives $\sqrt5$ under the dot product.

A different inner product measures length differently, so the vectors of length 1 form a different shape. The picture uses $A$ with the standard basis, so there $\hat x = x$.

```figure
ellipse
The vectors of length 1 under two inner products, on the same axes, with A used in the standard basis. Under the dot product they form the unit circle. Under A they form an ellipse, drawn over the dashed unit circle: along the first axis length 1 is reached at 0.71, along the second at 0.58.
```

This norm has the three properties of a norm from [post 01](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/). Positive definiteness gives the third, bilinearity gives $\|\lambda x\| = |\lambda|\,\|x\|$, and the triangle inequality follows from the Cauchy-Schwarz inequality in the [next post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/).

## Symbols

| Symbol | Said, and means |
| --- | --- |
| $\hat i$, $\hat j$ | "i hat", "j hat": unit vectors along the axes |
| $x \cdot y$ | "x dot y": the dot product |
| $x^\top y$ | "x transpose y": the dot product, row times column |
| $\sum_{i=1}^{n}$ | "sum for i from 1 to n": add the terms for each $i$ |
| $\langle x, y \rangle$ | "inner product of x and y": any inner product |
| $V$ | a vector space |
| $\lambda$, $\psi$ | "lambda", "psi": any real numbers |
| $(V, \langle \cdot, \cdot \rangle)$ | an inner product space |
| $e_1$, $e_2$ | the standard basis vectors $(1, 0)$ and $(0, 1)$ |
| $\operatorname{proj}_x y$ | "projection of y on x": where the shadow of $y$ on $x$ ends |
| $b_1$, $b_2$ | the vectors of a chosen basis |
| $\hat x$ | "x hat": coordinates of $x$ in a chosen basis |
| $A$ | the matrix of an inner product |
| $a_{ij}$ | "a i j": entry $\langle b_i, b_j \rangle$ of $A$ |
| $\lVert x \rVert$ | "norm of x": $\sqrt{\langle x, x \rangle}$ |

## What to remember

- The dot product multiplies matching entries and adds: $x^\top y = \sum x_i y_i$. Code writes it $x^\top y$ so that many dot products become one fast matrix product.
- An inner product is bilinear, symmetric and positive definite. The dot product is one of infinitely many.
- $x^\top y$ is the length of $x$ times the signed length of the shadow of $y$ on $x$; the end of the shadow is the projection.
- In any basis, $\langle x, y \rangle = \hat x^\top A \hat y$ with $a_{ij} = \langle b_i, b_j \rangle$. In the standard basis the dot product has $A = I$.
- A symmetric $A$ is positive definite when $a^\top A a > 0$ for every non-zero $a$. One failing vector disproves it; proving it needs every vector, for example through squares.
- Every inner product gives a norm, $\|x\| = \sqrt{\langle x, x \rangle}$, and each draws its own unit circle.

## Test yourself

1. Work out $(3, -1, 2) \cdot (1, 4, 0)$, and write it as a row times a column.
2. Is $\begin{bmatrix} 3 & 1 \\ 1 & 1 \end{bmatrix}$ positive definite? Show it with squares.
3. Find the error: "$\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ is symmetric, and $a = (1, 0)$ gives $a^\top A a = 1 > 0$, so it is positive definite."
4. Sketch $x = (1, 1)$ and $y = (0, 2)$, draw the shadow of $y$ on $x$, and find the projection and $x^\top y$ from the picture.
5. Write a matrix that gives an inner product on $\mathbb{R}^2$ other than the dot product, and a pair of vectors for which it gives a different value.
6. From week 2, on coordinates: find the coordinates of $(3, 1)$ in the basis $(1, 1), (1, -1)$, then check that $\hat x^\top (2I) \hat x$ equals $3^2 + 1^2$.

> **Answers.**
>
> 1. $3 - 4 + 0 = -1$. As a row times a column: $\begin{bmatrix} 3 & -1 & 2 \end{bmatrix}$ times the column $(1, 4, 0)$.
> 2. Yes. $a^\top A a = 3a_1^2 + 2a_1a_2 + a_2^2$, which is $(a_1 + a_2)^2 + 2a_1^2$, positive unless $a_1 = a_2 = 0$.
> 3. One vector that passes proves nothing. $a = (1, -1)$ gives $1 - 4 + 1 = -2$, so the matrix is not positive definite (its determinant is $-3$).
> 4. $x^\top y = 2$ and $x^\top x = 2$, so the projection is $\tfrac22(1, 1) = (1, 1)$. The shadow has length $\sqrt2$, and $\sqrt2 \times \sqrt2 = 2$.
> 5. For example $\begin{bmatrix} 1 & 0 \\ 0 & 4 \end{bmatrix}$, which gives $x_1y_1 + 4x_2y_2$. For $x = y = (0, 1)$ it gives 4, while the dot product gives 1.
> 6. $c_1 + c_2 = 3$ and $c_1 - c_2 = 1$, so $\hat x = (2, 1)$. Then $2 \cdot 4 + 2 \cdot 1 = 10 = 9 + 1$.

## Figures

```html figure=xty
<svg viewBox="0 0 300 150" role="img" aria-label="The row x transpose, 1 and 1, times the column y, 1 and minus 2. First entries: 1 times 1 is 1. Second entries: 1 times minus 2 is minus 2. Added: minus 1.">
<style>.xty-hi { fill: var(--surface); stroke: var(--accent); } .xty-sum { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="16">x<tspan dy="-4">T</tspan><tspan dy="4">, a row</tspan></text>
<text class="fig-text" x="36.0" y="44" text-anchor="middle">1</text>
<text class="fig-text" x="60.0" y="44" text-anchor="middle">1</text>
<path class="fig-line" d="M25 32 H20 V49 H25 M71 32 H76 V49 H71"/>
<text class="fig-note" x="150" y="16">y, a column</text>
<rect class="xty-hi" x="27" y="31" width="18" height="18" rx="4" pointer-events="none"/>
<rect class="xty-hi" x="164" y="31" width="22" height="18" rx="4" pointer-events="none"/>
<text class="fig-text" x="175.0" y="44" text-anchor="middle">1</text>
<text class="fig-text" x="175.0" y="60" text-anchor="middle">−2</text>
<path class="fig-line" d="M164 32 H159 V65 H164 M186 32 H191 V65 H186"/>
<text class="fig-note" x="110" y="52" text-anchor="middle">times</text>
<path class="fig-line" d="M8 82 H292"/>
<text class="fig-note" x="8" y="100">first with first</text>
<text class="fig-text" x="150" y="100">1 × 1 = 1</text>
<text class="fig-note" x="8" y="118">second with second</text>
<text class="fig-text" x="150" y="118">1 × (−2) = −2</text>
<rect class="xty-sum" x="144" y="126" width="104" height="20" rx="4" pointer-events="none"/>
<text class="fig-note" x="8" y="140">add</text>
<text class="fig-text" x="150" y="140">x<tspan dy="-4">T</tspan><tspan dy="4">y = 1 − 2 = −1</tspan></text>
</svg>
```

```html figure=shadow
<svg viewBox="0 0 300 214" role="img" aria-label="Two panels on the same scale. Left: x is (2, 1), y is (1, 2); dropping y straight onto the line of x gives a shadow of length 1.79 along x, and x transpose y is 4, the length of x, 2.24, times 1.79. Right: x is (1, 1), y is (1, minus 2); the shadow falls behind the start of x, length minus 0.71, and x transpose y is minus 1, which is 1.41 times minus 0.71.">
<style>.shadow-ext { fill: none; stroke: var(--line); stroke-dasharray: 3 3; } .shadow-drop { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; } .shadow-v { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shadow-len { fill: none; stroke: var(--accent); stroke-width: 4; } .shadow-head { fill: var(--fg); }</style>
<defs><marker id="shadow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="shadow-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="shadow-ext" d="M11.5 130.3 L108.8 81.6"/>
<path class="shadow-len" d="M24 124 L88.0 92.0"/>
<path class="shadow-drop" d="M64 44 L88.0 92.0"/>
<path class="fig-line" d="M82.6 94.7 L80.0 89.3 L85.3 86.6"/>
<path class="shadow-v" d="M24 124 L104 84" marker-end="url(#shadow-arrow)"/>
<path class="shadow-v" d="M24 124 L64 44" marker-end="url(#shadow-arrow)"/>
<path class="shadow-ext" d="M171.6 118.4 L256.4 33.6"/>
<path class="shadow-len" d="M214 76 L194.0 96.0"/>
<path class="shadow-drop" d="M254 156 L194.0 96.0"/>
<path class="fig-line" d="M189.8 100.2 L194.0 104.5 L198.2 100.2"/>
<path class="shadow-v" d="M214 76 L254 36" marker-end="url(#shadow-arrow)"/>
<path class="shadow-v" d="M214 76 L254 156" marker-end="url(#shadow-arrow)"/>
<text class="fig-text" x="106" y="98">x</text>
<text class="fig-text" x="58" y="46" text-anchor="end">y</text>
<text class="fig-note" x="54" y="140">shadow</text>
<text class="fig-text" x="244" y="30" text-anchor="end">x</text>
<text class="fig-text" x="260" y="158">y</text>
<text class="fig-note" x="193" y="84" text-anchor="end">shadow</text>
<path class="fig-line" d="M150 10 V160"/>
<text class="fig-text" x="75" y="186" text-anchor="middle">x<tspan dy="-4">T</tspan><tspan dy="4">y = 4</tspan></text>
<text class="fig-note" x="75" y="204" text-anchor="middle">2.24 × 1.79 = 4</text>
<text class="fig-text" x="225" y="186" text-anchor="middle">x<tspan dy="-4">T</tspan><tspan dy="4">y = −1</tspan></text>
<text class="fig-note" x="225" y="204" text-anchor="middle">1.41 × (−0.71) = −1</text>
</svg>
```

```html figure=coordsa
<svg viewBox="0 0 300 170" role="img" aria-label="Left: a plot with the basis vectors b1 = (1, 1) and b2 = (1, minus 1) dashed, and a path from the origin: 3/2 of b1 to (1.5, 1.5), then 1/2 of b2 to the point (2, 1). Right: three steps. Match entries: c1 plus c2 equals 2, c1 minus c2 equals 1. Add: 2 c1 equals 3, c1 equals 3/2. Put back: c2 equals 2 minus 3/2, which is 1/2. Bottom: (2, 1) equals 3/2 b1 plus 1/2 b2.">
<style>.coordsa-b { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .coordsa-path { fill: none; stroke: var(--accent); stroke-width: 2; } .coordsa-head { fill: var(--accent); } .coordsa-bhead { fill: var(--muted); } .coordsa-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .coordsa-sum { fill: var(--surface); stroke: var(--accent); }</style>
<defs><marker id="coordsa-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsa-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="coordsa-barrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsa-bhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fig-line" d="M16 80 H137.8 M30 8 V137.2"/>
<path class="fig-line" d="M74 80 v3"/>
<text class="fig-note" x="74" y="94" text-anchor="middle">1</text>
<path class="fig-line" d="M118 80 v3"/>
<text class="fig-note" x="118" y="94" text-anchor="middle">2</text>
<path class="fig-line" d="M30 36 h-3"/>
<text class="fig-note" x="24" y="40" text-anchor="end">1</text>
<path class="coordsa-b" d="M30 80 L74 124" marker-end="url(#coordsa-barrow)"/>
<path class="coordsa-path" d="M30 80 L96.0 14.0" marker-end="url(#coordsa-arrow)"/>
<path class="coordsa-b" d="M30 80 L74 36"/>
<path class="coordsa-path" d="M96.0 14.0 L118 36"/>
<circle class="coordsa-pt" cx="118" cy="36" r="3.5"/>
<text class="fig-note" x="60" y="64">b<tspan dy="3">1</tspan></text>
<text class="fig-note" x="80" y="128">b<tspan dy="3">2</tspan></text>
<text class="fig-note" x="52" y="28" text-anchor="end">3/2 b<tspan dy="3">1</tspan></text>
<text class="fig-note" x="104.0" y="18.0">1/2 b<tspan dy="3">2</tspan></text>
<text class="fig-text" x="114" y="54" text-anchor="end">(2, 1)</text>
<path class="fig-line" d="M160 8 V136"/>
<text class="fig-note" x="168" y="18">1  match entries</text>
<text class="fig-note" x="168" y="34">c<tspan dy="3">1</tspan><tspan dy="-3"> + c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 2</tspan></text>
<text class="fig-note" x="168" y="50">c<tspan dy="3">1</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
<text class="fig-note" x="168" y="70">2  add, c<tspan dy="3">2</tspan><tspan dy="-3"> cancels</tspan></text>
<text class="fig-text" x="168" y="86">2c<tspan dy="3">1</tspan><tspan dy="-3"> = 3, c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 3/2</tspan></text>
<text class="fig-note" x="168" y="106">3  put back</text>
<text class="fig-text" x="168" y="122">c<tspan dy="3">2</tspan><tspan dy="-3"> = 2 − 3/2 = 1/2</tspan></text>
<rect class="coordsa-sum" x="60" y="144" width="180" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="150" y="159" text-anchor="middle">(2, 1) = 3/2 b<tspan dy="3">1</tspan><tspan dy="-3"> + 1/2 b</tspan><tspan dy="3">2</tspan></text>
</svg>
```

```html figure=pdtest
<svg viewBox="0 0 300 214" role="img" aria-label="Two columns, one per matrix, three steps lined up. Left matrix 1, 1; 1, minus 1. Right matrix 2, 1; 1, 3. Step 1, multiply out a transpose A a: left a1 squared plus 2a1a2 minus a2 squared; right 2a1 squared plus 2a1a2 plus 3a2 squared. Step 2, use a1 squared plus 2a1a2 plus a2 squared equals (a1 plus a2) squared: left (a1 plus a2) squared minus 2a2 squared; right (a1 plus a2) squared plus a1 squared plus 2a2 squared. Step 3, a = (0, 1): left 1 minus 2 is minus 1, fails; right 1 plus 0 plus 2 is 3, and only squares are added, so it passes.">
<style>.pdtest-diff { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .pdtest-pass { fill: var(--surface); stroke: var(--accent); } .pdtest-fail { fill: none; stroke: var(--muted); }</style>
<text class="fig-text" x="66.0" y="26" text-anchor="middle">1</text>
<text class="fig-text" x="90.0" y="26" text-anchor="middle">1</text>
<text class="fig-text" x="66.0" y="42" text-anchor="middle">1</text>
<text class="fig-text" x="90.0" y="42" text-anchor="middle">−1</text>
<path class="fig-line" d="M57 14 H52 V47 H57 M99 14 H104 V47 H99"/>
<text class="fig-text" x="210.0" y="26" text-anchor="middle">2</text>
<text class="fig-text" x="234.0" y="26" text-anchor="middle">1</text>
<text class="fig-text" x="210.0" y="42" text-anchor="middle">1</text>
<text class="fig-text" x="234.0" y="42" text-anchor="middle">3</text>
<path class="fig-line" d="M201 14 H196 V47 H201 M243 14 H248 V47 H243"/>
<text class="fig-text" x="8" y="34">A</text>
<text class="fig-note" x="8" y="66">1  multiply out a<tspan dy="-4">T</tspan><tspan dy="4">Aa</tspan></text>
<text class="fig-note" x="78" y="84" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3">² + 2a</tspan><tspan dy="3">1</tspan><tspan dy="-3">a</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − a</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-note" x="222" y="84" text-anchor="middle">2a<tspan dy="3">1</tspan><tspan dy="-3">² + 2a</tspan><tspan dy="3">1</tspan><tspan dy="-3">a</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + 3a</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-note" x="8" y="106">2  a<tspan dy="3">1</tspan><tspan dy="-3">²+2a</tspan><tspan dy="3">1</tspan><tspan dy="-3">a</tspan><tspan dy="3">2</tspan><tspan dy="-3">+a</tspan><tspan dy="3">2</tspan><tspan dy="-3">² = (a</tspan><tspan dy="3">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3">2</tspan><tspan dy="-3">)²</tspan></text>
<text class="fig-text" x="78" y="124" text-anchor="middle">(a<tspan dy="3">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3">2</tspan><tspan dy="-3">)²</tspan></text>
<text class="fig-text" x="222" y="124" text-anchor="middle">(a<tspan dy="3">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3">2</tspan><tspan dy="-3">)²</tspan></text>
<rect class="pdtest-diff" x="48" y="129" width="60" height="18" rx="4" pointer-events="none"/>
<text class="fig-text" x="78" y="142" text-anchor="middle">− 2a<tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-text" x="222" y="142" text-anchor="middle">+ a<tspan dy="3">1</tspan><tspan dy="-3">² + 2a</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-note" x="8" y="164">3  try a = (0, 1)</text>
<text class="fig-text" x="78" y="182" text-anchor="middle">1 − 2 = −1</text>
<text class="fig-text" x="222" y="182" text-anchor="middle">1 + 0 + 2 = 3</text>
<rect class="pdtest-fail" x="28" y="190" width="100" height="20" rx="4" pointer-events="none"/>
<text class="fig-note" x="78" y="204" text-anchor="middle">below 0: fails</text>
<rect class="pdtest-pass" x="166" y="190" width="112" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="222" y="204" text-anchor="middle">squares: passes</text>
</svg>
```

```html figure=coordsb
<svg viewBox="0 0 300 160" role="img" aria-label="Left: a plot with the basis b1 = (1, 1), b2 = (0, 1). The path to x goes 2 b1 to (2, 2), then minus 1 b2 down to (2, 1). The path to y goes 1 b1 to (1, 1), then 1 b2 up to (1, 2). Right: x = 2b1 minus b2, coordinates (2, minus 1); y = b1 plus b2, coordinates (1, 1).">
<style>.coordsb-x { fill: none; stroke: var(--accent); stroke-width: 2; } .coordsb-y { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .coordsb-head { fill: var(--accent); } .coordsb-yhead { fill: var(--fg); } .coordsb-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .coordsb-hi { fill: var(--surface); stroke: var(--accent); }</style>
<defs><marker id="coordsb-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsb-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="coordsb-yarrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsb-yhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fig-line" d="M22 132 H140.0 M30 8 V140"/>
<path class="fig-line" d="M74 132 v3"/>
<text class="fig-note" x="74" y="148" text-anchor="middle">1</text>
<path class="fig-line" d="M30 88 h-3"/>
<text class="fig-note" x="24" y="92" text-anchor="end">1</text>
<path class="fig-line" d="M118 132 v3"/>
<text class="fig-note" x="118" y="148" text-anchor="middle">2</text>
<path class="fig-line" d="M30 44 h-3"/>
<text class="fig-note" x="24" y="48" text-anchor="end">2</text>
<path class="coordsb-x" d="M30 132 L118 44" marker-end="url(#coordsb-arrow)"/>
<path class="coordsb-x" d="M118 44 L118 83" marker-end="url(#coordsb-arrow)"/>
<path class="coordsb-y" d="M30 135.5 L74 91.5 L74 49" marker-end="url(#coordsb-yarrow)"/>
<circle class="coordsb-pt" cx="118" cy="88" r="3.5"/>
<circle class="coordsb-pt" cx="74" cy="44" r="3.5"/>
<circle class="coordsb-pt" cx="74" cy="88" r="2"/>
<text class="fig-text" x="64" y="122">2 b<tspan dy="3">1</tspan></text>
<text class="fig-text" x="124" y="70.0">−b<tspan dy="3">2</tspan></text>
<text class="fig-note" x="68" y="70.0" text-anchor="end">b<tspan dy="3">2</tspan></text>
<text class="fig-text" x="126" y="104">x</text>
<text class="fig-text" x="66" y="48" text-anchor="end">y</text>
<path class="fig-line" d="M168 8 V150"/>
<text class="fig-text" x="176" y="24">x = 2b<tspan dy="3">1</tspan><tspan dy="-3"> − b</tspan><tspan dy="3">2</tspan></text>
<rect class="coordsb-hi" x="172" y="34" width="112" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="176" y="48">coords (2, −1)</text>
<text class="fig-note" x="176" y="92">y = b<tspan dy="3">1</tspan><tspan dy="-3"> + b</tspan><tspan dy="3">2</tspan></text>
<text class="fig-note" x="176" y="112">coords (1, 1)</text>
</svg>
```

```html figure=through
<svg viewBox="0 0 300 196" role="img" aria-label="The coordinates (2, minus 1) and (1, 1) through two matrices. Left, A = 2, 1; 1, 3: A times (1, 1) is (3, 4), and (2, minus 1) times (3, 4) is 6 minus 4, which is 2. Right, the dot product matrix 2, 1; 1, 1: times (1, 1) is (3, 2), and (2, minus 1) times (3, 2) is 6 minus 2, which is 4, the same as (2, 1) dot (1, 2).">
<style>.through-hi { fill: var(--surface); stroke: var(--accent); } .through-box { fill: none; stroke: var(--muted); }</style>
<text class="fig-note" x="78" y="16" text-anchor="middle">A: a new one</text>
<text class="fig-note" x="222" y="16" text-anchor="middle">dot product matrix</text>
<text class="fig-text" x="66.0" y="40" text-anchor="middle">2</text>
<text class="fig-text" x="90.0" y="40" text-anchor="middle">1</text>
<text class="fig-text" x="66.0" y="56" text-anchor="middle">1</text>
<text class="fig-text" x="90.0" y="56" text-anchor="middle">3</text>
<path class="fig-line" d="M57 28 H52 V61 H57 M99 28 H104 V61 H99"/>
<text class="fig-text" x="210.0" y="40" text-anchor="middle">2</text>
<text class="fig-text" x="234.0" y="40" text-anchor="middle">1</text>
<text class="fig-text" x="210.0" y="56" text-anchor="middle">1</text>
<text class="fig-text" x="234.0" y="56" text-anchor="middle">1</text>
<path class="fig-line" d="M201 28 H196 V61 H201 M243 28 H248 V61 H243"/>
<text class="fig-note" x="8" y="82">1  times the column (1, 1)</text>
<text class="fig-text" x="78" y="100" text-anchor="middle">(3, 4)</text>
<text class="fig-text" x="222" y="100" text-anchor="middle">(3, 2)</text>
<text class="fig-note" x="8" y="122">2  the row (2, −1) times that</text>
<rect class="through-hi" x="32" y="128" width="92" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="78" y="142" text-anchor="middle">6 − 4 = 2</text>
<rect class="through-box" x="176" y="128" width="92" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="222" y="142" text-anchor="middle">6 − 2 = 4</text>
<text class="fig-note" x="222" y="168" text-anchor="middle">(2, 1)·(1, 2) = 4</text>
<text class="fig-note" x="78" y="168" text-anchor="middle">a new value</text>
</svg>
```

```html figure=ellipse
<svg viewBox="0 0 300 196" role="img" aria-label="Two panels on the same axes, with A used in the standard basis. Left: under the dot product, the vectors of length 1 form the unit circle, crossing the axes at 1. Right: under A = 2, 1; 1, 3, they form a tilted ellipse inside the circle, crossing the first axis at 0.71 and the second at 0.58.">
<style>.ellipse-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .ellipse-e { fill: var(--surface); stroke: var(--accent); stroke-width: 2; } .ellipse-ghost { fill: none; stroke: var(--line); stroke-dasharray: 3 3; } .ellipse-pt { fill: var(--accent); }</style>
<path class="fig-line" d="M5 86 H145 M75 16 V156"/>
<circle class="ellipse-c" cx="75" cy="86" r="56"/>
<text class="fig-note" x="134" y="100">1</text>
<text class="fig-note" x="71" y="26" text-anchor="end">1</text>
<text class="fig-text" x="75" y="180" text-anchor="middle">dot product</text>
<path class="fig-line" d="M155 86 H295 M225 16 V156"/>
<circle class="ellipse-ghost" cx="225" cy="86" r="56"/>
<ellipse class="ellipse-e" cx="225" cy="86" rx="47.6" ry="29.4" transform="rotate(31.72 225 86)"/>
<circle class="ellipse-pt" cx="264.6" cy="86" r="3"/>
<circle class="ellipse-pt" cx="225" cy="53.7" r="3"/>
<text class="fig-text" x="268.6" y="100">0.71</text>
<text class="fig-text" x="231" y="47.7">0.58</text>
<text class="fig-text" x="225" y="180" text-anchor="middle">A: ellipse</text>
</svg>
```
