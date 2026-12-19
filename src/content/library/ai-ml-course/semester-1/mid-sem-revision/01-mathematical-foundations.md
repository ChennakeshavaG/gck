---
title: "Mathematical Foundations: what the mid-sem asks"
date: 2026-12-19
description: "The topics past MFML mid-sem papers ask most, each with a fresh practice question and a worked answer, and an order to practise them in."
---

The mid-semester exam for Mathematical Foundations for Machine Learning (MFML) is on 26 December 2026. It covers lecture sessions 1 to 8: linear systems, vector spaces, inner products, eigenvalues, matrix factorizations and the calculus of functions of several variables.

The counts below come from 10 past mid-sem papers, from 2020 to January 2026. Each paper is out of 30 marks. A topic's count is the number of those 10 papers that ask it at least once, so "8 of 10" means eight papers have a question or part on it.

Answer keys for these papers are passed around among students, and some of them have mistakes: an arithmetic slip in a worked solution, or critical points classified as the wrong kind. Check each step yourself before you trust a key.

## How the newest papers are set

The four newest papers (June 2025, July 2025, December 2025 and January 2026) follow one plan. The question numbers move around from paper to paper, but each has these parts:

1. **A linear system.** Row reduce to echelon form (each row starts further right than the one above), give the rank (the number of pivots, the first non-zero entries of the rows), solve or classify, and often read the determinant off the echelon form. 4 to 5 marks.
2. **Vectors and subspaces.** Test independence, show a set is a subspace, find a basis and the dimension, often of a null space. 5 to 6 marks.
3. **A matrix factorization.** An SVD by hand, or diagonalize a matrix. 5 to 6 marks.
4. **The inner product question.** Show a matrix $A$ is symmetric positive definite, write the inner product $x^\top A y$, then use it for a norm, a distance or an angle. 4 to 6 marks.
5. **Gradients.** In June and July 2025 this was a question of its own, a gradient at a point and then the chain rule (5 marks). In December 2025 and January 2026 it was only the gradient, as the first part of the critical point question (2 marks).
6. **Critical points and a Taylor polynomial.** Classify critical points with the Hessian test, and write a Taylor polynomial: about 5 to 7 marks for the two together.

Older papers, from 2020 to January 2025, ask the same topics in a less routine way, often as short proofs, for example that a product of matrices is positive definite.

## Must practise

These topics are asked in 8 or more of the 10 papers. Each comes with one practice question in the style of the papers, with new numbers, and a worked answer that stays closed until you tap it.

### Gradients, partial derivatives and the chain rule

Asked in 10 of 10 papers, usually about 5 marks (between 2 and 9).

The gradient $\nabla f$ of a function of several variables is the vector of its partial derivatives. The usual questions:

- The gradient of a function of two or three variables, and its value at a point.
- $df/dt$ or $\partial f / \partial r$ by the chain rule, when $x$ and $y$ are themselves functions of other variables.
- The Jacobian (the matrix of all partial derivatives) of a map from $\mathbb{R}^3$ to $\mathbb{R}^2$.
- In older papers, the derivative of a matrix expression, such as $a^\top X a$, with respect to the matrix $X$.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

**Practice question (5 marks).**

(a) Let $f(x, y, z) = x^2 y + y z^3$. Find $\nabla f$, and its value at the point $(1, 2, -1)$. [2]

(b) Let $g(x, y) = x y^2$, where $x = e^t$ and $y = t^2 + 1$. Use the chain rule to find $dg/dt$ at $t = 1$. [3]

> **Answers.**
>
> (a) $\nabla f = (2xy,\ x^2 + z^3,\ 3yz^2)$. At $(1, 2, -1)$ this is $(4,\ 1 - 1,\ 6) = (4, 0, 6)$.
>
> (b) The chain rule adds one term for each inner variable:
>
> $$
> \begin{aligned}
> \frac{dg}{dt} &= \frac{\partial g}{\partial x}\frac{dx}{dt} + \frac{\partial g}{\partial y}\frac{dy}{dt} \\
> &= y^2 \cdot e^t + 2xy \cdot 2t
> \end{aligned}
> $$
>
> At $t = 1$: $x = e$ and $y = 2$, so $dg/dt = 4e + 8e = 12e \approx 32.6$.

### Linear independence, span, basis, dimension and null space

Asked in 10 of 10 papers, usually about 5 marks (between 3 and 10).

