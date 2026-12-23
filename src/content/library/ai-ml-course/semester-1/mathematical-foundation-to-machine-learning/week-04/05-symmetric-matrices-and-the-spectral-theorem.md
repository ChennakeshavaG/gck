---
title: "[Draft] Symmetric matrices and the spectral theorem"
date: 2026-11-22
description: "Why a real symmetric matrix has only real eigenvalues and perpendicular eigenvectors, checked on a 3 by 3 example, with the complex vectors and Hermitian matrices the proof needs."
ai: "Generated with Opus 5.5. Knowledge sourced from lecture materials."
---

A symmetric matrix is a square matrix equal to its own transpose. Machine learning meets one in every data set: the covariance matrix, which records how each pair of columns varies together, is symmetric, and principal component analysis, the method that turns many columns into a few ([named in Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)), works from that matrix's eigenvectors. The **spectral theorem** says what makes this possible: a real symmetric matrix has only real eigenvalues, and its eigenvectors can be chosen as perpendicular unit vectors.

## A and its transpose share eigenvalues

The eigenvalues of a square matrix $A$ are the roots of its characteristic equation $|A - \lambda I| = 0$ ([post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/)). Those of $A^\top$ are the roots of $|A^\top - \lambda I| = 0$. The three steps below show that the two left sides are the same polynomial, so the eigenvalues are the same. $A$ need not be symmetric, only square, since only a square matrix has a determinant.

```figure
tproof
Three steps turn the characteristic polynomial of A into that of its transpose, each naming its rule.
```

Step 1 uses $\det M = \det M^\top$ ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)), with $M = A - \lambda I$.

The eigenvalues are shared; the eigenvectors in general are not. Take $A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$, with eigenvalues 1 and 2 and the eigenvector $(1, 0)$ for 1. Before looking at the figure, check whether $(1, 0)$ is also an eigenvector of $A^\top = \begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}$.

```figure
same
The eigen directions of A and of its transpose: the same eigenvalues, 1 and 2, but every direction has moved. The transpose sends (1, 0) to (1, 1), so (1, 0) is not its eigenvector.
```

## The eigenspace is a null space

The eigenvectors of $\lambda$ are the non-zero solutions of $(A - \lambda I)x = 0$. A homogeneous system's solutions form the null space of its matrix ([week 2 post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)), so the eigenspace of $\lambda$ is the null space of $A - \lambda I$:

$$
\begin{aligned}
E_\lambda &= N(A - \lambda I) \\
&= \{\, x : (A - \lambda I)x = 0 \,\}
\end{aligned}
$$

$E_\lambda$, said "E lambda", is the eigenspace, and $N(\cdot)$ is the null space of the matrix inside the brackets. The zero vector is in every null space but is never an eigenvector, so $E_\lambda$ is every eigenvector of $\lambda$ together with 0; holding 0 is what makes it a subspace. For $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ of post 03 and $\lambda = 0$, the null space of $A - 0I = A$ is every multiple of $(1, -1)$: the line $E_0$.

## Symmetric and positive definite, recalled

A matrix is **symmetric** when $A^\top = A$: each entry equals its mirror image across the main diagonal ([week 3 post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)). A symmetric matrix is **positive definite** when

$$
x^\top A x > 0 \quad \text{for every } x \neq 0
$$

where $x$ is a column vector and $x^\top A x$ is one number. The zero vector is left out because it always gives 0. The weaker condition $x^\top A x \geq 0$ defines positive semidefinite.

| Matrix | Symmetric | $x^\top A x$ | Eigenvalues |
| --- | --- | --- | --- |
| $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ | yes | always $> 0$ | 3.62, 1.38 |
| $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ | yes | $-1$ at $(0, 1)$ | $\sqrt2$, $-\sqrt2$ |

The first matrix is positive definite, because its value is a sum of squares that is zero only at $x = 0$:

$$
x^\top A x = (x_1 + x_2)^2 + x_1^2 + 2x_2^2
$$

