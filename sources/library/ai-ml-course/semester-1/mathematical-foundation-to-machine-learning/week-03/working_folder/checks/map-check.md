# Map check: MFML lecture 3 (week-03/working_folder/topic-map.md)

Checked against: `lecture-plan.md`; the ln skill (Step 2, Questions, What we have learned);
`week-03/working_folder/transcript.md` 01:30:30 to 02:06:12 (R3); `week-04/working_folder/transcript.md`
00:04:50 to 01:43:12 (R4); `week-03/working_folder/notes.md` pages 1 to 3; the maps for
weeks 1, 2 and 4. Every number below was recomputed by hand.

Counts: 3 wrong boundaries, 19 gaps (plus 6 course-note items), 3 wrong statements in the
map, 3 questions missing or merged, 14 corrections missing from the map (plus 3 slips in
the working files), 4 order or term problems, 2 split suggestions, 3 notes for "Needs the
owner".

## 1. Boundaries that cut through a topic (fix first)

1. **Post 04 ends too early.** The map ends 04 at R4 00:33:00, but the angle example
   under $\operatorname{diag}(2,1)$ runs to 00:34:38 (norms $\sqrt3$, $\sqrt3$, then
   $\cos\theta = -1/3$) and its closing remark runs to 00:35:42. The orthogonal matrix
   begins at 00:35:42. Fix: 04 is R4 00:13:00 (the heading "Angles and orthogonality",
   inside the 00:13:00 stamp) to 00:35:42.
2. **Post 05 runs into the orthonormal basis.** The map ends 05 at 00:58:30, but
   "Orthonormal basis" starts at 00:56:08 (dimensionality reduction remark, then the
   infinite set $\mathbb{R}^2$ reduced to two vectors at 00:57:10, then the naming point
   "orthogonal matrix" against "orthonormal basis"). None of that is in 05's headings, and
   06 claims it. Fix: 05 is R4 00:35:42 to 00:56:08; 06 starts at 00:56:08.
3. **Post 01 ends inside the norm definition.** The lines stamped 01:38:28 (triangle
   inequality, positive definite, "such a function is called a norm") run until the
   next stamp, 01:39:33, where the inner product starts. Fix: 01 is R3 01:30:30 to
   01:39:33; 02 starts at 01:39:33.

Smaller: 02 to 03 joins best at 01:56:09 (the Cauchy-Schwarz statement); 06 to 07 at
01:35:35 ("Row operations as elementary matrices"), not 01:36:00. With these, the ranges
join without holes: R3 01:30:30 / 01:39:33 / 01:56:09 / 02:06:12, R4 00:04:50 / 00:13:00 /
00:35:42 / 00:56:08 / 01:35:35 / 01:43:12.

## 2. Wrong facts and wrong labels in the map

1. **Post 06, corrections: "$\|u_1\|$ is $\sqrt{10}$" is wrong.** In the lecture
   $u_1 = (0.3, 0.1)$, and $\|u_1\| = \sqrt{0.09 + 0.01} = \sqrt{0.1} = 1/\sqrt{10}
   \approx 0.316$. It is $\|(3, 1)\|$ that is $\sqrt{10}$. Fix the line to: "$\|u_1\| =
   \sqrt{0.1} \approx 0.316$, not 0.2 (the instructor took $0.3^2$ as 0.03); his factor
   $1/0.2$ gives $(1.5, 0.5)$, of length $\sqrt{2.5} \approx 1.58$, not a unit vector; the
   unit vector is $(3,1)/\sqrt{10}$." The kept question's "$\|(3,1)\| = \sqrt{10}$" is
   right as written.
2. **Post 04, kept questions: "the two [Q] in R4 part 2" is mislabelled.** The two [Q] in
   part 2 are 00:26:34 (parallel vectors, belongs to 04) and 00:38:35 (what length each
   column must have, belongs to 05). The zero vector point (00:27:57) is an [Instructor
   asks] with a class answer, not a [Q]. Fix: 04 keeps 00:26:34 and the zero vector
   exchange; 05 keeps 00:38:35.
