# Map check: MFML lecture 5 topic map (week-05)

Checked against `week-06/working_folder/transcript.md` 00:31:18 to 01:47:39, every
`[Note for the writer]` in that stretch (40 in the joined transcript, matching the cleaned
parts), the raw captions where a doubt arose (`transcript-parts/part-3.txt`,
`part-4.txt`, `part-5.txt`), the week-04 and week-06 maps, `terms.md`, and the posts the
map links to. Every worked number was recomputed (Python, exact fractions where possible).

No wrong fact was found in the map. Coverage is complete apart from one cut piece of
course administration. The findings are small.

## 1. Gap: the cut "rescheduled class" exchange is course administration (R6 00:37:16 to 00:37:46)

The map says this exchange "was cut when the transcript was cleaned". The raw captions
hold it: the instructor apologises for the assignment question on diagonal matrices (asked
before the topic was taught) and says he mailed the organisers about the Sunday evening
class the students asked for, and they replied that a class cannot be held on the same
day. So the extra class of 29 Nov was not held. By the ln skill, course administration
goes on the week page.

Smallest fix: in "Course notes", extend the 00:37:14 item: "A student noted that the
assignment had a question on diagonal matrices before they were taught; the instructor
apologised: the extra class planned for the evening of 29 Nov was refused by the
organisers (00:37:16 to 00:37:46)." Delete the sentence "A short exchange about a
rescheduled class ... was cut" from the source note, or point it to this course note. The
same finding goes to the week-04 R6 check.

## 2. Corrections to add (slips on the board not listed)

- 01:11:47: the board defines $\Sigma_{ii} = \sigma_i > 0$, and at 01:13:50 "only the values
  $\sigma_i > 0$ are taken". Diagonal entries of $\Sigma$ can be 0 when the rank is below
  $\min(m, n)$ (post 04's $\sigma_3 = 0$ shows that only for the third column, but the
  claim is general). Add to post 03's corrections: "the diagonal entries are $\sigma_i \ge
  0$; the first $r$ are positive."
- 01:17:10: the note says $u_i = \frac{1}{\sigma_i} A v_i$ for $i = 1, 2, \dots, m$. It holds
  only for $\sigma_i > 0$, so for $i \le r$. Post 03's headings already say "for every
  $\sigma_i > 0$"; add the slip to its corrections so the writer states it on purpose.
- 01:13:50: the board writes $\sigma_{11}, \sigma_{22}, \sigma_{33}$ for $\sigma_1,
  \sigma_2, \sigma_3$. Add one line: the post uses one index.
- Course notes, second item: at 01:18:47 to 01:19:49 the instructor said working with
  $AA^\top$ "gives wrong answers"; the "0 marks" was said only at 01:44:36. Change "(01:44:36,
  also 01:18:47)" to "(0 marks: 01:44:36; wrong answers: 01:19)".

## 3. Supporting evidence for a listed correction

Post 05's correction of the spectral norm (5.4650, not 5.4527) is right. The deck itself
agrees: Lecture_5.pdf page 30, on screen at R6 00:27:50 (in the lecture 4 stretch), gives
$\Sigma = \operatorname{diag}(5.465, 0.366)$ and the spectral norm 5.4650. Only the
handwritten "Spectral Norm" file has 5.4527. Add this to post 05's corrections: the
writer can say the slide had it right and the handwritten sheet slipped.

## 4. A point the "other route" aside should make (post 04)

The map says mixing the two routes is what goes wrong, which is right. One more reason
belongs in the aside: if $U$ is taken from the eigenvectors of $AA^\top$ and $V$ from
those of $A^\top A$ separately, the signs can disagree (each eigenvector is fixed only up
to sign), and $U\Sigma V^\top$ then fails to give $A$. That is why one factor is always
derived from the other ($u_i = Av_i/\sigma_i$, or $v_i = A^\top u_i/\sigma_i$). One
sentence; it also gives the honest reason behind the course's "work from $A^\top A$".

## 5. Boundaries

Correct, and the ranges join without holes:
- 01: 00:31:18 to 00:47:04 (both 00:47:04 lines split cleanly: "in practice $P$ has to
  be found" ends 01, "a question may come" starts 02).
- 02: 00:47:04 to 01:03:23 (the 01:03:23 sentence on symmetric matrices closes 02; SVD
  starts at the next 01:03:23 line).
- 03: 01:03:23 to 01:18:47 (includes the 01:16:04 note on finding $V$ first).
- 04: 01:18:47 to 01:32:08.
- 05: 01:32:08 to 01:47:39 ("With this, lecture 5 is complete").

The transcript's part gaps (00:36:38 to 00:37:11, 01:14:52 to 01:16:04, 01:32:08 to
01:33:15) hold no lost speech: the raw caption cues are long and run on. One timestamp in
the transcript is out of order (Step 2 stamped 01:22:16 after 01:23:50); it changes no
boundary.

No overlap with the week-04 map (ends 00:31:18) or the week-06 map (starts 01:47:39 with
the roadmap). Nothing of lecture 5 is mapped in weeks 1 to 3 beyond week 1 naming the SVD.

## 6. Questions

