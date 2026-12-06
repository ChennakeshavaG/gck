# Map check: MFML lecture 4 (week-04 topic map)

Checked against: `lecture-plan.md`; the ln skill (Step 2, Questions, What we have learned);
`week-04/working_folder/transcript.md` from 01:42:31 to the end (02:04:34);
`week-05/working_folder/transcript.md`, all seven parts; `week-04/working_folder/notes.md`,
pages 1 to 15; the week 1, 2 and 3 topic maps for overlaps and links.

Timestamps: R4 is the week-04 recording, R5 the week-05 recording.

Findings are ordered by how much they matter.

## A. Wrong boundaries (material given to the wrong post)

A1. **Post 01 runs into post 02.** The map gives 01 the stretch R5 00:00:24 to 00:13:00.
That stretch holds the row swap rule (00:06:31 to 00:09:02), the "add a multiple of a row"
rule (00:10:06 to 00:12:08) and the triangular matrix remark (00:12:08), which are all
headings of post 02. Post 01's own material in R5 (recap, expansion along row 1 and row 2,
any column, the 1 by 1 case) ends at 00:06:31.
Fix: 01 is R5 00:00:24 to 00:06:31; 02 starts at 00:06:31.

A2. **Post 02 stops before its theorem's proof ends, and post 03 starts in the middle of
it.** The proof of "rank $n$ if and only if $\det A \neq 0$" runs from 00:24:40 to 00:34:47
(both directions, with $(-1)^s$). The trace starts at 00:34:47.
Fix: 02 is R5 00:06:31 to 00:34:47; 03 starts at 00:34:47.

A3. **The eigenspace is defined inside post 04's range but listed under post 03.** The
eigenspace box is written at R5 01:11:49 to 01:12:35, after the break (01:03:08 to
01:10:22) and after the 3 by 3 task is announced (01:10:46). The map gives 03 the range to
01:10:00 and 04 from 01:10:00, yet puts "the eigenspace" in 03's headings and in 03's row
of Shared terms.
Fix (smallest): 03 is R5 00:34:47 to 01:03:08, plus 01:11:49 to 01:12:35 (the eigenspace
box, which sits beside the 2 by 2 example on notes page 7; 03 can show $E_2$ and $E_0$ as
two lines). 04 is R5 01:10:22 to 01:11:49 and 01:12:35 to 01:37:04. The break (01:03:08 to
01:10:22) goes to no post.

A4. **The transpose proof is inside post 04's range but listed under post 05.** "A matrix
and its transpose have the same eigenvalues" starts at R5 01:37:04 (statement 01:37:04,
"the spectral theorem comes next" 01:37:46, $\det A = \det A^T$ recalled 01:38:36).
Fix: 04 ends at 01:37:04; 05 is R5 01:37:04 to 02:04:33. From 02:04:33 to the end is course
administration (course notes).

A5. **Post 01's start in R4.** R4 01:43:12 has two lines: the Gram-Schmidt exam remark
(lecture 3, already in the week 3 course notes) and the move to the Lecture 4 deck.
Fix: say 01 starts at "R4 01:43:12, the Lecture 4 deck"; the Gram-Schmidt remark stays
with week 3. No other overlap with the week 3 map.

Corrected ranges, joining without holes:

| Post | Range |
| --- | --- |
| 01 | R4 01:43:12 to 02:04:34; R5 00:00:24 to 00:06:31 |
| 02 | R5 00:06:31 to 00:34:47 |
| 03 | R5 00:34:47 to 01:03:08; 01:11:49 to 01:12:35 |
| 04 | R5 01:10:22 to 01:11:49; 01:12:35 to 01:37:04 |
| 05 | R5 01:37:04 to 02:04:33 |
| course notes | R4 02:02:32 to 02:04:34 (what comes next, syllabus); R5 02:04:33 to 02:11:57; the exam remarks listed in E1 |