3. **Post 04, corrections: "cosine rather than sine because cosine follows directly from
   the inner product" is not what the sources say, and is not a reason.** The instructor's
   reason (00:19:51, with a table for 0, 45, 90 degrees) is that for small angles sine
   is near 0 while cosine is near 1. The transcript note gives the real reason: on 0 to
   180 degrees cosine takes each value in $[-1, 1]$ exactly once and is negative for
   obtuse angles; sine is never negative there and repeats ($\sin 30^\circ = \sin
   150^\circ$). Fix: replace the line with that.

All other numbers in the map check out: (3, 4) gives 7, 5, 4; $(2,1)$ in basis $(1,1),
(1,-1)$ is $(3/2, 1/2)$; $x = (0,1)$ gives $-1$ for $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$
(determinant $-2$, eigenvalues $\pm\sqrt2$); $\cos\theta = -1/(\sqrt3\sqrt3) = -1/3$
($\theta \approx 109.47^\circ$); $A^\top A = \begin{bmatrix}10&8\\8&8\end{bmatrix}$;
row 2 after $R_2 - 8R_1$ is $(0, 1.6 \mid -0.4, 1.2)$, then $(0, 1 \mid -0.25, 0.75)$;
$u_1 \cdot u_2 = 0$; the ONB $\{(3,1)/\sqrt{10}, (-1,3)/\sqrt{10}\}$ matches the projection
form ($(2,2) - 0.8(3,1) = (-0.4, 1.2)$); $\sin 45^\circ = \sqrt2/2$; the $\mathbb{R}^3$
set is not orthogonal ($(1,0,0)\cdot(1,1,0)/\sqrt2 = 1/\sqrt2$).

## 3. Gaps: taught in the lecture, in no post's headings

Each is something said or worked in class. Fix: add the item to the named post.

