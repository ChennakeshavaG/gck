---
title: "Diagonal matrices, and when a matrix can be made diagonal"
date: 2026-12-06
description: "What diagonal matrices are, why they are cheap to work with, and which square matrices can be turned into one."
---

The [Cholesky decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/) writes a matrix as $A = LL^\top$, but it only works when $A$ is symmetric and [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/). What about other square matrices? And later, rectangular ones?

Two more [decompositions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) (ways of writing a matrix as a product of simpler ones) will answer those questions: the eigendecomposition, which works on square matrices that have enough eigenvectors, and the singular value decomposition (SVD), which works on any matrix of any shape. Both are built on diagonal matrices, so those come first.

## Triangular matrices, refined

You have already seen [triangular matrices and the diagonal of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). All the matrices in this section are square.

A **lower triangular** matrix has every entry above the diagonal equal to zero. The entries on and below the diagonal can be anything, including zero. For example:

$$
\begin{aligned}
&\begin{bmatrix}
a & 0 & 0 \\
b & c & 0 \\
d & e & f
\end{bmatrix}
\end{aligned}
$$

A diagonal entry is allowed to be zero and the matrix is still lower triangular. The matrix below has a zero in the middle of the diagonal, but nothing above the diagonal is non-zero, so it qualifies:

$$
\begin{aligned}
&\begin{bmatrix}
a & 0 & 0 \\
b & 0 & 0 \\
c & d & e
\end{bmatrix}
\end{aligned}
$$

Only the entries above the diagonal decide.

Two stricter kinds come up often:

- **Strictly lower triangular:** every entry on the diagonal is also zero. The entries below may be anything (including zero).
- **Unit lower triangular:** every diagonal entry is 1. You saw this in the $L$ factor of [LU decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/) when no row is scaled or swapped.

$$
\begin{aligned}
&\text{strictly lower: }
\begin{bmatrix}
0 & 0 & 0 \\
b & 0 & 0 \\
c & d & 0
\end{bmatrix} \\[6pt]
&\text{unit lower: }
\begin{bmatrix}
1 & 0 & 0 \\
b & 1 & 0 \\
c & d & 1
\end{bmatrix}
\end{aligned}
$$

**Upper triangular** is the mirror: every entry below the diagonal is zero. The same three words apply: strictly upper triangular (diagonal also zero) and unit upper triangular (diagonal all ones).

```figure
kinds
Five 3 by 3 grids showing which cells are free, forced to 0, or forced to 1 in each kind.
```

## Diagonal matrices

A **diagonal matrix** is both lower and upper triangular at the same time. Lower triangular forces every entry above the diagonal to zero; upper triangular forces every entry below it to zero. That leaves only the diagonal itself.

A general $n \times n$ diagonal matrix is written $\operatorname{diag}(a_1, \dots, a_n)$. For a 2 by 2:

$$
\operatorname{diag}(a, b)
= \begin{bmatrix}
a & 0 \\ 0 & b
\end{bmatrix}
$$

The diagonal entries themselves may be zero.

### Definiteness of a diagonal matrix

The signs of the diagonal entries give a diagonal matrix one or more of the five names in the table below. The reason is that for a diagonal matrix $D$ with entries $d_1, \dots, d_n$:

$$
x^\top D\, x
= d_1 x_1^2 + \cdots + d_n x_n^2
$$

Every $x_i^2$ is non-negative, so the signs of the $d_i$ control the sign of the whole expression. And you can isolate any single $d_i$ by choosing $x$ to be the $i$-th standard basis vector, which gives $x^\top D\, x = d_i$. So every diagonal entry matters individually.

Recall that a matrix $D$ is [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) when $x^\top D\, x > 0$ for every non-zero $x$, and [positive semi-definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) when $x^\top D\, x \ge 0$ for every $x$. The negative versions reverse the sign: negative definite means $x^\top D\, x < 0$ for every non-zero $x$, and negative semi-definite means $x^\top D\, x \le 0$ for every $x$.

| Entries | Name | Example entries |
| --- | --- | --- |
| all $> 0$ | positive definite | $2, 5$ |
| all $\ge 0$ | positive semi-definite | $2, 0$ |
| all $< 0$ | negative definite | $-1, -3$ |
| all $\le 0$ | negative semi-definite | $-1, 0$ |
| some $> 0$, some $< 0$ | indefinite | $-1, 5$ |

"Semi" allows a zero diagonal entry but does not require one. $\operatorname{diag}(2, 5)$ is positive definite, and it is also positive semi-definite, since "all $> 0$" is a special case of "all $\ge 0$".

A matrix like $\operatorname{diag}(-1, 5)$ has mixed signs and falls into none of the first four categories. It is called **indefinite**.

## Why diagonal matrices are easy

Let $D = \operatorname{diag}(a, b, c)$.

**Determinant.** Because $D$ is triangular, its [determinant is the product of the diagonal entries](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/): $\det D = abc$.

**Inverse.** If every diagonal entry is non-zero, the [inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) is:

$$
D^{-1}
= \operatorname{diag}(1/a,\; 1/b,\; 1/c)
$$

You can check this: $D \cdot D^{-1}$ gives the [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) $I$, because each diagonal product is $a \times 1/a = 1$. If even one diagonal entry is zero, the determinant is zero and there is no inverse.

**Powers.** For any positive integer $k$:

$$
D^k
= \operatorname{diag}(a^k,\; b^k,\; c^k)
$$

This works because every off-diagonal product involves a zero. You raise each diagonal entry to the $k$-th power and you are done.

This entry-by-entry rule applies to diagonal matrices only. Take a non-diagonal matrix $A$:

$$
A = \begin{bmatrix}
1 & 4 \\ 2 & 3
\end{bmatrix}, \quad
A^2 = \begin{bmatrix}
9 & 16 \\ 8 & 17
\end{bmatrix}
$$

$A^2$ is not $\begin{bmatrix} 1 & 16 \\ 4 & 9 \end{bmatrix}$. The off-diagonal entries mix everything together.

```figure
powers
Powers 1 through 5 of D = diag(-1, 5) and A side by side, showing how the diagonal stays simple while the full matrix grows complicated.
```

$D^5 = \operatorname{diag}(-1, 3125)$: each entry raised to the fifth power, and each step from one power to the next takes only 2 multiplications. Getting to $A^5$ the direct way takes four full matrix products ($A^2 = A \cdot A$, $A^3 = A^2 \cdot A$, and so on), and each 2 by 2 product costs 8 multiplications (4 entries, 2 multiplications each). Even with repeated squaring ($A^2$, then $A^4 = A^2 \cdot A^2$, then $A^5 = A^4 \cdot A$), you still need three full products. For an $n \times n$ matrix, each ordinary product takes $n^3$ multiplications; for a diagonal matrix, it takes $n$.

**Storage.** A diagonal matrix is determined by its $n$ diagonal entries. You can store it as a plain array of $n$ numbers instead of an $n \times n$ grid. If you have worked with sparse data structures (a map from index to value, keeping only the non-zero entries), the diagonal case is simpler still: position $i$ implies row $i$, column $i$, so no index mapping is needed. For $n = 1{,}000$, that is 1,000 numbers instead of 1,000,000.

The choice of $D = \operatorname{diag}(-1, 5)$ and $A$ in the figure above is deliberate. The worked check below shows that this $D$ is what this $A$ turns into when it is diagonalized.

## Diagonalizable: the definition

The payoff of diagonal matrices would be limited if you could only use them on matrices that are already diagonal. The idea is to do the hard work on $D$ in place of $A$.

A square matrix $A$ in $\mathbb{R}^{n \times n}$ is **diagonalizable** if there exist an invertible matrix $P$ and a diagonal matrix $D$, both $n \times n$, such that:

$$
D = P^{-1} A P
$$

This applies to square matrices only. For a rectangular $A$, the expression $P^{-1} A P$ with a single $P$ has no matching sizes.

You can rearrange this into two other equivalent forms. Multiply both sides on the left by $P$ (using $P P^{-1} = I$):

$$
P D = A P
$$

Then multiply on the right by $P^{-1}$:

$$
A = P D P^{-1}
$$

With $P$ invertible, all three say the same thing: $D = P^{-1} A P$, or $AP = PD$, or $A = PDP^{-1}$. The order matters because matrix products do not commute: $AP = PD$, not $DP$.

## Reading AP = PD column by column

Write the columns of $P$ as $p_1, \dots, p_n$ and the diagonal of $D$ as $\lambda_1, \dots, \lambda_n$.

The left side, $AP$, applies $A$ to each column of $P$:

$$
AP = [A p_1 \;\; \cdots \;\; A p_n]
$$

The right side, $PD$, multiplies $P$ by a diagonal matrix. A diagonal matrix on the right scales each column of the matrix on its left:

$$
PD = [\lambda_1 p_1 \;\; \cdots \;\; \lambda_n p_n]
$$

(If the diagonal were on the left, $DP$ would scale the rows instead.)

Equal matrices have equal columns, so for each $i$:

$$
A p_i = \lambda_i\, p_i
$$

That is the shape $Ax = \lambda x$: the [eigenvector equation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/). Since $P$ is invertible, none of its columns can be the zero vector, so each $p_i$ is a true [eigenvector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/).

The result: the columns of $P$ are eigenvectors of $A$, and the diagonal entries of $D$ are their eigenvalues, in the same order.

## Worked check

Take $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ and $P = \begin{bmatrix} -2 & 1 \\ 1 & 1 \end{bmatrix}$.

**Step 1: Can $P$ be inverted?** Compute the determinant. $\det P = (-2)(1) - (1)(1) = -3$, which is not zero, so yes.

**Step 2: Find $P^{-1}$.** Using the [2 by 2 inverse shortcut](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) (swap the diagonal, negate the off-diagonal, divide by the determinant):

$$
\begin{aligned}
P^{-1}
&= \frac{1}{-3}
\begin{bmatrix}
1 & -1 \\ -1 & -2
\end{bmatrix} \\
&= \begin{bmatrix}
-1/3 & 1/3 \\
1/3 & 2/3
\end{bmatrix}
\end{aligned}
$$

**Step 3: Compute $AP$.**

$$
\begin{aligned}
&AP \\
&= \begin{bmatrix}
1 & 4 \\ 2 & 3
\end{bmatrix}
\begin{bmatrix}
-2 & 1 \\ 1 & 1
\end{bmatrix} \\
&= \begin{bmatrix}
1(-2)+4(1) & 1(1)+4(1) \\
2(-2)+3(1) & 2(1)+3(1)
\end{bmatrix} \\
&= \begin{bmatrix}
2 & 5 \\ -1 & 5
\end{bmatrix}
\end{aligned}
$$

**Step 4: Compute $P^{-1}(AP)$.**

$$
\begin{aligned}
&P^{-1}(AP) \\
&= \begin{bmatrix}
-1/3 & 1/3 \\
1/3 & 2/3
\end{bmatrix}
\begin{bmatrix}
2 & 5 \\ -1 & 5
\end{bmatrix} \\
&= \begin{bmatrix}
-2/3 - 1/3 & -5/3 + 5/3 \\
2/3 - 2/3 & 5/3 + 10/3
\end{bmatrix} \\
&= \begin{bmatrix}
-1 & 0 \\ 0 & 5
\end{bmatrix}
\end{aligned}
$$

