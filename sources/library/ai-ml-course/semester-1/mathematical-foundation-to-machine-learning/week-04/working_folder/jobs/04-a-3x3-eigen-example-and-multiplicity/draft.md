---
title: "[Draft] A 3 by 3 example, and algebraic and geometric multiplicity"
date: 2026-11-22
description: "Finding the eigenvalues and eigenvectors of a 3 by 3 symmetric matrix, and understanding why a repeated eigenvalue can have fewer independent eigenvectors than expected."
---

## Why this matters

An [eigenvector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) of a square matrix $A$ is a non-zero vector $x$ with $Ax = \lambda x$: the matrix scales it, and the scalar $\lambda$ (said "lambda") is its eigenvalue. An [earlier post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) worked through the full procedure on a 2 by 2 matrix. Here the matrix is 3 by 3, which means the [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) needs more care, and one eigenvalue turns out to be a repeated root.

A repeated eigenvalue raises a question that does not come up with distinct eigenvalues. There are two ways to count how many times an eigenvalue appears: how many times it is a root, and how many independent eigenvectors it has. These two counts can differ, and the difference matters in practice. In [principal component analysis (PCA)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), for instance, you need the eigenvectors, with the largest eigenvalues, of a symmetric matrix built from the data, and you need to know how many independent ones each eigenvalue gives you.

Throughout this post, matrices are square with real entries. When a column vector appears in a line of text, it is written as a tuple: $(2, 2, 1)$ means the column vector with entries 2, 2, 1.

## The matrix

$$
A = \begin{bmatrix}
5 & 4 & 2 \\
4 & 5 & 2 \\
2 & 2 & 2
\end{bmatrix}
$$

Notice that $A$ is symmetric: it equals its own transpose. That will matter later, when the eigenspaces turn out to meet at a right angle.

## Setting up the characteristic equation

Eigenvalues are the values of $\lambda$ for which $(A - \lambda I)x = 0$ has a solution other than $x = 0$. That happens exactly when $A - \lambda I$ has [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) zero. Here $I$ is the 3 by 3 identity matrix, and $\lambda I$ changes only the diagonal entries. Using vertical bars to denote the determinant:

$$
\begin{aligned}
&|A - \lambda I| \\
&= \begin{vmatrix}
5 - \lambda & 4 & 2 \\
4 & 5 - \lambda & 2 \\
2 & 2 & 2 - \lambda
\end{vmatrix} = 0
\end{aligned}
$$

Expanding this determinant directly is possible. It gives a cubic, $-\lambda^3 + 12\lambda^2 - 21\lambda + 10$, and then a root has to be guessed to factor it. There is an easier approach: make zeros first, so that the expansion is shorter.

## Simplifying before expanding

Two operations will put zeros across the first row. Neither one changes the value of the determinant.

**Step 1.** Replace row 1 with row 1 minus row 2, written $R_1 \to R_1 - R_2$. Entry by entry in the new row 1:

- $(5 - \lambda) - 4 = 1 - \lambda$
- $4 - (5 - \lambda) = \lambda - 1$
- $2 - 2 = 0$

The first two entries, $1 - \lambda$ and $\lambda - 1$, add to zero. That suggests using the first column to clear the second.

**Step 2.** Add column 1 to column 2: $C_2 \to C_2 + C_1$. The new column 2 entries are:

- $(\lambda - 1) + (1 - \lambda) = 0$
- $(5 - \lambda) + 4 = 9 - \lambda$
- $2 + 2 = 4$

The determinant is now:

$$
\begin{vmatrix}
1 - \lambda & 0 & 0 \\
4 & 9 - \lambda & 2 \\
2 & 4 & 2 - \lambda
\end{vmatrix}
$$

```figure
simp
Three panels showing the determinant before any operations, after the row operation, and after the column operation. The changed row is boxed in the second panel and the changed column in the third.
```

Step 1 is allowed because [adding a multiple of one row to a different row leaves a determinant unchanged](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/). But step 2 is a column operation, and the rule was stated for rows. Why is it valid? Does it change the determinant?

It does not. For every square matrix, [$|A| = |A^\top|$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/). The columns of $A$ are the rows of $A^\top$, so adding column 1 to column 2 of a matrix is the same as adding row 1 to row 2 of its transpose. The determinant does not change.

In fact, all three row rules hold for columns of a square matrix:

- Add a multiple of one column to a different column: determinant unchanged.
- Swap two columns: sign changes.
- Multiply one column by $k$: determinant is multiplied by $k$.

## Expanding along row 1

Row 1 now has two zeros, which makes it the best row to [expand along](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/). When an entry is 0, the whole term is 0, whatever its [cofactor](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/). Those [minors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) need no work at all.

The only term that survives is $1 - \lambda$ times its minor: the 2 by 2 determinant left after striking out row 1 and column 1. The sign at the (1,1) position is plus.

```figure
expand
The simplified determinant with the entry 1 minus lambda boxed and its 2 by 2 minor in a dashed box. The other two terms of the expansion are zero.
```

$$
\begin{aligned}
&|A - \lambda I| \\
&= (1 - \lambda)\,\big[
(9 - \lambda)(2 - \lambda) - 8
\big]
\end{aligned}
$$

Multiply out and simplify the bracket:

$$
\begin{aligned}
&(9 - \lambda)(2 - \lambda) - 8 \\
&= \lambda^2 - 11\lambda + 18 - 8 \\
&= \lambda^2 - 11\lambda + 10 \\
&= (\lambda - 10)(\lambda - 1)
\end{aligned}
$$

So the characteristic polynomial of $A$ is:

$$
\begin{aligned}
&|A - \lambda I| \\
&= (1 - \lambda)(\lambda - 10)(\lambda - 1) \\
&= -(\lambda - 10)(\lambda - 1)^2
\end{aligned}
$$

The minus sign comes from $1 - \lambda = -(\lambda - 1)$.