All kept or placed: [Q] 00:37:14 (course notes; see finding 1), [Q] 00:51:48 (post 02),
[Q] 01:23:03 (post 04). Class questions woven in: 00:45:55 ($Ax = \lambda x$), 00:55:52
(the wrong answer "$2.5 - \lambda$"), 01:05:23 (size of $A^\top$). Nothing missing.

## 7. Facts in the map, recomputed (all correct)

- Post 01: $\det P = -3$, $P^{-1} = \begin{bmatrix} -1/3 & 1/3 \\ 1/3 & 2/3 \end{bmatrix}$,
  $AP = \begin{bmatrix} 2 & 5 \\ -1 & 5 \end{bmatrix}$, $P^{-1}AP = \operatorname{diag}(-1,
  5)$; eigenvector checks and trace 4, det $-5$.
- Post 02: $\lambda = 3.5, 1.5$; eigenvectors $(-1, 1)/\sqrt2$, $(1, 1)/\sqrt2$; $\det P =
  -1$; cofactors $\tfrac{1}{\sqrt2}, -\tfrac{1}{\sqrt2}, -\tfrac{1}{\sqrt2},
  -\tfrac{1}{\sqrt2}$; $P^{-1} = P$; $PD$ as stated; $PDP^{-1} = A$; the board's wrong first
  factor gives $\begin{bmatrix} -2.5 & 1 \\ -1 & 2.5 \end{bmatrix}$; $A^2 = \begin{bmatrix}
  7.25 & -5 \\ -5 & 7.25 \end{bmatrix}$; $\det A = 5.25$.
- Post 04 (the SVD of $\begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix}$): $A^\top A =
  \begin{bmatrix} 5 & -2 & 1 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$; $\det(A^\top A -
  \lambda I) = (1 - \lambda)\lambda(\lambda - 6)$ (checked at four values of $\lambda$);
  trace 7, det 0; $(5, -2, 1)$, $(0, 1, 2)$, $(-1, -2, 1)$ are eigenvectors for 6, 1, 0, and
  $A(-1, -2, 1) = 0$ (null space); $Av_1 = (6, -12)/\sqrt{30}$, $u_1 = (1, -2)/\sqrt5$, $u_2
  = (2, 1)/\sqrt5$; $v_1 \cdot v_3 = 0$; $a_{11} = 1$; $U\Sigma V^\top = A$ in full.
  Other route: $AA^\top = \begin{bmatrix} 2 & -2 \\ -2 & 5 \end{bmatrix}$, $\lambda^2 -
  7\lambda + 6$, roots 6 and 1; $A^\top u_i/\sigma_i$ gives $v_1$ and $v_2$; null space
  $x_1 + x_3 = 0$, $x_2 = 2x_1$.
- Post 05: the two rank-one terms $\begin{bmatrix} 1 & -2/5 & 1/5 \\ -2 & 4/5 & -2/5
  \end{bmatrix}$ and $\begin{bmatrix} 0 & 2/5 & 4/5 \\ 0 & 1/5 & 2/5 \end{bmatrix}$ add to
  $A$ exactly; factor $\sqrt6 / (\sqrt5\sqrt{30}) = 1/5$; $\|A - \hat A(1)\|_2 = 1 =
  \sigma_2$. Storage $k(m + n + 1)$: 100,050 against 1,000,000.
- Spectral norm of $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$: $A^\top A = \begin{bmatrix}
  10 & 14 \\ 14 & 20 \end{bmatrix}$, $\lambda^2 - 30\lambda + 4$, $\lambda = 15 \pm
  \sqrt{221} = 29.866069, 0.133931$; $\sigma_1 = 5.464986$, $\sigma_2 = 0.365966$; $\sqrt{884}
  = 29.732137$ and $\sqrt{29.73214} = 5.452719$ (the slip); $\sigma_1\sigma_2 = 2$; a sweep of
  200,001 directions gives 5.464986; $AA^\top = \begin{bmatrix} 5 & 11 \\ 11 & 25
  \end{bmatrix}$; eigenvalues of $A$ $(5 \pm \sqrt{33})/2 = 5.3723, -0.3723$.
- Claims added beyond the lecture are true: $AA^\top$ and $A^\top A$ share non-zero
  eigenvalues; $u_i^\top u_j = 0$ argument; Eckart-Young gap $\sigma_{k+1}$; for a symmetric
  matrix with non-negative eigenvalues the SVD and eigendecomposition coincide; PCA
  variance $\sigma_i^2/(N - 1)$.

## 8. Order and terms

No term is used before the post that defines it, and none is defined twice. The links
are real: week 4 post 03 does ask for eigenvalues largest first (step 3 of its procedure);
DNN week 7 post 03 defines the spectral norm (and `terms.md` lists it there), post 02
defines the outer product, post 04 the 0 to 255 grey scale; ML week 3 post 07 names PCA and
post 04 uses standard deviation. When the posts are written, `terms.md` row
"eigendecomposition ... Preview only so far" should move to post 02.

## 9. Splits

Five posts of 13 to 16 minutes each, each with one worked example or a short list of
results. No split or merge suggested.