Notes pages follow from this: 01 pages 1 and 2 (top, and the red recap); 02 pages 2
(bottom) to 4 (above "Trace"); 03 pages 4 (bottom, Trace) to 7 (eigenspace box); 04 pages 7
(3 by 3 task) to 10 (above the transpose proof); 05 pages 10 (bottom) to 12.

## B. A wrong fact the map would put in a post

B1. **Post 05: the 3 by 3 example's eigenvectors are not three perpendicular axes as
found.** The lecture's eigenvectors for $\lambda = 1$ are $(1,-1,0)$ and $(1,0,-2)$. Their
dot product is $1 + 0 + 0 = 1$, so they are not perpendicular (R5 01:29:04 writer's note).
Both are perpendicular to $(2,2,1)$. The map's visual ("eigenvectors drawn as three
perpendicular axes") and "the orthonormal half ... checked on the 3 by 3 example" need one
step the lecture did not do: Gram-Schmidt inside $E_1$ (link week 3 post 06).
Recomputed: $(1,0,-2) - \tfrac{1}{2}(1,-1,0) = (\tfrac12, \tfrac12, -2)$, scaled to
$(1,1,-4)$. Checks: $(1,1,-4)\cdot(1,-1,0) = 0$; $(1,1,-4)\cdot(2,2,1) = 2 + 2 - 4 = 0$;
$2 + 2 - 4 = 0$, so it lies in the plane $E_1$. Unit vectors: $(2,2,1)/3$,
$(1,-1,0)/\sqrt2$, $(1,1,-4)/(3\sqrt2)$.
Fix: in 05's headings write "orthonormal half, stated and checked on the 3 by 3 example of
04 after Gram-Schmidt inside $E_1$ (added beyond the lecture)"; in Corrections add "the two
eigenvectors found for $\lambda = 1$ are not perpendicular; any basis of $E_1$ is
perpendicular to $(2,2,1)$, and an orthonormal one needs Gram-Schmidt".

B2. **Post 04: the count of kept questions is wrong.** The map says "five on column
operations and the expansion". The transcript has four: R5 01:14:56, 01:15:14, 01:15:31
(column operations) and 01:17:53 (the expansion). With 01:21:41 ($R_2 + R_1$) and 01:32:09,
01:34:03 (multiplicities) that makes seven questions in 04, not eight.
Fix: "four on column operations and the expansion".

B3. **Post 05: $A = Q\Lambda Q^\top$ is not in the lecture.** The instructor states the
spectral theorem as real eigenvalues and an orthonormal basis of eigenvectors (R5 01:44:14)
and names the eigendecomposition only as a Lecture 5 topic (R4 02:03:35). The map lists
$Q\Lambda Q^\top$ and the rotate, stretch, rotate picture without marking them as added.
Fix: mark both "added beyond the lecture" with the reason (what the orthonormal basis buys),
and see F3 on which post defines "eigendecomposition".

## C. Gaps: taught material missing from a post's headings

C1. **Post 02** leaves out:
- rank as the number of pivot columns (non-zero rows), read off the reduced example (R5
  00:22:41), giving full rank 3;
- the proof of the theorem in both directions: $p \Rightarrow q$ and $q \Rightarrow p$,
  with $\det A = (-1)^s u_{11} u_{22} \cdots u_{nn}$ (R5 00:27:47 to 00:34:47);
- $k$ row swaps give $(-1)^k$ (twice gives back $|A|$, three times $-|A|$) (00:09:02).
Fix: add these three to 02's headings; the proof as numbered panels.

C2. **Post 03** leaves out:
- the four trace properties: $\operatorname{tr}(A+B) = \operatorname{tr}A +
  \operatorname{tr}B$; $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr}A$;
  $\operatorname{tr}(I_n) = n$; $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ for $A$
  of size $n \times k$ and $B$ of size $k \times n$, even though $AB$ and $BA$ differ in
  size (R5 00:35:17 to 00:38:26);
- shrinking and stretching: $Av = 0.3v$ and $Av = 10v$ (00:45:05);
- write eigenvalues in decreasing order, because singular value decomposition needs it
  (00:56:51);
