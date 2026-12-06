---
title: "[Draft] Linear combinations and linear independence"
date: 2026-11-15
description: "What a linear combination of vectors is, when a set of vectors is independent or dependent, and how row reduction finds the vectors that add nothing new."
---

A linear combination is a weighted sum of vectors, the same kind of sum a linear model computes from its features ([weighted sum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Linear independence asks whether any vector of a set can be made as a weighted sum of the others. In a data set, a column that can be made from other columns is a **redundant feature**, which adds nothing ([redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). Row reduction, from week 1, finds such columns.

## A column that adds nothing

Here is a small data set: two rows (samples) and three features. Before reading on, look for a feature that can be worked out from the others.

| | feature 1 | feature 2 | feature 3 |
| --- | --- | --- | --- |
| row 1 | 1 | 2 | 3 |
| row 2 | 2 | 4 | 4 |

Feature 2 is twice feature 1 in every row, so a model that has feature 1 learns nothing more from feature 2. With two rows this can be seen by eye; with a hundred features and a million rows it cannot, and one feature may be a mix of several others, such as feature 5 being twice feature 2 minus feature 7.

## Linear combinations

Take $k$ vectors $x_1, x_2, \dots, x_k$, all of the same size, and $k$ real numbers $\lambda_1, \lambda_2, \dots, \lambda_k$. Multiply each vector by its number and add the results:

$$
\lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k
$$

This is a **linear combination** of the vectors. $\lambda$ is the Greek letter lambda; $\lambda_1$, said "lambda one", is the number that multiplies $x_1$. The numbers are called scalars, and each can be any real number, zero and negative numbers included. Scaling and adding are the two operations of a vector space ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) of this week), so a linear combination of vectors is always a vector of the same space.

```figure
combo
Two linear combinations of x1 = (1, 1) and x2 = (2, 1). With both numbers 1, the arrows join tip to tail and end at (3, 2). With 2 and −1 they end at (0, 1).
```

With these two vectors every point of the plane can be reached by some choice of $\lambda_1$ and $\lambda_2$; with some other pairs it cannot.

## Independent and dependent

What tells the two kinds of pair apart is which combinations give the zero vector, $\mathbf{0}$, the vector whose every component is 0:

$$
\lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k = \mathbf{0}
$$

One choice always works: every $\lambda_i = 0$, since zero times any vector is $\mathbf{0}$. This is the **trivial combination**.

- The vectors are **linearly independent** when the trivial combination is the only one that gives $\mathbf{0}$: the sum is $\mathbf{0}$ only if $\lambda_1 = \lambda_2 = \dots = \lambda_k = 0$.
- They are **linearly dependent** when some other combination also gives $\mathbf{0}$, with at least one $\lambda_i$ not zero.

The word "only" carries the definition: that all zeros give $\mathbf{0}$ is true of every set, so it says nothing about the vectors.

Dependent means that one vector can be made from the others. If $\lambda_j$ is not zero in a combination that gives $\mathbf{0}$, divide by it and move the other terms across, and $x_j$ comes out as a linear combination of the rest. For example, $-2(1, 1) + 1(2, 2) = (0, 0)$ rearranges to $(2, 2) = 2(1, 1)$.

## Two pairs, worked the same way

Take $x_1 = (1, 1)$ with $x_2 = (2, 1)$, and then with $x_2 = (2, 2)$. The two pairs differ in one number. Before reading on, find numbers $\lambda_1, \lambda_2$, not both zero, that make $\lambda_1 (1, 1) + \lambda_2 (2, 2)$ equal to $(0, 0)$, then try the same for $(2, 1)$.

```figure
pair
Left: (1, 1) and (2, 1) point different ways, and their whole-number combinations, marked as dots, reach every whole-number point of the square. Right: (1, 1) and (2, 2) lie on one line, and every combination of them stays on that line.
```

Each component of the sum must be 0, so each pair gives a system of two equations in $\lambda_1$ and $\lambda_2$:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= 0 & \qquad \lambda_1 + 2\lambda_2 &= 0 \\
\lambda_1 + \lambda_2 &= 0 & \qquad \lambda_1 + 2\lambda_2 &= 0
\end{aligned}
$$

The first pair is on the left and the second on the right. The columns of each coefficient matrix are the two vectors, and the same row operation is run on both. (A pivot is the first non-zero entry of a row once the matrix is in echelon form, a staircase with zeros below each pivot: week 1, [post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).)

```figure
twopairs
The same step on both pairs. On the left, R2 − R1 leaves a pivot in each column. On the right, it leaves a zero row and no pivot in column 2. Drawn as lines (solid: first equation, dashed: second), the left pair crosses only at the origin, and the right pair is one line.
```

On the left, the second row says $-\lambda_2 = 0$ and the first then gives $\lambda_1 = 0$: only the trivial combination works, so $(1, 1)$ and $(2, 1)$ are independent. On the right, the second row says $0 = 0$, and $\lambda_2$ is a free variable (week 1, post 06): set $\lambda_2 = c$ for any real $c$, and the equation gives $\lambda_1 = -2c$. Every pair $(\lambda_1, \lambda_2) = (-2c, c)$ gives $\mathbf{0}$, such as $(-2, 1)$ with $c = 1$. So $(1, 1)$ and $(2, 2)$ are dependent.

The bottom row of the figure draws each equation as a line in the plane of $(\lambda_1, \lambda_2)$, with $\lambda_1$ across and $\lambda_2$ up. Both lines pass through the origin, because the right sides are 0. Lines that cross meet only there, so the trivial combination is the only one; one line drawn twice is a whole line of solutions. These are the cases of week 1 ([post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/)), less the case of no solution: $\lambda = 0$ always solves the system.

In the demo, drag the tip of either arrow, or tap where it should go. The dots are the combinations $\lambda_1 x_1 + \lambda_2 x_2$ with whole numbers from $-3$ to 3. Find a position where the dots fall onto one line.

```js canvas title="Two arrows and their combinations" size=340x420 hide-code
// Two arrows from the origin, x1 and x2, with tips on whole-number points.
// The dots are the combinations a*x1 + b*x2 for whole a, b from -3 to 3.
// When x1 and x2 lie on one line, every dot lands on that line, and the
// text below names a combination other than 0, 0 that gives (0, 0).
var U = { x: 1, y: 1 }, V = { x: 2, y: 1 };
var START_U = { x: 1, y: 1 }, START_V = { x: 2, y: 1 };
// Colours chosen for the dark canvas: x1 blue, x2 orange; the
// combinations are pale dots.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', BLUE = '#7895d8', ORANGE = '#f2a65a';
// The plot: x and y from -6 to 6, one unit = 26 px, origin in the middle.
var S = 26, OX = 170, OY = 190, LIM = 6;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }
// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function vec(p) { return '(' + fmt(p.x) + ', ' + fmt(p.y) + ')'; }
// Dependent when the two arrows lie on one line through the origin.
function dependent() { return U.x * V.y - U.y * V.x === 0; }
function gcd(a, b) { return b === 0 ? Math.abs(a) : gcd(b, a % b); }
// One combination other than 0, 0 that gives (0, 0), for a dependent pair,
// in whole numbers: -v*x1 + u*x2, where u, v are one component of x1, x2
// and u is not 0, divided by their greatest common divisor.
function relation() {
  if (U.x === 0 && U.y === 0) return '1·x1 + 0·x2 = (0, 0)';
  var u = U.x !== 0 ? U.x : U.y, v = U.x !== 0 ? V.x : V.y;
  var g = gcd(u, v) * (u < 0 ? -1 : 1);
  return fmt(-v / g) + '·x1 + ' + fmt(u / g) + '·x2 = (0, 0)';
}
function arrow(p, colour, name) {
  var x1 = X(p.x), y1 = Y(p.y);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.beginPath(); ctx.arc(x1, y1, 7, 0, Math.PI * 2); ctx.fill();
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + vec(p), name === 'x1' ? 16 : 180, 22);
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // Frame and axes.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(X(-LIM) + 0.5, Y(LIM) + 0.5, 2 * LIM * S - 1, 2 * LIM * S - 1);
  ctx.beginPath();
  ctx.moveTo(X(-LIM), Y(0)); ctx.lineTo(X(LIM), Y(0));
  ctx.moveTo(X(0), Y(-LIM)); ctx.lineTo(X(0), Y(LIM));
  ctx.stroke();
  // The combinations, clipped to the plot.
  ctx.save();
  ctx.beginPath(); ctx.rect(X(-LIM), Y(LIM), 2 * LIM * S, 2 * LIM * S); ctx.clip();
  var dep = dependent();
  if (dep && !(U.x === 0 && U.y === 0 && V.x === 0 && V.y === 0)) {
    // The one line every combination lies on, dashed.
    var d = (U.x !== 0 || U.y !== 0) ? U : V;
    ctx.strokeStyle = TEXT; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(X(-20 * d.x), Y(-20 * d.y)); ctx.lineTo(X(20 * d.x), Y(20 * d.y));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = DIM;
  for (var a = -3; a <= 3; a++) {
    for (var b = -3; b <= 3; b++) {
      var px = a * U.x + b * V.x, py = a * U.y + b * V.y;
      ctx.beginPath(); ctx.arc(X(px), Y(py), 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  arrow(U, BLUE, 'x1');
  arrow(V, ORANGE, 'x2');
  // What the arrows are, in words.
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  var zero = U.x === 0 && U.y === 0 && V.x === 0 && V.y === 0;
  if (dep) {
    ctx.fillText(zero ? 'dependent: one point' : 'dependent: one line', 16, 368);
    ctx.fillStyle = DIM;
    ctx.fillText(relation(), 16, 390);
  } else {
    ctx.fillText('independent: whole plane', 16, 368);
    ctx.fillStyle = DIM;
    ctx.fillText('only 0·x1 + 0·x2 = (0, 0)', 16, 390);
  }
  ctx.fillText('tap or drag to move a tip', 16, 412);
  ctx.fillStyle = TEXT;
  ctx.fillText('reset', 280, 412);
}
// The word "reset", with a hit area of at least 44 by 44.
function onReset(pos) { return pos.x >= 250 && pos.y >= 380; }
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The whole-number point under the pointer, kept inside the plot.
function snap(pos) {
  var gx = Math.round((pos.x - OX) / S), gy = Math.round((OY - pos.y) / S);
  return { x: Math.max(-LIM, Math.min(LIM, gx)), y: Math.max(-LIM, Math.min(LIM, gy)) };
}
function inPlot(pos) {
  return pos.x >= X(-LIM) - 10 && pos.x <= X(LIM) + 10 && pos.y >= Y(LIM) - 10 && pos.y <= Y(-LIM) + 10;
}
// The tip nearer the pointer is the one that moves.
function nearer(pos) {
  var du = Math.hypot(pos.x - X(U.x), pos.y - Y(U.y));
  var dv = Math.hypot(pos.x - X(V.x), pos.y - Y(V.y));
  return du <= dv ? U : V;
}
var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onReset(pos)) {
    e.preventDefault();
    U.x = START_U.x; U.y = START_U.y; V.x = START_V.x; V.y = START_V.y;
    draw();
    return;
  }
  if (!inPlot(pos)) return;
  e.preventDefault();
  dragging = nearer(pos);
  var p = snap(pos);
  dragging.x = p.x; dragging.y = p.y;
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var p = snap(getPos(e));
  dragging.x = p.x; dragging.y = p.y;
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

With all real numbers in place of whole ones, the combinations of two arrows that point different ways fill the plane, and those of two arrows on one line stay on that line. [Post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of this week names the set of all combinations: the span.

## Testing with row reduction

With more vectors, writing out the equations by hand gets long. Put the vectors side by side as the columns of a matrix $A$, and the combination becomes a matrix product:

$$
\lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k = A\lambda
$$

where $\lambda$ is the column of the numbers $\lambda_1$ to $\lambda_k$. So the question "which combinations give $\mathbf{0}$" is the homogeneous system $A\lambda = \mathbf{0}$, and the trivial combination is its trivial solution (week 1, [post 10](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)). Gaussian elimination solves it ([post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). In the echelon form:

- each pivot column is independent of the pivot columns before it;
- each non-pivot column is a linear combination of the pivot columns to its left; it needs no others.

Row operations change the numbers in the columns, but they do not change the solutions of $A\lambda = \mathbf{0}$. So a combination that gives $\mathbf{0}$ in the reduced matrix gives $\mathbf{0}$ with the same numbers in the original matrix, and the other way round.

## Back to the data set

The data set from the start is the matrix with the features as columns. One row operation brings it to echelon form.

```figure
ex3
R2 − 2R1 in place of R2 gives the echelon form, with pivots in columns 1 and 3. Column 2 has no pivot, and it is twice column 1 in both matrices.
```

Column 2 has only column 1 to its left, so it must be a multiple of column 1, in the reduced matrix and in the original. Written as a combination that gives $\mathbf{0}$, this is $2 c_1 - c_2 + 0 c_3 = \mathbf{0}$, where $c_1, c_2, c_3$ are the columns. Columns 1 and 3 are independent, and column 2 is a combination of column 1, so feature 2 can be dropped: features 1 and 3 carry everything in this data set.

The relation was found in the reduced matrix and then used in the original one. Why does it still hold there?

> **Answers.**
>
> It says that $\lambda = (2, -1, 0)$ solves $A\lambda = \mathbf{0}$, and a row operation never changes the solutions of a system.

## Three vectors in four dimensions

The same test works for vectors of any size. Here are three vectors in $\mathbb{R}^4$, and a second set that differs from it in one number, the third entry of $x_3$:

$$
x_1 = \begin{bmatrix} 1 \\ 1 \\ 2 \\ 0 \end{bmatrix}, \quad
x_2 = \begin{bmatrix} 2 \\ 3 \\ 4 \\ 1 \end{bmatrix}, \quad
x_3 = \begin{bmatrix} 1 \\ 2 \\ 3 \\ 1 \end{bmatrix} \text{ or } \begin{bmatrix} 1 \\ 2 \\ 2 \\ 1 \end{bmatrix}
$$

Each set goes into a $4 \times 3$ matrix, one vector per column, and both are reduced with the same row operations. Before looking at the last panel, say at which step the two sets first differ.

```figure
ex4
The same two steps on both sets. On the left, three pivots form a staircase, so all three columns are pivot columns. On the right, column 3 has no pivot, and it equals column 2 minus column 1.
```

> **Answers.**
>
> At step 1: $R_3 - 2R_1$ leaves $(0, 0, 1)$ on the left and a zero row on the right.

On the left every column is a pivot column, so $x_1, x_2, x_3$ are independent. The zero fourth row does not matter: it says the four rows are dependent, and the question is about the columns.

On the right, column 3 has no pivot, so the third vector depends on the first two. In the reduced matrix $(1, 1, 0, 0)$ is $-1 \cdot (1, 0, 0, 0)$ plus $1 \cdot (2, 1, 0, 0)$, and the same numbers in the original: $x_3 = -x_1 + x_2$, since $-(1, 1, 2, 0) + (2, 3, 4, 1)$ is $(1, 2, 2, 1)$. Dropping $x_3$ leaves $x_1, x_2$, two pivot columns, which are independent.

## The test, step by step

To decide whether vectors $x_1$ to $x_k$ are linearly independent:

1. Write $x_1$ as the first column of a matrix, $x_2$ as the second, and so on to $x_k$.
2. Reduce the matrix to echelon form with row operations.
3. Mark the pivot columns.
4. If every column is a pivot column, the vectors are independent. If any column is not, they are dependent.

The same steps in code, with each part named after the step it does. It works in floating-point numbers, so with any data that is not whole numbers the test "is this entry zero" needs a small tolerance, such as `Math.abs(x) > 1e-9`.

```js
// Step 1: the vectors become the columns of a matrix (an array of rows).
function asColumns(vectors) {
  return vectors[0].map((_, r) => vectors.map(v => v[r]));
}

// Steps 2 and 3: reduce to echelon form, noting each pivot column.
function pivotColumns(rows) {
  const m = rows.map(row => row.slice());   // work on a copy
  const pivots = [];
  let r = 0;                                 // the row the next pivot goes in
  for (let c = 0; c < m[0].length && r < m.length; c++) {
    const p = m.findIndex((row, i) => i >= r && row[c] !== 0);
    if (p === -1) continue;                  // no pivot here: column c is free
    [m[r], m[p]] = [m[p], m[r]];             // swap the pivot row up
    for (let i = r + 1; i < m.length; i++) { // clear the entries below it
      const f = m[i][c] / m[r][c];
      m[i] = m[i].map((x, j) => x - f * m[r][j]);
    }
    pivots.push(c);
    r++;
  }
  return pivots;
}

// Step 4: independent when every column is a pivot column.
function independent(vectors) {
  return pivotColumns(asColumns(vectors)).length === vectors.length;
}

independent([[1, 1, 2, 0], [2, 3, 4, 1], [1, 2, 3, 1]]); // true
independent([[1, 1, 2, 0], [2, 3, 4, 1], [1, 2, 2, 1]]); // false
```

## Vectors built from independent vectors

In general, $m$ new vectors are built from $k$ vectors $b_1, \dots, b_k$ already known to be independent, each new vector with its own numbers. Here $k = m = 4$:

$$
\begin{aligned}
x_1 &= b_1 - 2b_2 + b_3 - b_4 \\
x_2 &= -4b_1 - 2b_2 + 4b_4 \\
x_3 &= 2b_1 + 3b_2 - b_3 - 3b_4 \\
x_4 &= 17b_1 - 10b_2 + 11b_3 + b_4
\end{aligned}
$$

The $b$'s themselves are never written out, so the test runs on the numbers in front of them. Each $x_j$ gives one column: its four numbers, in the order $b_1, b_2, b_3, b_4$, with 0 for a missing $b$ (there is no $b_3$ in $x_2$).

```figure
built
The numbers in front of the b's become the columns of A. Three steps reach echelon form: three pivots, and no pivot in column 4.
```

Step 2 multiplies row 3 by 5 and then adds twice row 2: two allowed row operations done at once, which keeps fractions out. Column 4 has no pivot, so $x_1$ to $x_4$ are dependent. To find the numbers, set the free $\lambda_4 = 1$ and solve the rows of the echelon form from the bottom up:

$$
\begin{aligned}
-\lambda_3 + 18 &= 0 \\
-10\lambda_2 + 7 \cdot 18 + 24 &= 0 \\
\lambda_1 - 4 \cdot 15 + 2 \cdot 18 + 17 &= 0
\end{aligned}
$$

The rows give $\lambda_3 = 18$, then $\lambda_2 = 15$, then $\lambda_1 = 7$, so

$$
7x_1 + 15x_2 + 18x_3 + x_4 = \mathbf{0}
$$

is a combination with numbers not all zero that gives $\mathbf{0}$.

Leaving out the $b$'s is allowed for this reason. A combination of the $x$'s is a combination of the $b$'s, and because the $b$'s are independent, that is $\mathbf{0}$ only when the number in front of each $b$ is 0. Those four numbers are exactly the four rows of $A\lambda$, so the $x$'s combine to $\mathbf{0}$ exactly when the columns of $A$ do.

## Rank, and why too many vectors are always dependent

The **rank** of a matrix $A$, written $\rho(A)$ (said "rho of A"; some books write $\operatorname{rk}(A)$), is the number of pivot columns of its echelon form (week 1, [post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). Each pivot sits in its own row, so this is also the number of non-zero rows of the echelon form (the rows of the original matrix may all be non-zero). In the matrix $A$ just above, the rank is 3.

A pivot needs a row and a column of its own, so for an $m \times n$ matrix (m rows, n columns)

$$
\rho(A) \le \min(m, n)
$$

where $\min(m, n)$ is the smaller of the two numbers. A $10 \times 5$ matrix has rank 5 or less, and a $2 \times 3$ matrix has rank 2 or less.

For the test of independence, put the vectors as columns. The rank against the number of columns decides it:

- rank equal to the number of columns: every column is a pivot column, $A\lambda = \mathbf{0}$ has only the trivial solution, and the vectors are independent;
- rank less than the number of columns: there is a free variable, $A\lambda = \mathbf{0}$ has infinitely many solutions, and the vectors are dependent.

```figure
wide
A matrix with 3 rows and 5 columns. Each pivot takes its own row, so there are at most 3 pivots, and at least 2 of the 5 columns have none.
```

This gives a rule that needs no working. If $m$ vectors are built as combinations of $k$ independent vectors and $m > k$, the matrix of their numbers has $k$ rows and $m$ columns. It has at most $k$ pivots, fewer than its $m$ columns, so some column has no pivot and the $m$ vectors are dependent. The same argument works directly in $\mathbb{R}^n$: more than $n$ vectors of $\mathbb{R}^n$, put as columns, make a matrix with $n$ rows and more than $n$ columns, so some column has no pivot. Three vectors in the plane, or five in $\mathbb{R}^4$, are always dependent.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $x_1, \dots, x_k$ | "x one" to "x k" | the $k$ vectors being tested |
| $\lambda_1, \dots, \lambda_k$ | "lambda one" | the numbers that multiply them |
| $\mathbf{0}$ | "the zero vector" | the vector with every component 0 |
| $b_1, \dots, b_k$ | "b one" | $k$ independent vectors that $m$ new vectors are built from |
| $c_1, c_2, c_3$ | "c one" | the columns of a matrix |
| $\rho(A)$ | "rho of A" | the rank of $A$ |
| $m \times n$ | "m by n" | a matrix with $m$ rows and $n$ columns |
| $\min(m, n)$ | "min of m and n" | the smaller of $m$ and $n$ |

## What to remember

- A linear combination multiplies each vector by a number and adds the results.
- Vectors are independent when the only combination that gives $\mathbf{0}$ is the one with every number 0. Otherwise they are dependent, and at least one of them is a combination of the others.
- In a data set, a column that is a combination of other columns is a redundant feature.
- To test: put the vectors as columns, reduce to echelon form, and look for a column with no pivot. All pivot columns means independent.
- A non-pivot column is a combination of the pivot columns to its left, with the same numbers in the reduced and the original matrix.
- A zero row in the echelon form says nothing about the columns' independence.
- Rank is the number of pivots, at most the smaller of the numbers of rows and columns. More than $n$ vectors in $\mathbb{R}^n$ are always dependent.

## Test yourself

1. Which of these sets are independent? (a) $(1, 0), (0, 1)$. (b) $(1, 2), (2, 4)$. (c) $(3, 1)$ alone. (d) $(0, 0), (1, 3)$. (e) $(1, 2), (3, 4), (5, 6)$.
2. Test $(1, 0, 1), (0, 1, 1), (1, 1, 2)$ by row reduction. If they are dependent, write a combination with numbers not all zero that gives $\mathbf{0}$.
3. Find the error: "No two of $(1, 0), (0, 1), (1, 1)$ are multiples of each other, so the three are independent."
4. Draw two arrows in the plane whose combinations fill the plane, and two whose combinations stay on one line. Mark one combination of each.
5. A data set has 4 features and 3 rows. Without any working, say whether its 4 columns can be independent, and why.
6. From week 1: what is the rank of $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$, and is it in echelon form?

> **Answers.**
>
> 1. (a) Independent. (b) Dependent: $(2, 4) = 2(1, 2)$. (c) Independent: $\lambda(3, 1) = (0, 0)$ only for $\lambda = 0$. (d) Dependent: $1 \cdot (0, 0) + 0 \cdot (1, 3) = (0, 0)$, so any set that holds $\mathbf{0}$ is dependent. (e) Dependent: three vectors in $\mathbb{R}^2$.
> 2. As columns, $R_3 \to R_3 - R_1$ gives row 3 as $(0, 1, 1)$, and $R_3 \to R_3 - R_2$ makes it zero. Column 3 has no pivot, and $x_3 = x_1 + x_2$, so $x_1 + x_2 - x_3 = \mathbf{0}$: dependent.
> 3. Checking pairs is not enough. $(1, 1) = (1, 0) + (0, 1)$, so $(1, 0) + (0, 1) - (1, 1) = \mathbf{0}$ and the three are dependent; they are also three vectors in $\mathbb{R}^2$.
> 4. Any two arrows that point different ways, such as $(1, 1)$ and $(2, 1)$, fill the plane; any two on one line through the origin, such as $(1, 1)$ and $(2, 2)$, stay on it.
> 5. No. Each column has 3 numbers, so the matrix is $3 \times 4$, its rank is at most 3, and at least one of the 4 columns has no pivot. The features are dependent.
> 6. Rank 2: it is in echelon form, with pivots 1 and 3 in columns 1 and 3, and two non-zero rows.

## Figures

```html figure=combo
<svg viewBox="0 0 300 130" role="img" aria-label="Two linear combinations of x1 equals (1, 1) and x2 equals (2, 1), drawn as arrows joined tip to tail. One times x1 plus one times x2 ends at (3, 2). Two times x1 minus one times x2 ends at (0, 1).">
  <style>.combo-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .combo-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .combo-r { fill: none; stroke: var(--accent); stroke-width: 1.5; } .combo-pt { fill: var(--accent); }</style>
  <defs><marker id="combo-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">1·x<tspan dy="3">1</tspan><tspan dy="-3"> + 1·x</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M23 112 H146 M38 124 V34"/>
  <path class="fig-line" d="M68 112 v3 M98 112 v3 M128 112 v3 M38 82 h-3 M38 52 h-3"/>
  <path class="combo-a" d="M38 112 L68 82" marker-end="url(#combo-arrow)"/>
  <path class="combo-b" d="M68 82 L128 52" marker-end="url(#combo-arrow)"/>
  <path class="combo-r" d="M38 112 L128 52"/>
  <circle class="combo-pt" cx="128" cy="52" r="3.5"/>
  <text class="fig-note" x="49" y="93" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="98" y="81" text-anchor="start">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="122" y="46" text-anchor="end">(3, 2)</text>
  <text class="fig-text" x="158" y="18">2·x<tspan dy="3">1</tspan><tspan dy="-3"> − 1·x</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M173 112 H296 M188 124 V34"/>
  <path class="fig-line" d="M218 112 v3 M248 112 v3 M278 112 v3 M188 82 h-3 M188 52 h-3"/>
  <path class="combo-a" d="M188 112 L248 52" marker-end="url(#combo-arrow)"/>
  <path class="combo-b" d="M248 52 L188 82" marker-end="url(#combo-arrow)"/>
  <path class="combo-r" d="M188 112 L188 82"/>
  <circle class="combo-pt" cx="188" cy="82" r="3.5"/>
  <text class="fig-note" x="226" y="86">2x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="200" y="60">−x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="183" y="79" text-anchor="end">(0, 1)</text>
</svg>
```

```html figure=pair
<svg viewBox="0 0 300 182" role="img" aria-label="Two panels on the same axes from minus 3 to 3. Left: x1 equals (1, 1) and x2 equals (2, 1) point different ways, and the dots marking their whole-number combinations spread over the whole square. Right: x1 equals (1, 1) and x2 equals (2, 2) lie on one line, and every dot lies on that line.">
  <style>.pair-dot { fill: var(--accent); } .pair-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .pair-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <defs><marker id="pair-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 1)</tspan></text>
  <path class="fig-line" d="M15 93 H141 M78 156 V30"/>
  <circle class="pair-dot" cx="15" cy="30" r="2"/>
  <circle class="pair-dot" cx="36" cy="30" r="2"/>
  <circle class="pair-dot" cx="57" cy="30" r="2"/>
  <circle class="pair-dot" cx="78" cy="30" r="2"/>
  <circle class="pair-dot" cx="99" cy="30" r="2"/>
  <circle class="pair-dot" cx="120" cy="30" r="2"/>
  <circle class="pair-dot" cx="141" cy="30" r="2"/>
  <circle class="pair-dot" cx="15" cy="51" r="2"/>
  <circle class="pair-dot" cx="36" cy="51" r="2"/>
  <circle class="pair-dot" cx="57" cy="51" r="2"/>
  <circle class="pair-dot" cx="78" cy="51" r="2"/>
  <circle class="pair-dot" cx="99" cy="51" r="2"/>
  <circle class="pair-dot" cx="120" cy="51" r="2"/>
  <circle class="pair-dot" cx="141" cy="51" r="2"/>
  <circle class="pair-dot" cx="15" cy="72" r="2"/>
  <circle class="pair-dot" cx="36" cy="72" r="2"/>
  <circle class="pair-dot" cx="57" cy="72" r="2"/>
  <circle class="pair-dot" cx="78" cy="72" r="2"/>
  <circle class="pair-dot" cx="99" cy="72" r="2"/>
  <circle class="pair-dot" cx="120" cy="72" r="2"/>
  <circle class="pair-dot" cx="141" cy="72" r="2"/>
  <circle class="pair-dot" cx="15" cy="93" r="2"/>
  <circle class="pair-dot" cx="36" cy="93" r="2"/>
  <circle class="pair-dot" cx="57" cy="93" r="2"/>
  <circle class="pair-dot" cx="78" cy="93" r="2"/>
  <circle class="pair-dot" cx="99" cy="93" r="2"/>
  <circle class="pair-dot" cx="120" cy="93" r="2"/>
  <circle class="pair-dot" cx="141" cy="93" r="2"/>
  <circle class="pair-dot" cx="15" cy="114" r="2"/>
  <circle class="pair-dot" cx="36" cy="114" r="2"/>
  <circle class="pair-dot" cx="57" cy="114" r="2"/>
  <circle class="pair-dot" cx="78" cy="114" r="2"/>
  <circle class="pair-dot" cx="99" cy="114" r="2"/>
  <circle class="pair-dot" cx="120" cy="114" r="2"/>
  <circle class="pair-dot" cx="141" cy="114" r="2"/>
  <circle class="pair-dot" cx="15" cy="135" r="2"/>
  <circle class="pair-dot" cx="36" cy="135" r="2"/>
  <circle class="pair-dot" cx="57" cy="135" r="2"/>
  <circle class="pair-dot" cx="78" cy="135" r="2"/>
  <circle class="pair-dot" cx="99" cy="135" r="2"/>
  <circle class="pair-dot" cx="120" cy="135" r="2"/>
  <circle class="pair-dot" cx="141" cy="135" r="2"/>
  <circle class="pair-dot" cx="15" cy="156" r="2"/>
  <circle class="pair-dot" cx="36" cy="156" r="2"/>
  <circle class="pair-dot" cx="57" cy="156" r="2"/>
  <circle class="pair-dot" cx="78" cy="156" r="2"/>
  <circle class="pair-dot" cx="99" cy="156" r="2"/>
  <circle class="pair-dot" cx="120" cy="156" r="2"/>
  <circle class="pair-dot" cx="141" cy="156" r="2"/>
  <path class="pair-b" d="M78 93 L120 72" marker-end="url(#pair-arrow)"/>
  <path class="pair-a" d="M78 93 L99 72" marker-end="url(#pair-arrow)"/>
  <text class="fig-note" x="93" y="68" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="126" y="84">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="78" y="174" text-anchor="middle">whole plane</text>
  <text class="fig-text" x="156" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 2)</tspan></text>
  <path class="fig-line" d="M163 93 H289 M226 156 V30"/>
  <circle class="pair-dot" cx="163" cy="156" r="2"/>
  <circle class="pair-dot" cx="184" cy="135" r="2"/>
  <circle class="pair-dot" cx="205" cy="114" r="2"/>
  <circle class="pair-dot" cx="226" cy="93" r="2"/>
  <circle class="pair-dot" cx="247" cy="72" r="2"/>
  <circle class="pair-dot" cx="268" cy="51" r="2"/>
  <circle class="pair-dot" cx="289" cy="30" r="2"/>
  <path class="pair-b" d="M226 93 L268 51" marker-end="url(#pair-arrow)"/>
  <path class="pair-a" d="M226 93 L247 72" marker-end="url(#pair-arrow)"/>
  <text class="fig-note" x="241" y="68" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="274" y="63">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="226" y="174" text-anchor="middle">one line</text>
