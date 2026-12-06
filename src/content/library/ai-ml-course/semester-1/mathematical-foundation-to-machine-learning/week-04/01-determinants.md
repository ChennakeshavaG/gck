---
title: "[Draft] The determinant: minors, cofactors and expansion"
date: 2026-11-22
description: "What the determinant of a square matrix is, how it is computed from minors and cofactors along any row, and what the number measures: the signed area of the shape the columns span."
---

The determinant is one number computed from a square matrix. It says whether the matrix can be undone: a square matrix has an inverse exactly when its determinant is not 0 (proved in [post 02 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)). Machine learning meets it in the closed form solution of linear regression, which needs the inverse of $X^\top X$ ([The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)), and in eigenvalues, which are found by setting a determinant to 0 ([post 03 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/)). For a 2 by 2 matrix the number has a picture: the area of the parallelogram its two columns span, with a sign.

## Taking a matrix apart

A matrix decomposition writes a matrix as a product of simpler matrices, the way a whole number is written as a product of primes: $6 = 2 \times 3$, $12 = 2 \times 2 \times 3$. Another name for it is matrix factorization. Week 3 ended with one: $A = LU$, a lower triangular matrix $L$ (zeros above the diagonal) times an upper triangular matrix $U$ (zeros below it), for a square matrix $A$ whose elimination needs no row swaps ([Row operations as matrices, and A = LU](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/)).

```figure
factor
The number 12 splits into the primes 2, 2 and 3. The matrix A splits into L and U; the outlined part of each factor holds its non-zero entries, and the grey 0 is what makes it triangular.
```

A second decomposition, the Cholesky decomposition, uses one triangular matrix twice:

$$
A = L L^\top
$$

Here $L$ is lower triangular and $L^\top$, its transpose (rows written as columns), is upper triangular, so $L^\top$ takes the place of $U$. It exists when $A$ is symmetric ($A^\top = A$) and positive definite ($x^\top A x > 0$ for every non-zero vector $x$), two conditions defined in [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/). The decompositions built on eigenvalues come later, and they need the determinant first.

## One number for a square matrix

A determinant exists only for a square matrix, one with as many rows as columns. This matrix has 2 rows and 3 columns, so it has no determinant:

$$
\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}
$$

For an $n \times n$ matrix $A$ (said "n by n": $n$ rows and $n$ columns) the determinant is a single real number, written $|A|$ or $\det(A)$, said "det A". The single bars mean the determinant. Double bars, $\|x\|$ (and $\|A\|$ for a matrix), mean a norm. The norm of a vector is its length ([Norms: measuring the length of a vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/)), and it is never negative. A determinant is a different quantity. It can be negative, zero or positive, and it measures how the matrix changes areas, as the pictures below show.

## The 2 by 2 case: ad minus bc

Before reading on, recall the determinant of this 2 by 2 matrix from school or an engineering course.

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}
$$

> **Answers.**
>
> $\det(A) = ad - bc$.

```figure
cross
Multiply along the solid diagonal, from a to d, and subtract the product along the dashed one, from c to b. With numbers: 3 times 2 minus 1 times 1 is 5.
```

This rule is often called cross multiplication. It is the only formula to remember; every larger determinant is built from 2 by 2 ones by the expansion below.

### What the number measures

The columns of $A$ say where the matrix sends the two unit vectors: $(1, 0)$ goes to the first column $(a, c)$ and $(0, 1)$ to the second column $(b, d)$. So the unit square, of area 1, goes to the parallelogram the two columns span. Its area is $ad - bc$ without its sign, the size of the determinant. The sign says whether the order of the columns is kept: positive when the turn from column 1 to column 2 is anticlockwise, as it is from $(1, 0)$ to $(0, 1)$, and negative when it is clockwise. The determinant is 0 when the two columns lie on one line: the square is flattened to a segment, and no area is left.

```figure
area
Three matrices on one scale. Swapping the columns of the first gives the second: the same parallelogram with its two sides taken in the other order, so the sign flips from 5 to −5. In the third, column 2 is twice column 1, and the shape is flat.
```

A check on one case: when $b = c = 0$, the parallelogram is an $a$ by $d$ rectangle, and $ad - bc = ad$ is its area. The area picture also explains a result proved in [post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/): a matrix with determinant 0 squashes the plane onto a line or a point, and points that land on the same spot cannot be sent back to where they came from, so the matrix has no inverse.

In the demo, drag the tip of either column, or tap a point to move the nearer tip there. The strip under the plot runs over every direction column 2 can point, measured as a turn from column 1: the area is positive on the first half turn, negative on the second, and 0 at the three white ticks, where the columns point the same way or opposite ways. Find a setting where the determinant is 0 but neither column is zero.

