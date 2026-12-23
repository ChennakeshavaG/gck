---
title: "[Draft] Linear combinations and linear independence"
date: 2026-11-15
description: "Weighted sums of vectors, the test that finds redundant columns, and what row reduction reveals about independence."
---

## The problem: redundant features

A linear model computes a [weighted sum of its features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) before it adds its bias. If one feature can be worked out from the others, it is a [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) and adds nothing to the model. This post is about the weighted sums themselves and about detecting when one vector can be built from others.

Consider a small data set with 2 rows and 3 features:

| feature | 1 | 2 | 3 |
|---|---|---|---|
| row 1 | 1 | 2 | 3 |
| row 2 | 2 | 4 | 4 |

Before reading on: which feature can be worked out from the others?

Feature 2 is twice feature 1, in every row. A model that already has feature 1 gains nothing from feature 2. With two rows you can spot that by eye. With 100 features and 1,000,000 rows you cannot, and the relationship may mix several features, such as feature 5 = 2 times feature 2 minus feature 7. We need a systematic test, and [row reduction](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) provides one.

## Linear combination

We saw a linear combination once before, when [total sales = online + store](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/) combined two data columns into a third. The general idea is the same.

Take $k$ vectors $x_1, \dots, x_k$, all the same size, and $k$ real numbers $\lambda_1, \dots, \lambda_k$. Multiply each vector by its number and add the results:

$$
\lambda_1 x_1 + \lambda_2 x_2
  + \dots + \lambda_k x_k
$$

The result is called a **linear combination** of those vectors. The Greek letter $\lambda$ (said "lambda") names the numbers: $\lambda_1$ (said "lambda one") is the number that multiplies $x_1$, and so on. These numbers are called **scalars**. Any real number is allowed, including 0 and negatives.

Notice that each $x_j$ here is a whole vector, not a single unknown of a system. Scaling a vector and adding two vectors are the [two operations of a vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/), so a linear combination of vectors from a vector space always lands in that same space.

Here is an example with $x_1 = (1, 1)$ and $x_2 = (2, 1)$. The combination $1 \cdot x_1 + 1 \cdot x_2$ gives $(1, 1) + (2, 1) = (3, 2)$. A different pair of scalars, $2 \cdot x_1 - 1 \cdot x_2$, gives $(2, 2) - (2, 1) = (0, 1)$.

```figure
combo
Two combinations of x1 and x2, drawn as arrows joined tip to tail. Solid arrow is the x1 part, dashed is the x2 part, accent colour is the result.
```

With these two vectors, every point of the plane can be reached by some choice of $\lambda_1$ and $\lambda_2$. With other pairs of vectors, that is not always true.

## Independent and dependent: the definition

What separates the two kinds of pair? The answer lies in which combinations give the zero vector $\mathbf{0}$ (the vector whose every component is 0):

$$
\lambda_1 x_1 + \dots
  + \lambda_k x_k = \mathbf{0}
$$

One choice always works: set every $\lambda_i$ to 0, since 0 times any vector is $\mathbf{0}$. This is called the **trivial combination**.

**Linearly independent** means the trivial combination is the *only* one that gives $\mathbf{0}$. The sum equals $\mathbf{0}$ only when $\lambda_1 = \dots = \lambda_k = 0$.

**Linearly dependent** means some other combination also gives $\mathbf{0}$, with at least one $\lambda_i$ not equal to 0. The remaining scalars may be 0.

The word "only" carries the entire definition. Every set of vectors has the trivial combination, so the fact that all zeros give $\mathbf{0}$ says nothing about the vectors. Independence means nothing else does.

Independence and dependence belong to a set of vectors, not to any single vector in it.

### Connection to "made from the others"

For a set of two or more vectors, dependent means exactly that at least one vector can be written as a linear combination of the others. Here is why.

If the set is dependent, there is a combination that gives $\mathbf{0}$ with some $\lambda_j \neq 0$. Because $\lambda_j$ is not zero, you can divide through by it and move every other term to the other side, expressing $x_j$ as a combination of the remaining vectors.

Conversely, if $x_j$ is a combination of the rest, moving $x_j$ back across gives a combination that equals $\mathbf{0}$, and the scalar on $x_j$ is $-1$, which is not zero. So the set is dependent.

