---
title: "[Draft] Angles between vectors, and orthogonality"
date: 2026-11-21
description: "How an inner product gives the angle between two vectors, what 0, 90 and 180 degrees say about two features, why the zero vector is orthogonal to everything, and why the angle depends on the inner product chosen."
---

The angle between two vectors measures how alike their directions are. In machine learning each feature of a data set is a column, and a column is a vector with one entry per row. Two features whose vectors point the same way carry the same information, so one of them can be dropped ([a redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is one that can be worked out from the others). The angle comes from the inner product and the norm, through the Cauchy-Schwarz inequality.

## Why the angle between two vectors matters

```figure
why
Left: the unit vectors on the two axes are at 90 degrees, and their dot product is 0. Right: y is x stretched by 2, so both point the same way.
```

The unit vector on the x-axis is $a = (1, 0)$ and the one on the y-axis is $b = (0, 1)$. Together they form a basis of $\mathbb{R}^2$: every vector of the plane is a combination of the two ([Basis, span and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/)). Their dot product is 0:

$$
\begin{aligned}
a^\top b &= \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} \\
&= 1 \cdot 0 + 0 \cdot 1 = 0
\end{aligned}
$$

Here $a^\top b$, said "a transpose b", is the dot product written as a row times a column ([The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)). The two vectors are at 90 degrees: $a$ carries information only in the x direction and $b$ only in the y direction, so knowing one tells nothing about the other.

Two vectors that point the same way are the opposite case. In this table each house has its price written twice, once in rupees and once in lakh (one lakh is 100,000 rupees).

| House | Price (rupees) | Price (lakh) |
| --- | ---: | ---: |
| 1 | 250,000 | 2.5 |
| 2 | 400,000 | 4 |
| 3 | 300,000 | 3 |

As vectors, the two columns are $(250000, 400000, 300000)$ and $(2.5, 4, 3)$. The first is the second multiplied by 100,000, so they point the same way, and a model gains nothing from having both: one can be deleted. The grid of distances in [post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) finds redundancy when two features are close together. These two columns are about 560,000 apart, because their units differ; the angle between them is 0 all the same, and the angle is what shows that they carry the same information.

The cosine of the angle, defined below, is used directly in machine learning as a score of how alike two vectors are, under the name **cosine similarity**: it compares documents, users or features by direction and ignores their length.

## From Cauchy-Schwarz to an angle

The Cauchy-Schwarz inequality ([post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/)) says that, for any two vectors $x$ and $y$ in an inner product space,

$$
|\langle x, y \rangle| \le \|x\|\,\|y\|
$$

where $\langle x, y \rangle$, said "the inner product of x and y", is one number made from the two vectors, and $\|x\|$, said "the norm of x", is the length of $x$ ([Norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/)). The bars $|\ |$ around the inner product are the absolute value.

Before reading on: if $|a| = 1$, what values can $a$ take? And if $|a| \le k$ for some number $k$?

> **Answers.**
>
> $|a| = 1$ gives two values, $a = 1$ or $a = -1$. In the same way $|a| = k$ gives $a = k$ or $a = -k$, and $|a| \le k$ means $a$ lies between them: $-k \le a \le k$.

```figure
band
On a number line, |a| at most k is the band from −k to k. Its two ends are the case |a| = k. With k = 1 the band runs from −1 to 1.
```

Removing the absolute value turns one inequality into two: $|a| \le k \iff -k \le a \le k$. The sign $\iff$, said "if and only if", means each side follows from the other. Applied to Cauchy-Schwarz, it takes two steps, each with its reason beside the arrow:

$$
\begin{gathered}
|\langle x, y \rangle| \le \|x\|\,\|y\| \\
\big\downarrow \ \text{divide by } \|x\|\,\|y\| \\
\frac{|\langle x, y \rangle|}{\|x\|\,\|y\|} \le 1 \\
\big\downarrow \ \text{the band, with } k = 1 \\
-1 \le \frac{\langle x, y \rangle}{\|x\|\,\|y\|} \le 1
\end{gathered}
$$

The division needs $x$ and $y$ to be non-zero, since the norm of the zero vector is 0. So the number $\langle x, y \rangle / (\|x\|\,\|y\|)$ is defined for two non-zero vectors, and it always lies between $-1$ and $1$, whatever the vectors and whatever the inner product.

One question on step 2: dividing both sides of an inequality can turn $\le$ into $\ge$. Why does it stay $\le$ here?

> **Answers.**
>
> $\|x\|\,\|y\|$ is positive when both vectors are non-zero, because a norm is positive for every non-zero vector. Dividing both sides by a positive number keeps the direction of an inequality; only a negative number turns it round.

## Why cosine, and not sine

The angle between the two vectors is written $\theta$, the Greek letter theta. Both $\sin\theta$ and $\cos\theta$ lie between $-1$ and $1$, so either could stand for the number just found. The values at three angles show one difference:

| $\theta$ | $0^\circ$ | $45^\circ$ | $90^\circ$ |
| --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\tfrac{1}{\sqrt 2}$ | $1$ |
| $\cos\theta$ | $1$ | $\tfrac{1}{\sqrt 2}$ | $0$ |

For a small angle the sine is near 0 and the cosine near 1. Two vectors at a small angle point almost the same way, so the cosine gives them a score near the top of the range.

The full reason comes from the range of angles. The angle between two vectors runs from 0 to 180 degrees, never more, because it is measured the short way round.

```figure
sincos
Cosine and sine from 0 to 180 degrees. The cosine falls from 1 to −1 and meets each height once. The sine rises and falls back, never below 0: 30 and 150 degrees have the same sine, 1/2, and cosines of opposite sign.
```

On 0 to 180 degrees the cosine takes every value from $-1$ to $1$ exactly once, so the number fixes one angle. It is negative exactly when the angle is wider than 90 degrees. The sine is never negative there and repeats each value, so it cannot tell 30 degrees from 150. The angle between two non-zero vectors is therefore defined by

$$
\begin{gathered}
\cos\theta = \frac{\langle x, y \rangle}{\|x\|\,\|y\|} \\
0^\circ \le \theta \le 180^\circ
\end{gathered}
$$

where $\langle x, y \rangle$ is the inner product of the two vectors and $\|x\|$, $\|y\|$ their lengths under that inner product. With the dot product, $\langle x, y \rangle = x^\top y$, and the formula is

$$
\cos\theta = \frac{x^\top y}{\|x\|\,\|y\|}
$$

$x^\top y$ and $x \cdot y$ are the same number: the dot is the notation of vectors, and the transpose the notation of matrices, which is how matrix libraries write it, for example `x.T @ y` in NumPy. In code:

```js
// The dot product: multiply matching entries and add.
const dot = (x, y) => x.reduce((sum, xi, i) => sum + xi * y[i], 0);
// The length: the square root of a vector's dot product with itself.
const norm = (x) => Math.sqrt(dot(x, x));

// The angle in degrees. Defined only when neither vector is zero.
function angle(x, y) {
  // cos(theta), in [-1, 1]; rounding can push it just past 1, so clamp it.
  const c = Math.max(-1, Math.min(1, dot(x, y) / (norm(x) * norm(y))));
  return Math.acos(c) * 180 / Math.PI;          // acos gives 0 to 180 degrees
}

angle([1, 0], [0, 1]);  // 90
angle([1, 1], [2, 2]);  // 0 (up to rounding)
```

## The three cases: 90, 0 and 180 degrees

Three angles are special cases. Before looking at the figure, recall $\cos 90^\circ$, $\cos 0^\circ$ and $\cos 180^\circ$, and say what $x^\top y$ must be in each case.

```figure
cases
One pair of vectors for each case, with its numbers beside it. At 90 degrees the dot product is 0. At 0 degrees it equals the two lengths multiplied, and at 180 degrees minus that.
```

At 90 degrees $\cos\theta = 0$, and multiplying both sides by $\|x\|\,\|y\|$ leaves $x^\top y = 0$. The pair $(1, 1)$ and $(1, -1)$ is an example: $1 \cdot 1 + 1 \cdot (-1) = 0$. Such vectors are **perpendicular**, written $x \perp y$ and said "x is perpendicular to y". In linear algebra the word is **orthogonal**, and it is defined by the inner product itself: $x$ and $y$ are orthogonal when $\langle x, y \rangle = 0$.

At 0 degrees $\cos\theta = 1$, so $x^\top y = \|x\|\,\|y\|$: the two vectors point the same way. At 180 degrees $\cos\theta = -1$, so $x^\top y = -\|x\|\,\|y\|$: they point in opposite directions. These are the two cases where Cauchy-Schwarz holds with equality. Between them the sign of $x^\top y$ says which side of 90 degrees the angle is on: positive for an angle under 90 degrees, negative for one over.

The demo has two arrows that start at the origin. Drag either tip, or tap a point to move the nearer tip there. Find a position for $y$ that is perpendicular to $x = (2, 1)$, then one at 180 degrees.

