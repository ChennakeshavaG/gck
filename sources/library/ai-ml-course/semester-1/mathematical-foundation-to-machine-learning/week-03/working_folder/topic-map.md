# Topic map: MFML lecture 3 (posts in week-03)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/`
Date for the posts: 2026-11-21 (the day lecture 3 began).

Sources (see `../../lecture-plan.md`):

- `week-03/working_folder/transcript.md` from 01:30:30 to the end, 02:06:12 (R3 below).
  The recording runs to 02:51; the transcript has nothing after 02:06, where the
  instructor closes the lecture.
- `week-04/working_folder/transcript.md` from 00:04:50 to 01:43:12 (R4 below).
- Notebook: `week-03/working_folder/notes.md`, pages 1 to 3. The pages written on 22 Nov
  (metric space onward, after the heading on page 3) are not in the sources; R4 describes
  them from speech.
- No deck for lecture 3 is in the sources. The instructor reads from one at R3 01:37:27
  (norm definition), 01:48:13 to 01:49:13 and 01:52:01 to 01:56:09 (inner product
  through a matrix, length).

Revised 2026-12-06 after the map check (`checks/map-check.md`): ranges, gaps,
questions, corrections, terms and course notes. Ranges join without holes: R3 01:30:30 /
01:39:33 / 01:56:09 / 02:06:12; R4 00:04:50 / 00:13:00 / 00:35:42 / 00:56:08 / 01:35:35 /
01:43:12. The break R4 01:24:21 to 01:34:06 goes to no post. "Why the Gram-Schmidt
method works" moved from 06 to 07, which defines the elementary matrices it needs.

## 01-norms.md: "[Draft] Norms: measuring the length of a vector"

- R3 01:30:30 to 01:39:33. Notes page 1.
- Headings: what the lecture is for (length of a vector, the unit vector made from it,
  the angle between two vectors, and spotting redundancy); the school notation
  $|\bar r| = \sqrt{a^2 + b^2}$ for $\bar r = a\hat i + b\hat j$, then the double bars
  $\|\bar r\|$, called the norm; the $p$-norm; $L_1$ (Manhattan) and $L_2$ (Euclidean) as
  $p = 1, 2$, with $L_\infty$ added; $L_2$ is the norm used to build loss functions in
  machine learning and deep learning; $L_2$ as distance from the origin; a norm is a
  function $V \to \mathbb{R}$ (example: $(1, 2) \mapsto \sqrt5$); the formal definition by
  three properties: absolutely homogeneous ($\|\lambda x\| = |\lambda|\,\|x\|$), the
  triangle inequality ($\|x + y\| \le \|x\| + \|y\|$, defined here and reused in 03), and
  positive definite ($\|x\| \ge 0$, zero only for 0; one clause: the same word comes back
  for matrices in 02); dividing a vector by its norm gives a unit vector (reminder, week 1
  post 03).
- Visuals: the unit "circle" of $L_1$, $L_2$ and $L_\infty$ drawn as small multiples;
  one vector $(3, 4)$ measured three ways on a grid (7, 5, 4); a demo with a slider for
  $p$ that morphs the unit ball.
- Kept question: none in this range.
- Corrections: absolute values inside the $p$-norm (the notebook leaves them out of the
  general formula); the exponent is $1/p$ (said as "one by two"); a norm is $\ge 0$, zero
  only for the zero vector (said as "greater than 0 every time"); the notebook misses a
  "+" before $(x_n)^p$.
- Links: ML week 4 post 10 (L1 and L2 in depth); keep this short and link there for
  regularization. Week 4 post 01 keeps a student's question on why a norm is taken (R4
  01:46:52).

## 02-inner-products.md: "[Draft] The dot product and inner products"