For example, $-2(1, 1) + 1(2, 2) = (0, 0)$, so $(2, 2) = 2(1, 1)$.

"At least one" does not mean "every one." In the data set above, feature 2 is made from feature 1, but feature 3 cannot be made from features 1 and 2.

Two quick special cases. A set that contains $\mathbf{0}$ is always dependent: put the scalar 1 on $\mathbf{0}$ and 0 on every other vector. A single non-zero vector is always independent: $\lambda x = \mathbf{0}$ forces $\lambda = 0$.

## Two pairs, one independent and one not

Take $x_1 = (1, 1)$ paired first with $x_2 = (2, 1)$, then with $x_2 = (2, 2)$. Only one number differs.

Before looking at the working: can you find scalars $\lambda_1$, $\lambda_2$, not both 0, with $\lambda_1(1, 1) + \lambda_2(2, 2) = (0, 0)$? What about with $(2, 1)$ in place of $(2, 2)$?

For $(2, 2)$, the scalars $-2$ and $1$ work: $-2(1, 1) + 1(2, 2) = (0, 0)$. For $(2, 1)$, no such pair exists, as the working below will show.

```figure
pair
Left: (1, 1) and (2, 1) point different ways, and the dots, their whole-number combinations, reach every whole-number point of the square. Right: (1, 1) and (2, 2) lie on one line, every combination stays on that line.
```

Each component of the sum must be zero, giving two equations per pair.

First pair, $x_2 = (2, 1)$:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= 0 \\
\lambda_1 + \lambda_2 &= 0
\end{aligned}
$$

Second pair, $x_2 = (2, 2)$:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= 0 \\
\lambda_1 + 2\lambda_2 &= 0
\end{aligned}
$$

The unknowns here are the $\lambda$'s. The columns of each coefficient matrix are the two vectors being tested.

Recall that [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) is the staircase shape with zeros below each pivot. A pivot is the first non-zero entry of a row in echelon form, and a pivot column is the column that holds a pivot.

Apply the same row operation to both, $R_2 \to R_2 - R_1$, to clear the entry below the first pivot:

$$
\begin{bmatrix}
1 & 2 \\ 1 & 1
\end{bmatrix}
\to
\begin{bmatrix}
1 & 2 \\ 0 & -1
\end{bmatrix}
$$

$$
\begin{bmatrix}
1 & 2 \\ 1 & 2
\end{bmatrix}
\to
\begin{bmatrix}
1 & 2 \\ 0 & 0
\end{bmatrix}
$$

**First pair.** Row 2 says $-\lambda_2 = 0$, so $\lambda_2 = 0$. Row 1 then gives $\lambda_1 = 0$. Only the trivial combination works. There is a pivot in each column, so $(1, 1)$ and $(2, 1)$ are **independent**.

**Second pair.** Row 2 says $0 = 0$, which puts no condition on $\lambda_2$. There is no pivot in column 2, so $\lambda_2$ is a [free variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). Set $\lambda_2 = c$ for any real number $c$. Row 1 gives $\lambda_1 = -2c$. Every pair $(-2c, c)$ is a solution, and any $c \neq 0$ is non-trivial. With $c = 1$ the combination is $(-2, 1)$. So $(1, 1)$ and $(2, 2)$ are **dependent**.

The figure below shows the row operation on both pairs side by side, then each pair's equations drawn as lines. The axes are $\lambda_1$ across and $\lambda_2$ up.

```figure
twopairs
Row reduction on both pairs, then each pair of equations as lines. For (2, 1): two lines crossing only at the origin. For (2, 2): one line drawn twice, with (−2, 1) marked on it.
```

Both right-hand sides are zero, so both lines pass through the origin. Two lines crossing at the origin meet only at $(0, 0)$: trivial combination only, independent. One line drawn twice gives a whole line of solutions, with $(-2, 1)$ among them: dependent. These are the same cases as [two lines in a general system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/), minus "no solution," because setting all $\lambda$'s to zero always provides at least one.

## Try it yourself

The demo below shows $x_1$ (blue) and $x_2$ (orange) as arrows from the origin, with tips on whole-number points. The dots are combinations $\lambda_1 x_1 + \lambda_2 x_2$ for whole-number scalars from $-3$ to 3. The text underneath reports whether the pair is independent or dependent, and for a dependent pair it shows a non-trivial combination that gives $(0, 0)$.

