---
title: "The dot product and inner products"
date: 2026-11-21
description: "Two vectors in, one number out: the dot product, the general idea of an inner product, and the matrix that connects them."
---

Two vectors go in, one number comes out. That operation, the dot product, is probably familiar from school maths. It is also the core arithmetic of machine learning: the prediction of a [linear model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) is the dot product $\theta^\top x$ of the model's weights $\theta$ (said "theta") and the features of one data row.

This post works through the dot product in detail, then asks a broader question: what other ways of turning two vectors into a number give sensible lengths and angles? The answer is the inner product, a general idea of which the dot product is one example. An inner product gives a [norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/), so a length. It also gives [angles](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) and projections.

## The dot product

Take two vectors, $x = \hat{i} + \hat{j}$ and $y = \hat{i} - 2\hat{j}$. Here $\hat{i}$ and $\hat{j}$ (said "i hat" and "j hat") are the [arrows of length 1 along the two axes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/). Before reading on, try this: what is $x \cdot y$?

> **Answers.** Multiply out using the rules for the basis vectors. $\hat{i} \cdot \hat{i} = 1$ and $\hat{j} \cdot \hat{j} = 1$, because each has length 1. $\hat{i} \cdot \hat{j} = \hat{j} \cdot \hat{i} = 0$, because the axes are perpendicular. What survives is the $\hat{i}$ parts multiplied plus the $\hat{j}$ parts multiplied: $1 \cdot 1 + 1 \cdot (-2) = -1$.
>
> $$
> \begin{aligned}
> &x \cdot y \\
> &= \hat i \cdot \hat i
>   - 2\,\hat i \cdot \hat j \\
> &\quad + \hat j \cdot \hat i
>   - 2\,\hat j \cdot \hat j \\
> &= 1 - 0 + 0 - 2 = -1
> \end{aligned}
> $$

There is a neater way to reach the same number. Write the vectors as [columns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) and use [matrix multiplication](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). The notation $x^\top$ (said "x [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)") turns the column $x$ into a row. Then the [row times column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) rule gives one number: first entry with first entry, second with second, then add.

```figure
xty
The row x transpose times the column y: first with first, second with second, then add.
```

The row $x^\top = [1 \;\; 1]$ times the column $y = (1, -2)$ gives $1 \times 1 + 1 \times (-2) = -1$, the same answer. The two notations, $x \cdot y$ (vector notation) and $x^\top y$ (matrix notation), always give the same number.

In general, for vectors $x$ and $y$ with the same number $n$ of entries:

$$
\begin{aligned}
x^\top y &= x_1 y_1 + x_2 y_2 \\
&\quad + \dots + x_n y_n \\
&= \sum_{i=1}^{n} x_i y_i
\end{aligned}
$$

Here $x_i$ means entry $i$ of $x$, and $\sum_{i=1}^{n}$ (said "the sum for $i$ from 1 to $n$") means: take the term that follows it, evaluate it for $i = 1, 2, \dots, n$, and add the results. If $x$ and $y$ have different numbers of entries, the dot product is not defined.

## Why code uses the matrix form

In algorithms the dot product is nearly always written $x^\top y$. Either notation leads to the same computation: one loop over the entries, $n$ multiplications and $n - 1$ additions. The notation itself saves no work.

```js
// The dot product: one loop, one running sum.
function dot(x, y) {
  let sum = 0;
  for (let i = 0; i < x.length; i++) sum += x[i] * y[i];
  return sum;
}

dot([1, 1], [1, -2]); // -1
```

The gain comes when you need many dot products at once. Stack the rows of a data set into a matrix $X$, and the single matrix product $X\theta$ gives the predictions for every row, one dot product per row. Libraries run such products in compiled code, processing many entries per step, far faster than a hand-written loop. Code written this way is called vectorised.

The notation $x^\top y$ returns in nearly every later topic.

## The dot product as a shadow

There is a geometric way to read $x^\top y$, for $x$ not the zero vector. Imagine light shining at right angles onto the line through $x$. The vector $y$ casts a shadow on that line, and $x^\top y$ equals the [L2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) length of $x$ times the signed length of that shadow.

The sign of the shadow is positive in the direction of $x$, negative behind the start of $x$, and zero when $y$ is [perpendicular](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) to $x$.

