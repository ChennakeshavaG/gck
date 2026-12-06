---
title: "[Draft] Subspaces, and the null space of a matrix"
date: 2026-11-15
description: "Which parts of a vector space are vector spaces themselves, the two checks that decide it, the subspaces of the plane and of space, and why the solutions of Ax = 0 form one while the solutions of Ax = b do not."
---

A subspace is a smaller vector space that sits inside a bigger one and uses the same addition and scaling. Machine learning meets subspaces in dimensionality reduction, which turns a table with many columns into one with fewer ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)). A subspace that comes up again and again is the null space of a matrix, the set of all solutions of $Ax = 0$.

## Why subspaces

Each point below has two coordinates, but all of them lie on one line through the origin.

```figure
flat
Six data points with two numbers each, all on one line through the origin. Each point is a multiple of (2, 1), so one number, the multiple, says where it is.
```

Every point on that line is $t \cdot (2, 1)$ for one number $t$: the point $(1.8, 0.9)$ is $0.9 \cdot (2, 1)$. The rows of a table with many columns often lie close to a flat piece like this, with fewer directions than columns, and describing each row by its place inside the flat piece is dimensionality reduction. To work inside the flat piece, adding two of its points and scaling one must give a point that is still inside. A subspace is a set where that always happens.

## What a subspace is

The definition decides which parts of a vector space are vector spaces on their own, with the same two operations. A **vector space** $(V, +, \cdot)$ is a set $V$ with an addition and a multiplication by real numbers that keep the eight rules of [Vector spaces: the eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/). $V$ can be any vector space: $\mathbb{R}^m$, or the $m \times n$ matrices of that post.

Two symbols come first. $U \subseteq V$ is said "U is a subset of V": every element of $U$ is in $V$. $U \neq \varnothing$ is said "U is not the empty set": $U$ holds at least one element.

$$
\begin{aligned}
&\text{(i)}\;\; U \subseteq V \\
&\text{(ii)}\;\; U \neq \varnothing \\
&\text{(iii)}\;\; (U, +, \cdot) \text{ is a vector space}
\end{aligned}
$$

When $(V, +, \cdot)$ is a vector space and a set $U$ meets all three conditions, with the same $+$ and $\cdot$ as $V$, then $U$ is a **subspace** (in full, a vector subspace) of $V$. Each condition can fail on its own:

| Set | Condition that fails |
| --- | --- |
| $\mathbb{R}^2$ inside $\mathbb{R}^3$ | (i): a pair of numbers is not a triple |
| $\varnothing$ inside $\mathbb{R}^2$ | (ii): it holds nothing |
| the line $x = 1$ in $\mathbb{R}^2$ | (iii): a sum of two of its points leaves it |

The $y$-axis in $\mathbb{R}^2$ meets all three (problem 1 below), and so does the null space of any matrix.

## The two-condition test

Checking all eight rules for every candidate set would be slow, and most of the work is already done. $U$ uses the operations of $V$, so a rule that is an equation about any elements, such as $u + v = v + u$, holds in $U$ because it holds in $V$. What can go wrong is that a sum or a multiple lands outside $U$. Two checks decide it:

$$
\begin{aligned}
&\text{(a)}\;\; u, v \in U \;\Rightarrow\; u + v \in U \\
&\text{(b)}\;\; \lambda \in \mathbb{R},\; u \in U \;\Rightarrow\; \lambda u \in U
\end{aligned}
$$

$u \in U$ is said "u is in U", $\Rightarrow$ is said "implies", and $\lambda$, the Greek letter lambda, is any real number used to scale. (a) says that sums stay in $U$, (b) that multiples do. A set that passes both is **closed** under addition and scaling, in the sense of [Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/).

| Rule of the eight | Why it holds in $U$ |
| --- | --- |
| sum stays in the set | check (a) |
| order and grouping of sums | true in $V$, so in $U$ |
| zero vector (rule 3, the additive identity) | (b) with $\lambda = 0$ |
| negative of each vector | (b) with $\lambda = -1$ |
| the three scaling rules | true in $V$, so in $U$ |

The zero row gives a quick first check. $U$ holds some element $u$, by (ii), and (b) puts $0 \cdot u = 0$ in $U$, so **every subspace holds the zero vector**. A set without $0$ is not a subspace. A set with $0$ may still fail, so (a) and (b) still have to be checked.

One failing pair shows that a set is not a subspace. Showing that it is one needs (a) and (b) for every pair and every $\lambda$, so the working uses letters that stand for any element, never a few chosen numbers.

## The subspaces of the plane and of space

A subspace that holds a non-zero vector holds all its multiples, by (b): the whole line through the origin in its direction. If it holds two vectors in different directions, it holds their sums and multiples too, which fill a plane through the origin.

```figure
through
The subspaces of R2 and of R3. Each is the origin alone, a line or a plane through the origin, or the whole space. Every one of them passes through 0.
```

The subspaces of $\mathbb{R}^2$ are the origin $\{0\}$ alone, every line through the origin, and $\mathbb{R}^2$ itself. The subspaces of $\mathbb{R}^3$ are $\{0\}$, every line through the origin, every plane through the origin, and $\mathbb{R}^3$ itself. A line or a plane that misses the origin is never a subspace. ($\mathbb{R}^n$, all lists of $n$ real numbers, is defined in [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/).)

