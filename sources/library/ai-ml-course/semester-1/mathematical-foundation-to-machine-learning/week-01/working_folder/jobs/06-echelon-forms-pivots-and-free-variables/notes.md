# Facts for "Echelon form, reduced echelon form, pivots and free variables"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- systems of equations, none / one / infinitely many, the pair $x + 2y = 4$, $2x + 4y = 8$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- augmented matrix, three row operations, key element, Gaussian elimination, elimination code with a cut-off for tiny decimals: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- rank = number of pivots, counting solutions: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- writing the whole set of solutions with the free variables: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/
- identity matrix, used to find an inverse: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- closed form solution of linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- elimination on a matrix clears entries below each key element, column by column (link: row operations). needed: a clear stopping point, and how to read the answer there
- stopping point: a staircase shape, echelon form
- two things read from it: pivots, whose count is the rank, which helps tell how many solutions (link: rank); free variables, unknowns that can take any value when there are infinitely many solutions
- machine learning: redundant feature = one that can be worked out from the others (link: redundant feature). data set as a matrix, column = feature. a column that is a sum of multiples of the columns before it gets no pivot. then the closed form of linear regression has no single answer (link: closed form)

## Where elimination stops. Figure `deck`
- system, own block:

$$
\begin{alignedat}{4}
x_1 &{}-{}& 2x_2 &{}+{}& x_3 &{}={}& 0 \\
& & 2x_2 &{}-{}& 8x_3 &{}={}& 8 \\
5x_1 & & &{}-{}& 5x_3 &{}={}& 10
\end{alignedat}
$$

- reader's own try first, before the figure: which entry of row 3 to clear first, with what multiple of row 1
- augmented rows: $1 \;\; {-2} \;\; 1 \mid 0$; $0 \;\; 2 \;\; {-8} \mid 8$; $5 \;\; 0 \;\; {-5} \mid 10$
- row 2 already starts with 0, so only the 5 in row 3 to clear in column 1
- step 1, $R_3 \to R_3 - 5R_1$: row 3 becomes $0 \;\; 10 \;\; {-10} \mid 10$, equation $10x_2 - 10x_3 = 10$. multiple 5 because $5 - 5 \cdot 1 = 0$
- step 2, $R_3 \to R_3 - 5R_2$: row 3 becomes $0 \;\; 0 \;\; 30 \mid {-30}$, equation $30x_3 = -30$. multiple 5 because $10 - 5 \cdot 2 = 0$
- `deck`: the system, then each step, as matrix and as equation; only row 3 changes. in the last matrix 1, 2, 30 boxed, staircase line under them. bottom: solving upward. keep the multiples and the entry to clear out of the caption (answers the try)
- last matrix = an echelon form of the system's matrix. the one before is not: rows 2 and 3 both start in column 2
- each row starts further right than the row above; every entry under the staircase 0
- back substitution: solve the last row, put each value found into the row above, work upward. last row: one equation, one unknown. own block:

$$
\begin{aligned}
30x_3 = -30 &\;\Rightarrow\; x_3 = -1 \\
2x_2 = 8 + 8x_3 = 0 &\;\Rightarrow\; x_2 = 0 \\
x_1 = 2x_2 - x_3 &= 1
\end{aligned}
$$

- solution $(x_1, x_2, x_3) = (1, 0, -1)$. check in the third original equation: $5 \cdot 1 - 5 \cdot (-1) = 10$

## The staircase, for any matrix. Figure `stairs`
- square matrix: target was zeros below the diagonal. enough only when every step falls on the diagonal. staircase = the general rule, any matrix
- more unknowns than equations: wide coefficient matrix. more equations than unknowns: tall one. both reduce to a staircase
- a step can be more than one column wide: when a column has only zeros from the current row down, it gets no leading entry; move to the next column, same row
- `stairs`: 4 rows, 6 columns. filled square = leading entry, never 0; in columns 1, 2, 4. outlined square = any number, 0 allowed. zeros under the staircase. column 3 has no leading entry, so that step is two columns wide. zero row last

## Row echelon form. Figure `rules`
- leading entry of a row: first non-zero entry from the left. zeros before it do not count. zero row (all entries 0) has none
- row echelon form, short REF, said "R E F": all three properties hold. numbers of the properties used in the figures, so keep them:
  1. every zero row is below every row with a non-zero entry
  2. each leading entry is in a column to the right of the leading entry of the row above
  3. every entry in a column below a leading entry is 0
- "echelon" = arrangement in steps
- not required: leading entries equal to 1; staircase starting in column 1
- `rules`: three $3 \times 3$ matrices. left, echelon: rows $2, 1, 0$; $0, 0, 3$; $0, 0, 0$. leading entries 2 (column 1) and 3 (column 3). middle: zero row moved to the middle, breaks property 1. right: rows $2, 1, 0$; $0, 0, 3$; $0, 1, 0$, last row leads in column 2, left of the 3 above, breaks property 2
- property 3 has no example of its own: 1 and 2 already force it. each lower row starts further right, so its entry under a leading entry is one of the zeros before its own leading entry, or it is a zero row. listed because quick to check: look straight down from each leading entry

