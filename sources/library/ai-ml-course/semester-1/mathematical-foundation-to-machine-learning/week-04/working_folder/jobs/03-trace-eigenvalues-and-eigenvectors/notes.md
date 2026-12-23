# Facts for "Trace, eigenvalues and eigenvectors"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- PCA, keeping the directions where data spread out most: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- determinant, expansion along a row: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- full rank exactly when the determinant is not 0, singular: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- homogeneous system, right-hand side all zeros: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- rank below the number of unknowns, infinitely many solutions: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- echelon form, pivot, free variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- subspace, null space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- symmetric matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- 3 by 3 example, repeated eigenvalue, a plane of eigenvectors, multiplicity: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/
- symmetric matrices, real eigenvalues, right angles: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- singular value decomposition, needs its values largest first: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/

## What problem this solves
- matrix times vector: usually a new direction. some directions special: result is a multiple of the same vector. such a vector: eigenvector. the multiple: its eigenvalue
- where machine learning meets it: principal component analysis, PCA, keeps the directions in which the data spread out most (link: PCA). those directions: eigenvectors of a symmetric matrix built from the data
- eigenvalues found with a determinant (link: determinant)
- trace: a second single number from a square matrix. comes back inside the eigenvalue equation
- matrices here: square with real entries, unless a size is given
- $(2, 1)$ in a line of text: the column vector with entries 2 and 1

## Trace. Figures `trace`, `trab`
- **trace** of a square matrix: sum of the entries on the main diagonal, row number = column number
- written $\operatorname{tr}(A)$, said "trace of A"
- square matrices only, like the determinant
- $A$ is $n \times n$, $a_{ii}$: entry in row $i$, column $i$. $\sum$: add the terms for $i = 1$ up to $n$

$$
\begin{aligned}
\operatorname{tr}(A) &= \sum_{i=1}^{n} a_{ii} \\
&= a_{11} + a_{22} + \dots + a_{nn}
\end{aligned}
$$

- `trace`: left, 3 by 3 matrix with rows $(2, 7, 1)$, $(0, 5, 4)$, $(6, 3, -1)$, diagonal boxed, $2 + 5 - 1 = 6$. right, 2 by 3 matrix with rows $(1, 2, 3)$, $(4, 5, 6)$: not square, so no trace
- four rules, with conditions:
  1. $A$, $B$ both $n \times n$: $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$. reason: matrices add entry by entry, so diagonals add
  2. any number $\alpha$, 0 included, $A$ square: $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr}(A)$. reason: every entry multiplied, diagonal too
     - 2 by 2: $\alpha a_{11} + \alpha a_{22} = \alpha(a_{11} + a_{22})$
  3. $\operatorname{tr}(I_n) = n$. $I_n$: the $n \times n$ identity, 1 on the diagonal, 0 elsewhere. $n$ ones
  4. $A$ is $n \times k$, $B$ is $k \times n$: $\operatorname{tr}(AB) = \operatorname{tr}(BA)$
     - $A$, $B$ need not be square. $AB$ is $n \times n$, $BA$ is $k \times k$. different sizes when $n \neq k$, same trace
     - sizes not matching this way: at least one of the two products does not exist or is not square, rule says nothing
     - deeper, reason: both traces add the same products $a_{ij} b_{ji}$, over every $i$ from 1 to $n$ and $j$ from 1 to $k$, in a different order
- question for the reader, before `trab`: $A$ 2 by 3, $B$ 3 by 2, sizes of $AB$ and $BA$?
- `trab`: $A$ rows $(1, 2, 0)$, $(0, 1, 3)$. $B$ rows $(1, 0)$, $(2, 1)$, $(0, 1)$
  - $AB$, 2 by 2: rows $(5, 2)$, $(2, 4)$. trace $5 + 4 = 9$
  - $BA$, 3 by 3: rows $(1, 2, 0)$, $(2, 5, 3)$, $(0, 1, 3)$. trace $1 + 5 + 3 = 9$

## One matrix, two vectors. Figures `uv`, `line`

$$
A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}
$$

$$
u = \begin{bmatrix} -1 \\ 1 \end{bmatrix},
\quad
v = \begin{bmatrix} 2 \\ 1 \end{bmatrix}
$$

