---
title: "[Draft] What row operations do to a determinant, and full rank"
date: 2026-11-22
description: "How each row operation changes a determinant, how to find one by reducing the matrix to a triangle, and why a square matrix has full rank, and an inverse, exactly when its determinant is not 0."
---

The determinant of a square matrix can be found by expansion along a row ([The determinant: minors, cofactors and expansion](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/)), but expansion gets slow as the matrix grows. The row operations of elimination give a faster route, once it is known what each one does to the determinant. The same facts show that a square matrix has [full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), and so an inverse, exactly when its determinant is not 0. Machine learning meets this in the closed form solution of linear regression, which needs the inverse of the matrix $X^\top X$ ([The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)).

Post 01 drew the determinant of a 2 by 2 matrix as the signed area of the parallelogram its columns make. The rows make a parallelogram with the same signed area (the section on the transpose below shows why), and row operations act on rows, so the pictures here draw the two rows $R_1$ and $R_2$ as arrows from the origin. The sign is positive when turning from $R_1$ to $R_2$, the short way round, goes anticlockwise, and negative when it goes clockwise.

## Swapping two rows flips the sign

Start with this matrix and its determinant, then swap the two rows and work out the new determinant before looking at the figure.

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
\qquad
|A| = 1 \times 4 - 2 \times 3 = -2
$$

```figure
swap
The same parallelogram before and after the swap. Only the order of the two arrows changes, so the turn from R1 to R2 reverses and the determinant changes sign, from −2 to 2.
```

Swapping two rows multiplies the determinant by $-1$. In the 2 by 2 formula, the swap turns $ad - bc$ into $cb - da$, the same two products subtracted the other way round. The rule holds for any two rows of an $n \times n$ matrix, next to each other or far apart.

Each swap flips the sign once, so after $k$ swaps

$$
\det(\text{after } k \text{ swaps}) = (-1)^k \det A
$$

where $k$ is the number of swaps: an odd number of swaps changes the sign, an even number leaves it.

One consequence is used below. If two rows of a matrix are equal, swapping them gives the same matrix, so its determinant $d$ satisfies $d = -d$, and that forces $d = 0$. A matrix with two equal rows has determinant 0.

## Adding a multiple of one row to another changes nothing

Elimination is mostly one operation: subtract a multiple of one row from another, to make an entry 0. Try it on this matrix, with $R_2 \to R_2 - 2R_1$ (read "row 2 becomes row 2 minus twice row 1"), and predict the new determinant.

$$
A = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix},
\qquad
|A| = 1 \times 4 - 3 \times 2 = -2
$$

```figure
shear
Subtracting 2R1 slides the tip of R2 along a dotted line parallel to R1. The base R1 and the height above it stay the same, so the area and the determinant, −2, stay the same.
```

For 2 by 2 the picture gives the reason: a parallelogram with the same base and the same height has the same area.

For an $n \times n$ matrix the reason comes from expanding along the changed row $i$. Write $a_{ik}$ for the entry in row $i$, column $k$, and $C_{ik}$ for its cofactor (post 01). The cofactors of row $i$ are built from the other rows only, so they are the same before and after. Replace row $i$ by row $i$ plus $c$ times row $j$:

$$
\begin{aligned}
\det(\text{new})
&= \sum_{k=1}^{n} (a_{ik} + c\,a_{jk})\, C_{ik} \\
&= \sum_{k=1}^{n} a_{ik} C_{ik} + c \sum_{k=1}^{n} a_{jk} C_{ik} \\
&= \det A + c \cdot 0
\end{aligned}
$$

The first sum is the expansion of $A$ itself. The second is the expansion of a matrix whose row $i$ is a copy of row $j$: two equal rows, so its determinant is 0. The multiple $c$ can be any number, 0 included (adding 0 times a row changes nothing at all).

So elimination by this operation does not change the determinant. The reduced matrix in the figure has a 0 below its diagonal. A square matrix with only zeros below its diagonal is **upper triangular**; one with only zeros above its diagonal is **lower triangular**. Upper and lower triangles exist only for square matrices, since only a square matrix has a diagonal from corner to corner.

## Scaling a row scales the determinant

The third row operation multiplies a row by a number $k$. Doubling $R_1$ of the first matrix gives this.

```figure
scale
Doubling R1 makes the parallelogram twice as long along R1 with the same height, so the area doubles and the determinant goes from −2 to −4.
```

Multiplying one row by $k$ multiplies the determinant by $k$. Expanding along that row shows why: every term $a_{ik}C_{ik}$ gets the factor $k$, and the cofactors do not change. As a row operation, $k$ must not be 0: multiplying a row by 0 wipes it out and cannot be undone, and the determinant becomes 0. This non-zero condition belongs to scaling; the previous operation, adding a multiple, has no such condition.

| Operation | Written | Determinant |
| --- | --- | --- |
| swap two rows | $R_i \leftrightarrow R_j$ | times $-1$ |
| add a multiple | $R_i \to R_i + cR_j$ | unchanged |
| scale a row, $k \neq 0$ | $R_i \to kR_i$ | times $k$ |

