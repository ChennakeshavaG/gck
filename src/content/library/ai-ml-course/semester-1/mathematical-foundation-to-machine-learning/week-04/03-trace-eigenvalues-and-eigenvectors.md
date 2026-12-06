---
title: "[Draft] Trace, eigenvalues and eigenvectors"
date: 2026-11-22
description: "The trace of a square matrix and its four rules, then the directions a matrix only stretches or shrinks: what eigenvalues and eigenvectors are, why they come from a determinant, and a 2 by 2 example worked in full."
---

An eigenvector of a square matrix is a direction that the matrix only stretches or shrinks: multiplying the vector by the matrix gives a multiple of the same vector, and that multiple is its eigenvalue. Principal component analysis (PCA) in machine learning keeps the directions in which the data spread out most ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)), and those directions are eigenvectors of a matrix built from the data. First comes the trace, a number that reappears in the eigenvalue equation; eigenvalues are then found with the determinant ([The determinant: minors, cofactors and expansion](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/)).

## The trace

The **trace** of a square matrix is the sum of the entries on its main diagonal, the entries whose row number equals their column number. It is written $\operatorname{tr}(A)$, said "trace of A". Like the determinant, it exists only for square matrices.

```figure
trace
The boxed entries of the square matrix are its diagonal, and their sum is the trace. The 2 by 3 matrix is not square, so it has no trace.
```

For an $n \times n$ matrix $A$ with entries $a_{ij}$,

$$
\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \dots + a_{nn}
$$

where $a_{ii}$ is the entry in row $i$ and column $i$, and $\sum$ adds the terms for $i = 1$ up to $n$.

Four rules follow. Matrices of the same size add entry by entry, so their diagonals add; a number $\alpha$ multiplies every entry, the diagonal included ($\alpha = 0$ too); and the identity $I_n$ has $n$ ones on its diagonal.

$$
\begin{aligned}
\operatorname{tr}(A + B) &= \operatorname{tr}(A) + \operatorname{tr}(B) \\
\operatorname{tr}(\alpha A) &= \alpha \operatorname{tr}(A) \\
\operatorname{tr}(I_n) &= n \\
\operatorname{tr}(AB) &= \operatorname{tr}(BA)
\end{aligned}
$$

In the fourth rule $A$ and $B$ need not be square: if $A$ is $n \times k$ and $B$ is $k \times n$, then $AB$ is $n \times n$ and $BA$ is $k \times k$, and their traces are still equal. Predict the size of each product before looking.

```figure
trab
A 2 by 3 matrix times a 3 by 2 matrix, in both orders. AB is 2 by 2 and BA is 3 by 3, and both diagonals add up to 9.
```

If the sizes do not match in this way, one product does not exist and the rule says nothing.

## One matrix, two vectors

Multiplying a vector by a matrix usually turns it to a new direction. Take

$$
A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}, \qquad
u = \begin{bmatrix} -1 \\ 1 \end{bmatrix}, \qquad
v = \begin{bmatrix} 2 \\ 1 \end{bmatrix}
$$

and work out $Au$ and $Av$ before reading on: each entry is a row of $A$ times the column vector.

$$
\begin{aligned}
Au &= \begin{bmatrix} 3(-1) + (-2)(1) \\ 1(-1) + 0(1) \end{bmatrix} = \begin{bmatrix} -5 \\ -1 \end{bmatrix} \\[6pt]
Av &= \begin{bmatrix} 3(2) + (-2)(1) \\ 1(2) + 0(1) \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix} = 2v
\end{aligned}
$$

```figure
uv
The same matrix on two vectors, on the same axes. u, in the second quadrant, is sent to (−5, −1) in the third: a new direction. v is sent to (4, 2), on its own line and twice as long.
```

$Au$ is not a multiple of $u$: it would need the factor 5 in the first entry and $-1$ in the second.

The vectors of interest are the ones like $v$, which the matrix only stretches or shrinks. Another matrix could give $Av = 10v$ or $Av = 0.3v$. A negative multiple turns the vector to point the opposite way along the same line, and the multiple 0 sends it to the zero vector.

```figure
line
Multiples of v laid along the line through 0 and v. Every multiple, larger, smaller or negative, stays on that one line.
```

## Eigenvalues and eigenvectors

A square matrix $A$, an $n \times n$ matrix, has an **eigenvector** $x$ with **eigenvalue** $\lambda$ (the Greek letter lambda, a number) when

$$
Ax = \lambda x, \qquad x \neq 0
$$

The two conditions are: (1) $Ax$ is a multiple of $x$, and the multiple is $\lambda$; (2) $x$ is not the zero vector. Eigenvalues are also called **characteristic values**. In the example, $v = (2, 1)$ is an eigenvector of $A$ with eigenvalue 2.

Each condition rules something out. $u = (-1, 1)$ fails condition 1, since $Au$ is not a multiple of $u$. The zero vector fails condition 2: $A0 = \lambda 0$ is true for every number $\lambda$, so allowing it would make every number an eigenvalue and the word would mean nothing.

The eigenvalue need not be a real number even when every entry of $A$ is. The matrix $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ turns every vector of the plane by 90 degrees, so no non-zero vector stays on its own line, and it has no real eigenvalue; its eigenvalues are the complex numbers $i$ and $-i$. A symmetric matrix, one equal to its own transpose ([The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)), always has real eigenvalues ([Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/)).

Sort these before opening the answers: which of $(1, 1)$, $(4, 2)$, $(0, 0)$ and $(1, 0)$ are eigenvectors of $A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$, and with what eigenvalue?

> **Answers.**
>
> $(1, 1)$: $A(1, 1) = (1, 1)$, an eigenvector with eigenvalue 1. $(4, 2)$: it is $2v$, and $A(4, 2) = (8, 4) = 2(4, 2)$, an eigenvector with eigenvalue 2. $(0, 0)$: never an eigenvector. $(1, 0)$: $A(1, 0) = (3, 1)$, not a multiple of $(1, 0)$, so no.

## Any non-zero multiple is an eigenvector too

If $x$ is an eigenvector of $A$ with eigenvalue $\lambda$, then so is $cx$ for every number $c \neq 0$:

$$
A(cx) = c(Ax) = c(\lambda x) = \lambda(cx)
$$

A number can be moved out of a matrix product, which allows the first step, and $c \neq 0$ keeps $cx$ non-zero. So $2x$, $-3x$, $10x$ and $100x$ all have the same eigenvalue, and any one of them can be given as the answer.

## Why the eigenvalues make a determinant zero

Eigenvalues are found before eigenvectors, by turning $Ax = \lambda x$ into a homogeneous system, a system whose right-hand side is all zeros ([Homogeneous systems: Ax = 0](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)).

$$
\begin{aligned}
Ax &= \lambda x \\
Ax - \lambda x &= 0 \\
Ax - \lambda I x &= 0 \\
(A - \lambda I)\,x &= 0
\end{aligned}
$$

The third line writes $\lambda x$ as $\lambda I x$, the same vector since $Ix = x$, so that $x$ can be taken out: a matrix minus a number, $A - \lambda$, is not defined. $I$ is the identity of the same size as $A$: $I_2$ for a $2 \times 2$ matrix, $I_3$ for a $3 \times 3$.

Call $B = A - \lambda I$. The system $Bx = 0$ always has the solution $x = 0$, and the question is whether it has any other.

```figure
fork
The system splits on the determinant of its matrix. Only det = 0 leaves a free variable, and so a non-zero x: an eigenvector.
```

When $\det B \neq 0$, $B$ has full rank $n$, and the only solution is $x = 0$ ([What row operations do to a determinant, and full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)). When $\det B = 0$ ($B$ is singular), the rank is less than $n$, the number of unknowns, so a variable is free and there are infinitely many solutions ([Rank, and telling how many solutions a system has](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). So $\lambda$ is an eigenvalue exactly when

$$
\det(A - \lambda I) = |A - \lambda I| = 0
$$

Worked out, the determinant $|A - \lambda I|$ is a polynomial in $\lambda$, called the **characteristic polynomial** of $A$. Setting it to 0 gives the **characteristic equation**, and its roots are the eigenvalues.

## The 2 by 2 case: trace and determinant

For a general $2 \times 2$ matrix, subtracting $\lambda I$ changes only the diagonal:

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}, \qquad
A - \lambda I = \begin{bmatrix} a - \lambda & b \\ c & d - \lambda \end{bmatrix}
$$

The determinant of a $2 \times 2$ matrix is $ad - bc$, so

$$
\begin{aligned}
|A - \lambda I| &= (a - \lambda)(d - \lambda) - bc \\
&= \lambda^2 - (a + d)\lambda + (ad - bc)
\end{aligned}
$$

and $a + d$ is the trace of $A$ and $ad - bc$ its determinant. The characteristic equation of every $2 \times 2$ matrix is therefore

$$
\lambda^2 - \operatorname{tr}(A)\,\lambda + \det A = 0
$$

a quadratic, with two roots $\lambda_1$ and $\lambda_2$ (they can be equal, or complex). A quadratic $\lambda^2 - s\lambda + p$ has roots that add up to $s$ and multiply to $p$, so $\lambda_1 + \lambda_2 = \operatorname{tr}(A)$ and $\lambda_1 \lambda_2 = \det A$: a quick check on any answer. For $A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$ the trace is 3 and the determinant is $0 - (-2) = 2$, so $\lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2) = 0$: the eigenvalues 2 and 1 of the sorting question.

## The procedure, in four steps

Every eigen problem is solved with the same four steps:

1. Form $A - \lambda I$: subtract $\lambda$ from each diagonal entry.
2. Write the characteristic equation $|A - \lambda I| = 0$.
3. Solve it for the eigenvalues $\lambda_1, \lambda_2, \dots$, and list them from largest to smallest.
4. For each eigenvalue in turn, put it into $A - \lambda I$ and solve $(A - \lambda I)x = 0$ for the eigenvectors.

The order in step 3 is a habit to keep: the singular value decomposition, met later in the course, needs its values from largest to smallest. Step 4 solves a homogeneous system, so the right-hand side stays zero and needs no augmented column. The same steps in code, for a $2 \times 2$ matrix with real eigenvalues:

```js
// Step 1 to 3: the eigenvalues of [[a, b], [c, d]] from
// lambda² − tr*lambda + det = 0, largest first.
function eigenvalues2(a, b, c, d) {
  const tr = a + d, det = a * d - b * c;
  const disc = tr * tr - 4 * det;          // below 0: complex roots
  if (disc < 0) return null;
  const r = Math.sqrt(disc);
  return [(tr + r) / 2, (tr - r) / 2];
}

// Step 4: one eigenvector for lambda. Row 1 of A − lambda*I is
// (a − lambda, b), and (b, lambda − a) makes that row times x zero.
// If row 1 is all zero, use row 2, (c, d − lambda), the same way.
function eigenvector2(a, b, c, d, lambda) {
  if (a - lambda !== 0 || b !== 0) return [b, lambda - a];
  if (c !== 0 || d - lambda !== 0) return [lambda - d, c];
  return [1, 0];                           // A − lambda*I is zero: any x works
}

eigenvalues2(1, 1, 1, 1);         // [2, 0]
eigenvector2(1, 1, 1, 1, 2);      // [1, 1]
eigenvector2(1, 1, 1, 1, 0);      // [1, -1]
```

## A worked example

Find the eigenvalues and eigenvectors of

$$
A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}
$$

Before working, multiply $A$ by $(1, 1)$ and by $(1, -1)$ in your head; step 4 will find these same two vectors.

```figure
eig
Steps 1 to 3 of the procedure, in panels a to e. The square is not expanded: a number whose square is 1 is either 1 or −1.
```

The eigenvalues 2 and 0 pass the checks: $2 + 0$ is the trace $1 + 1$, and $2 \times 0$ is the determinant $1 - 1$.

Step 4 starts with $\lambda = 2$. $x$ has as many entries as $A$ has columns, here $x_1$ and $x_2$ (three for a $3 \times 3$ matrix), and the zero on the right is the zero vector of that size.

```figure
vec2
Step 4 for the eigenvalue 2. One row operation makes row 2 all zeros, and every solution is a multiple of (1, 1).
```

