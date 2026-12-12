# Topic map: MFML lecture 2 (posts in week-02)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/`
Date for the posts: 2026-11-15 (the day lecture 2 began).

Sources (see `../../lecture-plan.md`):

- `week-02/working_folder/transcript.md` from 01:15:43 to the end (R2 below).
- `week-03/working_folder/transcript.md` from 00:00:49 to 01:30:30 (R3 below).
- Notebook: `week-02/working_folder/notes.md`, pages 1 to 3 (15 Nov) and 4 to 7 (21 Nov).
- The lecture 2 deck is not in the sources. Slides 23 to 36 were read from video frames
  and are typed in R3 part 3. Other slide content is rebuilt from what is said.

The first 75 minutes of R2 finish lecture 1 and belong to week 1 (posts 08 to 11 there).

Revised 2026-12-06 after the map check (`checks/map-check.md`): ranges, gaps,
questions, corrections, terms and links. Ranges join without holes; the break R3
01:14:22 to 01:25:51 goes to no post. The cleaned parts leave short holes in the speech
(R2 01:22:17 to 01:23:22 and 01:41:02 to 01:41:23; R3 00:21:37 to 00:22:15 and 00:44:03
to 00:45:08); the speech on each side follows on, and nothing of substance seems lost. R3
parts 3 and 4 overlap from 01:06:34 to 01:08:39 (two cleanings of the same stretch, which
agree): the writer of post 05 reads them as one stretch.

## 01-from-operations-to-groups.md: "[Draft] Binary operations and groups"

- R2 01:15:43 to 01:45:45 (why vector spaces, binary operations, structures, why groups
  first, the four properties, the abelian property, exercises 1 to 3).
- Notes: week 2 pages 1 and 2.
- Headings: why this abstraction matters (an image and a data set as matrices whose
  columns are vectors; the rules that make adding and scaling safe); a binary operation
  on two operands, and closure ($+$ and $-$ on $\mathbb{N}$; the formal version of the
  closure idea from week 1 post 03); a structure (a set with an operation); group:
  closure, associativity, identity, inverse; abelian; uses named in passing
  (cryptography, graphics); exercise 1: $(\mathbb{Z}, +)$ is an abelian group, all five
  conditions checked; exercise 2: $(\mathbb{N}_0, +)$ is not (no inverses); exercise 3:
  $(\mathbb{Z}, \cdot)$ is not (2 has no inverse).
- Visuals: a checklist grid, sets as rows ($\mathbb{N}$, $\mathbb{N}_0$, $\mathbb{Z}$,
  $\mathbb{Z}$ with $\cdot$) and properties as columns, each cell a tick or the
  counterexample that breaks it; a number line showing $\mathbb{N}_0$ with the missing
  inverses of 2 and 3; for Java readers, an interface with `combine`, `identity`,
  `inverse` and the laws as tests.
- Kept questions: a student does not follow the question (01:34:37; answer by restating
  it: show that $(\mathbb{Z}, +)$ is an abelian group, all five conditions); will the exam
  give $\mathbb{Z}$ and ask for all five conditions (01:39:10; yes, also a course note);
  will it say addition or multiplication (01:40:21; the operation is always named, and
  changes the answer); does the dot mean multiplication (01:42:54; yes).
- Corrections: 0 is listed in $\mathbb{N}$ once and treated as outside it later: the
  post fixes $\mathbb{N} = \{1, 2, \dots\}$ and $\mathbb{N}_0 = \{0, 1, 2, \dots\}$;
  associativity is grouping, not "interchanging" (that is commutativity); the identity
  for multiplication is 1; the identity is one fixed element, not "any number"; the
  identity and inverse laws are two-sided; "take any two real numbers" (01:39:20) means
  any two elements of $\mathbb{N}_0$; in $(\mathbb{N}_0, +)$, 0 is its own inverse and
  every other element has none, and one element without an inverse is enough (01:42:21,
  notes page 2); in $(\mathbb{Z}, \cdot)$, $1/a$ is an integer for $a = 1$ and $a = -1$,
  0 has no inverse at all, and one element without an inverse (2) is enough (01:45:45).
