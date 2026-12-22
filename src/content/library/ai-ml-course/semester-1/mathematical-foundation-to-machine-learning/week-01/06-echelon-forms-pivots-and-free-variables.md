---
title: "[Draft] Echelon form, reduced echelon form, pivots and free variables"
date: 2026-10-25
description: "Where elimination stops, what the staircase shape tells you, and how pivots split unknowns into basic and free."
---

[Gaussian elimination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) clears entries below each key element, column by column. But when is it finished? The answer is a shape: a staircase. Once the matrix has that shape, you can read off the pivots, count the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), and tell which unknowns are free to take any value when there are infinitely many solutions. This post works through the shape, the rules that define it, and what you can learn from it.

## A worked elimination

Take this system of three equations in three unknowns:

$$
\begin{alignedat}{4}
x_1 &{}-{}& 2x_2 &{}+{}& x_3 &{}={}& 0 \\
& & 2x_2 &{}-{}& 8x_3 &{}={}& 8 \\
5x_1 & & &{}-{}& 5x_3 &{}={}& 10
\end{alignedat}
$$

Written as an [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), the rows are $1, {-2}, 1 \mid 0$ and $0, 2, {-8} \mid 8$ and $5, 0, {-5} \mid 10$.

Row 2 already starts with a zero, so there is nothing to clear in column 1 except the 5 in row 3. Before reading on, try it yourself: what multiple of row 1 do you subtract from row 3, and why that number?

**Step 1.** $R_3 \to R_3 - 5R_1$. The multiple is 5 because $5 - 5 \cdot 1 = 0$, which zeros out the first entry of row 3. Row 3 becomes $0, 10, {-10} \mid 10$, the equation $10x_2 - 10x_3 = 10$.

Now column 1 is done: only the leading 1 sits there. Move to column 2. Rows 2 and 3 both have a non-zero entry in column 2 (the 2 and the 10), and the 10 needs to be cleared.

**Step 2.** $R_3 \to R_3 - 5R_2$. The multiple is 5 because $10 - 5 \cdot 2 = 0$. Row 3 becomes $0, 0, 30 \mid {-30}$, the equation $30x_3 = -30$.

```figure
deck
Elimination on the system, shown as equations and as an augmented matrix at each step. Only row 3 changes. In the final matrix the entries 1, 2 and 30 form a staircase, and back substitution solves upward.
```

The last matrix is an **echelon form** of the original matrix. The one right before it is not: rows 2 and 3 both start in column 2, so there is no staircase step between them. The staircase is the signal that forward elimination is done.

### Back substitution

Once the matrix is in echelon form, solve from the bottom up. The last row has one equation in one unknown:

$$
\begin{aligned}
30x_3 = -30
  &\;\Rightarrow\; x_3 = -1 \\
2x_2 = 8 + 8x_3 = 0
  &\;\Rightarrow\; x_2 = 0 \\
x_1 = 2x_2 - x_3
  &= 1
\end{aligned}
$$

Each value you find gets substituted into the rows above, which is why the process is called back substitution. The solution is $(x_1, x_2, x_3) = (1, 0, -1)$. As a quick check in the third original equation: $5 \cdot 1 - 5 \cdot (-1) = 10$.

## The staircase shape

For a square matrix, the target of elimination was zeros below the main diagonal. That works only when every step falls exactly on the diagonal. The staircase is the general rule, and it applies to any matrix: more unknowns than equations (a wide coefficient matrix), more equations than unknowns (a tall one), or a square one. All of them reduce to a staircase.

Each row's first non-zero entry must be to the right of the one in the row above. Sometimes a column has only zeros from the current row downward. When that happens, no leading entry can go there: the staircase skips that column and moves to the next one, staying on the same row. That makes a step wider than one column, as column 3 does in the figure.

```figure
stairs
The shape of a matrix in echelon form. Filled squares are leading entries, which are never zero. Outlined squares can be any number. Everything under the staircase is zero, and the last row is all zeros.
```

## Row echelon form

The **leading entry** of a row is its first non-zero entry, counting from the left. The zeros before it do not count. A zero row (every entry is 0) has no leading entry.

A matrix is in **row echelon form** (REF) when all three of these properties hold:

1. Every zero row is below every row that has a non-zero entry.
2. Each leading entry is in a column to the right of the leading entry of the row above.
3. Every entry in a column below a leading entry is 0.

The word "echelon" means an arrangement in steps, which is exactly the staircase. Note what is *not* required: the leading entries do not have to equal 1, and the staircase does not have to start in column 1.

```figure
rules
Three matrices. The left one is in echelon form, with leading entries 2 and 3 stepping right and the zero row last. The middle one breaks property 1 because the zero row sits above a non-zero row. The right one breaks property 2 because the last row leads in column 2, to the left of the leading 3 in the row above.
```

Property 3 has no separate example in the figure because properties 1 and 2 already force it. Each lower row starts further to the right, so its entry in a column under a higher leading entry is one of the zeros before its own leading entry, or the row is a zero row. Property 3 is listed because it gives a quick visual check: look straight down from each leading entry and confirm that everything below it is zero.

## A matrix that fails

Consider this matrix:

$$
\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 0 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

Before looking at the figure below, find the leading entry of each row and decide which property fails.

The leading entries are: row 1 in column 1, row 2 in column 4, row 3 in column 3, and row 4 has none (zero row). Row 3 leads to the left of row 2, so property 2 fails. On top of that, the $-1$ sits straight under the leading 4 of row 2, so property 3 fails too. The zero row in last place is fine.

The fix is a single row swap, $R_2 \leftrightarrow R_3$. After the swap, the leading entries fall in columns 1, 3 and 4: echelon form. A swap only changes the order of the equations, so the system has the same solutions.

```figure
fail
Top: the matrix with leading entries boxed and offending entries shaded. Bottom: the same matrix after one row swap.
```

## Reduced row echelon form

Echelon form is enough for back substitution, but each row can still mix several unknowns together. Two more properties make each unknown that owns a leading entry readable directly from its own row.

A matrix is in **reduced row echelon form** (RREF) when it is in echelon form and also satisfies:

4. The leading entry of every non-zero row is 1.
5. Each leading 1 is the only non-zero entry in its column.

To get property 4, divide each non-zero row by its leading entry. The leading entry is non-zero by definition, so the division is always allowed. To get property 5, subtract suitable multiples of each row from the rows above it. The entries below each leading entry are already zero from the echelon form.

### Worked example

Start from the first three rows of the swapped matrix above (the zero row adds nothing):

$$
\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 4
\end{bmatrix}
$$

Which entries need to change to reach reduced form? Try it before reading on.

**Step 1.** $R_3 \to \tfrac14 R_3$: row 3 becomes $0, 0, 0, 1$. This makes the last leading entry a 1 (property 4).

**Step 2.** $R_2 \to R_2 + R_3$: row 2 becomes $0, 0, 1, 0$. This clears the $-1$ above the new leading 1 in column 4 (property 5).

**Step 3.** $R_1 \to R_1 - 4R_3$: row 1 becomes $1, 2, 3, 0$. This clears the 4 above the leading 1 in column 4.

**Step 4.** $R_1 \to R_1 - 3R_2$: row 1 becomes $1, 2, 0, 0$. This clears the 3 above the leading 1 in column 3.

```figure
rref
The echelon form and the four steps to reduced form. At each step the changed row is outlined.
```

The result:

$$
\begin{aligned}
&\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 4
\end{bmatrix} \\[4pt]
\sim\;
&\begin{bmatrix}
1 & 2 & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{bmatrix}
\end{aligned}
$$