That is $\operatorname{diag}(-1, 5)$. It worked.

### The faster way, without the inverse

You do not need $P^{-1}$ to identify the eigenvalues. Just check column by column whether $AP$ matches a scalar times the original column:

$$
\begin{aligned}
A \begin{bmatrix} -2 \\ 1 \end{bmatrix}
&= \begin{bmatrix} 2 \\ -1 \end{bmatrix}
= -1 \cdot \begin{bmatrix} -2 \\ 1 \end{bmatrix}
\end{aligned}
$$

$$
\begin{aligned}
A \begin{bmatrix} 1 \\ 1 \end{bmatrix}
&= \begin{bmatrix} 5 \\ 5 \end{bmatrix}
= 5 \cdot \begin{bmatrix} 1 \\ 1 \end{bmatrix}
\end{aligned}
$$

Each column of $P$ is an eigenvector. The eigenvalues are $-1$ and $5$, so $D = \operatorname{diag}(-1, 5)$.

```figure
cols
A times each column of P gives a scalar multiple of that column. The scalars are the eigenvalues, and the equation AP = PD holds column by column.
```

A quick sanity check using the [trace and determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/): the trace of $A$ is $1 + 3 = 4$, and $-1 + 5 = 4$. The determinant of $A$ is $3 - 8 = -5$, and $(-1)(5) = -5$. Both match.

```figure
stretch
The two eigenvector directions in the plane. A sends (-2, 1) to (2, -1), the same line reversed, and (1, 1) to (5, 5), the same line stretched five times. The thick arrows are the columns of P; the coloured ones show where A sends them.
```

In this example, $P$ was given. In practice, you find $P$ by computing the eigenvectors of $A$. That is the subject of the next post.

## What happens with a different P

The matrix $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ has two eigenvector lines: through $(-2, 1)$ and through $(1, 1)$. What if the columns of $P$ are not on those lines? The table tries three choices, and its middle column says which columns of $P$ are on an eigenvector line. Before looking at its third row, see if you can predict which second column would clear the last non-zero entry off the diagonal.

| Columns | On a line? | $P^{-1} A P$ |
| --- | --- | --- |
| $(1, 0)$ $(0, 1)$ | none | $\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ |
| $(-2, 1)$ $(0, 1)$ | first | $\begin{bmatrix} -1 & -2 \\ 0 & 5 \end{bmatrix}$ |
| $(-2, 1)$ $(1, 1)$ | both | $\begin{bmatrix} -1 & 0 \\ 0 & 5 \end{bmatrix}$ |

```figure
tryp
Three choices of P and the resulting product, with dashed lines for the two eigenvector directions. Only when both columns lie on eigenvector lines does the result come out diagonal.
```

The pattern: column $i$ of the result has zeros off the diagonal exactly when $p_i$ is an eigenvector. The result is diagonal only when every column is an eigenvector.

The first row uses $P = I$ (the identity), so $P^{-1}AP = A$ itself. The second row gets one zero because one column is an eigenvector and the other is not.

Notice that the two chosen eigenvector lines are different. If both columns were on the same line, they would be linearly dependent, $P$ would have no inverse, and the construction would break down.

$P$ is not unique. You can scale any column by a non-zero number and $D$ stays the same: columns $(-4, 2)$ and $(1, 1)$ also give $\operatorname{diag}(-1, 5)$. And if you swap the columns of $P$, the diagonal entries of $D$ swap too: columns $(1, 1)$ and $(-2, 1)$ give $\operatorname{diag}(5, -1)$.

A quick check that all three results in the table are consistent: each has [trace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) 4 and determinant $-5$. For $\begin{bmatrix} -1 & -2 \\ 0 & 5 \end{bmatrix}$: trace is $-1 + 5 = 4$, determinant is $(-1)(5) - (-2)(0) = -5$.

## When is a matrix diagonalizable?

An $n \times n$ matrix $A$ is diagonalizable exactly when it has $n$ linearly independent eigenvectors. The reason traces back to the construction: $P$ has $n$ columns, each an eigenvector, and $P$ is invertible exactly when its columns are independent. Conversely, if you have $n$ independent eigenvectors, you can arrange them as columns of $P$, and $AP = PD$ holds with $P$ invertible.

### A matrix that fails

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}
$$

This matrix has eigenvalue 1 repeated twice, but its eigenvectors are only the multiples of $(1, 0)$: a single line, not two independent directions. It is [defective](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) and cannot be diagonalized.

A second way to see the same failure: if $A$ were diagonalizable, $D$ would have to be $\operatorname{diag}(1, 1) = I$. But then $PIP^{-1} = I$ for every invertible $P$, and $A$ is not $I$. Contradiction.

### When it works

A sufficient condition: if $A$ has $n$ distinct real eigenvalues, then it is diagonalizable, because [eigenvectors of distinct eigenvalues are linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/).

This is sufficient but not necessary. The identity matrix $I$ has only the eigenvalue 1 (repeated), and it is already diagonal. The matrix:

$$
\begin{bmatrix}
5 & 4 & 2 \\
4 & 5 & 2 \\
2 & 2 & 2
\end{bmatrix}
$$

has eigenvalues 10, 1, 1 and three independent eigenvectors $(2, 2, 1)$, $(1, -1, 0)$, $(1, 0, -2)$, so it is diagonalizable despite the repeated eigenvalue. The rule: when an eigenvalue repeats, count the independent eigenvectors before deciding.

### Diagonalizable and invertible are separate questions

