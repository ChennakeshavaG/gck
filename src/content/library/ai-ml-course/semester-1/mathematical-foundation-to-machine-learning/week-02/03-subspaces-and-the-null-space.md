---
title: "[Draft] Subspaces, and the null space of a matrix"
date: 2026-11-15
description: "What a subspace is, how to check for one, and why the solutions of Ax = 0 always form one."
---

A data table with many columns often hides a pattern: the rows sit on or close to a flat piece that has fewer directions than the table has columns. If a table has fifty columns and the flat piece has only three directions, each row can be described with three numbers instead of fifty. That is [dimensionality reduction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/), and it is simplest when the flat piece behaves well under addition and scaling. The name for a set that behaves well in that way is a **subspace**.

```figure
flat
Six data points that all lie on one line through the origin. Each is t times (2, 1), so one number t replaces two coordinates.
```

In the figure, six points in the plane all sit on a single line through the origin, in the direction $(2, 1)$. The ringed point is $(1.8, 0.9)$, which is $0.9 \cdot (2, 1)$. Instead of two coordinates per point, the single number $t = 0.9$ says where it is on the line. Two numbers per point become one.

To add and scale points without leaving the flat piece, it needs two properties: the sum of two of its points must stay inside it, and any multiple of one of its points must stay inside it. A subspace is a non-empty set where both of these always hold. It follows that the flat piece must pass through the origin, because 0 times any of its points is the origin. Real data often clusters around some other centre; subtracting each column's mean first moves that centre to the origin.

This post defines subspaces, shows how to check whether a set is one, and then introduces the **null space** of a matrix: all solutions of $Ax = 0$, a subspace that comes up again and again.

## Definition

Recall that a [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) $(V, +, \cdot)$ is a set $V$ with addition and multiplication by real numbers, obeying [eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/). The examples here work in [$\mathbb{R}^2$ and $\mathbb{R}^3$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/), but $V$ can be any vector space, including the space of all $m \times n$ [matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/).

Write $U \subseteq V$, read "U is a subset of V", to mean that every element of $U$ is in $V$. Write $U \neq \varnothing$, read "U is not the empty set", to mean that $U$ holds at least one element.

Given a vector space $(V, +, \cdot)$, a set $U$ is a **subspace** of $V$ (full name: vector subspace) when all three conditions hold:

$$
\begin{aligned}
&\text{(i)}\;\; U \subseteq V \\
&\text{(ii)}\;\; U \neq \varnothing \\
&\text{(iii)}\;\; (U, +, \cdot) \text{ is a} \\
&\qquad \text{vector space}
\end{aligned}
$$

The $+$ and $\cdot$ in (iii) are the same operations as in $V$. A subspace is, in short, a smaller vector space sitting inside a bigger one, using the same addition and scaling. It can also be the whole space, or just the zero vector alone.

Each of the three conditions can be the one that fails:

| Set | What fails |
| --- | --- |
| $\mathbb{R}^2$ inside $\mathbb{R}^3$ | (i): a pair is not a triple |
| $\varnothing$ inside $\mathbb{R}^2$ | (ii): holds nothing |
| Line $x = 1$ in $\mathbb{R}^2$ | (iii): sum of two points leaves it |

Sets that meet all three: the $y$-axis in $\mathbb{R}^2$ and the null space of any matrix. Both are shown below.

## The two checks

You do not need to verify all eight vector space rules again. $V$ already obeys them. When $U$ is a non-empty subset of $V$ with the same operations, only two checks decide whether $U$ is a subspace:

$$
\begin{aligned}
&\text{(a)}\;\; u, v \in U \\
&\qquad \Rightarrow\; u + v \in U \\
&\text{(b)}\;\; \lambda \in \mathbb{R},\; u \in U \\
&\qquad \Rightarrow\; \lambda u \in U
\end{aligned}
$$

Here $u \in U$ is read "u is in U", $\Rightarrow$ is read "implies", and $\lambda$ (lambda) is any real number, including 0 and negatives. Check (a) says sums stay in. Check (b) says multiples stay in. When both hold, $U$ is [closed](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/) under addition and scaling.

Why are two checks enough? Any rule that is an equation, like $u + v = v + u$, is already true for all members of $V$ and therefore for members of $U$. The only danger is that a sum or multiple lands outside $U$, and that is exactly what (a) and (b) test.