This polynomial is zero at $\lambda = 10$ and $\lambda = 1$. The factor $(\lambda - 1)$ appears twice, so 1 is a root twice. The eigenvalues, listed largest first, are $\lambda = 10,\ 1,\ 1$.

**Two checks.** For every square matrix, counting each eigenvalue as often as it repeats (and including complex eigenvalues), the [sum of the eigenvalues equals the trace and the product equals the determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/):

- Sum: $10 + 1 + 1 = 12$. Trace: $5 + 5 + 2 = 12$.
- Product: $10 \times 1 \times 1 = 10$.

To confirm the determinant of $A$ itself, expand along row 1:

$$
\begin{aligned}
|A| &= 5(10 - 4) \\
&\quad - 4(8 - 4) \\
&\quad + 2(8 - 10) \\
&= 30 - 16 - 4 = 10
\end{aligned}
$$

Both checks pass.

## The eigenvector for eigenvalue 10

Solve $(A - 10I)x = 0$, where $x$ has three entries $x_1, x_2, x_3$. Only the diagonal of $A$ changes: $5 - 10 = -5$, $5 - 10 = -5$, $2 - 10 = -8$.

$$
A - 10I = \begin{bmatrix}
-5 & 4 & 2 \\
4 & -5 & 2 \\
2 & 2 & -8
\end{bmatrix}
$$

**Use the original** $A - \lambda I$, not the matrix that was simplified for the determinant. The column operation kept the determinant unchanged, but it changed which vectors the matrix sends to zero. As a concrete check: the simplified matrix at $\lambda = 10$ has first row $(-9, 0, 0)$. Multiply it by the eigenvector $(2, 2, 1)$ found below: the first entry is $-18$, not 0.

The right-hand side is all zeros, and it stays zero under row operations, so there is no need to write it. Row-reduce $A - 10I$:

**Step 1.** $R_1 \to R_1 + 3R_3$, which puts a 1 in the top-left corner to make later steps easier: $-5 + 6 = 1$, $4 + 6 = 10$, $2 - 24 = -22$. New row 1: $(1, 10, -22)$.

Would $R_2 + R_1$ work instead? Yes. It gives $(-1, -1, 4)$, and changing the sign makes it start with 1. Any correct sequence of row operations gives the same solutions.

**Step 2.** $R_2 \to R_2 - 4R_1$: $(0, -45, 90)$. $R_3 \to R_3 - 2R_1$: $(0, -18, 36)$.

**Step 3.** Divide row 2 by $-45$ and row 3 by $-18$. Both become $(0, 1, -2)$.

**Step 4.** $R_3 \to R_3 - R_2$: $(0, 0, 0)$.

```figure
ten
Row reduction of A minus 10 I in five panels. Each changed row is boxed. The final row is all zeros, confirming that the eigenvalue is correct and that the third unknown is free.
```

The zero row is a useful check. Because an eigenvalue makes $A - \lambda I$ singular, every [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) of it has at least one zero row. If you do not get a zero row, either the eigenvalue or the arithmetic is wrong.

There are [pivots](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) in columns 1 and 2. Column 3 has no pivot, so $x_3$ is [free](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). Set $x_3 = k$, where $k$ is any real number, and read the equations upward. Row 2 gives $x_2 - 2x_3 = 0$, and row 1 gives $x_1 + 10x_2 - 22x_3 = 0$.

$$
\begin{aligned}
x_2 &= 2x_3 = 2k \\
x_1 &= -10x_2 + 22x_3 \\
&= -20k + 22k = 2k
\end{aligned}
$$

$$
x = \begin{bmatrix} 2k \\ 2k \\ k \end{bmatrix}
= k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
$$

Setting $k = 1$ gives the eigenvector $(2, 2, 1)$. Every non-zero multiple of it is also an eigenvector for eigenvalue 10.

**Check** by multiplying $A$ by this vector:

$$
\begin{aligned}
A \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
&= \begin{bmatrix}
10 + 8 + 2 \\
8 + 10 + 2 \\
4 + 4 + 2
\end{bmatrix} \\
&= \begin{bmatrix} 20 \\ 20 \\ 10 \end{bmatrix}
= 10 \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
\end{aligned}
$$

The result is 10 times the original vector, as required.

The step $R_1 \to R_1 + 3R_3$ changed the matrix. Why do the solutions stay the same? A vector $x$ that makes both row 1 and row 3 equal to zero also makes row 1 plus 3 times row 3 equal to zero. And the step can be undone by subtracting 3 times row 3 again. No solution is gained and none is lost.

> **Answers.** The column rule and the row-operation question are answered here, since they were posed earlier.
>
> **Column rule.** The determinant does not change. For every square matrix, $|A| = |A^\top|$. The columns of $A$ are the rows of $A^\top$, so adding column 1 to column 2 of a matrix is the same as adding row 1 to row 2 of its transpose. That operation leaves the determinant unchanged.
>
> **Row operation on the eigenvector system.** $R_1 \to R_1 + 3R_3$ replaces one equation with a combination of equations that any solution already satisfies. The original equation can be recovered by undoing the step (subtract 3 times row 3). No solution is gained, and none is lost.

## The eigenvectors for eigenvalue 1

The eigenvalue 1 is listed twice, but it is one value: the system $(A - I)x = 0$ is solved once, using the original $A - \lambda I$ again. The diagonal changes: $5 - 1 = 4$, $5 - 1 = 4$, $2 - 1 = 1$.

$$
A - I = \begin{bmatrix}
4 & 4 & 2 \\
4 & 4 & 2 \\
2 & 2 & 1
\end{bmatrix}
$$

Rows 1 and 2 are equal, and row 3 is half of row 1. Almost everything will vanish.

$R_2 \to R_2 - R_1$: row 2 becomes $(0, 0, 0)$. $R_3 \to 2R_3 - R_1$: row 3 becomes $(0, 0, 0)$. The operation $2R_3 - R_1$ doubles row 3 on the way. Doubling a row would double a determinant, but here we are solving a system of equations: multiplying a row by a non-zero number keeps the solutions.