These two properties are independent. $\operatorname{diag}(2, 0)$ is diagonal (so certainly diagonalizable) but has no inverse, since the determinant is zero. The matrix $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has determinant 1 and therefore has an inverse, but it is not diagonalizable.

### Real vs. complex

The matrix $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ is a 90-degree rotation. It has no real eigenvalues, so there is no real $P$ and $D$ that diagonalize it. Its eigenvalues are $i$ and $-i$ (complex, distinct), so it is diagonalizable over the complex numbers with a complex $P$ and $D$. Throughout this post, all matrices are real unless stated otherwise.

## Similar matrices

Two $n \times n$ matrices $A$ and $B$ are **similar** if $B = P^{-1}AP$ for some invertible $P$. Saying "$A$ is diagonalizable" is the same as saying "$A$ is similar to a diagonal matrix whose diagonal holds the eigenvalues of $A$."

Similar matrices share three important quantities:

**Determinant.** The [determinant of a product is the product of the determinants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/):

$$
\begin{aligned}
&\det(P^{-1}AP) \\
&= \det(P^{-1}) \det A \det P \\
&= \det A
\end{aligned}
$$

This holds because $\det(P^{-1}) \det P = \det I = 1$.

**Trace.** Using the identity [$\operatorname{tr}(XY) = \operatorname{tr}(YX)$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/):

$$
\begin{aligned}
\operatorname{tr}(P^{-1}(AP))
&= \operatorname{tr}((AP)P^{-1}) \\
&= \operatorname{tr}(A)
\end{aligned}
$$

**Eigenvalues.** $P^{-1}AP - \lambda I = P^{-1}(A - \lambda I)P$, so it has the same determinant as $A - \lambda I$. The characteristic equation $\det(A - \lambda I) = 0$ is the same for both, so the eigenvalues match. (The eigenvectors generally differ.)

The three products in the table under "What happens with a different P" illustrate this: all three have trace 4 and determinant $-5$.

> **One direction only.** Same eigenvalues, trace, and determinant does not prove similarity. $I$ and $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ both have eigenvalue 1 twice, trace 2, and determinant 1. But $P^{-1}IP = I$ for every invertible $P$, so the two are not similar.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $\operatorname{diag}(a_1, \dots, a_n)$ | Diagonal matrix with entries $a_1, \dots, a_n$ |
| $D$ | A diagonal matrix |
| $P$ | Invertible matrix whose columns are $p_i$ |
| $P^{-1}$ | The inverse of $P$ |
| $p_i$ | The $i$-th column of $P$ (an eigenvector) |
| $\lambda_i$ | The eigenvalue corresponding to $p_i$ |
| $\mathbb{R}^{n \times n}$ | The set of real $n \times n$ matrices |
| $\operatorname{tr}$, $\det$ | Trace, determinant |
| $I$ | The identity matrix |

## What to remember

A diagonal matrix lets you compute determinants, inverses, and powers entry by entry, and each product of two diagonal matrices costs $n$ multiplications instead of $n^3$. A square matrix $A$ is diagonalizable ($A = PDP^{-1}$) exactly when it has $n$ independent eigenvectors, which become the columns of $P$; the eigenvalues fill $D$. Having $n$ distinct real eigenvalues guarantees this, but a repeated eigenvalue may or may not leave you short of eigenvectors.

## Test yourself

1. $D = \operatorname{diag}(2, -3, 4)$. Find its determinant, inverse, $D^2$, and say which of the four definiteness kinds it is (or none).

2. Name each matrix's kind:
   $\begin{bmatrix} 0 & 0 \\ 5 & 0 \end{bmatrix}$ and $\begin{bmatrix} 1 & 0 \\ 5 & 1 \end{bmatrix}$.

3. $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$, $P$ has columns $(1, 1)$ and $(1, -2)$. Without computing $P^{-1}$, find $D$.

4. Same $A$, but swap the columns of $P$. What is $D$ now?

5. Which of these are diagonalizable: $\operatorname{diag}(3, 3)$; $\begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$; $\begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$?

6. Sketch the two eigenvector lines of $\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$, place a column of $P$ on each, and show where $A$ sends them.

> **Answers.**
>
> 1. Determinant: $(2)(-3)(4) = -24$. Inverse: $\operatorname{diag}(1/2,\; -1/3,\; 1/4)$. $D^2 = \operatorname{diag}(4, 9, 16)$. The diagonal has mixed signs ($2 > 0$, $-3 < 0$), so it is none of the four; it is indefinite.
>
> 2. $\begin{bmatrix} 0 & 0 \\ 5 & 0 \end{bmatrix}$ is strictly lower triangular (and also lower triangular). $\begin{bmatrix} 1 & 0 \\ 5 & 1 \end{bmatrix}$ is unit lower triangular (and also lower triangular).
>
> 3. Multiply column by column. $A$ sends $(1, 1)$ to $(5, 5)$, which is $5$ times $(1, 1)$. $A$ sends $(1, -2)$ to $(2, -4)$, which is $2$ times $(1, -2)$. Both are eigenvectors, and $P$ is invertible ($\det P = -2 - 1 = -3 \neq 0$). So $D = \operatorname{diag}(5, 2)$. Check: trace $5 + 2 = 7 = 4 + 3$; determinant $5 \cdot 2 = 10 = 12 - 2$.
>
> 4. $D = \operatorname{diag}(2, 5)$. Swapping the columns of $P$ swaps the diagonal entries of $D$.
>
> 5. $\operatorname{diag}(3, 3)$: yes, it is already diagonal. $\begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$: no. Eigenvalue 3 is repeated twice, but the eigenvectors are only multiples of $(1, 0)$, giving just one independent eigenvector. It is defective. $\begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$: yes. It is upper triangular, so its eigenvalues are 3 and 4 (the diagonal entries), which are distinct.
>
> 6. See the figure of the two eigenvector directions under "Worked check". The eigenvector lines pass through $(-2, 1)$ and $(1, 1)$. $A$ sends $(-2, 1)$ to $(2, -1)$: same line, opposite direction, same length (eigenvalue $-1$). $A$ sends $(1, 1)$ to $(5, 5)$: same line, five times as long (eigenvalue 5).

