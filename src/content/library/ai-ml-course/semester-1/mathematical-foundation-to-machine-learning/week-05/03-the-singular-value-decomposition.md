---
title: "[Draft] The singular value decomposition: a factorisation for any matrix"
date: 2026-12-06
description: "Every real matrix, any shape, any rank, splits into a turn, a stretch and another turn (a turn may include a flip). Here is why, and how to compute it."
---

## The problem with the eigendecomposition

The [eigendecomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/) $A = PDP^{-1}$ is powerful, but it comes with conditions. The matrix $A$ must be square, and it must have $n$ linearly independent [eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/). Both conditions fail often enough to matter.

Most data you meet in practice is not square. A table of 1000 samples with 20 features is a 1000 by 20 matrix. For such a matrix, $Ax$ takes a vector with 20 entries and produces one with 1000, so the equation $Ax = \lambda x$ cannot even be written down: the two sides have different sizes. Eigenvectors do not exist here.

Square matrices can fail too. Take the matrix with rows $(2, -1)$ and $(2, 2)$. Its trace is 4 and its determinant is 6, so the characteristic equation is $\lambda^2 - 4\lambda + 6 = 0$. The discriminant is $16 - 24 = -8$, which is negative: no real eigenvalues at all.

Or take the matrix with rows $(2, 0)$ and $(3, 2)$. Its only eigenvalue is 2, repeated, and its eigenvectors are all multiples of $(0, 1)$. That is only one independent direction, not two. The matrix is [defective](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/).

What we want is a factorisation that works for every real matrix, any shape, any [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/). The singular value decomposition (SVD) is that factorisation. Every real $m \times n$ matrix has one, no exceptions.

The core idea in one line: instead of using one set of eigenvectors for both the input and the output, the SVD uses one set of perpendicular directions for the input and a separate set for the output.

## Two square matrices you can always build

Let $A$ be any real $m \times n$ matrix, with $m$ rows and $n$ columns. What is the size of $A^\top$? It swaps rows and columns, so $A^\top$ is $n \times m$.

Now form two products. The first is $AA^\top$. The [sizes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) work out as $(m \times n)(n \times m)$: the inner dimensions agree, and the result is $m \times m$. The second is $A^\top A$, which is $(n \times m)(m \times n) = n \times n$. Both products always exist, both are always square, whatever the shape of $A$.

```figure
grams
For a 2 by 4 matrix A, both products are square: AA transpose is 2 by 2, and A transpose A is 4 by 4. The blue outlines mark the square results.
```

Both products are also symmetric. The [transpose of a product reverses the order](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), so:

$$
\begin{aligned}
(AA^\top)^\top
  &= (A^\top)^\top A^\top \\
  &= AA^\top
\end{aligned}
$$

The same argument gives $(A^\top A)^\top = A^\top A$. Since both matrices are symmetric, the [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) applies to each of them: their eigenvalues are all real, and they have a full [orthonormal basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/) of eigenvectors. This is true for every $A$, always.

### The eigenvalues are never negative

For any vector $x$ in $\mathbb{R}^n$:

$$
\begin{aligned}
x^\top A^\top A\, x
  &= (Ax)^\top(Ax) \\
  &= \|Ax\|^2 \geq 0
\end{aligned}
$$

So $A^\top A$ is [positive semi-definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/). The same reasoning, with $A^\top$ in place of $A$, shows that $AA^\top$ is positive semi-definite too.

What does this mean for the eigenvalues? Let $v$ be a unit eigenvector of $A^\top A$ with eigenvalue $\lambda$. Then:

$$
\begin{aligned}
\|Av\|^2
  &= v^\top A^\top A\, v \\
  &= v^\top (\lambda v) \\
  &= \lambda
\end{aligned}
$$

The eigenvalue equals a squared length, so $\lambda \geq 0$. Every eigenvalue of $A^\top A$ is non-negative, and likewise for $AA^\top$. If you ever get a negative eigenvalue here, you have made an arithmetic slip.

The payoff: since every eigenvalue is non-negative, its square root is a real number.

### The same non-zero eigenvalues

$A^\top A$ and $AA^\top$ can be different sizes (when $m \neq n$), but they always share the same non-zero eigenvalues, each repeated the same number of times. Only the count of zero eigenvalues can differ.

Here is why. Suppose $A^\top A\, v = \lambda v$ with $\lambda \neq 0$. Multiply both sides on the left by $A$:

$$
AA^\top(Av) = \lambda(Av)
$$

So $Av$ is an eigenvector of $AA^\top$ for the same eigenvalue $\lambda$. And $Av$ is not the zero vector, because $\|Av\|^2 = \lambda\|v\|^2 > 0$. The same argument runs in reverse with $A^\top$, so neither matrix has a non-zero eigenvalue the other lacks.

The number of positive eigenvalues equals $r$, the rank of $A$, in both matrices. The zero eigenvalues fill out the rest: $A^\top A$ has $n - r$ of them, and $AA^\top$ has $m - r$. The reason is that $A^\top A$ and $A$ share the same [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/): $A^\top Ax = 0$ gives $\|Ax\|^2 = 0$, which forces $Ax = 0$. By the [rank-nullity theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/), the null space has dimension $n - r$, so $A^\top A$ has exactly $n - r$ zero eigenvalues.

Since rank $r$ can be at most $\min(m, n)$, there are at most that many positive eigenvalues.

## The form of the SVD

Every real $m \times n$ matrix $A$ can be written as:

$$
A = U\Sigma V^\top
$$

The sizes are forced. $U$ is $m \times m$, $\Sigma$ is $m \times n$ (the same shape as $A$), and $V^\top$ is $n \times n$. The middle matrix must be $m \times n$ because $U$ has $m$ columns and $V^\top$ has $n$ rows.