```figure
shadow
Two pairs on the same scale. Left: x is (2, 1) and y is (1, 2), shadow positive. Right: x is (1, 1) and y is (1, −2), shadow negative, behind the start of x.
```

In the left pair, $x = (2, 1)$ and $y = (1, 2)$. The dot product is $x^\top y = 4$. The length of $x$ is $\sqrt{5}$ (about 2.24), and the shadow has length $4 / \sqrt{5}$ (about 1.79). In the right pair, $x = (1, 1)$ and $y = (1, -2)$. The dot product is $x^\top y = -1$. The length of $x$ is $\sqrt{2}$ (about 1.41), and the shadow has signed length $-1/\sqrt{2}$ (about $-0.71$), falling behind the start of $x$.

### Projection

The point where the shadow ends, expressed as a vector along the line of $x$, is the projection of $y$ on $x$. For $x \neq 0$:

$$
\operatorname{proj}_x y
  = \frac{x^\top y}{x^\top x}\, x
$$

The left side is said "the projection of $y$ on $x$". The fraction is a single number that scales $x$. For the left pair above, $x^\top y = 4$ and $x^\top x = 5$, so the projection is $\frac{4}{5}(2, 1) = (1.6, 0.8)$.

Why does this work? Split $y$ into two pieces: $y = p + r$, where $p$ is the projection (along the line of $x$) and $r$ is the leftover, which drops perpendicular to $x$, so $x^\top r = 0$. Then $x^\top y = x^\top p + x^\top r = x^\top p$. All the information the dot product carries about $y$ is in the shadow.

For the left pair, $r = (1, 2) - (1.6, 0.8) = (-0.6, 1.2)$. Check: $x^\top r = 2(-0.6) + 1(1.2) = 0$.

The projection appears again in the proof of the [Cauchy-Schwarz inequality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) and in the [Gram-Schmidt process](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/).

The demo below shows the shadow in action. The vector $x = (2, 1)$ is fixed (white). The orange vector $y$ starts at $(1, 2)$. Drag its tip, or tap a point to move it there (it moves in halves). The thick blue segment is the shadow, and below the plot you can read $x \cdot y$, the shadow length, and the projection.