```js canvas title="Two arrows and their angle" size=340x470 hide-code
// Two vectors from the origin. The reader drags a tip (or taps a point
// to move the nearer tip there); tips snap to whole-number grid points,
// so 0, 90 and 180 degrees can be reached exactly. Below the plot the
// demo writes x, y, the dot product, the lengths, cos(theta) and theta,
// and a strip from -1 to 1 shows where cos(theta) sits.
var X0 = [2, 1], Y0 = [1, 3];
var vx = X0.slice(), vy = Y0.slice();
// Colours for the dark canvas: x is white and solid, y orange and dashed.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
// The plot: -4 to 4 on both axes, one unit = 26 px, centred.
var S = 26, CX = 170, CY = 124, R = 4;
function PX(v) { return CX + v * S; }
function PY(v) { return CY - v * S; }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function len(a) { return Math.sqrt(dot(a, a)); }
// A number as text: a real minus sign, at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function vecText(a) { return '(' + fmt(a[0]) + ', ' + fmt(a[1]) + ')'; }
function arrow(a, colour, dash) {
  var ex = PX(a[0]), ey = PY(a[1]);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = 2.5;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.setLineDash([]);
  // The arrowhead, pointing along the vector.
  var t = Math.atan2(ey - CY, ex - CX);
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(ex - 10 * Math.cos(t - 0.4), ey - 10 * Math.sin(t - 0.4));
  ctx.lineTo(ex - 10 * Math.cos(t + 0.4), ey - 10 * Math.sin(t + 0.4));
  ctx.closePath(); ctx.fill();
  // A ring at the tip shows where to drag.
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.stroke();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // Grid, then axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  for (var i = -R; i <= R; i++) {
    ctx.globalAlpha = i === 0 ? 1 : 0.35;
    ctx.beginPath();
    ctx.moveTo(PX(i), PY(R)); ctx.lineTo(PX(i), PY(-R));
    ctx.moveTo(PX(-R), PY(i)); ctx.lineTo(PX(R), PY(i));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.font = '12px monospace'; ctx.fillStyle = DIM; ctx.textAlign = 'left';
  ctx.fillText('4', PX(4) - 10, PY(0) + 14);
  ctx.fillText('4', PX(0) + 4, PY(4) + 10);
  // The two arrows; a zero vector is drawn as a ring at the origin.
  if (len(vx) > 0) arrow(vx, TEXT, []); else { ctx.strokeStyle = TEXT; ctx.beginPath(); ctx.arc(CX, CY, 7, 0, Math.PI * 2); ctx.stroke(); }
  if (len(vy) > 0) arrow(vy, MOVE, [7, 5]); else { ctx.strokeStyle = MOVE; ctx.beginPath(); ctx.arc(CX, CY, 10, 0, Math.PI * 2); ctx.stroke(); }
  // The numbers.
  var d = dot(vx, vy), nx = len(vx), ny = len(vy);
  var y0 = 254;
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = TEXT; ctx.fillText('x = ' + vecText(vx), 16, y0);
  ctx.fillStyle = MOVE; ctx.fillText('y = ' + vecText(vy), 180, y0);
  ctx.fillStyle = TEXT;
  ctx.fillText('xᵀy = ' + fmt(d), 16, y0 + 24);
  ctx.fillText('|x||y| = ' + fmt(nx * ny), 180, y0 + 24);
  var name, c = null;
  if (nx === 0 || ny === 0) {
    name = 'zero vector: xᵀy = 0, no angle';
  } else {
    c = d / (nx * ny);
    c = Math.max(-1, Math.min(1, c));
    var th = Math.acos(c) * 180 / Math.PI;
    ctx.fillText('cos θ = ' + fmt(c), 16, y0 + 48);
    ctx.fillText('θ = ' + fmt(th) + '°', 180, y0 + 48);
    if (Math.abs(d) < 1e-9) name = '90°: perpendicular';
    else if (Math.abs(c - 1) < 1e-9) name = '0°: same direction';
    else if (Math.abs(c + 1) < 1e-9) name = '180°: opposite directions';
    else if (d > 0) name = 'under 90°: xᵀy > 0';
    else name = 'over 90°: xᵀy < 0';
  }
  ctx.fillStyle = ONE; ctx.fillText(name, 16, y0 + 74);
  // The strip: cos(theta) from -1 to 1, with the three cases marked.
  var L = 40, Rr = 300, SY = 384;
  ctx.strokeStyle = OFF; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(L, SY); ctx.lineTo(Rr, SY); ctx.stroke();
  ctx.font = '12px monospace'; ctx.fillStyle = DIM; ctx.textAlign = 'center';
  var marks = [[-1, '−1', '180°'], [0, '0', '90°'], [1, '1', '0°']];
  for (var m = 0; m < 3; m++) {
    var mx = L + (marks[m][0] + 1) / 2 * (Rr - L);
    ctx.strokeStyle = DIM; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(mx, SY - 9); ctx.lineTo(mx, SY + 9); ctx.stroke();
    ctx.fillText(marks[m][1], mx, SY + 24);
    ctx.fillText(marks[m][2], mx, SY + 40);
  }
  ctx.textAlign = 'left';
  ctx.fillText('cos θ', L, SY - 16);
  if (c !== null) {
    var cx = L + (c + 1) / 2 * (Rr - L);
    ctx.fillStyle = ONE;
    ctx.beginPath(); ctx.arc(cx, SY, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = DIM; ctx.textAlign = 'left';
  ctx.fillText('angle under each value', L, SY + 60);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The grid point under a position, kept inside the plot.
function snap(pos) {
  var gx = Math.round((pos.x - CX) / S), gy = Math.round((CY - pos.y) / S);
  return [Math.max(-R, Math.min(R, gx)), Math.max(-R, Math.min(R, gy))];
}
function inPlot(pos) {
  return pos.x > PX(-R) - 13 && pos.x < PX(R) + 13 && pos.y > PY(R) - 13 && pos.y < PY(-R) + 13;
}
function dist(pos, a) { return Math.hypot(pos.x - PX(a[0]), pos.y - PY(a[1])); }
var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!inPlot(pos)) return;
  var which = dist(pos, vx) <= dist(pos, vy) ? 'x' : 'y';
  var near = Math.min(dist(pos, vx), dist(pos, vy)) < 26;
  // Starting on a tip drags it, and only then is page scrolling blocked.
  // A tap elsewhere moves the nearer tip to that grid point.
  if (near) { e.preventDefault(); dragging = which; }
  if (which === 'x') vx = snap(pos); else vy = snap(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var p = snap(getPos(e));
  if (dragging === 'x') vx = p; else vy = p;
  draw();
}
function release() { dragging = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
draw();
```