One equation is left: $4x_1 + 4x_2 + 2x_3 = 0$. Halved: $2x_1 + 2x_2 + x_3 = 0$.

There is a pivot in column 1 only. Both $x_2$ and $x_3$ are free. Set $x_2 = c_1$ and $x_3 = c_2$, where $c_1$ and $c_2$ are any real numbers. Then:

$$
x_1 = -c_1 - \tfrac12 c_2
$$

```figure
one
Row reduction of A minus I in four steps. Steps 1 through 3 produce the equation and the free unknowns. Step 4 is left to the reader: split the solution into a part that depends on c1 and a part that depends on c2.
```

Can you split the general solution into a $c_1$ part and a $c_2$ part?

> **Answers.**
>
> $$
> \begin{aligned}
> &\begin{bmatrix}
> -c_1 - \tfrac12 c_2 \\
> c_1 \\ c_2
> \end{bmatrix} \\
> &= \begin{bmatrix} -c_1 \\ c_1 \\ 0 \end{bmatrix}
> + \begin{bmatrix}
> -\tfrac12 c_2 \\ 0 \\ c_2
> \end{bmatrix} \\
> &= -c_1 \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}
> - \frac{c_2}{2} \begin{bmatrix}
> 1 \\ 0 \\ -2
> \end{bmatrix}
> \end{aligned}
> $$
>
> Taking out the factor $-\tfrac{c_2}{2}$ removes the fraction from the vector: $-\tfrac{c_2}{2} \times 1 = -\tfrac12 c_2$, $-\tfrac{c_2}{2} \times 0 = 0$, and $-\tfrac{c_2}{2} \times (-2) = c_2$.

Every solution is a combination of $(1, -1, 0)$ and $(1, 0, -2)$. These two vectors are independent eigenvectors for eigenvalue 1.

**Check** that $A$ sends each one back unchanged, as $\lambda = 1$ requires:

$$
\begin{aligned}
A \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}
&= \begin{bmatrix} 5 - 4 \\ 4 - 5 \\ 2 - 2 \end{bmatrix}
= \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} \\
A \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}
&= \begin{bmatrix} 5 - 4 \\ 4 - 4 \\ 2 - 4 \end{bmatrix}
= \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}
\end{aligned}
$$

Neither is a multiple of the other, which is what [linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) means for two non-zero vectors.

## A line and a plane

The eigenspace $E_\lambda$ (said "E lambda") is the set of all solutions of $(A - \lambda I)x = 0$. It contains every eigenvector for $\lambda$, together with the zero vector. The zero vector is not itself an eigenvector, but it is needed in the set for it to be a [subspace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/), closed under adding and scaling. In other words, $E_\lambda$ is the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A - \lambda I$.

$$
E_{10} = \left\{
k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
: k \in \mathbb{R} \right\}
$$

$$
\begin{aligned}
E_1 = \Big\{\,
& s \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}
+ t \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} \\
& : s, t \in \mathbb{R} \Big\}
\end{aligned}
$$

Here $k$, $s$, and $t$ are any real numbers (0 included), and $\mathbb{R}$ denotes the real numbers. The letters $s$ and $t$ are used instead of $\lambda$ to avoid confusion with the eigenvalue. The eigenvectors in $E_{10}$ are the members with $k \neq 0$. In $E_1$, the eigenvectors are the members where $s$ and $t$ are not both zero; one of them may be zero, so for example $s = 0$, $t = 1$ gives the eigenvector $(1, 0, -2)$.

Geometrically, $E_{10}$ is a line through the origin in $\mathbb{R}^3$. $E_1$ is a plane through the origin, described by the single equation $2x_1 + 2x_2 + x_3 = 0$ that survived row reduction.

```figure
spaces
Two views of the eigenspaces. Left: E1 seen edge on as a horizontal line, with E10 crossing it at a right angle. Right: a tilted view showing E1 as a flat patch holding the two eigenvectors for eigenvalue 1, with the line E10 passing through it.
```

The two eigenspaces meet at a right angle. This is because $(2, 2, 1)$, the direction of $E_{10}$, is exactly the vector of coefficients in the plane equation $2x_1 + 2x_2 + x_3 = 0$. A vector $x$ lies in $E_1$ precisely when its dot product with $(2, 2, 1)$ is zero.

The two eigenvectors for eigenvalue 1, however, are not at right angles to each other. Their dot product is $1 \times 1 + (-1) \times 0 + 0 \times (-2) = 1$, which is not zero.

The right angle between the eigenspaces of different eigenvalues holds for every real [symmetric matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/), as $A$ is. It does not hold for square matrices in general. How to pick two perpendicular eigenvectors within $E_1$, should you need them, is covered in the [post on symmetric matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/).

## Algebraic and geometric multiplicity

A repeated eigenvalue has two different counts attached to it.

The **algebraic multiplicity** of an eigenvalue is the number of times it is a root of the characteristic polynomial, that is, the power of its factor. In $-(\lambda - 10)(\lambda - 1)^2$, the algebraic multiplicity of 10 is 1 and the algebraic multiplicity of 1 is 2.

The **geometric multiplicity** of an eigenvalue is the number of [linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) eigenvectors it has. This equals the [dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of the eigenspace $E_\lambda$. For eigenvalue 10 it is 1 (a line), and for eigenvalue 1 it is 2 (a plane).

The word "independent" matters. Every non-zero multiple of an eigenvector is another eigenvector, so each eigenvalue has infinitely many eigenvectors. The geometric multiplicity counts how many independent directions they span.

To compute the geometric multiplicity, count the [free](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) unknowns in $(A - \lambda I)x = 0$, that is, the columns without a pivot.

```figure
count
Echelon forms of A minus 10 I and A minus I side by side. Pivots are boxed and free columns are dashed. The first has 3 minus 2 equals 1 free column, the second has 3 minus 1 equals 2 free columns.
```

For an $n \times n$ matrix with eigenvalue $\lambda$:

$$
\dim E_\lambda = n - \rho(A - \lambda I)
$$

Here $\dim E_\lambda$ (said "dimension of E lambda") is the geometric multiplicity, and $\rho$ (said "rho") is the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), the number of pivots. This formula is the [rank-nullity theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) applied to $A - \lambda I$: the number of free columns equals the dimension of the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/).

