---
title: "[Draft] The eigendecomposition: A = PDP⁻¹ worked by hand"
date: 2026-12-06
description: "Finding P, D and P⁻¹ from a matrix, then using them for determinants, powers and geometry."
---

The [previous post on diagonalization](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) showed that a matrix $A$ is diagonalizable when it can be written as $A = PDP^{-1}$, with $P$ holding eigenvectors as columns and $D$ holding eigenvalues on its diagonal. But in that post, $P$ was handed over. The open question was: where does $P$ come from?

This post answers that. Starting from $A$ alone, we will find $P$, $D$ and $P^{-1}$, verify the product, and then put the factorization to work for determinants and powers. The factorization $A = PDP^{-1}$ is called the **eigendecomposition** of $A$ (also the eigenvalue decomposition): $A$ written as a product of three matrices.

It exists only for square matrices ($n \times n$) that have $n$ linearly independent [eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/). Not every square matrix qualifies, and rectangular matrices are out entirely. All matrices in this post are real.

## The procedure

Three steps, in order:

1. **Find the eigenvalues and eigenvectors of $A$**, using the [four-step eigen procedure](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/). List the eigenvalues largest first.

2. **Build $P$ and $D$.** The eigenvectors become the columns of $P$: $p_1$ for $\lambda_1$, $p_2$ for $\lambda_2$, and so on up to $p_n$ for $\lambda_n$. If there are fewer than $n$ independent eigenvectors, stop: no eigendecomposition exists. $D$ is the diagonal matrix $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$, in the same order. Then compute $P^{-1}$.

3. **Write $A = PDP^{-1}$.** Equivalently, $D = P^{-1}AP$.

Is $P$ given in a problem, or found? Found: it is built from the eigenvectors of $A$, and $P^{-1}$ is then computed from $P$.

The order rule matters: column $i$ of $P$ must belong with entry $i$ of $D$. Any ordering works, as long as both matrices use the same one. Largest eigenvalue first is a habit that pays off later, in the singular value decomposition.

One thing is easy to mix up. In $A = PDP^{-1}$, $P$ comes first and $P^{-1}$ comes last. In $D = P^{-1}AP$, the positions swap. A memory aid: start from $AP = PD$ (which is the [column-by-column reading](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) of the eigendecomposition) and multiply both sides on the right by $P^{-1}$.

Each eigenpair (an [eigenvalue](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) together with its eigenvector) feeds two places in the factorization: its vector becomes one column of $P$, and its value becomes the matching diagonal entry of $D$.

```figure
pairs
Each eigenpair feeds two matrices: its vector gives a column of P, its value gives the matching entry of D.
```

## Worked example

Take the matrix

$$
A = \tfrac{1}{2}
\begin{bmatrix}
5 & -2 \\
-2 & 5
\end{bmatrix}
=
\begin{bmatrix}
2.5 & -1 \\
-1 & 2.5
\end{bmatrix}
$$

Either form may appear in a problem. The factor of one half goes into every entry: $5/2 = 2.5$ and $-2/2 = -1$.

### Finding the eigenvalues

To form $A - \lambda I$, only the diagonal entries pick up $-\lambda$:

$$
A - \lambda I =
\begin{bmatrix}
2.5 - \lambda & -1 \\
-1 & 2.5 - \lambda
\end{bmatrix}
$$

We need $\det(A - \lambda I) = 0$, because a non-zero solution $x$ to $(A - \lambda I)x = 0$ can only exist when this [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) is zero. Expanding:

$$
\begin{aligned}
(2.5 - \lambda)^2 &- (-1)(-1) \\
&= (2.5 - \lambda)^2 - 1 \\
&= 0
\end{aligned}
$$

The quickest path is to leave the square unexpanded. $(2.5 - \lambda)^2 = 1$ means $2.5 - \lambda = \pm 1$, since $a^2 = 4$ gives both $a = 2$ and $a = -2$. So:

$$
\begin{aligned}
\lambda &= 2.5 - 1 = 1.5 \\
\lambda &= 2.5 + 1 = 3.5
\end{aligned}
$$

Largest first: $\lambda_1 = 3.5$, $\lambda_2 = 1.5$.

A quick check with the [trace and determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/): the trace is $2.5 + 2.5 = 5$, and $3.5 + 1.5 = 5$. The determinant is $2.5^2 - 1 = 5.25$, and $3.5 \times 1.5 = 5.25$. Both match.

### What is D?

Before reading on, try to write $D$ yourself. A tempting wrong answer is to put $2.5 - \lambda$ on the diagonal. That is an entry of $A - \lambda I$, the matrix used to find eigenvalues, not the result. $D$ holds the eigenvalues themselves, with zeros elsewhere:

$$
D =
\begin{bmatrix}
3.5 & 0 \\
0 & 1.5
\end{bmatrix}
$$

### Finding the eigenvectors

**For $\lambda_1 = 3.5$:**

$$
A - 3.5I =
\begin{bmatrix}
-1 & -1 \\
-1 & -1
\end{bmatrix}
$$

Both rows say $x_1 + x_2 = 0$, so $x_2 = -x_1$. The direction is $(-1, 1)$, with length $\sqrt{2}$. Scaling to a unit vector:

$$
p_1 = \frac{1}{\sqrt{2}}
\begin{bmatrix} -1 \\ 1 \end{bmatrix}
$$

**For $\lambda_2 = 1.5$:**

$$
A - 1.5I =
\begin{bmatrix}
1 & -1 \\
-1 & 1
\end{bmatrix}
$$

Both rows say $x_1 = x_2$. The direction is $(1, 1)$, unit vector:

$$
p_2 = \frac{1}{\sqrt{2}}
\begin{bmatrix} 1 \\ 1 \end{bmatrix}
$$

```figure
solve
Eigenvalues from the characteristic equation, then one eigenvector for each.
```

**Check by multiplying $A$ times each eigenvector:**

$$
\begin{aligned}
A\begin{bmatrix}-1\\1\end{bmatrix}
&= \begin{bmatrix}-3.5\\3.5\end{bmatrix}
= 3.5\begin{bmatrix}-1\\1\end{bmatrix}
\end{aligned}
$$

$$
\begin{aligned}
A\begin{bmatrix}1\\1\end{bmatrix}
&= \begin{bmatrix}1.5\\1.5\end{bmatrix}
= 1.5\begin{bmatrix}1\\1\end{bmatrix}
\end{aligned}
$$

Both correct. Notice that the two eigenvectors are perpendicular: $(-1)(1) + (1)(1) = 0$. This is expected, because $A$ is symmetric and the two eigenvalues are different (the [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) guarantees it).

Any non-zero multiple of an eigenvector is also an eigenvector, so $(1, -1)/\sqrt{2}$ would be equally valid for $\lambda = 3.5$. Choosing length 1 is a deliberate decision, and it will pay off shortly.

### Building P and its inverse

$P$ has the eigenvectors as columns, $p_1$ first and $p_2$ second:

$$
P = \frac{1}{\sqrt{2}}
\begin{bmatrix}
-1 & 1 \\
1 & 1
\end{bmatrix}
$$

Its determinant is $\frac{1}{2}\bigl((-1)(1) - (1)(1)\bigr) = -1$. (The $\frac{1}{2}$ comes from $\frac{1}{\sqrt{2}}$ multiplying every entry: each product of two entries carries the factor twice.) The determinant is not zero, so $P$ is invertible.

For any invertible square matrix with $\det P \neq 0$, the inverse is

$$
P^{-1} = \frac{\operatorname{adj}(P)}{\det P}
$$

where $\operatorname{adj}(P)$, the adjugate, is the transpose of the [cofactor](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) matrix.

For a $2 \times 2$ matrix with rows $(a, b)$ and $(c, d)$, the cofactors in reading order are $d, -c, -b, a$. Transposing gives rows $(d, -b)$ and $(-c, a)$. So the [2-by-2 shortcut](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) is: swap the diagonal entries, change the sign of the other two, divide by the determinant.

Here the cofactors in reading order are $\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}$. The cofactor matrix is

$$
\frac{1}{\sqrt{2}}
\begin{bmatrix}
1 & -1 \\
-1 & -1
\end{bmatrix}
$$

Its transpose happens to be the same matrix. Dividing by $\det P = -1$:

$$
P^{-1} = \frac{1}{\sqrt{2}}
\begin{bmatrix}
-1 & 1 \\
1 & 1
\end{bmatrix}
$$

In this example, $P^{-1} = P$. To verify: $PP$ multiplies out to

$$
\tfrac{1}{2}
\begin{bmatrix}
1+1 & -1+1 \\
-1+1 & 1+1
\end{bmatrix}
= I
$$

For larger matrices, [Gauss-Jordan elimination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) is the usual hand method; the adjugate of an $n \times n$ matrix requires $n^2$ cofactors.

### Multiplying back to verify

A diagonal matrix on the right scales the columns: the first column of $P$ by 3.5, the second by 1.5.

$$
PD = \frac{1}{\sqrt{2}}
\begin{bmatrix}
-3.5 & 1.5 \\
3.5 & 1.5
\end{bmatrix}
$$

Multiplying $PD$ by $P^{-1}$, the leading factors combine: $\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} = \frac{1}{2}$. The entries work out to:

$$
\begin{aligned}
\tfrac{1}{2}(3.5 + 1.5) &= 2.5 \\
\tfrac{1}{2}(-3.5 + 1.5) &= -1 \\
\tfrac{1}{2}(-3.5 + 1.5) &= -1 \\
\tfrac{1}{2}(3.5 + 1.5) &= 2.5
\end{aligned}
$$

That is $A$. This multiplication is worth doing every time: it catches a sign slip or an ordering mistake. For example, keeping the same $P$ but writing $D = \operatorname{diag}(1.5, 3.5)$ gives rows $(2.5, 1)$ and $(1, 2.5)$, which is not $A$.

```figure
back
Building PDP⁻¹ in stages: P, then PD by scaling columns, then the full product recovering A.
```

## Why P⁻¹ came out so easily

The columns of $P$ are orthonormal: they are perpendicular and each has length 1. That makes $P$ an [orthogonal matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/), which means $P^{-1} = P^\top$. No matrix inversion needed, only a transpose.

This is not a coincidence. Every real symmetric matrix has an orthonormal set of $n$ eigenvectors (the [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/)), so $P$ can always be chosen orthogonal and the eigendecomposition becomes $A = PDP^\top$. The conditions are: $A$ must be symmetric, the eigenvectors must be scaled to length 1, and when an eigenvalue is repeated, its eigenvectors must also be made perpendicular to each other, using [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/).

Something extra happened in this example: $P^\top = P$, because $P$ itself happens to be symmetric. So $P^{-1} = P^\top = P$. That is not always the case. With the other sign choice $p_1 = (1, -1)/\sqrt{2}$, we get

$$
P = \frac{1}{\sqrt{2}}
\begin{bmatrix}
1 & 1 \\
-1 & 1
\end{bmatrix}
$$