## A matrix that fails. Figure `fail`
- own block:

$$
\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 0 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

- reader's own try before the figure: leading entry of each row, which property fails
- leading entries: row 1 column 1; row 2 column 4; row 3 column 3; row 4 none
- row 3 leads to the left of row 2: property 2 fails. $-1$ straight under the leading 4: property 3 fails too. zero row in last place: fine
- repair: $R_2 \leftrightarrow R_3$. leading entries then in columns 1, 3, 4: echelon form
- a swap only changes the order of the equations, so same solutions
- `fail`: top, the matrix with leading entries boxed and offending entries shaded; bottom, after the swap. keep the answer out of the caption

## Reduced row echelon form. Figure `rref`
- echelon form is enough for back substitution, but a row can still mix several unknowns. two more properties: each unknown that owns a leading entry can be read off its own row
- reduced row echelon form, short RREF, said "R R E F": echelon form, and also:
  4. leading entry of every non-zero row is 1
  5. each leading 1 is the only non-zero entry in its column
- how to get 4: divide the row by its leading entry (not zero, so allowed)
- how to get 5: subtract multiples of the row from the rows above. entries below are 0 already
- worked example: first three rows of the swapped matrix (zero row left out, adds nothing). reader's own try before the figure: which entries must change
  - start $1, 2, 3, 4$; $0, 0, 1, -1$; $0, 0, 0, 4$
  - step 1, $R_3 \to \tfrac14 R_3$: row 3 $0, 0, 0, 1$. makes the last leading entry 1
  - step 2, $R_2 \to R_2 + R_3$: row 2 $0, 0, 1, 0$. clears the $-1$
  - step 3, $R_1 \to R_1 - 4R_3$: row 1 $1, 2, 3, 0$. clears the 4
  - step 4, $R_1 \to R_1 - 3R_2$: row 1 $1, 2, 0, 0$. clears the 3
- `rref`: start and the four steps, changed row outlined. keep "which entries change" out of the caption
- result, own block:

$$
\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 4
\end{bmatrix}
\sim
\begin{bmatrix}
1 & 2 & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{bmatrix}
$$

- $\sim$, said "is row equivalent to": row operations turn one matrix into the other
- row equivalent augmented matrices: systems with the same solutions
- the 2 in row 1 stays: property 5 is only about columns that hold a leading 1. column 2 holds none, so its entries can be any numbers the echelon shape allows
- column with a leading 1: one 1, zeros above and below, like a column of the identity matrix, square, 1 from top left to bottom right, 0 elsewhere (link: inverse)
- question for the reader: step 2 adds all of $R_3$ to $R_2$. why does the 1 in column 3 of $R_2$ not change? answer, closed aside labelled Answers.: $R_3$ is $0, 0, 0, 1$, zero in the first three columns, so only the last entry of $R_2$ changes. reason for working from the bottom leading entry upward: each row used has zeros in every column before its leading 1

## Many echelon forms, one reduced form
- one matrix, many echelon forms: different choices of row operations give different numbers on the same staircase. small example: multiply a non-zero row of an echelon form by 2, still an echelon form
- only one reduced echelon form for each matrix, whatever the order of the operations (stated here, not proved)
- for one matrix: leading entries of all its echelon forms, the reduced one included, in the same columns

## Practice. Figure `judge`
- reader's task: for each of the six, echelon or not; if echelon, reduced or not; if it fails, which property. check echelon first: not echelon means not reduced
- `judge`: the six matrices, no answers shown
  - (a) $1, 3, 0, 2$; $0, 1, 4, 1$; $0, 2, 0, 5$
  - (b) $2, 4, 1, 0$; $0, 0, 3, 6$; $0, 0, 0, 0$
  - (c) $1, 0, 0, 4$; $0, 1, 0, -2$; $0, 0, 1, 3$
  - (d) $1, 5, 0, 2$; $0, 0, 1, -1$; $0, 0, 0, 0$
  - (e) $0, 0, 0, 0$; $1, 2, 0, 3$; $0, 0, 1, 4$
  - (f) $0, 1, 2, 4$; $0, 0, 1, 3$; $0, 0, 0, 0$