Why is $x_2$ free to be any number $k$?

> **Answers.**
>
> After the row operation, the only non-zero row has its first non-zero entry, its pivot, in column 1. Column 2 has no pivot, so $x_2$ is a free variable and can take any value; $x_1$ then follows from row 1 ([Echelon form, reduced echelon form, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)).

The constant $k$ is any number except 0 and is left out of the answer: the eigenvector for $\lambda = 2$ is $(1, 1)$.

Now do $\lambda = 0$ yourself, the same way, before looking at the panels.

```figure
vec0
Step 4 for the eigenvalue 0. Subtracting 0 changes nothing, so the matrix is A itself. Every solution is a multiple of (1, −1).
```

Taking out $-c$ only avoids a minus sign in the first entry; $(-1, 1)$ is an equally correct answer. An eigenvalue may be 0, as here, and only the eigenvector must be non-zero; $\lambda = 0$ is an eigenvalue exactly when $\det A = 0$.

## The eigenspace

The **eigenspace** of $A$ for an eigenvalue $\lambda$, written $E_\lambda$, is the set of all eigenvectors for $\lambda$ together with the zero vector. It is exactly the set of solutions of $(A - \lambda I)x = 0$, the null space of $A - \lambda I$, and so it is a subspace of $\mathbb{R}^n$, the space of all vectors with $n$ entries ([Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)).

$$
E_\lambda = \{\, x \in \mathbb{R}^n : (A - \lambda I)x = 0 \,\}
$$

The zero vector is not an eigenvector, and it still belongs to $E_\lambda$, because a subspace must contain 0. In the example $E_2$ is every multiple $k(1, 1)$ and $E_0$ every multiple $k(1, -1)$, for any number $k$.

```figure
espace
The two eigenspaces of the matrix with every entry 1. On the line through (1, 1) the matrix doubles every vector; on the line through (1, −1) it sends every vector to 0.
```

The two lines meet at a right angle. This always happens for a symmetric matrix, for a reason given in [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/). An eigenspace can also be larger than a line: a $3 \times 3$ matrix can have a whole plane of eigenvectors for one eigenvalue ([A 3 by 3 example, and algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/)).

## Finding the directions by turning x

An eigenvector direction can also be found by looking: turn a vector $x$ of length 1 all the way round and watch for $Ax$ landing on the line of $x$. For $A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$ this happens along $(2, 1)$ at 26.6 degrees, along $(1, 1)$ at 45 degrees, and in their opposite directions; for the 90 degree turn, never.

In the demo $x$ is orange and $Ax$ blue and dashed. Drag the slider or the tip of $x$; blue marks under the slider show where the two line up. For the first matrix, find which direction $A$ stretches and which it leaves the same length; then try the matrix of ones.