$\mathbb{R}^2$ is not a subspace of $\mathbb{R}^3$: its elements are pairs, not triples, so it is not a subset. Inside $\mathbb{R}^3$ sits a copy of it, the plane $x_3 = 0$ of all $(x_1, x_2, 0)$, which adds and scales as $\mathbb{R}^2$ does and is a subspace. The $x_1$-axis, all $(x_1, 0, 0)$, is likewise a copy of $\mathbb{R}$.

## Dimension, in one line

The **dimension** of a space is the smallest number of directions needed to reach every point of it; the exact definition is in [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/). The $y$-axis has one direction, so its dimension is 1; $\mathbb{R}^2$ has two and $\mathbb{R}^3$ three. The origin alone has no direction, so $\{0\}$ has dimension 0. Dimensionality reduction looks for a subspace of low dimension that the data lies on or close to, like the line of data points above, of dimension 1 inside $\mathbb{R}^2$.

## Problem 1: the y-axis

Let $V = \mathbb{R}^2$ and $U$ the $y$-axis: the points with first coordinate 0, such as $(0, 3)$; $(3, 0)$ is on the $x$-axis instead. So

$$
U = \left\{ \begin{bmatrix} 0 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}
$$

The braces with a bar are said "the set of all $(0, b)$ such that $b$ is a real number": the left of the bar says what each element looks like, the right what $b$ may be. Take any two elements, $u$ with second entry $b_1$ and $v$ with second entry $b_2$.

```figure
yaxis
Check (a) on the left and check (b) on the right, on the y-axis. The sum of two points on the axis, and a multiple of one, land on the axis again.
```

$$
u + v = \begin{bmatrix} 0 \\ b_1 \end{bmatrix} + \begin{bmatrix} 0 \\ b_2 \end{bmatrix} = \begin{bmatrix} 0 \\ b_1 + b_2 \end{bmatrix}
$$

$$
\lambda u = \lambda \begin{bmatrix} 0 \\ b_1 \end{bmatrix} = \begin{bmatrix} 0 \\ \lambda b_1 \end{bmatrix}
$$

Both results have first entry 0, so both are on the $y$-axis: (a) and (b) hold, and the $y$-axis is a subspace of $\mathbb{R}^2$. The figure uses numbers ($b_1 = 1$, $b_2 = 1.5$, $\lambda = -2$) to have something to draw.

One question on the working: why does it use the letters $b_1$, $b_2$ and $\lambda$ and not the numbers of the figure?

> **Answers.**
>
> The checks must hold for every pair of points and every $\lambda$. Letters stand for all of them at once; numbers would show only that one pair works.

## Problem 2: the line x = 1

Move the $y$-axis one unit to the right: $U$ is now the line $x = 1$, all $(1, b)$ with $b \in \mathbb{R}$. Decide with the quick first check whether it is a subspace, then open the answer.

> **Answers.**
>
> The origin $(0, 0)$ has $x = 0$, so it is not on the line, and the line is not a subspace.

Check (a) shows where a sum goes. Take $u = (1, b_1)$ and $v = (1, b_2)$, both on the line:

$$
\begin{bmatrix} 1 \\ b_1 \end{bmatrix} + \begin{bmatrix} 1 \\ b_2 \end{bmatrix} = \begin{bmatrix} 2 \\ b_1 + b_2 \end{bmatrix}
$$

The sum lies on the line $x = 2$, not on $x = 1$: $u + v \notin U$, where $\notin$ is said "is not in".

```figure
xone
Two points on the line x = 1 add up to a point on the line x = 2. The origin is not on x = 1 either, which settles the question at once.
```

Now finish check (b) for this line yourself: take $u = (1, b_1)$ and $\lambda = 2$, and say where $\lambda u$ lands.

> **Answers.**
>
> $2u = (2, 2b_1)$, on the line $x = 2$, so (b) fails as well. Only $\lambda = 1$ keeps the point on $x = 1$.

## Problem 3: the square

Let $U$ be the square of points whose coordinates both lie between $-1$ and $1$:

$$
U = \{ (x, y) \mid -1 \le x \le 1,\; -1 \le y \le 1 \}
$$

The square holds $(0, 0)$, so the quick check does not decide. Find two points of the square whose sum is outside it, then open the answer.

> **Answers.**
>
> For example $(1, 1)$, a corner, and $(0.5, 0.5)$: their sum $(1.5, 1.5)$ is past 1 in both coordinates, so (a) fails. (b) fails too: $(0.9, 0.8)$ is inside, and $2 \cdot (0.9, 0.8) = (1.8, 1.6)$ is not.

```figure
square
Two failures in the square. On the left, (1, 1) plus (0.5, 0.5) is (1.5, 1.5), outside. On the right, w = (0.9, 0.8) is inside, and 2w = (1.8, 1.6) is outside.
```

Either failure alone shows that the square is not a subspace. The same is true of every set that fits inside some square around the origin (a bounded set), except $\{0\}$: a large enough multiple of any non-zero point leaves the set.