```js canvas title="Drag the two columns" size=340x396 hide-code
// The two columns of a 2 by 2 matrix, drawn as arrows from the origin.
// Drag a tip, or tap a point to move the nearer tip there. The
// parallelogram the columns span is filled, and its signed area,
// ad - bc, is written above the plot. The strip under the plot runs
// over every direction column 2 can point, measured from column 1,
// and marks the two directions where the area is 0.
var c1 = { x: 3, y: 1 };   // column 1 = (a, c)
var c2 = { x: 1, y: 2 };   // column 2 = (b, d)

// Colours chosen for the dark canvas. Column 1 is blue and solid,
// column 2 orange and dashed, so they differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var ONE = '#7895d8', TWO = '#f2a65a';

// The plot: x from -4.5 to 4.5, y from -3.5 to 3.5, one unit = 34 px.
var S = 34, OX = 170, OY = 186, PL = 17, PR = 323, PT = 67, PB = 305;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }

// The strip: angle 0 at TL, 360 degrees at TR.
var TL = 40, TR = 300, SY = 344;

// A number as text, with a real minus sign; brackets round a negative.
function fmt(v) { return (v < 0 ? '−' : '') + String(Math.abs(v)); }
function br(v) { return v < 0 ? '(' + fmt(v) + ')' : fmt(v); }

function det() { return c1.x * c2.y - c2.x * c1.y; }   // ad - bc

// The turn from column 1 to column 2, from 0 up to (not including) 2 pi.
function turn() {
  var t = Math.atan2(c2.y, c2.x) - Math.atan2(c1.y, c1.x);
  while (t < 0) t += 2 * Math.PI;
  while (t >= 2 * Math.PI) t -= 2 * Math.PI;
  return t;
}

function arrow(p, colour, dash) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(p.x), Y(p.y)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 7, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  var D = det();

  // Above the plot: the two columns, then ad - bc worked out.
  ctx.font = '14px monospace';
  ctx.fillStyle = ONE;
  ctx.fillText('col 1 = (' + fmt(c1.x) + ', ' + fmt(c1.y) + ')', 16, 22);
  ctx.fillStyle = TWO;
  ctx.fillText('col 2 = (' + fmt(c2.x) + ', ' + fmt(c2.y) + ')', 184, 22);
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('det = ' + br(c1.x) + '·' + br(c2.y) + ' − ' + br(c2.x) + '·' + br(c1.y) + ' = ' + fmt(D), 16, 48);

  // The grid, one line per unit, and the axes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (var i = -4; i <= 4; i++) { ctx.moveTo(X(i), PT); ctx.lineTo(X(i), PB); }
  for (var j = -3; j <= 3; j++) { ctx.moveTo(PL, Y(j)); ctx.lineTo(PR, Y(j)); }
  ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();

  // The parallelogram, tinted grey: blue and orange mean the columns only.
  if (D !== 0) {
    ctx.fillStyle = 'rgba(138,143,163,0.3)';
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(c1.x), Y(c1.y));
    ctx.lineTo(X(c1.x + c2.x), Y(c1.y + c2.y)); ctx.lineTo(X(c2.x), Y(c2.y));
    ctx.closePath(); ctx.fill();
  }
  arrow(c2, TWO, [8, 5]);
  arrow(c1, ONE, []);

  // What the sign means, under the plot.
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  var words = D > 0 ? 'area ' + D + ', order kept' : D < 0 ? 'area ' + (-D) + ', order flipped' : 'one line: area 0';
  ctx.fillText(words, 16, 316);

  // The strip: positive for the first half turn (solid), negative for
  // the second (dashed), both grey so they are not read as the columns.
  ctx.lineWidth = 6;
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(TL, SY); ctx.lineTo((TL + TR) / 2, SY); ctx.stroke();
  ctx.setLineDash([6, 4]);
  ctx.beginPath(); ctx.moveTo((TL + TR) / 2, SY); ctx.lineTo(TR, SY); ctx.stroke();
  ctx.setLineDash([]);
  // White ticks where the area is 0: same direction (0 and 360), opposite (180).
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  [TL, (TL + TR) / 2, TR].forEach(function (x) { ctx.moveTo(x, SY - 9); ctx.lineTo(x, SY + 9); });
  ctx.stroke();
  // Where the columns are now.
  var mx = TL + turn() / (2 * Math.PI) * (TR - TL);
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.moveTo(mx, SY - 10); ctx.lineTo(mx - 6, SY - 20); ctx.lineTo(mx + 6, SY - 20); ctx.closePath(); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('0', TL, SY + 22);
  ctx.fillText('0', (TL + TR) / 2, SY + 22);
  ctx.fillText('0', TR, SY + 22);
  ctx.fillText('positive', (3 * TL + TR) / 4, SY + 22);
  ctx.fillText('negative', (TL + 3 * TR) / 4, SY + 22);
  ctx.fillText('turn from col 1 to col 2', (TL + TR) / 2, SY + 42);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function inPlot(p) { return p.x >= PL && p.x <= PR && p.y >= PT && p.y <= PB; }
// The nearer tip to a point, and how far it is.
function nearest(p) {
  var d1 = Math.hypot(p.x - X(c1.x), p.y - Y(c1.y));
  var d2 = Math.hypot(p.x - X(c2.x), p.y - Y(c2.y));
  return d1 <= d2 ? { tip: c1, d: d1 } : { tip: c2, d: d2 };
}
// Move a tip to the grid point under p; never to the origin.
function place(tip, p) {
  var x = Math.max(-4, Math.min(4, Math.round((p.x - OX) / S)));
  var y = Math.max(-3, Math.min(3, Math.round((OY - p.y) / S)));
  if (x === 0 && y === 0) return;
  tip.x = x; tip.y = y;
  draw();
}

var dragging = null, tapAt = null, tapTip = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (!inPlot(p)) return;
  var n = nearest(p);
  // A press on a tip (within 28 units, over 44 px on a phone) drags it.
  if (n.d < 28) { e.preventDefault(); dragging = n.tip; return; }
  // Elsewhere a click moves the nearer tip there. A touch waits for
  // its end, so a finger that moves scrolls the page as usual.
  if (e.touches) { tapAt = p; tapTip = n.tip; }
  else place(n.tip, p);
}
function move(e) {
  if (!e.touches && Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (dragging) { e.preventDefault(); place(dragging, p); }
  else if (tapAt && Math.hypot(p.x - tapAt.x, p.y - tapAt.y) > 10) tapAt = null;
}
function release() { dragging = null; }
function touchEnd() {
  if (!dragging && tapAt) place(tapTip, tapAt);
  dragging = null; tapAt = null;
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', touchEnd);

draw();
```

## Minors

A determinant belongs to the whole matrix. A minor and a cofactor belong to one element of it, and every element has its own. Take a square matrix $A = [a_{ij}]$ of size $n \times n$, where $a_{ij}$ is the element in row $i$ and column $j$:

$$
A = \begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{n1} & a_{n2} & \cdots & a_{nn}
\end{bmatrix}
$$

The **minor** of the element $a_{ij}$, written $M_{ij}$ ("M i j"), is the determinant of the smaller matrix left after deleting row $i$ and column $j$. For a 3 by 3 matrix each minor is a 2 by 2 determinant, found by cross multiplication.

$$
A = \begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}
$$

The element $a_{13}$ sits in row 1 and column 3, so $M_{13}$ deletes row 1 and column 3. Before looking at the figure, find $M_{32}$: say which row and which column go, and which four elements are left.

> **Answers.**
>
> Row 3 and column 2 go, and $a_{11}$, $a_{13}$, $a_{21}$, $a_{23}$ are left.