- the eigenvector for $\lambda = 0$ worked in full, $x_2 = c$, $x_1 = -c$, and the choice
  of taking out $-c$ (R5 01:01:23 to 01:02:23).
Fix: add these to 03's headings.

C3. **Post 04** leaves out:
- for the eigenvectors, use the original $A - \lambda I$, not the determinant reduced by
  row and column operations (R5 01:19:54; stressed again at 01:25:05);
- the choice of $R_1 \to R_1 + 3R_3$ to get a 1 in the corner (01:21:44), and the final
  echelon form written directly (01:22:26);
- "does every $n \times n$ matrix have a full set of $n$ eigenvectors?" as the question
  that opens the $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ example (01:34:17);
- the recap of the general procedure (01:33:50).
Fix: add these to 04's headings.

C4. **Post 05** leaves out:
- symmetric ($A^\top = A$) and positive definite, recalled (R5 01:42:08); both are defined
  in week 3 post 02, so link there;
- the step that a $1 \times 1$ Hermitian matrix has a real entry, with $[1+i]$ against
  $[1-i]$ and $[2]$ (02:01:20 to 02:02:21);
- for a real matrix, symmetric and Hermitian are the same condition (01:55:00 to
  01:56:03).
Fix: add these to 05's headings (the first as a reminder with a link).

C5. **Post 01** leaves out:
- the determinant exists only for square matrices: $\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6
  \end{bmatrix}$ has none (R4 01:48:03);
- minors and cofactors belong to elements, the determinant to the whole matrix (01:50:13);
- checking the definition on $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ along row 1
  (R4 02:00:28 to 02:02:32) and again along row 2 (R5 00:04:26 to 00:05:28);
- "any column as well" (R5 00:05:28): see F1.
Fix: add these to 01's headings.

## D. Questions

D1. All `[Q]` lines in the ranges are kept or sent to the week page, except as below.

D2. **The norm question in 01 is described differently from the transcript.** At R4
01:46:52 the question (from the chat, not captioned) seems to be "why we are taking norm of
$x_2$", perhaps why the 2-norm of $x$ is used; the answer is "the norm tells the length of
the vector". The map calls it "why $\|\cdot\|$ is not the determinant", which is the
instructor's later remark at 01:48:03, not the question.
Fix: describe it as asked ("why a norm is taken; the norm gives a vector's length") and
weave it in at the $|A|$ against $\|A\|$ point, saying the full question was not captured.

D3. **The request for numbered steps (R5 02:09:03) sits outside post 05's range and fits
post 03 better.** The four-step procedure is given in 03 (00:54:27) and recapped in 04
(01:33:50).
Fix: move the kept question to 03, beside the procedure. 05 then keeps no question from
the lecture, which matches the transcript.

D4. Course-administration questions (R4 02:04:34 syllabus; R5 02:06:14, 02:07:11, 02:09:55,
02:10:31, 02:10:44) go to the week page. The map's course notes cover them in one line; see
E1.

## E. Course notes

E1. The map's "expected exam questions" is too vague for a writer. The remarks in range,
each to go on the week page:
- determinant and trace were covered in "Lecture 0" (R4 01:45:14);
- what comes next: the 3 by 3 determinant, properties, eigenvalues, eigenvectors, the
  characteristic polynomial; eigendecomposition and SVD in Lecture 5 (R4 02:02:32 to
  02:03:35);
- the mid-semester exam after session 8 of 16, covering the first half (R4 02:04:34);
- in the exam use one method for a determinant, not both (R5 00:21:41);
- proofs are not asked in the exam, but the results matter (R5 00:27:47, 01:56:35);
- remember the trace results for the exam (00:38:26); the characteristic polynomial is
  important for the quiz and the written exam (00:39:28);
- SVD was first placed in lecture 7 or 8, then in lecture 5 (00:56:51);
- only one worked eigen problem is in the given material; a 3 by 3 may be asked in the
  midterm (01:32:48);