- answers, closed aside labelled Answers., after the figure:
  - (a) not echelon. rows 2 and 3 both lead in column 2, with a 2 straight under the 1: properties 2 and 3 fail
  - (b) echelon, not reduced. leading entries 2 and 3 are not 1 (property 4); the 1 above the leading 3 is not 0 (property 5)
  - (c) reduced. each leading entry 1, alone in its column. as an augmented matrix: $x_1 = 4$, $x_2 = -2$, $x_3 = 3$
  - (d) reduced. the 5 in column 2 and the numbers in column 4 allowed, neither column holds a leading 1. zero row last
  - (e) not echelon. zero row on top (property 1)
  - (f) echelon, not reduced. starting in column 2 is allowed, both leading entries 1, but the 2 above the leading 1 of row 2 breaks property 5

## Pivots and pivot columns. Figure `pivots`
- pivot: a leading entry of a matrix in echelon form. pivot column: a column that holds a pivot
- key elements of elimination stand in the pivot positions (link: row operations). the last pivot may have nothing below it to clear, like the 30 in the first example
- own block:

$$
\begin{bmatrix}
3 & 1 & 4 & 2 & 0 & 5 \\
0 & 2 & 6 & 1 & 3 & 1 \\
0 & 0 & 0 & 5 & 2 & 4 \\
0 & 0 & 0 & 0 & 1 & 2
\end{bmatrix}
$$

- reader's own try before the figure: find the pivots; is column 3 a pivot column?
- pivots: 3 (column 1), 2 (column 2), 5 (column 4), 1 (column 5). pivot columns 1, 2, 4, 5. not: 3 and 6
- column 3 holds 4 and 6, neither the first non-zero entry of its row: not a pivot column
- `pivots`: pivots boxed, pivot columns shaded, yes or no under each column. keep the column 3 answer out of the caption
- read pivots only once the matrix is in echelon form: row operations change which entry comes first in a row
- number of pivots = rank of the matrix (link: rank)

## The checks as code
- matrix = array of rows. a loop over the rows. in full:

```js
// The leading entry of a row is its first non-zero entry.
// A zero row has none: findIndex then gives -1.
function leadingColumn(row) {
  return row.findIndex(v => v !== 0);
}

// Echelon form: zero rows last (property 1), and each leading
// entry to the right of the one above (property 2).
// Property 3 follows from these two.
function isEchelon(m) {
  let above = -1, zeroRowSeen = false;
  for (const row of m) {
    const c = leadingColumn(row);
    if (c === -1) { zeroRowSeen = true; continue; }
    if (zeroRowSeen) return false;   // breaks 1
    if (c <= above) return false;    // breaks 2
    above = c;
  }
  return true;
}

// Reduced: also every leading entry is 1 (property 4) and is
// the only non-zero entry in its column (property 5).
function isReduced(m) {
  return isEchelon(m) && m.every((row, i) => {
    const c = leadingColumn(row);
    if (c === -1) return true;
    return row[c] === 1 && m.every((r, k) => k === i || r[c] === 0);
  });
}

// The pivot columns, counted from 1, of a matrix in echelon form.
function pivotColumns(m) {
  return m.map(leadingColumn).filter(c => c !== -1).map(c => c + 1);
}

isEchelon([[1, 2, 3, 4], [0, 0, 0, 4], [0, 0, 1, -1], [0, 0, 0, 0]]); // false
isReduced([[1, 2, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]);               // true
pivotColumns([[3, 1, 4, 2, 0, 5], [0, 2, 6, 1, 3, 1],
              [0, 0, 0, 5, 2, 4], [0, 0, 0, 0, 1, 2]]);              // [1, 2, 4, 5]
```

- compares with exactly 0 and 1: right for whole numbers. after decimal arithmetic, first treat tiny leftovers as 0 (link: row operations, where the code does this)

## Free variables. Figure `free`
- each column of the coefficient matrix belongs to one unknown: column 1 to $x_1$, column 2 to $x_2$. the $b$ column belongs to none, so left out when naming basic and free
- basic variable: its column holds a pivot. free variable: its column holds none
- when the system has a solution: free variables can take any real numbers, and the equations then fix the basic ones
- `free`: reduced augmented matrix, five unknowns, rows $1, 3, 0, 0, 2 \mid 4$; $0, 0, 1, 0, -1 \mid 1$; $0, 0, 0, 1, 3 \mid 2$. pivot columns 1, 3, 4 shaded: $x_1$, $x_3$, $x_4$ basic. $x_2$, $x_5$ free. below: each row solved for its basic variable
- row 1 as an equation: $x_1 + 3x_2 + 2x_5 = 4$. free terms moved to the right. own block:

$$
\begin{aligned}
x_1 &= 4 - 3x_2 - 2x_5 \\
x_3 &= 1 + x_5 \\
x_4 &= 2 - 3x_5
\end{aligned}
$$

- each choice of the free values gives one solution, in the order $(x_1, x_2, x_3, x_4, x_5)$. own block:

$$
\begin{aligned}
x_2 = 0,\ x_5 = 0 &: (4, 0, 1, 2, 0) \\
x_2 = 1,\ x_5 = 1 &: (-1, 1, 2, -1, 1)
\end{aligned}
$$