```figure
minors
Each minor deletes the row and the column of its own element; the four outlined elements are left. M22, on the right, is the common wrong answer for M32: it deletes column 2 but keeps row 3.
```

$$
\begin{aligned}
M_{13} &= \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix} \\
&= a_{21}a_{32} - a_{31}a_{22} \\[4pt]
M_{32} &= \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix} \\
&= a_{11}a_{23} - a_{21}a_{13}
\end{aligned}
$$

Straight bars round a block of numbers, as here, mean the determinant of that block. A common slip for $M_{32}$ is $a_{11}a_{33} - a_{31}a_{13}$, which is $M_{22}$: it keeps row 3, the row that should go.

## Cofactors

The **cofactor** of $a_{ij}$, written $C_{ij}$, is its minor with a sign:

$$
C_{ij} = (-1)^{i+j} M_{ij}
$$

$(-1)^{i+j}$ is $+1$ when the row number plus the column number is even, and $-1$ when it is odd. So a cofactor equals the minor or minus the minor, depending only on where the element sits. The signs make a checkerboard that starts with $+$ in the top left corner.

```figure
signs
The sign of each position, with the first row outlined. Along row 1 the signs are +, −, +, so C12 is minus M12 and the other two cofactors equal their minors.
```

Written out for row 1 of the 3 by 3 matrix:

$$
\begin{aligned}
C_{11} &= +\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} \\[4pt]
C_{12} &= -\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} \\[4pt]
C_{13} &= +\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}
\end{aligned}
$$

## The determinant by expansion along a row

The determinant of an $n \times n$ matrix $A$ is defined in two cases.

1. If $n = 1$, $A = [a_{11}]$ has one element, and $|A| = a_{11}$.
2. If $n > 1$, choose any row $i$. Multiply each element of that row by its own cofactor, and add the products:

$$
\begin{aligned}
|A| &= a_{i1}C_{i1} + a_{i2}C_{i2} \\
&\quad + \cdots + a_{in}C_{in}
\end{aligned}
$$

This is called **cofactor expansion** along row $i$ (also Laplace expansion). Each $C_{ij}$ is plus or minus a determinant one size smaller, so the definition calls itself: a 3 by 3 determinant is three 2 by 2 ones, a 4 by 4 is four 3 by 3 ones, and so on down to case 1. In code this is recursion with a base case, and case 1 is the base case.

The definition can be checked on the 2 by 2 matrix, where the answer is known: along row 1 and along row 2, side by side.

```figure
expand2
Each step deletes the row and column of one element (grey lines) and keeps what is outlined; the sign comes from row plus column. Both rows end at ad − bc, the cross multiplication rule.
```

One question on the row 2 side: why does $c$ get the cofactor $-b$ and not $+b$?

> **Answers.**
>
> $c$ is in row 2 and column 1. $2 + 1 = 3$ is odd, so $(-1)^3 = -1$ and the cofactor is minus the minor, $-b$.

Any row gives the same value, so the row with the most zeros is the cheapest to use: a zero element makes its whole term 0, and its cofactor need not be found. Expanding down any column gives the same value as well; the reason, $\det A = \det A^\top$, is in [post 02 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/).

Here is a 3 by 3 matrix with a 0 in its first row, expanded along that row. Steps 1 and 2 are done; finish steps 3 and 4.

```figure
expand3
Step 1 finds the cofactor of 2, and step 2 skips the 0. The last two steps are left to you: find C13 from its 2 by 2 block, then add the three terms.
```

> **Answers.**
>
> $C_{13} = +(1 \cdot 1 - 0 \cdot 3) = 1$, so $|A| = 2 \cdot 1 + 0 + 1 \cdot 1 = 3$. Expanding along row 2 instead gives the same: $C_{21} = -(0 - 1) = 1$, $C_{22} = +(2 - 0) = 2$, $C_{23} = -(2 - 0) = -2$, and $1 \cdot 1 + 3 \cdot 2 + 2 \cdot (-2) = 3$.

The definition is short as code. Each line is named after the step it does:

```js
// The determinant by cofactor expansion along the first row.
// Rows and columns count from 0 here, from 1 in the maths.
function det(A) {
  const n = A.length;
  if (n === 1) return A[0][0];            // case 1: one element
  let sum = 0;
  for (let j = 0; j < n; j++) {
    // the minor: delete the first row and column j
    const rest = A.slice(1).map(row => row.filter((_, k) => k !== j));
    // the sign (-1)^(i+j): row 1 and column j+1 in the maths
    const sign = j % 2 === 0 ? 1 : -1;
    sum += A[0][j] * sign * det(rest);    // element times cofactor, added
  }
  return sum;
}

det([[3, 1], [1, 2]]);                     // 5
det([[2, 0, 1], [1, 3, 2], [0, 1, 1]]);    // 3
```

The expansion is clear but slow. Written out in full, an $n \times n$ determinant has $n!$ products ($n! = 1 \cdot 2 \cdots n$): 6 for a 3 by 3 matrix, and 3,628,800 for a 10 by 10. Larger determinants are found by row reduction instead, which [post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/) explains.

## The 1 by 1 case

For a 1 by 1 matrix the determinant is the element itself. If $A = [-2]$, then

$$
|A| = |-2| = -2
$$

The bars here mean the determinant, not the absolute value. The absolute value of $-2$ is 2, but the determinant of $[-2]$ is $-2$. The picture for areas works on a line too: the matrix $[-2]$ multiplies every number by $-2$, so a segment of length 1 becomes one of length 2 pointing the other way, and the sign of the determinant records the flip.

```figure
one
The segment from 0 to 1 becomes the segment from 0 to −2: twice as long, and turned round. The determinant is the signed length, −2.
```

## Symbols

| Symbol | Means |
| --- | --- |
| $\lvert A \rvert$, $\det(A)$ | the determinant of a square matrix $A$, said "det A" |
| $\lVert x \rVert$ | the length of a vector $x$, said "norm of x" |
| $a_{ij}$ | the element in row $i$, column $j$, said "a i j" |
| $M_{ij}$ | the minor of $a_{ij}$, said "M i j" |
| $C_{ij}$ | the cofactor of $a_{ij}$, said "C i j" |
| $L^\top$ | $L$ with its rows written as columns, said "L transpose" |

