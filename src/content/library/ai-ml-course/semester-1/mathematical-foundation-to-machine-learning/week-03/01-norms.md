---
title: "Norms: measuring the length of a vector"
date: 2026-11-21
description: "Three ways to measure how long a vector is, the p-norm that unifies them, and the three properties every norm must have."
---

A [vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) is a list of numbers. Often you need a single number that says how long it is. A norm is a rule that gives you that single number.

There is more than one sensible rule, so there is more than one norm. That matters in machine learning: a model misses each training row by some amount. The list of misses is a vector, and the norm of that vector tells you how wrong the model is overall. The loss function of linear regression, for example, is built from the straight-line length of that list of misses.

More broadly, norms belong to analytic geometry, the study of ordinary vectors such as $a\hat{i} + b\hat{j}$. Once you have a norm you have the length of a vector, the unit vector made from it (a vector of length 1 in the same direction), and the [distance between two vectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/). The [angle between two vectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) uses their lengths too, together with the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/). A small distance between two feature columns tells you they [nearly repeat each other's information](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/).

## Length, the school way

A vector in the plane is $\bar{r} = a\hat{i} + b\hat{j}$. The symbols $\hat{i}$ and $\hat{j}$ (said "i hat" and "j hat") are [arrows of length 1 along the two axes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/), and $a$, $b$ are the numbers in front of them.

Because $a\hat{i}$ and $b\hat{j}$ meet at a right angle, Pythagoras' theorem gives the length directly:

$$
|\bar{r}| = \sqrt{a^2 + b^2}
$$

The notation $|\bar{r}|$ is said "the magnitude of r".

Take $\bar{r} = 3\hat{i} + 4\hat{j}$. The two legs of the right triangle are 3 and 4, so the length is $\sqrt{9 + 16} = \sqrt{25} = 5$.

```figure
school
The vector r from the origin to (3, 4), forming a right triangle with legs 3 and 4 and length 5.
```

From here on we use a new notation: double bars, $\|\bar{r}\|$, said "the norm of r". The value is the same as $|\bar{r}|$ for now. The reason for double bars is to keep the length of a vector apart from $|a|$, the size of a single number. The double bars also leave room for a label that says which way of measuring you mean.

## One vector, three lengths

Before looking at the next figure, try these three questions about the point $(3, 4)$.

- How far is it from the origin for a car on a grid of streets, driving only along the grid lines?
- How far for a bird flying straight?
- What is the longest single step along one axis?

The answers are 7, 5, and 4. Each one is a different norm of the same vector.

```figure
three
The vector (3, 4) measured three ways: along the grid (7), in a straight line (5), and by the longer leg alone (4).
```

**L1 norm** (also called the Manhattan norm): add the sizes of the entries. $3 + 4 = 7$. The name comes from the streets of Manhattan, which form a grid. A car going between two corners drives the two legs of the triangle, not the diagonal.

**L2 norm** (also called the Euclidean norm): the straight-line length, the school one. $\sqrt{9 + 16} = 5$.

**L-infinity norm** (written $L_\infty$, said "L infinity"): the size of the largest entry. $\max(3, 4) = 4$. The figures label it L-inf.

Which one to use depends on what the numbers stand for: distance by road, distance in a straight line, or the worst single amount.

## The p-norm

L1 and L2 are two members of one family. To write it down, let $x = (x_1, x_2, \ldots, x_n)$ be a vector with $n$ entries. It is written as a row here; as a [column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) it is the same vector. From here on, no bar over $x$.

For a real number $p \ge 1$ (not only whole numbers):

$$
\|x\|_p = \left(
  |x_1|^p + \cdots + |x_n|^p
\right)^{1/p}
$$

The notation $\|x\|_p$ is said "the p-norm of x". Each $|x_i|$ is the size of the $i$-th entry, its value without the sign.

The order of work: take the size of each entry to the power $p$, add those powers together, then take the result to the power $1/p$ (the $p$-th root of the sum).

Setting $p = 1$ and $p = 2$ recovers the two norms from before:

$$
\begin{aligned}
\|x\|_1 &= ( |x_1|^1 + \cdots
  + |x_n|^1 )^{1} \\
&= |x_1| + \cdots + |x_n| \\[6pt]
\|x\|_2 &= ( |x_1|^2 + \cdots
  + |x_n|^2 )^{1/2} \\
&= \sqrt{x_1^2 + \cdots + x_n^2}
\end{aligned}
$$

The absolute value bars inside the formula matter. When $p$ is even, such as 2, the bars can go, because an even power of a real number is never negative. But when $p$ is odd, the bars are essential. Without them, $p = 1$ gives $(1, -1)$ the length $1 + (-1) = 0$, and $p = 3$ gives $(-2, 1)$ the sum $-8 + 1 = -7$. Neither is a sensible length. With the bars, those sums become $1 + 1 = 2$ and $8 + 1 = 9$, as they should.

What about $p$ below 1? The formula does not give a norm for vectors with two or more entries. The reason is the triangle inequality, which we will reach shortly.

### Large p gives L-infinity

Look at $(3, 4)$ under larger and larger $p$:

| $p$ | $\lVert (3, 4) \rVert_p$ |
| --- | --- |
| 1 | 7 |
| 2 | 5 |
| 3 | about 4.50 |
| 4 | about 4.28 |
| 6 | about 4.11 |
| 8 | about 4.05 |
| 10 | about 4.02 |
| $\infty$ | 4 |

The values fall towards 4 and never go below it. Why? A high power makes the largest entry dominate the sum: $4^{10}$ is about 18 times $3^{10}$. The root then brings the total back close to that largest entry.

In the limit as $p$ grows without bound:

$$
\|x\|_\infty
  = \max( |x_1|, \ldots, |x_n| )
$$

The symbol $\max$ means the largest of the numbers in the brackets.

What are the L1, L2, and L-infinity norms of $(-6, 8)$?

> **Answers.** $6 + 8 = 14$. $\sqrt{36 + 64} = 10$. $8$. The minus sign changes nothing: each of these three norms uses only the sizes of the entries.

## The unit circle of each norm

Draw every vector of length 1. The shape you get is different for each norm. It is called the norm's unit circle, even when it is not round.

```figure
balls
Unit circles of L1 (diamond), L2 (circle), and L-infinity (square), all at the same scale.
```

Why a diamond for L1? The condition is $|x_1| + |x_2| = 1$. In the top right quarter, where both entries are 0 or more, that becomes $x_1 + x_2 = 1$, a straight line from $(1, 0)$ to $(0, 1)$. The other three quarters are mirror images.

Why a square for L-infinity? The condition is that the largest size is 1. Both $(1, 0.5)$ and $(0.3, 1)$ have L-infinity length 1.

Why a circle for L2? Every point at straight-line distance 1 from the origin.

The diamond fits inside the circle, and the circle fits inside the square. They all touch on the axes, at 1 and $-1$. For every vector:

$$
\|x\|_\infty \le \|x\|_2 \le \|x\|_1
$$

Check with $(3, 4)$: $4 \le 5 \le 7$.

The nesting follows from the ordering. A point on the diamond has L1 length 1, so its L2 length is at most 1, so it lies on or inside the circle. The same step takes you from the circle to the square.

As $p$ grows from 1, the shape fills out from the diamond, passes through the circle at $p = 2$, and approaches the square. The demo below shows this in motion. Move the slider to change $p$. The orange shape is the unit circle for that value. The grey dashed shapes are $p = 1$, 2, and infinity for reference. The ring on the orange shape marks $(3, 4)$ divided by its own $p$-norm, which is a vector of length 1 in the direction of $(3, 4)$. The strip under the slider shows the length of $(3, 4)$ at every stop, from 7 down to 4.

Try this: find the first stop of the slider where the length of $(3, 4)$ drops below 4.1.

```js canvas title="Move p" size=340x404 hide-code
// The unit circle of the p-norm: every vector (a, b) with length 1 when
// lengths are measured with the p the slider sets. The grey dashed shapes
// are p = 1 (diamond), p = 2 (circle) and p = infinity (square). The ring
// is (3, 4) divided by its p-norm, which lies on the orange shape.
var STOPS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 15, 20, Infinity];
var k = 4;                          // the slider starts at p = 2
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', OFF = '#4a4e5c';
//
// The plot: centre (100, 168), one unit = 62 px, from -1.4 to 1.4.
var CX = 100, CY = 168, S = 62;
function X(a) { return CX + a * S; }
function Y(b) { return CY - b * S; }
//
// The slider track, and the strip under it.
var TL = 40, TR = 316, TRACK = 300;
function stopX(i) { return TL + i / (STOPS.length - 1) * (TR - TL); }
function stripY(v) { return 374 - (v - 4) * 12; }   // length 4 low, 7 high
//
// The p-norm of (a, b).
function norm(a, b, p) {
  a = Math.abs(a); b = Math.abs(b);
  if (p === Infinity) return Math.max(a, b);
  return Math.pow(Math.pow(a, p) + Math.pow(b, p), 1 / p);
}
function pText(p) { return p === Infinity ? 'infinity' : String(p); }
//
// Draw the unit circle of p: in each direction, go out until length is 1.
function shape(p, colour, dash, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  for (var i = 0; i <= 720; i++) {
    var t = i / 720 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
    var r = 1 / norm(c, s, p);
    if (i === 0) ctx.moveTo(X(r * c), Y(r * s));
    else ctx.lineTo(X(r * c), Y(r * s));
  }
  ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);
}
//
function draw() {
  var p = STOPS[k], len = norm(3, 4, p);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // The value of p, and the length of (3, 4) under it.
  ctx.font = '16px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('p = ' + pText(p), 16, 24);
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('length of (3, 4): ' + len.toFixed(2), 16, 48);
  // Axes, the three grey shapes, then the shape for p.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X(-1.4), CY); ctx.lineTo(X(1.4), CY);
  ctx.moveTo(CX, Y(1.4)); ctx.lineTo(CX, Y(-1.4));
  ctx.stroke();
  shape(1, DIM, [3, 4], 1);
  shape(2, DIM, [3, 4], 1);
  shape(Infinity, DIM, [3, 4], 1);
  shape(p, MOVE, [], 2.5);
  // The ring: (3, 4) scaled to length 1 under this p.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CX, CY); ctx.lineTo(X(3 / len), Y(4 / len));
  ctx.stroke();
  ctx.beginPath(); ctx.arc(X(3 / len), Y(4 / len), 5, 0, Math.PI * 2); ctx.stroke();
  // Words beside the plot.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('grey dashed:', 196, 104);
  ctx.fillText('p = 1, 2 and', 196, 120);
  ctx.fillText('infinity', 196, 136);
  ctx.fillStyle = TEXT;
  ctx.fillText('ring: (3, 4)', 196, 184);
  ctx.fillText('divided by', 196, 200);
  ctx.fillText('its length', 196, 216);
  // The slider.
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('p', 16, TRACK + 5);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(stopX(k), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  // The strip: the length of (3, 4) at every stop of the slider.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (var i = 0; i < STOPS.length; i++) {
    var y = stripY(norm(3, 4, STOPS[i]));
    if (i === 0) ctx.moveTo(stopX(i), y); else ctx.lineTo(stopX(i), y);
  }
  ctx.stroke();
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(TL, stripY(4)); ctx.lineTo(TR, stripY(4)); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(stopX(k), stripY(len), 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('7', 24, stripY(7) + 4);
  ctx.fillText('4', 24, stripY(4) + 4);
  ctx.fillText('length of (3, 4) for each p', TL, 398);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
// The slider and the strip under it both take taps: from y 274 to 386.
function onSlider(pos) { return pos.y > TRACK - 26 && pos.y < 386; }
function setFrom(pos) {
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS.length - 1));
  k = Math.max(0, Math.min(STOPS.length - 1, i));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onSlider(pos)) {
    e.preventDefault();
    dragging = true;
    setFrom(pos);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
//
draw();
```

> **Answers.** $p = 8$, where the length is about 4.05. At $p = 6$ it is still about 4.11. The length comes down towards 4, the larger entry.

## L2 is the distance from the origin

The origin is the zero vector $0 = (0, 0, \ldots, 0)$. The L2 norm of $x$ is the straight-line distance from the origin to the point $x$. With two entries, this is just the distance formula:

$$
\begin{aligned}
&\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2} \\
&= \sqrt{x_1^2 + x_2^2}
  = \|x\|_2