For this matrix: $\rho(A - 10I) = 2$, so $3 - 2 = 1$. $\rho(A - I) = 1$, so $3 - 1 = 2$.

The two counts agree here for both eigenvalues. They do not always agree. For every eigenvalue of every square matrix:

$$
1 \le \text{geometric} \le \text{algebraic}
$$

The geometric multiplicity is at least 1, because an eigenvalue always has at least one eigenvector. It is at most the algebraic multiplicity (stated here without proof). One consequence: an eigenvalue with algebraic multiplicity 1 is forced to have geometric multiplicity 1 as well.

Here is the geometric multiplicity computed in code, for a small matrix with a real eigenvalue. The [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) is the number of pivots found by elimination, and the geometric multiplicity is $n$ minus the rank:

```js
// The rank of a matrix: reduce it to echelon form and count the pivots.
function rank(m) {
  const a = m.map(row => row.slice());           // work on a copy
  const rows = a.length, cols = a[0].length;
  let r = 0;                                      // the next pivot row
  for (let c = 0; c < cols && r < rows; c++) {
    // find a row at or below r with a non-zero entry in column c
    let p = r;
    while (p < rows && Math.abs(a[p][c]) < 1e-9) p++;
    if (p === rows) continue;                     // no pivot: c is a free column
    [a[r], a[p]] = [a[p], a[r]];                  // swap it up
    for (let i = r + 1; i < rows; i++) {          // clear the entries below
      const f = a[i][c] / a[r][c];
      for (let j = c; j < cols; j++) a[i][j] -= f * a[r][j];
    }
    r++;
  }
  return r;
}

// Geometric multiplicity: n minus the rank of A - lambda I.
function geometricMultiplicity(A, lambda) {
  const n = A.length;
  const shifted = A.map((row, i) => row.map((v, j) => (i === j ? v - lambda : v)));
  return n - rank(shifted);
}

const A = [[5, 4, 2], [4, 5, 2], [2, 2, 2]];
geometricMultiplicity(A, 10); // 1
geometricMultiplicity(A, 1);  // 2
geometricMultiplicity([[0, 1], [0, 0]], 0); // 1, though 0 is a double root
```

The threshold `1e-9` is there because computer arithmetic rounds, so a number that should be exactly zero may come out as something tiny instead.

## The procedure

This is the full method, working for any square matrix:

1. Form $A - \lambda I$: subtract $\lambda$ from each diagonal entry.
2. Set $|A - \lambda I| = 0$. Adding a multiple of one row or column to another can make zeros first. Expand along the row or column with the most zeros.
3. Solve for $\lambda$ and list the roots, repeats included, largest first (when they are real). Check: sum equals trace, product equals determinant.
4. For each distinct $\lambda$: solve $(A - \lambda I)x = 0$ by row reduction, using the original $A - \lambda I$. Split the solution into one vector per free unknown. These are independent eigenvectors.
5. They [span](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) $E_\lambda$. The dimension $n - \rho(A - \lambda I)$ is the geometric multiplicity, never more than the algebraic multiplicity from step 3.

## When eigenvectors run short

Does every $n \times n$ matrix have $n$ independent eigenvectors? No.

Every $n \times n$ matrix has $n$ eigenvalues when counted with repeats and complex eigenvalues are included. But the number of independent eigenvectors can fall short.

The smallest example is the 2 by 2 matrix $N$:

$$
\begin{aligned}
N &= \begin{bmatrix}
0 & 1 \\ 0 & 0
\end{bmatrix} \\
N - \lambda I &= \begin{bmatrix}
-\lambda & 1 \\ 0 & -\lambda
\end{bmatrix} \\
|N - \lambda I| &= (-\lambda)^2 - 1 \times 0 \\
&= \lambda^2
\end{aligned}
$$

Setting $\lambda^2 = 0$ gives $\lambda = 0, 0$: algebraic multiplicity 2.

For $\lambda = 0$, the system is $Nx = 0$. Row 1 says $0 \cdot x_1 + 1 \cdot x_2 = 0$, so $x_2 = 0$. Row 2 says nothing new. The pivot is the 1 in column 2. Column 1 has no pivot, so $x_1$ is free: $x_1 = k$. All solutions are $k(1, 0)$. There is one independent eigenvector, so the geometric multiplicity is 1. This agrees with $2 - \rho(N - 0I) = 2 - 1 = 1$.

A square matrix is called **defective** when it has an eigenvalue whose geometric multiplicity is less than its algebraic multiplicity. Equivalently, an $n \times n$ matrix is defective if it does not have $n$ independent eigenvectors (complex eigenvalues and eigenvectors allowed in the count). $N$ is defective. $A$ is not.

The determinant of $N$ is 0, but a zero determinant is not what causes defectiveness. Two matrices show why:

The matrix $S$ has determinant 1 and is still defective:

$$
S = \begin{bmatrix}
1 & 1 \\ 0 & 1
\end{bmatrix}
$$

Its characteristic polynomial is $|S - \lambda I| = (1 - \lambda)^2$: eigenvalue 1, algebraic multiplicity 2. And $S - I = N$, so the eigenvector system has the same single line of solutions, $k(1, 0)$, giving geometric multiplicity 1.

On the other hand, the 2 by 2 zero matrix has determinant 0 and is not defective. Its only eigenvalue is 0 with algebraic multiplicity 2, but every non-zero vector is an eigenvector. It has two independent eigenvectors, so the geometric multiplicity is also 2.

