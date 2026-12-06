---
title: "[Draft] Systems with unknown constants: when is there one, none or many?"
date: 2026-10-25
description: "How to find which values of an unknown constant in a system give one solution, none or infinitely many: reduce the augmented matrix with the constant carried along, then read the case off the last rows with the rank test."
---

Some systems contain a constant whose value is not fixed yet, and the question is which values give one solution, which give none and which give infinitely many. Machine learning meets the same question when a system's numbers come from data or from a setting chosen later: the closed form of linear regression has one best answer only when its system has one solution ([The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The method is the one of [post 07 on rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): reduce the augmented matrix to echelon form, with the constant carried along as a letter, then compare the ranks.

## A system with two constants

In this system $x$, $y$ and $z$ are the unknowns. $\lambda$, said "lambda", and $\mu$, said "mu", are constants: fixed numbers whose values are not given.

$$
\begin{alignedat}{4}
x &{}+{}& y &{}+{}& z &{}={}& 3 \\
2x &{}+{}& \lambda y &{}+{}& 3z &{}={}& \mu \\
3x &{}+{}& 4y &{}+{}& 5z &{}={}& 9
\end{alignedat}
$$

The task is to find the values of $\lambda$ and $\mu$ for which the system has (a) a unique solution, (b) infinitely many solutions, (c) no solution. These $\lambda$ and $\mu$ belong to this problem only; they are unrelated to the values chosen for free variables in [post 08](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/).

The rank test of post 07 decides the case. $\rho(A)$, said "rho of A", is the rank of the coefficient matrix $A$: the number of non-zero rows once it is in echelon form. $\rho(A \mid b)$ is the rank of the augmented matrix, with the right-hand sides as a last column. Here the number of unknowns is 3.

| Ranks | Case |
| --- | --- |
| $\rho(A) = \rho(A \mid b) = 3$ | one solution |
| $\rho(A) = \rho(A \mid b) < 3$ | infinitely many |
| $\rho(A) \neq \rho(A \mid b)$ | no solution |

Before reading on, look at the system and guess which value of $\lambda$ will cause trouble.

## Reducing with the constants carried along

The first step writes the system as an augmented matrix. The equation with $\lambda$ and $\mu$ goes in the last row, so the letters stay out of the arithmetic until the final step.

```figure
order
The equation with λ and µ, equation 2, becomes the last row of [A | b]. Writing the equations in another order changes nothing about their solutions.
```

Elimination then makes zeros below each pivot: the leading entry of a row, its first non-zero entry ([post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)). The letters are carried along like numbers.

```figure
reduce
Each step clears the entries below one pivot. The highlighted rows changed, and the label beside each says what replaced it: R2 − 3R1 is row 2 minus three times row 1. The second step needs λ − 2 times row 2, to cancel the λ − 2 below the pivot.
```

In step 1 the end of row 2 is $9 - 3 \cdot 3 = 0$, and row 3 becomes $(0, \lambda - 2, 1 \mid \mu - 6)$, since $2 - 2 = 0$ and $3 - 2 = 1$.

One question on step 2: when $\lambda = 2$, the row operation subtracts $0$ times row 2. Is the step still allowed?

> **Answers.**
>
> Yes. Adding any multiple of another row, zero included, keeps the solutions the same. Only multiplying a row by a number needs that number to be non-zero, and no step here divides by an expression in $\lambda$, which could be zero.

## Reading the three cases off the last row

The reduced matrix has rows $(1, 1, 1 \mid 3)$, $(0, 1, 2 \mid 0)$ and $(0, 0, 5 - 2\lambda \mid \mu - 6)$. The first two rows are non-zero whatever $\lambda$ and $\mu$ are, so everything depends on the last row. Read as an equation it says

$$
(5 - 2\lambda)\, z = \mu - 6
$$

Try these first. If $5 - 2\lambda = 0$, the coefficient part of the last row is $(0, 0, 0)$: what is $\rho(A)$, and what must $\mu - 6$ be for the two ranks to be equal? If $5 - 2\lambda \neq 0$ and $\mu = 6$, is $\rho(A)$ 2 or 3, and does $\mu$ change $\rho(A \mid b)$?

> **Answers.**
>
> $\rho(A) = 2$, and $\mu - 6$ must be 0, so that both ranks are 2. With $5 - 2\lambda \neq 0$, $\rho(A) = 3$, and $\rho(A \mid b) = 3$ whatever $\mu$ is.

**One solution.** If $5 - 2\lambda = 0$, the third row of $A$ has no leading entry and $\rho(A)$ is only 2. So a unique solution needs $5 - 2\lambda \neq 0$, that is $\lambda \neq \tfrac52$. Then the last row is non-zero in $A$ and in $[A \mid b]$, whether $\mu - 6$ is zero or not, so both ranks are 3 and $\mu$ can be any real number.

**Infinitely many.** The ranks must be equal and less than 3, so both are 2. $\rho(A) = 2$ needs $5 - 2\lambda = 0$, so $\lambda = \tfrac52$. Then $\mu - 6$ must be 0 as well: if it were not, the last row of $[A \mid b]$ would be $(0, 0, 0 \mid \mu - 6)$, a non-zero row, and $\rho(A \mid b)$ would be 3. So $\lambda = \tfrac52$ and $\mu = 6$.

**No solution.** The ranks must differ. With $\lambda = \tfrac52$ and $\mu \neq 6$, $\rho(A) = 2$ and $\rho(A \mid b) = 3$, and the last row reads $0 = \mu - 6$, which is false.

```figure
cases
Three settings, one row each. The two highlighted entries of the last row decide the case. The ranks are written as rank of A, then rank of [A | b].
```

| Case | $\lambda$ | $\mu$ | Ranks |
| --- | --- | --- | --- |
| one | not $\tfrac52$ | any | 3 and 3 |
| many | $\tfrac52$ | $6$ | 2 and 2 |
| none | $\tfrac52$ | not $6$ | 2 and 3 |

Two mistakes are easy to make here. $\lambda = \tfrac52$ alone does not mean infinitely many solutions: $\mu$ then decides between many and none. And for one solution $\mu$ need not be 6: any $\mu$ will do.

The pictures of [post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) explain why. Equations 1 and 3 do not involve $\lambda$ or $\mu$, and their planes meet along a line $L$: every point $(3 + t, -2t, t)$, for any number $t$. Equation 2 is the third plane, and only it moves as $\lambda$ and $\mu$ change.

```figure
planes
The line L, where planes 1 and 3 meet, against plane 2. For λ other than 5/2, L passes through plane 2 at one point. For λ = 5/2, plane 2 runs alongside L: with µ = 6 it contains L, with µ = 8 it misses L.
```

Putting the points of $L$ into the left side of equation 2 gives

$$
\begin{aligned}
&2(3 + t) + \lambda(-2t) + 3t \\
&= 6 + (5 - 2\lambda)t
\end{aligned}
$$