\end{aligned}
$$

The same works with $n$ entries: one more square under the root for each. The [distance between any two vectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) $x$ and $y$ is the length of their difference, $\|x - y\|$.

L2 is the norm used most in machine learning and deep learning:

- The sum of squared errors of linear regression is the square of the L2 norm of the list of misses.
- [Ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) adds the squared L2 norm of the weights to the loss, times a chosen number, as a [penalty for large weights](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/).
- [Lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) adds the L1 norm of the weights in the same way.
- Why the two penalties behave differently is covered in the [full post on L1 and L2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/).

## A norm is a function

A norm takes a vector in and returns a real number out. Under L2, the vector $x = (1, 2)$ goes to $\sqrt{1^2 + 2^2} = \sqrt{5}$. Two different vectors can share a length: $(3, 4)$ and $(-3, -4)$ both go to 5. Only $(0, 0)$ goes to 0.

```figure
map
The L2 norm as a function, taking (3, 4) and (−3, −4) both to 5, (1, 2) to the square root of 5, and (0, 0) to 0.
```

In notation:

$$
\|\cdot\| : V \to \mathbb{R},
  \quad x \mapsto \|x\|
$$

Here $V$ is a [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) and $\mathbb{R}$ is the real numbers. The arrow $V \to \mathbb{R}$ (said "from V to R") means the function takes members of $V$ and returns real numbers. The dot in $\|\cdot\|$ holds the place of the vector that goes in. The notation $x \mapsto \|x\|$ (said "x maps to the norm of x") says what happens to one vector.