and $P^{-1} = P^\top = \frac{1}{\sqrt{2}}\bigl[\begin{smallmatrix}1 & -1\\1 & 1\end{smallmatrix}\bigr]$, which is not equal to $P$. The product $PDP^\top$ still gives $A$.

**Without unit length**, the arithmetic is simpler. Take $P$ with columns $(-1, 1)$ and $(1, 1)$ (no $\sqrt{2}$), and $D = \operatorname{diag}(3.5, 1.5)$ as before. Then $P^{-1} = \frac{1}{2}P^\top$, so the inverse is not the transpose. The product $PDP^{-1}$ still equals $A$. When a problem only asks for $A = PDP^{-1}$, skipping the square roots is often the quickest route by hand.

**When $A$ is not symmetric**, $P^{-1}$ must really be computed. Take $A$ with rows $(1, 4)$ and $(2, 3)$ from the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/). With eigenvalues largest first: $P$ has columns $(1, 1)$ and $(-2, 1)$, $D = \operatorname{diag}(5, -1)$, and $P^{-1} = \frac{1}{3}\bigl[\begin{smallmatrix}1 & 2\\-1 & 1\end{smallmatrix}\bigr]$. The columns of $P$ have dot product $-2 + 1 = -1$, so they are not perpendicular. Scaling them to unit length would not help.

The spectral theorem post used the letters $Q$ and $\Lambda$ (capital lambda) where this post uses $P$ and $D$: the [statement $A = Q\Lambda Q^\top$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) is the same factorization, restricted to symmetric matrices with orthonormal eigenvectors.

For an $n \times n$ matrix $A$, when the eigendecomposition exists, and what $P^{-1}$ is (in the symmetric row, for a $P$ with orthonormal columns):

| $A$ | exists? | $P^{-1}$ |
| --- | --- | --- |
| symmetric | always | $P^\top$ |
| not symmetric, $n$ independent eigenvectors | yes | to be worked out |
| fewer than $n$ independent eigenvectors | no | none |

Rectangular matrices have no eigendecomposition at all. A different factorization, the singular value decomposition, covers them: the subject of the next post.

## The geometry: three moves

$Ax$ can be read as three operations applied right to left: $Ax = P\bigl(D\bigl(P^{-1}x\bigr)\bigr)$.

1. $P^{-1}$ sends the eigenvector $p_1$ to $(1, 0)$ and $p_2$ to $(0, 1)$. The eigenvectors now lie on the coordinate axes.
2. $D$ stretches along those axes: 3.5 horizontally, 1.5 vertically.
3. $P$ sends the axes back: $(1, 0)$ returns to $p_1$ and $(0, 1)$ to $p_2$.

The pattern is: change to eigenvector coordinates, do the cheap diagonal operation, change back. If you have ever written code that decodes a message, processes it in a simpler format, then encodes the result, this is the same idea.

Applied to the unit circle, the result is an ellipse with half-axis 3.5 along $(-1, 1)$ and half-axis 1.5 along $(1, 1)$.

In this example $P$ is a reflection (its determinant is $-1$), flipping the plane across a line at 67.5 degrees, halfway between the vertical axis at 90 degrees and the eigenvector $p_2$ at 45 degrees. A reflection done twice changes nothing: that is the geometric reason why $P^{-1} = P$ here. The other sign choice gives $\det P = +1$, making $P$ a rotation instead, with $P^{-1}$ rotating the opposite way.

$P$ is a flip or a rotation, which preserves lengths and angles, only because it is orthogonal. For a non-symmetric $A$, $P^{-1}$ and $P$ also distort lengths and angles. The reading "to eigenvector coordinates, scale each axis, back" still holds, but the coordinate change is no longer a rigid motion.

```figure
flip
The eigendecomposition as three moves: P⁻¹ flips eigenvectors onto the axes, D stretches, P flips back. The blue arrow follows p₁, the grey one p₂. The slanted line in panel 1 is the mirror line.
```

## What it buys: the determinant

The [determinant of a product equals the product of the determinants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/):

$$
\det A = \det P \;\det D \;\det P^{-1}
$$

Since $\det P \cdot \det P^{-1} = \det I = 1$ (if one is $a$, the other is $1/a$), they cancel:

$$
\det A = \det D
  = \lambda_1 \lambda_2 \cdots \lambda_n
$$

Here, $3.5 \times 1.5 = 5.25$. Directly, $2.5^2 - 1 = 5.25$. Same answer.

## What it buys: powers

Write $A^2$ by expanding the product:

$$
\begin{aligned}
A^2 &= (PDP^{-1})(PDP^{-1}) \\
    &= PD(P^{-1}P)DP^{-1} \\
    &= PD\,I\,DP^{-1} \\
    &= PD^2P^{-1}
\end{aligned}
$$

The key step is the regrouping. Matrix multiplication is associative (grouping is free), even though the order is not. The inner pair $P^{-1}P$ collapses to $I$ and drops out.

```figure
cancel
The inner P⁻¹P cancels to I, leaving P D² P⁻¹.
```

The same cancellation works for every positive integer $k$: every inner $P^{-1}P$ pair vanishes, leaving

$$
A^k = PD^kP^{-1}
$$

where $D^k = \operatorname{diag}(\lambda_1^k, \dots, \lambda_n^k)$. This requires only that $A$ is [diagonalizable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/); symmetric is not needed.

**The numbers.** $D^2 = \operatorname{diag}(12.25, 2.25)$. Using the same $P$ and $P^{-1}$ from before:

$$
\begin{aligned}
\tfrac{1}{2}(12.25 + 2.25) &= 7.25 \\
\tfrac{1}{2}(-12.25 + 2.25) &= -5
\end{aligned}
$$