## Figures

```html figure=kinds
<svg viewBox="0 0 300 212" role="img" aria-label="Five 3 by 3 grids. Lower triangular: the three cells above the diagonal are 0, the rest can be any number. Strictly lower: the diagonal cells are 0 as well. Unit lower: 0 above the diagonal and 1 on it. Upper triangular: the three cells below the diagonal are 0. Diagonal: every cell off the diagonal is 0.">
  <style>.kinds-any { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); } .kinds-zero { fill: none; stroke: var(--line); } .kinds-one { fill: var(--surface); stroke: var(--fg); }</style>
  <text class="fig-note" x="47" y="16" text-anchor="middle">lower</text>
  <rect class="kinds-any" x="15" y="27" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="37" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="47" y="41" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="59" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="69" y="41" text-anchor="middle">0</text>
  <rect class="kinds-any" x="15" y="49" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="37" y="49" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="59" y="49" width="20" height="20" rx="2"/>
  <text class="fig-note" x="69" y="63" text-anchor="middle">0</text>
  <rect class="kinds-any" x="15" y="71" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="37" y="71" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="59" y="71" width="20" height="20" rx="2"/>
  <text class="fig-note" x="150" y="16" text-anchor="middle">strictly lower</text>
  <rect class="kinds-zero" x="118" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="128" y="41" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="140" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="150" y="41" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="162" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="172" y="41" text-anchor="middle">0</text>
  <rect class="kinds-any" x="118" y="49" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="140" y="49" width="20" height="20" rx="2"/>
  <text class="fig-note" x="150" y="63" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="162" y="49" width="20" height="20" rx="2"/>
  <text class="fig-note" x="172" y="63" text-anchor="middle">0</text>
  <rect class="kinds-any" x="118" y="71" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="140" y="71" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="162" y="71" width="20" height="20" rx="2"/>
  <text class="fig-note" x="172" y="85" text-anchor="middle">0</text>
  <text class="fig-note" x="253" y="16" text-anchor="middle">unit lower</text>
  <rect class="kinds-one" x="221" y="27" width="20" height="20" rx="2"/>
  <text class="fig-text" x="231" y="41" text-anchor="middle">1</text>
  <rect class="kinds-zero" x="243" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="253" y="41" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="265" y="27" width="20" height="20" rx="2"/>
  <text class="fig-note" x="275" y="41" text-anchor="middle">0</text>
  <rect class="kinds-any" x="221" y="49" width="20" height="20" rx="2"/>
  <rect class="kinds-one" x="243" y="49" width="20" height="20" rx="2"/>
  <text class="fig-text" x="253" y="63" text-anchor="middle">1</text>
  <rect class="kinds-zero" x="265" y="49" width="20" height="20" rx="2"/>
  <text class="fig-note" x="275" y="63" text-anchor="middle">0</text>
  <rect class="kinds-any" x="221" y="71" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="243" y="71" width="20" height="20" rx="2"/>
  <rect class="kinds-one" x="265" y="71" width="20" height="20" rx="2"/>
  <text class="fig-text" x="275" y="85" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="122" text-anchor="middle">upper</text>
  <rect class="kinds-any" x="15" y="133" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="37" y="133" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="59" y="133" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="15" y="155" width="20" height="20" rx="2"/>
  <text class="fig-note" x="25" y="169" text-anchor="middle">0</text>
  <rect class="kinds-any" x="37" y="155" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="59" y="155" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="15" y="177" width="20" height="20" rx="2"/>
  <text class="fig-note" x="25" y="191" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="37" y="177" width="20" height="20" rx="2"/>
  <text class="fig-note" x="47" y="191" text-anchor="middle">0</text>
  <rect class="kinds-any" x="59" y="177" width="20" height="20" rx="2"/>
  <text class="fig-note" x="150" y="122" text-anchor="middle">diagonal</text>
  <rect class="kinds-any" x="118" y="133" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="140" y="133" width="20" height="20" rx="2"/>
  <text class="fig-note" x="150" y="147" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="162" y="133" width="20" height="20" rx="2"/>
  <text class="fig-note" x="172" y="147" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="118" y="155" width="20" height="20" rx="2"/>
  <text class="fig-note" x="128" y="169" text-anchor="middle">0</text>
  <rect class="kinds-any" x="140" y="155" width="20" height="20" rx="2"/>
  <rect class="kinds-zero" x="162" y="155" width="20" height="20" rx="2"/>
  <text class="fig-note" x="172" y="169" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="118" y="177" width="20" height="20" rx="2"/>
  <text class="fig-note" x="128" y="191" text-anchor="middle">0</text>
  <rect class="kinds-zero" x="140" y="177" width="20" height="20" rx="2"/>
  <text class="fig-note" x="150" y="191" text-anchor="middle">0</text>
  <rect class="kinds-any" x="162" y="177" width="20" height="20" rx="2"/>
  <rect class="kinds-any" x="221" y="155" width="20" height="20" rx="2"/>
  <text class="fig-note" x="248" y="163">any</text>
  <text class="fig-note" x="248" y="177">number</text>
</svg>
```