Try to find a position for $y$ where $x^\top y = 0$, and one where $x^\top y$ is negative.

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
// A cancelled touch is not a tap: stop the drag and leave y where it is.
addListener(canvas, 'touchcancel', function () { dragging = false; start = null; });
draw();
```

> **Answers.** $x^\top y = 0$ at $(-1, 2)$ or $(1, -2)$, or any point where $2y_1 + y_2 = 0$. The shadow vanishes because $y$ is perpendicular to $x$. A negative value, for example $x^\top y = -1$, happens at $(-1, 1)$, or any point where $2y_1 + y_2 < 0$. The shadow falls behind the start of $x$.

## What makes an inner product

The dot product turns two vectors into a number with useful properties. The question behind the inner product is: which other operations do the same, giving sensible lengths and angles?

An inner product is an operation that takes any two vectors $x$, $y$ from a [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) $V$ and returns a real number, written $\langle x, y \rangle$ (said "the inner product of $x$ and $y$"). It must satisfy three conditions:

$$
\begin{aligned}
\langle \lambda x + \psi z, y \rangle
  &= \lambda \langle x, y \rangle \\
  &\quad + \psi \langle z, y \rangle \\
\langle x, y \rangle
  &= \langle y, x \rangle \\
\langle x, x \rangle
  &> 0 \ \text{ if } x \neq 0
\end{aligned}
$$

Here $\lambda$ and $\psi$ (said "lambda" and "psi") are any real numbers, and $x$, $y$, $z$ are any vectors of $V$.

**Bilinear** (the first two lines of the formula). The operation is linear in each of its two places while the other is held fixed. Scale a vector and the result scales by the same factor. A sum of vectors splits into a sum of inner products. The formula shows the first place only; the second place follows by symmetry.

A concrete check with the dot product: $(1, 1) \cdot (1, -2) = -1$. Double the first vector: $(2, 2) \cdot (1, -2) = 2 - 4 = -2$, which is $2 \times (-1)$.

**Symmetric** (the third line). Order does not matter. The word "symmetric" is also used for matrices: a symmetric matrix is a square matrix equal to its own [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), $A^\top = A$. The two uses meet later, in the matrix form of an inner product.

**Positive definite** (the fourth line). Any vector except the zero vector, paired with itself, gives a number greater than 0. The zero vector with itself always gives 0, because bilinearity forces $\langle 0, 0 \rangle = 0 \cdot \langle 0, 0 \rangle = 0$. So $\langle x, x \rangle = 0$ only when $x = 0$.

The dot product passes all three. It is positive definite because $x \cdot x$ is the sum of the squares of the entries, which is positive unless every entry is zero.

An inner product space is a vector space together with a chosen inner product, written $(V, \langle \cdot, \cdot \rangle)$. The dots stand for the places where the two vectors go.

### Products that fail one condition each

Let $e_1 = (1, 0)$ and $e_2 = (0, 1)$ be the standard [basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) vectors of $\mathbb{R}^2$. Each of the three operations below breaks exactly one of the conditions while keeping the other two.

**Not bilinear:** $(x_1 y_1)^2 + (x_2 y_2)^2$. Doubling $x$ multiplies the result by 4, not 2. It is symmetric and positive definite, but fails linearity.

**Not symmetric:** $x_1 y_1 + x_1 y_2 + x_2 y_2$. Trying the basis vectors, $\langle e_1, e_2 \rangle = 1$ but $\langle e_2, e_1 \rangle = 0$. The order matters, so it is not symmetric.

**Not positive definite:** $x_1 y_1 - x_2 y_2$. It gives $\langle e_2, e_2 \rangle = -1$, a negative value for a non-zero vector.

A related term is positive semi-definite. It is the weaker condition $\langle x, x \rangle \ge 0$ for every $x$, which allows 0 for a non-zero vector. That is not enough for an inner product, because a non-zero vector could have length 0.

Which of these are inner products on $\mathbb{R}^2$? (a) $2x_1 y_1 + 5x_2 y_2$. (b) $x_1 y_1 + x_2 y_2 + 1$. (c) $x_1 y_1$.

> **Answers.** (a) Yes. It is bilinear, symmetric, and $2x_1^2 + 5x_2^2 > 0$ unless $x = 0$. (b) No. Doubling $x$ does not double the result, because of the $+ 1$. It is not bilinear. (c) No. $\langle e_2, e_2 \rangle = 0$ with $e_2 \neq 0$. It is not positive definite, only semi-definite.

## Coordinates in another basis

The next section needs an inner product computed from coordinates in a basis other than the standard one, so a short reminder is in order.

The [coordinates](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of a vector are the multipliers of the basis vectors. In the standard basis (also called the canonical basis):

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix}
  = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix}
  + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

Here 2 is the $x$ coordinate and 1 is the $y$ coordinate. An ordered basis is a basis with its vectors taken in a fixed order, so the first coordinate always goes with the first vector.

Now take a new basis: $b_1 = (1, 1)$ and $b_2 = (1, -1)$. This is a basis of $\mathbb{R}^2$ because neither is a multiple of the other (they are independent), and two independent vectors [span](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) $\mathbb{R}^2$.

What are the numbers $c_1$, $c_2$ such that $(2, 1) = c_1 b_1 + c_2 b_2$?

```figure
coordsa
Finding coordinates of (2, 1) in the basis b1 = (1, 1), b2 = (1, −1). Match entries, add to cancel c2, then put back.
```

Matching entries gives two equations: $c_1 + c_2 = 2$ (first entries) and $c_1 - c_2 = 1$ (second entries). Add the two equations and $c_2$ cancels: $2c_1 = 3$, so $c_1 = \frac{3}{2}$. Put that back: $c_2 = 2 - \frac{3}{2} = \frac{1}{2}$. The figure shows the path: $\frac{3}{2}$ of $b_1$, then $\frac{1}{2}$ of $b_2$, arriving at $(2, 1)$.

The coordinate vector is $\hat{x} = (\frac{3}{2}, \frac{1}{2})$ (said "x hat"). The hat here does not mean a unit vector; it means the coordinates of $x$ in the chosen basis.

## An inner product through a matrix

Every inner product can be written as a matrix product:

$$
\langle x, y \rangle
  = \hat x^\top A \hat y
$$

Here $\hat{x}$ and $\hat{y}$ are the coordinate vectors of $x$ and $y$ in an ordered basis $b_1, \dots, b_n$ of $V$. The matrix $A$ is $n \times n$, symmetric, and positive definite. Its entries are the inner products of the basis vectors: $a_{ij} = \langle b_i, b_j \rangle$, the entry in row $i$, column $j$.

This is true for every inner product, in any basis with finitely many vectors. The reason is bilinearity. With two basis vectors, expand $x$ and $y$:

$$
\begin{aligned}
\langle x, y \rangle
  &= \langle \hat x_1 b_1 + \hat x_2 b_2, \\
  &\qquad \hat y_1 b_1 + \hat y_2 b_2 \rangle \\
  &= \textstyle\sum_{i} \sum_{j}
     \hat x_i \hat y_j \langle b_i, b_j \rangle \\
  &= \hat x^\top A \hat y
\end{aligned}
$$

The two sums take every $i$ with every $j$, giving four terms.

### The dot product in the basis (1, 1), (1, -1)

For the dot product with $b_1 = (1, 1)$ and $b_2 = (1, -1)$, the basis vector inner products are $b_1 \cdot b_1 = 2$, $b_1 \cdot b_2 = 0$, and $b_2 \cdot b_2 = 2$. So:

$$
A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}
  = 2I
$$

A quick check with $x = (2, 1)$, whose coordinates are $\hat{x} = (\frac{3}{2}, \frac{1}{2})$:

$$
\begin{aligned}
\hat x^\top A \hat x
  &= 2 \cdot \tfrac{9}{4}
   + 2 \cdot \tfrac{1}{4} \\
  &= 5 = 2^2 + 1^2
\end{aligned}
$$

This matches $x \cdot x = 5$, as it should.

### The standard basis and the identity matrix

In the standard basis, the coordinate vector is the vector itself: $\hat{x} = x$. The basis vector inner products are $e_i \cdot e_j = 1$ when $i = j$ and 0 otherwise, so the matrix for the dot product is $A = I$, the identity matrix, and $\hat{x}^\top A \hat{y}$ reduces to $x^\top y$.

The identity matrix qualifies as symmetric and positive definite: $a^\top I a = a_1^2 + a_2^2 > 0$ for any non-zero $a$.

### Going the other way

With a basis fixed, the relationship works in reverse: any symmetric positive definite matrix $A$ makes $\hat{x}^\top A \hat{y}$ an inner product. It is bilinear because matrix products are. It is symmetric because $A^\top = A$. And it is positive definite by the matrix definition of that term, which comes next.

There is a natural matrix to reach for when you have a basis: write the basis vectors as columns. For $b_1 = (1, 1)$ and $b_2 = (1, -1)$, that gives $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, which is symmetric. But is it positive definite? That requires a test.

## Testing a matrix for positive definite

A symmetric matrix $A$ is called positive definite when $a^\top A a > 0$ for every vector $a$ except the zero vector. (For $a = 0$ the value is always 0.)

To test a $2 \times 2$ matrix, write $a = (a_1, a_2)$, multiply out $a^\top A a$, and try to express the result as a sum of squares.

Does the matrix of basis vectors, $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, pass?

Here is the first step in full, two row-times-column products:

$$
\begin{aligned}
&a^\top A a \\
&= \begin{bmatrix} a_1 & a_2 \end{bmatrix}
   \begin{bmatrix} a_1 + a_2 \\
                    a_1 - a_2 \end{bmatrix} \\
&= a_1(a_1 + a_2) \\
&\quad + a_2(a_1 - a_2)
\end{aligned}
$$

The figure below works through all three steps for two matrices side by side.

```figure
pdtest
Testing two symmetric matrices for positive definiteness. Multiply out, rewrite as squares, and check.
```

For the left matrix $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, multiplying out gives $a_1^2 + 2a_1 a_2 - a_2^2$. Recognising that $a_1^2 + 2a_1 a_2 + a_2^2 = (a_1 + a_2)^2$, the expression becomes $(a_1 + a_2)^2 - 2a_2^2$. At $a = (0, 1)$ this is $1 - 2 = -1$, which is negative. One non-zero vector with $a^\top A a \le 0$ is enough to show the matrix is not positive definite.

For the right matrix $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$, multiplying out gives $2a_1^2 + 2a_1 a_2 + 3a_2^2$. One $a_1^2$, the $2a_1 a_2$, and one $a_2^2$ form the whole square $(a_1 + a_2)^2$. What remains is $a_1^2 + 2a_2^2$, giving the expression $(a_1 + a_2)^2 + a_1^2 + 2a_2^2$. At $a = (0, 1)$ this is $1 + 0 + 2 = 3$, and because only squares are added, it passes for every non-zero $a$ (the question at the end of this section asks why).

One vector giving a positive value proves nothing: the claim is about every non-zero $a$. That is why a proof has to cover every vector, as the sum of squares does, while a single failing vector is enough to disprove it.

The result: writing the basis vectors as columns does not give a positive definite matrix here, so it does not define an inner product. The correct matrix for the dot product in this basis is $2I$, found above.

There is a shortcut for symmetric $2 \times 2$ matrices: positive definite exactly when the top-left entry and the determinant are both positive. For the left matrix the determinant is $-2$ (fails). For the right the determinant is $5$ and the top-left entry is $2$ (passes). For a $3 \times 3$ matrix or larger, the [post on the Cholesky decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/) gives two quicker tests.

Why does the sum of squares in the right column prove the value is positive for every non-zero $a$?

> **Answers.** A square is never negative, so the sum is at least 0. It is 0 only when every square is 0: $a_1^2 = 0$ and $2a_2^2 = 0$ require $a_1 = 0$ and $a_2 = 0$. So any non-zero $a$ gives a sum greater than 0.

## A second basis, and a new inner product

Take the basis $b_1 = (1, 1)$, $b_2 = (0, 1)$, and the vectors $x = (2, 1)$, $y = (1, 2)$.

```figure
coordsb
The coordinates of x and y in the basis b1 = (1, 1), b2 = (0, 1). The vector x is 2b1 minus b2, and y is b1 plus b2.
```

The coordinates are $x = 2b_1 - b_2$, so $\hat{x} = (2, -1)$, and $y = b_1 + b_2$, so $\hat{y} = (1, 1)$.

The matrix $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ passed the positive-definiteness test above, so $\hat{x}^\top A \hat{y}$ is an inner product. What is its value for this pair of vectors? And what is the matrix of the dot product in this basis, with entries $b_i \cdot b_j$?

```figure
through
The same coordinates through two matrices: the new inner product on the left, the dot product matrix on the right.
```

For the new inner product: $A\hat{y} = (3, 4)$, then $\hat{x}^\top (3, 4) = 2 \cdot 3 - 1 \cdot 4 = 2$.

For the dot product: $b_1 \cdot b_1 = 2$, $b_1 \cdot b_2 = 1$, $b_2 \cdot b_2 = 1$, giving the matrix $\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$. Multiply: times $\hat{y}$ gives $(3, 2)$, then $\hat{x}^\top (3, 2) = 2 \cdot 3 - 1 \cdot 2 = 4$. This matches $(2, 1) \cdot (1, 2) = 2 + 2 = 4$.

The second matrix is just the dot product rewritten in the new basis. The matrix $A$ defines a different inner product on $\mathbb{R}^2$. Same pair of vectors, different number.

How many inner products are there on $\mathbb{R}^2$? Infinitely many. With the basis fixed, there is one for each symmetric positive definite $2 \times 2$ matrix.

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

Every inner product gives a length, the norm it induces:

$$
\|x\| = \sqrt{\langle x, x \rangle}
$$

The square root is safe because $\langle x, x \rangle$ is never negative (positive definiteness guarantees this).

For the dot product, this is the [L2 norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/): $\|x\|^2 = x^\top x$. For $x = (2, 1)$, the length is $\sqrt{4 + 1} = \sqrt{5}$.

With $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ and the basis $(1, 1), (0, 1)$, the coordinates of $x = (2, 1)$ are $\hat{x} = (2, -1)$. The sum of squares from the positive-definiteness test with $a = \hat{x}$ gives $(2 - 1)^2 + 2^2 + 2 \cdot (-1)^2$, which is $1 + 4 + 2 = 7$. The same geometric vector $(2, 1)$, but under the new inner product its length is $\sqrt{7}$.

What is the length of $y = (1, 2)$, with $\hat{y} = (1, 1)$, under $A$?

> **Answers.** $(1 + 1)^2 + 1^2 + 2 \cdot 1^2$, which is $4 + 1 + 2 = 7$, so the length is $\sqrt{7}$. Under the dot product, $y \cdot y = 1 + 4 = 5$, so the length is $\sqrt{5}$.

A different inner product gives different lengths, and so the set of vectors of length 1 forms a different shape. In the figure below, $A$ is used with the standard basis (so $\hat{x} = x$, which differs from the example just before where the basis was $(1, 1), (0, 1)$).

```figure
ellipse
Left: the dot product, unit circle. Right: the inner product defined by A in the standard basis, a tilted ellipse inside the dashed unit circle.
```

Under the dot product, vectors of length 1 form the familiar unit circle. Under $A$, they form a tilted ellipse satisfying $2x_1^2 + 2x_1 x_2 + 3x_2^2 = 1$, sitting inside the dashed circle. Along the first axis, length 1 is reached at $1/\sqrt{2}$ (about 0.71), because $(t, 0)$ has squared length $2t^2$. Along the second axis, at $1/\sqrt{3}$ (about 0.58), because $(0, t)$ has squared length $3t^2$.

This induced length has all [three properties of a norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/):

- **Positive definite:** directly from positive definiteness of the inner product.
- **Scales correctly:** $\|\lambda x\| = |\lambda| \, \|x\|$. This follows from bilinearity: $\langle \lambda x, \lambda x \rangle = \lambda^2 \langle x, x \rangle$, and taking the square root gives $|\lambda| \, \|x\|$.
- **Triangle inequality:** from the [Cauchy-Schwarz inequality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\hat i$, $\hat j$ | "i hat", "j hat": arrows of length 1 along the axes |
| $x \cdot y$ | "x dot y": the dot product |
| $x^\top y$ | "x transpose y": the dot product as row times column |
| $\sum_{i=1}^{n}$ | "sum for i from 1 to n": add the terms for each $i$ |
| $\langle x, y \rangle$ | "inner product of x and y": any inner product |
| $V$ | "V": a vector space |
| $\lambda$, $\psi$ | "lambda", "psi": any real numbers |
| $(V, \langle \cdot, \cdot \rangle)$ | "V with its inner product": an inner product space |
| $e_1$, $e_2$ | "e one", "e two": standard basis vectors $(1, 0)$ and $(0, 1)$ |
| $\operatorname{proj}_x y$ | "projection of y on x": where the shadow of $y$ on $x$ ends |
| $b_1$, $b_2$ | "b one", "b two": the vectors of a chosen basis |
| $\hat x$ | "x hat": the coordinates of $x$ in a chosen basis |
| $A$ | "A": the matrix of an inner product |
| $a_{ij}$ | "a i j": the entry $\langle b_i, b_j \rangle$ of $A$ |
| $I$ | "I": the identity matrix, 1 on the diagonal and 0 elsewhere |
| $\lVert x \rVert$ | "norm of x": the length $\sqrt{\langle x, x \rangle}$ |

## What to remember

- **Dot product:** matching entries multiplied, then added, $x^\top y = \sum x_i y_i$. Both vectors must have the same number of entries. Written $x^\top y$ in code so that many dot products become one fast matrix product.
- **Inner product:** bilinear, symmetric, positive definite. The dot product is one of infinitely many.
- **Shadow:** $x^\top y$ equals the length of $x$ times the signed length of the shadow of $y$ on $x$, for $x \neq 0$. The end of the shadow is the projection.
- **Matrix form:** in any basis with finitely many vectors, $\langle x, y \rangle = \hat{x}^\top A \hat{y}$ with $a_{ij} = \langle b_i, b_j \rangle$. For the dot product in the standard basis, $A = I$.
- **Positive definite test:** a symmetric $A$ is positive definite when $a^\top A a > 0$ for every non-zero $a$. One failing vector disproves it. A proof needs every vector, for example through a sum of squares.
- **Induced norm:** every inner product gives a norm, $\sqrt{\langle x, x \rangle}$, with its own unit circle.

## Test yourself

1. Compute $(3, -1, 2) \cdot (1, 4, 0)$, and write the same as a row times a column.

2. Is $\begin{bmatrix} 3 & 1 \\ 1 & 1 \end{bmatrix}$ positive definite? Show it with squares.

3. Find the error: "The matrix $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ is symmetric, and $a = (1, 0)$ gives $a^\top A a = 1 > 0$, so it is positive definite."

4. Sketch $x = (1, 1)$ and $y = (0, 2)$, draw the shadow of $y$ on $x$, and find the projection and $x^\top y$ from the picture.

5. Give a matrix that defines an inner product on $\mathbb{R}^2$ other than the dot product (standard basis), and find a pair of vectors where its value differs from the dot product.

6. Find the [coordinates](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of $(3, 1)$ in the basis $(1, 1), (1, -1)$, then check that $\hat{x}^\top (2I) \hat{x} = 3^2 + 1^2$.

> **Answers.**
>
> 1. $3(1) + (-1)(4) + 2(0)$, which is $3 - 4 + 0 = -1$. As a row times a column: $\begin{bmatrix} 3 & -1 & 2 \end{bmatrix}$ times the column with entries $1, 4, 0$.
>
> 2. Yes. $3a_1^2 + 2a_1 a_2 + a_2^2$ is equal to $(a_1 + a_2)^2 + 2a_1^2$. This is 0 only when $a_1 = 0$ and $a_1 + a_2 = 0$, forcing $a_1 = a_2 = 0$. Otherwise it is positive.
>
> 3. One passing vector proves nothing. The claim needs every non-zero $a$. Try $a = (1, -1)$: $1 - 4 + 1 = -2$, which is negative. The matrix is not positive definite. (Its determinant is $-3$.)
>
> 4. $x^\top y = 0 + 2 = 2$. $x^\top x = 2$. The projection is $\frac{2}{2}(1, 1) = (1, 1)$. The shadow has length $\sqrt{2}$, and the length of $x$ is $\sqrt{2}$, so $\sqrt{2} \times \sqrt{2} = 2 = x^\top y$.
>
> 5. For example $A = \begin{bmatrix} 1 & 0 \\ 0 & 4 \end{bmatrix}$, which gives $x_1 y_1 + 4 x_2 y_2$. With $x = y = (0, 1)$: the value is 4, while the dot product is 1.
>
> 6. $c_1 + c_2 = 3$, $c_1 - c_2 = 1$, so $\hat{x} = (2, 1)$. Then $\hat{x}^\top (2I) \hat{x} = 2 \cdot 4 + 2 \cdot 1 = 10$, and $3^2 + 1^2 = 9 + 1 = 10$ too.

## Figures

```html figure=xty
<svg viewBox="0 0 300 150" role="img" aria-label="The row x transpose, 1 and 1, times the column y, 1 and minus 2. First entries: 1 times 1 is 1. Second entries: 1 times minus 2 is minus 2. Added: minus 1.">
<style>.xty-hi { fill: var(--surface); stroke: var(--accent); } .xty-sum { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="16">x<tspan dy="-4">T</tspan><tspan dy="4">, a row</tspan></text>
<rect class="xty-hi" x="27" y="31" width="18" height="18" rx="4" pointer-events="none"/>
<text class="fig-text" x="36.0" y="44" text-anchor="middle">1</text>
<text class="fig-text" x="60.0" y="44" text-anchor="middle">1</text>
<path class="fig-line" d="M25 32 H20 V49 H25 M71 32 H76 V49 H71"/>
<text class="fig-note" x="150" y="16">y, a column</text>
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
<rect class="xty-sum" x="144" y="123" width="122" height="25" rx="4" pointer-events="none"/>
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
<text class="fig-note" x="74" y="20" text-anchor="end">3/2 b<tspan dy="3">1</tspan></text>
<text class="fig-note" x="104.0" y="18.0">1/2 b<tspan dy="3">2</tspan></text>
<text class="fig-text" x="118" y="54" text-anchor="middle">(2, 1)</text>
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
<rect class="pdtest-diff" x="46" y="128" width="64" height="21" rx="4" pointer-events="none"/>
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
