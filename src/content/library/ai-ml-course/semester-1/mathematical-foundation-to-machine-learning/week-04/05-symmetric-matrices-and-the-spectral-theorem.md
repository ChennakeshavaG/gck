---
title: "Symmetric matrices and the spectral theorem"
date: 2026-11-22
description: "Why a real symmetric matrix has only real eigenvalues and can be given perpendicular eigenvectors, checked on a 3 by 3 matrix, with the complex vectors the proof needs."
---

If you have worked with a covariance matrix, you have worked with a symmetric matrix. The covariance matrix of a data set is a table of how each pair of columns varies together, and it is always symmetric. [PCA](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) (principal component analysis, the method that reduces many columns to a few) works by finding the eigenvectors of that matrix. The reason PCA works so cleanly is that symmetric matrices have properties that general matrices do not: their eigenvalues are always real numbers, and their eigenvectors can be chosen perpendicular to each other, one per dimension. A general real matrix can have complex eigenvalues, eigenvectors that meet at any angle, or too few eigenvectors to make a basis. The name for this guarantee is the **spectral theorem**, and this post builds up to it, proves most of it, and shows what it looks like on a concrete matrix.

## A matrix and its transpose share eigenvalues

A reminder: a **symmetric** matrix is a square matrix that equals its own [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), $A^\top = A$. Each entry equals its mirror image across the main diagonal. Every matrix here is square with real entries, until we bring in complex entries near the end. In a line of text, $(1, 0)$ means the column vector with those entries.

Before we look at symmetric matrices specifically, here is a fact about every square matrix (square, because only a square matrix has a determinant). The [eigenvalues](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) of $A$ are the roots of the [characteristic equation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) $|A - \lambda I| = 0$. The eigenvalues of $A^\top$ are the roots of $|A^\top - \lambda I| = 0$. These two polynomials are actually the same polynomial, so the eigenvalues match, with the same repeats.

The argument has three steps. Start with $\det(A - \lambda I)$. First, $\det M = \det M^\top$ for every square matrix $M$ ([a property from an earlier post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)), so set $M = A - \lambda I$ and replace the determinant with the determinant of the transpose. Second, distribute the transpose across the subtraction. Third, $I^\top = I$, so simplify.

```figure
tproof
Three steps showing that det(A minus lambda I) equals det(A transpose minus lambda I), so both matrices have the same characteristic polynomial.
```

The eigenvalues are shared. The eigenvectors, in general, are not. Consider:

$$
\begin{aligned}
A &= \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix},
\quad
A^\top = \begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}
\end{aligned}
$$

Both have eigenvalues 1 and 2. The eigenvectors of $A$ are $(1, 0)$ for 1 and $(1, 1)$ for 2.

Here is a quick check to try before looking at the figure. $(1, 0)$ is an eigenvector of $A$ for eigenvalue 1. Is it also an eigenvector of $A^\top$? Multiply: $A^\top(1, 0) = (1, 1)$, which is not a scalar multiple of $(1, 0)$. So no. The eigenvectors of $A^\top$ are $(1, -1)$ for 1 and $(0, 1)$ for 2.

```figure
same
The eigen directions of A on the left and of its transpose on the right, for the matrix with rows (1, 1) and (0, 2). Same eigenvalues, different directions. Both pairs meet at 45 degrees.
```

Notice that the eigenvectors of $A$ meet at 45 degrees, not at a right angle. This matrix is not symmetric, so we have no reason to expect perpendicular eigenvectors. We will come back to this observation.

## The eigenspace is a null space

Eigenvectors for a particular eigenvalue $\lambda$ are the non-zero solutions of $(A - \lambda I)x = 0$. The full set of solutions to a homogeneous system like this is the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of its coefficient matrix:

$$
\begin{aligned}
E_\lambda &= N(A - \lambda I) \\
&= \{\, x : (A - \lambda I)x = 0 \,\}
\end{aligned}
$$

$E_\lambda$ is the **eigenspace** of $\lambda$, and $N(\cdot)$ is the null space of the matrix in the brackets. It contains every eigenvector for $\lambda$, together with the zero vector (which is in every null space but is never counted as an eigenvector). Like every null space, $E_\lambda$ is a subspace; without the zero vector it would not be one.

For example, the [all-ones 2 by 2 matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) with rows $(1, 1)$ and $(1, 1)$ has eigenvalue $\lambda = 0$. Then $A - 0I = A$, and the null space of $A$ is every multiple of $(1, -1)$. That line through the origin is the eigenspace $E_0$.

## Positive definite matrices, revisited

A symmetric matrix $A$ is [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) when

$$
x^\top A x > 0 \quad \text{for every } x \neq 0
$$

Here $x$ is a column vector and $x^\top A x$ is a single number. The vector $x = 0$ is excluded because it always gives 0. The weaker condition $x^\top A x \geq 0$ for every $x$ is called positive semidefinite.

Consider two symmetric matrices side by side.

The first is $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$, with eigenvalues $\tfrac{5 + \sqrt{5}}{2} \approx 3.62$ and $\tfrac{5 - \sqrt{5}}{2} \approx 1.38$. Expanding $x^\top A x$ gives

$$
\begin{aligned}
x^\top A x &= 2x_1^2 + 2x_1x_2 + 3x_2^2 \\
&= (x_1 + x_2)^2 + x_1^2 + 2x_2^2
\end{aligned}
$$

This is a sum of squares, and it is zero only when $x_1 = 0$ and $x_2 = 0$. So the matrix is positive definite.

The second is $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, with eigenvalues $\sqrt{2} \approx 1.41$ and $-\sqrt{2} \approx -1.41$. At $x = (0, 1)$ the value is $x^\top A x = -1$. One negative value is enough: not positive definite.

```figure
pd
The value of x transpose A x for unit vectors x at every angle from 0 to 180 degrees. Half the circle is enough, since x and minus x give the same value. The first curve stays between 1.38 and 3.62, its eigenvalues, never reaching zero. The second swings between 1.41 and negative 1.41, below zero for part of the way.
```

Both matrices have real eigenvalues. That is because both are symmetric, as the spectral theorem will guarantee. It has nothing to do with positive definiteness; the second matrix shows that.

What positive definiteness adds is that the eigenvalues are positive. The reason: if $Ax = \lambda x$ with $x \neq 0$, multiply on the left by $x^\top$:

$$
x^\top A x = \lambda \, x^\top x
$$

The right side has $x^\top x$, the squared length of $x$, which is positive. The left side is positive by assumption. So $\lambda$ must be positive.

The other direction holds too, for a symmetric matrix: if every eigenvalue is positive, the matrix is positive definite. The full reason comes after we state the spectral theorem. The figure already suggests it: the lowest value of $x^\top A x$ over unit vectors equals the smallest eigenvalue.

## Distinct eigenvalues give independent eigenvectors

Suppose an $n \times n$ matrix $A$ (symmetric or not) has $n$ distinct eigenvalues $\lambda_1, \dots, \lambda_n$, with eigenvectors $x_1, \dots, x_n$. Then $x_1, \dots, x_n$ are [linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/): placed as the columns of a matrix and row-reduced, every column would be a [pivot column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/).

Here is the proof for two eigenvectors. Suppose $c_1 x_1 + c_2 x_2 = 0$. We need to show that $c_1 = 0$ and $c_2 = 0$. Multiply the equation by $A$ on the left to get the first line below. Multiply the original equation by the number $\lambda_2$ to get the second. Subtract the second from the first:

$$
\begin{aligned}
c_1 \lambda_1 x_1 + c_2 \lambda_2 x_2 &= 0 \\
c_1 \lambda_2 x_1 + c_2 \lambda_2 x_2 &= 0 \\
c_1 (\lambda_1 - \lambda_2) x_1 &= 0
\end{aligned}
$$

Since $\lambda_1 \neq \lambda_2$ (the eigenvalues are distinct) and $x_1 \neq 0$ (eigenvectors are non-zero), we get $c_1 = 0$. The original equation then gives $c_2 x_2 = 0$, and since $x_2 \neq 0$, we get $c_2 = 0$. The same argument extends to more eigenvectors by repeating the trick.

Note the condition: the eigenvalues must be distinct. The [3 by 3 matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) from the previous post has eigenvalues 10, 1, 1, so eigenvalue 1 is repeated. The statement above says nothing there. That matrix does have three independent eigenvectors, but for a different reason: it is symmetric.