- R3 01:39:33 to 01:56:09. Notes pages 1 and 2.
- Headings: the inner product is defined so that it gives a norm; the worked dot product
  $(\hat i + \hat j)\cdot(\hat i - 2\hat j) = -1$, then the same as $x^\top y$ with column
  vectors (vector notation against matrix notation); why algorithms use $x^\top y$ (his
  "fewer for loops", see Corrections) and "$x^\top y$ will follow you to Lecture 16"; the
  dot product in general, $\sum x_i y_i$; an inner product as any operation with three
  properties: bilinear (linear in each argument, defined here), symmetric (with the
  symmetric matrix, $A^\top = A$, recalled), positive definite; inner product spaces;
  the dot product as projection, the shadow of one arrow on another (added: defines
  projection for 03 and 06); coordinates of $(2, 1)$ in the basis $(1,1), (1,-1)$:
  $(3/2, 1/2)$; the inner product as $\hat x^\top A \hat y$ with coordinate vectors and a
  symmetric positive definite $A$; the positive definite test ($x^\top A x > 0$ for every
  non-zero $x$) worked on $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, where it fails
  ($(a_1 + a_2)^2 - 2a_2^2$ is $-1$ at $a = (0, 1)$), and the rule "if $x^\top A x$ is not
  $> 0$, $A$ is not positive definite"; under the standard basis the inner product is
  $x^\top I y$, so the dot product is the case $A = I$; the second coordinates example:
  basis $(1,1), (0,1)$, $x = (2,1)$ has $\hat x = (2, -1)$, $y = (1,2)$ has $\hat y =
  (1, 1)$; $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ is positive definite since
  $a^\top A a = (a_1 + a_2)^2 + a_1^2 + 2a_2^2$; the inner product it gives,
  $\hat x^\top A \hat y = 2$ (added: not computed in class); length from an inner
  product, $\|x\| = \sqrt{\langle x, x \rangle}$.
- Visuals: the dot product as projection (shadow of one arrow on another) next to the
  sum-of-products table; a figure of the unit circle under the standard inner product and
  under $A$ (an ellipse); the coordinates examples as two grids, as in week 2 post 05.
- Kept question: none here (the one question is in post 03).
- Corrections: $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is not positive definite
  ($x = (0, 1)$ gives $-1$; determinant $-2$, eigenvalues $\pm\sqrt2$); the matrix of
  basis vectors is not the inner product matrix: its entries are $\langle b_i, b_j
  \rangle$, so for the dot product in the basis $(1,1), (1,-1)$ it is $2I$, and
  $\hat x^\top (2I) \hat x = 5 = 2^2 + 1^2$ for $x = (2,1)$; "PSD" (semi-definite,
  $\ge 0$) is not "positive definite" ($> 0$), though he says "PSD" for positive definite
  throughout; "every time" means every non-zero $x$ ($x = 0$ always gives 0); the
  instructor said "two conditions" and listed three; he named bilinear without saying
  what it means; "two for loops against one": a dot product is one sum in either
  notation, and the gain of $x^\top y$ is fast vectorised library code;
  $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ defines a new inner product
  ($A\hat y = (3, 4)$, $\hat x^\top A \hat y = 6 - 4 = 2$); the dot product seen through
  the basis $(1,1), (0,1)$ has matrix $\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ and
  gives $(2,-1)\cdot(3,2) = 4 = (2,1)\cdot(1,2)$.
- Links: week 2 post 05 (basis, coordinates).

## 03-cauchy-schwarz-and-distance.md: "[Draft] The Cauchy-Schwarz inequality, distance and metrics"