```figure
shapes
Block shapes of the SVD for a wide matrix (2 by 4, top) and a tall matrix (4 by 3, bottom). Blue squares mark the diagonal entries of Sigma; grey squares are padding zeros. The empty squares in Sigma are zeros too.
```

**$U$** is an [orthogonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/) $m \times m$ matrix. Its columns $u_1, \dots, u_m$ are called the **left singular vectors**. They are eigenvectors of $AA^\top$.

**$V$** is an orthogonal $n \times n$ matrix. Its columns $v_1, \dots, v_n$ are called the **right singular vectors**. They are eigenvectors of $A^\top A$. Notice that the product uses $V^\top$, not $V$: the $v_i$ appear as *rows* of $V^\top$.

The names "left" and "right" refer to where each matrix stands in $U\Sigma V^\top$.

A memory aid: the rows of $A$ give the size of $U$, and the columns of $A$ give the size of $V$.

**$\Sigma$** (capital sigma) has the same shape as $A$. It is zero everywhere except possibly on the diagonal positions $(1,1), (2,2), \dots$ up to $\min(m, n)$ of them. The diagonal entries are the **singular values** $\sigma_1, \sigma_2, \dots$, defined as:

$$
\sigma_i = \sqrt{\lambda_i}
$$

where $\lambda_1 \geq \lambda_2 \geq \cdots$ are the eigenvalues of $A^\top A$ in decreasing order. This gives $\sigma_1 \geq \sigma_2 \geq \cdots \geq 0$. Repeats are allowed. The first $r$ are positive; any remaining diagonal entries are zero. The number $r$ is the rank of $A$.

A note on names: a "singular matrix" means a square matrix with determinant zero. That is a different use of the word. Singular values exist for every matrix, invertible or not. Both $U$ and $V$ are invertible (they are orthogonal).

### The shape of Sigma

$\Sigma$ has the same dimensions as $A$, but only $\min(m, n)$ diagonal places. The rest is filled with zeros.

If $A$ is wide ($n > m$), $\Sigma$ has $n - m$ extra columns of zeros to the right of its diagonal. If $A$ is tall ($m > n$), $\Sigma$ has $m - n$ extra rows of zeros below its diagonal. If $A$ is square, there is no padding.

For example, when $A$ is 2 by 4, $\Sigma$ looks like:

$$
\Sigma = \begin{pmatrix}
\sigma_1 & 0 & 0 & 0 \\
0 & \sigma_2 & 0 & 0
\end{pmatrix}
$$

There are only 2 diagonal places, even though $A^\top A$ is 4 by 4 and has 4 eigenvalues. The other two eigenvalues are guaranteed to be zero (since the rank is at most 2), so nothing is lost.

Before looking at the tall case: if $A$ is 4 by 3, how many diagonal places does $\Sigma$ have? Three, because $\min(4, 3) = 3$. The fourth row is all zeros, the padding.

The extra zeros from padding are forced by the shape. A zero *on the diagonal itself* means something different: it says the rank is below $\min(m, n)$.

### Why this recipe works: connecting back to eigendecompositions

Suppose $A = U\Sigma V^\top$ with $U$ and $V$ orthogonal. Then $A^\top = V\Sigma^\top U^\top$, and:

$$
\begin{aligned}
A^\top A
  &= V\Sigma^\top U^\top
     U\Sigma V^\top \\
  &= V(\Sigma^\top\Sigma)V^\top
\end{aligned}
$$

The middle step uses $U^\top U = I$, which holds because $U$ is orthogonal. The matrix $\Sigma^\top\Sigma$ is $n \times n$, diagonal, with entries $\sigma_1^2, \sigma_2^2, \dots$ (and trailing zeros if $n > m$).

That last line is an [eigendecomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/) of the symmetric matrix $A^\top A$, with $V$ as the orthogonal matrix of eigenvectors (the role $P$ played in the earlier post). So the columns of $V$ must be eigenvectors of $A^\top A$, and $\lambda_i = \sigma_i^2$.

By the same argument:

$$
AA^\top = U(\Sigma\Sigma^\top)U^\top
$$

so the columns of $U$ are eigenvectors of $AA^\top$.

This is the key point: **the singular values of $A$ are square roots of the eigenvalues of $A^\top A$**, not of $A$ itself.

### The singular values are not eigenvalues

For the matrix with rows $(2, 1)$ and $(4, 2)$, the eigenvalues are 4 and 0, but the singular values are 5 and 0. For $\text{diag}(3, -2)$, the eigenvalues are 3 and $-2$, but the singular values are 3 and 2. The negative sign is absorbed into $U$: $V = I$, $u_1 = (1, 0)$, and $u_2 = (0, -1)$. Singular values are never negative.

For a symmetric matrix, the singular values equal the absolute values of the eigenvalues. For a general square matrix, that relationship need not hold.

## The order of work

Here is how to compute the SVD of a real $m \times n$ matrix $A$. The right singular vectors come first, because the left ones are derived from them.

1. Form $A^\top A$ ($n \times n$). Find its eigenvalues, largest first.
2. Find orthonormal eigenvectors $v_1, \dots, v_n$ of $A^\top A$, in the same order. Each must have unit length. If an eigenvalue repeats, make its eigenvectors perpendicular to each other using [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/). As columns, these form $V$. Written as rows, they give $V^\top$ directly.
3. Set $\sigma_i = \sqrt{\lambda_i}$. Build $\Sigma$ in the shape of $A$.
4. For each positive singular value ($i = 1, \dots, r$), compute $u_i = \frac{1}{\sigma_i}Av_i$.
5. If $r < m$, you have fewer than $m$ columns so far. Fill up with unit vectors perpendicular to all earlier ones and to each other (Gram-Schmidt again). Any such choice works.
6. Check: $U\Sigma V^\top = A$.

### Why the formula for $u_i$ works

Starting from $A = U\Sigma V^\top$, multiply on the right by $V$. Since $V^\top V = I$:

$$
AV = U\Sigma
$$

[Reading this column by column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/), just as $AP = PD$ gives $Ap_i = \lambda_i p_i$:

$$
Av_i = \sigma_i u_i
$$

for $i$ up to $\min(m, n)$. (For $i > m$ when $A$ is wide, $Av_i = 0$.) Dividing both sides by $\sigma_i$, which is allowed when $\sigma_i > 0$:

$$
u_i = \frac{1}{\sigma_i}Av_i
$$

This vector automatically has unit length: $\|Av_i\|^2 = \lambda_i$ (shown earlier, under "The eigenvalues are never negative"), so $\|Av_i\| = \sigma_i$, and dividing by $\sigma_i$ leaves length 1.

The vectors $u_1, \dots, u_r$ are also automatically perpendicular to each other. For $i \neq j$, both with positive singular values:

$$
\begin{aligned}
u_i^\top u_j
  &= \frac{v_i^\top A^\top A\, v_j}
     {\sigma_i \sigma_j} \\
  &= \frac{\lambda_j\, v_i^\top v_j}
     {\sigma_i \sigma_j} \\
  &= 0
\end{aligned}
$$

because $v_i$ and $v_j$ are perpendicular.

When $\sigma_i = 0$, we have $\|Av_i\| = 0$, so $Av_i = 0$ and $v_i$ lies in the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$. We cannot divide by zero, so we fill in those columns of $U$ by hand (step 5). The filled-up columns do no harm: they line up with the zero rows of $\Sigma$, so they contribute nothing to the product.

This also proves that every matrix has an SVD. The spectral theorem gives $V$ for any $A$; the formula produces $u_1$ through $u_r$; Gram-Schmidt fills the rest; and $AV = U\Sigma$ holds column by column. No condition on $A$ was used anywhere.

Why not find $U$ separately from $AA^\top$? An eigenvector is determined only up to sign. If you chose $u_i$ and $v_i$ independently, their signs might not match, and the product $U\Sigma V^\top$ would not equal $A$. Deriving $u_i$ from $v_i$ guarantees they are paired correctly.

### What the SVD is not unique in

The singular values themselves are determined by $A$. But $U$ and $V$ are not fully determined. For any $\sigma_i > 0$, you can flip the signs of $v_i$ and $u_i$ together and the product $U\Sigma V^\top$ stays the same. There is further freedom when singular values repeat, and the columns of $U$ and $V$ past the first $r$ can be any orthonormal completion, because they meet only zeros of $\Sigma$.

## Worked example

Let $A$ be the matrix with rows $(2, -1)$ and $(2, 2)$. This is the square matrix from earlier with no real eigenvalues, so it has no real eigendecomposition. The SVD exists all the same.

```figure
steps
The four steps of the SVD for A with rows (2, -1) and (2, 2): eigenvalues 9 and 4, then eigenvectors, then singular values 3 and 2, then the left singular vectors.
```

**Step 1.** $A^\top$ has rows $(2, 2)$ and $(-1, 2)$.

$$
A^\top A = \begin{pmatrix}
8 & 2 \\ 2 & 5
\end{pmatrix}
$$

The entries: $2^2 + 2^2 = 8$, $2 \cdot (-1) + 2 \cdot 2 = 2$, and $(-1)^2 + 2^2 = 5$.

Trace $= 13$, determinant $= 40 - 4 = 36$. The characteristic equation is $\lambda^2 - 13\lambda + 36 = 0$. We need two numbers that add to 13 and multiply to 36: that is 9 and 4. So $\lambda_1 = 9$ and $\lambda_2 = 4$.

**Step 2.** For $\lambda_1 = 9$:

$$
A^\top A - 9I = \begin{pmatrix}
-1 & 2 \\ 2 & -4
\end{pmatrix}
$$

The first row gives $x_1 = 2x_2$, so $v_1 = \frac{1}{\sqrt{5}}(2, 1)$.

For $\lambda_2 = 4$:

$$
A^\top A - 4I = \begin{pmatrix}
4 & 2 \\ 2 & 1
\end{pmatrix}
$$

The first row gives $x_2 = -2x_1$, so $v_2 = \frac{1}{\sqrt{5}}(-1, 2)$.

Quick check: $v_1 \cdot v_2 = -2 + 2 = 0$. Perpendicular. As columns, $v_1$ and $v_2$ give $V$, with rows $(2, -1)$ and $(1, 2)$ over $\sqrt{5}$. Written as rows, they give:

$$
V^\top = \frac{1}{\sqrt{5}}
\begin{pmatrix}
2 & 1 \\ -1 & 2
\end{pmatrix}
$$

**Step 3.** $\sigma_1 = \sqrt{9} = 3$, $\sigma_2 = \sqrt{4} = 2$. Both positive, so rank 2.

$$
\Sigma = \begin{pmatrix}
3 & 0 \\ 0 & 2
\end{pmatrix}
$$

**Step 4.**

$$
\begin{aligned}
u_1 &= \tfrac{1}{3}Av_1 \\
  &= \tfrac{1}{3\sqrt{5}}(3, 6) \\
  &= \tfrac{1}{\sqrt{5}}(1, 2)
\end{aligned}
$$

$$
\begin{aligned}
u_2 &= \tfrac{1}{2}Av_2 \\
  &= \tfrac{1}{2\sqrt{5}}(-4, 2) \\
  &= \tfrac{1}{\sqrt{5}}(-2, 1)
\end{aligned}
$$

$$
U = \frac{1}{\sqrt{5}}
\begin{pmatrix}
1 & -2 \\ 2 & 1
\end{pmatrix}
$$

Step 5 is not needed here: $r = m = 2$, so $U$ already has both its columns.

**Step 6: check.** Multiply $U\Sigma$ first:

$$
U\Sigma = \frac{1}{\sqrt{5}}
\begin{pmatrix}
3 & -4 \\ 6 & 2
\end{pmatrix}
$$