Elimination sometimes scales a row to make a [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) equal to 1. When the aim is a determinant, either skip the scaling or divide its factor back out at the end.

## A matrix and its transpose have the same determinant

The transpose $A^\top$ is $A$ with its rows written as columns ([Writing a system as a matrix, and the three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). Its determinant is the same as that of $A$:

$$
\det A^\top = \det A
$$

For 2 by 2 the check is one line:

$$
\begin{vmatrix} a & c \\ b & d \end{vmatrix} = ad - cb = \begin{vmatrix} a & b \\ c & d \end{vmatrix}
$$

For $n \times n$, expanding $A$ along column $j$ is the same calculation as expanding $A^\top$ along row $j$: the same entries, the same minors (each one transposed), and the same signs, since $(-1)^{i+j} = (-1)^{j+i}$. This fact has three uses in this week's posts:

- the determinant can be found by expanding along any column as well as any row;
- the three rules of the table hold for columns too, so column operations are allowed when the aim is a determinant ([A 3 by 3 example, and algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) uses one);
- the rows of a 2 by 2 matrix make a parallelogram of the same signed area as its columns, which is why the pictures above could draw rows.

Column operations are allowed for a determinant only. When solving a system $AX = b$, a column operation mixes the unknowns, so elimination on a system uses rows alone.

## A triangular matrix: multiply the diagonal

A triangular matrix has an easy determinant. Take a lower triangular $L$ and expand along row 1, where only $a_{11}$ is not 0.

```figure
tri
Expanding along row 1 leaves a single term: a11 times its cofactor, which comes from the boxed block.
```

$$
\begin{aligned}
|L| &= a_{11} C_{11} + 0 \cdot C_{12} + 0 \cdot C_{13} \\
&= a_{11} \, (-1)^{1+1} \begin{vmatrix} a_{22} & 0 \\ a_{32} & a_{33} \end{vmatrix} \\
&= a_{11} \, (a_{22} a_{33} - 0 \cdot a_{32}) \\
&= a_{11}\, a_{22}\, a_{33}
\end{aligned}
$$

The determinant of a triangular matrix is the product of its diagonal entries. For $n \times n$, each expansion along the first row leaves the diagonal entry times a smaller triangular matrix, until the whole diagonal has been multiplied. An upper triangular $U$ gives the same result: its transpose is lower triangular, with the same diagonal and, by the previous section, the same determinant.

## One example, two ways

Find the determinant of this matrix once by cofactors along row 1, and once by row operations down to a triangle, before looking at the figures:

$$
A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}
$$

```figure
bycof
By cofactors along row 1: three terms, with the sign of C12 boxed. The box at the bottom adds them: det A = −8.
```

Each cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$, where $M_{ij}$ is the minor left after removing row $i$ and column $j$. The boxed term is the one where a sign is easy to lose: $M_{12} = -13$, and $C_{12} = (-1)^{1+2}(-13) = +13$. Taking it as $-13$ gives $-19 - 13 - 2 = -34$, which is wrong.

```figure
byrows
By row operations: each boxed row is the one that changed, with its operation beside it. Two rounds reach a triangle whose diagonal multiplies to det A = −8, the same as by cofactors.
```

Every step adds a multiple of one row to another, with no swap and no scaling, so the triangle at the end has the same determinant as $A$, and the product of its diagonal gives it.

One question on the last step: row 3 is $(0, 1, -11)$ and row 2 is $(0, 1, -3)$. Why is the corner entry $-8$ and not $-11 - 2 = -13$?

> **Answers.**
>
> The operation is $R_3 \to R_3 - R_2$, so each entry of row 2 is subtracted from the entry below it. The last entry is $-11 - (-3) = -11 + 3 = -8$. The 2 belongs to row 1, which this step does not use.

The two methods grow very differently with the size of the matrix. Expansion along a row of an $n \times n$ matrix makes $n$ determinants of size $n - 1$, each of those makes $n - 1$ more, and so on, about $n!$ products in all: 3,628,800 for a 10 by 10 matrix. Elimination needs about $n^3/3$ multiplications, a few hundred for the same matrix. Software finds determinants by elimination. Here it is with only the two operations whose effect is simple to track, swaps and adding multiples:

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

With measured numbers, real code compares with a small tolerance instead of `=== 0`, because rounding rarely leaves an exact 0.

## Rank from the reduced matrix