The demo adds a fourth set to the three above, the two axes together. Drag $u$ and $v$ (or tap to move the nearer one), set $\lambda$ with the slider, and pick the set with the buttons; the text says whether $u + v$ (a ring) and $\lambda u$ (a square) are in the set. On the two axes, $\lambda u$ stays on the axis of $u$, but $(1, 0) + (0, 1) = (1, 1)$ is on neither: a set can hold $0$ and pass (b) and still fail (a). Find a pair on the two axes whose sum stays inside, and one whose sum does not.

```js canvas title="Does it stay inside?" size=340x560 hide-code
// A candidate set in the plane, two points u and v on it, a scalar k
// (lambda). The demo draws u + v (a ring) and k*u (a square) and says
// whether each is still in the set: check (a) and check (b).
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', SET = '#7895d8', OFF = '#4a4e5c';

// The plot: x from -3.85 to 3.85, y from -3.25 to 3.25, 40 px per unit.
var PL = 16, PR = 324, PT = 56, PB = 316, S = 40;
var OX = (PL + PR) / 2, OY = (PT + PB) / 2;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }
function fromPx(px, py) { return [(px - OX) / S, (OY - py) / S]; }

// The four sets. inside(p) says whether p is in the set; onto(p) moves
// a point to the nearest point of the set, so u and v always stay on it.
var EPS = 1e-9;
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function snap(v) { return Math.round(v * 10) / 10; }
var SETS = [
  { name: 'y-axis',
    inside: function (p) { return Math.abs(p[0]) < EPS; },
    onto: function (p) { return [0, snap(clamp(p[1], -2, 2))]; },
    u: [0, 1], v: [0, 1.5] },
  { name: 'x = 1',
    inside: function (p) { return Math.abs(p[0] - 1) < EPS; },
    onto: function (p) { return [1, snap(clamp(p[1], -2, 2))]; },
    u: [1, 1], v: [1, 2] },
  { name: 'square',
    inside: function (p) { return Math.abs(p[0]) <= 1 + EPS && Math.abs(p[1]) <= 1 + EPS; },
    onto: function (p) { return [snap(clamp(p[0], -1, 1)), snap(clamp(p[1], -1, 1))]; },
    u: [1, 1], v: [0.5, 0.5] },
  { name: 'two axes',
    inside: function (p) { return Math.abs(p[0]) < EPS || Math.abs(p[1]) < EPS; },
    onto: function (p) {
      // Onto the nearer axis.
      if (Math.abs(p[0]) < Math.abs(p[1])) return [0, snap(clamp(p[1], -2, 2))];
      return [snap(clamp(p[0], -2, 2)), 0];
    },
    u: [1, 0], v: [0, 1] }
];
var which = 0;
var u = SETS[0].u.slice(), v = SETS[0].v.slice();
var K_MIN = -2, K_MAX = 2, K_STEP = 0.5, k = -2;

// The slider for k and the row of set buttons.
var TL = 60, TR = 316, KT = 446;
var BY = 500, BH = 44, BW = 77, BX = 16;
function toX(val) { return TL + (val - K_MIN) / (K_MAX - K_MIN) * (TR - TL); }
function kFromX(px) {
  var val = K_MIN + (px - TL) / (TR - TL) * (K_MAX - K_MIN);
  val = Math.round(val / K_STEP) * K_STEP;
  return clamp(val, K_MIN, K_MAX);
}

// A number as text, with a real minus sign and at most two decimals.
function fmt(n) {
  var r = Math.round(n * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function pt(p) { return '(' + fmt(p[0]) + ', ' + fmt(p[1]) + ')'; }

// Draw the set itself in blue.
function drawSet() {
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  ctx.strokeStyle = SET; ctx.lineWidth = 3;
  ctx.beginPath();
  if (which === 0) { ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB); }
  if (which === 1) { ctx.moveTo(X(1), PT); ctx.lineTo(X(1), PB); }
  if (which === 3) {
    ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
    ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  }
  ctx.stroke();
  if (which === 2) {
    ctx.lineWidth = 2;
    ctx.strokeRect(X(-1), Y(1), 2 * S, 2 * S);
  }
  ctx.restore();
}

// A point drawn only if it is on the plot.
function onPlot(p) { return X(p[0]) >= PL && X(p[0]) <= PR && Y(p[1]) >= PT && Y(p[1]) <= PB; }

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  var set = SETS[which];
  var sum = [u[0] + v[0], u[1] + v[1]];
  var mul = [k * u[0], k * u[1]];
  var sumIn = set.inside(sum), mulIn = set.inside(mul);

  ctx.font = '15px monospace';
  ctx.fillStyle = SET;
  ctx.fillText('set: ' + set.name, 16, 22);
  ctx.fillStyle = DIM;
  ctx.font = '13px monospace';
  ctx.fillText('holds 0: ' + (set.inside([0, 0]) ? 'yes' : 'no, so not a subspace'), 16, 42);

  // Frame and axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();
  drawSet();

  // u + v as an orange ring, k*u as an orange square outline.
  ctx.strokeStyle = MOVE; ctx.lineWidth = 2;
  if (onPlot(sum)) { ctx.beginPath(); ctx.arc(X(sum[0]), Y(sum[1]), 8, 0, Math.PI * 2); ctx.stroke(); }
  if (onPlot(mul)) { ctx.strokeRect(X(mul[0]) - 7, Y(mul[1]) - 7, 14, 14); }

  // u and v as white dots with their names.
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  [[u, 'u'], [v, 'v']].forEach(function (a) {
    ctx.beginPath(); ctx.arc(X(a[0][0]), Y(a[0][1]), 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(a[1], X(a[0][0]) + 10, Y(a[0][1]) - 8);
  });

  // The results in words.
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('u = ' + pt(u) + '  v = ' + pt(v), 16, 340);
  ctx.fillStyle = sumIn ? TEXT : MOVE;
  ctx.fillText('(a) u + v = ' + pt(sum) + (sumIn ? ' in' : ' OUT'), 16, 364);
  ctx.fillStyle = mulIn ? TEXT : MOVE;
  ctx.fillText('(b) ' + fmt(k) + 'u = ' + pt(mul) + (mulIn ? ' in' : ' OUT'), 16, 388);

  // Slider for k.
  ctx.fillStyle = MOVE;
  ctx.font = '14px monospace';
  ctx.fillText('λ = ' + fmt(k), 16, KT - 16);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, KT); ctx.lineTo(TR, KT); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(k), KT, 9, 0, Math.PI * 2); ctx.fill();

  // Set buttons.
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var i = 0; i < SETS.length; i++) {
    var bx = BX + i * BW;
    ctx.strokeStyle = i === which ? SET : OFF;
    ctx.lineWidth = i === which ? 2 : 1;
    ctx.strokeRect(bx + 2, BY, BW - 4, BH);
    ctx.fillStyle = i === which ? SET : DIM;
    ctx.fillText(SETS[i].name, bx + BW / 2, BY + 27);
  }
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function dist(a, px, py) { return Math.hypot(X(a[0]) - px, Y(a[1]) - py); }
function moveNearer(pos) {
  var p = SETS[which].onto(fromPx(pos.x, pos.y));
  if (dist(u, pos.x, pos.y) <= dist(v, pos.x, pos.y)) u = p; else v = p;
}

var dragging = null, lastTouch = 0, tapStart = null;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  // Set buttons.
  if (pos.y >= BY - 4 && pos.y <= BY + BH + 4) {
    var i = Math.floor((pos.x - BX) / BW);
    if (i >= 0 && i < SETS.length) {
      e.preventDefault();
      which = i; u = SETS[i].u.slice(); v = SETS[i].v.slice();
      draw();
    }
    return;
  }
  // The slider takes touches in a band 52 units tall.
  if (Math.abs(pos.y - KT) < 26) {
    e.preventDefault(); dragging = 'k'; k = kFromX(pos.x); draw(); return;
  }
  // A handle: within 26 units of u or v.
  if (dist(u, pos.x, pos.y) < 26) { e.preventDefault(); dragging = 'u'; return; }
  if (dist(v, pos.x, pos.y) < 26) { e.preventDefault(); dragging = 'v'; return; }
  // Anywhere else on the plot: a tap moves the nearer point there, and
  // a touch that moves scrolls the page as usual.
  if (pos.y >= PT && pos.y <= PB) tapStart = pos;
}
function move(e) {
  if (!e.touches && Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (tapStart && Math.hypot(pos.x - tapStart.x, pos.y - tapStart.y) > 10) tapStart = null;
  if (!dragging) return;
  e.preventDefault();
  if (dragging === 'k') k = kFromX(pos.x);
  else {
    var p = SETS[which].onto(fromPx(pos.x, pos.y));
    if (dragging === 'u') u = p; else v = p;
  }
  draw();
}
function release(e) {
  if (tapStart) { moveNearer(tapStart); draw(); }
  tapStart = null; dragging = null;
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

draw();
```