The first value fills both diagonal entries and the second fills the other two:

$$
A^2 =
\begin{bmatrix}
7.25 & -5 \\
-5 & 7.25
\end{bmatrix}
$$

Checking directly: the $(1,1)$ entry of $A^2$ is $2.5^2 + (-1)(-1) = 7.25$, and the $(1,2)$ entry is $2.5(-1) + (-1)(2.5) = -5$. Same result.

A common mistake: squaring the entries of $A$ gives rows $(6.25, 1)$ and $(1, 6.25)$, which is wrong. Matrix powers are not entry-by-entry.

Every eigenvector of $A$ is also an eigenvector of $A^2$, with its eigenvalue squared.

**Cost.** For an $n \times n$ matrix, a single matrix product takes on the order of $n^3$ multiplications. Computing $A^k$ one factor at a time needs $k - 1$ full products. With $P$, $D$ and $P^{-1}$ already known, the work is: $n$ numbers raised to the $k$-th power, scaling the columns of $P$ ($n^2$ multiplications), and one full product. The number of full products does not grow with $k$. (A deeper technique, repeated squaring, needs roughly $\log_2 k$ to $2\log_2 k$ products, so the gap is smaller than $k - 1$ suggests. But the eigendecomposition approach still wins when many different powers of the same matrix are needed.)

Finding $P$, $D$ and $P^{-1}$ is itself work, on the order of $n^3$ for large $n$, but it is paid once. The gain comes when many powers, or large powers, of the same matrix are needed. Real data matrices are far larger than $2 \times 2$.

**Inverse.** If no eigenvalue is zero, $A^{-1} = PD^{-1}P^{-1}$. Here $D^{-1} = \operatorname{diag}(2/7, 2/3)$, and

$$
A^{-1} =
\begin{bmatrix}
10/21 & 4/21 \\
4/21 & 10/21
\end{bmatrix}
$$

A zero eigenvalue means $\det A = 0$ and no inverse exists.

### The largest eigenvalue takes over

Which direction will the ellipse line up with as $k$ grows?

Under $A^k$, the unit circle becomes an ellipse with half-axes $3.5^k$ along $(-1, 1)$ and $1.5^k$ along $(1, 1)$. The ratio of the long axis to the short is $(3.5/1.5)^k = (7/3)^k$: about 2.33 for $k = 1$, 5.44 for $k = 2$, 12.70 for $k = 3$, and roughly 4,784 for $k = 10$. The ellipse flattens onto the line of the eigenvector belonging to the largest eigenvalue.

A single vector shows the same drift. $(1, 0)$ maps to $(2.5, -1)$, then $(7.25, -5)$, then $(23.125, -19.75)$. The angle below the horizontal axis is about 21.8, then 34.6, then 40.5 degrees, heading toward 45 degrees: the line through $(1, -1)$, which is the same line as the one through $(-1, 1)$.

The conditions for this behavior: one eigenvalue must be larger in absolute value than all others, and the starting vector must have some component along its eigenvector. The vector $(1, 1)$ has no component along $(-1, 1)$, so it stays on its own line forever.

```figure
takeover
Under repeated application, the ellipse flattens toward the dominant eigenvector. Each ellipse is shrunk so that its long axis is drawn at the same length. The arrow shows where (1, 0) goes, and the number below is the ratio of long to short axis, (7/3) to the power k.
```

## Symmetric matrices always have one

A symmetric matrix ($A^\top = A$) always has an eigendecomposition. The [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) guarantees $n$ real eigenvalues (counted with repeats) and an orthonormal basis of $\mathbb{R}^n$ made of eigenvectors. That gives $n$ independent eigenvectors, so the matrix is diagonalizable, always. And $P$ can be chosen [orthogonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/). Repeated eigenvalues do no harm when $A$ is symmetric.

An example you can read at a glance, before any calculation: $A$ with rows $(-2, 1)$ and $(1, 1)$. It is symmetric, so an eigendecomposition exists. The [trace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) is $-1$, the determinant is $-3$, the characteristic equation is $\lambda^2 + \lambda - 3 = 0$, and the eigenvalues are $(-1 + \sqrt{13})/2 \approx 1.303$ and $(-1 - \sqrt{13})/2 \approx -2.303$.

A note on the other direction: non-symmetric matrices can be diagonalizable too (the matrix with rows $(1, 4)$ and $(2, 3)$ from the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) is an example). But $P$ cannot then be orthogonal. The product $PDP^\top$ always gives a symmetric result, since $(PDP^\top)^\top = PDP^\top$.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $A$ | the square matrix |
| $\lambda_i$ | $i$-th eigenvalue |
| $p_i$ | eigenvector for $\lambda_i$, column $i$ of $P$ |
| $P$ | matrix of eigenvectors |
| $D$ | diagonal matrix of eigenvalues |
| $P^{-1}$ | inverse of $P$ |
| $P^\top$ | transpose of $P$ |
| $\operatorname{adj}(P)$ | adjugate: transpose of the cofactor matrix |
| $A^k, D^k$ | $k$-th power |
| $Q, \Lambda$ | other letters for $P$ (orthogonal) and $D$ |
| $I$ | identity matrix |

## What to remember

The eigendecomposition $A = PDP^{-1}$ breaks a square matrix into eigenvectors ($P$), eigenvalues ($D$), and $P^{-1}$. It exists when $A$ has $n$ independent eigenvectors, and always exists for symmetric matrices. Powers become $A^k = PD^kP^{-1}$, turning a matrix power into diagonal entries raised to the $k$-th power.

