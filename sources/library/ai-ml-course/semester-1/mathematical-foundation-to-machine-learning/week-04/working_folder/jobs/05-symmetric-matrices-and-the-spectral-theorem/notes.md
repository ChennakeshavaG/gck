# Facts for "Symmetric matrices and the spectral theorem"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- PCA, principal component analysis: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- eigenvalue, eigenvector, characteristic equation, eigenspace, the all-ones 2 by 2 matrix, the rotation with no real eigenvalue: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- $\det M = \det M^\top$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- the 3 by 3 matrix worked in full, algebraic and geometric multiplicity: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/
- null space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- linear independence, pivot columns: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- transpose, symmetric, positive definite: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- orthonormal, orthogonal matrix, $Q^\top Q = I$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/
- Gram-Schmidt: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- eigendecomposition in full: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/

## What problem this solves
- **symmetric** matrix: square matrix equal to its own transpose, $A^\top = A$. each entry equals its mirror image across the main diagonal (link: symmetric)
- machine learning: covariance matrix of a data set, a table of how each pair of columns varies together. always symmetric
- principal component analysis, PCA: many columns into a few. uses the eigenvectors of that matrix (link: PCA)
- a general real matrix: eigenvalues may be complex, eigenvectors may meet at any angle, there may be too few of them
- a real symmetric matrix: none of these troubles. eigenvalues all real, eigenvectors can be chosen perpendicular, each of length 1, and enough for a basis
- name of this result: **spectral theorem**
- matrices here: square, real entries, until complex entries are announced. $(1, 0)$ in a line of text: the column vector with those entries

## A matrix and its transpose have the same eigenvalues. Figure `tproof`
- $A$: any square matrix, symmetric or not. square needed: only a square matrix has a determinant
- eigenvalues of $A$: roots of $|A - \lambda I| = 0$ (link: characteristic equation). of $A^\top$: roots of $|A^\top - \lambda I| = 0$
- the two left sides: the same polynomial, so the same roots, with the same repeats

$$
\begin{aligned}
&\det(A - \lambda I) \\
&= \det\big((A - \lambda I)^\top\big) \\
&= \det(A^\top - \lambda I^\top) \\
&= \det(A^\top - \lambda I)
\end{aligned}
$$

- reasons: 1. $\det M = \det M^\top$ for every square $M$, with $M = A - \lambda I$ (link). 2. transpose each term. 3. $I^\top = I$
- `tproof`: these three steps, each with its rule. shows the working, so the formula need not be repeated in the text
- eigenvalues shared. eigenvectors in general not shared. example:

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix},
\quad
A^\top = \begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}
$$

- eigenvalues of both: 1 and 2
- question for the reader, before the figure: $(1, 0)$ is an eigenvector of $A$ for 1. also of $A^\top$? -> no. $A^\top(1, 0) = (1, 1)$, not a multiple of $(1, 0)$
- eigenvectors of $A$: $(1, 0)$ for 1, $(1, 1)$ for 2. of $A^\top$: $(1, -1)$ for 1, $(0, 1)$ for 2
- `same`: the eigen directions of $A$ on the left, of $A^\top$ on the right. same eigenvalues, every direction moved

## The eigenspace is a null space
- eigenvectors for $\lambda$: the non-zero solutions of $(A - \lambda I)x = 0$
- all solutions of a homogeneous system: the null space of its matrix (link: null space). so:

$$
\begin{aligned}
E_\lambda &= N(A - \lambda I) \\
&= \{\, x : (A - \lambda I)x = 0 \,\}
\end{aligned}
$$

- $E_\lambda$, said "E lambda": eigenspace of $\lambda$. $N(\cdot)$: null space of the matrix in the brackets
- zero vector: in every null space, never an eigenvector. $E_\lambda$ = every eigenvector for $\lambda$, and 0. with 0 in it, a subspace
- example: all-ones matrix, rows $(1, 1)$, $(1, 1)$ (link: the post on eigenvalues). $\lambda = 0$: $A - 0I = A$. null space: every multiple of $(1, -1)$. the line $E_0$

## Positive definite, a reminder. Figure `pd`
- a symmetric matrix $A$ is **positive definite** when (link: positive definite)

$$
x^\top A x > 0 \quad \text{for every } x \neq 0
$$

- $x$: column vector. $x^\top A x$: one number
- $x = 0$ left out: it always gives 0
- weaker: $x^\top A x \geq 0$ for every $x$, positive semidefinite
- two symmetric matrices:

| matrix | symmetric | $x^\top A x$ | eigenvalues, rounded |
| --- | --- | --- | --- |
| $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ | yes | $> 0$ for every $x \neq 0$ | 3.62, 1.38 |
| $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ | yes | $-1$ at $(0, 1)$ | 1.41, $-1.41$ |

- exact eigenvalues: $\tfrac{5 \pm \sqrt5}{2}$, and $\pm\sqrt2$
- first matrix positive definite. a sum of squares, zero only when $x_1 = 0$ and $x_2 = 0$:

$$
\begin{aligned}
x^\top A x &= 2x_1^2 + 2x_1x_2 + 3x_2^2 \\
&= (x_1 + x_2)^2 + x_1^2 + 2x_2^2
\end{aligned}
$$

- second not positive definite: one $x$ with a negative value is enough
- `pd`: $x^\top A x$ for unit vectors $x$ at angles 0 to 180 degrees. half the circle enough, since $x$ and $-x$ give the same value. first curve between 1.38 and 3.62, its eigenvalues, never at 0. second between 1.41 and $-1.41$, below 0 for part of the way
- both have real eigenvalues. reason: both symmetric. not positive definiteness, the second matrix shows it
- what positive definite adds: the eigenvalues are positive. reason, for $Ax = \lambda x$, $x \neq 0$, multiply on the left by $x^\top$:

$$
x^\top A x = \lambda \, x^\top x
$$

  - $x^\top x$: squared length of $x$, positive. left side positive, so $\lambda$ positive
- the other way too, for a symmetric matrix: all eigenvalues positive, then positive definite. reason comes with the spectral theorem: lowest value of $x^\top A x$ over unit vectors = smallest eigenvalue, as the figure suggests
- deeper, only after the theorem is stated: $x = c_1 q_1 + \dots + c_n q_n$ in the orthonormal eigenvectors gives $x^\top A x = \lambda_1 c_1^2 + \dots + \lambda_n c_n^2$. positive for $x \neq 0$ when every $\lambda_i$ is positive

## Different eigenvalues: independent eigenvectors
- $x_1, \dots, x_n$: eigenvectors of an $n \times n$ matrix $A$ for $n$ distinct eigenvalues $\lambda_1, \dots, \lambda_n$. distinct: no two equal. then $x_1, \dots, x_n$ are linearly independent. any square matrix, symmetric or not
- as the columns of a matrix, row reduced: every column a pivot column (link: independence)
- condition not met by the 3 by 3 matrix of the post before (link: 3 by 3), eigenvalues 10, 1, 1: 1 is repeated. the statement says nothing there. that matrix has three independent eigenvectors all the same, for another reason: it is symmetric
- proof for two eigenvectors. suppose $c_1 x_1 + c_2 x_2 = 0$. to show: $c_1 = 0$ and $c_2 = 0$
  - multiply the equation by $A$ on the left: first line. by the number $\lambda_2$: second line. subtract: third

$$
\begin{aligned}
c_1 \lambda_1 x_1 + c_2 \lambda_2 x_2 &= 0 \\
c_1 \lambda_2 x_1 + c_2 \lambda_2 x_2 &= 0 \\
c_1 (\lambda_1 - \lambda_2) x_1 &= 0
\end{aligned}
$$

  - $\lambda_1 - \lambda_2 \neq 0$, $x_1 \neq 0$, so $c_1 = 0$. left: $c_2 x_2 = 0$, $x_2 \neq 0$, so $c_2 = 0$
  - more eigenvectors: the same argument, repeated
- independent is weaker than perpendicular: $(1, 0)$ and $(1, 1)$ of figure `same`, eigenvalues 1 and 2, independent, 45 degrees apart

## The spectral theorem
- statement, worth an aside with the label "The spectral theorem.": $A \in \mathbb{R}^{n \times n}$ symmetric. then every eigenvalue of $A$ is real, and there is an orthonormal basis of $\mathbb{R}^n$ made of eigenvectors of $A$
- $\mathbb{R}^{n \times n}$, said "R n by n": matrices with $n$ rows, $n$ columns, real entries
- **orthonormal** vectors $q_1, \dots, q_n$: every pair perpendicular, every vector of length 1 (link: orthonormal)

$$
\begin{aligned}
q_i^\top q_j &= 0 \quad (i \neq j) \\
q_i^\top q_i &= 1
\end{aligned}
$$

