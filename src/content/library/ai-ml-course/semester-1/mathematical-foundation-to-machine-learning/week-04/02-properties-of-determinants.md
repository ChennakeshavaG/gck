---
title: "What row operations do to a determinant, and full rank"
date: 2026-11-22
description: "How each row operation changes (or preserves) a determinant, why a square matrix has full rank exactly when its determinant is not zero, and the determinant of a product, an inverse and a multiple."
---

Computing a [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) by [expansion along a row](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) works, but it gets slow fast. Each entry spawns a smaller determinant, each of those spawns more, and the number of products grows like $n!$. For a 10 by 10 matrix that is over three million multiplications.

There is a faster route: use the [row operations of elimination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) to reduce the matrix to a triangle, then read the determinant off the diagonal. To do that safely, you need to know what each operation does to the determinant. Those same facts lead to a clean test: a square matrix has full rank, and therefore an [inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/), exactly when its determinant is not zero.

If you work with machine learning, this matters directly. The [closed form of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) needs the inverse of $X^\top X$, and that inverse exists only when $\det(X^\top X) \neq 0$.

Everything in this post is about square matrices with real entries.

## How the figures work

Recall that the 2 by 2 determinant $ad - bc$ equals the [signed area](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) of the parallelogram formed by the two columns of the matrix. The two rows make a parallelogram of the same signed area (the reason involves the transpose, which we will get to later). Since row operations act on rows, the figures in this post draw the rows $R_1$ and $R_2$ as arrows from the origin.

The sign depends on the turning direction from $R_1$ to $R_2$, taking the short way round: anticlockwise is positive, clockwise is negative.

## Swapping two rows

Take a matrix $A$ and compute its determinant:

$$
\begin{aligned}
A &= \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \\
\lvert A \rvert &= 4 - 6 = -2
\end{aligned}
$$

What is the determinant after you swap the two rows?

```figure
swap
Same parallelogram before and after. Only the labels change: the turn from R1 to R2 flips from clockwise to anticlockwise, and the determinant flips sign.
```

After the swap the rows are $(3, 4)$ and $(1, 2)$, and the determinant is $3 \cdot 2 - 4 \cdot 1 = 2$. The parallelogram is exactly the same shape, but the direction of turning from $R_1$ to $R_2$ has reversed, so the sign has flipped: $-2$ became $2$.

For the 2 by 2 case the algebra is straightforward: $ad - bc$ becomes $cb - da$. The same two products are subtracted in the opposite order.

**Rule.** Swapping any two different rows of an $n \times n$ matrix ($n \geq 2$), whether they are next to each other or far apart, multiplies the determinant by $-1$.

For larger $n$, here is why. Expand along a row that was not swapped. Its entries and their signs are unchanged, and each [minor](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) is a matrix one size smaller that has the two swapped rows in it. So the 3 by 3 case follows from the 2 by 2 case, the 4 by 4 from the 3 by 3, and so on.

If you do $k$ swaps, one after another:

$$
\begin{aligned}
&\det(\text{after } k \text{ swaps}) \\
&= (-1)^k \det A
\end{aligned}
$$

When $k$ is odd the sign changes; when $k$ is even it stays the same. Two swaps give $(-1)^2 = 1$. Three give $(-1)^3 = -1$.

One useful consequence, needed in the next section: if two rows of a matrix are identical, the determinant is zero. Why? Swapping those two equal rows gives back the same matrix, so the determinant $d$ satisfies $d = -d$. The only number equal to its own negative is zero.

## Adding a multiple of one row to another

This is the main operation of elimination: subtract a multiple of one row from another to create a zero. The notation $R_2 \to R_2 - 2R_1$ reads "row 2 becomes row 2 minus twice row 1."

Here is a matrix to try it on. What is the determinant after the operation $R_2 \to R_2 - 2R_1$?

$$
\begin{aligned}
A &= \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix} \\
\lvert A \rvert &= 4 - 6 = -2
\end{aligned}
$$

```figure
shear
The tip of R2 slides along a dotted line parallel to R1. The base stays the same, the height stays the same, and the signed area is unchanged.
```

Row 2 becomes $(2 - 2, 4 - 6) = (0, -2)$. The new determinant is $1 \cdot (-2) - 3 \cdot 0 = -2$, unchanged.