```html figure=powers
<svg viewBox="0 0 300 296" role="img" aria-label="Powers 1 to 5 of a diagonal matrix D and of A, side by side. k = 1: D has minus 1 and 5, A has rows 1, 4 and 2, 3. k = 2: D has 1 and 25, A has rows 9, 16 and 8, 17. k = 3: D has minus 1 and 125, A has rows 41, 84 and 42, 83. k = 4: D has 1 and 625, A has rows 209, 416 and 208, 417. k = 5: D has minus 1 and 3125, A has rows 1041, 2084 and 1042, 2083. The off-diagonal entries of D stay 0. Each new power takes 2 multiplications for D and 8 for A.">
  <style>.powers-hl { fill: var(--surface); stroke: var(--accent); } .powers-br { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="97" y="16" text-anchor="middle">D</text>
  <text class="fig-text" x="226" y="16" text-anchor="middle">A</text>
  <text class="fig-note" x="10" y="51">k = 1</text>
  <rect class="powers-hl" x="59" y="29" width="35" height="17" rx="3"/>
  <text class="fig-text" x="76.5" y="42" text-anchor="middle">−1</text>
  <text class="fig-note" x="117.5" y="42" text-anchor="middle">0</text>
  <text class="fig-note" x="76.5" y="60" text-anchor="middle">0</text>
  <rect class="powers-hl" x="100" y="47" width="35" height="17" rx="3"/>
  <text class="fig-text" x="117.5" y="60" text-anchor="middle">5</text>
  <path class="powers-br" d="M58 26 H54 V68 H58 M136 26 H140 V68 H136"/>
  <text class="fig-note" x="203" y="42" text-anchor="middle">1</text>
  <text class="fig-note" x="249" y="42" text-anchor="middle">4</text>
  <text class="fig-note" x="203" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="249" y="60" text-anchor="middle">3</text>
  <path class="powers-br" d="M182 26 H178 V68 H182 M270 26 H274 V68 H270"/>
  <text class="fig-note" x="10" y="101">k = 2</text>
  <rect class="powers-hl" x="59" y="79" width="35" height="17" rx="3"/>
  <text class="fig-text" x="76.5" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="117.5" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="76.5" y="110" text-anchor="middle">0</text>
  <rect class="powers-hl" x="100" y="97" width="35" height="17" rx="3"/>
  <text class="fig-text" x="117.5" y="110" text-anchor="middle">25</text>
  <path class="powers-br" d="M58 76 H54 V118 H58 M136 76 H140 V118 H136"/>
  <text class="fig-note" x="203" y="92" text-anchor="middle">9</text>
  <text class="fig-note" x="249" y="92" text-anchor="middle">16</text>
  <text class="fig-note" x="203" y="110" text-anchor="middle">8</text>
  <text class="fig-note" x="249" y="110" text-anchor="middle">17</text>
  <path class="powers-br" d="M182 76 H178 V118 H182 M270 76 H274 V118 H270"/>
  <text class="fig-note" x="10" y="151">k = 3</text>
  <rect class="powers-hl" x="59" y="129" width="35" height="17" rx="3"/>
  <text class="fig-text" x="76.5" y="142" text-anchor="middle">−1</text>
  <text class="fig-note" x="117.5" y="142" text-anchor="middle">0</text>
  <text class="fig-note" x="76.5" y="160" text-anchor="middle">0</text>
  <rect class="powers-hl" x="100" y="147" width="35" height="17" rx="3"/>
  <text class="fig-text" x="117.5" y="160" text-anchor="middle">125</text>
  <path class="powers-br" d="M58 126 H54 V168 H58 M136 126 H140 V168 H136"/>
  <text class="fig-note" x="203" y="142" text-anchor="middle">41</text>
  <text class="fig-note" x="249" y="142" text-anchor="middle">84</text>
  <text class="fig-note" x="203" y="160" text-anchor="middle">42</text>
  <text class="fig-note" x="249" y="160" text-anchor="middle">83</text>
  <path class="powers-br" d="M182 126 H178 V168 H182 M270 126 H274 V168 H270"/>
  <text class="fig-note" x="10" y="201">k = 4</text>
  <rect class="powers-hl" x="59" y="179" width="35" height="17" rx="3"/>
  <text class="fig-text" x="76.5" y="192" text-anchor="middle">1</text>
  <text class="fig-note" x="117.5" y="192" text-anchor="middle">0</text>
  <text class="fig-note" x="76.5" y="210" text-anchor="middle">0</text>
  <rect class="powers-hl" x="100" y="197" width="35" height="17" rx="3"/>
  <text class="fig-text" x="117.5" y="210" text-anchor="middle">625</text>
  <path class="powers-br" d="M58 176 H54 V218 H58 M136 176 H140 V218 H136"/>
  <text class="fig-note" x="203" y="192" text-anchor="middle">209</text>
  <text class="fig-note" x="249" y="192" text-anchor="middle">416</text>
  <text class="fig-note" x="203" y="210" text-anchor="middle">208</text>
  <text class="fig-note" x="249" y="210" text-anchor="middle">417</text>
  <path class="powers-br" d="M182 176 H178 V218 H182 M270 176 H274 V218 H270"/>
  <text class="fig-note" x="10" y="251">k = 5</text>
  <rect class="powers-hl" x="59" y="229" width="35" height="17" rx="3"/>
  <text class="fig-text" x="76.5" y="242" text-anchor="middle">−1</text>
  <text class="fig-note" x="117.5" y="242" text-anchor="middle">0</text>
  <text class="fig-note" x="76.5" y="260" text-anchor="middle">0</text>
  <rect class="powers-hl" x="100" y="247" width="35" height="17" rx="3"/>
  <text class="fig-text" x="117.5" y="260" text-anchor="middle">3125</text>
  <path class="powers-br" d="M58 226 H54 V268 H58 M136 226 H140 V268 H136"/>
  <text class="fig-note" x="203" y="242" text-anchor="middle">1041</text>
  <text class="fig-note" x="249" y="242" text-anchor="middle">2084</text>
  <text class="fig-note" x="203" y="260" text-anchor="middle">1042</text>
  <text class="fig-note" x="249" y="260" text-anchor="middle">2083</text>
  <path class="powers-br" d="M182 226 H178 V268 H182 M270 226 H274 V268 H270"/>
  <text class="fig-note" x="97" y="288" text-anchor="middle">2 products a step</text>
  <text class="fig-note" x="226" y="288" text-anchor="middle">8 products a step</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 176" role="img" aria-label="A times the first column of P, (minus 2, 1), is (2, minus 1), which is minus 1 times the same column. A times the second column, (1, 1), is (5, 5), which is 5 times the same column.">
  <style>.cols-hl { fill: var(--surface); stroke: var(--accent); } .cols-br { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="43" y="16" text-anchor="middle">A</text>
  <text class="fig-text" x="107" y="16" text-anchor="middle">P</text>
  <text class="fig-text" x="175" y="16" text-anchor="middle">AP</text>
  <text class="fig-text" x="251" y="16" text-anchor="middle">PD</text>
  <text class="fig-note" x="29" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="57" y="46" text-anchor="middle">4</text>
  <text class="fig-note" x="29" y="64" text-anchor="middle">2</text>
  <text class="fig-note" x="57" y="64" text-anchor="middle">3</text>
  <path class="cols-br" d="M17 30 H13 V72 H17 M69 30 H73 V72 H69"/>
  <text class="fig-note" x="107" y="46" text-anchor="middle">−2</text>
  <text class="fig-note" x="107" y="64" text-anchor="middle">1</text>
  <path class="cols-br" d="M94 30 H90 V72 H94 M120 30 H124 V72 H120"/>
  <text class="fig-note" x="141" y="55" text-anchor="middle">=</text>
  <text class="fig-note" x="175" y="46" text-anchor="middle">2</text>
  <text class="fig-note" x="175" y="64" text-anchor="middle">−1</text>
  <path class="cols-br" d="M162 30 H158 V72 H162 M188 30 H192 V72 H188"/>
  <text class="fig-note" x="207" y="55" text-anchor="middle">=</text>
  <rect class="cols-hl" x="216" y="41" width="24" height="20" rx="3"/>
  <text class="fig-text" x="228" y="55" text-anchor="middle">−1</text>
  <text class="fig-note" x="249" y="55" text-anchor="middle">×</text>
  <text class="fig-note" x="274" y="46" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="64" text-anchor="middle">1</text>
  <path class="cols-br" d="M262 30 H258 V72 H262 M286 30 H290 V72 H286"/>
  <text class="fig-note" x="107" y="88" text-anchor="middle">column 1</text>
  <text class="fig-note" x="175" y="88" text-anchor="middle">column 1</text>
  <text class="fig-note" x="251" y="88" text-anchor="middle">column 1</text>
  <text class="fig-note" x="29" y="120" text-anchor="middle">1</text>
  <text class="fig-note" x="57" y="120" text-anchor="middle">4</text>
  <text class="fig-note" x="29" y="138" text-anchor="middle">2</text>
  <text class="fig-note" x="57" y="138" text-anchor="middle">3</text>
  <path class="cols-br" d="M17 104 H13 V146 H17 M69 104 H73 V146 H69"/>
  <text class="fig-note" x="107" y="120" text-anchor="middle">1</text>
  <text class="fig-note" x="107" y="138" text-anchor="middle">1</text>
  <path class="cols-br" d="M94 104 H90 V146 H94 M120 104 H124 V146 H120"/>
  <text class="fig-note" x="141" y="129" text-anchor="middle">=</text>
  <text class="fig-note" x="175" y="120" text-anchor="middle">5</text>
  <text class="fig-note" x="175" y="138" text-anchor="middle">5</text>
  <path class="cols-br" d="M162 104 H158 V146 H162 M188 104 H192 V146 H188"/>
  <text class="fig-note" x="207" y="129" text-anchor="middle">=</text>
  <rect class="cols-hl" x="216" y="115" width="24" height="20" rx="3"/>
  <text class="fig-text" x="228" y="129" text-anchor="middle">5</text>
  <text class="fig-note" x="249" y="129" text-anchor="middle">×</text>
  <text class="fig-note" x="274" y="120" text-anchor="middle">1</text>
  <text class="fig-note" x="274" y="138" text-anchor="middle">1</text>
  <path class="cols-br" d="M262 104 H258 V146 H262 M286 104 H290 V146 H286"/>
  <text class="fig-note" x="107" y="162" text-anchor="middle">column 2</text>
  <text class="fig-note" x="175" y="162" text-anchor="middle">column 2</text>
  <text class="fig-note" x="251" y="162" text-anchor="middle">column 2</text>
</svg>
```

