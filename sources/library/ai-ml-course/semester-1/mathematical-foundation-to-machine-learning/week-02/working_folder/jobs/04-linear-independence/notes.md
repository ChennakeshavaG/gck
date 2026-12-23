# Facts for "Linear combinations and linear independence"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- weighted sum of features, what a linear model computes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- first sight of a linear combination of data columns, total = online + store: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/
- two lines: crossing once, parallel, one line twice: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- matrix times column, row operations, Gaussian elimination: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- echelon form, pivot, pivot column, free variable, back substitution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- rank: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- homogeneous system, trivial solution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- vector space, its two operations, zero vector: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- null space, all solutions of a homogeneous system: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- span, the next post: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/

## What problem this solves
- linear combination, in short: weighted sum of vectors. same kind of sum a linear model computes from its features, before it adds its bias (link)
- linear independence, in short: can any vector of a set be made as a weighted sum of the others? no -> independent. yes -> dependent
- data set: a column made from other columns = redundant feature (link), adds nothing
- row reduction (link: row operations) finds such columns
- small data set, 2 rows (samples), 3 features. narrow table, short cells:

| | feature 1 | feature 2 | feature 3 |
| --- | --- | --- | --- |
| row 1 | 1 | 2 | 3 |
| row 2 | 2 | 4 | 4 |

- question for the reader, before the answer: which feature can be worked out from the others? -> feature 2 = twice feature 1, in every row. model with feature 1 gains nothing from feature 2
- two rows: seen by eye. 100 features, 1,000,000 rows: not. one feature may mix several others, such as feature 5 = 2 times feature 2 minus feature 7

## Linear combination. Figure `combo`
- $k$ vectors $x_1, \dots, x_k$, all of the same size. $k$ real numbers $\lambda_1, \dots, \lambda_k$. each vector times its number, results added:

$$
\lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k
$$

- name: linear combination of the vectors
- $\lambda$: Greek letter, said "lambda". $\lambda_1$ said "lambda one", the number that multiplies $x_1$
- the numbers: called scalars. any real number, 0 and negatives included
- here each $x_j$ is a whole vector, not one unknown of a system
- scaling and adding: the two operations of a vector space (link). so a combination of vectors of a space is always a vector of the same space
- `combo`: two combinations of $x_1 = (1, 1)$, $x_2 = (2, 1)$, arrows joined tip to tail. $1 \cdot x_1 + 1 \cdot x_2 = (3, 2)$. $2x_1 - 1 \cdot x_2 = (2, 2) - (2, 1) = (0, 1)$. solid arrow: the $x_1$ part, dashed: the $x_2$ part, accent colour: the result
- with these two vectors: every point of the plane reached by some $\lambda_1$, $\lambda_2$. with some other pairs: not

## Independent and dependent: the definition
- what tells the two kinds of pair apart: which combinations give the zero vector $\mathbf{0}$, the vector with every component 0

$$
\lambda_1 x_1 + \dots + \lambda_k x_k = \mathbf{0}
$$

- one choice always works: every $\lambda_i = 0$, since 0 times any vector is $\mathbf{0}$. name: trivial combination
- linearly independent: the trivial combination is the only one that gives $\mathbf{0}$. sum is $\mathbf{0}$ only if $\lambda_1 = \dots = \lambda_k = 0$
- linearly dependent: some other combination also gives $\mathbf{0}$, at least one $\lambda_i$ not 0. the others may be 0
- the word "only" carries the definition: all zeros giving $\mathbf{0}$ is true of every set, says nothing about the vectors
- independence and dependence belong to a set of vectors, not to one vector of it
- link to "made from the others", for two or more vectors: dependent exactly when at least one vector is a combination of the others
  - why: $\lambda_j \neq 0$ in a combination that gives $\mathbf{0}$ -> divide by $\lambda_j$, move the other terms across -> $x_j$ = combination of the rest. dividing needs $\lambda_j \neq 0$
  - other way: $x_j$ = combination of the rest -> move $x_j$ across, its number is $-1$, not 0 -> dependent
  - example: $-2(1, 1) + 1(2, 2) = (0, 0)$ -> $(2, 2) = 2(1, 1)$
- at least one, not every one: in the data set above, feature 2 is made from feature 1, but feature 3 cannot be made from features 1 and 2
- a set that holds $\mathbf{0}$ is always dependent: number 1 on $\mathbf{0}$, 0 on the rest
- a single non-zero vector: independent. $\lambda x = \mathbf{0}$ only for $\lambda = 0$

