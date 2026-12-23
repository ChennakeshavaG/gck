---
title: "[Draft] Orthonormal vectors and orthogonal matrices"
date: 2026-11-21
description: "Orthonormal vectors, orthogonal matrices, why they keep lengths and angles, and the rotation matrix."
---

Most matrices, when they multiply a vector, change its length, its angle with other vectors, or both. Orthogonal matrices do neither. In two dimensions, each one either turns the plane about the origin or flips it in a line through the origin. That makes them useful in machine learning and in later theory.

In [principal component analysis (PCA)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), for instance, data is put on new axes that are perpendicular and each of length 1. As long as all the new axes are kept, there is no distortion. Dropping some loses information, but the axes themselves introduce none. Later, [every real symmetric matrix can be written with an orthogonal matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/). And in day-to-day computing, the inverse of an orthogonal matrix costs nothing: it is just the transpose.

Throughout this post, inner product means the dot product: $\langle x, y \rangle = x^\top y$. Length means the [L2 norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/): $\|x\| = \sqrt{x^\top x}$.

## Orthonormal vectors

The standard axes $(1, 0)$ and $(0, 1)$ are easy to work with for two reasons: they are perpendicular, and each has length 1. Vectors with both properties are called **orthonormal**. The name combines "orthogonal", meaning [perpendicular, with inner product 0](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/), and "normal", meaning [length 1, a unit vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/).

Let $k = \tfrac{1}{\sqrt2}$, about 0.71, so $k^2 = \tfrac{1}{2}$. This constant appears throughout the examples.

Before the figure below, see if you can tell: which of these four pairs are orthonormal?

1. $(1, 0)$ and $(0, 1)$.
2. $(k, k)$ and $(k, -k)$.
3. $(1, 1)$ and $(1, -1)$.
4. $(1, 0)$ and $(k, k)$.

```figure
onvec
Four pairs of vectors. The first two pairs are orthonormal. The third pair has the right angle but wrong lengths. The fourth pair has unit lengths but the wrong angle.
```

The first two pairs pass. For pair 2, the dot product is $\tfrac{1}{2} - \tfrac{1}{2} = 0$, and each squared length is $\tfrac{1}{2} + \tfrac{1}{2} = 1$. The last two each fail exactly one condition. Pair 3 has dot product $1 - 1 = 0$, so the vectors are perpendicular, but each has length $\sqrt{2}$, about 1.41. Pair 4 has each vector of length 1, but their dot product is $k$, so the angle between them is 45 degrees.

In general, vectors $q_1, \dots, q_n$ are orthonormal when, for all $i$ and $j$ from 1 to $n$:

$$
\begin{aligned}
\langle q_i, q_j \rangle &= 0
  \quad \text{for } i \neq j \\
\langle q_i, q_i \rangle &= 1
\end{aligned}
$$

Here $q_i$ is the $i$-th vector of the set. The first line says every two distinct vectors are perpendicular. The second says $\|q_i\|^2 = 1$, which is the same as $\|q_i\| = 1$ because a length is never negative.

When only the lengths are wrong and no vector is the zero vector, dividing each vector by its length repairs the set. Pair 3 divided by $\sqrt{2}$ gives $(k, k)$ and $(k, -k)$, pair 2. When the angle is wrong, scaling cannot repair it: at least one vector has to be replaced. The method for that is [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/).

## The orthogonal matrix

An **orthogonal matrix** is a **square** matrix whose columns are orthonormal: each column is perpendicular to every other column, and each column has length exactly 1. Equal lengths alone are not enough: the columns $(1, 1)$ and $(1, -1)$ are perpendicular and both of length $\sqrt{2}$, but the matrix they form is not orthogonal.

The name says "orthogonal", but the condition says "orthonormal". This is the standard name, and it has to be remembered as it is.

All the conditions can be tested with one matrix product. Let $Q$ be the matrix and $Q^\top$ be its [transpose, with rows and columns swapped](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). Entry $(i, j)$ of $Q^\top Q$ is row $i$ of $Q^\top$ times column $j$ of $Q$. But row $i$ of $Q^\top$ is column $i$ of $Q$. So entry $(i, j)$ of $Q^\top Q$ is the dot product of columns $i$ and $j$ of $Q$.

For a 2 by 2 matrix with columns $c_1$ and $c_2$:

$$
Q^\top Q =
\begin{bmatrix}
c_1 \cdot c_1 & c_1 \cdot c_2 \\
c_2 \cdot c_1 & c_2 \cdot c_2
\end{bmatrix}
$$

The diagonal entries are squared lengths, which must be 1. The off-diagonal entries are dot products of different columns, which must be 0. So the columns are orthonormal exactly when:

$$
Q^\top Q = I
$$

Here $I$ is the [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/), the same size as $Q^\top Q$. This one equation holds every condition at once: $n^2$ entries for an $n \times n$ matrix, though those below the diagonal repeat those above.

## Two examples

The first example is the identity itself:

$$
I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

Its columns are the standard axes. Their dot product is $1 \cdot 0 + 0 \cdot 1 = 0$. Their lengths are $\sqrt{1^2 + 0^2} = 1$ and $\sqrt{0^2 + 1^2} = 1$. Orthogonal.

The second example has every entry equal to $k$ or $-k$:

$$
Q = \frac{1}{\sqrt2}
\begin{bmatrix}
1 & 1 \\
1 & -1
\end{bmatrix}
$$

The figure below checks this matrix in four steps: it names the columns, works out the dot product, checks the squared lengths, and assembles $Q^\top Q$.

```figure
ex2
The matrix Q checked in four panels. The columns are (k, k) and (k, minus k). Their dot product is zero. Each squared length is one. Q transpose Q is the identity.
```

After seeing the figure, notice that $Q^\top Q$ has four entries, but only three dot products were computed. Why is that enough?

> **Answers.** The missing entry is row 2, column 1: $c_2 \cdot c_1$. The order does not matter in a dot product, so it equals $c_1 \cdot c_2 = 0$. In fact, $Q^\top Q$ is symmetric for every matrix $Q$.

Here is the same test in code, using two loops over pairs of columns:

```js
// A matrix is an array of rows: column j is Q[0][j], Q[1][j], ...
// Entry (i, j) of Q^T Q is the dot product of column i with column j.
function isOrthogonal(Q, tolerance = 1e-9) {
  const n = Q.length;
  if (Q.some(row => row.length !== n)) return false; // must be square
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let dot = 0;
      for (let r = 0; r < n; r++) dot += Q[r][i] * Q[r][j];
      const wanted = i === j ? 1 : 0; // same column: length 1; two columns: perpendicular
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

## The rows are orthonormal too

In the second example, the rows are $(k, k)$ and $(k, -k)$. Their dot products give the same four numbers, so $QQ^\top = I$ as well. But that proves nothing about rows in general, because this $Q$ is symmetric ($Q^\top = Q$), which means its rows are its columns.

The result is true for every orthogonal matrix: when the columns are orthonormal, the rows are orthonormal too. The condition is that the matrix must be square. The rotation matrix, further down, gives an example where the rows are different from the columns and are still orthonormal.

The definition speaks only of columns. Why should the rows be orthonormal as well? The chain of reasoning has three steps:

1. $Q^\top Q = I$: the transpose undoes $Q$ from the left.
2. For a square matrix, whatever undoes it from the left also undoes it from the right, so $QQ^\top = I$.
3. The entries of $QQ^\top$ are dot products of the rows of $Q$, so the rows are orthonormal.

The middle step takes some work. For a matrix $A$, define:

- **Left inverse** of $A$: a matrix $B$ with $BA = I$.
- **Right inverse** of $A$: a matrix $C$ with $AC = I$.

"Left" and "right" refer to which side of $A$ the inverse is written on. On the face of it, $B$ and $C$ could differ, since $BA$ and $AB$ are usually different products.

But if $A$ has both a left inverse $B$ and a right inverse $C$, they must be equal. The figure below shows why, one substitution per line.

```figure
leftright
A chain of equalities. B equals BI, then B times AC, then BA times C, then IC, then C. So the left inverse equals the right inverse.
```

The reasons, step by step: multiplying by $I$ changes nothing; replace $I$ with $AC$; brackets can move in a matrix product as long as the order is kept; replace $BA$ with $I$; multiplying by $I$ changes nothing.

That proof takes for granted that the right inverse $C$ exists. For a square matrix $A$, it follows from $BA = I$ alone. If $Ax = 0$, then $x = Ix = BAx = B \cdot 0 = 0$: the only solution of $Ax = 0$ is $x = 0$. That means the [columns of $A$ are independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/). A square matrix with independent columns [has an inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/), and that inverse serves as the right inverse $C$.

Applied to our situation: $A = Q$ and $B = Q^\top$. The transpose is a left inverse of $Q$, and $Q$ is square, so it is also a right inverse:

$$
QQ^\top = I
$$

```figure
products
Two grids side by side. Q transpose Q holds the dot products of the columns c1, c2. Q Q transpose holds the dot products of the rows r1, r2. Both equal the identity.
```

### Why "square" matters

Consider a matrix that is not square, with three rows and two orthonormal columns:

$$
P =
\begin{bmatrix}
1 & 0 \\
0 & 1 \\
0 & 0
\end{bmatrix}
$$

Here $P^\top P = I$, the 2 by 2 identity. But:

$$
PP^\top =
\begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 0
\end{bmatrix}
$$

The third row of $P$ is $(0, 0)$, which has length 0. The rows are not orthonormal. $P$ has a left inverse but no right inverse, so the argument above does not apply. $P$ is not called orthogonal.

## The inverse is the transpose

The two equations $Q^\top Q = I$ and $QQ^\top = I$ together say, for an orthogonal matrix $Q$:

$$
Q^{-1} = Q^\top
$$

Here $Q^{-1}$ is the matrix that undoes $Q$. Finding the inverse of a general matrix by [Gauss-Jordan](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) takes a full row reduction. For an orthogonal matrix, you just swap rows and columns, with no arithmetic. In code: read `Q[j][i]` in place of `Q[i][j]`.

This makes systems of equations easy. If $Qx = b$ and $Q$ is orthogonal, one multiplication gives the answer: $x = Q^\top b$.

Worked with the second example, where $b = (\sqrt{2}, 0)$:

$$
\begin{aligned}
x &= Q^\top b \\
&= \frac{1}{\sqrt2}
\begin{bmatrix}
1 & 1 \\ 1 & -1
\end{bmatrix}
\begin{bmatrix}
\sqrt2 \\ 0
\end{bmatrix} \\
&= \frac{1}{\sqrt2}
\begin{bmatrix}
\sqrt2 \\ \sqrt2
\end{bmatrix}
= \begin{bmatrix} 1 \\ 1 \end{bmatrix}
\end{aligned}
$$

Check: $Q$ times $(1, 1)$ is $\tfrac{1}{\sqrt2}(1 + 1,\ 1 - 1) = (\sqrt{2}, 0) = b$.

This particular $Q$ is symmetric as well as orthogonal, so $Q^{-1} = Q^\top = Q$: it is its own inverse. Applied twice, it gives back the starting vector. That is not so for orthogonal matrices in general.

## It keeps lengths and angles

The figure below shows two vectors $x = (2, 1)$ and $y = (1, 2)$ before and after a 45-degree anticlockwise turn. The matrix used is the rotation $R(45^\circ)$, which we will build explicitly further down.

```figure
turn
Before and after turning by 45 degrees. Two arrows x and y, each of length 2.24, with 36.87 degrees between them. After the turn, the arrows move but their lengths and angle are unchanged. The unit square becomes a tilted square of the same size.
```

Each arrow has length $\sqrt{5}$, about 2.24, before and after. The angle between them has $\cos\theta = \tfrac{4}{5}$, so it is about 36.87 degrees, before and after. The turned vectors are $Qx \approx (0.71, 2.12)$ and $Qy \approx (-0.71, 2.12)$. The unit square stays a square of side 1.

This holds for any orthogonal $Q$: $\|Qx\| = \|x\|$ for every $x$, and the angle between $Qx$ and $Qy$ equals the angle between $x$ and $y$ for any non-zero $x$ and $y$.

The proof rests on replacing $Q^\top Q$ with $I$. The length, squared to avoid the square root:

$$
\begin{aligned}
\|Qx\|^2 &= (Qx)^\top (Qx) \\
&= x^\top Q^\top Q\, x \\
&= x^\top x = \|x\|^2
\end{aligned}
$$

The first step uses $\|v\|^2 = v^\top v$. The second uses the rule that the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) of a product reverses the order: $(Qx)^\top = x^\top Q^\top$. The third replaces $Q^\top Q$ with $I$. Since lengths are never negative, $\|Qx\| = \|x\|$.

Then the dot product:

$$
\begin{aligned}
(Qx)^\top (Qy) &= x^\top Q^\top Q\, y \\
&= x^\top y
\end{aligned}
$$

```figure
keep
The proof in five lines. Three lines show the squared length of Qx equals that of x. Two lines show the dot product of Qx and Qy equals x dot y. Both use Q transpose Q equals I.
```

Let $\theta$ be the angle between $x$ and $y$, and $\theta'$ the angle between $Qx$ and $Qy$. Then:

$$
\cos\theta' =
\frac{
  \langle Qx, Qy \rangle
}{
  \|Qx\| \, \|Qy\|
}
$$

The numerator equals $\langle x, y \rangle$ by the dot-product result. The denominator equals $\|x\|\,\|y\|$ by the length result. So $\cos\theta' = \cos\theta$. Both [angles](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) are between 0 and 180 degrees, where equal cosines mean equal angles, so $\theta' = \theta$.

A note for later reading: in quantum computing, a state is a vector of length 1 with complex entries. Every gate, a step of the computation before the state is measured, is a matrix that keeps lengths, so the state keeps length 1. Measurement itself is not such a matrix. The matrices that keep these lengths are called **unitary**, the complex version of orthogonal, with the [conjugate transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) in place of the ordinary transpose.

## Why diag(2, 1) changed the angle

In the [post on angles](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/), $x = (1, 1)$ and $y = (-1, 1)$ had a dot-product angle of 90 degrees. But the inner product $x^\top A y$ with $A = \operatorname{diag}(2, 1)$ gave $\cos\theta = -\tfrac{1}{3}$, about 109.47 degrees. Why the change?

$\operatorname{diag}(2, 1)$ has 2 and 1 on the diagonal, 0 elsewhere. Its columns, $(2, 0)$ and $(0, 1)$, are perpendicular, but the first has length 2. So it is not orthogonal.

The stretch behind it: let $S = \operatorname{diag}(\sqrt{2}, 1)$. Then $S^\top S = \operatorname{diag}(2, 1) = A$:

$$
\begin{aligned}
x^\top A\, y &= x^\top S^\top S\, y \\
&= (Sx)^\top (Sy)
\end{aligned}
$$

The second inner product is the dot product taken after $S$ has multiplied each first coordinate by $\sqrt{2}$. The first column of $S$ has length $\sqrt{2}$, not 1, so $S$ is not orthogonal. It is free to change angles, and here it opens the angle from 90 to about 109.47 degrees.

```figure
stretch
Before: x and y at 90 degrees, lengths 1.41, dot product 0. After S stretches the horizontal axis: Sx and Sy at 109.47 degrees, lengths 1.73, dot product minus 1.
```

Before: $x = (1, 1)$, $y = (-1, 1)$, 90 degrees, lengths $\sqrt{2}$ (about 1.41), dot product 0. After: $Sx = (\sqrt{2}, 1)$, $Sy = (-\sqrt{2}, 1)$, dot product $-2 + 1 = -1$, lengths $\sqrt{3}$ (about 1.73), angle about 109.47 degrees.

If $S$ were orthogonal, $S^\top S$ would be $I$, and $x^\top I\, y$ is the dot product again: no change.

Which [inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) $x^\top A\, y$ give the same angles as the dot product for every pair of vectors? Only $A = cI$ with $c > 0$. Every length gets multiplied by the same $\sqrt{c}$, so the cosine of every angle stays the same.

### Two things easily mixed

There are two operations involving $Q$ and a pair of vectors, and they do different things:

- **Moving both vectors**, taking the dot product of $Qx$ and $Qy$: the angle is kept, as proved above.
- **Putting $Q$ in the middle**, computing $x^\top Q\, y$: in general this is not an [inner product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), and there is no angle to speak of.

The only real orthogonal matrix that makes $x^\top Q\, y$ an inner product is $Q = I$.

For example, the 90-degree rotation, [already worked in the post on angles](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/):

$$
Q = \begin{bmatrix}
0 & -1 \\ 1 & 0
\end{bmatrix}
$$

Here $Qx = (-x_2, x_1)$, and $x^\top Q\, x = -x_1 x_2 + x_2 x_1 = 0$ for every $x$. An inner product must be positive for every non-zero $x$, so this is not one.

## The rotation matrix

The rotation matrix turns the plane about the origin through an angle $\theta$, anticlockwise for positive $\theta$:

$$
R(\theta) =
\begin{bmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{bmatrix}
$$

Why these entries? A matrix times $(1, 0)$ gives its first column, and a matrix times $(0, 1)$ gives its second column. So the columns are where the standard axes land. The point $(1, 0)$ lands at angle $\theta$ on the unit circle: $(\cos\theta, \sin\theta)$. The point $(0, 1)$ starts a quarter turn ahead, so it lands a quarter turn further on: $(-\sin\theta, \cos\theta)$.

```figure
rot
Three panels at 0, 45, and 90 degrees. Grey dashed arrows show the original axes. Coloured arrows show where each axis lands after the rotation.
```

Since $\cos 45^\circ = \sin 45^\circ = \tfrac{\sqrt2}{2} = \tfrac{1}{\sqrt2}$:

$$
\begin{aligned}
R(0^\circ) &= \begin{bmatrix}
  1 & 0 \\ 0 & 1
\end{bmatrix} \\[4pt]
R(45^\circ) &= \frac{1}{\sqrt2}
\begin{bmatrix}
  1 & -1 \\ 1 & 1
\end{bmatrix} \\[4pt]
R(90^\circ) &= \begin{bmatrix}
  0 & -1 \\ 1 & 0
\end{bmatrix}
\end{aligned}
$$

At 0 degrees, nothing moves. At 45 degrees, $(1, 0)$ lands on $(k, k)$ and $(0, 1)$ on $(-k, k)$. The turn is 45 degrees; the angle between the two columns is 90 degrees, as it is for every orthogonal matrix. At 90 degrees, $(1, 0)$ lands on $(0, 1)$ and $(0, 1)$ on $(-1, 0)$.

$R(\theta)$ is orthogonal for every $\theta$. The squared length of each column is $\cos^2\theta + \sin^2\theta = 1$. The dot product of the columns is $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$.

The rows of $R(\theta)$ are $(\cos\theta, -\sin\theta)$ and $(\sin\theta, \cos\theta)$. They differ from the columns unless $\sin\theta = 0$, and they are orthonormal too. This is the promised example of an orthogonal matrix whose rows and columns differ but are both orthonormal.

The transpose is $R(-\theta)$: the same turn backwards. That is the inverse, as expected.

### Not every orthogonal matrix is a rotation

The second example from earlier, $\tfrac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, is a flip in the line through the origin at 22.5 degrees. The point $(1, 0)$ lands on $(k, k)$, and $(0, 1)$ lands on $(k, -k)$: the second axis ends up a quarter turn clockwise from the first, while it was anticlockwise before. A flip keeps lengths and angles. Flipping twice gives back the start, which is why this $Q$ is its own inverse.

### A rotation to try

Before trying the demo below, write down $R(30^\circ)$, say where $(0, 1)$ lands, and check that the second column has length 1. Use $\cos 30^\circ = \tfrac{\sqrt{3}}{2}$ (about 0.866) and $\sin 30^\circ = \tfrac{1}{2}$.

Also write down $R(180^\circ)$, then use the slider to check your answer. The demo shows the axes and the unit square before the turn in dashed grey and after it in orange, and the arrow $(2, 1)$ after the turn in blue. As you move the slider through a full turn, watch which numbers change and which stay fixed.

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
addListener(canvas, 'touchcancel', release);

draw();
```

