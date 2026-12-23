# Facts for "Row operations as matrices, and A = LU"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- closed form of linear regression, leads to a square system: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- three row operations, augmented matrix, triangular entries, transpose of a product, inverse of a product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- pivot, back substitution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- inverse, identity matrix, Gauss-Jordan: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- linear independence: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- dot product, symmetric matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- Gram-Schmidt matrix method, example with $(3, 1)$ and $(2, 2)$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- determinants, $A = LU$ recalled at its start: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/

## What problem this solves
- each row operation of elimination = multiplication by a matrix
- so a whole elimination = one matrix; splits $A$ into two triangular matrices, $A = LU$
- use 1: solving square systems $Ax = b$. general solvers such as `numpy.linalg.solve` work this way. closed form of linear regression leads to a system of this kind (regression libraries themselves often use other methods)
- use 2: explains why matrix method of Gram-Schmidt gives orthogonal vectors (left open in the Gram-Schmidt post)

## A row operation is a matrix. Figure `eone`
- reminder, three row operations: swap two rows; multiply a row by a non-zero number; add a multiple of one row to another
- example: $R_2 \to R_2 - 2R_1$. row 2 replaced by row 2 minus twice row 1; rows 1 and 3 unchanged
- same operation done to identity $I$ ($3 \times 3$), result named $E_1$:
$$E_1 = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
- prediction for the reader, before the figure: $E_1$ times a general $3 \times 3$ matrix $A$, row into column; each row of $E_1A$?
- answer: rows 1 and 3 of $A$ copied. row 2: $a_{21} - 2a_{11}$, $a_{22} - 2a_{12}$, $a_{23} - 2a_{13}$. exactly the row operation done to $A$
- figure `eone`: panel 1, operation on $I$ gives $E_1$; panel 2, $E_1$ times general $A$, only row 2 changed. place after the prediction
- definition, elementary matrix: $I$ after exactly one row operation. written $E$, with index $E_1, E_2, \dots$ when several
- general fact: any row operation, any $A$ with as many rows as $E$ ($A$ need not be square): operation on $A$ = $EA$, multiplication on the LEFT
- reason: row $i$ of $EA$ = mix of rows of $A$, weights = entries of row $i$ of $E$. row of $I$: a single 1, picks one row of $A$ unchanged. in "add a multiple", only the changed row mixes two rows
- other two kinds, same way. swap rows 1 and 2; multiply row 2 by 5:
$$\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} \qquad \begin{bmatrix} 1 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
- side matters. on the right, $AE_1$ acts on columns: column 1 of $AE_1$ = column 1 of $A$ minus twice column 2; columns 2 and 3 unchanged

## Undoing a row operation
- every row operation undone by another row operation; so every elementary matrix has an inverse, itself elementary: matrix of the undoing operation
- $R_2 \to R_2 - 2R_1$ undone by $R_2 \to R_2 + 2R_1$. inverse: only the sign of the multiplier flips
$$E_1^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
- sign flip: only for "add a multiple of ANOTHER row" operations
- swap: undone by the same swap, own inverse. multiply row by 5: undone by multiply by $\tfrac15$
- question for the reader: in $E_1^{-1}E_1$, which entry takes any working, and its value? (hidden answer, `> **Answers.**`)
- answer: only entry (2, 1). row 2 of $E_1^{-1}$ $(2, 1, 0)$ times column 1 of $E_1$ $(1, -2, 0)$: $2 - 2 + 0 = 0$. all others read straight off, match $I$. so $E_1^{-1}E_1 = I$

## The chain that ends in U. Figure `chain`
- aim of elimination: use each pivot (first non-zero entry of its row in the echelon form, the entry used to clear the ones below it) to make all entries under it zero
- result, for square $A$: upper triangular, only zeros below the diagonal; written $U$
- worked example, three steps:
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 4 & 3 & 3 \\ 8 & 7 & 9 \end{bmatrix} \qquad U = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{bmatrix}$$
  - step 1, $R_2 \to R_2 - 2R_1$: 2 because $4/2 = 2$, clears the 4. row 2: $(4, 3, 3) - 2(2, 1, 1) = (0, 1, 1)$. matrix: same $E_1$ as before
  - step 2, $R_3 \to R_3 - 4R_1$: $8/2 = 4$, clears the 8. row 3: $(8, 7, 9) - 4(2, 1, 1) = (0, 3, 5)$. $E_2$: $I$ with $-4$ in row 3, column 1
  - step 3, $R_3 \to R_3 - 3R_2$: $3/1 = 3$, pivot now the 1 in row 2. row 3: $(0, 3, 5) - 3(0, 1, 1) = (0, 0, 2)$. $E_3$: $I$ with $-3$ in row 3, column 2
