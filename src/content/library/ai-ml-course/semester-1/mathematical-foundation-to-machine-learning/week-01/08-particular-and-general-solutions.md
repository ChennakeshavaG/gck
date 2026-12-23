---
title: "Infinitely many solutions: particular and general solutions"
date: 2026-10-25
description: "When a system has infinitely many solutions, all of them can be written at once: one particular solution, plus any sum of multiples of a few fixed directions, one for each free unknown."
---

When a system of equations has infinitely many solutions, you cannot list them one by one. But you can write them all at once, in a single expression: one fixed solution, plus any combination of a few fixed directions, one direction for each free unknown. This post works through that expression step by step.

In machine learning, a model with more weights than the data can pin down hits this case. If some setting of the weights fits every training row exactly, infinitely many settings do. [The closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) is the case with exactly one answer. Here we look at what happens when there are more.

## The rank test, one more time

The [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) $\rho(A)$ of a matrix is the number of pivots in an echelon form of $A$, which is also the number of non-zero rows in that echelon form. For the system $Ax = b$ with $n$ unknowns (the same system as $AX = b$ in earlier posts, with the same list of unknowns, now written as a small $x$):

| Ranks | Case |
|---|---|
| $\rho(A) \neq \rho(A \mid b)$ | no solution |
| $\rho(A) = \rho(A \mid b) = n$ | exactly one |
| $\rho(A) = \rho(A \mid b) < n$ | infinitely many |

Since $\rho(A)$ is never more than $n$ (its number of columns), the phrase "equal ranks, not equal to $n$" just means "less than $n$."

As a reminder: the system from the [rank post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) was $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $x_2 + x_3 = 2$. That system had a pivot in every column of $A$, both ranks equal to 3, which is the number of unknowns, and one solution $(1, 1, 1)$ found by back substitution. This post is about the third case in the table: equal ranks, but fewer than $n$.

## The main example

Here is a system with two equations and four unknowns. In matrix form:

$$
\begin{aligned}
&\begin{bmatrix}
1 & 0 & 8 & -4 \\
0 & 1 & 2 & 12
\end{bmatrix}
\begin{bmatrix}
x_1 \\ x_2 \\ x_3 \\ x_4
\end{bmatrix} \\
&= \begin{bmatrix} 42 \\ 8 \end{bmatrix}
\end{aligned}
$$

Written as equations:

$$
\begin{alignedat}{5}
x_1 & &
&{}+{}& 8x_3
&{}-{}& 4x_4
&{}={}& 42 \\
& & x_2
&{}+{}& 2x_3
&{}+{}& 12x_4
&{}={}& 8
\end{alignedat}
$$

Two linear equations can never fix four unknowns. The rank is at most 2, which is less than 4, so the system has either no solution or infinitely many, but never exactly one.

Before reading on, look at the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[A \mid b]$ and ask yourself: which unknowns have a [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) in their column? Which can take any value?

```figure
rref
The augmented matrix in reduced echelon form, with the two pivots circled and the free columns marked.
```

This augmented matrix needs no [row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): it is already in [reduced echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). Each leading entry is 1, each is the only non-zero entry in its column, and the second is to the right of the first. For any other system you would reduce first; row operations keep the solutions.

A [free variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) is an unknown whose column of $A$ has no pivot. A basic variable is an unknown whose column has one. Here $x_1$ and $x_2$ are basic; $x_3$ and $x_4$ are free.

When the system has a solution, the free unknowns can take any real numbers you like. Each non-zero row then fixes the one basic unknown that has its pivot there.

## What the ranks tell us

The matrix $A$ has two pivots and two non-zero rows. The column $b$ adds no new pivot, so the augmented matrix $[A \mid b]$ also has rank 2. (A row of $[A \mid b]$ counts as non-zero if any entry is non-zero, including the one in $b$.)

$$
\rho(A) = \rho(A \mid b) = 2 < 4 = n
$$

Equal ranks mean the system is [consistent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): at least one solution exists. Less than $n$ means infinitely many.

The gap $4 - 2 = 2$ is the number of free unknowns. Each unknown either has a pivot or is free, so the count of free unknowns is always $n - \rho(A)$.

The ranks already tell us "infinitely many" before any solving. The general form below is needed to describe the solutions, not to know there are infinitely many.

## Naming the free unknowns

A free unknown can be 0, 1, $-1$, 1.5, or any other real number. Because the answer must hold for every possible value, we give each free unknown a letter that stands for "any number." Set $x_3 = \lambda$ and $x_4 = \mu$ (Greek letters, said "lambda" and "mu").

Now solve for the basic unknowns. Row 2 gives $x_2 + 2\lambda + 12\mu = 8$, so $x_2 = 8 - 2\lambda - 12\mu$. Row 1 gives $x_1 + 8\lambda - 4\mu = 42$, so $x_1 = 42 - 8\lambda + 4\mu$. The basic unknowns are written in terms of the chosen numbers, and they change whenever $\lambda$ or $\mu$ changes.

```figure
back
Name the free unknowns, then solve row 2 for x2, then solve row 1 for x1.
```

Notice that row 1 could be solved without knowing $x_2$, and row 2 without knowing $x_1$. Why is that?

> **Answers.** Because the matrix is in reduced echelon form: each pivot column has zeros everywhere except at its pivot. Row 2 has a 0 in the $x_1$ column, and row 1 has a 0 in the $x_2$ column. So each non-zero row holds exactly one basic unknown and can be solved on its own. In an echelon form that is not reduced, a row can hold several basic unknowns, so you need back substitution from the bottom row up. That works on the echelon form, not on the original equations.

## Splitting the solution into pieces

Write the four values as one [vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) (a list of numbers, [added entry by entry](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)):

$$
x = \begin{bmatrix}
42 - 8\lambda + 4\mu \\
8 - 2\lambda - 12\mu \\
\lambda \\
\mu
\end{bmatrix}
$$

A vector of sums splits into a sum of vectors, because vectors are added entry by entry. A small example shows the idea:

$$
\begin{bmatrix} a - b \\ a + b \end{bmatrix}
=
\begin{bmatrix} a \\ a \end{bmatrix}
+
\begin{bmatrix} -b \\ b \end{bmatrix}
$$

Do the same with the solution: group the plain numbers, the $\lambda$ terms, and the $\mu$ terms. Where a kind of term is missing, write 0. The three groups are $(42, 8, 0, 0)$, $(-8\lambda, -2\lambda, \lambda, 0)$, and $(4\mu, -12\mu, 0, \mu)$.

