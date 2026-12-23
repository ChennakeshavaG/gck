# Facts for "Finding the inverse: the Gauss-Jordan method"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- three row operations, Gaussian elimination, augmented matrix, row times column, identity for rectangular matrices, inverse of a product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- echelon form, reduced row echelon form, pivot, pivot column, free column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- rank, rank test for the number of solutions: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- $Ax = 0$, free column gives a non-zero solution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- determinants of larger matrices: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- why full rank and non-zero determinant agree: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- closed form of linear regression, the five deliveries, the 2 by 2 formula used there: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- inverse of a square matrix $A$: the matrix $A^{-1}$ that undoes it. like $\tfrac12$ undoing a multiplication by 2
- machine learning already needed one: closed form of linear regression, $\theta = (X^T X)^{-1} X^T y$ (link: closed form). $X$: data matrix, $y$: known answers, $\theta$, said "theta": best parameters. the inverse there came from a formula for 2 by 2 matrices only
- wanted: a method for a square matrix of any size, that also shows when there is no inverse
- Gauss-Jordan method: does both in one run, with only the three row operations (link: row operations)

## The identity matrix
- $I_n$, said "I n": $n \times n$, 1 on the diagonal (top left to bottom right), 0 everywhere else. small $n$: the size. always square. own block:

$$
I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad
I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

- multiplying by it changes nothing: $A I_n = I_n A = A$ for every $n \times n$ matrix $A$. like $1 \cdot a = a$ for a number

## What an inverse is
- numbers first: reciprocal of $a$, $a^{-1} = \tfrac1a$, the number that multiplies $a$ to give 1. $2 \cdot \tfrac12 = 1$. exists for every $a \neq 0$. 0 has none: $0 \cdot x = 0$ for every $x$, never 1
- matrices: $I_n$ takes the place of 1
- the deliveries matrix, from the linear regression post (link: closed form), and its inverse, own block:

$$
\begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}
\begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}
= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

- top left entry, row 1 times column 1: $5 \cdot 1.1 + 15 \cdot (-0.3) = 5.5 - 4.5 = 1$. top right, row 1 times column 2: $5 \cdot (-0.3) + 15 \cdot 0.1 = -1.5 + 1.5 = 0$. other two the same way
- definition. $A$ invertible, also called non-singular, when all of these hold:
  - $A$ square, $n \times n$
  - an $n \times n$ matrix $A^{-1}$ exists, said "A inverse"
  - $A A^{-1} = I_n$ and $A^{-1} A = I_n$
- singular: a square matrix with no inverse
- both orders are in the definition, because order matters in a matrix product (link: row operations post, which has products)
- for square matrices one order is enough: $A$, $C$ both $n \times n$, $AC = I_n$, then $CA = I_n$ too. a theorem, stated without proof here. false when the matrices are not square, next example
- only one inverse, if any. deeper, reason: $C$ and $D$ both inverses of $A$. $C = C(AD) = (CA)D = D$

## Why some matrices have none
- not square. example: 2 by 3 matrix times 3 by 2 matrix gives $I_2$, the other order fails to give $I_3$, own block:

$$
\begin{aligned}
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}
\begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}
&= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \\[4pt]
\begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}
&= \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}
\end{aligned}
$$

  - bottom right corner 0, not 1
  - deeper: no other pair of these sizes works. each row of the 3 by 3 product is a sum of multiples of the 2 rows of the 2 by 3 matrix, so at most 2 pivots. $I_3$ has 3
- square can fail too. rows $(1, 2)$ and $(2, 4)$: second row twice the first. times any 2 by 2 matrix with entries $p, q, r, s$, own block:

$$
\begin{aligned}
&\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}
\begin{bmatrix} p & q \\ r & s \end{bmatrix} \\[4pt]
&= \begin{bmatrix} p + 2r & q + 2s \\ 2(p + 2r) & 2(q + 2s) \end{bmatrix}
\end{aligned}
$$

  - product keeps the pattern: second row twice the first. rows of $I_2$, $(1, 0)$ and $(0, 1)$: second is not twice the first. so no $p, q, r, s$ gives $I_2$

## The 2 by 2 formula
- by hand: swap the two diagonal entries, change the sign of the other two, multiply. own block:

$$
\begin{aligned}
&\begin{bmatrix} a & b \\ c & d \end{bmatrix}
\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\[4pt]
&= \begin{bmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da \end{bmatrix} \\[4pt]
&= (ad - bc)\, I_2
\end{aligned}
$$

- two entries off the diagonal cancel to 0. both diagonal entries equal $ad - bc$
- $ad - bc \neq 0$: divide by it, own block:

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1}
= \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