- Links: week 1 post 03 (the closure idea of a vector).

## 02-vector-spaces.md: "[Draft] Vector spaces: the eight rules"

- R2 01:45:45 to 02:04:37 (the closing line at 02:04:37, "both examples are vector
  spaces", included).
- Notes: week 2 pages 2 and 3. Week 1 post 03 already gave the closure idea of a vector,
  the arrows $\hat{i}, \hat{j}$ and the polynomials: recall it in a line and add only what
  is new (the eight rules make it exact).
- Headings: a set $V$ with two operations, $+$ (the "inner operation") and $\cdot$ (the
  "outer operation", multiplication by a real number); $(V, +)$ an abelian group, and
  three rules for scaling: distributivity, left and right (01:46:07 to 01:47:08),
  associativity, the neutral element 1; the eight rules: the lecture's count (five for
  addition, three for scaling) and the usual count (four and four, closure left
  implicit, the two distributive laws counted apart), side by side; a student's question
  about the identity appearing in both lists; what a vector is now (01:48:48 to 01:52:05:
  the class's answers "a column" and "don't know", the physics definition with magnitude
  and direction, the point $(2, 3)$ as $2\hat{i} + 3\hat{j}$, the sum of two arrows, and
  the "collection" drawn as an oval: objects whose sums and multiples stay in it are
  vectors); polynomials of degree at most 2 as vectors; two-component and
  three-component columns as collections beside the axes (01:54:10); a column written as
  a row by the transpose, and as an $n$-tuple $(x_1, \dots, x_n)$, the columns of a data
  set (01:55:12); proof that $\mathbb{R}^n$ is a vector space, rule by rule; $m \times n$
  matrices form a vector space, with the remark that matrix multiplication is not
  commutative ($AB \neq BA$) but matrix addition is ($A + B = B + A$) (02:03:35).
- Visuals: the eight rules as a two-column card (addition side, scaling side) with one
  example each in $\mathbb{R}^2$ drawn as arrows, and the two counts shown against it;
  three "is it a vector space?" cases side by side (arrows, polynomials, matrices) with
  the same operations shown; the $\mathbb{R}^n$ proof as a table, rule on the left and the
  one-line reason on the right.
- Kept question: why the identity appears in both the group list and the scaling list
  (01:57:04; one is the zero vector for addition, the other is the scalar 1).
- Corrections: the vector $b$ in the arrow example is $2i - j$; "quadratic polynomials"
  must be "polynomials of degree at most 2" (the sum of two quadratics can be linear); the
  zero matrix is the additive identity, not the identity matrix; "therefore it is an
  abelian group" (02:03:35) is corrected by the instructor at once to "a vector space";
  closure under scaling ($\lambda x \in V$) is part of the definition: the examples check
  it, but neither of the lecture's lists names it. Reminder, not from this lecture: the
  scalar may be 0 (week 1 post 03).
- Links: week 1 post 03 (vector, $\hat{i}, \hat{j}$, column vector), week 1 post 02
  ($\mathbb{R}^n$), week 1 post 05 (transpose), week 1 post 11 (identity matrix); ML post on
  features as columns.

## 03-subspaces-and-the-null-space.md: "[Draft] Subspaces, and the null space of a matrix"