| Rule of the eight | Why it holds in $U$ |
| --- | --- |
| Sum stays in the set | Check (a) |
| Order, grouping of sums | True in $V$, so in $U$ |
| Zero vector | (b) with $\lambda = 0$ |
| Negative of each vector | (b) with $\lambda = -1$ |
| The scaling rules | True in $V$, so in $U$ |

Look at the zero vector row. Because $U$ is non-empty it holds some $u$. Apply (b) with $\lambda = 0$: $0 \cdot u = 0$, so the [zero vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) is in $U$. Apply (b) with $\lambda = -1$: $(-1) \cdot u = -u$, so the negative of each vector is in $U$ too.

This gives a useful quick first check: **every subspace holds the zero vector of $V$**. If the zero vector is not in a set, the set is not a subspace. But the check only goes one way: a set that does hold the zero vector may still fail (a) or (b).

To show a set is *not* a subspace, one failing pair (for (a)) or one failing multiple (for (b)) is enough. To show a set *is* a subspace, (a) must hold for every pair and (b) for every element and every $\lambda$. That is why proofs use letters, standing for any element, not a few chosen numbers.

## Example: the y-axis passes

Let $V = \mathbb{R}^2$ and let $U$ be the $y$-axis: all points whose first coordinate is 0, such as $(0, 3)$. (The point $(3, 0)$ is on the $x$-axis, not the $y$-axis.) Written as a set:

$$
U = \left\{ \begin{bmatrix} 0 \\ b \end{bmatrix}
  \;\middle|\; b \in \mathbb{R} \right\}
$$

This reads "the set of all $(0, b)$ such that $b$ is a real number". To the left of the bar is what an element looks like; to the right is what $b$ may be.

$U$ is not empty: it holds $(0, 0)$. Now take any two elements: $u$ with second entry $b_1$ and $v$ with second entry $b_2$, and any real number $\lambda$.

$$
\begin{aligned}
u + v &= \begin{bmatrix} 0 \\ b_1 \end{bmatrix}
  + \begin{bmatrix} 0 \\ b_2 \end{bmatrix} \\
&= \begin{bmatrix} 0 \\ b_1 + b_2 \end{bmatrix}
\end{aligned}
$$

$$
\lambda u = \lambda \begin{bmatrix} 0 \\ b_1 \end{bmatrix}
  = \begin{bmatrix} 0 \\ \lambda b_1 \end{bmatrix}
$$

The first entry is 0 in both results, so both land on the $y$-axis. Checks (a) and (b) hold, and $U$ is a subspace of $\mathbb{R}^2$.

```figure
yaxis
Two panels on the y-axis. Left: u and v add to a point still on the axis. Right: minus 2 times u lands on the axis.
```

The figure uses $b_1 = 1$, $b_2 = 1.5$, $\lambda = -2$. On the left, $u = (0, 1)$ and $v = (0, 1.5)$ add to $(0, 2.5)$, still on the axis. On the right, $-2u = (0, -2)$, again on the axis.

Why did the working use letters $b_1$, $b_2$, $\lambda$ and not the numbers from the figure?

> **Answers.** The checks must hold for every pair and every $\lambda$. Letters stand for all choices at once. The numbers in the figure show just one particular pair and one particular scalar.

## Example: the line x = 1 fails

Take the $y$-axis and slide it one unit to the right. Now $U$ is all points $(1, b)$ with $b \in \mathbb{R}$.

Before doing any algebra, try the quick first check: does $U$ hold the zero vector?

> **Answers.** The origin $(0, 0)$ has $x = 0$, so it is not on the line $x = 1$. No zero vector means not a subspace. That settles it.

Even though the question is already answered, it is worth seeing where the algebra breaks down. Take $u = (1, b_1)$ and $v = (1, b_2)$:

$$
\begin{bmatrix} 1 \\ b_1 \end{bmatrix}
  + \begin{bmatrix} 1 \\ b_2 \end{bmatrix}
  = \begin{bmatrix} 2 \\ b_1 + b_2 \end{bmatrix}
$$

The first entry is 2, putting the sum on the line $x = 2$. So $u + v \notin U$ ($\notin$ is read "is not in"). Check (a) fails for every pair.

```figure
xone
The line x = 1 with two points, and their sum on the dashed line x = 2. The origin is marked as not on U.
```

