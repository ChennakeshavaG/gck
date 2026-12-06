# Map check: lecture 2 topic map (week-02)

Checked on 2026-12-06 against:

- `week-02/working_folder/transcript.md` from 01:15:43 to the end (R2), read in full;
- `week-03/working_folder/transcript.md` from 00:00:49 to 01:30:30 (R3), read in full,
  and 01:45:06 to 01:48:13 for the coordinates example that week 3 takes;
- `week-02/working_folder/notes.md`, pages 1 to 7;
- the maps of weeks 1, 3 and 4, for overlaps.

Every matrix and number the map quotes was recomputed with exact fractions. The findings
come first by how much they matter: wrong boundaries, a misread question and a missing
correction, then missing material, then smaller corrections, terms and splits.

## 1. Gaps, wrong boundaries and wrong facts

### 1.1 Post 01 ends too late, so the start of post 02 sits in post 01

Question 3 ends at R2 01:45:45. From 01:45:45 to 01:47:08 the instructor defines a vector
space: the set $V$ with two operations, $+$ (the "inner operation") and $\cdot$ (the "outer
operation"), $(V, +)$ an abelian group, and the first scaling rule, distributivity. The map
gives post 01 the range up to 01:47:00, so the opening of the definition belongs to the
groups post.

Fix: post 01 is R2 01:15:43 to 01:45:45; post 02 is R2 01:45:45 to 02:04:37 (teaching),
with 02:04:37 to 02:07:26 going to Course notes.

### 1.2 The question at R3 00:53:59 is misread, and listed twice

The student asks whether $(0, 0)$ can also be written with the standard basis, just after
the instructor writes $(1, 2) = 1(1, 0) + 2(0, 1)$. The answer is yes:
$(0, 0) = 0 \cdot (1, 0) + 0 \cdot (0, 1)$; whatever the components are, they are the
coefficients.

The map records it in two places, both wrong:

- post 03: "can $(0, 0)$ be taken too (yes, and it must be in every subspace)". The time is
  outside post 03's range, and the answer is not what was said.
- post 05: "can $(0,0)$ be in a basis (no: a set holding 0 is dependent)". This is a
  different question.

Fix: delete it from post 03. In post 05, keep it as "can $(0, 0)$ be written this way too?
Yes, with both coefficients 0". The fact that a set holding $0$ is dependent may stay as
something added, marked as added.

### 1.3 A correction is missing in post 03, and the one listed points at the wrong exchange

At R3 00:27:59 a student explains why the solutions of $Ax = b$ ($b \neq 0$) are not a
subspace: $A(x_1 + x_2)$ is not $b$. The instructor does not accept this and gives a
different reason (the zero vector is not a solution). The transcript's note says the
student was right: $A(x_1 + x_2) = b + b = 2b \neq b$, so the sum of two solutions is not a
solution. Both reasons are valid.

The map instead says "a student's correct reason in problem 2 (the sum has $x = 2$) is the
reason the post uses". In problem 2 the student and the instructor agree; nothing there
needs correcting.

Fix: replace that line with "the student's reason for $Ax = b$ (the sum gives $2b$) is
correct, although the instructor set it aside; the post gives both reasons". Problem 2
can keep the student's $(2, b_1 + b_2)$ as its working.

### 1.4 Post 04 ends too late, so the start of the basis sits in post 04

Slide 32, "Basis of vector space", comes up at R3 00:51:32. From there to 00:53:30 the
instructor explains why a basis matters (PCA, dimensionality reduction) and writes
$(1, 2)$ and $(a, b)$ in the standard basis. Post 05's headings already hold this ("why a
basis ... the link to PCA"), but the time range gives it to post 04.

Fix: post 04 is R3 00:30:54 to 00:51:32 (linear combination starts at 00:30:54, not
00:31:00); post 05 starts at 00:51:32.

### 1.5 The $\mathbb{R}^3$ bases were read from video frames, with one difference from the textbook

The map's "Gaps" says the $\mathbb{R}^3$ entries are a guess. Part 3 of the R3 transcript
(01:08:39) reads both sets from video frames:
$\{(1,0,0), (1,1,0), (1,1,1)\}$ and $\{(0.5, 0.8, 0.4), (1.8, 0.3, 0.3), (-2.2, -3.3, 1.5)\}$.
Part 4's note gives the textbook's third vector as $(-2.2, -1.3, 3.5)$ instead. Both
readings give a basis: the determinants are $-102/25 = -4.08$ (frames) and
$-138/25 = -5.52$ (textbook), and the first set has determinant 1.

Only the $\mathbb{R}^4$ set (01:09:40) was not read from the screen.

Fix: in "Gaps", say the $\mathbb{R}^3$ sets were read from frames, the third vector of
the second set differs from the textbook, either works, and the post uses the frames
reading (or a rebuilt set). Keep the $\mathbb{R}^4$ set as the one that must be rebuilt.

### 1.6 Post 02's count of the rules does not match the lecture

The map says "an abelian group under addition plus scalar multiplication with four rules
(eight in all)". The lecture and notes page 3 count it differently: five for $(V, +)$
(closure, associativity, identity, inverse, abelian) plus three for scaling
(distributivity, counted once although it has two forms; associativity; the neutral
element 1). The textbook count is four plus four, with closure left implicit and the two
distributive laws counted separately. Neither list in the lecture names closure under
scaling ($\lambda x \in V$), though the examples check it.

Fix: change the heading to "the eight rules: the lecture's count (five for addition, three
for scaling) and the usual count (four and four), side by side", and add a correction:
closure under scaling is part of the definition, shown in the examples but not on the
lecture's list.