Geometrically, the tip of $R_2$ slides along a line parallel to $R_1$. The base ($R_1$) has not changed, and the perpendicular height of the parallelogram has not changed, so the area is the same. The turning direction also stays the same, so the sign is preserved.

**Rule.** For any square matrix, the operation $R_i \to R_i + cR_j$ with $i \neq j$ leaves the determinant unchanged. The constant $c$ can be any number, positive, negative, or zero (though $c = 0$ just means doing nothing).

The condition $i \neq j$ matters: adding a multiple of a row to itself is really scaling that row, which is a different operation with a different effect.

For any $n \geq 2$, here is the proof. Write $a_{ik}$ for the entry in row $i$, column $k$, and $C_{ik}$ for its [cofactor](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) (the minor $M_{ik}$ with its sign $(-1)^{i+k}$). The cofactors of row $i$ depend only on the other rows, so they are the same before and after the operation. Expand along the changed row $i$:

$$
\begin{aligned}
&\det(\text{new}) \\
&= \sum_{k=1}^{n}
  (a_{ik} + c\,a_{jk})\, C_{ik} \\
&= \sum_{k=1}^{n} a_{ik} C_{ik} \\
&\quad + c \sum_{k=1}^{n} a_{jk} C_{ik} \\
&= \det A + c \cdot 0 = \det A
\end{aligned}
$$

The first sum is the expansion of $A$ along row $i$, which gives $\det A$. The second sum uses the entries of row $j$ paired with the cofactors of row $i$. That is the expansion of a matrix where row $i$ has been replaced by a copy of row $j$, so two rows are equal. Two equal rows give a determinant of zero, as shown in the previous section.

Notice that the reduced matrix from the figure, with rows $(1, 3)$ and $(0, -2)$, has zeros below the diagonal. That makes it **upper triangular**: a square matrix with only zeros below the diagonal. A **lower triangular** matrix has only zeros above the diagonal. (These definitions apply to square matrices only; a rectangular matrix has no determinant.) Triangular matrices will matter shortly.

## Scaling a row

The third [row operation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) is multiplying one row by a number $k$.

```figure
scale
Doubling R1 makes the parallelogram twice as long along R1 with the same height. The area doubles.
```

Start with rows $(1, 2)$ and $(3, 4)$, which give a determinant of $-2$. Double $R_1$ to $(2, 4)$: the new determinant is $2 \cdot 4 - 4 \cdot 3 = 8 - 12 = -4$, exactly twice $-2$.

**Rule.** Multiplying one row of any square matrix by $k$ multiplies the determinant by $k$.

The reason is clean: expand along that row. Every term $a_{ik}C_{ik}$ picks up the factor $k$, and the cofactors are unchanged because they depend only on the other rows.

As a row operation, $k$ must be non-zero. Multiplying a row by zero wipes it out, cannot be undone, and forces the determinant to zero. This non-zero condition belongs specifically to scaling; adding a multiple of one row to another has no such restriction.

### Summary of the three rules

| Operation | Determinant |
| --- | --- |
| swap: $R_i \leftrightarrow R_j$ | times $-1$ |
| add: $R_i \to R_i + cR_j$ | unchanged |
| scale: $R_i \to kR_i$ | times $k$ |

For swapping and adding, $i \neq j$. For scaling, $k \neq 0$.

A note on scaling during elimination: sometimes a row is scaled to turn a [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) (the first non-zero entry of a row in [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)) into 1. When the goal is to find a determinant, skip the scaling, or divide the extra factor back out at the end.

## A matrix and its transpose

$A^\top$, "[A transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)," is the matrix with the rows of $A$ written as columns. For every square matrix:

$$
\det A^\top = \det A
$$

Check it for 2 by 2:

$$
\begin{aligned}
\begin{vmatrix}
  a & c \\ b & d
\end{vmatrix}
  &= ad - cb \\
\begin{vmatrix}
  a & b \\ c & d
\end{vmatrix}
  &= ad - bc
\end{aligned}
$$

Both give $ad - bc$.

For an $n \times n$ matrix, expanding $A^\top$ along its row $j$ is the same calculation as expanding $A$ down column $j$. The entries are the same, the minors are the same (each one transposed, but we just saw that transposing does not change the determinant for the 2 by 2 base case), and the signs are the same because $(-1)^{i+j} = (-1)^{j+i}$. For $n > 2$ this is stated here without a full proof; the 2 by 2 case above is shown completely.