- "there is a basis" and not "every choice of eigenvectors": two eigenvectors for the same eigenvalue need not be perpendicular
- two parts of orthonormal, two sources:
  - length 1: divide each vector by its length. possible for any non-zero vector
  - perpendicular: dividing cannot give it, the angle stays the same. comes from the symmetry
- proof of perpendicular for two different eigenvalues of a real symmetric $A$. $Ax_1 = \lambda_1 x_1$, $Ax_2 = \lambda_2 x_2$, $\lambda_1 \neq \lambda_2$:

$$
\begin{aligned}
\lambda_1 \, x_1^\top x_2 &= (A x_1)^\top x_2 \\
&= x_1^\top A^\top x_2 \\
&= x_1^\top A x_2 \\
&= \lambda_2 \, x_1^\top x_2
\end{aligned}
$$

  - reasons, line by line: $\lambda_1 x_1 = Ax_1$. transpose of a product, order reversed. $A^\top = A$. $Ax_2 = \lambda_2 x_2$
  - so $(\lambda_1 - \lambda_2)\, x_1^\top x_2 = 0$, first factor not 0, so $x_1^\top x_2 = 0$: perpendicular
- question for the reader: the matrix with rows $(1, 1)$, $(0, 2)$ has eigenvectors that are not perpendicular. which line of the working fails for it? -> answer, closed aside labelled Answers.: the third, $A^\top$ replaced by $A$. needs $A^\top = A$, this matrix is not symmetric
- repeated eigenvalue of a symmetric matrix:
  - eigenspace is a plane or larger. two eigenvectors picked inside it need not be perpendicular
  - from the theorem: eigenvalue repeated $k$ times has an eigenspace of dimension exactly $k$. algebraic and geometric multiplicity always equal for a real symmetric matrix (link: multiplicity). for a general square matrix only geometric $\leq$ algebraic
  - Gram-Schmidt inside the eigenspace gives an orthonormal basis of it (link: Gram-Schmidt). every combination of eigenvectors for the same $\lambda$, not 0, is again an eigenvector for $\lambda$, so nothing is lost
- $n$ distinct eigenvalues of an $n \times n$ real symmetric matrix, the easy case: $n$ non-zero eigenvectors, perpendicular in pairs, so independent, so a basis of $\mathbb{R}^n$ (link: basis). each divided by its length: orthonormal basis

## Checked on the 3 by 3 matrix. Figures `gs`, `axes`

$$
A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}
$$

- symmetric. found in the post before (link: 3 by 3): $(2, 2, 1)$ for $\lambda = 10$. $(1, -1, 0)$ and $(1, 0, -2)$ for $\lambda = 1$
- eigenvalues 10, 1, 1: real, as the theorem says
- question for the reader: dot product of each pair, before the table

| pair | dot product |
| --- | --- |
| $(2, 2, 1)$, $(1, -1, 0)$ | $2 - 2 + 0 = 0$ |
| $(2, 2, 1)$, $(1, 0, -2)$ | $2 + 0 - 2 = 0$ |
| $(1, -1, 0)$, $(1, 0, -2)$ | $1 + 0 + 0 = 1$ |

- eigenvector for 10 perpendicular to both for 1: different eigenvalues
- the two for 1 not perpendicular to each other: same eigenvalue, picked from the plane $E_1$ by setting free variables. nothing in that choice makes a right angle
- Gram-Schmidt inside $E_1$, `gs`, three panels, the plane seen face on. $v_1 = (1, -1, 0)$, $v_2 = (1, 0, -2)$:
  1. $v_1 \cdot v_2 = 1$, angle about 72 degrees: lengths $\sqrt2$, $\sqrt5$, cosine $1/\sqrt{10}$
  2. shadow (projection) of $v_2$ on $v_1$: $\frac{v_1 \cdot v_2}{v_1 \cdot v_1} v_1 = \tfrac12 v_1$
  3. subtract: $w = v_2 - \tfrac12 v_1 = (\tfrac12, \tfrac12, -2) = \tfrac12(1, 1, -4)$. $v_1 \cdot w = 0$
- length does not matter yet: use $(1, 1, -4)$. still in $E_1$, still an eigenvector for 1:

$$
\begin{aligned}
A \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
&= \begin{bmatrix} 5 + 4 - 8 \\ 4 + 5 - 8 \\ 2 + 2 - 8 \end{bmatrix} \\
&= \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
\end{aligned}
$$