- R3 01:56:09 to 02:06:12; R4 00:04:50 to 00:13:00 (up to the heading "Angles and
  orthogonality"; the similarity matrix under the same stamp stays here). Notes pages 2
  and 3.
- Headings: the inequality $|\langle x, y \rangle| \le \|x\| \|y\|$; the proof step by
  step (a quadratic in $\alpha$ that is never negative; the choice $\alpha = u^\top v /
  \|v\|^2$; the last step by $a - b \ge 0 \Rightarrow b \le a$); a student's question on
  writing $v^\top u$ as $(u^\top v)^\top$, answered with $(ab)^\top = b^\top a^\top$; the
  same proof works for any inner product, and $\alpha v$ is the projection of $u$ on $v$
  (added, link to 02); distance in an inner product space, $d(x, y) = \|x - y\|$; the
  mapping $d : V \times V \to \mathbb{R}$ and why its domain is $V \times V$ (ordered
  pairs, as in $\mathbb{R}^2$, $\mathbb{R}^3$, $V^n$); the three metric properties
  (positive definite, symmetric, triangle inequality, reused from 01) with the home,
  office and friend story and the "donkey's law" as the plain picture; metric space
  $(V, d)$; the grid of distances between $x$, $y$, $z$ with zeros on its diagonal; small
  distance between two features means they carry the same information (redundancy).
- Visuals: the proof as numbered panels, each with the parabola in $\alpha$ beside it;
  the triangle inequality as a drawn triangle with the three lengths; a small table of
  three features with their pairwise distances, the closest pair marked.
- Kept question: the transpose step in the proof (R3 02:04:41).
- Corrections: the proof needs $v \neq 0$ (if $v = 0$ both sides are 0); he first wrote
  the result with "=", then corrected it to "$\le$"; the metric is $\|x - y\|$ (once said
  as $\|x\| - \|y\|$, which can be negative: $x = (1,0)$, $y = (2,0)$ gives $-1$ against
  $\|x - y\| = 1$); distance is $\ge 0$, zero only when $x = y$ ("always positive" holds
  only for distinct vectors); the triangle inequality is "less than or equal": the detour
  is equal when $z$ lies on the straight path; the letters swap between the story
  ($d(x,y) \le d(x,z) + d(z,y)$) and the spoken rule ($d(x,z) \le d(x,y) + d(y,z)$), the
  same rule renamed; he calls the grid of distances a "similarity matrix": its entries are
  distances, so 0 means most alike (added).
- Links: post 01 (triangle inequality), post 02 (projection).

## 04-angles-and-orthogonality.md: "[Draft] Angles between vectors, and orthogonality"

- R4 00:13:00 to 00:35:42.
- Headings: why angles matter: $(1,0)\cdot(0,1) = 0$, perpendicular features carry
  different information, while parallel features carry the same information, so one can
  be deleted (cosine similarity named as added); from Cauchy-Schwarz to the angle:
  $|a| \le k \iff -k \le a \le k$ (asked of the class), dividing by $\|x\|\|y\|$
  (non-zero vectors), $-1 \le \frac{\langle x, y \rangle}{\|x\| \|y\|} \le 1$; why cosine
  and not sine (his table for 0, 45, 90 degrees, and the fuller reason in Corrections);
  $\cos \theta = \frac{x^\top y}{\|x\| \|y\|}$; the cases 90, 0 and 180 degrees, with
  $(1,1)$ and $(1,-1)$ for 90; a student's remark that 0 and 180 degrees mean parallel,
  not on top of each other, and the answer: a vector moved parallel to itself is the same
  vector, with the parallelogram law (two people pulling, the object moving along the
  diagonal); the zero vector is orthogonal to every vector ($x^\top \bar 0 = 0$), though
  no angle is defined for it; how many inner products can a space have: any number; the
  same two vectors at different angles under two inner products ($x = (1,1)$,
  $y = (-1,1)$: 90 degrees under $x^\top y$, $\cos\theta = -1/(\sqrt3\sqrt3) = -1/3$,
  about 109.47 degrees, under $x^\top \operatorname{diag}(2, 1) y$).
- Visuals: a demo: drag two arrows, read the angle and cosine, with the three cases
  marked; two panels for the same pair under the two inner products.
- Kept questions: the student's remark that 0 and 180 degrees mean parallel (R4
  00:26:34); the zero vector exchange (R4 00:27:57, an instructor's question with the
  class's answer).
- Corrections: $\operatorname{diag}(2,1)$ is not an orthogonal matrix (its first column
  has length 2); "when the middle matrix is orthogonal the angle is the same under both
  inner products" (00:34:38) is false: $x^\top Q y$ is in general not an inner product,
  and the only matrix both orthogonal and symmetric positive definite is $I$; why cosine:
  he said that for small angles sine is near 0 while cosine is near 1; the real reason is
  that on 0 to 180 degrees cosine takes each value in $[-1, 1]$ exactly once and is
  negative for obtuse angles, while sine is never negative there and repeats
  ($\sin 30^\circ = \sin 150^\circ$); the zero vector is orthogonal to everything by
  $x^\top y = 0$, but the angle formula needs non-zero vectors, so say both.
- Links: post 03 (Cauchy-Schwarz), post 02 (inner product through a matrix).

## 05-orthogonal-matrices.md: "[Draft] Orthonormal vectors and orthogonal matrices"

- R4 00:35:42 to 00:56:08.
- Headings: orthonormal vectors (perpendicular, each of length 1); an orthogonal matrix:
  square, with orthonormal columns ($Q^\top Q = I$), named "orthogonal" although its
  columns are orthonormal; the student's question on what length each column must have;
  example 1, $I$; example 2, $\tfrac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$,
  columns and rows checked by dot products and lengths, and $AA^\top = I$ worked entry by
  entry; if the columns are orthonormal so are the rows: a left inverse of a square matrix
  is also a right inverse ($B = BI = B(AC) = (BA)C = C$), so $A^\top A = I$ gives
  $AA^\top = I$, whose entries are the rows' dot products; $Q^{-1} = Q^\top$, no inverse to
  compute; why $\operatorname{diag}(2,1)$ changed the angle in 04 (columns not of length
  1); an orthogonal matrix keeps lengths and angles (proof for $Qx$, $Qy$); orthogonal
  matrices in quantum computing (unitary, the complex version); the rotation matrix, at
  0, 90 and 45 degrees, with where $(1,0)$ and $(0,1)$ land.
- Visuals: the unit square and an arrow before and after a rotation, lengths and angle
  written on both; a demo: a slider for the rotation angle with the matrix entries live.
- Kept question: what length each column must have (R4 00:38:35; answer 1).
- Corrections: $\sin 45^\circ = \tfrac{\sqrt2}{2}$; $R(45^\circ)$ rotates by 45 degrees
  (90 degrees is the angle between its columns); what an orthogonal matrix keeps is the
  angle between $Qx$ and $Qy$ (not $x^\top Q y$, as he claimed again at 00:47:10); the
  second example being symmetric shows nothing extra about rows (a rotation is a better
  example); the proof that the left inverse equals the right inverse assumes a right
  inverse exists, which for a square matrix follows from $BA = I$; the step from that to
  "rows orthonormal" was not spelled out; "the norm of $Ax$ is nothing but $x$" means
  $\|Ax\| = \|x\|$; $x^\top x$ is the squared length, $\|x\|^2$.
- Links: post 04 (the $\operatorname{diag}(2,1)$ example), week 1 post 11 (inverse).

## 06-orthonormal-basis-and-gram-schmidt.md: "[Draft] Orthonormal bases and the Gram-Schmidt process"

- R4 00:56:08 to 01:24:21, and 01:34:06 to 01:35:35 (the questions after the break).
- Headings: an orthonormal basis; the instructor's remark that a basis is how
  dimensionality is reduced, and his preview that an orthonormal basis helps in PCA (R3
  02:03:36); the naming: a matrix with orthonormal columns is an orthogonal matrix, but a
  basis is a set, so it is an orthonormal basis; the two posed questions: an ONB of
  $\mathbb{R}^n$ at once (the columns of $I_n$) and is it unique (no: two for
  $\mathbb{R}^2$, the standard basis and another for $\mathbb{R}^3$); the definition
  $\langle b_i, b_j \rangle = 0$ for $i \neq j$, $\langle b_i, b_i \rangle = 1$; the recall
  of a basis (independent, spans) and why span need not be checked; why an ONB is
  convenient: coordinates are dot products (added); Gram-Schmidt as the tool that turns
  any basis into one; the idea, from Gauss-Jordan: $[A \mid I] \to [I \mid A^{-1}]$, and
  multiplying by $A^\top$ gives $[A^\top A \mid A^\top]$; the four steps exactly as
  written (columns into $A$; form $[A^\top A \mid A^\top]$; row reduce the left side to
  upper triangular; the rows of the right side are orthogonal, divide each by its
  length); the worked example $(3,1), (2,2)$: the order of the product $A^\top A$,
  $A^\top A = \begin{bmatrix}10&8\\8&8\end{bmatrix}$ (a student caught the last entry),
  $R_1 \to R_1/10$, $R_2 \to R_2 - 8R_1$ giving $(0, 1.6 \mid -0.4, 1.2)$, $R_2 \to
  R_2/1.6$ giving $(0, 1 \mid -0.25, 0.75)$, $u_1 = (0.3, 0.1)$, $u_2 = (-0.25, 0.75)$,
  $u_1 \cdot u_2 = 0$, then $\{(3,1)/\sqrt{10}, (-1,3)/\sqrt{10}\}$; the summary (rows
  become columns because the right side came from $A^\top$); after the break, the
  student's two questions: where the factor $1/0.2$ came from (answered with $\mathbf v =
  \mathbf i + 2\mathbf j$, $\|\mathbf v\| = \sqrt5$, $\hat{\mathbf v} = \mathbf v/\sqrt5$)
  and how $u_1$ was read off; the usual projection form of Gram-Schmidt ($u_2 = v_2 -
  \operatorname{proj}_{u_1} v_2$, here $(2,2) - 0.8(3,1) = (-0.4, 1.2)$, row 2 before the
  division by 1.6), marked added: the instructor said the class follows only the
  $A^\top A$ method; one closing line: why the method works is in 07.