## Test yourself

1. $A$ has rows $(2, 1)$ and $(1, 2)$. Find $P$ with unit-length columns, $D$, and $P^{-1}$.

2. Same $A$: compute $A^4$ using the eigendecomposition.

3. $A$ has rows $(4, 1)$ and $(2, 3)$, which is not symmetric. $P$ has columns $(1, 1)$ and $(1, -2)$, $D = \operatorname{diag}(5, 2)$. Find $P^{-1}$ and multiply $PDP^{-1}$ to verify.

4. Someone finds eigenvalues 3.5 and 1.5 for the worked example, then writes $P$ with $(1, 1)$ as the first column and $D = \operatorname{diag}(3.5, 1.5)$. What goes wrong?

5. True or false: $P^{-1} = P^\top$ for every eigendecomposition.

6. Does the matrix with rows $(1, 1)$ and $(0, 1)$ have an eigendecomposition?

> **Answers.**
>
> 1. $(2 - \lambda)^2 = 1$, so $\lambda = 3$ and $\lambda = 1$. Eigenvectors: $p_1 = (1, 1)/\sqrt{2}$, $p_2 = (-1, 1)/\sqrt{2}$ (or the opposite signs). $P = \frac{1}{\sqrt{2}}\bigl[\begin{smallmatrix}1 & -1\\1 & 1\end{smallmatrix}\bigr]$, $D = \operatorname{diag}(3, 1)$, $P^{-1} = P^\top = \frac{1}{\sqrt{2}}\bigl[\begin{smallmatrix}1 & 1\\-1 & 1\end{smallmatrix}\bigr]$. Check: trace $= 4 = 3 + 1$, determinant $= 3 = 3 \times 1$.
>
> 2. $D^4 = \operatorname{diag}(81, 1)$. $A^4 = \frac{1}{2}\bigl[\begin{smallmatrix}81+1 & 81-1\\81-1 & 81+1\end{smallmatrix}\bigr] = \bigl[\begin{smallmatrix}41 & 40\\40 & 41\end{smallmatrix}\bigr]$.
>
> 3. $\det P = -3$. $P^{-1} = \frac{1}{3}\bigl[\begin{smallmatrix}2 & 1\\1 & -1\end{smallmatrix}\bigr]$. $PD = \bigl[\begin{smallmatrix}5 & 2\\5 & -4\end{smallmatrix}\bigr]$. Product: $\frac{1}{3}\bigl[\begin{smallmatrix}12 & 3\\6 & 9\end{smallmatrix}\bigr] = \bigl[\begin{smallmatrix}4 & 1\\2 & 3\end{smallmatrix}\bigr] = A$. Using the transpose instead would be wrong: the columns have dot product $1 - 2 = -1 \neq 0$.
>
> 4. Order mismatch: $(1, 1)$ is the eigenvector for $\lambda = 1.5$, not 3.5. The product gives rows $(2.5, 1)$ and $(1, 2.5)$, which is not $A$. Fix: either swap the columns of $P$ or swap the diagonal entries of $D$.
>
> 5. False. $P^{-1} = P^\top$ requires orthonormal columns: possible exactly when $A$ is symmetric, and only if the eigenvectors are scaled to length 1 (and made perpendicular within any repeated eigenvalue).
>
> 6. No. The eigenvalue is 1 (repeated), but all eigenvectors are multiples of $(1, 0)$, so there is no invertible $P$.

## Figures