> **Answers.**
>
> With $x = (2, 1)$, every $y = (-k, 2k)$ is perpendicular, such as $(-1, 2)$ or $(1, -2)$: $-2k + 2k = 0$. Every $y = (-2k, -k)$ with $k > 0$, such as $(-2, -1)$, is at 180 degrees.

## Parallel is not the same as on top of each other

At 0 or 180 degrees the two vectors are **parallel**. They need not lie on one line: drawn from different starting points, they can sit apart and never meet. A vector has a length and a direction and no fixed place, so an arrow moved parallel to itself is the same vector.

```figure
para
Two pulls u and v on one object, and the parallelogram they close. Each side is the same vector as the side opposite it. The object moves along the diagonal, u + v.
```

The parallelogram law uses this. When one person pulls an object along $u$ and another along $v$, the object moves along the diagonal $u + v$, called the resultant. Copy $v$ to the tip of $u$, and $u$ to the tip of $v$: the copies close a parallelogram, and each pair of opposite sides is one vector drawn in two places.

Stated without a picture: two non-zero vectors are parallel when one is a number times the other, $y = c\,x$. The angle is 0 degrees when $c > 0$ and 180 degrees when $c < 0$.

## The zero vector

The zero vector $\bar 0$, said "zero vector" or "null vector", has every entry 0. Before reading on, work out $x^\top \bar 0$ for any $x$.

> **Answers.**
>
> $$
> \begin{aligned}
> x^\top \bar 0 &= x_1 \cdot 0 + \dots + x_n \cdot 0 \\
> &= 0
> \end{aligned}
> $$

Its dot product with every vector is 0, so by the definition of orthogonal ($\langle x, y \rangle = 0$), the zero vector is orthogonal to every vector, itself included. It still has no angle with any vector: its norm is 0, and the angle formula would divide by 0.

## One pair of vectors, two inner products

A vector space can have any number of inner products. Each symmetric positive definite matrix $A$ gives one, $\langle x, y \rangle = x^\top A y$ ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)), and the dot product is the case $A = I$. Lengths and angles both come from the inner product, so the angle between two fixed vectors can change when the inner product does.

Take $x = (1, 1)$ and $y = (-1, 1)$, and two inner products: the dot product $x^\top y$, and $x^\top A y$ with

$$
A = \operatorname{diag}(2, 1) = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}
$$

$\operatorname{diag}(2, 1)$, said "diag two one", is the matrix with 2 and 1 on its diagonal and 0 elsewhere. It is symmetric, and $a^\top A a = 2a_1^2 + a_2^2$ is positive for every non-zero $a$, so it gives an inner product.

Under the dot product, $x^\top y = 1 \cdot (-1) + 1 \cdot 1 = 0$, so the angle is 90 degrees. The norms are not needed: a numerator of 0 makes the cosine 0.

Under the second inner product every length and the inner product itself are computed with $A$ in the middle.

```figure
calc
The angle under x transpose A y, one step per row. The inner product of x and y is −1, both squared lengths are 3, and the cosine is −1/3.
```

$\cos\theta = -\tfrac13$ gives $\theta \approx 109.47^\circ$. The same two vectors are orthogonal under one inner product and not under the other.

```figure
twoip
The same pair under the two inner products. Under the second, a step along the first axis counts the square root of 2 times as long, so the plane is drawn stretched that way, and the angle opens to about 109.5 degrees.
```

The stretched drawing is exact. With $S = \operatorname{diag}(\sqrt2, 1)$, $S^\top S = A$, so $x^\top A y = (Sx)^\top (Sy)$: the new inner product of $x$ and $y$ is the ordinary dot product of the stretched vectors $Sx = (\sqrt2, 1)$ and $Sy = (-\sqrt2, 1)$.

Try one, using the pair from the three cases. Under the same $A$, find the angle between $x = (1, 1)$ and $y = (1, -1)$. The first step is done: $Ay = (2, -1)$. Finish it.