- $ad - bc$: the determinant of the 2 by 2 matrix. for any square $A$ written $\det A$, said "determinant of A"
- deliveries matrix: $5 \cdot 55 - 15 \cdot 15 = 275 - 225 = 50$. not 0, inverse exists
- rows $(1, 2)$, $(2, 4)$: $1 \cdot 4 - 2 \cdot 2 = 0$. no inverse, as found above
- larger matrices: determinant has its own post (link: determinants)

## Which square matrices have an inverse
- three tests for an $n \times n$ matrix $A$. always agree, any one is enough:
  1. $\det A \neq 0$
  2. number of pivot columns $= n$, the number of unknowns in $Ax = b$
  3. every column is a pivot column, no free column
- pivot column: column that holds a pivot once the matrix is in echelon form (link: echelon)
- tests 2 and 3 say the same thing, since $A$ has $n$ columns. same as full rank, $\rho(A) = n$, $\rho(A)$ said "rho of A" (link: rank). test 1 agrees: shown in a later post (link: full rank and determinant)
- why a free column means no inverse:
  - free column: $Ax = 0$ has a solution $x \neq 0$ (link: homogeneous)
  - if $A^{-1}$ existed: multiply $Ax = 0$ by it, $x = A^{-1} 0 = 0$, the only solution
  - both cannot hold
- why every column a pivot column means an inverse: $n$ pivots in $n$ rows and $n$ columns, so the reduced row echelon form of $A$ is $I_n$, and the method below then builds the inverse
- how common: most square matrices have an inverse. none only when the determinant is exactly 0 (2 by 2: exactly $ad = bc$). entries drawn at random from a continuous range, such as any real number from 0 to 1: almost never happens
- without an inverse, for $n \ge 2$: at least one row is a sum of multiples of the others

## Gauss-Jordan elimination and the Gauss-Jordan method
- Gaussian elimination (link: row operations): zeros below each pivot, reaches an echelon form
- Gauss-Jordan elimination: carries on. zeros above each pivot too, each pivot turned into 1. reaches the reduced row echelon form (link: echelon)
- Gauss-Jordan method for the inverse: one use of it. $I_n$ beside $A$, every operation on both halves, stop when the left half is $I_n$. own block:

$$
[\,A \mid I_n\,] \;\longrightarrow\; [\,I_n \mid A^{-1}\,]
$$

- $[\,A \mid I_n\,]$, said "A augmented with I n". same idea as $[A \mid b]$, with $n$ columns on the right instead of one
- steps, $A$ an $n \times n$ matrix:
  1. write $[\,A \mid I_n\,]$
  2. column by column: make the pivot of the column 1, then every other entry of the column 0, above and below. pivot position holds 0: first swap in a row from below with a non-zero entry in that column
  3. every operation on the whole row, both sides of the line
  4. left half is $I_n$: right half is $A^{-1}$. pivot position and every entry below it 0: no pivot in this column, no inverse, stop. (carried on to the end, the left half has a row of zeros)
- order may vary. another common order: clear everything below the diagonal, then everything above, divide each row by its diagonal entry last. this order also needs a non-zero number in each pivot position, or a swap
- every order that ends with $I_n$ on the left gives the same right half, since a matrix has only one inverse
- figure `path`: that other order, left half only. six 3 by 3 matrices: full, column 1 cleared below, upper triangle, column 2 cleared above, diagonal, identity. boxed 0: just cleared. grey squares: any numbers

## A full example. Figures `gja`, `gjb`, `gjc`
- own block:

$$
A = \begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 5 \end{bmatrix}
$$

- find $A^{-1}$ if it exists. nothing known yet about whether it does
- reader's own try before the figures: write $[\,A \mid I_3\,]$, choose the two row operations that clear the 2 and the $-1$ under the first pivot
- the seven steps. the figures show every matrix in full: say what each step does and why, no need to repeat all numbers. figures write "R2 − 2R1" for $R_2 \to R_2 - 2R_1$

| step | operation | why | new row |
| --- | --- | --- | --- |
| 1 | $R_2 \to R_2 - 2R_1$ | clears the 2 | $0, -1, -1 \mid -2, 1, 0$ |
| 2 | $R_3 \to R_3 + R_1$ | clears the $-1$ | $0, 2, 3 \mid 1, 0, 1$ |
| 3 | $R_2 \to -R_2$ | pivot $-1$ becomes 1 | $0, 1, 1 \mid 2, -1, 0$ |
| 4 | $R_1 \to R_1 + R_2$ | clears the $-1$ above | $1, 0, -1 \mid 3, -1, 0$ |
| 5 | $R_3 \to R_3 - 2R_2$ | clears the 2 below | $0, 0, 1 \mid -3, 2, 1$ |
| 6 | $R_1 \to R_1 + R_3$ | clears the $-1$ above | $1, 0, 0 \mid 0, 1, 1$ |
| 7 | $R_2 \to R_2 - R_3$ | clears the 1 above | $0, 1, 0 \mid 5, -3, -1$ |