- Visuals: step panels of the matrix method; the projection form as a picture (shadow,
  subtract, normalise) side by side with it; a demo: drag two basis vectors and watch the
  orthonormal pair follow.
- Kept questions: should the last entry of $A^\top A$ be 8 (R4 01:16:45; it should);
  where the factor $1/0.2$ came from (R4 01:34:10; the answer kept the wrong 0.2, see
  Corrections); how $u_1$ itself was read off (R4 01:35:08; rows of the right block become
  columns).
- Corrections: $A^\top A$'s last entry is 8 (first said 6); $\|u_1\| = \sqrt{0.1} \approx
  0.316$, not 0.2 (the instructor took $0.3^2$ as 0.03); his factor $1/0.2$ gives
  $(1.5, 0.5)$, of length $\sqrt{2.5} \approx 1.58$, not a unit vector; the unit vector is
  $(3,1)/\sqrt{10}$; $\|u_2\| = \sqrt{0.625} \approx 0.791$ (not worked in class), giving
  $(-1,3)/\sqrt{10}$; he read $u_1$ as $(0.3, 0.5)$, then corrected it to $(0.3, 0.1)$; the
  captions give 0.2 for 1.2; the rows come out orthogonal, and orthonormal only after
  dividing by lengths (he said "orthonormal" at 01:08:56); "a basis is how dimensionality
  is reduced" mixes two ideas: every vector of $\mathbb{R}^2$ needs both basis vectors,
  while dimensionality reduction (PCA) keeps fewer directions than the space has and
  loses some information; the listed $\mathbb{R}^3$ basis $(1,0,0), (1,1,0)/\sqrt2,
  (1,1,1)/\sqrt3$ is not orthogonal ($(1,0,0)\cdot(1,1,0)/\sqrt2 = 1/\sqrt2$), so the post
  uses one that is, such as $(1,0,0), (0,1,1)/\sqrt2, (0,1,-1)/\sqrt2$; skipping the span
  check is right because $n$ independent vectors in an $n$-dimensional space span it, and
  non-zero orthogonal vectors are always independent (added).
