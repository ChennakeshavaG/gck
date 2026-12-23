# Facts for "The determinant: minors, cofactors and expansion"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- inverse of a matrix, $ad - bc$ first met for a 2 by 2 matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- transpose, upper and lower triangular: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- length of a vector, norm: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- symmetric, positive definite: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- $A = LU$, when it exists: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/
- determinant and inverse (proof), row reduction, expansion down a column, triangular matrices: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- eigenvalues, found by setting a determinant to 0: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- Cholesky decomposition worked out: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/
- closed form of linear regression, inverse of $X^\top X$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- determinant: one number computed from a square matrix
- question it answers: can the matrix be undone. square matrix has an inverse exactly when its determinant is not 0 (proof: link, properties)
- where machine learning meets it:
  - closed form of linear regression: needs the inverse of $X^\top X$ (link)
  - eigenvalues: found by setting a determinant to 0 (link)
- 2 by 2: the number has a picture, signed area of the parallelogram the two columns span
- $ad - bc$ already met in the 2 by 2 inverse formula (link: inverse). new here: what it measures, and the rule for larger matrices

## Taking a matrix apart. Figure `factor`
- **matrix decomposition**, also **matrix factorization**: a matrix written as a product of simpler matrices
- like a whole number into primes: $6 = 2 \times 3$, $12 = 2 \times 2 \times 3$
- one already met: $A = LU$ (link). $L$ lower triangular, zeros above the diagonal. $U$ upper triangular, zeros below it
  - condition: $A$ square, elimination needs no row swaps
- `factor`: 12 into primes 2, 2, 3. below, a matrix into $L$ and $U$. outlined: the triangle that can hold non-zero entries. grey 0: what makes it triangular. its numbers:

$$
\begin{bmatrix} 2 & 1 \\ 4 & 5 \end{bmatrix}
= \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}
\begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}
$$

- second one, **Cholesky decomposition**, one triangular matrix used twice (link):

$$
A = L L^\top
$$

  - $L$ lower triangular. $L^\top$, "L transpose", rows written as columns (link) -> upper triangular, takes the place of $U$
  - for a real matrix $A$ that is symmetric, $A^\top = A$, and positive definite, $x^\top A x > 0$ for every non-zero vector $x$ (link)
- decompositions built on eigenvalues: later, and they need the determinant first. reason for this post

## One number for a square matrix
- exists only for a square matrix: as many rows as columns
- no determinant, 2 rows and 3 columns:

$$
\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}
$$

- $n \times n$, "n by n": $n$ rows, $n$ columns
- real entries -> a single real number. written $|A|$ or $\det(A)$, said "det A"
- single bars: determinant. double bars, $\|x\|$, also $\|A\|$ for a matrix: a norm
  - norm of a vector: its length, never negative (link)
  - determinant: a different quantity. negative, zero or positive. for a 2 by 2 matrix: how areas change

## The 2 by 2 case. Figure `cross`
- question for the reader, before the figure: recall the determinant of

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}
$$

- answer, closed aside labelled Answers.: $\det(A) = ad - bc$
- often called cross multiplication
- `cross`: solid diagonal $a$ to $d$, multiplied, plus. dashed diagonal $c$ to $b$, multiplied, minus. numbers, rows $(3, 1)$ and $(1, 2)$: $3 \cdot 2 - 1 \cdot 1 = 5$
- the one formula to remember. larger determinants come down to 2 by 2 ones by the expansion further down

## What the number measures. Figure `area`
- columns of $A$ = where the matrix sends the two unit vectors: $(1, 0)$ to the first column $(a, c)$, $(0, 1)$ to the second column $(b, d)$
- so unit square, area 1 -> parallelogram spanned by the two columns
- its area: $ad - bc$ without its sign
- sign: whether the turn from column 1 to column 2, taken the short way (less than half a turn), keeps its direction
  - positive: anticlockwise, as from $(1, 0)$ to $(0, 1)$
  - negative: clockwise
- 0: the two columns lie on one line through the origin (a zero column included). square flattened to a segment, or to a point for the zero matrix. no area left
- `area`: three matrices on one scale, dashed unit square in each

