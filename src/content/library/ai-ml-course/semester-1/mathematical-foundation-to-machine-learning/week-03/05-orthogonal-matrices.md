---
title: "[Draft] Orthonormal vectors and orthogonal matrices"
date: 2026-11-21
description: "What orthonormal vectors are, why a square matrix with orthonormal columns has its transpose as its inverse and orthonormal rows as well, and why multiplying by it keeps every length and angle, with the rotation matrix as the main example."
---

The posts before this one measured vectors: a norm gives a length ([post 01](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/)) and an inner product gives an angle ([post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/)). Orthogonal matrices move vectors without changing either: in two dimensions they turn the plane about the origin or flip it in a line, and every length and every angle between two vectors stays as it was. Machine learning uses them to put data on new axes without distorting it: principal component analysis (PCA), named in [Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), does exactly that, and week 4 writes every symmetric matrix with an orthogonal one ([Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/)). Their most useful property for computing is that the inverse costs nothing: it is the transpose.

Throughout the post the inner product is the dot product, $\langle x, y \rangle = x^\top y$, and the length is $\|x\| = \sqrt{x^\top x}$.

## Orthonormal vectors

The standard axes $(1, 0)$ and $(0, 1)$ are easy to work with for two reasons: they are perpendicular, and each has length 1. Vectors with both properties are called **orthonormal**: "ortho" for perpendicular (orthogonal, an inner product of 0, as in post 04) and "normal" for length 1 (a unit vector, as in post 01). Before looking at the figure, decide which of these four pairs are orthonormal.

```figure
onvec
Two pairs pass and two fail, each failing one condition; k stands for 1/√2. (1, 1) and (1, −1) are perpendicular, but each has length √2 ≈ 1.41. (1, 0) and (k, k) each have length 1, but they meet at 45 degrees.
```

The formal statement has one clause for each condition. Vectors $q_1, \dots, q_n$ are orthonormal when

$$
\begin{aligned}
\langle q_i, q_j \rangle &= 0 \quad \text{for } i \neq j \\
\langle q_i, q_i \rangle &= 1
\end{aligned}
$$

$q_i$, said "q i", is the $i$-th vector of the set, and $i$ and $j$ run from 1 to $n$. The first clause is the perpendicular condition and the second the length condition. The second clause says $\|q_i\|^2 = 1$, which is the same as $\|q_i\| = 1$, since a length is never negative.

A pair that fails only the length condition is easy to repair: divide each vector by its length. Dividing $(1, 1)$ and $(1, -1)$ by $\sqrt2$ gives the second pair of the figure. A wrong angle cannot be repaired by scaling; one of the vectors has to be replaced, which is what the Gram-Schmidt process does ([post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/)).

## The orthogonal matrix

A square matrix is **orthogonal** when its columns are orthonormal: each column is perpendicular to every other column, and each column has length 1. The name says "orthogonal" while the condition says "orthonormal". That is the standard name, and it has to be remembered as it is.

Each column must have length exactly 1, and equal lengths are not enough: the columns $(1, 1)$ and $(1, -1)$ are perpendicular and both have length $\sqrt2$, and the matrix they make is not orthogonal.

All the conditions fit in one matrix product. Entry $(i, j)$ of $Q^\top Q$ is row $i$ of $Q^\top$ times column $j$ of $Q$, and row $i$ of $Q^\top$ is column $i$ of $Q$. So every entry of $Q^\top Q$ is the dot product of two columns. For a $2 \times 2$ matrix with columns $c_1$ and $c_2$:

$$
Q^\top Q =
\begin{bmatrix}
c_1 \cdot c_1 & c_1 \cdot c_2 \\
c_2 \cdot c_1 & c_2 \cdot c_2
\end{bmatrix}
$$

The diagonal holds the squared lengths, which must be 1, and the other entries hold the dot products of different columns, which must be 0. So the columns are orthonormal exactly when

$$
Q^\top Q = I
$$

$Q$ is the matrix, $Q^\top$ (said "Q transpose") is $Q$ with its rows and columns swapped, and $I$ is the identity matrix of the same size. One equation holds all $n^2$ conditions of an $n \times n$ matrix.

## Two examples

The first example is the identity, $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$. Its columns are the standard axes: their dot product is $1 \cdot 0 + 0 \cdot 1 = 0$, and each has length $\sqrt{1^2 + 0^2} = 1$. So $I$ is orthogonal.

The second example has every entry equal to $\pm\frac{1}{\sqrt2}$. The figure writes $k$ for $\frac{1}{\sqrt2}$, so that $k^2 = \frac12$:

$$
Q = \frac{1}{\sqrt2}
\begin{bmatrix}
1 & 1 \\
1 & -1
\end{bmatrix}
$$

```figure
ex2
The second example checked, one step per panel, with k standing for 1/√2. The two columns have dot product 0 and squared length 1 each, so QᵀQ, the grid of those dot products, is the identity.
```

One question on panel 4: $Q^\top Q$ has four entries, and panels 2 and 3 work out only three dot products. Why is that enough?

> **Answers.**
>
> The missing entry, in row 2, column 1, is $c_2 \cdot c_1$, and a dot product does not depend on the order of its two vectors, so it equals $c_1 \cdot c_2 = 0$, the entry in row 1, column 2. $Q^\top Q$ is always symmetric.

The rows of this $Q$ are $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$, which are orthonormal too. Here that shows nothing new: $Q$ is symmetric ($Q^\top = Q$), so its rows are its columns. The rows of every orthogonal matrix are orthonormal, for the reason given in the next section, and the rotation matrix further down is an example whose rows and columns differ.

