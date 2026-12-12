---
title: "[Draft] Infinitely many solutions: particular and general solutions"
date: 2026-10-25
description: "How to write down every solution of a system that has infinitely many: one particular solution, plus any sum of multiples of a few fixed directions, one for each free unknown."
---

When a system of linear equations has infinitely many solutions, all of them can still be written down at once. They always have the same shape: one solution, plus any sum of multiples of a few fixed directions, one for each unknown that is free. Machine learning meets this case when a model has more weights than the data can pin down: many settings of the weights then fit the training rows exactly (the case with exactly one answer is in [The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)).

## The rank test, recalled

The rank of a matrix $A$, written $\rho(A)$ and said "rho of A", is the number of pivots in an echelon form of $A$ ([Rank, and telling how many solutions a system has](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). For a system $AX = b$ with $n$ unknowns, two ranks and $n$ decide the case:

| Ranks | Case |
| --- | --- |
| $\rho(A) \neq \rho(A \mid b)$ | no solution |
| $\rho(A) = \rho(A \mid b) = n$ | exactly one |
| $\rho(A) = \rho(A \mid b) < n$ | infinitely many |

$\rho(A)$ is never more than $n$, so when the two ranks are equal, "not equal to $n$", as the test is often written, means less than $n$. In post 07 the system $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $x_2 + x_3 = 2$ reached an echelon form with a pivot in every column. Both ranks were 3, equal to the number of unknowns, and back substitution gave the one solution $(1, 1, 1)$.

## A system already in reduced echelon form

Here is a system of two equations in four unknowns, as a matrix and written out with each unknown in its own column:

$$
\begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix}
=
\begin{bmatrix} 42 \\ 8 \end{bmatrix}
$$

$$
\begin{alignedat}{5}
x_1 & & &{}+{}& 8x_3 &{}-{}& 4x_4 &{}={}& 42 \\
& & x_2 &{}+{}& 2x_3 &{}+{}& 12x_4 &{}={}& 8
\end{alignedat}
$$

Two equations cannot fix four unknowns, so a system like this has either no solution or infinitely many. Before reading on, decide which unknowns have a pivot in their column, and which can take any value.

The augmented matrix $[A \mid b]$ needs no row operations: it is already in reduced row echelon form. Each leading entry is 1, each is the only non-zero entry in its column, and the second sits one step to the right of the first ([Echelon form, reduced echelon form, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)).

```figure
rref
The two pivots sit in the columns of x1 and x2. The columns of x3 and x4 have no pivot, so x3 and x4 are free.
```

A **free variable** is an unknown whose column has no pivot. No row fixes its value, so it can be any number; once the free values are chosen, each row fixes the one unknown that has its pivot. Here $x_1$ and $x_2$ are the basic variables and $x_3$ and $x_4$ are free.

## Naming the free variables

A free unknown can be 0, 1, $-1$, 1.5 or any other real number, and the answer has to hold for every one of them. So each free unknown gets a letter that stands for "any number": $x_3 = \lambda$ and $x_4 = \mu$, where $\lambda$ is the Greek letter lambda and $\mu$ is mu. Each row then gives its basic unknown in terms of $\lambda$ and $\mu$.

```figure
back
Each row, read as an equation, fixes one basic unknown once λ and μ are chosen. Row 2 gives x2 and row 1 gives x1.
```

So $x_1$ and $x_2$ are written in terms of the chosen numbers, and they change when $\lambda$ or $\mu$ changes.

One question on step 2: row 2 gives $x_2$ at once, without knowing $x_1$ first. Why?

> **Answers.**
>
> Row 2 has 0 in the column of $x_1$. In reduced echelon form each pivot column has zeros everywhere except at its pivot, so each row holds exactly one basic unknown and can be solved on its own.

## The ranks: 2 and 2, against 4 unknowns

$A$ has two pivots (and two non-zero rows, the other way to count). The column $b$ adds no pivot, so $[A \mid b]$ has rank 2 as well:

$$
\rho(A) = \rho(A \mid b) = 2 < 4 = n
$$

The ranks are equal, so the system is consistent: it has at least one solution. They are less than the number of unknowns, so it has infinitely many. The gap, $4 - 2 = 2$, is the number of free unknowns, because each unknown either has a pivot or is free.