$$
\begin{bmatrix} 3 & 1 \\ 1 & 2 \end{bmatrix},\quad
\begin{bmatrix} 1 & 3 \\ 2 & 1 \end{bmatrix},\quad
\begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}
$$

  - first: columns $(3, 1)$, $(1, 2)$. $6 - 1 = 5$, anticlockwise
  - second: same columns swapped. $1 - 6 = -5$, clockwise. same parallelogram, its two sides taken in the other order, only the sign changes
  - third: columns $(2, 1)$, $(4, 2)$, second is twice the first. $4 - 4 = 0$, flat
- a check on one case, $b = c = 0$, $a$ and $d$ positive: parallelogram = rectangle, $a$ by $d$. area $ad$, and $ad - bc = ad$
- why determinant 0 means no inverse, seen in the picture (proof: link, properties): plane squashed onto a line, or a point. different points land on the same spot, cannot be sent back to where each came from

### Demo `twocolumns`
- plane with the two columns as arrows. column 1 blue, solid. column 2 orange, dashed. starts at $(3, 1)$ and $(1, 2)$, determinant 5
- drag the tip of either column, or tap a point: the nearer tip moves there. whole-number points only. a tip cannot be put on the origin
- shown above the plot: both columns, $ad - bc$ worked out. below: the area, and whether the order is kept or flipped
- strip under the plot: every direction column 2 can point, as an anticlockwise turn from column 1, 0 to 360 degrees. first half turn: positive. second half: negative. three white ticks where it is 0: start, middle, end. columns point the same way at the start and end, opposite ways in the middle
- to try: find a setting where the determinant is 0 though neither column is zero -> any two columns on one line through the origin, for example $(2, 1)$ and $(4, 2)$, or $(2, 1)$ and $(-2, -1)$

## Minors. Figure `minors`
- determinant: belongs to the whole matrix. minor, cofactor: belong to one element. every element has its own
- $A = [a_{ij}]$, size $n \times n$. $a_{ij}$, "a i j": element in row $i$, column $j$

$$
A = \begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{n1} & a_{n2} & \cdots & a_{nn}
\end{bmatrix}
$$

- **minor** of $a_{ij}$, written $M_{ij}$, "M i j": determinant of the smaller matrix left after deleting row $i$ and column $j$. needs $n > 1$
- 3 by 3: each minor is a 2 by 2 determinant, found by cross multiplication

$$
A = \begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}
$$

- straight bars round a block of numbers: the determinant of that block
- $a_{13}$: row 1, column 3. $M_{13}$ deletes row 1 and column 3
- question for the reader, before the figure: $M_{32}$, which row and which column go, which four elements are left? -> answer, closed aside labelled Answers.: row 3 and column 2 go. left: $a_{11}$, $a_{13}$, $a_{21}$, $a_{23}$
- `minors`: $M_{13}$, $M_{32}$, $M_{22}$, deleted row and column struck out, the four left are outlined
- worked:

$$
\begin{aligned}
M_{13} &= \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix} \\
&= a_{21}a_{32} - a_{31}a_{22} \\[4pt]
M_{32} &= \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix} \\
&= a_{11}a_{23} - a_{21}a_{13}
\end{aligned}
$$

- common slip for $M_{32}$: $a_{11}a_{33} - a_{31}a_{13}$. that is $M_{22}$: right column deleted, wrong row. row 3 kept, though it should go

## Cofactors. Figure `signs`
- **cofactor** of $a_{ij}$, written $C_{ij}$, "C i j": the minor with a sign

$$
C_{ij} = (-1)^{i+j} M_{ij}
$$

- $(-1)^{i+j}$: $+1$ when row number plus column number is even, $-1$ when odd
- so cofactor = the minor, or minus the minor. which one: depends only on where the element sits, not on its value
- signs make a checkerboard, $+$ in the top left corner
- `signs`: the 3 by 3 sign pattern, first row outlined, and the three sums $1 + 1 = 2$, $1 + 2 = 3$, $1 + 3 = 4$. row 1: $+$, $-$, $+$
- row 1 of the 3 by 3 matrix:

$$
\begin{aligned}
C_{11} &= +\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} \\[4pt]
C_{12} &= -\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} \\[4pt]
C_{13} &= +\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}
\end{aligned}
$$

## The determinant by expansion along a row. Figures `expand2`, `expand3`
- definition, $A$ of size $n \times n$, two cases
  - $n = 1$, $A = [a_{11}]$: $|A| = a_{11}$
  - $n > 1$: choose any one row $i$. each element of that row times its own cofactor, products added:

$$
\begin{aligned}
|A| &= a_{i1}C_{i1} + a_{i2}C_{i2} \\
&\quad + \cdots + a_{in}C_{in}
\end{aligned}
$$

- name: **cofactor expansion** along row $i$, also Laplace expansion
- each $C_{ij}$: plus or minus a determinant one size smaller -> definition calls itself. 3 by 3: three 2 by 2 ones. 4 by 4: four 3 by 3 ones. down to $n = 1$
- in code: recursion, $n = 1$ is the base case
- check on the 2 by 2 matrix, answer already known. minors here are 1 by 1 determinants, so each is the element itself
- `expand2`: along row 1 on the left, along row 2 on the right. grey lines: deleted row and column. outlined: what is left
  - row 1: $C_{11} = d$, $C_{12} = -c$. $a \cdot d + b \cdot (-c) = ad - bc$
  - row 2: $C_{21} = -b$, $C_{22} = a$. $c \cdot (-b) + d \cdot a = ad - bc$
  - both agree with cross multiplication
- question for the reader: row 2 side, why is the cofactor of $c$ equal to $-b$ and not $+b$? (after the figure) -> answer, closed aside labelled Answers.: $c$ in row 2, column 1. $2 + 1 = 3$, odd, $(-1)^3 = -1$. minus the minor, $-b$
- any row gives the same value, for every square matrix with $n > 1$. stated here, shown here only for 2 by 2
- so choose the row with the most zeros, least work: zero element -> its term is 0, its cofactor not needed
- any column gives the same value too. reason, $\det A = \det A^\top$: link, properties
- 3 by 3 example, a 0 in the first row, expanded along that row:

$$
A = \begin{bmatrix} 2 & 0 & 1 \\ 1 & 3 & 2 \\ 0 & 1 & 1 \end{bmatrix}
$$

- `expand3`: steps 1 and 2 done, steps 3 and 4 left to the reader
  - step 1: $C_{11} = +(3 \cdot 1 - 2 \cdot 1) = 1$
  - step 2: element 0, term 0, $C_{12}$ not needed
  - step 3, for the reader: $C_{13}$ from the block with rows $(1, 3)$ and $(0, 1)$
  - step 4, for the reader: add the three terms
- answer, closed aside labelled Answers., after the figure: $C_{13} = +(1 \cdot 1 - 3 \cdot 0) = 1$. $|A| = 2 \cdot 1 + 0 + 1 \cdot 1 = 3$
  - check along row 2: $C_{21} = -(0 \cdot 1 - 1 \cdot 1) = 1$, $C_{22} = +(2 \cdot 1 - 1 \cdot 0) = 2$, $C_{23} = -(2 \cdot 1 - 0 \cdot 0) = -2$. sum:

$$
1 \cdot 1 + 3 \cdot 2 + 2 \cdot (-2) = 3
$$

- the definition as code, always along the first row:

```js
// The determinant by cofactor expansion along the first row.
// Rows and columns count from 0 here, from 1 in the maths.
function det(A) {
  const n = A.length;
  if (n === 1) return A[0][0];            // case 1: one element
  let sum = 0;
  for (let j = 0; j < n; j++) {
    // the minor: delete the first row and column j
    const rest = A.slice(1).map(row => row.filter((_, k) => k !== j));
    // the sign (-1)^(i+j): row 1 and column j+1 in the maths
    const sign = j % 2 === 0 ? 1 : -1;
    sum += A[0][j] * sign * det(rest);    // element times cofactor, added
  }
  return sum;
}

det([[3, 1], [1, 2]]);                     // 5
det([[2, 0, 1], [1, 3, 2], [0, 1, 1]]);    // 3
```

- slow for large matrices. written out in full, $n \times n$ gives $n!$ products, "n factorial", $n! = 1 \cdot 2 \cdots n$. 3 by 3: 6. 10 by 10: 3,628,800
- larger determinants: row reduction instead (link, properties)

## The 1 by 1 case. Figure `one`
- determinant = the element itself, sign included. $A = [-2]$:

$$
|A| = |-2| = -2
$$