```html figure=stretch
<svg viewBox="0 0 300 236" role="img" aria-label="The plane with two dashed lines through the origin, one through (minus 2, 1) and one through (1, 1). A sends (minus 2, 1) to (2, minus 1): same line, same length, opposite side. A sends (1, 1) to (5, 5): same line, five times as long.">
  <style>.stretch-dash { fill: none; stroke: var(--muted); stroke-dasharray: 3 4; } .stretch-in { fill: none; stroke: var(--fg); stroke-width: 3; } .stretch-out { fill: none; stroke: var(--accent); stroke-width: 2; } .stretch-ha { fill: var(--accent); } .stretch-hm { fill: var(--fg); }</style>
  <defs><marker id="stretch-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="stretch-ha" d="M0 0 L8 4 L0 8 z"/></marker><marker id="stretch-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="stretch-hm" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M8 170 H288 M100 12 V228"/>
  <path class="stretch-dash" d="M10.4 125.2 L212 226 M44 226 L256.8 13.2"/>
  <path class="stretch-out" d="M100 170 L240 30" marker-end="url(#stretch-a)"/>
  <path class="stretch-out" d="M100 170 L156 198" marker-end="url(#stretch-a)"/>
  <path class="stretch-in" d="M100 170 L128 142" marker-end="url(#stretch-m)"/>
  <path class="stretch-in" d="M100 170 L44 142" marker-end="url(#stretch-m)"/>
  <text class="fig-note" x="44" y="104" text-anchor="middle">column 1</text>
  <text class="fig-note" x="44" y="118" text-anchor="middle">(−2, 1)</text>
  <text class="fig-text" x="164" y="200">−1 times: (2, −1)</text>
  <text class="fig-note" x="138" y="150">column 2: (1, 1)</text>
  <text class="fig-text" x="226" y="34" text-anchor="end">5 times: (5, 5)</text>
</svg>
```