Drag the tip of an arrow, or tap where you want the nearer tip to go. Try to find a position where all the dots fall onto one line. Also try putting one tip on the origin: the pair becomes dependent. Press "reset" to return to $(1, 1)$ and $(2, 1)$.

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

Now let the scalars be any real numbers, not just whole ones. Two arrows that do not lie on one line through the origin produce combinations that fill the entire plane. Two on the same line, with at least one not at the origin, stay on that line. Both at the origin give a single point. The set of all combinations of a set of vectors has a name, the **span**, which is the subject of the [next post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/).

## The test with row reduction

With more than two vectors, writing out equations by hand gets long. Instead, place the vectors side by side as columns of a matrix $A$. Then a linear combination is a [matrix-times-column product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/):

$$
\lambda_1 x_1 + \dots
  + \lambda_k x_k = A\lambda
$$

Here $\lambda$ (without a subscript) is the column vector holding $\lambda_1$ through $\lambda_k$.

Asking "which combinations give $\mathbf{0}$?" is asking for the solutions of the [homogeneous system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) $A\lambda = \mathbf{0}$. The trivial combination is its [trivial solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/). The columns of $A$ are independent exactly when the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$ holds only $\mathbf{0}$.

[Gaussian elimination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) solves the system. In the echelon form:

- The pivot columns, taken together, are independent.
- Each non-pivot column is a combination of the pivot columns to its left. Those pivot columns are enough; no others are needed.
- A zero column with no pivot column before it is just $\mathbf{0}$, which makes the set dependent on its own.

Why does independence or dependence found in the echelon form apply to the original matrix? Row operations change the numbers in the columns, but they do not change the solutions of $A\lambda = \mathbf{0}$. A combination that gives $\mathbf{0}$ in the reduced matrix gives $\mathbf{0}$ with the same $\lambda$'s in the original, and the other way round. The columns to keep are those of the original matrix, at the pivot positions.

## Back to the data set

Call the three feature columns $c_1$, $c_2$, $c_3$. One row operation, $R_2 \to R_2 - 2R_1$, clears the 2 below the first pivot: $2 - 2 = 0$, $4 - 4 = 0$, $4 - 6 = -2$.

$$
\begin{bmatrix}
1 & 2 & 3 \\
2 & 4 & 4
\end{bmatrix}
\to
\begin{bmatrix}
1 & 2 & 3 \\
0 & 0 & -2
\end{bmatrix}
$$

The pivots are 1 and $-2$, in columns 1 and 3. Column 2 has no pivot.

Column 2 has only column 1 to its left, so it must be a multiple of column 1. In the reduced matrix, $(2, 0) = 2(1, 0)$. In the original, $(2, 4) = 2(1, 2)$. Written as a combination that gives $\mathbf{0}$: $2c_1 - c_2 + 0c_3 = \mathbf{0}$.

So $c_1$ and $c_3$ are independent, while $c_2$ is made from $c_1$. Drop feature 2: features 1 and 3 carry everything in this data set.

```figure
ex3
Row reduction of the feature matrix, with pivots in columns 1 and 3 marked. Column 2 is twice column 1 in both the original and the echelon form.
```

The relationship was found in the reduced matrix but used in the original. Why does it still hold?

> **Answers.** It says $\lambda = (2, -1, 0)$ solves $A\lambda = \mathbf{0}$. A row operation never changes the solutions of a system.

## Three vectors in four dimensions

The same test works for vectors of any size. Consider two sets that differ only in the third entry of $x_3$:

$$
x_1 = \begin{bmatrix}
1 \\ 1 \\ 2 \\ 0
\end{bmatrix}, \quad
x_2 = \begin{bmatrix}
2 \\ 3 \\ 4 \\ 1
\end{bmatrix}
$$

$$
x_3 = \begin{bmatrix}
1 \\ 2 \\ 3 \\ 1
\end{bmatrix}
\quad \text{or} \quad
x_3 = \begin{bmatrix}
1 \\ 2 \\ 2 \\ 1
\end{bmatrix}
$$

Each set gives a $4 \times 3$ matrix, one vector per column. The same operations apply to both. Before reading the steps, a question: at which step does one set first get a zero row where the other does not?

**Step 1:** clear column 1 below its pivot. $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - 2R_1$. Row 4 already starts with 0.