Then $U\Sigma V^\top$:

$$
\begin{aligned}
&\frac{1}{5}
\begin{pmatrix}
6+4 & 3-8 \\
12-2 & 6+4
\end{pmatrix} \\
&= \frac{1}{5}
\begin{pmatrix}
10 & -5 \\ 10 & 10
\end{pmatrix} \\
&= \begin{pmatrix}
2 & -1 \\ 2 & 2
\end{pmatrix}
= A \quad\checkmark
\end{aligned}
$$

As a side check: $AA^\top$ has rows $(5, 2)$ and $(2, 8)$. It is a different matrix, but has the same trace (13), the same determinant (36), and therefore the same eigenvalues 9 and 4.

**One-line check for square $A$:** the absolute value of the determinant equals the product of the singular values. Here $|\det A| = |4 + 2| = 6 = 3 \times 2$. This works because $\det U$ and $\det V$ are each $\pm 1$. This check applies only to square matrices.

### Common mistakes

Using $V$ instead of $V^\top$ gives the wrong matrix: rows $(0.4, -2.2)$ and $(2.8, -0.4)$, not $A$.

Flipping the sign of $u_1$ alone gives rows $(-0.4, -2.2)$ and $(-2.8, -0.4)$, not $A$ either. But flipping both $u_1$ and $v_1$ together recovers $A$, because the two sign changes cancel in the product.

## The picture: turn, stretch, turn

For the same matrix $A$, the product $Ax = U(\Sigma(V^\top x))$ applies three transformations, read right to left:

1. $V^\top$ sends $v_1$ to $(1, 0)$ and $v_2$ to $(0, 1)$. Here that is a clockwise turn of about 26.6 degrees.
2. $\Sigma$ stretches by 3 along the first axis and by 2 along the second.
3. $U$ sends $(1, 0)$ to $u_1$ and $(0, 1)$ to $u_2$. Here that is an anticlockwise turn of about 63.4 degrees.

```figure
moves
The unit circle through the three steps: V transpose turns v1 and v2 onto the axes, Sigma stretches the circle into an ellipse, and U turns the ellipse into its final position. The blue arrow follows v1 to 3u1; the grey arrow follows v2 to 2u2.
```

The unit circle becomes an ellipse. Its half-axes are $\sigma_1 u_1$ (length 3, along $u_1$) and $\sigma_2 u_2$ (length 2, along $u_2$). These are the images of $v_1$ and $v_2$: $Av_1 = 3u_1$, $Av_2 = 2u_2$. So $\sigma_1$ is the largest factor by which $A$ can stretch any unit vector, and that maximum stretch is reached at $v_1$.

[Orthogonal matrices keep lengths and angles](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/), so all the actual stretching happens in $\Sigma$. For a 2 by 2 orthogonal matrix, the transformation is either a rotation (determinant 1) or a reflection (determinant $-1$). In this example, both $U$ and $V$ give rotations.

What shape do you get for other ranks? A 2 by 2 matrix of rank 2 gives an ellipse (or a circle if $\sigma_1 = \sigma_2$). Rank 1 collapses the circle to a line segment. Rank 0 collapses it to a point.

Compared to the eigendecomposition, where the same set of directions serves for input and output, and $P^{-1}$ undoes $P$: here there are two different sets. The $v_i$ handle the input, the $u_i$ handle the output, and in general $V^\top$ does not undo $U$. That is the price the SVD pays for working on every matrix.

When $m \neq n$, the three steps move between spaces of different dimension. $V^\top$ turns (or flips) in $\mathbb{R}^n$. $\Sigma$ also moves from $\mathbb{R}^n$ to $\mathbb{R}^m$ (dropping coordinates or padding with zeros). $U$ turns (or flips) in $\mathbb{R}^m$.

## When the formula gives too few columns

### A tall matrix: one column

Let $A$ be the column vector $(3, 4)$, so $m = 2$ and $n = 1$.

$A^\top A = 3^2 + 4^2 = 25$, a 1 by 1 matrix. The only eigenvalue is 25, so $V = [1]$ and $\sigma_1 = 5$.

$\Sigma$ is 2 by 1: the column $(5,\; 0)$. That trailing zero is a padded row.

The formula gives one left singular vector:

$$
u_1 = \tfrac{1}{5}(3, 4)
    = (3/5,\; 4/5)
$$

But $U$ must be 2 by 2, and we only have one column. The second column needs to be a unit vector perpendicular to $(3, 4)$. There are two choices: $(-4/5, 3/5)$ or $(4/5, -3/5)$. Either one works.

```figure
fill
The column (3, 4) from the origin, with u1 along it and two possible choices of u2 at right angles.
```

Check: $U\Sigma V^\top = 5 u_1 = (3, 4) = A$. The second column $u_2$ never enters the product, because it lines up with the zero in $\Sigma$.

### Rank below min(m, n)

Let $A$ have rows $(2, 1)$ and $(4, 2)$. The second row is twice the first, so the rank is 1.

$$
A^\top A = \begin{pmatrix}
20 & 10 \\ 10 & 5
\end{pmatrix}
$$

Trace $= 25$, determinant $= 100 - 100 = 0$. Eigenvalues: 25 and 0. Singular values: 5 and 0.

$$
\Sigma = \begin{pmatrix}
5 & 0 \\ 0 & 0
\end{pmatrix}
$$

That zero on the diagonal is not padding (both dimensions are 2). It reflects the rank being 1, not 2.

The eigenvectors are $v_1 = \frac{1}{\sqrt{5}}(2, 1)$ and $v_2 = \frac{1}{\sqrt{5}}(-1, 2)$. Notice that $Av_2 = 0$: $v_2$ spans the null space of $A$.

The formula gives only $u_1$:

$$
u_1 = \tfrac{1}{5}Av_1
    = \tfrac{1}{\sqrt{5}}(1, 2)
$$

We choose $u_2 = \frac{1}{\sqrt{5}}(-2, 1)$, perpendicular to $u_1$.

Check: $5\, u_1 v_1^\top$ gives rows $(2, 1)$ and $(4, 2)$. The zero singular value wipes out the $u_2 v_2^\top$ term.

## Why the letter sigma

In statistics, $\sigma$ is the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), the square root of the variance. Here, $\sigma_i = \sqrt{\lambda_i}$, a square root of an eigenvalue. The shape of the formula is the same.

The match is more than cosmetic in one situation: [principal component analysis (PCA)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/). In PCA, the eigenvalues of the covariance matrix (the table of variances and covariances of the features) are variances along the principal directions of the data. Their square roots are standard deviations.

If $X$ is the data matrix with $N$ rows and each column centred (its mean subtracted), then the variance along direction $v_i$ is $\sigma_i^2 / (N - 1)$, where $\sigma_i$ is a singular value of $X$. So the standard deviation along that direction is $\sigma_i / \sqrt{N-1}$, not $\sigma_i$ itself.

For a general matrix $A$, there is no statistical meaning. The standard deviation is only a way to remember the letter.

## A longer example

The next post works through a 2 by 3 matrix where $A^\top A$ has a zero eigenvalue. Its eigenvector is still needed as the last column of $V$, but it gives no column of $U$.

## Symbols

| Symbol | Meaning |
|--------|---------|
| $A$ | any real $m \times n$ matrix |
| $A^\top$ | transpose, $n \times m$ |
| $r$ | rank of $A$ |
| $U$ | $m \times m$ orthogonal matrix |
| $u_i$ | left singular vector |
| $\Sigma$ | "capital sigma": $m \times n$, singular values on diagonal |
| $\sigma_i$ | "sigma i": $i$-th singular value, $\geq 0$ |
| $V$ | $n \times n$ orthogonal matrix |
| $v_i$ | right singular vector |
| $\lambda_i$ | "lambda i": $i$-th eigenvalue of $A^\top A$, $= \sigma_i^2$ |
| $\min(m,n)$ | the smaller of $m$ and $n$ |

## What to remember

Every real matrix $A$ (any shape, any rank) factors as $A = U\Sigma V^\top$, where $U$ and $V$ are orthogonal and $\Sigma$ holds the singular values on its diagonal. The singular values are the square roots of the eigenvalues of $A^\top A$, they are always non-negative, and you find $V$ first from $A^\top A$, then derive $U$ from $V$ using $u_i = Av_i / \sigma_i$.

## Test yourself

1. $A$ is 5 by 3, rank 2. What are the sizes of $U$, $\Sigma$, and $V$? How many positive singular values? How many padded zero rows in $\Sigma$?

2. $A$ has rows $(2, 0)$ and $(3, 2)$. It has eigenvalue 2 repeated twice with only one eigenvector direction (defective). Find its SVD.

3. Why can $A^\top A$ never have a negative eigenvalue?

4. $A$ is the row $(3, 4)$, a 1 by 2 matrix. What are the sizes of $U$, $\Sigma$, and $V$? Find the singular value, $v_1$, $U$, and $v_2$.

5. Find the error: "A has eigenvalues 3 and $-2$, so its singular values are 3 and $-2$."

6. Which factorisation fits: eigendecomposition, SVD, or both?
   - (a) A 100 by 20 data table.
   - (b) The matrix with rows $(1, 1)$ and $(0, 1)$.
   - (c) A symmetric 3 by 3 matrix.

7. Sketch the unit circle and its image under $A$ from the worked example, with $v_1$, $v_2$ and the half-axes of the ellipse marked.

> **Answers.**
>
> 1. $U$ is 5 by 5, $\Sigma$ is 5 by 3, $V$ is 3 by 3. Two positive singular values; $\sigma_3 = 0$ (a diagonal zero, not padding). Two padded zero rows ($5 - 3 = 2$).
>
> 2. $A^\top A$ has rows $(13, 6)$ and $(6, 4)$. Trace 17, determinant $52 - 36 = 16$. Eigenvalues: 16 and 1. Singular values: 4 and 1. $v_1 = \frac{1}{\sqrt{5}}(2, 1)$, $v_2 = \frac{1}{\sqrt{5}}(-1, 2)$. $u_1 = \frac{1}{4\sqrt{5}}(4, 8) = \frac{1}{\sqrt{5}}(1, 2)$. $u_2 = \frac{1}{\sqrt{5}}(-2, 1)$. Check: $|\det A| = 4 = 4 \times 1$.
>
> 3. For a unit eigenvector $v$ with eigenvalue $\lambda$: $\lambda = v^\top A^\top A\, v = \|Av\|^2$, which is a squared length and cannot be negative.
>
> 4. $U$ is 1 by 1, $\Sigma$ is 1 by 2, $V$ is 2 by 2. $AA^\top = 25$, so $\sigma_1 = 5$. ($A^\top A$ has rows $(9, 12)$ and $(12, 16)$, with eigenvalues 25 and 0.) $v_1 = (3/5,\; 4/5)$. $u_1 = \frac{1}{5}(9 + 16)/5 = 1$, so $U = [1]$. $v_2 = (-4/5,\; 3/5)$, the eigenvector for eigenvalue 0. $\Sigma = (5,\; 0)$.
>
> 5. Singular values are never negative. They come from $A^\top A$, not from $A$ directly. For $\text{diag}(3, -2)$ the singular values are 3 and 2. For a non-symmetric matrix, the eigenvalues of $A$ alone do not determine the singular values.
>
> 6. (a) SVD only: the matrix is not square, so there is no eigendecomposition. (b) SVD only: the matrix is defective (eigenvalue 1 repeated, only one eigenvector direction), so the eigendecomposition does not exist. (c) Both: a symmetric matrix is always diagonalisable by the spectral theorem, and the SVD exists for every matrix.
>
> 7. The unit circle has $v_1$ along $\frac{1}{\sqrt{5}}(2, 1)$ and $v_2$ along $\frac{1}{\sqrt{5}}(-1, 2)$. Its image is an ellipse with half-axis of length 3 along $u_1 = \frac{1}{\sqrt{5}}(1, 2)$ and half-axis of length 2 along $u_2 = \frac{1}{\sqrt{5}}(-2, 1)$.