| Time | What is taught | Post |
| --- | --- | --- |
| R3 01:31:29 | School notation $|\bar r| = \sqrt{a^2+b^2}$, then the double bars $\|\bar r\|$ as "norm"; forming the unit vector from the length (lecture's opening aims: length, unit vector, angle, redundancy) | 01 |
| R3 01:35:22, 01:36:24 | $L_2$ is the norm used to build loss functions in ML and deep learning | 01 |
| R3 01:36:24 to 01:37:27 | A norm is a function $V \to \mathbb{R}$: example $(1, 2) \mapsto \sqrt5$; the formal definition with "absolutely homogeneous" named | 01 |
| R3 01:39:33 to 01:40:34 | Worked dot product $(\hat i + \hat j)\cdot(\hat i - 2\hat j) = -1$, then the same as $x^\top y$ with column vectors; vector notation against matrix notation | 02 |
| R3 01:40:34, 01:41:35 | Why algorithms use $x^\top y$ (his "fewer for loops" claim, see section 5), and "$x^\top y$ will follow you to Lecture 16" | 02 |
| R3 01:52:01 | Under the standard basis the inner product is $x^\top I y$: the dot product is the case $A = I$ | 02 |
| R3 01:52:01 to 01:53:04 | Second coordinates example: basis $(1,1), (0,1)$; $x = (2,1)$ has $\hat x = (2, -1)$, $y = (1,2)$ has $\hat y = (1, 1)$ (both checked); the inner product is written $\hat x^\top A \hat y$ with coordinate vectors | 02 |
| R3 01:50:16 to 01:52:01 | The failed test on $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ as a worked example (the map has it only as a correction); the rule "if $x^\top A x$ is not $> 0$, $A$ is not positive definite" | 02 |
| R4 00:08:52 | Why the metric's domain is $V \times V$: ordered pairs, as in $\mathbb{R}^2$, $\mathbb{R}^3$, $V^n$ | 03 |
| R4 00:14:22 to 00:15:26 | Motivation for angles: $(1,0)\cdot(0,1) = 0$, perpendicular means different information; parallel features carry the same information, so one can be deleted | 04 |
| R4 00:16:40 to 00:18:48 | $|a| \le k \iff -k \le a \le k$ (an [Instructor asks]), used to drop the modulus; dividing by $\|x\|\|y\|$ | 04 |
| R4 00:26:42 | The answer to the parallel remark: a vector moved parallel to itself is the same vector; the parallelogram law (two people pulling, the resultant on the diagonal) | 04 |
| R4 00:29:53 | "How many inner products can a space have? Any number" | 04 |
| R4 00:38:44 to 00:47:10 | The two examples of 05: $I$, and $\tfrac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ with $AA^\top = I$ worked entry by entry; "orthogonal matrix" named for orthonormal columns | 05 |
| R4 00:47:10, 00:49:57 | Why $\operatorname{diag}(2,1)$ changed the angle (columns not of length 1); orthogonal matrices in quantum computing (unitary, the complex version) | 05 |
| R4 00:59:19 to 01:05:24 | The two posed questions (an ONB of $\mathbb{R}^n$ at once: the columns of $I_n$; is it unique?); the ONB definition $\langle b_i, b_j\rangle = 0$, $\langle b_i, b_i\rangle = 1$; the recall of a basis (independent, spans) and why span need not be checked | 06 |
| R4 01:09:55 to 01:13:13 | The four steps exactly as written, and the exam warning ($AA^\top$ or the wrong order gets 0 marks; the order of the product $A^\top A$) | 06, and course notes |
| R4 01:34:29 | The unit vector example used to answer the break question: $\mathbf v = \mathbf i + 2\mathbf j$, $\|\mathbf v\| = \sqrt5$, $\hat{\mathbf v} = \mathbf v/\sqrt5$ | 06 |
| R4 01:38:57 to 01:41:04 | The second elementary matrix $E_2$; $E_m \cdots E_1 A = U$; each $E_i$ is lower triangular; $L^{-1} = E_m \cdots E_1$, so $A = LU$; LU comes back in lecture 4 | 07 (headings name only the start and end) |

Also missing from **Course notes**: the next class is the morning of 22 Nov and the
instructor will share his notes (R3 02:03:36); the preview at R3 02:03:36 (metric space,
then orthonormal basis, "which helps in PCA", then Gram-Schmidt) is better as one line in
03 or 06; "stop me if I go too fast" (R3 02:05:46); the break 01:24 to 01:34 (R4); the
instructor says lecture 3 is complete at R4 01:42:04; and at R4 01:43:12 he says the class
follows only the $A^\top A$ method and "the other procedure, of a projection type, is not
discussed here". That last one bears on "Needs the owner" item 3 and should be quoted
there.

## 4. Questions

Every [Q] in the ranges, and where it sits:

| [Q] | What | In the map? |
| --- | --- | --- |
| R3 02:04:41 | Why $v^\top u = (u^\top v)^\top$ | 03, kept |
| R4 00:26:34 | 0 and 180 degrees mean parallel, not on top of each other | 04, kept |
| R4 00:38:35 | What must the length of each column be? (answer: 1) | **Missing.** Add to 05 |
| R4 01:16:45 | Should the last entry of $A^\top A$ be 8? (it should) | **Missing as a question** (only a correction). Add to 06: a student caught the slip |
| R4 01:34:10 | Where the factor $1/0.2$ came from | **Merged** into one question in 06. List it: it is the question whose answer was wrong (0.2 should be $\sqrt{0.1}$) |
| R4 01:35:08 | How $u_1$ itself was read off (rows of the right block become columns) | 06, kept |
| R4 01:42:41 | Will $A = LU$ be asked as a proof? | Course notes, kept |

The [Q] at R4 01:46:52 (why a norm is taken) is after 01:43:12; the week 4 map keeps it in
its post 01. That is fine, though its subject is lecture 3: post 01 here could link to it.

## 5. Corrections the map does not list

Each is a `[Note for the writer]`, a `[check]` or a slip in the sources that the map
leaves out. Add each to the named post's Corrections.

| Where | Correction | Post |
| --- | --- | --- |
| R3 01:40:34 | "Two for loops against one": a dot product is one sum in either notation; the gain of $x^\top y$ is vectorised library code | 02 |
| R3 01:44:16 | Bilinear named but not defined (the map's headings define it, so only note that the instructor did not) | 02 |
| R3 01:54:05 to 01:55:07 | The inner product with $A = \begin{bmatrix}2&1\\1&3\end{bmatrix}$ was never computed: $A\hat y = (3,4)$, $\hat x^\top A \hat y = 6 - 4 = 2$. This $A$ defines a new inner product; the dot product seen through the basis $(1,1),(0,1)$ has matrix $\begin{bmatrix}2&1\\1&1\end{bmatrix}$ and gives $(2,-1)\cdot(3,2) = 4 = (2,1)\cdot(1,2)$ (checked) | 02 |
| R3 01:52:01 | "Every time" means every non-zero $x$ ($x = 0$ always gives 0) | 02 (headings have it; add as said-in-class slip) |
| R3 02:02:36 | He first wrote the result with "=", then corrected to "$\le$" via $a - b \ge 0 \Rightarrow b \le a$ | 03 |
| R3 transcript note at 02:03:36 | The proof works for any inner product, not only $u^\top v$; the chosen $\alpha v$ is the projection of $u$ on $v$ | 03 |
| R4 00:11:58 | The letters swap between the donkey story ($d(x,y) \le d(x,z) + d(z,y)$) and the spoken rule ($d(x,z) \le d(x,y) + d(y,z)$): same rule, renamed. The detour is equal when $z$ is on the straight path | 03 |
| R4 00:34:38 | "When the middle matrix is orthogonal the angle is the same under both inner products": false. $x^\top Q y$ is generally not an inner product; the only matrix both orthogonal and symmetric positive definite is $I$. The map has half of this in 05; with the boundary fix the slip falls in 04, so list it in 04 and keep the 05 line | 04 and 05 |
| (my addition) | The zero vector is orthogonal to every vector by $x^\top y = 0$, but the angle formula needs non-zero vectors, so no angle is defined for it. Say both, or the two headings read as a contradiction | 04 |
| R4 00:43:08 | The proof $B = BI = B(AC) = (BA)C = C$ assumes a right inverse exists; for a square matrix it follows from $BA = I$ | 05 |
| R4 00:44:53 | The step from left inverse = right inverse to "rows orthonormal" ($A^\top A = I \Rightarrow AA^\top = I$, whose entries are row dot products) was not spelled out | 05 |
| R4 00:57:10 | "A basis is how dimensionality is reduced: infinitely many vectors kept as two" mixes two ideas. Every vector of $\mathbb{R}^2$ needs both basis vectors; dimensionality reduction (PCA) keeps fewer directions than the space has, and loses some information | 06 |
| R4 01:08:56, 01:19:09 to 01:20:11 | He said the right-hand rows are "orthonormal" (they are only orthogonal: map has it); he read $u_1$ as $(0.3, 0.5)$ and corrected it to $(0.3, 0.1)$; $0.3^2$ taken as 0.03 | 06 |
| R4 01:41:04 note | $L$ is lower triangular because products and inverses of lower triangular matrices are; $E_1^{-1}$ just flips the multiplier's sign ($\begin{bmatrix}1&0&0\\2&1&0\\0&0&1\end{bmatrix}$, checked); with a scaling step (as in the Gram-Schmidt example) $L$ has no unit diagonal | 07 (map lists no corrections for 07) |

Two slips in the working files, for whoever maintains them:

- `week-03/working_folder/notes.md` page 2 check says $(a_1 + a_2)^2 - 2a_2^2$ at $a = (0,
  1)$ is "$0 - 2 = -2$". It is $1 - 2 = -1$ (the same line then says $-1$ directly). The
  map's $-1$ is right.
- `notes.md`'s header says metric spaces "were then taught from the slides, and nothing
  more was written here". The week 4 transcript says the instructor wrote throughout on
  pages after "Metric Space" that are not in the export (parts 1 to 3 summaries). The map
  follows the transcript, which is right; the notes header should be corrected.
- Notebook page 1 is also missing a "+" before $(x_n)^p$ (trivial; the post's formula
  will have it).

## 6. Order and terms

1. **Triangle inequality** is in 03 by the Shared terms table, but it is property 2 of a
   norm, taught in 01 (R3 01:38:28). Fix: define it in 01; 03 reuses it for the metric.
2. **Projection** is in 06, but 02's first visual is "the dot product as projection
   (shadow of one arrow on another)" and 03's $\alpha v$ is the projection of $u$ on $v$.
   Fix: define projection in 02 with the shadow figure; 06 reuses it.
3. **"Why the method works" in 06 needs elementary (lower triangular) matrices,** which 07
   defines. The instructor also introduced elementary matrices after the break as the
   answer to that very question (R4 01:24:21, 01:35:35). Fix: move the "why it works"
   heading to the end of 07 (the argument: $L A^\top A = U$, right side $R = LA^\top$,
   $RR^\top = UL^\top$ is upper triangular and symmetric, so diagonal: checked). 06 ends
   with a line pointing forward.
4. **Unit vector** is listed in 01 but no 01 heading covers it; week 1 post 03 already
   defines $\hat i, \hat j$. Fix: add "dividing by the norm gives a unit vector" to 01's
   headings and mark the term "(reminder, week 1 post 03)". 05 and 06 depend on it.

Also: 01 will name norm property 3 "positive definite" (the instructor's word, R3
01:38:28) before 02 defines positive definite for matrices. One clause in 01 ("the same
word comes back in post 02") is enough. "Symmetric matrix" is not defined in weeks 1 or 2,
so 02 is the right place. No term is defined in two lectures.

## 7. Splits

1. **Post 06 is at the limit.** R4 00:56:08 to 01:35:35, less the 10 minute break, is
   about 29 minutes of dense working, and the map adds the projection form, a "why"
   proof and a demo on top. Moving "why it works" to 07 (section 6, item 3) takes the
   heaviest added part out. If the owner also keeps the projection form, consider
   splitting 06 into "Orthonormal bases" (00:56:08 to 01:05:24, about 9 minutes, with the
   wrong $\mathbb{R}^3$ example and the basis recall) and "Gram-Schmidt" (01:05:24 to
   01:35:35).
2. **Post 07 is thin** (01:35:35 to 01:43:12, about 7 minutes). It stands alone as an
   idea and links to week 4's LU, so keep it; taking the "why Gram-Schmidt works" heading
   (above) gives it a second purpose.

Other sizes are fine: 01 about 9 min, 02 about 16.5, 03 about 18 (10 in R3, 8 in R4), 04
about 23, 05 about 20.5.

## 8. For "Needs the owner"

1. **The missing 45 minutes of week 3 are probably not lecture.** The transcript ends
   with the instructor asking "should I close the lecture here?" and the class saying yes
   (R3 02:05:46 to 02:06:06). A fuller transcript is likely unnecessary; a glance at the
   video after 02:06 would settle it. Reword the item.
2. **The lecture 3 deck is missing.** The instructor reads from material not in the
   sources at R3 01:37:27 (norm definition), 01:48:13 to 01:49:13 and 01:52:01 to
   01:56:09 (inner product through a matrix, length). Add a request for it.
3. **Gram-Schmidt method:** quote the instructor's own words (R4 01:43:12): the class
   follows only the $A^\top A$ method, and the projection form "is not discussed here".
   The owner's choice stands; this is the evidence for it.
