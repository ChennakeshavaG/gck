---
title: "[Draft] Finding the inverse: the Gauss-Jordan method"
date: 2026-10-25
description: "What the inverse of a square matrix is, which matrices have one, and how row operations on the matrix written beside the identity turn the identity into the inverse, or show that there is none."
---

The inverse of a square matrix $A$ is the matrix $A^{-1}$ that undoes it, as $\tfrac12$ undoes a multiplication by 2. Machine learning has needed one already: the closed form solution of linear regression is $\theta = (X^T X)^{-1} X^T y$, and its inverse was found with a formula that works only for 2 × 2 matrices ([The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The Gauss-Jordan method finds the inverse of a square matrix of any size with the three row operations of [post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), and the same run shows when there is no inverse.

## Gauss-Jordan: elimination carried on to the identity

Gaussian elimination ([post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)) uses row operations to make the entries below each pivot zero, which reaches an echelon form. **Gauss-Jordan elimination** carries on from there: it also makes the entries above each pivot zero and turns each pivot into 1, which reaches the reduced row echelon form of [post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). The **Gauss-Jordan method** for the inverse is one use of it: write the identity matrix $I$ beside $A$, do every row operation on both halves, and stop when the left half is $I$.

$$
[\,A \mid I\,] \;\longrightarrow\; [\,I \mid A^{-1}\,]
$$

## The identity matrix

The **identity matrix** $I_n$, said "I n", is the $n \times n$ matrix with 1 on the diagonal (top left to bottom right) and 0 everywhere else. The small $n$ gives its size:

$$
I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad
I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

Multiplying by the identity changes nothing: $A I_n = I_n A = A$ for any $n \times n$ matrix $A$, as $1 \cdot a = a$ for a number. The identity is always square.

## What an inverse is

For a number $a$, the reciprocal $a^{-1} = \tfrac{1}{a}$ is the number that multiplies $a$ to give 1: $2 \cdot \tfrac12 = 1$. The number 0 has no reciprocal, because $0 \cdot x = 0$ for every $x$, never 1. The inverse of a matrix is the matrix that multiplies $A$ to give the identity.

In the linear regression post, five deliveries gave this matrix and its inverse:

$$
\begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}
\begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}
= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

The top left entry of the product is $5 \cdot 1.1 + 15 \cdot (-0.3) = 5.5 - 4.5 = 1$; the other three work the same way.

The definition has three parts. A matrix $A$ is **invertible**, or **non-singular**, when all three hold:

- (a) $A$ is square, $n \times n$;
- (b) there is an $n \times n$ matrix $A^{-1}$, said "A inverse";
- (c) $A A^{-1} = I_n$ and $A^{-1} A = I_n$.

A matrix with no inverse is **singular**. Each condition rules something out:

- (a) A matrix that is not square has no inverse. The 2 × 3 matrix with rows $(1, 0, 0)$ and $(0, 1, 0)$, times the 3 × 2 matrix with rows $(1, 0)$, $(0, 1)$, $(0, 0)$, gives $I_2$; in the other order the product has a 0 in its bottom right corner, so it is not $I_3$. No other pair works either: each row of the 3 × 3 product is made from the 2 rows of the 2 × 3 matrix, so the product has at most 2 pivots, never the 3 of $I_3$.
- (b) is what makes both products in (c), $A A^{-1}$ and $A^{-1} A$, defined and $n \times n$.
- (c) A square matrix can still fail. The matrix with rows $(1, 2)$ and $(2, 4)$ has a second row twice its first, so any product with it on the left has the same pattern:

$$
\begin{aligned}
&\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}
\begin{bmatrix} p & q \\ r & s \end{bmatrix} \\[4pt]
&= \begin{bmatrix} p + 2r & q + 2s \\ 2(p + 2r) & 2(q + 2s) \end{bmatrix}
\end{aligned}
$$

The rows of $I_2$, $(1, 0)$ and $(0, 1)$, are not multiples of each other, so no choice of $p, q, r, s$ gives $I_2$.

For square matrices one product is enough: if $AB = I_n$, then $BA = I_n$ as well, a theorem of linear algebra.

