# Topic map: MFML lecture 4 (posts in week-04)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/`
Date for the posts: 2026-11-22 (the day lecture 4 began).

Sources (see `../../lecture-plan.md`):

- `week-04/working_folder/transcript.md` from 01:43:12 to the end (R4 below).
- `week-05/working_folder/transcript.md`, all of it (R5 below).
- Notebook: `week-04/working_folder/notes.md`, pages 1 to 12 (page 1 and the top of page 2
  on 22 Nov; the rest on 29 Nov).
- The lecture 4 deck is not in the sources. An extra class on the evening of 29 Nov
  finished lecture 4 (the rest of the spectral theorem, Cholesky) and is not in the
  sources either.

Revised 2026-12-06 after the map check (`checks/map-check.md`): ranges, gaps,
questions, corrections and links. Ranges join without holes; the break R5 01:03:08 to
01:10:22 goes to no post.

## 01-determinants.md: "[Draft] The determinant: minors, cofactors and expansion"

- R4 01:43:12 (the Lecture 4 deck) to 02:02:32; R5 00:00:24 to 00:06:31. Notes page 1 and
  page 2 (top, and the red recap).
- Headings: matrix decomposition as the aim of the lecture (like factoring a number into
  primes; $A = LU$ recalled, $A = LL^\top$, Cholesky, to come); the determinant exists
  only for square matrices ($\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$ has
  none) and is one number; $|A|$ against $\|A\|$; $2 \times 2$: $ad - bc$; minors and
  cofactors belong to elements, the determinant to the whole matrix; minors $M_{13}$,
  $M_{32}$ and cofactors on a $3 \times 3$; the definition by expansion along a row,
  checked on $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ along row 1 and again along
  row 2; any row gives the same value (any column too: see 02); the $1 \times 1$ case
  ($|{-2}| = -2$, a determinant, not an absolute value).
- Visuals: the unit square and its image under a $2 \times 2$ matrix with the signed area
  written (added beyond the lecture: what the number measures); a $3 \times 3$ grid with a
  row and column struck out for each minor, the cofactor sign pattern beside it; step
  panels of an expansion with the reason on each; a demo: drag the two columns of a
  $2 \times 2$ matrix and watch the parallelogram's signed area, with a strip marking
  where it passes through 0.
- Kept question: a question from the chat, only partly captured, on why a norm is taken;
  answer at the $|A|$ against $\|A\|$ point: the norm gives a vector's length, the
  determinant is something else.
- Corrections: a student's $a_{11}a_{33} - a_{31}a_{13}$ is $M_{22}$; $M_{32} = a_{11}a_{23}
  - a_{21}a_{13}$. Cholesky's conditions (symmetric, positive definite) are named in one
  line as added.
- Links: week 3 post 07 (LU), week 3 post 01 (norm).

## 02-properties-of-determinants.md: "[Draft] What row operations do to a determinant, and full rank"

- R5 00:06:31 to 00:34:47. Notes pages 2 (bottom) to 4 (above "Trace").
- Headings: swapping two rows flips the sign, and $k$ swaps give $(-1)^k$; adding a
  multiple of one row to another changes nothing; scaling a row scales the determinant
  (added for completeness, the only rule with a non-zero condition); $\det A = \det
  A^\top$ (added: stated once, because 01, 04 and 05 rely on it; expanding along a column
  of $A$ is expanding along a row of $A^\top$); a triangular matrix: the product of the
  diagonal; the $3 \times 3$ example $\begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5
  \end{bmatrix}$ by cofactors and by row reduction, both $-8$ (in the exam one method is
  enough: course note); rank from the pivot columns of the reduced example (full rank 3);
  the theorem: rank $n$ if and only if $\det A \neq 0$, proved both ways with $\det A =
  (-1)^s u_{11} \cdots u_{nn}$; so an inverse exists exactly then.
- Visuals: three panels, one per row rule, each showing the parallelogram before and
  after; the example worked both ways side by side, meeting at $-8$; the proof as
  numbered panels.
- Kept question: whether the last entry should be $-13$.
- Corrections: the first total said was $-34$ (a sign slip on $C_{12} = +13$), corrected to
  $-19 + 13 - 2 = -8$; the triangular product is $a_{11}a_{22}a_{33}$; only adding a
  multiple of a row leaves the determinant unchanged, and the non-zero condition belongs
  to scaling; "the rank doesn't change" and "the rank not equal to 0" mean the
  determinant; elimination reaches upper triangular form whatever the rank, using only
  swaps and adding multiples.
- Links: week 1 posts 06 (echelon form), 07 (rank), 11 (inverse, and its kept question on
  the determinant).

## 03-trace-eigenvalues-and-eigenvectors.md: "[Draft] Trace, eigenvalues and eigenvectors"

- R5 00:34:47 to 01:03:08, and 01:11:49 to 01:12:35 (the eigenspace box). Notes pages 4
  (bottom) to 7.