The null space of a matrix $A$ is the set of all $x$ with $Ax = 0$. The usual questions:

- Decide, by row reduction, whether some given vectors are independent or form a basis.
- Write one vector as a combination of others, or decide whether a vector lies in the span of others.
- Find a basis and the dimension of a null space or a span, and check it with rank-nullity: the rank plus the dimension of the null space equals the number of columns.
- In older papers, rank arguments with no numbers, and the dimension of a space of matrices, such as the symmetric $3 \times 3$ matrices.

Where to learn it: [Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/), [Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) and [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/).

**Practice question (6 marks).**

(a) Do the vectors $u_1 = (1, 0, 2)$, $u_2 = (2, 1, 3)$ and $u_3 = (0, 1, -1)$ form a basis of $\mathbb{R}^3$? If they do not, write $u_3$ as a combination of $u_1$ and $u_2$. [3]

(b) Find a basis and the dimension of the null space of the matrix below, and check your answer with rank-nullity. [3]

$$
A = \begin{bmatrix} 1 & 2 & 0 & -1 \\ 2 & 4 & 1 & 1 \\ 1 & 2 & 1 & 2 \end{bmatrix}
$$

> **Answers.**
>
> (a) No. The matrix with columns $u_1, u_2, u_3$ has determinant $1(-1 - 3) - 2(0 - 2) = 0$, so the vectors are dependent. Solve $a u_1 + b u_2 = u_3$: the second entries give $b = 1$, the first give $a + 2b = 0$, so $a = -2$. The third entries check: $2(-2) + 3(1) = -1$. So $u_3 = -2u_1 + u_2$.
>
> (b) $R_2 - 2R_1$, $R_3 - R_1$, then $R_3 - R_2$:
>
> $$
> \begin{bmatrix} 1 & 2 & 0 & -1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}
> $$
>
> The pivots are in columns 1 and 3, so the rank is 2 and $x_2 = s$, $x_4 = t$ are free. Then $x_3 = -3t$ and $x_1 = -2s + t$, so
>
> $$
> x = s\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} 1 \\ 0 \\ -3 \\ 1 \end{bmatrix}
> $$
>
> These two vectors are a basis, and the dimension is 2. Rank-nullity: $2 + 2 = 4$, the number of columns.

### Symmetric and positive definite matrices

Asked in 9 of 10 papers, usually about 5 marks (between 2 and 8).

A symmetric matrix $A$ is positive definite when $x^\top A x > 0$ for every non-zero vector $x$. The usual questions:

- Prove that a $3 \times 3$ or $4 \times 4$ matrix is symmetric positive definite, either by writing $x^\top A x$ as a sum of squares, or by checking that the leading principal minors are all positive. These are the determinants of the top-left $1 \times 1$, $2 \times 2$, $3 \times 3$ (and so on) corners of the matrix.
- Find the values of a parameter that make a matrix positive definite.
- In older papers, short proofs about products such as $B^\top B$.

Where to learn it: [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/); the sum of squares test is in [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/). The test by leading principal minors is not in the Library yet (later in sessions 1 to 8).

**Practice question (6 marks).**

(a) Show that $S$ below is symmetric positive definite in two ways: by its leading principal minors, and by writing $x^\top S x$ as a sum of squares. [4]

$$
S = \begin{bmatrix} 4 & 2 & 0 \\ 2 & 3 & 1 \\ 0 & 1 & 2 \end{bmatrix}
\qquad
K = \begin{bmatrix} 2 & 1 & 0 \\ 1 & k & 1 \\ 0 & 1 & 2 \end{bmatrix}
$$

(b) For which values of $k$ is $K$ positive definite? [2]

> **Answers.**
>
> (a) $S^\top = S$, so $S$ is symmetric. The leading principal minors are $4$, then $4 \cdot 3 - 2 \cdot 2 = 8$, then $\det S$, which is $4(6 - 1) - 2(4 - 0)$, or $12$. All three are positive. As a sum of squares:
>
> $$
> \begin{aligned}
> x^\top S x &= 4x_1^2 + 3x_2^2 + 2x_3^2 + 4x_1x_2 + 2x_2x_3 \\
> &= (2x_1 + x_2)^2 + 2x_2^2 + 2x_2x_3 + 2x_3^2 \\
> &= (2x_1 + x_2)^2 + 2\left(x_2 + \tfrac{1}{2}x_3\right)^2 + \tfrac{3}{2}x_3^2
> \end{aligned}
> $$
>
> No term is negative, and the sum is 0 only if $x_3 = 0$, then $x_2 = 0$, then $x_1 = 0$. So $x^\top S x > 0$ for every non-zero $x$.
>
> (b) The minors are $2$, then $2k - 1$, then $\det K$, which is $2(2k - 1) - 1(2 - 0)$, or $4k - 4$. All are positive when $k > 1$ (which also gives $2k - 1 > 0$).