- bars here: determinant, not absolute value. absolute value of $-2$: 2. determinant of $[-2]$: $-2$
- picture on a line, length in place of area: $[-2]$ multiplies every number by $-2$. segment of length 1 -> length 2, pointing the other way. sign records the flip
- `one`: number line. segment from 0 to 1 becomes segment from 0 to $-2$. signed length $-2$

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lvert`, `\rvert` for single bars, `\lVert`, `\rVert` for double.
| symbol | how to say it, and what it means |
| --- | --- |
| $\lvert A \rvert$, $\det(A)$ | "det A": the determinant of a square matrix $A$ |
| $\lVert x \rVert$ | "norm of x": the length of a vector $x$ |
| $a_{ij}$ | "a i j": the element in row $i$, column $j$ |
| $M_{ij}$ | "M i j": the minor of $a_{ij}$ |
| $C_{ij}$ | "C i j": the cofactor of $a_{ij}$ |
| $L^\top$ | "L transpose": $L$ with its rows written as columns |
| $n!$ | "n factorial": $1 \cdot 2 \cdots n$ |

## To remember
- only a square matrix has a determinant, one number, $|A|$ or $\det(A)$. double bars: a norm, for a vector its length
- 2 by 2: $\det A = ad - bc$. signed area of the parallelogram the columns span. negative when the turn from column 1 to column 2 is clockwise. 0 when the columns lie on one line through the origin
- minor $M_{ij}$: determinant left after deleting row $i$ and column $j$. cofactor $C_{ij} = (-1)^{i+j} M_{ij}$. checkerboard of signs, $+$ in the top left corner
- $n > 1$: determinant = sum over one row of element times its cofactor. any row, same value. any column too
- 1 by 1: the element itself. $[-2]$ has determinant $-2$, not 2

## Test yourself
1. which have a determinant: a 2 by 3 matrix, a 3 by 3 matrix, a 1 by 1 matrix, a 3 by 1 column? -> the 3 by 3 and the 1 by 1. the other two not square
2. determinant of the matrix below, and a sketch of the parallelogram its columns span. is the turn from column 1 to column 2 anticlockwise?

$$
\begin{bmatrix} 4 & -1 \\ 2 & 3 \end{bmatrix}
$$

   -> $4 \cdot 3 - (-1) \cdot 2 = 14$. columns $(4, 2)$ and $(-1, 3)$. anticlockwise, matching the positive sign. area 14
3. find the error, for a 3 by 3 matrix: "$M_{23} = a_{11}a_{32} - a_{31}a_{12}$, so $C_{23}$ is the same." -> minor right: deleting row 2 and column 3 leaves $a_{11}$, $a_{12}$, $a_{31}$, $a_{32}$. sign wrong: $2 + 3 = 5$, odd. $C_{23} = -M_{23} = a_{31}a_{12} - a_{11}a_{32}$
4. determinant along row 1, then checked along row 3:

$$
\begin{bmatrix} 1 & 2 & 0 \\ 3 & 1 & 4 \\ 0 & 2 & 1 \end{bmatrix}
$$

   -> row 1: $C_{11} = +(1 \cdot 1 - 4 \cdot 2) = -7$, $C_{12} = -(3 \cdot 1 - 4 \cdot 0) = -3$. $1 \cdot (-7) + 2 \cdot (-3) + 0 = -13$. row 3: $C_{32} = -(1 \cdot 4 - 0 \cdot 3) = -4$, $C_{33} = +(1 \cdot 1 - 2 \cdot 3) = -5$. $0 + 2 \cdot (-4) + 1 \cdot (-5) = -13$
5. build a 2 by 2 matrix with no zero entries and determinant 0. what do its columns have in common? -> for example rows $(1, 2)$ and $(3, 6)$: $6 - 6 = 0$. column 2 is twice column 1. both on one line through the origin, parallelogram flat. any matrix with one column a multiple of the other works
6. (link: LU) the $A$, $L$, $U$ of the figure `factor`, that is $A$ with rows $(2, 1)$, $(4, 5)$, $L$ with rows $(1, 0)$, $(2, 1)$, $U$ with rows $(2, 1)$, $(0, 3)$, and $A = LU$. all three determinants? what do you notice? -> $\det A = 10 - 4 = 6$. $\det L = 1 - 0 = 1$. $\det U = 6 - 0 = 6$. $\det A = \det L \cdot \det U$, true for a product of any two square matrices of the same size, stated here without proof. each triangular determinant = product of its diagonal, true for every triangular matrix (proof: link, properties)