```html figure=pairs
<svg viewBox="0 0 300 196" role="img" aria-label="Two eigenpairs feed two matrices. Pair 1, eigenvalue 3.5 with eigenvector (minus 1, 1) over root 2, gives column 1 of P and entry 1 of D. Pair 2, eigenvalue 1.5 with (1, 1) over root 2, gives column 2 of P and entry 2 of D.">
  <style>.pairs-br { fill: none; stroke: var(--fg); } .pairs-hl { fill: var(--surface); stroke: var(--accent); } .pairs-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .pairs-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .pairs-head { fill: var(--accent); } .pairs-lamf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .pairs-lamn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; }</style>
  <defs><marker id="pairs-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="pairs-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="pairs-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="pairs-hl" x="8" y="24" width="136" height="50" rx="4"/>
  <rect class="fig-box" x="156" y="24" width="136" height="50" rx="4"/>
  <text class="fig-note" x="56.2" y="16.0" xml:space="preserve">pair 1</text>
  <text class="fig-note" x="204.2" y="16.0" xml:space="preserve">pair 2</text>
  <path class="pairs-lamf" d="M53.9 35.8 Q55.9 35.4 56.5 38.0 L58.3 44.0 M56.1 39.2 L53.7 44.0"/>
  <text class="fig-text" x="52.9" y="44.0" xml:space="preserve">  = 3.5</text>
  <path class="pairs-lamf" d="M95.8 59.4 L97.3 58.6 L99.2 63.0 L101.4 53.4 H108.8"/>
  <text class="fig-text" x="43.0" y="63.0" xml:space="preserve">(−1, 1)/ 2</text>
  <path class="pairs-lamn" d="M201.9 35.8 Q203.9 35.4 204.5 38.0 L206.3 44.0 M204.1 39.2 L201.7 44.0"/>
  <text class="fig-note" x="200.9" y="44.0" xml:space="preserve">  = 1.5</text>
  <path class="pairs-lamn" d="M240.5 59.4 L242.0 58.6 L243.9 63.0 L246.1 53.4 H253.5"/>
  <text class="fig-note" x="194.3" y="63.0" xml:space="preserve">(1, 1)/ 2</text>
  <path class="pairs-u1" d="M46 74 V129" marker-end="url(#pairs-arrowa)"/>
  <path class="pairs-u1" d="M120 74 V88 H202 V129" marker-end="url(#pairs-arrowa)"/>
  <path class="pairs-u2" d="M180 74 V102 H98 V129" marker-end="url(#pairs-arrow)"/>
  <path class="pairs-u2" d="M254 74 V129" marker-end="url(#pairs-arrow)"/>
  <rect class="pairs-hl" x="24.0" y="136.0" width="44" height="34" rx="4"/>
  <path class="pairs-lamf" d="M49.3 144.4 L50.8 143.6 L52.7 148.0 L54.9 138.4 H62.3"/>
  <text class="fig-text" x="29.5" y="148.0" xml:space="preserve">−1/ 2</text>
  <path class="pairs-lamf" d="M46.0 161.4 L47.5 160.6 L49.4 165.0 L51.6 155.4 H59.0"/>
  <text class="fig-text" x="32.8" y="165.0" xml:space="preserve">1/ 2</text>
  <path class="pairs-lamf" d="M98.0 144.4 L99.5 143.6 L101.4 148.0 L103.6 138.4 H111.0"/>
  <text class="fig-text" x="84.8" y="148.0" xml:space="preserve">1/ 2</text>
  <path class="pairs-lamf" d="M98.0 161.4 L99.5 160.6 L101.4 165.0 L103.6 155.4 H111.0"/>
  <text class="fig-text" x="84.8" y="165.0" xml:space="preserve">1/ 2</text>
  <path class="pairs-br" d="M24 135 H20 V171 H24 M120 135 H124 V171 H120"/>
  <rect class="pairs-hl" x="182" y="136" width="40" height="16" rx="4"/>
  <text class="fig-text" x="192.1" y="148.0" xml:space="preserve">3.5</text>
  <text class="fig-text" x="198.7" y="165.0" xml:space="preserve">0</text>
  <text class="fig-text" x="250.7" y="148.0" xml:space="preserve">0</text>
  <text class="fig-text" x="244.1" y="165.0" xml:space="preserve">1.5</text>
  <path class="pairs-br" d="M180 135 H176 V171 H180 M276 135 H280 V171 H276"/>
  <text class="fig-text" x="68.7" y="188.0" xml:space="preserve">P</text>
  <text class="fig-text" x="224.7" y="188.0" xml:space="preserve">D</text>
</svg>
```

```html figure=solve
<svg viewBox="0 0 300 204" role="img" aria-label="Three panels. a: the square of 2.5 minus lambda is 1, so 2.5 minus lambda is 1 or minus 1, and lambda is 1.5 or 3.5. b: A minus 3.5 I has every entry minus 1, so x1 plus x2 is 0, giving (minus 1, 1) over root 2. c: A minus 1.5 I has rows 1, minus 1 and minus 1, 1, so x1 equals x2, giving (1, 1) over root 2.">
  <style>.solve-br { fill: none; stroke: var(--fg); } .solve-head { fill: var(--accent); } .solve-lamf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .solve-lamn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; }</style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  eigenvalues</text>
  <path class="solve-lamn" d="M48.6 37.8 Q50.6 37.4 51.2 40.0 L53.0 46.0 M50.8 41.2 L48.4 46.0"/>
  <text class="fig-note" x="8.0" y="46.0" xml:space="preserve">2.5 −   = ±1</text>
  <path class="solve-lamf" d="M201.0 37.8 Q203.0 37.4 203.6 40.0 L205.4 46.0 M203.2 41.2 L200.8 46.0"/>
  <text class="fig-text" x="200.0" y="46.0" xml:space="preserve">  = 3.5, 1.5</text>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="8.0" y="86.0" xml:space="preserve">b  eigenvector for 3.5</text>
  <text class="fig-note" x="8.0" y="115.0" xml:space="preserve">A − 3.5I =</text>
  <text class="fig-note" x="92.4" y="106.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="92.4" y="123.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="122.4" y="106.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="122.4" y="123.0" xml:space="preserve">−1</text>
  <path class="solve-br" d="M88 93 H84 V129 H88 M140 93 H144 V129 H140"/>
  <path class="solve-lamf" d="M252.8 111.4 L254.3 110.6 L256.2 115.0 L258.4 105.4 H265.8"/>
  <text class="fig-text" x="200.0" y="115.0" xml:space="preserve">(−1, 1)/ 2</text>
  <defs><marker id="solve-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="solve-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="solve-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8.0" y="152.0" xml:space="preserve">c  eigenvector for 1.5</text>
  <text class="fig-note" x="8.0" y="181.0" xml:space="preserve">A − 1.5I =</text>
  <text class="fig-note" x="95.7" y="172.0" xml:space="preserve">1</text>
  <text class="fig-note" x="92.4" y="189.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="122.4" y="172.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="125.7" y="189.0" xml:space="preserve">1</text>
  <path class="solve-br" d="M88 159 H84 V195 H88 M140 159 H144 V195 H140"/>
  <path class="solve-lamf" d="M246.2 177.4 L247.7 176.6 L249.6 181.0 L251.8 171.4 H259.2"/>
  <text class="fig-text" x="200.0" y="181.0" xml:space="preserve">(1, 1)/ 2</text>
  <path class="fig-line" d="M156 42 H190" marker-end="url(#solve-arrow)"/>
  <path class="fig-line" d="M156 111 H190" marker-end="url(#solve-arrow)"/>
  <path class="fig-line" d="M156 177 H190" marker-end="url(#solve-arrow)"/>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 204" role="img" aria-label="Three panels. a: P is 1 over root 2 times the matrix with rows minus 1, 1 and 1, 1, and here P inverse is the same matrix. b: P D is 1 over root 2 times rows minus 3.5, 1.5 and 3.5, 1.5: each column of P times its eigenvalue. c: P D P inverse has rows 2.5, minus 1 and minus 1, 2.5, which is A.">
  <style>.back-br { fill: none; stroke: var(--fg); } .back-lamn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; }</style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  P, and here also P<tspan dy="-4">−1</tspan></text>
  <path class="back-lamn" d="M47.6 45.4 L49.1 44.6 L51.0 49.0 L53.2 39.4 H60.6"/>
  <text class="fig-note" x="8.0" y="49.0" xml:space="preserve">P = 1/ 2</text>
  <text class="fig-text" x="97.4" y="40.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="100.7" y="57.0" xml:space="preserve">1</text>
  <text class="fig-text" x="140.7" y="40.0" xml:space="preserve">1</text>
  <text class="fig-text" x="140.7" y="57.0" xml:space="preserve">1</text>
  <path class="back-br" d="M88 27 H84 V63 H88 M160 27 H164 V63 H160"/>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="8.0" y="86.0" xml:space="preserve">b  scale the columns of P</text>
  <path class="back-lamn" d="M54.2 111.4 L55.7 110.6 L57.6 115.0 L59.8 105.4 H67.2"/>
  <text class="fig-note" x="8.0" y="115.0" xml:space="preserve">PD = 1/ 2</text>
  <text class="fig-text" x="90.8" y="106.0" xml:space="preserve">−3.5</text>
  <text class="fig-text" x="94.1" y="123.0" xml:space="preserve">3.5</text>
  <text class="fig-text" x="134.1" y="106.0" xml:space="preserve">1.5</text>
  <text class="fig-text" x="134.1" y="123.0" xml:space="preserve">1.5</text>
  <path class="back-br" d="M88 93 H84 V129 H88 M160 93 H164 V129 H160"/>
  <text class="fig-note" x="176.0" y="115.0" xml:space="preserve">×3.5 and ×1.5</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8.0" y="152.0" xml:space="preserve">c  times P<tspan dy="-4">−1</tspan></text>
  <text class="fig-note" x="8.0" y="181.0" xml:space="preserve">PDP<tspan dy="-4">−1</tspan><tspan dy="4"> =</tspan></text>
  <text class="fig-text" x="94.1" y="172.0" xml:space="preserve">2.5</text>
  <text class="fig-text" x="97.4" y="189.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="137.4" y="172.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="134.1" y="189.0" xml:space="preserve">2.5</text>
  <path class="back-br" d="M88 159 H84 V195 H88 M160 159 H164 V195 H160"/>
  <text class="fig-text" x="176.0" y="181.0" xml:space="preserve">= A</text>
</svg>
```