</svg>
```

```html figure=twopairs
<svg viewBox="0 0 300 322" role="img" aria-label="The same steps on two pairs. For x2 equals (2, 1) the matrix with rows 1, 2 and 1, 1 becomes rows 1, 2 and 0, minus 1 after row 2 minus row 1: two pivots. Its two equations are two lines crossing only at the origin. For x2 equals (2, 2) the matrix with rows 1, 2 and 1, 2 becomes rows 1, 2 and 0, 0: one pivot, and column 2 is free. Its two equations are one line, with (minus 2, 1) marked on it.">
  <style>.twopairs-new { fill: var(--surface); } .twopairs-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .twopairs-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twopairs-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .twopairs-pt { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 1)</tspan></text>
  <text class="fig-text" x="158" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 2)</tspan></text>
  <text class="fig-note" x="8" y="40">1  x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> as columns</tspan></text>
  <path class="fig-line" d="M43 48 H38 V84 H43 M93 48 H98 V84 H93"/>
  <text class="fig-text" x="55" y="62" text-anchor="middle">1</text>
  <text class="fig-text" x="81" y="62" text-anchor="middle">2</text>
  <text class="fig-text" x="55" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="81" y="77" text-anchor="middle">1</text>
  <path class="fig-line" d="M193 48 H188 V84 H193 M243 48 H248 V84 H243"/>
  <text class="fig-text" x="205" y="62" text-anchor="middle">1</text>
  <text class="fig-text" x="231" y="62" text-anchor="middle">2</text>
  <text class="fig-text" x="205" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="231" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M8 96 H292"/>
  <text class="fig-note" x="8" y="114">2  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <rect class="twopairs-new" x="41" y="140" width="54" height="15" rx="3" pointer-events="none"/>
  <rect class="twopairs-piv" x="45" y="125.5" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="twopairs-piv" x="71" y="140.5" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M43 122 H38 V158 H43 M93 122 H98 V158 H93"/>
  <text class="fig-text" x="55" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="81" y="136" text-anchor="middle">2</text>
  <text class="fig-text" x="55" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="81" y="151" text-anchor="middle">−1</text>
  <rect class="twopairs-new" x="191" y="140" width="54" height="15" rx="3" pointer-events="none"/>
  <rect class="twopairs-piv" x="195" y="125.5" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M193 122 H188 V158 H193 M243 122 H248 V158 H243"/>
  <text class="fig-text" x="205" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="231" y="136" text-anchor="middle">2</text>
  <text class="fig-text" x="205" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="231" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="180">2 pivots</text>
  <text class="fig-text" x="158" y="180">1 pivot</text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-note" x="8" y="210">3  the two equations as lines</text>
  <path class="fig-line" d="M12 258 H138 M75 297.6 V218.4"/>
  <path class="twopairs-a" d="M12 226.5 L138 289.5"/>
  <path class="twopairs-b" d="M35.4 218.4 L114.6 297.6"/>
  <circle class="twopairs-pt" cx="75" cy="258" r="3.5"/>
  <text class="fig-text" x="75" y="314" text-anchor="middle">only (0, 0)</text>
  <path class="fig-line" d="M162 258 H288 M225 297.6 V218.4"/>
  <path class="twopairs-a" d="M162 226.5 L288 289.5"/>
  <path class="twopairs-b" d="M162 226.5 L288 289.5"/>
  <circle class="twopairs-pt" cx="189" cy="240" r="3.5"/>
  <circle class="twopairs-pt" cx="225" cy="258" r="3.5"/>
  <circle class="twopairs-pt" cx="261" cy="276" r="3.5"/>
  <text class="fig-note" x="191" y="232" text-anchor="middle">(−2, 1)</text>
  <text class="fig-text" x="225" y="314" text-anchor="middle">every (−2c, c)</text>
