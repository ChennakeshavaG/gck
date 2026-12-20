# Topic map: MFML lecture 5 (posts in week-05)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/`
Date for the posts: 2026-12-06 (the day lecture 5 was taught).

Sources (see `../../lecture-plan.md`):

- `week-06/working_folder/transcript.md` from 00:31:18 (Lecture 5 begins: "if a matrix is
  not symmetric and positive definite, can it still be decomposed?") to 01:47:39, the end of the spectral norm example (R6 below). The recording first finishes lecture
  4 (R6 00:00:08 to 00:31:18, mapped at the end of `week-04/working_folder/topic-map.md`)
  and goes on to a course roadmap and lecture 6 from 01:47:39 (both mapped in
  `week-06/working_folder/topic-map.md`).
- What the screen showed (the Session 5 notebook, pages 1 to 7; the deck Lecture_5.pdf,
  pages 2, 6, 11, 18, 20, 23, 24, 27 to 29; the handwritten files "Matrix Approximation" and
  "Spectral Norm"; a one-page figure of an image rebuilt at ranks 1 to 5) is read from the
  video in the transcript's `[on screen: ...]` lines. The deck and notebook files themselves
  are not in the sources; the posts are written from the recording.

Every worked number below was recomputed (Python, exact fractions where possible). Ranges
join without holes from 00:31:18 to 01:47:39. Times with nothing taught, inside post 04's
range: R6 01:20:37 to 01:21:13, a search through files for a saved solution. A short
exchange about a rescheduled class (R6 00:37:16 to 00:37:46) was cut when the transcript
was cleaned; the raw captions (`week-06/working_folder/transcript-parts/part-3.txt`) hold
it, and it goes to the course notes (the extra class of 29 Nov was not held).

Revised 2026-12-20 after the map check (`checks/map-check.md`): the cut exchange placed
in the course notes; four corrections added to posts 03 and 05; one reason added to post
04's "other route"; a course-note timestamp fixed; the lecture boundaries settled.

## 01-diagonal-matrices-and-diagonalization.md: "[Draft] Diagonal matrices, and when a matrix can be made diagonal"

- R6 00:31:18 to 00:47:04.
- Headings:
  - Why decompose further: the Cholesky decomposition (week 4 post 06) needs a symmetric
    positive definite matrix; what about any square matrix, and later any rectangular
    one? The two decompositions of this lecture: the eigendecomposition and the singular
    value decomposition (SVD).
  - Triangular matrices, recalled and refined (week 1 post 05 defined lower and upper
    triangular): lower triangular $\begin{bmatrix} a & 0 & 0 \\ b & c & 0 \\ d & e & f
    \end{bmatrix}$; a zero on the diagonal does not stop it being lower triangular
    ($\begin{bmatrix} a & 0 & 0 \\ b & 0 & 0 \\ c & d & e \end{bmatrix}$), only the
    entries above the diagonal matter; strictly lower triangular (diagonal also zero);
    unit lower triangular (every diagonal entry 1); the same three words for upper
    triangular.
  - Diagonal matrices: square, both lower and upper triangular, so only the diagonal
    survives; the general $\operatorname{diag}(a_1, \dots, a_n)$ and the $2 \times 2$
    $\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}$; four kinds by the signs of the
    diagonal: all positive, all non-negative, all negative, all non-positive, named with
    the standard words positive definite, positive semi-definite, negative definite,
    negative semi-definite (link week 3 post 02: for a diagonal matrix, $x^\top D x =
    \sum d_i x_i^2$, so the signs of the diagonal decide it; that link is added).
  - Why diagonal matrices are easy, on $D = \operatorname{diag}(a, b, c)$: determinant
    $abc$ (week 4 post 02, triangular rule); inverse $\operatorname{diag}(1/a, 1/b, 1/c)$
    when no entry is 0; powers $D^k = \operatorname{diag}(a^k, b^k, c^k)$; storage: $n$
    numbers instead of $n^2$, written $\operatorname{diag}(a, b, c)$ with the size. An
    analogy that fits the reader: storing only the non-zero entries is what a sparse
    array or a map from index to value does.
  - The wish: turn $A$ into a diagonal $D$. Definition: square $A \in \mathbb{R}^{n
    \times n}$ is diagonalizable if there are an invertible $P$ and a diagonal $D$ with
    $D = P^{-1} A P$. Rearranged step by step: multiply on the left by $P$ to get $PD =
    AP$, then on the right by $P^{-1}$ to get $A = PDP^{-1}$.
  - Reading $AP = PD$ column by column: $P = [p_1 \cdots p_n]$, $D =
    \operatorname{diag}(\lambda_1, \dots, \lambda_n)$, so $[Ap_1 \cdots Ap_n] =
    [\lambda_1 p_1 \cdots \lambda_n p_n]$ and $Ap_i = \lambda_i p_i$: the columns of $P$
    are eigenvectors and the diagonal of $D$ holds their eigenvalues (week 4 post 03).
    The question put to the class here ("where have you seen $Ax = \lambda x$?") is the
    natural next thought in the text.
  - A worked check: $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$, $P =
    \begin{bmatrix} -2 & 1 \\ 1 & 1 \end{bmatrix}$. $\det P = -3$, $P^{-1} =
    \begin{bmatrix} -1/3 & 1/3 \\ 1/3 & 2/3 \end{bmatrix}$, $AP = \begin{bmatrix} 2 & 5
    \\ -1 & 5 \end{bmatrix}$, $P^{-1}AP = \begin{bmatrix} -1 & 0 \\ 0 & 5 \end{bmatrix}$.
    The working is added (the lecture gave only the result), with the check that the
    columns of $P$ are eigenvectors: $A(-2, 1) = (2, -1) = -1 \cdot (-2, 1)$, $A(1, 1) =
    (5, 5)$; trace $4 = -1 + 5$, determinant $-5 = (-1)(5)$. In practice $P$ is not given:
    it is found, which is the next post.
  - Added: when a matrix is diagonalizable. Exactly when it has $n$ independent
    eigenvectors, because $P$ must be invertible. The defective matrix $\begin{bmatrix}
    1 & 1 \\ 0 & 1 \end{bmatrix}$ of week 4 post 04 has one, so it cannot be
    diagonalized; $n$ distinct eigenvalues are enough (week 4 post 05). Reason: the
    reader would otherwise not know when the procedure of post 02 fails.
  - Added: similar matrices. $A$ and $B = P^{-1}AP$ are called similar; they have the
    same eigenvalues, trace and determinant ($\det(P^{-1}AP) = \det A$). A diagonalizable
    matrix is similar to the diagonal matrix of its eigenvalues. Reason: the course's
    list for lecture 4 includes "diagonalization of matrices and similarity", and the
    word was never said in class. A one-line check on the worked example: $A$ and
    $\operatorname{diag}(-1, 5)$ share trace 4 and determinant $-5$.