- for the reader, before the working: find $Au$ and $Av$. each entry = one row of $A$ times the column

$$
\begin{aligned}
Au &= \begin{bmatrix} 3(-1) + (-2)(1) \\ 1(-1) + 0(1) \end{bmatrix}
= \begin{bmatrix} -5 \\ -1 \end{bmatrix} \\[6pt]
Av &= \begin{bmatrix} 3(2) + (-2)(1) \\ 1(2) + 0(1) \end{bmatrix}
= \begin{bmatrix} 4 \\ 2 \end{bmatrix} = 2v
\end{aligned}
$$

- $Au$ not a multiple of $u$: first entry would need factor 5, second entry $-1$. no single number does both
- `uv`: two plots, same axes. top: $u$ in the second quadrant, $Au = (-5, -1)$ in the third, a new direction. bottom: $v$ and $Av = (4, 2)$ on one dotted line through the origin, $Av$ twice as long. muted arrow before, accent arrow after
- vectors of interest: the ones like $v$
- multiple can be other numbers for other matrices: $Av = 10v$ stretched, $Av = 0.3v$ shrunk, negative: opposite way along the same line, 0: the zero vector, multiple 1: unchanged
- `line`: line through 0 and $v$ laid flat, with $-v$ (flipped), 0, $0.3v$ (shrunk), $v$, $2v$ (stretched), $10v$ off to the right. every multiple stays on the line

## Definition
- $A$ is $n \times n$. $x$ is an **eigenvector** of $A$ with **eigenvalue** $\lambda$, a number, Greek letter lambda, when

$$
Ax = \lambda x, \qquad x \neq 0
$$

- eigenvalue also called **characteristic value**
- example above: $v = (2, 1)$ is an eigenvector of $A$, eigenvalue 2
- two conditions, each rules something out:
  1. $Ax$ is a multiple of $x$. $u = (-1, 1)$ fails
  2. $x$ not the zero vector. why excluded: $A0 = \lambda 0$ true for every number $\lambda$, so every number would be an eigenvalue and the word would say nothing
- eigenvalue may be 0. eigenvector may not
- eigenvalue need not be real, even with every entry of $A$ real:

$$
\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
$$

  - turns every vector of the plane by 90 degrees (anticlockwise). no non-zero vector of the plane stays on its own line -> no real eigenvalue
  - its eigenvalues: complex numbers $i$ and $-i$, with $i^2 = -1$
- real symmetric matrix, equal to its own transpose (link: symmetric): all eigenvalues real (link: symmetric matrices and the spectral theorem)
- question for the reader: which of $(1, 1)$, $(4, 2)$, $(0, 0)$, $(1, 0)$ are eigenvectors of the same $A$, rows $(3, -2)$, $(1, 0)$, and with what eigenvalue? -> answer, closed aside labelled Answers.:
  - $(1, 1)$: $A(1, 1) = (1, 1)$. yes, eigenvalue 1
  - $(4, 2)$: $= 2v$. $A(4, 2) = (8, 4) = 2(4, 2)$. yes, eigenvalue 2
  - $(0, 0)$: never an eigenvector
  - $(1, 0)$: $A(1, 0) = (3, 1)$, not a multiple of $(1, 0)$. no

## Multiples of an eigenvector
- $x$ an eigenvector of $A$ with eigenvalue $\lambda$ -> $cx$ also one, same $\lambda$, for every number $c \neq 0$

$$
\begin{aligned}
A(cx) &= c(Ax) \\
&= c(\lambda x) = \lambda(cx)
\end{aligned}
$$

  - first step: a number can be moved out of a matrix product. $c \neq 0$ keeps $cx$ non-zero
- $2x$, $-3x$, $10x$, $100x$: all same eigenvalue. any one of them can be given as the answer
- multiplying the eigenvalue instead gives nothing in general: only the vector can be scaled

## From the definition to a determinant. Figure `fork`
- eigenvalues found first, eigenvectors after
- aim: rewrite $Ax = \lambda x$ as a homogeneous system, right-hand side all zeros (link: homogeneous)