The figure shows $u = (1, 1)$ and $v = (1, 2)$ on $x = 1$. Their sum $(2, 3)$ is on the dashed line $x = 2$. The cross at the origin marks that it does not belong to $U$.

Take $u = (1, b_1)$ and $\lambda = 2$. Where does $\lambda u$ land?

> **Answers.** $2u = (2, 2b_1)$, which is on the line $x = 2$. Check (b) fails too. The only value of $\lambda$ that keeps a point on $x = 1$ is $\lambda = 1$.

## Example: the square fails

Consider all points in the plane with both coordinates between $-1$ and $1$, edges included:

$$
\begin{aligned}
U = \{ (x, y) \mid {} &-1 \le x \le 1, \\
&-1 \le y \le 1 \}
\end{aligned}
$$

The zero vector $(0, 0)$ is inside the square, so the quick check does not decide.

Can you find two points of the square whose sum is outside it?

> **Answers.** Take $(1, 1)$, a corner, and $(0.5, 0.5)$. Their sum is $(1.5, 1.5)$, past 1 in both coordinates, so it is outside the square. Check (a) fails. Check (b) fails too: $w = (0.9, 0.8)$ is inside, but $2w = (1.8, 1.6)$ is outside.

```figure
square
Two panels with the square from minus 1 to 1. Left: u = (1, 1) and v = (0.5, 0.5) add to (1.5, 1.5), outside. Right: w = (0.9, 0.8) is inside, and 2w = (1.8, 1.6) is outside.
```

Some pairs do stay inside: $(0.1, 0.2) + (0.3, 0.1) = (0.4, 0.3)$, safely within the square. But that is not enough. Every pair must stay inside, and one failure alone is enough to disqualify a set.

A bounded set is one that fits inside some square around the origin. In $\mathbb{R}^2$, no bounded set is a subspace except $\{0\}$: any non-zero point has a multiple large enough to leave the set.

## Try it yourself

The demo below shows a candidate set in the plane with two movable points $u$ and $v$ and a slider for $\lambda$ (from $-2$ to $2$ in steps of $0.5$). Drag $u$ or $v$, or tap to move the nearer one. The ring marks $u + v$ and the square outline marks $\lambda u$. The text says "in" or "OUT" for each, and whether the set holds 0. Use the buttons to switch between four sets: the $y$-axis, $x = 1$, the square, and the two axes together.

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

The fourth set, the two axes together, is every point on the $x$-axis or the $y$-axis. It holds 0. It passes (b): $\lambda u$ stays on whichever axis $u$ is on. But it fails (a): $(1, 0) + (0, 1) = (1, 1)$, which is on neither axis. This shows that a set can hold the zero vector, pass (b), and still fail (a).

Try dragging both points onto the same axis, or setting one of them to 0. In those cases the sum does stay inside. Then move them to different axes, with neither at 0, and watch the sum leave.

## The same search in code

A program can try sums and multiples of sample points. If it finds a failure, the set is proved not to be a subspace. If it finds none, that proves nothing: the next pair might be the one that fails.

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

The first call returns `null`: no failure found among those samples on the $y$-axis. The second and third calls both report a check (a) failure. In each case the first failing pair is the point $(1, 1)$ with itself, because check (a) covers the case $u = v$ too.

## The subspaces of the plane and of space

If a subspace holds a non-zero vector, it must hold all of that vector's multiples, by check (b). Those multiples fill the whole line through the origin in that direction.

If it holds two vectors in different directions (neither a multiple of the other), it must hold all their multiples and all their sums. Those fill an entire plane through the origin. In $\mathbb{R}^2$ that plane is the whole space. In $\mathbb{R}^3$, one more vector outside the plane is enough to fill the whole space.

That accounts for every subspace in two and three dimensions:

- In $\mathbb{R}^2$: $\{0\}$, every line through the origin, and $\mathbb{R}^2$ itself. No others.
- In $\mathbb{R}^3$: $\{0\}$, every line through the origin, every plane through the origin, and $\mathbb{R}^3$ itself. No others.

A line or plane that misses the origin is never a subspace.

```figure
through
Two rows of small sketches: the three kinds of subspace in the plane and the four kinds in space, all passing through the origin.
```

