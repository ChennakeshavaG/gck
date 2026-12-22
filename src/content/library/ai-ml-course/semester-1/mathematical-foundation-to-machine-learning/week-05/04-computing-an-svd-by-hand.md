---
title: "[Draft] Computing an SVD by hand: a 2 by 3 example"
date: 2026-12-06
description: "A full five-step SVD of a 2 by 3 matrix, worked entry by entry, with checks at every stage."
---

The [previous post on the SVD](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/) showed what the decomposition means (turn, stretch, turn), why every matrix has one, and worked a small 2 by 2 example. This post does a larger one: a 2 by 3 matrix, start to finish, with every intermediate step written out so you can follow the same recipe on your own matrices.

## The matrix

$$
A =
\begin{bmatrix}
1 & 0 & 1 \\
-2 & 1 & 0
\end{bmatrix}
$$

Two rows, three columns. Because $A$ is not square it has no [eigenvalues or eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) of its own, and so no eigendecomposition. But the [SVD exists for every matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/): we want

$$
A = U \Sigma V^\top
$$

For any $m \times n$ matrix, the sizes are fixed: $U$ is $m \times m$, $\Sigma$ is $m \times n$, $V$ is $n \times n$. Here $m = 2$ and $n = 3$, so $U$ is $2 \times 2$, $\Sigma$ is $2 \times 3$, and $V$ is $3 \times 3$.

What is new compared with the 2 by 2 example in the previous post: a 3 by 3 eigenvalue problem, a zero eigenvalue, and a $\Sigma$ that is not square.

## The plan

Five steps:

1. Compute $A^\top A$.
2. Find its eigenvalues and take square roots to get the singular values.
3. Find its unit eigenvectors, which become the columns of $V$.
4. Assemble $\Sigma$.
5. Get $U$ from the formula $u_i = (1/\sigma_i)\,A v_i$.

Then multiply back to check.

Why start from $A^\top A$ and not from $A$ itself? The matrix $V$ is $3 \times 3$ and its columns are eigenvectors of $A^\top A$, which is also $3 \times 3$. Once $V$ is known, $U$ comes from it by a short formula, so we avoid solving a second eigenvalue problem.

## Step 1: $A^\top A$

The [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) of $A$ is $3 \times 2$:

$$
A^\top =
\begin{bmatrix}
1 & -2 \\
0 & 1 \\
1 & 0
\end{bmatrix}
$$

A useful way to think about $A^\top A$: the entry in row $i$, column $j$ is the dot product of column $i$ and column $j$ of $A$. The reason is that row $i$ of $A^\top$ is column $i$ of $A$. This is true for every matrix.

The columns of $A$ are $c_1 = (1, -2)$, $c_2 = (0, 1)$, $c_3 = (1, 0)$.

```figure
dots
Columns of A and their dot products filling A transpose A. The highlighted entry, row 1 column 2, equals c1 dot c2 = minus 2.
```

We need six dot products, not nine, because $c_i \cdot c_j = c_j \cdot c_i$ and the part below the diagonal is a mirror of the part above.

$$
\begin{aligned}
c_1 \cdot c_1 &= 1 + 4 = 5 \\
c_1 \cdot c_2 &= 0 - 2 = -2 \\
c_1 \cdot c_3 &= 1 + 0 = 1 \\
c_2 \cdot c_2 &= 0 + 1 = 1 \\
c_2 \cdot c_3 &= 0 + 0 = 0 \\
c_3 \cdot c_3 &= 1 + 0 = 1
\end{aligned}
$$

So:

$$
A^\top A =
\begin{bmatrix}
5 & -2 & 1 \\
-2 & 1 & 0 \\
1 & 0 & 1
\end{bmatrix}
$$

Two quick checks. First, the matrix is symmetric, as $A^\top A$ always is. Second, the diagonal entries (5, 1, 1) are the squared lengths of the columns of $A$, so they can never be negative.

## Step 2: eigenvalues and singular values

We need the roots of $|A^\top A - \lambda I| = 0$. The matrix is:

$$
\begin{bmatrix}
5 - \lambda & -2 & 1 \\
-2 & 1 - \lambda & 0 \\
1 & 0 & 1 - \lambda
\end{bmatrix}
$$

This is a [3 by 3 eigenvalue problem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/). To find the [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/), we can expand along any row. Row 3 is the best choice because it contains a zero, which eliminates one term. The cofactor signs in row 3 are $+, -, +$.

The first entry of row 3 is 1. Its minor comes from columns 2 and 3 of rows 1 and 2:

$$
(-2)(0) - (1)(1 - \lambda) = -(1 - \lambda)
$$

The second entry is 0, so its term vanishes.

The third entry is $1 - \lambda$. Its minor comes from columns 1 and 2 of rows 1 and 2:

$$
(5 - \lambda)(1 - \lambda) - 4
$$

Adding the three terms:

$$
\begin{aligned}
&-(1 - \lambda) \\
&+ (1 - \lambda)
  [(5 - \lambda)(1 - \lambda) - 4]
\end{aligned}
$$

Factor out $(1 - \lambda)$ instead of multiplying everything out:

$$
\begin{aligned}
(1 - \lambda)
  &\bigl[(5 - \lambda)(1 - \lambda) \\
  &\quad - 4 - 1\bigr]
\end{aligned}
$$

Expand the bracket inside:

$$
\begin{aligned}
&(5 - \lambda)(1 - \lambda) - 5 \\
  &\quad= \lambda^2 - 6\lambda + 5 - 5 \\
  &\quad= \lambda^2 - 6\lambda \\
  &\quad= \lambda(\lambda - 6)
\end{aligned}
$$

The characteristic equation is therefore:

$$
(1 - \lambda)\,\lambda\,(\lambda - 6) = 0
$$

The roots are $\lambda = 6$, $\lambda = 1$, and $\lambda = 0$. In an SVD the eigenvalues are always listed largest first: $\lambda_1 = 6$, $\lambda_2 = 1$, $\lambda_3 = 0$.

**Checks.** The [trace equals the sum of eigenvalues](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/): $5 + 1 + 1 = 7$ and $6 + 1 + 0 = 7$. The determinant equals their product: $6 \times 1 \times 0 = 0$, and expanding $A^\top A$ along its third row gives $-1 + 1 = 0$ too.

There is an even quicker trace check. For any real matrix $A$, the trace of $A^\top A$ equals the sum of the squares of every entry of $A$. Here: $1 + 0 + 1 + 4 + 1 + 0 = 7$. This also means $\sigma_1^2 + \sigma_2^2 = 7$, a useful sanity check on the singular values.

**Could we have known about the zero?** Yes. $A$ has only 2 rows, so its [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) is at most 2. The matrix $A^\top A$ is $3 \times 3$ but has the same rank as $A$, so at least one of its eigenvalues must be zero. In general, whenever $A$ has more columns than rows ($n > m$), there are at least $n - m$ zero eigenvalues.

**Singular values.** Each singular value is the square root of an eigenvalue:

$$
\sigma_1 = \sqrt{6} \approx 2.449,
\quad \sigma_2 = 1
$$

The third eigenvalue, $\lambda_3 = 0$, has square root 0. But $\Sigma$ is $2 \times 3$ and has only two diagonal places, so this zero does not sit on the diagonal. It shows up as the all-zero third column of $\Sigma$.

There are two positive singular values, confirming that the rank of $A$ is 2.

One more thing worth noting: the eigenvalues of $A^\top A$ are never negative (this was shown in the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/)). If you get a negative root at this stage, it means an arithmetic slip somewhere.

## Step 3: eigenvectors and $V$

For each eigenvalue, solve $(A^\top A - \lambda I)\,x = 0$ and divide the result by its length to get a unit vector.

```figure
vecs
The three eigenvalue equations. For each eigenvalue, the matrix sends a vector to zero, and dividing by its length gives the corresponding column of V.
```

**$\lambda_1 = 6$:**

$$
\begin{bmatrix}
-1 & -2 & 1 \\
-2 & -5 & 0 \\
1 & 0 & -5
\end{bmatrix} x = 0
$$

Pick the two rows that contain a zero; they give the simplest equations. From row 3: $x_1 = 5x_3$. From row 2: $-2x_1 - 5x_2 = 0$, so $x_2 = -2x_3$. Setting $x_3 = 1$:

$$
x = (5,\; -2,\; 1)
$$

Check with row 1: $-5 + 4 + 1 = 0$. Good. The length is $\sqrt{25 + 4 + 1} = \sqrt{30}$, so

$$
v_1 = \frac{1}{\sqrt{30}}(5,\; -2,\; 1)
$$

**$\lambda_2 = 1$:**

$$
\begin{bmatrix}
4 & -2 & 1 \\
-2 & 0 & 0 \\
1 & 0 & 0
\end{bmatrix} x = 0
$$

Row 2 (or row 3) says $x_1 = 0$. Then row 1 gives $-2x_2 + x_3 = 0$, so $x_3 = 2x_2$. Setting $x_2 = 1$:

$$
x = (0,\; 1,\; 2)
$$

Length $\sqrt{5}$, so

$$
v_2 = \frac{1}{\sqrt{5}}(0,\; 1,\; 2)
$$

**$\lambda_3 = 0$:**

The equation $A^\top A\,x = 0$ has the same solutions as $Ax = 0$, for any real $A$ (as noted in the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/)). Since $A$ has only two rows, it is quicker to solve $Ax = 0$ directly:

$$
\begin{aligned}
x_1 + x_3 &= 0 \\
-2x_1 + x_2 &= 0
\end{aligned}
$$

So $x_3 = -x_1$ and $x_2 = 2x_1$. Setting $x_1 = -1$ gives $(-1, -2, 1)$. (Setting $x_1 = 1$ gives $(1, 2, -1)$, the opposite vector, which is equally valid.) Length $\sqrt{1 + 4 + 1} = \sqrt{6}$, so

$$
v_3 = \frac{1}{\sqrt{6}}(-1,\; -2,\; 1)
$$

This vector spans the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$: it is the direction that $A$ sends to zero.

**Perpendicular check.** Before normalizing, verify that the raw eigenvectors are perpendicular. This catches arithmetic errors early:

$$
\begin{aligned}
&(5,-2,1) \cdot (0,1,2) \\
  &\quad= 0 - 2 + 2 = 0 \\[4pt]
&(5,-2,1) \cdot (-1,-2,1) \\
  &\quad= -5 + 4 + 1 = 0 \\[4pt]
&(0,1,2) \cdot (-1,-2,1) \\
  &\quad= 0 - 2 + 2 = 0
\end{aligned}
$$