$$
\begin{aligned}
Ax &= \lambda x \\
Ax - \lambda x &= 0 \\
Ax - \lambda I x &= 0 \\
(A - \lambda I)\,x &= 0
\end{aligned}
$$

  - third line: $\lambda x = \lambda I x$, since $Ix = x$. needed so that $x$ can be taken out: a matrix minus a number, $A - \lambda$, is not defined
  - $I$: identity of the same size as $A$. $I_2$ for 2 by 2, $I_3$ for 3 by 3
- name $B = A - \lambda I$. $Bx = 0$ always has $x = 0$. question: any other solution?
  - $\det B \neq 0$ -> $B$ has full rank $n$ (link: full rank) -> only $x = 0$ -> no eigenvector for this $\lambda$
  - $\det B = 0$, $B$ singular -> rank below $n$, the number of unknowns -> a free variable -> infinitely many solutions, so non-zero ones (link: rank)
- `fork`: the two cases as two columns of boxes, left $\det \neq 0$, right $\det = 0$ ending in eigenvectors
- so, square $A$: $\lambda$ is an eigenvalue exactly when

$$
\det(A - \lambda I) = 0
$$

- same determinant also written $|A - \lambda I|$
- worked out, $|A - \lambda I|$ is a polynomial in $\lambda$ of degree $n$: the **characteristic polynomial** of $A$. set to 0: the **characteristic equation**. its roots: the eigenvalues

## The 2 by 2 case

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}
$$

$$
A - \lambda I = \begin{bmatrix} a - \lambda & b \\ c & d - \lambda \end{bmatrix}
$$

- only the diagonal changes: $\lambda I$ is 0 off the diagonal
- 2 by 2 determinant: first diagonal product minus the other product

$$
\begin{aligned}
|A - \lambda I| &= (a - \lambda)(d - \lambda) - bc \\
&= \lambda^2 - (a + d)\lambda \\
&\quad + (ad - bc)
\end{aligned}
$$

- $a + d$ = trace. $ad - bc$ = determinant. characteristic equation of every 2 by 2 matrix:

$$
\lambda^2 - \operatorname{tr}(A)\,\lambda + \det A = 0
$$

- quadratic: two roots $\lambda_1$, $\lambda_2$. can be equal, can be complex
- quadratic $\lambda^2 - s\lambda + p = 0$: roots add up to $s$, multiply to $p$. so

$$
\begin{aligned}
\lambda_1 + \lambda_2 &= \operatorname{tr}(A) \\
\lambda_1 \lambda_2 &= \det A
\end{aligned}
$$

- use: quick check on any answer
- matrix with rows $(3, -2)$, $(1, 0)$: trace 3, determinant $3 \cdot 0 - (-2) \cdot 1 = 2$

$$
\begin{aligned}
\lambda^2 - 3\lambda + 2 &= 0 \\
(\lambda - 1)(\lambda - 2) &= 0
\end{aligned}
$$

  - eigenvalues 2 and 1, the two met in the reader's sorting question

## The same two facts for any size
- every $n \times n$ matrix, eigenvalues $\lambda_1, \dots, \lambda_n$. conditions: each root counted as often as it repeats, complex ones included

$$
\begin{aligned}
\operatorname{tr}(A) &= \sum_{i=1}^{n} \lambda_i \\
\det A &= \prod_{i=1}^{n} \lambda_i
\end{aligned}
$$

- $\prod$: multiply the terms, as $\sum$ adds them
- reason, start: characteristic polynomial has degree $n$, and splits into $n$ factors, one per root, complex roots allowed

$$
\det(A - \lambda I) = \prod_{i=1}^{n} (\lambda_i - \lambda)
$$

- determinant: put $\lambda = 0$ on both sides. left $\det A$, right $\prod \lambda_i$
- trace: compare the coefficient of $\lambda^{n-1}$ on the two sides
  - right side: take $-\lambda$ from $n - 1$ factors and $\lambda_i$ from the one left. gives $(-1)^{n-1} \sum \lambda_i$
  - left side: only the product of the diagonal entries $(a_{ii} - \lambda)$ reaches that power. every other term of the determinant misses at least two diagonal entries, so has at most $\lambda^{n-2}$. gives $(-1)^{n-1} \sum a_{ii}$
  - equal coefficients -> equal sums
