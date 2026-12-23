# Facts for "What row operations do to a determinant, and full rank"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- determinant, minor, cofactor, expansion along a row, signed area: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- transpose, triangular, the three row operations: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- echelon form, pivot, pivot column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- rank: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- inverse, singular, non-singular, Gauss-Jordan, inverse exactly when rank is $n$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- a column operation used on a determinant: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/
- closed form of linear regression, inverse of $X^\top X$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- determinant by expansion along a row (link: determinants): slow as the matrix grows
- faster route: row operations of elimination, down to a triangle. needs to be known first: what each operation does to the determinant
- same facts give a test. square matrix: full rank, and so an inverse, exactly when its determinant is not 0
- where machine learning meets it: closed form of linear regression needs the inverse of $X^\top X$ (link)
- all matrices here: square, real entries

## Reading the pictures
- reminder (link: determinants): 2 by 2 determinant $ad - bc$ = signed area of the parallelogram the two columns make
- the two rows make a parallelogram of the same signed area (reason: transpose, further down)
- row operations act on rows -> figures here draw the rows $R_1$, $R_2$ as arrows from the origin
- sign, turning from $R_1$ to $R_2$ the short way round: anticlockwise positive, clockwise negative

## Swapping two rows. Figure `swap`
- question for the reader, before the figure: swap the two rows, what is the new determinant?

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
\quad
|A| = 4 - 6 = -2
$$

- after the swap, rows $(3, 4)$, $(1, 2)$: $3 \cdot 2 - 4 \cdot 1 = 2$
- `swap`: same parallelogram before and after. only the order of the two arrows changes. turn from $R_1$ to $R_2$: clockwise before, anticlockwise after. $-2$ becomes $2$
- rule: swapping any two different rows of an $n \times n$ matrix, $n \geq 2$, next to each other or far apart -> determinant times $-1$
- reason, 2 by 2: $ad - bc$ becomes $cb - da$. same two products, subtracted the other way round
- deeper, reason for larger $n$: expand along a row that was not swapped. its entries and signs unchanged, each minor has the two rows swapped, one size smaller. so 3 by 3 follows from 2 by 2, 4 by 4 from 3 by 3, and so on
- $k$ swaps, one after another:

$$
\det(\text{after } k \text{ swaps}) = (-1)^k \det A
$$

  - $k$ odd: sign changes. $k$ even: sign stays. two swaps: $(-1)^2 = 1$. three: $(-1)^3 = -1$
- consequence, needed in the next part: two equal rows -> determinant 0
  - reason: swapping the two equal rows gives the same matrix, so its determinant $d$ satisfies $d = -d$, only possible for $d = 0$

## Adding a multiple of one row to another. Figure `shear`
- the main operation of elimination: subtract a multiple of one row from another row, to make an entry 0
- $R_2 \to R_2 - 2R_1$, read "row 2 becomes row 2 minus twice row 1"
- question for the reader, before the figure: the determinant after $R_2 \to R_2 - 2R_1$?

$$
A = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix},
\quad
|A| = 4 - 6 = -2
$$

- result: row 2 = $(2 - 2, 4 - 6) = (0, -2)$. determinant $1 \cdot (-2) - 3 \cdot 0 = -2$, unchanged
- `shear`: tip of $R_2$ slides along a dotted line parallel to $R_1$. base $R_1$ same, height same -> area same. turn stays clockwise -> sign same
- rule: any square matrix, $R_i \to R_i + cR_j$ with $i \neq j$, any number $c$ -> determinant unchanged. $c$ negative: subtracting. $c = 0$ allowed, changes nothing at all
- $i \neq j$ needed: adding a multiple of a row to itself is scaling, next part
- reason for any $n \geq 2$, by expanding along the changed row $i$:
  - $a_{ik}$: entry in row $i$, column $k$. $C_{ik}$: its cofactor, the minor with its sign (link: determinants)
  - cofactors of row $i$ use only the other rows -> same before and after

$$
\begin{aligned}
&\det(\text{new}) \\
&= \sum_{k=1}^{n} (a_{ik} + c\,a_{jk})\, C_{ik} \\
&= \sum_{k=1}^{n} a_{ik} C_{ik}
 + c \sum_{k=1}^{n} a_{jk} C_{ik} \\