Notice that $\mathbb{R}^2$ is not a subspace of $\mathbb{R}^3$: its elements are pairs, not triples, so condition (i) fails. But there is a copy of it inside $\mathbb{R}^3$: the plane $x_3 = 0$, all points $(x_1, x_2, 0)$, which adds and scales exactly as $\mathbb{R}^2$ does and is a subspace. In the same way, the $x_1$-axis, all $(x_1, 0, 0)$, is a copy of $\mathbb{R}$ inside $\mathbb{R}^3$.

### Dimension, briefly

The [dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of a space is the smallest number of directions needed to reach every point of it; the linked post gives the exact definition. $\{0\}$ has dimension 0 (no direction at all). A line through the origin, such as the $y$-axis, has dimension 1. $\mathbb{R}^2$ has dimension 2. $\mathbb{R}^3$ has dimension 3. A plane through the origin in $\mathbb{R}^3$ has dimension 2.

| Space | Subspaces | Dimensions |
| --- | --- | --- |
| $\mathbb{R}^2$ | $\{0\}$, lines, $\mathbb{R}^2$ | 0, 1, 2 |
| $\mathbb{R}^3$ | $\{0\}$, lines, planes, $\mathbb{R}^3$ | 0, 1, 2, 3 |

Every line and plane in this table passes through the origin.

Back to the opening example: dimensionality reduction looks for a subspace of low dimension that the data lies on or close to. In that first figure, the line is a subspace of dimension 1 inside $\mathbb{R}^2$.

## The null space

Let $A$ be an $m \times n$ matrix, with $m$ rows and $n$ columns. The **null space** of $A$ is the set of all solutions of the [homogeneous system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) $Ax = 0$:

$$
N(A) = \{ x \in \mathbb{R}^n
  \mid Ax = 0 \}
$$

$N(A)$ is read "the null space of A". It is also called the kernel of $A$. The vector $x$ is a column of unknowns, one for each column of $A$: $x = [x_1, \dots, x_n]^T$, where $T$ stands for [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) (standing a row up as a column).

Because $x$ has $n$ entries, the null space lives in $\mathbb{R}^n$, where $n$ is the number of columns of $A$. Two unknowns means $\mathbb{R}^2$; three unknowns means $\mathbb{R}^3$.

A vector belongs to $N(A)$ exactly when substituting it for $x$ makes every equation true. The idea is the same as solving $x + 2 = 0$: $x = -2$ is the solution because plugging it in gives $0 = 0$. This reads both ways: $A$ sends every vector in $N(A)$ to 0, and every vector that $A$ sends to 0 is in $N(A)$. The proof below uses the second.

### It is always a subspace of $\mathbb{R}^n$

This holds for every matrix $A$ with $n$ columns.

**Not empty.** The zero vector solves $Ax = 0$. That is the [trivial solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/), and it means $N(A)$ is never empty.

**Check (a).** Take any two solutions $u$ and $v$, so $Au = 0$ and $Av = 0$. We need to show that $A$ times their sum is also 0:

$$
\begin{aligned}
A(u + v) &= Au + Av \\
&= 0 + 0 \\
&= 0
\end{aligned}
$$

The first line multiplies out the left side. The second line uses the fact that $u$ and $v$ are both solutions. The third line says $u + v$ is therefore a solution too, so $u + v \in N(A)$.

**Check (b).** Take any $\lambda \in \mathbb{R}$ and any solution $u$:

$$
\begin{aligned}
A(\lambda u) &= \lambda (Au) \\
&= \lambda \cdot 0 \\
&= 0
\end{aligned}
$$

The first line pulls the scalar $\lambda$ out. The second line uses $Au = 0$. The third line says $\lambda u \in N(A)$.

Both checks hold, so $N(A)$ is a subspace of $\mathbb{R}^n$.

Why is $A(u + v) = Au + Av$ allowed?

> **Answers.** Each entry of $A(u + v)$ is a row of $A$ times $u + v$. For two columns:
>
> $$
> \begin{aligned}
> &a_{11}(u_1 + v_1) \\
> &\quad + a_{12}(u_2 + v_2) \\
> &= (a_{11}u_1 + a_{12}u_2) \\
> &\quad + (a_{11}v_1 + a_{12}v_2)
> \end{aligned}
> $$
>
> That is row 1 of $A$ times $u$, plus row 1 of $A$ times $v$. The same works for every row and any number of columns. The scalar $\lambda$ comes out the same way, as a factor of every product. Here $a_{11}$ and $a_{12}$ are entries of row 1 of $A$.

### One matrix worked

Take the matrix

$$
A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}
$$