This fact has three uses:

1. Expansion works down any column of a matrix, not only along a row.
2. The three rules in the table hold for column operations too. When the goal is a determinant, [column operations are allowed](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/).
3. The rows and columns of a 2 by 2 matrix make parallelograms of the same signed area. That is why the figures could draw rows instead of columns.

One limit: column operations are only valid when computing a determinant. When solving a system $AX = b$, a column operation mixes the unknowns, so elimination on a system uses rows alone.

## Triangular matrices

Consider a 3 by 3 lower triangular matrix $L$. Expand along row 1, where every entry after $a_{11}$ is zero.

```figure
tri
Lower triangular matrix L. The boxed block is the minor of a11: the 2 by 2 submatrix remaining after row 1 and column 1 are removed. Entries outside it are greyed out.
```

The sign of [cofactor](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) $C_{11}$ is $(-1)^{1+1} = +1$, so:

$$
\begin{aligned}
\lvert L \rvert
  &= a_{11} C_{11} \\
  &\quad + 0 \cdot C_{12} + 0 \cdot C_{13} \\
  &= a_{11}
    \begin{vmatrix}
      a_{22} & 0 \\
      a_{32} & a_{33}
    \end{vmatrix} \\
  &= a_{11}(a_{22} a_{33}
    - 0 \cdot a_{32}) \\
  &= a_{11}\, a_{22}\, a_{33}
\end{aligned}
$$

**Rule.** The determinant of any triangular matrix, lower or upper, of any size, is the product of its diagonal entries.

For an $n \times n$ lower triangular matrix, expanding along the first row always peels off one diagonal entry and leaves a smaller lower triangular determinant, until the whole diagonal is used up. For an upper triangular matrix $U$, its transpose is lower triangular with the same diagonal, and $\det U = \det U^\top$.

## One example, two ways

Here is a 3 by 3 matrix to work through, first by cofactors along row 1, then by row operations down to a triangle.

$$
A = \begin{bmatrix}
  1 & 1 & 2 \\
  2 & 3 & 1 \\
  3 & 4 & -5
\end{bmatrix}
$$

### By cofactors

Recall: $C_{ij} = (-1)^{i+j} M_{ij}$, where $M_{ij}$ is the [minor](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) obtained by deleting row $i$ and column $j$.

- $M_{11} = 3 \cdot (-5) - 1 \cdot 4 = -19$. The sign $(-1)^{1+1} = +1$, so $C_{11} = -19$.
- $M_{12} = 2 \cdot (-5) - 1 \cdot 3 = -13$. The sign $(-1)^{1+2} = -1$, so $C_{12} = +13$.
- $M_{13} = 2 \cdot 4 - 3 \cdot 3 = -1$. The sign $(-1)^{1+3} = +1$, so $C_{13} = -1$.

$$
\begin{aligned}
\det A
  &= 1(-19) + 1(13) + 2(-1) \\
  &= -19 + 13 - 2 = -8
\end{aligned}
$$

```figure
bycof
The three cofactor terms laid out. The C12 term is boxed because its sign is the easy one to get wrong. The total at the bottom: det A equals minus 8.
```

An easy slip: taking $C_{12}$ as $-13$ instead of $+13$. That would give $-19 - 13 - 2 = -34$, which is wrong. The sign $(-1)^{1+2}$ flips the minor.

### By row operations

**Step 1.** Zero out the entries below the first pivot (which is 1, in position $(1,1)$):

- $R_2 \to R_2 - 2R_1$: row 2 becomes $(0, 1, -3)$.
- $R_3 \to R_3 - 3R_1$: row 3 becomes $(0, 1, -11)$.

**Step 2.** Zero out the entry below the second pivot:

- $R_3 \to R_3 - R_2$: row 3 becomes $(0, 0, -8)$.

Every operation was adding a multiple of one row to another. No swaps, no scaling. By the rules, the determinant is unchanged. The result is upper triangular, so the determinant is the product of the diagonal: $1 \cdot 1 \cdot (-8) = -8$. Same answer as by cofactors.

```figure
byrows
The three matrices stacked, one per step. Changed rows are boxed, with the operation written beside them. The diagonal product at the bottom gives det A equals minus 8.
```