&= \det A + c \cdot 0 = \det A
\end{aligned}
$$

  - first sum: expansion of $A$ along row $i$
  - second sum: expansion of $A$ with row $i$ replaced by a copy of row $j$. two equal rows -> 0
- reduced matrix of `shear`, rows $(1, 3)$, $(0, -2)$: 0 below the diagonal
  - **upper triangular**: square, only zeros below the diagonal
  - **lower triangular**: square, only zeros above the diagonal
  - used here for square matrices only: a rectangular one has no determinant

## Scaling a row. Figure `scale`
- third row operation: multiply one row by a number $k$
- `scale`: the matrix with rows $(1, 2)$, $(3, 4)$, $R_1$ doubled to $(2, 4)$. parallelogram twice as long along $R_1$, same height. area doubles. $2 \cdot 4 - 4 \cdot 3 = 8 - 12 = -4$, twice $-2$
- rule: any square matrix, one row times $k$ -> determinant times $k$
- reason: expand along that row. every term $a_{ik}C_{ik}$ gets the factor $k$, cofactors unchanged
- condition as a row operation: $k \neq 0$. times 0 wipes the row out, cannot be undone, determinant becomes 0
- this non-zero condition belongs to scaling. adding a multiple has none
- table, two columns only so that it fits a phone:

| Operation | Determinant |
| --- | --- |
| swap: $R_i \leftrightarrow R_j$ | times $-1$ |
| add a multiple: $R_i \to R_i + cR_j$ | unchanged |
| scale: $R_i \to kR_i$ | times $k$ |

  - conditions beside the table: $i \neq j$ in the first two, $k \neq 0$ in the third
- elimination sometimes scales a row to turn a pivot into 1. pivot: first non-zero entry of a row in echelon form (link: echelon form)
- when the aim is a determinant: skip the scaling, or divide the factor back out at the end

## A matrix and its transpose
- $A^\top$, "A transpose": rows of $A$ written as columns (link)
- fact, every square matrix:

$$
\det A^\top = \det A
$$

- 2 by 2 check:

$$
\begin{aligned}
\begin{vmatrix} a & c \\ b & d \end{vmatrix} &= ad - cb \\
\begin{vmatrix} a & b \\ c & d \end{vmatrix} &= ad - bc
\end{aligned}
$$

- $n \times n$: expanding $A^\top$ along row $j$ is the same calculation as expanding $A$ down column $j$. same entries, same minors but each transposed, same signs since $(-1)^{i+j} = (-1)^{j+i}$
  - so the fact says: expanding down a column gives the same number as expanding along a row
  - for $n > 2$ stated here without a full proof. shown fully only for 2 by 2
- three uses:
  - expansion works down any column as well as along any row
  - the three rules of the table hold for columns too. column operations allowed when the aim is a determinant (used in the link: column operation)
  - rows and columns of a 2 by 2 matrix make parallelograms of the same signed area. why the figures could draw rows
- limit: column operations are for a determinant only. solving $AX = b$: a column operation mixes the unknowns, so elimination on a system uses rows alone

## Triangular matrices. Figure `tri`
- lower triangular $L$, 3 by 3, expanded along row 1, where every entry after $a_{11}$ is 0
- `tri`: boxed block = what is left after deleting row 1 and column 1, the minor of $a_{11}$. grey: left out of it

$$
\begin{aligned}
|L| &= a_{11} C_{11} + 0 \cdot C_{12} + 0 \cdot C_{13} \\
&= a_{11} \begin{vmatrix} a_{22} & 0 \\ a_{32} & a_{33} \end{vmatrix} \\
&= a_{11} (a_{22} a_{33} - 0 \cdot a_{32}) \\
&= a_{11}\, a_{22}\, a_{33}
\end{aligned}
$$

- sign of $C_{11}$: $(-1)^{1+1} = +1$
- rule, every triangular matrix, lower or upper, any size: determinant = product of the diagonal entries
  - $n \times n$ lower: each expansion along the first row gives a diagonal entry times a smaller lower triangular determinant, until the diagonal is used up
  - upper triangular $U$: its transpose is lower triangular with the same diagonal, and has the same determinant