and write the unknowns as $x$ and $y$. The rows of $Ax = 0$ give two equations: $x + 2y = 0$ and $2x + 4y = 0$. The second is twice the first, so there is really one equation: $x + 2y = 0$.

The null space $N(A)$ is the line $x + 2y = 0$ through the origin.

Check a few points. $u = (2, -1)$: $2 - 2 = 0$. $v = (-4, 2)$: $-4 + 4 = 0$. Their sum $(-2, 1)$: $-2 + 2 = 0$. All three lie on the line.

## Solutions of Ax = b, with b not zero

For any matrix $A$ and any $b \neq 0$, the set of solutions of $Ax = b$ is never a subspace. Two separate reasons show this, and either one is enough on its own.

**Reason one: the zero vector is missing.** Every subspace holds the zero vector (it is the [additive identity, rule 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/)). But $A$ times the zero vector is always the zero vector, not $b$:

$$
A \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix}
  = \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix}
  \neq b
$$

This reason works even when $Ax = b$ has no solution at all.

**Reason two: check (a) fails.** This needs at least one solution. Let $p$ and $q$ be any solutions ($p = q$ is allowed), so $Ap = b$ and $Aq = b$:

$$
\begin{aligned}
A(p + q) &= Ap + Aq \\
&= b + b \\
&= 2b
\end{aligned}
$$

Since $b \neq 0$, $2b \neq b$. So $p + q$ solves $Ax = 2b$, not $Ax = b$.

Using the same matrix $A$ from above, set $b = (4, 8)$. The rows $x + 2y = 4$ and $2x + 4y = 8$ reduce to the single equation $x + 2y = 4$. Two solutions: $p = (4, 0)$ and $q = (0, 2)$. Their sum is $(4, 2)$: row 1 gives $4 + 4 = 8$ and row 2 gives $8 + 8 = 16$. So $A(4, 2) = (8, 16) = 2b$. The sum lands on the line $x + 2y = 8$, not on $x + 2y = 4$.

```figure
nullb
Top: the null space line x + 2y = 0 with u, v, and u + v all on it. Bottom: the solution line x + 2y = 4 with p and q; their sum on the parallel line x + 2y = 8, and the origin marked as not on the solution line.
```

The vector $b$ has one entry for each of the $m$ rows. When all entries are 0, the system is $Ax = 0$ again and the solutions are the null space. A single non-zero entry is enough for $b \neq 0$.

When $Ax = b$ does have a solution $p$, its full set of solutions equals $p$ plus every vector of the null space. That is the [general solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/). In the bottom panel of the figure, the solution line is the null space line moved, without turning, to pass through $p$. Same direction, no longer through the origin.

## Trivial subspaces

Every vector space $V$ has two subspaces that are always present, called the **trivial subspaces**: $\{0\}$ and $V$ itself.

$\{0\}$ holds only the zero vector. It passes both checks: $0 + 0 = 0$ and $\lambda \cdot 0 = 0$. It is the smallest subspace, sitting inside every other subspace.

$V$ itself is already a vector space, so it is trivially a subspace of itself.

When $V = \{0\}$, the two trivial subspaces are the same set.

The empty set $\varnothing$ is not a subspace: it has no zero vector. It would pass checks (a) and (b) vacuously, having no elements to test. That is precisely why condition (ii), $U \neq \varnothing$, is part of the definition. $\{0\}$ and $\varnothing$ are different things: one element versus none.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $U \subseteq V$ | "U is a subset of V": every element of $U$ is in $V$ |
| $\varnothing$ | "the empty set": the set with no elements |
| $\in$, $\notin$ | "is in", "is not in": is, or is not, an element of |
| $\Rightarrow$ | "implies": if the left holds, so does the right |
| $\lambda$ | "lambda": a real number used to scale |
| $\{ \dots \mid \dots \}$ | "the set of all ... such that ...": a set given by a rule |
| $\{0\}$ | "the zero subspace": the set holding only the zero vector |
| $x^T$ | "x transpose": a row stood up as a column, or a column laid as a row |
| $N(A)$ | "the null space of A": all solutions of $Ax = 0$ |

## What to remember