- Visuals: a row of five small grids (lower, strictly lower, unit lower, upper, diagonal)
  with the forced zeros greyed and the forced 1s marked; a side-by-side of $D^5$ (each
  entry to the fifth power) against $A^5$ (four full multiplications); a column picture of
  $AP = PD$, $A$ acting on each column of $P$ gives the same column scaled by
  $\lambda_i$; a demo: drag the two columns of $P$ for $A = \begin{bmatrix} 1 & 4 \\ 2 & 3
  \end{bmatrix}$ and watch $P^{-1}AP$ live; its off-diagonal entries reach 0 only when
  both columns lie on the eigenvector lines through $(-2, 1)$ and $(1, 1)$, which are
  drawn (a strip shows the off-diagonal size).
- Kept questions: the class question at 00:45:55 (woven in, above). The student's remark at
  00:37:14 about a diagonal-matrix question in the assignment goes to the course notes.
- Corrections: strictly lower triangular needs only zeros on and above the diagonal; the
  extra condition "at least one entry below is non-zero" is not part of the definition.
  The four sign kinds use the standard names; "semi-positive" in the usual sense allows
  all entries non-negative, with or without a zero. The inverse of $D$ exists only when
  every diagonal entry is non-zero. The rearranged form is $AP = PD$, not $DP$.
- Links: week 1 post 05 (triangular and diagonal named), week 1 post 11 (inverse),
  week 4 post 01 (matrix decomposition), week 4 post 02 (triangular determinant),
  week 4 post 03 (eigenvalues), week 4 post 04 (defective matrix), week 4 post 06
  (Cholesky), week 3 post 02 (positive definite).

## 02-the-eigendecomposition.md: "[Draft] The eigendecomposition: A = PDP⁻¹ worked by hand"