The same check in code is two loops over pairs of columns. The comments name the panels of the figure.

```js
// A matrix is an array of rows: column j is Q[0][j], Q[1][j], ...
// Entry (i, j) of Q^T Q is the dot product of column i with column j.
function isOrthogonal(Q, tolerance = 1e-9) {
  const n = Q.length;
  if (Q.some(row => row.length !== n)) return false; // must be square
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let dot = 0;
      for (let k = 0; k < n; k++) dot += Q[k][i] * Q[k][j];
      const wanted = i === j ? 1 : 0; // panel 3: length 1; panel 2: perpendicular
      // 1/√2 is not exact in floating point, so allow a tiny error.
      if (Math.abs(dot - wanted) > tolerance) return false;
    }
  }
  return true;
}

const k = Math.SQRT1_2; // 1/√2
isOrthogonal([[k, k], [k, -k]]); // true
isOrthogonal([[1, 1], [1, -1]]); // false: each column has length √2
isOrthogonal([[2, 0], [0, 1]]);  // false: column 1 has length 2
```

## The rows come out orthonormal too

When the columns of a square matrix are orthonormal, its rows are orthonormal as well. The reason takes three steps: $Q^\top Q = I$ says that $Q^\top$ undoes $Q$ from the left; for a square matrix, whatever undoes it from the left also undoes it from the right, so $QQ^\top = I$; and the entries of $QQ^\top$ are the dot products of the rows.

The middle step needs two names. A matrix $B$ is a **left inverse** of $A$ when $BA = I$, and a matrix $C$ is a **right inverse** of $A$ when $AC = I$. Left and right refer to the side of $A$ the matrix is written on. The two could differ in general, because $BA$ and $AB$ are usually different products.

```figure
leftright
If A has a left inverse B and a right inverse C, they are the same matrix. Each panel changes one thing, and the reason is written beside it.
```

The proof assumes that a right inverse $C$ exists. For a square matrix that follows from $BA = I$ alone. If $Ax = 0$, then $x = Ix = BAx = B0 = 0$, so the only solution of $Ax = 0$ is $x = 0$. The columns of $A$ are then independent ([week 2, post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/)), and a square matrix with independent columns has an inverse ([week 1, post 11](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)), and that inverse is a right inverse $C$.

Applied to an orthogonal matrix: $Q^\top Q = I$ makes $Q^\top$ a left inverse of $Q$, so $Q^\top$ is also a right inverse, and $QQ^\top = I$.

```figure
products
The same idea read two ways. In QᵀQ each entry is the dot product of two columns; in QQᵀ each entry is the dot product of two rows. Both equal I, so both the columns and the rows are orthonormal.
```

The word "square" matters. A matrix with three rows and two orthonormal columns still has $Q^\top Q = I$, but its rows are not orthonormal:

$$
Q =
\begin{bmatrix}
1 & 0 \\
0 & 1 \\
0 & 0
\end{bmatrix},
\qquad
QQ^\top =
\begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 0
\end{bmatrix}
$$

Its third row, $(0, 0)$, has length 0. Such a matrix has a left inverse and no right inverse, so the argument above does not apply to it.

## The inverse is the transpose

$Q^\top Q = I$ and $QQ^\top = I$ together say that $Q^\top$ is the inverse of $Q$:

$$
Q^{-1} = Q^\top
$$

Finding an inverse by Gauss-Jordan takes a full row reduction ([week 1, post 11](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)). For an orthogonal matrix there is nothing to compute: swap the rows and the columns. In code the transpose is the same array read with its two indices swapped, `Q[j][i]` in place of `Q[i][j]`, so it takes no arithmetic at all.

A system $Qx = b$ with an orthogonal $Q$ is then solved by one multiplication, $x = Q^\top b$. With the second example and $b = (\sqrt2, 0)$:

$$
\begin{aligned}
x = Q^\top b
&= \frac{1}{\sqrt2}
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\begin{bmatrix} \sqrt2 \\ 0 \end{bmatrix} \\
&= \frac{1}{\sqrt2}
\begin{bmatrix} \sqrt2 \\ \sqrt2 \end{bmatrix}
= \begin{bmatrix} 1 \\ 1 \end{bmatrix}
\end{aligned}
$$

The check: $Q(1, 1) = \frac{1}{\sqrt2}(1 + 1, 1 - 1)$, which is $(\sqrt2, 0)$, which is $b$. Since this $Q$ is symmetric, $Q^\top = Q$, so $Q$ is its own inverse: applying it twice gives back the vector it started with.

## Why diag(2, 1) changed the angle

Post 04 measured $x = (1, 1)$ and $y = (-1, 1)$ with two inner products. Under the dot product they are perpendicular. Under $x^\top A y$ with $A = \operatorname{diag}(2, 1)$, the matrix with 2 and 1 on its diagonal and 0 elsewhere, $\cos\theta = -\frac13$ and the angle is about 109.47 degrees. $A$ is not an orthogonal matrix: its columns $(2, 0)$ and $(0, 1)$ are perpendicular, but the first has length 2.

A stretch explains the change exactly. Let $S = \operatorname{diag}(\sqrt2, 1)$. Then $S^\top S = \operatorname{diag}(2, 1) = A$, so

$$
x^\top A y = x^\top S^\top S y = (Sx)^\top (Sy)
$$

The second inner product is the ordinary dot product, measured after $S$ has multiplied the first coordinate of every vector by $\sqrt2$. The first column of $S$ has length $\sqrt2$, not 1, so $S$ is not orthogonal, and the stretch opens the angle.