> **Answers.**
>
> $x^\top A y = 1 \cdot 2 + 1 \cdot (-1) = 1$. $\|x\|^2 = 3$ as before, and $\|y\|^2 = y^\top A y$, which is $1 \cdot 2 + (-1)(-1) = 3$. So $\cos\theta = \tfrac{1}{3}$ and $\theta \approx 70.53^\circ$, where the dot product gave 90 degrees.

$\operatorname{diag}(2, 1)$ is not an orthogonal matrix (orthogonal matrices are the subject of [post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/)): its columns are perpendicular, but the first has length 2, and an orthogonal matrix needs columns of length 1. Putting an orthogonal matrix $Q$ in the middle does not keep the angles either, because $x^\top Q y$ is in general not an inner product. The rotation by 90 degrees, $Q = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, gives $x^\top Q x = -x_1 x_2 + x_2 x_1 = 0$ for every $x$, which fails positive definite. The only matrix that is both orthogonal and symmetric positive definite is $I$. What an orthogonal matrix keeps is the angle between the moved vectors $Qx$ and $Qy$; post 05 shows why.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\langle x, y \rangle$ | "inner product of x and y" | one number from two vectors |
| $\lVert x \rVert$ | "norm of x" | the length of $x$ |
| $x^\top y$ | "x transpose y" | the dot product |
| $\theta$ | "theta" | the angle, 0 to 180 degrees |
| $\iff$ | "if and only if" | each side follows from the other |
| $x \perp y$ | "x perpendicular to y" | $\langle x, y \rangle = 0$ |
| $\bar 0$ | "zero vector" | every entry 0 |
| $\operatorname{diag}(2, 1)$ | "diag two one" | 2 and 1 on the diagonal, 0 elsewhere |

## What to remember

- For non-zero $x$ and $y$, Cauchy-Schwarz puts $\langle x, y \rangle / (\|x\|\,\|y\|)$ between $-1$ and $1$, and that number is $\cos\theta$.
- Cosine is used because on 0 to 180 degrees it meets each value once and is negative for wide angles; sine repeats and is never negative there.
- 90 degrees: $x^\top y = 0$, orthogonal, the directions share no information. 0 degrees: $x^\top y = \|x\|\,\|y\|$. 180 degrees: $x^\top y = -\|x\|\,\|y\|$.
- Parallel vectors are multiples of each other; they need not lie on one line. Two parallel features carry the same information, and one can be dropped.
- The zero vector is orthogonal to every vector, but has no angle with any.
- A space has any number of inner products, and the angle between two vectors depends on which one is used.

## Test yourself

1. Say which case each pair is: (a) $(2, -1)$ and $(1, 2)$; (b) $(-3, 6)$ and $(1, -2)$; (c) $(1, 0)$ and $(1, 1)$.
2. Find the angle between $(3, 4)$ and $(4, 3)$ under the dot product, as a cosine and in degrees.
3. Find the error: "$x = (1, 1)$ and $y = (-1, 1)$ have $x^\top y = 0$, so they are orthogonal under every inner product."
4. Build two columns of a data set, with three rows each, that are not equal but where one is a multiple of the other. What is the angle between them?
5. Sketch two vectors at 180 degrees that do not lie on one line.
6. From post 01: the formula for $\cos\theta$ divides by two norms. Which property of a norm guarantees that the division is safe for non-zero vectors?

> **Answers.**
>
> 1. (a) $2 - 2 = 0$: perpendicular. (b) $-3 - 12 = -15$, and $\|x\|\,\|y\| = \sqrt{45}\sqrt5 = 15$, so $\cos\theta = -1$: opposite directions, $(-3, 6) = -3\,(1, -2)$. (c) $1 > 0$ and the vectors are not multiples: an angle under 90 degrees (it is 45).
> 2. $x^\top y = 12 + 12 = 24$ and both lengths are 5, so $\cos\theta = \tfrac{24}{25} = 0.96$ and $\theta \approx 16.26^\circ$.
> 3. Orthogonal depends on the inner product. Under $x^\top \operatorname{diag}(2, 1)\, y$ the same pair has inner product $-1$ and an angle of about 109.47 degrees.
> 4. For example temperatures in degrees and in tenths of a degree: $(21, 25, 30)$ and $(210, 250, 300)$. One is 10 times the other, so the angle is 0 degrees.
> 5. For example $u$ drawn from $(0, 0)$ to $(2, 1)$, and $-u$ drawn from $(0, 2)$ to $(-2, 1)$: they point in opposite directions and sit on two different lines.
> 6. Positive definite: $\|x\| \ge 0$, and $\|x\| = 0$ only for the zero vector, so the product of two norms of non-zero vectors is positive and never 0.

## Figures