- check of the second in row 1: $-1 + 3 \cdot 1 + 2 \cdot 1 = 4$
- only the free variables can be anything, the basic ones follow. same reason the infinitely many solutions of $x + 2y = 4$, $2x + 4y = 8$ were the points of one line, not the whole plane (link: systems)
- at least one free variable, and the system has a solution: infinitely many solutions
- condition matters: a row $0 \;\; \dots \;\; 0 \mid c$ with $c$ not zero reads $0 = c$, no solution, whatever free variables there are
- telling the cases apart by counting pivots: link rank. writing out all solutions with the free variables as parameters: link general solutions

## Symbols
Two columns: symbol, then how to say it and what it means. In a table a `|` breaks the row: `\mid` is fine.
| symbol | how to say it, and what it means |
| --- | --- |
| REF | "R E F": row echelon form |
| RREF | "R R E F": reduced row echelon form |
| $\sim$ | "is row equivalent to": row operations turn one matrix into the other |
| $R_3 \to R_3 - 5R_1$ | "R three becomes R three minus five R one": a row operation |
| $R_2 \leftrightarrow R_3$ | "swap R two and R three": the rows change places |
| $0 \;\; \dots \;\; 0 \mid c$ | "zeros, bar, c": row that reads $0 = c$ |

## To remember
- elimination stops at a staircase, row echelon form. any matrix, square or not
- leading entry = first non-zero entry of a row. echelon: zero rows last; each leading entry right of the one above; zeros below each leading entry
- reduced adds: every leading entry 1, and alone in its column. columns without a leading 1 can hold other numbers
- one matrix: many echelon forms, one reduced form, leading entries always in the same columns
- pivots = leading entries of an echelon form; their columns = pivot columns. read only after reducing to echelon form
- pivot column: basic variable. no pivot: free variable. has a solution and at least one free variable: infinitely many solutions

## Test yourself
1. each matrix by its rows: echelon, reduced echelon or neither, and why? (a) $1, 0, 2$; $0, 1, 3$. (b) $0, 3, 1$; $0, 0, 0$; $0, 0, 2$. (c) $1, 4, 0$; $0, 0, 2$ -> (a) reduced: leading 1s in columns 1 and 2, each alone in its column; column 3 has no leading entry, so 2 and 3 allowed. (b) neither: zero row above a non-zero row, property 1. (c) echelon, not reduced: leading entry of row 2 is 2, not 1, property 4
2. reduce the matrix with rows $2, 4, -2, 6$ and $0, 0, 3, 9$ to reduced echelon form, name each row operation -> $R_1 \to \tfrac12 R_1$: $1, 2, -1, 3$. $R_2 \to \tfrac13 R_2$: $0, 0, 1, 3$. $R_1 \to R_1 + R_2$: $1, 2, 0, 6$. result: rows $1, 2, 0, 6$ and $0, 0, 1, 3$
3. find the error: "In the matrix with rows $1, 2, 1$ and $2, 4, 5$ both rows lead in column 1, so column 1 is the only pivot column." -> not in echelon form yet, so pivots cannot be read. $R_2 \to R_2 - 2R_1$ gives $0, 0, 3$. pivot columns 1 and 3
4. augmented matrix in reduced form, unknowns $x_1$ to $x_4$, rows $1, 0, 2, 0 \mid 5$; $0, 1, -1, 0 \mid 2$; $0, 0, 0, 1 \mid 3$. which basic, which free? two solutions -> basic $x_1$, $x_2$, $x_4$. free $x_3$. $x_1 = 5 - 2x_3$, $x_2 = 2 + x_3$, $x_4 = 3$. $x_3 = 0$: $(5, 2, 0, 3)$. $x_3 = 1$: $(3, 3, 1, 3)$
5. sketch the shape of a $3 \times 4$ matrix in reduced echelon form with exactly two pivots, the second in column 3, then fill it with numbers -> row 1: leading 1 in column 1 or 2. row 2: leading 1 in column 3. row 3: zeros. column 3 is 0 above its leading 1. example: $1, 7, 0, 2$; $0, 0, 1, 5$; $0, 0, 0, 0$. the 7, 2 and 5 can be any numbers
6. augmented matrix of $x + 2y = 4$, $2x + 4y = 8$: reduce it, which unknown is free, what are the solutions? (link: systems) -> rows $1, 2 \mid 4$ and $2, 4 \mid 8$. $R_2 \to R_2 - 2R_1$: rows $1, 2 \mid 4$ and $0, 0 \mid 0$, already reduced. $x$ basic, $y$ free. $x = 4 - 2y$, the points of the line $x + 2y = 4$. zero row = the $0 = 0$ found there by hand. there $x$ was chosen and $y$ followed: same points, the other unknown used as the free one