```figure
split
Collect terms by kind, then pull apart into three separate vectors.
```

The last two vectors each have one letter in every non-zero entry, so the letter can come out as a factor. Reading [scaling](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) backwards: $-\lambda$ times $(8, 2, -1, 0)$ gives $(-8\lambda, -2\lambda, \lambda, 0)$, and $\mu$ times $(4, -12, 0, 1)$ gives $(4\mu, -12\mu, 0, \mu)$.

Rename $-\lambda$ as $\lambda_1$ (said "lambda one"). This is allowed because $\lambda$ is any number, so $-\lambda$ is any number too. The purpose is just to remove the minus sign out front. With this name, $x_3 = -\lambda_1$.

```figure
factor
Factor the letter out of each direction vector, then rename to remove the minus sign.
```

## The solution set

Putting the pieces together:

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix} \\
&\lambda_1, \mu \in \mathbb{R}
\end{aligned}
$$

Every solution of the system has this form, and every vector of this form is a solution. Here $\mathbb{R}$ means the real numbers, and $\lambda_1, \mu \in \mathbb{R}$ says that each can be any real number, in any combination.

As a [set](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): $\{x \in \mathbb{R}^4 \mid x = \dots\}$, where $\mathbb{R}^4$ is all lists of four real numbers and the bar means "such that."

## Checking two solutions

Before looking at the figure, try these yourself: pick $\lambda_1 = 0, \mu = -1$ and $\lambda_1 = -1, \mu = 2$. Compute $x$ for each choice, then put each into both original equations.

For the first choice, $\lambda_1 = 0, \mu = -1$: the solution is $(38, 20, 0, -1)$. Check row 1: $38 + 8 \cdot 0 - 4(-1) = 42$. Check row 2: $20 + 2 \cdot 0 + 12(-1) = 8$. Both hold.

For the second, $\lambda_1 = -1, \mu = 2$: the solution is $(42, -18, 1, 2)$. Row 1: $42 + 8 \cdot 1 - 4 \cdot 2 = 42$. Row 2: $-18 + 2 \cdot 1 + 12 \cdot 2 = 8$. Both hold again.

```figure
samples
Both choices worked out and checked in both rows.
```

Why not fix $\lambda_1$ and $\mu$ early and save some steps? Because fixing them gives one solution only, and another person might fix different values. To describe all solutions, keep the letters.

And "infinitely many" does not mean any four numbers work. Change $(38, 20, 0, -1)$ to $(39, 20, 0, -1)$: row 1 gives 43, not 42. The solutions are a specific, structured set, not "anything goes."

## What the solution set looks like

A consistent system with one free unknown has a solution set that forms a line. Two free unknowns give a flat sheet (a plane). The two directions are not multiples of each other, so they span a sheet and not just a line.