- check, matrix with rows $(2, 1)$, $(1, 2)$: eigenvalues 3 and 1. trace $4 = 3 + 1$. determinant $4 - 1 = 3 = 3 \times 1$
- check, 3 by 3 matrix with rows $(5, 4, 2)$, $(4, 5, 2)$, $(2, 2, 2)$: eigenvalues 10, 1, 1, the 1 counted twice. trace $12$, determinant $10$ (link: 3 by 3 example, solved there)
- consequence: 0 is an eigenvalue exactly when $\det A = 0$

## The procedure, a numbered list of four steps
1. form $A - \lambda I$: subtract $\lambda$ from each diagonal entry
2. characteristic equation: $|A - \lambda I| = 0$
3. solve for $\lambda_1, \lambda_2, \dots$, list from largest to smallest (when they are real)
4. for each different eigenvalue in turn: put it into $A - \lambda I$, solve $(A - \lambda I)x = 0$ for the eigenvectors
- order in step 3: a habit, not a need of this method. reason: singular value decomposition needs its values largest first (link: singular value decomposition)
- step 4: homogeneous system, right side stays zero under row operations, no augmented column needed
- in code, 2 by 2 matrix with real eigenvalues:

```js
// Step 1 to 3: the eigenvalues of [[a, b], [c, d]] from
// lambda² − tr*lambda + det = 0, largest first.
function eigenvalues2(a, b, c, d) {
  const tr = a + d, det = a * d - b * c;
  const disc = tr * tr - 4 * det;          // below 0: complex roots
  if (disc < 0) return null;
  const r = Math.sqrt(disc);
  return [(tr + r) / 2, (tr - r) / 2];
}

// Step 4: one eigenvector for lambda. Row 1 of A − lambda*I is
// (a − lambda, b), and (b, lambda − a) makes that row times x zero.
// If row 1 is all zero, use row 2, (c, d − lambda), the same way.
function eigenvector2(a, b, c, d, lambda) {
  if (a - lambda !== 0 || b !== 0) return [b, lambda - a];
  if (c !== 0 || d - lambda !== 0) return [lambda - d, c];
  return [1, 0];                           // A − lambda*I is zero: any x works
}

eigenvalues2(1, 1, 1, 1);         // [2, 0]
eigenvector2(1, 1, 1, 1, 2);      // [1, 1]
eigenvector2(1, 1, 1, 1, 0);      // [1, -1]
```

- `disc` = $\operatorname{tr}(A)^2 - 4\det A$, the part under the square root. below 0: complex roots, function returns `null`
- outputs match the worked example that comes next
- decimal numbers: rounding rarely leaves an exact 0, so compare with a small tolerance instead of `!== 0`

## Worked example. Figures `eig`, `vec2`, `vec0`

$$
A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}
$$

- for the reader, before working: multiply $A$ by $(1, 1)$ and by $(1, -1)$ in the head. step 4 finds the same two vectors
- steps 1 to 3, `eig`, five panels marked a to e:
  - $1 - \lambda$ on the diagonal, 1 elsewhere
  - determinant by $ad - bc$, set to 0
  - 1 moved across, square not expanded: shorter than solving the quadratic
  - square root brings plus or minus: a number whose square is 1 is 1 or $-1$
  - solve, largest first

$$
\begin{aligned}
(1 - \lambda)^2 - 1 &= 0 \\
(1 - \lambda)^2 &= 1 \\
1 - \lambda &= \pm 1 \\
\lambda &= 2 \text{ or } 0
\end{aligned}
$$

  - $1 - \lambda = 1$ gives 0. $1 - \lambda = -1$ gives 2
- check: $2 + 0 = 2$, trace $1 + 1$. $2 \times 0 = 0$, determinant $1 - 1$
- step 4: $x$ has as many entries as $A$ has columns. here $x_1$, $x_2$. three for a 3 by 3. zero on the right: zero vector of the same size
- $\lambda = 2$, `vec2`, five panels a to e:

$$
A - 2I = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}
$$

  - $R_2 \to R_2 + R_1$, to make a zero under the pivot $-1$: row 2 becomes $(0, 0)$
  - column 2 has no pivot: $x_2$ free, call it $k$. row 1: $-x_1 + k = 0$, so $x_1 = k$
  - $x = k(1, 1)$. $k$ any number except 0 for an eigenvector, left out of the answer: $(1, 1)$
  - check: $A(1, 1) = (2, 2) = 2(1, 1)$
