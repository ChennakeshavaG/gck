---
title: "[Draft] Row operations as matrices, and A = LU"
date: 2026-11-21
description: "How each row operation is a multiplication by an elementary matrix, how a chain of them turns A into an upper triangular U, why that gives A = LU and why it saves work, and why the Gram-Schmidt matrix method gives orthogonal rows."
---

Every row operation of elimination can be written as a multiplication by a matrix. Seen that way, a whole elimination is one matrix, and it splits $A$ into two triangular matrices, $A = LU$. This is how general solvers such as `numpy.linalg.solve` handle a square system $Ax = b$, the kind of system the closed form of linear regression leads to ([The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The same view explains why the matrix method of [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/) gives orthogonal vectors.

## A row operation is a matrix

The three row operations are: swap two rows, multiply a row by a number that is not zero, and add a multiple of one row to another ([Writing a system as a matrix, and the three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). Take the third kind, $R_2 \to R_2 - 2R_1$: row 2 is replaced by row 2 minus twice row 1.

Do that operation to the identity matrix $I$, and call the result $E_1$. Before looking at panel 2, multiply $E_1$ by a general $3 \times 3$ matrix $A$ in your head, row into column, and predict what each row of $E_1A$ comes to.

```figure
eone
Panel 1 does the operation to I and gets E1. Panel 2 multiplies E1 by A: rows 1 and 3 of E1 copy rows 1 and 3 of A, and row 2 of E1, (−2, 1, 0), gives row 2 minus twice row 1.
```

$$
E_1 = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

A matrix made by doing one row operation to $I$ is an **elementary matrix**, written $E$ (said "E"), with an index $E_1, E_2, \dots$ when there are several. For every row operation and every matrix $A$ with the right number of rows, doing the operation to $A$ gives the same result as multiplying $A$ on the left by its elementary matrix.

The reason is in how a product is formed. Row $i$ of $EA$ is a mix of the rows of $A$, weighted by the entries of row $i$ of $E$. A row of $I$ has a single 1, so it picks out one row of $A$ unchanged; only the row that the operation changed mixes two rows.

The other two kinds work the same way. Swapping rows 1 and 2 of $I$, or multiplying its row 2 by 5, gives

$$
\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\quad \text{and} \quad
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 1 \end{bmatrix},
$$

and multiplying $A$ on the left by either one does that operation to $A$.

The side matters. On the right, $AE_1$ works on columns instead: column 1 of $AE_1$ is column 1 of $A$ minus twice column 2. Row operations go on the left.

## Undoing a row operation

Every row operation can be undone by another, so every elementary matrix has an inverse: the elementary matrix of the undoing operation. $R_2 \to R_2 - 2R_1$ is undone by $R_2 \to R_2 + 2R_1$, so the inverse only flips the sign of the multiplier:

$$
E_1^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

A swap is undone by the same swap, and multiplying a row by 5 is undone by multiplying it by $\tfrac15$. (The inverse in general: [the Gauss-Jordan method](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/).)

One question on this: multiply $E_1^{-1} E_1$ row into column. Which entry takes any working, and what does it come to?

> **Answers.**
>
> Only entry (2, 1): row 2 of $E_1^{-1}$, $(2, 1, 0)$, times column 1 of $E_1$, $(1, -2, 0)$, gives $2 - 2 + 0 = 0$. Every other entry is read straight off and matches $I$, so $E_1^{-1}E_1 = I$.

## The chain that ends in U

Elimination uses each pivot (the first non-zero entry of a row) to make every entry under it zero. The result is an **upper triangular** matrix, with only zeros below the diagonal ([post 05 of week 1](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)), written $U$ (said "U").

Here is a matrix with numbers, reduced in three steps. The first step is the same $R_2 \to R_2 - 2R_1$ as above, so its matrix is $E_1$ again.

```figure
chain
Each panel is one row operation, written as its elementary matrix times the matrix so far. The ringed entry of each E is the only one that differs from I, and the boxed row is the only row that changed. After three steps nothing is left below the diagonal.
```

$$
A = \begin{bmatrix} 2 & 1 & 1 \\ 4 & 3 & 3 \\ 8 & 7 & 9 \end{bmatrix}
\qquad
U = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{bmatrix}
$$

Each step multiplies on the left, so the latest operation stands furthest left:

$$
E_3 E_2 E_1 A = U
$$

For any square matrix that can be reduced without a row swap, the same holds with as many steps as it takes, $m$ of them:

$$
E_m \cdots E_2 E_1 A = U
$$

Every $E$ in this chain is **lower triangular**: all its entries above the diagonal are zero. Each one is $I$ with one entry changed, in row $i$ and column $j$, for the operation $R_i \to R_i - cR_j$. Elimination only ever subtracts a row above from a row below, so $j < i$, and the changed entry is below the diagonal.

## From the chain to A = LU

The product of the chain is one matrix that does the whole elimination. It gets a name that says what it is the inverse of:

$$
L^{-1} = E_m \cdots E_2 E_1, \qquad L^{-1}A = U
$$

Multiplying both sides of $L^{-1}A = U$ on the left by $L$, and using $LL^{-1} = I$, gives

$$
A = LU
$$

This is the **LU decomposition** (or LU factorization) of $A$: $L$ is lower triangular, $U$ is upper triangular, and their product is $A$. By the rule that the inverse of a product reverses the order, $(AB)^{-1} = B^{-1}A^{-1}$ (week 1, post 05),

$$
L = (E_m \cdots E_1)^{-1} = E_1^{-1} E_2^{-1} \cdots E_m^{-1}
$$

$L$ is lower triangular: the inverse of a lower triangular matrix, when it exists, is lower triangular, so each $E_i^{-1}$ is, and so is a product of them.

Before looking at the figure, write down $L^{-1} = E_3E_2E_1$ and $L$ for the example above. The multipliers of the three steps were 2, 4 and 3.

```figure
ell
Both are lower triangular with ones on the diagonal. L holds the three multipliers, each where its step worked. The product of the E matrices has a 2 in the corner that belongs to no single step.
```

$$
L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 4 & 3 & 1 \end{bmatrix}
\qquad
LU = \begin{bmatrix} 2 & 1 & 1 \\ 4 & 3 & 3 \\ 8 & 7 & 9 \end{bmatrix} = A
$$

$L$ can therefore be written down during elimination with no multiplying at all: each step $R_i \to R_i - cR_j$ puts $c$ in row $i$, column $j$ of $L$. Its diagonal is all ones only when every step is of that kind. A step that scales a row puts the reciprocal of its number on the diagonal of $L$: 10 for $R_1 \to \tfrac{1}{10}R_1$. The Gram-Schmidt example below has such steps, and its $L$ has no ones on the diagonal.

When elimination needs a row swap, because a pivot is zero, the swap matrix is not lower triangular. The swaps are then done first, by a matrix $P$ that is $I$ with its rows reordered, and the result is $PA = LU$. Library solvers for a general square matrix factor this way, swapping the largest entry into each pivot place to keep rounding errors small.

The steps as code, for a matrix that needs no swaps, with each line named like the panels:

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

$A = LU$ is recalled at the start of [the determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/).

## Why A = LU is useful

With $A = LU$, the system $Ax = b$ becomes $L(Ux) = b$. Call $Ux = y$. Then the system splits into two triangular systems, each solved one unknown at a time: $Ly = b$ from the top row down (**forward substitution**), then $Ux = y$ from the bottom row up (**back substitution**).

```figure
subst
The system Ax = b with b = (4, 10, 24), in two triangular parts. Each line sits beside the row it uses. Every line has only one new unknown, so no elimination is needed.
```

The answer is $x = (1, 1, 1)$, and $A$ times $(1, 1, 1)$ is the sum of each row of $A$: $4$, $10$ and $24$, which is $b$.

The work is in finding $L$ and $U$: about $n^3/3$ multiplications for an $n \times n$ matrix, against about $n^2$ for the two substitutions. When many systems share one $A$, it is factored once, and each new $b$ costs only the substitutions. A prepared statement in a database works the same way: the query is planned once, and each run with new parameters skips the planning.

Your turn, with the same $L$ and $U$ and $b = (3, 7, 17)$. Forward substitution gives $y_1 = 3$, $y_2 = 7 - 2 \cdot 3 = 1$ and $y_3 = 17 - 4 \cdot 3 - 3 \cdot 1 = 2$. Finish with back substitution, then check $Ax = b$.

> **Answers.**
>
> Row 3 of $U$: $2x_3 = 2$, so $x_3 = 1$. Row 2: $x_2 + 1 = 1$, so $x_2 = 0$. Row 1: $2x_1 + 0 + 1 = 3$, so $x_1 = 1$. Check: $A(1, 0, 1)$ is column 1 plus column 3 of $A$, $(2 + 1, 4 + 3, 8 + 9) = (3, 7, 17)$.

## Why the Gram-Schmidt method works

The matrix method of [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/) puts the starting vectors as the columns of $A$, writes $[\,A^\top A \mid A^\top\,]$, reduces the left side to upper triangular form, and reads orthogonal vectors from the rows of the right side. Elementary matrices show why those rows come out orthogonal.

Write $M$ for the product of the elementary matrices of the reduction (the $L^{-1}$ of the sections above). A row operation on an augmented matrix acts on both sides at once, so the reduction multiplies both blocks by $M$. Call the right block it produces $R$:

$$
\begin{aligned}
M\,[\,A^\top A \mid A^\top\,] &= [\,M A^\top A \mid M A^\top\,] \\
&= [\,U \mid R\,]
\end{aligned}
$$

The steps only scale rows and subtract a row from a row below it, so $M$ is lower triangular, and $M^\top$ is upper triangular.

No swap is needed when the starting vectors are independent: each pivot is the squared length of the part of a starting vector orthogonal to the ones before it, and that part is not zero. In the example below the pivots are 10, from $(3, 1)$, and 1.6, from $(2, 2) - 0.8\,(3, 1) = (-0.4, 1.2)$.

Entry $(i, j)$ of $RR^\top$ is row $i$ of $R$ times row $j$ of $R$, the dot product of the two rows, so the rows are orthogonal exactly when $RR^\top$ is zero off its diagonal. Using $(XY)^\top = Y^\top X^\top$:

$$
\begin{aligned}
RR^\top &= (MA^\top)(MA^\top)^\top \\
&= M A^\top A M^\top \\
&= U M^\top
\end{aligned}
$$

```figure
why
Grey squares stand for any number. Panel 1: U times M transpose has only zeros below the diagonal. Panel 2: RR transpose equals its own transpose. Panel 3: the zeros below the diagonal are mirrored above it, so only the diagonal is left.
```

$RR^\top$ is upper triangular, being the product of two upper triangular matrices, and it is symmetric. A matrix that is both is diagonal, so the dot product of any two different rows of $R$ is 0.

In the example of post 06 the vectors were $(3, 1)$ and $(2, 2)$, and the three steps were $R_1 \to R_1/10$, $R_2 \to R_2 - 8R_1$ and $R_2 \to R_2/1.6$. Their product, and the two blocks, are

$$
\begin{aligned}
M &= \begin{bmatrix} 0.1 & 0 \\ -0.5 & 0.625 \end{bmatrix} \\[4pt]
U &= \begin{bmatrix} 1 & 0.8 \\ 0 & 1 \end{bmatrix}, \quad
R = \begin{bmatrix} 0.3 & 0.1 \\ -0.25 & 0.75 \end{bmatrix}
\end{aligned}
$$

$M$ is lower triangular, and its diagonal holds $0.1$ and $0.625 = 1/1.6$ from the two scaling steps, not ones. The check:

$$
\begin{aligned}
RR^\top = UM^\top &= \begin{bmatrix} 1 & 0.8 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 0.1 & -0.5 \\ 0 & 0.625 \end{bmatrix} \\
&= \begin{bmatrix} 0.1 & 0 \\ 0 & 0.625 \end{bmatrix}
\end{aligned}
$$

The zeros say the rows $(0.3, 0.1)$ and $(-0.25, 0.75)$ are orthogonal. The diagonal holds their squared lengths, $0.1$ and $0.625$, so dividing each row by the square root of its entry gives the orthonormal pair $(3, 1)/\sqrt{10}$ and $(-1, 3)/\sqrt{10}$. The argument needs the left side reduced only as far as upper triangular.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $E$, $E_i$ | "E", "E i" | an elementary matrix: $I$ after one row operation |
| $U$ | "U" | the upper triangular result of elimination |
| $L$ | "L" | lower triangular, with $A = LU$ |
| $L^{-1}$ | "L inverse" | the whole elimination, $E_m \cdots E_1$ |
| $P$ | "P" | $I$ with its rows reordered, for $PA = LU$ |
| $M$, $R$ | "M", "R" | in Gram-Schmidt, the reduction and the right block |

## What to remember

- Doing a row operation to $A$ is the same as multiplying $A$ on the left by the elementary matrix of that operation, which is the operation done to $I$. On the right, the matrix acts on columns instead.
- The inverse of $R_i \to R_i - cR_j$ is $R_i \to R_i + cR_j$: the multiplier changes sign.
- Elimination is the chain $E_m \cdots E_2 E_1 A = U$. With $L^{-1} = E_m \cdots E_1$, this gives $A = LU$.
- The $E$ matrices of downward elimination are lower triangular, and so are their products and inverses, so $L$ is lower triangular. It holds the multipliers in place, with ones on its diagonal when no row is scaled.
- With a row swap the decomposition becomes $PA = LU$.
- Factor once, then each new right side $b$ costs only forward and back substitution.
- The Gram-Schmidt matrix method works because $RR^\top = UM^\top$ is both upper triangular and symmetric, so diagonal.

## Test yourself

1. Which of these are elementary matrices, and for which operation? (a) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ (b) $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (c) $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ (d) $\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$
2. Write the $3 \times 3$ elementary matrix for $R_3 \to R_3 + 5R_2$, and its inverse.
3. Find $L$ and $U$ for $A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}$, then use them to solve $Ax = (3, 11)$.
4. Find the error: "The steps $R_2 \to R_2 - 3R_1$, $R_3 \to R_3 - R_1$ and $R_3 \to R_3 - 2R_2$ have multipliers 3, 1 and 2, so $L^{-1} = E_3E_2E_1$ is $I$ with $-3$, $-1$ and $-2$ below the diagonal."
5. Sketch the shapes of $E_1$, $E_2$ and $E_3$ from the chain, marking which entries can differ from $I$, and the shape of their product.
6. From post 06: run the matrix method of Gram-Schmidt on $(1, 1)$ and $(1, 2)$. Reduce $[\,A^\top A \mid A^\top\,]$ to upper triangular form, check that the rows of the right block are orthogonal, and give the unit vector along each.

> **Answers.**
>
> 1. (a) No: it multiplies row 2 by 0, which is not allowed. (b) Yes: swap rows 1 and 2. (c) Yes: $R_1 \to R_1 + 3R_2$; it is upper triangular because it adds a lower row to a higher one, which downward elimination never does. (d) Yes: multiply row 1 by 2.
> 2. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 5 & 1 \end{bmatrix}$, with inverse $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -5 & 1 \end{bmatrix}$.
> 3. $R_2 \to R_2 - 3R_1$ gives $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ and $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Forward: $y_1 = 3$, $y_2 = 11 - 9 = 2$. Back: $2x_2 = 2$, so $x_2 = 1$; $2x_1 + 1 = 3$, so $x_1 = 1$. Check: $2 + 1 = 3$ and $6 + 5 = 11$.
> 4. The entry in row 3, column 1 is wrong. $E_3$ subtracts 2 times the new row 2, which already holds $-3$ times row 1, so that entry is $-1 + 2 \cdot 3 = 5$. Only $L$, the inverse, holds the multipliers in place: $3$, $1$, $2$.
> 5. Each is $I$ with one entry below the diagonal: row 2 column 1 for $E_1$, row 3 column 1 for $E_2$, row 3 column 2 for $E_3$. Their product is lower triangular with ones on the diagonal, and all three entries below it can be non-zero.
> 6. $A^\top A = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}$. The steps $R_1 \to R_1/2$, $R_2 \to R_2 - 3R_1$ and $R_2 \to R_2/0.5$ leave the right block with rows $(0.5, 0.5)$ and $(-1, 1)$. Their dot product is $-0.5 + 0.5 = 0$, and the unit vectors are $(1, 1)/\sqrt{2}$ and $(-1, 1)/\sqrt{2}$.

## Figures

```html figure=eone
<svg viewBox="0 0 300 306" role="img" aria-label="Two panels. Panel 1: the row operation R2 becomes R2 minus 2 R1, done to the identity matrix, gives E1, whose second row is minus 2, 1, 0. Panel 2: E1 times a general 3 by 3 matrix A with entries a11 to a33 gives the same matrix as A except row 2, which becomes a21 minus 2 a11, a22 minus 2 a12, a23 minus 2 a13.">
  <style>.eone-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="eone-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  do it to I</text>
  <text class="fig-note" x="8" y="34">new R<tspan dy="3">2</tspan><tspan dy="-3"> = R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M43 48 h-3 V97 h3 M109 48 h3 V97 h-3"/>
  <text class="fig-note" x="56" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="76" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="76" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="92" text-anchor="middle">1</text>
  <path class="fig-line" d="M122 76 H178" marker-end="url(#eone-arrow)"/>
  <rect class="eone-box" x="195" y="64" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 48 h-3 V97 h3 M267 48 h3 V97 h-3"/>
  <text class="fig-note" x="209" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="231" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="253" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="209" y="76" text-anchor="middle">−2</text>
  <text class="fig-text" x="231" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="253" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="209" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="231" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="253" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="112" text-anchor="middle">I</text>
  <text class="fig-text" x="231" y="112" text-anchor="middle">E<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">2  E<tspan dy="3">1</tspan><tspan dy="-3"> times A</tspan></text>
  <rect class="eone-box" x="11" y="170" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 154 h-3 V203 h3 M83 154 h3 V203 h-3"/>
  <text class="fig-note" x="25" y="166" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="69" y="166" text-anchor="middle">0</text>
  <text class="fig-text" x="25" y="182" text-anchor="middle">−2</text>
  <text class="fig-text" x="47" y="182" text-anchor="middle">1</text>
  <text class="fig-text" x="69" y="182" text-anchor="middle">0</text>
  <text class="fig-note" x="25" y="198" text-anchor="middle">0</text>
  <text class="fig-note" x="47" y="198" text-anchor="middle">0</text>
  <text class="fig-note" x="69" y="198" text-anchor="middle">1</text>
  <path class="fig-line" d="M103 154 h-3 V203 h3 M205 154 h3 V203 h-3"/>
  <text class="fig-note" x="122" y="166" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="154" y="166" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="186" y="166" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="122" y="182" text-anchor="middle">a<tspan dy="3">21</tspan></text>
  <text class="fig-note" x="154" y="182" text-anchor="middle">a<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="186" y="182" text-anchor="middle">a<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="122" y="198" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="154" y="198" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="186" y="198" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <text class="fig-note" x="93" y="182" text-anchor="middle">·</text>
  <text class="fig-note" x="154" y="218" text-anchor="middle">A</text>
  <text class="fig-note" x="47" y="218" text-anchor="middle">E<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="14" y="260" text-anchor="middle">=</text>
  <rect class="eone-box" x="27" y="248" width="252" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M27 232 h-3 V281 h3 M279 232 h3 V281 h-3"/>
  <text class="fig-note" x="71" y="244" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="153" y="244" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="235" y="244" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-text" x="71" y="260" text-anchor="middle">a<tspan dy="3">21</tspan><tspan dy="-3"> − 2a</tspan><tspan dy="3">11</tspan></text>
  <text class="fig-text" x="153" y="260" text-anchor="middle">a<tspan dy="3">22</tspan><tspan dy="-3"> − 2a</tspan><tspan dy="3">12</tspan></text>
  <text class="fig-text" x="235" y="260" text-anchor="middle">a<tspan dy="3">23</tspan><tspan dy="-3"> − 2a</tspan><tspan dy="3">13</tspan></text>
  <text class="fig-note" x="71" y="276" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="153" y="276" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="235" y="276" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <text class="fig-note" x="153" y="296" text-anchor="middle">E<tspan dy="3">1</tspan><tspan dy="-3">A: only row 2 changed</tspan></text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 322" role="img" aria-label="Three panels, one row operation each, on A with rows 2 1 1, 4 3 3, 8 7 9. Panel 1: E1, with minus 2 in row 2 column 1, times A gives rows 2 1 1, 0 1 1, 8 7 9. Panel 2: E2, with minus 4 in row 3 column 1, gives rows 2 1 1, 0 1 1, 0 3 5. Panel 3: E3, with minus 3 in row 3 column 2, gives U, rows 2 1 1, 0 1 1, 0 0 2, which is upper triangular.">
  <style>.chain-box { fill: var(--surface); stroke: var(--accent); } .chain-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <rect class="chain-ring" x="15" y="44" width="18" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 28 h-3 V77 h3 M77 28 h3 V77 h-3"/>
  <text class="fig-note" x="24" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="24" y="56" text-anchor="middle">−2</text>
  <text class="fig-note" x="44" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="89" y="56" text-anchor="middle">·</text>
  <path class="fig-line" d="M101 28 h-3 V77 h3 M173 28 h3 V77 h-3"/>
  <text class="fig-note" x="115" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="137" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="56" text-anchor="middle">4</text>
  <text class="fig-note" x="137" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="159" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="115" y="72" text-anchor="middle">8</text>
  <text class="fig-note" x="137" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="159" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="187" y="56" text-anchor="middle">=</text>
  <rect class="chain-box" x="201" y="44" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M201 28 h-3 V77 h3 M273 28 h3 V77 h-3"/>
  <text class="fig-note" x="215" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="237" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="215" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="237" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="259" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="72" text-anchor="middle">8</text>
  <text class="fig-note" x="237" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="259" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="44" y="94" text-anchor="middle">E<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="237" y="94" text-anchor="middle">E<tspan dy="3">1</tspan><tspan dy="-3">A</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-text" x="8" y="122">2  R<tspan dy="3">3</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan></text>
  <rect class="chain-ring" x="15" y="166" width="18" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 134 h-3 V183 h3 M77 134 h3 V183 h-3"/>
  <text class="fig-note" x="24" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="162" text-anchor="middle">0</text>
  <text class="fig-text" x="24" y="178" text-anchor="middle">−4</text>
  <text class="fig-note" x="44" y="178" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="178" text-anchor="middle">1</text>
  <text class="fig-note" x="89" y="162" text-anchor="middle">·</text>
  <path class="fig-line" d="M101 134 h-3 V183 h3 M173 134 h3 V183 h-3"/>
  <text class="fig-note" x="115" y="146" text-anchor="middle">2</text>
  <text class="fig-note" x="137" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="178" text-anchor="middle">8</text>
  <text class="fig-note" x="137" y="178" text-anchor="middle">7</text>
  <text class="fig-note" x="159" y="178" text-anchor="middle">9</text>
  <text class="fig-note" x="187" y="162" text-anchor="middle">=</text>
  <rect class="chain-box" x="201" y="166" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M201 134 h-3 V183 h3 M273 134 h3 V183 h-3"/>
  <text class="fig-note" x="215" y="146" text-anchor="middle">2</text>
  <text class="fig-note" x="237" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="237" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="162" text-anchor="middle">1</text>
  <text class="fig-text" x="215" y="178" text-anchor="middle">0</text>
  <text class="fig-text" x="237" y="178" text-anchor="middle">3</text>
  <text class="fig-text" x="259" y="178" text-anchor="middle">5</text>
  <text class="fig-note" x="44" y="200" text-anchor="middle">E<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="237" y="200" text-anchor="middle">E<tspan dy="3">2</tspan><tspan dy="-3">E</tspan><tspan dy="3">1</tspan><tspan dy="-3">A</tspan></text>
  <path class="fig-line" d="M8 210 H292"/>
  <text class="fig-text" x="8" y="228">3  R<tspan dy="3">3</tspan><tspan dy="-3"> − 3R</tspan><tspan dy="3">2</tspan></text>
  <rect class="chain-ring" x="35" y="272" width="18" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 240 h-3 V289 h3 M77 240 h3 V289 h-3"/>
  <text class="fig-note" x="24" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="252" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="252" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="284" text-anchor="middle">0</text>
  <text class="fig-text" x="44" y="284" text-anchor="middle">−3</text>
  <text class="fig-note" x="64" y="284" text-anchor="middle">1</text>
  <text class="fig-note" x="89" y="268" text-anchor="middle">·</text>
  <path class="fig-line" d="M101 240 h-3 V289 h3 M173 240 h3 V289 h-3"/>
  <text class="fig-note" x="115" y="252" text-anchor="middle">2</text>
  <text class="fig-note" x="137" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="284" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="284" text-anchor="middle">3</text>
  <text class="fig-note" x="159" y="284" text-anchor="middle">5</text>
  <text class="fig-note" x="187" y="268" text-anchor="middle">=</text>
  <rect class="chain-box" x="201" y="272" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M201 240 h-3 V289 h3 M273 240 h3 V289 h-3"/>
  <text class="fig-note" x="215" y="252" text-anchor="middle">2</text>
  <text class="fig-note" x="237" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="237" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="268" text-anchor="middle">1</text>
  <text class="fig-text" x="215" y="284" text-anchor="middle">0</text>
  <text class="fig-text" x="237" y="284" text-anchor="middle">0</text>
  <text class="fig-text" x="259" y="284" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="306" text-anchor="middle">E<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="237" y="306" text-anchor="middle">U</text>
</svg>
```

```html figure=ell
<svg viewBox="0 0 300 130" role="img" aria-label="Two lower triangular matrices. L inverse, the product E3 E2 E1, has rows 1 0 0, minus 2 1 0, 2 minus 3 1; its entry 2 mixes two steps. L, the product of the inverses, has rows 1 0 0, 2 1 0, 4 3 1: the multipliers 2, 4 and 3 sit where their steps worked.">
  <style>.ell-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">L<tspan dy="-4">−1</tspan><tspan dy="4"> = E</tspan><tspan dy="3">3</tspan><tspan dy="-3">E</tspan><tspan dy="3">2</tspan><tspan dy="-3">E</tspan><tspan dy="3">1</tspan></text>
  <rect class="ell-ring" x="27" y="64" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M23 32 h-3 V81 h3 M101 32 h3 V81 h-3"/>
  <text class="fig-note" x="38" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="86" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="38" y="60" text-anchor="middle">−2</text>
  <text class="fig-note" x="62" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="38" y="76" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="76" text-anchor="middle">−3</text>
  <text class="fig-note" x="86" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="104">here 2 = −4 + 3·2</text>
  <text class="fig-note" x="8" y="120">mixes two steps</text>
  <text class="fig-text" x="160" y="16">L = E<tspan dy="3">1</tspan><tspan dy="-7">−1</tspan><tspan dy="4">E</tspan><tspan dy="3">2</tspan><tspan dy="-7">−1</tspan><tspan dy="4">E</tspan><tspan dy="3">3</tspan><tspan dy="-7">−1</tspan></text>
  <rect class="ell-ring" x="179" y="48" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ell-ring" x="179" y="64" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ell-ring" x="203" y="64" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M175 32 h-3 V81 h3 M253 32 h3 V81 h-3"/>
  <text class="fig-note" x="190" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="238" y="44" text-anchor="middle">0</text>
  <text class="fig-text" x="190" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="214" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="190" y="76" text-anchor="middle">4</text>
  <text class="fig-text" x="214" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="238" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="104">2, 4, 3: the step</text>
  <text class="fig-note" x="160" y="120">multipliers, in place</text>
</svg>
```

```html figure=subst
<svg viewBox="0 0 300 196" role="img" aria-label="Two panels. Panel 1: L beside b, which is 4, 10, 24. Going down, y1 is 4, y2 is 10 minus 2 times 4, which is 2, and y3 is 24 minus 4 times 4 minus 3 times 2, which is 2. Panel 2: U beside y, which is 4, 2, 2. Going up, row 3 gives 2 x3 equals 2, so x3 is 1; row 2 gives x2 plus 1 equals 2, so x2 is 1; row 1 gives 2 x1 plus 1 plus 1 equals 4, so x1 is 1.">
  <text class="fig-text" x="8" y="16">1  forward: L y = b</text>
  <path class="fig-line" d="M11 28 h-3 V77 h3 M97 28 h3 V77 h-3"/>
  <text class="fig-note" x="24" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="84" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="24" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="84" y="56" text-anchor="middle">10</text>
  <text class="fig-note" x="24" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="64" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="84" y="72" text-anchor="middle">24</text>
  <path class="fig-line" d="M74 28 V77"/>
  <text class="fig-text" x="114" y="40">y<tspan dy="3">1</tspan><tspan dy="-3"> = 4</tspan></text>
  <text class="fig-text" x="114" y="56">y<tspan dy="3">2</tspan><tspan dy="-3"> = 10 − 2·4 = 2</tspan></text>
  <text class="fig-text" x="114" y="72">y<tspan dy="3">3</tspan><tspan dy="-3"> = 24 − 4·4 − 3·2 = 2</tspan></text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-text" x="8" y="110">2  back: U x = y</text>
  <path class="fig-line" d="M11 122 h-3 V171 h3 M97 122 h3 V171 h-3"/>
  <text class="fig-note" x="24" y="134" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="84" y="134" text-anchor="middle">4</text>
  <text class="fig-note" x="24" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="84" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="24" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="166" text-anchor="middle">2</text>
  <text class="fig-note" x="84" y="166" text-anchor="middle">2</text>
  <path class="fig-line" d="M74 122 V171"/>
  <text class="fig-text" x="114" y="134">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 4, so x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-text" x="114" y="150">x<tspan dy="3">2</tspan><tspan dy="-3"> + 1 = 2, so x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-text" x="114" y="166">2x<tspan dy="3">3</tspan><tspan dy="-3"> = 2, so x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="114" y="188">row 3 first, then 2, then 1</text>
</svg>
```

```html figure=why
<svg viewBox="0 0 300 302" role="img" aria-label="Three panels with grey squares for any number. Panel 1: an upper triangular U times the upper triangular M transpose gives an upper triangular R R transpose. Panel 2: R R transpose is symmetric, entry i j equals entry j i, shown with letters p q r, q s t, r t u. Panel 3: zeros below the diagonal, mirrored by symmetry, give zeros above it too, so R R transpose is diagonal, and the rows of R are orthogonal.">
  <style>.why-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .why-num { fill: var(--line); } .why-diag { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="why-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  upper · upper</text>
  <rect class="why-num" x="28" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="44" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="30" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="56" text-anchor="middle">0</text>
  <rect class="why-num" x="44" y="46" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="46" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="72" text-anchor="middle">0</text>
  <rect class="why-num" x="60" y="62" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 27 h-3 V77 h3 M73 27 h3 V77 h-3"/>
  <text class="fig-note" x="94" y="58" text-anchor="middle">·</text>
  <rect class="why-num" x="118" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="134" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="150" y="30" width="12" height="12" rx="2"/>
  <text class="fig-note" x="124" y="56" text-anchor="middle">0</text>
  <rect class="why-num" x="134" y="46" width="12" height="12" rx="2"/>
  <rect class="why-num" x="150" y="46" width="12" height="12" rx="2"/>
  <text class="fig-note" x="124" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="140" y="72" text-anchor="middle">0</text>
  <rect class="why-num" x="150" y="62" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M117 27 h-3 V77 h3 M163 27 h3 V77 h-3"/>
  <text class="fig-note" x="184" y="58" text-anchor="middle">=</text>
  <rect class="why-num" x="208" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="224" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="240" y="30" width="12" height="12" rx="2"/>
  <text class="fig-note" x="214" y="56" text-anchor="middle">0</text>
  <rect class="why-num" x="224" y="46" width="12" height="12" rx="2"/>
  <rect class="why-num" x="240" y="46" width="12" height="12" rx="2"/>
  <text class="fig-note" x="214" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="72" text-anchor="middle">0</text>
  <rect class="why-num" x="240" y="62" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M207 27 h-3 V77 h3 M253 27 h3 V77 h-3"/>
  <text class="fig-note" x="50" y="94" text-anchor="middle">U</text>
  <text class="fig-note" x="140" y="94" text-anchor="middle">M<tspan dy="-4">T</tspan></text>
  <text class="fig-text" x="230" y="94" text-anchor="middle">RR<tspan dy="-4">T</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-text" x="8" y="122">2  symmetric</text>
  <rect class="why-ring" x="49" y="136" width="16" height="16" rx="3" pointer-events="none"/>
  <rect class="why-ring" x="31" y="152" width="16" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M27 136 h-3 V185 h3 M87 136 h3 V185 h-3"/>
  <text class="fig-note" x="39" y="148" text-anchor="middle">p</text>
  <text class="fig-text" x="57" y="148" text-anchor="middle">q</text>
  <text class="fig-note" x="75" y="148" text-anchor="middle">r</text>
  <text class="fig-text" x="39" y="164" text-anchor="middle">q</text>
  <text class="fig-note" x="57" y="164" text-anchor="middle">s</text>
  <text class="fig-note" x="75" y="164" text-anchor="middle">t</text>
  <text class="fig-note" x="39" y="180" text-anchor="middle">r</text>
  <text class="fig-note" x="57" y="180" text-anchor="middle">t</text>
  <text class="fig-note" x="75" y="180" text-anchor="middle">u</text>
  <text class="fig-note" x="106" y="156">entry (i, j) = entry (j, i)</text>
  <text class="fig-note" x="106" y="172">the two q match</text>
  <path class="fig-line" d="M8 196 H292"/>
  <text class="fig-text" x="8" y="214">3  zeros mirror</text>
  <rect class="why-num" x="28" y="228" width="12" height="12" rx="2"/>
  <rect class="why-num" x="44" y="228" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="228" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="254" text-anchor="middle">0</text>
  <rect class="why-num" x="44" y="244" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="244" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="270" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="270" text-anchor="middle">0</text>
  <rect class="why-num" x="60" y="260" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 225 h-3 V275 h3 M73 225 h3 V275 h-3"/>
  <path class="fig-line" d="M86 252 H132" marker-end="url(#why-arrow)"/>
  <rect class="why-diag" x="148" y="228" width="12" height="12" rx="2"/>
  <text class="fig-note" x="170" y="238" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="238" text-anchor="middle">0</text>
  <text class="fig-note" x="154" y="254" text-anchor="middle">0</text>
  <rect class="why-diag" x="164" y="244" width="12" height="12" rx="2"/>
  <text class="fig-note" x="186" y="254" text-anchor="middle">0</text>
  <text class="fig-note" x="154" y="270" text-anchor="middle">0</text>
  <text class="fig-note" x="170" y="270" text-anchor="middle">0</text>
  <rect class="why-diag" x="180" y="260" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M147 225 h-3 V275 h3 M193 225 h3 V275 h-3"/>
  <text class="fig-note" x="50" y="292" text-anchor="middle">zeros below</text>
  <text class="fig-text" x="170" y="292" text-anchor="middle">diagonal</text>
  <text class="fig-note" x="210" y="250">rows of R</text>
  <text class="fig-note" x="210" y="266">orthogonal</text>
</svg>
```