Start with one free unknown. Take the system from the [rank post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $2x_1 + 3x_3 = 5$. Its reduced echelon form is:

$$
\left[\begin{array}{ccc|c}
1 & 0 & \tfrac32 & \tfrac52 \\
0 & 1 & -\tfrac12 & \tfrac12 \\
0 & 0 & 0 & 0
\end{array}\right]
$$

Both ranks are 2 and there are three unknowns, so one unknown is free. Try it yourself: name the free unknown, write the other two in terms of it, and split into a constant vector plus one direction.

> **Answers.** $x_3$ is free; call it $t$. Row 2: $x_2 - \tfrac12 t = \tfrac12$, so $x_2 = \tfrac12 + \tfrac12 t$. Row 1: $x_1 + \tfrac32 t = \tfrac52$, so $x_1 = \tfrac52 - \tfrac32 t$. Check in the third original equation: $2(\tfrac52 - \tfrac32 t) + 3t = 5$ for every $t$.

The result, for any real $t$:

$$
x = \begin{bmatrix}
\tfrac52 \\ \tfrac12 \\ 0
\end{bmatrix}
+ t \begin{bmatrix}
-\tfrac32 \\ \tfrac12 \\ 1
\end{bmatrix}
$$

At $t = 1$, one step from $(\tfrac52, \tfrac12, 0)$, the solution is $(1, 1, 1)$: the unique solution of the three-pivot system in the reminder above. That system shares the first two equations, and every solution of those two equations lies on this line, so the unique solution of the stricter system is on it too.

```figure
shapes
A line through one point in three dimensions, and a sheet through one point with two directions and two sample solutions marked. The sheet is only a sketch, since four dimensions cannot be drawn.
```

The slider demo below lets you move around the sheet of the main example. Two sliders choose $\lambda_1$ and $\mu$, each from $-3$ to 3 in steps of 0.5. A dot marks the particular solution $(42, 8, 0, 0)$, and a ring marks the solution for the chosen $\lambda_1$ and $\mu$. The full $x$ is written out, and both rows are checked with its numbers: they always give 42 and 8.

```js canvas title="Choose the free values" size=340x470 hide-code
// Every solution of the system is
//   x = (42, 8, 0, 0) + l1 * (8, 2, -1, 0) + mu * (4, -12, 0, 1).
// The two sliders choose l1 and mu. The demo writes out x, puts it into
// both rows of the system, and marks where the choice sits on the flat
// sheet of solutions (drawn as a slanted outline, as in the figure).
var MIN = -3, MAX = 3, STEP = 0.5;
var START_L = 0, START_M = -1;
var l1 = START_L, mu = START_M;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', OFF = '#4a4e5c';

// The sheet: the particular solution at P, one unit of l1 moves by V1,
// one unit of mu moves by V2 (screen units).
var P = { x: 150, y: 150 }, V1 = { x: 30, y: -7 }, V2 = { x: 10, y: -17 };
function sheet(a, b) { return { x: P.x + a * V1.x + b * V2.x, y: P.y + a * V1.y + b * V2.y }; }

// The sliders.
var TL = 60, TR = 316;
var LT = 372, MT = 440;            // track heights for l1 and mu, below row 2's result
function toX(v) { return TL + (v - MIN) / (MAX - MIN) * (TR - TL); }
function fromX(px) {
  var v = MIN + (px - TL) / (TR - TL) * (MAX - MIN);
  v = Math.round((v - MIN) / STEP) * STEP + MIN;
  return Math.max(MIN, Math.min(MAX, v));
}
// A number as text, with a real minus sign.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
// A number in brackets when it is negative, for "8·(−1)".
function par(v) { return v < 0 ? '(' + fmt(v) + ')' : fmt(v); }

function slider(name, value, y) {
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + fmt(value), 16, y - 14);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  // a tick at 0, so the particular solution is easy to find again
  ctx.beginPath(); ctx.moveTo(toX(0), y - 6); ctx.lineTo(toX(0), y + 6); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(value), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);
  var x1 = 42 + 8 * l1 + 4 * mu, x2 = 8 + 2 * l1 - 12 * mu, x3 = -l1, x4 = mu;

  // The solution, written out.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('x = (' + fmt(x1) + ', ' + fmt(x2) + ', ' + fmt(x3) + ', ' + fmt(x4) + ')', 16, 24);

  // The sheet outline over the slider ranges, and its two directions.
  var c = [sheet(MIN, MIN), sheet(MAX, MIN), sheet(MAX, MAX), sheet(MIN, MAX)];
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(c[0].x, c[0].y);
  for (var i = 1; i < 4; i++) ctx.lineTo(c[i].x, c[i].y);
  ctx.closePath();
  ctx.stroke();
  var a = sheet(1, 0), b = sheet(0, 1);
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(P.x, P.y); ctx.lineTo(a.x, a.y);
  ctx.moveTo(P.x, P.y); ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('λ1', a.x + 4, a.y + 4);
  ctx.fillText('μ', b.x - 12, b.y);
  // The particular solution: a filled dot. The current choice: a ring.
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.arc(P.x, P.y, 4, 0, Math.PI * 2); ctx.fill();
  var q = sheet(l1, mu);
  ctx.strokeStyle = MOVE;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(q.x, q.y, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.fillText('dot: (42, 8, 0, 0)', 16, 236);

  // Both rows, with the numbers put in.
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('row 1: x1 + 8x3 − 4x4', 16, 262);
  ctx.fillStyle = TEXT;
  ctx.fillText(' = ' + fmt(x1) + ' + 8·' + par(x3) + ' − 4·' + par(x4), 16, 280);
  ctx.fillText(' = ' + fmt(x1 + 8 * x3 - 4 * x4) + ', as it must be', 16, 298);
  ctx.fillStyle = DIM;
  ctx.fillText('row 2: x2 + 2x3 + 12x4', 16, 318);
  ctx.fillStyle = TEXT;
  ctx.fillText(' = ' + fmt(x2) + ' + 2·' + par(x3) + ' + 12·' + par(x4) + ' = ' + fmt(x2 + 2 * x3 + 12 * x4), 16, 336);

  slider('λ1', l1, LT);
  slider('μ', mu, MT);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
// Each track takes taps in a band 52 units tall, over 44 px at 320 wide.
function trackAt(pos) {
  if (Math.abs(pos.y - LT) < 26) return 'l';
  if (Math.abs(pos.y - MT) < 26) return 'm';
  return null;
}
function setFrom(which, pos) {
  if (which === 'l') l1 = fromX(pos.x);
  else mu = fromX(pos.x);
}

var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var which = trackAt(pos);
  if (which) {
    e.preventDefault();
    dragging = which;
    setFrom(which, pos);
    draw();
  }
  // A touch anywhere else still scrolls the page. The Reset in the bar
  // above the canvas starts the demo again from the default.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(dragging, getPos(e));
  draw();
}
function release() { dragging = null; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

draw();
```

Something to try: find a choice of $\lambda_1$ and $\mu$ where $x_2 = 0$. For example, $\lambda_1 = -1, \mu = 0.5$ gives $(36, 0, 1, 0.5)$, and $\lambda_1 = 2, \mu = 1$ gives $(62, 0, -2, 1)$. The reason: $x_2 = 8 + 2\lambda_1 - 12\mu$, which is zero when $\lambda_1 = 6\mu - 4$.

## Particular solution, general solution

The vector $(42, 8, 0, 0)$ is a **particular solution**: any one solution of $Ax = b$. It comes from setting $\lambda_1 = \mu = 0$.

The two direction vectors, $(8, 2, -1, 0)$ and $(4, -12, 0, 1)$, are not solutions of $Ax = b$. They solve a different system: $Ax = 0$, the same left sides with every right-hand side set to zero. A system where every right-hand side is zero is called [homogeneous](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/).

The **general solution** is the whole set: one particular solution plus every solution of $Ax = 0$, meaning every sum of multiples of the direction vectors. This requires $Ax = b$ to have at least one solution.

> **A note on words.** Some notes call only the direction terms "the general solutions." Here, as in many textbooks, the general solution means the entire set: the particular solution together with every combination of the directions.

## Why particular plus directions gives everything

Let $p$ be a particular solution, and let $v$ be any solution of $Ax = 0$. Then $p + v$ is a solution of $Ax = b$, because $A$ distributes over addition:

$$
\begin{aligned}
A(p + v) &= Ap + Av \\
&= b + 0 = b
\end{aligned}
$$

The same works for any multiple of $v$: $A$ times $\lambda v$ is $\lambda$ times $Av$, which is $\lambda$ times 0, still 0.

Now the other direction: suppose $x$ and $p$ both solve $Ax = b$. Then:

$$
\begin{aligned}
A(x - p) &= Ax - Ap \\
&= b - b = 0
\end{aligned}
$$

So $x - p$ solves $Ax = 0$, which means $x = p + (x - p)$ is $p$ plus a solution of $Ax = 0$. No solution is missed.

For the main example, all solutions of $Ax = 0$ come from the same reduction with 0 on the right: $x_1 = -8x_3 + 4x_4$, $x_2 = -2x_3 - 12x_4$. They are exactly the sums of multiples of the two direction vectors, nothing else.

## The same answer from the columns

There is another way to see the same structure. The product $Ax$ equals $x_1$ times column 1 of $A$, plus $x_2$ times column 2, and so on. This gives the same numbers as [row times column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), just grouped by column:

$$
\begin{aligned}
&x_1 \begin{bmatrix} 1 \\ 0 \end{bmatrix}
+ x_2 \begin{bmatrix} 0 \\ 1 \end{bmatrix} \\
&{}+ x_3 \begin{bmatrix} 8 \\ 2 \end{bmatrix}
+ x_4 \begin{bmatrix} -4 \\ 12 \end{bmatrix}
= \begin{bmatrix} 42 \\ 8 \end{bmatrix}
\end{aligned}
$$

Name the columns $c_1$ to $c_4$. Here $c_1 = (1, 0)$ and $c_2 = (0, 1)$, so 42 of $c_1$ and 8 of $c_2$ give $(42, 8)$ at once. That is the particular solution $(42, 8, 0, 0)$, found just by looking. It is easy because the pivot columns happen to be $(1, 0)$ and $(0, 1)$.

What about other solutions? You need to add a vector that $A$ turns into 0: a combination of the columns that adds up to nothing. Since $a$ of $c_1$ plus $b$ of $c_2$ gives $(a, b)$ for plain numbers $a$ and $b$, these two columns can make any two-entry vector, $c_3$ and $c_4$ included.

Column $c_3$ equals $8c_1 + 2c_2$, so $8c_1 + 2c_2 - c_3 = 0$. That means $A$ times $(8, 2, -1, 0)$ is 0. Column $c_4$ equals $-4c_1 + 12c_2$, so $-4c_1 + 12c_2 - c_4 = 0$, meaning $A$ times $(-4, 12, 0, -1)$ is 0.

```figure
columns
Two walks from the origin back to the origin: one through c1, c2 and c3, one through c1, c2 and c4.
```

Putting it together, with any real $\lambda_1$ and $\lambda_2$:

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \lambda_2 \begin{bmatrix} -4 \\ 12 \\ 0 \\ -1 \end{bmatrix}
\end{aligned}
$$

The last direction vector is $-1$ times $(4, -12, 0, 1)$ from the first method, with $\lambda_2 = -\mu$. Same set, different names.

## Not unique

When there is at least one free unknown, neither the particular solution nor the directions are unique. The solution set is what stays the same.

Does the set change if you start from $(38, 20, 0, -1)$ in place of $(42, 8, 0, 0)$?

> **Answers.** No. The vector $(38, 20, 0, -1)$ is itself a solution (with $\lambda_1 = 0$, $\mu = -1$), and any single solution can serve as the particular one. Likewise, any non-zero multiple of a direction does the same job: $(4, -12, 0, 1)$ and $(-4, 12, 0, -1)$ both work.

## Contrast: when every column has a pivot

In a consistent system where every column of $A$ is a pivot column, nothing is free. The only solution of $Ax = 0$ is $x = 0$. The general solution equals the particular solution alone: one point.

Each column of $A$ that lacks a pivot adds one free unknown and one direction to the solution set.

```figure
contrast
The reminder system with three pivots and one solution, above the main example with two pivots and two free columns.
```

## Symbols

| Symbol | How to say it, what it means |
|---|---|
| $\rho(A)$ | "rho of A": the rank, number of pivots |
| $n$ | "n": number of unknowns |
| $\lambda$, $\mu$ | "lambda", "mu": any values of the free $x_3$, $x_4$ |
| $\lambda_1$ | "lambda one": new name for $-\lambda$ |
| $\lambda_2$ | "lambda two": new name for $-\mu$ |
| $\mathbb{R}$, $\mathbb{R}^4$ | "R", "R four": real numbers; lists of four of them |
| $\in$ | "is in": belongs to a set |
| $c_1$ to $c_4$ | "c one" to "c four": columns of $A$ |
| $p$, $v$ | "p", "v": a particular solution; a solution of $Ax = 0$ |
| $t$ | "t": any value of the one free unknown |

## What to remember

- A free variable is an unknown whose column of $A$ has no pivot. When the system has a solution, free unknowns take any value, and the non-zero rows fix the basic unknowns.
- The number of free unknowns is $n - \rho(A)$.
- Method, from the reduced echelon form of a consistent system: assign a letter to each free unknown, solve for the basic ones, then split the result into a constant vector and one direction vector per letter.
- The constant vector is a particular solution. The direction vectors solve $Ax = 0$.
- The general solution is the whole set: the particular solution plus every sum of multiples of the directions. One free unknown gives a line. Two give a plane.
- When something is free, neither the particular solution nor the directions are unique. Different choices describe the same set.
- A consistent system with a pivot in every column of $A$ has nothing free, one solution, which is the particular solution by itself.

## Test yourself

1. Three unknowns. The reduced echelon form has rows $1, 0, 3 \mid 2$ and $0, 1, -1 \mid 4$. Which unknown is free? Write the general solution.

2. In the main example, which $\lambda_1$ and $\mu$ give the solution $(50, 10, -1, 0)$? Check it in both equations.

3. Find the error: "$x_3$ and $x_4$ are free, so I set both to 0. The solution of the system is $(42, 8, 0, 0)$."

4. Why can $(0, 0, 0, 0)$ never be the particular solution of the main example, yet it always solves $Ax = 0$?

5. Sketch from memory the solution set of a consistent system in three unknowns with one free unknown. Label a particular solution and the direction.

6. The equations $x + 2y = 4$ and $2x + 4y = 8$ [draw one line](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). Write all points on that line as a particular solution plus a multiple of one direction.

> **Answers.**
>
> 1. $x_3$ is free; call it $t$. Row 1: $x_1 = 2 - 3t$. Row 2: $x_2 = 4 + t$. General solution: $x = (2, 4, 0) + t(-3, 1, 1)$, any real $t$.
>
> 2. $x_3 = -\lambda_1 = -1$, so $\lambda_1 = 1$. $x_4 = \mu = 0$. Then $x_1 = 42 + 8 = 50$ and $x_2 = 8 + 2 = 10$. Row 1: $50 + 8(-1) - 0 = 42$. Row 2: $10 + 2(-1) + 0 = 8$.
>
> 3. That is one particular solution, not "the solution." Infinitely many exist. The answer keeps the letters: $(42, 8, 0, 0)$ $+ \lambda_1(8, 2, -1, 0)$ $+ \mu(4, -12, 0, 1)$.
>
> 4. $A$ times the zero vector is $(0, 0)$, not $(42, 8)$. A particular solution must solve $Ax = b$. For $Ax = 0$ the right-hand side is zero, so the zero vector fits.
>
> 5. A straight line in three dimensions, through one marked point, with an arrow along the line from that point. The point is the particular solution; the arrow is the direction. This matches the first panel of the figure with the line and the sheet.
>
> 6. The reduced form has rows $1, 2 \mid 4$ and $0, 0 \mid 0$. So $y$ is free; call it $t$. Then $x = 4 - 2t$. All points: $(4, 0) + t(-2, 1)$, any real $t$.

## Figures

```html figure=rref
<svg viewBox="0 0 300 112" role="img" aria-label="The augmented matrix with rows 1, 0, 8, minus 4, 42 and 0, 1, 2, 12, 8. The pivots are the 1 in column x1 of row 1 and the 1 in column x2 of row 2, so x1 and x2 are pivot columns, shaded. The columns of x3 and x4 have no pivot and are marked free.">
<style>.rref-gf { color: var(--fg); } .rref-gm { color: var(--muted); } .rref-box { fill: var(--surface); stroke: var(--accent); } .rref-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<rect class="rref-box" x="59" y="4" width="34" height="104" rx="4" pointer-events="none"/>
<rect class="rref-box" x="99" y="4" width="34" height="104" rx="4" pointer-events="none"/>
<text class="fig-note" xml:space="preserve"><tspan x="69.4" y="20">x</tspan><tspan x="76" y="23">1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="109.4" y="20">x</tspan><tspan x="116" y="23">2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="149.4" y="20">x</tspan><tspan x="156" y="23">3</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="189.4" y="20">x</tspan><tspan x="196" y="23">4</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="246.7" y="20">b</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="8" y="48">row 1</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="72.7" y="48">1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="112.7" y="48">0</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="152.7" y="48">8</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="189.4" y="48">−4</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="243.4" y="48">42</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="8" y="70">row 2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="72.7" y="70">0</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="112.7" y="70">1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="152.7" y="70">2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="189.4" y="70">12</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="246.7" y="70">8</tspan></text>
<circle class="rref-ring" cx="76" cy="44" r="9"/>
<circle class="rref-ring" cx="116" cy="66" r="9"/>
<path class="fig-line" d="M61 32 H56 V80 H61 M267 32 H272 V80 H267"/>
<path class="fig-line" d="M220 34 V78"/>
<text class="fig-text" xml:space="preserve"><tspan x="59.5" y="100">pivot</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="99.5" y="100">pivot</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="142.8" y="100">free</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="182.8" y="100">free</tspan></text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 266" role="img" aria-label="Three steps. Step 1: x3 is named lambda and x4 is named mu, and each can be any number. Step 2: row 2 reads x2 plus 2 x3 plus 12 x4 equals 8; putting in lambda and mu and moving them to the right gives x2 equals 8 minus 2 lambda minus 12 mu. Step 3: row 1 reads x1 plus 8 x3 minus 4 x4 equals 42, which gives x1 equals 42 minus 8 lambda plus 4 mu.">
<defs><g id="back-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="back-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.back-gf { color: var(--fg); } .back-gm { color: var(--muted); } .back-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="18">1  free values</tspan></text>
<rect class="back-box" x="20" y="28" width="140" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" xml:space="preserve"><tspan x="28" y="43">x</tspan><tspan x="34.6" y="46">3</tspan><tspan x="41.2" y="43"> = </tspan><tspan x="67.6" y="43">    x</tspan><tspan x="100.6" y="46">4</tspan><tspan x="107.2" y="43"> = </tspan></text><use class="back-gf" href="#back-lam" x="61" y="43"/><use class="back-gf" href="#back-mu" x="127" y="43"/>
<text class="fig-note" xml:space="preserve"><tspan x="172" y="43">any numbers</tspan></text>
<path class="fig-line" d="M8 62 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="82">2  row 2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="104">x</tspan><tspan x="34.6" y="107">2</tspan><tspan x="41.2" y="104"> + 2x</tspan><tspan x="74.2" y="107">3</tspan><tspan x="80.8" y="104"> + 12x</tspan><tspan x="120.4" y="107">4</tspan><tspan x="127" y="104"> = 8</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="124">x</tspan><tspan x="34.6" y="127">2</tspan><tspan x="41.2" y="124"> + 2</tspan><tspan x="74.2" y="124"> + 12</tspan><tspan x="113.8" y="124"> = 8</tspan></text><use class="back-gm" href="#back-lam" x="67.6" y="124"/><use class="back-gm" href="#back-mu" x="107.2" y="124"/>
<text class="fig-note" xml:space="preserve"><tspan x="188" y="124">put in </tspan><tspan x="240.8" y="124">, </tspan></text><use class="back-gm" href="#back-lam" x="234.2" y="124"/><use class="back-gm" href="#back-mu" x="254" y="124"/>
<rect class="back-box" x="20" y="133" width="134" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" xml:space="preserve"><tspan x="28" y="148">x</tspan><tspan x="34.6" y="151">2</tspan><tspan x="41.2" y="148"> = 8 − 2</tspan><tspan x="100.6" y="148"> − 12</tspan></text><use class="back-gf" href="#back-lam" x="94" y="148"/><use class="back-gf" href="#back-mu" x="133.6" y="148"/>
<path class="fig-line" d="M8 166 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="186">3  row 1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="208">x</tspan><tspan x="34.6" y="211">1</tspan><tspan x="41.2" y="208"> + 8x</tspan><tspan x="74.2" y="211">3</tspan><tspan x="80.8" y="208"> − 4x</tspan><tspan x="113.8" y="211">4</tspan><tspan x="120.4" y="208"> = 42</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="228">x</tspan><tspan x="34.6" y="231">1</tspan><tspan x="41.2" y="228"> + 8</tspan><tspan x="74.2" y="228"> − 4</tspan><tspan x="107.2" y="228"> = 42</tspan></text><use class="back-gm" href="#back-lam" x="67.6" y="228"/><use class="back-gm" href="#back-mu" x="100.6" y="228"/>
<rect class="back-box" x="20" y="237" width="134" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" xml:space="preserve"><tspan x="28" y="252">x</tspan><tspan x="34.6" y="255">1</tspan><tspan x="41.2" y="252"> = 42 − 8</tspan><tspan x="107.2" y="252"> + 4</tspan></text><use class="back-gf" href="#back-lam" x="100.6" y="252"/><use class="back-gf" href="#back-mu" x="133.6" y="252"/>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 206" role="img" aria-label="Two steps. Step 1: x has entries 42 minus 8 lambda plus 4 mu, 8 minus 2 lambda minus 12 mu, lambda, and mu, with numbers, lambda terms and mu terms in their own columns. Step 2: x is split into three vectors: 42, 8, 0, 0, plus minus 8 lambda, minus 2 lambda, lambda, 0, plus 4 mu, minus 12 mu, 0, mu, with 0 wherever a kind of term is missing.">
<defs><g id="split-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="split-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.split-gf { color: var(--fg); } .split-gm { color: var(--muted); } .split-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  collect</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="8" y="64">x =</tspan></text>
<path class="fig-line" d="M39 26 H34 V96 H39 M155 26 H160 V96 H155"/>
<text class="fig-note" xml:space="preserve"><tspan x="48.8" y="40">42</tspan><tspan x="77.6" y="40">− 8</tspan><tspan x="125.6" y="40">+ 4</tspan><tspan x="55.4" y="56">8</tspan><tspan x="77.6" y="56">− 2</tspan><tspan x="119" y="56">− 12</tspan></text><use class="split-gm" href="#split-lam" x="97.4" y="40"/><use class="split-gm" href="#split-mu" x="145.4" y="40"/><use class="split-gm" href="#split-lam" x="97.4" y="56"/><use class="split-gm" href="#split-mu" x="145.4" y="56"/><use class="split-gm" href="#split-lam" x="97.4" y="72"/><use class="split-gm" href="#split-mu" x="145.4" y="88"/>
<text class="fig-note" xml:space="preserve"><tspan x="172" y="56">numbers, </tspan><tspan x="238" y="56"> terms</tspan><tspan x="172" y="72">and </tspan><tspan x="205" y="72"> terms</tspan></text><use class="split-gm" href="#split-lam" x="231.4" y="56"/><use class="split-gm" href="#split-mu" x="198.4" y="72"/>
<path class="fig-line" d="M8 104 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="122">2  split by kind</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="170">x =</tspan></text><path class="fig-line" d="M39 132 H34 V202 H39 M59 132 H64 V202 H59"/><text class="fig-text" xml:space="preserve"><tspan x="42.4" y="146">42</tspan><tspan x="45.7" y="162">8</tspan><tspan x="45.7" y="178">0</tspan><tspan x="45.7" y="194">0</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="70" y="170">+</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="152" y="170">+</tspan></text><path class="fig-line" d="M107 132 H102 V202 H107 M141 132 H146 V202 H141"/><text class="fig-text" xml:space="preserve"><tspan x="114.1" y="146">−8</tspan><tspan x="114.1" y="162">−2</tspan><tspan x="120.7" y="194">0</tspan></text><use class="split-gf" href="#split-lam" x="127.3" y="146"/><use class="split-gf" href="#split-lam" x="127.3" y="162"/><use class="split-gf" href="#split-lam" x="120.7" y="178"/><path class="fig-line" d="M183 132 H178 V202 H183 M221 132 H226 V202 H221"/><text class="fig-text" xml:space="preserve"><tspan x="195.4" y="146">4</tspan><tspan x="188.8" y="162">−12</tspan><tspan x="198.7" y="178">0</tspan></text><use class="split-gf" href="#split-mu" x="202" y="146"/><use class="split-gf" href="#split-mu" x="208.6" y="162"/><use class="split-gf" href="#split-mu" x="198.7" y="194"/>
<text class="fig-note" xml:space="preserve"><tspan x="236" y="162">0 where</tspan><tspan x="236" y="176">none</tspan></text>
</svg>
```

```html figure=factor
<svg viewBox="0 0 300 206" role="img" aria-label="Two more steps. Step 3: minus lambda is taken out of the second vector and mu out of the third, leaving 42, 8, 0, 0 minus lambda times 8, 2, minus 1, 0 plus mu times 4, minus 12, 0, 1. Step 4: minus lambda is renamed lambda 1, so x equals 42, 8, 0, 0 plus lambda 1 times 8, 2, minus 1, 0 plus mu times 4, minus 12, 0, 1.">
<defs><g id="factor-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="factor-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.factor-gf { color: var(--fg); } .factor-gm { color: var(--muted); } .factor-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">3  take out</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="64">x =</tspan></text><path class="fig-line" d="M39 26 H34 V96 H39 M59 26 H64 V96 H59"/><text class="fig-note" xml:space="preserve"><tspan x="42.4" y="40">42</tspan><tspan x="45.7" y="56">8</tspan><tspan x="45.7" y="72">0</tspan><tspan x="45.7" y="88">0</tspan></text><rect class="factor-box" x="67" y="51" width="30" height="20" rx="4" pointer-events="none"/><rect class="factor-box" x="149" y="51" width="24" height="20" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="70" y="64">− </tspan></text><use class="factor-gf" href="#factor-lam" x="83.2" y="64"/><text class="fig-text" xml:space="preserve"><tspan x="152" y="64">+ </tspan></text><use class="factor-gf" href="#factor-mu" x="165.2" y="64"/><path class="fig-line" d="M107 26 H102 V96 H107 M141 26 H146 V96 H141"/><text class="fig-note" xml:space="preserve"><tspan x="120.7" y="40">8</tspan><tspan x="120.7" y="56">2</tspan><tspan x="117.4" y="72">−1</tspan><tspan x="120.7" y="88">0</tspan></text><path class="fig-line" d="M183 26 H178 V96 H183 M221 26 H226 V96 H221"/><text class="fig-note" xml:space="preserve"><tspan x="198.7" y="40">4</tspan><tspan x="192.1" y="56">−12</tspan><tspan x="198.7" y="72">0</tspan><tspan x="198.7" y="88">1</tspan></text>
<path class="fig-line" d="M8 102 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="122">4  rename −</tspan><tspan x="87.2" y="122"> as </tspan><tspan x="120.2" y="125">1</tspan></text><use class="factor-gf" href="#factor-lam" x="80.6" y="122"/><use class="factor-gf" href="#factor-lam" x="113.6" y="122"/><text class="fig-note" xml:space="preserve"><tspan x="8" y="170">x =</tspan></text><path class="fig-line" d="M39 132 H34 V202 H39 M59 132 H64 V202 H59"/><text class="fig-note" xml:space="preserve"><tspan x="42.4" y="146">42</tspan><tspan x="45.7" y="162">8</tspan><tspan x="45.7" y="178">0</tspan><tspan x="45.7" y="194">0</tspan></text><rect class="factor-box" x="67" y="157" width="30" height="20" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="70" y="170">+ </tspan><tspan x="89.8" y="173">1</tspan></text><use class="factor-gf" href="#factor-lam" x="83.2" y="170"/><text class="fig-note" xml:space="preserve"><tspan x="152" y="170">+ </tspan></text><use class="factor-gm" href="#factor-mu" x="165.2" y="170"/><path class="fig-line" d="M107 132 H102 V202 H107 M141 132 H146 V202 H141"/><text class="fig-note" xml:space="preserve"><tspan x="120.7" y="146">8</tspan><tspan x="120.7" y="162">2</tspan><tspan x="117.4" y="178">−1</tspan><tspan x="120.7" y="194">0</tspan></text><path class="fig-line" d="M183 132 H178 V202 H183 M221 132 H226 V202 H221"/><text class="fig-note" xml:space="preserve"><tspan x="198.7" y="146">4</tspan><tspan x="192.1" y="162">−12</tspan><tspan x="198.7" y="178">0</tspan><tspan x="198.7" y="194">1</tspan></text>
</svg>
```

```html figure=samples
<svg viewBox="0 0 300 282" role="img" aria-label="Two choices of lambda 1 and mu. Choice 1, lambda 1 equals 0 and mu equals minus 1: 42, 8, 0, 0 minus 4, minus 12, 0, 1 gives 38, 20, 0, minus 1; row 1, x1 plus 8 x3 minus 4 x4, gives 42 and row 2, x2 plus 2 x3 plus 12 x4, gives 8. Choice 2, lambda 1 equals minus 1 and mu equals 2: 42, 8, 0, 0 minus 8, 2, minus 1, 0 plus 8, minus 24, 0, 2 gives 42, minus 18, 1, 2; row 1 gives 42 and row 2 gives 8.">
<defs><g id="samples-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="samples-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.samples-gf { color: var(--fg); } .samples-gm { color: var(--muted); } .samples-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  </tspan><tspan x="34.4" y="19">1</tspan><tspan x="41" y="16"> = 0, </tspan><tspan x="87.2" y="16"> = −1</tspan></text><use class="samples-gf" href="#samples-lam" x="27.8" y="16"/><use class="samples-gf" href="#samples-mu" x="80.6" y="16"/><text class="fig-note" xml:space="preserve"><tspan x="28" y="38">  (42,   8, 0,  0)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="56">− ( 4, −12, 0,  1)</tspan></text><rect class="samples-box" x="20" y="60" width="146" height="22" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="28" y="75">= (38,  20, 0, −1)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="98">row 1: 38 + 8·0 − 4·(−1) = 42</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="116">row 2: 20 + 2·0 + 12·(−1) = 8</tspan></text>
<path class="fig-line" d="M8 130 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="150">2  </tspan><tspan x="34.4" y="153">1</tspan><tspan x="41" y="150"> = −1, </tspan><tspan x="93.8" y="150"> = 2</tspan></text><use class="samples-gf" href="#samples-lam" x="27.8" y="150"/><use class="samples-gf" href="#samples-mu" x="87.2" y="150"/><text class="fig-note" xml:space="preserve"><tspan x="28" y="172">  (42,   8,  0, 0)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="190">− ( 8,   2, −1, 0)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="208">+ ( 8, −24,  0, 2)</tspan></text><rect class="samples-box" x="20" y="212" width="146" height="22" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="28" y="227">= (42, −18,  1, 2)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="250">row 1: 42 + 8·1 − 4·2 = 42</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="268">row 2: −18 + 2·1 + 12·2 = 8</tspan></text>
</svg>
```

```html figure=columns
<svg viewBox="0 0 300 259.4" role="img" aria-label="The four columns of A as arrows in the plane: c1 is 1, 0; c2 is 0, 1; c3 is 8, 2; c4 is minus 4, 12. Starting at the origin, 8 c1 goes right to 8, 0, then 2 c2 goes up to 8, 2, then minus c3 goes straight back to the origin. In the same way minus 4 c1 goes left to minus 4, 0, then 12 c2 goes up to minus 4, 12, then minus c4 returns to the origin.">
<defs><g id="columns-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="columns-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.columns-gf { color: var(--fg); } .columns-gm { color: var(--muted); } .columns-box { fill: var(--surface); stroke: var(--accent); } .columns-arr { fill: none; stroke: var(--fg); stroke-width: 1.5; } .columns-o { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="columns-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fig-line" d="M25 224.2 H263 M110 231 V11.7"/>
<path class="columns-arr" d="M110 224.2 L246 224.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M246 224.2 L246 190.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M246 190.2 L116 222.7" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M110 224.2 L42 224.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M42 224.2 L42 20.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M42 20.2 L108.3 219.1" marker-end="url(#columns-head)"/>
<circle class="columns-o" cx="110" cy="224.2" r="4"/>
<text class="fig-text" xml:space="preserve"><tspan x="168.1" y="238.2">8c</tspan><tspan x="181.3" y="241.2">1</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="252" y="211.2">2c</tspan><tspan x="265.2" y="214.2">2</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="174.9" y="199.5">−c</tspan><tspan x="188.1" y="202.5">3</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="62.8" y="238.2">−4c</tspan><tspan x="82.6" y="241.2">1</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="9.6" y="122.2">12c</tspan><tspan x="29.4" y="125.2">2</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="80" y="122.2">−c</tspan><tspan x="93.2" y="125.2">4</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="118" y="252.2">back at 0</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="118.5" y="27">c</tspan><tspan x="125.1" y="30">1</tspan><tspan x="131.7" y="27"> = (1, 0)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="201.8" y="27">c</tspan><tspan x="208.4" y="30">2</tspan><tspan x="215" y="27"> = (0, 1)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="118.5" y="47.4">c</tspan><tspan x="125.1" y="50.4">3</tspan><tspan x="131.7" y="47.4"> = (8, 2)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="201.8" y="47.4">c</tspan><tspan x="208.4" y="50.4">4</tspan><tspan x="215" y="47.4"> = (−4, 12)</tspan></text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 346" role="img" aria-label="Two sketches. First, three axes x1, x2 and x3, with the point 5/2, 1/2, 0 on the floor and an arrow from it in one direction; the line through the point along that arrow is every solution. Second, a flat sheet drawn as a slanted outline through the point 42, 8, 0, 0, with one arrow for lambda 1 and one for mu. The choices lambda 1 equals 0, mu equals minus 1 and lambda 1 equals minus 1, mu equals 2 are two marked points of the grid.">
<defs><g id="shapes-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="shapes-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.shapes-gf { color: var(--fg); } .shapes-gm { color: var(--muted); } .shapes-box { fill: var(--surface); stroke: var(--accent); } .shapes-sol { fill: none; stroke: var(--accent); stroke-width: 2; } .shapes-pt { fill: var(--accent); stroke: var(--accent); } .shapes-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .shapes-arr { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shapes-grid { fill: none; stroke: var(--line); }</style>
<defs><marker id="shapes-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  one free: a line</tspan></text>
<path class="fig-line" d="M110 128 L46 172.8"/>
<text class="fig-note" xml:space="preserve"><tspan x="32" y="178.8">x</tspan><tspan x="38.6" y="181.8">1</tspan></text>
<path class="fig-line" d="M110 128 L269.6 157.4"/>
<text class="fig-note" xml:space="preserve"><tspan x="273.6" y="169.4">x</tspan><tspan x="280.2" y="172.4">2</tspan></text>
<path class="fig-line" d="M110 128 L110 34.4"/>
<text class="fig-note" xml:space="preserve"><tspan x="116" y="38.4">x</tspan><tspan x="122.6" y="41.4">3</tspan></text>
<path class="shapes-sol" d="M69.2 177.2 L164.8 72.9"/>
<path class="fig-line" d="M60 163 L79 166.5 M129 131.5 L79 166.5"/>
<path class="shapes-arr" d="M79 166.5 L128 113" marker-end="url(#shapes-head)"/>
<circle class="shapes-pt" cx="79" cy="166.5" r="3.5"/>
<text class="fig-note" xml:space="preserve"><tspan x="71" y="186.5">(5/2, 1/2, 0)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="138" y="117">one direction</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="172.8" y="74.9">all solutions</tspan></text>
<path class="fig-line" d="M8 200 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="220">2  two free: a sheet</tspan></text>
<path class="shapes-grid" d="M14 334 L122 310 L170 230 L62 254 z"/>
<path class="shapes-arr" d="M86 292 L122 284" marker-end="url(#shapes-head)"/>
<path class="shapes-arr" d="M86 292 L98 272" marker-end="url(#shapes-head)"/>
<circle class="shapes-pt" cx="86" cy="292" r="3.5"/>
<path class="fig-line" d="M91 292 H180"/><text class="fig-note" xml:space="preserve"><tspan x="184" y="296">(42, 8, 0, 0)</tspan></text>
<circle class="shapes-ring" cx="74" cy="312" r="3.5"/>
<path class="fig-line" d="M79 312 H180"/><text class="fig-note" xml:space="preserve"><tspan x="190.6" y="319">1</tspan><tspan x="197.2" y="316"> = 0, </tspan><tspan x="243.4" y="316"> = −1</tspan></text><use class="shapes-gm" href="#shapes-lam" x="184" y="316"/><use class="shapes-gm" href="#shapes-mu" x="236.8" y="316"/>
<circle class="shapes-ring" cx="74" cy="260" r="3.5"/>
<path class="fig-line" d="M79 260 H180"/><text class="fig-note" xml:space="preserve"><tspan x="190.6" y="267">1</tspan><tspan x="197.2" y="264"> = −1, </tspan><tspan x="250" y="264"> = 2</tspan></text><use class="shapes-gm" href="#shapes-lam" x="184" y="264"/><use class="shapes-gm" href="#shapes-mu" x="243.4" y="264"/>
<text class="fig-text" xml:space="preserve"><tspan x="132.6" y="283">1</tspan></text><use class="shapes-gf" href="#shapes-lam" x="126" y="280"/>
<text class="fig-text" xml:space="preserve"></text><use class="shapes-gf" href="#shapes-mu" x="84" y="274"/>
</svg>
```

```html figure=contrast
<svg viewBox="0 0 300 314" role="img" aria-label="Two echelon forms. First, three unknowns: rows 1, 1, 1, 3; 0, minus 2, 1, minus 1; 0, 0, 3, 3. Each of the three columns has a pivot, nothing is free, and the one solution is 1, 1, 1. Second, four unknowns: rows 1, 0, 8, minus 4, 42 and 0, 1, 2, 12, 8. Only x1 and x2 have pivots; x3 and x4 are free, and there are infinitely many solutions.">
<style>.contrast-gf { color: var(--fg); } .contrast-gm { color: var(--muted); } .contrast-box { fill: var(--surface); stroke: var(--accent); } .contrast-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  three pivots</tspan></text><rect class="contrast-box" x="59" y="26" width="34" height="112" rx="4" pointer-events="none"/><rect class="contrast-box" x="99" y="26" width="34" height="112" rx="4" pointer-events="none"/><rect class="contrast-box" x="139" y="26" width="34" height="112" rx="4" pointer-events="none"/><text class="fig-note" xml:space="preserve"><tspan x="69.4" y="42">x</tspan><tspan x="76" y="45">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="109.4" y="42">x</tspan><tspan x="116" y="45">2</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="149.4" y="42">x</tspan><tspan x="156" y="45">3</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="72.7" y="64">1</tspan></text><circle class="contrast-ring" cx="76" cy="60" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="112.7" y="64">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="64">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="206.7" y="64">3</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="72.7" y="86">0</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="109.4" y="86">−2</tspan></text><circle class="contrast-ring" cx="116" cy="82" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="86">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="203.4" y="86">−1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="72.7" y="108">0</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="112.7" y="108">0</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="152.7" y="108">3</tspan></text><circle class="contrast-ring" cx="156" cy="104" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="206.7" y="108">3</tspan></text><path class="fig-line" d="M61 48 H56 V116 H61 M225 48 H230 V116 H225"/><path class="fig-line" d="M180 50 V114"/><text class="fig-text" xml:space="preserve"><tspan x="59.5" y="134">pivot</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="99.5" y="134">pivot</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="139.5" y="134">pivot</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="156">one solution: (1, 1, 1)</tspan></text>
<path class="fig-line" d="M8 168 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="188">2  two pivots</tspan></text><rect class="contrast-box" x="59" y="198" width="34" height="90" rx="4" pointer-events="none"/><rect class="contrast-box" x="99" y="198" width="34" height="90" rx="4" pointer-events="none"/><text class="fig-note" xml:space="preserve"><tspan x="69.4" y="214">x</tspan><tspan x="76" y="217">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="109.4" y="214">x</tspan><tspan x="116" y="217">2</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="149.4" y="214">x</tspan><tspan x="156" y="217">3</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="189.4" y="214">x</tspan><tspan x="196" y="217">4</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="72.7" y="236">1</tspan></text><circle class="contrast-ring" cx="76" cy="232" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="112.7" y="236">0</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="236">8</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="189.4" y="236">−4</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="243.4" y="236">42</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="72.7" y="258">0</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="112.7" y="258">1</tspan></text><circle class="contrast-ring" cx="116" cy="254" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="258">2</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="189.4" y="258">12</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="246.7" y="258">8</tspan></text><path class="fig-line" d="M61 220 H56 V266 H61 M265 220 H270 V266 H265"/><path class="fig-line" d="M220 222 V264"/><text class="fig-text" xml:space="preserve"><tspan x="59.5" y="284">pivot</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="99.5" y="284">pivot</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="142.8" y="284">free</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="182.8" y="284">free</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="306">two free: infinitely many</tspan></text>
</svg>
```