- R6 00:47:04 to 01:03:23.
- Headings:
  - The working procedure, as numbered steps. I: find the eigenvalues and eigenvectors.
    II: build $P$ with the eigenvectors as columns, in the same order as the eigenvalues
    in $D$ (largest first, as week 4 post 03 asked); find $P^{-1}$; $D =
    \operatorname{diag}(\lambda_1, \dots, \lambda_n)$. III: $A = PDP^{-1}$, or
    equivalently $D = P^{-1}AP$.
  - Kept question (00:51:48): is $P$ given in a problem or found? Found, from the
    eigenvectors, and $P^{-1}$ is found too.
  - Worked problem: $A = \tfrac12 \begin{bmatrix} 5 & -2 \\ -2 & 5 \end{bmatrix} =
    \begin{bmatrix} 2.5 & -1 \\ -1 & 2.5 \end{bmatrix}$ (either form may be given).
    Shortest route first: $|A - \lambda I| = (2.5 - \lambda)^2 - 1 = 0$, so $2.5 -
    \lambda = \pm 1$ (why both signs: $a^2 = 4$ gives $a = \pm 2$), $\lambda = 3.5,
    1.5$; one-line check: trace $5 = 3.5 + 1.5$, determinant $6.25 - 1 = 5.25 = 3.5
    \times 1.5$.
  - $D = \operatorname{diag}(3.5, 1.5)$. The class answer "$2.5 - \lambda$" is the
    natural wrong first guess: $D$ holds only the eigenvalues, zeros elsewhere.
  - Eigenvectors, worked (the class was asked to try; the working is added): $A - 3.5I =
    \begin{bmatrix} -1 & -1 \\ -1 & -1 \end{bmatrix}$ gives $x_1 + x_2 = 0$, unit vector
    $p_1 = (-1, 1)/\sqrt2$; $A - 1.5I = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$
    gives $x_1 = x_2$, $p_2 = (1, 1)/\sqrt2$. Perpendicular, as the spectral theorem says
    for a symmetric matrix.
  - $P = \tfrac{1}{\sqrt2}\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}$, $\det P = -1$.
  - $P^{-1}$ by the adjugate: $P^{-1} = \operatorname{adj}(P)/\det P$, where the adjugate
    is the transpose of the matrix of cofactors (cofactors from week 4 post 01). For a
    $2 \times 2$ matrix this is the shortcut "swap the diagonal, negate the other two,
    divide by the determinant" (added, as the fastest route; Gauss-Jordan of week 1 post
    11 is the backup). Cofactors $\tfrac{1}{\sqrt2}, -\tfrac{1}{\sqrt2},
    -\tfrac{1}{\sqrt2}, -\tfrac{1}{\sqrt2}$; result $P^{-1} = P$.
  - Why $P^{-1} = P$ here (added): the columns of $P$ are orthonormal, so $P^{-1} =
    P^\top$ (week 3 post 05), and this always happens for a symmetric $A$ with unit
    eigenvectors. Only $P^\top = P$ is special to this example ($P$ is itself symmetric,
    a reflection). So for symmetric $A$: $A = PDP^\top$, no inverse to compute.
  - Writing out $A = PDP^{-1}$ and multiplying back: $PD = \tfrac{1}{\sqrt2}
    \begin{bmatrix} -3.5 & 1.5 \\ 3.5 & 1.5 \end{bmatrix}$, $PDP^{-1} = \tfrac12
    \begin{bmatrix} 5 & -2 \\ -2 & 5 \end{bmatrix} = A$.
  - What the decomposition buys. Determinant: $\det A = \det P \det D \det P^{-1} = \det
    D = 3.5 \times 1.5 = 5.25$ (matches $2.5^2 - 1$). Powers: $A^2 = PD(P^{-1}P)DP^{-1} =
    PD^2P^{-1}$, and $A^k = PD^kP^{-1}$; numeric check added: $A^2 = \begin{bmatrix}
    7.25 & -5 \\ -5 & 7.25 \end{bmatrix}$ both ways. Cost: $A^k$ by repeated
    multiplication is $k - 1$ full products of $n \times n$ matrices, while $D^k$ is $n$
    single powers; with large data the saving is large.
  - Symmetric matrices are always diagonalizable, straight from the spectral theorem
    (week 4 post 05): real eigenvalues, and an orthonormal basis of eigenvectors, so $P$
    can be taken orthogonal. The deck's example of a symmetric matrix,
    $\begin{bmatrix} -2 & 1 \\ 1 & 1 \end{bmatrix}$, is named. The preview
    $A = Q\Lambda Q^\top$ in week 4 post 05 is the same statement with other letters;
    say so and link back.
- Visuals: step panels for the whole worked problem (eigenvalues, $D$, each eigenvector,
  $P$, $P^{-1}$, the product); a figure of $A = PDP^\top$ as reflect (or turn), stretch by
  3.5 along $(-1, 1)$ and 1.5 along $(1, 1)$, reflect back, on the unit circle, the
  circle becoming an ellipse; a demo: a slider for $k$ showing the unit circle under
  $A^k = PD^kP^{-1}$, the ellipse lengthening along $(-1, 1)$ (ratio $(3.5/1.5)^k$), so the
  largest eigenvalue's direction takes over; this prepares the spectral norm in post 05.
- Kept questions: 00:51:48 (above). The class answer at 00:55:52 is woven in.
- Corrections: the order is $A = PDP^{-1}$ (once said as $P^{-1}DP$). The first factor
  written on the board at 00:59:11 was $\tfrac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1
  \end{bmatrix}$, which is not $P$; with it the product gives $\begin{bmatrix} -2.5 & 1
  \\ -1 & 2.5 \end{bmatrix}$, not $A$; the first factor is $P$. $P^{-1} = P$ is not luck:
  $P$ is orthogonal and here also symmetric.
- Links: week 4 post 03 (procedure), week 4 post 01 (cofactors), week 4 post 05
  (spectral theorem and the preview), week 3 post 05 (orthogonal matrix), week 1 post 11
  (inverse), post 01.

## 03-the-singular-value-decomposition.md: "[Draft] The singular value decomposition: a factorisation for any matrix"