- `gja`: start, steps 1 and 2. column 1. first pivot is already 1. afterwards column 1 is the first column of $I_3$
- `gjb`: steps 3 to 5. column 2. pivot $-1$ made 1 first, then used
- `gjc`: steps 6 and 7, then the result. column 3. pivot already 1 after step 5, so only two entries above to clear
- all three figures: ringed number is the pivot, boxed row is the new one, right half shaded
- result, own block:

$$
A^{-1} = \begin{bmatrix} 0 & 1 & 1 \\ 5 & -3 & -1 \\ -3 & 2 & 1 \end{bmatrix}
$$

- question for the reader, step 3: multiplying a row by $-1$ is allowed, by 0 is not. why? answer, closed aside labelled Answers.: $-1$ can be undone, by $-1$ again, so the rows keep the same solutions. 0 turns the row into zeros, and its equation cannot be brought back

## Checking the answer
- multiply: $A A^{-1}$ must be $I_3$. own block:

$$
\begin{aligned}
&\begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 5 \end{bmatrix}
\begin{bmatrix} 0 & 1 & 1 \\ 5 & -3 & -1 \\ -3 & 2 & 1 \end{bmatrix} \\[4pt]
&= I_3
\end{aligned}
$$

- row 3 times column 3: $-1 \cdot 1 + 3 \cdot (-1) + 5 \cdot 1 = -1 - 3 + 5 = 1$. row 1 times column 2: $1 \cdot 1 - 1 \cdot (-3) - 2 \cdot 2 = 1 + 3 - 4 = 0$. all nine entries come out right

## Why the right half becomes the inverse. Figure `cols`
- columns of $I_n$: $e_1, e_2, \dots, e_n$, said "e one", "e two". $e_1$: 1 in the first place, 0 elsewhere
- column $i$ of $A^{-1}$: call it $c_i$, said "c i"
- $A$ times column $i$ of $A^{-1}$ is column $i$ of $A A^{-1} = I_n$. so $A c_i = e_i$
- so finding the inverse is solving $n$ systems, $Ax = e_1$ to $Ax = e_n$, and putting the solutions side by side
- one of them: reduce $[\,A \mid e_1\,]$ until the left half is $I_n$. it then reads $I_n x = c_1$, so $x = c_1$. row operations keep the solutions
- operations are chosen by looking at the left half only. so the same ones serve all $n$ systems
- so all of $I_n$ on the right: $n$ systems solved in one run. right half ends as $c_1, \dots, c_n$ side by side, which is $A^{-1}$
- `cols`: panel 1, $A$ with only $e_1$ beside it, same seven steps, ends with $c_1 = (0, 5, -3)$, the first column of the inverse. panel 2, check $A c_1 = e_1$: $0 - 5 + 6 = 1$, $0 - 15 + 15 = 0$, $0 + 15 - 15 = 0$
- deeper: the run gives a right half $C$ with $AC = I_n$. $CA = I_n$ follows from the theorem for square matrices above

## Using the inverse to solve a system
- $A^{-1}$ known: solves $Ax = b$ for every right side $b$. multiply both sides by $A^{-1}$ on the left: $x = A^{-1} b$, the one solution. needs $A$ square and invertible
- $b = (-2, -6, 7)$ with the example $A$, own block:

$$
\begin{aligned}
x = A^{-1} b &= \begin{bmatrix} 0 - 6 + 7 \\ -10 + 18 - 7 \\ 6 - 12 + 7 \end{bmatrix} \\[4pt]
&= \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}
\end{aligned}
$$

- check: rows of $A$ add up to $1 - 1 - 2 = -2$, $2 - 3 - 5 = -6$, $-1 + 3 + 5 = 7$
- same shape as the regression formula: $(X^T X)^{-1}$ times the column $X^T y$
- in practice: numerical libraries usually solve one such system by elimination, without forming the inverse. less work, usually less rounding error

## A matrix with no inverse. Figure `pair`
- $B$: $A$ with one entry changed, bottom right 5 becomes 4. own block:

$$
B = \begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 4 \end{bmatrix}
$$