```figure
shear
The unit square under N and under S. N flattens it onto the x1 axis: vectors on the x1 axis go to zero while all others land on that axis. S slants it: points slide parallel to the x1 axis, and points on the axis stay fixed. In both, the x1 axis is the only line through the origin that the matrix maps into itself, so it holds the only line of eigenvectors.
```

Here is a summary table. "alg." is algebraic multiplicity; "geo." is geometric multiplicity.

| matrix | det | alg. | geo. |
|--------|-----|------|------|
| $A$, $\lambda = 10$ | 10 | 1 | 1 |
| $A$, $\lambda = 1$ | 10 | 2 | 2 |
| $N$, $\lambda = 0$ | 0 | 2 | 1 |
| $S$, $\lambda = 1$ | 1 | 2 | 1 |
| zero, $\lambda = 0$ | 0 | 2 | 2 |

The determinant column shows no pattern. The counts agree and differ with determinant 0, and they agree and differ with determinant not 0.

Two conditions, each sufficient on its own, guarantee that the counts agree for every eigenvalue:

1. The matrix is real and [symmetric](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/), as $A$ is.
2. The matrix has $n$ distinct eigenvalues. Each algebraic multiplicity is then 1, so each geometric multiplicity, which must be between 1 and 1, is also 1.

Neither condition is necessary: the counts can agree without either one (the 2 by 2 zero matrix is an example).

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $\lambda$ | "lambda": an eigenvalue |
| $E_\lambda$ | "E lambda": the eigenspace of $\lambda$, every $x$ with $(A - \lambda I)x = 0$ |
| $C_2$ | "C two": column 2, in a column operation |
| $\rho(M)$ | "rho of M": the rank of $M$, its number of pivots |
| $\dim E_\lambda$ | "dimension of E lambda": the geometric multiplicity of $\lambda$ |
| $k$, $s$, $t$ | any real numbers, in a solution or an eigenspace |
| $c_1$, $c_2$ | "c one", "c two": the values given to the free unknowns |

## What to remember

- The determinant of a square matrix: columns follow the same rules as rows, because $|A| = |A^\top|$. But eigenvectors must come from the original $A - \lambda I$, never from a matrix changed by column operations.
- A correct eigenvalue always produces at least one zero row in every echelon form of $A - \lambda I$.
- This matrix $A$: $\lambda = 10, 1, 1$. $E_{10}$ is the line through $(2, 2, 1)$. $E_1$ is the plane $2x_1 + 2x_2 + x_3 = 0$, [spanned](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) by $(1, -1, 0)$ and $(1, 0, -2)$.
- An eigenspace holds the zero vector. Its non-zero members are the eigenvectors.
- Algebraic multiplicity counts a root. Geometric multiplicity counts independent eigenvectors: $n - \rho(A - \lambda I)$. Always $1 \le$ geometric $\le$ algebraic.
- The two can differ, as for $N$ and $S$: a defective matrix. The determinant does not decide it.

## Test yourself

**1.** Eigenvalue 2 of $B$ and of $C$: what are the algebraic and geometric multiplicities? Which matrix is defective?

$$
B = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix},
\quad
C = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}
$$

**2.** A $4 \times 4$ matrix $M$ has eigenvalue 3, and $M - 3I$ has rank 2. What is the geometric multiplicity of 3? What can be said about its algebraic multiplicity?

**3.** Find the error. For the eigenvectors of $A$ with $\lambda = 1$, someone substitutes $\lambda = 1$ into the matrix simplified for the determinant (rows $(1 - \lambda, 0, 0)$, $(4, 9 - \lambda, 2)$, $(2, 4, 2 - \lambda)$) and finds the solution $(2, -1, 0)$. Is it an eigenvector of $A$? What went wrong?

**4.** Is $(1, 1, -4)$ an eigenvector of $A$? If so, for which eigenvalue? Write it as a combination of the two eigenvectors for eigenvalue 1.

**5.** Sketch $E_{10}$ and $E_1$ from memory, with the three eigenvectors, and mark the right angle.

**6.** Build a $3 \times 3$ matrix whose only eigenvalue is 2, with algebraic multiplicity 3 and geometric multiplicity 1.

> **Answers.**
>
> **1.** Both have characteristic polynomial $(2 - \lambda)^2$: algebraic multiplicity 2. $B - 2I$ is the zero matrix, rank 0, so geometric multiplicity is $2 - 0 = 2$. $C - 2I$ has rows $(0, 1)$ and $(0, 0)$, rank 1, so geometric multiplicity is $2 - 1 = 1$. $C$ is defective.
>
> **2.** Geometric multiplicity is $4 - 2 = 2$. Algebraic multiplicity is at least 2 (never less than the geometric) and at most 4 (since $M$ is $4 \times 4$).
>
> **3.** No. $A(2, -1, 0) = (10 - 4,\ 8 - 5,\ 4 - 2) = (6, 3, 2)$, which is not a multiple of $(2, -1, 0)$. The column operation $C_2 \to C_2 + C_1$ kept the determinant unchanged but changed which vectors are sent to zero. The original $A - I$ must be used.
>
> **4.** Yes, with $\lambda = 1$. Check: $A(1, 1, -4) = (5 + 4 - 8,\ 4 + 5 - 8,\ 2 + 2 - 8) = (1, 1, -4)$. It lies in the plane: $2(1) + 2(1) + (-4) = 0$. As a combination: $(1, 1, -4) = -(1, -1, 0) + 2(1, 0, -2)$.
>
> **5.** A plane through the origin holding $(1, -1, 0)$ and $(1, 0, -2)$, with these two not at a right angle to each other. A line through the origin along $(2, 2, 1)$, meeting the plane at a right angle.
>
> **6.** One example (others are possible):
>
> $$
> T = \begin{bmatrix}
> 2 & 1 & 0 \\
> 0 & 2 & 1 \\
> 0 & 0 & 2
> \end{bmatrix}
> $$
>
> $T$ is triangular, so its determinant is the product of the diagonal entries, and the characteristic polynomial is $(2 - \lambda)^3$: eigenvalue 2 with algebraic multiplicity 3. $T - 2I$ has rows $(0, 1, 0)$, $(0, 0, 1)$, $(0, 0, 0)$, with rank 2, so the geometric multiplicity is $3 - 2 = 1$.