```html figure=why
<svg viewBox="0 0 300 150" role="img" aria-label="Left: the vectors a = (1, 0) and b = (0, 1) at a right angle, with a transpose b = 0. Right: x and y = 2x drawn from one point along the same line.">
  <style>.why-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .why-f { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .why-hf { fill: var(--accent); } .why-hd { fill: var(--fg); }</style>
  <defs><marker id="why-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="why-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="why-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="why-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">perpendicular</text>
  <text class="fig-note" x="160" y="16">parallel</text>
  <path class="fig-line" d="M150 8 V142"/>
  <path class="why-a" d="M40 112 H116" marker-end="url(#why-ah)"/>
  <path class="why-f" d="M40 112 V36" marker-end="url(#why-af)"/>
  <path class="fig-line" d="M50 112 V102 H40"/>
  <text class="fig-text" x="116" y="128" text-anchor="end">a</text>
  <text class="fig-text" x="48" y="42">b</text>
  <text class="fig-text" x="64" y="64">aᵀb = 0</text>
  <path class="why-f" d="M172 112 L276 60" marker-end="url(#why-af)"/>
  <path class="why-a" d="M172 112 L224 86" marker-end="url(#why-ah)"/>
  <text class="fig-text" x="226" y="102">x</text>
  <text class="fig-text" x="276" y="50" text-anchor="end">y = 2x</text>
  <text class="fig-note" x="160" y="138">same direction</text>
  <text class="fig-note" x="8" y="138">different directions</text>
</svg>
```

```html figure=band
<svg viewBox="0 0 300 96" role="img" aria-label="A number line with the band from minus k to k highlighted: |a| at most k. The two ends are where |a| = k. With k = 1 the band runs from minus 1 to 1.">
  <style>.band-in { fill: var(--surface); stroke: var(--accent); } .band-end { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 46 H288"/>
  <rect class="band-in" x="70" y="40" width="160" height="12" rx="3"/>
  <circle class="band-end" cx="70" cy="46" r="5"/>
  <circle class="band-end" cx="230" cy="46" r="5"/>
  <path class="fig-line" d="M150 40 V52"/>
  <text class="fig-note" x="70" y="68" text-anchor="middle">−k</text>
  <text class="fig-note" x="150" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="68" text-anchor="middle">k</text>
  <text class="fig-text" x="150" y="30" text-anchor="middle">|a| at most k</text>
  <text class="fig-note" x="70" y="30" text-anchor="middle">|a| = k</text>
  <text class="fig-note" x="230" y="30" text-anchor="middle">|a| = k</text>
  <text class="fig-text" x="150" y="90" text-anchor="middle">k = 1: −1 to 1</text>
</svg>
```