A program can look for a failure in the same way, by trying sums and multiples of sample points. A failure proves that a set is not a subspace; finding none proves nothing, since the next pair might fail.

```js
// A set is given by a test: inU(p) is true when the point p = [x, y] is in it.
const yAxis = p => p[0] === 0;
const lineX1 = p => p[0] === 1;
const square = p => Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;

// Check (a) on every pair of sample points, and check (b) on every
// sample point with every sample scalar. Returns the first failure.
function findFailure(inU, points, scalars) {
  for (const u of points) {
    for (const v of points) {
      const sum = [u[0] + v[0], u[1] + v[1]];
      if (!inU(sum)) return { check: 'a', u, v, result: sum };
    }
    for (const k of scalars) {
      const multiple = [k * u[0], k * u[1]];
      if (!inU(multiple)) return { check: 'b', u, k, result: multiple };
    }
  }
  return null; // no failure among these samples
}

findFailure(yAxis, [[0, 1], [0, -2.5]], [0, -1, 3]);  // null
findFailure(lineX1, [[1, 1], [1, 2]], [2]);           // check a: [1,1] + [1,1] = [2, 2]
findFailure(square, [[1, 1], [0.5, 0.5]], [2]);       // check a: [1,1] + [1,1] = [2, 2]
```

## The null space of a matrix

The **null space** of a matrix $A$ with $n$ columns is the set of all solutions of the homogeneous system $Ax = 0$ ([Homogeneous systems: Ax = 0](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)):