Also note that "independent" is weaker than "perpendicular." The eigenvectors $(1, 0)$ and $(1, 1)$ of the matrix above, for eigenvalues 1 and 2, are independent but 45 degrees apart.

## The spectral theorem

> **The spectral theorem.** Let $A \in \mathbb{R}^{n \times n}$ be symmetric. Then every eigenvalue of $A$ is real, and there is an [orthonormal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/) [basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of $\mathbb{R}^n$ made of eigenvectors of $A$.

Here $\mathbb{R}^{n \times n}$ means matrices with $n$ rows, $n$ columns, and real entries. Orthonormal vectors $q_1, \dots, q_n$ satisfy

$$
\begin{aligned}
q_i^\top q_j &= 0 \quad (i \neq j) \\
q_i^\top q_i &= 1
\end{aligned}
$$

Every pair is perpendicular, and every vector has length 1.

The theorem says "there is a basis," not "every choice of eigenvectors is one." Two eigenvectors picked for the same eigenvalue need not be perpendicular. The theorem promises that a perpendicular choice exists, not that every choice works.

Being orthonormal has two parts, and they come from two different sources. Length 1 is easy: divide any non-zero vector by its length. Perpendicularity is the deeper property. Dividing by the length does not change the angle between two vectors, so perpendicularity must come from somewhere else. It comes from the symmetry of $A$.

Here is the proof that eigenvectors for different eigenvalues of a real symmetric matrix are perpendicular. Let $Ax_1 = \lambda_1 x_1$ and $Ax_2 = \lambda_2 x_2$ with $\lambda_1 \neq \lambda_2$:

$$
\begin{aligned}
\lambda_1 \, x_1^\top x_2
  &= (A x_1)^\top x_2 \\
  &= x_1^\top A^\top x_2 \\
  &= x_1^\top A x_2 \\
  &= \lambda_2 \, x_1^\top x_2
\end{aligned}
$$

Line by line: $\lambda_1 x_1 = Ax_1$, so replace $\lambda_1 x_1$ with $Ax_1$ and take its transpose. The transpose of a product reverses the order. $A^\top = A$ because $A$ is symmetric. Finally, $Ax_2 = \lambda_2 x_2$.

The first line and the last give $(\lambda_1 - \lambda_2)\, x_1^\top x_2 = 0$. Since $\lambda_1 \neq \lambda_2$, we must have $x_1^\top x_2 = 0$, which means perpendicular.

Try this before reading on: the matrix with rows $(1, 1)$ and $(0, 2)$ has eigenvectors that are not perpendicular. Which line of the working above fails for it?

> **Answers.** The third line, where $A^\top$ is replaced by $A$. That step needs $A^\top = A$, and this matrix is not symmetric.

When an eigenvalue of a real symmetric matrix is repeated, the theorem implies that its eigenspace has dimension equal to its repeat count, so it is a plane or larger. That is, the [algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) always match for a real symmetric matrix. (For a general square matrix, the geometric multiplicity can be smaller.) Two eigenvectors picked from the same eigenspace might not be perpendicular, but [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/) applied inside that eigenspace produces an orthonormal basis of it. Every combination of eigenvectors for the same $\lambda$, as long as it is not zero, is again an eigenvector for $\lambda$, so the new vectors are still eigenvectors.

For the easy case, when all $n$ eigenvalues of an $n \times n$ real symmetric matrix are distinct: the eigenvectors are automatically perpendicular (by the proof above) and non-zero, so they are independent, so they form a basis of $\mathbb{R}^n$. Dividing each by its length gives an orthonormal basis.

We can now finish the positive-definite story. Write any vector $x$ in the orthonormal eigenvector basis as $x = c_1 q_1 + \dots + c_n q_n$. Then

$$
\begin{aligned}
x^\top A x &= \lambda_1 c_1^2
  + \dots + \lambda_n c_n^2
\end{aligned}
$$

When every $\lambda_i$ is positive and $x \neq 0$ (so at least one $c_i$ is non-zero), this sum is positive. That is why "all eigenvalues positive" implies "positive definite" for a symmetric matrix.

## Checking the theorem on a 3 by 3 matrix

Take the symmetric matrix from the [earlier post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/):

$$
A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}
$$

Its eigenvalues are 10, 1, and 1, all real, as the theorem promises. Its eigenvectors are $(2, 2, 1)$ for $\lambda = 10$, and $(1, -1, 0)$ and $(1, 0, -2)$ for $\lambda = 1$.

Before reading the table, compute the dot product of each pair yourself.

| pair | dot product |
| --- | --- |
| $(2,2,1)$ and $(1,-1,0)$ | $2 - 2 + 0 = 0$ |
| $(2,2,1)$ and $(1,0,-2)$ | $2 + 0 - 2 = 0$ |
| $(1,-1,0)$ and $(1,0,-2)$ | $1 + 0 + 0 = 1$ |

The eigenvector for 10 is perpendicular to both eigenvectors for 1: they belong to different eigenvalues, so the proof above guarantees it. The two eigenvectors for 1 are not perpendicular to each other. They were picked from the plane $E_1$ by setting free variables during row reduction, and nothing in that choice forces a right angle.

### Gram-Schmidt inside the eigenspace

To fix this, apply Gram-Schmidt inside $E_1$. Let $v_1 = (1, -1, 0)$ and $v_2 = (1, 0, -2)$.

Step 1: their dot product is 1, their lengths are $\sqrt{2}$ and $\sqrt{5}$, and the cosine of the angle between them is $1/\sqrt{10}$, which gives about 72 degrees.

Step 2: project $v_2$ onto $v_1$. The shadow is

$$
\frac{v_1 \cdot v_2}{v_1 \cdot v_1}\, v_1
  = \tfrac{1}{2}\, v_1
$$

Step 3: subtract the shadow from $v_2$:

$$
\begin{aligned}
w &= v_2 - \tfrac{1}{2}\, v_1 \\
&= (\tfrac{1}{2},\, \tfrac{1}{2},\, -2) \\
&= \tfrac{1}{2}(1, 1, -4)
\end{aligned}
$$

Check: $v_1 \cdot w = 0$, so they are perpendicular.

```figure
gs
Three panels showing Gram-Schmidt in the eigenspace plane E1. First, the two original vectors at about 72 degrees. Second, the shadow of v2 on v1, equal to half of v1. Third, w equals v2 minus the shadow, now at a right angle to v1.
```

The length does not matter yet, so use $(1, 1, -4)$ instead of the half-size version. It is still in $E_1$, so it should still be an eigenvector for $\lambda = 1$. Verify:

$$
\begin{aligned}
A \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
&= \begin{bmatrix}
  5 + 4 - 8 \\ 4 + 5 - 8 \\ 2 + 2 - 8
\end{bmatrix} \\
&= \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
\end{aligned}
$$

Good: $A$ times this vector gives the vector back, confirming eigenvalue 1.

### Normalizing to unit length

The three perpendicular eigenvectors are $(2, 2, 1)$, $(1, -1, 0)$, and $(1, 1, -4)$, with lengths 3, $\sqrt{2}$, and $\sqrt{18} = 3\sqrt{2}$. Divide each by its length:

$$
\begin{aligned}
q_1 &= \tfrac{1}{3} (2, 2, 1) \\
q_2 &= \tfrac{1}{\sqrt{2}} (1, -1, 0) \\
q_3 &= \tfrac{1}{3\sqrt{2}} (1, 1, -4)
\end{aligned}
$$

These three vectors are an orthonormal basis of $\mathbb{R}^3$, all eigenvectors of $A$.

```figure
axes
Two views of the three unit eigenvectors. Left, looking along q1: q2 and q3 at a right angle in the eigenspace plane. Right, looking along q2: q1 and q3 at a right angle.
```

## Rebuilding the matrix from its eigenvectors

Place $q_1, q_2, q_3$ as the columns of a matrix $Q$, in the order of their eigenvalues. Because they are orthonormal, $Q^\top Q = I$, making $Q$ an [orthogonal matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/). Let $\Lambda$ be the diagonal matrix of the eigenvalues in the same order:

$$
\begin{aligned}
A &= Q \Lambda Q^\top \\
\Lambda &= \begin{bmatrix}
  10 & 0 & 0 \\
  0 & 1 & 0 \\
  0 & 0 & 1
\end{bmatrix}
\end{aligned}
$$