- lengths: $(2, 2, 1)$: 3. $(1, -1, 0)$: $\sqrt2$. $(1, 1, -4)$: $\sqrt{18} = 3\sqrt2$. divide each:

$$
\begin{aligned}
q_1 &= \tfrac13 (2, 2, 1) \\
q_2 &= \tfrac{1}{\sqrt2} (1, -1, 0) \\
q_3 &= \tfrac{1}{3\sqrt2} (1, 1, -4)
\end{aligned}
$$

- $q_1, q_2, q_3$: orthonormal basis of $\mathbb{R}^3$, all eigenvectors of $A$
- `axes`: the three from two fixed views. left, looking straight along $q_1$: $q_2$, $q_3$ at a right angle, in the plane $E_1$. right, looking along $q_2$: $q_1$, $q_3$ at a right angle

## Rebuilding the matrix from its eigenvectors. Figure `qlq`
- $Q$: the $q$'s as columns, in the order of the eigenvalues. $Q^\top Q = I$: an orthogonal matrix (link: orthogonal matrix)
- $\Lambda$, said "capital lambda": diagonal matrix of the eigenvalues, same order

$$
\begin{aligned}
A &= Q \Lambda Q^\top \\
\Lambda &= \begin{bmatrix} 10 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\end{aligned}
$$

- true for every real symmetric matrix, with an orthonormal set of $n$ eigenvectors
- why: the columns of $AQ$ are $Aq_i = \lambda_i q_i$, so $AQ = Q\Lambda$. times $Q^\top$ on the right, with $QQ^\top = I$ for a square $Q$: $A = Q\Lambda Q^\top$
- name: **eigendecomposition** of $A$. a preview here, full treatment later (link: eigendecomposition)
- $Q\Lambda Q^\top x$ read from the right: $Q^\top$ turns $x$ so that the eigenvectors lie on the axes. $\Lambda$ stretches along each axis by its eigenvalue. $Q$ turns back
  - "turn" holds when $\det Q = 1$. when $\det Q = -1$ there is a mirror flip as well. changing the sign of one column of $Q$ makes it $1$
- `qlq`: these steps on the unit circle, four panels, for a smaller symmetric matrix:

$$
\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
$$

  - eigenvalues 3 and 1, unit eigenvectors along $(1, 1)$ and $(-1, 1)$
  - turn by $-45$ degrees, stretch the first axis by 3 and the second by 1, turn back. result: an ellipse, long half 3 along $(1, 1)$, short half 1 along $(-1, 1)$

## Complex vectors and their length. Figure `complex`
- why needed: a real matrix can have complex eigenvalues. the 90 degree rotation has $i$ and $-i$ (link: rotation). a proof that eigenvalues are real cannot begin by assuming it. so $\lambda$, and the entries of $x$, must be allowed to be complex
- reminder: $i$: the number with $i^2 = -1$. complex number: $a + ib$, $a$ and $b$ real
- **complex conjugate**: sign of the imaginary part flipped. $\overline{a + ib} = a - ib$. bar over a number, said "z bar" for $\bar z$
- number times its conjugate: real, never negative

$$
\begin{aligned}
(a - ib)(a + ib) &= a^2 - i^2 b^2 \\
&= a^2 + b^2
\end{aligned}
$$

- a number is real exactly when it equals its own conjugate: $b = -b$ only for $b = 0$
- real vector: $\|x\|^2 = x^\top x$. $x = (1, 2)$: $\|x\| = \sqrt{1^2 + 2^2} = \sqrt5$
- question for the reader, before the figure: same rule on $x = (1 + i,\ 2 - i)$. what comes out?
- `complex`: the vector measured two ways, side by side
  - plain transpose: $(1 + i)^2 + (2 - i)^2 = 2i + (3 - 4i) = 3 - 2i$. not real, so not a squared length
  - conjugate first: $(1 - i)(1 + i) + (2 + i)(2 - i) = 2 + 5 = 7$. real
- **conjugate transpose** of $x$: conjugate every entry, turn the column into a row. $x^H = \bar{x}^\top$, said "x Hermitian"

$$
\begin{aligned}
x^H x &= |x_1|^2 + \dots + |x_n|^2 \\
\|x\| &= \sqrt{x^H x}
\end{aligned}
$$

- $|x_k|^2 = a_k^2 + b_k^2$ for the entry $x_k = a_k + ib_k$
- every term real, not negative. so $x^H x$ real, and greater than 0 for every $x \neq 0$
- vector above: $\|x\| = \sqrt7$
- real vector: conjugate changes nothing, $x^H = x^\top$. same length as before
- perpendicular for complex vectors: $x^H y = 0$. for real vectors: $x^\top y = 0$