- R6 01:03:23 to 01:18:47.
- Headings:
  - The limit of the eigendecomposition: square only, and only with $n$ independent
    eigenvectors. The SVD works for any matrix, square or rectangular.
  - $A$ is $m \times n$; $A^\top$ is $n \times m$ (the class answered this); $AA^\top$ is
    $m \times m$ and $A^\top A$ is $n \times n$; both symmetric, $(AA^\top)^\top =
    (A^\top)^\top A^\top = AA^\top$.
  - Added: both are positive semi-definite, $x^\top A^\top A x = \|Ax\|^2 \ge 0$, so
    their eigenvalues are never negative and have real square roots; and $AA^\top$ and
    $A^\top A$ share their non-zero eigenvalues. Reason: the square roots below need the
    first, and post 05's check of $AA^\top$ against $A^\top A$ needs the second.
  - The form $A_{m \times n} = U_{m \times m}\,\Sigma_{m \times n}\,V^\top_{n \times n}$,
    the sizes forced by the multiplication. $U$: orthogonal, its columns (the left
    singular vectors) are eigenvectors of $AA^\top$. $V$: orthogonal, its columns (the
    right singular vectors) are eigenvectors of $A^\top A$. $\Sigma$: the shape of $A$,
    with $\sigma_i = \sqrt{\lambda_i}$ on the diagonal, the singular values, in
    decreasing order, $\lambda_i$ the eigenvalues of $A^\top A$. Memory aid from the
    lecture: the rows of $A$ give the size of $U$, the columns give the size of $V$.
  - Rank $r = \operatorname{rank} A \le \min(m, n)$; there are $r$ positive singular
    values.
  - The letter $\sigma$ and standard deviation: a pointer to principal component
    analysis (PCA), taught in lecture 11. In PCA the eigenvalues of the covariance matrix
    are variances along the main directions, and their square roots are standard
    deviations; for a centred data matrix $X$ with $N$ rows, $\sigma_i^2/(N-1)$ is that
    variance. For a general $A$ it is only a way to remember the letter. Link the ML
    posts that named PCA and standard deviation.
  - The shape of $\Sigma$, two examples: $A$ is $2 \times 4$, $\Sigma =
    \begin{bmatrix} \sigma_1 & 0 & 0 & 0 \\ 0 & \sigma_2 & 0 & 0 \end{bmatrix}$ (zero
    columns pad it); $A$ is $4 \times 3$, $\Sigma$ has $\sigma_1, \sigma_2, \sigma_3$ and a
    row of zeros. If the rank is smaller, the trailing diagonal entries are 0 too.
  - The order of work: find $V$ first from the eigenvectors of $A^\top A$ (written as
    rows they give $V^\top$); then each column of $U$ from $u_i = \tfrac{1}{\sigma_i} A
    v_i$, for every $\sigma_i > 0$.
  - Added, why the formula works: $AV = U\Sigma$ read column by column gives $Av_i =
    \sigma_i u_i$ (the same column trick as post 01); $\|Av_i\|^2 = v_i^\top A^\top A v_i
    = \lambda_i$, so dividing by $\sigma_i = \sqrt{\lambda_i}$ gives a unit vector, and
    $u_i^\top u_j = v_i^\top A^\top A v_j/(\sigma_i\sigma_j) = 0$ for $i \ne j$. When $r <
    m$, the remaining columns of $U$ are any unit vectors that complete an orthonormal
    set (Gram-Schmidt, week 3 post 06).
  - Added, the picture: $V^\top$ turns, $\Sigma$ stretches each axis by $\sigma_i$ (and
    moves between $\mathbb{R}^n$ and $\mathbb{R}^m$), $U$ turns again. The unit circle
    becomes an ellipse whose semi-axes are $\sigma_1 u_1$ and $\sigma_2 u_2$, reached
    from $v_1$ and $v_2$. Reason: the reader learns from pictures, and post 05's spectral
    norm is the longest semi-axis.
- Visuals: the shapes drawn as blocks for a tall and a wide $A$ ($4 \times 3$ and
  $2 \times 4$) with the zero padding of $\Sigma$ greyed; a demo: edit the four entries of
  a $2 \times 2$ matrix (start at $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$) and see
  the unit circle with $v_1, v_2$ on the left and the ellipse with $\sigma_1 u_1, \sigma_2
  u_2$ on the right, the values of $\sigma_1, \sigma_2$ printed; a three-panel figure
  "turn, stretch, turn" for the same matrix.
- Kept questions: none from students; the class answer on the size of $A^\top$ is woven
  in.