- reader's own try before the figure: steps 1 to 5 on $[\,B \mid I_3\,]$. at which step does a changed row first differ from the run on $A$? what is the last row after step 5?
- step 2: row 3 is $0, 2, 2 \mid 1, 0, 1$, where $A$ gave $0, 2, 3 \mid 1, 0, 1$. first difference
- step 5: row 3 is $0, 0, 0 \mid -3, 2, 1$, where $A$ gave $0, 0, 1 \mid -3, 2, 1$. this decides the case
- right halves the same in both runs: same operations, same $I_3$ at the start
- `pair`: both matrices after step 5. $A$: pivot 1 at the bottom of column 3. $B$: 0 there, no row below to swap in
- so column 3 of $B$ has no pivot, $\rho(B) = 2$, no inverse. row operations never change the rank, $I_3$ has rank 3: no further steps can reach it
- another way to see it: last row with only the first column of the right half: $0 = -3$, from the system $Bx = e_1$. no $x$ satisfies it, so no first column for an inverse
- where the zero row comes from: row 3 of $B$ is 3 times row 1 minus 2 times row 2. $3(1, -1, -2) - 2(2, -3, -5) = (3 - 4, -3 + 6, -6 + 10) = (-1, 3, 4)$

| test | $A$ | $B$ |
| --- | --- | --- |
| determinant | $-1$ | $0$ |
| pivot columns | 3 of 3 | 2 of 3 |
| every column a pivot column | yes | no |
| inverse | exists | none |

- the two determinants: values given, the way to compute them is in the later post (link: determinants)

## One for the reader to finish. Figure `fade`
- the deliveries matrix, rows $(5, 15)$, $(15, 55)$. inverted earlier with the 2 by 2 formula, now by Gauss-Jordan. figure labels its start "A | I": here $A$ is the deliveries matrix, say so
- done in the figure: step 1, $R_2 \to R_2 - 3R_1$: $0, 10 \mid -3, 1$. step 2, $R_1 \to \tfrac15 R_1$: $1, 3 \mid 0.2, 0$
- left for the reader: step 3, make the second pivot 1. step 4, clear the 3 above it. then compare the right half with the inverse given near the start of the post
- `fade`: steps 1 and 2 filled in, steps 3 and 4 with empty boxes, operations named ($R_2 \div 10$, $R_1 - 3R_2$). the answer must not appear before the reader's try
- answer, closed aside labelled Answers.: step 3, $R_2 \to \tfrac{1}{10} R_2$: $0, 1 \mid -0.3, 0.1$. step 4, $R_1 \to R_1 - 3R_2$: right side $0.2 + 0.9 = 1.1$ and $0 - 0.3 = -0.3$, so $1, 0 \mid 1.1, -0.3$. right half: the same inverse as the formula

## The method in code
- loop over the columns, three moves inside: pick a pivot, make it 1, clear the rest of its column. matrix: array of rows. returns null when there is no inverse
- full block:

```js
function inverse(A) {
  const n = A.length;
  // A beside I: each row holds the n entries of A, then the n entries of I.
  const M = A.map((row, i) => [...row, ...row.map((_, j) => (i === j ? 1 : 0))]);
  for (let col = 0; col < n; col++) {
    // Pick a pivot: the first row, from this one down, with a non-zero entry here.
    const p = M.findIndex((row, r) => r >= col && row[col] !== 0);
    if (p === -1) return null;                // no pivot in this column: no inverse
    [M[col], M[p]] = [M[p], M[col]];          // swap that row into place
    // Make the pivot 1: divide its whole row by it.
    const k = M[col][col];
    M[col] = M[col].map(v => v / k);
    // Clear the column: from every other row, take away a multiple of the pivot row.
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      M[r] = M[r].map((v, j) => v - f * M[col][j]);
    }
  }
  return M.map(row => row.slice(n));          // the right half is the inverse
}

inverse([[1, -1, -2], [2, -3, -5], [-1, 3, 5]]); // [[0, 1, 1], [5, -3, -1], [-3, 2, 1]]
inverse([[1, -1, -2], [2, -3, -5], [-1, 3, 4]]); // null: B has no inverse
inverse([[5, 15], [15, 55]]); // [[1.0999999999999999, -0.30000000000000004], [-0.3, 0.1]]
```

- third result: exact answer 1.1, $-0.3$, $-0.3$, 0.1. the small differences are floating point rounding: decimals are stored with limited digits
- rounding can also leave a tiny number where the exact answer is 0. so library code picks the largest entry in size in the column (at or below the pivot position) as pivot, and code that tests for "no inverse" treats a very small pivot as zero
- deeper, an example of that: rows $(0.1, 0.7)$ and $(0.3, 2.1)$, second row 3 times the first, no inverse. this code does not return null, it returns entries as large as about $4.7 \times 10^{16}$