```figure
stretch
S stretches the horizontal direction by √2. The two arrows were perpendicular; after the stretch their dot product is −1, their lengths are √3, and the angle has opened to about 109.47 degrees.
```

If $S$ had been orthogonal, $S^\top S$ would have been $I$, and $x^\top I y$ is the dot product itself. So the matrices $A$ for which $x^\top A y$ gives the same angles as the dot product are $A = I$ and its positive multiples $A = cI$, which scale every length by the same factor $\sqrt{c}$.

What an orthogonal matrix keeps is the angle between $Qx$ and $Qy$: both vectors are multiplied by $Q$, and the dot product is taken afterwards. Putting $Q$ in the middle, as in $x^\top Q y$, is a different thing, and it is usually not an inner product at all. With the rotation through 90 degrees, $Q = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, $Qx = (-x_2, x_1)$, and

$$
x^\top Q x = -x_1 x_2 + x_2 x_1 = 0
$$

for every $x$. An inner product must give a positive number for every non-zero $x$ ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)), so this one fails.

## An orthogonal matrix keeps lengths and angles

The figure shows the claim on one example before the proof. Two arrows and the unit square are turned through 45 degrees by $R(45^\circ)$, the rotation matrix of the next section.

```figure
turn
Before and after a turn through 45 degrees. Each arrow keeps its length, √5, and the angle between the arrows stays 36.87 degrees. The unit square stays a square of side 1.
```

The proof works for any orthogonal $Q$ and any vectors $x$ and $y$. The length comes first, through its square, since $\|x\|^2 = x^\top x$ avoids the square root.

```figure
keep
The proof in five panels: three for the length and two for the angle. Both turn on the same step, replacing QᵀQ with I.
```

Lengths are never negative, so $\|Qx\|^2 = \|x\|^2$ gives $\|Qx\| = \|x\|$. For the angle, the numerator of

$$
\cos\theta' = \frac{\langle Qx, Qy \rangle}{\|Qx\| \, \|Qy\|}
$$

equals $\langle x, y \rangle$ by the last panels, and the denominator equals $\|x\| \, \|y\|$ by the length result, so $\cos\theta' = \cos\theta$. Here $\theta$ is the angle between $x$ and $y$ and $\theta'$, said "theta prime", the angle between $Qx$ and $Qy$. Both lie between 0 and 180 degrees, where equal cosines mean equal angles.

Quantum computing relies on this property. The state of a quantum computer is a vector of length 1 with complex entries, and every operation on it is a matrix that keeps lengths, so the state keeps length 1. Those matrices are the complex version of orthogonal matrices, called unitary matrices.

## The rotation matrix

The matrix that turns the plane about the origin through an angle $\theta$ is