### Linear systems: echelon form, rank, solving

Asked in 8 of 10 papers, usually about 5 marks (between 1.5 and 7).

- Reduce a $3 \times 4$ or $4 \times 4$ matrix to echelon form, give the rank, and write the general solution with its free variables.
- Show that a new right-hand side gives no solution.
- Say from the pivots whether $Ax = b$ has no solution, one solution or infinitely many.

Where to learn it: [Echelon form, reduced echelon form, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/), [Rank, and telling how many solutions a system has](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) and [Infinitely many solutions: particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/). Systems with an unknown constant, asked once, are in [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/).

**Practice question (5 marks).** Take the system

$$
\begin{aligned}
x_1 + 2x_2 - x_3 &= 3 \\
2x_1 + 5x_2 + x_3 &= 10 \\
x_1 + 3x_2 + 2x_3 &= 7
\end{aligned}
$$

(a) Reduce the augmented matrix to echelon form, give the rank of the coefficient matrix, and write the general solution. [4]

(b) The right-hand side of the third equation is changed from 7 to 8. Show that the system now has no solution. [1]

> **Answers.**
>
> (a) $R_2 - 2R_1$, $R_3 - R_1$, then $R_3 - R_2$:
>
> $$
> \left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & 4 \\ 0 & 0 & 0 & 0 \end{array}\right]
> $$
>
> Two pivots, so the rank is 2 and $x_3 = t$ is free. Back substitution gives $x_2 = 4 - 3t$ and $x_1 = 3 - 2(4 - 3t) + t$, which is $-5 + 7t$:
>
> $$
> x = \begin{bmatrix} -5 \\ 4 \\ 0 \end{bmatrix} + t\begin{bmatrix} 7 \\ -3 \\ 1 \end{bmatrix}
> $$
>
> (b) The same steps now end with the row $[\,0\ \ 0\ \ 0 \mid 1\,]$, which says $0 = 1$. No solution.

### Inner products

Asked in 8 of 10 papers, usually about 3 marks (between 2 and 5).

An inner product $\langle x, y \rangle$ turns two vectors into a number. It must be symmetric, linear in each vector, and give $\langle x, x \rangle > 0$ for every non-zero $x$. The usual questions:

- Name and prove the properties a matrix $A$ needs for $x^\top A y$ to be an inner product: it must be symmetric and positive definite.
- Write the inner product out in full for a given matrix.
- In older papers, decide whether a given formula on $\mathbb{R}^2$ is an inner product.

Where to learn it: [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/).

**Practice question (4 marks).** On $\mathbb{R}^2$, let $\langle x, y \rangle = x^\top A y$ with

$$
A = \begin{bmatrix} 3 & -2 \\ -2 & 2 \end{bmatrix}
$$

(a) Write $\langle x, y \rangle$ in terms of $x_1, x_2, y_1, y_2$. [1]

(b) Which two properties of $A$ make this an inner product? Prove that $A$ has them. [2]

(c) Is $\langle x, y \rangle = x_1y_1 + 2x_1y_2$ plus $2x_2y_1 + 4x_2y_2$ an inner product on $\mathbb{R}^2$? [1]

> **Answers.**
>
> (a) $\langle x, y \rangle$ is $3x_1y_1 - 2x_1y_2$ plus $-2x_2y_1 + 2x_2y_2$.
>
> (b) Symmetric: $A^\top = A$, so $\langle x, y \rangle = \langle y, x \rangle$. Positive definite: the leading principal minors are $3 > 0$ and $\det A = 6 - 4 = 2 > 0$. As a sum of squares, $x^\top A x$ is $3x_1^2 - 4x_1x_2 + 2x_2^2$, which is $x_1^2 + 2(x_1 - x_2)^2$, and that is 0 only when $x_1 = x_2 = 0$.
>
> (c) No. Its matrix is $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$, with determinant 0. For $x = (2, -1)$, $\langle x, x \rangle = 4 - 4 - 4 + 4 = 0$ although $x \neq 0$.