When $\lambda = \tfrac52$ the $t$ cancels, so the left side is 6 at every point of $L$: the equation holds along the whole line if $\mu = 6$ and nowhere on it otherwise. With $\lambda = \tfrac52$ the left side of equation 2, $(2, \tfrac52, 3)$, is the average of the other two, $(1, 1, 1)$ and $(3, 4, 5)$. With $\mu = 6$, the average of 3 and 9, the three planes share one line like the pages of a book; with any other $\mu$ they form the tent of post 04, three planes meeting in pairs along parallel lines.

The answer can be drawn as a map of every pair $(\lambda, \mu)$.

```figure
map
Every pair (λ, µ) gives one solution, except on the dashed line λ = 5/2. On that line there is no solution, apart from the ringed point (5/2, 6), where there are infinitely many.
```

The demo sets $\lambda$ and $\mu$ with sliders and shows the last row, the ranks and the case. It starts at $\lambda = 3$, $\mu = 7$. Move $\lambda$ to $\tfrac52$, then find the one value of $\mu$ that turns no solution into infinitely many.

```js canvas title="Choose λ and µ" size=340x450 hide-code
// The system x + y + z = 3, 2x + λy + 3z = µ, 3x + 4y + 5z = 9, reduced
// to echelon form. The sliders set λ and µ. The demo writes the last row
// of the reduced augmented matrix, the two ranks and the case, and marks
// the pair (λ, µ) on a map of every pair from λ = 0 to 5 and µ = 2 to 10.
var L_MIN = 0, L_MAX = 5, L_STEP = 0.25;
var M_MIN = 2, M_MAX = 10, M_STEP = 1;
var START_L = 3, START_M = 7;
var lam = START_L, mu = START_M;

// Colours for the dark canvas: text white, the chosen pair orange,
// the line of no solution grey and dashed, the many point a white ring.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';

// The map: λ across from 0 to 5, µ up from 2 to 10.
var ML = 40, MR = 320, MT = 150, MB = 290;
function X(l) { return ML + (l - L_MIN) / (L_MAX - L_MIN) * (MR - ML); }
function Y(m) { return MB - (m - M_MIN) / (M_MAX - M_MIN) * (MB - MT); }

// The sliders.
var TL = 60, TR = 316;
var LT = 350, MUT = 418;           // track heights for λ and µ
function toX(v, min, max) { return TL + (v - min) / (max - min) * (TR - TL); }
function fromX(px, min, max, step) {
  var v = min + (px - TL) / (TR - TL) * (max - min);
  v = Math.round((v - min) / step) * step + min;
  return Math.max(min, Math.min(max, v));
}

// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}

// The last row of the reduced matrix is (0, 0, 5 - 2λ | µ - 6).
// The case follows from the ranks of A and of [A | b].
function caseOf(l, m) {
  var c = 5 - 2 * l, r = m - 6;
  var rankA = c !== 0 ? 3 : 2;
  var rankAb = (c !== 0 || r !== 0) ? 3 : 2;
  if (rankA !== rankAb) return { name: 'none', rankA: rankA, rankAb: rankAb };
  if (rankA === 3) return { name: 'one', rankA: 3, rankAb: 3 };
  return { name: 'many', rankA: 2, rankAb: 2 };
}

function slider(name, value, y, min, max) {
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + fmt(value), 16, y - 14);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);
  ctx.textAlign = 'left';
  var c = 5 - 2 * lam, r = mu - 6, k = caseOf(lam, mu);

  // The last row, and the equation it stands for.
  ctx.font = '14px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('last row:', 16, 22);
  ctx.fillStyle = TEXT;
  ctx.fillText('0   0   ' + fmt(c) + '  |  ' + fmt(r), 110, 22);
  ctx.fillStyle = DIM;
  ctx.fillText('means ' + fmt(c) + '·z = ' + fmt(r), 16, 46);
  ctx.fillText('ranks: A ' + k.rankA + ', [A | b] ' + k.rankAb, 16, 70);
  ctx.fillStyle = TEXT;
  if (k.name === 'one') {
    var z = r / c, y = -2 * z, x = 3 - y - z;
    ctx.fillText('one: (' + fmt(x) + ', ' + fmt(y) + ', ' + fmt(z) + ')', 16, 96);
  } else if (k.name === 'none') {
    ctx.fillText('none: 0 = ' + fmt(r) + ' is false', 16, 96);
  } else {
    ctx.fillText('many: 0 = 0, a whole line', 16, 96);
  }

  // The map: every pair gives one solution, except the dashed line
  // λ = 5/2 (none) and the ringed point (5/2, 6) (many).
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('every pair (λ, µ):', 16, 130);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(ML + 0.5, MT + 0.5, MR - ML - 1, MB - MT - 1);
  ctx.fillText('dot blue: one solution', ML + 6, MT + 16);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(X(2.5), MT); ctx.lineTo(X(2.5), MB); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = TEXT;
  ctx.beginPath(); ctx.arc(X(2.5), Y(6), 6, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('0', X(0), MB + 14);
  ctx.fillText('5/2', X(2.5), MB + 14);
  ctx.fillText('5', X(5), MB + 14);
  ctx.textAlign = 'right';
  ctx.fillText('2', ML - 6, MB);
  ctx.fillText('6', ML - 6, Y(6) + 4);
  ctx.fillText('10', ML - 6, MT + 10);
  // The chosen pair: a filled dot, blue where there is one solution.
  ctx.fillStyle = k.name === 'one' ? ONE : MOVE;
  ctx.beginPath(); ctx.arc(X(lam), Y(mu), 5, 0, Math.PI * 2); ctx.fill();

  slider('λ', lam, LT, L_MIN, L_MAX);
  slider('µ', mu, MUT, M_MIN, M_MAX);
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
  if (Math.abs(pos.y - MUT) < 26) return 'm';
  return null;
}
function setFrom(which, pos) {
  if (which === 'l') lam = fromX(pos.x, L_MIN, L_MAX, L_STEP);
  else mu = fromX(pos.x, M_MIN, M_MAX, M_STEP);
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
  // A touch anywhere else still scrolls the page.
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

The same test in code reads the case from the last row:

```js
// The last row of the reduced matrix is (0, 0, c | r),
// with c = 5 - 2λ and r = µ - 6.
function caseOf(lambda, mu) {
  const c = 5 - 2 * lambda, r = mu - 6;
  const rankA = c !== 0 ? 3 : 2;               // row 3 of A non-zero?
  const rankAb = c !== 0 || r !== 0 ? 3 : 2;   // row 3 of [A | b] non-zero?
  if (rankA !== rankAb) return 'none';
  return rankA === 3 ? 'one' : 'many';
}