This holds for every real symmetric matrix, with an orthonormal set of $n$ eigenvectors as the columns of $Q$.

The reason: the columns of $AQ$ are $Aq_i = \lambda_i q_i$, so $AQ = Q\Lambda$. Multiply both sides on the right by $Q^\top$, and use $QQ^\top = I$ (which holds for a square orthogonal matrix), to get $A = Q\Lambda Q^\top$.

This factorization is called the **eigendecomposition** of $A$. A preview here; the [full treatment comes later](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/).

Reading $Q\Lambda Q^\top x$ from right to left tells you what the matrix does geometrically. $Q^\top$ rotates $x$ so that the eigenvectors land on the coordinate axes. $\Lambda$ stretches along each axis by its eigenvalue. $Q$ rotates back. ("Rotate" is exact when $\det Q = 1$. When $\det Q = -1$ there is also a mirror flip; changing the sign of one column of $Q$ fixes that.)

```figure
qlq
Four panels showing the eigendecomposition of the matrix with rows (2, 1) and (1, 2). The unit circle is rotated by minus 45 degrees, stretched by 3 along the first axis and 1 along the second, then rotated back, producing an ellipse with half-lengths 3 and 1 along the eigen directions (1, 1) and (minus 1, 1).
```

For the smaller matrix $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, the eigenvalues are 3 and 1, with unit eigenvectors along $(1, 1)$ and $(-1, 1)$. The unit circle is turned by $-45$ degrees, stretched by 3 on the first axis and 1 on the second, and turned back. The result is an ellipse whose long half-axis has length 3 along $(1, 1)$ and whose short half-axis has length 1 along $(-1, 1)$.

## Complex vectors and their length

Everything so far used real numbers. But a real matrix can have complex eigenvalues. The 90-degree [rotation matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) has eigenvalues $i$ and $-i$. A proof that eigenvalues of symmetric matrices are real cannot begin by assuming they are real, so we need to work in the complex numbers and see that the imaginary part drops out.

A reminder: $i$ is the number with $i^2 = -1$. A complex number is $a + ib$ with $a$ and $b$ real. The **complex conjugate** flips the sign of the imaginary part: $\overline{a + ib} = a - ib$, written with a bar and said "z bar" for $\bar{z}$.

A complex number times its conjugate is always real and never negative:

$$
\begin{aligned}
(a - ib)(a + ib) &= a^2 - i^2 b^2 \\
&= a^2 + b^2
\end{aligned}
$$

A number is real exactly when it equals its own conjugate: $a + ib = a - ib$ forces $b = 0$.

For a real vector, the squared length is $\|x\|^2 = x^\top x$. For instance, $x = (1, 2)$ gives $\|x\| = \sqrt{1^2 + 2^2} = \sqrt{5}$.

What happens if you use the same formula on a complex vector? Try it with $x = (1 + i,\ 2 - i)$ before looking at the figure.

```figure
complex
The vector x equals (1 plus i, 2 minus i) measured two ways. The plain transpose gives 3 minus 2i, not real, so not a squared length. Conjugating first gives 7, a real number, so the length is root 7.
```

The plain transpose gives

$$
\begin{aligned}
x^\top x &= (1 + i)^2 + (2 - i)^2 \\
&= 2i + (3 - 4i) \\
&= 3 - 2i
\end{aligned}
$$

That is not a real number, so it cannot be a squared length.

If you conjugate first, multiplying each entry by its conjugate:

$$
\begin{aligned}
&(1 - i)(1 + i) + (2 + i)(2 - i) \\
&= 2 + 5 = 7
\end{aligned}
$$

Real.

The fix is the **conjugate transpose**: conjugate every entry, then turn the column into a row. Written $x^H = \bar{x}^\top$, said "x Hermitian."

$$
\begin{aligned}
x^H x &= |x_1|^2 + \dots + |x_n|^2 \\
\|x\| &= \sqrt{x^H x}
\end{aligned}
$$

For an entry $x_k = a_k + ib_k$, the term $|x_k|^2 = a_k^2 + b_k^2$ is real and non-negative, so $x^H x$ is real and greater than 0 whenever $x \neq 0$. For the vector above, $\|x\| = \sqrt{7}$.

For a real vector, conjugation changes nothing: $x^H = x^\top$, and the length is the same as before. For complex vectors, perpendicularity is defined as $x^H y = 0$ (not $x^\top y = 0$).

## Hermitian matrices

The conjugate transpose of a matrix is $A^H = \bar{A}^\top$: conjugate every entry, then swap rows and columns (or the other way; the order does not matter).

A **Hermitian** matrix is a square matrix, with complex entries allowed, that equals its own conjugate transpose:

$$
A^H = A
$$

An example:

$$
A = \begin{bmatrix}
  1 & 3 - i \\ 3 + i & 4
\end{bmatrix}
$$

Conjugating flips the signs before $i$: the off-diagonal entries become $3 + i$ and $3 - i$. Transposing swaps them back. The result is $A$ again, so $A$ is Hermitian.

```figure
herm
Three panels: A, then its conjugate with the signs before i flipped, then its conjugate transpose with the corners swapped back, equal to A, so A is Hermitian. The diagonal entries 1 and 4 are real.
```

The diagonal of a Hermitian matrix is always real: transposing leaves diagonal entries in place, so each one must equal its own conjugate, which forces the imaginary part to zero.

For a real matrix, conjugation changes nothing, so "Hermitian" reduces to "symmetric." Every real symmetric matrix is Hermitian. But "complex and symmetric" is not the same as Hermitian. The 1 by 1 matrix $[1 + i]$ is symmetric (trivially), but $[1 + i]^H = [1 - i] \neq [1 + i]$, so it is not Hermitian. $[2]^H = [2]$, so $[2]$ is. A 1 by 1 Hermitian matrix always holds a real number.

Two rules we will use in the proofs:

- The conjugate transpose of a product reverses the order: $(BCD)^H = D^H C^H B^H$.
- Applying it twice returns to the start: $(x^H)^H = x$.

## Why the eigenvalues are real

Let $A$ be Hermitian ($A^H = A$), which covers every real symmetric matrix. Let $\lambda$ be any eigenvalue, possibly complex, and $x \neq 0$ an eigenvector, whose entries may also be complex.

Multiply $Ax = \lambda x$ on the left by $x^H$:

$$
x^H A x = \lambda\, x^H x
$$

The sizes are $(1 \times n)(n \times n)(n \times 1)$, so $x^H A x$ is a $1 \times 1$ matrix, a single number.

Now take its conjugate transpose: $(x^H A x)^H = x^H A^H x = x^H A x$. The first equality reverses the order and uses $(x^H)^H = x$; the second uses $A^H = A$. Since $x^H A x$ equals its own conjugate transpose, it is a $1 \times 1$ Hermitian matrix, and its single entry is real.

Meanwhile $x^H x$ is a sum of $|x_k|^2$ terms. Since $x \neq 0$, it is real and greater than 0. Divide:

$$
\lambda = \frac{x^H A x}{x^H x}
$$

Real divided by positive real: $\lambda$ is real.

```figure
proof
Seven steps showing that an eigenvalue of a Hermitian matrix must be real. After multiplying by x Hermitian, the numerator is real (a 1 by 1 Hermitian entry) and the denominator is real and positive (a sum of squared sizes), so the eigenvalue is real.
```

Positive definiteness was not used here. Symmetry (or more generally, being Hermitian) is enough to guarantee real eigenvalues.

Why did we need $x^H$ instead of $x^\top$? With $x^\top$, two steps break. First, every $1 \times 1$ matrix equals its own transpose (even $[1 + i]$), so the argument that $x^\top A x$ is real would fail. Second, $x^\top x$ for a complex vector need not be real (we saw $3 - 2i$ above), and can even be zero for $x \neq 0$.

One consequence for real symmetric matrices: since every eigenvalue $\lambda$ is real, the matrix $A - \lambda I$ has real entries. So row reduction produces real eigenvectors. This is why the orthonormal basis of eigenvectors lives in $\mathbb{R}^n$ and not in a complex space.

## Perpendicular eigenvectors, proved with the same tool

We proved perpendicularity for real symmetric matrices earlier, using $x^\top$ throughout. Here is the argument again, now for every Hermitian matrix, using $x^H$ so it works with complex vectors. The new ingredient is that the eigenvalues are real, which we have just established.