- R3 00:00:49 to 00:30:54. Notes: week 2 pages 4 and 5.
- Headings: why subspaces (dimensionality reduction: data that lies on a smaller flat
  piece of space); definition; the two-condition test (closed under addition and
  scaling, and it holds 0); the subspaces of $\mathbb{R}^2$ and $\mathbb{R}^3$ (the origin,
  lines and planes through it, the whole space; said in the lecture as "$\mathbb{R}^2$ or
  $\mathbb{R}$ may become subspaces" of $\mathbb{R}^3$, 00:07:46); the dimension remark
  (00:13:37: the $y$-axis has one direction, so dimension 1; $\mathbb{R}^2$ has 2,
  $\mathbb{R}^3$ has 3; the link to dimensionality reduction), with "dimension" explained
  in a line as the number of directions and a link to post 05; problem 1: the $y$-axis is
  one; problem 2: the line $x = 1$ is not (the student's working: the sum
  $(2, b_1 + b_2)$ has $x = 2$); problem 3: the square $[-1, 1]^2$ is not; the null space
  of $A$ is a subspace (proof); the solutions of $Ax = b$ with $b \neq 0$ are not, for two
  reasons (the sum of two solutions gives $2b$; the zero vector is not a solution);
  trivial subspaces.
- Visuals: three panels for the three problems, each with the two vectors and the sum
  or multiple that leaves the set; a "through the origin" panel of lines and planes; a
  demo: drag two points on a candidate set and see whether their sum and multiples stay
  inside.
- Kept question: how the sum condition was done for the null space (00:25:32; show it
  again in steps).
- Corrections: the trivial subspaces are $\{0\}$ and $V$ (notes page 5 writes $\phi$, the
  empty set, which is not a subspace); the line $x = 1$ fails at once because it does not
  hold 0; the student's reason for $Ax = b$ at 00:27:59 (the sum gives $2b$, not $b$) is
  correct, although the instructor set it aside for his own (0 is not a solution): the
  post gives both; $\mathbb{R}^2$ is not a subset of $\mathbb{R}^3$: the subspaces of
  $\mathbb{R}^3$ are $\{0\}$, lines and planes through the origin, and $\mathbb{R}^3$, and
  a plane through the origin is a copy of $\mathbb{R}^2$ (00:07:46).
- Links: week 1 post 10 (the null space is the solution set of $Ax = 0$ studied there:
  homogeneous system, trivial solution), week 1 post 02 ($\mathbb{R}^n$), week 2 post 02;
  post 05 for dimension.

## 04-linear-independence.md: "[Draft] Linear combinations and linear independence"

- R3 00:30:54 to 00:51:32. Notes: week 2 pages 5 and 6. Deck slides 23 to 31 (from frames).
- Headings: linear combination; independent and dependent, defined by $\sum \lambda_i
  x_i = 0$ only for all $\lambda_i = 0$; $(1,1), (2,1)$ independent and $(1,1), (2,2)$
  dependent, drawn; why it matters (a redundant feature is a combination of others);
  testing with Gaussian elimination (pivot columns are independent, the rest are
  combinations of them); example 3 (00:40:29): $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 4
  \end{bmatrix}$, one step $R_2 \to R_2 - 2R_1$ gives $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0
  & -2 \end{bmatrix}$, pivots in columns 1 and 3, column 2 is twice column 1; the rule
  said with it: a non-pivot column is a combination of the pivot columns to its left;
  example 4 (00:41:30 to 00:44:03): three vectors in $\mathbb{R}^4$ as columns, all pivot
  columns, so independent, with the "what if" (no third pivot: the third vector depends
  on the first two, and the first two alone are independent); the method as given for
  the exam (00:44:03): vectors as columns, row reduce, all pivot columns means
  independent; four vectors built from independent $b_1, \dots, b_4$ (slide 26) turn out
  dependent, $7x_1 + 15x_2 + 18x_3 + x_4 = 0$; rank as the number of non-zero rows of the
  echelon form, or of pivot columns; rank $\le \min(m, n)$, and more than $k$
  combinations of $k$ vectors are always dependent (slide 31).
- Visuals: two-panel pair of arrows (spread apart against on one line); step panels of
  an elimination with the non-pivot column written as a combination of pivot columns; a
  demo: drag two arrows in the plane and see all their combinations fill the plane or
  collapse to a line (the word "span" waits for post 05).
- Kept question: none from students in this range.
- Corrections: "dependent" and "independent" swapped in speech (00:37:26, 00:38:27,
  00:39:28); the slide's "less than $k$" pivots is "at most $k$"; example 3's matrix is
  rebuilt from the spoken row operation, the screen not being in the sources; example 4's
  numbers are not in any source (perhaps textbook Example 2.14): use a rebuilt example
  and say nothing about the original numbers (the slide 26 numbers are known and used as
  they are); "rank = number of non-zero rows" (00:49:27) means the non-zero rows of the
  echelon form; "rank less than the number of columns gives infinitely many solutions"
  (00:50:29) holds for the homogeneous system here, which always has the zero solution.
- Links: week 1 posts 05 and 06 (Gaussian elimination, pivot column, free variable), 07
  (rank), 10 (homogeneous system, trivial solution).

## 05-basis-span-and-dimension.md: "[Draft] Span, basis and dimension"

- R3 00:51:32 to 01:14:22, then 01:25:51 to 01:30:30. Notes: week 2 pages 6 and 7. Deck
  slides 32 to 36 (frames) and the basis and dimension deck (not in sources).
- Headings: why a basis (slide 32: pivot columns keep what matters, the dependent ones
  are redundant; a few vectors stand for every point; the link to PCA in the ML subject);
  $(1, 2)$ and $(a, b)$ in the standard basis, with the student's question about $(0, 0)$;
  $\dim(\mathbb{R}^2) = 2$ circled on notes page 6 as the first sight of dimension, and the
  three vectors for $\mathbb{R}^3$; the data-set link (00:55:46: 10,000 features and 10
  lakh examples, keep the columns that carry the information); generating set and span;
  basis as the smallest (minimal) generating set; the four equivalent ways to say
  "basis", including the maximal linearly independent set; the ordered basis (01:03:29:
  the order of $(1, 0), (0, 1)$ is kept); statement 3 worked (01:03:29 to 01:05:29): a
  student offers $(2, 1)$, $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}$ has no
  pivot in column 3, so $\{(1,0), (0,1), (2,1)\}$ is dependent, then the build-up (one
  vector independent, two independent, three dependent); statement 4, the unique
  representation; the standard basis; a basis is not unique: $(1,1), (1,-1)$, with the
  coordinates of $(3, 4)$ in it ($7/2, -1/2$); bases of $\mathbb{R}^3$, and a set in
  $\mathbb{R}^4$ that is not one; dimension; $\dim U \le \dim V$; the rank-nullity
  theorem; the $y$-axis has dimension 1; finding a basis of a span by row reduction
  (four vectors in $\mathbb{R}^5$, basis $x_1, x_2, x_4$, $x_3 = -x_1 + 2x_2$, dimension 3).