$$
N(A) = \{ x \in \mathbb{R}^n \mid Ax = 0 \}
$$

$N(A)$ is said "the null space of A"; it is also called the **kernel** of $A$. $x = [x_1, x_2, \dots, x_n]^T$ is the column of unknowns, one for each column of $A$ (the $T$, transpose, stands the row up as a column), so each solution lies in $\mathbb{R}^n$: in $\mathbb{R}^2$ for two unknowns, $\mathbb{R}^3$ for three. A vector is in $N(A)$ exactly when putting it in place of $x$ makes every equation true, as $x = -2$ solves $x + 2 = 0$ because it gives $0 = 0$.

**The null space of $A$ is a subspace of $\mathbb{R}^n$.** It holds the zero vector, the trivial solution, so it is not empty. Take any two solutions $u$ and $v$, so that $Au = 0$ and $Av = 0$, and any $\lambda \in \mathbb{R}$. Check (a), then check (b), one step to a line, with the reason on the right:

$$
\begin{aligned}
A(u + v) &= Au + Av && \text{expand} \\
&= 0 + 0 && Au = Av = 0 \\
&= 0 && \boxed{u + v \in N(A)}
\end{aligned}
$$

$$
\begin{aligned}
A(\lambda u) &= \lambda (Au) && \text{take out } \lambda \\
&= \lambda \cdot 0 && Au = 0 \\
&= 0 && \boxed{\lambda u \in N(A)}
\end{aligned}
$$

Each chain ends in $0$, so $u + v$ and $\lambda u$ solve $Ax = 0$ as well. The proof leans on the definition of $N(A)$ read backwards: whatever vector $A$ sends to $0$ is in $N(A)$.

One question on the step "expand": why is $A(u + v) = Au + Av$ allowed?

> **Answers.**
>
> Each entry of $A(u + v)$ is a row of $A$ times $u + v$, such as $a_{11}(u_1 + v_1) + a_{12}(u_2 + v_2)$. Multiplying out and regrouping gives the row times $u$ plus the row times $v$. $\lambda$ comes out of $A(\lambda u)$ the same way, from every product.

Take $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$. With the unknowns written $x$ and $y$, both rows of $Ax = 0$ say $x + 2y = 0$ (the second row is twice the first), so $N(A)$ is the line $x + 2y = 0$ through the origin. $u = (2, -1)$ and $v = (-4, 2)$ are on it, and so is their sum $(-2, 1)$, since $-2 + 2 = 0$.

## Solutions of Ax = b are not a subspace

When $b$ is not the zero vector, the solutions of $Ax = b$ do not form a subspace, for two reasons, either one enough.

The first is check (a). If $p$ and $q$ are solutions, then $Ap = b$ and $Aq = b$, and

$$
\begin{aligned}
A(p + q) &= Ap + Aq && \text{expand} \\
&= b + b && Ap = Aq = b \\
&= 2b
\end{aligned}
$$

$2b \neq b$ because $b \neq 0$, so $p + q$ is not a solution. With the matrix above and $b = (4, 8)$, both rows say $x + 2y = 4$. $p = (4, 0)$ and $q = (0, 2)$ are solutions, and $A(4, 2) = (8, 16) = 2b$: the sum lies on the line $x + 2y = 8$.

```figure
nullb
Top: the null space of A, the line x + 2y = 0 through the origin; the sum of two of its points stays on it. Bottom: the solutions of Ax = b with b = (4, 8), the line x + 2y = 4; the sum of p and q lands on x + 2y = 8, and the origin is not on the line.
```

The second is the zero vector, the additive identity (rule 3), which every subspace holds. $A$ times the zero vector is always the zero vector:

$$
A \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} \neq b
$$

So $0$ does not solve $Ax = b$, and without the additive identity the set cannot be a vector space. If every entry $b_1, \dots, b_m$ of $b$ (one for each of the $m$ rows of $A$) is 0, the system is $Ax = 0$ again, and its solutions are the null space.

In the figure the solution line of $Ax = b$ is the null space line moved to pass through $p$: the general solution of [Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/), one particular solution plus every vector of the null space.

## Trivial subspaces

Every vector space $V$ has two **trivial subspaces**: $\{0\}$, the set holding only the zero vector, and $V$ itself. $\{0\}$ passes both checks, since $0 + 0 = 0$ and $\lambda \cdot 0 = 0$; $V$ passes because it is a vector space.

The empty set $\varnothing$ is not a subspace, since it does not hold the zero vector. It would pass (a) and (b), having no elements to test, which is why condition (ii) is part of the definition. The smallest subspace is $\{0\}$.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $U \subseteq V$ | "U is a subset of V" | every element of $U$ is in $V$ |
| $\varnothing$ | "the empty set" | the set with no elements |
| $u \in U$, $u \notin U$ | "u is in U", "is not in" | $u$ is, or is not, an element of $U$ |
| $\Rightarrow$ | "implies" | if the left holds, so does the right |
| $\lambda$ | "lambda" | a real number used to scale |
| $\{ \dots \mid \dots \}$ | "the set of all ... such that ..." | a set given by a rule |
| $\{0\}$ | "the zero subspace" | the set holding only the zero vector |
| $N(A)$ | "the null space of A" | all solutions of $Ax = 0$ |