## Hermitian matrices. Figure `herm`
- conjugate transpose of a matrix: $A^H = \bar{A}^\top$. conjugate every entry, rows into columns. either order
- **Hermitian** matrix: square, complex entries allowed, equal to its own conjugate transpose

$$
A^H = A
$$

- example, `herm`, three panels:

$$
A = \begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix}
$$

  - conjugate: rows $(1, 3 + i)$, $(3 - i, 4)$. signs before $i$ flipped
  - transpose: rows $(1, 3 - i)$, $(3 + i, 4)$. corners swapped back. $A$ again, Hermitian
- diagonal of a Hermitian matrix always real: transpose leaves diagonal entries in place, so each equals its own conjugate. here 1 and 4
- real matrix: conjugate does nothing. Hermitian = symmetric. every real symmetric matrix is Hermitian
- complex and symmetric is not enough to be Hermitian: $[\,1 + i\,]$ below
- 1 by 1:
  - $[\,1 + i\,]^H = [\,1 - i\,]$, different: not Hermitian
  - $[\,2\,]^H = [\,2\,]$: Hermitian
  - a 1 by 1 Hermitian matrix always holds a real number. used in the proof
- two rules, used in the proofs:
  - product, order reversed, as for the transpose: $(BCD)^H = D^H C^H B^H$
  - twice gives the start: $(x^H)^H = x$

## Why the eigenvalues are real. Figure `proof`
- $A$ Hermitian, $A^H = A$. covers every real symmetric matrix
- $\lambda$: any eigenvalue, real or complex. $x \neq 0$ its eigenvector, entries maybe complex
- `proof`: seven panels
  1. $Ax = \lambda x$, $x \neq 0$, $\lambda$ may be complex
  2. multiply on the left by $x^H$: $x^H A x = \lambda\, x^H x$
  3. sizes $(1 \times n)(n \times n)(n \times 1)$: $x^H A x$ is 1 by 1, one number
  4. $(x^H A x)^H = x^H A^H x = x^H A x$. order reversed, $(x^H)^H = x$, then $A^H = A$
  5. so $x^H A x$ is a 1 by 1 Hermitian matrix: a real number
  6. $x^H x$ is a sum of $|x_k|^2$, $x \neq 0$: real, greater than 0
  7. divide:

$$
\lambda = \frac{x^H A x}{x^H x}
$$

  - real over positive real: $\lambda$ real
- positive definiteness not used. symmetric (or Hermitian) is enough
- why $x^H$ and not $x^\top$: with $x^\top$ two steps fail, 5 and 6
  - every 1 by 1 matrix equals its own transpose, $[\,1 + i\,]$ too. says nothing about being real
  - $x^\top x$ of a complex vector need not be real: $3 - 2i$ above. it can even be 0 for $x \neq 0$
- for a real symmetric $A$: $\lambda$ real, so $A - \lambda I$ is a real matrix, so real eigenvectors can be found by row reduction. this is why the basis can be in $\mathbb{R}^n$

## Perpendicular eigenvectors, proved with the same tool
- same result as in the spectral theorem section, now for every Hermitian $A$, complex vectors allowed. real symmetric included
- the new thing: uses that the eigenvalues are real, just proved
- $Ax = \lambda x$, $Ay = \mu y$, $x, y \neq 0$, $\lambda \neq \mu$. $\mu$, said "mu": the second eigenvalue
- steps, a numbered list:
  1. first equation times $y^H$ on the left: $y^H A x = \lambda\, y^H x$
  2. second equation times $x^H$ on the left: $x^H A y = \mu\, x^H y$
  3. rewrite the left side of step 2:

$$
\begin{aligned}
x^H A y &= (y^H A^H x)^H \\
&= (y^H A x)^H \\
&= (\lambda\, y^H x)^H \\
&= \bar\lambda \, x^H y \\
&= \lambda \, x^H y
\end{aligned}
$$

     reasons, line by line: product rule for $H$. $A^H = A$. step 1. product rule again, a number is conjugated. $\lambda$ is real, so $\bar\lambda = \lambda$
  4. two values for $x^H A y$, so $\mu\, x^H y = \lambda\, x^H y$, that is

$$
(\mu - \lambda)\, x^H y = 0
$$

  5. $\mu - \lambda \neq 0$, so $x^H y = 0$: perpendicular. for real vectors: $x^\top y = 0$