The second is not positive definite. The exact eigenvalues are $\tfrac{5 \pm \sqrt5}{2}$ and $\pm\sqrt2$.

```figure
pd
xᵀAx for every unit vector x; half the circle is enough, since x and −x give the same value. The first curve stays above 0, between the eigenvalues 1.38 and 3.62. The second dips below 0, down to its eigenvalue −1.41.
```

Both matrices have real eigenvalues, because both are symmetric. Positive definite adds that the eigenvalues are positive. If $Ax = \lambda x$ with $x \neq 0$, multiplying on the left by $x^\top$ gives

$$
x^\top A x = \lambda \, x^\top x
$$

$x^\top x$ is the squared length of $x$, which is positive, so a positive left side makes $\lambda$ positive. The converse holds too, as the figure suggests: the lowest value of $x^\top A x$ over unit vectors is the smallest eigenvalue, so when every eigenvalue is positive, so is $x^\top A x$.

## Eigenvectors of different eigenvalues are independent

Let $x_1, \dots, x_n$ be eigenvectors of an $n \times n$ matrix $A$ for $n$ distinct eigenvalues $\lambda_1, \dots, \lambda_n$, no two equal. Then $x_1, \dots, x_n$ are linearly independent: put as the columns of a matrix and reduced, every column is a pivot column ([week 2 post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/)). The 3 by 3 example of post 04, with eigenvalues 10, 1, 1, does not meet the condition, since 1 is repeated.

The proof for two eigenvectors shows the idea. Suppose $c_1 x_1 + c_2 x_2 = 0$, and show $c_1$ and $c_2$ must be zero. Multiply that equation on the left by $A$ for the first line below, by $\lambda_2$ for the second, and subtract:

$$
\begin{aligned}
c_1 \lambda_1 x_1 + c_2 \lambda_2 x_2 &= 0 \quad (A\,\times) \\
c_1 \lambda_2 x_1 + c_2 \lambda_2 x_2 &= 0 \quad (\lambda_2 \times) \\
c_1 (\lambda_1 - \lambda_2) x_1 &= 0 \quad (\text{subtract})
\end{aligned}
$$

$\lambda_1 - \lambda_2 \neq 0$ and $x_1 \neq 0$, so $c_1 = 0$, and then $c_2 x_2 = 0$ gives $c_2 = 0$. The same argument repeated covers $n$ eigenvectors.

Independent does not mean perpendicular: the eigenvectors $(1, 0)$ and $(1, 1)$ in the figure above are independent and meet at 45 degrees.

## The spectral theorem

> **The spectral theorem.** If $A \in \mathbb{R}^{n \times n}$ is symmetric, then every eigenvalue of $A$ is real, and there is an orthonormal basis of $\mathbb{R}^n$ made of eigenvectors of $A$.

$\mathbb{R}^{n \times n}$, said "R n by n", is the set of matrices with $n$ rows and $n$ columns of real numbers. A set of vectors $q_1, \dots, q_n$ is **orthonormal** when every pair is perpendicular and every vector has length 1 ([week 3 post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/)):

$$
q_i^\top q_j = 0 \;\; (i \neq j), \qquad q_i^\top q_i = 1
$$

Dividing a vector by its length makes it length 1 but cannot make two vectors perpendicular; that comes from the symmetry. Take $Ax_1 = \lambda_1 x_1$ and $Ax_2 = \lambda_2 x_2$ with $\lambda_1 \neq \lambda_2$:

$$
\begin{aligned}
\lambda_1 \, x_1^\top x_2 &= (A x_1)^\top x_2 \\
&= x_1^\top A^\top x_2 \\
&= x_1^\top A x_2 \\
&= \lambda_2 \, x_1^\top x_2
\end{aligned}
$$

So $(\lambda_1 - \lambda_2)\, x_1^\top x_2 = 0$, and since $\lambda_1 \neq \lambda_2$, $x_1^\top x_2 = 0$. One question: for $\begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$ the eigenvectors are not perpendicular. Which line of the working fails for it?