The symbol $\sim$ means "is row equivalent to": a sequence of row operations turns one matrix into the other. Row equivalent augmented matrices represent systems with the same solutions.

Notice that the 2 in row 1, column 2 stays. Property 5 only applies to columns that hold a leading 1. Column 2 has no leading 1, so its entries can be any numbers the echelon shape allows. Each column that does hold a leading 1 has a single 1 and zeros everywhere else, like a column of the [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) (the square matrix with 1s from top left to bottom right and 0s elsewhere).

Step 2 adds all of $R_3$ to $R_2$. Why does the 1 in column 3 of $R_2$ not change?

> **Answers.** $R_3$ is $0, 0, 0, 1$: it has zeros in the first three columns, so only the last entry of $R_2$ is affected. This is the reason for working from the bottom leading entry upward: each row you use for clearing has zeros in every column before its own leading 1, so it cannot disturb the leading entries above it.

### Many echelon forms, one reduced form

A single matrix can have many echelon forms, because different choices of row operations produce different numbers along the same staircase. For a quick example: multiply any non-zero row of an echelon form by 2, and the result is still in echelon form but has different entries.

However, every matrix has exactly one reduced echelon form, no matter what order you perform the operations in. (This fact is stated here without proof.) All echelon forms of the same matrix, including the reduced one, have their leading entries in the same columns.

## Practice: echelon or not?

For each of these six matrices, decide: is it in echelon form? If so, is it reduced? If it fails, which property breaks? Check echelon first, because a matrix that is not echelon cannot be reduced.

```figure
judge
Six matrices labelled (a) to (f) for the reader to classify.
```

> **Answers.**
>
> (a) Not echelon. Rows 2 and 3 both lead in column 2, with a 2 straight under the 1: properties 2 and 3 fail.
>
> (b) Echelon, not reduced. The leading entries 2 and 3 are not 1 (property 4), and the 1 above the leading 3 is not 0 (property 5).
>
> (c) Reduced. Each leading entry is 1, and each is alone in its column. Read as an augmented matrix, the system gives $x_1 = 4$, $x_2 = -2$, $x_3 = 3$.
>
> (d) Reduced. The 5 in column 2 and the numbers in column 4 are allowed, because neither column holds a leading 1. The zero row is in last place.
>
> (e) Not echelon. The zero row is on top, which breaks property 1.
>
> (f) Echelon, not reduced. Starting in column 2 is allowed, and both leading entries are 1, but the 2 above the leading 1 of row 2 breaks property 5.

## Pivots and pivot columns

A **pivot** is a leading entry of a matrix that is in echelon form. A **pivot column** is a column that holds a pivot.

The [key elements](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) that elimination uses to clear entries sit exactly in the pivot positions. The last pivot may have nothing below it to clear, like the 30 in the first example.

Consider this echelon matrix:

$$
\begin{bmatrix}
3 & 1 & 4 & 2 & 0 & 5 \\
0 & 2 & 6 & 1 & 3 & 1 \\
0 & 0 & 0 & 5 & 2 & 4 \\
0 & 0 & 0 & 0 & 1 & 2
\end{bmatrix}
$$

Before looking at the figure, find the pivots. Is column 3 a pivot column?

The pivots are 3 (column 1), 2 (column 2), 5 (column 4) and 1 (column 5). The pivot columns are 1, 2, 4 and 5. Columns 3 and 6 are not pivot columns. Column 3 holds the values 4 and 6, but neither of those is the first non-zero entry of its row, so neither is a pivot.

```figure
pivots
The echelon matrix with pivots boxed and pivot columns shaded. Each column is marked yes or no.
```

Read pivots only after the matrix is in echelon form. Row operations change which entry comes first in a row, so the leading entries of the original matrix are not necessarily the pivots.

The number of pivots equals the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) of the matrix.

## The checks as code

Checking these properties by hand is fine for small matrices. For larger ones, or to build intuition by testing examples, here is a direct translation of the rules into code. The matrix is an array of rows.

```js
// The leading entry of a row is its first
// non-zero entry. A zero row has none:
// findIndex then gives -1.
function leadingColumn(row) {
  return row.findIndex(v => v !== 0);
}

// Echelon form: zero rows last (property 1),
// and each leading entry to the right of the
// one above (property 2). Property 3 follows
// from these two.
function isEchelon(m) {
  let above = -1, zeroRowSeen = false;
  for (const row of m) {
    const c = leadingColumn(row);
    if (c === -1) { zeroRowSeen = true; continue; }
    if (zeroRowSeen) return false; // breaks 1
    if (c <= above) return false;  // breaks 2
    above = c;
  }
  return true;
}

// Reduced: also every leading entry is 1
// (property 4) and is the only non-zero
// entry in its column (property 5).
function isReduced(m) {
  return isEchelon(m) && m.every((row, i) => {
    const c = leadingColumn(row);
    if (c === -1) return true;
    return row[c] === 1
      && m.every((r, k) => k === i || r[c] === 0);
  });
}

// The pivot columns, counted from 1, of a
// matrix in echelon form.
function pivotColumns(m) {
  return m.map(leadingColumn)
    .filter(c => c !== -1)
    .map(c => c + 1);
}
```

`leadingColumn` returns the index of the first non-zero entry, or $-1$ for a zero row. `isEchelon` walks the rows and checks properties 1 and 2 (property 3 follows from them). `isReduced` adds property 4 (leading entry is 1) and property 5 (the only non-zero in its column). `pivotColumns` lists the pivot columns, numbered from 1.

A few calls to try:

```js
isEchelon([
  [1, 2, 3, 4],
  [0, 0, 0, 4],
  [0, 0, 1, -1],
  [0, 0, 0, 0]
]);
// false

isReduced([
  [1, 2, 0, 0],
  [0, 0, 1, 0],
  [0, 0, 0, 1]
]);
// true

pivotColumns([
  [3, 1, 4, 2, 0, 5],
  [0, 2, 6, 1, 3, 1],
  [0, 0, 0, 5, 2, 4],
  [0, 0, 0, 0, 1, 2]
]);
// [1, 2, 4, 5]
```