Let $Ax = \lambda x$ and $Ay = \mu y$ with $x, y \neq 0$ and $\lambda \neq \mu$.

1. Multiply the first equation by $y^H$ on the left: $y^H A x = \lambda\, y^H x$.
2. Multiply the second by $x^H$ on the left: $x^H A y = \mu\, x^H y$.
3. Rewrite the left side of step 2:

$$
\begin{aligned}
x^H A y &= (y^H A^H x)^H \\
&= (y^H A x)^H \\
&= (\lambda\, y^H x)^H \\
&= \bar{\lambda} \, x^H y \\
&= \lambda \, x^H y
\end{aligned}
$$

The reasons, line by line: the product rule for the conjugate transpose. $A^H = A$. Substitute from step 1. The product rule again (a scalar is conjugated). Finally, $\lambda$ is real, so $\bar{\lambda} = \lambda$.

4. We now have two expressions for $x^H A y$: from step 2, it is $\mu\, x^H y$; from step 3, it is $\lambda\, x^H y$. So

$$
(\mu - \lambda)\, x^H y = 0
$$

5. Since $\mu \neq \lambda$, we conclude $x^H y = 0$: the eigenvectors are perpendicular. For real vectors this is the same as $x^\top y = 0$.

### A check on the 2 by 2 Hermitian matrix

The Hermitian matrix $\begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix}$ has trace 5 and determinant $4 - (3 - i)(3 + i) = 4 - 10 = -6$. Its characteristic polynomial is $\lambda^2 - 5\lambda - 6 = (\lambda - 6)(\lambda + 1)$, so the eigenvalues are 6 and $-1$: real, even though the matrix has complex entries.

An eigenvector for 6 is $x = (3 - i,\ 5)$. For $-1$: $y = (3 - i,\ -2)$. Check perpendicularity with the conjugate transpose:

$$
\begin{aligned}
x^H y &= (3 + i)(3 - i) \\
  &\quad + 5 \times (-2) \\
  &= 10 - 10 = 0
\end{aligned}
$$

Perpendicular. The plain transpose would give $x^\top y = (3 - i)^2 - 10 = -2 - 6i$, which is not zero. The conjugate is essential.

### What we have and have not proved

This post has proved, in full, that every eigenvalue of a Hermitian (and therefore every real symmetric) matrix is real, and that eigenvectors for different eigenvalues are perpendicular. Together, these give the full spectral theorem whenever all $n$ eigenvalues are distinct.

What we have not proved is that a repeated eigenvalue of a symmetric matrix always has an eigenspace whose dimension matches the repeat count (algebraic multiplicity equals geometric multiplicity). That is the piece needed to handle repeated eigenvalues in full.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $E_\lambda$ | "E lambda": the eigenspace of $\lambda$, the null space of $A - \lambda I$ |
| $N(M)$ | "N of M": the null space of $M$ |
| $\mathbb{R}^{n \times n}$ | "R n by n": real matrices with $n$ rows and $n$ columns |
| $q_1, \dots, q_n$ | "q one" to "q n": orthonormal eigenvectors |
| $Q$ | "Q": the matrix with the $q$'s as columns |
| $\Lambda$ | "capital lambda": the diagonal matrix of the eigenvalues |
| $\mu$ | "mu": a second eigenvalue, different from $\lambda$ |
| $i$ | "i": the number with $i^2 = -1$ |
| $\bar{z}$ | "z bar": the complex conjugate of $z$ |
| $x^H$, $A^H$ | "x Hermitian", "A Hermitian": the conjugate transpose |

## What to remember

- A square matrix $A$ and its transpose $A^\top$ have the same characteristic polynomial and the same eigenvalues. Their eigenvectors usually differ.
- $E_\lambda$ is the null space of $A - \lambda I$: every eigenvector for $\lambda$, together with the zero vector.
- A symmetric matrix is positive definite exactly when every eigenvalue is positive.
- Distinct eigenvalues give independent eigenvectors for any square matrix. When the matrix is real symmetric, those eigenvectors are perpendicular.
- The spectral theorem: a real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors. If an eigenvalue is repeated, Gram-Schmidt inside its eigenspace provides the orthonormal set.
- Complex vectors need $x^H x$ for a squared length. The plain $x^\top x$ can be complex, or even zero for a non-zero vector.
- A Hermitian matrix equals its conjugate transpose. For real matrices, Hermitian is the same as symmetric. Its eigenvalues are real, and $\lambda = x^H A x\, /\, x^H x$.

## Test yourself

**1.** Which of these is Hermitian?

$$
\begin{aligned}
&\text{(a)}\ \begin{bmatrix}
  3 & 2 + i \\ 2 - i & 1
\end{bmatrix} \\
&\text{(b)}\ \begin{bmatrix}
  i & 1 \\ 1 & 0
\end{bmatrix}
\end{aligned}
$$

**2.** Let $x = (2 + i,\ 1 - 2i)$. Work out $x^\top x$, then $x^H x$, then $\|x\|$.

**3.** Find the error: "$(1, 0)$ and $(1, 1)$ are eigenvectors of the matrix with rows $(1, 1)$ and $(0, 2)$ for different eigenvalues, so they are independent. Dividing each by its length gives an orthonormal basis of eigenvectors."

**4.** Find the eigenvalues and eigenvectors of

$$
\begin{bmatrix} 4 & 2 \\ 2 & 1 \end{bmatrix}
$$

Are the eigenvectors perpendicular? Is the matrix positive definite?

**5.** Build a symmetric 2 by 2 matrix with eigenvalues 3 and 1, and eigenvector $(1, 1)$ for eigenvalue 3.

**6.** The 90-degree rotation matrix, with rows $(0, -1)$ and $(1, 0)$, has no real eigenvalue. Which condition of the spectral theorem does it break?

> **Answers.**
>
> **1.** (a) Yes: the conjugate has rows $(3, 2 - i)$ and $(2 + i, 1)$, and transposing gives the matrix back. (b) No: the diagonal entry $i$ is not real. Its conjugate is $-i$, which is different.
>
> **2.** $(2 + i)^2 = 3 + 4i$ and $(1 - 2i)^2 = -3 - 4i$, so $x^\top x = 0$, even though $x \neq 0$. So $x^\top x$ cannot serve as a squared length for complex vectors. $x^H x = (4 + 1) + (1 + 4) = 10$. $\|x\| = \sqrt{10}$.
>
> **3.** Dividing by the length does not change the angle between two vectors. $(1, 0) \cdot (1, 1) = 1 \neq 0$, so they are 45 degrees apart, not perpendicular. The matrix is not symmetric, so the spectral theorem promises nothing about it.
>
> **4.** The trace is 5, the determinant is 0: eigenvalues $\lambda = 5$ and $\lambda = 0$. Eigenvector $(2, 1)$ for 5, $(1, -2)$ for 0. Dot product: $2 - 2 = 0$, perpendicular. At $x = (1, -2)$, $x^\top A x = 0$, so the matrix is not positive definite. It is positive semidefinite, since $x^\top A x = (2x_1 + x_2)^2$ is never negative.
>
> **5.** The other eigenvector must be perpendicular to $(1, 1)$: along $(1, -1)$. Build $Q$ with columns $\tfrac{1}{\sqrt{2}}(1, 1)$ and $\tfrac{1}{\sqrt{2}}(1, -1)$, and $\Lambda$ with diagonal entries 3 and 1. Then $Q\Lambda Q^\top$ has rows $(2, 1)$ and $(1, 2)$. It is the only such matrix.
>
> **6.** It is not symmetric: its transpose has rows $(0, 1)$ and $(-1, 0)$, which is different. Its eigenvalues are $i$ and $-i$, not real.

## Figures

