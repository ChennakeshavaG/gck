# Map check: "Lecture 4, continued in the 6 Dec recording" (week-04 topic map)

Checked against `week-06/working_folder/transcript.md` 00:00:08 to 00:31:18, the raw
caption file `week-06/working_folder/transcript-parts/part-3.txt` (00:37:11 to 00:37:46),
`week-05/working_folder/transcript.md` (end of R5), and the published posts 01, 03, 04, 05
and `index.md` in `src/content/.../week-04/`. Only the R6 section of the map was checked.
Every worked number was recomputed (Python, exact fractions where possible).

## 1. Gap with a real consequence: the extra class was not held (R6 00:37:14 to 00:37:46)

The cleaned transcript left out "a short exchange about a rescheduled class" (part 3
summary). The raw captions hold it. Right after a student says the assignment had a
question on diagonal matrices (00:37:14), the instructor apologises and explains: he had
mailed the organisers about the class the students asked for on Sunday evening, and they
replied that a class cannot be held on the same day (00:37:24 to 00:37:42). At the end of
R5 he had said "if there is no mail from the instructor, there is no class"
(week-05 transcript, 02:07:21 logistics).

So the extra class of 29 Nov did not happen. This settles the map's first "Needs the
owner, from R6" item, and it explains why the recording picks up exactly where R5 stopped.

Smallest fix:
- "Needs the owner, from R6", first item: replace the question with the finding (R6
  00:37:24, raw captions part 3): the organisers refused a same-day class, so the extra
  class was not held. Keep only a one-line confirmation request to the owner.
- "Course notes (week page), from R6": add "The extra class of 29 Nov (7 to 9 pm) was not
  held: the organisers did not allow a class on the same day (R6 00:37:24)." The week
  page's existing course note "The extra class was held on 29 November, 7 to 9 pm" is
  wrong and should be replaced, and the "Open questions" item about the missing recording
  dropped. Also `lecture-plan.md`'s last paragraph.
- The student's remark at 00:37:14 (the assignment asked about diagonal matrices before
  they were taught) is course administration; the week-05 map already sends it to its
  course notes. Fine to leave it there.

## 2. Placement: the Hermitian orthogonality proof would come before x^H is defined (post 05)

The map says to place the Hermitian proof "after the existing real proof". In the
published post 05 the real proof sits in "The spectral theorem" (line 94 on), while
complex vectors, $x^H$ and Hermitian matrices are first defined in the later sections
"Complex vectors and the conjugate transpose" (line 185) and "Hermitian matrices"
(line 214). Placed where the map says, the addition uses $x^H$, $A^H$ and
"$\lambda$ is real" before the post has defined or proved them.

Smallest fix: put the Hermitian proof at the end of "Why the eigenvalues are real" (or in a
new short section right after it, "Orthogonal eigenvectors, in the same notation"). There
every tool is already defined, the step $\lambda^H = \lambda$ can point back to the proof
just above, and the closing sentence "The second half of the theorem is proved above for
distinct eigenvalues" turns into the lead-in. Change the map line "Place it after the
existing real proof" accordingly.

Is it new? Partly. The post already proves the same result for real symmetric matrices
with transposes (four lines). What is new: the complex-vector version, and that it uses
the first half (real $\lambda$). Keep it short: numbered panels of 5 or 6 steps, not a
second full section.

The second addition (the boxed conclusion, $n$ distinct eigenvalues give an orthonormal
basis) is mostly present: the theorem box (line 96), "Eigenvectors of different
eigenvalues are independent" (line 76) and "What to remember" already say it in pieces.
Recommendation: one sentence after the Hermitian proof that joins the two, no new box.

## 3. Trace and determinant addition (post 03): new for post 03, but post 04 already states it

Post 03 has only the 2 by 2 case (line 139 on), so the $n \times n$ statement and the
deck's reason are new there, and post 03 is the right place. But post 04, line 75,
already says "the eigenvalues of any square matrix, each counted as often as it repeats,
add up to its trace ... and multiply to its determinant", without a reason. Smallest fix:
add to the map "post 04 line 75 then links back to post 03 for the reason". The map's
"post 04 already uses these as checks: link to them" is right.

Checks recomputed: $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ has eigenvalues 3, 1
(trace 4, det 3). Post 04's matrix $\begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2
\end{bmatrix}$: trace 12, det $5 \cdot 6 - 4 \cdot 4 + 2 \cdot (-2) = 10$, eigenvalues 10,
1, 1. The coefficient argument: $\prod (\lambda_i - \lambda)$ has $\lambda^{n-1}$
coefficient $(-1)^{n-1} \sum \lambda_i$. All correct.