## What to remember

- A subspace of $V$ is a non-empty subset of $V$ that is a vector space with the same addition and scaling. Two checks decide it: (a) sums stay in the set, (b) multiples do.
- Every subspace holds the zero vector; a set with it may still fail. One failing pair shows that a set is not a subspace; showing that it is one needs letters for every element.
- The subspaces of $\mathbb{R}^2$ are $\{0\}$, lines through the origin and $\mathbb{R}^2$; $\mathbb{R}^3$ adds planes through the origin. Their dimensions are 0, 1, 2 and 3.
- The null space $N(A)$, all solutions of $Ax = 0$, is a subspace of $\mathbb{R}^n$, $n$ the number of columns of $A$.
- The solutions of $Ax = b$ with $b \neq 0$ are not: two solutions add up to a solution of $Ax = 2b$, and $0$ is not a solution.
- The trivial subspaces are $\{0\}$ and $V$. The empty set is not a subspace.

## Test yourself

1. Which of these are subspaces of $\mathbb{R}^2$? (a) The line $y = 3x$. (b) The line $y = 3x + 1$. (c) The two axes together. (d) The quarter of the plane where $x \ge 0$ and $y \ge 0$.
2. Let $A = \begin{bmatrix} 1 & 1 & 1 \end{bmatrix}$, one row and three columns. In which $\mathbb{R}^n$ does $N(A)$ lie? Give two vectors in it, and check that their sum is in it too.
3. Sketch one subspace of $\mathbb{R}^3$ of each dimension from 0 to 3.
4. Find the error: "The set of points with $y = x^2$ holds $(0, 0)$, so it is a subspace of $\mathbb{R}^2$."
5. Build a subset of $\mathbb{R}^2$ that passes check (a) and fails check (b), and one that passes (b) and fails (a).
6. From [Homogeneous systems: Ax = 0](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/): a homogeneous system always has at least one solution. Which one, and which fact about subspaces does it match?

> **Answers.**
>
> 1. (a) Yes: $(a, 3a) + (c, 3c)$ is $(a + c, 3(a + c))$ and $\lambda(a, 3a) = (\lambda a, 3\lambda a)$. (b) No: $(0, 0)$ is not on it. (c) No: $(1, 0) + (0, 1) = (1, 1)$ is on neither axis. (d) No: $-1 \cdot (1, 1) = (-1, -1)$ is outside.
> 2. $A$ has three columns, so $N(A)$ lies in $\mathbb{R}^3$: the plane $x_1 + x_2 + x_3 = 0$. For example $(1, -1, 0)$ and $(1, 0, -1)$; their sum $(2, -1, -1)$ gives $2 - 1 - 1 = 0$.
> 3. Dimension 0: the origin alone. 1: a line through the origin, such as the $x_3$-axis. 2: a plane through the origin, such as $x_3 = 0$. 3: all of $\mathbb{R}^3$.
> 4. Holding $0$ is needed but not enough: $(1, 1)$ is on the curve, and $(1, 1) + (1, 1) = (2, 2)$ is not, since $2^2 \neq 2$. Check (a) fails.
> 5. Passes (a), fails (b): the quarter plane $x \ge 0$, $y \ge 0$. Passes (b), fails (a): the two axes together, or any two different lines through the origin.
> 6. The zero vector, the trivial solution. It matches the fact that every subspace holds the zero vector, since the solutions of $Ax = 0$ form a subspace.

## Figures

```html figure=flat
<svg viewBox="0 0 300 160" role="img" aria-label="Six data points in the plane, all on the line through the origin in the direction (2, 1). The point (1.8, 0.9) is 0.9 times (2, 1).">
  <style>.flat-line { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .flat-dot { fill: var(--fg); } .flat-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 80 H288 M150 10 V150"/>
  <text class="fig-note" x="284" y="94" text-anchor="end">x</text>
  <text class="fig-note" x="158" y="20">y</text>
  <text class="fig-note" x="144" y="94" text-anchor="end">0</text>
  <path class="flat-line" d="M12 149 L288 11"/>
  <g data-count="6">
    <circle data-item class="flat-dot" cx="42" cy="134" r="3.5"/>
    <circle data-item class="flat-dot" cx="84" cy="113" r="3.5"/>
    <circle data-item class="flat-dot" cx="120" cy="95" r="3.5"/>
    <circle data-item class="flat-dot" cx="174" cy="68" r="3.5"/>
    <circle data-item class="flat-dot" cx="204" cy="53" r="3.5"/>
    <circle data-item class="flat-dot" cx="246" cy="32" r="3.5"/>
  </g>
  <circle class="flat-ring" cx="204" cy="53" r="7"/>
  <text class="fig-text" x="16" y="24">each point is t · (2, 1)</text>
  <text class="fig-note" x="214" y="72">t = 0.9</text>
</svg>
```