- Row 2 becomes $(0, 1, 1)$ in both sets.
- Row 3 becomes $(0, 0, 1)$ in the first set, but $(0, 0, 0)$ in the second.

**Step 2:** clear column 2 below its pivot. $R_4 \to R_4 - R_2$. Row 4, which is $(0, 1, 1)$, becomes $(0, 0, 0)$ in both.

```figure
ex4
Both sets reduced side by side. Step 1, then step 2, with pivots marked at the end. The first set has pivots in all three columns; the second has pivots only in columns 1 and 2.
```

> **Answers.** Step 1. The operation $R_3 \to R_3 - 2R_1$ leaves $(0, 0, 1)$ in the first set but a zero row in the second. That row gives the first set its third pivot, and the second set never gets one.

**First set:** pivots in columns 1, 2, and 3. Every column is a pivot column, so $x_1, x_2, x_3$ are independent. The zero fourth row does not matter here. It tells us something about the rows (the four rows are dependent), but the question is about the columns.

**Second set:** no pivot in column 3, so $x_3$ is made from $x_1$ and $x_2$. The reduced column 3 is $(1, 1, 0, 0)$, which equals $-1 \cdot (1, 0, 0, 0) + 1 \cdot (2, 1, 0, 0)$: that is, $-1$ times reduced column 1 plus $1$ times reduced column 2.

The same scalars work in the original: $x_3 = -x_1 + x_2$. Check: $-(1, 1, 2, 0) + (2, 3, 4, 1)$ is $(1, 2, 2, 1)$. All three vectors together are dependent. Drop $x_3$, and the remaining pair $x_1$, $x_2$ (the two pivot columns) are independent.

## Vectors built from independent vectors

Sometimes the vectors you want to test are not given as lists of numbers but as combinations of other vectors. Suppose $b_1, \dots, b_k$ are known to be independent, and $p$ new vectors are built from them, each with its own scalars. Are the new vectors independent? Here is an example with $k = 4$ and $p = 4$:

$$
\begin{aligned}
x_1 &= b_1 - 2b_2 + b_3 - b_4 \\
x_2 &= -4b_1 - 2b_2 + 4b_4 \\
x_3 &= 2b_1 + 3b_2 - b_3 - 3b_4 \\
x_4 &= 17b_1 - 10b_2 \\
&\quad + 11b_3 + b_4
\end{aligned}
$$

You never need to write out the $b$'s. Each $x_j$ contributes one column to a matrix $A$, with four entries: the scalars in front of $b_1, b_2, b_3, b_4$, in that order. A missing $b$ means 0 (there is no $b_3$ in $x_2$).

$$
A = \begin{bmatrix}
1 & -4 & 2 & 17 \\
-2 & -2 & 3 & -10 \\
1 & 0 & -1 & 11 \\
-1 & 4 & -3 & 1
\end{bmatrix}
$$

Why is it safe to ignore the $b$'s? A combination of the $x$'s is itself a combination of the $b$'s. Because the $b$'s are independent, that combination of $b$'s equals $\mathbf{0}$ only when the scalar in front of each $b$ is 0. Those four scalars are exactly the four rows of $A\lambda$. So the $x$'s combine to $\mathbf{0}$ exactly when the columns of $A$ do, with the same $\lambda$'s. This reasoning requires the $b$'s to be independent.

**Step 1**, clear column 1: $R_2 \to R_2 + 2R_1$ gives $(0, -10, 7, 24)$. $R_3 \to R_3 - R_1$ gives $(0, 4, -3, -6)$. $R_4 \to R_4 + R_1$ gives $(0, 0, -1, 18)$.

**Step 2**, clear column 2: we want to zero out the 4 in row 3 without introducing fractions. Two allowed operations at once: multiply row 3 by 5 (not zero, so this is a valid row scaling), then add twice row 2. $R_3 \to 5R_3 + 2R_2$ gives $(0, 0, -1, 18)$, since $5 \cdot 4 - 2 \cdot 10 = 0$, $-15 + 14 = -1$, and $-30 + 48 = 18$.

**Step 3:** $R_4 \to R_4 - R_3$ gives a zero row.

```figure
built
The matrix A and three reduction steps. Pivots land in columns 1, 2, and 3, with none in column 4.
```

Pivots in columns 1, 2, and 3. No pivot in column 4. So $x_1, \dots, x_4$ are **dependent**.