All three pairs are perpendicular. No [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/) step was needed here: $A^\top A$ is symmetric and has three distinct eigenvalues, so by the [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) the eigenvectors are automatically perpendicular. With a repeated eigenvalue you would need to choose perpendicular eigenvectors within that eigenspace.

**Assembling $V$ and $V^\top$.** The columns of $V$ are $v_1$, $v_2$, $v_3$:

$$
V =
\begin{bmatrix}
\frac{5}{\sqrt{30}}
  & 0
  & \frac{-1}{\sqrt{6}} \\[4pt]
\frac{-2}{\sqrt{30}}
  & \frac{1}{\sqrt{5}}
  & \frac{-2}{\sqrt{6}} \\[4pt]
\frac{1}{\sqrt{30}}
  & \frac{2}{\sqrt{5}}
  & \frac{1}{\sqrt{6}}
\end{bmatrix}
$$

The rows of $V^\top$ are $v_1^\top$, $v_2^\top$, $v_3^\top$. Because $V$ is a square matrix with orthonormal columns, it is an [orthogonal matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/), so its rows are orthonormal too.

## Step 4: $\Sigma$

$\Sigma$ has the same shape as $A$: $2 \times 3$. The singular values sit on the diagonal, and the rest is zero:

$$
\Sigma =
\begin{bmatrix}
\sqrt{6} & 0 & 0 \\
0 & 1 & 0
\end{bmatrix}
$$

Notice: the diagonal holds $\sqrt{6}$ and $1$, the singular values, not the eigenvalues 6 and 1.

The third column is all zeros. That column is the padding that makes $\Sigma$ the right width ($2 \times 3$ instead of $2 \times 2$).

```figure
blocks
Block view of A = U Sigma V transpose, with sizes. The shaded third column of Sigma meets the shaded third row of V transpose, which is v3. Because every entry of v3 is multiplied by zero, v3 adds nothing to the product.
```

In the product $\Sigma V^\top$, the zero column of $\Sigma$ multiplies the third row of $V^\top$, which is $v_3^\top$. So $v_3$ contributes nothing to the product. It is still needed, though: without it, $V$ would not be a $3 \times 3$ orthogonal matrix. And because $v_3$ is multiplied by zero, its sign does not matter: $v_3$ or $-v_3$ gives the same result.

## Step 5: $U$

The formula from the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/) is $u_i = (1/\sigma_i)\,Av_i$, applied only for $\sigma_i > 0$. Here that means $i = 1$ and $i = 2$, giving exactly two columns, which is all a $2 \times 2$ matrix $U$ needs.

A practical tip: keep the square root outside the vector and multiply $A$ by the unnormalized eigenvector first.

**$u_1$:** multiply $A$ by $(5, -2, 1)$:

$$
\begin{aligned}
&A(5,-2,1) \\
  &\quad= (5+0+1,\; -10-2+0) \\
  &\quad= (6,\; -12)
\end{aligned}
$$

So $Av_1 = (6, -12)/\sqrt{30}$. Dividing by $\sigma_1 = \sqrt{6}$:

$$
\begin{aligned}
u_1 &= \frac{1}{\sqrt{6}}
  \cdot \frac{(6,-12)}{\sqrt{30}} \\[4pt]
  &= \frac{(6,-12)}{6\sqrt{5}}
  = \frac{(1,-2)}{\sqrt{5}}
\end{aligned}
$$

(Using $\sqrt{6} \cdot \sqrt{30} = \sqrt{180} = 6\sqrt{5}$.)

**$u_2$:** multiply $A$ by $(0, 1, 2)$:

$$
\begin{aligned}
&A(0,1,2) \\
  &\quad= (0+0+2,\; 0+1+0) \\
  &\quad= (2,\; 1)
\end{aligned}
$$

So $Av_2 = (2, 1)/\sqrt{5}$. Since $\sigma_2 = 1$:

$$
u_2 = \frac{(2, 1)}{\sqrt{5}}
$$

```figure
us
Computing each column of U. A times v1 is divided by sigma 1 to give u1. A times v2 is divided by 1 to give u2. A times v3 is zero, so there is no u3.
```

What about $v_3$? We have $Av_3 = 0$ and $\sqrt{\lambda_3} = 0$. Division by zero has no meaning, so there is no $u_3$. That is fine: $U$ is $2 \times 2$ and has no room for a third column anyway.

Putting the columns together:

$$
U = \frac{1}{\sqrt{5}}
\begin{bmatrix}
1 & 2 \\
-2 & 1
\end{bmatrix}
$$

## The check

**$U$ is orthogonal.** The columns are perpendicular: $(1,-2) \cdot (2,1) = 2 - 2 = 0$. Both $(1,-2)$ and $(2,1)$ have squared length $1 + 4 = 5$, so length $\sqrt{5}$, and dividing by $\sqrt{5}$ makes each length 1. The fact that $u_1$ came out with length exactly 1 is itself a test: if $v_1$ were not a unit vector, or if $\sigma_1$ were wrong, the length would be off.

**Multiply back.** First, $U\Sigma$. Each column of $U$ is multiplied by its singular value, and the zero column of $\Sigma$ produces a zero column:

$$
U\Sigma = \frac{1}{\sqrt{5}}
\begin{bmatrix}
\sqrt{6} & 2 & 0 \\
-2\sqrt{6} & 1 & 0
\end{bmatrix}
$$