Here is a question about the second step. Row 3 was $(0, 1, -11)$ and row 2 was $(0, 1, -3)$. Why is the new corner entry $-8$ and not $-11 - 2 = -13$?

> **Answers.** Each entry of row 2 is subtracted from the entry directly below it. The third entry of row 2 is $-3$, so the new corner is $-11 - (-3) = -8$. The 2 is in row 1, which this step does not use.

## Cost, and the method as code

Expansion needs about $n!$ products for an $n \times n$ matrix. At $n = 10$ that is 3,628,800. Elimination needs about $n^3 / 3$ multiplications. At $n = 10$ that is about 333. Software computes determinants by elimination.

The code below uses only swaps and adding multiples, whose effects are easy to track:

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

One practical note: with measured numbers, rounding rarely leaves an exact zero. Real software compares with a small tolerance instead of `=== 0`.

## Rank from the same triangle

The upper triangular matrix at the end of the row-operations example is also an [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) of $A$, so the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) can be read straight from it. The rank $\rho(A)$ is the number of non-zero rows in an echelon form, which is the same as the number of [pivot columns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).

The triangle from the example has pivots 1, 1, and $-8$ in columns 1, 2, and 3, so $\rho(A) = 3$. For a square $n \times n$ matrix, rank $n$ is called **full rank**: every column is a pivot column. Here the matrix is 3 by 3 with rank 3, so it has full rank.

Now change one number: replace the corner entry $-5$ with $3$, making row 3 equal to $(3, 4, 3)$. Run the same three operations. At which step do the two runs first differ?

```figure
ranks
Both runs side by side. Row 3 is boxed after the first step, the diagonal after the last. Left: three pivots, rank 3, determinant minus 8. Right: the last row is all zeros, two pivots, rank 2, determinant 0.
```

> **Answers.** They differ at the very first step. The operation $R_3 \to R_3 - 3R_1$ gives $(0, 1, -11)$ when the corner is $-5$, but $(0, 1, -3)$ when it is $3$. Then $R_3 \to R_3 - R_2$ gives corner $-8$ on the left and corner $0$ on the right.

The reason the second matrix collapses is that its row 3 is the sum of its first two rows: $(1, 1, 2) + (2, 3, 1) = (3, 4, 3)$. Row 3 carries no new information, and elimination wipes it out entirely.

This example points at two facts about an $n \times n$ matrix $A$ (proved in the next section):

- $\det A \neq 0$ means $\rho(A) = n$: full rank.
- $\det A \neq 0$ means $A^{-1}$ exists, and $A$ is called [**non-singular**](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/). When $\det A = 0$, there is no inverse, and $A$ is called [**singular**](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/).

## The theorem and its proof

**Theorem.** An $n \times n$ matrix $A$ has rank $n$ if and only if $\det A \neq 0$.

"If and only if" means two statements are true together or false together. Call them $p$ ("$A$ has rank $n$") and $q$ ("$\det A \neq 0$"). We need to show that $p$ gives $q$ and that $q$ gives $p$.

Both directions rely on three facts:

**Fact 1.** Swaps and adding multiples alone bring any square matrix to an echelon form $U$. A square echelon form is upper triangular: each pivot sits further right than the one above. Neither operation changes the rank.

**Fact 2.** If $s$ swaps were used ($s = 0$ if none), only the swaps affect the determinant. Write $u_{ii}$ for the $i$-th diagonal entry of $U$:

$$
\begin{aligned}
\det A
  &= (-1)^s \det U \\
  &= (-1)^s\,
    u_{11} u_{22} \cdots u_{nn}
\end{aligned}
$$

**Fact 3.** $U$ has rank $n$ exactly when every $u_{ii}$ is non-zero. With $n$ pivots in $n$ columns, each further right than the one above, pivot $i$ must sit in column $i$, on the diagonal, and a pivot is never zero. With fewer than $n$ pivots, the last row has no pivot and is all zeros, so $u_{nn} = 0$.

```figure
proof
The two cases for a 3 by 3 echelon form U, with a star for any number. Left: every diagonal entry is a boxed pivot, rank 3, determinant not 0. Right: the corner is 0, the last row is all zeros, rank below 3, determinant 0.
```