## One example, two ways. Figures `bycof`, `byrows`

$$
A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}
$$

- for the reader, before the figures: once by cofactors along row 1, once by row operations down to a triangle
- by cofactors. reminder: $C_{ij} = (-1)^{i+j} M_{ij}$, $M_{ij}$ the minor, row $i$ and column $j$ deleted
  - $M_{11} = 3 \cdot (-5) - 1 \cdot 4 = -19$. $C_{11} = -19$
  - $M_{12} = 2 \cdot (-5) - 1 \cdot 3 = -13$. $C_{12} = (-1)^{1+2} \cdot (-13) = +13$
  - $M_{13} = 2 \cdot 4 - 3 \cdot 3 = -1$. $C_{13} = -1$

$$
\begin{aligned}
\det A &= 1 \cdot (-19) + 1 \cdot 13 + 2 \cdot (-1) \\
&= -19 + 13 - 2 = -8
\end{aligned}
$$

- `bycof`: the three terms, the $C_{12}$ line boxed, total in the box at the bottom
- easy slip: $C_{12}$ taken as $-13$. gives $-19 - 13 - 2 = -34$, wrong
- by row operations
  - step 1: $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 - 3R_1$, to make zeros under the first pivot 1. row 2: $(0, 1, -3)$. row 3: $(0, 1, -11)$
  - step 2: $R_3 \to R_3 - R_2$, to make a zero under the second pivot. row 3: $(0, 0, -8)$
  - only multiples added, no swap, no scaling -> determinant unchanged. triangle: $1 \cdot 1 \cdot (-8) = -8$. same as by cofactors
- `byrows`: the three matrices one under another. boxed rows: the ones that changed, operation beside each. diagonal product in the bottom box
- question for the reader, after `byrows`: in step 2, row 3 is $(0, 1, -11)$ and row 2 is $(0, 1, -3)$. why is the corner $-8$ and not $-11 - 2 = -13$? -> answer, closed aside labelled Answers.: each entry of row 2 is subtracted from the entry below it. $-11 - (-3) = -8$. the 2 is in row 1, which this step does not use

## Cost, and the method as code
- expansion, $n \times n$: $n$ determinants of size $n - 1$, each of those $n - 1$ more, and so on. about $n!$ products. $n = 10$: 3,628,800
- elimination: about $n^3/3$ multiplications. $n = 10$: about 333
- software finds determinants by elimination
- the code uses only swaps and adding multiples, effects easy to track:

```js
// The determinant by elimination. Swaps flip the sign; adding a
// multiple of a row changes nothing; a triangle multiplies its diagonal.
function det(A) {
  const U = A.map(row => row.slice());   // work on a copy
  const n = U.length;
  let swaps = 0;
  for (let i = 0; i < n; i++) {
    // Find a row, at or below row i, with a non-zero entry in column i.
    let p = i;
    while (p < n && U[p][i] === 0) p++;
    if (p === n) return 0;               // no pivot here: rank below n
    if (p !== i) {                       // swap: the sign flips
      [U[i], U[p]] = [U[p], U[i]];
      swaps++;
    }
    for (let r = i + 1; r < n; r++) {    // add multiples: no change
      const m = U[r][i] / U[i][i];
      for (let c = i; c < n; c++) U[r][c] -= m * U[i][c];
    }
  }
  let product = 1;                       // triangle: multiply the diagonal
  for (let i = 0; i < n; i++) product *= U[i][i];
  return swaps % 2 === 0 ? product : -product;
}

det([[1, 1, 2], [2, 3, 1], [3, 4, -5]]); // -8
det([[1, 1, 2], [2, 3, 1], [3, 4, 3]]);  // 0
```

- measured numbers: compare with a small tolerance instead of `=== 0`. rounding rarely leaves an exact 0