- Corrections: "singular matrix of $AA^\top$" means the matrix of singular vectors; a
  singular matrix is one with determinant 0, so the post says "the matrix of left (right)
  singular vectors". $U$ comes from $AA^\top$ and $V$ from $A^\top A$ (the spoken words mixed
  them once). The rank is at most $\min(m, n)$, not smaller than both. The two $\Sigma$
  examples assume full rank. $\sigma$ as standard deviation holds in PCA, not for a
  general matrix. The board defines $\Sigma_{ii} = \sigma_i > 0$ (01:11:47) and says only
  the values $\sigma_i > 0$ are taken (01:13:50): the diagonal entries are $\sigma_i \ge
  0$, and the first $r$ are positive (zeros appear when the rank is below $\min(m, n)$).
  The note at 01:17:10 gives $u_i = \tfrac{1}{\sigma_i} A v_i$ for $i = 1, \dots, m$; it
  holds only for $\sigma_i > 0$, that is $i \le r$ (the headings already say so; the post
  states it on purpose). The board writes $\sigma_{11}, \sigma_{22}, \sigma_{33}$ for
  $\sigma_1, \sigma_2, \sigma_3$ (01:13:50); the post uses one index.
- Links: post 01 and post 02; week 4 post 05 (spectral theorem: why $A^\top A$ has an
  orthonormal eigenbasis); week 3 post 05 (orthogonal matrix); week 3 post 06
  (Gram-Schmidt); week 1 post 07 (rank); ML week 3 post 04 (standard deviation) and post
  07 (PCA named).

## 04-computing-an-svd-by-hand.md: "[Draft] Computing an SVD by hand: a 2 by 3 example"

- R6 01:18:47 to 01:32:08.
- Headings:
  - The problem: $A = \begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix}$, so $U$ is
    $2 \times 2$, $\Sigma$ is $2 \times 3$, $V$ is $3 \times 3$.
  - Step 1, $A^\top A$: $A^\top = \begin{bmatrix} 1 & -2 \\ 0 & 1 \\ 1 & 0
    \end{bmatrix}$, $A^\top A = \begin{bmatrix} 5 & -2 & 1 \\ -2 & 1 & 0 \\ 1 & 0 & 1
    \end{bmatrix}$, symmetric. Added: each entry is the dot product of two columns of
    $A$ ($c_1 \cdot c_1 = 5$, $c_1 \cdot c_2 = -2$, ...), the quick way to fill it. The
    kept question (01:23:03, how $A^\top A$ was obtained) sits here, with the reason for
    starting from $A^\top A$: $V$ first, then $U$ by the formula.
  - Why $A^\top A$ and not $AA^\top$ for $V$: $V$ is $n \times n$, here $3 \times 3$.
  - Step 2, eigenvalues: $|A^\top A - \lambda I| = 0$. The expansion was not shown in
    class; it is added: along the third column, $(1 - \lambda)\,\lambda\,(\lambda - 6)$,
    so $\lambda = 6, 1, 0$. Checks: trace $7 = 6 + 1 + 0$; $\det A^\top A = 0$ matches the
    zero eigenvalue. Decreasing order is compulsory. $\sigma_1 = \sqrt6$, $\sigma_2 = 1$,
    $\sigma_3 = 0$; the zero is not used for $U$ (the formula would divide by 0).
  - Step 3, eigenvectors and $V$, each worked (added; the class was given the results):
    $A^\top A - 6I$ sends $(5, -2, 1)$ to 0, length $\sqrt{30}$; $A^\top A - I$ forces
    $x_1 = 0$, $x_3 = 2x_2$, so $(0, 1, 2)$, length $\sqrt5$; $A^\top A$ sends $(-1, -2,
    1)$ to 0, length $\sqrt6$. $V = \begin{bmatrix} 5/\sqrt{30} & 0 & -1/\sqrt6 \\
    -2/\sqrt{30} & 1/\sqrt5 & -2/\sqrt6 \\ 1/\sqrt{30} & 2/\sqrt5 & 1/\sqrt6
    \end{bmatrix}$. Note that $v_3$ spans the null space of $A$ (week 2 post 03): it is the
    direction $A$ flattens to 0.
  - Step 4, $\Sigma = \begin{bmatrix} \sqrt6 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$.
  - Step 5, $U$: $u_1 = \tfrac{1}{\sqrt6} A v_1 = \tfrac{1}{\sqrt6}(6, -12)/\sqrt{30}$;
    simplify with $\sqrt{30} = \sqrt6\sqrt5$ and $6 = \sqrt6\sqrt6$ to $(1, -2)/\sqrt5$;
    $u_2 = A v_2 = (2, 1)/\sqrt5$. $U = \tfrac{1}{\sqrt5}\begin{bmatrix} 1 & 2 \\ -2 & 1
    \end{bmatrix}$.
  - Checks: $u_1 \cdot u_2 = \tfrac25 - \tfrac25 = 0$; $v_1 \cdot v_3 = (-5 + 4 + 1)/\sqrt{180}
    = 0$; for a square matrix with orthonormal columns the rows are orthonormal too.
    Then multiply $U\Sigma V^\top$ back to $A$ (added: one entry worked, $a_{11} =
    \tfrac{\sqrt6}{\sqrt5}\cdot\tfrac{5}{\sqrt{30}} = 1$, the rest as a "try it").
  - Added, the other route: with a wide matrix, $AA^\top = \begin{bmatrix} 2 & -2 \\ -2 &
    5 \end{bmatrix}$ is only $2 \times 2$, with the same non-zero eigenvalues ($\lambda^2 -
    7\lambda + 6 = 0$, so 6 and 1). One can find $U$ from it, then $v_i = \tfrac{1}{\sigma_i}
    A^\top u_i$ (gives $(5, -2, 1)/\sqrt{30}$ and $(0, 1, 2)/\sqrt5$), and $v_3$ from the
    null space of $A$ ($x_1 + x_3 = 0$, $x_2 = 2x_1$). Both routes give the same
    factors. What goes wrong is mixing them: eigenvectors of $AA^\top$ put into $V$.
    One more reason, in one sentence: if $U$ is taken from the eigenvectors of
    $AA^\top$ and $V$ from those of $A^\top A$ separately, their signs can disagree (each
    eigenvector is fixed only up to sign), and $U\Sigma V^\top$ then fails to give $A$;
    so one factor is always derived from the other ($u_i = Av_i/\sigma_i$ or $v_i =
    A^\top u_i/\sigma_i$). This is the honest reason behind the course's "work from
    $A^\top A$". See Needs the owner on whether to show this route.