## Two pairs, same working. Figures `pair`, then `twopairs`
- $x_1 = (1, 1)$ with $x_2 = (2, 1)$. then $x_1 = (1, 1)$ with $x_2 = (2, 2)$. one number differs
- question for the reader, before figure and working: numbers $\lambda_1$, $\lambda_2$, not both 0, with $\lambda_1(1, 1) + \lambda_2(2, 2) = (0, 0)$? same for $(2, 1)$? -> $-2$ and $1$ work for $(2, 2)$. none for $(2, 1)$, shown by the working
- `pair`: left, $(1, 1)$ and $(2, 1)$ point different ways, dots = whole-number combinations, reach every whole-number point of the square from $-3$ to 3. right, $(1, 1)$ and $(2, 2)$ on one line, every combination stays on that line
- each component of the sum must be 0 -> two equations per pair

first pair:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= 0 \\
\lambda_1 + \lambda_2 &= 0
\end{aligned}
$$

second pair:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= 0 \\
\lambda_1 + 2\lambda_2 &= 0
\end{aligned}
$$

- the unknowns are the $\lambda$'s. columns of each coefficient matrix = the two vectors
- reminder (link): echelon form = staircase with zeros below each pivot. pivot = first non-zero entry of a row in echelon form. pivot column = column holding a pivot
- same row operation on both, $R_2 \to R_2 - R_1$, to clear the 1 below the first pivot:

$$
\begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix} \to \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}
$$

$$
\begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix} \to \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}
$$

- first pair: row 2 says $-\lambda_2 = 0$, so $\lambda_2 = 0$. row 1 then gives $\lambda_1 = 0$. only the trivial combination. pivot in each column. $(1, 1)$, $(2, 1)$ independent
- second pair: row 2 says $0 = 0$, no condition. no pivot in column 2, $\lambda_2$ free variable (link), any real number. $\lambda_2 = c$ -> row 1 gives $\lambda_1 = -2c$. every $(-2c, c)$ gives $\mathbf{0}$, such as $(-2, 1)$ with $c = 1$. any $c \neq 0$ is non-trivial. $(1, 1)$, $(2, 2)$ dependent
- `twopairs`: that step on both pairs side by side, then each pair's equations as lines. axes $\lambda_1$ across, $\lambda_2$ up. solid: first equation, dashed: second
- lines through the origin always, right sides are 0. two lines crossing: meet only at $(0, 0)$ -> trivial combination only. one line drawn twice: whole line of solutions, $(-2, 1)$ marked on it
- same cases as two lines in general (link), minus "no solution": all $\lambda = 0$ always solves it

## Demo `arrows`: two arrows and their combinations
- place: after the two pairs
- shows $x_1$ (blue) and $x_2$ (orange) from the origin, tips on whole-number points. dots: $\lambda_1 x_1 + \lambda_2 x_2$ for whole numbers from $-3$ to 3. text below: independent or dependent, and for a dependent pair one non-trivial combination that gives $(0, 0)$
- how: drag the tip of an arrow, or tap where the nearer tip should go. "reset" returns to $(1, 1)$, $(2, 1)$
- to try: a position where all the dots fall onto one line. also one tip on the origin: dependent
- all real numbers in place of whole ones, plane only: two arrows not on one line through the origin -> combinations fill the plane. two on one line, not both $\mathbf{0}$ -> stay on that line. both $\mathbf{0}$ -> one point
- set of all combinations of a set of vectors has a name, the span: next post (link)

## The test with row reduction
- more vectors: equations by hand get long. vectors side by side as columns of a matrix $A$ -> combination = matrix times column (link):

$$
\lambda_1 x_1 + \dots + \lambda_k x_k = A\lambda
$$

- $\lambda$ without a number below: the column holding $\lambda_1$ to $\lambda_k$
- "which combinations give $\mathbf{0}$" = homogeneous system $A\lambda = \mathbf{0}$ (link). trivial combination = its trivial solution
- so: columns independent exactly when the null space of $A$ (link: all solutions) holds only $\mathbf{0}$
- Gaussian elimination (link) solves it. in the echelon form:
  - the pivot columns, taken together, are independent
  - each non-pivot column = combination of the pivot columns to its left. those are enough, no others needed
  - a zero column with no pivot column before it: just $\mathbf{0}$, makes the set dependent on its own (deeper)