This code compares with exactly 0 and 1, which is correct for whole numbers. After decimal arithmetic, tiny rounding leftovers should be [treated as zero first](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

## Free variables

Each column of the coefficient matrix belongs to one unknown: column 1 to $x_1$, column 2 to $x_2$, and so on. (The $b$ column of the augmented matrix belongs to no unknown, so it is left out of this classification.)

A **basic variable** is one whose column holds a pivot. A **free variable** is one whose column does not. When the system has a solution, the free variables can take any real numbers, and the equations then determine the basic variables.

```figure
free
An augmented matrix in reduced echelon form. Pivot columns are shaded and labelled basic. Non-pivot columns are labelled free. Below, each row is solved for its basic variable.
```

The augmented matrix in the figure has five unknowns and three pivots (in columns 1, 3 and 4). The basic variables are $x_1$, $x_3$ and $x_4$. The free variables are $x_2$ and $x_5$.

Row 1 reads as the equation $x_1 + 3x_2 + 2x_5 = 4$. Because the matrix is in reduced form, the only basic variable in this row is $x_1$. Move the free terms to the right side:

$$
\begin{aligned}
x_1 &= 4 - 3x_2 - 2x_5 \\
x_3 &= 1 + x_5 \\
x_4 &= 2 - 3x_5
\end{aligned}
$$

Each choice of free values gives one solution, written in the order $(x_1, x_2, x_3, x_4, x_5)$:

$$
\begin{aligned}
x_2 = 0,\ x_5 = 0
  &: (4, 0, 1, 2, 0) \\
x_2 = 1,\ x_5 = 1
  &: (-1, 1, 2, -1, 1)
\end{aligned}
$$

Check the second one in row 1: $-1 + 3 \cdot 1 + 2 \cdot 1 = 4$.

Only the free variables can be chosen freely; the basic ones follow. This is the same reason the [infinitely many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) of $x + 2y = 4$, $2x + 4y = 8$ were the points of one line, not the whole plane: one variable was free to move, and the other was locked to it.

If the system has a solution and there is at least one free variable, the system has infinitely many solutions. The condition "has a solution" matters: a row $0 \;\; \dots \;\; 0 \mid c$ with $c \neq 0$ reads as $0 = c$, which means no solution, regardless of how many free variables there are.

Telling the cases apart by counting pivots is covered in the post on [rank and solution count](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/). Writing the full set of solutions with the free variables as parameters is covered in the post on [particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/).

## Why this matters for machine learning

In a data set represented as a matrix, each column is a feature. A [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is one that can be computed from the others. When you reduce the matrix, a column that is a sum of multiples of the columns before it gets no pivot. In a system with this matrix as its coefficient matrix, that column's unknown is a free variable.

This has a practical consequence. The [closed form solution of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) requires solving a system of equations. If the feature matrix has a column without a pivot, the system has free variables, and the closed form has no single answer.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| REF | "R E F": row echelon form |
| RREF | "R R E F": reduced row echelon form |
| $\sim$ | "is row equivalent to": row operations turn one matrix into the other |
| $R_3 \to R_3 - 5R_1$ | "R three becomes R three minus five R one": a row operation |
| $R_2 \leftrightarrow R_3$ | "swap R two and R three": the rows change places |
| $0 \;\; \dots \;\; 0 \mid c$ | "zeros, bar, c": a row that reads $0 = c$ |

## What to remember

- Elimination stops at a staircase: row echelon form. It works for any matrix, square or not.
- Leading entry = first non-zero entry of a row. Echelon: zero rows last; each leading entry to the right of the one above; zeros below each leading entry.
- Reduced adds: every leading entry is 1, and it is the only non-zero entry in its column. Columns without a leading 1 can hold other numbers.
- One matrix can have many echelon forms but has exactly one reduced form. The leading entries are always in the same columns.
- Pivots = leading entries of an echelon form. Their columns = pivot columns. Read them only after reducing to echelon form.
- Pivot column: basic variable. No pivot: free variable. If the system has a solution and at least one free variable, there are infinitely many solutions.

## Test yourself

1. Each matrix is given by its rows. Classify each as echelon, reduced echelon or neither, and say why. (a) $1, 0, 2$; $0, 1, 3$. (b) $0, 3, 1$; $0, 0, 0$; $0, 0, 2$. (c) $1, 4, 0$; $0, 0, 2$.

2. Reduce the matrix with rows $2, 4, -2, 6$ and $0, 0, 3, 9$ to reduced echelon form. Name each row operation.

3. Find the error: "In the matrix with rows $1, 2, 1$ and $2, 4, 5$, both rows lead in column 1, so column 1 is the only pivot column."

4. The augmented matrix is in reduced form, with unknowns $x_1$ to $x_4$ and rows $1, 0, 2, 0 \mid 5$; $0, 1, -1, 0 \mid 2$; $0, 0, 0, 1 \mid 3$. Which variables are basic and which are free? Give two solutions.

5. Sketch the shape of a $3 \times 4$ matrix in reduced echelon form with exactly two pivots, the second in column 3. Then fill it with numbers.

6. Write the augmented matrix of $x + 2y = 4$, $2x + 4y = 8$, reduce it, say which unknown is free, and describe the solutions.

> **Answers.**
>
> 1. (a) Reduced. The leading 1s are in columns 1 and 2, each alone in its column. Column 3 has no leading entry, so the 2 and 3 there are allowed. (b) Neither. A zero row sits above a non-zero row: property 1 fails. (c) Echelon, not reduced. The leading entry of row 2 is 2, not 1: property 4 fails.
>
> 2. $R_1 \to \tfrac12 R_1$: row 1 becomes $1, 2, -1, 3$. $R_2 \to \tfrac13 R_2$: row 2 becomes $0, 0, 1, 3$. $R_1 \to R_1 + R_2$: row 1 becomes $1, 2, 0, 6$. Result: rows $1, 2, 0, 6$ and $0, 0, 1, 3$.
>
> 3. The matrix is not in echelon form yet, so you cannot read off pivots. Apply $R_2 \to R_2 - 2R_1$ to get row 2 as $0, 0, 3$. Now it is echelon, and the pivot columns are 1 and 3.
>
> 4. Basic: $x_1$, $x_2$, $x_4$ (pivot columns 1, 2 and 4). Free: $x_3$. From the rows: $x_1 = 5 - 2x_3$, $x_2 = 2 + x_3$, $x_4 = 3$. With $x_3 = 0$: $(5, 2, 0, 3)$. With $x_3 = 1$: $(3, 3, 1, 3)$.
>
> 5. Row 1 has a leading 1 in column 1 or 2. Row 2 has a leading 1 in column 3. Row 3 is all zeros. Column 3 must have a 0 above its leading 1. One example: rows $1, 7, 0, 2$; $0, 0, 1, 5$; $0, 0, 0, 0$. The 7, 2 and 5 can be any numbers.
>
> 6. Augmented matrix: rows $1, 2 \mid 4$ and $2, 4 \mid 8$. Apply $R_2 \to R_2 - 2R_1$: rows $1, 2 \mid 4$ and $0, 0 \mid 0$. This is already reduced. $x$ is basic, $y$ is free. $x = 4 - 2y$, which traces the [line $x + 2y = 4$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). The zero row corresponds to the $0 = 0$ found there by hand. In that post $x$ was the variable chosen freely and $y$ followed: the same set of points, with the other unknown playing the free role.

## Figures

```html figure=deck
<svg viewBox="0 0 300 356" role="img" aria-label="Elimination on the system x1 minus 2 x2 plus x3 equals 0, 2 x2 minus 8 x3 equals 8, 5 x1 minus 5 x3 equals 10, shown as equations and as an augmented matrix. Step 1, R3 becomes R3 minus 5 R1: the third row becomes 0, 10, minus 10, 10, the equation 10 x2 minus 10 x3 equals 10. Step 2, R3 becomes R3 minus 5 R2: the third row becomes 0, 0, 30, minus 30, the equation 30 x3 equals minus 30. The pivots 1, 2 and 30 form a staircase. Back substitution gives x3 equals minus 1, x2 equals 0, x1 equals 1.">
  <style>.deck-new { fill: var(--surface); stroke: var(--accent); } .deck-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="deck-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">the system</text>
  <text class="fig-note" x="31" y="32">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="57" y="32">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="83" y="32">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="121" y="32" text-anchor="middle">b</text>
  <path class="fig-line" d="M20 38 H16 V92 H20 M136 38 H140 V92 H136"/>
  <path class="fig-line" d="M104 40 V90"/>
  <text class="fig-text" x="35" y="51" text-anchor="middle">1</text>
  <text class="fig-text" x="61" y="51" text-anchor="middle">−2</text>
  <text class="fig-text" x="87" y="51" text-anchor="middle">1</text>
  <text class="fig-text" x="121" y="51" text-anchor="middle">0</text>
  <text class="fig-text" x="35" y="69" text-anchor="middle">0</text>
  <text class="fig-text" x="61" y="69" text-anchor="middle">2</text>
  <text class="fig-text" x="87" y="69" text-anchor="middle">−8</text>
  <text class="fig-text" x="121" y="69" text-anchor="middle">8</text>
  <text class="fig-text" x="35" y="87" text-anchor="middle">5</text>
  <text class="fig-text" x="61" y="87" text-anchor="middle">0</text>
  <text class="fig-text" x="87" y="87" text-anchor="middle">−5</text>
  <text class="fig-text" x="121" y="87" text-anchor="middle">10</text>
  <text class="fig-text"><tspan x="172" y="51" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="180" y="51" text-anchor="middle">-</tspan><tspan x="212" y="51" text-anchor="end">2x<tspan dy="3">2</tspan></tspan><tspan x="220" y="51" text-anchor="middle">+</tspan><tspan x="252" y="51" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="260" y="51" text-anchor="middle">=</tspan><tspan x="268" y="51">0</tspan></text>
  <text class="fig-text"><tspan x="212" y="69" text-anchor="end">2x<tspan dy="3">2</tspan></tspan><tspan x="220" y="69" text-anchor="middle">-</tspan><tspan x="252" y="69" text-anchor="end">8x<tspan dy="3">3</tspan></tspan><tspan x="260" y="69" text-anchor="middle">=</tspan><tspan x="268" y="69">8</tspan></text>
  <text class="fig-text"><tspan x="172" y="87" text-anchor="end">5x<tspan dy="3">1</tspan></tspan><tspan x="220" y="87" text-anchor="middle">-</tspan><tspan x="252" y="87" text-anchor="end">5x<tspan dy="3">3</tspan></tspan><tspan x="260" y="87" text-anchor="middle">=</tspan><tspan x="268" y="87">10</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-text"><tspan x="8" y="120">1</tspan><tspan x="22" y="120">R3</tspan><tspan x="53.2" y="120">R3 − 5R1</tspan></text>
  <path class="fig-line" d="M38.2 116 H49.2" marker-end="url(#deck-arrow)"/>
  <rect class="deck-new" x="10" y="178" width="282" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 142 H16 V196 H20 M136 142 H140 V196 H136"/>
  <path class="fig-line" d="M104 144 V194"/>
  <text class="fig-note" x="35" y="155" text-anchor="middle">1</text>
  <text class="fig-note" x="61" y="155" text-anchor="middle">−2</text>
  <text class="fig-note" x="87" y="155" text-anchor="middle">1</text>
  <text class="fig-note" x="121" y="155" text-anchor="middle">0</text>
  <text class="fig-note" x="35" y="173" text-anchor="middle">0</text>
  <text class="fig-note" x="61" y="173" text-anchor="middle">2</text>
  <text class="fig-note" x="87" y="173" text-anchor="middle">−8</text>
  <text class="fig-note" x="121" y="173" text-anchor="middle">8</text>
  <text class="fig-text" x="35" y="191" text-anchor="middle">0</text>
  <text class="fig-text" x="61" y="191" text-anchor="middle">10</text>
  <text class="fig-text" x="87" y="191" text-anchor="middle">−10</text>
  <text class="fig-text" x="121" y="191" text-anchor="middle">10</text>
  <text class="fig-text"><tspan x="212" y="191" text-anchor="end">10x<tspan dy="3">2</tspan></tspan><tspan x="220" y="191" text-anchor="middle">-</tspan><tspan x="252" y="191" text-anchor="end">10x<tspan dy="3">3</tspan></tspan><tspan x="260" y="191" text-anchor="middle">=</tspan><tspan x="268" y="191">10</tspan></text>
  <path class="fig-line" d="M8 208 H292"/>
  <text class="fig-text"><tspan x="8" y="224">2</tspan><tspan x="22" y="224">R3</tspan><tspan x="53.2" y="224">R3 − 5R2</tspan></text>
  <path class="fig-line" d="M38.2 220 H49.2" marker-end="url(#deck-arrow)"/>
  <rect class="deck-new" x="10" y="282" width="282" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 246 H16 V300 H20 M136 246 H140 V300 H136"/>
  <path class="fig-line" d="M104 248 V298"/>
  <text class="fig-note" x="35" y="259" text-anchor="middle">1</text>
  <text class="fig-note" x="61" y="259" text-anchor="middle">−2</text>
  <text class="fig-note" x="87" y="259" text-anchor="middle">1</text>
  <text class="fig-note" x="121" y="259" text-anchor="middle">0</text>
  <text class="fig-note" x="35" y="277" text-anchor="middle">0</text>
  <text class="fig-note" x="61" y="277" text-anchor="middle">2</text>
  <text class="fig-note" x="87" y="277" text-anchor="middle">−8</text>
  <text class="fig-note" x="121" y="277" text-anchor="middle">8</text>
  <text class="fig-text" x="35" y="295" text-anchor="middle">0</text>
  <text class="fig-text" x="61" y="295" text-anchor="middle">0</text>
  <text class="fig-text" x="87" y="295" text-anchor="middle">30</text>
  <text class="fig-text" x="121" y="295" text-anchor="middle">−30</text>
  <text class="fig-text"><tspan x="252" y="295" text-anchor="end">30x<tspan dy="3">3</tspan></tspan><tspan x="260" y="295" text-anchor="middle">=</tspan><tspan x="268" y="295">−30</tspan></text>
  <rect class="deck-piv" x="24" y="247" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="deck-piv" x="50" y="265" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="deck-piv" x="76" y="283" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line fig-focus" d="M22 246 V264 H48 V282 H74 V300 H134"/>
  <path class="fig-line" d="M8 312 H292"/>
  <text class="fig-text" x="8" y="330">3  solve upward</text>
  <text class="fig-note" x="22" y="350">x<tspan dy="3">3</tspan><tspan dy="-3"> = −1,  x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 0,  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
</svg>
```

```html figure=stairs
<svg viewBox="0 0 300 146" role="img" aria-label="The shape of a matrix in echelon form, 4 rows by 6 columns. Each non-zero row starts with a leading entry, drawn as a filled square, which is never 0; an outlined square is any number. The leading entries step down and to the right, in columns 1, 2 and 4, and a staircase line runs under them. Every entry under the staircase is 0, the entries to the right of each leading entry can be any number, and the zero row is last.">
  <style>.stairs-lead { fill: var(--accent); } .stairs-any { fill: none; stroke: var(--muted); }</style>
  <path class="fig-line" d="M20 24 H16 V120 H20 M192 24 H196 V120 H192"/>
  <path class="fig-line fig-focus" d="M22 24 V48 H50 V72 H106 V96 H190"/>
  <rect class="stairs-lead" x="30" y="30" width="12" height="12" rx="2"/>
  <rect class="stairs-any" x="59" y="31" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="87" y="31" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="115" y="31" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="143" y="31" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="171" y="31" width="10" height="10" rx="2"/>
  <text class="fig-note" x="36" y="64" text-anchor="middle">0</text>
  <rect class="stairs-lead" x="58" y="54" width="12" height="12" rx="2"/>
  <rect class="stairs-any" x="87" y="55" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="115" y="55" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="143" y="55" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="171" y="55" width="10" height="10" rx="2"/>
  <text class="fig-note" x="36" y="88" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="88" text-anchor="middle">0</text>
  <text class="fig-note" x="92" y="88" text-anchor="middle">0</text>
  <rect class="stairs-lead" x="114" y="78" width="12" height="12" rx="2"/>
  <rect class="stairs-any" x="143" y="79" width="10" height="10" rx="2"/>
  <rect class="stairs-any" x="171" y="79" width="10" height="10" rx="2"/>
  <text class="fig-note" x="36" y="112" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="112" text-anchor="middle">0</text>
  <text class="fig-note" x="92" y="112" text-anchor="middle">0</text>
  <text class="fig-note" x="120" y="112" text-anchor="middle">0</text>
  <text class="fig-note" x="148" y="112" text-anchor="middle">0</text>
  <text class="fig-note" x="176" y="112" text-anchor="middle">0</text>
  <text class="fig-text" x="16" y="12">leading entry</text>
  <path class="fig-line" d="M36 15 V29"/>
  <path class="fig-line" d="M200 36 H210"/>
  <text class="fig-note" x="214" y="40">any number</text>
  <path class="fig-line" d="M200 108 H210"/>
  <text class="fig-note" x="214" y="112">zero row</text>
  <path class="fig-line" d="M92 122 V132"/>
  <text class="fig-text" x="16" y="144">0 under steps</text>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 124" role="img" aria-label="Three 3 by 3 matrices. Left, in echelon form: rows 2, 1, 0; 0, 0, 3; 0, 0, 0, with the leading entries 2 and 3 stepping right and the zero row last. Middle, breaks property 1: the zero row is moved to the middle, above the row 0, 0, 3. Right, breaks property 2: the last row is 0, 1, 0, whose leading 1 is in column 2, to the left of the leading 3 of the row above.">
  <style>.rules-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rules-bad { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="52" y="14" text-anchor="middle">echelon</text>
  <path class="fig-line" d="M20 26 H16 V80 H20 M84 26 H88 V80 H84"/>
  <rect class="rules-piv" x="24" y="27" width="16" height="16" rx="3" pointer-events="none"/>
  <rect class="rules-piv" x="64" y="45" width="16" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line fig-focus" d="M22 26 V44 H62 V62 H82"/>
  <text class="fig-text" x="32" y="39" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="39" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="39" text-anchor="middle">0</text>
  <text class="fig-text" x="32" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="57" text-anchor="middle">3</text>
  <text class="fig-text" x="32" y="75" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="75" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="75" text-anchor="middle">0</text>
  <text class="fig-note" x="52" y="98" text-anchor="middle">steps go</text>
  <text class="fig-note" x="52" y="112" text-anchor="middle">down, right</text>
  <text class="fig-text" x="150" y="14" text-anchor="middle">breaks 1</text>
  <rect class="rules-bad" x="110" y="44" width="80" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M118 26 H114 V80 H118 M182 26 H186 V80 H182"/>
  <rect class="rules-piv" x="122" y="27" width="16" height="16" rx="3" pointer-events="none"/>
  <rect class="rules-piv" x="162" y="63" width="16" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="130" y="39" text-anchor="middle">2</text>
  <text class="fig-text" x="150" y="39" text-anchor="middle">1</text>
  <text class="fig-text" x="170" y="39" text-anchor="middle">0</text>
  <text class="fig-text" x="130" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="170" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="130" y="75" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="75" text-anchor="middle">0</text>
  <text class="fig-text" x="170" y="75" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="98" text-anchor="middle">zero row</text>
  <text class="fig-note" x="150" y="112" text-anchor="middle">not at bottom</text>
  <text class="fig-text" x="248" y="14" text-anchor="middle">breaks 2</text>
  <path class="fig-line" d="M216 26 H212 V80 H216 M280 26 H284 V80 H280"/>
  <rect class="rules-piv" x="220" y="27" width="16" height="16" rx="3" pointer-events="none"/>
  <rect class="rules-piv" x="260" y="45" width="16" height="16" rx="3" pointer-events="none"/>
  <rect class="rules-bad" x="240" y="63" width="16" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="228" y="39" text-anchor="middle">2</text>
  <text class="fig-text" x="248" y="39" text-anchor="middle">1</text>
  <text class="fig-text" x="268" y="39" text-anchor="middle">0</text>
  <text class="fig-text" x="228" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="248" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="57" text-anchor="middle">3</text>
  <text class="fig-text" x="228" y="75" text-anchor="middle">0</text>
  <text class="fig-text" x="248" y="75" text-anchor="middle">1</text>
  <text class="fig-text" x="268" y="75" text-anchor="middle">0</text>
  <text class="fig-note" x="248" y="98" text-anchor="middle">row 3 leads</text>
  <text class="fig-note" x="248" y="112" text-anchor="middle">left of row 2</text>
</svg>
```

```html figure=fail
<svg viewBox="0 0 300 284" role="img" aria-label="Top: the matrix with rows 1, 2, 3, 4; 0, 0, 0, 4; 0, 0, 1, minus 1; 0, 0, 0, 0. Row 2 leads in column 4 and row 3 leads in column 3, a step to the left, which breaks property 2, and the minus 1 sits under the leading 4, which breaks property 3. Bottom: after swapping rows 2 and 3 the rows are 1, 2, 3, 4; 0, 0, 1, minus 1; 0, 0, 0, 4; 0, 0, 0, 0, and the leading entries step right in columns 1, 3 and 4: echelon form.">
  <style>.fail-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .fail-bad { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">before the swap</text>
  <text class="fig-note" x="34" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="82" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="106" y="32" text-anchor="middle">4</text>
  <path class="fig-line" d="M20 38 H16 V110 H20 M120 38 H124 V110 H120"/>
  <rect class="fail-piv" x="24" y="39" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="fail-piv" x="96" y="57" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="fail-bad" x="72" y="75" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="fail-bad" x="96" y="75" width="20" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="34" y="51" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="51" text-anchor="middle">2</text>
  <text class="fig-text" x="82" y="51" text-anchor="middle">3</text>
  <text class="fig-text" x="106" y="51" text-anchor="middle">4</text>
  <text class="fig-text" x="34" y="69" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="69" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="69" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="69" text-anchor="middle">4</text>
  <text class="fig-text" x="34" y="87" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="87" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="87" text-anchor="middle">1</text>
  <text class="fig-text" x="106" y="87" text-anchor="middle">−1</text>
  <text class="fig-text" x="34" y="105" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="105" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="105" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="105" text-anchor="middle">0</text>
  <text class="fig-note" x="140" y="51">row 1: column 1</text>
  <text class="fig-note" x="140" y="69">row 2: column 4</text>
  <text class="fig-text" x="140" y="87">row 3: column 3</text>
  <text class="fig-note" x="140" y="105">row 4: zero row</text>
  <text class="fig-text" x="8" y="128">steps left: breaks 2</text>
  <text class="fig-text" x="8" y="144">−1 under the 4: breaks 3</text>
  <path class="fig-line" d="M8 156 H292"/>
  <text class="fig-text" x="8" y="172">swap R2 and R3</text>
  <text class="fig-note" x="34" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="190" text-anchor="middle">2</text>
  <text class="fig-note" x="82" y="190" text-anchor="middle">3</text>
  <text class="fig-note" x="106" y="190" text-anchor="middle">4</text>
  <rect class="fail-bad" x="12" y="214" width="116" height="18" rx="4" pointer-events="none"/>
  <rect class="fail-bad" x="12" y="232" width="116" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 196 H16 V268 H20 M120 196 H124 V268 H120"/>
  <rect class="fail-piv" x="24" y="197" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="fail-piv" x="72" y="215" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="fail-piv" x="96" y="233" width="20" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line fig-focus" d="M22 196 V214 H70 V232 H94 V250 H118"/>
  <text class="fig-text" x="34" y="209" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="209" text-anchor="middle">2</text>
  <text class="fig-text" x="82" y="209" text-anchor="middle">3</text>
  <text class="fig-text" x="106" y="209" text-anchor="middle">4</text>
  <text class="fig-text" x="34" y="227" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="227" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="227" text-anchor="middle">1</text>
  <text class="fig-text" x="106" y="227" text-anchor="middle">−1</text>
  <text class="fig-text" x="34" y="245" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="245" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="245" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="245" text-anchor="middle">4</text>
  <text class="fig-text" x="34" y="263" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="263" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="263" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="263" text-anchor="middle">0</text>
  <text class="fig-text" x="140" y="227">columns 1, 3, 4:</text>
  <text class="fig-text" x="140" y="245">echelon form</text>
</svg>
```

```html figure=rref
<svg viewBox="0 0 300 330" role="img" aria-label="Five panels. Start: the echelon form with rows 1, 2, 3, 4; 0, 0, 1, minus 1; 0, 0, 0, 4, pivots 1, 1 and 4. Step 1, R3 becomes one quarter R3: the last row becomes 0, 0, 0, 1. Step 2, R2 becomes R2 plus R3: row 2 becomes 0, 0, 1, 0. Step 3, R1 becomes R1 minus 4 R3: row 1 becomes 1, 2, 3, 0. Step 4, R1 becomes R1 minus 3 R2: row 1 becomes 1, 2, 0, 0. The result has rows 1, 2, 0, 0; 0, 0, 1, 0; 0, 0, 0, 1. The 2 stays, because column 2 has no pivot.">
  <style>.rref-new { fill: var(--surface); stroke: var(--accent); } .rref-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="rref-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M20 12 H16 V60 H20 M120 12 H124 V60 H120"/>
  <rect class="rref-piv" x="24" y="13" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="72" y="29" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="96" y="45" width="20" height="14" rx="3" pointer-events="none"/>
  <text class="fig-text" x="34" y="24" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="24" text-anchor="middle">2</text>
  <text class="fig-text" x="82" y="24" text-anchor="middle">3</text>
  <text class="fig-text" x="106" y="24" text-anchor="middle">4</text>
  <text class="fig-text" x="34" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="106" y="40" text-anchor="middle">−1</text>
  <text class="fig-text" x="34" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="56" text-anchor="middle">4</text>
  <text class="fig-text" x="140" y="24">echelon form</text>
  <text class="fig-note" x="140" y="40">pivots 1, 1 and 4</text>
  <path class="fig-line" d="M8 66 H292"/>
  <rect class="rref-new" x="12" y="108" width="116" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 76 H16 V124 H20 M120 76 H124 V124 H120"/>
  <rect class="rref-piv" x="24" y="77" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="72" y="93" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="96" y="109" width="20" height="14" rx="3" pointer-events="none"/>
  <text class="fig-note" x="34" y="88" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="88" text-anchor="middle">2</text>
  <text class="fig-note" x="82" y="88" text-anchor="middle">3</text>
  <text class="fig-note" x="106" y="88" text-anchor="middle">4</text>
  <text class="fig-note" x="34" y="104" text-anchor="middle">0</text>
  <text class="fig-note" x="58" y="104" text-anchor="middle">0</text>
  <text class="fig-note" x="82" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="106" y="104" text-anchor="middle">−1</text>
  <text class="fig-text" x="34" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="120" text-anchor="middle">1</text>
  <text class="fig-text"><tspan x="140" y="88">1</tspan><tspan x="154" y="88">R3</tspan><tspan x="185.2" y="88">¼R3</tspan></text>
  <path class="fig-line" d="M170.2 84 H181.2" marker-end="url(#rref-arrow)"/>
  <text class="fig-note" x="154" y="104">pivot 4 becomes 1</text>
  <path class="fig-line" d="M8 130 H292"/>
  <rect class="rref-new" x="12" y="156" width="116" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 140 H16 V188 H20 M120 140 H124 V188 H120"/>
  <rect class="rref-piv" x="24" y="141" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="72" y="157" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="96" y="173" width="20" height="14" rx="3" pointer-events="none"/>
  <text class="fig-note" x="34" y="152" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="152" text-anchor="middle">2</text>
  <text class="fig-note" x="82" y="152" text-anchor="middle">3</text>
  <text class="fig-note" x="106" y="152" text-anchor="middle">4</text>
  <text class="fig-text" x="34" y="168" text-anchor="middle">0</text>
  <text class="fig-text" x="58" y="168" text-anchor="middle">0</text>
  <text class="fig-text" x="82" y="168" text-anchor="middle">1</text>
  <text class="fig-text" x="106" y="168" text-anchor="middle">0</text>
  <text class="fig-note" x="34" y="184" text-anchor="middle">0</text>
  <text class="fig-note" x="58" y="184" text-anchor="middle">0</text>
  <text class="fig-note" x="82" y="184" text-anchor="middle">0</text>
  <text class="fig-note" x="106" y="184" text-anchor="middle">1</text>
  <text class="fig-text"><tspan x="140" y="152">2</tspan><tspan x="154" y="152">R2</tspan><tspan x="185.2" y="152">R2 + R3</tspan></text>
  <path class="fig-line" d="M170.2 148 H181.2" marker-end="url(#rref-arrow)"/>
  <text class="fig-note" x="154" y="168">clears the −1 above</text>
  <path class="fig-line" d="M8 194 H292"/>
  <rect class="rref-new" x="12" y="204" width="116" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 204 H16 V252 H20 M120 204 H124 V252 H120"/>
  <rect class="rref-piv" x="24" y="205" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="72" y="221" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="96" y="237" width="20" height="14" rx="3" pointer-events="none"/>
  <text class="fig-text" x="34" y="216" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="216" text-anchor="middle">2</text>
  <text class="fig-text" x="82" y="216" text-anchor="middle">3</text>
  <text class="fig-text" x="106" y="216" text-anchor="middle">0</text>
  <text class="fig-note" x="34" y="232" text-anchor="middle">0</text>
  <text class="fig-note" x="58" y="232" text-anchor="middle">0</text>
  <text class="fig-note" x="82" y="232" text-anchor="middle">1</text>
  <text class="fig-note" x="106" y="232" text-anchor="middle">0</text>
  <text class="fig-note" x="34" y="248" text-anchor="middle">0</text>
  <text class="fig-note" x="58" y="248" text-anchor="middle">0</text>
  <text class="fig-note" x="82" y="248" text-anchor="middle">0</text>
  <text class="fig-note" x="106" y="248" text-anchor="middle">1</text>
  <text class="fig-text"><tspan x="140" y="216">3</tspan><tspan x="154" y="216">R1</tspan><tspan x="185.2" y="216">R1 − 4R3</tspan></text>
  <path class="fig-line" d="M170.2 212 H181.2" marker-end="url(#rref-arrow)"/>
  <text class="fig-note" x="154" y="232">clears the 4 above</text>
  <path class="fig-line" d="M8 258 H292"/>
  <rect class="rref-new" x="12" y="268" width="116" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 268 H16 V316 H20 M120 268 H124 V316 H120"/>
  <rect class="rref-piv" x="24" y="269" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="72" y="285" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="rref-piv" x="96" y="301" width="20" height="14" rx="3" pointer-events="none"/>
  <text class="fig-text" x="34" y="280" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="280" text-anchor="middle">2</text>
  <text class="fig-text" x="82" y="280" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="280" text-anchor="middle">0</text>
  <text class="fig-note" x="34" y="296" text-anchor="middle">0</text>
  <text class="fig-note" x="58" y="296" text-anchor="middle">0</text>
  <text class="fig-note" x="82" y="296" text-anchor="middle">1</text>
  <text class="fig-note" x="106" y="296" text-anchor="middle">0</text>
  <text class="fig-note" x="34" y="312" text-anchor="middle">0</text>
  <text class="fig-note" x="58" y="312" text-anchor="middle">0</text>
  <text class="fig-note" x="82" y="312" text-anchor="middle">0</text>
  <text class="fig-note" x="106" y="312" text-anchor="middle">1</text>
  <text class="fig-text"><tspan x="140" y="280">4</tspan><tspan x="154" y="280">R1</tspan><tspan x="185.2" y="280">R1 − 3R2</tspan></text>
  <path class="fig-line" d="M170.2 276 H181.2" marker-end="url(#rref-arrow)"/>
  <text class="fig-note" x="154" y="296">clears the 3 above</text>
  <text class="fig-text" x="154" y="312">2 stays: no pivot</text>
</svg>
```

```html figure=judge
<svg viewBox="0 0 300 206" role="img" aria-label="Six matrices labelled a to f. (a) rows 1, 3, 0, 2; 0, 1, 4, 1; 0, 2, 0, 5. (b) rows 2, 4, 1, 0; 0, 0, 3, 6; 0, 0, 0, 0. (c) rows 1, 0, 0, 4; 0, 1, 0, minus 2; 0, 0, 1, 3. (d) rows 1, 5, 0, 2; 0, 0, 1, minus 1; 0, 0, 0, 0. (e) rows 0, 0, 0, 0; 1, 2, 0, 3; 0, 0, 1, 4. (f) rows 0, 1, 2, 4; 0, 0, 1, 3; 0, 0, 0, 0.">
  <text class="fig-text" x="8" y="36">(a)</text>
  <path class="fig-line" d="M38 8 H34 V56 H38 M130 8 H134 V56 H130"/>
  <text class="fig-text" x="51" y="20" text-anchor="middle">1</text>
  <text class="fig-text" x="73" y="20" text-anchor="middle">3</text>
  <text class="fig-text" x="95" y="20" text-anchor="middle">0</text>
  <text class="fig-text" x="117" y="20" text-anchor="middle">2</text>
  <text class="fig-text" x="51" y="36" text-anchor="middle">0</text>
  <text class="fig-text" x="73" y="36" text-anchor="middle">1</text>
  <text class="fig-text" x="95" y="36" text-anchor="middle">4</text>
  <text class="fig-text" x="117" y="36" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="73" y="52" text-anchor="middle">2</text>
  <text class="fig-text" x="95" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="117" y="52" text-anchor="middle">5</text>
  <text class="fig-text" x="154" y="36">(b)</text>
  <path class="fig-line" d="M184 8 H180 V56 H184 M276 8 H280 V56 H276"/>
  <text class="fig-text" x="197" y="20" text-anchor="middle">2</text>
  <text class="fig-text" x="219" y="20" text-anchor="middle">4</text>
  <text class="fig-text" x="241" y="20" text-anchor="middle">1</text>
  <text class="fig-text" x="263" y="20" text-anchor="middle">0</text>
  <text class="fig-text" x="197" y="36" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="36" text-anchor="middle">0</text>
  <text class="fig-text" x="241" y="36" text-anchor="middle">3</text>
  <text class="fig-text" x="263" y="36" text-anchor="middle">6</text>
  <text class="fig-text" x="197" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="241" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="263" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="104">(c)</text>
  <path class="fig-line" d="M38 76 H34 V124 H38 M130 76 H134 V124 H130"/>
  <text class="fig-text" x="51" y="88" text-anchor="middle">1</text>
  <text class="fig-text" x="73" y="88" text-anchor="middle">0</text>
  <text class="fig-text" x="95" y="88" text-anchor="middle">0</text>
  <text class="fig-text" x="117" y="88" text-anchor="middle">4</text>
  <text class="fig-text" x="51" y="104" text-anchor="middle">0</text>
  <text class="fig-text" x="73" y="104" text-anchor="middle">1</text>
  <text class="fig-text" x="95" y="104" text-anchor="middle">0</text>
  <text class="fig-text" x="117" y="104" text-anchor="middle">−2</text>
  <text class="fig-text" x="51" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="73" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="95" y="120" text-anchor="middle">1</text>
  <text class="fig-text" x="117" y="120" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="104">(d)</text>
  <path class="fig-line" d="M184 76 H180 V124 H184 M276 76 H280 V124 H276"/>
  <text class="fig-text" x="197" y="88" text-anchor="middle">1</text>
  <text class="fig-text" x="219" y="88" text-anchor="middle">5</text>
  <text class="fig-text" x="241" y="88" text-anchor="middle">0</text>
  <text class="fig-text" x="263" y="88" text-anchor="middle">2</text>
  <text class="fig-text" x="197" y="104" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="104" text-anchor="middle">0</text>
  <text class="fig-text" x="241" y="104" text-anchor="middle">1</text>
  <text class="fig-text" x="263" y="104" text-anchor="middle">−1</text>
  <text class="fig-text" x="197" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="241" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="263" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="172">(e)</text>
  <path class="fig-line" d="M38 144 H34 V192 H38 M130 144 H134 V192 H130"/>
  <text class="fig-text" x="51" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="73" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="95" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="117" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="172" text-anchor="middle">1</text>
  <text class="fig-text" x="73" y="172" text-anchor="middle">2</text>
  <text class="fig-text" x="95" y="172" text-anchor="middle">0</text>
  <text class="fig-text" x="117" y="172" text-anchor="middle">3</text>
  <text class="fig-text" x="51" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="73" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="95" y="188" text-anchor="middle">1</text>
  <text class="fig-text" x="117" y="188" text-anchor="middle">4</text>
  <text class="fig-text" x="154" y="172">(f)</text>
  <path class="fig-line" d="M184 144 H180 V192 H184 M276 144 H280 V192 H276"/>
  <text class="fig-text" x="197" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="156" text-anchor="middle">1</text>
  <text class="fig-text" x="241" y="156" text-anchor="middle">2</text>
  <text class="fig-text" x="263" y="156" text-anchor="middle">4</text>
  <text class="fig-text" x="197" y="172" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="172" text-anchor="middle">0</text>
  <text class="fig-text" x="241" y="172" text-anchor="middle">1</text>
  <text class="fig-text" x="263" y="172" text-anchor="middle">3</text>
  <text class="fig-text" x="197" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="219" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="241" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="263" y="188" text-anchor="middle">0</text>
</svg>
```

```html figure=pivots
<svg viewBox="0 0 300 140" role="img" aria-label="A 4 by 6 matrix in echelon form with rows 3, 1, 4, 2, 0, 5; 0, 2, 6, 1, 3, 1; 0, 0, 0, 5, 2, 4; 0, 0, 0, 0, 1, 2. The pivots 3, 2, 5 and 1 are boxed. They sit in columns 1, 2, 4 and 5, which are shaded and marked yes as pivot columns. Columns 3 and 6 hold no pivot and are marked no.">
  <style>.pivots-col { fill: var(--surface); } .pivots-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="204" y="24">column</text>
  <rect class="pivots-col" x="23" y="14" width="26" height="116" rx="3"/>
  <rect class="pivots-col" x="51" y="14" width="26" height="116" rx="3"/>
  <rect class="pivots-col" x="107" y="14" width="26" height="116" rx="3"/>
  <rect class="pivots-col" x="135" y="14" width="26" height="116" rx="3"/>
  <text class="fig-note" x="36" y="24" text-anchor="middle">1</text>
  <text class="fig-text" x="36" y="122" text-anchor="middle">yes</text>
  <text class="fig-note" x="64" y="24" text-anchor="middle">2</text>
  <text class="fig-text" x="64" y="122" text-anchor="middle">yes</text>
  <text class="fig-note" x="92" y="24" text-anchor="middle">3</text>
  <text class="fig-note" x="92" y="122" text-anchor="middle">no</text>
  <text class="fig-note" x="120" y="24" text-anchor="middle">4</text>
  <text class="fig-text" x="120" y="122" text-anchor="middle">yes</text>
  <text class="fig-note" x="148" y="24" text-anchor="middle">5</text>
  <text class="fig-text" x="148" y="122" text-anchor="middle">yes</text>
  <text class="fig-note" x="176" y="24" text-anchor="middle">6</text>
  <text class="fig-note" x="176" y="122" text-anchor="middle">no</text>
  <path class="fig-line" d="M20 34 H16 V106 H20 M192 34 H196 V106 H192"/>
  <rect class="pivots-piv" x="24" y="35" width="24" height="16" rx="3" pointer-events="none"/>
  <rect class="pivots-piv" x="52" y="53" width="24" height="16" rx="3" pointer-events="none"/>
  <rect class="pivots-piv" x="108" y="71" width="24" height="16" rx="3" pointer-events="none"/>
  <rect class="pivots-piv" x="136" y="89" width="24" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line fig-focus" d="M22 34 V52 H50 V70 H106 V88 H134 V106 H190"/>
  <text class="fig-text" x="36" y="47" text-anchor="middle">3</text>
  <text class="fig-text" x="64" y="47" text-anchor="middle">1</text>
  <text class="fig-text" x="92" y="47" text-anchor="middle">4</text>
  <text class="fig-text" x="120" y="47" text-anchor="middle">2</text>
  <text class="fig-text" x="148" y="47" text-anchor="middle">0</text>
  <text class="fig-text" x="176" y="47" text-anchor="middle">5</text>
  <text class="fig-text" x="36" y="65" text-anchor="middle">0</text>
  <text class="fig-text" x="64" y="65" text-anchor="middle">2</text>
  <text class="fig-text" x="92" y="65" text-anchor="middle">6</text>
  <text class="fig-text" x="120" y="65" text-anchor="middle">1</text>
  <text class="fig-text" x="148" y="65" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="65" text-anchor="middle">1</text>
  <text class="fig-text" x="36" y="83" text-anchor="middle">0</text>
  <text class="fig-text" x="64" y="83" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="83" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="83" text-anchor="middle">5</text>
  <text class="fig-text" x="148" y="83" text-anchor="middle">2</text>
  <text class="fig-text" x="176" y="83" text-anchor="middle">4</text>
  <text class="fig-text" x="36" y="101" text-anchor="middle">0</text>
  <text class="fig-text" x="64" y="101" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="101" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="101" text-anchor="middle">0</text>
  <text class="fig-text" x="148" y="101" text-anchor="middle">1</text>
  <text class="fig-text" x="176" y="101" text-anchor="middle">2</text>
  <text class="fig-note" x="204" y="122">pivot column?</text>
</svg>
```

```html figure=free
<svg viewBox="0 0 300 206" role="img" aria-label="An augmented matrix in reduced echelon form with columns x1 to x5 and b: rows 1, 3, 0, 0, 2 bar 4; 0, 0, 1, 0, minus 1 bar 1; 0, 0, 0, 1, 3 bar 2. Columns x1, x3 and x4 hold the pivots and are shaded: basic variables. Columns x2 and x5 hold none: free variables. Below, solved for the basic ones: x1 equals 4 minus 3 x2 minus 2 x5, x3 equals 1 plus x5, x4 equals 2 minus 3 x5.">
  <style>.free-col { fill: var(--surface); } .free-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="free-col" x="15" y="10" width="32" height="96" rx="3"/>
  <rect class="free-col" x="83" y="10" width="32" height="96" rx="3"/>
  <rect class="free-col" x="117" y="10" width="32" height="96" rx="3"/>
  <text class="fig-note" x="27" y="22">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="31" y="100" text-anchor="middle">basic</text>
  <text class="fig-note" x="61" y="22">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="65" y="100" text-anchor="middle">free</text>
  <text class="fig-note" x="95" y="22">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="99" y="100" text-anchor="middle">basic</text>
  <text class="fig-note" x="129" y="22">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="133" y="100" text-anchor="middle">basic</text>
  <text class="fig-note" x="163" y="22">x<tspan dy="3">5</tspan></text>
  <text class="fig-text" x="167" y="100" text-anchor="middle">free</text>
  <text class="fig-note" x="209" y="22" text-anchor="middle">b</text>
  <path class="fig-line" d="M12 30 H8 V84 H12 M228 30 H232 V84 H228"/>
  <path class="fig-line" d="M188 32 V82"/>
  <rect class="free-piv" x="21" y="31" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="free-piv" x="89" y="49" width="20" height="16" rx="3" pointer-events="none"/>
  <rect class="free-piv" x="123" y="67" width="20" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="31" y="43" text-anchor="middle">1</text>
  <text class="fig-text" x="65" y="43" text-anchor="middle">3</text>
  <text class="fig-text" x="99" y="43" text-anchor="middle">0</text>
  <text class="fig-text" x="133" y="43" text-anchor="middle">0</text>
  <text class="fig-text" x="167" y="43" text-anchor="middle">2</text>
  <text class="fig-text" x="209" y="43" text-anchor="middle">4</text>
  <text class="fig-text" x="31" y="61" text-anchor="middle">0</text>
  <text class="fig-text" x="65" y="61" text-anchor="middle">0</text>
  <text class="fig-text" x="99" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="133" y="61" text-anchor="middle">0</text>
  <text class="fig-text" x="167" y="61" text-anchor="middle">−1</text>
  <text class="fig-text" x="209" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="31" y="79" text-anchor="middle">0</text>
  <text class="fig-text" x="65" y="79" text-anchor="middle">0</text>
  <text class="fig-text" x="99" y="79" text-anchor="middle">0</text>
  <text class="fig-text" x="133" y="79" text-anchor="middle">1</text>
  <text class="fig-text" x="167" y="79" text-anchor="middle">3</text>
  <text class="fig-text" x="209" y="79" text-anchor="middle">2</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">solved for the basic ones</text>
  <text class="fig-text" x="22" y="150">x<tspan dy="3">1</tspan><tspan dy="-3"> = 4 − 3x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 2x</tspan><tspan dy="3">5</tspan></text>
  <text class="fig-text" x="22" y="168">x<tspan dy="3">3</tspan><tspan dy="-3"> = 1 + x</tspan><tspan dy="3">5</tspan></text>
  <text class="fig-text" x="22" y="186">x<tspan dy="3">4</tspan><tspan dy="-3"> = 2 − 3x</tspan><tspan dy="3">5</tspan></text>
  <text class="fig-note" x="292" y="168" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3">, x</tspan><tspan dy="3">5</tspan><tspan dy="-3">: any numbers</tspan></text>
</svg>
```