## Can the determinant be used instead?
- to know whether an inverse exists: yes, $\det A \neq 0$ settles it
- to get the entries: the determinant alone is one number, not enough. for 2 by 2 the formula above uses it, along with the four entries
- Gauss-Jordan: both in one run. finds the inverse when there is one, reaches a column with no pivot when there is none, as with $B$

## Symbols
Two columns: symbol, then how to say it and what it means. In a table a `|` breaks the row: `\mid` is fine.
| symbol | how to say it, and what it means |
| --- | --- |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $A^{-1}$ | "A inverse": the matrix with $A A^{-1} = A^{-1} A = I_n$ |
| $[\,A \mid I_n\,]$ | "A augmented with I n": $A$ with $I_n$ written to its right |
| $e_i$ | "e i": column $i$ of $I_n$ |
| $c_i$ | "c i": column $i$ of $A^{-1}$, the solution of $Ax = e_i$ |
| $\det A$ | "determinant of A": a number, 0 exactly when the square matrix $A$ has no inverse |
| $\rho(A)$ | "rho of A": rank, the number of pivot columns |
| $R_1$, $R_2$, $R_3$ | "R one", "R two", "R three": rows of the matrix being reduced |

## To remember
- inverse of square $A$: $A A^{-1} = A^{-1} A = I_n$. only square matrices can have one, and never more than one
- square $A$ has an inverse exactly when $\det A \neq 0$. same as every column a pivot column, same as $\rho(A) = n$
- most square matrices have one. without one, for $n \ge 2$: some row is a sum of multiples of the others
- method: $[\,A \mid I_n\,]$, each operation on the whole row, left half to $I_n$, right half is then $A^{-1}$
- why: column $i$ of $A^{-1}$ solves $Ax = e_i$, same operations for all $n$ systems at once
- a column with no pivot, or a row of zeros on the left: no inverse
- check by multiplying: $A A^{-1} = I_n$

## Test yourself
1. after some row operations the left half of $[\,M \mid I_3\,]$ has rows $(1, 0, 2)$, $(0, 1, -1)$, $(0, 0, 0)$. does $M$ have an inverse, how do you know? -> no. third column has no pivot, $\rho(M) = 2 < 3$. row operations keep the rank, so $I_3$, rank 3, cannot be reached
2. inverse of the matrix with rows $(2, 1)$, $(1, 1)$ by Gauss-Jordan, then check by multiplying -> one way: swap, $1, 1 \mid 0, 1$ and $2, 1 \mid 1, 0$. $R_2 \to R_2 - 2R_1$: $0, -1 \mid 1, -2$. $R_2 \to -R_2$: $0, 1 \mid -1, 2$. $R_1 \to R_1 - R_2$: $1, 0 \mid 1, -1$. inverse rows $(1, -1)$, $(-1, 2)$. check: $2 - 1 = 1$, $-2 + 2 = 0$, $1 - 1 = 0$, $-1 + 2 = 1$
3. find the error: "The inverse of the matrix with rows $(2, 0)$ and $(0, 4)$ has rows $(\tfrac12, 0)$ and $(0, \tfrac14)$. So the inverse of any matrix is found by replacing each entry $a$ by $\tfrac1a$." -> first sentence right. in general wrong: works on the diagonal entries of a diagonal matrix with no zero on its diagonal, the zeros off the diagonal stay 0. counterexample: the full example, $A$ has 1 in the top left, $A^{-1}$ has 0 there, not $\tfrac11$
4. write a 3 by 3 matrix with no zero entries and no inverse, say how you know -> one way: rows $(1, 2, 3)$, $(4, 5, 6)$, $(5, 7, 9)$. row 3 is row 1 plus row 2, so $R_3 \to R_3 - R_1 - R_2$ gives a zero row. determinant 0
5. for which $k$ does the matrix with rows $(1, 2)$, $(3, k)$ have an inverse? one row operation, then check with the determinant -> $R_2 \to R_2 - 3R_1$: $0, k - 6$. a pivot only when $k \neq 6$. determinant $1 \cdot k - 2 \cdot 3 = k - 6$, not 0 for the same values
6. for the $A$ of the full example, how many solutions has $Ax = b$, for any $b$? reason in terms of rank (link: rank) -> exactly one, for every $b$. $A$ has 3 pivots, $[A \mid b]$ has 3 rows so rank at most 3: $\rho(A) = \rho(A \mid b) = 3$, the number of unknowns. the solution is $x = A^{-1} b$