## Rank from the same triangle. Figure `ranks`
- triangle at the end of `byrows`: also an echelon form of $A$ (link), so the rank can be read from it
- rank $\rho(A)$, "rho of A": number of non-zero rows of an echelon form = number of pivot columns (link: rank)
- pivots 1, 1, $-8$ in columns 1, 2, 3 -> $\rho(A) = 3$
- **full rank**, for a square $n \times n$ matrix: rank $n$, every column a pivot column. here 3 by 3, rank 3
- change one number: corner $-5$ to $3$, row 3 = $(3, 4, 3)$. same three operations
- question for the reader, before the figure: at which step do the two runs first differ? -> answer, closed aside labelled Answers., after the figure: the first one. $R_3 \to R_3 - 3R_1$ gives $(0, 1, -11)$ with $-5$, $(0, 1, -3)$ with $3$. then $R_3 \to R_3 - R_2$ gives corner $-8$ or $0$
- `ranks`: both runs side by side, row 3 boxed. left: three pivots, rank 3, determinant $-8$. right: last row all 0, two pivots, rank 2, determinant 0
- why: with 3 in the corner, row 3 = row 1 + row 2, $(1, 1, 2) + (2, 3, 1) = (3, 4, 3)$. nothing new in it, elimination wipes it out
- two facts the example points at, proof in the next part, $A$ square $n \times n$:
  - $\det A \neq 0$ -> $\rho(A) = n$, full rank
  - $\det A \neq 0$ -> $A^{-1}$ exists, $A$ called **non-singular**. $\det A = 0$ -> no inverse, $A$ called **singular** (link: inverse)

## Theorem and proof. Figure `proof`
- theorem: $n \times n$ matrix $A$ has rank $n$ if and only if $\det A \neq 0$
- "if and only if": two statements true together or false together, so two directions to prove
  - $p$: $A$ has rank $n$. $q$: $\det A \neq 0$
- three facts used by both directions:
  1. swaps and added multiples alone bring any square matrix to an echelon form $U$, whatever its rank. a square echelon form is upper triangular: each pivot is further right than the one above. neither operation changes the rank
  2. $s$ swaps, $s = 0$ if none. only swaps touch the determinant. $u_{ii}$, "u i i": the $i$-th diagonal entry of $U$

$$
\begin{aligned}
\det A &= (-1)^s \det U \\
&= (-1)^s\, u_{11} u_{22} \cdots u_{nn}
\end{aligned}
$$

  3. $U$ has rank $n$ exactly when every $u_{ii}$ is non-zero
     - $n$ pivots in $n$ columns, each further right than the one above -> pivot $i$ sits in column $i$, on the diagonal. a pivot is never 0
     - fewer than $n$ pivots -> last row has no pivot, all zeros, $u_{nn} = 0$