caseOf(3, 7);    // 'one'
caseOf(2.5, 6);  // 'many'
caseOf(2.5, 8);  // 'none'
```

Finish this one: with $\lambda = 3$ and $\mu = 7$ the last row is $(0, 0, -1 \mid 1)$, so $z = -1$. Find $y$ from row 2 and $x$ from row 1, and check the answer in equation 2.

> **Answers.**
>
> Row 2 says $y + 2z = 0$, so $y = 2$. Row 1 says $x + y + z = 3$, so $x = 2$. The solution is $(2, 2, -1)$. Check: $2 \cdot 2 + 3 \cdot 2 + 3 \cdot (-1) = 7 = \mu$.

## Why the last entry is left alone

In step 2 the last entry of row 3 stayed $\mu - 6$, and it can look as if the row operation was applied only to the coefficients. It was applied to the whole row, right-hand side included.

```figure
entry
The operation R3 − (λ − 2)R2, one column at a time. Row 2 ends in 0, so the right-hand entry loses (λ − 2) · 0 = 0 and stays µ − 6.
```

Every row operation acts on the whole row, both sides of the equation, or it would change the system. The right-hand entry stays $\mu - 6$ only because the entry of row 2 above it is 0. Echelon form asks for zeros below each pivot in the coefficient part only; the entries to the right of a pivot and in the last column can be anything.

## A larger system with one constant

The same method works on a bigger system. This one has four equations in five unknowns and one constant $a$, and the task is to find all solutions for each real value of $a$.

$$
\begin{aligned}
-2x_1 + 4x_2 - 2x_3 & \\
{} - x_4 + 4x_5 &= -3 \\[6pt]
4x_1 - 8x_2 + 3x_3 & \\
{} - 3x_4 + x_5 &= 2 \\[6pt]
x_1 - 2x_2 + x_3 & \\
{} - x_4 + x_5 &= 0 \\[6pt]
x_1 - 2x_2 & \\
{} - 3x_4 + 4x_5 &= a
\end{aligned}
$$

Each equation takes two lines. The fourth has no $x_3$ term, so its row of the matrix has 0 in that column.

```figure
swap
Step 2 swaps rows 1 and 3, so the first pivot is 1. Each whole row moves, its right-hand side included.
```

A pivot of $-2$ would work, but every step would then need halves or multiples of $-2$; a 1 keeps the arithmetic whole. The swap moves both sides of each equation, so the system is the same set of equations in another order.

```figure
clear
Step 3 clears column 1 below the pivot. The label beside each highlighted row says what replaced it.
```

After step 3, column 2 is all zeros below row 1, so the next pivot is in column 3. Pivots must step to the right as the rows go down, like a staircase (post 06). Row 4 breaks the pattern.

```figure
stair
The dashed staircase runs under the leading entries of rows 1 to 3. Everything below it must be 0, and row 4 starts in column 3, left of row 3's step. Subtracting rows 2 and 3 from row 4 clears it.
```

A row whose leading entry sits too far left can be fixed by a swap or by clearing that entry. A swap does not help here, since rows 2 and 4 both start in column 3, so the entry is cleared. $R_4 - R_2 - R_3$ is two operations in one: subtract row 2, then subtract row 3. On the right, $a - 2 - (-3) = a + 1$.

The coefficient part now has three non-zero rows, with pivots in columns 1, 3 and 4, and a fourth row of zeros. So $\rho(A) = 3$ whatever $a$ is.

## Making the leading entries 1

Two more operations make each leading entry 1: multiply row 2 by $-1$ and row 3 by $-\tfrac13$. Multiplying a row by a non-zero number multiplies both sides of its equation, so the solutions stay the same.

```figure
scale
The row echelon form of the system, with a leading 1 in each non-zero row. Rows 2 and 3 were scaled.
```

Read back as equations, the first three rows of the row echelon form say

$$
\begin{aligned}
x_1 - 2x_2 + x_3 - x_4 + x_5 &= 0 \\
x_3 - x_4 + 3x_5 &= -2 \\
x_4 - 2x_5 &= 1
\end{aligned}
$$

The fourth row says $0 = a + 1$.

## Which values of a give which case

Before reading on, decide what $a + 1$ must be for the system to have any solution.

> **Answers.**
>
> It must be 0, so $a = -1$.

For any $a$ other than $-1$, the last row of $[A \mid b]$ is $(0, 0, 0, 0, 0 \mid a + 1)$ with $a + 1$ not zero. It is a non-zero row, so $\rho(A \mid b) = 4$ while $\rho(A) = 3$, and there is no solution. A matrix with four rows and six columns can have rank 4; the zero row of $A$ is what keeps $\rho(A)$ at 3.

```figure
acases
Only a = −1 makes the last equation true. Every other value leaves 0 equal to a non-zero number.
```

For $a = -1$ the last row is all zeros, so $\rho(A) = \rho(A \mid b) = 3$. There are five unknowns, $x_1$ to $x_5$, so the ranks are equal and less than the number of unknowns: infinitely many solutions.

No value of $a$ gives exactly one solution. One solution needs the rank to equal the number of unknowns, 5, and $A$ has only three pivots. Two unknowns are always left free.

## A particular solution, then the general solution

For $a = -1$, the columns of $x_1$, $x_3$ and $x_4$ hold the pivots. The other two unknowns, $x_2$ and $x_5$, are free variables: they can take any value, and the pivot unknowns follow from them.

```figure
pivotcols
The pivot columns, boxed, belong to x1, x3 and x4. The columns of x2 and x5 have no pivot, so x2 and x5 are free.
```

A **particular solution** is one solution, any one (post 08). The simplest sets the free variables to 0. What is left says that the pivot columns, taken in the right amounts, add up to the right-hand side:

$$
\begin{aligned}
x_1 \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ x_3 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}
&+ x_4 \begin{bmatrix} -1 \\ -1 \\ 1 \\ 0 \end{bmatrix} \\
&= \begin{bmatrix} 0 \\ -2 \\ 1 \\ 0 \end{bmatrix}
\end{aligned}
$$

The staircase makes this easy to solve from the bottom up, one unknown per row:

$$
\begin{alignedat}{2}
&R_3: \quad & x_4 &= 1 \\
&R_2: & x_3 - x_4 &= -2 \\
& & x_3 &= -1 \\
&R_1: & x_1 + x_3 - x_4 &= 0 \\
& & x_1 &= 2
\end{alignedat}
$$

The particular solution is $x = (2, 0, -1, 1, 0)$, the values of $x_1$ to $x_5$ in order. It checks in all four original equations with $a = -1$, here with the terms that are 0 left out:

$$
\begin{aligned}
-2 \cdot 2 - 2 \cdot (-1) - 1 &= -3 \\
4 \cdot 2 + 3 \cdot (-1) - 3 \cdot 1 &= 2 \\
2 + (-1) - 1 &= 0 \\
2 - 3 \cdot 1 &= -1
\end{aligned}
$$

For every solution, the free variables get names. Call them $x_2 = \lambda_1$ and $x_5 = \lambda_2$, where $\lambda_1$ and $\lambda_2$ are any real numbers; the subscripts keep them apart from the $\lambda$ of the first problem. Back substitution ([post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)), again from the bottom row up:

$$
\begin{aligned}
x_4 &= 1 + 2\lambda_2 \\
x_3 &= -2 + x_4 - 3\lambda_2 \\
&= -1 - \lambda_2 \\
x_1 &= 2\lambda_1 - x_3 + x_4 - \lambda_2 \\
&= 2\lambda_1 + (1 + \lambda_2) \\
&\qquad + (1 + 2\lambda_2) - \lambda_2 \\
&= 2 + 2\lambda_1 + 2\lambda_2
\end{aligned}
$$

Splitting each component into a constant part, a $\lambda_1$ part and a $\lambda_2$ part gives the general solution, the set of all solutions:

$$
\begin{aligned}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \end{bmatrix}
&= \begin{bmatrix} 2 \\ 0 \\ -1 \\ 1 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} \\
&\quad + \lambda_2 \begin{bmatrix} 2 \\ 0 \\ -1 \\ 2 \\ 1 \end{bmatrix}
\end{aligned}
$$

for all real $\lambda_1$ and $\lambda_2$. As a set it is written $\{x \in \mathbb{R}^5 : x = \dots,\ \lambda_1, \lambda_2 \in \mathbb{R}\}$, with the right side above in place of the dots. $\mathbb{R}^5$ is the set of lists of five real numbers, one for each unknown. The first vector is the particular solution. Each of the other two gives 0 in every equation of the system with all right-hand sides 0, so adding any multiple of them to a solution gives another solution. The names of the free variables do not matter: $x_2 = s$ and $x_5 = t$ give the same set.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\lambda$, $\mu$ | "lambda", "mu" | the two constants of the first system |
| $\rho(A)$ | "rho of A" | the rank of $A$: non-zero rows in echelon form |
| $[A \mid b]$ | "A augmented with b" | $A$ with the right-hand sides as a last column |
| $a$ | "a" | the constant of the second system |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two" | the values given to the free variables $x_2$, $x_5$ |
| $\mathbb{R}^5$ | "R five" | lists of five real numbers |

## What to remember

- A constant in a system is carried through elimination as a letter. Put the row that holds it last when you can.
- Adding a multiple of another row is allowed for any multiplier, even one that may be 0. Never divide by an expression that may be 0.
- Each row operation acts on the whole row, the right-hand side included. An entry stays the same when the entry it is combined with is 0.
- The case comes from the last rows: a non-zero coefficient there gives a pivot; a zero coefficient with a non-zero right side gives $0 = c$ and no solution; an all-zero row gives nothing.
- For the first system: one solution for $\lambda \neq \tfrac52$ and any $\mu$; infinitely many for $\lambda = \tfrac52$, $\mu = 6$; none for $\lambda = \tfrac52$, $\mu \neq 6$.
- Fewer pivots than unknowns rules out one solution for every value of the constant: the second system has no solution for $a \neq -1$ and infinitely many for $a = -1$.
- A general solution is a particular solution plus any combination of one vector for each free variable.

## Test yourself

1. A system reduces to a last row $(0, 0, k - 4 \mid m + 1)$, with the rows above it non-zero and in echelon form, and three unknowns. For which values of $k$ and $m$ is there one solution, none, infinitely many?
2. In the first system take $\lambda = 1$ and $\mu = 6$. Find the solution and check it in all three equations.
3. Find the error: "When $\lambda = \tfrac52$ the last row of $A$ is zero, so the first system has infinitely many solutions for $\lambda = \tfrac52$."
4. Write two equations in $x$ and $y$ with a constant $k$ that have no solution for exactly one value of $k$ and one solution for every other value.
5. Sketch the map of pairs $(\lambda, \mu)$ for the first system from memory, and mark where each case lies.
6. From post 04: for $\lambda = \tfrac52$ and $\mu = 8$, no two of the three planes are parallel. Which picture of no solution do they make?

> **Answers.**
>
> 1. One solution when $k \neq 4$, for any $m$. Infinitely many when $k = 4$ and $m = -1$. None when $k = 4$ and $m \neq -1$.
> 2. The last row is $(0, 0, 3 \mid 0)$, so $z = 0$; then $y + 2z = 0$ gives $y = 0$ and $x + y + z = 3$ gives $x = 3$. Check: $3 = 3$, $2 \cdot 3 = 6$, $3 \cdot 3 = 9$.
> 3. The conclusion leaves out $\mu$. With $\lambda = \tfrac52$, $\rho(A) = 2$, and the case depends on $\mu$: infinitely many only for $\mu = 6$, none for every other $\mu$.
> 4. One way: $x + y = 1$ and $x + ky = 2$. Subtracting gives $(k - 1)y = 1$. For $k = 1$ it reads $0 = 1$, no solution; for any other $k$, $y = 1/(k - 1)$ and one solution.
> 5. The whole plane is one solution, except the vertical line $\lambda = \tfrac52$, which is no solution, with the one point $(\tfrac52, 6)$ on it where there are infinitely many.
> 6. The tent: the three planes meet in pairs along three parallel lines, with no point on all three.

## Figures

```html figure=order
<svg viewBox="0 0 300 172" role="img" aria-label="Two panels. Panel 1: the system x plus y plus z equals 3, 2x plus lambda y plus 3z equals mu, 3x plus 4y plus 5z equals 9, with equation 2 highlighted. Panel 2: the augmented matrix with rows 1, 1, 1 bar 3; 3, 4, 5 bar 9; and 2, lambda, 3 bar mu, the row from equation 2 last and highlighted.">
  <style>.order-new { fill: var(--surface); stroke: var(--accent); } .order-lam { fill: none; stroke: var(--fg); stroke-width: 1.1; }</style>
  <text class="fig-text" x="8.0" y="16">1  the system</text>
  <rect class="order-new" x="40.0" y="43.0" width="200.0" height="16.0" rx="3" pointer-events="none"/>
  <text class="fig-note" x="8.0" y="38">eq 1</text>
  <text class="fig-note"><tspan x="73.4" y="38">x</tspan><tspan x="88.7" y="38">+</tspan><tspan x="117.4" y="38">y</tspan><tspan x="132.7" y="38">+</tspan><tspan x="161.4" y="38">z</tspan><tspan x="178.7" y="38">=</tspan><tspan x="196.0" y="38">3</tspan></text>
  <text class="fig-note" x="8.0" y="54">eq 2</text>
  <path class="order-lam" d="M112.0 46 L116.4 54 M114.1 49.8 L111.8 54"/>
  <text class="fig-text"><tspan x="66.8" y="54">2x</tspan><tspan x="88.7" y="54">+</tspan><tspan x="110.8" y="54"> y</tspan><tspan x="132.7" y="54">+</tspan><tspan x="154.8" y="54">3z</tspan><tspan x="178.7" y="54">=</tspan><tspan x="196.0" y="54">µ</tspan></text>
  <text class="fig-note" x="8.0" y="70">eq 3</text>
  <text class="fig-note"><tspan x="66.8" y="70">3x</tspan><tspan x="88.7" y="70">+</tspan><tspan x="110.8" y="70">4y</tspan><tspan x="132.7" y="70">+</tspan><tspan x="154.8" y="70">5z</tspan><tspan x="178.7" y="70">=</tspan><tspan x="196.0" y="70">9</tspan></text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-text" x="8.0" y="104">2  [A | b]</text>
  <rect class="order-new" x="23.0" y="147.0" width="138.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M24 113 H20 V164 H24 M160 113 H164 V164 H160"/>
  <path class="fig-line" d="M124 115 V162"/>
  <text class="fig-note"><tspan x="36.7" y="126">1</tspan><tspan x="68.7" y="126">1</tspan><tspan x="100.7" y="126">1</tspan><tspan x="140.7" y="126">3</tspan></text>
  <text class="fig-note"><tspan x="36.7" y="142">3</tspan><tspan x="68.7" y="142">4</tspan><tspan x="100.7" y="142">5</tspan><tspan x="140.7" y="142">9</tspan></text>
  <path class="order-lam" d="M69.9 150 L74.3 158 M72.0 153.8 L69.7 158"/>
  <text class="fig-text"><tspan x="36.7" y="158">2</tspan><tspan x="68.7" y="158"> </tspan><tspan x="100.7" y="158">3</tspan><tspan x="140.7" y="158">µ</tspan></text>
  <text class="fig-note" x="176.0" y="126">from eq 1</text>
  <text class="fig-note" x="176.0" y="142">from eq 3</text>
  <text class="fig-text" x="176.0" y="158">from eq 2</text>