> **Answers.** $R(30^\circ)$:
>
> $$
> R(30^\circ) =
> \begin{bmatrix}
> \tfrac{\sqrt3}{2} & -\tfrac12 \\
> \tfrac12 & \tfrac{\sqrt3}{2}
> \end{bmatrix}
> $$
>
> $(0, 1)$ lands on the second column, $(-\tfrac{1}{2},\, \tfrac{\sqrt{3}}{2})$, about $(-0.5, 0.866)$. The squared length is $\tfrac{1}{4} + \tfrac{3}{4} = 1$.
>
> $R(180^\circ)$:
>
> $$
> R(180^\circ) = \begin{bmatrix}
> -1 & 0 \\ 0 & -1
> \end{bmatrix}
> $$
>
> Every vector points the opposite way. Through the whole turn: the matrix entries change, but the column lengths stay at 1, their dot product stays at 0, and the length of the turned arrow stays at $\sqrt{5}$, about 2.24.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $q_i$ | "q i": the $i$-th vector of a set |
| $k$ | "k": $\tfrac{1}{\sqrt2}$, about 0.71 |
| $Q$ | "Q": an orthogonal matrix |
| $Q^\top$ | "Q transpose": $Q$ with rows and columns swapped |
| $Q^{-1}$ | "Q inverse": the matrix that undoes $Q$, here $Q^\top$ |
| $I$ | "I": the identity matrix, 1 on the diagonal, 0 elsewhere |
| $c_1$, $c_2$ | "c one", "c two": the columns of $Q$ |
| $r_1$, $r_2$ | "r one", "r two": the rows of $Q$ |
| $B$, $C$ | "B", "C": a left inverse and a right inverse of $A$ |
| $S$ | "S": $\operatorname{diag}(\sqrt2, 1)$, a stretch |
| $R(\theta)$ | "R of theta": the anticlockwise turn through $\theta$ |
| $\theta'$ | "theta prime": the angle between $Qx$ and $Qy$ |