### Hessian, critical points, maxima and minima

Asked in 8 of 10 papers, usually about 3 marks (between 2 and 5).

A critical point of $f$ is a point where $\nabla f = 0$. The Hessian $H$ is the matrix of second partial derivatives. For a function of two variables, at a critical point:

- $\det H > 0$ and $f_{xx} > 0$: a minimum.
- $\det H > 0$ and $f_{xx} < 0$: a maximum.
- $\det H < 0$: a saddle point (a minimum along one direction and a maximum along another).
- $\det H = 0$: the test cannot decide.

The usual questions: set the gradient to zero, find every critical point and classify each one; say whether the test can decide at a given point; and smaller parts such as writing down the Hessian of a simple function, or the largest and smallest values of $f$ along a line.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

**Practice question (5 marks).** Let $f(x, y) = x^3 - 12x + 2y^3 - 6y$.

(a) Find all the critical points of $f$. [2]

(b) Classify each one as a minimum, a maximum or a saddle point. [2]

(c) For $g(x, y) = x^4 + y^2$, can the Hessian test classify the critical point $(0, 0)$? [1]

> **Answers.**
>
> (a) $f_x = 3x^2 - 12 = 0$ gives $x = \pm 2$, and $f_y = 6y^2 - 6 = 0$ gives $y = \pm 1$. The four critical points are $(2, 1)$, $(2, -1)$, $(-2, 1)$ and $(-2, -1)$.
>
> (b) $H = \begin{bmatrix} 6x & 0 \\ 0 & 12y \end{bmatrix}$, so $\det H = 72xy$ and $f_{xx} = 6x$.
>
> - $(2, 1)$: $\det H = 144 > 0$ and $f_{xx} = 12 > 0$, a minimum, with $f = -20$.
> - $(-2, -1)$: $\det H = 144 > 0$ and $f_{xx} = -12 < 0$, a maximum, with $f = 20$.
> - $(2, -1)$ and $(-2, 1)$: $\det H = -144 < 0$, saddle points.
>
> (c) No. $\nabla g = (4x^3, 2y)$ is zero at the origin, and there $H = \begin{bmatrix} 0 & 0 \\ 0 & 2 \end{bmatrix}$, with $\det H = 0$. (Looking at $g$ itself, $g \ge 0 = g(0, 0)$, so the origin is a minimum, but the test does not show it.)

### Eigenvalues and eigenvectors

Asked in 8 of 10 papers, usually about 5 marks (between 2 and 8). Only 2 of the 4 newest papers ask it as a question of its own, but every SVD question needs the eigenvalues of $A^\top A$, so you use it in nearly every paper.

A number $\lambda$ is an eigenvalue of $A$, with eigenvector $v \neq 0$, when $Av = \lambda v$. The usual questions:

- The eigenvalues and eigenvectors of a $2 \times 2$ or $3 \times 3$ matrix.
- Use that the trace (the sum of the diagonal) is the sum of the eigenvalues, and the determinant is their product.
- Special matrices: $rr^\top$ for a column vector $r$, a rotation, a nilpotent matrix (one with some power equal to zero).
- General facts: a symmetric matrix has real eigenvalues; distinct eigenvalues make a matrix diagonalizable, though not always invertible.

Where to learn it: [Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) and [A 3 by 3 example, and algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/).

**Practice question (6 marks).**

(a) Find the eigenvalues and eigenvectors of $E = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$, and check them with the trace and the determinant. [3]

(b) Two of the three eigenvalues of a $3 \times 3$ matrix $B$ are 1 and 2, and the trace of $B$ is 7. Find the third eigenvalue and $\det B$. Is $B$ invertible? [1]

(c) Let $r = (1, 2, 2)$, as a column. Without the characteristic polynomial $\det(rr^\top - \lambda I)$, find the eigenvalues of the $3 \times 3$ matrix $rr^\top$ and an eigenvector for each. [2]