The triangle at the end of the row operations is also an echelon form of $A$ ([Echelon form, reduced echelon form, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)), so it gives the rank as well. The rank $\rho(A)$, said "rho of A", is the number of non-zero rows of an echelon form, which is the number of pivot columns ([Rank, and telling how many solutions a system has](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). The pivots 1, 1 and $-8$ sit in columns 1, 2 and 3, so $\rho(A) = 3$. A 3 by 3 matrix of rank 3 has **full rank**: every column is a pivot column.

Now change one number. Replace the corner entry $-5$ by $3$, so that row 3 becomes $(3, 4, 3)$, and run the same three operations. Before looking, find the step where the two runs first differ.

```figure
ranks
The same steps on both matrices, with row 3 boxed where the runs differ. With −5 in the corner the diagonal ends 1, 1, −8: three pivots and determinant −8. With 3 the last row becomes all zeros: two pivots, a 0 on the diagonal, and determinant 0.
```

> **Answers.**
>
> The first step already differs: $R_3 \to R_3 - 3R_1$ gives row 3 the entries $(0, 1, -11)$ in one run and $(0, 1, -3)$ in the other. The last step, $R_3 \to R_3 - R_2$, turns the corner into $-8$ or $0$.

With 3 in the corner, row 3 is the sum of rows 1 and 2, $(1, 1, 2) + (2, 3, 1) = (3, 4, 3)$, so it adds nothing new: elimination wipes it out, the rank drops to 2 and the determinant is 0.

The example points at two facts, both proved in the next section:

1. If $\det A \neq 0$, then $\rho(A)$ equals the number of columns: $A$ has full rank.
2. If $\det A \neq 0$, then $A^{-1}$ exists, and $A$ is called **non-singular**. If $\det A = 0$, there is no inverse, and $A$ is called **singular** ([Finding the inverse: the Gauss-Jordan method](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)).

## Full rank exactly when the determinant is not 0

The theorem: an $n \times n$ matrix $A$ has rank $n$ if and only if $\det A \neq 0$.

"If and only if" joins two statements that are true together or false together, so the proof has two directions. Call them

- $p$: $A$ has rank $n$;
- $q$: $\det A \neq 0$.

The proof shows that $p$ gives $q$, then that $q$ gives $p$. Both directions rest on three facts:

1. Elimination with swaps and added multiples alone brings any square matrix to an upper triangular echelon form $U$, whatever its rank. Neither operation changes the rank.
2. Each swap flips the sign and nothing else changes the determinant, so with $s$ swaps $\det A = (-1)^s \det U$, where $s = 0$ if there were none. $U$ is triangular, so $\det U = u_{11} u_{22} \cdots u_{nn}$, where $u_{ii}$ is the $i$-th diagonal entry of $U$.
3. $U$ has rank $n$ exactly when every $u_{ii}$ is non-zero. With $n$ pivots in $n$ columns, each pivot strictly to the right of the one above, pivot $i$ must sit in column $i$, on the diagonal, and a pivot is never 0. With fewer than $n$ pivots, the last row has no pivot, so it is a row of zeros and $u_{nn} = 0$.

```figure
proof
The two shapes U can end in, drawn for n = 3; a star is any number. With a 0 in the corner the last row is all zeros, so the rank is below 3 and the determinant is 0.
```

**$p$ gives $q$.** If $A$ has rank $n$, so does $U$ (fact 1), so every $u_{ii}$ is non-zero (fact 3). A product of non-zero numbers is non-zero, and $(-1)^s$ is $\pm 1$, so $\det A \neq 0$ (fact 2).

**$q$ gives $p$.** If $\det A \neq 0$, the product $u_{11} \cdots u_{nn}$ is not 0 (fact 2), so no $u_{ii}$ is 0. Then $U$ has rank $n$ (fact 3), and so does $A$ (fact 1).

An $n \times n$ matrix has an inverse exactly when it has rank $n$ (week 1, post 11), so the theorem also says that the inverse exists exactly when $\det A \neq 0$. In linear regression this is the condition for the closed form. If one column of the data, a feature, is the sum or a multiple of others, the matrix $X^\top X$ has determinant 0 and no inverse, for the same reason that the corner 3 above gave determinant 0.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\det A$, $\lvert A \rvert$ | "det A" | the determinant of $A$ |
| $R_i \leftrightarrow R_j$ | "swap rows i and j" | exchange two rows |
| $R_i \to R_i + cR_j$ | "row i becomes row i plus c row j" | add a multiple of one row |
| $(-1)^k$ | "minus one to the k" | $1$ if $k$ is even, $-1$ if odd |
| $A^\top$ | "A transpose" | rows written as columns |
| $u_{ii}$ | "u i i" | a diagonal entry of $U$ |
| $\rho(A)$ | "rho of A" | the rank of $A$ |

## What to remember

- Swapping two rows multiplies the determinant by $-1$; after $k$ swaps the factor is $(-1)^k$.
- Adding a multiple of one row to another leaves the determinant unchanged.
- Multiplying a row by $k$ multiplies the determinant by $k$; as a row operation $k$ must not be 0.
- $\det A^\top = \det A$, so every rule for rows holds for columns, and expansion works along any column.
- A triangular matrix has determinant equal to the product of its diagonal. Elimination to a triangle, counting swaps, finds a determinant far faster than expansion.
- An $n \times n$ matrix has rank $n$ if and only if $\det A \neq 0$, and then, and only then, it has an inverse.

## Test yourself

1. $A$ is 3 by 3 with $\det A = 5$. Give the determinant after each change to $A$: (a) swap $R_1$ and $R_3$; (b) $R_2 \to R_2 + 4R_3$; (c) $R_1 \to 3R_1$; (d) swap $R_1$ and $R_2$, then swap $R_2$ and $R_3$.
2. Find the determinant of $\begin{bmatrix} 2 & 1 & 0 \\ 4 & 5 & 3 \\ -2 & 1 & 7 \end{bmatrix}$ by row operations, then say its rank.
3. Find the error: "To get a 1 in the corner of $\begin{bmatrix} 2 & 4 \\ 1 & 3 \end{bmatrix}$ I divided $R_1$ by 2, giving $\begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}$. Then $R_2 \to R_2 - R_1$ gives $\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, so the determinant is 1."
4. $A$ is 3 by 3 with $\det A = 2$. What is $\det(3A)$? (Multiplying a matrix by 3 multiplies every row by 3.)
5. Build a 3 by 3 matrix with no zero entries whose determinant is 0, and give its rank. Then sketch the two rows of $\begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix}$ as arrows, and give the determinant before and after swapping them.
6. From week 1: does $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ have an inverse? Answer from its determinant, then say what Gauss-Jordan elimination would show.