Now multiply by $V^\top$. A helpful simplification: $\sqrt{6}/(\sqrt{5}\,\sqrt{30}) = 1/5$ and $1/(\sqrt{5}\,\sqrt{5}) = 1/5$. The zero column means the third row of $V^\top$ contributes nothing, so every entry has the form $(1/5)[\text{first part} + \text{second part}]$.

Try entry $(1,1)$ in full:

$$
\begin{aligned}
(1,1) &= \tfrac{1}{5}
  \bigl(1 \cdot 5 + 2 \cdot 0\bigr) \\
  &= \tfrac{5}{5} = 1
\end{aligned}
$$

That matches $A$. Can you get the other five entries? Try them before reading on.

> **Answers.**
>
> $(1,2)$: $(1/5)(1 \cdot (-2) + 2 \cdot 1) = 0$
>
> $(1,3)$: $(1/5)(1 \cdot 1 + 2 \cdot 2) = 1$
>
> $(2,1)$: $(1/5)(-2 \cdot 5 + 1 \cdot 0) = -2$
>
> $(2,2)$: $(1/5)(-2 \cdot (-2) + 1 \cdot 1) = 1$
>
> $(2,3)$: $(1/5)(-2 \cdot 1 + 1 \cdot 2) = 0$
>
> Result: rows $(1, 0, 1)$ and $(-2, 1, 0)$. That is $A$.

**The final answer:**

$$
\begin{aligned}
A &= U\,\Sigma\,V^\top \\[6pt]
  &= \frac{1}{\sqrt{5}}
  \begin{bmatrix}
  1 & 2 \\ -2 & 1
  \end{bmatrix} \\[6pt]
  &\quad\;
  \begin{bmatrix}
  \sqrt{6} & 0 & 0 \\
  0 & 1 & 0
  \end{bmatrix}
  \,V^\top
\end{aligned}
$$

where the rows of $V^\top$ are $(5,-2,1)/\sqrt{30}$, then $(0,1,2)/\sqrt{5}$, then $(-1,-2,1)/\sqrt{6}$.

## What $A$ does, in the output plane

$A$ takes vectors in $\mathbb{R}^3$ to vectors in $\mathbb{R}^2$. The SVD tells us exactly how:

- $v_1$ goes to $\sqrt{6}\,u_1$,
- $v_2$ goes to $1 \cdot u_2$,
- $v_3$ goes to $0$.

If you take all vectors of length at most 1 in $\mathbb{R}^3$ (a solid ball), $A$ maps them onto a filled ellipse in $\mathbb{R}^2$. The long half-axis has length $\sqrt{6} \approx 2.45$ and points along $u_1$. The short half-axis has length 1 and points along $u_2$. The image is a filled ellipse because $A$ has rank 2: its outputs cover the entire plane. With rank 1 it would be a line segment. The $v_3$ direction, the null space, is flattened to the origin.

```figure
plane
The output plane. The unit ball maps to a filled ellipse with half-axes along u1 (length root 6) and u2 (length 1). The blue arrow is A v1, the grey arrow is A v2, and A v3 is the dot at the origin.
```

## Another way: start from $AA^\top$

> **A smaller eigenvalue problem.** The matrix $AA^\top$ is only $2 \times 2$ here. Its entries are dot products of the rows of $A$:
>
> $$
> AA^\top =
> \begin{bmatrix}
> 2 & -2 \\
> -2 & 5
> \end{bmatrix}
> $$
>
> Trace 7, determinant $10 - 4 = 6$. The characteristic equation is $\lambda^2 - 7\lambda + 6 = 0$, giving $\lambda = 6$ and $\lambda = 1$. These are the same non-zero eigenvalues as $A^\top A$, which is [true for every real matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/).
>
> Its unit eigenvectors are the columns of $U$. For $\lambda = 6$: $AA^\top - 6I$ has rows $(-4, -2)$ and $(-2, -1)$, so $x_2 = -2x_1$, giving $u_1 = (1, -2)/\sqrt{5}$. For $\lambda = 1$: rows $(1, -2)$ and $(-2, 4)$, so $x_1 = 2x_2$, giving $u_2 = (2, 1)/\sqrt{5}$.
>
> Then recover $V$ from $U$ using $v_i = (1/\sigma_i)\,A^\top u_i$, for $\sigma_i > 0$ only:
>
> $$
> \begin{aligned}
> A^\top(1,-2) &= (5,-2,1) \\[4pt]
> v_1 &= \frac{(5,-2,1)}{\sqrt{6}\,\sqrt{5}} \\[4pt]
>   &= \frac{(5,-2,1)}{\sqrt{30}}
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> A^\top(2,1) &= (0,1,2) \\[4pt]
> v_2 &= \frac{(0,1,2)}{\sqrt{5}}
> \end{aligned}
> $$
>
> The vector $v_3$ still comes from the null space of $A$, as before.
>
> Why this works: $A^\top = V\Sigma^\top U^\top$ is an SVD of $A^\top$, so applying the same five-step recipe to $A^\top$ produces $U$ first and $V$ second.
>
> The rule is: one of $U$ and $V$ comes from an eigenvalue problem, and the other is derived from it by the formula. If you solve both eigenvalue problems independently, the signs can disagree, because a unit eigenvector for a non-repeated eigenvalue is only determined up to sign. For example, $u_1 = (-1, 2)/\sqrt{5}$ is also a valid unit eigenvector of $AA^\top$ for eigenvalue 6. Using it with the $v_1$, $v_2$, and $u_2$ from above gives rows $(-1, 0.8, 0.6)$ and $(2, -0.6, 0.8)$, which is not $A$.
>
> With the same choice of signs, both routes give the same factors here (all three eigenvalues are distinct; a repeated eigenvalue introduces further sign and basis choices). The practical advantage: use whichever matrix is smaller. When $A$ has fewer rows than columns, $AA^\top$ is the smaller eigenvalue problem.