If you prefer a Java signature: `double norm(Vector x)`.

## What makes a function a norm

Many functions take a vector and return a number: the first entry, the sum of the entries, the sum of the squares. Few of them behave like a length.

A function $\|\cdot\| : V \to \mathbb{R}$ is called a norm when all three properties below hold, for every real number $\lambda$ and all vectors $x$, $y$ in $V$. The letter $\lambda$ (said "lambda") is a Greek letter standing for a [scalar](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) here. One failing case is enough to rule a function out.

### Absolutely homogeneous

$$
\|\lambda x\| = |\lambda| \, \|x\|
$$

Scaling a vector scales its length by the size of the scale factor. The formula uses $|\lambda|$ and not $\lambda$ because $\lambda = -1$ turns the arrow round without changing its length. A length is never negative.

```figure
homog
The vector x = (3, 4) has length 5. Doubling it gives 2x = (6, 8), length 10. Negating it gives −x = (−3, −4), length 5.
```

A function that fails this property: the squared length $x_1^2 + x_2^2$. For $(3, 4)$ it gives 25. For $(6, 8)$ it gives 100, which is four times as much, not two.

### The triangle inequality

$$
\|x + y\| \le \|x\| + \|y\|
$$

The length of a sum is never more than the sum of the lengths.

```figure
tri
Vectors x = (4, 1) and y = (1, 3) form a triangle with their sum x + y = (5, 4). The two separate lengths add to about 7.3, but the sum vector is only about 6.4.
```