The right side is drawn with rank 2. In other matrices of rank below 3 an earlier diagonal entry can be 0 as well, but the last row is still all zeros.

**$p$ gives $q$:** The rank of $A$ is $n$, so the rank of $U$ is $n$ (Fact 1). Every $u_{ii}$ is non-zero (Fact 3). Their product is non-zero, and $(-1)^s = \pm 1$, so $\det A \neq 0$ (Fact 2).

**$q$ gives $p$:** $\det A \neq 0$, so the product $u_{11} \cdots u_{nn}$ is not zero (Fact 2). No single $u_{ii}$ is zero. The rank of $U$ is $n$ (Fact 3), so the rank of $A$ is $n$ (Fact 1).

Since a square matrix [has an inverse exactly when its rank is $n$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/), the inverse exists exactly when $\det A \neq 0$.

Back to [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/): the closed form requires $\det(X^\top X) \neq 0$. If one column of the data (a feature) is a multiple of another, or a sum of multiples of others, then $\det(X^\top X) = 0$ and there is no inverse. It is the same kind of repetition as row 3 being row 1 plus row 2 above, except here it shows up in the columns of the data matrix.

## The determinant of a product

So far each rule has been about one matrix. There is also a rule for multiplying two of them. Take these two matrices and their product:

$$
\begin{aligned}
A &= \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \quad
B = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix} \\
AB &= \begin{bmatrix} 4 & 5 \\ 10 & 11 \end{bmatrix}
\end{aligned}
$$

The determinants are $\det A = 4 - 6 = -2$ and $\det B = 4 - 1 = 3$. For the product, $\det(AB) = 44 - 50 = -6$, which is $-2$ times $3$.

**Rule.** For any two square matrices $A$ and $B$ of the same size:

$$
\det(AB) = \det A \cdot \det B
$$

The 2 by 2 picture shows why this is reasonable. Multiplying by $B$ scales every signed area by $\det B$, and multiplying by $A$ then scales the result by $\det A$. Doing both scales it by the product. The rule holds for every size, which is stated here without a full proof.

**The inverse.** If $A$ has an inverse, then $A A^{-1} = I$. The identity $I$ is triangular with ones on its diagonal, so $\det I = 1$. The product rule gives $\det A \cdot \det(A^{-1}) = 1$, and therefore:

$$
\det(A^{-1}) = \frac{1}{\det A}
$$

Check it on the same $A$, using the [2 by 2 inverse formula](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/):

$$
\begin{aligned}
A^{-1} &= \begin{bmatrix} -2 & 1 \\ \tfrac{3}{2} & -\tfrac{1}{2} \end{bmatrix} \\
\det(A^{-1}) &= 1 - \tfrac{3}{2} = -\tfrac{1}{2}
\end{aligned}
$$

This is $1/(-2)$, as the rule says.

**A number times a matrix.** Multiplying an $n \times n$ matrix by $k$ multiplies every one of its $n$ rows by $k$. By the scaling rule, each row contributes one factor of $k$:

$$
\det(kA) = k^n \det A
$$

For example, $3A$ has rows $(3, 6)$ and $(9, 12)$, so its determinant is $36 - 54 = -18$. That is $3^2 \cdot (-2)$, not $3 \cdot (-2)$.

There is no such rule for a sum. Here $A + B$ has rows $(3, 3)$ and $(4, 6)$, so $\det(A + B) = 18 - 12 = 6$, while $\det A + \det B = -2 + 3 = 1$.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $\det A$, $\lvert A \rvert$ | "det A": the determinant of a square matrix $A$ |
| $R_i \leftrightarrow R_j$ | "swap rows i and j": exchange two rows |
| $R_i \to R_i + cR_j$ | "row i becomes row i plus c row j": add a multiple of one row to another |
| $(-1)^k$ | "minus one to the k": $1$ if $k$ is even, $-1$ if odd |
| $C_{ij}$ | "C i j": the cofactor of the entry in row $i$, column $j$ |
| $A^\top$ | "A transpose": $A$ with its rows written as columns |
| $u_{ii}$ | "u i i": the $i$-th diagonal entry of $U$ |
| $\rho(A)$ | "rho of A": the rank of $A$ |

## What to remember