### 1.7 Post 04 leaves out two worked examples and a rule

The headings say only "testing with Gaussian elimination". The range holds:

- Example 3 (R3 00:40:29): a $2 \times 3$ matrix, reconstructed from the spoken working as
  $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 4 \end{bmatrix}$. One step gives
  $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & -2 \end{bmatrix}$: pivots in columns 1 and 3,
  column 2 is twice column 1. Recomputed: correct.
- The rule said with it: a non-pivot column is a combination of the pivot columns to its
  left.
- Example 4 (00:41:30 to 00:44:03): three vectors in $\mathbb{R}^4$, all pivot columns,
  with the "what if" (no third pivot, so the third vector is dependent on the first two).
  The numbers are not in any source (perhaps textbook Example 2.14).
- The method as the instructor gives it for the exam (00:44:03): vectors as columns, row
  reduce, all pivot columns means independent.

The map's correction "The $\mathbb{R}^4$ example's numbers are not in any source" is
unclear, because post 04 has two examples in $\mathbb{R}^4$: the slide 26 example (four
coefficient vectors, numbers known) and Example 4 (numbers unknown).

Fix: add the three items as headings, add "Example 3's matrix is rebuilt from the spoken
row operation" to Corrections, and name Example 4 in the line about missing numbers.

### 1.8 Course notes misstate the R3 exam remark

The map says "exam remarks (subspace and basis questions)". The only exam remark in R3 is
at 00:44:03 and is about checking linear independence. There is none about subspaces or
bases.

Fix: "exam remark: given vectors, check whether they are linearly independent, by the
pivot-column method (the method itself is in post 04)". For R2, add the details of the
extra class: one day only, Tuesday, Thursday or Friday after 7 pm, a mail will be sent
(02:04:37 to 02:06:33), and that students could leave for another lecture (02:07:21).

### 1.9 Post 05 leaves out four pieces

- The ordered basis (R3 01:03:29): the order of $(1, 0), (0, 1)$ must be kept.
- The worked case of statement 3 (01:03:29 to 01:05:29): a student offers $(2, 1)$; the
  matrix $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}$ has no pivot in column 3,
  so $\{(1,0), (0,1), (2,1)\}$ is dependent. Then the build-up: one vector independent,
  two independent, three dependent.
- The data-set link (00:55:46): 10,000 features and 10 lakh examples, keep the columns
  that carry the information.
- $\dim(\mathbb{R}^2) = 2$ circled on notes page 6 as the first sight of dimension.

Fix: add them to the headings.

### 1.10 Post 02 leaves out five pieces

- What a vector is (R2 01:48:48 to 01:52:05): the class's answers ("a column", "don't
  know"), the physics definition (magnitude and direction), and the "collection" drawn as
  an oval: objects whose sums and multiples stay in the collection are vectors.
- The names "inner operation" ($+$) and "outer operation" ($\cdot$), and "left" and
  "right" distributivity (01:46:07 to 01:47:08).
- A column written as a row by the transpose, and as a tuple $(x_1, \dots, x_n)$
  (01:55:12).
- The remark at 02:03:35: matrix multiplication is not commutative ($AB \neq BA$), but
  matrix addition is ($A + B = B + A$).
- The two-component and three-component columns as collections beside the axes (01:54:10).

The first item overlaps week 1 post 03, which already teaches the closure definition of a
vector with polynomials. Fix: add the headings, and say post 02 recalls week 1 post 03 in
a line and adds only what is new (the eight rules make it exact).

### 1.11 Post 03 leaves out two remarks

- R3 00:07:46: inside $\mathbb{R}^3$, "$\mathbb{R}^2$ or $\mathbb{R}$ may become
  subspaces". The map's heading turns this into "lines and planes through the origin",
  which is the correct form but is not marked as a correction (see 2.1).
