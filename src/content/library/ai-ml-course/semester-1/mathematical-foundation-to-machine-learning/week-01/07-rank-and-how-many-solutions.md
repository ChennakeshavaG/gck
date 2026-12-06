---
title: "[Draft] Rank, and telling how many solutions a system has"
date: 2026-10-25
description: "What the rank of a matrix counts, and how comparing two ranks with the number of unknowns tells whether a system has one solution, none or infinitely many, with no picture needed."
---

The rank of a matrix is the number of its rows that still carry information once elimination has finished. Comparing two ranks with the number of unknowns tells whether a system of linear equations has one solution, none or infinitely many, and it works with fifty unknowns as well as with three, where the pictures of [post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) stop. In machine learning the same count says whether some columns of a data set repeat others: the closed form of linear regression needs $X^TX$ (with $X$ the data matrix, as in that post) to have an inverse, and it has none when one feature column can be made from the others ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)).

## The example system

The worked example is a system of three equations in three unknowns. [Post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/#fig-corner) solved it by combining equations by hand and drew it as three planes meeting at one corner, its one solution. Here it goes through a fixed procedure on its matrix, which needs no choices and no picture.

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
x_1 &{}-{}& x_2 &{}+{}& 2x_3 &{}={}& 2 \\
 & & x_2 &{}+{}& x_3 &{}={}& 2
\end{alignedat}
$$

```figure
sys
Each equation becomes one row, and each unknown keeps its own column. The third equation has no x1, so its row starts with 0. The column after the bar holds the right-hand sides.
```

The part before the bar is the coefficient matrix $A$, and the whole is the augmented matrix $[A \mid b]$, where $b$ is the column of right-hand sides ([post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) builds both).

## Reducing the coefficient matrix

Elimination on a matrix aims for echelon form: a staircase of leading entries, each to the right of the one above, with only zeros below them ([post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)). Start with $A$ alone. Before looking at the panels, find which entries must become zero.

```figure
reduce
Two row operations bring A to echelon form. Each panel boxes the row that changed; the other rows are copied unchanged. Row 3 already starts with 0, so one operation clears the first column.
```

The multiple in step 2 comes from the two numbers in column 2: $-2$ in row 2 and $1$ in row 3. Twice the 1, plus the $-2$, is 0. One question on that step: the row operation that adds a multiple of one row to another leaves the changed row unscaled, so why is $R_3 \to 2R_3 + R_2$ allowed?

> **Answers.**
>
> It is two allowed operations in a row: scale $R_3$ by 2, then add $R_2$ to it. Each can be undone (subtract $R_2$, then halve), so the new system has exactly the same solutions as the old one. Scaling by 0 would not be allowed, because it would wipe out the equation.

## Rank

The question rank answers is how many of the equations say something new. An equation that can be made from the others adds no condition; elimination turns such a row into zeros, so rank is counted after reduction.

The **rank** of a matrix is the number of non-zero rows in an echelon form of it. A **zero row** has every entry 0; a row with at least one entry that is not 0 is a non-zero row. The same number is also the number of pivot columns, since each non-zero row of an echelon form has one leading entry, and each leading entry marks a pivot column.

```figure
rank
Two echelon forms. On the left all three rows are non-zero and every column has a pivot: rank 3. On the right the last row is all zeros: two non-zero rows, two pivot columns, rank 2.
```

The rank of $A$ is written $\rho(A)$, said "rho of A" ($\rho$ is the Greek letter rho), or $\operatorname{rk}(A)$, said "rank of A". The procedure below writes $\rho$. For the example, $\rho(A) = 3$.

Different sequences of row operations can reach different echelon forms of one matrix, but all of them have the same number of non-zero rows, so the rank belongs to the matrix itself. Rank can be no larger than the number of rows or the number of columns, since each pivot takes a row and a column of its own. Counting before reduction gives the wrong number. The matrix on the right is the coefficient matrix of a system met below, in "The other two cases": before reduction its rows were $(1, 1, 1)$, $(1, -1, 2)$, $(2, 0, 3)$, with no zero row, yet its rank is 2.

## The working procedure

For a system $AX = b$ in $n$ unknowns, where $X$ is the column of unknowns (post 05) and $n$ is the number of columns of $A$:

1. Form the augmented matrix $[A \mid b]$.
2. Reduce it to echelon form with row operations.
3. Find $\rho(A)$ and $\rho(A \mid b)$: count the non-zero rows of the part before the bar, and of the whole matrix.

Then two comparisons give the case.

```figure
proc
The first comparison is between the two ranks. If they differ, there is no solution. If they are equal, compare the rank with the number of unknowns n: equal gives one solution, smaller gives infinitely many.
```

A system with at least one solution is **consistent**; a system with none is **inconsistent**. In those words:

- $\rho(A) = \rho(A \mid b)$: consistent.
  - $\rho(A) = \rho(A \mid b) = n$: exactly one solution.
  - $\rho(A) = \rho(A \mid b) < n$: infinitely many solutions.
- $\rho(A) \neq \rho(A \mid b)$: inconsistent, no solution.

One reduction gives both ranks. A row operation acts on whole rows, and the part before the bar is reduced exactly as it would be without the bar, so the echelon form of $[A \mid b]$ holds an echelon form of $A$. The rank of $A$ cannot exceed $n$, so equal ranks that are not $n$ are smaller than $n$: that is why the second line can say $< n$.

## Why it works

The ranks differ only when a row is zero before the bar and not zero after it. Such a row reads $0x_1 + 0x_2 + 0x_3 = c$ with $c$ not 0, which is $0 = c$: false whatever the unknowns are, so no solution exists. A row that is zero on both sides reads $0 = 0$: always true, so that equation added no condition and can be dropped.

When the ranks are equal, every remaining row has a pivot, and each row fixes its pivot unknown once the unknowns to its right are known. An unknown whose column has no pivot is free: it can take any value (post 06). There are $n - \rho(A)$ free unknowns. With none, every unknown is fixed and there is exactly one solution. With one or more, each choice of the free unknowns gives a different solution, so there are infinitely many.

The two-unknown pairs of post 04 show the same three cases, with a picture for each.

```figure
why2d
The three pairs of lines from post 04, each reduced by one row operation. Crossing lines leave two non-zero rows. Parallel lines leave 0 = 2. One line drawn twice leaves 0 = 0.
```

Parallel lines have the same left side and different right sides, so clearing the second row's left side leaves a number on its right: $0 = 2$ says that $x + 2y$ would have to be 4 and 6 at once, and the ranks are 1 and 2. Crossing lines have ranks 2 and 2, equal to the two unknowns. One line drawn twice has ranks 1 and 1, one less than the two unknowns, which leaves one free unknown: choose $y$, and $x = 4 - 2y$ follows.

None of this needs a picture. For fifty unknowns the procedure is the same: reduce, count two ranks, compare them with fifty.

## The procedure on the example

Step 1 of the procedure puts the right-hand sides beside $A$, and step 2 repeats the two operations on whole rows, so the column after the bar changes too.

```figure
aug
The same two operations on the augmented matrix. The right-hand entry of each changed row is worked out beside it: 2 − 3 = −1, then 2·2 + (−1) = 3.
```

Every row is non-zero on both sides of the bar, so $\rho(A) = 3$ and $\rho(A \mid b) = 3$. There are three unknowns, so

$$
\rho(A) = \rho(A \mid b) = 3 = n,
$$

and the system is consistent with exactly one solution.

> **A slip to watch for.** If the last right-hand entry is written 0 in place of 3, the working below ends at $(\tfrac52, \tfrac12, 0)$. That point fails the third equation, since $x_2 + x_3 = \tfrac12$, not 2. The ranks do not change, so only checking the answer in the original equations catches the slip. The point is still useful: it solves the first two equations, and the last section meets it again.

An echelon form is solved from the bottom row up, each row giving one new unknown from the ones already found: back substitution, as in [post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). It fills in $X$, the column of unknowns, one entry at a time; the next section writes that column $\bar{x}$, said "x-bar". Written as equations again, the reduced system is:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
 & & -2x_2 &{}+{}& x_3 &{}={}& -1 \\
 & & & & 3x_3 &{}={}& 3
\end{alignedat}
$$

Find $x_3$ from the last row before looking.

```figure
back
Back substitution, from the bottom row up. Each step uses one row and every value found before it. The last step puts the answer into the original three equations.
```

## Writing the solution set

The answer is written as a set, the collection of every vector that solves the system:

$$
\left\{\, \bar{x} \in \mathbb{R}^3 \;\middle|\; \bar{x} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \right\}
$$

Said: "the set of all x-bar in R three such that x-bar is the column 1, 1, 1". The braces hold the members of the set, and $\in$ means "is a member of". The bar $\mid$ is said "such that", and the condition after it says which vectors belong. $\mathbb{R}^3$ is the set of all columns of three real numbers ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)): three because $\bar{x}$ has three entries. With $n$ unknowns it is $\mathbb{R}^n$, which week 2 studies as a vector space. In a line of text the column is written $(1, 1, 1)^T$, where $T$ (transpose, post 05) turns the row into a column. Here the set has one member; with infinitely many solutions, the condition after the bar describes all of them.