- figure `chain`: one panel per step, $E$ times matrix so far = result. ringed entry: only one that differs from $I$. boxed row: only row that changed
- each step multiplies on the left, so latest operation furthest left: $E_3E_2E_1A = U$
- general: square $A$ that elimination reduces without a row swap, $m$ steps: $E_m \cdots E_2 E_1 A = U$
- lower triangular = all entries above the diagonal zero. every $E$ in this chain is lower triangular
- reason: step $R_i \to R_i - cR_j$ gives $I$ with $-c$ in row $i$, column $j$. elimination downward subtracts a row above from a row below, so $j < i$: below the diagonal

## From the chain to A = LU. Figure `ell`
- product of the chain = one matrix, does the whole elimination. named $L^{-1}$, after what it is the inverse of:
$$L^{-1} = E_m \cdots E_2 E_1, \qquad L^{-1}A = U$$
- $L$ exists: every $E$ has an inverse, so the product has one
- multiply both sides on the left by $L$; $LL^{-1} = I$; gives $A = LU$
- name: LU decomposition, also LU factorization. $L$ lower triangular, $U$ upper triangular, product $A$. condition: square $A$, no row swap needed
- reminder: $(AB)^{-1} = B^{-1}A^{-1}$ for square, same-size, invertible $A$, $B$: order reverses. so
$$L = (E_m \cdots E_1)^{-1} = E_1^{-1}E_2^{-1} \cdots E_m^{-1}$$
- $L$ lower triangular because: inverse of an invertible lower triangular matrix is lower triangular; product of lower triangular matrices is lower triangular
- prediction, before the figure: write $L^{-1} = E_3E_2E_1$ and $L$ for the example; multipliers were 2, 4, 3
$$L^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 2 & -3 & 1 \end{bmatrix} \qquad L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 4 & 3 & 1 \end{bmatrix}$$
- corner 2 of $L^{-1}$: $-4 + 3 \cdot 2 = 2$, mixes two steps. reason: step 3 subtracts 3 times the NEW row 2, which already holds $-2$ times row 1
- $L$: multipliers 2, 4, 3 with plus sign, each in the place its step cleared
- figure `ell`: $L^{-1}$ beside $L$; mixed corner versus multipliers in place
- check: $LU = A$. e.g. row 3: $4(2, 1, 1) + 3(0, 1, 1) + 1(0, 0, 2) = (8, 7, 9)$
- so $L$ written down during elimination, no multiplying: step $R_i \to R_i - cR_j$ puts $c$ in row $i$, column $j$. condition: columns cleared left to right, as here
- diagonal of $L$: all ones when every step is $R_i \to R_i - cR_j$ with $j < i$. a scaling step puts the RECIPROCAL of its number on the diagonal of $L$: 10 for $R_1 \to \tfrac{1}{10}R_1$. (own number $\tfrac1{10}$ goes into $L^{-1}$.) Gram-Schmidt example below has scaling steps

### When a swap is needed
- needed when the entry in the pivot place is 0 and an entry below it is not
- swap matrix not lower triangular, so $A = LU$ argument breaks
- fix: all swaps done first, by $P$ = $I$ with its rows reordered; then $PA = LU$. possible for every square matrix
- library solvers for a general square matrix factor this way, usually swapping the largest entry (in size) of the column, from the pivot place down, into the pivot place: keeps rounding errors small

### Code, in full. for matrices that need no swap; a zero pivot makes it divide by 0
```js
// LU by elimination, no row swaps.
function lu(A) {
  const n = A.length;
  const U = A.map(row => row.slice());                  // start: a copy of A
  const L = A.map((_, i) => A.map((_, j) => (i === j ? 1 : 0))); // start: I
  for (let j = 0; j < n; j++) {                         // pivot column j
    for (let i = j + 1; i < n; i++) {                   // each row below it
      const c = U[i][j] / U[j][j];                      // the multiplier
      for (let k = j + 1; k < n; k++) U[i][k] -= c * U[j][k]; // R_i becomes R_i - c R_j
      U[i][j] = 0;                                      // made zero by the step
      L[i][j] = c;                                      // c goes into L
    }
  }
  return { L, U };
}

lu([[2, 1, 1], [4, 3, 3], [8, 7, 9]]);
// L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]]
// U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]]
```
- code names match the panels: $c$ the multiplier, row $i$ changed, row $j$ the pivot row
- $A = LU$ comes back at the start of the determinants post

## Why A = LU is useful. Figure `subst`
- $Ax = b$ becomes $L(Ux) = b$. name $y = Ux$. two triangular systems:
  - $Ly = b$, top row down: forward substitution
  - $Ux = y$, bottom row up: back substitution
