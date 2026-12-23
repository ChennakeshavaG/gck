---
title: "Systems with unknown constants: when is there one, none or many?"
date: 2026-10-25
description: "Carry a constant through row reduction as a letter, then read off which values give one solution, none, or infinitely many."
---

Sometimes a system of equations contains a constant whose value is not fixed yet. In machine learning this happens when the numbers of a system come from data, or from a setting chosen later: the [closed form of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) gives one best answer only when its system has exactly one solution. So the question matters: for which values of a constant does the system have one solution, which give none, and which give infinitely many?

The method is nothing new. Write the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), reduce to echelon form, and apply the [rank test](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/). The only difference is that the constant travels through the row operations as a letter instead of a number, and the final rows contain expressions in that letter, so you ask when those expressions are 0.

## A system with two constants

Here is a system of three equations in three unknowns $x$, $y$, $z$, with two constants $\lambda$ ("lambda") and $\mu$ ("mu"). Their values are fixed but not given.

$$
\begin{alignedat}{4}
x &{}+{}& y &{}+{}& z &{}={}& 3 \\
2x &{}+{}& \lambda y &{}+{}& 3z &{}={}& \mu \\
3x &{}+{}& 4y &{}+{}& 5z &{}={}& 9
\end{alignedat}
$$

The task: find the values of $\lambda$ and $\mu$ that give (a) exactly one solution, (b) infinitely many, (c) none.

These $\lambda$ and $\mu$ are not the same as the letters used for free unknowns in the post on [particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/). There the letters stood for values the unknowns could take. Here the letters are fixed numbers whose value we have not chosen yet.

### A reminder of the rank test

The [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) $\rho(A)$ ("rho of A") is the number of non-zero rows once the coefficient matrix is in echelon form. $\rho(A \mid b)$ is the rank of the augmented matrix, which includes the right-hand sides as a last column. With 3 unknowns:

| ranks | case |
| --- | --- |
| $\rho(A) = \rho(A \mid b) = 3$ | one solution |
| $\rho(A) = \rho(A \mid b) < 3$ | infinitely many |
| $\rho(A) \neq \rho(A \mid b)$ | no solution |

Before reading on, look at the system and guess: which value of $\lambda$ do you expect to cause trouble?

### Putting the letters last

The first move is to reorder the equations so that equation 2, the one carrying $\lambda$ and $\mu$, sits in the last row of the augmented matrix. Reordering equations changes nothing about the solutions. The rows become $1, 1, 1 \mid 3$; then $3, 4, 5 \mid 9$; then $2, \lambda, 3 \mid \mu$.

```figure
order
The system with equation 2 highlighted, then the augmented matrix with that row moved to the bottom.
```

Why put it last? Because the letters stay out of the arithmetic until the very end. If equation 2 were left in row 2, the first elimination step would produce $0, \lambda - 2, 1 \mid \mu - 6$ in that row, with $\lambda - 2$ as the [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) (the leading entry, in [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)). A pivot of 0 is not allowed, and $\lambda - 2 = 0$ when $\lambda = 2$, so that value would need its own separate working. Moving the row to the bottom avoids all of this.

### Row reduction