## What to remember

- Only a square matrix has a determinant, and it is one number: $|A|$ or $\det(A)$. Double bars, $\|x\|$, are a norm, a length.
- For a 2 by 2 matrix, $\det A = ad - bc$. It is the area of the parallelogram the columns span, negative when the order of the columns is turned round, and 0 when the columns lie on one line.
- A minor $M_{ij}$ is the determinant left after deleting row $i$ and column $j$. A cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$, with signs in a checkerboard that starts with $+$.
- The determinant is the sum of each element of one row times its cofactor. Any row gives the same value, and so does any column.
- For a 1 by 1 matrix, $|[a]| = a$: $|[-2]| = -2$, not 2.

## Test yourself

1. Which of these have a determinant: a 2 by 3 matrix, a 3 by 3 matrix, a 1 by 1 matrix, a 3 by 1 column?
2. Find the determinant of the 2 by 2 matrix with rows $(4, -1)$ and $(2, 3)$, and sketch the parallelogram its columns span. Is the turn from column 1 to column 2 anticlockwise?
3. Find the error: "For a 3 by 3 matrix, $M_{23} = a_{11}a_{32} - a_{31}a_{12}$, so $C_{23} = a_{11}a_{32} - a_{31}a_{12}$."
4. Find the determinant of the 3 by 3 matrix with rows $(1, 2, 0)$, $(3, 1, 4)$ and $(0, 2, 1)$ by expanding along row 1, then check it along row 3.
5. Build a 2 by 2 matrix with no zero entries whose determinant is 0. What do its columns have in common?
6. Using $LU$ from week 3: $A$ with rows $(2, 1)$, $(4, 5)$ is $L$ with rows $(1, 0)$, $(2, 1)$ times $U$ with rows $(2, 1)$, $(0, 3)$. Find the determinant of all three. What do you notice?

> **Answers.**
>
> 1. The 3 by 3 and the 1 by 1. The 2 by 3 and the 3 by 1 are not square.
> 2. $4 \cdot 3 - (-1) \cdot 2 = 12 + 2 = 14$. The columns are $(4, 2)$ and $(-1, 3)$; the turn from the first to the second is anticlockwise, which is why the sign is positive. The parallelogram has area 14.
> 3. The minor is right: deleting row 2 and column 3 leaves $a_{11}, a_{12}, a_{31}, a_{32}$. The sign is wrong: $2 + 3 = 5$ is odd, so $C_{23} = -M_{23} = a_{31}a_{12} - a_{11}a_{32}$.
> 4. Along row 1: $1 \cdot (1 \cdot 1 - 4 \cdot 2)$ $- 2 \cdot (3 \cdot 1 - 4 \cdot 0) + 0$, which is $-7 - 6 = -13$. Along row 3: $C_{32} = -(1 \cdot 4 - 0 \cdot 3) = -4$ and $C_{33} = +(1 \cdot 1 - 2 \cdot 3) = -5$, so $0 + 2 \cdot (-4) + 1 \cdot (-5) = -13$.
> 5. One example is the matrix with rows $(1, 2)$ and $(3, 6)$: $6 - 6 = 0$. Column 2 is twice column 1, so both lie on one line and the parallelogram is flat. Any matrix whose columns are multiples of each other works.
> 6. $\det A = 10 - 4 = 6$, $\det L = 1 - 0 = 1$ and $\det U = 6 - 0 = 6$. The determinant of $A$ is the product $1 \cdot 6$, and each triangular determinant is the product of its diagonal. Both facts are proved in [post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/).

## Figures

```html figure=factor
<svg viewBox="0 0 300 124" role="img" aria-label="Top: the number 12 written as the product of primes 2 times 2 times 3. Below: the matrix with rows 2, 1 and 4, 5 written as L times U, where L has rows 1, 0 and 2, 1 and U has rows 2, 1 and 0, 3. L is zero above its diagonal and U is zero below it.">
<style>.factor-tri { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="24">number</text>
<text class="fig-text" x="76" y="24">12 = 2 × 2 × 3</text>
<text class="fig-note" x="292" y="24" text-anchor="end">primes</text>
<path class="fig-line" d="M8 38 H292"/>
<text class="fig-note" x="8" y="70">matrix</text>
<path class="fig-line" d="M80 50 H76 V86 H80 M116 50 H120 V86 H116"/>
<text class="fig-text" x="89" y="64" text-anchor="middle">2</text>
<text class="fig-text" x="107" y="64" text-anchor="middle">1</text>
<text class="fig-text" x="89" y="80" text-anchor="middle">4</text>
<text class="fig-text" x="107" y="80" text-anchor="middle">5</text>
<text class="fig-text" x="132" y="70" text-anchor="middle">=</text>
<path class="factor-tri" d="M148 52 H166 V68 H184 V84 H148 z"/>
<path class="fig-line" d="M148 50 H144 V86 H148 M184 50 H188 V86 H184"/>
<text class="fig-text" x="157" y="64" text-anchor="middle">1</text>
<text class="fig-note" x="175" y="64" text-anchor="middle">0</text>
<text class="fig-text" x="157" y="80" text-anchor="middle">2</text>
<text class="fig-text" x="175" y="80" text-anchor="middle">1</text>
<path class="factor-tri" d="M202 52 H238 V84 H220 V68 H202 z"/>
<path class="fig-line" d="M202 50 H198 V86 H202 M238 50 H242 V86 H238"/>
<text class="fig-text" x="211" y="64" text-anchor="middle">2</text>
<text class="fig-text" x="229" y="64" text-anchor="middle">1</text>
<text class="fig-note" x="211" y="80" text-anchor="middle">0</text>
<text class="fig-text" x="229" y="80" text-anchor="middle">3</text>
<text class="fig-text" x="98" y="98" text-anchor="middle">A</text>
<text class="fig-text" x="166" y="98" text-anchor="middle">L</text>
<text class="fig-text" x="220" y="98" text-anchor="middle">U</text>
<text class="fig-note" x="166" y="114" text-anchor="middle">lower</text>
<text class="fig-note" x="220" y="114" text-anchor="middle">upper</text>
</svg>
```