$$
R(\theta) =
\begin{bmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{bmatrix}
$$

$R(\theta)$, said "R of theta", is the rotation through $\theta$, counted anticlockwise. Its first column is $R(\theta)$ times $(1, 0)$, so it is where $(1, 0)$ lands: the point at angle $\theta$ on the unit circle, $(\cos\theta, \sin\theta)$. Its second column is where $(0, 1)$ lands, a quarter turn further on, $(-\sin\theta, \cos\theta)$.

```figure
rot
R(θ) at three angles. The grey arrows are (1, 0) and (0, 1); the accent arrows are where they land, which are the two columns of R(θ). At 0 nothing moves, at 45 degrees both arrows turn by 45 degrees, and at 90 degrees (1, 0) lands on (0, 1).
```

The three matrices of the figure, with $\cos 45^\circ = \sin 45^\circ = \frac{\sqrt2}{2} = \frac{1}{\sqrt2}$:

$$
\begin{aligned}
R(0) &= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \\[4pt]
R(45^\circ) &= \frac{1}{\sqrt2} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \\[4pt]
R(90^\circ) &= \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
\end{aligned}
$$

$R(45^\circ)$ turns the plane through 45 degrees. The angle between its two columns is 90 degrees, as it is for every orthogonal matrix, whatever the rotation.

$R(\theta)$ is orthogonal for every $\theta$. Each column has squared length $\cos^2\theta + \sin^2\theta = 1$, and the dot product of the columns is $-\cos\theta \sin\theta + \sin\theta \cos\theta = 0$. Its rows, $(\cos\theta, -\sin\theta)$ and $(\sin\theta, \cos\theta)$, are different vectors from its columns, and they are orthonormal too, as the previous sections promised. Its transpose is $R(-\theta)$, the turn back the other way, which is its inverse.

Not every orthogonal matrix is a rotation. The second example, $\frac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, flips the plane in the line at 22.5 degrees: it sends $(1, 0)$ to $(1, 1)/\sqrt2$ and $(0, 1)$ to $(1, -1)/\sqrt2$, so the second axis ends up clockwise from the first instead of anticlockwise. A flip keeps lengths and angles as well, and flipping twice gives back the start, which is why that $Q$ is its own inverse.

Now the rotation through 30 degrees, with $\cos 30^\circ = \frac{\sqrt3}{2} \approx 0.866$ and $\sin 30^\circ = \frac12$. Write $R(30^\circ)$, say where $(0, 1)$ lands, and check that the second column has length 1.

> **Answers.**
>
> $R(30^\circ) = \begin{bmatrix} \sqrt3/2 & -1/2 \\ 1/2 & \sqrt3/2 \end{bmatrix}$. The point $(0, 1)$ lands on the second column, $(-\frac12, \frac{\sqrt3}{2}) \approx (-0.5, 0.866)$. Its squared length is $\frac14 + \frac34 = 1$.

Before moving the slider in the demo, write down $R(180^\circ)$. The demo turns the unit square and the arrow $(2, 1)$ through the angle on the slider, with the matrix written above. Watch which numbers change and which stay fixed.

```js canvas title="Turn the plane" size=340x440 hide-code
// A rotation through theta degrees. The slider sets theta; the canvas
// shows the matrix R(theta), where (1, 0) and (0, 1) land, the unit
// square, and the arrow (2, 1). Below it: the lengths of the columns,
// their dot product, and the length of the turned arrow, which never change.
var T_MIN = 0, T_MAX = 360, T_STEP = 15, START_T = 45;
var t = START_T;

// Colours chosen for the dark canvas. The two columns are orange, the
// arrow (2, 1) blue; the original axes are grey and dashed.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', COL = '#f2a65a', ARR = '#7895d8', OFF = '#4a4e5c';

// The plot: a square from -2.4 to 2.4 on both axes, centred at (170, 196).
var CX = 170, CY = 196, S = 48;
function X(x) { return CX + x * S; }
function Y(y) { return CY - y * S; }

// The slider track.
var TL = 40, TR = 300, TY = 404;
function toX(v) { return TL + (v - T_MIN) / (T_MAX - T_MIN) * (TR - TL); }
function fromX(px) {
  var v = T_MIN + (px - TL) / (TR - TL) * (T_MAX - T_MIN);
  v = Math.round(v / T_STEP) * T_STEP;
  return Math.max(T_MIN, Math.min(T_MAX, v));
}

// A number as text, with a real minus sign and two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + Math.abs(r).toFixed(2);
}

function arrow(x, y, colour, dash, width) {
  var x0 = X(0), y0 = Y(0), x1 = X(x), y1 = Y(y);
  var a = Math.atan2(y1 - y0, x1 - x0);
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 9 * Math.cos(a - 0.4), y1 - 9 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 9 * Math.cos(a + 0.4), y1 - 9 * Math.sin(a + 0.4));
  ctx.closePath(); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var rad = t * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);

  // The matrix, in two rows, the columns in orange.
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('R(' + t + '°) =', 16, 34);
  ctx.textAlign = 'right';
  ctx.fillStyle = COL;
  ctx.fillText(fmt(c), 196, 24); ctx.fillText(fmt(-s), 260, 24);
  ctx.fillText(fmt(s), 196, 46); ctx.fillText(fmt(c), 260, 46);
  ctx.textAlign = 'left';

  // Axes, and the plot frame.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X(-2.4), Y(0)); ctx.lineTo(X(2.4), Y(0));
  ctx.moveTo(X(0), Y(-2.4)); ctx.lineTo(X(0), Y(2.4));
  ctx.stroke();

  // The unit square before (dashed grey) and after (solid orange).
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = DIM;
  ctx.strokeRect(X(0), Y(1), S, S);
  ctx.setLineDash([]);
  ctx.strokeStyle = COL;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(c), Y(s));
  ctx.lineTo(X(c - s), Y(s + c)); ctx.lineTo(X(-s), Y(c)); ctx.closePath();
  ctx.stroke();

  // The original axes (dashed grey) and where they land (the columns).
  arrow(1, 0, DIM, [4, 4], 1.5);
  arrow(0, 1, DIM, [4, 4], 1.5);
  arrow(c, s, COL, [], 2.5);
  arrow(-s, c, COL, [], 2.5);
  // The arrow (2, 1) and where it lands.
  arrow(2 * c - s, 2 * s + c, ARR, [], 2);

  // What stays fixed.
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('column lengths: ' + fmt(Math.hypot(c, s)) + ', ' + fmt(Math.hypot(-s, c)), 16, 336);
  ctx.fillText('columns dotted: ' + fmt(-c * s + s * c), 16, 354);
  ctx.fillStyle = ARR;
  ctx.fillText('(2, 1) turned: length ' + fmt(Math.hypot(2 * c - s, 2 * s + c)), 16, 372);

  // The slider.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  ctx.fillStyle = COL;
  ctx.beginPath(); ctx.arc(toX(t), TY, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('0°', TL - 8, TY + 26);
  ctx.textAlign = 'right';
  ctx.fillText('360°', TR + 12, TY + 26);
  ctx.textAlign = 'left';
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
// The track takes taps in a band 52 units tall, over 44 px at 320 wide.
function onTrack(pos) { return Math.abs(pos.y - TY) < 26; }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    t = fromX(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  t = fromX(getPos(e).x);
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

draw();
```

At 180 degrees the matrix is $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$: every vector points the opposite way. Through the whole turn the entries change, and the column lengths, their dot product of 0 and the length of the turned arrow, $\sqrt5 \approx 2.24$, stay the same.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $q_i$ | "q i" | the $i$-th vector of a set |
| $k$ | "k" | $\frac{1}{\sqrt2} \approx 0.71$, in the figures |
| $Q$ | "Q" | an orthogonal matrix |
| $c_1$, $c_2$ | "c one", "c two" | the columns of $Q$ |
| $r_1$, $r_2$ | "r one", "r two" | the rows of $Q$ |
| $Q^\top$ | "Q transpose" | $Q$ with rows and columns swapped |
| $Q^{-1}$ | "Q inverse" | the matrix that undoes $Q$ |
| $B$, $C$ | "B", "C" | a left inverse and a right inverse of $A$ |
| $S$ | "S" | $\operatorname{diag}(\sqrt2, 1)$, a stretch |
| $R(\theta)$ | "R of theta" | the rotation through $\theta$ |
| $\theta'$ | "theta prime" | the angle after multiplying by $Q$ |

## What to remember

- Orthonormal vectors are perpendicular to each other and each has length 1.
- A square matrix is orthogonal when its columns are orthonormal; the name says "orthogonal" though the columns must be orthonormal. In one equation: $Q^\top Q = I$.
- For a square matrix a left inverse is also a right inverse, so $QQ^\top = I$ as well, and the rows of an orthogonal matrix are orthonormal too. This needs the matrix to be square.
- $Q^{-1} = Q^\top$: the inverse needs no computing, and $Qx = b$ is solved by $x = Q^\top b$.
- Multiplying by an orthogonal matrix keeps lengths, $\|Qx\| = \|x\|$, and the angle between $Qx$ and $Qy$ equals the angle between $x$ and $y$.
- $\operatorname{diag}(2, 1)$ is not orthogonal: its first column has length 2. An inner product $x^\top A y$ keeps every angle of the dot product only when $A = cI$ with $c > 0$.
- $R(\theta)$ turns the plane through $\theta$; its columns are where $(1, 0)$ and $(0, 1)$ land. Flips are orthogonal too.

## Test yourself

1. Which of these are orthogonal, and how do you know? (a) $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (b) $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ (c) $\frac15\begin{bmatrix} 3 & -4 \\ 4 & 3 \end{bmatrix}$ (d) $\begin{bmatrix} 2 & 0 \\ 0 & \frac12 \end{bmatrix}$
2. With $Q = \frac15\begin{bmatrix} 3 & -4 \\ 4 & 3 \end{bmatrix}$, solve $Qx = (1, 2)$ without row reduction, and check that $x$ has the same length as $(1, 2)$.
3. One step of this reasoning is wrong: "The columns of $\operatorname{diag}(2, 1)$ are perpendicular, so it is an orthogonal matrix, and multiplying by it keeps angles." Which step, and what is right?
4. Sketch the unit square and its image under $R(90^\circ)$, and label where each corner lands.
5. Write a $3 \times 3$ orthogonal matrix that is not the identity, and say why it is orthogonal.
6. From post 01: $R(45^\circ)$ sends $(1, 0)$ to $(1, 1)/\sqrt2$. What are the $L_2$ and $L_1$ lengths before and after? Which norm does an orthogonal matrix keep?

> **Answers.**
>
> 1. (a) Orthogonal: the columns $(0, 1)$ and $(1, 0)$ are perpendicular with length 1 (it swaps the axes, a flip in the line $y = x$). (b) Not orthogonal: the columns $(1, 0)$ and $(1, 1)$ have dot product 1. (c) Orthogonal: each column has squared length $\frac{9}{25} + \frac{16}{25} = 1$ and the dot product is $-\frac{12}{25} + \frac{12}{25} = 0$; it is a rotation through about 53.13 degrees. (d) Not orthogonal: the columns are perpendicular, but their lengths are 2 and $\frac12$.
> 2. $x = Q^\top b$, which is $\frac15\begin{bmatrix} 3 & 4 \\ -4 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix}$, so $x = \frac15(11, 2)$ $= (2.2, 0.4)$. Both lengths are $\sqrt5$: $2.2^2 + 0.4^2 = 4.84 + 0.16 = 5$, and $1^2 + 2^2 = 5$.
> 3. The first conclusion is wrong. An orthogonal matrix needs orthonormal columns, and the first column has length 2. Multiplying by it stretches the horizontal direction, so lengths and angles change.
> 4. $(0, 0)$ stays, $(1, 0)$ lands on $(0, 1)$, $(1, 1)$ on $(-1, 1)$, and $(0, 1)$ on $(-1, 0)$. The square has turned a quarter turn anticlockwise and now sits to the left of the vertical axis.
> 5. One example: $\begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$. Its columns are the three standard axes in another order, so they are perpendicular and each has length 1.
> 6. Before: $L_2 = 1$ and $L_1 = 1$. After: $L_2 = \sqrt{\frac12 + \frac12} = 1$ and $L_1 = \frac{2}{\sqrt2} = \sqrt2 \approx 1.41$. An orthogonal matrix keeps the $L_2$ length, the one that comes from the dot product; the $L_1$ length can change.