## Splitting the solution into parts

Collecting the four values gives the solution as one vector $x$, the column of unknowns $X$ written out:

$$
x = \begin{bmatrix} 42 - 8\lambda + 4\mu \\ 8 - 2\lambda - 12\mu \\ \lambda \\ \mu \end{bmatrix}
$$

A vector whose entries are sums can be split into a sum of vectors, because vectors are added entry by entry ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)). A two-entry example:

$$
\begin{bmatrix} a - b \\ a + b \end{bmatrix}
=
\begin{bmatrix} a \\ a \end{bmatrix}
+
\begin{bmatrix} -b \\ b \end{bmatrix}
$$

The same split on the solution separates the plain numbers, the $\lambda$ terms and the $\mu$ terms.

```figure
split
Step 1 writes each entry with its plain number, λ term and μ term in their own columns. Step 2 pulls the columns apart into three vectors, with 0 wherever a kind of term is missing.
```

Each of the last two vectors now has one letter in every entry, so that letter can be taken out as a factor.

```figure
factor
The same frame as before. Step 3 takes out −λ and μ, which leaves two vectors of plain numbers. Step 4 only renames −λ as λ1.
```

Step 3 is scaling a vector read backwards: $-\lambda$ times $(8, 2, -1, 0)$ is $(-8\lambda, -2\lambda, \lambda, 0)$. Step 4 is allowed because $\lambda$ can be any number, so $-\lambda$ can be any number too, and calling it $\lambda_1$ (said "lambda one") removes the minus sign.

## The solution set

Every solution of the system is one vector of this form, and every vector of this form is a solution:

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix} \\
&\lambda_1, \mu \in \mathbb{R}
\end{aligned}
$$

$\mathbb{R}$ is the set of real numbers, and $\lambda_1, \mu \in \mathbb{R}$ says that $\lambda_1$ and $\mu$ can each be any real number, in any combination. As a set this is written $\{x \in \mathbb{R}^4 \mid x = \dots\}$, where $\mathbb{R}^4$ is all lists of four real numbers and the bar reads "such that".

Each choice of $\lambda_1$ and $\mu$ gives one solution. Before looking at the figure, work out the solutions for $\lambda_1 = 0, \mu = -1$ and for $\lambda_1 = -1, \mu = 2$, and put each into both equations.

```figure
samples
Two choices, each turned into one solution and checked in both rows. Row 1 is x1 + 8x3 − 4x4 and row 2 is x2 + 2x3 + 12x4.
```

Fixing $\lambda_1$ and $\mu$ gives one solution, so to give all of them the answer keeps $\lambda_1$ and $\mu$ as letters. The rank test already says "infinitely many" before any solving; this form is what lists them.

Infinitely many solutions does not mean that any four numbers will do. Change one entry of a solution, for example $(38, 20, 0, -1)$ to $(39, 20, 0, -1)$, and row 1 gives 43, not 42.

## What the set looks like

With one free unknown the solution set is a line; with two it is a flat sheet, a plane. Post 07 ends with the system $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $2x_1 + 3x_3 = 5$. Its reduced echelon form is

$$
\left[\begin{array}{ccc|c}
1 & 0 & \tfrac32 & \tfrac52 \\
0 & 1 & -\tfrac12 & \tfrac12 \\
0 & 0 & 0 & 0
\end{array}\right]
$$

Both ranks are 2 and there are 3 unknowns, so one unknown is free. Name it, write the other two in terms of it, and split the solution into a constant vector and one direction, as above.

> **Answers.**
>
> $x_3$ is free; call it $t$. Row 2 gives $x_2 - \tfrac12 t = \tfrac12$, so $x_2 = \tfrac12 + \tfrac12 t$. Row 1 gives $x_1 + \tfrac32 t = \tfrac52$, so $x_1 = \tfrac52 - \tfrac32 t$. The solution is $x = (\tfrac52, \tfrac12, 0) + t(-\tfrac32, \tfrac12, 1)$ for any real $t$. Check in the third original equation: $2(\tfrac52 - \tfrac32 t) + 3t = 5$.

```figure
shapes
One free unknown gives a line: start at one solution and move any distance along one direction. Two free unknowns give a flat sheet through one solution, with one direction for each free unknown; the second panel is a sketch, since four dimensions cannot be drawn.
```