```html figure=cross
<svg viewBox="0 0 300 118" role="img" aria-label="Left: the matrix with rows a, b and c, d. A solid line joins a to d, marked plus, and a dashed line joins c to b, marked minus, giving ad minus bc. Right: the matrix with rows 3, 1 and 1, 2 gives 3 times 2 minus 1 times 1, which is 5.">
<style>.cross-plus { fill: none; stroke: var(--accent); stroke-width: 1.5; } .cross-minus { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .cross-box { fill: var(--surface); stroke: var(--accent); }</style>
<path class="fig-line" d="M20 26 H16 V82 H20 M80 26 H84 V82 H80"/>
<text class="fig-text" x="35" y="50" text-anchor="middle">a</text>
<text class="fig-text" x="65" y="50" text-anchor="middle">b</text>
<text class="fig-text" x="35" y="76" text-anchor="middle">c</text>
<text class="fig-text" x="65" y="76" text-anchor="middle">d</text>
<path class="cross-plus" d="M41.0 42.2 L59.0 57.8"/>
<path class="cross-minus" d="M41.0 57.8 L59.0 42.2"/>
<text class="fig-note" x="50" y="16" text-anchor="middle">letters</text>
<text class="fig-note" x="90" y="71">+</text>
<text class="fig-note" x="90" y="39">−</text>
<rect class="cross-box" x="16" y="92" width="62" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="24" y="107">ad − bc</text>
<path class="fig-line" d="M170 26 H166 V82 H170 M230 26 H234 V82 H230"/>
<text class="fig-text" x="185" y="50" text-anchor="middle">3</text>
<text class="fig-text" x="215" y="50" text-anchor="middle">1</text>
<text class="fig-text" x="185" y="76" text-anchor="middle">1</text>
<text class="fig-text" x="215" y="76" text-anchor="middle">2</text>
<path class="cross-plus" d="M191.0 42.2 L209.0 57.8"/>
<path class="cross-minus" d="M191.0 57.8 L209.0 42.2"/>
<text class="fig-note" x="200" y="16" text-anchor="middle">numbers</text>
<text class="fig-note" x="240" y="71">+</text>
<text class="fig-note" x="240" y="39">−</text>
<rect class="cross-box" x="166" y="92" width="75" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="174" y="107">3·2 − 1·1</text>
<text class="fig-note" x="249" y="107">= 5</text>
</svg>
```

```html figure=area
<svg viewBox="0 0 300 160" role="img" aria-label="Three panels on one scale. Left: columns (3, 1) and (1, 2) span a parallelogram of area 5; turning from column 1 to column 2 goes anticlockwise, so the determinant is 5. Middle: the same columns in the other order, so the turn is clockwise and the determinant is minus 5. Right: columns (2, 1) and (4, 2) lie on one line, the shape is flat and the determinant is 0. A dashed unit square at the corner of each panel has area 1.">
<style>.area-face { fill: var(--accent); fill-opacity: 0.15; stroke: var(--accent); } .area-c1 { fill: none; stroke: var(--accent); stroke-width: 2; } .area-c2 { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .area-unit { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; } .area-tip { fill: var(--accent); } .area-tip2 { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
<text class="fig-text" x="52" y="18" text-anchor="middle">det = 5</text>
<path class="fig-line" d="M12 82 H96 M12 82 V32"/>
<path class="area-face" d="M12 82 L54 68 L68 40 L26 54 z"/>
<path class="area-unit" d="M12 82 H26 V68 H12 z"/>
<path class="area-c2" d="M12 82 L26 54"/>
<path class="area-c1" d="M12 82 L54 68"/>
<circle class="area-tip2" cx="26" cy="54" r="3"/>
<circle class="area-tip" cx="54" cy="68" r="3"/>
<path class="fig-line" d="M34 96 H30 V132 H34 M70 96 H74 V132 H70"/>
<text class="fig-text" x="43" y="110" text-anchor="middle">3</text>
<text class="fig-text" x="61" y="110" text-anchor="middle">1</text>
<text class="fig-text" x="43" y="126" text-anchor="middle">1</text>
<text class="fig-text" x="61" y="126" text-anchor="middle">2</text>
<text class="fig-note" x="52" y="152" text-anchor="middle">anticlockwise</text>
<text class="fig-text" x="150" y="18" text-anchor="middle">det = −5</text>
<path class="fig-line" d="M110 82 H194 M110 82 V32"/>
<path class="area-face" d="M110 82 L124 54 L166 40 L152 68 z"/>
<path class="area-unit" d="M110 82 H124 V68 H110 z"/>
<path class="area-c2" d="M110 82 L152 68"/>
<path class="area-c1" d="M110 82 L124 54"/>
<circle class="area-tip2" cx="152" cy="68" r="3"/>
<circle class="area-tip" cx="124" cy="54" r="3"/>
<path class="fig-line" d="M132 96 H128 V132 H132 M168 96 H172 V132 H168"/>
<text class="fig-text" x="141" y="110" text-anchor="middle">1</text>
<text class="fig-text" x="159" y="110" text-anchor="middle">3</text>
<text class="fig-text" x="141" y="126" text-anchor="middle">2</text>
<text class="fig-text" x="159" y="126" text-anchor="middle">1</text>
<text class="fig-note" x="150" y="152" text-anchor="middle">clockwise</text>
<text class="fig-text" x="248" y="18" text-anchor="middle">det = 0</text>
<path class="fig-line" d="M208 82 H292 M208 82 V32"/>
<path class="area-unit" d="M208 82 H222 V68 H208 z"/>
<path class="area-c2" d="M208 82 L264 54"/>
<path class="area-c1" d="M208 82 L236 68"/>
<circle class="area-tip2" cx="264" cy="54" r="3"/>
<circle class="area-tip" cx="236" cy="68" r="3"/>
<path class="fig-line" d="M230 96 H226 V132 H230 M266 96 H270 V132 H266"/>
<text class="fig-text" x="239" y="110" text-anchor="middle">2</text>
<text class="fig-text" x="257" y="110" text-anchor="middle">4</text>
<text class="fig-text" x="239" y="126" text-anchor="middle">1</text>
<text class="fig-text" x="257" y="126" text-anchor="middle">2</text>
<text class="fig-note" x="248" y="152" text-anchor="middle">flat</text>
<text class="fig-note" x="58" y="80">col 1</text>
<text class="fig-note" x="15" y="42">col 2</text>
</svg>
```