> **Answers.**
>
> The third line, which replaces $A^\top$ by $A$. That step needs $A^\top = A$, and this matrix is not symmetric.

When an eigenvalue of a symmetric matrix is repeated, its eigenspace is a plane or larger, and two eigenvectors chosen inside it need not be perpendicular. The theorem implies that the eigenspace of an eigenvalue repeated $k$ times has dimension exactly $k$: for a symmetric matrix the algebraic and geometric multiplicities agree (post 04). The Gram-Schmidt process then gives an orthonormal basis of the eigenspace ([week 3 post 06](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/)).

## Checking it on the 3 by 3 example

[Post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) found the eigenvalues and eigenvectors of a symmetric matrix:

$$
A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}
$$

$(2, 2, 1)$ for $\lambda = 10$, and $(1, -1, 0)$ and $(1, 0, -2)$ for $\lambda = 1$. The eigenvalues are real, as promised. Before reading on, take the dot product of each pair of eigenvectors.

| Pair | Dot product |
| --- | --- |
| $(2, 2, 1) \cdot (1, -1, 0)$ | $2 - 2 + 0 = 0$ |
| $(2, 2, 1) \cdot (1, 0, -2)$ | $2 + 0 - 2 = 0$ |
| $(1, -1, 0) \cdot (1, 0, -2)$ | $1 + 0 + 0 = 1$ |

The eigenvector for 10 is perpendicular to both eigenvectors for 1, as the proof above requires. The two for 1 are not perpendicular to each other: they were picked from the plane $E_1$ by setting free variables, and nothing in that choice makes them so. Gram-Schmidt inside $E_1$ fixes that.

```figure
gs
The plane E₁ seen face on. Step 1: the two eigenvectors for λ = 1 meet at about 72 degrees. Step 2: the shadow of the second on the first is half the first. Step 3: taking the shadow away leaves ½(1, 1, −4), at a right angle to the first.
```

$(1, 1, -4)$ is still in $E_1$, so it is still an eigenvector for 1:

$$
A \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
= \begin{bmatrix} 5 + 4 - 8 \\ 4 + 5 - 8 \\ 2 + 2 - 8 \end{bmatrix}
= \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
$$

Dividing each of the three perpendicular eigenvectors by its length (3, $\sqrt2$ and $\sqrt{18} = 3\sqrt2$) gives the orthonormal basis:

$$
\begin{aligned}
q_1 &= \tfrac13 (2, 2, 1) \\
q_2 &= \tfrac{1}{\sqrt2} (1, -1, 0) \\
q_3 &= \tfrac{1}{3\sqrt2} (1, 1, -4)
\end{aligned}
$$

```figure
axes
The three unit eigenvectors from two fixed views. Left, looking straight along q₁: q₂ and q₃ lie in the plane E₁ at a right angle. Right, looking straight along q₂: q₁ and q₃ meet at a right angle too.
```

Put as the columns of a matrix $Q$, these vectors give $Q^\top Q = I$, the mark of an orthogonal matrix (week 3 post 05). With $\Lambda$ (capital lambda) the diagonal matrix of the eigenvalues, $A$ can be rebuilt:

$$
\begin{aligned}
A &= Q \Lambda Q^\top \\
\Lambda &= \begin{bmatrix} 10 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\end{aligned}
$$

This is the **eigendecomposition** of $A$, which returns in a later post. Read from the right, $Q \Lambda Q^\top x$ turns $x$ so that the eigenvectors line up with the axes, stretches along each axis by its eigenvalue, and turns back. The figure shows this for a smaller symmetric matrix, $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, with eigenvalues 3 and 1 and unit eigenvectors along $(1, 1)$ and $(-1, 1)$.

```figure
qlq
The unit circle through the three steps of QΛQᵀ: turn by −45 degrees, stretch the first axis by 3, turn back. It ends as an ellipse with its long axis along the eigenvector (1, 1).
```

## Complex vectors and the conjugate transpose