- `proof`: the two cases for $n = 3$, a star is any number. left: every $u_{ii}$ non-zero, 3 pivots, rank 3, determinant not 0. right: $u_{33} = 0$, last row all 0, rank below 3, determinant 0. drawn on the right: rank 2. in other matrices of rank below 3 an earlier diagonal entry can be 0 as well, last row still all 0
- $p$ gives $q$: rank of $A$ is $n$ -> rank of $U$ is $n$ (first fact) -> every $u_{ii}$ non-zero (third) -> product non-zero, $(-1)^s = \pm 1$ -> $\det A \neq 0$ (second)
- $q$ gives $p$: $\det A \neq 0$ -> product $u_{11} \cdots u_{nn}$ not 0 (second) -> no $u_{ii}$ is 0 -> rank of $U$ is $n$ (third) -> rank of $A$ is $n$ (first)
- square matrix has an inverse exactly when its rank is $n$ (link: inverse) -> inverse exists exactly when $\det A \neq 0$
- linear regression (link: closed form): condition for the closed form, $\det(X^\top X) \neq 0$
  - one column of the data, a feature, a multiple of another or a sum of multiples of others -> $\det(X^\top X) = 0$, no inverse. same kind of repetition as row 3 = row 1 + row 2 above, here in columns

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lvert`, `\rvert` for single bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $\det A$, $\lvert A \rvert$ | "det A": the determinant of a square matrix $A$ |
| $R_i \leftrightarrow R_j$ | "swap rows i and j": exchange two rows |
| $R_i \to R_i + cR_j$ | "row i becomes row i plus c row j": add a multiple of one row to another |
| $(-1)^k$ | "minus one to the k": $1$ if $k$ is even, $-1$ if odd |
| $C_{ij}$ | "C i j": the cofactor of the entry in row $i$, column $j$ |
| $A^\top$ | "A transpose": $A$ with its rows written as columns |
| $u_{ii}$ | "u i i": the $i$-th diagonal entry of $U$ |
| $\rho(A)$ | "rho of A": the rank of $A$ |

## To remember
- square matrices throughout
- swap two rows: times $-1$. $k$ swaps: times $(-1)^k$
- add a multiple of one row to a different row: unchanged
- one row times $k$: determinant times $k$. as a row operation $k \neq 0$
- $\det A^\top = \det A$. row rules hold for columns, expansion works down any column
- triangular: product of the diagonal. elimination to a triangle, counting swaps: far faster than expansion for large matrices
- $n \times n$: rank $n$ if and only if $\det A \neq 0$. then, and only then, an inverse

## Test yourself
1. $A$ is 3 by 3, $\det A = 5$. determinant after each change, each starting from $A$: (a) swap $R_1$ and $R_3$; (b) $R_2 \to R_2 + 4R_3$; (c) $R_1 \to 3R_1$; (d) swap $R_1$ and $R_2$, then swap $R_2$ and $R_3$ -> (a) $-5$, one swap. (b) $5$, unchanged. (c) $15$. (d) $5$, two swaps, $(-1)^2 = 1$
2. determinant by row operations, then the rank:

$$
\begin{bmatrix} 2 & 1 & 0 \\ 4 & 5 & 3 \\ -2 & 1 & 7 \end{bmatrix}
$$

   -> $R_2 \to R_2 - 2R_1$: $(0, 3, 3)$. $R_3 \to R_3 + R_1$: $(0, 2, 7)$. $R_3 \to R_3 - \tfrac23 R_2$: $(0, 0, 5)$. no swap, no scaling. $2 \cdot 3 \cdot 5 = 30$. check by cofactors along row 1: $2(35 - 3) - 1(28 + 6) + 0 = 64 - 34 = 30$. not 0 -> rank 3
3. find the error: "To get a 1 in the corner of the matrix with rows $(2, 4)$, $(1, 3)$ I divided $R_1$ by 2: rows $(1, 2)$, $(1, 3)$. Then $R_2 \to R_2 - R_1$: rows $(1, 2)$, $(0, 1)$. So the determinant is 1." -> dividing $R_1$ by 2 halved the determinant. the 1 is half the true value. times 2: $2$. check: $2 \cdot 3 - 4 \cdot 1 = 2$
4. $A$ is 3 by 3, $\det A = 2$. $\det(3A)$? hint: multiplying a matrix by 3 multiplies every row by 3 -> three rows, a factor 3 from each: $3^3 \cdot 2 = 54$. in general $\det(kA) = k^n \det A$ for $n \times n$ $A$ and any number $k$
5. two parts: (a) build a 3 by 3 matrix with no zero entries and determinant 0, give its rank. (b) sketch the rows $(2, 0)$, $(1, 1)$ of a 2 by 2 matrix as arrows, determinant before and after swapping them -> (a) for example rows $(1, 2, 3)$, $(2, 1, 1)$ and their sum $(3, 3, 4)$. elimination turns row 3 into zeros, rank 2 for this one. other answers can have rank 1, for example all entries 1. (b) $(2, 0)$ to $(1, 1)$: anticlockwise, $2 \cdot 1 - 0 \cdot 1 = 2$. after the swap $1 \cdot 0 - 1 \cdot 2 = -2$. same parallelogram, turned the other way
6. (link: inverse) does the matrix with rows $(1, 2)$, $(2, 4)$ have an inverse? answer from the determinant, then say what Gauss-Jordan elimination would show -> no. $1 \cdot 4 - 2 \cdot 2 = 0$, singular. Gauss-Jordan on $[A \mid I]$: $R_2 \to R_2 - 2R_1$ turns the left half of row 2 into zeros, so the left side can never become $I$