> **Answers.**
>
> 1. (a) $-5$: one swap. (b) $5$: adding a multiple changes nothing. (c) $15$: one row times 3. (d) $5$: two swaps, $(-1)^2 = 1$.
> 2. $R_2 \to R_2 - 2R_1$ gives $(0, 3, 3)$; $R_3 \to R_3 + R_1$ gives $(0, 2, 7)$; $R_3 \to R_3 - \tfrac23 R_2$ gives $(0, 0, 5)$. No swaps and no scaling, so the determinant is $2 \times 3 \times 5 = 30$. By cofactors along row 1: $2(35 - 3) - 1(28 + 6) + 0$, which is $64 - 34 = 30$. The determinant is not 0, so the rank is 3.
> 3. Dividing $R_1$ by 2 halves the determinant, so the 1 at the end is half the true value. Multiplied back by 2 it gives 2, which agrees with $2 \times 3 - 4 \times 1 = 2$.
> 4. Each of the three rows is multiplied by 3, and each multiplies the determinant by 3: $3^3 \times 2 = 54$. In general $\det(kA) = k^n \det A$ for an $n \times n$ matrix.
> 5. One way: rows $(1, 2, 3)$, $(2, 1, 1)$ and their sum $(3, 3, 4)$. Elimination turns the third row into zeros, so the rank is 2. The rows $(2, 0)$ and $(1, 1)$: turning from the first to the second is anticlockwise, and the determinant is $2 \times 1 - 0 \times 1 = 2$. After the swap it is $1 \times 0 - 1 \times 2 = -2$: the same parallelogram, turned the other way.
> 6. No: $1 \times 4 - 2 \times 2 = 0$, so the matrix is singular. In Gauss-Jordan elimination on $[A \mid I]$, the step $R_2 \to R_2 - 2R_1$ turns the left half of row 2 into zeros, so the left side can never become $I$.

## Figures

```html figure=swap
<svg viewBox="0 0 300 266" role="img" aria-label="Two panels. Before: rows R1 = (1, 2) and R2 = (3, 4) drawn as arrows make a parallelogram of area 2; turning from R1 to R2 is clockwise, and the determinant is 4 minus 6, minus 2. After swapping the rows: the same parallelogram, but turning from the new R1 to the new R2 is anticlockwise, and the determinant is 6 minus 4, plus 2.">
  <style>.swap-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .swap-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .swap-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="swap-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="swap-area" d="M24.0 112.0 L40.0 80.0 L88.0 16.0 L72.0 48.0 Z"/>
  <path class="fig-line" d="M24.0 112.0 L40.0 80.0" marker-end="url(#swap-arrow)"/>
  <path class="fig-line" d="M24.0 112.0 L72.0 48.0" marker-end="url(#swap-arrow)"/>
  <text class="fig-note" x="32.0" y="84.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="80.0" y="52.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 12 H150 V50 H155 M203 12 H208 V50 H203"/>
  <text class="fig-text" x="173" y="27" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="27" text-anchor="end">2</text>
  <text class="fig-text" x="173" y="43" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="43" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="27">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="43">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="152" y="73">det = 4 − 6 = −2</text>
  <text class="fig-note" x="152" y="98">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="114">clockwise</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">swap R<tspan dy="3">1</tspan><tspan dy="-3"> and R</tspan><tspan dy="3">2</tspan></text>
  <path class="swap-new" d="M24.0 250.0 L72.0 186.0 L88.0 154.0 L40.0 218.0 Z"/>
  <path class="fig-line" d="M24.0 250.0 L72.0 186.0" marker-end="url(#swap-arrow)"/>
  <path class="fig-line" d="M24.0 250.0 L40.0 218.0" marker-end="url(#swap-arrow)"/>
  <text class="fig-note" x="80.0" y="190.0" text-anchor="start">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="32.0" y="222.0" text-anchor="end">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 150 H150 V188 H155 M203 150 H208 V188 H203"/>
  <text class="fig-text" x="173" y="165" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="165" text-anchor="end">4</text>
  <text class="fig-text" x="173" y="181" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="181" text-anchor="end">2</text>
  <text class="fig-note" x="214" y="165">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="181">R<tspan dy="3">2</tspan></text>
  <rect class="swap-box" x="146" y="196" width="146" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="211">det = 6 − 4 = 2</text>
  <text class="fig-note" x="152" y="236">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="252">anticlockwise</text>
</svg>
```