```html figure=minors
<svg viewBox="0 0 300 150" role="img" aria-label="Three copies of a 3 by 3 matrix of entries a11 to a33. For M13, row 1 and column 3 are struck out, leaving a21, a22, a31, a32, so M13 is a21 a32 minus a31 a22. For M32, row 3 and column 2 are struck out, leaving a11, a13, a21, a23, so M32 is a11 a23 minus a21 a13. For M22, row 2 and column 2 are struck out, leaving a11, a13, a31, a33, so M22 is a11 a33 minus a31 a13.">
<style>.minors-keep { fill: var(--surface); stroke: var(--accent); } .minors-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
<text class="fig-text" x="50" y="18" text-anchor="middle">M<tspan dy="3">13</tspan></text>
<text class="fig-note" x="18" y="44" text-anchor="middle">a<tspan dy="3">11</tspan></text>
<text class="fig-note" x="50" y="44" text-anchor="middle">a<tspan dy="3">12</tspan></text>
<text class="fig-note" x="82" y="44" text-anchor="middle">a<tspan dy="3">13</tspan></text>
<rect class="minors-keep" x="3" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="18" y="64" text-anchor="middle">a<tspan dy="3">21</tspan></text>
<rect class="minors-keep" x="35" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="50" y="64" text-anchor="middle">a<tspan dy="3">22</tspan></text>
<text class="fig-note" x="82" y="64" text-anchor="middle">a<tspan dy="3">23</tspan></text>
<rect class="minors-keep" x="3" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="18" y="84" text-anchor="middle">a<tspan dy="3">31</tspan></text>
<rect class="minors-keep" x="35" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="50" y="84" text-anchor="middle">a<tspan dy="3">32</tspan></text>
<text class="fig-note" x="82" y="84" text-anchor="middle">a<tspan dy="3">33</tspan></text>
<path class="minors-cut" d="M5 40 H95"/>
<path class="minors-cut" d="M85 28 V92"/>
<text class="fig-note" x="50" y="110" text-anchor="middle">row 1, col 3</text>
<text class="fig-text" x="50" y="128" text-anchor="middle">a<tspan dy="3">21</tspan><tspan dy="-3">a</tspan><tspan dy="3">32</tspan></text>
<text class="fig-text" x="50" y="144" text-anchor="middle">− a<tspan dy="3">31</tspan><tspan dy="-3">a</tspan><tspan dy="3">22</tspan></text>
<text class="fig-text" x="150" y="18" text-anchor="middle">M<tspan dy="3">32</tspan></text>
<rect class="minors-keep" x="103" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="118" y="44" text-anchor="middle">a<tspan dy="3">11</tspan></text>
<text class="fig-note" x="150" y="44" text-anchor="middle">a<tspan dy="3">12</tspan></text>
<rect class="minors-keep" x="167" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="182" y="44" text-anchor="middle">a<tspan dy="3">13</tspan></text>
<rect class="minors-keep" x="103" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="118" y="64" text-anchor="middle">a<tspan dy="3">21</tspan></text>
<text class="fig-note" x="150" y="64" text-anchor="middle">a<tspan dy="3">22</tspan></text>
<rect class="minors-keep" x="167" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="182" y="64" text-anchor="middle">a<tspan dy="3">23</tspan></text>
<text class="fig-note" x="118" y="84" text-anchor="middle">a<tspan dy="3">31</tspan></text>
<text class="fig-note" x="150" y="84" text-anchor="middle">a<tspan dy="3">32</tspan></text>
<text class="fig-note" x="182" y="84" text-anchor="middle">a<tspan dy="3">33</tspan></text>
<path class="minors-cut" d="M105 80 H195"/>
<path class="minors-cut" d="M153 28 V92"/>
<text class="fig-note" x="150" y="110" text-anchor="middle">row 3, col 2</text>
<text class="fig-text" x="150" y="128" text-anchor="middle">a<tspan dy="3">11</tspan><tspan dy="-3">a</tspan><tspan dy="3">23</tspan></text>
<text class="fig-text" x="150" y="144" text-anchor="middle">− a<tspan dy="3">21</tspan><tspan dy="-3">a</tspan><tspan dy="3">13</tspan></text>
<text class="fig-text" x="250" y="18" text-anchor="middle">M<tspan dy="3">22</tspan></text>
<rect class="minors-keep" x="203" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="218" y="44" text-anchor="middle">a<tspan dy="3">11</tspan></text>
<text class="fig-note" x="250" y="44" text-anchor="middle">a<tspan dy="3">12</tspan></text>
<rect class="minors-keep" x="267" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="282" y="44" text-anchor="middle">a<tspan dy="3">13</tspan></text>
<text class="fig-note" x="218" y="64" text-anchor="middle">a<tspan dy="3">21</tspan></text>
<text class="fig-note" x="250" y="64" text-anchor="middle">a<tspan dy="3">22</tspan></text>
<text class="fig-note" x="282" y="64" text-anchor="middle">a<tspan dy="3">23</tspan></text>
<rect class="minors-keep" x="203" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="218" y="84" text-anchor="middle">a<tspan dy="3">31</tspan></text>
<text class="fig-note" x="250" y="84" text-anchor="middle">a<tspan dy="3">32</tspan></text>
<rect class="minors-keep" x="267" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="282" y="84" text-anchor="middle">a<tspan dy="3">33</tspan></text>
<path class="minors-cut" d="M205 60 H295"/>
<path class="minors-cut" d="M253 28 V92"/>
<text class="fig-note" x="250" y="110" text-anchor="middle">row 2, col 2</text>
<text class="fig-note" x="250" y="128" text-anchor="middle">a<tspan dy="3">11</tspan><tspan dy="-3">a</tspan><tspan dy="3">33</tspan></text>
<text class="fig-note" x="250" y="144" text-anchor="middle">− a<tspan dy="3">31</tspan><tspan dy="-3">a</tspan><tspan dy="3">13</tspan></text>
</svg>
```