## Common mistakes

A few errors that break the result without always producing an obvious size mismatch:

- **Eigenvectors of $AA^\top$ put into $V$.** Those vectors have 2 entries, but $V$ needs 3. They belong in $U$.
- **$V$ instead of $V^\top$ in the product.** The sizes still fit ($3 \times 3$), so there is no dimension warning. The product gives rows $(0.67, 0.40, -1.18)$ and $(-2.16, 0.20, 0.53)$ (rounded), which is not $A$.
- **Eigenvalue in $\Sigma$ instead of its square root.** Writing 6 instead of $\sqrt{6}$ on the diagonal is easy to do and hard to spot until you multiply back.
- **$v_1$ not divided by its length.** Then $Av_1/\sigma_1$ is $(1/\sqrt{6})(6, -12)$, which is $(\sqrt{6}, -2\sqrt{6})$. It has length $\sqrt{30}$, not 1.
- **Order mismatch.** The eigenvalues, the columns of $V$, and the columns of $U$ must all share the same order. Swapping $1$ and $\sqrt{6}$ in $\Sigma$ alone makes the $(1,1)$ entry of the product about 0.41, not 1.

## Symbols

| Symbol | Meaning |
|--------|---------|
| $A$ | $2 \times 3$ matrix of the example |
| $A^\top$ | transpose of $A$, $3 \times 2$ |
| $c_i$ | $i$-th column of $A$ |
| $\lambda_i$ | "lambda i": $i$-th eigenvalue of $A^\top A$, largest first |
| $\sigma_i$ | "sigma i": $\sqrt{\lambda_i}$, singular value |
| $v_i$ | unit eigenvector of $A^\top A$, column of $V$ |
| $u_i$ | column of $U$ |
| $\Sigma$ | "capital sigma": $2 \times 3$, singular values on the diagonal |
| $I$ | identity matrix |

## What to remember

The recipe for the SVD of any real matrix is: form $A^\top A$ (or $AA^\top$ if it is smaller), find its eigenvalues and unit eigenvectors, take square roots for the singular values, and derive the other factor with $u_i = (1/\sigma_i)\,Av_i$ (or $v_i = (1/\sigma_i)\,A^\top u_i$ if you started from $AA^\top$), for the positive $\sigma_i$. Any columns still missing are filled in with unit vectors perpendicular to the rest. Always multiply back to check, and always use one eigenvalue problem to derive the other factor rather than solving both independently.

## Test yourself

1. Let $B$ have rows $(1, 1, 0)$ and $(0, 1, 1)$. Find its SVD.

2. Without any calculation: why must $A^\top A$ have a zero eigenvalue when $A$ is $2 \times 3$?

3. Write an SVD of $A^\top$ ($3 \times 2$) for the $A$ of this post, with no new calculation.

4. A friend's $U$ has $u_1 = (-1, 2)/\sqrt{5}$, with everything else as in this post. Is the product an SVD of $A$? What single change repairs it?

5. $A$ is $2 \times 50$. Which is the smaller eigenvalue problem, $A^\top A$ or $AA^\top$? Which of $U$, $V$ does it give directly?

6. Sketch the block picture of $A = U\Sigma V^\top$ for this $A$, with sizes, and shade the parts that add nothing to the product.

7. From an earlier post: is $(5, -2, 1)$ an eigenvector of $A$?

> **Answers.**
>
> 1. $B^\top B$ has rows $(1,1,0)$, $(1,2,1)$, $(0,1,1)$. Its characteristic polynomial is $(1 - \lambda)\,\lambda\,(\lambda - 3) = 0$, giving eigenvalues 3, 1, 0. Check: trace $1 + 2 + 1 = 4$ equals $1^2 + 1^2 + 0^2 + 0^2 + 1^2 + 1^2$. Eigenvectors: $v_1 = (1,2,1)/\sqrt{6}$, $v_2 = (1,0,-1)/\sqrt{2}$, $v_3 = (1,-1,1)/\sqrt{3}$. Singular values: $\sigma_1 = \sqrt{3}$, $\sigma_2 = 1$. Then $B(1,2,1) = (3,3)$, so $u_1 = (3,3)/(\sqrt{3}\sqrt{6})$, which is $(1,1)/\sqrt{2}$. And $B(1,0,-1) = (1,-1)$, so $u_2 = (1,-1)/\sqrt{2}$. $\Sigma$ has rows $(\sqrt{3}, 0, 0)$ and $(0, 1, 0)$. Flipping both signs of any $v_i$ and $u_i$ together is also valid; $v_3$ may flip alone.
>
> 2. The [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) of $A^\top A$ equals the rank of $A$, which is at most 2. But $A^\top A$ is $3 \times 3$, so it cannot be invertible, meaning at least one eigenvalue is 0.
>
> 3. $A^\top = V\,\Sigma^\top\,U^\top$. The left factor is $V$ ($3 \times 3$), the middle is $\Sigma^\top$ with rows $(\sqrt{6}, 0)$, $(0, 1)$, $(0, 0)$, and the right factor is $U^\top$. Same singular values.
>
> 4. No. $Av_1 = \sqrt{6}\,(1,-2)/\sqrt{5}$, so $u_1$ and $v_1$ do not match. To repair: flip $v_1$ to $(-5, 2, -1)/\sqrt{30}$, or flip $u_1$ back to $(1,-2)/\sqrt{5}$.
>
> 5. $AA^\top$ is $2 \times 2$, against $50 \times 50$ for $A^\top A$. It gives $U$ directly. Then $v_i = (1/\sigma_i)\,A^\top u_i$ for each positive $\sigma_i$, and the remaining columns of $V$ come from an orthonormal basis of the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$ (using [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/)).
>
> 6. Same layout as the block figure above: the third column of $\Sigma$ (all zeros) and the third row of $V^\top$ ($v_3^\top$) are the shaded parts that contribute nothing.
>
> 7. No. $A$ is not square: $A(5,-2,1)$ produces a vector with 2 entries, not 3. The vector $(5,-2,1)$ is an eigenvector of $A^\top A$, not of $A$.

