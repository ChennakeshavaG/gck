# Facts for "Rank, and telling how many solutions a system has"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- systems of equations: none / one / infinitely many, the three pairs of lines, the three systems of planes used here, fifty unknowns: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- coefficient matrix, augmented matrix, column of unknowns, three row operations, no scaling by zero, transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- echelon form, zero row, leading entry, pivot, pivot column, basic and free variables, back substitution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- $\mathbb{R}^3$, $\mathbb{R}^n$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- infinitely many solutions written as one point plus multiples of a direction: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/
- $\mathbb{R}^n$ studied as a vector space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- closed form of linear regression, no inverse when a feature repeats others: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- question: does a system of linear equations have one solution, none or infinitely many? pictures answer it for two or three unknowns only (link: systems)
- rank = one number read from a matrix after elimination. two ranks compared with the number of unknowns give the case. works for fifty unknowns, no picture
- machine learning: rank also tells whether some columns of a data set repeat others. closed form of linear regression needs $X^T X$ to have an inverse ($X$ here = the data matrix, not the unknowns). no inverse when one feature column is a sum of multiples of the others (link: closed form)

## The example system. Figure `sys`
- own block:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
x_1 &{}-{}& x_2 &{}+{}& 2x_3 &{}={}& 2 \\
 & & x_2 &{}+{}& x_3 &{}={}& 2
\end{alignedat}
$$

- same system solved by hand in the systems post, drawn there as three planes meeting at one corner: one solution. do not give the solution yet, the reader finds it later. here: a fixed procedure on the matrix, no choices, no picture
- each equation = one row, each unknown = one column. augmented rows: $1, 1, 1 \mid 3$; $1, -1, 2 \mid 2$; $0, 1, 1 \mid 2$. third equation has no $x_1$: 0 in that place
- before the bar: coefficient matrix $A$. whole: augmented matrix $[A \mid b]$, $b$ = column of right-hand sides (link: matrices)
- `sys`: the equations beside the augmented matrix, columns named, the 0 in row 3 outlined

## Reducing the coefficient matrix. Figure `reduce`
- target: echelon form. staircase of leading entries, each to the right of the one above, zeros below each, zero rows last (link: echelon)
- $A$ alone first. reader's own try before the figure: which entries must become 0?
- step 1, $R_2 \to R_2 - R_1$: row 2 becomes $0, -2, 1$ ($1-1$, $-1-1$, $2-1$). clears column 1. row 3 already starts with 0, so one operation is enough there
- step 2, $R_3 \to 2R_3 + R_2$: row 3 becomes $0, 0, 3$ ($0+0$, $2-2$, $2+1$). clears column 2. multiple 2 because column 2 holds $-2$ in row 2 and 1 in row 3: $2 \cdot 1 + (-2) = 0$. no fractions
- result: rows $1, 1, 1$; $0, -2, 1$; $0, 0, 3$. leading entries 1, $-2$, 3
- `reduce`: start and the two steps, changed row boxed, others copied
- question for the reader: the operation that adds a multiple of one row to another leaves the changed row unscaled. so why is $R_3 \to 2R_3 + R_2$ allowed? answer, closed aside labelled Answers.: two allowed operations in a row. scale $R_3$ by 2 (2 is not 0), then add $R_2$. each can be undone (subtract $R_2$, then halve), so same solutions. scaling by 0 not allowed: wipes out the equation

## Rank. Figure `rank`
- question behind it: how many of the equations say something new? an equation made from the others adds no condition. elimination turns such a row into zeros. so count after reducing
- rank of a matrix: number of non-zero rows in an echelon form of it
- zero row: every entry 0. non-zero row: at least one entry not 0. row $0, 0, 3$ is non-zero
- same number = number of pivot columns. reason: each non-zero row of an echelon form has one leading entry (pivot), each pivot stands in its own column
- written $\rho(A)$, said "rho of A", $\rho$ = Greek letter rho; or $\operatorname{rk}(A)$, said "rank of A". this post uses $\rho$
- example: $\rho(A) = 3$. three non-zero rows, pivots in all three columns
- `rank`: left, echelon form of the example, 3 non-zero rows, 3 pivots, rank 3. right, rows $1, 1, 1$; $0, -2, 1$; $0, 0, 0$: last row all zeros, 2 non-zero rows, 2 pivots, rank 2
- one matrix can reach different echelon forms, but all have the same number of non-zero rows: rank belongs to the matrix (stated, not proved)
- rank never larger than the number of rows, never larger than the number of columns: each pivot takes its own row and its own column
- counting before reducing can give too large a number. the right-hand matrix before reducing: rows $1, 1, 1$; $1, -1, 2$; $2, 0, 3$. no zero row, yet rank 2. it is the coefficient matrix of the last two systems of this post