</svg>
```

```html figure=ex3
<svg viewBox="0 0 300 146" role="img" aria-label="The matrix with rows 1, 2, 3 and 2, 4, 4. Row 2 minus 2 times row 1 gives rows 1, 2, 3 and 0, 0, minus 2. The pivots are in columns 1 and 3. Column 2 is twice column 1: (2, 4) equals 2 times (1, 2) in the original, and (2, 0) equals 2 times (1, 0) in the echelon form.">
  <style>.ex3-new { fill: var(--surface); } .ex3-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ex3-col { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-note" x="24" y="18">original</text>
  <text class="fig-note" x="190" y="18">echelon form</text>
  <rect class="ex3-col" x="54" y="29" width="26" height="34" rx="3" pointer-events="none"/>
  <rect class="ex3-col" x="220" y="29" width="26" height="34" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M29 28 H24 V64 H29 M105 28 H110 V64 H105"/>
  <text class="fig-text" x="41" y="42" text-anchor="middle">1</text>
  <text class="fig-text" x="67" y="42" text-anchor="middle">2</text>
  <text class="fig-text" x="93" y="42" text-anchor="middle">3</text>
  <text class="fig-text" x="41" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="67" y="57" text-anchor="middle">4</text>
  <text class="fig-text" x="93" y="57" text-anchor="middle">4</text>
  <rect class="ex3-new" x="193" y="46" width="80" height="15" rx="3" pointer-events="none"/>
  <rect class="ex3-piv" x="197" y="31.5" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex3-piv" x="249" y="46.5" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 28 H190 V64 H195 M271 28 H276 V64 H271"/>
  <text class="fig-text" x="207" y="42" text-anchor="middle">1</text>
  <text class="fig-text" x="233" y="42" text-anchor="middle">2</text>
  <text class="fig-text" x="259" y="42" text-anchor="middle">3</text>
  <text class="fig-text" x="207" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="233" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="259" y="57" text-anchor="middle">−2</text>
  <text class="fig-note" x="148" y="40" text-anchor="middle">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <defs><marker id="ex3-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M118 48 H182" marker-end="url(#ex3-arrow)"/>
  <text class="fig-note" x="190" y="84">pivots in columns 1, 3</text>
  <path class="fig-line" d="M8 96 H292"/>
  <text class="fig-text" x="8" y="114">column 2 = 2 × column 1</text>
  <text class="fig-note" x="8" y="136">(2, 4) = 2·(1, 2)</text>
  <text class="fig-note" x="158" y="136">(2, 0) = 2·(1, 0)</text>
</svg>
```

```html figure=ex4
<svg viewBox="0 0 300 340" role="img" aria-label="Two 4 by 3 matrices reduced side by side; they differ only in the third entry of column 3, 3 on the left and 2 on the right. Step 1, row 2 minus row 1 and row 3 minus 2 times row 1, gives row 3 as 0, 0, 1 on the left and all zeros on the right. Step 2, row 4 minus row 2, makes row 4 zero in both. The left has pivots in all three columns and is independent; the right has pivots in columns 1 and 2 only, and column 3 equals column 2 minus column 1.">
  <style>.ex4-new { fill: var(--surface); } .ex4-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ex4-diff { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="16">x<tspan dy="3">3</tspan><tspan dy="-3"> = (1, 2, 3, 1)</tspan></text>
  <text class="fig-text" x="158" y="16">x<tspan dy="3">3</tspan><tspan dy="-3"> = (1, 2, 2, 1)</tspan></text>
  <text class="fig-note" x="8" y="34">start</text>
  <rect class="ex4-diff" x="94" y="73" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M45 42 H40 V104 H45 M115 42 H120 V104 H115"/>
  <text class="fig-text" x="56" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="70" text-anchor="middle">3</text>
  <text class="fig-text" x="104" y="70" text-anchor="middle">2</text>
  <text class="fig-text" x="56" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="80" y="84" text-anchor="middle">4</text>
  <text class="fig-text" x="104" y="84" text-anchor="middle">3</text>
  <text class="fig-text" x="56" y="98" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="98" text-anchor="middle">1</text>
  <rect class="ex4-diff" x="244" y="73" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 42 H190 V104 H195 M265 42 H270 V104 H265"/>
  <text class="fig-text" x="206" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="254" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="70" text-anchor="middle">3</text>
  <text class="fig-text" x="254" y="70" text-anchor="middle">2</text>
  <text class="fig-text" x="206" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="230" y="84" text-anchor="middle">4</text>
  <text class="fig-text" x="254" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="206" y="98" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="98" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="124">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  R</tspan><tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <rect class="ex4-new" x="43" y="149" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-new" x="43" y="163" width="74" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M45 132 H40 V194 H45 M115 132 H120 V194 H115"/>
  <text class="fig-text" x="56" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="174" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="188" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="188" text-anchor="middle">1</text>
  <rect class="ex4-new" x="193" y="149" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-new" x="193" y="163" width="74" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 132 H190 V194 H195 M265 132 H270 V194 H265"/>
  <text class="fig-text" x="206" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="146" text-anchor="middle">2</text>
  <text class="fig-text" x="254" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="254" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="206" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="188" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="188" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 194 H292"/>
  <text class="fig-note" x="8" y="214">2  R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan></text>
  <rect class="ex4-new" x="43" y="267" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="46" y="225" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="70" y="239" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="94" y="253" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M45 222 H40 V284 H45 M115 222 H120 V284 H115"/>
  <text class="fig-text" x="56" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="236" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="250" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="264" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="278" text-anchor="middle">0</text>
  <rect class="ex4-new" x="193" y="267" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="196" y="225" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="220" y="239" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 222 H190 V284 H195 M265 222 H270 V284 H265"/>
  <text class="fig-text" x="206" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="236" text-anchor="middle">2</text>
  <text class="fig-text" x="254" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="250" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="254" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="206" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="254" y="278" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 296 H292"/>
  <text class="fig-text" x="8" y="314">3 pivots: independent</text>
  <text class="fig-text" x="158" y="314">2 pivots: dependent</text>
  <text class="fig-note" x="158" y="332">c<tspan dy="3">3</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">1</tspan></text>
</svg>
```

```html figure=built
<svg viewBox="0 0 300 326" role="img" aria-label="The matrix A with columns (1, minus 2, 1, minus 1), (minus 4, minus 2, 0, 4), (2, 3, minus 1, minus 3) and (17, minus 10, 11, 1). Step 1 clears column 1 below the first pivot. Step 2, row 3 becomes 5 times row 3 plus 2 times row 2, which is 0, 0, minus 1, 18. Step 3, row 4 minus row 3, gives a zero row. Pivots are in columns 1, 2 and 3, none in column 4.">
  <style>.built-new { fill: var(--surface); } .built-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="25" y="16" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="51" y="16" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="77" y="16" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="103" y="16" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <path class="fig-line" d="M13 24 H8 V86 H13 M115 24 H120 V86 H115"/>
  <text class="fig-text" x="25" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="38" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="38" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="38" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="52" text-anchor="middle">−2</text>
  <text class="fig-text" x="51" y="52" text-anchor="middle">−2</text>
  <text class="fig-text" x="77" y="52" text-anchor="middle">3</text>
  <text class="fig-text" x="103" y="52" text-anchor="middle">−10</text>
  <text class="fig-text" x="25" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="66" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="66" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="66" text-anchor="middle">11</text>
  <text class="fig-text" x="25" y="80" text-anchor="middle">−1</text>
  <text class="fig-text" x="51" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="77" y="80" text-anchor="middle">−3</text>
  <text class="fig-text" x="103" y="80" text-anchor="middle">1</text>
  <text class="fig-text" x="136" y="42">A</text>
  <text class="fig-note" x="136" y="59">one column per x</text>
  <path class="fig-line" d="M8 94 H292"/>
  <rect class="built-new" x="11" y="119" width="106" height="14" rx="3" pointer-events="none"/>
  <rect class="built-new" x="11" y="133" width="106" height="14" rx="3" pointer-events="none"/>
  <rect class="built-new" x="11" y="147" width="106" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M13 102 H8 V164 H13 M115 102 H120 V164 H115"/>
  <text class="fig-text" x="25" y="116" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="116" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="116" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="116" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="130" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="130" text-anchor="middle">−10</text>
  <text class="fig-text" x="77" y="130" text-anchor="middle">7</text>
  <text class="fig-text" x="103" y="130" text-anchor="middle">24</text>
  <text class="fig-text" x="25" y="144" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="144" text-anchor="middle">4</text>
  <text class="fig-text" x="77" y="144" text-anchor="middle">−3</text>
  <text class="fig-text" x="103" y="144" text-anchor="middle">−6</text>
  <text class="fig-text" x="25" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="158" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="158" text-anchor="middle">18</text>
  <text class="fig-text" x="136" y="120">1  clear column 1</text>
  <text class="fig-note" x="136" y="137">R<tspan dy="3">2</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  R</tspan><tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="136" y="153">R<tspan dy="3">4</tspan><tspan dy="-3"> + R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 172 H292"/>
  <rect class="built-new" x="11" y="211" width="106" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M13 180 H8 V242 H13 M115 180 H120 V242 H115"/>
  <text class="fig-text" x="25" y="194" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="194" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="194" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="194" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="208" text-anchor="middle">−10</text>
  <text class="fig-text" x="77" y="208" text-anchor="middle">7</text>
  <text class="fig-text" x="103" y="208" text-anchor="middle">24</text>
  <text class="fig-text" x="25" y="222" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="222" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="222" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="222" text-anchor="middle">18</text>
  <text class="fig-text" x="25" y="236" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="236" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="236" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="236" text-anchor="middle">18</text>
  <text class="fig-text" x="136" y="198">2  new R<tspan dy="3">3</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="136" y="215">5R<tspan dy="3">3</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 250 H292"/>
  <rect class="built-new" x="11" y="303" width="106" height="14" rx="3" pointer-events="none"/>
  <rect class="built-piv" x="15" y="261" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="built-piv" x="41" y="275" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="built-piv" x="67" y="289" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M13 258 H8 V320 H13 M115 258 H120 V320 H115"/>
  <text class="fig-text" x="25" y="272" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="272" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="272" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="272" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="286" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="286" text-anchor="middle">−10</text>
  <text class="fig-text" x="77" y="286" text-anchor="middle">7</text>
  <text class="fig-text" x="103" y="286" text-anchor="middle">24</text>
  <text class="fig-text" x="25" y="300" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="300" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="300" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="300" text-anchor="middle">18</text>
  <text class="fig-text" x="25" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="103" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="136" y="276">3  R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">3</tspan></text>
  <text class="fig-note" x="136" y="293">no pivot in column 4</text>
</svg>
```

```html figure=wide
<svg viewBox="0 0 300 154" role="img" aria-label="A matrix in echelon form with 3 rows and 5 columns. Its pivots are in columns 1, 2 and 4, one in each row. Columns 3 and 5 have no pivot. With 3 rows there are at most 3 pivots, so at least 2 of the 5 columns have none.">
  <style>.wide-piv { fill: var(--surface); stroke: var(--accent); } .wide-cell { fill: none; stroke: var(--line); }</style>
  <text class="fig-note" x="170" y="18" text-anchor="middle">5 columns</text>
  <text class="fig-note" x="8" y="68">3 rows</text>
  <rect class="wide-piv" x="62" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="82" y="44" text-anchor="middle">2</text>
  <rect class="wide-cell" x="106" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="126" y="44" text-anchor="middle">1</text>
  <rect class="wide-cell" x="150" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="170" y="44" text-anchor="middle">4</text>
  <rect class="wide-cell" x="194" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="214" y="44" text-anchor="middle">0</text>
  <rect class="wide-cell" x="238" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="258" y="44" text-anchor="middle">3</text>
  <rect class="wide-cell" x="62" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="82" y="68" text-anchor="middle">0</text>
  <rect class="wide-piv" x="106" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="126" y="68" text-anchor="middle">3</text>
  <rect class="wide-cell" x="150" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="170" y="68" text-anchor="middle">1</text>
  <rect class="wide-cell" x="194" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="214" y="68" text-anchor="middle">5</text>
  <rect class="wide-cell" x="238" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="258" y="68" text-anchor="middle">2</text>
  <rect class="wide-cell" x="62" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="82" y="92" text-anchor="middle">0</text>
  <rect class="wide-cell" x="106" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="126" y="92" text-anchor="middle">0</text>
  <rect class="wide-cell" x="150" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="170" y="92" text-anchor="middle">0</text>
  <rect class="wide-piv" x="194" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="214" y="92" text-anchor="middle">1</text>
  <rect class="wide-cell" x="238" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="258" y="92" text-anchor="middle">6</text>
  <text class="fig-text" x="82" y="116" text-anchor="middle">pivot</text>
  <text class="fig-text" x="126" y="116" text-anchor="middle">pivot</text>
  <text class="fig-note" x="170" y="116" text-anchor="middle">free</text>
  <text class="fig-text" x="214" y="116" text-anchor="middle">pivot</text>
  <text class="fig-note" x="258" y="116" text-anchor="middle">free</text>
  <text class="fig-text" x="8" y="144">at most 3 pivots</text>
</svg>
```