Under L2: $\|x\| = \sqrt{17}$, about 4.1. $\|y\| = \sqrt{10}$, about 3.2. Their sum is about 7.3. But $\|x + y\| = \sqrt{41}$, about 6.4, which is less. The name comes from the shape: the three arrows form a triangle, and one side is never longer than the other two together.

Under L2, equality holds only when $x$ and $y$ point the same way, or one of them is 0. There is no detour in that case. Other norms can reach equality in more cases. Under L1, take $(1, 0)$ and $(0, 1)$: their sum $(1, 1)$ has L1 length 2, which equals $1 + 1$, even though the two vectors are at right angles. A car on the street grid does not benefit from a diagonal.

The [triangle inequality for distances](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) is built on this property.

A function that fails: the $p$-norm formula with $p = \tfrac12$. Each of $(1, 0)$ and $(0, 1)$ gets the value 1. Their sum $(1, 1)$ gets $(1^{1/2} + 1^{1/2})^2 = 2^2 = 4$, which is more than $1 + 1 = 2$. The same two vectors rule out every $p$ between 0 and 1: $(1, 1)$ gets $2^{1/p}$, which is more than 2 when $1/p > 1$. This is why the $p$-norm requires $p \ge 1$.

### Positive definite

$$
\begin{aligned}
\|x\| &\ge 0 \\
\|x\| = 0 &\iff x = 0
\end{aligned}
$$

The norm is never negative. It is 0 for the zero vector and for no other. The symbol $\iff$ is said "if and only if" and means each side implies the other. In $x = 0$ the right-hand side is the zero vector; in $\|x\| = 0$ the right-hand side is the number zero.

A function that fails: $|x_1|$, the size of the first entry. It gives $(0, 5)$ the length 0, even though that is not the zero vector. The same fault appears in the $p = 1$ formula without absolute values: $(1, -1)$ gets 0.

The same term, [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), is used of matrices too.

### Which functions pass

L1, L2, L-infinity, and every $p$-norm with $p \ge 1$ satisfy all three properties.

For each function below, defined on $x = (x_1, x_2)$, decide whether it is a norm. If it is not, which property breaks?

(a) $|x_1| + 2|x_2|$

(b) $x_1 + x_2$

(c) $\max(|x_1|, |x_2|)$

(d) $|x_2|$

(e) $x_1^2 + x_2^2$

> **Answers.** (a) Norm. This is L1 with the second entry counted twice. All three properties still hold. (b) Not a norm. $(-1, 0)$ gets $-1$, which is negative, so it is not positive definite. It is also not absolutely homogeneous: $(1, 0)$ gets 1, and $-1$ times it gets $-1$, not 1. (c) Norm. This is L-infinity. (d) Not a norm. $(5, 0)$ gets 0, so it is not positive definite. (e) Not a norm. Doubling a vector multiplies the value by 4, not 2, so it is not absolutely homogeneous. It also breaks the triangle inequality: $(1, 0)$ added to itself gets 4, which is more than $1 + 1$.