## Figures

```html figure=simp
<svg viewBox="0 0 300 300" role="img" aria-label="Three panels. Panel 1: the determinant of A minus lambda I, rows 5 minus lambda, 4, 2; 4, 5 minus lambda, 2; 2, 2, 2 minus lambda. Panel 2: row 1 minus row 2 gives the new row 1 minus lambda, lambda minus 1, 0. Panel 3: column 1 added to column 2 gives column 2 as 0, 9 minus lambda, 4, so the first row is 1 minus lambda, 0, 0.">
  <defs><path id="simp-lam" d="M1 -8.5 Q2.6 -8.6 3.4 -6 L5.8 0 M3.7 -4.9 L0.8 0"/></defs>
  <style> .simp-lamt { fill: none; stroke: var(--fg); stroke-width: 1.1; } .simp-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .simp-box { fill: var(--surface); stroke: var(--accent); } .simp-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="20">|A −  I|</text>
  <use href="#simp-lam" class="simp-lamn" x="41.0" y="20"/>
  <path class="simp-bar" d="M74 32 V90 M258 32 V90"/>
  <text class="fig-note" x="110" y="46" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="119.9" y="46"/>
  <text class="fig-note" x="166" y="46" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="46" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="64" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="64" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="175.9" y="64"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="222" y="82" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="82"/>
  <text class="fig-note" x="266" y="65">= 0</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8" y="120">1  R<tspan dy="3">1</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="simp-box" x="80" y="132" width="172" height="20" rx="4" pointer-events="none"/>
  <path class="simp-bar" d="M74 132 V190 M258 132 V190"/>
  <text class="fig-text" x="110" y="146" text-anchor="middle">1 −  </text>
  <use href="#simp-lam" class="simp-lamt" x="119.9" y="146"/>
  <text class="fig-text" x="166" y="146" text-anchor="middle">  − 1</text>
  <use href="#simp-lam" class="simp-lamt" x="149.5" y="146"/>
  <text class="fig-text" x="222" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="164" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="164" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="175.9" y="164"/>
  <text class="fig-note" x="222" y="164" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="222" y="182" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="182"/>
  <text class="fig-note" x="266" y="165">= 0</text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="220">2  C<tspan dy="3">2</tspan><tspan dy="-3"> + C</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="simp-box" x="140" y="232" width="52" height="58" rx="4" pointer-events="none"/>
  <path class="simp-bar" d="M74 232 V290 M258 232 V290"/>
  <text class="fig-note" x="110" y="246" text-anchor="middle">1 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="119.9" y="246"/>
  <text class="fig-text" x="166" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="264" text-anchor="middle">4</text>
  <text class="fig-text" x="166" y="264" text-anchor="middle">9 −  </text>
  <use href="#simp-lam" class="simp-lamt" x="175.9" y="264"/>
  <text class="fig-note" x="222" y="264" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="282" text-anchor="middle">2</text>
  <text class="fig-text" x="166" y="282" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="282" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="282"/>
  <text class="fig-note" x="266" y="265">= 0</text>
</svg>
```