```html figure=tproof
<svg viewBox="0 0 300 168" role="img" aria-label="Three steps: det of A minus lambda I equals det of its transpose, by det M equals det M transpose; equals det of A transpose minus lambda I transpose, transposing each term; equals det of A transpose minus lambda I, since I transpose is I. So A and its transpose have the same characteristic polynomial and the same eigenvalues.">
  <style>.tproof-hi { fill: var(--accent); font-weight: 700; } .tproof-box { fill: var(--surface); stroke: var(--accent); } .tproof-lam-fg, .tproof-lam-mu, .tproof-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .tproof-lam-fg { stroke: var(--fg); } .tproof-lam-mu { stroke: var(--muted); } .tproof-lam-hi { stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="18.0">det(A −  I)</text><path class="tproof-lam-fg" d="M62.0 9.8 Q64.0 9.4 64.6 12.0 L66.4 18.0 M64.2 13.2 L61.8 18.0"/>
  <path class="fig-line" d="M8 30 H292"/>
  <text class="fig-note" x="8.0" y="52.0">1</text>
  <text class="fig-note" x="24.0" y="52.0">= det(<tspan class="tproof-hi">(A −  I)</tspan><tspan dy="-4" class="tproof-hi">T</tspan><tspan dy="4">)</tspan></text><path class="tproof-lam-hi" d="M97.8 43.8 Q99.8 43.4 100.4 46.0 L102.2 52.0 M100.0 47.2 L97.6 52.0"/>
  <text class="fig-note" x="292.0" y="52.0" text-anchor="end">det M = det M<tspan dy="-4">T</tspan></text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8.0" y="86.0">2</text>
  <text class="fig-note" x="24.0" y="86.0">= det(<tspan class="tproof-hi">A</tspan><tspan dy="-4" class="tproof-hi">T</tspan><tspan dy="4" class="tproof-hi"> −  I</tspan><tspan dy="-4" class="tproof-hi">T</tspan><tspan dy="4">)</tspan></text><path class="tproof-lam-hi" d="M97.8 77.8 Q99.8 77.4 100.4 80.0 L102.2 86.0 M100.0 81.2 L97.6 86.0"/>
  <text class="fig-note" x="292.0" y="86.0" text-anchor="end">transpose each term</text>
  <path class="fig-line" d="M8 98 H292"/>
  <text class="fig-note" x="8.0" y="120.0">3</text>
  <text class="fig-note" x="24.0" y="120.0">= det(A<tspan dy="-4">T</tspan><tspan dy="4"> −  </tspan><tspan class="tproof-hi">I</tspan>)</text><path class="tproof-lam-mu" d="M97.8 111.8 Q99.8 111.4 100.4 114.0 L102.2 120.0 M100.0 115.2 L97.6 120.0"/>
  <text class="fig-note" x="292.0" y="120.0" text-anchor="end">I<tspan dy="-4">T</tspan><tspan dy="4"> = I</tspan></text>
  <rect class="tproof-box" x="4" y="138" width="292" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text" x="12.0" y="154.0">same eigenvalues</text>
</svg>
```

```html figure=same
<svg viewBox="0 0 300 218" role="img" aria-label="Left: A equals 1 1, 0 2, with eigen directions (1, 0) for lambda 1 and (1, 1) for lambda 2. Right: its transpose, 1 0, 1 2, with eigen directions (1, minus 1) for lambda 1 and (0, 1) for lambda 2. Same eigenvalues, different directions.">
  <style>.same-one { fill: none; stroke: var(--fg); stroke-width: 1.5; } .same-two { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 6 4; } .same-hi { fill: var(--accent); } .same-lam-fg, .same-lam-mu, .same-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .same-lam-fg { stroke: var(--fg); } .same-lam-mu { stroke: var(--muted); } .same-lam-hi { stroke: var(--accent); }</style>
  <text class="fig-text" x="75.0" y="16.0" text-anchor="middle">A</text>
  <text class="fig-note" x="64.0" y="34.0" text-anchor="middle">1</text>
  <text class="fig-note" x="86.0" y="34.0" text-anchor="middle">1</text>
  <text class="fig-note" x="64.0" y="50.0" text-anchor="middle">0</text>
  <text class="fig-note" x="86.0" y="50.0" text-anchor="middle">2</text>
  <path class="fig-line" d="M55.0 20.0 H51.0 V56.0 H55.0 M95.0 20.0 H99.0 V56.0 H95.0"/>
  <text class="fig-text" x="225.0" y="16.0" text-anchor="middle">A<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="214.0" y="34.0" text-anchor="middle">1</text>
  <text class="fig-note" x="236.0" y="34.0" text-anchor="middle">0</text>
  <text class="fig-note" x="214.0" y="50.0" text-anchor="middle">1</text>
  <text class="fig-note" x="236.0" y="50.0" text-anchor="middle">2</text>
  <path class="fig-line" d="M205.0 20.0 H201.0 V56.0 H205.0 M245.0 20.0 H249.0 V56.0 H245.0"/>
  <path class="fig-line" d="M13 130 H137 M75 68 V192" stroke-dasharray="2 3"/>
  <path class="same-one" d="M15.6 130.0 L134.4 130.0"/>
  <path class="same-two" d="M33.0 172.0 L117.0 88.0"/>
  <text class="fig-text" x="140.0" y="146.0" text-anchor="end"> =1 (1,0)</text><path class="same-lam-fg" d="M81.8 137.8 Q83.8 137.4 84.4 140.0 L86.2 146.0 M84.0 141.2 L81.6 146.0"/>
  <text class="fig-text same-hi" x="138.0" y="72.0" text-anchor="end"> =2 (1,1)</text><path class="same-lam-hi" d="M79.8 63.8 Q81.8 63.4 82.4 66.0 L84.2 72.0 M82.0 67.2 L79.6 72.0"/>
  <path class="fig-line" d="M163 130 H287 M225 68 V192" stroke-dasharray="2 3"/>
  <path class="same-one" d="M183.0 88.0 L267.0 172.0"/>
  <path class="same-two" d="M225.0 189.4 L225.0 70.6"/>
  <text class="fig-text" x="296.0" y="190.0" text-anchor="end"> =1 (1,−1)</text><path class="same-lam-fg" d="M231.2 181.8 Q233.2 181.4 233.8 184.0 L235.6 190.0 M233.4 185.2 L231.0 190.0"/>
  <text class="fig-text same-hi" x="230.0" y="76.0" text-anchor="start"> =2 (0,1)</text><path class="same-lam-hi" d="M231.2 67.8 Q233.2 67.4 233.8 70.0 L235.6 76.0 M233.4 71.2 L231.0 76.0"/>
  <text class="fig-note" x="75.0" y="210.0" text-anchor="middle">at 45 degrees</text>
  <text class="fig-note" x="225.0" y="210.0" text-anchor="middle">at 45 degrees</text>
</svg>
```