```html figure=signs
<svg viewBox="0 0 300 106" role="img" aria-label="Left: the sign pattern of a 3 by 3 matrix, plus, minus, plus in the first row, minus, plus, minus in the second, plus, minus, plus in the third, with the first row outlined. Right: C11 equals plus M11 since 1 plus 1 is even, C12 equals minus M12 since 1 plus 2 is odd, and C13 equals plus M13 since 1 plus 3 is even.">
<style>.signs-row { fill: var(--surface); stroke: var(--accent); }</style>
<rect class="signs-row" x="12" y="14" width="78" height="22" rx="3"/>
<text class="fig-text" x="25" y="29" text-anchor="middle">+</text>
<text class="fig-text" x="51" y="29" text-anchor="middle">−</text>
<text class="fig-text" x="77" y="29" text-anchor="middle">+</text>
<text class="fig-note" x="25" y="51" text-anchor="middle">−</text>
<text class="fig-note" x="51" y="51" text-anchor="middle">+</text>
<text class="fig-note" x="77" y="51" text-anchor="middle">−</text>
<text class="fig-note" x="25" y="73" text-anchor="middle">+</text>
<text class="fig-note" x="51" y="73" text-anchor="middle">−</text>
<text class="fig-note" x="77" y="73" text-anchor="middle">+</text>
<text class="fig-note" x="51" y="98" text-anchor="middle">(−1)<tspan dy="-4">i+j</tspan></text>
<text class="fig-text" x="116" y="30">C<tspan dy="3">11</tspan><tspan dy="-3"> = +M</tspan><tspan dy="3">11</tspan></text>
<text class="fig-note" x="196" y="30">1 + 1 = 2, even</text>
<text class="fig-text" x="116" y="52">C<tspan dy="3">12</tspan><tspan dy="-3"> = −M</tspan><tspan dy="3">12</tspan></text>
<text class="fig-note" x="196" y="52">1 + 2 = 3, odd</text>
<text class="fig-text" x="116" y="74">C<tspan dy="3">13</tspan><tspan dy="-3"> = +M</tspan><tspan dy="3">13</tspan></text>
<text class="fig-note" x="196" y="74">1 + 3 = 4, even</text>
</svg>
```

```html figure=expand2
<svg viewBox="0 0 300 242" role="img" aria-label="The determinant of the matrix with rows a, b and c, d, expanded along row 1 on the left and along row 2 on the right. Row 1: striking row 1 and column 1 leaves d, and 1 plus 1 is even, so C11 is d; striking row 1 and column 2 leaves c, and 1 plus 2 is odd, so C12 is minus c; then a times d plus b times minus c gives ad minus bc. Row 2: striking row 2 and column 1 leaves b, and 2 plus 1 is odd, so C21 is minus b; striking row 2 and column 2 leaves a, and 2 plus 2 is even, so C22 is a; then c times minus b plus d times a gives ad minus bc. Both rows give the same answer.">
<style>.expand2-keep { fill: var(--surface); stroke: var(--accent); } .expand2-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; } .expand2-box { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-text" x="8" y="16">along row 1</text>
<text class="fig-text" x="158" y="16">along row 2</text>
<path class="fig-line" d="M8 28 H292"/>
<text class="fig-note" x="8" y="44">1  first element, sign: row+col</text>
<path class="fig-line" d="M150 52 V92"/>
<text class="fig-note" x="18" y="68" text-anchor="middle">a</text>
<text class="fig-note" x="34" y="68" text-anchor="middle">b</text>
<text class="fig-note" x="18" y="84" text-anchor="middle">c</text>
<rect class="expand2-keep" x="27" y="73" width="14" height="14" rx="3"/>
<text class="fig-text" x="34" y="84" text-anchor="middle">d</text>
<path class="expand2-cut" d="M8 64 H44 M18 54 V90"/>
<text class="fig-text" x="56" y="78">C<tspan dy="3">11</tspan><tspan dy="-3"> = +d</tspan></text>
<text class="fig-note" x="166" y="68" text-anchor="middle">a</text>
<rect class="expand2-keep" x="175" y="57" width="14" height="14" rx="3"/>
<text class="fig-text" x="182" y="68" text-anchor="middle">b</text>
<text class="fig-note" x="166" y="84" text-anchor="middle">c</text>
<text class="fig-note" x="182" y="84" text-anchor="middle">d</text>
<path class="expand2-cut" d="M156 80 H192 M166 54 V90"/>
<text class="fig-text" x="204" y="78">C<tspan dy="3">21</tspan><tspan dy="-3"> = −b</tspan></text>
<path class="fig-line" d="M8 100 H292"/>
<text class="fig-note" x="8" y="116">2  second element: even +, odd −</text>
<path class="fig-line" d="M150 124 V164"/>
<text class="fig-note" x="18" y="140" text-anchor="middle">a</text>
<text class="fig-note" x="34" y="140" text-anchor="middle">b</text>
<rect class="expand2-keep" x="11" y="145" width="14" height="14" rx="3"/>
<text class="fig-text" x="18" y="156" text-anchor="middle">c</text>
<text class="fig-note" x="34" y="156" text-anchor="middle">d</text>
<path class="expand2-cut" d="M8 136 H44 M34 126 V162"/>
<text class="fig-text" x="56" y="150">C<tspan dy="3">12</tspan><tspan dy="-3"> = −c</tspan></text>
<rect class="expand2-keep" x="159" y="129" width="14" height="14" rx="3"/>
<text class="fig-text" x="166" y="140" text-anchor="middle">a</text>
<text class="fig-note" x="182" y="140" text-anchor="middle">b</text>
<text class="fig-note" x="166" y="156" text-anchor="middle">c</text>
<text class="fig-note" x="182" y="156" text-anchor="middle">d</text>
<path class="expand2-cut" d="M156 152 H192 M182 126 V162"/>
<text class="fig-text" x="204" y="150">C<tspan dy="3">22</tspan><tspan dy="-3"> = +a</tspan></text>
<path class="fig-line" d="M8 172 H292"/>
<text class="fig-note" x="8" y="188">3  element times cofactor, added</text>
<path class="fig-line" d="M150 196 V238"/>
<text class="fig-text" x="10" y="208">a·d + b·(−c)</text>
<text class="fig-text" x="158" y="208">c·(−b) + d·a</text>
<rect class="expand2-box" x="10" y="216" width="64" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="18" y="231">ad − bc</text>
<rect class="expand2-box" x="158" y="216" width="64" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="166" y="231">ad − bc</text>
</svg>
```