## Figures

```html figure=grams
<svg viewBox="0 0 300 208" role="img" aria-label="For A with 2 rows and 4 columns, A times A transpose is 2 by 2, and A transpose times A is 4 by 4. Both products are square.">
  <style>.grams-cell { fill: none; stroke: var(--muted); } .grams-sq { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <g data-count="8">
    <rect data-item class="grams-cell" x="22.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="36.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="50.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="64.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="22.0" y="64.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="36.0" y="64.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="50.0" y="64.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="64.0" y="64.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="46.7" y="16.0" xml:space="preserve">A</text>
  <text class="fig-note" x="40.1" y="29.0" xml:space="preserve">2×4</text>
  <g data-count="8">
    <rect data-item class="grams-cell" x="96.0" y="36.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="110.0" y="36.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="96.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="110.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="96.0" y="64.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="110.0" y="64.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="96.0" y="78.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="110.0" y="78.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="103.4" y="16.0" xml:space="preserve">A<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="100.1" y="29.0" xml:space="preserve">4×2</text>
  <text class="fig-note" x="150.0" y="68.0" xml:space="preserve">=</text>
  <g data-count="4">
    <rect data-item class="grams-sq" x="200.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="214.0" y="50.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="200.0" y="64.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="214.0" y="64.0" width="14" height="14"/>
  </g>
  <text class="fig-text" x="204.1" y="16.0" xml:space="preserve">AA<tspan dy="-4">T</tspan></text>
  <text class="fig-text" x="204.1" y="29.0" xml:space="preserve">2×2</text>
  <path class="fig-line" d="M8 104 H292"/>
  <g data-count="8">
    <rect data-item class="grams-cell" x="22.0" y="144.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="36.0" y="144.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="22.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="36.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="22.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="36.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="22.0" y="186.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="36.0" y="186.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="29.4" y="124.0" xml:space="preserve">A<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="26.1" y="137.0" xml:space="preserve">4×2</text>
  <g data-count="8">
    <rect data-item class="grams-cell" x="68.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="82.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="96.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="110.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="68.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="82.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="96.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-cell" x="110.0" y="172.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="92.7" y="124.0" xml:space="preserve">A</text>
  <text class="fig-note" x="86.1" y="137.0" xml:space="preserve">2×4</text>
  <text class="fig-note" x="150.0" y="176.0" xml:space="preserve">=</text>
  <g data-count="16">
    <rect data-item class="grams-sq" x="186.0" y="144.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="200.0" y="144.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="214.0" y="144.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="228.0" y="144.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="186.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="200.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="214.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="228.0" y="158.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="186.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="200.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="214.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="228.0" y="172.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="186.0" y="186.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="200.0" y="186.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="214.0" y="186.0" width="14" height="14"/>
    <rect data-item class="grams-sq" x="228.0" y="186.0" width="14" height="14"/>
  </g>
  <text class="fig-text" x="204.1" y="124.0" xml:space="preserve">A<tspan dy="-4">T</tspan><tspan dy="4">A</tspan></text>
  <text class="fig-text" x="204.1" y="137.0" xml:space="preserve">4×4</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 208" role="img" aria-label="Block shapes of the SVD. A 2 by 4 is U 2 by 2 times Sigma 2 by 4 times V transpose 4 by 4; Sigma has two diagonal entries and two extra columns of zeros. A 4 by 3 is U 4 by 4 times Sigma 4 by 3 times V transpose 3 by 3; Sigma has three diagonal entries and one extra row of zeros.">
  <style>.shapes-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .shapes-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .shapes-cell { fill: none; stroke: var(--muted); } .shapes-on { fill: var(--accent); stroke: var(--accent); } .shapes-pad { fill: var(--line); stroke: var(--muted); } </style>
  <g data-count="8">
    <rect data-item class="shapes-cell" x="10.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="24.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="38.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="52.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="10.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="24.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="38.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="52.0" y="64.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="34.7" y="16.0" xml:space="preserve">A</text>
  <text class="fig-note" x="28.1" y="29.0" xml:space="preserve">2×4</text>
  <text class="fig-note" x="75.0" y="68.0" xml:space="preserve">=</text>
  <g data-count="4">
    <rect data-item class="shapes-cell" x="91.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="105.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="91.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="105.0" y="64.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="101.7" y="16.0" xml:space="preserve">U</text>
  <text class="fig-note" x="95.1" y="29.0" xml:space="preserve">2×2</text>
  <g data-count="8">
    <rect data-item class="shapes-cell" x="147.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="133.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="161.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="175.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="161.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="175.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-on" x="133.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-on" x="147.0" y="64.0" width="14" height="14"/>
  </g>
  <path class="shapes-gf" d="M164.0 9.4 V8.0 H158.0 L161.6 12.0 L158.0 16.0 H164.0 V14.6"/>
  <text class="fig-text" x="151.1" y="29.0" xml:space="preserve">2×4</text>
  <g data-count="16">
    <rect data-item class="shapes-cell" x="203.0" y="36.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="36.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="36.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="245.0" y="36.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="203.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="245.0" y="50.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="203.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="245.0" y="64.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="203.0" y="78.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="78.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="78.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="245.0" y="78.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="224.4" y="16.0" xml:space="preserve">V<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="221.1" y="29.0" xml:space="preserve">4×4</text>
  <path class="fig-line" d="M8 104 H292"/>
  <g data-count="12">
    <rect data-item class="shapes-cell" x="10.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="24.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="38.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="10.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="24.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="38.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="10.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="24.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="38.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="10.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="24.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="38.0" y="186.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="27.7" y="124.0" xml:space="preserve">A</text>
  <text class="fig-note" x="21.1" y="137.0" xml:space="preserve">4×3</text>
  <text class="fig-note" x="61.0" y="176.0" xml:space="preserve">=</text>
  <g data-count="16">
    <rect data-item class="shapes-cell" x="77.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="91.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="105.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="119.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="77.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="91.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="105.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="119.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="77.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="91.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="105.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="119.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="77.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="91.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="105.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="119.0" y="186.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="101.7" y="124.0" xml:space="preserve">U</text>
  <text class="fig-note" x="95.1" y="137.0" xml:space="preserve">4×4</text>
  <g data-count="12">
    <rect data-item class="shapes-cell" x="161.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="175.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="147.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="175.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="147.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="161.0" y="172.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="147.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="161.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-pad" x="175.0" y="186.0" width="14" height="14"/>
    <rect data-item class="shapes-on" x="147.0" y="144.0" width="14" height="14"/>
    <rect data-item class="shapes-on" x="161.0" y="158.0" width="14" height="14"/>
    <rect data-item class="shapes-on" x="175.0" y="172.0" width="14" height="14"/>
  </g>
  <path class="shapes-gf" d="M171.0 117.4 V116.0 H165.0 L168.6 120.0 L165.0 124.0 H171.0 V122.6"/>
  <text class="fig-text" x="158.1" y="137.0" xml:space="preserve">4×3</text>
  <g data-count="9">
    <rect data-item class="shapes-cell" x="203.0" y="151.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="151.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="151.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="203.0" y="165.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="165.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="165.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="203.0" y="179.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="217.0" y="179.0" width="14" height="14"/>
    <rect data-item class="shapes-cell" x="231.0" y="179.0" width="14" height="14"/>
  </g>
  <text class="fig-note" x="217.4" y="124.0" xml:space="preserve">V<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="214.1" y="137.0" xml:space="preserve">3×3</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 220" role="img" aria-label="Four steps for the matrix with rows 2, minus 1 and 2, 2. a: A transpose A has rows 8, 2 and 2, 5, with eigenvalues 9 and 4. b: unit eigenvectors v1 = (2, 1) over root 5 and v2 = (minus 1, 2) over root 5. c: singular values 3 and 2. d: u1 = (1, 2) over root 5 and u2 = (minus 2, 1) over root 5.">
  <style>.steps-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .steps-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .steps-br { fill: none; stroke: var(--fg); } .steps-head { fill: var(--accent); }</style>
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="steps-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="steps-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  eigenvalues of A<tspan dy="-4">T</tspan><tspan dy="4">A</tspan></text>
  <text class="fig-note" x="8.0" y="49.0" xml:space="preserve">A<tspan dy="-4">T</tspan><tspan dy="4">A =</tspan></text>
  <text class="fig-note" x="76.0" y="40.0" xml:space="preserve">8</text>
  <text class="fig-note" x="100.0" y="40.0" xml:space="preserve">2</text>
  <text class="fig-note" x="76.0" y="57.0" xml:space="preserve">2</text>
  <text class="fig-note" x="100.0" y="57.0" xml:space="preserve">5</text>
  <path class="steps-br" d="M70 27 H66 V63 H70 M112 27 H116 V63 H112"/>
  <path class="fig-line" d="M132 45 H172" marker-end="url(#steps-arrow)"/>
  <path class="steps-gn" d="M185.0 40.8 Q187.0 40.4 187.6 43.0 L189.4 49.0 M187.2 44.2 L184.8 49.0"/>
  <text class="fig-note" x="184.0" y="49.0" xml:space="preserve">  = 9, 4</text>
  <path class="fig-line" d="M8 72 H292"/>
  <text class="fig-note" x="8.0" y="88.0" xml:space="preserve">b  their unit eigenvectors</text>
  <path class="steps-gn" d="M87.2 105.4 L88.7 104.6 L90.6 109.0 L92.8 99.4 H100.8"/>
  <text class="fig-note" x="8.0" y="109.0" xml:space="preserve">v<tspan dy="3">1</tspan><tspan dy="-3"> = (2, 1)/ 5</tspan></text>
  <path class="steps-gn" d="M241.8 105.4 L243.3 104.6 L245.2 109.0 L247.4 99.4 H255.4"/>
  <text class="fig-note" x="156.0" y="109.0" xml:space="preserve">v<tspan dy="3">2</tspan><tspan dy="-3"> = (−1, 2)/ 5</tspan></text>
  <path class="fig-line" d="M8 122 H292"/>
  <text class="fig-note" x="8.0" y="138.0" xml:space="preserve">c  square roots</text>
  <path class="steps-gf" d="M14.2 153.4 H10.8 A2.8 2.8 0 1 0 12.9 154.3"/>
  <text class="fig-text" x="8.0" y="159.0" xml:space="preserve"> <tspan dy="3">1</tspan><tspan dy="-3"> = 3</tspan></text>
  <path class="steps-gf" d="M162.2 153.4 H158.8 A2.8 2.8 0 1 0 160.9 154.3"/>
  <text class="fig-text" x="156.0" y="159.0" xml:space="preserve"> <tspan dy="3">2</tspan><tspan dy="-3"> = 2</tspan></text>
  <path class="fig-line" d="M8 172 H292"/>
  <text class="fig-note" x="8.0" y="188.0" xml:space="preserve">d  A times v, divided by</text>
  <path class="steps-gn" d="M179.2 182.4 H175.8 A2.8 2.8 0 1 0 177.9 183.3"/>
  <path class="steps-gf" d="M87.2 205.4 L88.7 204.6 L90.6 209.0 L92.8 199.4 H100.8"/>
  <text class="fig-text" x="8.0" y="209.0" xml:space="preserve">u<tspan dy="3">1</tspan><tspan dy="-3"> = (1, 2)/ 5</tspan></text>
  <path class="steps-gf" d="M241.8 205.4 L243.3 204.6 L245.2 209.0 L247.4 199.4 H255.4"/>
  <text class="fig-text" x="156.0" y="209.0" xml:space="preserve">u<tspan dy="3">2</tspan><tspan dy="-3"> = (−2, 1)/ 5</tspan></text>
</svg>
```