```html figure=pd
<svg viewBox="0 0 300 212" role="img" aria-label="The value of x transpose A x for unit vectors at every angle from 0 to 180 degrees. For the matrix 2 1, 1 3 the curve stays between 1.38 and 3.62, never reaching 0. For the matrix 1 1, 1 minus 1 it swings between 1.41 and minus 1.41, below 0 for part of the way.">
  <style>.pd-a { fill: none; stroke: var(--accent); stroke-width: 2; } .pd-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 4; } .pd-hi { fill: var(--accent); } .pd-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .pd-lam-fg, .pd-lam-mu, .pd-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .pd-lam-fg { stroke: var(--fg); } .pd-lam-mu { stroke: var(--muted); } .pd-lam-hi { stroke: var(--accent); }</style>
  <path class="fig-line" d="M40 24 V176 H288"/>
  <path class="fig-line" d="M40 128.8 H288" stroke-dasharray="2 3"/>
  <text class="fig-note" x="34.0" y="132.8" text-anchor="end">0</text>
  <text class="fig-note" x="40.0" y="190.0" text-anchor="middle">0</text>
  <text class="fig-note" x="164.0" y="190.0" text-anchor="middle">90</text>
  <text class="fig-note" x="288.0" y="190.0" text-anchor="middle">180</text>
  <text class="fig-note" x="164.0" y="204.0" text-anchor="middle">angle of unit vector x</text>
  <path class="pd-a" d="M40.0 76.4 L44.1 73.6 L48.3 70.7 L52.4 67.7 L56.5 64.6 L60.7 61.6 L64.8 58.5 L68.9 55.5 L73.1 52.6 L77.2 49.8 L81.3 47.2 L85.5 44.7 L89.6 42.4 L93.7 40.4 L97.9 38.6 L102.0 37.1 L106.1 35.9 L110.3 35.0 L114.4 34.3 L118.5 34.0 L122.7 34.1 L126.8 34.4 L130.9 35.1 L135.1 36.0 L139.2 37.3 L143.3 38.9 L147.5 40.7 L151.6 42.7 L155.7 45.0 L159.9 47.5 L164.0 50.2 L168.1 53.0 L172.3 55.9 L176.4 58.9 L180.5 62.0 L184.7 65.1 L188.8 68.1 L192.9 71.1 L197.1 74.0 L201.2 76.8 L205.3 79.5 L209.5 81.9 L213.6 84.2 L217.7 86.2 L221.9 88.0 L226.0 89.5 L230.1 90.7 L234.3 91.7 L238.4 92.3 L242.5 92.6 L246.7 92.6 L250.8 92.2 L254.9 91.6 L259.1 90.6 L263.2 89.3 L267.3 87.8 L271.5 85.9 L275.6 83.9 L279.7 81.6 L283.9 79.1 L288.0 76.4"/>
  <path class="pd-b" d="M40.0 102.6 L44.1 100.0 L48.3 97.7 L52.4 95.8 L56.5 94.2 L60.7 93.0 L64.8 92.2 L68.9 91.8 L73.1 91.8 L77.2 92.2 L81.3 93.0 L85.5 94.2 L89.6 95.8 L93.7 97.7 L97.9 100.0 L102.0 102.6 L106.1 105.5 L110.3 108.6 L114.4 112.0 L118.5 115.5 L122.7 119.2 L126.8 123.0 L130.9 126.9 L135.1 130.8 L139.2 134.6 L143.3 138.4 L147.5 142.1 L151.6 145.7 L155.7 149.0 L159.9 152.2 L164.0 155.0 L168.1 157.6 L172.3 159.9 L176.4 161.9 L180.5 163.4 L184.7 164.6 L188.8 165.4 L192.9 165.8 L197.1 165.8 L201.2 165.4 L205.3 164.6 L209.5 163.4 L213.6 161.9 L217.7 159.9 L221.9 157.6 L226.0 155.0 L230.1 152.2 L234.3 149.0 L238.4 145.7 L242.5 142.1 L246.7 138.4 L250.8 134.6 L254.9 130.8 L259.1 126.9 L263.2 123.0 L267.3 119.2 L271.5 115.5 L275.6 112.0 L279.7 108.6 L283.9 105.5 L288.0 102.6"/>
  <circle class="pd-ring" cx="120.3" cy="34.0" r="3.5"/>
  <text class="fig-note" x="120.3" y="26.0" text-anchor="middle">3.62</text>
  <circle class="pd-ring" cx="244.3" cy="92.6" r="3.5"/>
  <text class="fig-text" x="244.3" y="108.6" text-anchor="middle">1.38</text>
  <circle class="pd-ring" cx="71.0" cy="91.8" r="3.5"/>
  <text class="fig-note" x="71.0" y="83.8" text-anchor="middle">1.41</text>
  <circle class="pd-ring" cx="195.0" cy="165.9" r="3.5"/>
  <text class="fig-text" x="195.0" y="156.0" text-anchor="middle">−1.41</text>
  <text class="fig-text pd-hi" x="288.0" y="70.8" text-anchor="end">first</text>
  <text class="fig-text" x="48.0" y="113.0">second</text>
  <text class="fig-note" x="44.0" y="14.0">x<tspan dy="-4">T</tspan><tspan dy="4">Ax</tspan></text>
</svg>
```

```html figure=gs
<svg viewBox="0 0 300 348" role="img" aria-label="Three steps of Gram-Schmidt in the plane E1. Step 1: v1 equals (1, minus 1, 0) and v2 equals (1, 0, minus 2) meet at about 72 degrees; their dot product is 1. Step 2: the shadow of v2 on v1 is one half of v1. Step 3: w equals v2 minus half v1, which is one half of (1, 1, minus 4), at a right angle to v1.">
  <style>.gs-v { fill: none; stroke: var(--fg); stroke-width: 1.5; } .gs-w { fill: none; stroke: var(--accent); stroke-width: 2; } .gs-faint { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; } .gs-shadow { fill: none; stroke: var(--accent); stroke-width: 4; } .gs-head { fill: var(--accent); } .gs-box { fill: var(--surface); stroke: var(--accent); } .gs-lam-fg, .gs-lam-mu, .gs-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .gs-lam-fg { stroke: var(--fg); } .gs-lam-mu { stroke: var(--muted); } .gs-lam-hi { stroke: var(--accent); }</style>
  <defs><marker id="gs-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="gs-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="gs-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M24 102 H104" stroke-dasharray="2 3"/>
  <path class="gs-v" d="M24 102 L74.9 102.0" marker-end="url(#gs-arrow)"/>
  <path class="gs-v" d="M24 102 L49.5 25.6" marker-end="url(#gs-arrow)"/>
  <path class="fig-line" d="M40 102 A16 16 0 0 0 29.1 86.8"/>
  <text class="fig-note" x="44.0" y="90.0">72°</text>
  <text class="fig-note" x="78.9" y="116.0">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="55.5" y="31.6">v<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="134.0" y="26.0">1  two vectors</text>
  <text class="fig-note" x="134.0" y="48.0">v<tspan dy="3">1</tspan><tspan dy="-3"> = (1, −1, 0)</tspan></text>
  <text class="fig-note" x="134.0" y="70.0">v<tspan dy="3">2</tspan><tspan dy="-3"> = (1, 0, −2)</tspan></text>
  <text class="fig-note" x="134.0" y="92.0">v<tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1, not 0</tspan></text>
  <path class="fig-line" d="M8 122 H292"/>
  <path class="fig-line" d="M24 214 H104" stroke-dasharray="2 3"/>
  <path class="gs-v" d="M24 214 L74.9 214.0" marker-end="url(#gs-arrow)"/>
  <path class="gs-v" d="M24 214 L49.5 137.6" marker-end="url(#gs-arrow)"/>
  <path class="fig-line" d="M49.5 143.6 V214" stroke-dasharray="3 3"/>
  <path class="gs-shadow" d="M24 214 H49.5"/>
  <text class="fig-note" x="78.9" y="228.0">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="30.0" y="228.0">½v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="134.0" y="138.0">2  shadow on v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="134.0" y="160.0">(v<tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">2</tspan><tspan dy="-3">)/(v</tspan><tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">1</tspan><tspan dy="-3">) = 1/2</tspan></text>
  <text class="fig-note" x="134.0" y="182.0">shadow = ½v<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 234 H292"/>
  <path class="fig-line" d="M24 326 H104" stroke-dasharray="2 3"/>
  <path class="gs-v" d="M24 326 L74.9 326.0" marker-end="url(#gs-arrow)"/>
  <path class="gs-w" d="M24 326 L24.0 249.6" marker-end="url(#gs-arrowa)"/>
  <path class="fig-line" d="M24 317 H33 V326"/>
  <text class="fig-note" x="78.9" y="340.0">v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="30.0" y="255.6">w</text>
  <text class="fig-text" x="134.0" y="250.0">3  subtract it</text>
  <text class="fig-note" x="134.0" y="272.0">w = v<tspan dy="3">2</tspan><tspan dy="-3"> − ½v</tspan><tspan dy="3">1</tspan></text>
  <rect class="gs-box" x="134" y="279" width="104" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="142.0" y="294.0">= ½(1, 1, −4)</text>
  <text class="fig-note" x="134.0" y="316.0">v<tspan dy="3">1</tspan><tspan dy="-3">·w = 0</tspan></text>
</svg>
```