</svg>
```

```html figure=reduce
<svg viewBox="0 0 300 176" role="img" aria-label="Two steps. Step 1: R2 minus 3 R1 and R3 minus 2 R1 give rows 0, 1, 2 bar 0 and 0, lambda minus 2, 1 bar mu minus 6. Step 2: R3 minus lambda minus 2 times R2 gives the last row 0, 0, 5 minus 2 lambda, bar mu minus 6.">
  <style>.reduce-new { fill: var(--surface); stroke: var(--accent); } .reduce-lam { fill: none; stroke: var(--fg); stroke-width: 1.1; }</style>
  <text class="fig-text" x="8.0" y="16">1  clear col 1</text>
  <rect class="reduce-new" x="11.0" y="43.0" width="170.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="reduce-new" x="11.0" y="59.0" width="170.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M12 25 H8 V76 H12 M180 25 H184 V76 H180"/>
  <path class="fig-line" d="M134 27 V74"/>
  <text class="fig-note"><tspan x="20.7" y="38">1</tspan><tspan x="56.7" y="38">1</tspan><tspan x="102.7" y="38">1</tspan><tspan x="156.7" y="38">3</tspan></text>
  <text class="fig-text"><tspan x="20.7" y="54">0</tspan><tspan x="56.7" y="54">1</tspan><tspan x="102.7" y="54">2</tspan><tspan x="156.7" y="54">0</tspan></text>
  <path class="reduce-lam" d="M44.7 62 L49.1 70 M46.8 65.8 L44.5 70"/>
  <text class="fig-text"><tspan x="20.7" y="70">0</tspan><tspan x="43.5" y="70">  − 2</tspan><tspan x="102.7" y="70">1</tspan><tspan x="143.5" y="70">µ − 6</tspan></text>
  <text class="fig-text" x="194.0" y="54">R<tspan dy="3">2</tspan><tspan dy="-3"> − 3R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-text" x="194.0" y="70">R<tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 90 H292"/>
  <text class="fig-text" x="8.0" y="108">2  clear col 2</text>
  <rect class="reduce-new" x="11.0" y="151.0" width="170.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M12 117 H8 V168 H12 M180 117 H184 V168 H180"/>
  <path class="fig-line" d="M134 119 V166"/>
  <text class="fig-note"><tspan x="20.7" y="130">1</tspan><tspan x="56.7" y="130">1</tspan><tspan x="102.7" y="130">1</tspan><tspan x="156.7" y="130">3</tspan></text>
  <text class="fig-note"><tspan x="20.7" y="146">0</tspan><tspan x="56.7" y="146">1</tspan><tspan x="102.7" y="146">2</tspan><tspan x="156.7" y="146">0</tspan></text>
  <path class="reduce-lam" d="M120.4 154 L124.8 162 M122.5 157.8 L120.2 162"/>
  <text class="fig-text"><tspan x="20.7" y="162">0</tspan><tspan x="56.7" y="162">0</tspan><tspan x="86.2" y="162">5 − 2 </tspan><tspan x="143.5" y="162">µ − 6</tspan></text>
  <text class="fig-text" x="194.0" y="162">R<tspan dy="3">3</tspan><tspan dy="-3"> − (  − 2)R</tspan><tspan dy="3">2</tspan></text>
  <path class="reduce-lam" d="M234.8 154 L239.2 162 M236.9 157.8 L234.6 162"/>