- Headings: the trace and its four properties ($\operatorname{tr}(A+B)$,
  $\operatorname{tr}(\alpha A)$, $\operatorname{tr}(I_n) = n$, $\operatorname{tr}(AB) =
  \operatorname{tr}(BA)$ even when $AB$ and $BA$ differ in size); one matrix, two vectors:
  $A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$ turns $u = (-1, 1)$ to $(-5, -1)$
  but only stretches $v = (2, 1)$ to $2v$; stretching and shrinking ($Av = 10v$, $Av =
  0.3v$); definition $Ax = \lambda x$, $x \neq 0$ (also called characteristic values); why
  $|A - \lambda I| = 0$ (a non-zero solution of a homogeneous system needs a singular
  matrix); the $2 \times 2$ case $\lambda^2 - (\operatorname{tr} A)\lambda + \det A = 0$;
  any non-zero multiple is an eigenvector too; the four-step procedure, with the kept
  request for numbered steps; eigenvalues listed in decreasing order (SVD will need it);
  worked example $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$: $\lambda = 2, 0$,
  eigenvectors $(1,1)$ and $(1,-1)$ (the $\lambda = 0$ case worked in full: $x_2 = c$,
  $x_1 = -c$); the eigenspace, with $E_2$ and $E_0$ drawn as two lines.
- Visuals: the $u$ and $v$ example drawn (before and after $A$); a demo: drag a unit
  vector around the circle and watch $Ax$; the eigen directions are where $x$ and $Ax$
  line up, with a strip marking those angles; step panels for the worked example; a
  forward link to PCA directions in the ML subject.
- Kept question: the request (R5 02:09:03) to write the steps for eigen problems as a
  numbered list, placed at the procedure.
- Corrections: "eigenvalue times a constant" means eigenvector; $-x_1 + k = 0$; the
  characteristic polynomial is $|A - \lambda I|$ and the equation sets it to 0; the
  eigenspace holds 0 (it is the null space of $A - \lambda I$); a real matrix can have
  complex eigenvalues (a 90 degree rotation has no real one), so $\lambda \in \mathbb{R}$
  is not given; an eigenvector must be non-zero.
- Links: week 1 post 10 (homogeneous systems), week 1 post 06 (free variables), week 2
  post 03 (null space).

## 04-a-3x3-eigen-example-and-multiplicity.md: "[Draft] A 3 by 3 example, and algebraic and geometric multiplicity"

- R5 01:10:22 to 01:11:49, and 01:12:35 to 01:37:04. Notes pages 7 (3 by 3 task) to 10
  (above the transpose proof).
- Headings: $A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}$;
  simplifying $|A - \lambda I|$ with $R_1 \to R_1 - R_2$ and $C_2 \to C_2 + C_1$ (a column
  operation is allowed because $|A| = |A^\top|$, link to 02); expanding along the first
  row: $\lambda = 10, 1, 1$ (trace 12, det 10 as checks); for the eigenvectors use the
  original $A - \lambda I$, not the simplified determinant; $R_1 \to R_1 + 3R_3$ to get a 1
  in the corner, and the echelon form; $(2,2,1)$ for 10; $(1,-1,0)$, $(1,0,-2)$ for 1;
  eigenspaces $E_{10}$ (a line) and $E_1$ (a plane), the line meeting the plane at a right
  angle; algebraic and geometric multiplicity (geometric is $n - \operatorname{rank}(A -
  \lambda I)$); the recap of the procedure; does every $n \times n$ matrix have $n$
  independent eigenvectors: $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ does not; the
  multiplicities can differ even when $\det A \neq 0$ ($\begin{bmatrix} 1 & 1 \\ 0 & 1
  \end{bmatrix}$, added).
- Visuals: step panels of the determinant simplification; the eigenspaces drawn in 3D
  from two fixed views (the line $E_{10}$ through $(2,2,1)$ normal to the plane $E_1$:
  $2x_1 + 2x_2 + x_3 = 0$); a table of multiplicities for the three matrices.
- Kept questions (seven): three on column operations (01:14:56, 01:15:14, 01:15:31), one
  on the expansion (01:17:53), the suggestion of $R_2 + R_1$ (01:21:41, it gives
  $(-1,-1,4)$, also usable), and two on multiplicities (01:32:09, 01:34:03).