## Unit vectors

A unit vector is a vector of length 1. The basis vectors $\hat{i}$ and $\hat{j}$ are two examples. Any vector except the zero vector, divided by its own length, becomes a unit vector:

$$
\hat{x} = \frac{x}{\|x\|}
$$

The notation $\hat{x}$ is said "x hat". It points in the same direction as $x$, because you are dividing by a positive number.

Why does it have length 1? Use the first property (absolutely homogeneous) with $\lambda = 1/\|x\|$, which is positive:

$$
\left\| \frac{1}{\|x\|} \, x \right\|
  = \frac{1}{\|x\|} \, \|x\| = 1
$$

Under L2, with $x = (3, 4)$:

$$
\begin{aligned}
\hat{x} &= \tfrac{1}{5} (3, 4)
  = (0.6, 0.8) \\
\|\hat{x}\|_2
  &= \sqrt{0.36 + 0.64} = 1
\end{aligned}
$$

The result depends on the norm. Under L1, the unit vector in the direction of $(3, 4)$ is $(3, 4)/7 = (\tfrac37, \tfrac47)$, whose entry sizes add to 1.

```figure
unit
The vector (3, 4) shrunk onto the unit circle: by 5 onto the L2 circle, by 7 onto the L1 diamond. Same direction both times.
```

The zero vector has no unit vector. Its length is 0, and you cannot divide by 0.

On this site, "the unit vector" with no norm named means the L2 one.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\lvert \bar{r} \rvert$ | "magnitude of r": the school length of a vector |
| $\lvert x_i \rvert$ | "size of x i": the $i$-th entry without its sign |
| $\lVert x \rVert$ | "norm of x": the length of $x$ under a norm |
| $\lVert x \rVert_p$ | "p-norm of x": the length under the $p$-norm |
| $\lVert x \rVert_\infty$ | "L infinity norm of x": the size of the largest entry |
| $\max$ | "max": the largest of a list |
| $V \to \mathbb{R}$ | "from V to R": takes vectors, returns real numbers |
| $x \mapsto \lVert x \rVert$ | "x maps to the norm of x": what happens to one vector |
| $\lambda$ | "lambda": a scalar |
| $\iff$ | "if and only if": each side implies the other |
| $\hat{x}$ | "x hat": the unit vector of $x$ |

## What to remember

- A norm gives one number for a vector, its length. L2 is the straight-line length. L1 is the sizes of the entries added. L-infinity is the largest size.
- The $p$-norm is $(|x_1|^p + \cdots + |x_n|^p)^{1/p}$ with $p \ge 1$ and absolute values inside. $p = 1$ is L1, $p = 2$ is L2, and large $p$ approaches L-infinity.
- Vectors of length 1 form a diamond under L1, a circle under L2, and a square under L-infinity.
- A norm is a function from a vector space to the real numbers with three properties: absolutely homogeneous, the triangle inequality, and positive definite (never negative, 0 only for the zero vector).
- A non-zero vector divided by its norm gives a unit vector in the same direction.
- L2 is the norm used most in machine learning, for losses and for the ridge penalty.

## Test yourself

1. Let $x = (1, -2, 2)$. Find $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$, and the L2 unit vector.

2. Find the error: $\|(-3, 4)\|_1 = -3 + 4 = 1$.

3. Sketch every vector $x$ in the plane with $\|x\|_1 = 2$.

4. Find a vector whose L1 and L2 norms are equal. Which vectors have this property?

5. Using only the three properties, show that $\|-x\| = \|x\|$ for every $x$.

6. The set of all vectors in $\mathbb{R}^2$ with $\|x\|_2 = 1$: is it a [subspace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)?

> **Answers.**
>
> 1. $\|x\|_1 = 1 + 2 + 2 = 5$. $\|x\|_2 = \sqrt{1 + 4 + 4} = 3$. $\|x\|_\infty = 2$. The L2 unit vector is $(\tfrac13, -\tfrac23, \tfrac23)$.
> 2. The L1 norm adds sizes, so the minus sign goes: $3 + 4 = 7$.
> 3. A diamond with corners at $(2, 0)$, $(0, 2)$, $(-2, 0)$, $(0, -2)$. It is the L1 unit diamond scaled up by 2.
> 4. $(0, 5)$: both norms give 5. Exactly the vectors with at most one non-zero entry have this property, because the sum of sizes and the root of the sum of squares are then both that one size.
> 5. Use absolute homogeneity with $\lambda = -1$: $\|-x\| = |-1| \, \|x\| = \|x\|$.
> 6. No. The zero vector has length 0, so it is not in the set, and every subspace must contain the zero vector. Also, doubling $(1, 0)$ gives a vector of length 2, which leaves the set.