## Figures

```html figure=onvec
<svg viewBox="0 0 300 300" role="img" aria-label="Four pairs of arrows. (1, 0) and (0, 1): perpendicular, length 1, orthonormal. (k, k) and (k, minus k) with k = 1 over root 2: orthonormal. (1, 1) and (1, minus 1): perpendicular but each of length 1.41, not orthonormal. (1, 0) and (k, k): each of length 1 but at 45 degrees, not orthonormal.">
  <style>.onvec-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .onvec-head { fill: var(--accent); } .onvec-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="onvec-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="onvec-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="onvec-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">(1, 0), (0, 1)</text>
  <path class="fig-line" d="M8 76 H142 M46 26 V126" stroke-dasharray="1 3"/>
  <path class="onvec-vec" d="M46 76 L90 76" marker-end="url(#onvec-acc)"/>
  <path class="onvec-vec" d="M46 76 L46 32" marker-end="url(#onvec-acc)"/>
  <path class="fig-line" d="M53 76 L53 69 L46 69"/>
  <rect class="onvec-box" x="8" y="128" width="84.6" height="18" rx="4"/>
  <text class="fig-text" x="14" y="141">orthonormal</text>
  <text class="fig-note" x="158" y="16">(k, k), (k, −k)</text>
  <path class="fig-line" d="M158 76 H292 M196 26 V126" stroke-dasharray="1 3"/>
  <path class="onvec-vec" d="M196 76 L227.1 44.9" marker-end="url(#onvec-acc)"/>
  <path class="onvec-vec" d="M196 76 L227.1 107.1" marker-end="url(#onvec-acc)"/>
  <path class="fig-line" d="M200.9 71.1 L205.9 76 L200.9 80.9"/>
  <rect class="onvec-box" x="158" y="128" width="84.6" height="18" rx="4"/>
  <text class="fig-text" x="164" y="141">orthonormal</text>
  <text class="fig-note" x="8" y="166">(1, 1), (1, −1)</text>
  <path class="fig-line" d="M8 226 H142 M46 176 V276" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M46 226 L90 182" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M46 226 L90 270" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M50.9 221.1 L55.9 226 L50.9 230.9"/>
  <text class="fig-note" x="8" y="291">no: length 1.41</text>
  <text class="fig-note" x="158" y="166">(1, 0), (k, k)</text>
  <path class="fig-line" d="M158 226 H292 M196 176 V276" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M196 226 L240 226" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M196 226 L227.1 194.9" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M214 226 A18 18 0 0 0 208.7 213.3"/>
  <text class="fig-note" x="222" y="222">45°</text>
  <text class="fig-note" x="158" y="291">no: angle 45°</text>
</svg>
```