```html figure=expand3
<svg viewBox="0 0 300 308" role="img" aria-label="Expanding the matrix with rows 2, 0, 1 and 1, 3, 2 and 0, 1, 1 along row 1. Step 1: the first element 2 has cofactor plus the determinant of rows 3, 2 and 1, 1, which is 3 minus 2, so 1. Step 2: the second element is 0, so its term is 0 and its cofactor is not needed. Step 3, left to the reader: the cofactor of the third element 1 is plus the determinant of rows 1, 3 and 0, 1. Step 4, left to the reader: add 2 times 1, 0 and 1 times that cofactor.">
<style>.expand3-row { fill: var(--surface); stroke: var(--accent); } .expand3-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<text class="fig-note" x="8" y="34">expand along</text>
<text class="fig-note" x="8" y="48">row 1</text>
<rect class="expand3-row" x="100" y="14" width="66" height="18" rx="3"/>
<path class="fig-line" d="M100 12 H96 V70 H100 M166 12 H170 V70 H166"/>
<text class="fig-text" x="111" y="28" text-anchor="middle">2</text>
<text class="fig-text" x="133" y="28" text-anchor="middle">0</text>
<text class="fig-text" x="155" y="28" text-anchor="middle">1</text>
<text class="fig-text" x="111" y="46" text-anchor="middle">1</text>
<text class="fig-text" x="133" y="46" text-anchor="middle">3</text>
<text class="fig-text" x="155" y="46" text-anchor="middle">2</text>
<text class="fig-text" x="111" y="64" text-anchor="middle">0</text>
<text class="fig-text" x="133" y="64" text-anchor="middle">1</text>
<text class="fig-text" x="155" y="64" text-anchor="middle">1</text>
<text class="fig-text" x="190" y="48">A</text>
<path class="fig-line" d="M8 76 H292"/>
<text class="fig-note" x="8" y="92">1  for 2: delete row 1, col 1</text>
<text class="fig-text" x="24" y="120">C<tspan dy="3">11</tspan><tspan dy="-3"> = +</tspan></text>
<path class="fig-line" d="M82 102 V138 M126 102 V138"/>
<text class="fig-text" x="95" y="116" text-anchor="middle">3</text>
<text class="fig-text" x="113" y="116" text-anchor="middle">2</text>
<text class="fig-text" x="95" y="132" text-anchor="middle">1</text>
<text class="fig-text" x="113" y="132" text-anchor="middle">1</text>
<text class="fig-text" x="132" y="120">= 3 − 2 = 1</text>
<path class="fig-line" d="M8 138 H292"/>
<text class="fig-note" x="8" y="154">2  for 0: its term is 0</text>
<text class="fig-text" x="24" y="176">0 · C<tspan dy="3">12</tspan><tspan dy="-3"> = 0</tspan></text>
<path class="fig-line" d="M8 188 H292"/>
<text class="fig-note" x="8" y="204">3  for 1: delete row 1, col 3</text>
<text class="fig-text" x="24" y="232">C<tspan dy="3">13</tspan><tspan dy="-3"> = +</tspan></text>
<path class="fig-line" d="M82 214 V250 M126 214 V250"/>
<text class="fig-text" x="95" y="228" text-anchor="middle">1</text>
<text class="fig-text" x="113" y="228" text-anchor="middle">3</text>
<text class="fig-text" x="95" y="244" text-anchor="middle">0</text>
<text class="fig-text" x="113" y="244" text-anchor="middle">1</text>
<rect class="expand3-ask" x="132" y="217" width="44" height="22" rx="4" pointer-events="none"/>
<text class="fig-note" x="140" y="232">= ?</text>
<path class="fig-line" d="M8 250 H292"/>
<text class="fig-note" x="8" y="266">4  add the terms: your turn</text>
<text class="fig-text" x="24" y="288">|A| = 2·1 + 0 + 1·C<tspan dy="3">13</tspan></text>
<rect class="expand3-ask" x="166" y="273" width="44" height="22" rx="4" pointer-events="none"/>
<text class="fig-note" x="174" y="288">= ?</text>
</svg>
```

```html figure=one
<svg viewBox="0 0 300 120" role="img" aria-label="A number line from minus 3 to 3. Above it, the segment from 0 to 1 has length 1. Below it, the 1 by 1 matrix with entry minus 2 sends that segment to the segment from 0 to minus 2: twice as long and pointing the other way, so the determinant is minus 2.">
<style>.one-in { fill: none; stroke: var(--fg); stroke-width: 3; } .one-out { fill: none; stroke: var(--accent); stroke-width: 3; stroke-dasharray: 6 3; }</style>
<path class="fig-line" d="M20 56 H280"/>
<path class="fig-line" d="M30 52 V60"/>
<text class="fig-note" x="30" y="74" text-anchor="middle">−3</text>
<path class="fig-line" d="M70 52 V60"/>
<text class="fig-note" x="70" y="74" text-anchor="middle">−2</text>
<path class="fig-line" d="M110 52 V60"/>
<text class="fig-note" x="110" y="74" text-anchor="middle">−1</text>
<path class="fig-line" d="M150 52 V60"/>
<text class="fig-note" x="150" y="74" text-anchor="middle">0</text>
<path class="fig-line" d="M190 52 V60"/>
<text class="fig-note" x="190" y="74" text-anchor="middle">1</text>
<path class="fig-line" d="M230 52 V60"/>
<text class="fig-note" x="230" y="74" text-anchor="middle">2</text>
<path class="fig-line" d="M270 52 V60"/>
<text class="fig-note" x="270" y="74" text-anchor="middle">3</text>
<path class="one-in" d="M150 42 H190"/>
<text class="fig-note" x="198" y="46">length 1</text>
<path class="one-out" d="M150 86 H70"/>
<text class="fig-text" x="158" y="90">times −2</text>
<text class="fig-note" x="8" y="112">length 2, pointing the other way</text>
<text class="fig-text" x="8" y="18">|[−2]| = −2</text>
</svg>
```