## Figures

```html figure=dots
<svg viewBox="0 0 300 150" role="img" aria-label="A has columns c1 = (1, minus 2), c2 = (0, 1) and c3 = (1, 0). Each entry of A transpose A is the dot product of two of them. The entry in row 1, column 2 is c1 dot c2 = 1 times 0 plus minus 2 times 1 = minus 2. The full matrix has rows 5, minus 2, 1; minus 2, 1, 0; and 1, 0, 1.">
  <style>.dots-br { fill: none; stroke: var(--fg); } .dots-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">A</text>
  <text class="fig-note" x="150.0" y="20.0" xml:space="preserve">A<tspan dy="-4">T</tspan><tspan dy="4">A</tspan></text>
  <rect class="dots-hi" x="14.0" y="50" width="26" height="38" rx="3"/>
  <rect class="dots-hi" x="44.0" y="50" width="26" height="38" rx="3"/>
  <text class="fig-text" x="20.4" y="42.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="50.4" y="42.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="80.4" y="42.0" xml:space="preserve">c<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="23.7" y="65.0" xml:space="preserve">1</text>
  <text class="fig-text" x="53.7" y="65.0" xml:space="preserve">0</text>
  <text class="fig-note" x="83.7" y="65.0" xml:space="preserve">1</text>
  <text class="fig-text" x="20.4" y="82.0" xml:space="preserve">−2</text>
  <text class="fig-text" x="53.7" y="82.0" xml:space="preserve">1</text>
  <text class="fig-note" x="83.7" y="82.0" xml:space="preserve">0</text>
  <path class="dots-br" d="M12.0 52 H8.0 V88 H12.0 M102.0 52 H106.0 V88 H102.0"/>
  <rect class="dots-hi" x="206.0" y="49" width="26" height="21" rx="3"/>
  <text class="fig-note" x="182.4" y="42.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="150.0" y="65.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="212.4" y="42.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="150.0" y="82.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="242.4" y="42.0" xml:space="preserve">c<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="150.0" y="99.0" xml:space="preserve">c<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="185.7" y="65.0" xml:space="preserve">5</text>
  <text class="fig-text" x="212.4" y="65.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="245.7" y="65.0" xml:space="preserve">1</text>
  <text class="fig-note" x="182.4" y="82.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="215.7" y="82.0" xml:space="preserve">1</text>
  <text class="fig-note" x="245.7" y="82.0" xml:space="preserve">0</text>
  <text class="fig-note" x="185.7" y="99.0" xml:space="preserve">1</text>
  <text class="fig-note" x="215.7" y="99.0" xml:space="preserve">0</text>
  <text class="fig-note" x="245.7" y="99.0" xml:space="preserve">1</text>
  <path class="dots-br" d="M174.0 52 H170.0 V105 H174.0 M264.0 52 H268.0 V105 H264.0"/>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-text" x="8.0" y="138.0" xml:space="preserve">c<tspan dy="3">1</tspan><tspan dy="-3"> · c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1×0 + (−2)×1 = −2</tspan></text>
</svg>
```