## Figures

```html figure=school
<svg viewBox="0 0 300 172" role="img" aria-label="The vector r equals 3 i hat plus 4 j hat drawn from the origin to the point (3, 4) on a grid. Its two legs, 3 along and 4 up, meet at a right angle, and its length is the square root of 3 squared plus 4 squared, which is 5.">
  <style>.school-grid { fill: none; stroke: var(--line); } .school-leg { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .school-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .school-ahead { fill: var(--accent); } .school-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="school-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="school-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="school-grid" d="M40 150 V30 M70 150 V30 M100 150 V30 M130 150 V30 M160 150 V30 M40 150 H160 M40 120 H160 M40 90 H160 M40 60 H160 M40 30 H160"/>
  <path class="school-leg" d="M40 150 H130 V30"/>
  <path class="fig-line" d="M122 150 V142 H130"/>
  <path class="school-hi" d="M40 150 L127.6 33.2" marker-end="url(#school-head)"/>
  <text class="fig-note" x="85" y="166" text-anchor="middle">3î</text>
  <text class="fig-note" x="136" y="94">4ĵ</text>
  <text class="fig-text" x="76" y="82" text-anchor="end">r</text>
  <text class="fig-note" x="34" y="166" text-anchor="middle">O</text>
  <text class="fig-text" x="168" y="44">r = 3î + 4ĵ</text>
  <text class="fig-note" x="168" y="74">|r| = sqrt(9 + 16)</text>
  <text class="fig-note" x="194" y="94">= sqrt(25)</text>
  <rect class="school-box" x="162" y="104" width="64" height="24" rx="4"/>
  <text class="fig-text" x="168" y="120">|r| = 5</text>
</svg>
```

```html figure=three
<svg viewBox="0 0 300 150" role="img" aria-label="The vector (3, 4) measured three ways on the same grid. L1: the route along the grid, 3 across and 4 up, length 7. L2: the straight line from the origin, length 5. L-infinity: the longer of the two legs, 4.">
  <style>.three-grid { fill: none; stroke: var(--line); } .three-ref { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .three-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .three-ahead { fill: var(--accent); } .three-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="three-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="three-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="three-grid" d="M22 112 V40 M40 112 V40 M58 112 V40 M76 112 V40 M94 112 V40 M22 112 H94 M22 94 H94 M22 76 H94 M22 58 H94 M22 40 H94"/>
  <path class="three-hi" d="M22 112 H76 V40"/>
  <path class="three-ref" d="M22 112 L76 40"/>
  <text class="fig-text" x="49" y="125" text-anchor="middle">3</text>
  <text class="fig-text" x="82" y="80">4</text>
  <circle class="three-pt" cx="76" cy="40" r="3"/>
  <text class="fig-text" x="58" y="20" text-anchor="middle">L1 = 7</text>
  <text class="fig-note" x="58" y="142" text-anchor="middle">3 + 4</text>
  <path class="three-grid" d="M122 112 V40 M140 112 V40 M158 112 V40 M176 112 V40 M194 112 V40 M122 112 H194 M122 94 H194 M122 76 H194 M122 58 H194 M122 40 H194"/>
  <path class="three-ref" d="M122 112 H176 V40"/>
  <path class="three-hi" d="M122 112 L173.6 43.2" marker-end="url(#three-head)"/>
  <text class="fig-text" x="141" y="70" text-anchor="end">5</text>
  <circle class="three-pt" cx="176" cy="40" r="3"/>
  <text class="fig-text" x="158" y="20" text-anchor="middle">L2 = 5</text>
  <text class="fig-note" x="158" y="142" text-anchor="middle">sqrt(9 + 16)</text>
  <path class="three-grid" d="M222 112 V40 M240 112 V40 M258 112 V40 M276 112 V40 M294 112 V40 M222 112 H294 M222 94 H294 M222 76 H294 M222 58 H294 M222 40 H294"/>
  <path class="three-ref" d="M222 112 H276 M222 112 L276 40"/>
  <path class="three-hi" d="M276 112 V40"/>
  <text class="fig-note" x="249" y="125" text-anchor="middle">3</text>
  <text class="fig-text" x="282" y="80">4</text>
  <circle class="three-pt" cx="276" cy="40" r="3"/>
  <text class="fig-text" x="258" y="20" text-anchor="middle">L-inf = 4</text>
  <text class="fig-note" x="258" y="142" text-anchor="middle">max(3, 4)</text>
</svg>
```