```html figure=moves
<svg viewBox="0 0 300 290" role="img" aria-label="Four panels for A with rows 2, minus 1 and 2, 2. 1: the unit circle with v1 along (2, 1) and v2 along (minus 1, 2). 2: V transpose turns them onto the horizontal and vertical axes. 3: Sigma stretches by 3 across and 2 up, giving an ellipse. 4: U turns the ellipse so that its long half-axis is 3 times u1, along (1, 2), and its short half-axis is 2 times u2, along (minus 2, 1).">
  <style>.moves-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .moves-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .moves-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .moves-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .moves-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .moves-head { fill: var(--accent); }</style>
  <defs><marker id="moves-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="moves-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="moves-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="9.0" y="20.0" xml:space="preserve">1  start</text>
  <path class="fig-line" d="M9 84 H141 M75 28 V140" stroke-dasharray="2 3"/>
  <path class="moves-shape" d="M58.9 92.0 A18.0 18.0 -26.6 1 1 91.1 76.0 A18.0 18.0 -26.6 1 1 58.9 92.0 z"/>
  <path class="moves-u1" d="M75 84 L91.1 76.0" marker-end="url(#moves-arrowa)"/>
  <path class="moves-u2" d="M75 84 L67.0 67.9" marker-end="url(#moves-arrow)"/>
  <text class="fig-note" x="159.0" y="20.0" xml:space="preserve">2  V<tspan dy="-4">T</tspan><tspan dy="4">: turn</tspan></text>
  <path class="fig-line" d="M159 84 H291 M225 28 V140" stroke-dasharray="2 3"/>
  <path class="moves-shape" d="M207.0 84.0 A18.0 18.0 0.0 1 1 243.0 84.0 A18.0 18.0 0.0 1 1 207.0 84.0 z"/>
  <path class="moves-u1" d="M225 84 L243.0 84.0" marker-end="url(#moves-arrowa)"/>
  <path class="moves-u2" d="M225 84 L225.0 66.0" marker-end="url(#moves-arrow)"/>
  <text class="fig-note" x="9.0" y="162.0" xml:space="preserve">3   : ×3, ×2</text>
  <path class="moves-gn" d="M34.8 155.4 V154.0 H28.8 L32.4 158.0 L28.8 162.0 H34.8 V160.6"/>
  <path class="fig-line" d="M9 226 H141 M75 170 V282" stroke-dasharray="2 3"/>
  <path class="moves-shape" d="M21.0 226.0 A54.0 36.0 0.0 1 1 129.0 226.0 A54.0 36.0 0.0 1 1 21.0 226.0 z"/>
  <path class="moves-u1" d="M75 226 L129.0 226.0" marker-end="url(#moves-arrowa)"/>
  <path class="moves-u2" d="M75 226 L75.0 190.0" marker-end="url(#moves-arrow)"/>
  <text class="fig-text" x="159.0" y="162.0" xml:space="preserve">4  U: turn</text>
  <path class="fig-line" d="M159 226 H291 M225 170 V282" stroke-dasharray="2 3"/>
  <path class="moves-shape" d="M200.9 274.3 A54.0 36.0 -63.4 1 1 249.1 177.7 A54.0 36.0 -63.4 1 1 200.9 274.3 z"/>
  <path class="moves-u1" d="M225 226 L249.1 177.7" marker-end="url(#moves-arrowa)"/>
  <path class="moves-u2" d="M225 226 L192.8 209.9" marker-end="url(#moves-arrow)"/>
  <text class="fig-text" x="95.0" y="74.0" xml:space="preserve">v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="50.0" y="63.0" xml:space="preserve">v<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="254.0" y="171.0" xml:space="preserve">3u<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="170.0" y="206.0" xml:space="preserve">2u<tspan dy="3">2</tspan></text>
</svg>
```