```html figure=expand
<svg viewBox="0 0 300 196" role="img" aria-label="The simplified determinant with first row 1 minus lambda, 0, 0. The entry 1 minus lambda is boxed, and the 2 by 2 block 9 minus lambda, 2; 4, 2 minus lambda left after striking out its row and column is boxed as its minor. The expansion is 1 minus lambda times the minor, plus 0 times a minor, plus 0 times a minor; the last two terms are 0.">
  <defs><path id="expand-lam" d="M1 -8.5 Q2.6 -8.6 3.4 -6 L5.8 0 M3.7 -4.9 L0.8 0"/></defs>
  <style> .expand-lamt { fill: none; stroke: var(--fg); stroke-width: 1.1; } .expand-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .expand-box { fill: var(--surface); stroke: var(--accent); } .expand-minor { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .expand-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">expand along row 1</text>
  <rect class="expand-box" x="44" y="26" width="52" height="20" rx="4" pointer-events="none"/>
  <rect class="expand-minor" x="100" y="48" width="108" height="40" rx="4" pointer-events="none"/>
  <path class="expand-bar" d="M36 26 V88 M216 26 V88"/>
  <text class="fig-text" x="70" y="40" text-anchor="middle">1 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="79.9" y="40"/>
  <text class="fig-note" x="126" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="182" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">4</text>
  <text class="fig-text" x="126" y="60" text-anchor="middle">9 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="135.9" y="60"/>
  <text class="fig-text" x="182" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="80" text-anchor="middle">2</text>
  <text class="fig-text" x="126" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="182" y="80" text-anchor="middle">2 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="191.9" y="80"/>
  <text class="fig-note" x="222" y="72">its minor</text>
  <text class="fig-note" x="222" y="40">entry</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-note" x="8" y="122">term 1, kept</text>
  <text class="fig-text" x="8" y="142">(1 −  ) × [(9 −  )(2 −  ) − 8]</text>
  <use href="#expand-lam" class="expand-lamt" x="41.0" y="142"/>
  <use href="#expand-lam" class="expand-lamt" x="113.6" y="142"/>
  <use href="#expand-lam" class="expand-lamt" x="159.8" y="142"/>
  <text class="fig-note" x="8" y="166">term 2:  0 × (its minor) = 0</text>
  <text class="fig-note" x="8" y="186">term 3:  0 × (its minor) = 0</text>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 338" role="img" aria-label="Row reduction of A minus 10 I in five panels. Start: rows minus 5, 4, 2; 4, minus 5, 2; 2, 2, minus 8. Step 1, R1 plus 3 R3, gives row 1 as 1, 10, minus 22. Step 2, R2 minus 4 R1 and R3 minus 2 R1, give 0, minus 45, 90 and 0, minus 18, 36. Step 3 divides them by minus 45 and minus 18, giving 0, 1, minus 2 twice. Step 4, R3 minus R2, gives a zero row, so x3 is free.">
  <style>.ten-box { fill: var(--surface); stroke: var(--accent); } .ten-bar { fill: none; stroke: var(--fg); }</style>
  <path class="ten-bar" d="M30 10 h-4 v56 h4 M142 10 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="25" text-anchor="middle">−5</text>
  <text class="fig-note" x="86" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="25" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="43" text-anchor="middle">−5</text>
  <text class="fig-note" x="120" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="61" text-anchor="middle">−8</text>
  <text class="fig-note" x="160" y="25">A − 10I</text>
  <path class="fig-line" d="M8 70 H292"/>
  <rect class="ten-box" x="32" y="78" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 76 h-4 v56 h4 M142 76 h4 v56 h-4"/>
  <text class="fig-text" x="52" y="91" text-anchor="middle">1</text>
  <text class="fig-text" x="86" y="91" text-anchor="middle">10</text>
  <text class="fig-text" x="120" y="91" text-anchor="middle">−22</text>
  <text class="fig-note" x="52" y="109" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="109" text-anchor="middle">−5</text>
  <text class="fig-note" x="120" y="109" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="127" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="127" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="127" text-anchor="middle">−8</text>
  <text class="fig-text" x="160" y="91">1  R<tspan dy="3">1</tspan><tspan dy="-3"> + 3R</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="109">−5 + 6 = 1</text>
  <path class="fig-line" d="M8 136 H292"/>
  <rect class="ten-box" x="32" y="162" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="ten-box" x="32" y="180" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 142 h-4 v56 h4 M142 142 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="157" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="157" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="157" text-anchor="middle">−22</text>
  <text class="fig-text" x="52" y="175" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="175" text-anchor="middle">−45</text>
  <text class="fig-text" x="120" y="175" text-anchor="middle">90</text>
  <text class="fig-text" x="52" y="193" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="193" text-anchor="middle">−18</text>
  <text class="fig-text" x="120" y="193" text-anchor="middle">36</text>
  <text class="fig-text" x="160" y="157">2  R<tspan dy="3">2</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="177" y="175">R<tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <rect class="ten-box" x="32" y="228" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="ten-box" x="32" y="246" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 208 h-4 v56 h4 M142 208 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="223" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="223" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="223" text-anchor="middle">−22</text>
  <text class="fig-text" x="52" y="241" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="241" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="241" text-anchor="middle">−2</text>
  <text class="fig-text" x="52" y="259" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="259" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="259" text-anchor="middle">−2</text>
  <text class="fig-text" x="160" y="223">3  divide R<tspan dy="3">2</tspan><tspan dy="-3"> by −45</tspan></text>
  <text class="fig-text" x="177" y="241">and R<tspan dy="3">3</tspan><tspan dy="-3"> by −18</tspan></text>
  <path class="fig-line" d="M8 268 H292"/>
  <rect class="ten-box" x="32" y="312" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 274 h-4 v56 h4 M142 274 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="289" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="289" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="289" text-anchor="middle">−22</text>
  <text class="fig-note" x="52" y="307" text-anchor="middle">0</text>
  <text class="fig-note" x="86" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="307" text-anchor="middle">−2</text>
  <text class="fig-text" x="52" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="160" y="289">4  R<tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="307">zero row: x<tspan dy="3">3</tspan><tspan dy="-3"> free</tspan></text>
</svg>
```

```html figure=one
<svg viewBox="0 0 300 324" role="img" aria-label="Row reduction of A minus I. Start: rows 4, 4, 2; 4, 4, 2; 2, 2, 1. Step 1, R2 minus R1 and 2 R3 minus R1, leaves 4, 4, 2 and two zero rows. Step 2 divides by 2: 2 x1 plus 2 x2 plus x3 equals 0. Step 3 sets x2 to c1 and x3 to c2, giving x1 equals minus c1 minus half c2. Step 4 is left to the reader: split the solution into a c1 part and a c2 part.">
  <style>.one-box { fill: var(--surface); stroke: var(--accent); } .one-bar { fill: none; stroke: var(--fg); } .one-todo { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <path class="one-bar" d="M30 10 h-4 v56 h4 M142 10 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="25" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="61" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="25">A − I</text>
  <path class="fig-line" d="M8 70 H292"/>
  <rect class="one-box" x="32" y="96" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="one-box" x="32" y="114" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="one-bar" d="M30 76 h-4 v56 h4 M142 76 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="91" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="91" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="91" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="160" y="91">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="177" y="109">2R<tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="127">one row left</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-text" x="8" y="154">2  R<tspan dy="3">1</tspan><tspan dy="-3"> / 2</tspan></text>
  <text class="fig-text" x="28" y="172">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 2x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="210">3  free x<tspan dy="3">2</tspan><tspan dy="-3">, x</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="28" y="228">x<tspan dy="3">2</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="28" y="243">x<tspan dy="3">1</tspan><tspan dy="-3"> = −c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">2</tspan><tspan dy="-3">/2</tspan></text>
  <path class="fig-line" d="M8 248 H292"/>
  <text class="fig-text" x="8" y="266">4  your turn</text>
  <rect class="one-todo" x="20" y="272" width="200" height="44" rx="4" pointer-events="none"/>
  <text class="fig-note" x="28" y="286">split into a c<tspan dy="3">1</tspan><tspan dy="-3"> part</tspan></text>
  <text class="fig-note" x="28" y="307">and a c<tspan dy="3">2</tspan><tspan dy="-3"> part</tspan></text>
</svg>
```