The proof that the eigenvalues are real must allow for a complex eigenvalue, since a real matrix can have one (the 90 degree rotation of post 03 has $\pm i$), and so for vectors with complex entries. A short refresher: $i$ is the number with $i^2 = -1$; a complex number is $a + ib$ with $a$ and $b$ real; its **complex conjugate** $\overline{a + ib} = a - ib$ flips the sign of the imaginary part; and a number times its conjugate is real:

$$
\begin{aligned}
(a - ib)(a + ib) &= a^2 - i^2 b^2 \\
&= a^2 + b^2
\end{aligned}
$$

For a real vector, $\|x\|^2 = x^\top x$: for $x = (1, 2)$, $\|x\| = \sqrt{1^2 + 2^2} = \sqrt5$. Try the same rule on the complex vector $x = (1 + i, \; 2 - i)$ before looking at the figure.

```figure
complex
The same vector measured two ways. With the plain transpose the sum is 3 − 2i, which cannot be a length. With the conjugate taken first, each product is a number times its conjugate, and the sum is 7.
```

A length must be a real number, so for complex vectors the conjugate has to be taken as well. The **conjugate transpose** of $x$, written $x^H$ and said "x Hermitian", conjugates every entry and turns the column into a row. Then

$$
\begin{aligned}
x^H x &= |x_1|^2 + \dots + |x_n|^2 \\
\|x\| &= \sqrt{x^H x}
\end{aligned}
$$

where $|x_k|^2 = a_k^2 + b_k^2$ for an entry $x_k = a_k + ib_k$. Every term is real and not negative, so $x^H x$ is real, and greater than 0 for every $x \neq 0$. For the vector above, $\|x\| = \sqrt7$. For a real vector, $x^H = x^\top$.

## Hermitian matrices

The conjugate transpose of a matrix, $A^H = \bar{A}^\top$, conjugates every entry and turns rows into columns. A matrix with complex entries is **Hermitian** when it equals its conjugate transpose:

$$
A^H = A, \quad \text{that is,} \quad \bar{A}^\top = A
$$

```figure
herm
Conjugating flips the signs before i; transposing swaps the corner entries back. The result is the matrix itself, so it is Hermitian.
```

The diagonal entries of a Hermitian matrix are always real: the transpose leaves them in place, so each must equal its own conjugate, as 1 and 4 do. For a real matrix the conjugate does nothing, so Hermitian means $A^\top = A$, which is symmetric.

A $1 \times 1$ matrix shows the diagonal rule in its smallest form. $[\,1 + i\,]^H = [\,1 - i\,]$, which differs from $[\,1 + i\,]$, so it is not Hermitian. $[\,2\,]^H = [\,2\,]$, so it is. A $1 \times 1$ Hermitian matrix always holds a real number.

The conjugate transpose of a product follows the rule for the transpose of a product, in reverse order: $(BCD)^H = D^H C^H B^H$. Taking it twice gives back the start: $(x^H)^H = x$.

## Why the eigenvalues are real

Let $A$ be Hermitian, $A^H = A$; every real symmetric matrix is one. Let $\lambda$ be any eigenvalue, real or complex, with eigenvector $x \neq 0$.

```figure
proof
The proof that λ is real, one step per panel. Multiplying by xᴴ turns the eigenvector equation into one about single numbers, each of them real.
```

The proof shows

$$
\lambda = \frac{x^H A x}{x^H x}
$$

a real number divided by a positive real number. Nothing in it needs positive definiteness; symmetry alone makes every eigenvalue real. With $x^\top$ in place of $x^H$ the proof would fail at steps 5 and 6. Every $1 \times 1$ matrix equals its own transpose, so that says nothing about its entry being real; and $x^\top x$ of a complex vector need not be real, as $3 - 2i$ showed.