```html figure=tryp
<svg viewBox="0 0 300 196" role="img" aria-label="Three choices of P. columns (1, 0) and (0, 1), 0 of them on an eigenvector line: the product has rows 1, 4 and 2, 3. columns (minus 2, 1) and (0, 1), 1 of them on an eigenvector line: the product has rows minus 1, minus 2 and 0, 5. columns (minus 2, 1) and (1, 1), 2 of them on an eigenvector line: the product has rows minus 1, 0 and 0, 5. Only the third is diagonal.">
  <style>.tryp-fr { fill: none; stroke: var(--line); } .tryp-dash { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .tryp-in { fill: none; stroke: var(--accent); stroke-width: 2.5; } .tryp-ha { fill: var(--accent); } .tryp-hl { fill: var(--surface); stroke: var(--accent); } .tryp-br { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="tryp-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="tryp-ha" d="M0 0 L8 4 L0 8 z"/></marker><marker id="tryp-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="tryp-hm" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="53" y="16" text-anchor="middle">0 on a line</text>
  <rect class="tryp-fr" x="8" y="26" width="90" height="90" rx="3"/>
  <path class="tryp-dash" d="M9 49 L97 93 M9 115 L97 27"/>
  <path class="tryp-in" d="M53 71 L73 71" marker-end="url(#tryp-a)"/>
  <path class="tryp-in" d="M53 71 L53 51" marker-end="url(#tryp-a)"/>
  <text class="fig-note" x="85" y="75" text-anchor="middle">1</text>
  <text class="fig-note" x="53" y="45" text-anchor="middle">2</text>
  <text class="fig-note" x="37" y="148" text-anchor="middle">1</text>
  <text class="fig-note" x="69" y="148" text-anchor="middle">4</text>
  <text class="fig-note" x="37" y="166" text-anchor="middle">2</text>
  <text class="fig-note" x="69" y="166" text-anchor="middle">3</text>
  <path class="tryp-br" d="M23 132 H19 V174 H23 M83 132 H87 V174 H83"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">1 on a line</text>
  <rect class="tryp-fr" x="105" y="26" width="90" height="90" rx="3"/>
  <path class="tryp-dash" d="M106 49 L194 93 M106 115 L194 27"/>
  <path class="tryp-in" d="M150 71 L110 51" marker-end="url(#tryp-a)"/>
  <path class="tryp-in" d="M150 71 L150 51" marker-end="url(#tryp-a)"/>
  <text class="fig-note" x="116" y="43" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="45" text-anchor="middle">2</text>
  <text class="fig-note" x="134" y="148" text-anchor="middle">−1</text>
  <text class="fig-note" x="166" y="148" text-anchor="middle">−2</text>
  <rect class="tryp-hl" x="121" y="153" width="26" height="17" rx="3"/>
  <text class="fig-text" x="134" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="166" y="166" text-anchor="middle">5</text>
  <path class="tryp-br" d="M120 132 H116 V174 H120 M180 132 H184 V174 H180"/>
  <text class="fig-text" x="247" y="16" text-anchor="middle">2 on a line</text>
  <rect class="tryp-fr" x="202" y="26" width="90" height="90" rx="3"/>
  <path class="tryp-dash" d="M203 49 L291 93 M203 115 L291 27"/>
  <path class="tryp-in" d="M247 71 L207 51" marker-end="url(#tryp-a)"/>
  <path class="tryp-in" d="M247 71 L267 51" marker-end="url(#tryp-a)"/>
  <text class="fig-note" x="213" y="43" text-anchor="middle">1</text>
  <text class="fig-note" x="279" y="57" text-anchor="middle">2</text>
  <text class="fig-note" x="231" y="148" text-anchor="middle">−1</text>
  <rect class="tryp-hl" x="250" y="135" width="26" height="17" rx="3"/>
  <text class="fig-text" x="263" y="148" text-anchor="middle">0</text>
  <rect class="tryp-hl" x="218" y="153" width="26" height="17" rx="3"/>
  <text class="fig-text" x="231" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="263" y="166" text-anchor="middle">5</text>
  <path class="tryp-br" d="M217 132 H213 V174 H217 M277 132 H281 V174 H277"/>
  <text class="fig-note" x="150" y="190" text-anchor="middle">P<tspan dy="-4">−1</tspan><tspan dy="4">AP for each choice</tspan></text>
</svg>
```