## The working procedure. Figure `proc`
- for $AX = b$, $X$ = column of unknowns, $n$ = number of unknowns = number of columns of $A$ (not of $[A \mid b]$)
  1. form $[A \mid b]$
  2. reduce it to echelon form with row operations
  3. find $\rho(A)$ and $\rho(A \mid b)$: non-zero rows of the part before the bar, non-zero rows of the whole
- then compare:
  - $\rho(A) \neq \rho(A \mid b)$: no solution
  - $\rho(A) = \rho(A \mid b) = n$: exactly one solution
  - $\rho(A) = \rho(A \mid b) < n$: infinitely many solutions
- consistent: at least one solution (one or infinitely many). inconsistent: none
- equal ranks = consistent. different ranks = inconsistent
- `proc`: decision diagram. first question: the two ranks equal? second: equal to $n$? each outcome with a sketch of two lines: parallel, crossing, one on top of the other
- one reduction gives both ranks: row operations act on whole rows, so the part before the bar is reduced as it would be alone. echelon form of $[A \mid b]$ contains an echelon form of $A$
- why the third case can say $< n$: rank of $A$ never above $n$, its number of columns. not equal means smaller

## Why it works. Figure `why2d`
- ranks differ exactly when an echelon form of $[A \mid b]$ has a row that is zero before the bar and not after it. with three unknowns, own block:

$$
0x_1 + 0x_2 + 0x_3 = c, \quad c \neq 0
$$

- reads $0 = c$: false for all values of the unknowns, so no solution
- row zero on both sides: $0 = 0$, always true, adds no condition, can be dropped
- ranks equal: every remaining row has a pivot before the bar. each row fixes its pivot unknown once the unknowns to its right are known
- unknown whose column has no pivot = free, any value (link: echelon). number of free unknowns = $n - \rho(A)$, when the system is consistent
- none free: every unknown fixed, exactly one solution. one or more free: each choice of the free ones gives a different solution, so infinitely many
- same three cases on the pairs of lines from the systems post, two unknowns, $n = 2$. one row operation each:
  - crossing: $x - 2y = 4$, $x + 2y = 2$. $R_2 \to R_2 - R_1$: row 2 is $0, 4 \mid -2$. ranks 2 and 2 = $n$. one point, $(3, -\tfrac12)$
  - parallel: $x + 2y = 4$, $x + 2y = 6$. $R_2 \to R_2 - R_1$: row 2 is $0, 0 \mid 2$. ranks 1 and 2. $0 = 2$: $x + 2y$ would have to be 4 and 6 at once. same left side, different right sides
  - one line twice: $x + 2y = 4$, $2x + 4y = 8$. $R_2 \to R_2 - 2R_1$: row 2 is $0, 0 \mid 0$. ranks 1 and 1, one less than 2, so one free unknown. choose $y$, then $x = 4 - 2y$
- why parallel lines mean no solution: a solution is a point on both lines, parallel separate lines share no point
- `why2d`: the three pairs drawn, the reduced augmented matrix and both ranks under each
- fifty unknowns: same procedure. reduce, count two ranks, compare with 50

## The procedure on the example. Figures `aug` and `back`
- same two operations, now on whole rows of $[A \mid b]$, so $b$ changes too
- step 1, $R_2 \to R_2 - R_1$: right side $2 - 3 = -1$. row 2: $0, -2, 1 \mid -1$
- step 2, $R_3 \to 2R_3 + R_2$: right side $2 \cdot 2 + (-1) = 3$. row 3: $0, 0, 3 \mid 3$
- `aug`: start and both steps, right-hand entry worked out beside each
- counts: three non-zero rows before the bar, three in the whole. three unknowns. own block:

$$
\rho(A) = \rho(A \mid b) = 3 = n
$$

- so consistent, exactly one solution
- finding it: back substitution, from the bottom row up, each row gives one new unknown from those found already (link: echelon). the reduced system as equations, own block:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
 & & -2x_2 &{}+{}& x_3 &{}={}& -1 \\
 & & & & 3x_3 &{}={}& 3
\end{alignedat}
$$

- reader's own try before the figure: $x_3$ from the last row
- $3x_3 = 3$, so $x_3 = 1$. $-2x_2 + 1 = -1$, so $x_2 = 1$. $x_1 + 1 + 1 = 3$, so $x_1 = 1$
- check in the original equations: $1 + 1 + 1 = 3$; $1 - 1 + 2 = 2$; $1 + 1 = 2$
- `back`: the four steps, the check last. keep the values out of the text and caption before the figure
- a slip to watch for: last right-hand entry written 0 in place of 3. back substitution then gives $(\tfrac52, \tfrac12, 0)$. fails the third equation: $x_2 + x_3 = \tfrac12$, not 2. ranks unchanged by the slip, 3 and 3, so only a check in the original equations catches it. the point does solve the first two equations, and comes back in the last system of this post