```html figure=axes
<svg viewBox="0 0 300 164" role="img" aria-label="Two views of the three unit eigenvectors. Left, looking along q1, which points at the viewer: q2 and q3 at a right angle, with the x1, x2 and x3 axes shown dotted. Right, looking along q2: q3 and q1 at a right angle.">
  <style>.axes-q { fill: none; stroke: var(--accent); stroke-width: 2; } .axes-head { fill: var(--accent); } .axes-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .axes-dot { fill: var(--accent); } .axes-lam-fg, .axes-lam-mu, .axes-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .axes-lam-fg { stroke: var(--fg); } .axes-lam-mu { stroke: var(--muted); } .axes-lam-hi { stroke: var(--accent); }</style>
  <defs><marker id="axes-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="axes-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="axes-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="75.0" y="14.0" text-anchor="middle">looking along q<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="225.0" y="14.0" text-anchor="middle">looking along q<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M75 92 L110.4 80.2" stroke-dasharray="2 3"/>
  <text class="fig-note" x="120.6" y="78.8" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M75 92 L39.6 80.2" stroke-dasharray="2 3"/>
  <text class="fig-note" x="29.4" y="78.8" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M75 92 L75.0 139.1" stroke-dasharray="2 3"/>
  <text class="fig-note" x="75.0" y="150.8" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <path class="axes-q" d="M75 92 L125.0 92.0" marker-end="url(#axes-arrowa)"/>
  <text class="fig-text" x="129.0" y="108.0" text-anchor="middle">q<tspan dy="3">2</tspan></text>
  <path class="axes-q" d="M75 92 L75.0 42.0" marker-end="url(#axes-arrowa)"/>
  <text class="fig-text" x="87.0" y="46.0" text-anchor="middle">q<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M84.0 92.0 L84.0 83.0 L75.0 83.0"/>
  <circle class="axes-ring" cx="75" cy="92" r="5"/><circle class="axes-dot" cx="75" cy="92" r="1.8"/>
  <text class="fig-text" x="69.0" y="110.0" text-anchor="end">q<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M225 92 L236.8 58.7" stroke-dasharray="2 3"/>
  <text class="fig-note" x="242.0" y="66.0">x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M225 92 L177.9 75.3" stroke-dasharray="2 3"/>
  <text class="fig-note" x="168.2" y="67.3" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <path class="axes-q" d="M225 92 L275.0 92.0" marker-end="url(#axes-arrowa)"/>
  <text class="fig-text" x="279.0" y="108.0" text-anchor="middle">q<tspan dy="3">3</tspan></text>
  <path class="axes-q" d="M225 92 L225.0 42.0" marker-end="url(#axes-arrowa)"/>
  <text class="fig-text" x="237.0" y="46.0" text-anchor="middle">q<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M234.0 92.0 L234.0 83.0 L225.0 83.0"/>
  <circle class="axes-ring" cx="225" cy="92" r="5"/><circle class="axes-dot" cx="225" cy="92" r="1.8"/>
  <text class="fig-text" x="219.0" y="110.0" text-anchor="end">q<tspan dy="3">2</tspan></text>
</svg>
```

```html figure=qlq
<svg viewBox="0 0 300 252" role="img" aria-label="Four panels. 1: the unit circle with the eigen directions (1, 1) and (minus 1, 1). 2: Q transpose turns them by minus 45 degrees onto the axes. 3: the diagonal matrix stretches the first axis by 3, giving an ellipse. 4: Q turns back, so the ellipse has its long axis, half-length 3, along (1, 1) and its short axis, half-length 1, along (minus 1, 1).">
  <style>.qlq-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .qlq-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .qlq-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .qlq-head { fill: var(--accent); } .qlq-lam-fg, .qlq-lam-mu, .qlq-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .qlq-lam-fg { stroke: var(--fg); } .qlq-lam-mu { stroke: var(--muted); } .qlq-lam-hi { stroke: var(--accent); }</style>
  <defs><marker id="qlq-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="qlq-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="qlq-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="9.0" y="20.0">1  start</text>
  <path class="fig-line" d="M9 76 H141 M75 28 V124" stroke-dasharray="2 3"/>
  <ellipse class="qlq-shape" cx="75" cy="76" rx="19" ry="19" transform="rotate(0 75 76)"/>
  <path class="qlq-u1" d="M75 76 L88.4 62.6" marker-end="url(#qlq-arrowa)"/>
  <path class="qlq-u2" d="M75 76 L61.6 62.6" marker-end="url(#qlq-arrow)"/>
  <text class="fig-note" x="97.0" y="58.0">(1,1)</text>
  <text class="fig-note" x="53.0" y="58.0" text-anchor="end">(−1,1)</text>
  <text class="fig-note" x="159.0" y="20.0">2  Q<tspan dy="-4">T</tspan><tspan dy="4">: turn −45°</tspan></text>
  <path class="fig-line" d="M159 76 H291 M225 28 V124" stroke-dasharray="2 3"/>
  <ellipse class="qlq-shape" cx="225" cy="76" rx="19" ry="19" transform="rotate(0 225 76)"/>
  <path class="qlq-u1" d="M225 76 L244.0 76.0" marker-end="url(#qlq-arrowa)"/>
  <path class="qlq-u2" d="M225 76 L225.0 57.0" marker-end="url(#qlq-arrow)"/>
  <text class="fig-note" x="9.0" y="142.0">3  stretch ×3, ×1</text>
  <path class="fig-line" d="M9 198 H141 M75 150 V246" stroke-dasharray="2 3"/>
  <ellipse class="qlq-shape" cx="75" cy="198" rx="57" ry="19" transform="rotate(0 75 198)"/>
  <path class="qlq-u1" d="M75 198 L132.0 198.0" marker-end="url(#qlq-arrowa)"/>
  <path class="qlq-u2" d="M75 198 L75.0 179.0" marker-end="url(#qlq-arrow)"/>
  <text class="fig-text" x="159.0" y="142.0">4  Q: turn back</text>
  <path class="fig-line" d="M159 198 H291 M225 150 V246" stroke-dasharray="2 3"/>
  <ellipse class="qlq-shape" cx="225" cy="198" rx="57" ry="19" transform="rotate(-45 225 198)"/>
  <path class="qlq-u1" d="M225 198 L265.3 157.7" marker-end="url(#qlq-arrowa)"/>
  <path class="qlq-u2" d="M225 198 L211.6 184.6" marker-end="url(#qlq-arrow)"/>
  <text class="fig-text" x="267.3" y="153.7"> =3</text><path class="qlq-lam-fg" d="M268.5 145.5 Q270.5 145.1 271.1 147.7 L272.9 153.7 M270.7 148.9 L268.3 153.7"/>
  <text class="fig-note" x="207.6" y="180.6" text-anchor="end"> =1</text><path class="qlq-lam-mu" d="M189.0 172.4 Q191.0 172.0 191.6 174.6 L193.4 180.6 M191.2 175.8 L188.8 180.6"/>
</svg>
```

```html figure=complex
<svg viewBox="0 0 300 190" role="img" aria-label="The vector x equals (1 plus i, 2 minus i) measured two ways. Plain transpose: (1 plus i) squared plus (2 minus i) squared equals 2i plus 3 minus 4i, which is 3 minus 2i, not real. Conjugate first: (1 minus i)(1 plus i) plus (2 plus i)(2 minus i) equals 2 plus 5, which is 7, so the length is root 7.">
  <style>.complex-hi { fill: var(--accent); font-weight: 700; } .complex-box { fill: var(--surface); stroke: var(--accent); } .complex-lam-fg, .complex-lam-mu, .complex-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .complex-lam-fg { stroke: var(--fg); } .complex-lam-mu { stroke: var(--muted); } .complex-lam-hi { stroke: var(--accent); }</style>
  <text class="fig-text" x="150.0" y="16.0" text-anchor="middle">x = (1+i, 2−i)</text>
  <text class="fig-text" x="75.0" y="44.0" text-anchor="middle">x<tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <text class="fig-text" x="225.0" y="44.0" text-anchor="middle">x<tspan dy="-4">H</tspan><tspan dy="4">x, conjugated</tspan></text>
  <path class="fig-line" d="M150 30 V190"/>
  <text class="fig-note" x="75.0" y="72.0" text-anchor="middle">(1+i)(1+i)</text>
  <text class="fig-note" x="225.0" y="72.0" text-anchor="middle">(<tspan class="complex-hi">1−i</tspan>)(1+i)</text>
  <text class="fig-note" x="75.0" y="94.0" text-anchor="middle">+ (2−i)(2−i)</text>
  <text class="fig-note" x="225.0" y="94.0" text-anchor="middle">+ (<tspan class="complex-hi">2+i</tspan>)(2−i)</text>
  <text class="fig-note" x="75.0" y="116.0" text-anchor="middle">= 2i + (3 − 4i)</text>
  <text class="fig-note" x="225.0" y="116.0" text-anchor="middle">= 2 + 5</text>
  <rect class="complex-box" x="35" y="135" width="80" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="75.0" y="150.0" text-anchor="middle">= 3 − 2i</text>
  <rect class="complex-box" x="185" y="135" width="80" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="225.0" y="150.0" text-anchor="middle">= 7</text>
  <text class="fig-note" x="75.0" y="178.0" text-anchor="middle">not real</text>
  <text class="fig-note" x="225.0" y="178.0" text-anchor="middle">real: a length</text>
</svg>
```