- question for the reader, after `vec2`: why can $x_2$ be any number $k$? -> answer, closed aside labelled Answers.: after the row operation the only non-zero row has its pivot, its first non-zero entry, in column 1. column 2 has no pivot -> $x_2$ is a free variable. $x_1$ then follows from row 1 (link: free variables)
- for the reader, before `vec0`: do $\lambda = 0$ the same way
- $\lambda = 0$, `vec0`, five panels a to e:
  - $A - 0I = A$: subtracting 0 changes nothing
  - $R_2 \to R_2 - R_1$: row 2 becomes $(0, 0)$
  - $x_2$ free, call it $c$. row 1: $x_1 + c = 0$, so $x_1 = -c$
  - $x = (-c, c) = -c(1, -1)$. answer $(1, -1)$
  - check: $A(1, -1) = (0, 0) = 0 \cdot (1, -1)$
  - $-c$ taken out only to avoid a minus sign in the first entry. $(-1, 1)$ equally correct
- eigenvalue 0 is allowed, seen here. $\det A = 0$ here, as it must be

## Eigenspace. Figure `espace`
- **eigenspace** of $A$ for an eigenvalue $\lambda$, written $E_\lambda$: all eigenvectors for $\lambda$, together with the zero vector
- = all solutions of $(A - \lambda I)x = 0$ = null space of $A - \lambda I$ -> a subspace of $\mathbb{R}^n$ (link: null space)
- condition: $A$ real, $\lambda$ real. $\mathbb{R}^n$: all vectors with $n$ real entries

$$
\begin{aligned}
E_\lambda = \{\, & x \in \mathbb{R}^n : \\
& (A - \lambda I)x = 0 \,\}
\end{aligned}
$$

- zero vector is not an eigenvector, still belongs to $E_\lambda$: a subspace must contain 0
- the matrix of ones: $E_2$ = every multiple $k(1, 1)$. $E_0$ = every multiple $k(1, -1)$. any number $k$, 0 included
- `espace`: two lines through the origin. solid $E_2$ along $(1, 1)$: every vector doubled, $(1, 1)$ to $(2, 2)$. dashed $E_0$ along $(1, -1)$: every vector sent to 0
- the two lines meet at a right angle. true for every real symmetric matrix, for eigenspaces of two different eigenvalues. reason in link: symmetric matrices and the spectral theorem. not true for square matrices in general: rows $(3, -2)$, $(1, 0)$ has directions $(2, 1)$ and $(1, 1)$, not at a right angle
- an eigenspace can be larger than a line: a 3 by 3 matrix can have a whole plane of eigenvectors for one eigenvalue (link: 3 by 3 example)