## Writing the solution set
- answer written as a set: the collection of all vectors that solve the system. $\bar{x}$, said "x-bar" = the column of unknowns, the same as $X$. own block:

$$
\left\{\, \bar{x} \in \mathbb{R}^3 \;\middle|\; \bar{x} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \right\}
$$

- said: "the set of all x-bar in R three such that x-bar is the column 1, 1, 1"
- braces hold the members. $\in$: is a member of. the bar $\mid$: such that, here not the bar of an augmented matrix. after it, the condition a member must meet
- $\mathbb{R}^3$: all columns of three real numbers (link: $\mathbb{R}^3$). three because $\bar{x}$ has three entries. $n$ unknowns: $\mathbb{R}^n$ (link: vector space)
- in a line of text: $(1, 1, 1)^T$. $T$ = transpose, turns the row into a column (link: matrices)
- this set has one member. infinitely many solutions: the condition describes all of them. no solution: the set is empty

## The other two cases. Figure `cases`
- first two equations kept, only the third changed. own blocks for the two third equations: $2x_1 + 3x_3 = 1$ in one system, $2x_1 + 3x_3 = 5$ in the other. the two systems differ in one number
- pictures in the systems post: the first = three planes meeting in pairs along three parallel lines, no solution; the second = three planes through one line, a whole line of solutions (link: systems)
- reader's own try before the figure: at which step does the difference start to matter?
- start rows: $1, 1, 1 \mid 3$; $1, -1, 2 \mid 2$; $2, 0, 3 \mid 1$ or $5$
- step 1, $R_2 \to R_2 - R_1$: row 2 is $0, -2, 1 \mid -1$ in both
- step 2, $R_3 \to R_3 - 2R_1$: row 3 is $0, -2, 1$ in both; right side $1 - 6 = -5$ or $5 - 6 = -1$. clears the 2 in column 1
- step 3, $R_3 \to R_3 - R_2$: row 3 is $0, 0, 0$ in both; right side $-5 + 1 = -4$ or $-1 + 1 = 0$. clears the $-2$ in column 2
- `cases`: both systems side by side, the same three operations, changed row boxed, the differing right-hand entry ringed. keep the outcome out of the caption
- with 1: last row reads $0 = -4$. $\rho(A) = 2$, $\rho(A \mid b) = 3$. inconsistent, no solution
- with 5: last row reads $0 = 0$. both ranks 2, less than 3 unknowns. consistent, infinitely many. free unknowns: $3 - 2 = 1$. column 3 has no pivot, so $x_3$ free; $x_1$, $x_2$ basic (pivot) unknowns
- answer to the try: the step that clears the left side of row 3. there the left side of the third equation turns out to be made from the first two (their sum), and the number after the bar says whether the right side agrees: first two add up to $2x_1 + 3x_3 = 5$
- reader's own try: finish the second system, $x_3$ left free. row 2: $-2x_2 + x_3 = -1$. row 1: $x_1 + x_2 + x_3 = 3$. write $x_2$, then $x_1$, using $x_3$. answer, closed aside labelled Answers.: $-2x_2 = -1 - x_3$, so $x_2 = \tfrac12 + \tfrac12 x_3$. then $x_1 = 3 - x_2 - x_3$ = $3 - \tfrac12 - \tfrac12 x_3 - x_3$ = $\tfrac52 - \tfrac32 x_3$
- result, own block after the aside:

$$
\begin{aligned}
x_1 &= \tfrac52 - \tfrac32 x_3 \\
x_2 &= \tfrac12 + \tfrac12 x_3
\end{aligned}
$$

- each value of $x_3$ gives one solution, the other two follow. infinitely many does not mean any three numbers. three of them, all with $2x_1 + 3x_3 = 5$, three columns:

| $x_3$ | $x_1$ | $x_2$ |
| --- | --- | --- |
| 0 | 5/2 | 1/2 |
| 1 | 1 | 1 |
| 2 | −1/2 | 3/2 |

- check of the last: $2 \cdot (-\tfrac12) + 3 \cdot 2 = 5$
- first row = the point from the slip, $(\tfrac52, \tfrac12, 0)$: solves the first two equations, so also their sum, which is the third
- second row = $(1, 1, 1)$, the answer of the first example, also a solution here
- all solutions on one line, where the planes of the first two equations meet. next: one point plus any multiple of a direction (link: general solutions)

## The procedure as code
- a loop over the columns to place pivots, then two counts. in full:

```js
// Reduce an augmented matrix to echelon form, then read the case.
// M is an array of rows; the last entry of each row is the right-hand side.
function howManySolutions(M) {
  const rows = M.map(r => r.slice());          // work on a copy
  const width = rows[0].length;                // columns, with the right-hand side
  const n = width - 1;                         // number of unknowns
  let r = 0;                                   // the row that gets the next pivot
  for (let c = 0; c < width && r < rows.length; c++) {
    // find a row at or below r with a non-zero entry in column c
    const p = rows.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-12);
    if (p === -1) continue;                    // no pivot in column c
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

- code subtracts a fraction of the pivot row; by hand, row 3 was scaled by 2 to avoid fractions. both are row operations, different echelon forms, same ranks
- the cut-off $10^{-12}$: decimal arithmetic leaves tiny leftovers where 0 is meant. very small data needs scaling first, or real entries count as 0

## Symbols
Two columns: symbol, then how to say it and what it means. In a table a `|` breaks the row: `\mid` is fine.
| symbol | how to say it, and what it means |
| --- | --- |
| $A$, $b$ | "A", "b": coefficient matrix, column of right-hand sides |
| $[A \mid b]$ | "A augmented with b": $A$ with $b$ as an extra last column |
| $\rho(A)$, $\operatorname{rk}(A)$ | "rho of A", "rank of A": non-zero rows in an echelon form of $A$ |
| $\rho(A \mid b)$ | "rho of A augmented with b": rank of the whole augmented matrix |
| $n$ | "n": number of unknowns, columns of $A$ |
| $\bar{x}$ | "x-bar": column of unknowns, same as $X$ |
| $\in$ | "is in": is a member of |
| $\{\ \mid\ \}$ | "the set of all ... such that": everything that meets the condition after the bar |
| $\mathbb{R}^3$ | "R three": all columns of three real numbers |

## To remember
- rank = non-zero rows in an echelon form = pivot columns. count after reducing, never before
- procedure: form $[A \mid b]$, reduce to echelon form, find $\rho(A)$ and $\rho(A \mid b)$, compare
- different ranks: no solution, some row reads $0 = c$ with $c$ not 0
- equal ranks, equal to $n$: exactly one solution, found by back substitution from the bottom row up
- equal ranks, less than $n$: infinitely many, $n - \rho(A)$ free unknowns
- zero row with 0 after the bar is not "no solution": one equation was made from the others
- check the answer in the original equations: a slip on the right-hand side can leave the ranks alone and still change the answer

## Test yourself
1. three unknowns, echelon form below (own block). which case, what are the two ranks? -> no solution. last row reads $0 = 5$. $\rho(A) = 2$, $\rho(A \mid b) = 3$

$$
\left[\begin{array}{ccc|c}
1 & 2 & -1 & 4 \\
0 & 1 & 3 & 2 \\
0 & 0 & 0 & 5
\end{array}\right]
$$

2. rank of the matrix with rows $1, 2, 3$; $2, 4, 6$; $1, 0, 1$? -> 2. $R_2 \to R_2 - 2R_1$: $0, 0, 0$. $R_3 \to R_3 - R_1$: $0, -2, -2$. swap rows 2 and 3: echelon form, two non-zero rows
3. find the error: "Elimination on my system left a row of zeros, $(0, 0, 0 \mid 0)$, so the system has no solution." -> that row reads $0 = 0$, always true: one equation was made from the others. the case depends on the ranks: equal and less than the number of unknowns, infinitely many. only $(0, 0, 0 \mid c)$ with $c$ not 0 means no solution
4. find the error: "The coefficient matrix of this system has three rows and none of them is zero, so its rank is 3." system: $x_1 + x_2 + x_3 = 3$; $x_1 - x_2 + 2x_3 = 2$; $2x_1 + 3x_3 = 1$ -> count after reducing. $R_2 \to R_2 - R_1$, $R_3 \to R_3 - 2R_1$, $R_3 \to R_3 - R_2$ make row 3 of $A$ zeros: $\rho(A) = 2$. $\rho(A \mid b) = 3$, so no solution
5. write three equations in three unknowns with $\rho(A) = \rho(A \mid b) = 1$. how many free unknowns, what do the solutions form? -> one way: $x_1 + x_2 + x_3 = 1$; $2x_1 + 2x_2 + 2x_3 = 2$; $3x_1 + 3x_2 + 3x_3 = 3$. rows 2 and 3 reduce to zeros on both sides. free: $3 - 1 = 2$. solutions form a plane, $x_1 + x_2 + x_3 = 1$
6. pair $x + y = 3$, $2x + 2y = 6$ (link: systems): augmented matrix, reduce, both ranks, which case? then sketch the decision diagram from memory, with a pair of lines for each outcome -> rows $1, 1 \mid 3$ and $2, 2 \mid 6$. $R_2 \to R_2 - 2R_1$: $0, 0 \mid 0$. both ranks 1, less than 2 unknowns: infinitely many, one line drawn twice. diagram: ranks differ, no solution, parallel lines; ranks equal and equal to $n$, one solution, crossing lines; ranks equal and less than $n$, infinitely many, one line