```html figure=through
<svg viewBox="0 0 300 276" role="img" aria-label="Two rows of small sketches. The subspaces of R2: the origin alone, a line through the origin, the whole plane. The subspaces of R3: the origin alone, a line through the origin, a plane through the origin, the whole space.">
  <style>.through-frame { fill: none; stroke: var(--line); } .through-fill { fill: var(--surface); stroke: var(--accent); } .through-dot { fill: var(--accent); } .through-sub { fill: none; stroke: var(--accent); stroke-width: 2; } .through-plane { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">in R<tspan dy="-4">2</tspan></text>
  <text class="fig-text" x="6" y="162">in R<tspan dy="-4">3</tspan></text>
  <rect class="through-frame" x="8" y="26" width="92" height="80" rx="4"/>
  <path class="fig-line" d="M16 66 H92 M54 34 V98"/>
  <circle class="through-dot" cx="54" cy="66" r="4"/>
  <rect class="through-frame" x="104" y="26" width="92" height="80" rx="4"/>
  <path class="fig-line" d="M112 66 H188 M150 34 V98"/>
  <path class="through-sub" d="M114 90 L186 42"/>
  <rect class="through-frame" x="200" y="26" width="92" height="80" rx="4"/>
  <rect class="through-fill" x="204" y="30" width="84" height="72" rx="2"/>
  <path class="fig-line" d="M208 66 H284 M246 34 V98"/>
  <text class="fig-note" x="54" y="122" text-anchor="middle">{0}</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">a line</text>
  <text class="fig-note" x="150" y="136" text-anchor="middle">through 0</text>
  <text class="fig-note" x="246" y="122" text-anchor="middle">all of R<tspan dy="-4">2</tspan></text>
  <rect class="through-frame" x="6" y="172" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M39 210 V184 M39 210 H65 M39 210 L23 222"/>
  <circle class="through-dot" cx="39" cy="210" r="4"/>
  <rect class="through-frame" x="80" y="172" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M113 210 V184 M113 210 H139 M113 210 L97 222"/>
  <path class="through-sub" d="M91 228 L135 192"/>
  <rect class="through-frame" x="154" y="172" width="66" height="64" rx="4"/>
  <path class="through-plane" d="M195 219 L215 201 L179 201 L159 219 Z"/>
  <path class="fig-line" d="M187 210 V184 M187 210 H213 M187 210 L171 222"/>
  <rect class="through-frame" x="228" y="172" width="66" height="64" rx="4"/>
  <rect class="through-fill" x="232" y="176" width="58" height="56" rx="2"/>
  <path class="fig-line" d="M261 210 V184 M261 210 H287 M261 210 L245 222"/>
  <text class="fig-note" x="39" y="252" text-anchor="middle">{0}</text>
  <text class="fig-note" x="113" y="252" text-anchor="middle">a line</text>
  <text class="fig-note" x="113" y="266" text-anchor="middle">through 0</text>
  <text class="fig-note" x="187" y="252" text-anchor="middle">a plane</text>
  <text class="fig-note" x="187" y="266" text-anchor="middle">through 0</text>
  <text class="fig-note" x="261" y="252" text-anchor="middle">all of R<tspan dy="-4">3</tspan></text>
</svg>
```

```html figure=yaxis
<svg viewBox="0 0 300 212" role="img" aria-label="Two panels on the y-axis. Left: u at (0, 1) and v at (0, 1.5) add up to (0, 2.5), still on the axis. Right: minus 2 times u is (0, minus 2), still on the axis.">
  <style>.yaxis-u { fill: none; stroke: var(--accent); stroke-width: 2.5; } .yaxis-dot { fill: var(--fg); } .yaxis-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 100 H130 M162 100 H280"/>
  <path class="yaxis-u" d="M60 14 V186 M210 14 V186"/>
  <text class="fig-note" x="68" y="190">U</text>
  <text class="fig-note" x="218" y="190">U</text>
  <circle class="yaxis-dot" cx="60" cy="72" r="3.5"/>
  <circle class="yaxis-dot" cx="60" cy="58" r="3.5"/>
  <circle class="yaxis-ring" cx="60" cy="30" r="5"/>
  <text class="fig-note" x="68" y="76">u</text>
  <text class="fig-note" x="68" y="62">v</text>
  <text class="fig-text" x="68" y="34">u + v</text>
  <circle class="yaxis-dot" cx="210" cy="72" r="3.5"/>
  <circle class="yaxis-ring" cx="210" cy="156" r="5"/>
  <text class="fig-note" x="218" y="76">u</text>
  <text class="fig-text" x="218" y="160">−2u</text>
  <text class="fig-note" x="12" y="206">(a) sum: on U</text>
  <text class="fig-note" x="162" y="206">(b) multiple: on U</text>
</svg>
```