The second half of the theorem is proved above for distinct eigenvalues; for repeated ones, that the eigenspace always has full size, the proof is not given here.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $E_\lambda$ | "E lambda" | the eigenspace of $\lambda$, the null space of $A - \lambda I$ |
| $N(M)$ | "N of M" | the null space of $M$ |
| $\mathbb{R}^{n \times n}$ | "R n by n" | real matrices with $n$ rows and $n$ columns |
| $q_1, \dots, q_n$ | "q one" | orthonormal eigenvectors |
| $Q$, $\Lambda$ | "Q", "capital lambda" | the matrix of the $q$'s as columns; the diagonal of eigenvalues |
| $i$ | "i" | the number with $i^2 = -1$ |
| $\bar{z}$ | "z bar" | the complex conjugate of $z$ |
| $x^H$, $A^H$ | "x Hermitian" | the conjugate transpose |

## What to remember

- $A$ and $A^\top$ have the same characteristic polynomial, so the same eigenvalues; their eigenvectors usually differ.
- The eigenspace $E_\lambda$ is the null space of $A - \lambda I$: every eigenvector of $\lambda$, and 0.
- Positive definite means $x^\top A x > 0$ for every $x \neq 0$; for a symmetric matrix, the same as every eigenvalue being positive.
- Eigenvectors of distinct eigenvalues are independent for any matrix, and perpendicular when the matrix is symmetric.
- The spectral theorem: a real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors. Gram-Schmidt makes it inside the eigenspace of a repeated eigenvalue.
- For complex vectors, length uses $x^H x$; $x^\top x$ can be complex.
- A Hermitian matrix equals its conjugate transpose (for a real matrix: symmetric) and has real eigenvalues: $\lambda = x^H A x / x^H x$ is a real number over a positive one.

## Test yourself

1. Which of these is Hermitian? (a) $\begin{bmatrix} 3 & 2 + i \\ 2 - i & 1 \end{bmatrix}$ (b) $\begin{bmatrix} i & 1 \\ 1 & 0 \end{bmatrix}$
2. For $x = (2 + i, \; 1 - 2i)$, work out $x^\top x$ and $x^H x$. What is $\|x\|$?
3. Find the error: "$(1, 0)$ and $(1, 1)$ are eigenvectors of $\begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$ for different eigenvalues, so they are independent. Dividing each by its length gives an orthonormal basis of eigenvectors."
4. Find the eigenvalues and eigenvectors of $\begin{bmatrix} 4 & 2 \\ 2 & 1 \end{bmatrix}$. Check that the eigenvectors are perpendicular, and say whether the matrix is positive definite.
5. Build a symmetric $2 \times 2$ matrix with eigenvalues 3 and 1 and eigenvector $(1, 1)$ for 3.
6. From post 03: the rotation $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has no real eigenvalue. Which condition of the spectral theorem does it break?

> **Answers.**
>
> 1. (a) Yes: conjugating gives $\begin{bmatrix} 3 & 2 - i \\ 2 + i & 1 \end{bmatrix}$, and transposing gives back the matrix. (b) No: the diagonal entry $i$ is not real; its conjugate is $-i$.
> 2. $x^\top x = (2 + i)^2 + (1 - 2i)^2$, which is $(3 + 4i) + (-3 - 4i) = 0$, though $x$ is not zero. $x^H x = (4 + 1) + (1 + 4) = 10$, so $\|x\| = \sqrt{10}$.
> 3. Dividing by the length does not change the angle: the two still meet at 45 degrees, since $(1, 0) \cdot (1, 1) = 1$. The matrix is not symmetric, so the theorem promises nothing.
> 4. Trace 5, determinant 0, so $\lambda = 5$ and $0$. Eigenvectors $(2, 1)$ for 5 and $(1, -2)$ for 0; $2 - 2 = 0$, so they are perpendicular. $x = (1, -2)$ gives $x^\top A x = 0$, so the matrix is positive semidefinite, not positive definite.
> 5. $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$. The other eigenvector must be perpendicular, along $(1, -1)$; then $A = Q \Lambda Q^\top$ with $\Lambda = \operatorname{diag}(3, 1)$ gives this matrix.
> 6. It is not symmetric: its transpose is $\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$. Its eigenvalues are $\pm i$.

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
  <path class="fig-line" d="M8 116 H292"/>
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
  <path class="fig-line" d="M8 228 H292"/>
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