```html figure=vecs
<svg viewBox="0 0 300 266" role="img" aria-label="Three panels. a: A transpose A minus 6I sends (5, minus 2, 1) to 0, so v1 is that vector over root 30. b: A transpose A minus I sends (0, 1, 2) to 0, so v2 is that vector over root 5. c: A transpose A itself sends (minus 1, minus 2, 1) to 0, so v3 is that vector over root 6.">
  <style>.vecs-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .vecs-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .vecs-br { fill: none; stroke: var(--fg); } .vecs-head { fill: var(--accent); }</style>
  <defs><marker id="vecs-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="vecs-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="vecs-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  A<tspan dy="-4">T</tspan><tspan dy="4">A − 6I</tspan></text>
  <text class="fig-note" x="18.4" y="41.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="44.4" y="41.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="73.7" y="41.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.4" y="58.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="44.4" y="58.0" xml:space="preserve">−5</text>
  <text class="fig-note" x="73.7" y="58.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="75.0" xml:space="preserve">1</text>
  <text class="fig-note" x="47.7" y="75.0" xml:space="preserve">0</text>
  <text class="fig-note" x="70.4" y="75.0" xml:space="preserve">−5</text>
  <path class="vecs-br" d="M12.0 28 H8.0 V81 H12.0 M90.0 28 H94.0 V81 H90.0"/>
  <path class="fig-line" d="M104.0 53 H134.0" marker-end="url(#vecs-arrow)"/>
  <text class="fig-text" x="146.0" y="57.0" xml:space="preserve">(5, −2, 1)/ 30</text>
  <path class="vecs-gf" d="M218.6 53.4 L220.1 52.6 L222.0 57.0 L224.2 47.4 H238.8"/>
  <text class="fig-text" x="146.0" y="20.0" xml:space="preserve">v<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-note" x="8.0" y="108.0" xml:space="preserve">b  A<tspan dy="-4">T</tspan><tspan dy="4">A − I</tspan></text>
  <text class="fig-note" x="21.7" y="129.0" xml:space="preserve">4</text>
  <text class="fig-note" x="44.4" y="129.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="73.7" y="129.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.4" y="146.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="47.7" y="146.0" xml:space="preserve">0</text>
  <text class="fig-note" x="73.7" y="146.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="163.0" xml:space="preserve">1</text>
  <text class="fig-note" x="47.7" y="163.0" xml:space="preserve">0</text>
  <text class="fig-note" x="73.7" y="163.0" xml:space="preserve">0</text>
  <path class="vecs-br" d="M12.0 116 H8.0 V169 H12.0 M90.0 116 H94.0 V169 H90.0"/>
  <path class="fig-line" d="M104.0 141 H134.0" marker-end="url(#vecs-arrow)"/>
  <text class="fig-text" x="146.0" y="145.0" xml:space="preserve">(0, 1, 2)/ 5</text>
  <path class="vecs-gf" d="M212.0 141.4 L213.5 140.6 L215.4 145.0 L217.6 135.4 H225.6"/>
  <text class="fig-text" x="146.0" y="108.0" xml:space="preserve">v<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 180 H292"/>
  <text class="fig-note" x="8.0" y="196.0" xml:space="preserve">c  A<tspan dy="-4">T</tspan><tspan dy="4">A</tspan></text>
  <text class="fig-note" x="21.7" y="217.0" xml:space="preserve">5</text>
  <text class="fig-note" x="44.4" y="217.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="73.7" y="217.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.4" y="234.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="47.7" y="234.0" xml:space="preserve">1</text>
  <text class="fig-note" x="73.7" y="234.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="251.0" xml:space="preserve">1</text>
  <text class="fig-note" x="47.7" y="251.0" xml:space="preserve">0</text>
  <text class="fig-note" x="73.7" y="251.0" xml:space="preserve">1</text>
  <path class="vecs-br" d="M12.0 204 H8.0 V257 H12.0 M90.0 204 H94.0 V257 H90.0"/>
  <path class="fig-line" d="M104.0 229 H134.0" marker-end="url(#vecs-arrow)"/>
  <text class="fig-text" x="146.0" y="233.0" xml:space="preserve">(−1, −2, 1)/ 6</text>
  <path class="vecs-gf" d="M225.2 229.4 L226.7 228.6 L228.6 233.0 L230.8 223.4 H238.8"/>
  <text class="fig-text" x="146.0" y="196.0" xml:space="preserve">v<tspan dy="3">3</tspan></text>
</svg>
```

```html figure=us
<svg viewBox="0 0 300 190" role="img" aria-label="A v1 is (6, minus 12) over root 30; dividing by root 6 gives u1 = (1, minus 2) over root 5. A v2 is (2, 1) over root 5; dividing by 1 gives u2, the same vector. A v3 is (0, 0), and there is no u3.">
  <style>.us-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .us-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .us-head { fill: var(--accent); }</style>
  <defs><marker id="us-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="us-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="us-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">Av<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="200.0" y="20.0" xml:space="preserve">u<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8.0" y="45.0" xml:space="preserve">(6, −12)/ 30</text>
  <path class="us-gn" d="M67.4 41.4 L68.9 40.6 L70.8 45.0 L73.0 35.4 H87.6"/>
  <path class="fig-line" d="M116 41 H190" marker-end="url(#us-arrow)"/>
  <path class="us-gn" d="M139.2 30.4 L140.7 29.6 L142.6 34.0 L144.8 24.4 H152.8"/>
  <text class="fig-note" x="126.0" y="34.0" xml:space="preserve">÷  6</text>
  <text class="fig-text" x="200.0" y="45.0" xml:space="preserve">(1, −2)/ 5</text>
  <path class="us-gf" d="M252.8 41.4 L254.3 40.6 L256.2 45.0 L258.4 35.4 H266.4"/>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="8.0" y="86.0" xml:space="preserve">Av<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="200.0" y="86.0" xml:space="preserve">u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8.0" y="111.0" xml:space="preserve">(2, 1)/ 5</text>
  <path class="us-gn" d="M54.2 107.4 L55.7 106.6 L57.6 111.0 L59.8 101.4 H67.8"/>
  <path class="fig-line" d="M116 107 H190" marker-end="url(#us-arrow)"/>
  <text class="fig-note" x="126.0" y="100.0" xml:space="preserve">÷ 1</text>
  <text class="fig-text" x="200.0" y="111.0" xml:space="preserve">(2, 1)/ 5</text>
  <path class="us-gf" d="M246.2 107.4 L247.7 106.6 L249.6 111.0 L251.8 101.4 H259.8"/>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8.0" y="152.0" xml:space="preserve">Av<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8.0" y="177.0" xml:space="preserve">(0, 0)</text>
  <text class="fig-note" x="200.0" y="177.0" xml:space="preserve">no u<tspan dy="3">3</tspan></text>
</svg>
```