- the extra class (29 Nov, 7 to 9 pm) to finish lecture 4 (spectral theorem, Cholesky) and
  lecture 5; the assignment due 5 Dec, with a question from lecture 4; handwritten, as a
  PDF; notes for lectures 1 to 4 and a practice sheet (Excel) shared, slides on Taxila
  (R5 02:04:33 to 02:11:57).
Fix: list these in "Course notes", and drop the course note under 04 (it is the 01:32:48
item).

## F. Order of terms and definitions

F1. **$\det A = \det A^\top$ is used before any post states it, and is never proved.** It
is the reason for "expand along any column" (01, R5 00:05:28), for column operations in the
3 by 3 example (04, R5 01:15:33), and for the transpose proof (05, R5 01:38:36). The
lecture only says it is "known".
Fix: state it once in 02 as a property, marked "added beyond the lecture: used in 04 and
05", with a one-line reason (expanding along a column of $A$ is expanding along a row of
$A^\top$). 01 can then point forward to 02 for columns. Add it to Shared terms under 02.

F2. **Reminders from earlier weeks are missing from Shared terms, and no post lists links.**
The skill asks each post to name the earlier posts it builds on. Suggested:
- 01: week 3 post 07 (LU), week 3 post 01 (norm).
- 02: week 1 post 06 (echelon form, pivots), week 1 post 07 (rank), week 1 post 11
  (inverse, and its kept question on the determinant).
- 03: week 1 post 10 (homogeneous systems, trivial solution), week 1 post 06 (free
  variables), week 2 post 03 (null space).
- 04: week 2 posts 04 and 05 (independence, dimension, rank-nullity: geometric
  multiplicity is $n - \operatorname{rank}(A - \lambda I)$).
- 05: week 3 post 02 (symmetric, positive definite), week 3 post 05 (orthonormal vectors,
  orthogonal matrix $Q^\top Q = I$), week 3 post 06 (Gram-Schmidt), week 2 post 03 (null
  space).
Fix: add a "Links" line to each post and a reminder row to Shared terms: symmetric matrix,
positive definite (week 3 post 02); orthonormal (week 3 post 05); null space (week 2 post
03); rank (week 1 post 07).

F3. **"Eigendecomposition" is a Lecture 5 term.** The instructor names it as Lecture 5
material (R4 02:03:35), and the lecture-5 posts will need to define it.
Fix: in 05, show $Q\Lambda Q^\top$ as a preview without claiming the term; move
"eigendecomposition" out of 05's Shared terms row, or note that lecture 5 will link back
to 05.

F4. "Characteristic values" is the instructor's other name for eigenvalues (R5 01:40:02,
notes page 10). Add it beside "eigenvalue" in 03's row so 05 can use it.

F5. "Defective matrix" and the $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ example come
from the writer's notes, not the lecture. Mark both "added beyond the lecture" in 04.

## G. Corrections: checked, and ones to add

G1. Every correction the map lists checks out:
- 01: the student's answer $a_{11}a_{33} - a_{31}a_{13}$ is $M_{22}$; $M_{32} =
  a_{11}a_{23} - a_{21}a_{13}$. Right.
- 02: $-34$ comes from taking all three terms as negative, $-19 - 13 - 2$; the sign slip
  is on $C_{12} = (-1)^{1+2}(-13) = +13$, total $-19 + 13 - 2 = -8$. Row reduction gives
  $1 \times 1 \times (-8) = -8$. The spoken "$a_{11}a_{22}$" should be
  $a_{11}a_{22}a_{33}$. Only adding a multiple of a row leaves the determinant unchanged,
  and the non-zero condition belongs to scaling. All right.
- 03: "eigenvalue times a constant" meant eigenvector (00:52:16); "$x_2 + k = 0$" should
  be $-x_1 + k = 0$ (00:59:52); polynomial against equation; the eigenspace holds 0. All
  right.
- 04: geometric multiplicity is at most algebraic; equality has nothing to do with
  $\det A$ ($\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, det 1, multiplicities 2 and 1;
  the zero matrix, det 0, multiplicities equal); "$-23$" heard at 01:22:50 is $-22$;
  $E_1$ coefficients must not both be zero. All right.