- Corrections: geometric multiplicity is at most algebraic, not always equal (the
  instructor's first answer at 01:34:03 is corrected by his own counterexample);
  equality has nothing to do with $\det A$; $-22$ not $-23$; $E_1$'s two coefficients must
  not both be zero, and need letters other than $\lambda$; $E_{10}$ as a subspace holds
  $k = 0$; "the number of eigenvectors" means independent eigenvectors ($3 - 2 = 1$ for 10,
  $3 - 1 = 2$ for 1); the pivot of $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ is in
  column 2; spoken slips in $x_1$ (01:27:06). "Defective matrix" is named as added.
- Links: week 2 posts 04 and 05 (independence, dimension, rank-nullity).

## 05-symmetric-matrices-and-the-spectral-theorem.md: "[Draft] Symmetric matrices and the spectral theorem"

- R5 01:37:04 to 02:04:33. Notes pages 10 (bottom) to 12.
- Headings: $A$ and $A^\top$ have the same eigenvalues (proof, using $\det A = \det
  A^\top$), but not always the same eigenvectors ($\begin{bmatrix} 1 & 1 \\ 0 & 2
  \end{bmatrix}$, added); the eigenspace as the null space of $A - \lambda I$; symmetric
  and positive definite recalled (link week 3 post 02), and positive definite adds that
  the eigenvalues are positive; eigenvectors of distinct eigenvalues are independent; the
  spectral theorem: a real symmetric matrix has real eigenvalues and an orthonormal basis
  of eigenvectors; checked on the $3 \times 3$ of 04 after Gram-Schmidt inside $E_1$
  (added: $(1,0,-2) - \tfrac12(1,-1,0) = \tfrac12(1,1,-4)$, giving unit vectors
  $(2,2,1)/3$, $(1,-1,0)/\sqrt2$, $(1,1,-4)/(3\sqrt2)$); complex vectors and why length
  uses the conjugate transpose ($x^\top x = 3 - 2i$ against $x^H x = 7$); Hermitian
  matrices ($\begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix}$); for a real matrix,
  symmetric and Hermitian are the same; a $1 \times 1$ Hermitian matrix has a real entry
  ($[1+i]$ against $[1-i]$ and $[2]$); proof that the eigenvalues are real ($\lambda =
  x^H A x / x^H x$, with $x^H x > 0$); the orthonormal half stated, its proof left to the
  extra class (To check).
- Visuals: the $3 \times 3$ example's orthonormal eigenvectors drawn as three
  perpendicular axes from two fixed views; a preview, marked added, of $A = Q\Lambda
  Q^\top$ as rotate, stretch, rotate back on a unit circle (the term eigendecomposition is
  taught in lecture 5 and links back here); the proof as numbered panels.
- Kept questions: none from the lecture in this range.
- Corrections: positive definite is $x^\top A x > 0$ for every non-zero $x$; real
  eigenvalues follow from symmetry alone; dividing by norms gives unit length, and the
  orthogonality comes from symmetry; the two eigenvectors found for $\lambda = 1$ are not
  perpendicular, so an orthonormal set inside $E_1$ needs Gram-Schmidt; $x^H$ is the
  conjugate transpose; "eigenvector is real" meant eigenvalue; the stray square root in
  $\|x\|^2$.
- Links: week 3 post 02 (symmetric, positive definite), week 3 post 05 (orthonormal,
  $Q^\top Q = I$), week 3 post 06 (Gram-Schmidt), week 2 post 03 (null space).

## Course notes (week page)

- Determinant and trace were covered in "Lecture 0" (R4 01:45:14).
- What comes next: the 3 by 3 determinant, properties, eigenvalues, eigenvectors, the
  characteristic polynomial; eigendecomposition and SVD in lecture 5 (R4 02:02:32 to
  02:03:35). SVD was first placed in lecture 7 or 8, then in lecture 5 (R5 00:56:51).
- The mid-semester exam comes after session 8 of 16 and covers the first half (R4 02:04:34).
- In the exam use one method for a determinant, not both (R5 00:21:41); proofs are not
  asked, the results matter (00:27:47, 01:56:35); remember the trace results (00:38:26);
  the characteristic polynomial matters for the quiz and the written exam (00:39:28); only
  one worked eigen problem is in the given material, and a 3 by 3 may be asked in the
  midterm (01:32:48).
- The extra class (29 Nov, 7 to 9 pm) to finish lecture 4 (spectral theorem, Cholesky)
  and lecture 5; the assignment due 5 Dec with a lecture 4 question, handwritten, sent as
  a PDF; notes for lectures 1 to 4 and a practice sheet shared, slides on Taxila (R5
  02:04:33 to 02:11:57, with the students' questions there).

## Shared terms

| Term | Defined in |
| --- | --- |
| matrix decomposition, determinant, minor, cofactor, cofactor expansion | 01 |
| $\det A = \det A^\top$, singular, non-singular (reminder from week 1 post 11) | 02 |
| trace, eigenvalue (characteristic value), eigenvector, characteristic polynomial and equation, eigenspace | 03 |
| algebraic multiplicity, geometric multiplicity, defective matrix | 04 |
| spectral theorem, complex conjugate, conjugate transpose, Hermitian matrix | 05 |
| reminders: symmetric, positive definite (week 3 post 02); orthonormal (week 3 post 05); null space (week 2 post 03); rank (week 1 post 07) | linked |

## Needs the owner

- The extra class of 29 Nov (7 to 9 pm) is not in the sources. If it was recorded, put
  the video and `.vtt` in a new `week-06/` folder: it holds the rest of the spectral
  theorem, Cholesky, and the start of lecture 5.
- The lecture 4 deck is not in the sources.

Decided 2026-12-13 (owner: "go with your recommendations"):
- Week page: the items "added beyond the class" are kept.
- The extra class of 29 Nov and the lecture 4 deck are still missing: owner action.