## Finding directions by turning x. Demo `turn`
- another way, by looking, for a 2 by 2 matrix: turn a vector $x$ of length 1 all the way round, watch for $Ax$ landing on the line of $x$
- matrix with rows $(3, -2)$, $(1, 0)$: happens along $(2, 1)$, at 26.6 degrees, along $(1, 1)$, at 45 degrees, and in the two opposite directions, 206.6 and 225 degrees
- matrix of ones: along $(1, 1)$ and $(1, -1)$, and opposites: 45, 135, 225, 315 degrees
- 90 degree turn: never
- demo `turn`: $x$ orange and solid, $Ax$ blue and dashed. drag the slider or the tip of $x$. blue marks under the slider: angles where the two line up. the slider snaps to a mark when close. readout says lined up, with the eigenvalue, or the angle between. three boxes at the bottom choose the matrix: rows $(3, -2)$, $(1, 0)$; all ones; the 90 degree turn
- to try: first matrix, which direction is stretched, which keeps its length? -> $(2, 1)$ stretched to twice, $(1, 1)$ kept, eigenvalue 1. then the matrix of ones: along $(1, -1)$ the arrow $Ax$ vanishes, eigenvalue 0. then the turn: no marks
- end of the thread, PCA: small matrix: the procedure by hand. real data with many columns: a library computes eigenvectors by numerical methods, not from the characteristic polynomial

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lvert`, `\rvert` for single bars.

| symbol | how to say it, and what it means |
| --- | --- |
| $\operatorname{tr}(A)$ | "trace of A": sum of the diagonal entries |
| $a_{ii}$ | "a i i": entry in row $i$, column $i$ |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $\lambda$ | "lambda": an eigenvalue |
| $\lvert A - \lambda I \rvert$ | "det A minus lambda I": the characteristic polynomial |
| $\sum$, $\prod$ | "sum", "product": add the terms, multiply the terms |
| $E_\lambda$ | "E lambda": the eigenspace for $\lambda$ |
| $\mathbb{R}^n$ | "R n": all vectors with $n$ real entries |

## To remember
- trace: sum of the diagonal, square matrices only. four rules. $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ even when $AB$ and $BA$ differ in size
- $Ax = \lambda x$, $x \neq 0$. a direction $A$ only stretches, shrinks or flips, or sends to 0. eigenvalue may be 0, eigenvector may not
- eigenvalues: roots of $|A - \lambda I| = 0$. reason: $(A - \lambda I)x = 0$ has a non-zero solution only when $A - \lambda I$ is singular, determinant 0
- 2 by 2: $\lambda^2 - \operatorname{tr}(A)\lambda + \det A = 0$
- every square matrix: eigenvalues add up to the trace, multiply to the determinant. repeats counted, complex ones included
- procedure: form $A - \lambda I$, determinant 0, solve for $\lambda$ largest first, solve $(A - \lambda I)x = 0$ for each. any non-zero multiple of an eigenvector is one too
- eigenspace $E_\lambda$: null space of $A - \lambda I$, the eigenvectors and 0
- real matrix can have complex eigenvalues. 90 degree turn: no real one

## Test yourself
1. matrix with rows $(2, 0)$, $(0, 3)$. eigenvector or not, with what eigenvalue: $(1, 2)$, $(0, 5)$, $(-4, 0)$? then sketch its eigenspaces on a pair of axes, each labelled with its eigenvalue -> $A(1, 2) = (2, 6)$, not a multiple, no. $A(0, 5) = (0, 15) = 3(0, 5)$, eigenvalue 3. $A(-4, 0) = (-8, 0) = 2(-4, 0)$, eigenvalue 2. $E_2$: the $x_1$ axis, multiples of $(1, 0)$. $E_3$: the $x_2$ axis, multiples of $(0, 1)$
2. eigenvalues, and an eigenvector for each, of the matrix with rows $(4, 1)$, $(2, 3)$. check with trace and determinant -> trace 7, determinant $12 - 2 = 10$. $\lambda^2 - 7\lambda + 10 = 0$, that is $(\lambda - 5)(\lambda - 2) = 0$. $\lambda = 5, 2$. for 5: $A - 5I$ has rows $(-1, 1)$, $(2, -2)$, $x_1 = x_2$, $(1, 1)$. for 2: $A - 2I$ has rows $(2, 1)$, $(2, 1)$, $2x_1 + x_2 = 0$, $(1, -2)$. checks: $5 + 2 = 7$, $5 \times 2 = 10$
3. two parts: (a) $A$ is $2 \times 5$, $B$ is $5 \times 2$, $\operatorname{tr}(AB) = 7$. sizes of $AB$ and $BA$, and $\operatorname{tr}(BA)$? (b) a 3 by 3 matrix has trace 6, determinant 0, and 4 as one eigenvalue. the other two? -> (a) $2 \times 2$, $5 \times 5$, 7. (b) product 0 with 4 not 0, so one of the others is 0. sum 6, so the last is $6 - 4 - 0 = 2$. eigenvalues 4, 2, 0
4. find the error: "$A0 = 3 \cdot 0$, so 3 is an eigenvalue of every matrix, with eigenvector 0." -> an eigenvector must be non-zero. $A0 = \lambda 0$ holds for every $\lambda$, the very reason 0 is excluded. shows nothing about 3
5. build a 2 by 2 matrix, not diagonal, with eigenvalues 5 and 1. hint: choose trace and determinant -> trace 6, determinant 5. for example rows $(3, 2)$, $(2, 3)$: $9 - 4 = 5$, $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1)$. other answers possible
6. (link: homogeneous) $B$ square. why does $Bx = 0$ with $\det B \neq 0$ have only the solution $x = 0$? -> $\det B \neq 0$ means full rank $n$: every column has a pivot, no free variable, one solution. $x = 0$ always solves a homogeneous system, so that is the one