- why this carries over to the original matrix: row operations change the numbers in the columns, not the solutions of $A\lambda = \mathbf{0}$. a combination giving $\mathbf{0}$ in the reduced matrix gives $\mathbf{0}$ with the same $\lambda$'s in the original, and the other way round
- the columns to keep: those of the original matrix, at the pivot positions

## Back to the data set. Figure `ex3`
- features as columns $c_1$, $c_2$, $c_3$. one operation, $R_2 \to R_2 - 2R_1$, clears the 2 below the first pivot: $2 - 2 = 0$, $4 - 4 = 0$, $4 - 6 = -2$

$$
\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 4 \end{bmatrix} \to \begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & -2 \end{bmatrix}
$$

- pivots 1 and $-2$, in columns 1 and 3. column 2: no pivot
- column 2 has only column 1 to its left -> multiple of column 1. reduced: $(2, 0) = 2(1, 0)$. original: $(2, 4) = 2(1, 2)$
- as a combination giving $\mathbf{0}$: $2c_1 - c_2 + 0c_3 = \mathbf{0}$
- $c_1$, $c_3$ independent. $c_2$ made from $c_1$. drop feature 2: features 1 and 3 carry everything in this data set
- `ex3`: that step, pivots marked, the relation under both matrices
- question for the reader: relation found in the reduced matrix, used in the original. why does it still hold? -> answer, closed aside labelled Answers.: it says $\lambda = (2, -1, 0)$ solves $A\lambda = \mathbf{0}$. a row operation never changes the solutions of a system

## Three vectors in R^4, two sets. Figure `ex4`
- same test, vectors of any size. two sets, one number differs: third entry of $x_3$

$$
x_1 = \begin{bmatrix} 1 \\ 1 \\ 2 \\ 0 \end{bmatrix}, \quad
x_2 = \begin{bmatrix} 2 \\ 3 \\ 4 \\ 1 \end{bmatrix}
$$

first set, then second set:

$$
x_3 = \begin{bmatrix} 1 \\ 2 \\ 3 \\ 1 \end{bmatrix}
\quad \text{or} \quad
x_3 = \begin{bmatrix} 1 \\ 2 \\ 2 \\ 1 \end{bmatrix}
$$

- each set: $4 \times 3$ matrix, one vector per column. same operations on both
- step 1, clear column 1 below the pivot: $R_2 \to R_2 - R_1$, $R_3 \to R_3 - 2R_1$. row 4 already starts with 0
  - row 2: $(0, 1, 1)$ in both
  - row 3: $(0, 0, 1)$ in the first set, $(0, 0, 0)$ in the second
- step 2, clear column 2 below its pivot: $R_4 \to R_4 - R_2$. row 4 $(0, 1, 1)$ becomes $(0, 0, 0)$ in both
- question for the reader, before the figure: at which step do the two sets first differ? -> answer, closed aside labelled Answers., after the figure: step 1. $R_3 \to R_3 - 2R_1$ leaves $(0, 0, 1)$ in the first set, a zero row in the second
- `ex4`: start, step 1, step 2 for both sets, first set left, second right
- first set: pivots in columns 1, 2, 3. every column a pivot column -> $x_1, x_2, x_3$ independent
- zero fourth row there: does not matter. about the rows (the four rows are dependent), the question is about the columns
- second set: no pivot in column 3 -> $x_3$ is made from $x_1$, $x_2$. reduced column 3 is $(1, 1, 0, 0)$ = $-1 \cdot (1, 0, 0, 0) + 1 \cdot (2, 1, 0, 0)$
- same numbers in the original: $x_3 = -x_1 + x_2$. check: $-(1, 1, 2, 0) + (2, 3, 4, 1) = (1, 2, 2, 1)$
- so all three together dependent. drop $x_3$: $x_1$, $x_2$ left, two pivot columns, independent

## The test in steps, and in code
- to decide whether $x_1, \dots, x_k$ are independent:
  1. $x_1$ as first column of a matrix, $x_2$ as second, up to $x_k$
  2. reduce to echelon form with row operations
  3. mark the pivot columns
  4. every column a pivot column -> independent. any column without a pivot -> dependent