```html figure=flip
<svg viewBox="0 0 300 252" role="img" aria-label="Four panels. 1: the unit circle with eigenvectors along (minus 1, 1) and (1, 1), and the mirror line at 67.5 degrees. 2: P inverse flips them onto the horizontal and vertical axes. 3: D stretches the horizontal axis by 3.5 and the vertical by 1.5, giving an ellipse. 4: P flips back, so the ellipse has its long half-axis, 3.5, along (minus 1, 1) and its short half-axis, 1.5, along (1, 1).">
  <style>.flip-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .flip-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .flip-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .flip-head { fill: var(--accent); }</style>
  <defs><marker id="flip-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="flip-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="flip-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="9.0" y="20.0" xml:space="preserve">1  start</text>
  <path class="fig-line" d="M9 76 H141 M75 28 V124" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M58.0 76.0 A17.0 17.0 0 1 1 92.0 76.0 A17.0 17.0 0 1 1 58.0 76.0 z"/>
  <path class="fig-line" d="M57.4 118.5 L92.6 33.5"/>
  <path class="flip-u1" d="M75 76 L63.0 64.0" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M75 76 L87.0 64.0" marker-end="url(#flip-arrow)"/>
  <text class="fig-text" x="17.4" y="58.0" xml:space="preserve">(−1,1)</text>
  <text class="fig-note" x="93.0" y="64.0" xml:space="preserve">(1,1)</text>
  <text class="fig-note" x="97.0" y="41.0" xml:space="preserve">mirror</text>
  <text class="fig-note" x="159.0" y="20.0" xml:space="preserve">2  P<tspan dy="-4">−1</tspan><tspan dy="4">: flip</tspan></text>
  <path class="fig-line" d="M159 76 H291 M225 28 V124" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M208.0 76.0 A17.0 17.0 0 1 1 242.0 76.0 A17.0 17.0 0 1 1 208.0 76.0 z"/>
  <path class="flip-u1" d="M225 76 L242.0 76.0" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M225 76 L225.0 59.0" marker-end="url(#flip-arrow)"/>
  <text class="fig-note" x="9.0" y="142.0" xml:space="preserve">3  D: ×3.5, ×1.5</text>
  <path class="fig-line" d="M9 198 H141 M75 150 V246" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M15.5 198.0 A59.5 25.5 0 1 1 134.5 198.0 A59.5 25.5 0 1 1 15.5 198.0 z"/>
  <path class="flip-u1" d="M75 198 L134.5 198.0" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M75 198 L75.0 172.5" marker-end="url(#flip-arrow)"/>
  <text class="fig-text" x="159.0" y="142.0" xml:space="preserve">4  P: flip back</text>
  <path class="fig-line" d="M159 198 H291 M225 150 V246" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M182.9 155.9 A59.5 25.5 45 1 1 267.1 240.1 A59.5 25.5 45 1 1 182.9 155.9 z"/>
  <path class="flip-u1" d="M225 198 L182.9 155.9" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M225 198 L243.0 180.0" marker-end="url(#flip-arrow)"/>
  <text class="fig-text" x="155.2" y="168.0" xml:space="preserve">3.5</text>
  <text class="fig-note" x="247.0" y="178.0" xml:space="preserve">1.5</text>
</svg>
```