```html figure=sincos
<svg viewBox="0 0 300 192" role="img" aria-label="Cosine and sine of theta from 0 to 180 degrees. Cosine falls from 1 to minus 1. Sine rises from 0 to 1 at 90 degrees and falls back to 0. At 30 and 150 degrees the sine is 1/2 both times, while the cosine is 0.87 and minus 0.87.">
  <style>.sincos-c { fill: none; stroke: var(--accent); stroke-width: 1.5; } .sincos-s { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .sincos-g { fill: none; stroke: var(--line); stroke-dasharray: 2 3; } .sincos-pc { fill: var(--accent); } .sincos-ps { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 20 V170 M40 95 H290"/>
  <text class="fig-note" x="34" y="29" text-anchor="end">1</text>
  <text class="fig-note" x="34" y="99" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="169" text-anchor="end">−1</text>
  <path class="sincos-g" d="M81.7 34.4 V172"/>
  <path class="sincos-g" d="M248.3 60 V172"/>
  <path class="sincos-g" d="M81.7 60 H248.3"/>
  <polyline class="sincos-s" points="40 95 46.9 88.9 53.9 82.8 60.8 76.9 67.8 71.1 74.7 65.4 81.7 60 88.6 54.8 95.6 50 102.5 45.5 109.4 41.4 116.4 37.7 123.3 34.4 130.3 31.6 137.2 29.2 144.2 27.4 151.1 26.1 158.1 25.3 165 25 171.9 25.3 178.9 26.1 185.8 27.4 192.8 29.2 199.7 31.6 206.7 34.4 213.6 37.7 220.6 41.4 227.5 45.5 234.4 50 241.4 54.8 248.3 60 255.3 65.4 262.2 71.1 269.2 76.9 276.1 82.8 283.1 88.9 290 95"/>
  <polyline class="sincos-c" points="40 25 46.9 25.3 53.9 26.1 60.8 27.4 67.8 29.2 74.7 31.6 81.7 34.4 88.6 37.7 95.6 41.4 102.5 45.5 109.4 50 116.4 54.8 123.3 60 130.3 65.4 137.2 71.1 144.2 76.9 151.1 82.8 158.1 88.9 165 95 171.9 101.1 178.9 107.2 185.8 113.1 192.8 118.9 199.7 124.6 206.7 130 213.6 135.2 220.6 140 227.5 144.5 234.4 148.6 241.4 152.3 248.3 155.6 255.3 158.4 262.2 160.8 269.2 162.6 276.1 163.9 283.1 164.7 290 165"/>
  <circle class="sincos-ps" cx="81.7" cy="60" r="3.5"/>
  <circle class="sincos-pc" cx="81.7" cy="34.4" r="3.5"/>
  <circle class="sincos-ps" cx="248.3" cy="60" r="3.5"/>
  <circle class="sincos-pc" cx="248.3" cy="155.6" r="3.5"/>
  <text class="fig-text" x="48" y="16">cosine</text>
  <text class="fig-text" x="165" y="16" text-anchor="middle">sine</text>
  <text class="fig-note" x="165" y="54" text-anchor="middle">sin = 1/2</text>
  <text class="fig-note" x="89.7" y="26.4">0.87</text>
  <text class="fig-note" x="240.3" y="167.6" text-anchor="end">−0.87</text>
  <text class="fig-note" x="40" y="186" text-anchor="start">0°</text>
  <text class="fig-note" x="81.7" y="186" text-anchor="middle">30°</text>
  <text class="fig-note" x="165" y="186" text-anchor="middle">90°</text>
  <text class="fig-note" x="248.3" y="186" text-anchor="middle">150°</text>
  <text class="fig-note" x="290" y="186" text-anchor="end">180°</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 280" role="img" aria-label="Three rows. 90 degrees: x = (1, 1), y = (1, minus 1), x transpose y = 0. 0 degrees: x = (1, 1), y = (2, 2), x transpose y = 4, the two lengths multiplied. 180 degrees: x = (1, 1), y = (minus 2, minus 2), x transpose y = minus 4.">
  <style>.cases-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cases-f { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .cases-hf { fill: var(--accent); } .cases-hd { fill: var(--fg); }</style>
  <defs><marker id="cases-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="cases-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="cases-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="cases-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="cases-f" d="M55 50 L75 70" marker-end="url(#cases-af)"/>
  <path class="cases-a" d="M55 50 L75 30" marker-end="url(#cases-ah)"/>
  <path class="fig-line" d="M59.9 45.1 L64.9 50 L59.9 54.9"/>
  <text class="fig-text" x="80" y="32">x</text>
  <text class="fig-text" x="80" y="78">y</text>
  <text class="fig-text" x="128" y="34">angle 90°</text>
  <text class="fig-note" x="128" y="54">x = (1, 1), y = (1, −1)</text>
  <text class="fig-text" x="128" y="74">xᵀy = 1 − 1 = 0</text>
  <path class="fig-line" d="M8 96 H292"/>
  <path class="cases-f" d="M40 164 L80 124" marker-end="url(#cases-af)"/>
  <path class="cases-a" d="M40 164 L60 144" marker-end="url(#cases-ah)"/>
  <text class="fig-text" x="65" y="146">x</text>
  <text class="fig-text" x="85" y="126">y</text>
  <text class="fig-text" x="128" y="126">angle 0°</text>
  <text class="fig-note" x="128" y="146">x = (1, 1), y = (2, 2)</text>
  <text class="fig-text" x="128" y="166">xᵀy = 4 = ‖x‖‖y‖</text>
  <path class="fig-line" d="M8 188 H292"/>
  <path class="cases-f" d="M62 230 L22 270" marker-end="url(#cases-af)"/>
  <path class="cases-a" d="M62 230 L82 210" marker-end="url(#cases-ah)"/>
  <text class="fig-text" x="87" y="212">x</text>
  <text class="fig-text" x="17" y="274" text-anchor="end">y</text>
  <text class="fig-text" x="128" y="218">angle 180°</text>
  <text class="fig-note" x="128" y="238">x = (1, 1), y = (−2, −2)</text>
  <text class="fig-text" x="128" y="258">xᵀy = −4 = −‖x‖‖y‖</text>
</svg>
```

```html figure=para
<svg viewBox="0 0 300 172" role="img" aria-label="A parallelogram. From one object, u = (3, 1) and v = (1, 2) are drawn; a copy of v from the tip of u and a copy of u from the tip of v meet at the far corner. The diagonal u + v = (4, 3) runs from the object to that corner.">
  <style>.para-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .para-m { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .para-d { fill: none; stroke: var(--accent); stroke-width: 2; } .para-hd { fill: var(--fg); } .para-hm { fill: var(--muted); } .para-hf { fill: var(--accent); } .para-obj { fill: var(--fg); }</style>
  <defs><marker id="para-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="para-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="para-am" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="para-hm" d="M0 0 L8 4 L0 8 z"/></marker><marker id="para-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="para-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="para-d" d="M60 140 L220 20" marker-end="url(#para-af)"/>
  <path class="para-a" d="M60 140 L180 100" marker-end="url(#para-ah)"/>
  <path class="para-a" d="M60 140 L100 60" marker-end="url(#para-ah)"/>
  <path class="para-m" d="M180 100 L220 20" marker-end="url(#para-am)"/>
  <path class="para-m" d="M100 60 L220 20" marker-end="url(#para-am)"/>
  <rect class="para-obj" x="55" y="135" width="10" height="10"/>
  <text class="fig-note" x="60" y="164" text-anchor="middle">object</text>
  <text class="fig-text" x="126" y="136">u</text>
  <text class="fig-text" x="70" y="96" text-anchor="end">v</text>
  <text class="fig-note" x="208" y="68">v (moved)</text>
  <text class="fig-note" x="152" y="30" text-anchor="middle">u (moved)</text>
  <text class="fig-text" x="146" y="92">u + v</text>
</svg>
```