```html figure=shear
<svg viewBox="0 0 300 300" role="img" aria-label="Two panels. Before: rows R1 = (1, 3) and R2 = (2, 4) make a parallelogram, determinant 4 minus 6, minus 2. After R2 minus 2 R1: R2 becomes (0, minus 2). Its tip slides along a dotted line parallel to R1, so the parallelogram keeps its base and its height, and the determinant is still minus 2.">
  <style>.shear-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .shear-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .shear-old { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .shear-slide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 1 3; } .shear-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="shear-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="shear-area" d="M24.0 107.0 L37.0 68.0 L63.0 16.0 L50.0 55.0 Z"/>
  <path class="fig-line" d="M24.0 107.0 L37.0 68.0" marker-end="url(#shear-arrow)"/>
  <path class="fig-line" d="M24.0 107.0 L50.0 55.0" marker-end="url(#shear-arrow)"/>
  <text class="fig-note" x="29.0" y="72.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="58.0" y="59.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 12 H150 V50 H155 M203 12 H208 V50 H203"/>
  <text class="fig-text" x="173" y="27" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="27" text-anchor="end">3</text>
  <text class="fig-text" x="173" y="43" text-anchor="end">2</text>
  <text class="fig-text" x="197" y="43" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="27">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="43">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="152" y="73">det = 4 − 6 = −2</text>
  <text class="fig-note" x="152" y="98">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="114">clockwise</text>
  <path class="fig-line" d="M8 141 H292"/>
  <text class="fig-text" x="8" y="159">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <path class="shear-new" d="M24.0 262.0 L37.0 223.0 L37.0 249.0 L24.0 288.0 Z"/>
  <path class="shear-old" d="M24.0 262.0 L37.0 223.0 L63.0 171.0 L50.0 210.0 Z"/>
  <path class="shear-slide" d="M50.0 210.0 L24.0 288.0"/>
  <path class="shear-slide" d="M63.0 171.0 L37.0 249.0"/>
  <path class="fig-line" d="M24.0 262.0 L37.0 223.0" marker-end="url(#shear-arrow)"/>
  <path class="fig-line" d="M24.0 262.0 L24.0 288.0" marker-end="url(#shear-arrow)"/>
  <text class="fig-note" x="29.0" y="227.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="32.0" y="292.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 167 H150 V205 H155 M203 167 H208 V205 H203"/>
  <text class="fig-text" x="173" y="182" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="182" text-anchor="end">3</text>
  <text class="fig-text" x="173" y="198" text-anchor="end">0</text>
  <text class="fig-text" x="197" y="198" text-anchor="end">−2</text>
  <text class="fig-note" x="214" y="182">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="198">R<tspan dy="3">2</tspan></text>
  <rect class="shear-box" x="146" y="213" width="146" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="228">det = −2 − 0 = −2</text>
  <text class="fig-note" x="152" y="253">same base R<tspan dy="3">1</tspan><tspan dy="-3">,</tspan></text>
  <text class="fig-note" x="152" y="269">same height</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 266" role="img" aria-label="Two panels. Before: rows R1 = (1, 2) and R2 = (3, 4), determinant minus 2. After multiplying R1 by 2: R1 = (2, 4), the parallelogram is twice as long along R1 with the same height, and the determinant is 8 minus 12, minus 4, twice the old value.">
  <style>.scale-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .scale-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .scale-old { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .scale-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="scale-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="scale-area" d="M24.0 112.0 L36.0 88.0 L72.0 40.0 L60.0 64.0 Z"/>
  <path class="fig-line" d="M24.0 112.0 L36.0 88.0" marker-end="url(#scale-arrow)"/>
  <path class="fig-line" d="M24.0 112.0 L60.0 64.0" marker-end="url(#scale-arrow)"/>
  <text class="fig-note" x="28.0" y="92.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="68.0" y="68.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 12 H150 V50 H155 M203 12 H208 V50 H203"/>
  <text class="fig-text" x="173" y="27" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="27" text-anchor="end">2</text>
  <text class="fig-text" x="173" y="43" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="43" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="27">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="43">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="152" y="73">det = 4 − 6 = −2</text>
  <text class="fig-note" x="152" y="98">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="114">clockwise</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">R<tspan dy="3">1</tspan><tspan dy="-3"> times 2</tspan></text>
  <path class="scale-new" d="M24.0 250.0 L48.0 202.0 L84.0 154.0 L60.0 202.0 Z"/>
  <path class="scale-old" d="M24.0 250.0 L36.0 226.0 L72.0 178.0 L60.0 202.0 Z"/>
  <path class="fig-line" d="M24.0 250.0 L48.0 202.0" marker-end="url(#scale-arrow)"/>
  <path class="fig-line" d="M24.0 250.0 L60.0 202.0" marker-end="url(#scale-arrow)"/>
  <text class="fig-note" x="40.0" y="206.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="68.0" y="206.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 150 H150 V188 H155 M203 150 H208 V188 H203"/>
  <text class="fig-text" x="173" y="165" text-anchor="end">2</text>
  <text class="fig-text" x="197" y="165" text-anchor="end">4</text>
  <text class="fig-text" x="173" y="181" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="181" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="165">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="181">R<tspan dy="3">2</tspan></text>
  <rect class="scale-box" x="146" y="196" width="146" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="211">det = 8 − 12 = −4</text>
  <text class="fig-note" x="152" y="236">R<tspan dy="3">1</tspan><tspan dy="-3"> twice as long,</tspan></text>
  <text class="fig-note" x="152" y="252">same height</text>
</svg>
```