## What to remember

- Orthonormal vectors: perpendicular to each other, each of length 1.
- Orthogonal matrix: square, columns orthonormal. One equation: $Q^\top Q = I$. Named "orthogonal" though its columns are orthonormal.
- For a square matrix, a left inverse is also the right inverse. So $QQ^\top = I$ and the rows are orthonormal too. This fails for a non-square matrix.
- For an orthogonal $Q$, $Q^{-1} = Q^\top$. The system $Qx = b$ is solved by $x = Q^\top b$.
- An orthogonal $Q$ keeps lengths, $\|Qx\| = \|x\|$. The angle between $Qx$ and $Qy$ equals the angle between $x$ and $y$, for non-zero $x$ and $y$.
- $\operatorname{diag}(2, 1)$ is not orthogonal: its first column has length 2. The inner product $x^\top A\, y$ gives every angle of the dot product only when $A = cI$ with $c > 0$.
- $R(\theta)$ turns the plane through $\theta$. Its columns are where $(1, 0)$ and $(0, 1)$ land. Flips are orthogonal too.

## Test yourself

1. Which are orthogonal, and how do you know?
   (a) $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
   (b) $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$
   (c) $\tfrac{1}{5}\begin{bmatrix} 3 & -4 \\ 4 & 3 \end{bmatrix}$
   (d) $\begin{bmatrix} 2 & 0 \\ 0 & \tfrac{1}{2} \end{bmatrix}$