- each row brings only one new unknown, so no elimination. condition: no zero on the diagonal of $U$, true when $A$ is invertible
- worked example, same $A$, $b = (4, 10, 24)$:
  - forward: $y_1 = 4$; $y_2 = 10 - 2 \cdot 4 = 2$; $y_3 = 24 - 4 \cdot 4 - 3 \cdot 2 = 2$
  - back: $2x_3 = 2$, $x_3 = 1$; $x_2 + 1 = 2$, $x_2 = 1$; $2x_1 + 1 + 1 = 4$, $x_1 = 1$
  - $x = (1, 1, 1)$. check: $A$ times $(1, 1, 1)$ = row sums of $A$: 4, 10, 24
- figure `subst`: both parts, each line beside the row it uses
- cost, $n \times n$, large $n$: finding $L$ and $U$ about $n^3/3$ multiplications; the two substitutions together about $n^2$
- many systems with one $A$: factor once, each new $b$ costs only the substitutions
- likeness for an engineer: prepared statement in a database. query planned once, each run with new parameters skips planning
- for the reader to finish, same $L$, $U$, $b = (3, 7, 17)$. given: $y_1 = 3$; $y_2 = 7 - 2 \cdot 3 = 1$; $y_3 = 17 - 4 \cdot 3 - 3 \cdot 1 = 2$. left to do: back substitution, then check $Ax = b$ (hidden answer)
- answer: row 3, $2x_3 = 2$, $x_3 = 1$. row 2, $x_2 + 1 = 1$, $x_2 = 0$. row 1, $2x_1 + 0 + 1 = 3$, $x_1 = 1$. check: $A(1, 0, 1)$ = column 1 + column 3 = $(2 + 1, 4 + 3, 8 + 9) = (3, 7, 17)$

## Why the Gram-Schmidt matrix method works. Figure `why`
- reminder of the method: independent starting vectors as columns of $A$; write $[\,A^\top A \mid A^\top\,]$; reduce left side to upper triangular; rows of right side are orthogonal
- here $A$ = matrix of the starting vectors; the matrix being reduced is $A^\top A$
- $M$ = product of the elementary matrices of this reduction (the role $L^{-1}$ had above)
- row operation on an augmented matrix acts on both sides at once, so both blocks get multiplied by $M$. right block at the end named $R$:
$$\begin{aligned} M\,[\,A^\top A \mid A^\top\,] &= [\,MA^\top A \mid MA^\top\,] \\ &= [\,U \mid R\,] \end{aligned}$$
- steps only scale rows and subtract a row from a row below, so $M$ lower triangular, $M^\top$ upper triangular
- no swap needed when starting vectors are independent: each pivot (before its row is scaled to 1) = squared length of the part of a starting vector orthogonal to the ones before it; that part not zero
  - example: pivot 10 from $(3, 1)$: $9 + 1$. pivot 1.6 from $(2, 2) - 0.8(3, 1) = (-0.4, 1.2)$: $0.16 + 1.44$
- entry $(i, j)$ of $RR^\top$ = dot product of rows $i$ and $j$ of $R$. rows orthogonal exactly when $RR^\top$ is zero off its diagonal
- reminder: $(XY)^\top = Y^\top X^\top$, and transposing twice gives the matrix back
$$\begin{aligned} RR^\top &= (MA^\top)(MA^\top)^\top \\ &= MA^\top A M^\top \\ &= UM^\top \end{aligned}$$
- last step: $MA^\top A = U$
- fact 1: $UM^\top$ = product of two upper triangular matrices, so upper triangular
- fact 2: $RR^\top$ symmetric (equal to its own transpose), true for any $R$
- both together: zeros below the diagonal mirrored above it, so diagonal. dot product of any two different rows of $R$ is 0
- figure `why`: panel 1 upper times upper; panel 2 symmetric; panel 3 zeros mirrored, only the diagonal left. grey squares = any number
- argument needs the left side only upper triangular; ones on its diagonal not needed. needs $M$ lower triangular: a swap, or clearing above the diagonal, breaks it in general
- works for any number of independent vectors
- worked check, vectors $(3, 1)$ and $(2, 2)$ from the Gram-Schmidt post. $A^\top A$ has rows $(10, 8)$, $(8, 8)$. steps $R_1 \to R_1/10$, $R_2 \to R_2 - 8R_1$, $R_2 \to R_2/1.6$
$$M = \begin{bmatrix} 0.1 & 0 \\ -0.5 & 0.625 \end{bmatrix}$$
$$U = \begin{bmatrix} 1 & 0.8 \\ 0 & 1 \end{bmatrix}, \quad R = \begin{bmatrix} 0.3 & 0.1 \\ -0.25 & 0.75 \end{bmatrix}$$
- diagonal of $M$: $0.1$ and $0.625 = 1/1.6$, from the two scaling steps, not ones
$$\begin{aligned} UM^\top &= \begin{bmatrix} 1 & 0.8 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 0.1 & -0.5 \\ 0 & 0.625 \end{bmatrix} \\ &= \begin{bmatrix} 0.1 & 0 \\ 0 & 0.625 \end{bmatrix} \end{aligned}$$
- top right entry: $-0.5 + 0.8 \cdot 0.625 = 0$. zeros: rows $(0.3, 0.1)$ and $(-0.25, 0.75)$ orthogonal
- diagonal: squared lengths of the rows, 0.1 and 0.625. each row divided by square root of its entry: $(3, 1)/\sqrt{10}$ and $(-1, 3)/\sqrt{10}$, the orthonormal pair