```html figure=xone
<svg viewBox="0 0 300 222" role="img" aria-label="Vertical lines x = 0, x = 1 and x = 2. u = (1, 1) and v = (1, 2) on the line x = 1 add up to (2, 3), on the line x = 2. The origin is not on x = 1.">
  <style>.xone-u { fill: none; stroke: var(--accent); stroke-width: 2.5; } .xone-two { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .xone-dot { fill: var(--fg); } .xone-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .xone-zero { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M20 190 H290 M60 24 V206"/>
  <path class="xone-u" d="M106 24 V206"/>
  <path class="xone-two" d="M152 24 V206"/>
  <text class="fig-note" x="60" y="16" text-anchor="middle">x = 0</text>
  <text class="fig-text" x="106" y="16" text-anchor="middle">U: x = 1</text>
  <text class="fig-note" x="166" y="16">x = 2</text>
  <circle class="xone-dot" cx="106" cy="144" r="3.5"/>
  <circle class="xone-dot" cx="106" cy="98" r="3.5"/>
  <circle class="xone-ring" cx="152" cy="52" r="5"/>
  <text class="fig-note" x="98" y="148" text-anchor="end">u</text>
  <text class="fig-note" x="98" y="102" text-anchor="end">v</text>
  <text class="fig-text" x="160" y="56">u + v</text>
  <text class="fig-note" x="196" y="100">(1, 1) + (1, 2)</text>
  <text class="fig-note" x="196" y="116">= (2, 3)</text>
  <text class="fig-note" x="196" y="132">on x = 2</text>
  <path class="xone-zero" d="M55 185 L65 195 M65 185 L55 195"/>
  <text class="fig-text" x="68" y="210">0 is not on U</text>
</svg>
```

```html figure=square
<svg viewBox="0 0 300 194" role="img" aria-label="Two panels with the square from minus 1 to 1. Left: (1, 1) plus (0.5, 0.5) is (1.5, 1.5), outside the square. Right: w = (0.9, 0.8) times 2 is (1.8, 1.6), outside the square.">
  <style>.square-u { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .square-dot { fill: var(--fg); } .square-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="square-u" x="45" y="60" width="60" height="60"/>
  <rect class="square-u" x="195" y="60" width="60" height="60"/>
  <path class="fig-line" d="M9 90 H141 M75 24 V156 M159 90 H291 M225 24 V156"/>
  <text class="fig-note" x="40" y="134" text-anchor="end">U</text>
  <text class="fig-note" x="190" y="134" text-anchor="end">U</text>
  <circle class="square-dot" cx="105" cy="60" r="3.5"/>
  <circle class="square-dot" cx="90" cy="75" r="3.5"/>
  <circle class="square-ring" cx="120" cy="45" r="5"/>
  <text class="fig-note" x="98" y="52" text-anchor="end">u</text>
  <text class="fig-note" x="84" y="82" text-anchor="end">v</text>
  <text class="fig-text" x="128" y="38" text-anchor="middle">u + v</text>
  <circle class="square-dot" cx="252" cy="66" r="3.5"/>
  <circle class="square-ring" cx="279" cy="42" r="5"/>
  <text class="fig-note" x="246" y="76" text-anchor="end">w</text>
  <text class="fig-text" x="272" y="30" text-anchor="end">2w</text>
  <text class="fig-note" x="9" y="178">(a) sum: outside</text>
  <text class="fig-note" x="159" y="178">(b) multiple: outside</text>
</svg>
```


```html figure=nullb
<svg viewBox="0 0 300 308" role="img" aria-label="Top panel: the null space line x + 2y = 0 through the origin, with u = (2, minus 1), v = (minus 4, 2) and their sum (minus 2, 1) on it. Bottom panel: the line x + 2y = 4, the solutions of Ax = b, with p = (4, 0) and q = (0, 2); their sum (4, 2) lies on the parallel line x + 2y = 8. The origin is not on x + 2y = 4.">
  <style>.nullb-n { fill: none; stroke: var(--accent); stroke-width: 2.5; } .nullb-b { fill: none; stroke: var(--fg); stroke-width: 1.5; } .nullb-off { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .nullb-dot { fill: var(--fg); } .nullb-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .nullb-zero { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M16 74 H290 M150 8 V140"/>
  <path class="nullb-n" d="M18 8 L282 140"/>
  <text class="fig-text" x="160" y="28">N(A): x + 2y = 0</text>
  <text class="fig-note" x="144" y="88" text-anchor="end">0</text>
  <circle class="nullb-dot" cx="202" cy="100" r="3.5"/>
  <circle class="nullb-dot" cx="46" cy="22" r="3.5"/>
  <circle class="nullb-ring" cx="98" cy="48" r="5"/>
  <text class="fig-note" x="196" y="114" text-anchor="end">u</text>
  <text class="fig-note" x="40" y="38" text-anchor="end">v</text>
  <text class="fig-text" x="92" y="62" text-anchor="end">u + v</text>
  <path class="fig-line" d="M8 154 H292"/>
  <path class="fig-line" d="M16 270 H290 M60 166 V296"/>
  <path class="nullb-off" d="M60 166 L289 280.5"/>
  <path class="nullb-b" d="M16 196 L216 296"/>
  <text class="fig-note" x="290" y="240" text-anchor="end">x + 2y = 8</text>
  <text class="fig-text" x="222" y="302">x + 2y = 4</text>
  <circle class="nullb-dot" cx="164" cy="270" r="3.5"/>
  <circle class="nullb-dot" cx="60" cy="218" r="3.5"/>
  <circle class="nullb-ring" cx="164" cy="218" r="5"/>
  <path class="nullb-zero" d="M55 265 L65 275 M65 265 L55 275"/>
  <text class="fig-note" x="158" y="284" text-anchor="end">p</text>
  <text class="fig-note" x="66" y="236">q</text>
  <text class="fig-text" x="170" y="212">p + q</text>
  <text class="fig-note" x="54" y="284" text-anchor="end">0</text>
</svg>
```