> **Answers.**
>
> (a) $\det(E - \lambda I)$ is $(4 - \lambda)(3 - \lambda) - 2$, which is $\lambda^2 - 7\lambda + 10$, or $(\lambda - 5)(\lambda - 2)$. For $\lambda = 5$, $E - 5I = \begin{bmatrix} -1 & 1 \\ 2 & -2 \end{bmatrix}$, so $v = (1, 1)$. For $\lambda = 2$, $E - 2I = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix}$, so $v = (1, -2)$. Check: $5 + 2 = 7$ is the trace, and $5 \cdot 2 = 10 = 12 - 2$ is the determinant.
>
> (b) The third eigenvalue is $7 - 1 - 2 = 4$, and $\det B = 1 \cdot 2 \cdot 4 = 8$. $B$ is invertible, because 0 is not an eigenvalue.
>
> (c) $(rr^\top)r = r(r^\top r) = 9r$, so 9 is an eigenvalue with eigenvector $r$. For any $x$ orthogonal to $r$, $(rr^\top)x = r(r^\top x) = 0$, so 0 is an eigenvalue twice, with eigenvectors such as $(2, -1, 0)$ and $(2, 0, -1)$. Check: the trace is $1 + 4 + 4 = 9 = 9 + 0 + 0$.

## Likely

These topics are asked in 5 to 7 of the 10 papers.

### SVD and low-rank approximation

Asked in 7 of 10 papers, usually about 4 marks (between 3 and 6).

The singular value decomposition (SVD) writes any matrix as $A = U \Sigma V^\top$, where $U$ and $V$ are orthogonal (their columns are unit vectors at right angles to each other) and $\Sigma$ holds the singular values $\sigma_1 \ge \sigma_2 \ge \dots$ on its diagonal. The singular values are the square roots of the eigenvalues of $A^\top A$. The usual questions:

- The full SVD of a $2 \times 2$ or $3 \times 2$ matrix by hand: the eigenvalues of $A^\top A$, then $V$, $\Sigma$ and $U$, with $u_i = Av_i / \sigma_i$.
- Only $\Sigma$ and $V$.
- The best rank-1 approximation, $\sigma_1 u_1 v_1^\top$: the matrix of rank 1 closest to $A$.
- In older papers, the SVD of $PA$ when $P$ is orthogonal, or the singular values of $rr^\top$.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

**Practice question (6 marks).** Let

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}
$$

(a) Find an SVD $A = U \Sigma V^\top$. [5]

(b) Find the best rank-1 approximation of $A$. [1]

> **Answers.**
>
> (a) $A^\top A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, with trace 4 and determinant 3, so its eigenvalues are 3 and 1, and $\sigma_1 = \sqrt{3}$, $\sigma_2 = 1$. Unit eigenvectors: $v_1 = \tfrac{1}{\sqrt{2}}(1, 1)$ and $v_2 = \tfrac{1}{\sqrt{2}}(1, -1)$. Then $u_1 = Av_1/\sigma_1 = \tfrac{1}{\sqrt{6}}(2, 1, 1)$ and $u_2 = Av_2/\sigma_2 = \tfrac{1}{\sqrt{2}}(0, -1, 1)$. $U$ is $3 \times 3$, so it needs a third unit vector orthogonal to both: $u_3 = \tfrac{1}{\sqrt{3}}(1, -1, -1)$.
>
> $$
> U = \begin{bmatrix} \frac{2}{\sqrt{6}} & 0 & \frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{6}} & -\frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{3}} \end{bmatrix}
> $$
>
> $$
> \Sigma = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}
> \quad
> V = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
> $$
>
> (b) $u_1 v_1^\top$ carries the factor $\tfrac{1}{\sqrt{6}} \cdot \tfrac{1}{\sqrt{2}} = \tfrac{1}{\sqrt{12}}$, and $\sigma_1 = \sqrt{3}$, so the factor in front is $\sqrt{3}/\sqrt{12} = \tfrac{1}{2}$:
>
> $$
> \sigma_1 u_1 v_1^\top = \frac{1}{2}\begin{bmatrix} 2 & 2 \\ 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{bmatrix}
> $$

### Taylor polynomials and linear approximation

Asked in 7 of 10 papers, usually about 4 marks (between 1 and 5).

The Taylor polynomial of degree $n$ of $f$ about $a$ is the polynomial that has the same value and the same first $n$ derivatives as $f$ at $a$:

$$
T_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n
$$

For a function of two variables, the degree 2 polynomial about $x_0$ is $f(x_0) + \nabla f \cdot (x - x_0)$ plus the term $\tfrac{1}{2}(x - x_0)^\top H (x - x_0)$, with $H$ the Hessian at $x_0$. The usual questions:

- The degree 2 or 3 polynomial of a function of one variable about a point, often a composite function such as an exponential of a sine.
- A function of two variables held on a line, such as $g(x) = f(x, 1)$, expanded as a function of $x$.
- The linear approximation of a function of several variables, or its degree 2 polynomial.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

**Practice question (5 marks).**

(a) Find the Taylor polynomial of degree 3 of $f(x) = e^x \cos x$ about $x = 0$. [3]

(b) Find the Taylor polynomial of degree 2 of $h(x, y) = x e^y$ about $(1, 0)$. Use its linear part to estimate $h(1.1, 0.1)$. [2]

> **Answers.**
>
> (a) $f(0) = 1$. $f' = e^x(\cos x - \sin x)$, so $f'(0) = 1$. $f'' = -2e^x \sin x$, so $f''(0) = 0$. $f''' = -2e^x(\sin x + \cos x)$, so $f'''(0) = -2$. Then $T_3(x) = 1 + x + 0 - \tfrac{2}{6}x^3$, which is $1 + x - \tfrac{1}{3}x^3$.
>
> (b) At $(1, 0)$: $h = 1$, $h_x = e^y = 1$, $h_y = xe^y = 1$, $h_{xx} = 0$, $h_{xy} = e^y = 1$, $h_{yy} = xe^y = 1$.
>
> $$
> \begin{aligned}
> T_2 &= h + h_x(x - 1) + h_y\, y \\
> &\quad + \tfrac{1}{2}h_{xx}(x - 1)^2 + h_{xy}(x - 1)y \\
> &\quad + \tfrac{1}{2}h_{yy}\, y^2 \\
> &= 1 + (x - 1) + y + (x - 1)y + \tfrac{1}{2}y^2
> \end{aligned}
> $$
>
> The linear part gives $h(1.1, 0.1) \approx 1 + 0.1 + 0.1$, which is $1.2$. The true value is $1.1\,e^{0.1} \approx 1.216$.

### Norm, distance, angle and orthogonality under an inner product

Asked in 6 of 10 papers, usually about 2 marks (between 2 and 5). It is always the second half of the inner product question.

With an inner product $\langle x, y \rangle = x^\top A y$, the norm is $\|x\| = \sqrt{\langle x, x \rangle}$, the distance between $u$ and $v$ is $\|u - v\|$, and the angle $\theta$ between them has $\cos\theta = \langle u, v \rangle / (\|u\|\,\|v\|)$. Two vectors are orthogonal when $\langle u, v \rangle = 0$. The usual questions ask for one or two of these four.

Where to learn it: [The Cauchy-Schwarz inequality, distance and metrics](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/) and [Angles between vectors, and orthogonality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/).

**Practice question (4 marks).** Use $\langle x, y \rangle = x^\top A y$ on $\mathbb{R}^2$, where $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ (you may take as given that this is an inner product). Let $u = (1, 1)$, $v = (2, -1)$ and $w = (0, 1)$.

(a) Find $\|u\|$ and $\|v\|$. [1]

(b) Find the distance between $u$ and $v$. [1]

(c) Find the angle between $u$ and $v$. [1]

(d) Show that $v$ and $w$ are orthogonal under this inner product, although their dot product is not zero. [1]

> **Answers.**
>
> (a) $u^\top A = (3, 3)$, so $\langle u, u \rangle = 3 + 3 = 6$ and $\|u\| = \sqrt{6}$. $v^\top A = (3, 0)$, so $\langle v, v \rangle = 6$ and $\|v\| = \sqrt{6}$.
>
> (b) $u - v = (-1, 2)$, and $(-1, 2)A = (0, 3)$, so $\langle u - v, u - v \rangle = 0 + 6 = 6$. The distance is $\sqrt{6}$.
>
> (c) $\langle u, v \rangle = (3, 3) \cdot (2, -1) = 3$, so $\cos\theta = 3/(\sqrt{6}\sqrt{6}) = \tfrac{1}{2}$ and $\theta = 60$ degrees ($\pi/3$).
>
> (d) $\langle v, w \rangle = (3, 0) \cdot (0, 1) = 0$, so they are orthogonal. Their dot product is $2 \cdot 0 + (-1) \cdot 1 = -1$.