2. Let $Q = \tfrac{1}{5}\begin{bmatrix} 3 & -4 \\ 4 & 3 \end{bmatrix}$. Solve $Qx = (1, 2)$ without row reduction. Check that $x$ has the same length as $(1, 2)$.

3. Find the wrong step: "The columns of $\operatorname{diag}(2, 1)$ are perpendicular, so it is an orthogonal matrix, and multiplying by it keeps angles."

4. Sketch the unit square and its image under $R(90^\circ)$. Label where each corner lands.

5. Write a $3 \times 3$ orthogonal matrix that is not the identity. Say why it is orthogonal.

6. $R(45^\circ)$ sends $(1, 0)$ to $(1, 1)/\sqrt{2}$. What are the [L2 and L1 lengths](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) before and after? Which length does an orthogonal matrix always keep?

> **Answers.**
>
> 1. (a) Yes. Columns $(0, 1)$ and $(1, 0)$: perpendicular, each of length 1. It swaps the axes, a flip in the line $y = x$. (b) No. Columns $(1, 0)$ and $(1, 1)$ have dot product 1. (c) Yes. Squared lengths: $\tfrac{9}{25} + \tfrac{16}{25} = 1$. Dot product: $-\tfrac{12}{25} + \tfrac{12}{25} = 0$. A rotation through about 53.13 degrees. (d) No. Columns are perpendicular, but their lengths are 2 and $\tfrac{1}{2}$.
>
> 2. $x = Q^\top b$, which is $\tfrac{1}{5}\begin{bmatrix} 3 & 4 \\ -4 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix}$. So $x = \tfrac{1}{5}(11, 2)$, which is $(2.2, 0.4)$. Squared lengths: $4.84 + 0.16 = 5$ and $1 + 4 = 5$. Both lengths are $\sqrt{5}$.
>
> 3. The wrong step is "so it is an orthogonal matrix". The columns must also have length 1, and the first column has length 2. It stretches the horizontal direction, so lengths and angles change in general.
>
> 4. $(0, 0)$ stays. $(1, 0)$ goes to $(0, 1)$. $(1, 1)$ goes to $(-1, 1)$. $(0, 1)$ goes to $(-1, 0)$. A quarter turn anticlockwise; the square now sits to the left of the vertical axis.
>
> 5. For example, $\begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$. Its columns are the three standard axes in another order: perpendicular, each of length 1.
>
> 6. Before: L2 $= 1$, L1 $= 1$. After: L2 $= \sqrt{\tfrac{1}{2} + \tfrac{1}{2}} = 1$, L1 $= \tfrac{2}{\sqrt{2}} = \sqrt{2}$, about 1.41. An orthogonal matrix always keeps the L2 length, the one that comes from the dot product. The L1 length can change.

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
  <rect class="leftright-box" x="62.6" y="48" width="29.8" height="20" rx="4"/>
  <text class="fig-text" x="30" y="62" xml:space="preserve">  = B(AC)</text>
  <text class="fig-note" x="140" y="62">I = AC</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-note" x="8" y="92">3</text>
  <rect class="leftright-box" x="53.4" y="78" width="29.8" height="20" rx="4"/>
  <text class="fig-text" x="30" y="92" xml:space="preserve">  = (BA)C</text>
  <text class="fig-note" x="140" y="92">brackets move</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="122">4</text>
  <rect class="leftright-box" x="53.4" y="108" width="10" height="20" rx="4"/>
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
<svg viewBox="0 0 300 146" role="img" aria-label="Two 2 by 2 grids. Q transpose Q: each entry is a dot product of columns c1, c2; diagonal entries 1, the others 0. Q Q transpose: each entry is a dot product of rows r1, r2; diagonal 1, others 0. Both are the identity.">
  <style>.products-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .products-head { fill: var(--accent); } .products-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">QᵀQ: columns</text>
  <rect class="products-box" x="8" y="26" width="62" height="46" rx="4"/>
  <text class="fig-text" x="39" y="42" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="39" y="65" text-anchor="middle">1</text>
  <rect class="fig-box" x="74" y="26" width="62" height="46" rx="4"/>
  <text class="fig-text" x="105" y="42" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="65" text-anchor="middle">0</text>
  <rect class="fig-box" x="8" y="76" width="62" height="46" rx="4"/>
  <text class="fig-text" x="39" y="92" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="39" y="115" text-anchor="middle">0</text>
  <rect class="products-box" x="74" y="76" width="62" height="46" rx="4"/>
  <text class="fig-text" x="105" y="92" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="115" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="138">= I</text>
  <text class="fig-text" x="160" y="16">QQᵀ: rows</text>
  <rect class="products-box" x="160" y="26" width="62" height="46" rx="4"/>
  <text class="fig-text" x="191" y="42" text-anchor="middle">r<tspan dy="3">1</tspan><tspan dy="-3">·r</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="191" y="65" text-anchor="middle">1</text>
  <rect class="fig-box" x="226" y="26" width="62" height="46" rx="4"/>
  <text class="fig-text" x="257" y="42" text-anchor="middle">r<tspan dy="3">1</tspan><tspan dy="-3">·r</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="257" y="65" text-anchor="middle">0</text>
  <rect class="fig-box" x="160" y="76" width="62" height="46" rx="4"/>
  <text class="fig-text" x="191" y="92" text-anchor="middle">r<tspan dy="3">2</tspan><tspan dy="-3">·r</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="191" y="115" text-anchor="middle">0</text>
  <rect class="products-box" x="226" y="76" width="62" height="46" rx="4"/>
  <text class="fig-text" x="257" y="92" text-anchor="middle">r<tspan dy="3">2</tspan><tspan dy="-3">·r</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="257" y="115" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="138">= I</text>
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
  <text class="fig-text" x="73" y="36" text-anchor="end">y</text>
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
  <rect class="keep-box" x="75.8" y="58" width="29.8" height="20" rx="4"/>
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