- A subspace of $V$ is a non-empty subset that is itself a vector space with the same addition and scaling. Two checks: (a) sums stay in, (b) multiples stay in.
- Every subspace holds the zero vector. A set that holds it may still fail.
- One failure is enough to say no. To say yes, use letters that stand for every element.
- In $\mathbb{R}^2$: $\{0\}$, lines through the origin, $\mathbb{R}^2$. In $\mathbb{R}^3$: add planes through the origin and $\mathbb{R}^3$ as the whole space. Dimensions 0, 1, 2, 3.
- The null space $N(A)$ is all solutions of $Ax = 0$, always a subspace of $\mathbb{R}^n$, where $n$ is the number of columns of $A$.
- Solutions of $Ax = b$ with $b \neq 0$: never a subspace. The zero vector is not a solution, and two solutions add up to a solution of $Ax = 2b$.
- The trivial subspaces are $\{0\}$ and $V$ itself. The empty set is not one.

## Test yourself

1. Subspace of $\mathbb{R}^2$ or not? (a) The line $y = 3x$. (b) The line $y = 3x + 1$. (c) The two axes together. (d) The quarter plane $x \ge 0$, $y \ge 0$.

2. $A = [\,1 \;\; 1 \;\; 1\,]$, one row and three columns. In which $\mathbb{R}^n$ does $N(A)$ live? Find two vectors in it and check that their sum is also in it.

3. Sketch one subspace of $\mathbb{R}^3$ of each dimension from 0 to 3.

4. Find the error: "The set of points with $y = x^2$ holds $(0, 0)$, so it is a subspace of $\mathbb{R}^2$."

5. Find a subset of $\mathbb{R}^2$ that passes (a) but fails (b), and one that passes (b) but fails (a).

6. From [homogeneous systems](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/): $Ax = 0$ always has at least one solution. Which one, and which fact about subspaces does it match?

> **Answers.**
>
> 1. (a) Yes: $(s, 3s) + (t, 3t)$ is $(s + t, 3(s + t))$ and $\lambda(s, 3s)$ is $(\lambda s, 3\lambda s)$, both on the line. (b) No: $(0, 0)$ is not on it, since $0 \neq 3 \cdot 0 + 1$. (c) No: $(1, 0) + (0, 1) = (1, 1)$, which is on neither axis. (d) No: $-1 \cdot (1, 1) = (-1, -1)$, which is outside the quarter plane.
>
> 2. $N(A)$ lives in $\mathbb{R}^3$ (three columns). The null space is the plane $x_1 + x_2 + x_3 = 0$. Two vectors in it: $(1, -1, 0)$ and $(1, 0, -1)$. Their sum is $(2, -1, -1)$, and $2 - 1 - 1 = 0$.
>
> 3. Dimension 0: the origin alone. Dimension 1: a line through the origin, such as the $x_3$-axis. Dimension 2: a plane through the origin, such as $x_3 = 0$. Dimension 3: all of $\mathbb{R}^3$.
>
> 4. Holding the zero vector is necessary but not sufficient. Take $(1, 1)$ on the curve: $(1, 1) + (1, 1) = (2, 2)$, and $2^2 = 4 \neq 2$, so $(2, 2)$ is not on the curve. Check (a) fails.
>
> 5. Passes (a), fails (b): the quarter plane $x \ge 0$, $y \ge 0$. Passes (b), fails (a): the two axes together (or any two different lines through the origin).
>
> 6. The zero vector, the trivial solution. This matches the fact that every subspace holds the zero vector, and the solutions of $Ax = 0$ form a subspace.

## Figures

```html figure=flat
<svg viewBox="0 0 300 176" role="img" aria-label="Six data points in the plane, all on the line through the origin in the direction (2, 1). The point (1.8, 0.9) is 0.9 times (2, 1).">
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
  <text class="fig-text" x="16" y="169">each point is t · (2, 1)</text>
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
  <path class="fig-line" d="M20 190 H290 M60 24 V197"/>
  <path class="xone-u" d="M106 24 V197"/>
  <path class="xone-two" d="M152 24 V197"/>
  <text class="fig-note" x="68" y="16" text-anchor="end">x = 0</text>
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
  <text class="fig-text" x="60" y="214">0 is not on U</text>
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
  <text class="fig-note" x="159" y="178">(b) 2w: outside</text>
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