```html figure=ex2
<svg viewBox="0 0 300 294" role="img" aria-label="Checking Q with entries k, k, k, minus k, where k is 1 over root 2. Step 2: the columns' dot product is k times k plus k times minus k, one half minus one half, 0. Step 3: each column's squared length is one half plus one half, 1. Step 4: Q transpose Q, entry by entry, is the identity.">
  <style>.ex2-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ex2-head { fill: var(--accent); } .ex2-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">1  the columns</text>
  <text class="fig-text" x="8" y="38">Q =</text>
  <path class="fig-line" d="M45 18 H40 V54 H45 M107 18 H112 V54 H107"/>
  <text class="fig-text" x="62" y="32" text-anchor="middle">k</text>
  <text class="fig-text" x="92" y="32" text-anchor="middle">k</text>
  <text class="fig-text" x="62" y="48" text-anchor="middle">k</text>
  <text class="fig-text" x="92" y="48" text-anchor="middle">−k</text>
  <text class="fig-note" x="62" y="70" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="92" y="70" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="140" y="40">k² = 1/2</text>
  <path class="fig-line" d="M8 82 H292"/>
  <text class="fig-note" x="8" y="100">2  c<tspan dy="3">1</tspan><tspan dy="-3"> · c</tspan><tspan dy="3">2</tspan><tspan dy="-3">: perpendicular?</tspan></text>
  <rect class="ex2-box" x="24" y="108" width="268" height="24" rx="4"/>
  <text class="fig-text" x="32" y="123">k·k + k·(−k) = 1/2 − 1/2 = 0</text>
  <path class="fig-line" d="M8 140 H292"/>
  <text class="fig-note" x="8" y="158">3  squared lengths: 1?</text>
  <rect class="ex2-box" x="24" y="166" width="268" height="40" rx="4"/>
  <text class="fig-text" x="32" y="181">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = k² + k² = 1/2 + 1/2 = 1</tspan></text>
  <text class="fig-text" x="32" y="197">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = k² + (−k)² = 1</tspan></text>
  <path class="fig-line" d="M8 214 H292"/>
  <text class="fig-note" x="8" y="232">4  QᵀQ from panels 2 and 3</text>
  <text class="fig-text" x="32" y="268">QᵀQ =</text>
  <rect class="ex2-box" x="84" y="238" width="60" height="48" rx="4"/>
  <path class="fig-line" d="M95 242 H90 V282 H95 M133 242 H138 V282 H133"/>
  <text class="fig-text" x="106" y="258" text-anchor="middle">1</text>
  <text class="fig-text" x="122" y="258" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="274" text-anchor="middle">0</text>
  <text class="fig-text" x="122" y="274" text-anchor="middle">1</text>
  <text class="fig-text" x="156" y="268">= I</text>
</svg>
```

```html figure=leftright
<svg viewBox="0 0 300 192" role="img" aria-label="Five steps. B equals B times I, which is B times AC, which is BA times C by moving the brackets, which is I times C, which is C. So the left inverse B equals the right inverse C.">
  <style>.leftright-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .leftright-head { fill: var(--accent); } .leftright-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">given: BA = I and AC = I</text>
  <text class="fig-note" x="8" y="32">1</text>
  <rect class="leftright-box" x="53.4" y="18" width="19.2" height="20" rx="4"/>
  <text class="fig-text" x="30" y="32" xml:space="preserve">B = BI</text>
  <text class="fig-note" x="140" y="32">I changes nothing</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-note" x="8" y="62">2</text>
  <rect class="leftright-box" x="60" y="48" width="32.4" height="20" rx="4"/>
  <text class="fig-text" x="30" y="62" xml:space="preserve">  = B(AC)</text>
  <text class="fig-note" x="140" y="62">I = AC</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-note" x="8" y="92">3</text>
  <rect class="leftright-box" x="53.4" y="78" width="32.4" height="20" rx="4"/>
  <text class="fig-text" x="30" y="92" xml:space="preserve">  = (BA)C</text>
  <text class="fig-note" x="140" y="92">brackets move</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="122">4</text>
  <rect class="leftright-box" x="53.4" y="108" width="12.6" height="20" rx="4"/>
  <text class="fig-text" x="30" y="122" xml:space="preserve">  = IC</text>
  <text class="fig-note" x="140" y="122">BA = I</text>
  <path class="fig-line" d="M8 134 H292"/>
  <text class="fig-note" x="8" y="152">5</text>
  <rect class="leftright-box" x="53.4" y="138" width="12.6" height="20" rx="4"/>
  <text class="fig-text" x="30" y="152" xml:space="preserve">  = C</text>
  <text class="fig-note" x="140" y="152">I changes nothing</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-text" x="30" y="184">so B = C</text>
</svg>
```