- code does the same, parts named after the steps. returns `true` for the first set above, `false` for the second
- floating-point numbers: for data that is not whole numbers, "is this entry zero" needs a small tolerance, such as `Math.abs(x) > 1e-9` in place of `!== 0`. example: $(0.1, 0.2, 0.3)$ and $(0.3, 0.6, 0.9)$, second is 3 times the first, the code as written says independent, because of rounding
- code in full, copy exactly:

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

## Vectors built from independent vectors. Figure `built`
- general set-up: $p$ new vectors built from $k$ vectors $b_1, \dots, b_k$ known to be independent. each new vector has its own numbers. are the new ones independent?
- here $k = 4$, $p = 4$:

$$
\begin{aligned}
x_1 &= b_1 - 2b_2 + b_3 - b_4 \\
x_2 &= -4b_1 - 2b_2 + 4b_4 \\
x_3 &= 2b_1 + 3b_2 - b_3 - 3b_4 \\
x_4 &= 17b_1 - 10b_2 \\
&\quad + 11b_3 + b_4
\end{aligned}
$$

- the $b$'s never written out. test runs on the numbers in front of them
- each $x_j$ -> one column of $A$: its four numbers in the order $b_1, b_2, b_3, b_4$. missing $b$ -> 0 (no $b_3$ in $x_2$)

$$
A = \begin{bmatrix} 1 & -4 & 2 & 17 \\ -2 & -2 & 3 & -10 \\ 1 & 0 & -1 & 11 \\ -1 & 4 & -3 & 1 \end{bmatrix}
$$

- why leaving out the $b$'s is allowed: a combination of the $x$'s is a combination of the $b$'s. $b$'s independent -> it is $\mathbf{0}$ only when the number in front of each $b$ is 0. those four numbers = the four rows of $A\lambda$. so the $x$'s combine to $\mathbf{0}$ exactly when the columns of $A$ do, same $\lambda$'s. needs the $b$'s independent
- step 1, clear column 1: $R_2 \to R_2 + 2R_1$ gives $(0, -10, 7, 24)$. $R_3 \to R_3 - R_1$ gives $(0, 4, -3, -6)$. $R_4 \to R_4 + R_1$ gives $(0, 0, -1, 18)$
- step 2, clear column 2: $R_3 \to 5R_3 + 2R_2$ gives $(0, 0, -1, 18)$, since $5 \cdot 4 - 2 \cdot 10 = 0$, $-15 + 14 = -1$, $-30 + 48 = 18$. two allowed operations at once: row 3 times 5 (not 0), then add twice row 2. keeps fractions out
- step 3: $R_4 \to R_4 - R_3$ gives a zero row
- `built`: $A$ and those three steps. pivots in columns 1, 2, 3. none in column 4
- so $x_1, \dots, x_4$ dependent
- the numbers: back substitution (link), bottom row up. $\lambda_4$ free, choose 1:

$$
\begin{aligned}
-\lambda_3 + 18 &= 0 \\
-10\lambda_2 + 7 \cdot 18 + 24 &= 0 \\
\lambda_1 - 4 \cdot 15 + 2 \cdot 18 + 17 &= 0
\end{aligned}
$$

- $\lambda_3 = 18$. then $\lambda_2 = 150/10 = 15$. then $\lambda_1 = 60 - 36 - 17 = 7$

$$
7x_1 + 15x_2 + 18x_3 + x_4 = \mathbf{0}
$$

- numbers not all 0 -> confirms dependent. check on row 1 of $A$: $7 - 60 + 36 + 17 = 0$. rows 2 to 4 also give 0

## Rank, and too many vectors. Figure `wide`
- rank of $A$, written $\rho(A)$, said "rho of A" (some books $\operatorname{rk}(A)$): number of pivot columns of its echelon form (link). each pivot in its own row -> also the number of non-zero rows of the echelon form. of the echelon form, not of the original: original rows may all be non-zero
- the $4 \times 4$ matrix $A$ just above: four non-zero rows, rank 3
- each pivot needs a row and a column of its own. any $m \times n$ matrix, $m$ rows, $n$ columns:

$$
\rho(A) \le \min(m, n)
$$

- $\min(m, n)$: the smaller of the two. $10 \times 5$: rank 5 or less. $2 \times 3$: rank 2 or less
- vectors as columns of $A$, rank against number of columns:
  - rank = number of columns: every column a pivot column, $A\lambda = \mathbf{0}$ has only the trivial solution, independent
  - rank < number of columns: a free variable, $A\lambda = \mathbf{0}$ has infinitely many solutions, dependent. "infinitely many" holds because the right side is $\mathbf{0}$, so there is always one solution. with another right side there may be none