### Determinants

Asked in 5 of 10 papers, usually about 2 marks (between 1 and 7.5).

- Read the determinant of a $4 \times 4$ matrix off its echelon form: the product of the pivots, with the sign changed once for each row swap.
- Find the values of a parameter that make a determinant zero.
- Get a determinant as the product of the eigenvalues, or from $\det(AB) = \det(A)\det(B)$.

Where to learn it: [The determinant: minors, cofactors and expansion](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) and [What row operations do to a determinant, and full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/).

**Practice question (4 marks).**

(a) Reduce $B$ below to echelon form, and use it to find $\det B$. [2]

$$
B = \begin{bmatrix} 0 & 2 & 1 & 3 \\ 1 & 1 & 0 & 2 \\ 2 & 2 & 3 & 1 \\ 0 & 4 & 2 & 5 \end{bmatrix}
\qquad
C = \begin{bmatrix} 1 & k & 0 \\ k & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}
$$

(b) For which values of $k$ is $\det C = 0$? [1]

(c) $P$ and $Q$ are $3 \times 3$ matrices with $\det P = 3$ and $\det Q = -2$. Find $\det(2PQ^{-1})$. [1]

> **Answers.**
>
> (a) Swap $R_1$ and $R_2$ (one swap), then $R_3 - 2R_1$ and $R_4 - 2R_2$:
>
> $$
> \begin{bmatrix} 1 & 1 & 0 & 2 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & 3 & -3 \\ 0 & 0 & 0 & -1 \end{bmatrix}
> $$
>
> The product of the pivots is $1 \cdot 2 \cdot 3 \cdot (-1) = -6$. One swap changes the sign, so $\det B = 6$.
>
> (b) Expanding along the third row, $\det C = 2(1 - k^2)$, which is 0 when $k = 1$ or $k = -1$.
>
> (c) $\det(2PQ^{-1})$ is $2^3 \cdot \det P / \det Q$, which is $8 \cdot 3 / (-2)$, or $-12$. The factor is $2^3$ because each of the three rows is multiplied by 2.

### Vector spaces and subspaces

Asked in 5 of 10 papers, usually about 3 marks (between 2 and 5).

A subspace is a subset of a vector space that contains the zero vector and is closed under addition and scalar multiplication: adding two of its vectors, or multiplying one by a number, gives a vector still in the subset. The usual questions:

- Show that a null space or a span is a subspace.
- Decide which subsets of $\mathbb{R}^3$, or which sets of polynomials or matrices, are subspaces.
- Give a one-dimensional subspace inside a given subspace.
- Nearly always followed by "find a basis and the dimension".

Where to learn it: [Vector spaces: the eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) and [Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/).

**Practice question (4 marks).**

(a) Which of these are subspaces of $\mathbb{R}^3$? Give a reason for each. [2]

- $W_1$: all $(x, y, z)$ with $x - 2y + z = 0$
- $W_2 = \{(x, y, z) : x + y = 1\}$
- $W_3 = \{(x, y, z) : xy = 0\}$

(b) For each one that is a subspace, find a basis and the dimension, and give a one-dimensional subspace inside it. [2]

> **Answers.**
>
> (a) $W_1$ is a subspace: it is the null space of the $1 \times 3$ matrix $[\,1\ \ {-2}\ \ 1\,]$, and a null space is always a subspace. $W_2$ is not: it does not contain the zero vector, since $0 + 0 \neq 1$. $W_3$ is not: $(1, 0, 0)$ and $(0, 1, 0)$ are in it, but their sum $(1, 1, 0)$ has $xy = 1$.
>
> (b) Only $W_1$. Write $x = 2y - z$ with $y$ and $z$ free: $(x, y, z)$ is $y(2, 1, 0) + z(-1, 0, 1)$. A basis is $\{(2, 1, 0), (-1, 0, 1)\}$, and the dimension is 2. One one-dimensional subspace inside it is the line $\operatorname{span}\{(2, 1, 0)\}$.

### Diagonalization, matrix powers and multiplicities

Asked in 5 of 10 papers, usually about 5 marks (between 2 and 10).

To diagonalize $A$ is to find an invertible $P$ and a diagonal $D$ with $A = PDP^{-1}$, or $AP = PD$. The columns of $P$ are eigenvectors and $D$ holds the eigenvalues. This works only when $A$ has as many independent eigenvectors as columns. The algebraic multiplicity of an eigenvalue is the number of times it is a root of the characteristic polynomial; the geometric multiplicity is the dimension of its eigenspace. The usual questions:

- Find $P$ and $D$.
- Decide whether a matrix is diagonalizable by comparing the two multiplicities of each eigenvalue.
- Say why $A^\top A$ is always diagonalizable (it is symmetric).
- Compute a high power, using $A^n = PD^nP^{-1}$ or the characteristic equation.

Where to learn it: multiplicities are in [A 3 by 3 example, and algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/), and the symmetric case $A = Q \Lambda Q^\top$ in [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/). Diagonalizing a general matrix and matrix powers are not in the Library yet (later in sessions 1 to 8).

**Practice question (5 marks).**

(a) Diagonalize $A = \begin{bmatrix} 5 & -2 \\ 1 & 2 \end{bmatrix}$: find $P$ and $D$. [3]

(b) Use your answer to find $A^3$. [1]

(c) Is $C = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ diagonalizable? [1]

> **Answers.**
>
> (a) $\det(A - \lambda I)$ is $\lambda^2 - 7\lambda + 12$, which is $(\lambda - 3)(\lambda - 4)$. For $\lambda = 3$, $A - 3I = \begin{bmatrix} 2 & -2 \\ 1 & -1 \end{bmatrix}$, so $v = (1, 1)$. For $\lambda = 4$, $A - 4I = \begin{bmatrix} 1 & -2 \\ 1 & -2 \end{bmatrix}$, so $v = (2, 1)$.
>
> $$
> P = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}
> \qquad
> D = \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}
> $$
>
> (b) $\det P = -1$, so $P^{-1} = \begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix}$. Multiplying the columns of $P$ by 27 and 64 gives $PD^3 = \begin{bmatrix} 27 & 128 \\ 27 & 64 \end{bmatrix}$. Then
>
> $$
> \begin{aligned}
> A^3 = PD^3P^{-1} &= \begin{bmatrix} 27 & 128 \\ 27 & 64 \end{bmatrix}\begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix} \\
> &= \begin{bmatrix} 101 & -74 \\ 37 & -10 \end{bmatrix}
> \end{aligned}
> $$
>
> (c) No. Its only eigenvalue is 2, with algebraic multiplicity 2. $C - 2I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ has a null space spanned by $(1, 0)$ alone, so the geometric multiplicity is 1. There are not two independent eigenvectors.

## Occasional

These topics are asked in 1 to 3 of the 10 papers, and none of them in more than one of the four newest. One look at the Library post for each is enough.

| Topic | Papers | The usual question |
| --- | --- | --- |
| Orthonormal sets, orthogonal matrices, projections | 3 of 10 | Show a matrix is orthogonal or symmetric; project onto an orthonormal set |
| Rotation and shear matrices, and other one-off questions | 3 of 10 | Build a matrix that rotates or shears given points |
| Inverse by Gauss-Jordan | 2 of 10 | Invert a matrix, then use it to solve $Ax = b$ |
| Norm and metric axioms | 2 of 10 | Check whether a given formula is a norm or a distance |
| Cholesky decomposition | 1 of 10 | Write a positive definite matrix as $LL^\top$, with $L$ lower triangular |
| LU decomposition | 1 of 10 | Elementary matrices and $A = LU$ for a $2 \times 2$ |

No mid-sem paper has asked about backpropagation, the Gram-Schmidt process or fields (the number systems a vector space is built over), but end-sem papers have, and all three are in sessions 1 to 8. One practice run at each is worth the time if the rest is done.

## A practice order for the week

1. Linear systems, with the determinant read off the echelon form.
2. Independence, subspaces, basis, dimension and null space.
3. The inner product question in full: prove positive definite, write $x^\top A y$, then a norm, distance or angle.
4. Eigenvalues, eigenvectors and diagonalization. The SVD is built on them, so do these before it.
5. The SVD by hand, including a $3 \times 2$ matrix that needs a third column in $U$.
6. Gradients and the chain rule.
7. Critical points and the Hessian test, with four critical points to classify.
8. Taylor polynomials, in one variable and in two.
9. If time is left, the proof-style questions in the older papers, and the occasional topics above.

For each step, do the practice question above first without looking at the answer, then two or three past-paper questions of the same kind, starting with the newest papers.