- R3 00:13:37: the dimension remark. The $y$-axis has one direction, so dimension 1;
  $\mathbb{R}^2$ has 2, $\mathbb{R}^3$ has 3; this is the link to dimensionality
  reduction.

Fix: add both. The second uses "dimension" before post 05 defines it (see 4.1).

## 2. Corrections to add

Slips noted in the transcript or the notes that the map does not list:

1. R3 00:07:46. $\mathbb{R}^2$ is not a subset of $\mathbb{R}^3$. The subspaces of
   $\mathbb{R}^3$ are $\{0\}$, lines and planes through the origin, and $\mathbb{R}^3$.
   A plane through the origin is a copy of $\mathbb{R}^2$.
2. R2 01:45:45, $(\mathbb{Z}, \cdot)$: $1/a$ is an integer for $a = 1$ and $a = -1$, and
   $0$ has no inverse at all. One element without an inverse (2) is enough.
3. R2 01:42:21, $(\mathbb{N}_0, +)$: $0$ is its own inverse; every other element has
   none. One is enough (notes page 2 check).
4. R2 01:39:20: "take any two real numbers" means any two elements of $\mathbb{N}_0$.
5. R2 02:03:35: "therefore it is an abelian group", corrected by the instructor at once to
   "a vector space".
6. R3 00:55:46: the instructor links basis and PCA loosely. Dropping columns that are
   combinations of others removes redundancy; PCA builds a new basis from all the
   features and keeps the directions with the most variation.
7. R3 01:11:15: for finite-dimensional spaces, $\dim U = \dim V$ if and only if $U = V$.
8. R3 01:12:16: the nullity is the dimension of the null space, equal to the number of
   non-pivot columns (one free variable each). The non-pivot columns are not "the vectors
   mapped to zero", as the speech suggests. The map's rank-nullity line fixes the formula
   but not this.
9. R3 01:10:08: the instructor says the $\mathbb{R}^4$ set "may not be linearly
   independent". If it is the textbook set, it is independent, and fails to be a basis
   only because three vectors cannot span $\mathbb{R}^4$. The post's rebuilt set should be
   independent, so that the point is the missing fourth direction.
10. R3 00:49:27: "rank = number of non-zero rows" means the non-zero rows of the echelon
    form.
11. R3 00:50:29: "rank less than the number of columns gives infinitely many solutions"
    holds for the homogeneous system here, which always has the zero solution.

The map's existing corrections were each checked:

| Correction in the map | Verdict |
| --- | --- |
| $\mathbb{N} = \{1, 2, \dots\}$, $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ | Right (R2 01:22:17 note, notes page 1). |
| Associativity is grouping, not interchanging | Right (01:25:16 note). |
| Identity for multiplication is 1 | Right (01:27:01 note). |
| Identity is one fixed element | Right (01:31:50 note). |
| Identity and inverse laws are two-sided | Right (note after 01:29:39). |
| $b = 2i - j$ in the arrow example | Right: $(i + j) + (2i - j) = 3i + 0j$; with $i - j$ the sum would be $2i$. |
| Polynomials of degree at most 2 | Right: $x^2 + (-x^2) = 0$ is not quadratic, and the lecture's own $b = x - 3$ has degree 1. |
| Zero matrix, not identity matrix | Right (02:03:35 note). |
| The scalar may be 0 | Right, but it comes from week 1 post 03, not from this lecture. Keep as a reminder. |
| Trivial subspaces are $\{0\}$ and $V$ | Right (notes page 5 writes $\phi$). |
| Line $x = 1$ fails at once, no 0 | Right (00:16:20 note). |
| "Dependent" and "independent" swapped in speech | Right: 00:38:27 and 00:39:28, and the run-together sentence at 00:37:26. |
| Slide 31 "less than $k$" is "at most $k$" | Right. |
| Independence alone is not enough for a basis | Right (01:10:08 note). For exactly $n$ vectors in $\mathbb{R}^n$ it is enough; say so. |
| Rank-nullity: rank + nullity = $n$, the number of columns | Right. |
| Row reduction to the standard basis is loosely put | Right (01:08:39 notes). |
| First entry of $x_4$ is $-1$ | Right: with $-1$, $8 - 2(-1) = 10$ as on the page. With $+1$ the pivots would still be columns 1, 2, 4, so the slip changes the working, not the answer. |

## 3. Facts in the map, recomputed

All right:

- Coordinates of $(3, 4)$ in the basis $(1, 1), (1, -1)$: $(7/2, -1/2)$.
- Slide 26 example: the matrix of coefficient columns reduces to
  $\begin{bmatrix} 1 & 0 & 0 & -7 \\ 0 & 1 & 0 & -15 \\ 0 & 0 & 1 & -18 \\ 0 & 0 & 0 & 0 \end{bmatrix}$,
  so $7x_1 + 15x_2 + 18x_3 + x_4 = 0$ and the four new vectors are dependent.