- Visuals: step panels, one per step, with the reason on each; a block figure $2 \times 3
  = (2 \times 2)(2 \times 3)(3 \times 3)$ with the zero column of $\Sigma$ greyed and the
  third column of $V$ labelled "sent to 0 by $A$"; a small figure of $A^\top A$ as a grid
  of column dot products.
- Kept questions: 01:23:03 (above).
- Corrections: the third singular value was labelled $\sigma_2 = \sqrt0$ on the board; it
  is $\sigma_3$. "$A$ is $m \times m$" was corrected in class to the $2 \times 3$ sizes.
  "Any two rows of $V$" was said for columns; both hold. The remark that a negative
  eigenvalue would give a complex root cannot arise: $A^\top A$ has no negative
  eigenvalues. Working with $AA^\top$ is not wrong in itself; putting its eigenvectors
  into $V$ is.
- Links: post 03; week 4 post 04 (a 3 by 3 eigen problem); week 4 post 03; week 2 post
  03 (null space).

## 05-low-rank-approximation-and-the-spectral-norm.md: "[Draft] Low-rank approximation and the spectral norm"

- R6 01:32:08 to 01:47:39.
- Headings:
  - A picture as a matrix: a grey-scale image is a grid of numbers, 0 for black up to 255
    for white (8 bits, 256 levels); storing it in full takes $mn$ numbers. Link DNN week 7
    post 04 (grayscale, intensity).
  - Rebuilding an image from rank 1 up to rank 5: rank 1 is very blurred, rank 2 shows the
    large dark shapes, rank 5 lets the objects be recognised. Added: the storage count, a
    rank-$k$ version needs $k(m + n + 1)$ numbers; for a $1000 \times 1000$ image at $k =
    50$ that is 100,050 numbers instead of 1,000,000.
  - Worked: the $2 \times 3$ matrix of post 04 as a sum of rank-one matrices. Only matching
    columns survive the product because $\Sigma$ is diagonal: $A = \sqrt6\, u_1 v_1^\top + 1
    \cdot u_2 v_2^\top = \tfrac15\begin{bmatrix} 1 \\ -2 \end{bmatrix}\begin{bmatrix} 5 &
    -2 & 1 \end{bmatrix} + \tfrac15\begin{bmatrix} 2 \\ 1 \end{bmatrix}\begin{bmatrix} 0 &
    1 & 2 \end{bmatrix} = \begin{bmatrix} 1 & -\tfrac25 & \tfrac15 \\ -2 & \tfrac45 &
    -\tfrac25 \end{bmatrix} + \begin{bmatrix} 0 & \tfrac25 & \tfrac45 \\ 0 & \tfrac15 &
    \tfrac25 \end{bmatrix}$, which adds back to $A$ (the factor $\sqrt6 \cdot
    \tfrac{1}{\sqrt5} \cdot \tfrac{1}{\sqrt{30}} = \tfrac15$). Each term has rank 1:
    $R_2 \to R_2 + 2R_1$ zeroes the first; the second's first row is twice its second.
    A column times a row is an outer product (link DNN week 7 post 02).
  - The general statement: rank $r$ gives $A = \sum_{i=1}^{r} \sigma_i u_i v_i^\top$;
    terms with $i \ne j$ vanish because $\Sigma$ is diagonal, terms past $r$ because
    $\sigma_i = 0$. Stopping at $k < r$ gives the rank-$k$ approximation $\hat A(k) =
    \sum_{i=1}^{k} \sigma_i u_i v_i^\top$. Measuring how far $\hat A(k)$ is from $A$ needs a
    norm for matrices.
  - The SVD beside the eigendecomposition: square only against any $m \times n$; left
    singular vectors are eigenvectors of $AA^\top$, right ones of $A^\top A$; non-zero
    singular values are square roots of the non-zero eigenvalues of $A^\top A$; the SVD
    always exists, the eigendecomposition only with a basis of eigenvectors; $U$ and $V$
    are orthonormal, $P$ need not be; both are three linear maps in a row; in the SVD the
    input and output spaces can differ in dimension, and $U$ and $V$ are generally not
    inverses of each other. The correspondence $P \to U$, $D \to \Sigma$, $P^{-1} \to
    V^\top$. A table. Added: for a symmetric matrix with non-negative eigenvalues the two
    are the same factorisation; post 02's matrix, eigenvalues 3.5 and 1.5, is an example.
  - The spectral norm: $\|A\|_2 = \max_{x \ne 0} \|Ax\|_2/\|x\|_2$, the largest stretch
    (link week 3 post 01 for the Euclidean norm, and DNN week 7 post 03, which uses the
    same norm for gradient flow). Theorem: it equals $\sigma_1$, the square root of the
    largest eigenvalue of $A^\top A$. Added, why: $\|Ax\|^2 = x^\top A^\top A x \le
    \lambda_1 \|x\|^2$, with equality at $x = v_1$; in the picture of post 03 it is the
    longest semi-axis of the ellipse.
  - Worked: $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$. $A^\top A =
    \begin{bmatrix} 10 & 14 \\ 14 & 20 \end{bmatrix}$; $(10 - \lambda)(20 - \lambda) - 196
    = \lambda^2 - 30\lambda + 4 = 0$; $\lambda = \tfrac{30 \pm \sqrt{884}}{2} = 15 \pm
    \sqrt{221}$, so $\lambda_1 = 29.86607$, $\lambda_2 = 0.13393$; $\sigma_1 = 5.4650$,
    $\sigma_2 = 0.36597$. $\|A\|_2 \approx 5.4650$. One-line checks: $\lambda_1 + \lambda_2
    = 30$ (trace), $\lambda_1\lambda_2 = 4$ (determinant), $\sigma_1\sigma_2 = 2 = |\det A|$.
    A brute-force check over all directions also gives 5.46499.
  - $A^\top A$ or $AA^\top$: the standard method uses $A^\top A$. For the norm alone
    $AA^\top = \begin{bmatrix} 5 & 11 \\ 11 & 25 \end{bmatrix}$ has the same trace 30 and
    determinant 4, so the same eigenvalues (post 03). The eigenvalues of $A$ itself,
    $(5 \pm \sqrt{33})/2 \approx 5.372, -0.372$, are a different thing and do not give
    the norm.
  - Added: power iteration, the "repeated application" mentioned beside the method:
    multiply a vector by $A^\top A$ again and again and it turns towards $v_1$ (post 02's
    demo showed the same with $A^k$). One sentence; it is how large matrices get their
    top singular value.
  - Added: the best low-rank approximation (Eckart-Young theorem). Among all matrices of
    rank at most $k$, $\hat A(k)$ is the closest to $A$ in the spectral norm, and the gap is
    $\|A - \hat A(k)\|_2 = \sigma_{k+1}$. Check on the $2 \times 3$ example: $A - \hat A(1)
    = \tfrac15\begin{bmatrix} 2 \\ 1 \end{bmatrix}\begin{bmatrix} 0 & 1 & 2 \end{bmatrix}$,
    whose spectral norm is $\tfrac15 \cdot \sqrt5 \cdot \sqrt5 = 1 = \sigma_2$. Reason: the
    course's list for lecture 5 names "the best low-rank approximation", and the lecture
    showed the approximation without saying why it is the best. Stated, not proved.