- `wide`: echelon form with 3 rows, 5 columns. pivots in columns 1, 2, 4. columns 3, 5 free. at most 3 pivots -> at least 2 of 5 columns without one
- rule that needs no working: more than $n$ vectors in $\mathbb{R}^n$ always dependent. as columns: $n$ rows, more than $n$ columns, at most $n$ pivots, some column has none. three vectors in the plane, five in $\mathbb{R}^4$
- one way only: $n$ or fewer vectors in $\mathbb{R}^n$ may still be dependent, such as $(1, 1)$, $(2, 2)$. run the test
- same for built vectors: $p$ vectors built from $k$ vectors, $p > k$ -> matrix of numbers has $k$ rows, $p$ columns, at most $k$ pivots, fewer than $p$ -> always dependent

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_1, \dots, x_k$ | "x one" to "x k": the $k$ vectors being tested |
| $\lambda_1, \dots, \lambda_k$ | "lambda one" to "lambda k": the numbers that multiply them |
| $\lambda$ | "lambda": the column of those numbers |
| $\mathbf{0}$ | "the zero vector": every component 0 |
| $A\lambda$ | "A lambda": the combination of the columns of $A$ with those numbers |
| $b_1, \dots, b_k$ | "b one" to "b k": independent vectors that new ones are built from |
| $c_1, c_2, c_3$ | "c one" and so on: the columns of a matrix |
| $\rho(A)$ | "rho of A": the rank of $A$ |
| $m \times n$ | "m by n": $m$ rows, $n$ columns |
| $\min(m, n)$ | "min of m and n": the smaller of the two |

## To remember
- linear combination: each vector times a number, results added
- independent: only the all-zero combination gives $\mathbf{0}$. otherwise dependent, and (two or more vectors) at least one is a combination of the others
- data set: column that is a combination of other columns = redundant feature
- test: vectors as columns, echelon form, look for a column with no pivot. all pivot columns -> independent
- non-pivot column = combination of the pivot columns to its left, same numbers in reduced and original matrix
- zero row in the echelon form: says nothing about the columns
- rank = number of pivots, at most the smaller of rows and columns. more than $n$ vectors in $\mathbb{R}^n$: always dependent

## Test yourself
1. independent or not: (a) $(1, 0), (0, 1)$. (b) $(1, 2), (2, 4)$. (c) $(3, 1)$ alone. (d) $(0, 0), (1, 3)$. (e) $(1, 2), (3, 4), (5, 6)$ -> (a) independent. (b) dependent, $(2, 4) = 2(1, 2)$. (c) independent, $\lambda(3, 1) = (0, 0)$ only for $\lambda = 0$. (d) dependent, $1 \cdot (0, 0) + 0 \cdot (1, 3) = (0, 0)$, any set holding $\mathbf{0}$ is. (e) dependent, three vectors in $\mathbb{R}^2$
2. test $(1, 0, 1), (0, 1, 1), (1, 1, 2)$ by row reduction. if dependent, a combination with numbers not all 0 that gives $\mathbf{0}$ -> as columns, rows are $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 2)$. $R_3 \to R_3 - R_1$: row 3 $(0, 1, 1)$. $R_3 \to R_3 - R_2$: zero. no pivot in column 3. $x_3 = x_1 + x_2$, so $x_1 + x_2 - x_3 = \mathbf{0}$. dependent
3. find the error: no two of $(1, 0), (0, 1), (1, 1)$ are multiples of each other, so the three are independent -> checking pairs not enough. $(1, 0) + (0, 1) - (1, 1) = \mathbf{0}$, dependent. also three vectors in $\mathbb{R}^2$
4. draw two arrows whose combinations fill the plane, two whose combinations stay on one line. mark one combination of each -> any two pointing along different lines, such as $(1, 1)$, $(2, 1)$, sum $(3, 2)$. any two on one line through the origin, such as $(1, 1)$, $(2, 2)$, sum $(3, 3)$
5. data set, 4 features, 3 rows. can its 4 columns be independent? no working -> no. each column has 3 numbers, matrix $3 \times 4$, rank at most 3, at least one column without a pivot. features dependent
6. rank of this matrix, and is it in echelon form?

$$
\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}
$$

   -> yes, echelon form. pivots 1 and 3, in columns 1 and 3. two non-zero rows, rank 2