Moving one step along the line from $(\tfrac52, \tfrac12, 0)$ reaches $(1, 1, 1)$, the solution of post 07's first system. That system shares the first two equations, so its one solution lies on this line too.

In the demo, the sliders choose $\lambda_1$ and $\mu$; the ring moves over the sheet and both rows are worked with the numbers of $x$. Find a choice that makes $x_2 = 0$.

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

draw();
```

## Particular and general solution

The vector $(42, 8, 0, 0)$, which the choice $\lambda_1 = \mu = 0$ gives, is a **particular solution**: one solution of $AX = b$. The two direction vectors solve a different system, $Ax = 0$: the same left sides with every right-hand side 0. A system like that is called homogeneous ([Homogeneous systems: Ax = 0](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)). The **general solution** is the whole set: a particular solution plus every sum of multiples of solutions of $Ax = 0$.

> **Two uses of the words.** The class notes call only the direction terms "the general solutions", and the constant vector the particular solution. This page follows slide 37 and the textbook, where the general solution is the whole set.

The same answer can be reached from the columns of $A$. Multiplying $A$ by $x$ takes $x_1$ of the first column, $x_2$ of the second, and so on, and adds them:

$$
\begin{aligned}
&x_1 \begin{bmatrix} 1 \\ 0 \end{bmatrix}
+ x_2 \begin{bmatrix} 0 \\ 1 \end{bmatrix} \\
&{}+ x_3 \begin{bmatrix} 8 \\ 2 \end{bmatrix}
+ x_4 \begin{bmatrix} -4 \\ 12 \end{bmatrix}
= \begin{bmatrix} 42 \\ 8 \end{bmatrix}
\end{aligned}
$$

Call the columns $c_1$ to $c_4$. Since $c_1 = (1, 0)$ and $c_2 = (0, 1)$, taking 42 of $c_1$ and 8 of $c_2$ gives $(42, 8)$ at once. That is the particular solution $(42, 8, 0, 0)$, found by looking.

Other solutions come from adding a vector that $A$ turns into 0: a sum of multiples of the columns that adds up to nothing. Since $a$ of $c_1$ plus $b$ of $c_2$ is $(a, b)$, those two columns make any two-entry vector, so $c_3$ and $c_4$ can each be built from them.

```figure
columns
Two walks that start and end at 0. Eight of c1 and two of c2 reach the tip of c3, so taking c3 away returns to 0. The second walk does the same with c4.
```

The first walk says $8c_1 + 2c_2 - c_3 = 0$, so $A$ times $(8, 2, -1, 0)$ is 0. The second says $-4c_1 + 12c_2 - c_4 = 0$, so $A$ times $(-4, 12, 0, -1)$ is 0. Adding either vector, or any multiple of it, to a solution gives another solution, because multiplying by $A$ works term by term:

$$
\begin{aligned}
A(p + v) &= Ap + Av \\
&= b + 0 = b
\end{aligned}
$$

Here $p$ is a particular solution and $v$ is any solution of $Ax = 0$. The reverse also holds: if $x$ and $p$ both solve $AX = b$, then

$$
\begin{aligned}
A(x - p) &= Ax - Ap \\
&= b - b = 0
\end{aligned}
$$

so every solution is $p$ plus a solution of $Ax = 0$. Putting the pieces together gives the general solution

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \lambda_2 \begin{bmatrix} -4 \\ 12 \\ 0 \\ -1 \end{bmatrix}
\end{aligned}
$$

for any real $\lambda_1$ and $\lambda_2$. The last vector is $-1$ times the $(4, -12, 0, 1)$ found by back substitution, and $\lambda_2 = -\mu$, so the two forms describe the same set.

Neither the particular solution nor the direction vectors are unique. Starting from $(38, 20, 0, -1)$ instead of $(42, 8, 0, 0)$: does the set change?

> **Answers.**
>
> No. $(38, 20, 0, -1)$ is itself a solution ($\lambda_1 = 0, \mu = -1$), and any one solution can serve as the particular solution. In the same way, any non-zero multiple of a direction gives the same set of points, as $(4, -12, 0, 1)$ and $(-4, 12, 0, -1)$ show.

## Contrast with one solution

```figure
contrast
With a pivot in every column nothing is free, and the general solution is one point. With two free columns there is one direction for each.
```

When every column is a pivot column, $Ax = 0$ has only the solution $x = 0$, and the general solution is the particular solution alone. Each column without a pivot adds one free unknown and one direction. For the rank, a row is non-zero if any entry, $b$ included, is non-zero; and back substitution works on the echelon form, not on the original equations.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\rho(A)$ | "rho of A" | the rank: the number of pivots |
| $n$ | "n" | the number of unknowns |
| $\lambda$, $\mu$ | "lambda", "mu" | any values of the free $x_3$, $x_4$ |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two" | the free values after renaming |
| $\mathbb{R}$, $\mathbb{R}^4$ | "R", "R four" | real numbers; lists of four of them |
| $\in$ | "is in" | belongs to a set |
| $c_1 \dots c_4$ | "c one" | the columns of $A$ |
| $p$, $v$ | "p", "v" | a particular solution; a solution of $Ax = 0$ |
| $t$ | "t" | any value of the one free unknown |

## What to remember

- A free variable is an unknown whose column has no pivot; it can take any value, and each row then fixes one basic unknown.
- The number of free unknowns is $n - \rho(A)$, the number of unknowns minus the rank.
- Give each free unknown a letter, solve for the basic unknowns, then split the solution into a constant vector and one vector for each letter.
- The constant vector is a particular solution. The other vectors solve $Ax = 0$.
- The general solution is the whole set: a particular solution plus every sum of multiples of solutions of $Ax = 0$. One free unknown gives a line of solutions, two give a plane.
- Neither the particular solution nor the directions are unique; different choices describe the same set.
- With a pivot in every column there is nothing free, and the one solution is the particular solution.

## Test yourself

1. A system in three unknowns has a reduced echelon form with rows $[1\ 0\ 3 \mid 2]$ and $[0\ 1\ {-1} \mid 4]$. Which unknown is free? Write the general solution.
2. In the four-unknown system above, which values of $\lambda_1$ and $\mu$ give the solution $(50, 10, -1, 0)$? Check it in both rows.
3. Find the error: "$x_3$ and $x_4$ are free, so I set both to 0. The solution of the system is $(42, 8, 0, 0)$."
4. Why can $(0, 0, 0, 0)$ never be the particular solution of this system, while it is always a solution of $Ax = 0$?
5. Sketch, from memory, the solution set of a system in three unknowns with one free unknown. Label a particular solution and the direction.
6. From post 04: $x + 2y = 4$ and $2x + 4y = 8$ draw one line. Write its points in the same form: a particular solution plus a multiple of one direction.

> **Answers.**
>
> 1. $x_3$ is free; call it $t$. Row 1 gives $x_1 = 2 - 3t$ and row 2 gives $x_2 = 4 + t$. The general solution is $x = (2, 4, 0) + t(-3, 1, 1)$ for any real $t$.
> 2. $x_3 = -\lambda_1 = -1$ gives $\lambda_1 = 1$, and $x_4 = \mu = 0$. Then $x_1 = 42 + 8 = 50$ and $x_2 = 8 + 2 = 10$. Row 1: $50 + 8(-1) - 0 = 42$. Row 2: $10 + 2(-1) + 0 = 8$.
> 3. Setting the free values to 0 gives one particular solution, not the solution of the system. The system has infinitely many solutions, and the answer must keep the free values as letters: $(42, 8, 0, 0)$ $+ \lambda_1(8, 2, -1, 0)$ $+ \mu(4, -12, 0, 1)$.
> 4. $A$ times the zero vector is $(0, 0)$, which is not the right-hand side $(42, 8)$. A particular solution must solve $AX = b$. For $Ax = 0$ the right-hand side is zero, so the zero vector always solves it.
> 5. A straight line in three dimensions through one marked point, with an arrow along the line from that point: the point is the particular solution and the arrow the direction, as in the first panel of the figure on what the set looks like.
> 6. The reduced form has rows $[1\ 2 \mid 4]$ and $[0\ 0 \mid 0]$, so $y$ is free; call it $t$. Then $x = 4 - 2t$, and the points are $(4, 0) + t(-2, 1)$ for any real $t$.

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