- $\mathbb{R}^5$ example: pivots in columns 1, 2 and 4, so $x_1, x_2, x_4$ are a basis of
  the span; $x_3 = -x_1 + 2x_2$; dimension 3.
- $(1, 1), (2, 1)$ independent; $(1, 1), (2, 2)$ dependent with $(-2, 1)$, $(-4, 2)$,
  $(-6, 3)$.
- $(1, 1), (1, -1)$ independent (pivots in both columns after $R_2 - R_1$).
- The three group exercises and their verdicts.

The coordinates of $(2, 1)$ in the same basis, $(3/2, 1/2)$, are taught at R3 01:46:09,
inside lecture 3. The week 3 map takes them, as a reminder pointing to post 05. No overlap.

## 4. Order and terms

### 4.1 Terms used before they are defined

- "Span" is in post 04's demo ("see the span fill the plane or collapse to a line"), but
  post 05 defines span. Fix: call it "all the combinations" in post 04, or move the demo
  to post 05.
- "Dimension" and "dimensionality reduction" are used in post 03 (00:02:34 and 00:13:37),
  and dimension is defined in post 05. Fix: post 03 explains "dimension" as the number of
  directions, in a line, and links to post 05. Add "dimensionality reduction" to the
  table under 03.

### 4.2 Terms defined twice

- "Closure" is already defined in week 1 post 03 (the closure definition of a vector).
  Post 01 should give the formal version for a binary operation and link to week 1
  post 03.
- Several post 04 and 05 terms come from week 1: rank (post 07), pivot column and free
  variable (post 06), Gaussian elimination (post 05 and 06), homogeneous system and
  trivial solution (post 10), transpose (post 05), $\mathbb{R}^n$ (post 02), identity
  matrix (post 11). The map has a Links line only on post 02. Fix: add Links lines to
  posts 01, 03, 04 and 05 naming these reminders. Post 03 should link to week 1 post 10,
  since the null space is the solution set of $Ax = 0$ studied there.

### 4.3 Terms missing from the table

- 01: operand.
- 02: scalar multiplication (formal), inner operation, outer operation, $n$-tuple, row
  vector.
- 03: dimensionality reduction.
- 05: ordered basis, minimal generating set, maximal linearly independent set.

## 5. Questions

Every `[Q]` in the ranges was checked.

- R2: 01:34:37, 01:39:10, 01:40:21, 01:42:54 (post 01) and 01:57:04 (post 02) are kept.
  02:06:02, 02:06:20 and 02:07:21 are course administration; add them to Course notes
  (see 1.8).
- R3: 00:25:32 is kept in post 03. 00:53:59 is misread (see 1.2).
- No question is missing apart from these.

## 6. Splits

Lengths of lecture time with the corrected ranges:

| Post | Time | Judgement |
| --- | --- | --- |
| 01 | 30 min | Full but even: one definition, three exercises. Keep. |
| 02 | 19 min | Keep. |
| 03 | 30 min | Three problems, a proof and $Ax = b$. At the upper limit; keep. |
| 04 | 21 min | Four worked examples once 1.7 is added. Keep. |
| 05 | 27 min | The densest: four definitions, a theorem, three worked examples. |

Post 05 could split at R3 01:10:08 into "span and basis" (00:51:32 to 01:10:08, about
19 minutes) and "dimension, rank-nullity and finding a basis" (01:10:08 to 01:14:22 and
01:25:51 to 01:30:30, about 9 minutes). The second part would be thin but has its own
worked example. Recommendation: keep one post, and split there only if the draft runs well
past 2,500 words.

## 7. Notes on the sources

- R3 parts 3 and 4 overlap from 01:06:34 to 01:08:39: two cleanings of the same stretch
  (standard basis, $(1, 1), (1, -1)$, the point $(3, 4)$). They agree. The writer of
  post 05 should read them as one stretch.
- The cleaned parts leave short holes: R2 01:22:17 to 01:23:22; R3 00:21:37 to 00:22:15
  and 00:44:03 to 00:45:08. The speech on each side follows on, and part 3 recaps
  what came before, so nothing of substance seems lost.
- R2 part 6 notes that the two notebook folders looked swapped. `notes.md` was typed
  later, finds pages 1 to 3 identical in both versions, and is consistent with the map.
  No action needed.
- Week 1's map gives its post 11 "plus 01:15:43 for the second example's end". The
  second inverse example ends at 01:06:21 and the question about it at 01:07:28; no
  material overlaps with this map.