- check on the 2 by 2 Hermitian matrix of `herm`: trace 5, determinant $4 - (3 - i)(3 + i) = 4 - 10 = -6$. $\lambda^2 - 5\lambda - 6 = (\lambda - 6)(\lambda + 1)$. eigenvalues 6 and $-1$: real, though the matrix has complex entries
  - eigenvector for 6: $x = (3 - i,\ 5)$. for $-1$: $y = (3 - i,\ -2)$
  - $x^H y = (3 + i)(3 - i) + 5 \times (-2) = 10 - 10 = 0$
  - deeper: plain transpose gives $x^\top y = (3 - i)^2 - 10 = -2 - 6i$, not 0. the conjugate is needed
- what is proved here: real eigenvalues, in full. perpendicular eigenvectors for different eigenvalues, in full. so the theorem in full when all $n$ eigenvalues are distinct
- not proved here: that a repeated eigenvalue of a symmetric matrix always has an eigenspace of full size

## Symbols
Two columns: symbol, then how to say it and what it means.

| symbol | how to say it, and what it means |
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

## To remember
- square $A$: $A$ and $A^\top$ have the same characteristic polynomial, same eigenvalues. eigenvectors usually differ
- $E_\lambda$ = null space of $A - \lambda I$: every eigenvector for $\lambda$, and 0
- symmetric matrix: positive definite exactly when every eigenvalue is positive
- distinct eigenvalues: eigenvectors independent for any square matrix, perpendicular when the matrix is real symmetric
- spectral theorem: real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors. repeated eigenvalue: Gram-Schmidt inside its eigenspace
- complex vectors: squared length is $x^H x$. $x^\top x$ can be complex
- Hermitian: equal to its conjugate transpose. real case: symmetric. eigenvalues real, $\lambda = x^H A x / x^H x$

## Test yourself
1. which is Hermitian?

$$
\text{(a)} \begin{bmatrix} 3 & 2 + i \\ 2 - i & 1 \end{bmatrix}
\quad
\text{(b)} \begin{bmatrix} i & 1 \\ 1 & 0 \end{bmatrix}
$$

   -> (a) yes: conjugate has rows $(3, 2 - i)$, $(2 + i, 1)$, transpose gives the matrix back. (b) no: diagonal entry $i$ not real, its conjugate is $-i$
2. $x = (2 + i,\ 1 - 2i)$: work out $x^\top x$, $x^H x$, $\|x\|$ -> $x^\top x = (2 + i)^2 + (1 - 2i)^2 = (3 + 4i) + (-3 - 4i) = 0$, though $x \neq 0$. $x^H x = (4 + 1) + (1 + 4) = 10$. $\|x\| = \sqrt{10}$
3. find the error: $(1, 0)$ and $(1, 1)$ are eigenvectors of the matrix with rows $(1, 1)$, $(0, 2)$ for different eigenvalues, so independent. dividing each by its length gives an orthonormal basis of eigenvectors -> dividing by the length keeps the angle. $(1, 0) \cdot (1, 1) = 1$, still 45 degrees apart. matrix not symmetric, theorem promises nothing
4. eigenvalues and eigenvectors of the matrix below. are the eigenvectors perpendicular? is it positive definite?

$$
\begin{bmatrix} 4 & 2 \\ 2 & 1 \end{bmatrix}
$$

   -> trace 5, determinant 0: $\lambda = 5$ and 0. $(2, 1)$ for 5, $(1, -2)$ for 0. $2 - 2 = 0$, perpendicular. $x = (1, -2)$ gives $x^\top A x = 0$: positive semidefinite, not positive definite
5. build a symmetric 2 by 2 matrix with eigenvalues 3 and 1, eigenvector $(1, 1)$ for 3 -> other eigenvector must be perpendicular: along $(1, -1)$. $Q$ with columns $\tfrac{1}{\sqrt2}(1, 1)$, $\tfrac{1}{\sqrt2}(1, -1)$, $\Lambda$ with diagonal 3, 1. $Q\Lambda Q^\top$ has rows $(2, 1)$, $(1, 2)$. the only such matrix
6. the 90 degree rotation, rows $(0, -1)$, $(1, 0)$, has no real eigenvalue. which condition of the spectral theorem does it break? -> not symmetric: transpose has rows $(0, 1)$, $(-1, 0)$. eigenvalues $i$ and $-i$