</svg>
```

```html figure=entry
<svg viewBox="0 0 300 104" role="img" aria-label="The operation R3 minus lambda minus 2 times R2, one column at a time. Column x: 0 minus lambda minus 2 times 0 is 0. Column y: lambda minus 2 minus lambda minus 2 times 1 is 0. Column z: 1 minus lambda minus 2 times 2 is 5 minus 2 lambda. Right-hand side: mu minus 6 minus lambda minus 2 times 0 is mu minus 6, highlighted.">
  <style>.entry-new { fill: var(--surface); stroke: var(--accent); } .entry-lam { fill: none; stroke: var(--fg); stroke-width: 1.1; } .entry-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-text" x="49.4" y="16">R<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="151.4" y="16">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="202.2" y="16">new R<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M8 24 H292"/>
  <rect class="entry-new" x="32.0" y="81.0" width="224.0" height="16.0" rx="3" pointer-events="none"/>
  <path class="entry-lamq" d="M103.0 32 L107.4 40 M105.1 35.8 L102.8 40"/>
  <text class="fig-note"><tspan x="8.0" y="40">x</tspan><tspan x="52.7" y="40">0</tspan><tspan x="82.0" y="40">− (  − 2) ·</tspan><tspan x="154.7" y="40">0</tspan><tspan x="172.7" y="40">=</tspan><tspan x="218.7" y="40">0</tspan></text>
  <path class="entry-lamq" d="M40.7 48 L45.1 56 M42.8 51.8 L40.5 56"/>
  <path class="entry-lamq" d="M103.0 48 L107.4 56 M105.1 51.8 L102.8 56"/>
  <text class="fig-note"><tspan x="8.0" y="56">y</tspan><tspan x="39.5" y="56">  − 2</tspan><tspan x="82.0" y="56">− (  − 2) ·</tspan><tspan x="154.7" y="56">1</tspan><tspan x="172.7" y="56">=</tspan><tspan x="218.7" y="56">0</tspan></text>
  <path class="entry-lamq" d="M103.0 64 L107.4 72 M105.1 67.8 L102.8 72"/>
  <path class="entry-lamq" d="M236.4 64 L240.8 72 M238.5 67.8 L236.2 72"/>
  <text class="fig-note"><tspan x="8.0" y="72">z</tspan><tspan x="52.7" y="72">1</tspan><tspan x="82.0" y="72">− (  − 2) ·</tspan><tspan x="154.7" y="72">2</tspan><tspan x="172.7" y="72">=</tspan><tspan x="202.2" y="72">5 − 2 </tspan></text>
  <path class="entry-lam" d="M103.0 80 L107.4 88 M105.1 83.8 L102.8 88"/>
  <text class="fig-text"><tspan x="8.0" y="88">b</tspan><tspan x="39.5" y="88">µ − 6</tspan><tspan x="82.0" y="88">− (  − 2) ·</tspan><tspan x="154.7" y="88">0</tspan><tspan x="172.7" y="88">=</tspan><tspan x="205.5" y="88">µ − 6</tspan></text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 100" role="img" aria-label="Three settings and the last row of the reduced augmented matrix. Lambda 3, mu 7: last row 0, 0, minus 1 bar 1; ranks 3 and 3; one solution. Lambda 5/2, mu 6: last row all zeros; ranks 2 and 2; many solutions. Lambda 5/2, mu 8: last row 0, 0, 0 bar 2; ranks 2 and 3; no solution. The last two entries of each row are highlighted.">
  <style>.cases-new { fill: var(--surface); stroke: var(--accent); } .cases-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8.0" y="16">setting</text>
  <text class="fig-note" x="123.6" y="16">last row</text>
  <text class="fig-note" x="209.5" y="16">ranks</text>
  <text class="fig-note" x="252.0" y="16">case</text>
  <path class="fig-line" d="M8 24 H292"/>
  <rect class="cases-new" x="143.0" y="31.0" width="52.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M110 29 H107 V47 H110 M196 29 H199 V47 H196"/>
  <path class="fig-line" d="M170 31 V46"/>
  <path class="cases-lamq" d="M9.2 34 L13.6 42 M11.3 37.8 L9.0 42"/>
  <text class="fig-note"><tspan x="8.0" y="42">  = 3, µ = 7</tspan><tspan x="114.7" y="42">0</tspan><tspan x="132.7" y="42">0</tspan><tspan class="fig-text" x="149.4" y="42">−1</tspan><tspan class="fig-text" x="180.7" y="42">1</tspan><tspan x="212.8" y="42">3, 3</tspan></text>
  <text class="fig-text" x="252.0" y="42">one</text>
  <rect class="cases-new" x="143.0" y="53.0" width="52.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M110 51 H107 V69 H110 M196 51 H199 V69 H196"/>
  <path class="fig-line" d="M170 53 V68"/>
  <path class="cases-lamq" d="M9.2 56 L13.6 64 M11.3 59.8 L9.0 64"/>
  <text class="fig-note"><tspan x="8.0" y="64">  = 5/2, µ = 6</tspan><tspan x="114.7" y="64">0</tspan><tspan x="132.7" y="64">0</tspan><tspan class="fig-text" x="152.7" y="64">0</tspan><tspan class="fig-text" x="180.7" y="64">0</tspan><tspan x="212.8" y="64">2, 2</tspan></text>
  <text class="fig-text" x="252.0" y="64">many</text>
  <rect class="cases-new" x="143.0" y="75.0" width="52.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M110 73 H107 V91 H110 M196 73 H199 V91 H196"/>
  <path class="fig-line" d="M170 75 V90"/>
  <path class="cases-lamq" d="M9.2 78 L13.6 86 M11.3 81.8 L9.0 86"/>
  <text class="fig-note"><tspan x="8.0" y="86">  = 5/2, µ = 8</tspan><tspan x="114.7" y="86">0</tspan><tspan x="132.7" y="86">0</tspan><tspan class="fig-text" x="152.7" y="86">0</tspan><tspan class="fig-text" x="180.7" y="86">2</tspan><tspan x="212.8" y="86">2, 3</tspan></text>
  <text class="fig-text" x="252.0" y="86">none</text>