```html figure=calc
<svg viewBox="0 0 300 228" role="img" aria-label="Five steps. A times y = (minus 2, 1). x transpose A y = minus 1. A times x = (2, 1), so the squared length of x is 3, and of y is 3. cos theta = minus 1 over root 3 times root 3 = minus 1/3.">
  <style>.calc-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">1  A times y</text>
  <text class="fig-text" x="8" y="40">Ay = (2·(−1), 1·1) =</text>
  <rect class="calc-new" x="238" y="26" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="40" text-anchor="middle">(−2, 1)</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="8" y="64">2  inner product</text>
  <text class="fig-text" x="8" y="84">xᵀAy = 1·(−2) + 1·1 =</text>
  <rect class="calc-new" x="238" y="70" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="84" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-note" x="8" y="108">3  length of x, with Ax = (2, 1)</text>
  <text class="fig-text" x="8" y="128">‖x‖² = xᵀAx = (1, 1)·(2, 1) =</text>
  <rect class="calc-new" x="238" y="114" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="128" text-anchor="middle">3</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8" y="152">4  length of y</text>
  <text class="fig-text" x="8" y="172">‖y‖² = yᵀAy = (−1, 1)·(−2, 1) =</text>
  <rect class="calc-new" x="238" y="158" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="172" text-anchor="middle">3</text>
  <path class="fig-line" d="M8 180 H292"/>
  <text class="fig-note" x="8" y="196">5  cosine, with ‖x‖ ‖y‖ = 3</text>
  <text class="fig-text" x="8" y="216">cos = xᵀAy / (‖x‖ ‖y‖) = −1 / 3 =</text>
  <rect class="calc-new" x="238" y="202" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="216" text-anchor="middle">−1/3</text>
</svg>
```

```html figure=twoip
<svg viewBox="0 0 300 172" role="img" aria-label="Left, under x transpose y: x = (1, 1) and y = (minus 1, 1) at 90 degrees, cos theta = 0. Right, under x transpose A y: the plane stretched by root 2 along the first axis, the same pair at about 109.5 degrees, cos theta = minus 1/3.">
  <style>.twoip-g { fill: none; stroke: var(--line); } .twoip-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twoip-f { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .twoip-hd { fill: var(--fg); } .twoip-hf { fill: var(--accent); }</style>
  <defs><marker id="twoip-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="twoip-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="twoip-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="twoip-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M150 8 V164"/>
  <path class="twoip-g" d="M35 56 V116 M75 90 V116 M115 56 V116 M25 106 H125 M25 66 H125"/>
  <path class="twoip-a" d="M75 106 L115 66" marker-end="url(#twoip-ah)"/>
  <path class="twoip-f" d="M75 106 L35 66" marker-end="url(#twoip-af)"/>
  <path class="fig-line" d="M81.4 99.6 L75 93.3 L68.6 99.6"/>
  <text class="fig-note" x="75" y="82" text-anchor="middle">90°</text>
  <text class="fig-text" x="118" y="60">x</text>
  <text class="fig-text" x="32" y="60" text-anchor="end">y</text>
  <text class="fig-note" x="75" y="20" text-anchor="middle">dot product</text>
  <text class="fig-text" x="75" y="138" text-anchor="middle">xᵀy = 0</text>
  <text class="fig-text" x="75" y="158" text-anchor="middle">cosine 0</text>
  <path class="twoip-g" d="M168.4 56 V116 M225 90 V116 M281.6 56 V116 M154.3 106 H295.7 M154.3 66 H295.7"/>
  <path class="twoip-a" d="M225 106 L281.6 66" marker-end="url(#twoip-ah)"/>
  <path class="twoip-f" d="M225 106 L168.4 66" marker-end="url(#twoip-af)"/>
  <path class="fig-line" d="M236.4 97.9 A14 14 0 0 0 213.6 97.9"/>
  <text class="fig-note" x="225" y="82" text-anchor="middle">109.5°</text>
  <text class="fig-text" x="284.6" y="60">x</text>
  <text class="fig-text" x="165.4" y="60" text-anchor="end">y</text>
  <text class="fig-note" x="225" y="20" text-anchor="middle">xᵀAy</text>
  <text class="fig-text" x="225" y="138" text-anchor="middle">xᵀAy = −1</text>
  <text class="fig-text" x="225" y="158" text-anchor="middle">cosine −1/3</text>
</svg>
```
