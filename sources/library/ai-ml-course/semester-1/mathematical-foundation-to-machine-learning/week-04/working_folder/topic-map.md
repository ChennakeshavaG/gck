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

# Lecture 4, continued in the 6 Dec recording

Source: `week-06/working_folder/transcript.md` from the start to 00:31:18 (R6 below), where
Lecture 5 begins. The screen showed the Session 4 notebook (pages 12 to 15) and the deck
Lecture_4.pdf (pages 31 and 32), read from the video in the transcript's `[on screen:
...]` lines; neither file is in the sources. R6 00:00:08 to 00:01:45 is waiting for others
to join and goes to no post. The recording picks up exactly where R5 stopped (the proof
that the eigenvalues of a symmetric matrix are real), because the extra class of 29 Nov
was not held: the organisers did not allow a class on the same day (R6 00:37:24 to
00:37:42, in the raw captions `week-06/working_folder/transcript-parts/part-3.txt`; the
cleaned transcript cut this exchange). See the course notes below.

At 00:17:12 the instructor scrolls past the Lecture 5 deck's matrix approximation pages
saying the spectral norm "already we have proved". Nothing of lecture 5 was taught
before this recording (there was no extra class); most likely he means the pages are
prepared. The writer must not claim the spectral norm was proved earlier.

Every worked number was recomputed (Python, exact fractions where possible).

Revised 2026-12-20 after the R6 map check (`checks/map-check-r6.md`): the extra class
settled as not held; placement of the Hermitian proof in post 05; the post 04 back link
in post 03's addition; the covariance wording in post 06; week page edits for the writer.

## Additions to existing posts (from R6)

### 05-symmetric-matrices-and-the-spectral-theorem.md

- R6 00:01:45 to 00:14:25.
- What is already there: the recap of the real-eigenvalue proof (R6 00:01:45 to 00:02:41
  only repeats it); the orthogonality of eigenvectors for distinct eigenvalues, proved
  with transposes for a real symmetric matrix; Gram-Schmidt inside a repeated
  eigenvalue's eigenspace; for a symmetric matrix the two multiplicities agree.
- What to add:
  - The orthogonality proof in the Hermitian form taught here, as numbered panels: $Ax =
    \lambda x$, $Ay = \mu y$, $\lambda \ne \mu$; multiply by $y^H$ and $x^H$ to get (1) $y^H
    A x = \lambda\, y^H x$ and (2) $x^H A y = \mu\, x^H y$; rewrite the left of (2) as
    $(y^H A^H x)^H = (y^H A x)^H$ using $A^H = A$; use (1) and $\lambda^H = \lambda$ (the
    eigenvalue is already known to be real) to get $\lambda\, x^H y$; so $(\mu -
    \lambda)\, x^H y = 0$, and $\mu \ne \lambda$ forces $x^H y = 0$. For real vectors
    $x^H y = x^\top y$. Place it at the end of "Why the eigenvalues are real" (or in a
    short new section right after it, "Orthogonal eigenvectors, in the same notation"),
    not after the real proof in "The spectral theorem": $x^H$, $A^H$ and Hermitian
    matrices are defined only in the later sections, and real $\lambda$ is proved just
    above. There every tool is defined, the step $\lambda^H = \lambda$ points back to
    the proof above (this is where the first half is used), and the existing sentence
    "The second half of the theorem is proved above for distinct eigenvalues" becomes the
    lead-in. Keep it short: numbered panels of 5 or 6 steps. The post already proves the
    same result for real symmetric matrices with transposes; what is new is the complex
    version and its use of real $\lambda$.
  - One sentence after the Hermitian proof joining the pieces (no new box: the theorem
    box, "Eigenvectors of different eigenvalues are independent" and "What to remember"
    already say it in parts): $n$ distinct eigenvalues give $n$ perpendicular non-zero
    eigenvectors, which are independent and form a basis of $\mathbb{R}^n$, and dividing
    each by its length makes the basis orthonormal.
  - The last paragraph of "Why the eigenvalues are real" can stay: the repeated-eigenvalue
    case is still not proved in class.
- Corrections: the notebook's summary first read "eigenvectors ... are real and
  eigenvalues of different eigenvalues are orthogonal"; it should read eigenvalues are
  real and eigenvectors are orthogonal. $(\mu - \lambda)\, x^H y$ equals the number 0
  (written $\bar 0$ on the page). "Distinct" was said once for "orthogonal". The two
  multiplicities were said to be "generally equal": they are always equal for a symmetric
  matrix, and for a general matrix the geometric is at most the algebraic (post 04 says
  so already; no change needed there).

### 03-trace-eigenvalues-and-eigenvectors.md

- R6 00:14:25 to 00:16:29 (including the deck slide shown at 00:16:29).
- What is already there: the $2 \times 2$ case, $\lambda_1 + \lambda_2 =
  \operatorname{tr} A$ and $\lambda_1\lambda_2 = \det A$, from the quadratic.
- What to add, after "The 2 by 2 case": the same two facts for any $n \times n$ matrix,
  $\operatorname{tr} A = \sum_{i=1}^n a_{ii} = \sum_{i=1}^n \lambda_i$ and $\det A =
  \prod_{i=1}^n \lambda_i$ ($\prod$ means a product, as $\sum$ means a sum). The reason
  from the deck, as two short steps: $\det(A - \lambda I) = \prod_{i=1}^n (\lambda_i -
  \lambda)$; putting $\lambda = 0$ gives $\det A = \prod \lambda_i$; the coefficient of
  $\lambda^{n-1}$ is $(-1)^{n-1}\sum \lambda_i$ from the product and $(-1)^{n-1}\sum
  a_{ii}$ from expanding the determinant, so the sums agree. Added: the eigenvalues are
  counted with their multiplicity, and complex ones are included. Checks: $\begin{bmatrix}
  2 & 1 \\ 1 & 2 \end{bmatrix}$ has eigenvalues 3 and 1, trace $4 = 3 + 1$, determinant
  $3 = 3 \times 1$; the $3 \times 3$ matrix of post 04 has eigenvalues 10, 1, 1, trace
  $12$, determinant $10$ (post 04 already uses these as checks: link to them).
- Post 04 already states the general fact without a reason (its sentence that the
  eigenvalues of any square matrix, counted as often as they repeat, add up to the trace
  and multiply to the determinant). That sentence gains a link back to post 03 for the
  reason.
- A line to add to "What to remember": trace is the sum, determinant the product, of the
  eigenvalues, for every square matrix.

### Other posts

- 04: no addition from R6 beyond the back link above. 01: no addition; its one-line naming of the Cholesky decomposition
  gains a link forward to post 06.

## 06-the-cholesky-decomposition.md: "[Draft] The Cholesky decomposition: A = LLᵀ"

- R6 00:16:29 to 00:31:18. The deck Lecture_5.pdf was on screen for a moment at 00:17:12 and
  00:27:50 (the matrix approximation and spectral norm pages); nothing from it was taught
  here (it is taught in week-05 post 05).
- Headings:
  - What it is: a square matrix that is symmetric ($A^\top = A$) and positive definite
    ($x^\top A x > 0$ for every non-zero $x$) can be written $A = LL^\top$, with $L$ lower
    triangular and positive on its diagonal. Like $6 = 2 \times 3$ for numbers (post 01
    has this analogy; remind in one line). Before starting, check both conditions.
  - Worked $2 \times 2$: $A = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}$.
    Step 1, symmetry: $A^\top = A$.
    Step 2, positive definite: $x = (a, b)$, $x^\top A x = 2a^2 + 6ab + 5b^2$, split as
    $(a^2 + 2ab + b^2) + (a^2 + 4ab + 4b^2) = (a + b)^2 + (a + 2b)^2$, a sum of squares,
    never negative; and 0 only when $a + b = 0$ and $a + 2b = 0$, that is $a = b = 0$, so
    strictly positive for $x \ne 0$ (the strict step is added).
    Step 3, set up $L = \begin{bmatrix} l_{11} & 0 \\ l_{21} & l_{22} \end{bmatrix}$ and
    multiply: $LL^\top = \begin{bmatrix} l_{11}^2 & l_{11}l_{21} \\ l_{21}l_{11} &
    l_{21}^2 + l_{22}^2 \end{bmatrix}$.
    Step 4, compare entries: $l_{11} = \sqrt2$; $l_{21} = 3/\sqrt2$; $l_{22}^2 = 5 -
    \tfrac92 = \tfrac12$, $l_{22} = 1/\sqrt2$. Only three comparisons are needed because the
    (1,2) and (2,1) entries say the same thing.
    Check by multiplying back: $\sqrt2 \cdot \sqrt2 = 2$, $\sqrt2 \cdot 3/\sqrt2 = 3$,
    $\tfrac92 + \tfrac12 = 5$.
  - The $3 \times 3$ pattern: six unknowns, so six comparisons, not nine. The formulas, in
    the order they are found (column by column): $l_{11} = \sqrt{a_{11}}$, $l_{21} =
    a_{21}/l_{11}$, $l_{31} = a_{31}/l_{11}$, $l_{22} = \sqrt{a_{22} - l_{21}^2}$, $l_{32} =
    (a_{32} - l_{31}l_{21})/l_{22}$, $l_{33} = \sqrt{a_{33} - l_{31}^2 - l_{32}^2}$. The kept
    question (00:29:30): comparing entries is easier than remembering the formulas; the
    post says both give the same equations, and the formulas are only the comparisons
    solved in order.
  - Worked practice problem (set in class, not solved there; the solution is added): $A =
    \begin{bmatrix} 25 & 15 & 5 \\ 15 & 13 & 11 \\ 5 & 11 & 21 \end{bmatrix}$. $l_{11} = 5$,
    $l_{21} = 3$, $l_{31} = 1$, $l_{22} = \sqrt{13 - 9} = 2$, $l_{32} = (11 - 3)/2 = 4$,
    $l_{33} = \sqrt{21 - 1 - 16} = 2$; $L = \begin{bmatrix} 5 & 0 & 0 \\ 3 & 2 & 0 \\ 1 & 4
    & 2 \end{bmatrix}$, and $LL^\top = A$. The reader works it first, answer behind a tap.
  - Added, the fastest test for positive definite at $3 \times 3$: completing squares in
    three variables is slow. Run the decomposition: if every number under a square root
    is positive, the matrix is positive definite, and the work is already done. One-line
    check on the practice matrix: the leading minors $25$, $25 \cdot 13 - 15^2 = 100$ and
    $\det A = (5 \cdot 2 \cdot 2)^2 = 400$ are all positive.
  - Added, where it breaks: $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ is symmetric
    but not positive definite (eigenvalues 3 and $-1$); the steps give $l_{11} = 1$,
    $l_{21} = 2$, $l_{22}^2 = 1 - 4 = -3$, with no real square root. Reason: shows why both
    conditions are checked first.
  - Added, why the diagonal is taken positive: with that choice $L$ is unique.
  - Where it is used: the lecture said such decompositions are used in machine learning
    and data science. Added, two concrete uses: solving $Ax = b$ as $Ly = b$ (forward
    substitution) then $L^\top x = y$ (back substitution), about half the work of $LU$
    (link week 3 post 07); and drawing random samples with a given covariance matrix,
    which must be symmetric positive definite for this (a semi-definite one needs a
    variant of the method), by multiplying independent samples by $L$.
- Visuals: step panels for the $2 \times 2$ example with the reason on each; a grid
  figure of $LL^\top$ for $3 \times 3$, each entry coloured by the step that fixes it and
  numbered in solving order (only the lower half used); side by side, the contour lines
  of $2a^2 + 6ab + 5b^2$ (closed ellipses around the origin, a bowl) and of $a^2 + 4ab +
  b^2$ for $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ (a saddle), so "positive
  definite" is seen as a bowl.
- Kept questions: 00:29:30 (above). The exam question at 00:29:54 goes to the course notes.
- Corrections: positive definite is $x^\top A x > 0$ for every non-zero $x$ (said as $\ge
  0$, which is semi-definite). The theorem needs $A$ square, symmetric and positive
  definite, not "any square matrix".
- Links: post 01 (Cholesky named, the prime-factor analogy), week 3 post 02 (symmetric,
  positive definite), week 3 post 07 (LU, forward and back substitution), week 1 post 05
  (lower triangular); forward to week-05 post 01.

## Course notes (week page), from R6

- The extra class planned for the evening of 29 Nov (7 to 9 pm) was not held: the
  instructor had mailed the organisers about the Sunday evening class the students asked
  for, and they replied that a class cannot be held on the same day (R6 00:37:24 to
  00:37:42, raw captions part 3). The student's remark just before it (00:37:14, the
  assignment asked about diagonal matrices before they were taught) is in the week-05
  course notes.
- In the exam only problems are asked, not proofs of theorems (R6 00:29:54); the week
  page already says "Proofs are not asked", so this needs no second line. 3 by 3 matrices are the
  usual size for Cholesky (00:30:17); for the quiz, knowing the formulas is enough, though
  comparing entries is easier (00:28:43).
- The Session 4 notebook (the end of lecture 4) was shared on Teams on 6 Dec (R6
  02:07:16, in the lecture 6 stretch).
- Lecture 4 ends at R6 00:31:18.

Instructions for the writer (week page `index.md` and `terms.md`; do not edit them from
this map, only when the posts are updated):

- Opening sentence "taught on 22 November and the morning of 29 November": add "and
  6 December (the end of the lecture)".
- The description and the "By the end of the week" list gain the Cholesky decomposition
  and the trace and determinant facts for any square matrix.
- "Coming next": the end of lecture 4 is in the 6 Dec recording (post 06 and the
  additions to 03 and 05); lecture 5 is in week 5. Drop the sentence about the extra class.
- "To check", open questions: drop the item about the missing extra class recording.
- Course notes: replace "The extra class was held on 29 November, 7 to 9 pm, to finish
  lecture 4 and cover lecture 5" with the not-held note above.
- "Added beyond the class": the item saying Cholesky was "named in one line, since class
  only listed it" no longer holds; Cholesky is now taught (post 06).
- `sources/library/ai-ml-course/terms.md`: the row "Cholesky decomposition ... Named only
  so far" points to post 06 once it is written.
- `lecture-plan.md`'s last paragraph (the extra class "is not in the sources") should say
  it was not held.

## Shared terms, from R6

| Term | Defined in |
| --- | --- |
| Cholesky decomposition (named in 01, taught here), Cholesky factor, leading principal minor (added) | 06 |
| product symbol $\prod$ | 03 (addition) |
| reminders: symmetric, positive definite (week 3 post 02); lower triangular (week 1 post 05); forward and back substitution (week 3 post 07, week 1 post 06); conjugate transpose, Hermitian (05) | linked |

## Needs the owner, from R6

- The extra class of 29 Nov was not held (R6 00:37:24, raw captions part 3), so nothing
  is missing for lecture 4. Please confirm.
- The date for post 06: these posts use 2026-11-22. Recommendation: 2026-12-06, the day it
  was taught, as the week-05 posts do.
- The two additions change published posts (03 and 05): they go through the usual check
  and fix before the posts are updated.