- Visuals: the same point $(3, 4)$ drawn on the standard grid and on the skewed grid of
  $(1,1), (1,-1)$, with its two sets of coordinates; step panels for the $\mathbb{R}^5$
  example with pivot columns picked out and mapped back to the original vectors; a
  rank plus nullity bar (columns split into pivot and free).
- Kept question: can $(0, 0)$ be written this way too (00:53:59; yes,
  $(0, 0) = 0 \cdot (1, 0) + 0 \cdot (0, 1)$: whatever the components are, they are the
  coefficients). Added beyond the lecture, marked as added: $(0, 0)$ cannot be in a
  basis, because a set holding 0 is dependent.
- Corrections: independence alone is not enough for a basis, it must also span (for
  exactly $n$ vectors in $\mathbb{R}^n$ independence is enough, which is probably what
  "most of the problems" means); rank-nullity is $\operatorname{rank} +
  \operatorname{nullity} = n$, the number of columns; the nullity is the dimension of the
  null space, equal to the number of non-pivot columns (one free variable each), and the
  non-pivot columns are not "the vectors mapped to zero" (01:12:16); turning a basis into
  the standard basis by row reduction is loosely put (row reduction shows that the
  vectors are independent and span); the first entry of $x_4$ is $-1$; the link between
  basis and PCA is loose (00:55:46): dropping columns that are combinations of others
  removes redundancy, while PCA builds a new basis from all the features and keeps the
  directions with the most variation; for finite-dimensional spaces $\dim U = \dim V$ if
  and only if $U = V$ (01:11:15); the $\mathbb{R}^4$ set "may not be linearly independent"
  (01:10:08): if it is the textbook set it is independent, and fails to be a basis only
  because three vectors cannot span $\mathbb{R}^4$; the post's rebuilt set is independent,
  so that the point is the missing fourth direction.