## Symbols
- $E$, $E_i$: "E", "E i". elementary matrix, $I$ after one row operation
- $R_i \to R_i - cR_j$: "R i becomes R i minus c R j". row operation with multiplier $c$
- $U$: "U". upper triangular result of elimination
- $L$: "L". lower triangular, with $A = LU$
- $L^{-1}$: "L inverse". the whole elimination, product of the $E$ matrices, latest on the left
- $P$: "P". $I$ with its rows reordered, for $PA = LU$
- $M$: "M". in Gram-Schmidt, the whole reduction as one matrix
- $R$ (no index): "R". in Gram-Schmidt, the right block at the end; $R_1$, $R_2$ with an index are rows

## What to remember
- row operation on $A$ = its elementary matrix times $A$, on the left; the elementary matrix = that operation done to $I$. on the right: acts on columns
- inverse of $R_i \to R_i - cR_j$ ($i \neq j$): $R_i \to R_i + cR_j$, sign flips
- no swaps: $E_m \cdots E_2E_1A = U$; $L^{-1} = E_m \cdots E_1$; $A = LU$
- downward elimination: every $E$ lower triangular, so products, inverses and $L$ too. $L$ holds multipliers in place; ones on its diagonal when no row is scaled
- swaps needed: $PA = LU$
- factor once, each new $b$ costs only forward and back substitution
- Gram-Schmidt matrix method: $RR^\top = UM^\top$ both upper triangular and symmetric, so diagonal

## Test yourself (answers hidden)
1. elementary or not, and for which operation: (a) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ (b) $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (c) $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ (d) $\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$
   - (a) no: multiplies row 2 by 0, not allowed. (b) yes: swap rows 1 and 2. (c) yes: $R_1 \to R_1 + 3R_2$; upper triangular because a lower row is added to a higher one, never done in downward elimination. (d) yes: row 1 times 2
2. $3 \times 3$ elementary matrix for $R_3 \to R_3 + 5R_2$, and its inverse
   - $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 5 & 1 \end{bmatrix}$; inverse $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -5 & 1 \end{bmatrix}$
3. $L$ and $U$ for $A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}$, then solve $Ax = (3, 11)$
   - $R_2 \to R_2 - 3R_1$. $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. forward: $y_1 = 3$, $y_2 = 11 - 9 = 2$. back: $2x_2 = 2$, $x_2 = 1$; $2x_1 + 1 = 3$, $x_1 = 1$. check: $2 + 1 = 3$, $6 + 5 = 11$
4. find the error in this claim: steps $R_2 \to R_2 - 3R_1$, $R_3 \to R_3 - R_1$, $R_3 \to R_3 - 2R_2$, in this order, multipliers 3, 1, 2, so $L^{-1} = E_3E_2E_1$ is $I$ with $-3$, $-1$, $-2$ below the diagonal
   - row 3, column 1 wrong. $E_3$ subtracts 2 times the new row 2, which already holds $-3$ times row 1: $-1 + 2 \cdot 3 = 5$. other two entries right. only $L$ holds the multipliers in place: 3, 1, 2
5. shapes of $E_1$, $E_2$, $E_3$ from the chain: which entries can differ from $I$? shape of their product?
   - each $I$ with one entry below the diagonal: row 2 column 1; row 3 column 1; row 3 column 2. product: lower triangular, ones on the diagonal, all three entries below it can be non-zero
6. matrix method of Gram-Schmidt on $(1, 1)$ and $(1, 2)$: reduce to upper triangular, check rows of right block orthogonal, unit vector along each
   - $A^\top A = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}$. steps $R_1 \to R_1/2$, $R_2 \to R_2 - 3R_1$, $R_2 \to R_2/0.5$. right block rows $(0.5, 0.5)$ and $(-1, 1)$. dot product $-0.5 + 0.5 = 0$. unit vectors $(1, 1)/\sqrt2$ and $(-1, 1)/\sqrt2$