To find the actual combination, use [back substitution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) from the bottom row up. Column 4 has no pivot, so $\lambda_4$ is a free variable. Choose $\lambda_4 = 1$:

$$
\begin{aligned}
-\lambda_3 + 18 &= 0 \\
-10\lambda_2 + 7 \cdot 18
  + 24 &= 0 \\
\lambda_1 - 4 \cdot 15
  + 2 \cdot 18 + 17 &= 0
\end{aligned}
$$

Row 3 gives $\lambda_3 = 18$. Row 2 gives $\lambda_2 = 150/10 = 15$. Row 1 gives $\lambda_1 = 60 - 36 - 17 = 7$.

$$
7x_1 + 15x_2
  + 18x_3 + x_4 = \mathbf{0}
$$

The scalars are not all zero, confirming dependence. As a check, row 1 of $A$ gives $7 - 60 + 36 + 17 = 0$. Rows 2 through 4 also give 0.

## Rank, and too many vectors

The [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) of $A$, written $\rho(A)$ and said "rho of $A$" (some books write $\operatorname{rk}(A)$), is the number of pivot columns in its echelon form. Each pivot occupies its own row, so the rank also equals the number of non-zero rows of the echelon form. Count these in the echelon form, not the original: the original may have all non-zero rows yet still have a low rank.

The $4 \times 4$ matrix $A$ just above has four non-zero rows in the original but rank 3.

Each pivot needs a row and a column of its own. For any $m \times n$ matrix ($m$ rows, $n$ columns):

$$
\rho(A) \le \min(m, n)
$$

The function $\min(m, n)$ gives the smaller of the two. A $10 \times 5$ matrix has rank at most 5. A $2 \times 3$ matrix has rank at most 2.

When vectors are columns of $A$, rank decides the question:

- **Rank = number of columns:** every column is a pivot column, $A\lambda = \mathbf{0}$ has only the trivial solution, and the vectors are independent.
- **Rank < number of columns:** at least one free variable, $A\lambda = \mathbf{0}$ has infinitely many solutions, and the vectors are dependent. "Infinitely many" holds because the right side is $\mathbf{0}$, so there is always at least one solution. With a different right side there might be none.

```figure
wide
An echelon form with 3 rows and 5 columns. Pivots in columns 1, 2, and 4. Columns 3 and 5 are free. At most 3 pivots, so at least 2 of the 5 columns have none.
```

This gives a rule that needs no row reduction at all: **more than $n$ vectors in $\mathbb{R}^n$ are always dependent**. As columns they form a matrix with $n$ rows and more than $n$ columns. There are at most $n$ pivots, so at least one column has none. Three vectors in the plane, five vectors in $\mathbb{R}^4$: always dependent.

The rule goes one way only. Having $n$ or fewer vectors in $\mathbb{R}^n$ does not guarantee independence. $(1, 1)$ and $(2, 2)$ are two vectors in $\mathbb{R}^2$ and they are dependent. You still need to run the test.

The same reasoning applies to built vectors: $p$ vectors built from $k$ independent vectors, with $p > k$, give a matrix of scalars with $k$ rows and $p$ columns. At most $k$ pivots, fewer than $p$ columns: always dependent.

## The test in steps, and in code

To decide whether $x_1, \dots, x_k$ are independent:

1. Place $x_1$ as the first column of a matrix, $x_2$ as the second, and so on through $x_k$.
2. Reduce to echelon form with row operations.
3. Mark the pivot columns.
4. Every column is a pivot column: independent. Any column without a pivot: dependent.

The code below does the same thing, with a comment on each function saying which step it does. It returns `true` for the first set above (three vectors in $\mathbb{R}^4$ with $x_3 = (1, 2, 3, 1)$) and `false` for the second.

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