```html figure=cancel
<svg viewBox="0 0 300 168" role="img" aria-label="A squared written as six factors in a row: P, D, P inverse, P, D, P inverse. The middle P inverse and P multiply to I and drop out. The two D factors meet and become D squared, leaving P, D squared, P inverse.">
  <style>.cancel-hl { fill: var(--surface); stroke: var(--accent); } .cancel-head { fill: var(--accent); }</style>
  <defs><marker id="cancel-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="cancel-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="cancel-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="74.7" y="16.0" xml:space="preserve">A</text>
  <text class="fig-note" x="218.7" y="16.0" xml:space="preserve">A</text>
  <path class="fig-line" d="M10.0 28 V22 H146.0 V28 M154.0 28 V22 H290.0 V28"/>
  <rect class="fig-box" x="10.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="26.7" y="52.0" xml:space="preserve">P</text>
  <rect class="fig-box" x="58.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="74.7" y="52.0" xml:space="preserve">D</text>
  <rect class="cancel-hl" x="106.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="116.1" y="52.0" xml:space="preserve">P<tspan dy="-4">−1</tspan></text>
  <rect class="cancel-hl" x="154.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="170.7" y="52.0" xml:space="preserve">P</text>
  <rect class="fig-box" x="202.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="218.7" y="52.0" xml:space="preserve">D</text>
  <rect class="fig-box" x="250.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="260.1" y="52.0" xml:space="preserve">P<tspan dy="-4">−1</tspan></text>
  <path class="fig-line" d="M106.0 68 V74 H194.0 V68"/>
  <text class="fig-text" x="123.6" y="90.0" xml:space="preserve">P<tspan dy="-4">−1</tspan><tspan dy="4">P = I</tspan></text>
  <path class="fig-line" d="M150.0 98 V118" marker-end="url(#cancel-arrow)"/>
  <text class="fig-note" x="41.6" y="138.0" xml:space="preserve">A<tspan dy="-4">2</tspan><tspan dy="4"> =</tspan></text>
  <rect class="fig-box" x="78.0" y="120" width="40" height="28" rx="4"/>
  <text class="fig-text" x="94.7" y="138.0" xml:space="preserve">P</text>
  <rect class="fig-box" x="126.0" y="120" width="48" height="28" rx="4"/>
  <text class="fig-text" x="143.4" y="138.0" xml:space="preserve">D<tspan dy="-4">2</tspan></text>
  <rect class="fig-box" x="182.0" y="120" width="40" height="28" rx="4"/>
  <text class="fig-text" x="192.1" y="138.0" xml:space="preserve">P<tspan dy="-4">−1</tspan></text>
</svg>
```

```html figure=takeover
<svg viewBox="0 0 300 150" role="img" aria-label="The unit circle under A, A squared and A cubed, each drawn so that its long axis has the same length. The long axis stays on the line through (minus 1, 1) and the ellipse gets thinner: long to short is 2.3, then 5.4, then 12.7. The image of (1, 0) moves towards that line, at 22, 35 and 40 degrees below the horizontal axis.">
  <style>.takeover-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .takeover-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .takeover-head { fill: var(--accent); }</style>
  <defs><marker id="takeover-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="takeover-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="takeover-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="48.7" y="18.0" xml:space="preserve">A</text>
  <path class="fig-line" d="M8 72 H96 M52 28 V116" stroke-dasharray="2 3"/>
  <path class="takeover-shape" d="M20.9 40.9 A44.0 18.9 45 1 1 83.1 103.1 A44.0 18.9 45 1 1 20.9 40.9 z"/>
  <path class="takeover-u1" d="M52 72 L83.4 84.6" marker-end="url(#takeover-arrowa)"/>
  <text class="fig-note" x="25.6" y="138.0" xml:space="preserve">2.3 to 1</text>
  <text class="fig-text" x="143.4" y="18.0" xml:space="preserve">A<tspan dy="-4">2</tspan></text>
  <path class="fig-line" d="M106 72 H194 M150 28 V116" stroke-dasharray="2 3"/>
  <path class="takeover-shape" d="M118.9 40.9 A44.0 8.1 45 1 1 181.1 103.1 A44.0 8.1 45 1 1 118.9 40.9 z"/>
  <path class="takeover-u1" d="M150 72 L176.0 90.0" marker-end="url(#takeover-arrowa)"/>
  <text class="fig-note" x="123.6" y="138.0" xml:space="preserve">5.4 to 1</text>
  <text class="fig-text" x="241.4" y="18.0" xml:space="preserve">A<tspan dy="-4">3</tspan></text>
  <path class="fig-line" d="M204 72 H292 M248 28 V116" stroke-dasharray="2 3"/>
  <path class="takeover-shape" d="M216.9 40.9 A44.0 3.5 45 1 1 279.1 103.1 A44.0 3.5 45 1 1 216.9 40.9 z"/>
  <path class="takeover-u1" d="M248 72 L271.7 92.3" marker-end="url(#takeover-arrowa)"/>
  <text class="fig-note" x="218.3" y="138.0" xml:space="preserve">12.7 to 1</text>
</svg>
```