- Links: week 1 post 11 (Gauss-Jordan inverse), week 2 posts 04 and 05 (independence,
  basis), post 05 (orthonormal), post 07 (why it works).

## 07-elementary-matrices-and-lu.md: "[Draft] Row operations as matrices, and A = LU"

- R4 01:35:35 to 01:43:12 (to the start of the Lecture 4 deck).
- Headings: what the row operations in Gram-Schmidt do in matrix terms (announced before
  the break as the way to see why the method works); a row operation is multiplication
  by an elementary matrix (the operation done to $I$); worked for $R_2 \to R_2 - 2R_1$ on a
  general $3 \times 3$: $E_1$, and $E_1 A$ row into column, the same as the row
  operation; a second operation gives $E_2$; the chain $E_m \cdots E_2 E_1 A = U$; each
  $E_i$ is lower triangular; $L^{-1} = E_m \cdots E_1$, so $A = LU$ with $L$ lower
  triangular; why this is useful (solve many systems with one $A$, added); LU comes back
  in lecture 4; why the Gram-Schmidt method of 06 works (added, from the writer's note:
  the row operations are one lower triangular $L$ with $L A^\top A = U$, the right side is
  $R = L A^\top$, and $RR^\top = U L^\top$ is upper triangular and symmetric, so diagonal:
  the rows of $R$ are orthogonal).
- Visuals: $E$, $A$ and $EA$ side by side with the changed row highlighted; the chain
  $E_3E_2E_1A = U$ as a strip of panels; $L$ built from the multipliers; the "why it
  works" argument as numbered panels.