```html figure=tri
<svg viewBox="0 0 300 96" role="img" aria-label="The lower triangular matrix L with rows a11, 0, 0; a21, a22, 0; a31, a32, a33. Expanding along row 1, only a11 is not 0. Its minor is what is left after row 1 and column 1 are removed: the boxed 2 by 2 block a22, 0; a32, a33.">
  <style>.tri-box { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="tri-box" x="101" y="41" width="62" height="34" rx="4" pointer-events="none"/>
  <text class="fig-text" x="52" y="53" text-anchor="end">L =</text>
  <path class="fig-line" d="M65 22 H60 V76 H65 M167 22 H172 V76 H167"/>
  <text class="fig-text" x="93" y="37" text-anchor="end">a<tspan dy="3">11</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="127" y="37" text-anchor="end">0</text>
  <text class="fig-note" x="161" y="37" text-anchor="end">0</text>
  <text class="fig-note" x="93" y="53" text-anchor="end">a<tspan dy="3">21</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="127" y="53" text-anchor="end">a<tspan dy="3">22</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="161" y="53" text-anchor="end">0</text>
  <text class="fig-note" x="93" y="69" text-anchor="end">a<tspan dy="3">31</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="127" y="69" text-anchor="end">a<tspan dy="3">32</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="161" y="69" text-anchor="end">a<tspan dy="3">33</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="12">grey: left out of the minor</text>
  <text class="fig-note" x="184" y="37">a<tspan dy="3">11</tspan><tspan dy="-3">: multiplier</tspan></text>
  <text class="fig-note" x="184" y="53">the minor of</text>
  <text class="fig-note" x="184" y="69">a<tspan dy="3">11</tspan><tspan dy="-3"></tspan>, boxed</text>
</svg>
```

```html figure=bycof
<svg viewBox="0 0 300 184" role="img" aria-label="The matrix A with rows 1, 1, 2; 2, 3, 1; 3, 4, minus 5, expanded by cofactors along row 1. C11 is plus (minus 15 minus 4), so 1 times C11 is minus 19. C12 is minus (minus 10 minus 3), so 1 times C12 is plus 13; this term is boxed. C13 is plus (8 minus 9), so 2 times C13 is minus 2. The sum, minus 19 plus 13 minus 2, is det A equals minus 8.">
  <style>.bycof-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="32" y="39" text-anchor="end">A =</text>
  <path class="fig-line" d="M45 8 H40 V62 H45 M117 8 H122 V62 H117"/>
  <text class="fig-text" x="63" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="87" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="23" text-anchor="end">2</text>
  <text class="fig-text" x="63" y="39" text-anchor="end">2</text>
  <text class="fig-text" x="87" y="39" text-anchor="end">3</text>
  <text class="fig-text" x="111" y="39" text-anchor="end">1</text>
  <text class="fig-text" x="63" y="55" text-anchor="end">3</text>
  <text class="fig-text" x="87" y="55" text-anchor="end">4</text>
  <text class="fig-text" x="111" y="55" text-anchor="end">−5</text>
  <path class="fig-line" d="M8 72 H292"/>
  <rect class="bycof-box" x="4" y="102" width="292" height="20" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="92">C<tspan dy="3">11</tspan><tspan dy="-3"> = +(−15 − 4)</tspan></text>
  <text class="fig-text" x="170" y="92">1 · C<tspan dy="3">11</tspan><tspan dy="-3"> = −19</tspan></text>
  <text class="fig-note" x="8" y="116">C<tspan dy="3">12</tspan><tspan dy="-3"> = −(−10 − 3)</tspan></text>
  <text class="fig-text" x="170" y="116">1 · C<tspan dy="3">12</tspan><tspan dy="-3"> = +13</tspan></text>
  <text class="fig-note" x="8" y="140">C<tspan dy="3">13</tspan><tspan dy="-3"> = +(8 − 9)</tspan></text>
  <text class="fig-text" x="170" y="140">2 · C<tspan dy="3">13</tspan><tspan dy="-3"> = −2</tspan></text>
  <rect class="bycof-box" x="4" y="152" width="292" height="24" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="168">−19 + 13 − 2</text>
  <text class="fig-text" x="170" y="168">det A = −8</text>
</svg>
```