### The 2 × 2 case

For a 2 × 2 matrix the inverse can be found by hand. Swap the two diagonal entries and change the sign of the other two, then multiply:

$$
\begin{aligned}
A &= \begin{bmatrix} a & b \\ c & d \end{bmatrix}, \qquad
B = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\[4pt]
AB &= \begin{bmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da \end{bmatrix} \\[4pt]
&= (ad - bc)\, I_2
\end{aligned}
$$

The two entries off the diagonal cancel to 0. When the number $ad - bc$ is not zero, dividing $B$ by it gives the inverse:

$$
A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

$ad - bc$ is the **determinant** of $A$, written $\det A$. For the deliveries matrix it is $5 \cdot 55 - 15 \cdot 15 = 50$, and for the matrix with rows $(1, 2)$ and $(2, 4)$ it is $4 - 4 = 0$, which is why that one has no inverse. Determinants of larger matrices are the subject of week 4 ([The determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/)).

## Which matrices have an inverse

Three tests decide whether a square $n \times n$ matrix $A$ has an inverse. They always agree, so any one of them is enough:

1. $\det A \neq 0$;
2. the number of pivot columns of $A$ equals the number of unknowns, $n$;
3. every column of $A$ is a pivot column, so no column is free.

A pivot column holds a pivot once the matrix is in echelon form ([post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)). Since $A$ has $n$ columns, tests 2 and 3 are one statement: the rank is full, $\rho(A) = n$ ([post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). Week 4 shows that test 1 agrees ([What row operations do to a determinant, and full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)).

The reason for test 3 is short. If some column had no pivot, its unknown would be free, and the system $A x = 0$ would have a solution other than $x = 0$ ([post 10](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)). If $A^{-1}$ existed, multiplying $A x = 0$ by it would give $x = A^{-1} 0 = 0$, the only solution. Both cannot hold, so a free column means no inverse.

Most square matrices have an inverse. A matrix has none only when its determinant is exactly 0 (for a 2 × 2 matrix, $ad = bc$ exactly), and a matrix with random entries almost never meets that condition. The ones without an inverse are special: one of their rows can be made from the others.

## The method: A beside I

The Gauss-Jordan method, for an $n \times n$ matrix $A$:

1. Write $[\,A \mid I_n\,]$: $A$ on the left of a vertical line, $I_n$ on the right.
2. Work column by column. Make the pivot of the column 1, then make every other entry of the column 0, above and below the pivot. If the pivot position holds 0, swap in a row from below that has a non-zero entry there.
3. Apply every row operation to the whole row, on both sides of the line.
4. If the left half becomes $I_n$, the right half is $A^{-1}$. If the pivot position and every entry below it are 0, the column has no pivot and $A$ has no inverse (carried on, the left half ends with a row of zeros).

The order of the operations can vary. The figure shows another common order: clear below the diagonal first, then above it, and divide each row by its diagonal entry last.

```figure
path
The left half on its way to the identity, in the order that clears below the diagonal first. Each boxed 0 is the entry just cleared; grey squares are any numbers.
```

Every order ends at the same inverse, because a matrix has only one.

## A full example

Find the inverse of

$$
A = \begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 5 \end{bmatrix}
$$

if it exists. Before looking at the panels, write $[\,A \mid I_3\,]$ and decide which two row operations make the 2 and the $-1$ under the first pivot zero.

```figure
gja
Column 1. The ringed 1 is the pivot. Each label gives the new boxed row: in step 1, R2 − 2R1 replaces R2, on both sides of the line at once.
```

The first column is now that of $I_3$. The pivot of column 2 is $-1$, so the next step makes it 1 before using it.

```figure
gjb
Column 2. Multiplying R2 by −1 makes its pivot 1; then the pivot clears the entries above and below it.
```

```figure
gjc
Column 3. Its pivot is already 1, so two steps clear the entries above it. The left half is now the identity, and the boxed right half is the inverse.
```

$$
A^{-1} = \begin{bmatrix} 0 & 1 & 1 \\ 5 & -3 & -1 \\ -3 & 2 & 1 \end{bmatrix}
$$

One question on step 3: multiplying a row by $-1$ is allowed, and multiplying it by 0 is not. Why?

> **Answers.**
>
> Multiplying by $-1$ can be undone, by multiplying by $-1$ again, so no information is lost and the rows keep the same solutions. Multiplying by 0 turns the row into zeros, and the equation it stood for cannot be brought back.

## Why the right half becomes the inverse

The columns of $I_n$ are written $e_1, e_2, \dots, e_n$, said "e one", "e two": $e_1$ has 1 in the first place and 0 elsewhere. Since $A A^{-1} = I_n$, column $i$ of $A^{-1}$, call it $c_i$, is the vector with $A c_i = e_i$. So finding the inverse means solving $n$ systems, $A x = e_1$ to $A x = e_n$, and putting their solutions side by side.

Elimination solves $A x = e_1$ by reducing $[\,A \mid e_1\,]$ until the left half is $I_n$. The last matrix then reads $I_n x = c_1$, which is $x = c_1$.

```figure
cols
Panel 1 solves one of the three systems, with only the first column of I beside A. The same seven steps give the first column of the inverse. Panel 2 checks it: A times that column is e1.
```

The row operations are chosen by looking at the left half only, so they are the same for all $n$ systems. Writing all of $I_n$ on the right solves the $n$ systems in one run, and the right half ends as $c_1, \dots, c_n$ side by side, which is $A^{-1}$. The full check is the product:

$$
\begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 5 \end{bmatrix}
\begin{bmatrix} 0 & 1 & 1 \\ 5 & -3 & -1 \\ -3 & 2 & 1 \end{bmatrix}
= I_3
$$

Each entry is a row of $A$ times a column of $A^{-1}$; for example row 3 times column 3 is $-1 - 3 + 5 = 1$, and row 1 times column 2 is $1 + 3 - 4 = 0$.

Once $A^{-1}$ is known, it solves $A x = b$ for any right side $b$: multiplying both sides by $A^{-1}$ gives $x = A^{-1} b$. For $b = (-2, -6, 7)$:

$$
\begin{aligned}
x = A^{-1} b &= \begin{bmatrix} 0 - 6 + 7 \\ -10 + 18 - 7 \\ 6 - 12 + 7 \end{bmatrix} \\[4pt]
&= \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}
\end{aligned}
$$

This is the shape of the regression formula $\theta = (X^T X)^{-1} X^T y$. Numerical libraries solve such a system by elimination without forming the inverse, which takes less work and loses less to rounding.

## A matrix with no inverse

The matrix $B$ is $A$ with one entry changed: the bottom right 5 becomes 4.

$$
B = \begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 4 \end{bmatrix}
$$

Run steps 1 to 5 of the example on $[\,B \mid I_3\,]$ before looking. At which step does a changed row first come out different from the run on $A$, and what is in the last row after step 5?

```figure
pair
After the same five steps, A has a pivot 1 at the bottom of column 3, and B has 0 there, with nothing below it to swap in. The right halves are the same.
```

The run differs from step 2 on, where row 3 becomes $(0, 2, 2)$ in place of $(0, 2, 3)$, but the difference decides the case only at step 5: the third diagonal entry should be 1 and is 0. Column 3 has no pivot, so $\rho(B) = 2$ and $B$ has no inverse. Row operations never change the rank, and $I_3$ has rank 3, so no further steps can reach it.

Read with the first column on the right, the last row is the equation $0 = -3$ of the system $B x = e_1$, which no $x$ satisfies, so there is no first column for an inverse. The zero row comes from $B$ itself: row 3 is 3 times row 1 minus 2 times row 2, since $3(1, -1, -2) - 2(2, -3, -5)$ is $(-1, 3, 4)$.

| Test | $A$ | $B$ |
| --- | --- | --- |
| $\det$ | $-1$ | $0$ |
| pivot columns | 3 of 3 | 2 of 3 |
| every column a pivot column | yes | no |
| inverse | exists | none |

## Your turn: the matrix from linear regression

The deliveries matrix of the regression post was inverted there with the 2 × 2 formula. Gauss-Jordan reaches the same inverse. Steps 1 and 2 are done; finish steps 3 and 4, then compare the right half with the inverse at the top of the post.

```figure
fade
Two steps clear the 15 and make the first pivot 1. Steps 3 and 4 are left to you: make the second pivot 1, then clear the 3 above it.
```

> **Answers.**
>
> Step 3, $R_2 \div 10$: the second row becomes $(0, 1 \mid -0.3, 0.1)$. Step 4, $R_1 - 3R_2$: the first row becomes $(1, 0 \mid 0.2 + 0.9, 0 - 0.3)$, which is $(1, 0 \mid 1.1, -0.3)$. The right half is the inverse from the formula.

## The method as code

The method is a loop over the columns with three moves inside: pick a pivot, make it 1, clear the rest of its column. A matrix is an array of rows.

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

The last result shows floating point rounding. For that reason library code picks the largest entry in a column as its pivot and treats a very small one as zero.

## Using the determinant instead

The determinant alone tells whether an inverse exists ($\det A \neq 0$, test 1), but beyond the 2 × 2 formula it does not give the entries. The Gauss-Jordan method does both jobs in one run: it finds the inverse when there is one, and reaches a column with no pivot when there is none, as it did for $B$.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $I_n$ | "I n" | the $n \times n$ identity matrix |
| $A^{-1}$ | "A inverse" | the matrix with $A A^{-1} = A^{-1} A = I_n$ |
| $[\,A \mid I_n\,]$ | "A augmented with I" | $A$ with $I_n$ written to its right |
| $e_i$ | "e i" | column $i$ of $I_n$ |
| $c_i$ | "c i" | column $i$ of $A^{-1}$, the solution of $A x = e_i$ |
| $\det A$ | "determinant of A" | a number that is 0 exactly when $A$ has no inverse |
| $\rho(A)$ | "rho of A" | the rank: the number of pivot columns |
| $R_1, R_2, R_3$ | "row one" | the rows of the matrix being reduced |

## What to remember

- The inverse $A^{-1}$ of a square matrix $A$ is the matrix with $A A^{-1} = A^{-1} A = I_n$. Only square matrices can have one.
- A square matrix has an inverse exactly when $\det A \neq 0$, which is the same as every column being a pivot column, or $\rho(A) = n$.
- Most square matrices have an inverse; those without one have a row that can be made from the others.
- The Gauss-Jordan method: write $[\,A \mid I_n\,]$, apply each row operation to the whole row, and reduce the left half to $I_n$. The right half is then $A^{-1}$.
- It works because column $i$ of $A^{-1}$ solves $A x = e_i$, and the same row operations solve all $n$ of these systems at once.
- A row of zeros on the left means no inverse.
- Check an inverse by multiplying: $A A^{-1}$ must be $I_n$.

## Test yourself

1. After some row operations, the left half of $[\,M \mid I_3\,]$ is the matrix with rows $(1, 0, 2)$, $(0, 1, -1)$ and $(0, 0, 0)$. Does $M$ have an inverse, and how do you know?
2. Find the inverse of the matrix with rows $(2, 1)$ and $(1, 1)$ by the Gauss-Jordan method, and check it by multiplying.
3. Find the error: "The inverse of the matrix with rows $(2, 0)$ and $(0, 4)$ has rows $(\tfrac12, 0)$ and $(0, \tfrac14)$. So the inverse of any matrix is found by replacing each entry $a$ by $\tfrac1a$."
4. Write a 3 × 3 matrix with no zero entries that has no inverse, and say how you know.
5. For which values of $k$ does the matrix with rows $(1, 2)$ and $(3, k)$ have an inverse? Answer with one Gauss-Jordan step, then check with the determinant.
6. From [post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): for the matrix $A$ of the full example, how many solutions does $A x = b$ have, for any $b$? Give the reason in terms of rank.

> **Answers.**
>
> 1. No. The third column has no pivot, and the zero row on the left can never become a row of $I_3$, so $\rho(M) = 2$.
> 2. Swap the rows: $(1, 1 \mid 0, 1)$ and $(2, 1 \mid 1, 0)$. $R_2 - 2R_1$ gives $(0, -1 \mid 1, -2)$, and $-R_2$ gives $(0, 1 \mid -1, 2)$. $R_1 - R_2$ gives $(1, 0 \mid 1, -1)$. The inverse has rows $(1, -1)$ and $(-1, 2)$. Check: $2 - 1 = 1$, $-2 + 2 = 0$, $1 - 1 = 0$, $-1 + 2 = 1$.
> 3. The rule holds only for a diagonal matrix with no zero on its diagonal. In the full example, $A$ has 1 in its top left corner, but $A^{-1}$ has 0 there, not $\tfrac11$.
> 4. One way: rows $(1, 2, 3)$, $(4, 5, 6)$ and $(5, 7, 9)$. Row 3 is row 1 plus row 2, so $R_3 - R_1 - R_2$ gives a zero row; the determinant is 0.
> 5. $R_2 - 3R_1$ gives $(0, k - 6)$, which has a pivot only when $k \neq 6$. The determinant is $k - 6$, which is non-zero for the same values.
> 6. Exactly one, for every $b$. $\rho(A) = \rho(A \mid b) = 3$, the number of unknowns, since $A$ has 3 pivots and $[\,A \mid b\,]$ cannot have more than 3. The solution is $x = A^{-1} b$.

## Figures

```html figure=gja
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Start: A, rows 1 minus 1 minus 2, 2 minus 3 minus 5, minus 1 3 5, beside the identity. Step 1: R2 minus 2 R1 gives 0 minus 1 minus 1 on the left and minus 2 1 0 on the right. Step 2: R3 plus R1 gives 0 2 3 on the left and 1 0 1 on the right. The first column is now 1 0 0.">
  <style>.gja-box { fill: var(--surface); stroke: var(--accent); } .gja-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gja-right { fill: var(--surface); }</style>
  <rect class="gja-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gja-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gja-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">start: A | I</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <circle class="gja-ring" cx="46" cy="36" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">−3</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">−5</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="40">pivot</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="gja-box" x="38" y="128" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gja-ring" cx="46" cy="120" r="8.5"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="140" text-anchor="middle">−1</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">−1</text>
  <text class="fig-text" x="126" y="140" text-anchor="middle">−2</text>
  <text class="fig-text" x="152" y="140" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="140">clears the 2</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">2  R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="gja-box" x="38" y="228" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gja-ring" cx="46" cy="204" r="8.5"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="224" text-anchor="middle">−2</text>
  <text class="fig-note" x="152" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="98" y="240" text-anchor="middle">3</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="240">clears the −1</text>
</svg>
```

```html figure=gjb
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Step 3: R2 times minus 1 gives 0 1 1 on the left and 2 minus 1 0 on the right. Step 4: R1 plus R2 gives 1 0 minus 1 and 3 minus 1 0. Step 5: R3 minus 2 R2 gives 0 0 1 and minus 3 2 1. The left half is now 1 0 minus 1, 0 1 1, 0 0 1.">
  <style>.gjb-box { fill: var(--surface); stroke: var(--accent); } .gjb-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gjb-right { fill: var(--surface); }</style>
  <rect class="gjb-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjb-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjb-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">3  −1 times R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="gjb-box" x="38" y="44" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="52" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-text" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="56">pivot to 1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">4  R<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="gjb-box" x="38" y="112" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="136" r="8.5"/>
  <text class="fig-text" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="124" text-anchor="middle">−1</text>
  <text class="fig-text" x="126" y="124" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="124" text-anchor="middle">−1</text>
  <text class="fig-text" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="124">clears the −1</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">5  R<tspan dy="3">3</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">2</tspan></text>
  <rect class="gjb-box" x="38" y="228" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="220" r="8.5"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="208" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="224" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="240">clears the 2</text>
</svg>
```

```html figure=gjc
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Step 6: R1 plus R3 gives 1 0 0 and 0 1 1. Step 7: R2 minus R3 gives 0 1 0 and 5 minus 3 minus 1. Result: the left half is the identity, and the right half, 0 1 1, 5 minus 3 minus 1, minus 3 2 1, is the inverse of A.">
  <style>.gjc-box { fill: var(--surface); stroke: var(--accent); } .gjc-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gjc-right { fill: var(--surface); }</style>
  <rect class="gjc-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjc-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjc-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">6  R<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="gjc-box" x="38" y="28" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjc-ring" cx="98" cy="68" r="8.5"/>
  <text class="fig-text" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="152" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">−3</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="40">clears the −1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">7  R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">3</tspan></text>
  <rect class="gjc-box" x="38" y="128" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjc-ring" cx="98" cy="152" r="8.5"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">1</text>
  <text class="fig-text" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="140" text-anchor="middle">5</text>
  <text class="fig-text" x="152" y="140" text-anchor="middle">−3</text>
  <text class="fig-text" x="178" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">−3</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="140">clears the 1</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">result</text>
  <rect class="gjc-box" x="116" y="196" width="70" height="48" rx="3" pointer-events="none"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="152" y="208" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="224" text-anchor="middle">5</text>
  <text class="fig-text" x="152" y="224" text-anchor="middle">−3</text>
  <text class="fig-text" x="178" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="224">the inverse</text>
  <text class="fig-note" x="202" y="238">of A</text>
</svg>
```

```html figure=pair
<svg viewBox="0 0 300 172" role="img" aria-label="Two panels. A after the five steps: the last row is 0 0 1, minus 3 2 1, with a pivot 1 in column 3. B, which differs from A only in its corner entry, 4 in place of 5, after the same five steps: the last row is 0 0 0, minus 3 2 1, with no pivot in column 3.">
  <style>.pair-box { fill: var(--surface); stroke: var(--accent); } .pair-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .pair-right { fill: var(--surface); }</style>
  <rect class="pair-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="pair-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">A, steps 1 to 5</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="pair-box" x="38" y="60" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="pair-ring" cx="98" cy="68" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="72" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="72" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="72">pivot 1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">B, same 5 steps</text>
  <rect class="pair-box" x="38" y="144" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="156" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="156" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="156">no pivot</text>
</svg>
```
```html figure=path
<svg viewBox="0 0 300 178" role="img" aria-label="Six 3 by 3 matrices joined by arrows. Grey squares are any numbers. From the full matrix, the entries below the first diagonal entry become 0, then the one below the second, giving an upper triangular matrix. Then the entries above the diagonal become 0, giving a diagonal matrix. Dividing each row by its diagonal entry gives the identity.">
  <style>.path-num { fill: var(--line); } .path-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="path-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="path-num" x="28" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="28" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="28" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 13 h-3 V63 h3 M73 13 h3 V63 h-3"/>
  <text class="fig-note" x="50" y="80" text-anchor="middle">full</text>
  <rect class="path-num" x="128" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="144" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="16" width="12" height="12" rx="2"/>
  <rect class="path-box" x="127" y="31" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="134" y="42" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="32" width="12" height="12" rx="2"/>
  <rect class="path-box" x="127" y="47" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="134" y="58" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M127 13 h-3 V63 h3 M173 13 h3 V63 h-3"/>
  <text class="fig-note" x="150" y="80" text-anchor="middle">col 1, below</text>
  <rect class="path-num" x="228" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="244" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="260" y="16" width="12" height="12" rx="2"/>
  <text class="fig-note" x="234" y="42" text-anchor="middle">0</text>
  <rect class="path-num" x="244" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="260" y="32" width="12" height="12" rx="2"/>
  <text class="fig-note" x="234" y="58" text-anchor="middle">0</text>
  <rect class="path-box" x="243" y="47" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="250" y="58" text-anchor="middle">0</text>
  <rect class="path-num" x="260" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M227 13 h-3 V63 h3 M273 13 h3 V63 h-3"/>
  <text class="fig-note" x="250" y="80" text-anchor="middle">upper triangle</text>
  <rect class="path-num" x="28" y="106" width="12" height="12" rx="2"/>
  <rect class="path-box" x="43" y="105" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="50" y="116" text-anchor="middle">0</text>
  <rect class="path-num" x="60" y="106" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="132" text-anchor="middle">0</text>
  <rect class="path-num" x="44" y="122" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="122" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="148" text-anchor="middle">0</text>
  <rect class="path-num" x="60" y="138" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 103 h-3 V153 h3 M73 103 h3 V153 h-3"/>
  <text class="fig-note" x="50" y="170" text-anchor="middle">col 2, above</text>
  <rect class="path-num" x="128" y="106" width="12" height="12" rx="2"/>
  <text class="fig-note" x="150" y="116" text-anchor="middle">0</text>
  <rect class="path-box" x="159" y="105" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="166" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="132" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="122" width="12" height="12" rx="2"/>
  <rect class="path-box" x="159" y="121" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="166" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">0</text>
  <rect class="path-num" x="160" y="138" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M127 103 h-3 V153 h3 M173 103 h3 V153 h-3"/>
  <text class="fig-note" x="150" y="170" text-anchor="middle">diagonal</text>
  <text class="fig-text" x="234" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="266" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="234" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="234" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="148" text-anchor="middle">0</text>
  <text class="fig-text" x="266" y="148" text-anchor="middle">1</text>
  <path class="fig-line" d="M227 103 h-3 V153 h3 M273 103 h3 V153 h-3"/>
  <text class="fig-note" x="250" y="170" text-anchor="middle">identity</text>
  <path class="fig-line" d="M80 38 H118" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M180 38 H218" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M80 128 H118" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M180 128 H218" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M250 86 V90 H50 V101" marker-end="url(#path-arrow)" fill="none"/>
  <text class="fig-note" x="200" y="122" text-anchor="middle">divide</text>
</svg>
```
```html figure=cols
<svg viewBox="0 0 300 210" role="img" aria-label="Two panels. Panel 1: A with only the first column of the identity, 1 0 0, beside it. The same seven steps turn A into the identity and that column into 0 5 minus 3, the first column of the inverse. Panel 2: A times 0 5 minus 3, row by row: 0 minus 5 plus 6 is 1, 0 minus 15 plus 15 is 0, 0 plus 15 minus 15 is 0, which is e1.">
  <style>.cols-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="cols-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">1  A beside e<tspan dy="3">1</tspan></text>
  <rect class="cols-box" x="90" y="32" width="16" height="36" rx="3" pointer-events="none"/>
  <text class="fig-note" x="26" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="44" text-anchor="middle">−1</text>
  <text class="fig-note" x="70" y="44" text-anchor="middle">−2</text>
  <text class="fig-text" x="98" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="26" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="60" text-anchor="middle">−3</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">−5</text>
  <text class="fig-text" x="98" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="26" y="76" text-anchor="middle">−1</text>
  <text class="fig-note" x="48" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="76" text-anchor="middle">5</text>
  <text class="fig-text" x="98" y="76" text-anchor="middle">0</text>
  <path class="fig-line" d="M17 31 h-3 V81 h3 M107 31 h3 V81 h-3"/>
  <path class="fig-line" d="M84 31 V81"/>
  <rect class="cols-box" x="266" y="32" width="16" height="36" rx="3" pointer-events="none"/>
  <text class="fig-note" x="202" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="44" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="202" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="246" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="60" text-anchor="middle">5</text>
  <text class="fig-note" x="202" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="274" y="76" text-anchor="middle">−3</text>
  <path class="fig-line" d="M193 31 h-3 V81 h3 M283 31 h3 V81 h-3"/>
  <path class="fig-line" d="M260 31 V81"/>
  <path class="fig-line" d="M122 64 H180" marker-end="url(#cols-arrow)"/>
  <text class="fig-note" x="151" y="56" text-anchor="middle">same steps</text>
  <text class="fig-note" x="62" y="104" text-anchor="middle">A x = e<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="238" y="104" text-anchor="middle">x = c<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-text" x="8" y="136">2  check A c<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="226" y="160" text-anchor="end">1·0 − 1·5 − 2·(−3) =</text>
  <text class="fig-note" x="226" y="178" text-anchor="end">2·0 − 3·5 − 5·(−3) =</text>
  <text class="fig-note" x="226" y="196" text-anchor="end">−1·0 + 3·5 + 5·(−3) =</text>
  <rect class="cols-box" x="236" y="147" width="20" height="54" rx="3" pointer-events="none"/>
  <text class="fig-text" x="246" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="246" y="178" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="264" y="178">e<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=fade
<svg viewBox="0 0 300 344" role="img" aria-label="Five panels for the 2 by 2 matrix 5 15, 15 55 beside the identity. Step 1: R2 minus 3 R1 gives 0 10, minus 3 1. Step 2: R1 divided by 5 gives 1 3, 0.2 0. Steps 3 and 4, R2 divided by 10 and R1 minus 3 R2, are left as empty boxes for the reader.">
  <style>.fade-box { fill: var(--surface); stroke: var(--accent); } .fade-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .fade-blank { fill: var(--bg); stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="18">start: A | I</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <circle class="fade-ring" cx="56" cy="36" r="8.5"/>
  <text class="fig-note" x="56" y="40" text-anchor="middle">5</text>
  <text class="fig-note" x="96" y="40" text-anchor="middle">15</text>
  <text class="fig-note" x="136" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="56" text-anchor="middle">15</text>
  <text class="fig-note" x="96" y="56" text-anchor="middle">55</text>
  <text class="fig-note" x="136" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="176" y="56" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 27 h-3 V61 h3 M191 27 h3 V61 h-3"/>
  <path class="fig-line" d="M116 27 V61"/>
  <text class="fig-note" x="206" y="40">pivot 5</text>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-text" x="8" y="86">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="fade-box" x="42" y="112" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="fade-ring" cx="56" cy="104" r="8.5"/>
  <text class="fig-note" x="56" y="108" text-anchor="middle">5</text>
  <text class="fig-note" x="96" y="108" text-anchor="middle">15</text>
  <text class="fig-note" x="136" y="108" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="108" text-anchor="middle">0</text>
  <text class="fig-text" x="56" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="96" y="124" text-anchor="middle">10</text>
  <text class="fig-text" x="136" y="124" text-anchor="middle">−3</text>
  <text class="fig-text" x="176" y="124" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 95 h-3 V129 h3 M191 95 h3 V129 h-3"/>
  <path class="fig-line" d="M116 95 V129"/>
  <text class="fig-note" x="206" y="124">clears 15</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-text" x="8" y="154">2  R<tspan dy="3">1</tspan><tspan dy="-3"> ÷ 5</tspan></text>
  <rect class="fade-box" x="42" y="164" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="56" y="176" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="176" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="176" text-anchor="middle">0.2</text>
  <text class="fig-text" x="176" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="192" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="192" text-anchor="middle">10</text>
  <text class="fig-note" x="136" y="192" text-anchor="middle">−3</text>
  <text class="fig-note" x="176" y="192" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 163 h-3 V197 h3 M191 163 h3 V197 h-3"/>
  <path class="fig-line" d="M116 163 V197"/>
  <text class="fig-note" x="206" y="176">pivot to 1</text>
  <path class="fig-line" d="M8 204 H292"/>
  <text class="fig-text" x="8" y="222">3  R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ 10</tspan></text>
  <rect class="fade-box" x="42" y="248" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-note" x="56" y="244" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="244" text-anchor="middle">3</text>
  <text class="fig-note" x="136" y="244" text-anchor="middle">0.2</text>
  <text class="fig-note" x="176" y="244" text-anchor="middle">0</text>
  <rect class="fade-blank" x="44" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="249" width="24" height="14" rx="2"/>
  <path class="fig-line" d="M41 231 h-3 V265 h3 M191 231 h3 V265 h-3"/>
  <path class="fig-line" d="M116 231 V265"/>
  <text class="fig-note" x="206" y="260">pivot to 1</text>
  <path class="fig-line" d="M8 272 H292"/>
  <text class="fig-text" x="8" y="290">4  R<tspan dy="3">1</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">2</tspan></text>
  <rect class="fade-box" x="42" y="300" width="148" height="16" rx="3" pointer-events="none"/>
  <rect class="fade-blank" x="44" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="44" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="317" width="24" height="14" rx="2"/>
  <path class="fig-line" d="M41 299 h-3 V333 h3 M191 299 h3 V333 h-3"/>
  <path class="fig-line" d="M116 299 V333"/>
  <text class="fig-note" x="206" y="312">clears the 3</text>
</svg>
```