</svg>
```

```html figure=planes
<svg viewBox="0 0 300 148" role="img" aria-label="Three sketches of a line L, where planes 1 and 3 meet, and plane 2. With lambda 3, L passes through plane 2 at one point. With lambda 5/2 and mu 6, L lies in plane 2. With lambda 5/2 and mu 8, L runs beside plane 2 and never meets it.">
  <style>.planes-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; } .planes-plane { fill: var(--surface); stroke: var(--muted); } .planes-l { fill: none; stroke: var(--accent); stroke-width: 2; } .planes-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="34.5" y="16">  = 3</text>
  <path class="planes-lamq" d="M35.7 8 L40.1 16 M37.8 11.8 L35.5 16"/>
  <path class="planes-plane" d="M10 84 H64 L92 44 H38 Z"/>
  <path class="planes-l" d="M44 24 L60 104"/>
  <circle class="planes-pt" cx="52" cy="64" r="3.5"/>
  <text class="fig-text" x="21.3" y="122">one point</text>
  <text class="fig-note" x="132.5" y="16">µ = 6</text>
  <path class="planes-plane" d="M108 84 H162 L190 44 H136 Z"/>
  <path class="planes-l" d="M106 80 L192 48"/>
  <text class="fig-text" x="116.0" y="122">whole line</text>
  <text class="fig-note" x="230.5" y="16">µ = 8</text>
  <path class="planes-plane" d="M206 84 H260 L288 44 H234 Z"/>
  <path class="planes-l" d="M204 52 L290 20"/>
  <text class="fig-text" x="220.6" y="122">no point</text>
  <text class="fig-note" x="74.1" y="140">  = 5/2 in the last two</text>
  <path class="planes-lamq" d="M75.3 132 L79.7 140 M77.4 135.8 L75.1 140"/>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 152" role="img" aria-label="The plane of all pairs lambda, mu, from lambda 0 to 5 and mu 2 to 10. Every pair has one solution, except on the vertical dashed line lambda equals 5/2, where there is no solution, and at the single ringed point lambda 5/2, mu 6, where there are many.">
  <style>.map-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; } .map-one { fill: var(--surface); stroke: var(--line); } .map-none { fill: none; stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .map-many { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="map-one" x="44" y="24" width="240" height="104"/>
  <path class="map-none" d="M164.0 24 V128"/>
  <circle class="map-many" cx="164.0" cy="76" r="5"/>
  <path class="fig-line" d="M44 128 v4 M164.0 128 v4 M284 128 v4 M44 128 h-4 M44 76 h-4 M44 24 h-4"/>
  <text class="fig-note" x="40.7" y="144">0</text>
  <text class="fig-note" x="154.1" y="144">5/2</text>
  <text class="fig-note" x="280.7" y="144">5</text>
  <text class="fig-note" x="292.0" y="132"> </text>
  <path class="map-lamq" d="M293.2 124 L297.6 132 M295.3 127.8 L293.0 132"/>
  <text class="fig-note" x="29.4" y="132">2</text>
  <text class="fig-note" x="29.4" y="80">6</text>
  <text class="fig-note" x="22.8" y="28">10</text>
  <text class="fig-note" x="29.4" y="14">µ</text>
  <text class="fig-text" x="52.0" y="37">one solution</text>
  <text class="fig-text" x="172.0" y="37">none on the line</text>
  <text class="fig-text" x="174.0" y="80">many: the point</text>
</svg>
```

```html figure=swap
<svg viewBox="0 0 300 204" role="img" aria-label="Two panels. Panel 1: the augmented matrix of the system with a, whose first entry, minus 2, is highlighted. Panel 2: rows 1 and 3 swapped, so the row 1, minus 2, 1, minus 1, 1 bar 0 is on top.">
  <style>.swap-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="16">1  as given</text>
  <rect class="swap-new" x="17.0" y="27.0" width="26.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan class="fig-text" x="23.4" y="38">−2</tspan><tspan x="52.7" y="38">4</tspan><tspan x="75.4" y="38">−2</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">4</tspan><tspan x="161.4" y="38">−3</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="54">4</tspan><tspan x="49.4" y="54">−8</tspan><tspan x="78.7" y="54">3</tspan><tspan x="101.4" y="54">−3</tspan><tspan x="130.7" y="54">1</tspan><tspan x="164.7" y="54">2</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="70">1</tspan><tspan x="49.4" y="70">−2</tspan><tspan x="78.7" y="70">1</tspan><tspan x="101.4" y="70">−1</tspan><tspan x="130.7" y="70">1</tspan><tspan x="164.7" y="70">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="86">1</tspan><tspan x="49.4" y="86">−2</tspan><tspan x="78.7" y="86">0</tspan><tspan x="101.4" y="86">−3</tspan><tspan x="130.7" y="86">4</tspan><tspan x="164.7" y="86">a</tspan></text>
  <text class="fig-text" x="194.0" y="38">pivot −2</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8.0" y="120">2  swap R<tspan dy="3">1</tspan><tspan dy="-3">, R</tspan><tspan dy="3">3</tspan></text>
  <rect class="swap-new" x="17.0" y="131.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="swap-new" x="17.0" y="163.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 129 H14 V196 H18 M180 129 H184 V196 H180"/>
  <path class="fig-line" d="M150 131 V194"/>
  <text class="fig-text"><tspan x="26.7" y="142">1</tspan><tspan x="49.4" y="142">−2</tspan><tspan x="78.7" y="142">1</tspan><tspan x="101.4" y="142">−1</tspan><tspan x="130.7" y="142">1</tspan><tspan x="164.7" y="142">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="158">4</tspan><tspan x="49.4" y="158">−8</tspan><tspan x="78.7" y="158">3</tspan><tspan x="101.4" y="158">−3</tspan><tspan x="130.7" y="158">1</tspan><tspan x="164.7" y="158">2</tspan></text>
  <text class="fig-text"><tspan x="23.4" y="174">−2</tspan><tspan x="52.7" y="174">4</tspan><tspan x="75.4" y="174">−2</tspan><tspan x="101.4" y="174">−1</tspan><tspan x="130.7" y="174">4</tspan><tspan x="161.4" y="174">−3</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="190">1</tspan><tspan x="49.4" y="190">−2</tspan><tspan x="78.7" y="190">0</tspan><tspan x="101.4" y="190">−3</tspan><tspan x="130.7" y="190">4</tspan><tspan x="164.7" y="190">a</tspan></text>
  <text class="fig-text" x="194.0" y="142">was R<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="194.0" y="174">was R<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=clear
<svg viewBox="0 0 300 100" role="img" aria-label="Step 3: R2 minus 4 R1, R3 plus 2 R1 and R4 minus R1 give rows 0, 0, minus 1, 1, minus 3 bar 2; 0, 0, 0, minus 3, 6 bar minus 3; and 0, 0, minus 1, minus 2, 3 bar a. The changed rows are highlighted.">
  <style>.clear-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="16">3  clear col 1</text>
  <rect class="clear-new" x="17.0" y="43.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="clear-new" x="17.0" y="59.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="clear-new" x="17.0" y="75.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan x="26.7" y="38">1</tspan><tspan x="49.4" y="38">−2</tspan><tspan x="78.7" y="38">1</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">1</tspan><tspan x="164.7" y="38">0</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="54">0</tspan><tspan x="52.7" y="54">0</tspan><tspan x="75.4" y="54">−1</tspan><tspan x="104.7" y="54">1</tspan><tspan x="127.4" y="54">−3</tspan><tspan x="164.7" y="54">2</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="70">0</tspan><tspan x="52.7" y="70">0</tspan><tspan x="78.7" y="70">0</tspan><tspan x="101.4" y="70">−3</tspan><tspan x="130.7" y="70">6</tspan><tspan x="161.4" y="70">−3</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="86">0</tspan><tspan x="52.7" y="86">0</tspan><tspan x="75.4" y="86">−1</tspan><tspan x="101.4" y="86">−2</tspan><tspan x="130.7" y="86">3</tspan><tspan x="164.7" y="86">a</tspan></text>
  <text class="fig-text" x="194.0" y="54">R<tspan dy="3">2</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-text" x="194.0" y="70">R<tspan dy="3">3</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-text" x="194.0" y="86">R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
</svg>
```

```html figure=stair
<svg viewBox="0 0 300 212" role="img" aria-label="Two panels with a staircase line under the leading entries 1, minus 1 and minus 3 in columns 1, 3 and 4. Panel 1: row 4 starts with minus 1 in column 3, left of row 3's leading entry, highlighted. Panel 2: R4 minus R2 minus R3 turns row 4 into 0, 0, 0, 0, 0 bar a plus 1.">
  <style>.stair-new { fill: var(--surface); stroke: var(--accent); } .stair-step { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8.0" y="16">1  out of step</text>
  <path class="stair-step" d="M17 26 V42 H69 V58 H95 V74 H150"/>
  <rect class="stair-new" x="69.0" y="75.0" width="26.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="38">1</tspan><tspan x="49.4" y="38">−2</tspan><tspan x="78.7" y="38">1</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">1</tspan><tspan x="164.7" y="38">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="54">0</tspan><tspan x="52.7" y="54">0</tspan><tspan class="fig-text" x="75.4" y="54">−1</tspan><tspan x="104.7" y="54">1</tspan><tspan x="127.4" y="54">−3</tspan><tspan x="164.7" y="54">2</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="70">0</tspan><tspan x="52.7" y="70">0</tspan><tspan x="78.7" y="70">0</tspan><tspan class="fig-text" x="101.4" y="70">−3</tspan><tspan x="130.7" y="70">6</tspan><tspan x="161.4" y="70">−3</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="86">0</tspan><tspan x="52.7" y="86">0</tspan><tspan class="fig-text" x="75.4" y="86">−1</tspan><tspan x="101.4" y="86">−2</tspan><tspan x="130.7" y="86">3</tspan><tspan x="164.7" y="86">a</tspan></text>
  <text class="fig-text" x="194.0" y="86">left of the</text>
  <text class="fig-note" x="194.0" y="100">step above</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-text" x="8.0" y="130">2  clear it</text>
  <path class="stair-step" d="M17 140 V156 H69 V172 H95 V188 H150"/>
  <rect class="stair-new" x="17.0" y="189.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 139 H14 V206 H18 M180 139 H184 V206 H180"/>
  <path class="fig-line" d="M150 141 V204"/>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="152">1</tspan><tspan x="49.4" y="152">−2</tspan><tspan x="78.7" y="152">1</tspan><tspan x="101.4" y="152">−1</tspan><tspan x="130.7" y="152">1</tspan><tspan x="164.7" y="152">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="168">0</tspan><tspan x="52.7" y="168">0</tspan><tspan class="fig-text" x="75.4" y="168">−1</tspan><tspan x="104.7" y="168">1</tspan><tspan x="127.4" y="168">−3</tspan><tspan x="164.7" y="168">2</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="184">0</tspan><tspan x="52.7" y="184">0</tspan><tspan x="78.7" y="184">0</tspan><tspan class="fig-text" x="101.4" y="184">−3</tspan><tspan x="130.7" y="184">6</tspan><tspan x="161.4" y="184">−3</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="200">0</tspan><tspan x="52.7" y="200">0</tspan><tspan x="78.7" y="200">0</tspan><tspan x="104.7" y="200">0</tspan><tspan x="130.7" y="200">0</tspan><tspan x="158.1" y="200">a+1</tspan></text>
  <text class="fig-text" x="194.0" y="200">R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">3</tspan></text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 100" role="img" aria-label="The row echelon form: rows 1, minus 2, 1, minus 1, 1 bar 0; 0, 0, 1, minus 1, 3 bar minus 2; 0, 0, 0, 1, minus 2 bar 1; and 0, 0, 0, 0, 0 bar a plus 1. Row 2 was multiplied by minus 1 and row 3 by minus one third; both are highlighted.">
  <style>.scale-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="16">leading 1s</text>
  <rect class="scale-new" x="17.0" y="43.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="scale-new" x="17.0" y="59.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan x="26.7" y="38">1</tspan><tspan x="49.4" y="38">−2</tspan><tspan x="78.7" y="38">1</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">1</tspan><tspan x="164.7" y="38">0</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="54">0</tspan><tspan x="52.7" y="54">0</tspan><tspan x="78.7" y="54">1</tspan><tspan x="101.4" y="54">−1</tspan><tspan x="130.7" y="54">3</tspan><tspan x="161.4" y="54">−2</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="70">0</tspan><tspan x="52.7" y="70">0</tspan><tspan x="78.7" y="70">0</tspan><tspan x="104.7" y="70">1</tspan><tspan x="127.4" y="70">−2</tspan><tspan x="164.7" y="70">1</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="86">0</tspan><tspan x="52.7" y="86">0</tspan><tspan x="78.7" y="86">0</tspan><tspan x="104.7" y="86">0</tspan><tspan x="130.7" y="86">0</tspan><tspan x="158.1" y="86">a+1</tspan></text>
  <text class="fig-text" x="194.0" y="54">−1 · R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="194.0" y="70">−1/3 · R<tspan dy="3">3</tspan></text>
</svg>
```

```html figure=acases
<svg viewBox="0 0 300 118" role="img" aria-label="A number line of a from minus 4 to 2, dashed everywhere except a ring at a equals minus 1. Every a other than minus 1 makes the last row read 0 equals a plus 1, which is false, so there is no solution. At a equals minus 1 it reads 0 equals 0 and there are many solutions. No value of a gives one solution.">
  <style>.acases-none { fill: none; stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .acases-many { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="acases-none" d="M44 50 H276"/>
  <path class="fig-line" d="M52 50 v4"/>
  <text class="fig-note" x="45.4" y="68">−4</text>
  <path class="fig-line" d="M88 50 v4"/>
  <text class="fig-note" x="81.4" y="68">−3</text>
  <path class="fig-line" d="M124 50 v4"/>
  <text class="fig-note" x="117.4" y="68">−2</text>
  <path class="fig-line" d="M160 50 v4"/>
  <text class="fig-note" x="153.4" y="68">−1</text>
  <path class="fig-line" d="M196 50 v4"/>
  <text class="fig-note" x="192.7" y="68">0</text>
  <path class="fig-line" d="M232 50 v4"/>
  <text class="fig-note" x="228.7" y="68">1</text>
  <path class="fig-line" d="M268 50 v4"/>
  <text class="fig-note" x="264.7" y="68">2</text>
  <circle class="acases-many" cx="160" cy="50" r="5"/>
  <text class="fig-text" x="8.0" y="16">any other a: none</text>
  <text class="fig-note" x="8.0" y="32">0 = a + 1 is false (dashed)</text>
  <text class="fig-text" x="170.0" y="88">a = −1: many</text>
  <path class="fig-line" d="M160 56 V80 H166"/>
  <text class="fig-note" x="8.0" y="110">one solution: no value of a</text>
</svg>
```

```html figure=pivotcols
<svg viewBox="0 0 300 126" role="img" aria-label="The row echelon form with a equals minus 1, so the last row is all zeros. The columns of x1, x3 and x4 hold the leading entries and are boxed as pivot columns; the columns of x2 and x5 are marked free.">
  <style>.pivotcols-new { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="pivotcols-new" x="18.0" y="34.0" width="24.0" height="66.0" rx="3" pointer-events="none"/>
  <rect class="pivotcols-new" x="70.0" y="34.0" width="24.0" height="66.0" rx="3" pointer-events="none"/>
  <rect class="pivotcols-new" x="96.0" y="34.0" width="24.0" height="66.0" rx="3" pointer-events="none"/>
  <text class="fig-text" x="23.4" y="16">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="49.4" y="16">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="75.4" y="16">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="101.4" y="16">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="127.4" y="16">x<tspan dy="3">5</tspan></text>
  <path class="fig-line" d="M18 35 H14 V102 H18 M180 35 H184 V102 H180"/>
  <path class="fig-line" d="M150 37 V100"/>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="48">1</tspan><tspan x="49.4" y="48">−2</tspan><tspan class="fig-text" x="78.7" y="48">1</tspan><tspan class="fig-text" x="101.4" y="48">−1</tspan><tspan x="130.7" y="48">1</tspan><tspan x="164.7" y="48">0</tspan></text>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="64">0</tspan><tspan x="52.7" y="64">0</tspan><tspan class="fig-text" x="78.7" y="64">1</tspan><tspan class="fig-text" x="101.4" y="64">−1</tspan><tspan x="130.7" y="64">3</tspan><tspan x="161.4" y="64">−2</tspan></text>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="80">0</tspan><tspan x="52.7" y="80">0</tspan><tspan class="fig-text" x="78.7" y="80">0</tspan><tspan class="fig-text" x="104.7" y="80">1</tspan><tspan x="127.4" y="80">−2</tspan><tspan x="164.7" y="80">1</tspan></text>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="96">0</tspan><tspan x="52.7" y="96">0</tspan><tspan class="fig-text" x="78.7" y="96">0</tspan><tspan class="fig-text" x="104.7" y="96">0</tspan><tspan x="130.7" y="96">0</tspan><tspan x="164.7" y="96">0</tspan></text>
  <text class="fig-note" x="42.8" y="118">free</text>
  <text class="fig-note" x="120.8" y="118">free</text>
  <text class="fig-text" x="194.0" y="54">a = −1, so</text>
  <text class="fig-note" x="194.0" y="70">row 4 is all 0</text>
</svg>
```