- Kept question: whether $A = LU$ will be asked as a proof goes to the course notes.
- Corrections: $L$ is lower triangular because products and inverses of lower
  triangular matrices are lower triangular; $E_1^{-1}$ just flips the multiplier's sign
  ($\begin{bmatrix}1&0&0\\2&1&0\\0&0&1\end{bmatrix}$); $L$ has ones on its diagonal only
  when every step is $R_i \to R_i - cR_j$ ($j < i$): with a scaling step, as in the
  Gram-Schmidt example, it does not; "multiply with $L$ on either side" means multiplying
  both sides of the equation on the left by $L$.
- Links: week 1 post 05 (row operations), post 06 (Gram-Schmidt), week 4 post 01 ($A =
  LU$ recalled).

## Course notes (week page)

- The next class is the morning of 22 Nov, starting with metric spaces, then the
  orthonormal basis and Gram-Schmidt; the instructor will share the notes he has written
  (R3 02:03:36).
- "If I am going too fast, stop me"; the class agrees to close the lecture (R3 02:05:46
  to 02:06:06).
- Gram-Schmidt in the exam: $A^\top A$ on the left and $A^\top$ on the right; taking
  $AA^\top$, or multiplying in the wrong order, gets 0 marks, and the markers are strict
  (R4 01:11:15, 01:15:12); one question on it will certainly come (01:23:18); it is close
  to compulsory, worked the way it was done in class; there are two procedures and the
  class follows only the $A^\top A$ one: "the other procedure, of a projection type, is
  not discussed here" (01:43:12, before the Lecture 4 deck).
- A five minute break, 01:24:21 to 01:34:06.
- The decomposition of matrices, $A = LU$ among them, comes back in lecture 4 (R4
  01:41:04); lecture 3 is complete (01:42:04).
- A student asks whether $A = LU$ will be asked as a proof: proofs are mostly not asked,
  though "mostly" is not "always"; problems on $A = LU$ may well be (R4 01:42:41).

## Shared terms

| Term | Defined in |
| --- | --- |
| norm, $p$-norm, $L_1$, $L_2$, $L_\infty$, triangle inequality | 01 |
| dot product, inner product, bilinear, inner product space, symmetric matrix, positive definite, positive semi-definite, projection | 02 |
| Cauchy-Schwarz inequality, distance, metric, metric space | 03 |
| angle, cosine similarity, orthogonal (perpendicular) vectors | 04 |
| orthonormal vectors, orthogonal matrix, rotation matrix | 05 |
| orthonormal basis (ONB), Gram-Schmidt process | 06 |
| elementary matrix, LU decomposition | 07 |
| reminders: unit vector, $\hat i$, $\hat j$ (week 1 post 03); row operations (week 1 post 05); inverse, Gauss-Jordan (week 1 post 11); independence (week 2 post 04); basis, span, coordinates (week 2 post 05); lower and upper triangular (recalled in 07) | linked |

## Needs the owner

- The week 3 transcript stops at 02:06 of a 2 h 51 min recording, but it ends with the
  instructor asking "should I close the lecture here?" and the class saying yes (R3
  02:05:46 to 02:06:06), so the rest is probably not lecture. A glance at the video after
  02:06 would settle it; a fuller transcript is likely unnecessary.
- The notebook pages written on 22 Nov are missing: a fresh download of
  `MFML_NSP1_26_Oct_SEM1_Session_3_Notes.pdf` should hold them.
- The lecture 3 deck is not in the sources; the instructor reads from it at R3 01:37:27,
  01:48:13 to 01:49:13 and 01:52:01 to 01:56:09.
- Gram-Schmidt: the lecture taught a matrix method; most books teach the projection
  form. The instructor said the class follows only the $A^\top A$ method and "the other
  procedure, of a projection type, is not discussed here" (R4 01:43:12). Post 06 gives
  both, the lecture's first, the projection form marked added. Say if you want only one.
  If both stay, 06 is about 29 minutes of dense working and could split into
  "Orthonormal bases" (R4 00:56:08 to 01:05:24) and "Gram-Schmidt" (01:05:24 onward).

Decided 2026-12-13 (owner: "go with your recommendations"):
- The recording after 02:06 is taken as not lecture; no fuller transcript.
- Gram-Schmidt: both methods stay, the lecture's matrix method first; the projection
  form is marked as added, with "use the matrix method in the exam". Post 06 stays one
  post (prose about 3,030 words).
- Week page: the items "added beyond the class" are kept.
- The 22 Nov notebook pages and the lecture 3 deck are still missing: owner action.