The goal of each step is to create zeros below each pivot, working left to right. Letters are handled exactly like numbers in every [row operation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

**Step 1: clear column 1.** Apply $R_2 \to R_2 - 3R_1$ and $R_3 \to R_3 - 2R_1$.

Row 2 becomes $0, 1, 2 \mid 0$. The right-hand side: $9 - 3 \cdot 3 = 0$.

Row 3 becomes $0, \lambda - 2, 1 \mid \mu - 6$. Each entry: $2 - 2 = 0$, then $\lambda - 2 \cdot 1 = \lambda - 2$, then $3 - 2 \cdot 1 = 1$, and the right-hand side $\mu - 2 \cdot 3 = \mu - 6$.

**Step 2: clear column 2.** The pivot in row 2 is 1, and $\lambda - 2$ sits below it, so the operation is $R_3 \to R_3 - (\lambda - 2)R_2$, subtracting $\lambda - 2$ copies of row 2.

Row 3 becomes $0, 0, 5 - 2\lambda \mid \mu - 6$.

```figure
reduce
Both elimination steps, with the changed rows highlighted and the operation beside each.
```

Here is a question worth pausing on. When $\lambda = 2$, step 2 subtracts $0$ times row 2. Is that a valid row operation?

> **Answers.** Yes. Adding any multiple of another row, including zero, keeps the solutions. The rule that requires a non-zero number applies only when you multiply a row by a scalar (scaling a row by zero would destroy information). No step here multiplies row 3 by, or divides by, an expression in $\lambda$ that could be zero.

### Why the right-hand side stayed the same

It looks as though step 2 was applied only to the coefficient columns, leaving $\mu - 6$ untouched. It was applied to the whole row, right-hand side included. Before reading on, ask yourself: why did $\mu - 6$ not change?

```figure
entry
The operation on each column separately, one column to a line, with the right-hand side, b, highlighted.
```

The answer is that row 2 ends in 0:

$$
\mu - 6 - (\lambda - 2) \cdot 0
= \mu - 6
$$

By contrast, the third entry did change: $1 - 2(\lambda - 2) = 5 - 2\lambda$, because row 2 has a 2 in that column, not a 0.

Every row operation acts on both sides of the equation. If you applied it to the left side only, you would in general get a different system with different solutions. Echelon form asks for zeros below each pivot of the coefficient part. Entries to the right of a pivot, and in the last column, can be anything.

### Reading the three cases

The reduced rows are $1, 1, 1 \mid 3$; then $0, 1, 2 \mid 0$; then $0, 0, 5 - 2\lambda \mid \mu - 6$. The first two rows are non-zero for every $\lambda$ and $\mu$, so the last row decides everything. As an equation, it reads:

$$
(5 - 2\lambda)\, z = \mu - 6
$$

Try these before looking at the answers:

- If $5 - 2\lambda = 0$, what is $\rho(A)$? What must $\mu - 6$ be for the two ranks to match?
- If $5 - 2\lambda \neq 0$ and $\mu = 6$, is $\rho(A)$ equal to 2 or 3? Does $\mu$ affect $\rho(A \mid b)$?

> **Answers.** When $5 - 2\lambda = 0$, the coefficient part of row 3 is all zeros, so $\rho(A) = 2$. For the ranks to match, $\mu - 6$ must also be 0, giving both ranks equal to 2. For the second question: $5 - 2\lambda \neq 0$ means row 3 of $A$ is non-zero, so $\rho(A) = 3$. The augmented row is non-zero whether $\mu - 6$ is 0 or not (the coefficient entry alone makes it non-zero), so $\rho(A \mid b) = 3$ for every $\mu$.

**One solution.** The coefficient part of row 3 needs a leading entry, so $5 - 2\lambda \neq 0$, which means $\lambda \neq \tfrac52$. Row 3 is then non-zero in both $A$ and $[A \mid b]$ regardless of $\mu$. Both ranks are 3. Any real $\mu$ works.

**Infinitely many.** Both ranks must be equal and below 3, so both must be 2. $\rho(A) = 2$ requires $\lambda = \tfrac52$. But $\mu - 6$ must also be 0, because otherwise the last row of $[A \mid b]$ reads $0, 0, 0 \mid \mu - 6$, which is non-zero, pushing $\rho(A \mid b)$ to 3. So the conditions are $\lambda = \tfrac52$ and $\mu = 6$.

**No solution.** The ranks differ. This needs $\lambda = \tfrac52$ (so $\rho(A) = 2$) and $\mu \neq 6$ (so $\rho(A \mid b) = 3$). The last row reads $0 = \mu - 6$, a [false equation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/).

```figure
cases
Three settings and the resulting last row: λ = 3 and µ = 7 gives one solution, λ = 5/2 and µ = 6 gives many, λ = 5/2 and µ = 8 gives none.
```

| case | $\lambda$ | $\mu$ |
| --- | --- | --- |
| one | not $\tfrac52$ | any |
| many | $\tfrac52$ | $6$ |
| none | $\tfrac52$ | not $6$ |

Two easy mistakes to watch for. First, $\lambda = \tfrac52$ alone does not guarantee infinitely many solutions: $\mu$ then decides between many and none. Second, one solution does not require $\mu = 6$: any $\mu$ will do, as long as $\lambda \neq \tfrac52$.

### Finding the one solution

Try this yourself: set $\lambda = 3$ and $\mu = 7$. The last row becomes $0, 0, -1 \mid 1$, so $z = -1$. Use [back substitution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) to find $y$ from row 2 and $x$ from row 1, then check in the original equation 2.

> **Answers.** Row 2: $y + 2z = 0$, so $y = 2$. Row 1: $x + y + z = 3$, so $x = 2$. The solution is $(2, 2, -1)$. Check in equation 2: $2 \cdot 2 + 3 \cdot 2 + 3(-1)$ is $4 + 6 - 3 = 7$, which is $\mu$.

### The picture: three planes

Each equation in $x$, $y$, $z$ describes a plane. Equations 1 and 3 contain no $\lambda$ or $\mu$, so [their planes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) are fixed. They meet along a line $L$ made up of the points $(3 + t,\, -2t,\, t)$ for any number $t$. You can check: $3 + t - 2t + t = 3$ satisfies equation 1, and $3(3 + t) + 4(-2t) + 5t = 9$ satisfies equation 3.

Equation 2 gives a third plane, the only one that moves as $\lambda$ and $\mu$ change. Substituting the points of $L$ into the left side of equation 2:

$$
\begin{aligned}
&2(3 + t) + \lambda(-2t) + 3t \\
&= 6 + (5 - 2\lambda)t
\end{aligned}
$$

This must equal $\mu$, so $(5 - 2\lambda)t = \mu - 6$. That is exactly the equation from the last row of the reduced matrix, since $z = t$ along $L$.

When $\lambda \neq \tfrac52$, there is exactly one value of $t$ that solves it, so $L$ crosses plane 2 at one point. When $\lambda = \tfrac52$, the $t$ cancels and the left side equals 6 at every point of $L$. If $\mu = 6$, every point of $L$ satisfies all three equations: the whole line is the solution. If $\mu \neq 6$, no point of $L$ works.

Why $\tfrac52$ specifically? Because when $\lambda = \tfrac52$, the coefficient vector of equation 2, $(2, \tfrac52, 3)$, is the average of $(1, 1, 1)$ from equation 1 and $(3, 4, 5)$ from equation 3. And $\mu = 6$ is the average of $3$ and $9$. So when both $\lambda = \tfrac52$ and $\mu = 6$, equation 2 is the average of the other two, and it adds no new information.

When $\lambda = \tfrac52$ and $\mu = 6$, [three planes share a line, like pages of a book](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). When $\lambda = \tfrac52$ and $\mu \neq 6$, we get [the tent: no two planes parallel, meeting in pairs along three parallel lines](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/), with no point on all three.

```figure
planes
The line L against plane 2 in three settings: crossing at one point, lying in the plane, and running beside it.
```

### A map of all pairs

Plot $\lambda$ across and $\mu$ up. Every pair $(\lambda, \mu)$ gives one solution, except on the vertical line $\lambda = \tfrac52$. On that line, there is no solution, except at the single point $(\tfrac52, 6)$, where there are infinitely many.

```figure
map
The plane of all pairs, with the dashed vertical line for no solution and the ringed point for infinitely many.
```

The demo below has a slider for each constant and starts at $\lambda = 3$, $\mu = 7$. It shows the last row, the equation it represents, both ranks, the case, and (when it exists) the solution, along with the dot on the map. Try moving $\lambda$ to 2.5, then find the one value of $\mu$ that turns "no solution" into "infinitely many."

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
addListener(canvas, 'touchcancel', release);

draw();
```

### The same test in code

The function below reads the case from the last row of the reduced matrix. Exact comparison with 0 is safe here because 2.5 is stored exactly in floating point. If the numbers came from a longer calculation, you would compare with a small cut-off, as in the code from the [rank post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/).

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

## A larger system: four equations, five unknowns, one constant

This system has a single constant $a$. The task is to find all solutions, for each real value of $a$.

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

Each equation is written on two lines. Notice that equation 4 has no $x_3$ term: its column in the matrix has a 0 in that row. The constant $a$ is already in the last row, which is where we want it.

### Swapping for a better pivot

The first entry in row 1 is $-2$. It would work as a pivot, but clearing the entries below it would introduce fractions. Row 3 starts with 1, so swapping $R_1 \leftrightarrow R_3$ makes the first pivot 1 and keeps the numbers whole. A swap moves whole rows, right-hand side included. It is the same set of equations in a different order.

```figure
swap
The augmented matrix as given, then after swapping rows 1 and 3.
```

### Clearing column 1

Three operations: $R_2 \to R_2 - 4R_1$ gives $0, 0, -1, 1, -3 \mid 2$. $R_3 \to R_3 + 2R_1$ gives $0, 0, 0, -3, 6 \mid -3$. $R_4 \to R_4 - R_1$ gives $0, 0, -1, -2, 3 \mid a$.

```figure
clear
The matrix after clearing column 1, with the three changed rows highlighted and the operation beside each.
```

### A row out of step

Column 2 is all zeros below row 1, so there is no pivot to place there. The next pivot goes in column 3. Pivots must step to the right going down, forming a [staircase](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).

Row 4 has its leading entry in column 3, which is to the left of row 3's leading entry in column 4. That breaks the staircase pattern and is not echelon form. When a leading entry is too far left, the fix is either a swap or an elimination. Here a swap would not help: rows 2 and 4 both start in column 3, so one of them would still need to be cleared.

The operation $R_4 \to R_4 - R_2 - R_3$ handles it in one go. First, subtracting $R_2$: $0, 0, 0, -3, 6 \mid a - 2$. This now matches row 3 in the coefficient part, so subtracting $R_3$ clears that part entirely: $0, 0, 0, 0, 0 \mid a + 1$. The right-hand side: $a - 2 - (-3) = a + 1$.

The coefficient part now has three non-zero rows, with pivots in columns 1, 3, and 4, and one zero row. So $\rho(A) = 3$ for every value of $a$.

```figure
stair
A dashed staircase under the leading entries, row 4 out of step in the first panel, then cleared in the second.
```

### Scaling to leading 1s

Two rows can be made cleaner. $R_2 \to -R_2$ gives $0, 0, 1, -1, 3 \mid -2$. $R_3 \to -\tfrac13 R_3$ gives $0, 0, 0, 1, -2 \mid 1$. Multiplying a row by a non-zero number keeps the solutions. This step is optional for reading the ranks, but it makes back substitution easier.

```figure
scale
The row echelon form with leading 1s, the two scaled rows highlighted.
```

As equations, the first three rows and the last read:

$$
\begin{aligned}
x_1 - 2x_2 + x_3 - x_4 + x_5 &= 0 \\
x_3 - x_4 + 3x_5 &= -2 \\
x_4 - 2x_5 &= 1
\end{aligned}
$$

and row 4: $0 = a + 1$.

### Which values of $a$ allow a solution?

What must $a + 1$ be for any solution to exist?

> **Answers.** It must be 0, so $a = -1$. Any other value makes row 4 read $0 = a + 1$, a false statement.

When $a \neq -1$, the last row of $[A \mid b]$ is non-zero, so $\rho(A \mid b) = 4$. (This is possible because $[A \mid b]$ has 4 rows and 6 columns.) With $\rho(A) = 3$, the ranks differ: no solution.

When $a = -1$, the last row is all zeros. Both ranks are 3, which is less than the 5 unknowns, so there are infinitely many solutions. The number of [free](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) unknowns is $5 - 3 = 2$.

No value of $a$ gives exactly one solution. That would require rank 5, but $A$ only has three pivots. Indeed, 4 equations can never produce rank 5.

```figure
acases
A number line for a, dashed everywhere for no solution, with a ringed point at a = −1 for infinitely many.
```

### A particular solution for $a = -1$

Which unknowns are free? The pivots sit in the columns of $x_1$, $x_3$, and $x_4$, so those are the [basic variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). That makes $x_2$ and $x_5$ free: they can take any value, and the pivot unknowns adjust to match.

```figure
pivotcols
The echelon form with pivot columns boxed and the free columns marked, last row all zeros.
```

A [particular solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/) is any single solution. The simplest one comes from setting the free unknowns to 0. What remains is the question of how much of each pivot column adds up to the right-hand side:

$$
\begin{aligned}
x_1 \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ x_3 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}
&+ x_4 \begin{bmatrix} -1 \\ -1 \\ 1 \\ 0 \end{bmatrix} \\
&= \begin{bmatrix} 0 \\ -2 \\ 1 \\ 0 \end{bmatrix}
\end{aligned}
$$

Because of the staircase shape, back substitution solves this from the bottom row up, one unknown per row:

$$
\begin{alignedat}{2}
&R_3: \quad & x_4 &= 1 \\
&R_2: & x_3 - x_4 &= -2 \\
& & x_3 &= -1 \\
&R_1: & x_1 + x_3 - x_4 &= 0 \\
& & x_1 &= 2
\end{alignedat}
$$

The particular solution is $x = (2, 0, -1, 1, 0)$. Here $x$ stands for the column of all five unknowns $x_1$ through $x_5$, not the $x$ of the first system.

Check in all four original equations with $a = -1$, dropping zero terms:

$$
\begin{aligned}
-2 \cdot 2 - 2 \cdot (-1) - 1 &= -3 \\
4 \cdot 2 + 3 \cdot (-1) - 3 \cdot 1 &= 2 \\
2 + (-1) - 1 &= 0 \\
2 - 3 \cdot 1 &= -1
\end{aligned}
$$

All four check out.

### The general solution for $a = -1$

Assign letters to the free unknowns: $x_2 = \lambda_1$ and $x_5 = \lambda_2$, where $\lambda_1$ and $\lambda_2$ can be any real numbers. The subscripts keep them apart from the $\lambda$ of the first system. (The names do not matter: $x_2 = s$, $x_5 = t$ would give the same set of solutions.)

[Back substitution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) from the bottom row up, now with the free unknowns included:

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

Split each entry into its plain-number part, its $\lambda_1$ part, and its $\lambda_2$ part. The [general solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/), the set of all solutions, is:

$$
\begin{aligned}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \end{bmatrix}
&= \begin{bmatrix} 2 \\ 0 \\ -1 \\ 1 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} \\
&\quad + \lambda_2 \begin{bmatrix} 2 \\ 0 \\ -1 \\ 2 \\ 1 \end{bmatrix}
\end{aligned}
$$

for all real $\lambda_1$, $\lambda_2$. As a set: $\{x \in \mathbb{R}^5 \mid x = \dots\}$, where the right side above fills in the dots and $\lambda_1, \lambda_2 \in \mathbb{R}$. Here $\mathbb{R}^5$ means lists of five real numbers, one per unknown.

The first vector is the particular solution. The other two each give 0 in all four equations, so each solves the [homogeneous system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) (same left sides, every right-hand side 0). Adding any multiple of them to a solution produces another solution.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\lambda$, $\mu$ | "lambda", "mu": the two constants of the first system |
| $\rho(A)$ | "rho of A": rank of $A$, non-zero rows in echelon form |
| $[A \mid b]$ | "A augmented with b": $A$ with the right-hand sides as last column |
| $L$ | "L": line where planes 1 and 3 meet |
| $t$ | "t": any number, picks a point of $L$ |
| $a$ | "a": the constant of the second system |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two": values of the free $x_2$, $x_5$ |
| $\mathbb{R}^5$ | "R five": lists of five real numbers |

## What to remember

- Carry a constant through elimination as a letter. Put its row last when possible.
- Adding a multiple of another row: any multiplier is allowed, even one that may be 0. Never multiply a row by, or divide by, an expression that may be 0, unless you work that value separately.
- Row operations act on the whole row, right-hand side included. An entry stays the same when the entry it is combined with is 0.
- In echelon form, a row that holds the constant: a non-zero coefficient gives a pivot. All coefficients 0 and right side non-zero: $0 = c$, no solution. All zeros: no condition.
- First system: one for $\lambda \neq \tfrac52$, any $\mu$. Many for $\lambda = \tfrac52$, $\mu = 6$. None for $\lambda = \tfrac52$, $\mu \neq 6$.
- Fewer pivots in $A$ than unknowns, for every value of the constant: never exactly one solution. Second system: none for $a \neq -1$, many for $a = -1$.
- General solution of a consistent system: one particular solution plus every sum of multiples of one vector per free unknown.

## Test yourself

1. Three unknowns, echelon form, pivots in columns 1 and 2 in the first two rows, last row $0, 0, k - 4 \mid m + 1$. Which values of $k$ and $m$ give one solution, none, many?

2. First system, $\lambda = 1$, $\mu = 6$. Find the solution and check in all three equations.

3. Find the error: "When $\lambda = \tfrac52$ the last row of $A$ is zero, so the first system has infinitely many solutions for $\lambda = \tfrac52$."

4. Write two equations in $x$, $y$ with a constant $k$: no solution for exactly one value of $k$, one solution for every other value.

5. Sketch from memory the map of pairs $(\lambda, \mu)$ for the first system and mark each case.

6. $\lambda = \tfrac52$, $\mu = 8$: no two of the three planes are parallel. Which [picture of "no solution"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) is this?

> **Answers.**
>
> 1. One: $k \neq 4$, any $m$. Many: $k = 4$, $m = -1$. None: $k = 4$, $m \neq -1$.
> 2. Last row $0, 0, 3 \mid 0$, so $z = 0$. Row 2: $y + 2z = 0$, so $y = 0$. Row 1: $x + y + z = 3$, so $x = 3$. Check: $3 = 3$, $2 \cdot 3 = 6$, $3 \cdot 3 = 9$.
> 3. It leaves out $\mu$. When $\lambda = \tfrac52$, $\rho(A) = 2$, and then $\mu$ decides: infinitely many only for $\mu = 6$, no solution for every other $\mu$.
> 4. One way: $x + y = 1$, $x + ky = 2$. Subtract: $(k - 1)y = 1$. When $k = 1$: $0 = 1$, no solution. Any other $k$: $y = 1/(k - 1)$, one solution.
> 5. The whole plane gives one solution, except the vertical line $\lambda = \tfrac52$, which gives none, with one point $(\tfrac52, 6)$ on it giving infinitely many.
> 6. The tent: planes meet in pairs along three parallel lines, with no point on all three.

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
  <rect class="entry-new" x="32.0" y="76.0" width="224.0" height="16.0" rx="3" pointer-events="none"/>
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
