---
title: "[Draft] Norms: measuring the length of a vector"
date: 2026-11-21
description: "How to give a vector one number for its length in more than one way (the L1, L2, L-infinity and p-norms), the three properties every such rule must have, and how dividing a vector by its length gives a unit vector."
---

A norm gives a vector one number: its length. It belongs to analytic geometry, the study of ordinary vectors such as $a\hat{i} + b\hat{j}$. Four things are built on it: the length of a vector, the unit vector made from that length, the angle between two vectors ([post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/)), and a way to spot features that repeat each other's information ([post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/)). Machine learning uses norms to measure how wrong a model is: the loss of linear regression is built from the straight-line length (the L2 norm, below) of the list of misses. The Machine Learning post [The L1 and L2 norms, in depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/) covers that use, and regularization, in full.

## Length, the school way

In school mathematics a vector in the plane is written $\bar{r} = a\hat{i} + b\hat{j}$, where $\hat{i}$ and $\hat{j}$ are arrows of length 1 along the two axes ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)). Its length is found with Pythagoras' theorem, because the two parts $a\hat{i}$ and $b\hat{j}$ meet at a right angle.

```figure
school
The arrow r is the long side of a right-angled triangle whose other sides are 3 and 4, so its length is 5.
```

$$
|\bar{r}| = \sqrt{a^2 + b^2}
$$

$|\bar{r}|$, said "the magnitude of r", is the length; $a$ and $b$ are the numbers in front of $\hat{i}$ and $\hat{j}$. From here on the length is written with double bars, $\|\bar{r}\|$, said "the norm of r". The value is the same. The double bars keep it apart from $|a|$, the size of a single number, and leave room for a label that says which of several ways of measuring is meant.

## One vector, three lengths

Before looking at the figure, try three ways to say how far the vector $(3, 4)$ goes: how far a car drives on a grid of streets, how far a bird flies, and the longest single step along one axis.

```figure
three
The same arrow measured three ways. Along the grid it is 7, in a straight line it is 5, and its longest step along one axis is 4.
```

Each answer is a norm, and each has a name.

- The **L1 norm**, or Manhattan norm, adds the sizes of the entries: $3 + 4 = 7$. The streets of Manhattan form a grid, so a car between two corners drives the legs of the triangle, never the diagonal.
- The **L2 norm**, or Euclidean norm, is the straight-line length met in school: $\sqrt{9 + 16} = 5$.
- The **L-infinity norm**, written $L_\infty$ and said "L infinity", is the size of the largest entry: $4$. In the figures it is labelled L-inf.

Which one fits depends on what the numbers stand for: distance by road, distance in a straight line, or the worst single amount.

## The p-norm

The L1 and L2 norms are two members of one family. Take a vector with $n$ entries, $x = (x_1, x_2, \ldots, x_n)$, written as a row here (as a [column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) it is the same vector) and plainly as $x$ from here on, without the bar. For a number $p$ of 1 or more, its **$p$-norm** is

$$
\|x\|_p = \left( |x_1|^p + \cdots + |x_n|^p \right)^{1/p}
$$

$\|x\|_p$ is said "the p-norm of x". $|x_i|$ is the size of the $i$-th entry, its value without the sign. Each size is raised to the power $p$, the results are added, and the power $1/p$ at the end takes the $p$-th root of the sum. The two cases $p = 1$ and $p = 2$ worked out:

$$
\begin{aligned}
\|x\|_1 &= ( |x_1|^1 + \cdots + |x_n|^1 )^{1/1} \\
&= |x_1| + \cdots + |x_n| \\[6pt]
\|x\|_2 &= ( |x_1|^2 + \cdots + |x_n|^2 )^{1/2} \\
&= \sqrt{x_1^2 + \cdots + x_n^2}
\end{aligned}
$$

With $p = 2$, or any even $p$, the bars can go, since an even power is never negative. With odd powers they cannot. Without them, $p = 1$ gives the vector $(1, -1)$ the length $1 + (-1) = 0$, and $p = 3$ gives $(-2, 1)$ the sum $-8 + 1 = -7$, which has no sensible length at all.

The L-infinity norm is what the $p$-norm comes to as $p$ grows. Here is $(3, 4)$ under larger and larger $p$:

| $p$ | $\lVert (3, 4) \rVert_p$ |
| --- | --- |
| 1 | 7 |
| 2 | 5 |
| 3 | 4.50 |
| 4 | 4.28 |
| 6 | 4.11 |
| 8 | 4.05 |
| 10 | 4.02 |
| $\infty$ | 4 |