```html figure=blocks
<svg viewBox="0 0 300 132" role="img" aria-label="A, 2 by 3, is U, 2 by 2, times Sigma, 2 by 3, times V transpose, 3 by 3. Sigma holds root 6 and 1 on its diagonal and a third column of zeros, shaded. That column meets the third row of V transpose, also shaded, which is v3, the direction A sends to 0.">
  <style>.blocks-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .blocks-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .blocks-cell { fill: none; stroke: var(--muted); } .blocks-pad { fill: var(--line); stroke: var(--muted); } </style>
  <g data-count="6">
    <rect data-item class="blocks-cell" x="8.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="28.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="48.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="8.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="28.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="48.0" y="70.0" width="20" height="20"/>
  </g>
  <text class="fig-note" x="34.7" y="16.0" xml:space="preserve">A</text>
  <text class="fig-note" x="28.1" y="29.0" xml:space="preserve">2×3</text>
  <text class="fig-note" x="75.0" y="74.0" xml:space="preserve">=</text>
  <g data-count="4">
    <rect data-item class="blocks-cell" x="88.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="108.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="88.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="108.0" y="70.0" width="20" height="20"/>
  </g>
  <text class="fig-note" x="104.7" y="16.0" xml:space="preserve">U</text>
  <text class="fig-note" x="98.1" y="29.0" xml:space="preserve">2×2</text>
  <g data-count="6">
    <rect data-item class="blocks-cell" x="138.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="158.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="138.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="158.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="178.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="178.0" y="70.0" width="20" height="20"/>
  </g>
  <path class="blocks-gf" d="M171.0 9.4 V8.0 H165.0 L168.6 12.0 L165.0 16.0 H171.0 V14.6"/>
  <text class="fig-note" x="158.1" y="29.0" xml:space="preserve">2×3</text>
  <g data-count="9">
    <rect data-item class="blocks-cell" x="208.0" y="40.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="228.0" y="40.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="248.0" y="40.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="208.0" y="60.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="228.0" y="60.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="248.0" y="60.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="208.0" y="80.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="228.0" y="80.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="248.0" y="80.0" width="20" height="20"/>
  </g>
  <text class="fig-note" x="231.4" y="16.0" xml:space="preserve">V<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="228.1" y="29.0" xml:space="preserve">3×3</text>
  <text class="fig-text" x="141.5" y="64.0" xml:space="preserve"> 6</text>
  <path class="blocks-gf" d="M141.5 60.4 L143.0 59.6 L144.9 64.0 L147.1 54.4 H155.1"/>
  <text class="fig-text" x="164.7" y="84.0" xml:space="preserve">1</text>
  <text class="fig-note" x="164.7" y="64.0" xml:space="preserve">0</text>
  <text class="fig-note" x="144.7" y="84.0" xml:space="preserve">0</text>
  <text class="fig-text" x="184.7" y="64.0" xml:space="preserve">0</text>
  <text class="fig-text" x="184.7" y="84.0" xml:space="preserve">0</text>
  <text class="fig-note" x="91.4" y="106.0" xml:space="preserve">u<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="111.4" y="106.0" xml:space="preserve">u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="273.0" y="54.0" xml:space="preserve">v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="273.0" y="74.0" xml:space="preserve">v<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="273.0" y="94.0" xml:space="preserve">v<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="199.6" y="120.0" xml:space="preserve">sent to 0 by A</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 190" role="img" aria-label="The output plane. The unit ball of three-dimensional space lands on a filled ellipse. Its long half-axis is A v1 = root 6 times u1, pointing along (1, minus 2), length about 2.45. Its short half-axis is A v2 = u2, along (2, 1), length 1. A v3 is the origin.">
  <style>.plane-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .plane-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .plane-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .plane-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .plane-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .plane-head { fill: var(--accent); } .plane-dot { fill: var(--fg); }</style>
  <defs><marker id="plane-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="plane-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="plane-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M40 96 H260 M150 10 V182" stroke-dasharray="2 3"/>
  <path class="plane-shape" d="M114.9 25.9 A78.4 32 63.4 1 1 185.1 166.1 A78.4 32 63.4 1 1 114.9 25.9 z"/>
  <path class="plane-u1" d="M150 96 L185.1 166.1" marker-end="url(#plane-arrowa)"/>
  <path class="plane-u2" d="M150 96 L178.6 81.7" marker-end="url(#plane-arrow)"/>
  <circle class="plane-dot" cx="150" cy="96" r="3"/>
  <text class="fig-text" x="199.1" y="168.1" xml:space="preserve">Av<tspan dy="3">1</tspan><tspan dy="-3"> =  6</tspan>u<tspan dy="3">1</tspan></text>
  <path class="plane-gf" d="M238.7 164.5 L240.2 163.7 L242.1 168.1 L244.3 158.5 H252.3"/>
  <text class="fig-note" x="186.6" y="79.7" xml:space="preserve">Av<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="40.0" y="130.0" xml:space="preserve">Av<tspan dy="3">3</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M88 120 L145 99"/>
</svg>
```