One caveat about floating-point numbers: for data that is not whole numbers, checking "is this entry zero" needs a small tolerance, such as `Math.abs(x) > 1e-9` in place of `!== 0`. For example, the vectors $(0.1, 0.2, 0.3)$ and $(0.3, 0.6, 0.9)$ are dependent (the second is 3 times the first), but the code as written reports them as independent because of rounding.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $x_1, \dots, x_k$ | "x one" to "x k": the $k$ vectors being tested |
| $\lambda_1, \dots, \lambda_k$ | "lambda one" to "lambda k": the scalars that multiply them |
| $\lambda$ | "lambda": the column of those scalars |
| $\mathbf{0}$ | "the zero vector": every component 0 |
| $A\lambda$ | "A lambda": the combination of the columns of $A$ with those scalars |
| $b_1, \dots, b_k$ | "b one" to "b k": independent vectors that new ones are built from |
| $c_1, c_2, c_3$ | "c one" and so on: the columns of a matrix |
| $\rho(A)$ | "rho of A": the rank of $A$ |
| $m \times n$ | "m by n": $m$ rows, $n$ columns |
| $\min(m, n)$ | "min of m and n": the smaller of the two |

## What to remember

- **Linear combination:** each vector times a scalar, results added.
- **Independent:** only the all-zero combination gives $\mathbf{0}$. Otherwise dependent, and (for two or more vectors) at least one is a combination of the others.
- **Data set:** a column that is a combination of other columns is a redundant feature.
- **Test:** vectors as columns, echelon form, look for a column with no pivot. All pivot columns means independent.
- A non-pivot column is a combination of the pivot columns to its left, with the same scalars in the reduced and original matrix.
- A zero row in the echelon form says nothing about the columns.
- Rank = number of pivots, at most the smaller of the number of rows and the number of columns. More than $n$ vectors in $\mathbb{R}^n$: always dependent.

## Test yourself

**1.** Independent or dependent? (a) $(1, 0)$ and $(0, 1)$. (b) $(1, 2)$ and $(2, 4)$. (c) $(3, 1)$ alone. (d) $(0, 0)$ and $(1, 3)$. (e) $(1, 2)$, $(3, 4)$, and $(5, 6)$.

**2.** Test $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 2)$ by row reduction. If they are dependent, find a combination with scalars not all zero that gives $\mathbf{0}$.

**3.** Find the error: "No two of $(1, 0)$, $(0, 1)$, $(1, 1)$ are multiples of each other, so the three are independent."

**4.** Draw two arrows whose combinations fill the plane, and two whose combinations stay on one line. Mark one combination of each pair.

**5.** A data set has 4 features and 3 rows. Can its 4 feature columns be independent? No working needed.

**6.** What is the rank of this matrix, and is it in echelon form?

$$
\begin{bmatrix}
1 & 2 & 1 \\
0 & 0 & 3 \\
0 & 0 & 0
\end{bmatrix}
$$

> **Answers.**
>
> **1.** (a) Independent. (b) Dependent: $(2, 4) = 2(1, 2)$. (c) Independent: $\lambda(3, 1) = (0, 0)$ only for $\lambda = 0$. (d) Dependent: $1 \cdot (0, 0) + 0 \cdot (1, 3) = (0, 0)$; any set containing $\mathbf{0}$ is dependent. (e) Dependent: three vectors in $\mathbb{R}^2$.
>
> **2.** Place the vectors as columns. The rows are $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 2)$. Apply $R_3 \to R_3 - R_1$: row 3 becomes $(0, 1, 1)$. Then $R_3 \to R_3 - R_2$: row 3 becomes $(0, 0, 0)$, a zero row. No pivot in column 3. So $x_3 = x_1 + x_2$, which means $x_1 + x_2 - x_3 = \mathbf{0}$. Dependent.
>
> **3.** Checking pairs is not enough. $(1, 0) + (0, 1) - (1, 1) = (0, 0)$, so the set is dependent. Also, three vectors in $\mathbb{R}^2$ are always dependent.
>
> **4.** Any two arrows pointing along different lines through the origin fill the plane, such as $(1, 1)$ and $(2, 1)$ with the combination $(3, 2)$. Any two along the same line stay on that line, such as $(1, 1)$ and $(2, 2)$ with the combination $(3, 3)$.
>
> **5.** No. Each column has 3 entries, so the matrix is $3 \times 4$. Its rank is at most 3, so at least one of the 4 columns has no pivot. The features are dependent.
>
> **6.** Yes, it is in echelon form. The pivots are 1 and 3, in columns 1 and 3. Two non-zero rows, rank 2.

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
  <text class="fig-note" x="199" y="228" text-anchor="middle">(−2, 1)</text>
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
  <text class="fig-note" x="296" y="84" text-anchor="end">pivots in columns 1, 3</text>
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