## 4. Week page items the map does not list (index.md)

The map's course notes mention "Coming next" and the "To check" item. Also needed:
- the opening sentence "taught on 22 November and the morning of 29 November" gains
  "and 6 December (the end of the lecture)";
- the description and the "By the end of the week" list gain Cholesky and the trace and
  determinant facts;
- "Added beyond the class" still says Cholesky was "named in one line, since class only
  listed it": now it was taught (post 06);
- the course note "Proofs are not asked" already exists; R6 00:29:54 repeats it, so add only
  "the mid exam asks problems" if it differs, not a second line.
- Outside the map, `sources/library/ai-ml-course/terms.md` row "Cholesky decomposition ...
  Named only so far" should point to post 06 when it is written.

## 5. Small additions and wording

- 00:17:12: the raw captions say "Matrix approximation, this is required spectral norm
  already we have proved" while scrolling Lecture_5.pdf. The map says nothing from that
  deck was taught here, which is right, but the remark could read as a sign that lecture 5
  material was covered elsewhere. With finding 1 it cannot have been; most likely he means
  the pages are prepared. Add one line to the map's source note so a writer does not
  claim the spectral norm was proved before.
- Post 06 "Where it is used": the covariance use needs positive definite. Change
  "symmetric positive (semi-)definite" to "symmetric positive definite (a semi-definite
  one needs a variant of the method)", or drop "(semi-)".
- The deck page shown at 00:27:50 (Lecture_5.pdf page 30) gives the spectral norm of
  $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ as 5.4650, the correct value. This
  supports the week-05 correction of the handwritten 5.4527; note it there (done in the
  week-05 check).
- R6 02:07:16 (lecture 6 stretch): the Session 4 notebook, holding the end of lecture 4,
  was shared on Teams. Only the week-05 map records it; the week-04 course notes could say
  the lecture 4 notes were shared on 6 Dec.

## 6. Verified, no change

Coverage and boundaries. 00:00:08 to 00:01:45 waiting; 00:01:45 to 00:14:25 post 05
(recap, the proof, conclusion, multiplicities recalled); 00:14:25 to 00:16:29 post 03;
00:16:29 to 00:31:18 post 06 (theorem, 2 by 2, 3 by 3 formulas, practice problem,
applications at 00:30:17). The ranges join without holes, and Lecture 5 starts at
00:31:18 ("Now Lecture 5"). No overlap with the week-05 map, which starts at 00:31:18, or
with week 3 (no Cholesky there).

Questions. [Q] 00:29:30 kept in post 06; [Q] 00:29:54 to course notes. [Instructor asks]
00:22:29 ("followed?") needs nothing.

Notes for the writer in the range, all listed in the map: the $\bar 0$ remark; the
notebook summary with eigenvalues and eigenvectors swapped; "distinct" said for
"orthogonal"; "generally equal" multiplicities; $\ge 0$ for positive definite; "any square
matrix"; the strict step in the 2 by 2 example; the practice answer. The check
$(y^H A^H x)^H = x^H A y$ is right.

Numbers recomputed:
- $2a^2 + 6ab + 5b^2 = (a + b)^2 + (a + 2b)^2$; zero only at $a = b = 0$.
- $L = \begin{bmatrix} \sqrt2 & 0 \\ 3/\sqrt2 & 1/\sqrt2 \end{bmatrix}$; $l_{22}^2 =
  5 - 9/2 = 1/2$; $LL^\top = A$.
- Practice: $L = \begin{bmatrix} 5 & 0 & 0 \\ 3 & 2 & 0 \\ 1 & 4 & 2 \end{bmatrix}$,
  $LL^\top$ gives back $A$ exactly; leading minors 25, 100, 400 ($\det A = 400 =
  (5 \cdot 2 \cdot 2)^2$).
- $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$: eigenvalues 3 and $-1$; $l_{22}^2 = 1 - 4
  = -3$; $x^\top A x = a^2 + 4ab + b^2$ (a saddle).
- The 3 by 3 formulas and their column-by-column order are right.
- "About half the work of LU" (about $n^3/3$ against $2n^3/3$) and uniqueness with a
  positive diagonal are right.

Order and terms. Post 06 uses minors (post 01), eigenvalues (post 03), symmetric and
positive definite (week 3 post 02): all defined earlier. $\prod$ defined once, in the post
03 addition. No term defined twice.

Size. Post 06 covers 15 minutes with one 2 by 2 and one 3 by 3 example: a fair size for
one post.