```html figure=balls
<svg viewBox="0 0 300 142" role="img" aria-label="The vectors of length 1 under three norms, each on its own axes with the same scale. Under L1 they form a diamond with corners at 1 on each axis. Under L2 they form a circle of radius 1. Under L-infinity they form a square whose sides cross the axes at 1.">
  <style>.balls-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M6 68 H94 M50 112 V24"/>
  <path class="fig-line" d="M84 68 v4 M50 34 h-4"/>
  <text class="fig-note" x="92" y="82" text-anchor="middle">1</text>
  <path class="balls-hi" d="M84 68 L50 34 L16 68 L50 102 Z"/>
  <text class="fig-text" x="50" y="16" text-anchor="middle">L1</text>
  <text class="fig-note" x="50" y="132" text-anchor="middle">|x<tspan dy="3">1</tspan><tspan dy="-3">|+|x</tspan><tspan dy="3">2</tspan><tspan dy="-3">|=1</tspan></text>
  <path class="fig-line" d="M106 68 H194 M150 112 V24"/>
  <path class="fig-line" d="M184 68 v4 M150 34 h-4"/>
  <text class="fig-note" x="192" y="82" text-anchor="middle">1</text>
  <circle class="balls-hi" cx="150" cy="68" r="34"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">L2</text>
  <text class="fig-note" x="150" y="132" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3">²+x</tspan><tspan dy="3">2</tspan><tspan dy="-3">²=1</tspan></text>
  <path class="fig-line" d="M206 68 H294 M250 112 V24"/>
  <path class="fig-line" d="M284 68 v4 M250 34 h-4"/>
  <text class="fig-note" x="292" y="82" text-anchor="middle">1</text>
  <rect class="balls-hi" x="216" y="34" width="68" height="68"/>
  <text class="fig-text" x="250" y="16" text-anchor="middle">L-inf</text>
  <text class="fig-note" x="250" y="132" text-anchor="middle">largest = 1</text>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 186" role="img" aria-label="The L2 norm as a function. On the left, four vectors: (3, 4), (minus 3, minus 4), (1, 2) and (0, 0). On the right, a number line of real numbers. Arrows take (3, 4) and (minus 3, minus 4) both to 5, (1, 2) to the square root of 5, and (0, 0) to 0.">
  <style>.map-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .map-ahead { fill: var(--accent); }</style>
  <defs><marker id="map-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="map-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="map-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="12" y="20">vectors in V</text>
  <text class="fig-note" x="288" y="20" text-anchor="end">real numbers</text>
  <path class="fig-line" d="M236 31 V182"/>
  <path class="fig-line" d="M232 174 h8"/>
  <path class="fig-line" d="M232 152 h8"/>
  <path class="fig-line" d="M232 130 h8"/>
  <path class="fig-line" d="M232 108 h8"/>
  <path class="fig-line" d="M232 86 h8"/>
  <path class="fig-line" d="M232 64 h8"/>
  <path class="fig-line" d="M232 42 h8"/>
  <text class="fig-note" x="12" y="60">(3, 4)</text>
  <path class="fig-line" d="M76 56 L228 64" marker-end="url(#map-head)"/>
  <text class="fig-note" x="12" y="92">(−3, −4)</text>
  <path class="fig-line" d="M76 88 L228 64" marker-end="url(#map-head)"/>
  <text class="fig-text" x="12" y="126">(1, 2)</text>
  <path class="map-hi" d="M76 122 L228 124.8" marker-end="url(#map-hi-head)"/>
  <text class="fig-note" x="12" y="172">(0, 0)</text>
  <path class="fig-line" d="M76 168 L228 174" marker-end="url(#map-head)"/>
  <text class="fig-note" x="246" y="68">5</text>
  <text class="fig-text" x="246" y="128.8">sqrt 5</text>
  <text class="fig-note" x="246" y="178">0</text>
  <text class="fig-note" x="150" y="44" text-anchor="middle">L2 norm</text>
</svg>
```