```html figure=products
<svg viewBox="0 0 300 124" role="img" aria-label="Two 2 by 2 grids. Q transpose Q: each entry is a dot product of columns c1, c2; diagonal entries 1, the others 0. Q Q transpose: each entry is a dot product of rows r1, r2; diagonal 1, others 0. Both are the identity.">
  <style>.products-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .products-head { fill: var(--accent); } .products-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">QᵀQ: columns</text>
  <rect class="products-box" x="8" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="39" y="41" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="39" y="55" text-anchor="middle">1</text>
  <rect class="fig-box" x="74" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="105" y="41" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="55" text-anchor="middle">0</text>
  <rect class="fig-box" x="8" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="39" y="81" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="39" y="95" text-anchor="middle">0</text>
  <rect class="products-box" x="74" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="105" y="81" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="120">= I</text>
  <text class="fig-text" x="160" y="16">QQᵀ: rows</text>
  <rect class="products-box" x="160" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="191" y="41" text-anchor="middle">r<tspan dy="3">1</tspan><tspan dy="-3">·r</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="191" y="55" text-anchor="middle">1</text>
  <rect class="fig-box" x="226" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="257" y="41" text-anchor="middle">r<tspan dy="3">1</tspan><tspan dy="-3">·r</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="257" y="55" text-anchor="middle">0</text>
  <rect class="fig-box" x="160" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="191" y="81" text-anchor="middle">r<tspan dy="3">2</tspan><tspan dy="-3">·r</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="191" y="95" text-anchor="middle">0</text>
  <rect class="products-box" x="226" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="257" y="81" text-anchor="middle">r<tspan dy="3">2</tspan><tspan dy="-3">·r</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="257" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="120">= I</text>
</svg>
```

```html figure=stretch
<svg viewBox="0 0 300 148" role="img" aria-label="Left, before: x = (1, 1) and y = (minus 1, 1) at 90 degrees, lengths 1.41, dot product 0. Right, after S = diag(root 2, 1): Sx = (1.41, 1) and Sy = (minus 1.41, 1) at 109.47 degrees, lengths 1.73, dot product minus 1.">
  <style>.stretch-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stretch-head { fill: var(--accent); } .stretch-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="stretch-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="stretch-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="stretch-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="75" y="14" text-anchor="middle">before</text>
  <path class="fig-line" d="M5 92 H145" stroke-dasharray="1 3"/>
  <path class="stretch-vec" d="M75 92 L119 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="119" y="40" text-anchor="middle">x</text>
  <path class="stretch-vec" d="M75 92 L31 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="31" y="40" text-anchor="middle">y</text>
  <path class="fig-line" d="M80.7 86.3 L75 80.7 L69.3 86.3"/>
  <text class="fig-text" x="75" y="108" text-anchor="middle">90°</text>
  <text class="fig-note" x="75" y="124" text-anchor="middle">lengths 1.41</text>
  <text class="fig-note" x="75" y="140" text-anchor="middle">x·y = 0</text>
  <text class="fig-note" x="225" y="14" text-anchor="middle">after S</text>
  <path class="fig-line" d="M155 92 H295" stroke-dasharray="1 3"/>
  <path class="stretch-vec" d="M225 92 L287.2 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="287.2" y="40" text-anchor="middle">Sx</text>
  <path class="stretch-vec" d="M225 92 L162.8 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="162.8" y="40" text-anchor="middle">Sy</text>
  <path class="fig-line" d="M236.4 83.9 A14 14 0 0 0 213.6 83.9"/>
  <text class="fig-text" x="225" y="108" text-anchor="middle">109.47°</text>
  <text class="fig-note" x="225" y="124" text-anchor="middle">lengths 1.73</text>
  <text class="fig-note" x="225" y="140" text-anchor="middle">Sx·Sy = −1</text>
  <path class="fig-line" d="M150 30 V140" stroke-dasharray="2 3"/>
</svg>
```

```html figure=turn
<svg viewBox="0 0 300 154" role="img" aria-label="Left: the unit square and arrows x = (2, 1), y = (1, 2), each of length 2.24, 36.87 degrees apart. Right, after turning by 45 degrees: Qx = (0.71, 2.12), Qy = (minus 0.71, 2.12), the square turned onto its corner, the same lengths and the same angle.">
  <style>.turn-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .turn-head { fill: var(--accent); } .turn-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="turn-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="turn-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="turn-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="80" y="14" text-anchor="middle">before</text>
  <path class="fig-box" d="M44 112 L84 112 L84 72 L44 72 Z"/>
  <path class="turn-vec" d="M44 112 L124 72" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="129" y="76" text-anchor="start">x</text>
  <path class="turn-vec" d="M44 112 L84 32" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="79" y="36" text-anchor="end">y</text>
  <path class="fig-line" d="M63.7 102.2 A22 22 0 0 0 53.8 92.3"/>
  <text class="fig-note" x="80" y="130" text-anchor="middle">lengths 2.24</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">angle 36.87°</text>
  <text class="fig-note" x="218" y="14" text-anchor="middle">after R(45°)</text>
  <path class="fig-box" d="M218 112 L246.3 83.7 L218 55.4 L189.7 83.7 Z"/>
  <path class="turn-vec" d="M218 112 L246.3 27.1" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="251.3" y="31.1" text-anchor="start">Qx</text>
  <path class="turn-vec" d="M218 112 L189.7 27.1" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="184.7" y="31.1" text-anchor="end">Qy</text>
  <path class="fig-line" d="M225 91.1 A22 22 0 0 0 211 91.1"/>
  <text class="fig-note" x="218" y="130" text-anchor="middle">lengths 2.24</text>
  <text class="fig-text" x="218" y="146" text-anchor="middle">angle 36.87°</text>
  <path class="fig-line" d="M150 24 V150" stroke-dasharray="2 3"/>
</svg>
```