- 05: positive definite is $x^\top A x > 0$ for $x \neq 0$; real eigenvalues need symmetry
  only; dividing by norms gives length 1 and symmetry gives orthogonality; $x^H$ is the
  conjugate transpose (01:59:05); "eigenvector is real" meant eigenvalue (02:04:33); the
  stray square root (notes page 11). All right.

G2. Writer's notes and slips the map does not list:
- 02: the caption says "the rank doesn't change" where the notes say the determinant
  (R5 00:24:40); "when the rank not equal to 0" means the determinant (00:23:48);
  elimination brings any square matrix to upper triangular form whatever its rank, and
  the proof uses only swaps and "add a multiple" (00:34:47 note).
- 03: the notes write $\lambda \in \mathbb{R}$; a real matrix can have complex
  eigenvalues (a 90 degree rotation has no real one), and an eigenvector must be non-zero
  (00:46:07 note).
- 04: "the number of eigenvectors" should be "the number of linearly independent
  eigenvectors", $n - \operatorname{rank}(A - \lambda I)$: $3 - 2 = 1$ for 10, $3 - 1 = 2$
  for 1 (01:32:48 note). $E_{10}$ is written with $k \neq 0$; as a subspace it holds
  $k = 0$ (01:25:05). Use a letter other than $\lambda$ for the scalar in $E_1$ (01:29:45).
  Speech slips "X1 is 2C1 ..." (01:27:06). The pivot is in column 2 of
  $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ (01:35:21). The instructor's answer
  "always equal" to the 01:34:03 question is wrong and he shows a counterexample at once.
- 05: the transpose proof gives the same eigenvalues, not the same eigenvectors (example
  $\begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$, 01:41:07 note). The proof that
  eigenvalues are real uses, without saying, that $x^H x > 0$ because $x \neq 0$, so
  $\lambda = x^H A x / x^H x$ (02:04:33 note). For a repeated eigenvalue an orthonormal
  set inside the eigenspace comes from Gram-Schmidt (01:46:17 note). Positive
  definiteness adds that the eigenvalues are positive (01:42:08 note). Eigenvectors for
  distinct eigenvalues are independent: the two-vector proof in the 01:44:14 note, if
  wanted.
- 01: the two Cholesky conditions are not named in R4; the standard ones are symmetric and
  positive definite (R4 01:45:14 note).
Fix: add each to the Corrections line of its post.

## H. Facts quoted in the map, recomputed

All right: $A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$ gives $Au = (-5,-1)$ and
$Av = (4,2) = 2v$; $\lambda^2 - (\operatorname{tr}A)\lambda + \det A$;
$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ has $\lambda = 2, 0$ with $(1,1)$, $(1,-1)$;
the 3 by 3 matrix has $\det(A - \lambda I) = -(\lambda - 10)(\lambda - 1)^2$, trace
$12 = 10 + 1 + 1$, $\det A = 10$, eigenvectors $(2,2,1)$, $(1,-1,0)$, $(1,0,-2)$ all
verified by multiplication; $A - I$ has rank 1, $A - 10I$ rank 2;
$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ has $\lambda = 0, 0$ and one eigenvector
$(1,0)$; $x^\top x = 3 - 2i$, $x^H x = 7$; the Hermitian example satisfies $A^H = A$;
$|{-2}| = -2$ as a determinant. The student's $R_2 + R_1$ gives $(-1,-1,4)$, also usable.
One more for the 3D visual in 04: $E_{10}$ is the line through $(2,2,1)$, which is the
normal of the plane $E_1$ ($2x_1 + 2x_2 + x_3 = 0$), so the line meets the plane at a right
angle. Worth drawing that way, since 05 uses it.

## I. Splits

With the corrected ranges, lecture minutes are about: 01, 26 (21 in R4, 6 in R5); 02, 28;
03, 29; 04, 26; 05, 27. None is far over 30, and none is thin. 05 is the densest (three
proofs, complex vectors, Hermitian matrices) and B1, B3 add to it; keep the added parts
short. No split or merge is needed.