```html figure=homog
<svg viewBox="0 0 300 154" role="img" aria-label="Three arrows drawn to the same scale. The vector x equals (3, 4) has length 5. The vector 2x equals (6, 8) is twice as long, length 10. The vector minus x equals (minus 3, minus 4) points the other way and has length 5, the size of minus 1 times 5.">
  <style>.homog-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .homog-ahead { fill: var(--accent); } .homog-o { fill: var(--muted); }</style>
  <defs><marker id="homog-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="homog-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="homog-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <circle class="homog-o" cx="30" cy="106" r="2.5"/>
  <path class="fig-line" d="M30 106 L62.4 62.8" marker-end="url(#homog-head)"/>
  <text class="fig-text" x="50" y="128" text-anchor="middle">x</text>
  <text class="fig-note" x="50" y="146" text-anchor="middle">‖x‖ = 5</text>
  <circle class="homog-o" cx="116" cy="106" r="2.5"/>
  <path class="homog-hi" d="M116 106 L181.4 18.8" marker-end="url(#homog-hi-head)"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">2x</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">2 · 5 = 10</text>
  <circle class="homog-o" cx="250" cy="62" r="2.5"/>
  <path class="fig-line" d="M250 62 L217.6 105.2" marker-end="url(#homog-head)"/>
  <text class="fig-text" x="250" y="128" text-anchor="middle">−x</text>
  <text class="fig-note" x="250" y="146" text-anchor="middle">|−1| · 5 = 5</text>
</svg>
```

```html figure=tri
<svg viewBox="0 0 300 152" role="img" aria-label="The vector x equals (4, 1), then y equals (1, 3) drawn from its tip, and x plus y equals (5, 4) drawn straight from the start. The two legs have lengths about 4.1 and 3.2, which add to about 7.3. The straight side x plus y has length 6.4, which is less.">
  <style>.tri-x { fill: none; stroke: var(--muted); stroke-width: 1.5; } .tri-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tri-ahead { fill: var(--accent); } .tri-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="tri-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="tri-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="tri-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="tri-x" d="M20 140 L130.5 112.4" marker-end="url(#tri-head)"/>
  <path class="tri-x" d="M132 112 L159.5 29.4" marker-end="url(#tri-head)"/>
  <path class="tri-hi" d="M20 140 L158.8 28.9" marker-end="url(#tri-hi-head)"/>
  <text class="fig-text" x="80" y="144">x</text>
  <text class="fig-text" x="158" y="76">y</text>
  <text class="fig-text" x="80" y="78" text-anchor="end">x + y</text>
  <text class="fig-note" x="196" y="40">‖x‖ = 4.1</text>
  <text class="fig-note" x="196" y="58">‖y‖ = 3.2</text>
  <path class="fig-line" d="M196 66 H288"/>
  <text class="fig-note" x="196" y="82">sum = 7.3</text>
  <rect class="tri-box" x="190" y="98" width="100" height="24" rx="4"/>
  <text class="fig-text" x="196" y="114">‖x + y‖ = 6.4</text>
  <text class="fig-note" x="196" y="140">6.4 is less</text>
</svg>
```

```html figure=unit
<svg viewBox="0 0 300 232" role="img" aria-label="Two panels. Left: the vector (3, 4) and the circle of L2 length 1; dividing by 5 gives (0.6, 0.8), an arrow in the same direction that ends on the circle. Right: the same vector and the diamond of L1 length 1; dividing by 7 gives (3/7, 4/7), which ends on the diamond.">
  <style>.unit-shape { fill: var(--surface); stroke: var(--muted); } .unit-long { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .unit-hi { fill: none; stroke: var(--accent); stroke-width: 2; } .unit-ahead { fill: var(--accent); }</style>
  <defs><marker id="unit-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="unit-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="unit-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M8 150 H148 M44 190 V16"/>
  <circle class="unit-shape" cx="44" cy="150" r="32"/>
  <path class="unit-long" d="M44 150 L139.1 23.2" marker-end="url(#unit-head)"/>
  <path class="unit-hi" d="M44 150 L62.6 125.2" marker-end="url(#unit-hi-head)"/>
  <text class="fig-note" x="134" y="26" text-anchor="end">(3, 4)</text>
  <text class="fig-text" x="74" y="206" text-anchor="middle">L2: x / 5</text>
  <text class="fig-note" x="74" y="224" text-anchor="middle">(0.6, 0.8)</text>
  <path class="fig-line" d="M158 150 H298 M194 190 V16"/>
  <path class="unit-shape" d="M226 150 L194 118 L162 150 L194 182 Z"/>
  <path class="unit-long" d="M194 150 L289.1 23.2" marker-end="url(#unit-head)"/>
  <path class="unit-hi" d="M194 150 L207.1 132.5" marker-end="url(#unit-hi-head)"/>
  <text class="fig-note" x="284" y="26" text-anchor="end">(3, 4)</text>
  <text class="fig-text" x="224" y="206" text-anchor="middle">L1: x / 7</text>
  <text class="fig-note" x="224" y="224" text-anchor="middle">(3/7, 4/7)</text>
</svg>
```