```js canvas title="Turn x around the circle" size=340x440 hide-code
// A vector x of length 1 turns around a circle; the demo draws x and Ax.
// Drag the slider (or the tip of x) to turn x. The strip under the slider
// marks the angles where Ax lies on the line of x: the eigenvector
// directions. Near one of those angles the slider snaps onto it exactly.
// The three boxes at the bottom choose the matrix.
var MATS = [
  { label: '[3 −2; 1 0]', m: [3, -2, 1, 0], dirs: [[2, 1], [1, 1]] },
  { label: '[1 1; 1 1]', m: [1, 1, 1, 1], dirs: [[1, 1], [1, -1]] },
  { label: 'turn 90°', m: [0, -1, 1, 0], dirs: [] },
];
// Colours chosen for the dark canvas: x is orange and solid, Ax blue and
// dashed, so the two arrows differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
var CX = 170, CY = 150, U = 30;          // plot centre, and pixels per unit
var PT = 36, PB = 264;                   // top and bottom of the plot
var TL = 40, TR = 316, TY = 346;         // slider track
var BY = 396, BH = 36;                   // top and height of the matrix boxes
var which = 0, deg = 60;
//
// The angles (0 to 360) of every eigenvector direction of a matrix:
// each direction and its opposite.
function eigenAngles(mat) {
  var out = [];
  mat.dirs.forEach(function (d) {
    var a = Math.atan2(d[1], d[0]) * 180 / Math.PI;
    out.push((a + 360) % 360, (a + 540) % 360);
  });
  return out.sort(function (p, q) { return p - q; });
}
// A number with a real minus sign and two decimals at most.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x0, y0, x1, y1, colour, dash, width) {
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  if (L < 4) return;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 10 * Math.cos(a - 0.4), y1 - 10 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 10 * Math.cos(a + 0.4), y1 - 10 * Math.sin(a + 0.4));
  ctx.closePath(); ctx.fill();
}
function toX(d) { return TL + d / 360 * (TR - TL); }
//
function draw() {
  var mat = MATS[which], m = mat.m;
  var t = deg * Math.PI / 180;
  var x = [Math.cos(t), Math.sin(t)];
  var ax = [m[0] * x[0] + m[1] * x[1], m[2] * x[0] + m[3] * x[1]];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('A = ' + mat.label, 16, 22);
  // The plot: frame, axes, the unit circle, and the line of x.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(16.5, PT + 0.5, 307, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(16, CY); ctx.lineTo(324, CY);
  ctx.moveTo(CX, PT); ctx.lineTo(CX, PB);
  ctx.stroke();
  ctx.setLineDash([3, 4]); ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.arc(CX, CY, U, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.beginPath(); ctx.rect(16, PT, 308, PB - PT); ctx.clip();
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CX - 400 * x[0], CY + 400 * x[1]);
  ctx.lineTo(CX + 400 * x[0], CY - 400 * x[1]);
  ctx.stroke();
  arrow(CX, CY, CX + U * ax[0], CY - U * ax[1], ONE, [6, 4], 2.5);
  arrow(CX, CY, CX + U * x[0], CY - U * x[1], MOVE, [], 2.5);
  ctx.restore();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(CX + U * x[0], CY - U * x[1], 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.fillText('x', CX + (U + 12) * x[0] - 4, CY - (U + 12) * x[1] + 4);
  var la = Math.hypot(ax[0], ax[1]);
  if (la > 0.3) {
    ctx.fillStyle = ONE;
    ctx.fillText('Ax', CX + (U * la + 14) * ax[0] / la - 8, CY - (U * la + 14) * ax[1] / la + 4);
  }
  // The readout: x, Ax, and whether they line up.
  var cross = x[0] * ax[1] - x[1] * ax[0], dot = x[0] * ax[0] + x[1] * ax[1];
  ctx.font = '13px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('x = (' + fmt(x[0]) + ', ' + fmt(x[1]) + ')', 16, 286);
  ctx.fillStyle = ONE;
  ctx.fillText('Ax = (' + fmt(ax[0]) + ', ' + fmt(ax[1]) + ')', 176, 286);
  ctx.fillStyle = TEXT;
  if (Math.abs(cross) < 1e-9) {
    ctx.fillText('lined up: Ax = ' + fmt(dot) + 'x, eigenvalue ' + fmt(dot), 16, 308);
  } else {
    var off = Math.abs(Math.atan2(cross, dot) * 180 / Math.PI);
    ctx.fillText('not lined up: ' + Math.round(off) + '° between', 16, 308);
  }
  // The slider, and under it the strip of eigenvector angles.
  ctx.fillStyle = MOVE;
  ctx.fillText('angle of x: ' + Math.round(deg * 10) / 10 + '°', 16, 330);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  var marks = eigenAngles(mat);
  ctx.strokeStyle = ONE; ctx.lineWidth = 4;
  marks.forEach(function (a) {
    ctx.beginPath(); ctx.moveTo(toX(a), TY + 10); ctx.lineTo(toX(a), TY + 22); ctx.stroke();
  });
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(deg), TY, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(marks.length ? 'blue marks: x and Ax line up' : 'no marks: never lines up', TL, TY + 38);
  // The three matrix boxes.
  for (var i = 0; i < MATS.length; i++) {
    var bx = 16 + i * 104;
    ctx.strokeStyle = i === which ? TEXT : OFF;
    ctx.lineWidth = i === which ? 2 : 1;
    ctx.strokeRect(bx + 0.5, BY + 0.5, 96, BH);
    ctx.fillStyle = i === which ? TEXT : DIM;
    ctx.textAlign = 'center';
    ctx.font = '12px monospace';
    ctx.fillText(MATS[i].label, bx + 48, BY + 23);
    ctx.textAlign = 'left';
  }
}
//
// Set the angle, snapping onto an eigenvector angle within 3 degrees.
function setDeg(d) {
  d = ((d % 360) + 360) % 360;
  eigenAngles(MATS[which]).forEach(function (a) {
    if (Math.abs(a - d) < 3) d = a;
  });
  deg = d;
}
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
var dragging = null, lastTouch = 0;
function fromTrack(pos) { setDeg((Math.max(TL, Math.min(TR, pos.x)) - TL) / (TR - TL) * 360); }
function fromTip(pos) { setDeg(Math.atan2(CY - pos.y, pos.x - CX) * 180 / Math.PI); }
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e), t = deg * Math.PI / 180;
  var tipX = CX + U * Math.cos(t), tipY = CY - U * Math.sin(t);
  if (Math.abs(pos.y - TY) < 24) {
    e.preventDefault(); dragging = 'track'; fromTrack(pos); draw();
  } else if (Math.hypot(pos.x - tipX, pos.y - tipY) < 26) {
    e.preventDefault(); dragging = 'tip'; draw();
  } else if (pos.y > BY - 8 && pos.y < BY + BH + 8) {
    var i = Math.floor((pos.x - 16) / 104);
    if (i >= 0 && i < MATS.length) { e.preventDefault(); which = i; setDeg(deg); draw(); }
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  if (dragging === 'track') fromTrack(getPos(e)); else fromTip(getPos(e));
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

PCA's directions are the eigenvectors of a symmetric matrix built from the data. For a small matrix the procedure finds them by hand; for real data with many columns a library computes them with numerical methods.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\operatorname{tr}(A)$ | "trace of A" | the sum of the diagonal entries |
| $a_{ii}$ | "a i i" | the entry in row $i$, column $i$ |
| $I_n$ | "I n" | the $n \times n$ identity matrix |
| $\lambda$ | "lambda" | an eigenvalue |
| $\lvert A - \lambda I \rvert$ | "det A minus lambda I" | the characteristic polynomial |
| $E_\lambda$ | "E lambda" | the eigenspace for $\lambda$ |
| $\mathbb{R}^n$ | "R n" | all vectors with $n$ real entries |

## What to remember

- The trace is the sum of the diagonal of a square matrix. $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$, $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr}(A)$, $\operatorname{tr}(I_n) = n$, and $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ even when $AB$ and $BA$ differ in size.
- $Ax = \lambda x$ with $x \neq 0$: $x$ is an eigenvector, a direction $A$ only stretches, shrinks or flips, and $\lambda$ its eigenvalue. The eigenvalue may be 0; the eigenvector may not.
- The eigenvalues solve $|A - \lambda I| = 0$, because $(A - \lambda I)x = 0$ has a non-zero solution only when $A - \lambda I$ is singular.
- For a $2 \times 2$ matrix the equation is $\lambda^2 - \operatorname{tr}(A)\lambda + \det A = 0$; the eigenvalues add up to the trace and multiply to the determinant.
- The procedure: form $A - \lambda I$, set its determinant to 0, solve for $\lambda$ (largest first), then solve $(A - \lambda I)x = 0$ for each $\lambda$. Any non-zero multiple of the answer is an eigenvector too.
- The eigenspace $E_\lambda$ is the null space of $A - \lambda I$: the eigenvectors and 0.
- A real matrix can have complex eigenvalues; a 90 degree turn has no real one.

## Test yourself

1. For $A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$, say whether each is an eigenvector, and with what eigenvalue: $(1, 2)$, $(0, 5)$, $(-4, 0)$. Then sketch its eigenspaces on a pair of axes, each labelled with its eigenvalue.
2. Find the eigenvalues and an eigenvector for each of $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$. Check the eigenvalues with the trace and the determinant.
3. $A$ is $2 \times 5$, $B$ is $5 \times 2$ and $\operatorname{tr}(AB) = 7$. What are the sizes of $AB$ and $BA$, and what is $\operatorname{tr}(BA)$?
4. Find the error: "$A0 = 3 \cdot 0$, so $3$ is an eigenvalue of every matrix, with eigenvector 0."
5. Build a $2 \times 2$ matrix that is not diagonal and has eigenvalues 5 and 1. (Hint: choose its trace and determinant.)
6. From week 1: why does a homogeneous system $Bx = 0$ with $\det B \neq 0$ have only the solution $x = 0$?

> **Answers.**
>
> 1. $(1, 2)$: $A(1, 2) = (2, 6)$, not a multiple, so no. $(0, 5)$: $A(0, 5) = (0, 15) = 3(0, 5)$, eigenvalue 3. $(-4, 0)$: $A(-4, 0) = (-8, 0) = 2(-4, 0)$, eigenvalue 2. $E_2$ is the $x_1$ axis (all multiples of $(1, 0)$) and $E_3$ the $x_2$ axis (all multiples of $(0, 1)$).
> 2. Trace 7, determinant $12 - 2 = 10$: $\lambda^2 - 7\lambda + 10$, which factors as $(\lambda - 5)(\lambda - 2) = 0$, so $\lambda = 5, 2$. For 5: $A - 5I$ has rows $(-1, 1)$ and $(2, -2)$, so $x_1 = x_2$ and $(1, 1)$. For 2: $A - 2I$ has rows $(2, 1)$ and $(2, 1)$, so $2x_1 + x_2 = 0$ and $(1, -2)$. Checks: $5 + 2 = 7$, $5 \times 2 = 10$.
> 3. $AB$ is $2 \times 2$ and $BA$ is $5 \times 5$; $\operatorname{tr}(BA) = 7$.
> 4. An eigenvector must be non-zero. $A0 = \lambda 0$ holds for every $\lambda$, which is exactly why 0 is excluded; it shows nothing about 3.
> 5. Trace 6 and determinant 5, for example $\begin{bmatrix} 3 & 2 \\ 2 & 3 \end{bmatrix}$: $9 - 4 = 5$, and $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1)$.
> 6. $\det B \neq 0$ means $B$ has full rank $n$: every column has a pivot, there is no free variable, and the one solution of a homogeneous system is then $x = 0$.

## Figures

```html figure=trace
<svg viewBox="0 0 300 132" role="img" aria-label="Left: the 3 by 3 matrix with rows 2, 7, 1; 0, 5, 4; 6, 3, minus 1. Its diagonal entries 2, 5 and minus 1 are boxed, and the trace is 2 plus 5 minus 1, which is 6. Right: the 2 by 3 matrix with rows 1, 2, 3; 4, 5, 6. It is not square, its diagonal does not end in a corner, and it has no trace.">
  <style>.trace-hl { fill: var(--surface); stroke: var(--accent); } .trace-br { fill: none; stroke: var(--fg); } .trace-off { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="16">square, 3 × 3</text>
  <rect class="trace-hl" x="17" y="29" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="30" y="42" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="58" y="42" text-anchor="middle" xml:space="preserve">7</text>
  <text class="fig-note" x="86" y="42" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="30" y="60" text-anchor="middle" xml:space="preserve">0</text>
  <rect class="trace-hl" x="45" y="47" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="58" y="60" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="86" y="60" text-anchor="middle" xml:space="preserve">4</text>
  <text class="fig-note" x="30" y="78" text-anchor="middle" xml:space="preserve">6</text>
  <text class="fig-note" x="58" y="78" text-anchor="middle" xml:space="preserve">3</text>
  <rect class="trace-hl" x="73" y="65" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="86" y="78" text-anchor="middle" xml:space="preserve">−1</text>
  <path class="trace-br" d="M16 29 H12 V83 H16 M100 29 H104 V83 H100"/>
  <text class="fig-text" x="8" y="118">tr = 2 + 5 − 1 = 6</text>
  <text class="fig-note" x="170" y="16">2 × 3, not square</text>
  <text class="fig-note" x="192" y="42" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="220" y="42" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="248" y="42" text-anchor="middle" xml:space="preserve">3</text>
  <text class="fig-note" x="192" y="60" text-anchor="middle" xml:space="preserve">4</text>
  <text class="fig-note" x="220" y="60" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="248" y="60" text-anchor="middle" xml:space="preserve">6</text>
  <path class="trace-br" d="M178 29 H174 V65 H178 M262 29 H266 V65 H262"/>
  <rect class="trace-off" x="179" y="29" width="26" height="18" rx="4" pointer-events="none"/>
  <rect class="trace-off" x="207" y="47" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="118">no trace</text>
  </svg>
```

```html figure=trab
<svg viewBox="0 0 300 240" role="img" aria-label="A is 2 by 3 with rows 1, 2, 0 and 0, 1, 3. B is 3 by 2 with rows 1, 0; 2, 1; 0, 1. AB is 2 by 2 with rows 5, 2 and 2, 4, trace 9. BA is 3 by 3 with rows 1, 2, 0; 2, 5, 3; 0, 1, 3, trace 9. The two products differ in size and their traces are equal.">
  <style>.trab-hl { fill: var(--surface); stroke: var(--accent); } .trab-br { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">A, 2 × 3</text>
  <text class="fig-note" x="25" y="40" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="51" y="40" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="77" y="40" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="25" y="58" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="51" y="58" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="77" y="58" text-anchor="middle" xml:space="preserve">3</text>
  <path class="trab-br" d="M12 27 H8 V63 H12 M90 27 H94 V63 H90"/>
  <text class="fig-note" x="170" y="16">B, 3 × 2</text>
  <text class="fig-note" x="187" y="40" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="213" y="40" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="187" y="58" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="213" y="58" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="187" y="76" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="213" y="76" text-anchor="middle" xml:space="preserve">1</text>
  <path class="trab-br" d="M174 27 H170 V81 H174 M226 27 H230 V81 H226"/>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="120">AB, 2 × 2</text>
  <rect class="trab-hl" x="13" y="131" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="25" y="144" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="51" y="144" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="25" y="162" text-anchor="middle" xml:space="preserve">2</text>
  <rect class="trab-hl" x="39" y="149" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="51" y="162" text-anchor="middle" xml:space="preserve">4</text>
  <path class="trab-br" d="M12 131 H8 V167 H12 M64 131 H68 V167 H64"/>
  <text class="fig-note" x="8" y="200">tr(AB)</text>
  <text class="fig-text" x="8" y="218">5 + 4 = 9</text>
  <text class="fig-text" x="170" y="120">BA, 3 × 3</text>
  <rect class="trab-hl" x="175" y="131" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="187" y="144" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="213" y="144" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="239" y="144" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="187" y="162" text-anchor="middle" xml:space="preserve">2</text>
  <rect class="trab-hl" x="201" y="149" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="213" y="162" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="239" y="162" text-anchor="middle" xml:space="preserve">3</text>
  <text class="fig-note" x="187" y="180" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="213" y="180" text-anchor="middle" xml:space="preserve">1</text>
  <rect class="trab-hl" x="227" y="167" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="239" y="180" text-anchor="middle" xml:space="preserve">3</text>
  <path class="trab-br" d="M174 131 H170 V185 H174 M252 131 H256 V185 H252"/>
  <text class="fig-note" x="170" y="200">tr(BA)</text>
  <text class="fig-text" x="170" y="218">1 + 5 + 3 = 9</text>
  </svg>
```

```html figure=uv
<svg viewBox="0 0 300 300" role="img" aria-label="Two plots on the same axes. Top: u is (minus 1, 1), in the second quadrant; A u is (minus 5, minus 1), in the third quadrant, pointing a different way. Bottom: v is (2, 1); A v is (4, 2), on the same line through the origin as v and twice as long.">
  <style>.uv-old { fill: none; stroke: var(--muted); stroke-width: 1.5; } .uv-new { fill: none; stroke: var(--accent); stroke-width: 2.5; } .uv-line { fill: none; stroke: var(--muted); stroke-dasharray: 3 4; } .uv-ah { fill: var(--accent); } .uv-ahm { fill: var(--muted); }</style>
  <defs><marker id="uv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="uv-ah" d="M0 0 L8 4 L0 8 z"/></marker><marker id="uv-arrowm" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="uv-ahm" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M20 80 H262 M152 14 V124"/>
  <path class="fig-line" d="M20 80 v3 M42 80 v3 M64 80 v3 M86 80 v3 M108 80 v3 M130 80 v3 M174 80 v3 M196 80 v3 M218 80 v3 M240 80 v3 M262 80 v3 M152 124 h-3 M152 102 h-3 M152 58 h-3 M152 36 h-3 M152 14 h-3"/>
  <text class="fig-note" x="42" y="74" text-anchor="middle">−5</text>
  <text class="fig-note" x="240" y="74" text-anchor="middle">4</text>
  <text class="fig-note" x="146" y="40" text-anchor="end">2</text>
  <path class="uv-old" d="M152 80 L130 58" marker-end="url(#uv-arrowm)"/>
  <path class="uv-new" d="M152 80 L42 102" marker-end="url(#uv-arrow)"/>
  <text class="fig-text" x="126" y="52" text-anchor="end">u = (−1, 1)</text>
  <text class="fig-text" x="44" y="118">Au = (−5, −1)</text>
  <text class="fig-note" x="178" y="40">turned to a</text>
  <text class="fig-note" x="178" y="54">new direction</text>
  <path class="fig-line" d="M20 228 H262 M152 162 V272"/>
  <path class="fig-line" d="M20 228 v3 M42 228 v3 M64 228 v3 M86 228 v3 M108 228 v3 M130 228 v3 M174 228 v3 M196 228 v3 M218 228 v3 M240 228 v3 M262 228 v3 M152 272 h-3 M152 250 h-3 M152 206 h-3 M152 184 h-3 M152 162 h-3"/>
  <text class="fig-note" x="42" y="242" text-anchor="middle">−5</text>
  <text class="fig-note" x="240" y="242" text-anchor="middle">4</text>
  <text class="fig-note" x="146" y="188" text-anchor="end">2</text>
  <path class="uv-line" d="M64 272 L262 173"/>
  <path class="uv-new" d="M152 228 L240 184" marker-end="url(#uv-arrow)"/>
  <path class="uv-old" d="M152 228 L196 206" marker-end="url(#uv-arrowm)"/>
  <text class="fig-text" x="198" y="222">v = (2, 1)</text>
  <text class="fig-text" x="234" y="176" text-anchor="end">Av = (4, 2) = 2v</text>
  <text class="fig-note" x="22" y="188">same line,</text>
  <text class="fig-note" x="22" y="202">twice as long</text>
  <path class="fig-line" d="M8 150 H292"/>
  </svg>
```

```html figure=line
<svg viewBox="0 0 300 92" role="img" aria-label="The line through 0 and v, laid flat. Marked on it: minus v, 0, 0.3 v, v and 2 v. 10 v is further along the same line, off the drawing. A multiplier above 1 stretches v, between 0 and 1 shrinks it, and a negative one turns it to point the opposite way along the same line.">
  <style>.line-l { fill: none; stroke: var(--muted); } .line-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .line-v { fill: var(--accent); } .line-ah { fill: var(--muted); }</style>
  <defs><marker id="line-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="line-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="line-l" d="M12 54 H288" marker-end="url(#line-arrow)"/>
  <circle class="line-pt" cx="50" cy="54" r="3.5"/>
  <text class="fig-text" x="50" y="40" text-anchor="middle">−v</text>
  <text class="fig-note" x="50" y="76" text-anchor="middle">flipped</text>
  <path class="fig-line" d="M110 48 V60"/>
  <text class="fig-text" x="110" y="40" text-anchor="middle">0</text>
  <circle class="line-pt" cx="128" cy="54" r="3.5"/>
  <text class="fig-text" x="128" y="40" text-anchor="middle">0.3v</text>
  <text class="fig-note" x="128" y="76" text-anchor="middle">shrunk</text>
  <circle class="line-v" cx="170" cy="54" r="4"/>
  <text class="fig-text" x="170" y="40" text-anchor="middle">v</text>
  <circle class="line-pt" cx="230" cy="54" r="3.5"/>
  <text class="fig-text" x="230" y="40" text-anchor="middle">2v</text>
  <text class="fig-note" x="230" y="76" text-anchor="middle">stretched</text>
  <text class="fig-note" x="288" y="40" text-anchor="end">10v: off</text>
  <text class="fig-note" x="288" y="76" text-anchor="end">this way</text>
  </svg>
```

```html figure=fork
<svg viewBox="0 0 300 236" role="img" aria-label="The homogeneous system (A minus lambda I) x equals 0 splits two ways. If the determinant of A minus lambda I is not 0, the rank is n and x equals 0 is the only solution, so there is no eigenvector. If the determinant is 0, the rank is less than n, there is a free variable, and there are non-zero solutions: eigenvectors.">
  <style>.fork-box { fill: var(--surface); stroke: var(--line); } .fork-yes { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .fork-ah { fill: var(--muted); } .fork-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .fork-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <defs><marker id="fork-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fork-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fork-box" x="80" y="8" width="140" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle" xml:space="preserve">(A −  I)x = 0</text><path class="fork-lams" d="M141.5 17 L145.7 25 M143.6 20.8 L141.1 25"/>
  <path class="fig-line" d="M120 34 L76 60" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M180 34 L224 60" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="62" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="79" text-anchor="middle" xml:space="preserve">det not 0</text>
  <rect class="fork-yes" x="160" y="62" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="79" text-anchor="middle" xml:space="preserve">det = 0</text>
  <path class="fig-line" d="M74 88 V104" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 88 V104" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="106" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="123" text-anchor="middle" xml:space="preserve">rank n</text>
  <rect class="fork-yes" x="160" y="106" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="123" text-anchor="middle" xml:space="preserve">rank below n</text>
  <path class="fig-line" d="M74 132 V148" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 132 V148" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="150" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="167" text-anchor="middle" xml:space="preserve">only x = 0</text>
  <rect class="fork-yes" x="160" y="150" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="167" text-anchor="middle" xml:space="preserve">a free variable</text>
  <path class="fig-line" d="M74 176 V192" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 176 V192" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="194" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="211" text-anchor="middle" xml:space="preserve">no eigenvector</text>
  <rect class="fork-yes" x="160" y="194" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="211" text-anchor="middle" xml:space="preserve">non-zero x</text>
  <text class="fig-text" x="226" y="226" text-anchor="middle">eigenvectors</text>
  </svg>
```

```html figure=eig
<svg viewBox="0 0 300 302" role="img" aria-label="Finding the eigenvalues of the matrix with every entry 1. Panel a: A minus lambda I has 1 minus lambda on the diagonal and 1 elsewhere. Panel b: its determinant, (1 minus lambda) squared minus 1, is set to 0. Panel c: (1 minus lambda) squared equals 1. Panel d: 1 minus lambda is 1 or minus 1. Panel e: lambda is 0 or 2, written in decreasing order as 2, 0.">
  <style>.eig-hl { fill: var(--surface); stroke: var(--accent); } .eig-br { fill: none; stroke: var(--fg); } .eig-box { fill: var(--surface); stroke: var(--accent); } .eig-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .eig-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  subtract   on the diagonal</text><path class="eig-lamn" d="M88.6 6 L92.8 14 M90.7 9.8 L88.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A −  I =</text><path class="eig-lamn" d="M83.8 29 L88 37 M85.9 32.8 L83.4 37"/>
  <rect class="eig-hl" x="121.8" y="24" width="38" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">1 −  </text><path class="eig-lams" d="M152.1 29 L156.3 37 M154.2 32.8 L151.7 37"/>
  <text class="fig-note" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <rect class="eig-hl" x="161.8" y="42" width="38" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">1 −  </text><path class="eig-lams" d="M192.1 47 L196.3 55 M194.2 50.8 L191.7 55"/>
  <path class="eig-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  determinant = 0, by ad − bc</text>
  <rect class="eig-box" x="56" y="98" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="113" xml:space="preserve">(1 −  )² − 1 = 0</text><path class="eig-lams" d="M98.4 105 L102.6 113 M100.5 108.8 L98 113"/>
  <path class="fig-line" d="M8 126 H292"/>
  <text class="fig-note" x="8" y="148" xml:space="preserve">c  move the 1 across</text>
  <rect class="eig-box" x="56" y="156" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="171" xml:space="preserve">(1 −  )² = 1</text><path class="eig-lams" d="M98.4 163 L102.6 171 M100.5 166.8 L98 171"/>
  <path class="fig-line" d="M8 184 H292"/>
  <text class="fig-note" x="8" y="206" xml:space="preserve">d  square root: plus or minus</text>
  <rect class="eig-box" x="56" y="214" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="229" xml:space="preserve">1 −   = 1   or   1 −   = −1</text><path class="eig-lams" d="M91.8 221 L96 229 M93.9 224.8 L91.4 229 M204 221 L208.2 229 M206.1 224.8 L203.6 229"/>
  <path class="fig-line" d="M8 242 H292"/>
  <text class="fig-note" x="8" y="264" xml:space="preserve">e  solve, largest first</text>
  <rect class="eig-box" x="56" y="272" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="287" xml:space="preserve">  = 0 or 2, listed as 2, 0</text><path class="eig-lams" d="M65.4 279 L69.6 287 M67.5 282.8 L65 287"/>
  </svg>
```

```html figure=vec2
<svg viewBox="0 0 300 320" role="img" aria-label="The eigenvector for lambda equals 2. Panel a: A minus 2I has rows minus 1, 1 and 1, minus 1, and multiplies x to give 0. Panel b: adding row 1 to row 2 makes row 2 all zeros. Panel c: column 2 has no pivot, so x2 is free; put x2 equals k. Row 1 says minus x1 plus k equals 0, so x1 equals k. Panel d: x is k times (1, 1), so the eigenvector is (1, 1). Panel e: check, A times (1, 1) is (2, 2), which is 2 times (1, 1).">
  <style>.vec2-hl { fill: var(--surface); stroke: var(--accent); } .vec2-br { fill: none; stroke: var(--fg); } .vec2-box { fill: var(--surface); stroke: var(--accent); } .vec2-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .vec2-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  put   = 2: (A − 2I)x = 0</text><path class="vec2-lamn" d="M55.6 6 L59.8 14 M57.7 9.8 L55.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A − 2I =</text>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">−1</text>
  <text class="fig-text" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">−1</text>
  <path class="vec2-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  add row 1 to row 2</text>
  <rect class="vec2-hl" x="60" y="118" width="88" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="80" y="113" text-anchor="middle" xml:space="preserve">−1</text>
  <text class="fig-text" x="120" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="80" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-text" x="120" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <path class="vec2-br" d="M60 100 H56 V136 H60 M140 100 H144 V136 H140"/>
  <text class="fig-note" x="154" y="122">no pivot in col 2</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="166" xml:space="preserve">c  x<tspan dy="3">2</tspan><tspan dy="-3"> = k is free; row 1 gives</tspan></text>
  <rect class="vec2-box" x="56" y="174" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="189" xml:space="preserve">−x<tspan dy="3">1</tspan><tspan dy="-3"> + k = 0,  so  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = k</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-note" x="8" y="224" xml:space="preserve">d  every solution</text>
  <rect class="vec2-box" x="56" y="232" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="247" xml:space="preserve">x = k(1, 1):  take (1, 1)</text>
  <path class="fig-line" d="M8 260 H292"/>
  <text class="fig-note" x="8" y="282" xml:space="preserve">e  check</text>
  <text class="fig-text" x="64" y="305" xml:space="preserve">A(1, 1) = (2, 2) = 2·(1, 1)</text>
  </svg>
```

```html figure=vec0
<svg viewBox="0 0 300 320" role="img" aria-label="The eigenvector for lambda equals 0. Panel a: A minus 0I is A itself, every entry 1. Panel b: subtracting row 1 from row 2 makes row 2 all zeros. Panel c: x2 is free; put x2 equals c. Row 1 says x1 plus c equals 0, so x1 equals minus c. Panel d: x is minus c times (1, minus 1), so the eigenvector is (1, minus 1). Panel e: check, A times (1, minus 1) is (0, 0), which is 0 times (1, minus 1).">
  <style>.vec0-hl { fill: var(--surface); stroke: var(--accent); } .vec0-br { fill: none; stroke: var(--fg); } .vec0-box { fill: var(--surface); stroke: var(--accent); } .vec0-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .vec0-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  put   = 0: A − 0I is A</text><path class="vec0-lamn" d="M55.6 6 L59.8 14 M57.7 9.8 L55.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A − 0I =</text>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <path class="vec0-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  subtract row 1 from row 2</text>
  <rect class="vec0-hl" x="60" y="118" width="88" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="80" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="120" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="80" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-text" x="120" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <path class="vec0-br" d="M60 100 H56 V136 H60 M140 100 H144 V136 H140"/>
  <text class="fig-note" x="154" y="122">no pivot in col 2</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="166" xml:space="preserve">c  x<tspan dy="3">2</tspan><tspan dy="-3"> = c is free; row 1 gives</tspan></text>
  <rect class="vec0-box" x="56" y="174" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="189" xml:space="preserve">x<tspan dy="3">1</tspan><tspan dy="-3"> + c = 0,  so  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = −c</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-note" x="8" y="224" xml:space="preserve">d  every solution</text>
  <rect class="vec0-box" x="56" y="232" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="247" xml:space="preserve">x = −c(1, −1):  take (1, −1)</text>
  <path class="fig-line" d="M8 260 H292"/>
  <text class="fig-note" x="8" y="282" xml:space="preserve">e  check</text>
  <text class="fig-text" x="64" y="305" xml:space="preserve">A(1, −1) = (0, 0) = 0·(1, −1)</text>
  </svg>
```

```html figure=espace
<svg viewBox="0 0 300 236" role="img" aria-label="Two lines through the origin. E 2 is the line through (1, 1), where A doubles every vector: (1, 1) goes to (2, 2). E 0 is the line through (1, minus 1), where A sends every vector to 0. The two lines cross at the origin at a right angle.">
  <style>.espace-e2 { fill: none; stroke: var(--accent); stroke-width: 2.5; } .espace-e0 { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 4; } .espace-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .espace-dot { fill: var(--fg); } .espace-ah { fill: var(--muted); } .espace-mv { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="espace-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="espace-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M46 112 H254 M150 13.2 V210.8"/>
  <text class="fig-note" x="254" y="106" text-anchor="end" xml:space="preserve">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="156" y="23.2" xml:space="preserve">x<tspan dy="3">2</tspan></text>
  <path class="espace-e2" d="M56.4 205.6 L243.6 18.4"/>
  <path class="espace-e0" d="M56.4 18.4 L243.6 205.6"/>
  <text class="fig-text" x="249.6" y="22.4" xml:space="preserve">E<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="249.6" y="209.6" xml:space="preserve">E<tspan dy="3">0</tspan></text>
  <path class="espace-mv" d="M181 91 M179.9 89.9 Q199.4 88.6 200.7 66.5" marker-end="url(#espace-arrow)"/>
  <circle class="espace-pt" cx="176" cy="86" r="3.5"/>
  <circle class="espace-pt" cx="202" cy="60" r="3.5"/>
  <text class="fig-note" x="168" y="82" text-anchor="end">(1, 1)</text>
  <text class="fig-note" x="194" y="56" text-anchor="end">(2, 2)</text>
  <path class="espace-mv" d="M179.9 138 Q173.4 117.2 155.2 114.6" marker-end="url(#espace-arrow)"/>
  <circle class="espace-pt" cx="176" cy="138" r="3.5"/>
  <text class="fig-note" x="184" y="130">(1, −1) to 0</text>
  <text class="fig-note" x="8" y="226.8" xml:space="preserve">E<tspan dy="3">2</tspan><tspan dy="-3">: doubled</tspan></text>
  <text class="fig-note" x="292" y="226.8" text-anchor="end" xml:space="preserve">E<tspan dy="3">0</tspan><tspan dy="-3">: sent to 0</tspan></text>
  </svg>
```