```html figure=herm
<svg viewBox="0 0 300 240" role="img" aria-label="A equals 1, 3 minus i; 3 plus i, 4. Conjugating gives 1, 3 plus i; 3 minus i, 4. Transposing swaps the two corner entries and gives 1, 3 minus i; 3 plus i, 4, which is A again, so A is Hermitian. Its diagonal entries 1 and 4 are real.">
  <style>.herm-hi { fill: var(--accent); font-weight: 700; } .herm-box { fill: var(--surface); stroke: var(--accent); } .herm-head { fill: var(--accent); } .herm-lam-fg, .herm-lam-mu, .herm-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .herm-lam-fg { stroke: var(--fg); } .herm-lam-mu { stroke: var(--muted); } .herm-lam-hi { stroke: var(--accent); }</style>
  <defs><marker id="herm-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="herm-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="herm-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="30.0" y="34.0" text-anchor="middle">A</text>
  <text class="fig-note" x="77.0" y="26.0" text-anchor="middle">1</text>
  <text class="fig-note" x="123.0" y="26.0" text-anchor="middle">3 − i</text>
  <text class="fig-note" x="77.0" y="42.0" text-anchor="middle">3 + i</text>
  <text class="fig-note" x="123.0" y="42.0" text-anchor="middle">4</text>
  <path class="fig-line" d="M56.0 12.0 H52.0 V48.0 H56.0 M144.0 12.0 H148.0 V48.0 H144.0"/>
  <path class="fig-line" d="M100 54 V90" marker-end="url(#herm-arrow)"/>
  <text class="fig-text" x="114.0" y="76.0">conjugate:</text>
  <text class="fig-note" x="114.0" y="92.0">flip the sign before i</text>
  <text class="fig-note" x="30.0" y="120.0" text-anchor="middle">Ā</text>
  <text class="fig-note" x="77.0" y="112.0" text-anchor="middle">1</text>
  <text class="fig-note" x="123.0" y="112.0" text-anchor="middle"><tspan class="herm-hi">3 + i</tspan></text>
  <text class="fig-note" x="77.0" y="128.0" text-anchor="middle"><tspan class="herm-hi">3 − i</tspan></text>
  <text class="fig-note" x="123.0" y="128.0" text-anchor="middle">4</text>
  <path class="fig-line" d="M56.0 98.0 H52.0 V134.0 H56.0 M144.0 98.0 H148.0 V134.0 H144.0"/>
  <path class="fig-line" d="M100 140 V176" marker-end="url(#herm-arrow)"/>
  <text class="fig-text" x="114.0" y="162.0">transpose:</text>
  <text class="fig-note" x="114.0" y="178.0">swap the two corners</text>
  <text class="fig-note" x="30.0" y="206.0" text-anchor="middle">Ā<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="77.0" y="198.0" text-anchor="middle">1</text>
  <text class="fig-note" x="123.0" y="198.0" text-anchor="middle"><tspan class="herm-hi">3 − i</tspan></text>
  <text class="fig-note" x="77.0" y="214.0" text-anchor="middle"><tspan class="herm-hi">3 + i</tspan></text>
  <text class="fig-note" x="123.0" y="214.0" text-anchor="middle">4</text>
  <path class="fig-line" d="M56.0 184.0 H52.0 V220.0 H56.0 M144.0 184.0 H148.0 V220.0 H144.0"/>
  <rect class="herm-box" x="170" y="190" width="118" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text" x="178.0" y="206.0">= A: Hermitian</text>
  <text class="fig-note" x="170.0" y="232.0">diagonal 1, 4: real</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 338" role="img" aria-label="Seven steps. 1: A x equals lambda x, x not zero, lambda possibly complex. 2: multiply on the left by x Hermitian: x H A x equals lambda x H x. 3: x H A x is a 1 by 1 matrix. 4: its Hermitian is x H A H x, which is x H A x since A H equals A. 5: so it is a 1 by 1 Hermitian matrix, and its entry is real. 6: x H x is a sum of squared sizes, real and positive. 7: lambda equals x H A x over x H x, real over positive real, so lambda is real.">
  <style>.proof-hi { fill: var(--accent); font-weight: 700; } .proof-box { fill: var(--surface); stroke: var(--accent); } .proof-lam-fg, .proof-lam-mu, .proof-lam-hi { fill: none; stroke-width: 1.2; stroke-linecap: round; } .proof-lam-fg { stroke: var(--fg); } .proof-lam-mu { stroke: var(--muted); } .proof-lam-hi { stroke: var(--accent); }</style>
  <text class="fig-note" x="8.0" y="26.0">1</text>
  <text class="fig-note" x="26.0" y="26.0">Ax =  x</text><path class="proof-lam-mu" d="M60.2 17.8 Q62.2 17.4 62.8 20.0 L64.6 26.0 M62.4 21.2 L60.0 26.0"/>
  <text class="fig-note" x="26.0" y="43.0">x not 0;   may be complex</text><path class="proof-lam-mu" d="M86.6 34.8 Q88.6 34.4 89.2 37.0 L91.0 43.0 M88.8 38.2 L86.4 43.0"/>
  <path class="fig-line" d="M8 52 H292"/>
  <text class="fig-note" x="8.0" y="72.0">2</text>
  <text class="fig-note" x="26.0" y="72.0"><tspan class="proof-hi">x</tspan><tspan dy="-4" class="proof-hi">H</tspan><tspan dy="4">Ax =   </tspan><tspan class="proof-hi">x</tspan><tspan dy="-4" class="proof-hi">H</tspan><tspan dy="4">x</tspan></text><path class="proof-lam-mu" d="M73.4 63.8 Q75.4 63.4 76.0 66.0 L77.8 72.0 M75.6 67.2 L73.2 72.0"/>
  <text class="fig-note" x="26.0" y="89.0">multiply by x<tspan dy="-4">H</tspan><tspan dy="4"> on the left</tspan></text>
  <path class="fig-line" d="M8 98 H292"/>
  <text class="fig-note" x="8.0" y="118.0">3</text>
  <text class="fig-note" x="26.0" y="118.0">x<tspan dy="-4">H</tspan><tspan dy="4">Ax is </tspan><tspan class="proof-hi">1×1</tspan></text>
  <text class="fig-note" x="26.0" y="135.0">(1×n)(n×n)(n×1): one number</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8.0" y="164.0">4</text>
  <text class="fig-note" x="26.0" y="164.0">(x<tspan dy="-4">H</tspan><tspan dy="4">Ax)</tspan><tspan dy="-4">H</tspan><tspan dy="4"> = x</tspan><tspan dy="-4">H</tspan><tspan dy="4" class="proof-hi">A</tspan><tspan dy="-4" class="proof-hi">H</tspan><tspan dy="4">x = x</tspan><tspan dy="-4">H</tspan><tspan dy="4">Ax</tspan></text>
  <text class="fig-note" x="26.0" y="181.0">reverse the order; A<tspan dy="-4">H</tspan><tspan dy="4"> = A</tspan></text>
  <path class="fig-line" d="M8 190 H292"/>
  <text class="fig-note" x="8.0" y="210.0">5</text>
  <text class="fig-note" x="26.0" y="210.0">so x<tspan dy="-4">H</tspan><tspan dy="4">Ax is </tspan><tspan class="proof-hi">real</tspan></text>
  <text class="fig-note" x="26.0" y="227.0">a 1×1 Hermitian entry is real</text>
  <path class="fig-line" d="M8 236 H292"/>
  <text class="fig-note" x="8.0" y="256.0">6</text>
  <text class="fig-note" x="26.0" y="256.0">x<tspan dy="-4">H</tspan><tspan dy="4">x </tspan><tspan class="proof-hi">&gt; 0</tspan>, real</text>
  <text class="fig-note" x="26.0" y="273.0">sum of |x<tspan dy="3">k</tspan><tspan dy="-3">|², x not 0</tspan></text>
  <path class="fig-line" d="M8 282 H292"/>
  <text class="fig-note" x="8.0" y="304.0">7</text>
  <rect class="proof-box" x="22" y="289" width="150" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="30.0" y="304.0">  = x<tspan dy="-4">H</tspan><tspan dy="4">Ax / x</tspan><tspan dy="-4">H</tspan><tspan dy="4">x</tspan></text><path class="proof-lam-fg" d="M31.2 295.8 Q33.2 295.4 33.8 298.0 L35.6 304.0 M33.4 299.2 L31.0 304.0"/>
  <text class="fig-note" x="26.0" y="328.0">real over positive: real</text>
</svg>
```