```html figure=byrows
<svg viewBox="0 0 300 230" role="img" aria-label="Elimination on A, one step under another. A has rows 1, 1, 2; 2, 3, 1; 3, 4, minus 5. After R2 minus 2 R1 and R3 minus 3 R1, rows 2 and 3, boxed, are 0, 1, minus 3 and 0, 1, minus 11. After R3 minus R2, row 3, boxed, is 0, 0, minus 8. The diagonal 1 times 1 times minus 8 gives det A equals minus 8.">
  <style>.byrows-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="32" y="39" text-anchor="end">A =</text>
  <path class="fig-line" d="M45 8 H40 V62 H45 M117 8 H122 V62 H117"/>
  <text class="fig-text" x="63" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="87" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="23" text-anchor="end">2</text>
  <text class="fig-text" x="63" y="39" text-anchor="end">2</text>
  <text class="fig-text" x="87" y="39" text-anchor="end">3</text>
  <text class="fig-text" x="111" y="39" text-anchor="end">1</text>
  <text class="fig-text" x="63" y="55" text-anchor="end">3</text>
  <text class="fig-text" x="87" y="55" text-anchor="end">4</text>
  <text class="fig-text" x="111" y="55" text-anchor="end">−5</text>
  <rect class="byrows-box" x="43" y="91" width="76" height="32" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M45 72 H40 V126 H45 M117 72 H122 V126 H117"/>
  <text class="fig-note" x="63" y="87" text-anchor="end">1</text>
  <text class="fig-note" x="87" y="87" text-anchor="end">1</text>
  <text class="fig-note" x="111" y="87" text-anchor="end">2</text>
  <text class="fig-text" x="63" y="103" text-anchor="end">0</text>
  <text class="fig-text" x="87" y="103" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="103" text-anchor="end">−3</text>
  <text class="fig-text" x="63" y="119" text-anchor="end">0</text>
  <text class="fig-text" x="87" y="119" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="119" text-anchor="end">−11</text>
  <text class="fig-note" x="134" y="103">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="134" y="119">R<tspan dy="3">3</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="byrows-box" x="43" y="171" width="76" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M45 136 H40 V190 H45 M117 136 H122 V190 H117"/>
  <text class="fig-note" x="63" y="151" text-anchor="end">1</text>
  <text class="fig-note" x="87" y="151" text-anchor="end">1</text>
  <text class="fig-note" x="111" y="151" text-anchor="end">2</text>
  <text class="fig-note" x="63" y="167" text-anchor="end">0</text>
  <text class="fig-note" x="87" y="167" text-anchor="end">1</text>
  <text class="fig-note" x="111" y="167" text-anchor="end">−3</text>
  <text class="fig-text" x="63" y="183" text-anchor="end">0</text>
  <text class="fig-text" x="87" y="183" text-anchor="end">0</text>
  <text class="fig-text" x="111" y="183" text-anchor="end">−8</text>
  <text class="fig-note" x="134" y="183">R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="byrows-box" x="4" y="198" width="292" height="24" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="214">diagonal: 1 × 1 × (−8)</text>
  <text class="fig-text" x="180" y="214">det A = −8</text>
</svg>
```