- All rules here are for square matrices.
- Swap two rows: determinant times $-1$. After $k$ swaps: times $(-1)^k$.
- Add a multiple of one row to a different row: determinant unchanged.
- One row times $k$: determinant times $k$. As a row operation, $k \neq 0$.
- $\det A^\top = \det A$. The row rules hold for columns too, and expansion works down any column.
- Triangular matrix: determinant is the product of the diagonal. Elimination to a triangle, counting swaps, is far faster than expansion for large matrices.
- For an $n \times n$ matrix: rank $n$ if and only if $\det A \neq 0$. Then, and only then, the matrix has an inverse.
- $\det(AB) = \det A \cdot \det B$, $\det(A^{-1}) = 1/\det A$, and $\det(kA) = k^n \det A$ for an $n \times n$ matrix. A sum has no such rule.

## Test yourself

**1.** $A$ is 3 by 3 with $\det A = 5$. Find the determinant after each change, each starting from $A$:
(a) swap $R_1$ and $R_3$;
(b) $R_2 \to R_2 + 4R_3$;
(c) $R_1 \to 3R_1$;
(d) swap $R_1$ and $R_2$, then swap $R_2$ and $R_3$.

**2.** Find the determinant by row operations, then give the rank:

$$
\begin{bmatrix}
  2 & 1 & 0 \\
  4 & 5 & 3 \\
  -2 & 1 & 7
\end{bmatrix}
$$

**3.** Find the error: "To get a 1 in the corner of the matrix with rows $(2, 4)$, $(1, 3)$ I divided $R_1$ by 2: rows $(1, 2)$, $(1, 3)$. Then $R_2 \to R_2 - R_1$: rows $(1, 2)$, $(0, 1)$. So the determinant is 1."

**4.** $A$ is 3 by 3 with $\det A = 2$. What is $\det(3A)$? Hint: multiplying a matrix by 3 multiplies every row by 3.

**5.** Two parts:
(a) Build a 3 by 3 matrix with no zero entries and determinant 0, and give its rank.
(b) Sketch the rows $(2, 0)$ and $(1, 1)$ of a 2 by 2 matrix as arrows. What is the determinant before and after swapping them?

**6.** Does the matrix with rows $(1, 2)$, $(2, 4)$ have an [inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)? Answer from the determinant, then say what Gauss-Jordan elimination would show.

> **Answers.**
>
> **1.** (a) $-5$: one swap. (b) $5$: adding a multiple, unchanged. (c) $15$: one row times 3. (d) $5$: two swaps, $(-1)^2 = 1$.
>
> **2.** $R_2 \to R_2 - 2R_1$: $(0, 3, 3)$. $R_3 \to R_3 + R_1$: $(0, 2, 7)$. $R_3 \to R_3 - \tfrac{2}{3}R_2$: $(0, 0, 5)$. No swap, no scaling. Diagonal product: $2 \cdot 3 \cdot 5 = 30$. Check by cofactors along row 1: $2(35 - 3) - 1(28 + 6) + 0$, which is $64 - 34 = 30$. Not zero, so rank 3.
>
> **3.** Dividing $R_1$ by 2 is scaling by $\tfrac{1}{2}$, which halves the determinant. The diagonal product 1 is half the true value. Multiply by 2 to get 2. Check: $2 \cdot 3 - 4 \cdot 1 = 2$.
>
> **4.** Three rows, each multiplied by 3, so a factor of 3 from each: $3^3 \cdot 2 = 54$. In general, $\det(kA) = k^n \det A$ for an $n \times n$ matrix $A$.
>
> **5.** (a) For example, rows $(1, 2, 3)$, $(2, 1, 1)$, and their sum $(3, 3, 4)$. Elimination turns row 3 into all zeros, so the rank is 2. (Other answers are possible; a matrix of all ones has rank 1.) (b) Turning from $(2, 0)$ to $(1, 1)$ is anticlockwise: $2 \cdot 1 - 0 \cdot 1 = 2$. After the swap, turning the other way: $1 \cdot 0 - 1 \cdot 2 = -2$. Same parallelogram, opposite sign.
>
> **6.** No. $1 \cdot 4 - 2 \cdot 2 = 0$, so the matrix is singular. Gauss-Jordan on $[A \mid I]$: $R_2 \to R_2 - 2R_1$ turns the left half of row 2 into all zeros, so the left side can never become $I$.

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