A high power makes the largest entry dominate the sum: $4^{10}$ is about 18 times $3^{10}$. The root then brings the value back close to that largest entry, so the values fall towards 4 and never below it. The limit is written

$$
\|x\|_\infty = \max( |x_1|, \ldots, |x_n| )
$$

where $\max$ picks the largest of the numbers in the brackets. A power below 1 does not give a norm; the reason is under the triangle inequality below.

Now finish one yourself: the L1, L2 and L-infinity norms of $(-6, 8)$.

> **Answers.**
>
> $\|(-6, 8)\|_1 = 6 + 8 = 14$, $\|(-6, 8)\|_2 = \sqrt{36 + 64} = 10$, and $\|(-6, 8)\|_\infty = 8$. The minus sign changes nothing, because every norm uses the sizes of the entries.

## The unit circle of each norm

The vectors whose length is 1 draw a different shape under each norm. This shape is called the norm's unit circle, even when it is not round.

```figure
balls
The vectors of length 1 under each norm: a diamond under L1, a circle under L2 and a square under L-infinity. All three pass through 1 on each axis.
```

Under L1, the vectors with $|x_1| + |x_2| = 1$ in the top right quarter are the line $x_1 + x_2 = 1$ from $(1, 0)$ to $(0, 1)$, and the other three quarters mirror it, which gives the diamond. Under L-infinity, $(1, 0.5)$ and $(0.3, 1)$ both have length 1, since their largest entry is 1; those points make the square. The shapes nest, diamond inside circle inside square, because for every vector

$$
\|x\|_\infty \le \|x\|_2 \le \|x\|_1
$$

For $(3, 4)$ this is $4 \le 5 \le 7$. A point on the diamond has L1 length 1, so its L2 length is at most 1, and it lies inside the circle.