```html figure=ranks
<svg viewBox="0 0 300 250" role="img" aria-label="The same row operations on two matrices side by side, one with corner entry minus 5 and one with corner entry 3. After R2 minus 2 R1 and R3 minus 3 R1, both have rows 1, 1, 2 and 0, 1, minus 3; row 3, boxed, is 0, 1, minus 11 on the left and 0, 1, minus 3 on the right. After R3 minus R2 the left ends with rows 1, 1, 2; 0, 1, minus 3; 0, 0, minus 8: three pivots, rank 3, determinant minus 8. The right ends with rows 1, 1, 2; 0, 1, minus 3; 0, 0, 0: two pivots, rank 2, a 0 on the diagonal, determinant 0.">
  <style>.ranks-row { fill: var(--surface); stroke: var(--accent); } .ranks-piv { fill: none; stroke: var(--accent); } .ranks-zero { fill: var(--surface); stroke: var(--accent); stroke-dasharray: 3 2; }</style>
  <path class="fig-line" d="M150 8 V26 M150 48 V110 M150 128 V246"/>
  <text class="fig-note" x="8" y="18">corner entry −5</text>
  <text class="fig-note" x="158" y="18">corner entry 3</text>
  <text class="fig-note" x="150" y="40" text-anchor="middle">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan><tspan dy="-3">, </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="ranks-row" x="35" y="83" width="76" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-row" x="185" y="83" width="76" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M37 48 H32 V102 H37 M109 48 H114 V102 H109"/>
  <text class="fig-note" x="55" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="79" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="63" text-anchor="end">2</text>
  <text class="fig-note" x="55" y="79" text-anchor="end">0</text>
  <text class="fig-note" x="79" y="79" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="79" text-anchor="end">−3</text>
  <text class="fig-text" x="55" y="95" text-anchor="end">0</text>
  <text class="fig-text" x="79" y="95" text-anchor="end">1</text>
  <text class="fig-text" x="103" y="95" text-anchor="end">−11</text>
  <path class="fig-line" d="M187 48 H182 V102 H187 M259 48 H264 V102 H259"/>
  <text class="fig-note" x="205" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="229" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="253" y="63" text-anchor="end">2</text>
  <text class="fig-note" x="205" y="79" text-anchor="end">0</text>
  <text class="fig-note" x="229" y="79" text-anchor="end">1</text>
  <text class="fig-note" x="253" y="79" text-anchor="end">−3</text>
  <text class="fig-text" x="205" y="95" text-anchor="end">0</text>
  <text class="fig-text" x="229" y="95" text-anchor="end">1</text>
  <text class="fig-text" x="253" y="95" text-anchor="end">−3</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="ranks-piv" x="37" y="133" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="61" y="149" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="85" y="165" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="187" y="133" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="211" y="149" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-zero" x="235" y="165" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M37 130 H32 V184 H37 M109 130 H114 V184 H109"/>
  <text class="fig-text" x="55" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="79" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="103" y="145" text-anchor="end">2</text>
  <text class="fig-text" x="55" y="161" text-anchor="end">0</text>
  <text class="fig-text" x="79" y="161" text-anchor="end">1</text>
  <text class="fig-text" x="103" y="161" text-anchor="end">−3</text>
  <text class="fig-text" x="55" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="79" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="103" y="177" text-anchor="end">−8</text>
  <path class="fig-line" d="M187 130 H182 V184 H187 M259 130 H264 V184 H259"/>
  <text class="fig-text" x="205" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="229" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="253" y="145" text-anchor="end">2</text>
  <text class="fig-text" x="205" y="161" text-anchor="end">0</text>
  <text class="fig-text" x="229" y="161" text-anchor="end">1</text>
  <text class="fig-text" x="253" y="161" text-anchor="end">−3</text>
  <text class="fig-text" x="205" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="229" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="253" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="8" y="206">3 pivots: rank 3</text>
  <text class="fig-note" x="8" y="224">det = 1 · 1 · (−8)</text>
  <text class="fig-text" x="8" y="242">= −8</text>
  <text class="fig-text" x="158" y="206">2 pivots: rank 2</text>
  <text class="fig-note" x="158" y="224">det = 1 · 1 · 0</text>
  <text class="fig-text" x="158" y="242">= 0</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 150" role="img" aria-label="Two upper triangular matrices U, drawn for n equals 3, a star standing for any number. Left: every diagonal entry u11, u22, u33 is a boxed pivot and not 0, so there are 3 pivots, rank 3, and the determinant is not 0. Right: u11 and u22 are pivots but the corner u33 is 0, so the last row is all zeros, the rank is below 3, and the determinant is 0.">
  <style>.proof-piv { fill: none; stroke: var(--accent); } .proof-zero { fill: var(--surface); stroke: var(--accent); stroke-dasharray: 3 2; }</style>
  <path class="fig-line" d="M150 8 V142"/>
  <text class="fig-note" x="8" y="18">every u<tspan dy="3">ii</tspan><tspan dy="-3"> not 0</tspan></text>
  <text class="fig-note" x="158" y="18">u<tspan dy="3">33</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="proof-piv" x="35" y="31" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="63" y="47" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="91" y="63" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="185" y="31" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="213" y="47" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-zero" x="241" y="63" width="26" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M35 28 H30 V82 H35 M117 28 H122 V82 H117"/>
  <text class="fig-text" x="58" y="43" text-anchor="end">u<tspan dy="3">11</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="86" y="43" text-anchor="end">*</text>
  <text class="fig-note" x="114" y="43" text-anchor="end">*</text>
  <text class="fig-text" x="58" y="59" text-anchor="end">0</text>
  <text class="fig-text" x="86" y="59" text-anchor="end">u<tspan dy="3">22</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="114" y="59" text-anchor="end">*</text>
  <text class="fig-text" x="58" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="86" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="114" y="75" text-anchor="end">u<tspan dy="3">33</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M185 28 H180 V82 H185 M267 28 H272 V82 H267"/>
  <text class="fig-text" x="208" y="43" text-anchor="end">u<tspan dy="3">11</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="43" text-anchor="end">*</text>
  <text class="fig-note" x="264" y="43" text-anchor="end">*</text>
  <text class="fig-text" x="208" y="59" text-anchor="end">0</text>
  <text class="fig-text" x="236" y="59" text-anchor="end">u<tspan dy="3">22</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="264" y="59" text-anchor="end">*</text>
  <text class="fig-text" x="208" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="236" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="264" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="8" y="106">3 pivots: rank 3</text>
  <text class="fig-text" x="8" y="124">det not 0</text>
  <text class="fig-note" x="158" y="106">last row all 0</text>
  <text class="fig-text" x="158" y="124">rank below 3</text>
  <text class="fig-text" x="158" y="142">det = 0</text>
</svg>
```