```html figure=spaces
<svg viewBox="0 0 300 198" role="img" aria-label="Two views of the eigenspaces of A. Left: the plane E1 seen edge on, as a horizontal line, and the line E10 through (2, 2, 1) crossing it at a right angle. Right: a tilted view of E1 as a flat patch holding the eigenvectors (1, minus 1, 0) and (1, 0, minus 2), with E10 passing through it; the part of E10 behind the plane is dashed.">
  <style>.spaces-plane { fill: none; stroke: var(--muted); stroke-width: 3; } .spaces-patch { fill: var(--muted); fill-opacity: 0.12; stroke: var(--muted); } .spaces-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .spaces-hid { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .spaces-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <defs><marker id="spaces-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="spaces-plane" d="M16 96 H134"/>
  <path class="spaces-line" d="M75 24 V168"/>
  <path class="spaces-vec" d="M75 96 V37" marker-end="url(#spaces-arrow)"/>
  <path class="fig-line" d="M83 96 V88 H75"/>
  <text class="fig-text" x="81" y="30">E<tspan dy="3">10</tspan></text>
  <text class="fig-note" x="69" y="46" text-anchor="end">(2, 2, 1)</text>
  <text class="fig-text" x="16" y="114">E<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="75" y="190" text-anchor="middle">E1 seen edge on</text>
  <path class="spaces-patch" d="M290.1 115.6 L246.8 68 L153.9 88.4 L197.2 136 z"/>
  <path class="spaces-line" d="M222 100 V24"/>
  <path class="spaces-hid" d="M222 100 V172.8"/>
  <path class="spaces-vec" d="M222 100 V37" marker-end="url(#spaces-arrow)"/>
  <path class="spaces-vec" d="M222 100 L254 93" marker-end="url(#spaces-arrow)"/>
  <path class="spaces-vec" d="M222 100 L260.4 119.1" marker-end="url(#spaces-arrow)"/>
  <text class="fig-text" x="228" y="22">E<tspan dy="3">10</tspan></text>
  <text class="fig-note" x="216" y="44" text-anchor="end">(2, 2, 1)</text>
  <text class="fig-text" x="168" y="100">E<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M257 89 L263 64"/>
  <text class="fig-note" x="296" y="58" text-anchor="end">(1, −1, 0)</text>
  <path class="fig-line" d="M262 123 L266 140"/>
  <text class="fig-note" x="296" y="152" text-anchor="end">(1, 0, −2)</text>
  <text class="fig-note" x="222" y="190" text-anchor="middle">tilted view</text>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 150" role="img" aria-label="Two echelon forms side by side. A minus 10 I: rows 1, 10, minus 22; 0, 1, minus 2; 0, 0, 0, with pivots in columns 1 and 2 and column 3 free: 3 minus 2 equals 1. A minus I: rows 4, 4, 2; 0, 0, 0; 0, 0, 0, with a pivot in column 1 and columns 2 and 3 free: 3 minus 1 equals 2.">
  <style>.count-piv { fill: var(--surface); stroke: var(--accent); } .count-free { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .count-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="74" y="18" text-anchor="middle">A − 10I</text>
  <rect class="count-piv" x="26" y="30" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-piv" x="60" y="50" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-free" x="93" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <path class="count-bar" d="M20 28 h-4 v62 h4 M128 28 h4 v62 h-4"/>
  <text class="fig-text" x="40" y="43" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="43" text-anchor="middle">10</text>
  <text class="fig-note" x="108" y="43" text-anchor="middle">−22</text>
  <text class="fig-note" x="40" y="63" text-anchor="middle">0</text>
  <text class="fig-text" x="74" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="108" y="63" text-anchor="middle">−2</text>
  <text class="fig-note" x="40" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="74" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="108" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="74" y="110" text-anchor="middle">boxed: pivot</text>
  <text class="fig-note" x="74" y="124" text-anchor="middle">dashed: free</text>
  <text class="fig-text" x="74" y="142" text-anchor="middle">3 − 2 = 1 free</text>
  <text class="fig-note" x="226" y="18" text-anchor="middle">A − I</text>
  <rect class="count-piv" x="178" y="30" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-free" x="211" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <rect class="count-free" x="245" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <path class="count-bar" d="M172 28 h-4 v62 h4 M280 28 h4 v62 h-4"/>
  <text class="fig-text" x="192" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="226" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="260" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="192" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="192" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="110" text-anchor="middle">boxed: pivot</text>
  <text class="fig-note" x="226" y="124" text-anchor="middle">dashed: free</text>
  <text class="fig-text" x="226" y="142" text-anchor="middle">3 − 1 = 2 free</text>
</svg>
```

```html figure=shear
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels. Left: N sends the unit square onto the segment from 0 to 1 on the x1 axis. Right: S sends the unit square to the parallelogram with corners (0, 0), (1, 0), (2, 1) and (1, 1). N sends the x1 axis itself to the origin, so the segment is where every other vector lands. In both, the x1 axis is the only line through the origin that the matrix maps into itself, and it holds the eigenvectors.">
  <style>.shear-sq { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .shear-flat { fill: none; stroke: var(--accent); stroke-width: 3; } .shear-par { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="24" y="20">N flattens it</text>
  <path class="fig-line" d="M16 112 H140 M24 120 V40"/>
  <path class="shear-sq" d="M24 112 H74 V62 H24 z"/>
  <path class="shear-flat" d="M24 112 H74"/>
  <text class="fig-note" x="80" y="58">square</text>
  <text class="fig-note" x="49" y="130" text-anchor="middle">image</text>
  <text class="fig-note" x="138" y="104" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="170" y="20">S slants it</text>
  <path class="fig-line" d="M162 112 H292 M170 120 V40"/>
  <path class="shear-par" d="M170 112 L220 112 L270 62 L220 62 z"/>
  <path class="shear-sq" d="M170 112 H220 V62 H170 z"/>
  <text class="fig-note" x="245" y="54" text-anchor="middle">image</text>
  <text class="fig-note" x="290" y="104" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="150" y="152" text-anchor="middle">eigenvectors: x1 axis</text>
</svg>
```