As $p$ grows from 1, the unit circle fills out from the diamond through the circle towards the square. The demo draws it for the $p$ that the slider sets, with the three shapes above dashed in grey. The ring on the orange shape is $(3, 4)$ divided by its $p$-norm, a vector of length 1 in the direction of $(3, 4)$. Under the slider, a strip plots the length of $(3, 4)$ for every $p$ on the slider. Find the first $p$ at which that length is below 4.1.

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
//
draw();
```

> **Answers.**
>
> At $p = 8$ the length of $(3, 4)$ is 4.05. At $p = 6$ it is still 4.11. As $p$ grows, the length comes down towards 4, the larger entry.

## L2 is the distance from the origin

The L2 norm of a vector is the straight-line distance from the origin $0 = (0, 0, \ldots, 0)$ to the point $x = (x_1, \ldots, x_n)$. For two entries, the distance formula between two points gives

$$
\begin{aligned}
&\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2} \\
&= \sqrt{x_1^2 + x_2^2} = \|x\|_2
\end{aligned}
$$

and the same holds with $n$ entries. The distance between any two vectors $x$ and $y$ is the length of their difference, $\|x - y\|$; [post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) builds on this.

The L2 norm is the one machine learning and deep learning use most: the sum of squared errors of linear regression is its square, taken over the list of misses. [Ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) adds the squared L2 norm of the weights as a penalty, and [lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) adds the L1 norm; the [Machine Learning post on norms](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/) shows why the two penalties behave differently.

## A norm is a function

A norm takes a vector in and gives a real number out. For $x = (1, 2)$ the L2 norm gives $\sqrt{1^2 + 2^2} = \sqrt{5}$, a real number.

```figure
map
The L2 norm takes each vector to one number. Two different vectors can share a length: (3, 4) and (−3, −4) both go to 5. Only (0, 0) goes to 0.
```

This is written

$$
\|\cdot\| : V \to \mathbb{R}, \qquad x \mapsto \|x\|
$$

$V$ is a vector space ([Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/)), $\mathbb{R}$ is the set of real numbers, and $V \to \mathbb{R}$, said "from V to R", says that the function takes members of $V$ and returns real numbers. The dot in $\|\cdot\|$ holds the place of the vector that goes in. $x \mapsto \|x\|$, said "x maps to the norm of x", says what happens to one vector. In Java terms it is the signature `double norm(Vector x)`.

## What makes a function a norm

Many functions take a vector and return a number: the first entry, the sum of the entries, the sum of the squares. Only some of them behave like a length. A function $\|\cdot\| : V \to \mathbb{R}$ is a **norm** when, for every real number $\lambda$ and every pair of vectors $x, y$ in $V$, it has three properties. $\lambda$ is the Greek letter lambda, used here for a scalar.

**1. Absolutely homogeneous.** Scaling a vector scales its length by the size of the scale factor:

$$
\|\lambda x\| = |\lambda| \, \|x\|
$$

```figure
homog
Doubling (3, 4) doubles its length to 10. Turning it round to (−3, −4) leaves the length at 5, because the size of −1 is 1.
```

A function that fails it is the squared length, $x_1^2 + x_2^2$: doubling $(3, 4)$ takes it from 25 to 100, four times as much.

**2. The triangle inequality.** The length of a sum is never more than the sum of the lengths:

$$
\|x + y\| \le \|x\| + \|y\|
$$

```figure
tri
Going along x and then along y covers about 7.3. Going straight to the same end point, along x + y, covers 6.4.
```

In the figure $x = (4, 1)$, $y = (1, 3)$ and $x + y = (5, 4)$. The three arrows form a triangle, and one side of a triangle is never longer than the other two together. Under L2, the two sides are equal only when $x$ and $y$ point the same way (or one of them is 0), so that the detour is a straight line. [Post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) uses this inequality for distances.

The $p$-norm formula with $p = \tfrac12$ fails it. $(1, 0)$ and $(0, 1)$ each get the length 1, but their sum $(1, 1)$ gets $(1^{1/2} + 1^{1/2})^2 = 4$, more than $1 + 1$. This is why $p$ must be at least 1.

**3. Positive definite.** A length is never negative, and it is 0 only for the zero vector:

$$
\begin{aligned}
\|x\| &\ge 0 \\
\|x\| = 0 &\iff x = 0
\end{aligned}
$$

$\iff$, said "if and only if", means each side implies the other. The function $|x_1|$, the size of the first entry, fails this: it gives $(0, 5)$ the length 0, as the $p = 1$ formula without its absolute values gives $(1, -1)$. The same word, positive definite, comes back for matrices in [post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/).

The L1, L2, L-infinity and every $p$-norm with $p \ge 1$ have all three properties. Sort these five functions of $x = (x_1, x_2)$ into norms and non-norms, and name the property each non-norm breaks: (a) $|x_1| + 2|x_2|$, (b) $x_1 + x_2$, (c) $\max(|x_1|, |x_2|)$, (d) $|x_2|$, (e) $x_1^2 + x_2^2$.

> **Answers.**
>
> (a) A norm: it is the L1 norm with the second entry counted twice, and all three properties still hold. (b) Not a norm: $(-1, 0)$ gets $-1$, a negative length, so it is not positive definite. (c) A norm: L-infinity. (d) Not a norm: $(5, 0)$ gets 0, so it is not positive definite. (e) Not a norm: doubling a vector multiplies it by 4, so it is not absolutely homogeneous.

## Unit vectors

A **unit vector** is a vector of length 1, such as $\hat{i}$ and $\hat{j}$. Any vector other than zero gives one by being divided by its own length:

$$
\hat{x} = \frac{x}{\|x\|}
$$

$\hat{x}$, said "x hat", points the same way as $x$. Its length is 1 by the first property, with $\lambda = 1 / \|x\|$:

$$
\left\| \frac{1}{\|x\|} \, x \right\| = \frac{1}{\|x\|} \, \|x\| = 1
$$

For $x = (3, 4)$ under L2:

$$
\begin{aligned}
\hat{x} &= \tfrac{1}{5} (3, 4) = (0.6, 0.8) \\
\|\hat{x}\|_2 &= \sqrt{0.36 + 0.64} = 1
\end{aligned}
$$

```figure
unit
Dividing (3, 4) by its length shrinks it onto the unit circle of the norm used: by 5 onto the L2 circle, by 7 onto the L1 diamond.
```

Which unit vector comes out depends on the norm: under L1, $(3, 4) / 7 = (\tfrac37, \tfrac47)$, whose entries add to 1. The zero vector has no unit vector, since its length is 0 and cannot be divided by. Unless a post says otherwise, "the unit vector" means the L2 one.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\lvert \bar{r} \rvert$ | "magnitude of r" | the school length of a vector |
| $\lVert x \rVert$ | "norm of x" | the length of $x$ under a norm |
| $\lVert x \rVert_p$ | "p-norm of x" | the length under the $p$-norm |
| $\lVert x \rVert_\infty$ | "L infinity norm" | the size of the largest entry |
| $\max$ | "max" | the largest of a list |
| $V \to \mathbb{R}$ | "V to R" | takes vectors, returns real numbers |
| $x \mapsto \lVert x \rVert$ | "x maps to" | what happens to one vector |
| $\lambda$ | "lambda" | a scalar |
| $\iff$ | "if and only if" | each side implies the other |
| $\hat{x}$ | "x hat" | the unit vector of $x$ |

## What to remember

- A norm gives a vector one number, its length. The L2 norm is the straight-line length, the L1 norm adds the sizes of the entries, and the L-infinity norm is the largest size.
- The $p$-norm is $(|x_1|^p + \cdots + |x_n|^p)^{1/p}$ for $p \ge 1$, with absolute values inside; $p = 1$ and $p = 2$ give L1 and L2, and large $p$ comes down to L-infinity.
- The vectors of length 1 form a diamond under L1, a circle under L2 and a square under L-infinity.
- A norm is a function from a vector space to the real numbers with three properties: absolutely homogeneous, the triangle inequality, and positive definite (never negative, 0 only for the zero vector).
- Dividing a non-zero vector by its norm gives a unit vector in the same direction.
- L2 is the norm machine learning uses most, for losses and for the ridge penalty.

## Test yourself

1. For $x = (1, -2, 2)$, find $\|x\|_1$, $\|x\|_2$ and $\|x\|_\infty$, and the L2 unit vector of $x$.
2. Find the error: "$\|(-3, 4)\|_1 = -3 + 4 = 1$."
3. Sketch every vector $x$ in the plane with $\|x\|_1 = 2$.
4. Give a vector whose L1 and L2 norms are equal, and say which vectors have this property.
5. Using only the three properties, show that $\|-x\| = \|x\|$ for every vector $x$.
6. From [Subspaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/): is the set of all vectors in $\mathbb{R}^2$ with $\|x\|_2 = 1$ a subspace?

> **Answers.**
>
> 1. $\|x\|_1 = 1 + 2 + 2 = 5$, $\|x\|_2 = \sqrt{1 + 4 + 4} = 3$, $\|x\|_\infty = 2$. The unit vector is $(\tfrac13, -\tfrac23, \tfrac23)$.
> 2. The L1 norm adds the sizes of the entries, so the minus sign goes: $\|(-3, 4)\|_1 = 3 + 4 = 7$.
> 3. A diamond with corners at $(2, 0)$, $(0, 2)$, $(-2, 0)$ and $(0, -2)$: the L1 unit diamond made twice as large.
> 4. $(0, 5)$: both norms give 5. The two are equal exactly when at most one entry is non-zero, because then the sum of sizes and the root of the sum of squares are both that one size.
> 5. By absolute homogeneity with $\lambda = -1$: $\|-x\| = |-1| \, \|x\| = \|x\|$.
> 6. No. The zero vector has length 0, so it is not in the set, and every subspace contains the zero vector. Doubling $(1, 0)$ also leaves the set.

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
  <text class="fig-note" x="87" y="82" text-anchor="middle">1</text>
  <path class="balls-hi" d="M84 68 L50 34 L16 68 L50 102 Z"/>
  <text class="fig-text" x="50" y="16" text-anchor="middle">L1</text>
  <text class="fig-note" x="50" y="132" text-anchor="middle">|x<tspan dy="3">1</tspan><tspan dy="-3"></tspan>|+|x<tspan dy="3">2</tspan><tspan dy="-3"></tspan>| = 1</text>
  <path class="fig-line" d="M106 68 H194 M150 112 V24"/>
  <path class="fig-line" d="M184 68 v4 M150 34 h-4"/>
  <text class="fig-note" x="187" y="82" text-anchor="middle">1</text>
  <circle class="balls-hi" cx="150" cy="68" r="34"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">L2</text>
  <text class="fig-note" x="150" y="132" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan>² + x<tspan dy="3">2</tspan><tspan dy="-3"></tspan>² = 1</text>
  <path class="fig-line" d="M206 68 H294 M250 112 V24"/>
  <path class="fig-line" d="M284 68 v4 M250 34 h-4"/>
  <text class="fig-note" x="287" y="82" text-anchor="middle">1</text>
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