- Visuals: the rank-1 to rank-5 sequence redrawn as our own demo (the textbook figure
  shown in class is not copied): a small grey-scale image built in the page (for example
  a few shapes on a gradient, about $48 \times 64$ pixels), its SVD computed once, a slider
  for $k$ from 1 to full rank showing $\hat A(k)$, the numbers stored against $mn$, and the
  error $\sigma_{k+1}$; a figure of the two rank-one terms of the $2 \times 3$ example as
  small grids that add up to $A$; the unit circle and ellipse for $\begin{bmatrix} 1 & 2
  \\ 3 & 4 \end{bmatrix}$ with the longest semi-axis labelled 5.465 (can reuse post 03's
  demo with fixed entries); step panels for the spectral norm example; the SVD against
  eigendecomposition table.
- Kept questions: none from students in this range.
- Corrections: the grey scale runs 0 to 255. The rank-$k$ sum was first written to an
  index $j$; it runs to $r$, or stops at $k$. The spectral norm uses the eigenvalues of
  $A^\top A$, not of the $n \times n$ matrix $A$ itself (said as "$A$ has eigenvalues
  $\lambda_1, \dots$"); "largest eigenvector" means the largest singular value and its
  vector. Eigenvalues are in decreasing order with repeats allowed ($\lambda_1 \ge
  \lambda_2 \ge \cdots$). In the worked example $\tfrac{59.73214}{2} = 29.86607$, not
  29.73214 (the value of $\sqrt{884}$ was copied), so $\sigma_1 \approx 5.4650$, not 5.4527;
  $\lambda_2$ and $\sigma_2$ were right. The deck had it right: Lecture_5.pdf page 30, on
  screen at R6 00:27:50 (in the lecture 4 stretch), gives $\Sigma =
  \operatorname{diag}(5.465, 0.366)$ and the spectral norm 5.4650; only the handwritten
  "Spectral Norm" sheet has 5.4527. Using $AA^\top$ gives the same spectral norm; it
  is not an error for this question (the class was told it earns 0 marks: see Needs the
  owner).
- Links: post 03 and post 04; week 3 post 01 (norms); week 1 post 07 (rank); DNN week 7
  post 02 (outer product), post 03 (spectral norm in gradient flow), post 04 (grayscale).

## Course notes (week page)

- The eigendecomposition and the SVD are the important decompositions of lecture 5, also
  for the exam (R6 00:32:11); an eigendecomposition question may come (00:47:04); the SVD
  is asked most of the time (01:03:23); the mid exam usually has one SVD question, most
  often on a 2 by 3 matrix (01:18:47); the comparison of SVD and eigendecomposition can be
  asked (01:40:27); the spectral norm can be asked, and the notes with it are shared for
  practice (01:46:37).
- In the exam, work from $A^\top A$; the class was told that working with $AA^\top$ gets
  0 marks (0 marks: 01:44:36; "gives wrong answers": 01:18:47 to 01:19:49).
- A student noted that the assignment had a question on diagonal matrices before they
  were taught (00:37:14); the instructor apologised and explained that the extra class
  planned for the evening of 29 Nov (7 to 9 pm) was not held: he had mailed the
  organisers about the Sunday evening class the students asked for, and they replied that
  a class cannot be held on the same day (R6 00:37:16 to 00:37:46, raw captions part 3).
- PCA, where eigenvalues and spread meet, comes in lecture 11 (01:12:47).
- The notebook pages for lectures 4 and 5, the matrix approximation figure and the spectral
  norm file were shared on Teams at the end of the recording (R6 02:07:16, in the lecture 6
  stretch).

## Shared terms

| Term | Defined in |
| --- | --- |
| strictly lower (upper) triangular, unit lower (upper) triangular, positive (semi-)definite and negative (semi-)definite diagonal matrix, diagonalizable, similar matrices (added) | 01 |
| eigendecomposition (taught here; previewed in week 4 post 05), adjugate, cofactor matrix | 02 |
| singular value decomposition (SVD), singular value, left and right singular vectors | 03 |
| rank-one matrix, low-rank (rank-$k$) approximation, spectral norm theorem ($\|A\|_2 = \sigma_1$), power iteration (added, named), Eckart-Young theorem (added) | 05 |
| reminders: diagonal and triangular matrix (week 1 post 05); inverse (week 1 post 11); rank (week 1 post 07); null space (week 2 post 03); norm, Euclidean norm (week 3 post 01); positive definite, positive semi-definite (week 3 post 02); orthogonal matrix (week 3 post 05); Gram-Schmidt (week 3 post 06); determinant, cofactor, matrix decomposition (week 4 post 01); eigenvalue, eigenvector, characteristic equation (week 4 post 03); defective matrix (week 4 post 04); spectral theorem (week 4 post 05); Cholesky decomposition (week 4 post 06); standard deviation (ML week 3 post 04); PCA (ML week 3 post 07); outer product, spectral norm as a term (DNN week 7 posts 02 and 03); grayscale (DNN week 7 post 04) | linked |

Post 04 introduces no new term.

## Needs the owner

- The class was told that working with $AA^\top$ earns 0 marks. For the spectral norm,
  $AA^\top$ gives the same answer, and for an SVD it is a valid route if used
  consistently. Recommendation: posts 04 and 05 teach the $A^\top A$ route as the method,
  note the course's rule in the course notes, and show the $AA^\top$ route as a short
  "another way" aside that explains why it also works. Or leave the aside out, if the
  exam rule should stand alone.
- Three new interactive pieces are proposed: the "drag the columns of $P$" demo (01), the
  "edit $A$, see circle and ellipse" demo (03, reused in 05), and the rank-$k$ image demo
  (05). The image demo needs an SVD in the browser (power iteration with deflation on a
  small image) or values computed at build time. Recommendation: build all three; the
  ellipse demo is the one the later posts lean on.
- The textbook figure of an image rebuilt at ranks 1 to 5 is not copied; post 05 redraws
  the idea with its own image. Approve or ask for the slide picture.

Decided 2026-12-20:
- Lecture boundaries. Lecture 5 runs from R6 00:31:18 (the question "can a matrix that is
  not symmetric positive definite be decomposed?" opens the Lecture 5 deck) to 01:47:39
  ("with this, lecture 5 is complete"). The course roadmap (01:47:39 to 01:50:17) and the
  derivative as the slope of a tangent (from 01:50:17) belong to the lecture 6 map.
- The extra class of 29 Nov was not held (R6 00:37:24, raw captions part 3): course notes.