- Gaps: the two other bases of $\mathbb{R}^3$ were read from video frames (R3 part 3,
  01:08:39): $\{(1,0,0), (1,1,0), (1,1,1)\}$ and $\{(0.5, 0.8, 0.4), (1.8, 0.3, 0.3),
  (-2.2, -3.3, 1.5)\}$. The textbook (Example 2.16) has $(-2.2, -1.3, 3.5)$ as the third
  vector. Both readings are bases (determinants $-4.08$ and $-5.52$; the first set has 1):
  the post uses the frames reading, or a rebuilt set. The $\mathbb{R}^4$ set (01:09:40) was
  not read from the screen: rebuild it.
- Links: week 1 posts 06 (pivot column, free variable) and 07 (rank); week 2 posts 03
  (null space, the $y$-axis) and 04 (independence, the pivot-column test). Week 3 takes the
  coordinates of $(2, 1)$ in the same basis (R3 01:46:09) as a reminder pointing here.

## Course notes (week page)

- Exam: given $\mathbb{Z}$ and an operation, all five group conditions must be checked
  (R2 01:39:10); the question always names the operation (01:40:21).
- An extra class, one day only, on a Tuesday, Thursday or Friday evening after 7 or
  7:30 pm, because assignments and quizzes start this week; a mail will be sent when it
  is fixed (R2 02:04:37 to 02:06:33, with the students' questions at 02:06:02 and
  02:06:20).
- The day's notes shared: "Lecture 1 continued" and "Lecture 2" (R2 02:06:51).
- Students could leave for another lecture already started (R2 02:07:21).
- The class on the 21st ran from 4:30 to 6:30, with a five-minute break (R3 01:14:22;
  the break, to 01:25:51, goes to no post).
- Exam remark: given vectors, check whether they are linearly independent, by the
  pivot-column method (R3 00:44:03; the method itself is in post 04).

## Shared terms

| Term | Defined in |
| --- | --- |
| binary operation, operand, closure (formal, for an operation), structure, group, identity (neutral) element, inverse element, associativity, abelian (commutative) group, $\mathbb{N}$, $\mathbb{N}_0$, $\mathbb{Z}$ | 01 |
| vector space (formal), the eight rules, scalar multiplication (formal), inner operation, outer operation, field of scalars (named), additive identity, $n$-tuple, row vector | 02 |
| subspace, trivial subspace, null space (kernel), dimensionality reduction | 03 |
| linear combination, linearly independent, dependent, redundant feature (link to ML) | 04 |
| generating set, span, minimal generating set, maximal linearly independent set, basis, ordered basis, standard (canonical) basis, coordinates, dimension, nullity, rank-nullity theorem | 05 |
| reminders: $\mathbb{R}^n$ (week 1 post 02); vector (closure idea), $\hat{i}, \hat{j}$, column vector (week 1 post 03); Gaussian elimination, transpose (week 1 post 05); pivot column, free variable (week 1 post 06); rank (week 1 post 07); homogeneous system, trivial solution (week 1 post 10); identity matrix (week 1 post 11) | linked |

## Needs the owner

- The lecture 2 deck is missing; slides 23 to 36 were read from the recording. If the
  deck is on the course page, put it in `week-02/` as `slides.pdf`.
- The expectations sheet lists "field" for lecture 2. The lecture said little about
  fields; post 02 names it in one line. Say if you want it taught in full.
- Post 05 is the densest of the five (about 27 minutes: four definitions, a theorem,
  three worked examples). The check suggests keeping one post and splitting at R3
  01:10:08 ("span and basis" against "dimension, rank-nullity and finding a basis") only
  if the draft runs well past 2,500 words. Say if you want the split now.

Decided 2026-12-13 (owner: "go with your recommendations"):
- Field: one sentence in post 02, as in class; not taught in full.
- Post 05: kept as one post. Its prose is about 3,250 words, close to the other long
  posts of weeks 1 to 4 (2,700 to 3,100), so no split.
- The lecture 2 deck is still missing: owner action.