```html figure=keep
<svg viewBox="0 0 300 192" role="img" aria-label="Length: the squared length of Qx is (Qx) transpose (Qx), which is x transpose Q transpose Q x, which is x transpose x, the squared length of x. Angle: Qx dot Qy is x transpose Q transpose Q y, which is x transpose y, the dot product of x and y. Both use Q transpose Q equals I.">
  <style>.keep-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .keep-head { fill: var(--accent); } .keep-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">length</text>
  <text class="fig-note" x="8" y="44">1</text>
  <rect class="keep-box" x="75.8" y="30" width="65.4" height="20" rx="4"/>
  <text class="fig-text" x="26" y="44" xml:space="preserve">‖Qx‖² = (Qx)ᵀ(Qx)</text>
  <text class="fig-note" x="186" y="44">‖v‖² = vᵀv</text>
  <text class="fig-note" x="8" y="72">2</text>
  <rect class="keep-box" x="75.8" y="58" width="32.4" height="20" rx="4"/>
  <text class="fig-text" x="26" y="72" xml:space="preserve">      = xᵀQᵀQx</text>
  <text class="fig-note" x="186" y="72">(Qx)ᵀ = xᵀQᵀ</text>
  <text class="fig-note" x="8" y="100">3</text>
  <rect class="keep-box" x="75.8" y="86" width="25.8" height="20" rx="4"/>
  <text class="fig-text" x="26" y="100" xml:space="preserve">      = xᵀx = ‖x‖²</text>
  <text class="fig-note" x="186" y="100">QᵀQ = I</text>
  <text class="fig-note" x="8" y="126">angle</text>
  <text class="fig-note" x="8" y="150">4</text>
  <rect class="keep-box" x="75.8" y="136" width="45.6" height="20" rx="4"/>
  <text class="fig-text" x="26" y="150" xml:space="preserve">Qx·Qy = xᵀQᵀQy</text>
  <text class="fig-note" x="186" y="150">(Qx)ᵀ = xᵀQᵀ</text>
  <text class="fig-note" x="8" y="178">5</text>
  <rect class="keep-box" x="75.8" y="164" width="25.8" height="20" rx="4"/>
  <text class="fig-text" x="26" y="178" xml:space="preserve">      = xᵀy = x·y</text>
  <text class="fig-note" x="186" y="178">QᵀQ = I</text>
</svg>
```

```html figure=rot
<svg viewBox="0 0 300 162" role="img" aria-label="Three panels at 0, 45 and 90 degrees. At 0, (1, 0) and (0, 1) stay. At 45, they land on (0.71, 0.71) and (minus 0.71, 0.71). At 90, they land on (0, 1) and (minus 1, 0).">
  <style>.rot-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rot-head { fill: var(--accent); } .rot-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="rot-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rot-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="rot-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="50" y="14" text-anchor="middle">0°</text>
  <circle class="fig-line" cx="50" cy="70" r="32" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M50 70 L82 70" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="fig-line" d="M50 70 L50 38" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="rot-vec" d="M50 70 L82 70" marker-end="url(#rot-acc)"/>
  <path class="rot-vec" d="M50 70 L50 38" marker-end="url(#rot-acc)"/>
  <text class="fig-note" x="50" y="122" text-anchor="middle">(1, 0)</text>
  <text class="fig-note" x="50" y="138" text-anchor="middle">(0, 1)</text>
  <text class="fig-text" x="150" y="14" text-anchor="middle">45°</text>
  <circle class="fig-line" cx="150" cy="70" r="32" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M150 70 L182 70" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="fig-line" d="M150 70 L150 38" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="rot-vec" d="M150 70 L172.6 47.4" marker-end="url(#rot-acc)"/>
  <path class="rot-vec" d="M150 70 L127.4 47.4" marker-end="url(#rot-acc)"/>
  <text class="fig-note" x="150" y="122" text-anchor="middle">(0.71, 0.71)</text>
  <text class="fig-note" x="150" y="138" text-anchor="middle">(−0.71, 0.71)</text>
  <text class="fig-text" x="250" y="14" text-anchor="middle">90°</text>
  <circle class="fig-line" cx="250" cy="70" r="32" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M250 70 L282 70" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="fig-line" d="M250 70 L250 38" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="rot-vec" d="M250 70 L250 38" marker-end="url(#rot-acc)"/>
  <path class="rot-vec" d="M250 70 L218 70" marker-end="url(#rot-acc)"/>
  <text class="fig-note" x="250" y="122" text-anchor="middle">(0, 1)</text>
  <text class="fig-note" x="250" y="138" text-anchor="middle">(−1, 0)</text>
  <text class="fig-note" x="8" y="156">below: (1, 0) lands, then (0, 1)</text>
</svg>
```