```html figure=fill
<svg viewBox="0 0 300 196" role="img" aria-label="The column (3, 4) drawn from the origin. u1 points along it. u2 is at right angles to u1, and there are two choices, pointing opposite ways.">
  <style>.fill-long { fill: none; stroke: var(--muted); } .fill-dot { fill: var(--muted); } .fill-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .fill-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .fill-head { fill: var(--accent); }</style>
  <defs><marker id="fill-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="fill-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fill-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M20 146 H280 M120 14 V188" stroke-dasharray="2 3"/>
  <path class="fill-long" d="M120 146 L210.0 26.0"/>
  <circle class="fill-dot" cx="210.0" cy="26.0" r="3"/>
  <path class="fill-u1" d="M120 146 L138.0 122.0" marker-end="url(#fill-arrowa)"/>
  <path class="fill-u2" d="M120 146 L96.0 128.0" marker-end="url(#fill-arrow)"/>
  <path class="fill-u2" d="M120 146 L144.0 164.0" stroke-dasharray="4 3" marker-end="url(#fill-arrow)"/>
  <text class="fig-note" x="220.0" y="30.0" xml:space="preserve">(3, 4)</text>
  <text class="fig-text" x="148.0" y="130.0" xml:space="preserve">u<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="76.0" y="120.0" xml:space="preserve">u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="152.0" y="172.0" xml:space="preserve">or this u<tspan dy="3">2</tspan></text>
</svg>
```