## The other two cases

Keep the first two equations and change only the third, to $2x_1 + 3x_3 = 1$ in one system and to $2x_1 + 3x_3 = 5$ in another. These two systems differ in one number. Post 04 drew the first as [three planes meeting in pairs along parallel lines](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/#fig-tent), with no solution, and the second as three planes through one line, a whole line of solutions. Run the procedure on both, side by side, and before looking decide at which step the difference starts to matter.

```figure
cases
The same three operations on both systems: the third equation is 2x1 + 3x3 = 1 on the left and 2x1 + 3x3 = 5 on the right, so at the start only row 3 differs. Each panel boxes the row that changed. Until the last step the two differ only in the ringed right-hand entry. The last step clears row 3 before the bar in both, and leaves −4 after the bar on the left and 0 on the right.
```

On the left the last row is $(0, 0, 0 \mid -4)$, which reads $0 = -4$. So $\rho(A) = 2$ and $\rho(A \mid b) = 3$: the ranks differ, the system is inconsistent, and there is no solution.

On the right the last row is $(0, 0, 0 \mid 0)$, which reads $0 = 0$. So $\rho(A) = \rho(A \mid b) = 2$, less than the three unknowns: the system is consistent with infinitely many solutions. Column 3 has no pivot, so $x_3$ is the free unknown, and $x_1$ and $x_2$, whose columns hold the pivots, are called the basic (or pivot) unknowns.

The case shows at the step that clears the left side of row 3: there the third equation is found to be a combination of the first two, and the number left after the bar says whether it agrees with them.

Finish the second system yourself: back substitution with $x_3$ left free. Row 2 reads $-2x_2 + x_3 = -1$ and row 1 reads $x_1 + x_2 + x_3 = 3$. Write $x_2$, then $x_1$, in terms of $x_3$.

> **Answers.**
>
> Row 2 gives $-2x_2 = -1 - x_3$, so $x_2 = \tfrac12 + \tfrac12 x_3$. Row 1 gives $x_1 = 3 - x_2 - x_3$, which is $3 - \tfrac12 - \tfrac12 x_3 - x_3$, so $x_1 = \tfrac52 - \tfrac32 x_3$.

$$
\begin{aligned}
x_1 &= \tfrac52 - \tfrac32 x_3 \\
x_2 &= \tfrac12 + \tfrac12 x_3
\end{aligned}
$$

Each value of $x_3$ gives one solution; the other two unknowns follow from it. Infinitely many solutions does not mean that any three numbers will do.

| $x_3$ | $x_1$ | $x_2$ | $2x_1 + 3x_3$ |
| --- | --- | --- | --- |
| 0 | 5/2 | 1/2 | 5 |
| 1 | 1 | 1 | 5 |
| 2 | −1/2 | 3/2 | 5 |

The first row of the table is the point from the slip, $(\tfrac52, \tfrac12, 0)$: it solves the first two equations, and so it solves their sum, the third. The second row is $(1, 1, 1)$, the example's answer, which also satisfies $2x_1 + 3x_3 = 5$. All these points lie on one line, the line where the first two planes meet; [post 08](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/) writes such a set as one point plus any multiple of a direction.

The procedure is a loop over pivots, then two counts. In code:

```js
// Reduce an augmented matrix to echelon form, then read the case.
// M is an array of rows; the last entry of each row is the right-hand side.
function howManySolutions(M) {
  const rows = M.map(r => r.slice());          // work on a copy
  const n = rows[0].length - 1;                // number of unknowns
  let r = 0;                                   // the row that gets the next pivot
  for (let c = 0; c < n && r < rows.length; c++) {
    // find a row at or below r with a non-zero entry in column c
    const p = rows.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-12);
    if (p === -1) continue;                    // no pivot here: column c is free
    [rows[r], rows[p]] = [rows[p], rows[r]];   // swap it up (row swap)
    for (let i = r + 1; i < rows.length; i++) {
      // clear below the pivot: R_i -> R_i - (multiple) R_r
      const m = rows[i][c] / rows[r][c];
      rows[i] = rows[i].map((v, j) => v - m * rows[r][j]);
    }
    r++;
  }
  // count non-zero rows: before the bar for rho(A), the whole row for rho(A|b)
  // entries smaller than 1e-12 count as zero; scale the rows first if the data is very small
  const nonZero = row => row.some(v => Math.abs(v) > 1e-12);
  const rankA = rows.filter(row => nonZero(row.slice(0, n))).length;
  const rankAb = rows.filter(nonZero).length;
  if (rankA !== rankAb) return 'no solution';
  return rankA === n ? 'one solution' : 'infinitely many';
}

howManySolutions([[1, 1, 1, 3], [1, -1, 2, 2], [0, 1, 1, 2]]); // 'one solution'
howManySolutions([[1, 1, 1, 3], [1, -1, 2, 2], [2, 0, 3, 1]]); // 'no solution'
howManySolutions([[1, 1, 1, 3], [1, -1, 2, 2], [2, 0, 3, 5]]); // 'infinitely many'
```

The function scales by a fraction where the hand working scaled by 2 and added; both are row operations, and both reach an echelon form with the same ranks.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $A$, $b$ | "A", "b" | the coefficient matrix, and the column of right-hand sides |
| $[A \mid b]$ | "A augmented with b" | $A$ with $b$ added as a last column |
| $\rho(A)$, $\operatorname{rk}(A)$ | "rho of A", "rank of A" | the rank: non-zero rows in an echelon form |
| $n$ | "n" | the number of unknowns, the columns of $A$ |
| $\bar{x}$ | "x-bar" | the column of unknowns, $X$, as written in a set |
| $\in$ | "is in" | is a member of |
| $\{\ \mid\ \}$ | "the set of ... such that" | the set of everything that meets the condition after the bar |

## What to remember

- The rank of a matrix is the number of non-zero rows in an echelon form, which is also the number of pivot columns. Count it after reduction, never before.
- The procedure: form $[A \mid b]$, reduce it to echelon form, find $\rho(A)$ and $\rho(A \mid b)$, compare.
- Different ranks: no solution, because some row reads $0 = c$ with $c$ not 0.
- Equal ranks, equal to the number of unknowns: exactly one solution, found by back substitution from the bottom row up.
- Equal ranks, smaller than the number of unknowns: infinitely many solutions, one free unknown for each missing pivot.
- A zero row with 0 after the bar is not "no solution": it means one equation repeated the others.
- Check an answer in the original equations: a slip in one entry leaves the ranks alone and changes the answer.

## Test yourself

1. A system in three unknowns reduces to the echelon form below. Which case is it, and what are the two ranks?

$$
\left[\begin{array}{ccc|c}
1 & 2 & -1 & 4 \\
0 & 1 & 3 & 2 \\
0 & 0 & 0 & 5
\end{array}\right]
$$

2. Find the rank of $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{bmatrix}$.
3. Find the error: "Elimination on my system left a row of zeros, $(0, 0, 0 \mid 0)$, so the system has no solution."
4. Find the error: "The coefficient matrix of $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $2x_1 + 3x_3 = 1$ has three rows and none of them is zero, so its rank is 3."
5. Write a system of three equations in three unknowns with $\rho(A) = \rho(A \mid b) = 1$. How many free unknowns does it have, and what do its solutions form?
6. From post 04: the pair $x + y = 3$ and $2x + 2y = 6$. Write its augmented matrix, reduce it, give both ranks, and say which case it is. Then sketch the decision diagram for the three cases from memory, with a pair of lines for each outcome.

> **Answers.**
>
> 1. No solution. The last row reads $0 = 5$, so $\rho(A) = 2$ and $\rho(A \mid b) = 3$.
> 2. Rank 2. $R_2 \to R_2 - 2R_1$ gives $(0, 0, 0)$, and $R_3 \to R_3 - R_1$ gives $(0, -2, -2)$. Swapping rows 2 and 3 gives an echelon form with two non-zero rows.
> 3. A row that is zero on both sides of the bar reads $0 = 0$, which is always true: one equation repeated the others. The case depends on the ranks: if they are equal and smaller than the number of unknowns, there are infinitely many solutions. Only $(0, 0, 0 \mid c)$ with $c$ not 0 means no solution.
> 4. Rank is counted after reduction. $R_2 \to R_2 - R_1$, $R_3 \to R_3 - 2R_1$ and $R_3 \to R_3 - R_2$ turn row 3 of $A$ into zeros, so $\rho(A) = 2$. (With $\rho(A \mid b) = 3$ this system has no solution.)
> 5. One way: $x_1 + x_2 + x_3 = 1$, $2x_1 + 2x_2 + 2x_3 = 2$, $3x_1 + 3x_2 + 3x_3 = 3$. Rows 2 and 3 reduce to zeros on both sides, so both ranks are 1. There are $3 - 1 = 2$ free unknowns, and the solutions form a plane, the plane $x_1 + x_2 + x_3 = 1$.
> 6. $\left[\begin{smallmatrix} 1 & 1 & 3 \\ 2 & 2 & 6 \end{smallmatrix}\right]$; $R_2 \to R_2 - 2R_1$ gives the row $(0, 0 \mid 0)$. Both ranks are 1, less than the 2 unknowns: infinitely many solutions, one line drawn twice. The diagram: ranks differ, no solution (parallel lines); ranks equal and equal to $n$, one solution (crossing lines); ranks equal and less than $n$, infinitely many (one line).

## Figures

```html figure=sys
<svg viewBox="0 0 300 114" role="img" aria-label="The system x1 plus x2 plus x3 equals 3, x1 minus x2 plus 2 x3 equals 2, x2 plus x3 equals 2, beside its augmented matrix with rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 0 1 1 bar 2. The columns are x1, x2, x3 and b. The first three columns are A, the last is b. The 0 at the start of row 3 is outlined: the third equation has no x1.">
  <style>.sys-zero { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="sys-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="20">equations</text>
  <text class="fig-text" x="32" y="44" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="42" y="44" text-anchor="middle">+</text>
  <text class="fig-text" x="70" y="44" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="44" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="44" text-anchor="end">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="44" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="44">3</text>
  <text class="fig-text" x="32" y="60" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="42" y="60" text-anchor="middle">−</text>
  <text class="fig-text" x="70" y="60" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="60" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="60" text-anchor="end">2x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="60" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="60">2</text>
  <text class="fig-text" x="70" y="76" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="76" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="76" text-anchor="end">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="76" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="76">2</text>
  <path class="fig-line" d="M144 56 H166" marker-end="url(#sys-arrow)"/>
  <text class="fig-note" x="192" y="20" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="218" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="244" y="20" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="270" y="20" text-anchor="middle">b</text>
  <rect class="sys-zero" x="183" y="61" width="18" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M184 29 H180 V81 H184 M278 29 H282 V81 H278"/>
  <path class="fig-line" d="M257 31 V79"/>
  <text class="fig-text" x="192" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="218" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="44" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="218" y="60" text-anchor="middle">−1</text>
  <text class="fig-text" x="244" y="60" text-anchor="middle">2</text>
  <text class="fig-text" x="270" y="60" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="218" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="76" text-anchor="middle">2</text>
  <path class="fig-line" d="M180 92 H256 M262 92 H278"/>
  <text class="fig-text" x="218" y="106" text-anchor="middle">A</text>
  <text class="fig-text" x="270" y="106" text-anchor="middle">b</text>
</svg>
```

```html figure=reduce
<svg viewBox="0 0 300 282" role="img" aria-label="Three panels. Start: A with rows 1 1 1, 1 minus 1 2, 0 1 1. Step 1, new R2 equals R2 minus R1: row 2 becomes 0 minus 2 1. Step 2, new R3 equals 2 R3 plus R2: row 3 becomes 0 0 3. The result is in echelon form with leading entries 1, minus 2 and 3.">
  <style>.reduce-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the coefficient matrix A</text>
  <path class="fig-line" d="M36 26 H32 V78 H36 M104 26 H108 V78 H104"/>
  <text class="fig-text" x="44" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="57" text-anchor="middle">−1</text>
  <text class="fig-text" x="96" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="44" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="73" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan><tspan dy="-3">: clears column 1</tspan></text>
  <rect class="reduce-box" x="26" y="133" width="88" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M36 114 H32 V166 H36 M104 114 H108 V166 H104"/>
  <text class="fig-note" x="44" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="129" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="145" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="145" text-anchor="middle">−2</text>
  <text class="fig-text" x="96" y="145" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="122" y="145">1−1, −1−1, 2−1</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-note" x="8" y="192">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = 2</tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan><tspan dy="-3">: clears column 2</tspan></text>
  <rect class="reduce-box" x="26" y="237" width="88" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M36 202 H32 V254 H36 M104 202 H108 V254 H104"/>
  <text class="fig-note" x="44" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="233" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="233" text-anchor="middle">−2</text>
  <text class="fig-note" x="96" y="233" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="96" y="249" text-anchor="middle">3</text>
  <text class="fig-note" x="122" y="249">0+0, 2−2, 2+1</text>
  <text class="fig-text" x="8" y="276">echelon form: leading 1, −2, 3</text>
</svg>
```

```html figure=aug
<svg viewBox="0 0 300 282" role="img" aria-label="Three panels. Start: the augmented matrix with rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 0 1 1 bar 2. Step 1, new R2 equals R2 minus R1: row 2 becomes 0 minus 2 1 bar minus 1, since 2 minus 3 is minus 1. Step 2, new R3 equals 2 R3 plus R2: row 3 becomes 0 0 3 bar 3, since 2 times 2 plus minus 1 is 3. Both ranks are 3.">
  <style>.aug-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the augmented matrix [A | b]</text>
  <path class="fig-line" d="M28 26 H24 V78 H28 M122 26 H126 V78 H122"/>
  <path class="fig-line" d="M101 28 V76"/>
  <text class="fig-text" x="36" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="62" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="88" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="41" text-anchor="middle">3</text>
  <text class="fig-text" x="36" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="62" y="57" text-anchor="middle">−1</text>
  <text class="fig-text" x="88" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="114" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="36" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="88" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="73" text-anchor="middle">2</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="aug-box" x="18" y="133" width="114" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 114 H24 V166 H28 M122 114 H126 V166 H122"/>
  <path class="fig-line" d="M101 116 V164"/>
  <text class="fig-note" x="36" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="129" text-anchor="middle">3</text>
  <text class="fig-text" x="36" y="145" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="145" text-anchor="middle">−2</text>
  <text class="fig-text" x="88" y="145" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="145" text-anchor="middle">−1</text>
  <text class="fig-note" x="36" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="161" text-anchor="middle">2</text>
  <text class="fig-note" x="140" y="145">b: 2 − 3 = −1</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-note" x="8" y="192">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = 2</tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="aug-box" x="18" y="237" width="114" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 202 H24 V254 H28 M122 202 H126 V254 H122"/>
  <path class="fig-line" d="M101 204 V252"/>
  <text class="fig-note" x="36" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="217" text-anchor="middle">3</text>
  <text class="fig-note" x="36" y="233" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="233" text-anchor="middle">−2</text>
  <text class="fig-note" x="88" y="233" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="233" text-anchor="middle">−1</text>
  <text class="fig-text" x="36" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="88" y="249" text-anchor="middle">3</text>
  <text class="fig-text" x="114" y="249" text-anchor="middle">3</text>
  <text class="fig-note" x="140" y="249">b: 2·2 + (−1) = 3</text>
  <text class="fig-text" x="8" y="276">rank A = 3,  rank A|b = 3</text>
</svg>
```

```html figure=rank
<svg viewBox="0 0 300 140" role="img" aria-label="Two matrices in echelon form. Left: rows 1 1 1, 0 minus 2 1, 0 0 3, with the pivots 1, minus 2 and 3 ringed: 3 non-zero rows, 3 pivots, rank 3. Right: rows 1 1 1, 0 minus 2 1, 0 0 0, with the zero row outlined by a dashed box and the pivots 1 and minus 2 ringed: 2 non-zero rows, 2 pivots, rank 2.">
  <style>.rank-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rank-zero { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="66" y="16" text-anchor="middle">example</text>
  <text class="fig-note" x="222" y="16" text-anchor="middle">with a zero row</text>
  <rect class="rank-zero" x="186" y="61" width="72" height="16" rx="4" pointer-events="none"/>
  <circle class="rank-piv" cx="40" cy="37" r="8"/>
  <circle class="rank-piv" cx="66" cy="53" r="8"/>
  <circle class="rank-piv" cx="92" cy="69" r="8"/>
  <circle class="rank-piv" cx="196" cy="37" r="8"/>
  <circle class="rank-piv" cx="222" cy="53" r="8"/>
  <path class="fig-line" d="M32 26 H28 V78 H32 M100 26 H104 V78 H100"/>
  <text class="fig-text" x="40" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="66" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="92" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="40" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="57" text-anchor="middle">−2</text>
  <text class="fig-text" x="92" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="40" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="73" text-anchor="middle">3</text>
  <path class="fig-line" d="M188 26 H184 V78 H188 M256 26 H260 V78 H256"/>
  <text class="fig-text" x="196" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="248" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="196" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="57" text-anchor="middle">−2</text>
  <text class="fig-text" x="248" y="57" text-anchor="middle">1</text>
  <text class="fig-note" x="196" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="248" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="66" y="98" text-anchor="middle">3 non-zero rows</text>
  <text class="fig-note" x="66" y="114" text-anchor="middle">3 pivots</text>
  <text class="fig-text" x="66" y="132" text-anchor="middle">rank 3</text>
  <text class="fig-note" x="222" y="98" text-anchor="middle">2 non-zero rows</text>
  <text class="fig-note" x="222" y="114" text-anchor="middle">2 pivots</text>
  <text class="fig-text" x="222" y="132" text-anchor="middle">rank 2</text>
</svg>
```

```html figure=proc
<svg viewBox="0 0 300 226" role="img" aria-label="A decision diagram. First question: is rank A equal to rank of A augmented with b? If they differ, no solution, drawn as two parallel lines. If equal, second question: is rank A equal to n, the number of unknowns? If equal to n, one solution, drawn as two lines crossing at a ringed point. If less than n, infinitely many, drawn as two lines on top of each other.">
  <style>.proc-out { fill: var(--surface); stroke: var(--accent); } .proc-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .proc-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .proc-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="proc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="70" y="8" width="160" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">rank A = rank A|b ?</text>
  <rect class="fig-box" x="160" y="66" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="83" text-anchor="middle">rank A = n ?</text>
  <path class="fig-line" d="M100 34 L56 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="68" y="72" text-anchor="end">differ</text>
  <path class="fig-line" d="M190 34 L214 64" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="210" y="48">equal</text>
  <path class="fig-line" d="M196 92 L156 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="166" y="106" text-anchor="end">= n</text>
  <path class="fig-line" d="M246 92 L246 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="252" y="110">&lt; n</text>
  <rect class="proc-out" x="8" y="124" width="92" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="54" y="141" text-anchor="middle">no solution</text>
  <path class="proc-a" d="M24 182 L84 210"/>
  <path class="proc-b" d="M24 166 L84 194"/>
  <rect class="proc-out" x="106" y="124" width="92" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="141" text-anchor="middle">one solution</text>
  <path class="proc-a" d="M122 174 L182 204"/>
  <path class="proc-b" d="M122 204 L182 174"/>
  <circle class="proc-pt" cx="152" cy="189" r="3.5"/>
  <rect class="proc-out" x="204" y="124" width="88" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="248" y="141" text-anchor="middle">infinitely</text>
  <text class="fig-text" x="248" y="155" text-anchor="middle">many</text>
  <path class="proc-a" d="M218 174 L278 204"/>
  <path class="proc-b" d="M218 174 L278 204"/>
</svg>
```

```html figure=why2d
<svg viewBox="0 0 300 156" role="img" aria-label="Three small plots on the same scale, each with two lines and below it the reduced augmented matrix. One point: x minus 2y equals 4 and x plus 2y equals 2 cross at (3, minus one half); the reduced second row is 0 4 bar minus 2; rank A 2, rank A augmented 2. No point: x plus 2y equals 4 and x plus 2y equals 6 are parallel; the second row is 0 0 bar 2; ranks 1 and 2. One line: x plus 2y equals 4 and 2x plus 4y equals 8 are the same line; the second row is 0 0 bar 0; ranks 1 and 1.">
  <style>.why2d-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .why2d-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .why2d-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .why2d-box { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="fig-box" x="14" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M34.0 72.0 L94.0 42.0"/>
  <path class="why2d-b" d="M14.0 42.0 L74.0 72.0"/>
  <circle class="why2d-pt" cx="54.0" cy="62.0" r="3.5"/>
  <text class="fig-text" x="54" y="14" text-anchor="middle">one point</text>
  <rect class="why2d-box" x="14" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M24 80 H20 V116 H24 M84 80 H88 V116 H84"/>
  <path class="fig-line" d="M64 82 V114"/>
  <text class="fig-note" x="32" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="95" text-anchor="middle">−2</text>
  <text class="fig-note" x="76" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="32" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="111" text-anchor="middle">4</text>
  <text class="fig-text" x="76" y="111" text-anchor="middle">−2</text>
  <text class="fig-note" x="54" y="132" text-anchor="middle">rank A: 2</text>
  <text class="fig-note" x="54" y="148" text-anchor="middle">rank A|b: 2</text>
  <rect class="fig-box" x="110" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M110.0 32.0 L190.0 72.0"/>
  <path class="why2d-b" d="M110.0 22.0 L190.0 62.0"/>
  <text class="fig-text" x="150" y="14" text-anchor="middle">no point</text>
  <rect class="why2d-box" x="110" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M120 80 H116 V116 H120 M180 80 H184 V116 H180"/>
  <path class="fig-line" d="M160 82 V114"/>
  <text class="fig-note" x="128" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="95" text-anchor="middle">2</text>
  <text class="fig-note" x="172" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="128" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="148" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="172" y="111" text-anchor="middle">2</text>
  <text class="fig-note" x="150" y="132" text-anchor="middle">rank A: 1</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">rank A|b: 2</text>
  <rect class="fig-box" x="206" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M206.0 32.0 L286.0 72.0"/>
  <path class="why2d-b" d="M206.0 32.0 L286.0 72.0"/>
  <text class="fig-text" x="246" y="14" text-anchor="middle">one line</text>
  <rect class="why2d-box" x="206" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M216 80 H212 V116 H216 M276 80 H280 V116 H276"/>
  <path class="fig-line" d="M256 82 V114"/>
  <text class="fig-note" x="224" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="95" text-anchor="middle">2</text>
  <text class="fig-note" x="268" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="224" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="111" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="132" text-anchor="middle">rank A: 1</text>
  <text class="fig-note" x="246" y="148" text-anchor="middle">rank A|b: 1</text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 222" role="img" aria-label="Four steps. Step 1: row 3 gives 3 x3 equals 3, so x3 is 1. Step 2: row 2 with x3 equal to 1 gives minus 2 x2 plus 1 equals minus 1, so x2 is 1. Step 3: row 1 gives x1 plus 1 plus 1 equals 3, so x1 is 1. Step 4: in the original equations, 1 plus 1 plus 1 is 3, 1 minus 1 plus 2 is 2, and 1 plus 1 is 2.">
  <style>.back-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  row 3 alone</text>
  <rect class="back-box" x="40" y="26" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">3x<tspan dy="3">3</tspan><tspan dy="-3"> = 3,  so </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 2, with x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <rect class="back-box" x="40" y="82" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">−2x<tspan dy="3">2</tspan><tspan dy="-3"> + 1 = −1,  so </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  row 1, with x<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <rect class="back-box" x="40" y="138" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 3,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  check in the original system</text>
  <rect class="back-box" x="40" y="194" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="209">1+1+1 = 3,  1−1+2 = 2,  1+1 = 2</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 380" role="img" aria-label="Two columns of step panels, one for each system; the first two equations are x1 plus x2 plus x3 equals 3 and x1 minus x2 plus 2 x3 equals 2. Left, third equation 2 x1 plus 3 x3 equals 1; right, equal to 5. Start: rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 2 0 3 bar 1 or 5. Step 1, R2 minus R1: row 2 becomes 0 minus 2 1 bar minus 1 in both. Step 2, R3 minus 2 R1: row 3 becomes 0 minus 2 1 bar minus 5 on the left and bar minus 1 on the right. Step 3, R3 minus R2: row 3 becomes 0 0 0 bar minus 4 on the left, 0 0 0 bar 0 on the right. Left: ranks 2 and 3, no solution. Right: ranks 2 and 2, infinitely many.">
  <style>.cases-box { fill: var(--surface); stroke: var(--accent); } .cases-diff { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="66" y="16" text-anchor="middle">= 1</text>
  <text class="fig-text" x="212" y="16" text-anchor="middle">= 5</text>
  <text class="fig-note" x="8" y="38">start</text>
  <ellipse class="cases-diff" cx="104" cy="89" rx="13" ry="9"/>
  <path class="fig-line" d="M22 46 H18 V98 H22 M112 46 H116 V98 H112"/>
  <path class="fig-line" d="M91 48 V96"/>
  <text class="fig-text" x="30" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="78" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="61" text-anchor="middle">3</text>
  <text class="fig-text" x="30" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="77" text-anchor="middle">−1</text>
  <text class="fig-text" x="78" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="30" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="54" y="93" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="104" y="93" text-anchor="middle">1</text>
  <ellipse class="cases-diff" cx="250" cy="89" rx="13" ry="9"/>
  <path class="fig-line" d="M168 46 H164 V98 H168 M258 46 H262 V98 H258"/>
  <path class="fig-line" d="M237 48 V96"/>
  <text class="fig-text" x="176" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="200" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="224" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="61" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="200" y="77" text-anchor="middle">−1</text>
  <text class="fig-text" x="224" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="250" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="176" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="200" y="93" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="250" y="93" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="120">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="cases-box" x="14" y="147" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="171" rx="13" ry="9"/>
  <path class="fig-line" d="M22 128 H18 V180 H22 M112 128 H116 V180 H112"/>
  <path class="fig-line" d="M91 130 V178"/>
  <text class="fig-note" x="30" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="143" text-anchor="middle">3</text>
  <text class="fig-text" x="30" y="159" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="159" text-anchor="middle">−2</text>
  <text class="fig-text" x="78" y="159" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="159" text-anchor="middle">−1</text>
  <text class="fig-note" x="30" y="175" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="78" y="175" text-anchor="middle">3</text>
  <text class="fig-note" x="104" y="175" text-anchor="middle">1</text>
  <rect class="cases-box" x="160" y="147" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="171" rx="13" ry="9"/>
  <path class="fig-line" d="M168 128 H164 V180 H168 M258 128 H262 V180 H258"/>
  <path class="fig-line" d="M237 130 V178"/>
  <text class="fig-note" x="176" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="143" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="159" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="159" text-anchor="middle">−2</text>
  <text class="fig-text" x="224" y="159" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="159" text-anchor="middle">−1</text>
  <text class="fig-note" x="176" y="175" text-anchor="middle">2</text>
  <text class="fig-note" x="200" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="175" text-anchor="middle">3</text>
  <text class="fig-note" x="250" y="175" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 186 H292"/>
  <text class="fig-note" x="8" y="202">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="cases-box" x="14" y="245" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="253" rx="13" ry="9"/>
  <path class="fig-line" d="M22 210 H18 V262 H22 M112 210 H116 V262 H112"/>
  <path class="fig-line" d="M91 212 V260"/>
  <text class="fig-note" x="30" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="225" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="241" text-anchor="middle">−2</text>
  <text class="fig-note" x="78" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="241" text-anchor="middle">−1</text>
  <text class="fig-text" x="30" y="257" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="257" text-anchor="middle">−2</text>
  <text class="fig-text" x="78" y="257" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="257" text-anchor="middle">−5</text>
  <rect class="cases-box" x="160" y="245" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="253" rx="13" ry="9"/>
  <path class="fig-line" d="M168 210 H164 V262 H168 M258 210 H262 V262 H258"/>
  <path class="fig-line" d="M237 212 V260"/>
  <text class="fig-note" x="176" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="225" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="241" text-anchor="middle">−2</text>
  <text class="fig-note" x="224" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="241" text-anchor="middle">−1</text>
  <text class="fig-text" x="176" y="257" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="257" text-anchor="middle">−2</text>
  <text class="fig-text" x="224" y="257" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="257" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 268 H292"/>
  <text class="fig-note" x="8" y="284">3  new R<tspan dy="3">3</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="cases-box" x="14" y="327" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="335" rx="13" ry="9"/>
  <path class="fig-line" d="M22 292 H18 V344 H22 M112 292 H116 V344 H112"/>
  <path class="fig-line" d="M91 294 V342"/>
  <text class="fig-note" x="30" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="307" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="323" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="323" text-anchor="middle">−2</text>
  <text class="fig-note" x="78" y="323" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="323" text-anchor="middle">−1</text>
  <text class="fig-text" x="30" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="339" text-anchor="middle">−4</text>
  <rect class="cases-box" x="160" y="327" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="335" rx="13" ry="9"/>
  <path class="fig-line" d="M168 292 H164 V344 H168 M258 292 H262 V344 H258"/>
  <path class="fig-line" d="M237 294 V342"/>
  <text class="fig-note" x="176" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="307" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="323" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="323" text-anchor="middle">−2</text>
  <text class="fig-note" x="224" y="323" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="323" text-anchor="middle">−1</text>
  <text class="fig-text" x="176" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="356" text-anchor="middle">ranks 2 and 3</text>
  <text class="fig-note" x="66" y="372" text-anchor="middle">no solution</text>
  <text class="fig-text" x="212" y="356" text-anchor="middle">ranks 2 and 2</text>
  <text class="fig-note" x="212" y="372" text-anchor="middle">infinitely many</text>
</svg>
```
