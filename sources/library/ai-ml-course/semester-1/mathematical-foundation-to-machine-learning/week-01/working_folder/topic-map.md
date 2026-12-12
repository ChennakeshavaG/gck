# Topic map: MFML lecture 1 (posts in week-01)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/`
Date for the posts: 2026-10-25 (the day lecture 1 began).

Sources (see `../../lecture-plan.md`):

- `week-01/working_folder/transcript.md`, all of it (W1 below).
- `week-02/working_folder/transcript.md` from 00:01:03 to 01:15:43 (W2 below). The lecture 1
  material ends at 01:08:55; the break runs to 01:15:43 and goes to no post. At 01:15:43
  lecture 2 starts (week 2 post 01).
- Slides: `week-01/working_folder/slides.md` (the Lecture 1 deck, 62 slides).
- Notebook: `week-01/working_folder/notes.md`, pages 1 to 8 (pages 1 to 3 and 4 to the top
  of 5 on 25 Oct; marks on page 4, the bottom of page 5, and pages 6 to 8 on 15 Nov).
- Two decks shown in class are not in the sources: "the other deck" used for echelon forms
  (W1 01:27:45 to 01:41:05; the owner does not have it, 2026-12-06), and the deck with the
  two inverse examples (W2 01:01:12 to 01:06:21, "shared in the last class"). Posts 06 and
  11 rebuild what they need from them.
- Sample post: 04 (in writing as of 2026-12-06).

Revised 2026-12-06 after the map check (`checks/map-check.md`): ranges, gaps, slides with no
post, questions, corrections and terms. The section added on 2026-12-06 for posts 08 to 11
is folded into the body. Ranges join without holes; the W2 break 01:08:55 to 01:15:43 goes
to no post.

Posts link to each other by these file names. Links into the ML subject use
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/...` (written "ml/..." below).

## What the lecture reached

Lecture 1 was taught in all of the W1 recording and the first 68 minutes of the W2
recording (00:01:03 to 01:08:55), as `lecture-plan.md` says. All of it is in this week's
posts, 01 to 11.

Slides shown or worked in class: W1, slides 1, 2, 4 to 10, 13 to 17 and 25; W2, slide 30's
system (worked in the notebook), 41 to 47 and 49, and 54 to 57. Slide 40's list of row
operations was taught from notes page 3, and slide 53's definition from the other deck.
Slides not named as on screen in either recording: 3, 11 and 12, 18 to 24, 26 to 29, 31 to
39, 48 (on screen with 47 and 49, not discussed), 50 to 52, and 58 to 62. Each of them still
feeds a post below, as material marked added where the class did not cover it.

## 01-why-linear-algebra.md: "[Draft] Why machine learning needs linear algebra"

- W1 00:06:58 to 00:07:59 (course outcomes, maths as the backbone of an algorithm),
  00:09:55 to 00:10:56 (explaining a bug in maths terms), 00:11:45 to 00:18:18 (what the
  16 sessions cover and why), 00:23:37 to 00:28:48 (rules against data, a data set is a
  matrix). The rest of 00:01:54 to 00:23:37 is course administration (Course notes).
- Slides: 1. Notes: none.
- Headings:
  1. Rules written by hand against patterns learned from data (the even or odd example:
     the Python program, then the table of numbers and labels, the $2n$ and $2n + 1$
     pattern, train and test rows)
  2. A data set is a matrix (rows are cases, columns are features; the timetable)
  3. Where the course is going, and why each part matters: solving systems; vector spaces,
     independence and basis (redundant columns, PCA); length, distance and angle
     (similarity between columns); decompositions and SVD; matrix approximation
     (the rank 1, 2 and 5 image); vector calculus (gradients for training); optimization,
     PCA and SVMs
  4. Why the maths is worth knowing as an engineer (maths as the backbone of an algorithm;
     explaining a bug in maths terms)
- Visuals: the even or odd table drawn as a matrix with train and test rows marked; a
  course map figure (topic, then the machine learning use it serves); a redrawn
  low-rank image example: a small made-up grey picture as a grid of numbers, shown at
  full rank and at rank 1 and 2 (made-up data, not the textbook photo).
- Kept questions: none (no questions in these stretches).
- Added: what "rank" in "rank 5 approximation" means in one line, with a link forward to
  the rank post (07); the term SVD named only.
- Corrections: none.
- Links: ml/week-01/01-what-machine-learning-is (learning from examples, train and test),
  ml/week-01/05-supervised-learning (features and labels),
  ml/week-03/07-feature-engineering-binning-and-encoding (PCA named),
  ml/week-04/03-gradient-descent (where gradients are used).

## 02-linear-equations-lines-planes-hyperplanes.md: "[Draft] Linear equations: lines, planes and hyperplanes"

- W1 00:28:48 to 00:35:14 (through the hyperplane classifier, the first paragraph stamped
  00:35:14); 00:44:49 to 00:46:48 (from "the class turns to systems", the neural network
  layer).
- Slides: 4, 17 (planes only). Notes: page 1, top half.
- Headings:
  1. What "linear" means: power 1 only, terms joined by plus or minus, no variable
     multiplied by another (examples that pass and fail: $y^2 = 4ax$, $x^2 = 4ay$,
     $ax + by + cxy = d$, where the powers in $xy$ add to 2)
  2. Two variables: a line in $\mathbb{R}^2$
  3. Three variables: a plane in 3D (the corner of a room; a razor blade seen edge on looks
     like a line)
  4. Four or more: a hyperplane, which cannot be drawn but follows the same rule
  5. Why hyperplanes matter: a classifier that splits red points from blue
  6. A layer of neurons is a set of linear equations ($\hat{y}_i = W_ix + b_i$ rewritten as
     $W_1x - \hat{y}_1 + b_1 = 0$ and compared with $ax + by + c = 0$)
- Visuals: a pass/fail table of equations with the reason for each; small multiples:
  a line in 2D, a plane in 3D (drawn in perspective), and the words for 4D and up; a 2D
  scatter of two classes with a separating line, with a demo where the reader turns
  and shifts the line and sees which points fall on each side; a three-neuron layer
  with each neuron's equation beside it.
- Kept questions: none.
- Added: $\mathbb{R}^n$ explained once; the general hyperplane $w_1x_1 + \dots + w_nx_n = b$
  and how it matches the weights and bias already met in the ML subject; the activation
  function, in one line: a layer is linear before the activation, and the activation is
  what makes a network nonlinear (the ML subject has not covered activations yet, so the
  post says this itself).
- Corrections: "a plane in 3D is a straight line in 2D" (00:33:12) means that a plane seen
  edge on looks like a line; the post says it that way.
  The walls and floor of a room are planes inside the space; they do not make it (added
  by the post 02 fixer, 2026-12-06).
- Links: ml/week-02/05-instance-based-and-model-based-learning (weights, bias),
  ml/week-03/09-linear-regression-the-setup (a line from data); 04 (planes that meet).

## 03-what-a-vector-is.md: "[Draft] What a vector is"

- W1 00:35:14 (from "what is a vector?") to 00:44:49 (through "matrices are vectors too").
- Slides: 2, 3. Notes: page 1 (the vectors oval, the house table, the polynomial sum, the
  point $P(a, b)$ and its column vector).
- Headings:
  1. The school answer: magnitude and direction
  2. Why it is not enough: the columns of a data set (bedrooms, toilets, distance, cost)
  3. The new definition: a collection closed under adding two members and scaling one
     (slide 3's question: do the operations give back objects of the same kind?)
  4. Polynomials are vectors (the worked sum $(-x^2+3x+1) + (2x^2+x-3) = x^2+4x-2$)
  5. Matrices are vectors too
  6. A point, its position vector, its column vector: three ways to write one thing
  7. Where this goes next: the full definition of a vector space in week 2
- Visuals: the house data table with one column picked out as a vector; a two-step
  picture of the closure test (add two, scale one, check the result is the same kind);
  polynomials added term by term in aligned columns; the point $P(a, b)$ with $a\hat{i}$,
  $b\hat{j}$ and $\overline{OP}$, then $\begin{bmatrix} a \\ b \end{bmatrix}$.
- Kept questions: the instructor asks what a vector is; a student gives "magnitude and
  direction" (00:36:27; woven in as the starting point).
- Added: a one-line Java comparison: closure is like an operation on a type that always
  returns the same type.
- Corrections: the lecture said the scalar must be non-zero (00:38:37). The standard
  definition allows zero (scaling by zero gives the zero vector, which every vector space
  must hold). The post gives the standard version and says so in a short aside.
- Links: ml/week-01/01-what-machine-learning-is (features as columns); 05 (why a row may
  not be scaled by zero, which is a different rule).

## 04-systems-of-equations-and-their-solutions.md: "[Draft] Systems of linear equations: none, one or infinitely many solutions"

- W1 00:46:48 to 01:08:35.
- Slides: 4 to 10, 13 to 17. Notes: page 1, bottom half.
- Headings:
  1. Turning a problem into equations: the furniture kits (table of resources, four
     equations, answer 2 chairs, 3 tables, 1 cabinet, checked; turning a scenario into
     equations is called mathematical modelling)
  2. Two lines that meet at one point ($x - 2y = 4$, $x + 2y = 2$, answer $(3, -\tfrac12)$)
  3. Two parallel lines: no solution ($x + 2y = 4$, $x + 2y = 6$; on screen the second was
     $x + 2y = 10$, the notes have 6, and the post uses 6)
  4. Two lines that are the same: infinitely many solutions ($x + 2y = 4$, $2x + 4y = 8$)
  5. Three variables: planes, and where two planes meet (the open book)
  6. No solution in 3D (slide 8's question, does a system always have a solution; slide 9:
     two equations force $2x_1 + 3x_3$ to be both 5 and 1, "five lakh cannot equal one
     lakh")
  7. One solution in 3D (slide 10: three planes meeting at $(1, 1, 1)$; any two of them
     meet in a line, only one point is common to all three)
  8. The three cases again (slides 14 to 16, with $(1, \tfrac14)$ worked and slide 16's
     $\tfrac54$ against 10)
  9. Why a picture stops working: 50 variables, and the need for a method
- Visuals: the furniture table; side-by-side small multiples of the three 2D cases;
  a live demo: two lines with sliders for the coefficients of the second line, showing
  the meeting point, or "parallel: no solution", or "same line: every point"; a drawn
  3D sketch of two planes meeting in a line and of three planes meeting at a point; a
  prism sketch for slide 9: three planes, each pair meeting in a line, the three lines
  parallel, no point common to all three.
- Kept questions: how to find where two lines meet (00:53:06; a student: solve for $x$
  and $y$); a student says the parallel lines will not meet (00:55:05), and students try
  the parallel pair and find both variables cancel; the same for the coinciding pair
  (00:56:19). Woven in as the reader's own attempt.
- Added: why "both variables cancel" means two different things: left with $0 = 2$ (for
  $x + 2y = 4$, $x + 2y = 6$) against $0 = 0$ (for $2x + 4y = 8$ minus twice
  $x + 2y = 4$), which the lecture showed by picture only; checking the furniture answer
  in all four equations (9, 8, 7, 11), and the note that four equations in three unknowns
  usually have no solution, so this one is built to work; slide 8's second line, in one
  line: linear regression gives an approximate answer to an overconstrained system, one
  with no exact solution.
- Corrections: on slide 9 the lecture said "here the two are parallel" (01:02:33). No two
  of the three planes are parallel: their normals $(1, 1, 1)$, $(1, -1, 2)$, $(2, 0, 3)$
  are not multiples of each other. Since $(2, 0, 3)$ is the sum of the other two, each
  pair of planes meets in a line and the three lines are parallel (planes 1 and 2 meet
  along the direction $(3, -1, -2)$, at right angles to plane 3's normal: $6 + 0 - 6 = 0$).
  This is slide 17's "pairs of parallel lines". The graphing tool at 00:53:26 was named
  as $x + 2y = 4$ and $x - 2y = 3$, probably slips for the pair worked; the post draws the
  pair worked.
- Links: 02 (planes, defined there; this post does not define them again), 03 (column
  vectors), 05 (the method this motivates), 07 (the rank test that tells the three cases
  apart), ml/week-04/02-the-closed-form-solution (regression's approximate answer).

## 05-matrices-and-row-operations.md: "[Draft] Writing a system as a matrix, and the three row operations"

- W1 01:08:35 to 01:27:12; 01:41:05 to 01:42:08 (transpose and inverse of a product).
- Slides: 18 to 21 and 27 (as a refresher only), 25, 26, 28 and 29, 38 to 40. Notes: pages 2
  and 3.
- Headings:
  1. From equations to $AX = b$: coefficients collected by column
  2. Matrix times vector, row by column (a short refresher; the class skipped it): addition
     entry by entry, scaling every entry (slide 27), row times column
  3. The general system: $m$ equations, $n$ unknowns, an $m \times n$ matrix (rows are
     equations, columns are unknowns)
  4. The augmented matrix $[A \mid b]$
  5. Elimination done on rows: the $2 \times 2$ example by $R_2 \to R_2 - R_1$ and
     $R_2 \to \tfrac12 R_2$, set beside the same steps on the equations; why this is
     "algorithmic" (slide 38: the procedure is called Gaussian elimination)
  6. The three elementary row operations, and why scaling by zero is not allowed (it would
     remove an equation)
  7. Elimination on a general $3 \times 3$: making the entries below the diagonal zero
     one column at a time, which reaches an echelon form (named here, defined in 06);
     diagonal, upper and lower triangular entries; square and rectangular matrices
  8. Two rules used later: $(AB)^T = B^TA^T$ (and $(ABC)^T = C^TB^TA^T$) and
     $(AB)^{-1} = B^{-1}A^{-1}$
- Visuals: equations and matrix side by side, with colour linking each coefficient to
  its place; a step panel for the $2 \times 2$ elimination, equations on the left and
  rows on the right; a step panel for the general $3 \times 3$ with the key element
  marked at each step; a labelled $3 \times 3$ showing diagonal, upper and lower parts.
- Kept questions: "is it clear?" after $R_2 \to R_2 - R_1$ (01:15:52, two students say
  yes); whether matrix multiplication needs teaching (01:26:49 to 01:27:04: the class said
  no; the post gives a short refresher instead).
- Added: the matrix-vector product refresher; why row operations do not change the
  solutions (slide 39: each is reversible); the proof of $(AB)^T = B^TA^T$ in a few lines
  from slide 26, which was not taught; why this post forbids scaling a row by 0 while post
  03 allows scaling a vector by 0 (a row stands for an equation, and multiplying it by 0
  throws the equation away; scaling a vector is a different operation). Java: an
  elimination loop sketched in a few lines, to show why it is "algorithmic". The inverse
  is used here in one line only and defined in 11.
- Corrections: none in this stretch.
- Links: ml/week-04/02-the-closed-form-solution and ml/week-04/11-the-closed-form-derived-in-full
  (where $X^T$ and $(X^TX)^{-1}$ already appeared), 03 (scaling a vector by 0), 04 (the
  systems), 06 (where elimination stops), 11 (the inverse).

## 06-echelon-forms-pivots-and-free-variables.md: "[Draft] Echelon form, reduced echelon form, pivots and free variables"

- W1 01:27:12 to 01:41:05.
- Slides: the other deck (not in the sources), and slides 50 and 53 for the same
  definitions. Notes: page 3.
- Headings:
  1. Where elimination stops: the staircase shape, for any matrix, square or not (the
     lecturer's own correction, 01:28:47); the other deck's recap of the same steps on a
     $3 \times 3$ system, in one line (rebuilt from garbled captions as
     $x_1 - 2x_2 + x_3 = 0$, $2x_2 - 8x_3 = 8$, $5x_1 - 5x_3 = 10$: adding $-5$ times
     equation 1 to equation 3 gives $10x_2 - 10x_3 = 10$; marked as rebuilt)
  2. Row echelon form: three properties, with leading entry explained
  3. A matrix that fails (the lecturer's $4 \times 4$ with a leading entry out of step: it
     breaks property 2, and property 3 too, since $-1$ sits below the leading 4)
  4. Reduced row echelon form: two more properties, and turning the lecturer's
     $3 \times 4$ $[1\,2\,3\,4;\ 0\,0\,1\,-1;\ 0\,0\,0\,4]$ into
     $[1\,2\,0\,0;\ 0\,0\,1\,0;\ 0\,0\,0\,1]$
  5. Practise: echelon or not, reduced or not (a set of matrices to judge)
  6. Pivots and pivot columns
  7. Free variables: unknowns whose column has no pivot can take any value; the others are
     basic variables (slide 50)
- Visuals: a staircase drawn over a matrix with the leading entries marked; a
  pass/fail grid of example matrices with the broken property named; the REF to RREF
  steps as a step panel; a matrix with pivot columns shaded and the free variables
  named beneath. Possibly a small "judge it" demo: tap a matrix to reveal the answer,
  with the answer readable without script.
- Kept questions: the class quiz on example matrices (01:36:00 to 01:38:36: the seventh
  example not echelon, with the student's half answer "the leading element, and the
  entries below it, do not fit" at 01:37:09; the next one echelon but not reduced; two
  reduced), kept as the practice section using matrices of the same kind; "is column 3 a
  pivot column?" (01:39:42).
- Added: the other deck's pages are not in the sources, so the practice matrices are
  rebuilt to show the same cases. Why free variables mean infinitely many solutions, in one
  line, linked to 07 and 08.
- Corrections: none beyond the lecturer's own (echelon form is not only for square
  matrices).
- Links: 05 (row operations), 07 (rank and counting solutions), 08 (free variables used).

## 07-rank-and-how-many-solutions.md: "[Draft] Rank, and telling how many solutions a system has"

- W1 01:42:08 to 02:02:35 (to the end of "next class": one or two more systems, then the
  slide 30 example).
- Slides: 9 to 12 (as the added examples). Notes: pages 3 (bottom), 4 and 5 (top).
- Headings:
  1. The example: $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $x_2 + x_3 = 2$ (slide
     10's system; the lecturer first thought of the slide 30 system, then took this
     easier one)
  2. Reducing the coefficient matrix to echelon form ($R_2 \to R_2 - R_1$,
     $R_3 \to 2R_3 + R_2$)
  3. Rank: the number of non-zero rows in an echelon form, or the number of pivot
     columns; written $\operatorname{rk}(A)$ on notes page 4 and $\rho(A)$ in the procedure
  4. The working procedure: compare $\rho(A)$, $\rho(A \mid b)$ and the number of unknowns
     (consistent with one solution; consistent with infinitely many; inconsistent)
  5. Why it works: what the ranks mean for lines and planes (link back to 04)
  6. The procedure on the example, with the augmented matrix, and back substitution to
     $(1, 1, 1)$
  7. Writing the solution set: $\{\bar{x} \in \mathbb{R}^3 \mid \bar{x} = (1, 1, 1)^T\}$
  8. The other two cases on the same first two equations (added, the examples promised
     for next class): slide 9, ranks 2 and 3, no solution; slide 11, ranks 2 and 2 against
     3 unknowns, infinitely many, with slide 12's answer in terms of the free variable
     $x_3$ ($x_1 = \tfrac52 - \tfrac32x_3$, $x_2 = \tfrac12 + \tfrac12x_3$)
- Visuals: a step panel of the augmented elimination with each operation named; a
  decision diagram for the procedure (three outcomes, each with a 2D picture from 04);
  three augmented matrices in echelon form, from slides 10, 9 and 11, one per case, with
  the ranks counted. Possibly a step-through demo of elimination.
- Kept questions: a student's surprise at "parallel means no solution" (01:54:41),
  answered as the link between ranks and pictures.
- Added: why a zero row in $A$ next to a non-zero entry in $b$ reads as $0 = c$, the reason
  the ranks differ when there is no solution; heading 8. For slides 9 and 11,
  $R_2 \to R_2 - R_1$, $R_3 \to R_3 - 2R_1$, then $R_3 \to R_3 - R_2$ leave last rows of
  $(0, 0, 0 \mid -4)$ and $(0, 0, 0 \mid 0)$.
- Corrections: the lecture's elimination has a slip in the last right-hand entry ($0$
  written, $2 \cdot 2 + (-1) = 3$ correct; notes page 4 has the same 0), so it reached
  $(5/2, 1/2, 0)$, which fails the third equation ($x_2 + x_3 = \tfrac12$, not 2). The post
  works the correct steps and gives $(1, 1, 1)$, which matches slide 10; an aside says the
  class notes differ. The wrong answer has a use: $(5/2, 1/2, 0)$ satisfies the first two
  equations and is the particular solution of slide 11's system (heading 8). The step
  $R_3 \to 2R_3 + R_2$ is two elementary operations, scaling $R_3$ by 2 and then adding
  $R_2$; both are allowed because 2 is not zero.
- Links: 04, 05, 06; 08 (slide 30, next); forward to week 2 (vector spaces, $\mathbb{R}^n$).

## 08-particular-and-general-solutions.md: "[Draft] Infinitely many solutions: particular and general solutions"

- W2 00:01:03 to 00:20:01. The course administration at 00:02:12 and 00:05:27 is on the
  week 2 page (Course notes).
- Slides: 30 to 37 (30 worked in class; 31 to 37 added). Notes: pages 4 (marks), 5 (bottom)
  and 6 (top).
- Headings:
  1. The rank test and the lecture 1 example recalled (one line each, link to 07)
  2. A system already in reduced echelon form (slide 30): pivot columns $x_1, x_2$, free
     $x_3, x_4$
  3. Naming the free variables $x_3 = \lambda$, $x_4 = \mu$ and writing
     $x_1 = 42 - 8\lambda + 4\mu$, $x_2 = 8 - 2\lambda - 12\mu$
  4. The ranks: 2 and 2 against 4 unknowns, so infinitely many
  5. Splitting the solution vector into a constant part and one part per free variable
     (the aside $(a - b, a + b) = (a, a) + (-b, b)$), then taking $-\lambda$ and $\mu$ out
     as factors
  6. The solution set: one particular solution $(42, 8, 0, 0)^T$ plus any combination of
     two directions; sample choices $\lambda_1 = 0, \mu = -1$ and $\lambda_1 = -1, \mu = 2$
     give $(38, 20, 0, -1)$ and $(42, -18, 1, 2)$, both checked
  7. Particular and general solution, and the role of $Ax = 0$ (the same equations with
     every right-hand side 0): the slides' route, added: the columns view (slide 31), the
     particular solution by inspection (32), solutions of $Ax = 0$ from the columns (33 to
     36), putting them together (37)
  8. Contrast with the unique case of 07: every column a pivot column
- Visuals: the reduced matrix with pivot and free columns marked; step panels from the
  matrix to the general solution; a picture of a solution set as a point plus a line
  (one free variable, in 3D: slide 11's set from 07, $(\tfrac52, \tfrac12, 0) +
  x_3(-\tfrac32, \tfrac12, 1)$) before the two-free-variable case; a demo with sliders for
  $\lambda$ and $\mu$ that shows each choice gives a solution that checks.
- Kept questions (all four, woven in): why $x_3 = \lambda$ and $x_4 = \mu$ (00:13:23); are
  $x_1, x_2$ written in terms of the chosen numbers (00:14:18); why the last steps are
  needed instead of fixing $\lambda, \mu$ at once (00:16:33); must the system be solved in
  general form before calling it infinitely many (00:17:37).
- Added: heading 7's slide route; the word "homogeneous" only with a link forward to 10.
- Corrections: "general solution" is used in the textbook meaning (slide 37, textbook 1):
  the whole set, the particular solution plus every combination of solutions of $Ax = 0$.
  One line says that the class notes call the two direction terms "general solutions"
  (00:16:48, notes page 6). The recap of the lecture 1 example uses the corrected answer
  $(1, 1, 1)$; the recap also said $x_1 = 5$ (00:19:00), which is $5/2$ even with the
  slipped right-hand side. "Number of non-pivot columns" (00:09:45) means pivot columns. The answer at 00:17:37 ("yes")
  is corrected in the post (found by the post 08 check, 2026-12-06).
  The renaming $-\lambda = \lambda_1$ (notes page 6) is shown. Slide 37's second vector
  $(-4, 12, 0, -1)$ is $-1$ times the lecture's $(4, -12, 0, 1)$: both give the same set,
  and the post says so if it shows both.
- Links: 06 (free variables), 07 (rank test, slide 11's set), 10 (homogeneous systems).

## 09-systems-with-unknown-constants.md: "[Draft] Systems with unknown constants: when is there one, none or many?"

- W2 00:20:01 to 00:46:28 (the $\lambda, \mu$ problem, 00:20:01 to 00:38:32; the system
  with $a$, 00:38:32 to 00:46:28, ending after $x_2$, $x_5$ are named free).
- Slides: 41 to 49, 51 and 52. Notes: pages 6 (bottom), 7, 8 (top).
- Headings:
  1. The problem $x + y + z = 3$, $2x + \lambda y + 3z = \mu$, $3x + 4y + 5z = 9$ (its
     $\lambda, \mu$ are new constants, not the free variables of 08); the three cases
     recalled
  2. Reducing to echelon form with the unknowns carried along (rows reordered so
     $\lambda, \mu$ sit in the last row; $R_2 \to R_2 - 3R_1$, $R_3 \to R_3 - 2R_1$,
     $R_3 \to R_3 - (\lambda - 2)R_2$; last row $(0, 0, 5 - 2\lambda \mid \mu - 6)$)
  3. Reading the three cases off the last row ($\lambda \neq 5/2$: one; $\lambda = 5/2,
     \mu = 6$: many; $\lambda = 5/2, \mu \neq 6$: none)
  4. Why the right-hand entry $\mu - 6$ is left alone (the operation is applied to the
     whole row, but the entry above it is 0)
  5. The second system, with $a$ (slides 41 to 46): row swap $R_1 \leftrightarrow R_3$,
     clearing the first column, then a leading entry out of step in row 4, fixed by
     clearing it, since pivots must step to the right (00:40:36), with
     $R_4 \to R_4 - R_2 - R_3$; $\rho(A) = 3$
  6. From slide 46 to slide 47: $R_2 \to -R_2$ and $R_3 \to -\tfrac13R_3$ (not spoken; the
     post shows it), giving $(0, 0, 1, -1, 3 \mid -2)$ and $(0, 0, 0, 1, -2 \mid 1)$
  7. The cases: $a = -1$ gives many solutions, any other $a$ none, and no value of $a$
     gives one solution (3 pivots against 5 unknowns)
  8. A particular solution from the pivot columns (slides 48, 51 and 52, added:
     $(2, 0, -1, 1, 0)$), then the general solution for $a = -1$ (slide 49), with $x_2$,
     $x_5$ free
- Visuals: step panels of the elimination with the unknowns highlighted; a map of the
  $(\lambda, \mu)$ plane coloured by case (a line $\lambda = 5/2$ with one point on it);
  a demo: sliders for $\lambda$ and $\mu$ showing the reduced last row and the case.
- Kept questions: why no row operation was applied to $\mu - 6$ (00:35:54). Exchanges
  with the class, kept as things for the reader to try: "no leading entry in the third
  row" (00:28:48); "the rank of $A \mid b$ is three either way" (00:30:46); a student says
  2 for many solutions (00:32:16); "$\mu - 6$ should vanish too" (00:32:35); a student says
  2 and corrects it to 3 (00:34:12); "$a + 1$ should be zero" (00:43:17).
- Added: heading 8's route through slides 51 and 52.
- Corrections: the operation written $R_3 \to R_2 - 2R_1$ on notes page 7 and spoken as
  "R 2 - 2 R1" is $R_3 \to R_3 - 2R_1$; the end of row 2, written 3 on notes page 7 (circled
  in red) and first spoken as "9 minus 6 is 3", is $9 - 9 = 0$; for $a \neq -1$ the case is
  no solution (it was once called infinitely many, 00:44:21), and no value of $a$ gives a
  unique solution. Letters: the lecture names the free variables of the $a$ system
  $x_2 = \lambda$, $x_5 = \mu$, which clashes with this post's own $\lambda, \mu$ and with
  08; the post writes them $\lambda_1, \lambda_2$, as slide 49 does.
- If the draft runs long, the $a$ system (headings 5 to 8) can become a post of its own,
  "Elimination on a larger system: swaps, a parameter and the general solution". The check
  found 26 minutes of dense working, under the 30-minute guide, so no split for now.
- Links: 06 (pivots step to the right), 07 (rank test), 08 (particular and general
  solution).

## 10-homogeneous-systems.md: "[Draft] Homogeneous systems: Ax = 0"

- W2 00:46:28 to 00:55:37 (from "slide 53, RREF" and $Ax = 0$ to the last solution set).
- Slides: 54 to 57 (slide 53 recalled, link to 06). Notes: page 8 (red).
- Headings:
  1. Homogeneous and non-homogeneous: $Ax = b$ against $Ax = 0$; $b$ as an "external
     force" on the system
  2. Why $Ax = 0$ needs no augmented matrix: a zero column stays zero under every row
     operation, so $\rho(A) = \rho(A \mid 0)$
  3. Always consistent: the zero solution always works
  4. When the zero (trivial) solution is the only one (rank equals the number of
     unknowns), and when there are many; remember this for eigenvalues (lecture 4,
     notes page 8 "(Eigenvalues)")
  5. The worked example of slides 54 to 57: pivot columns 1, 3, 4; $x_2 = a$, $x_5 = b$
     free; $x_4 = 4b$, $x_3 = -9b$, $x_1 = -3a - 3b$; the set
     $\lambda_1(3, -1, 0, 0, 0) + \lambda_2(3, 0, 9, -4, -1)$
  6. How this solution set is the direction part of 08's general solution: no particular
     vector is needed, since the zero vector plays that part
- Visuals: the two kinds side by side (lines through the origin against shifted
  lines); step panels for the example; a figure showing the solution set of $Ax = b$ as
  the solution set of $Ax = 0$ shifted by one particular solution.
- Kept questions: none asked by students in this stretch.
- Added: checking that $A$ times each vector gives 0.
- Corrections: the spoken $x_4 = b$ is $4b$, and the second vector's fourth entry, first
  read as $-1$, is $-4$ (corrected in class at 00:54:31); the second row is called the
  "third"; the first row was read as $x_1 + 3x_2 + 3x_3 = 0$ (it is $3x_5$; the answer
  $x_1 = -3a - 3b$ is right); the solution is $-a(3, -1, 0, 0, 0) - b(3, 0, 9, -4, -1)$, so
  slide 57's $\lambda_1 = -a$, $\lambda_2 = -b$, a renaming not said aloud.
- Links: 06 (RREF), 08; forward to the null space (week 2 post 03) and eigenvalues
  (week 4 post 03).

## 11-the-inverse-by-gauss-jordan.md: "[Draft] Finding the inverse: the Gauss-Jordan method"

- W2 00:55:37 to 01:08:55. Two stretches inside it are course administration (01:05:20, and
  the exam answer at 01:07:28): on the week page.
- Slides: 22 to 24 (does every matrix have an inverse; the $2 \times 2$ inverse), 25 (only
  $AA^{-1} = A^{-1}A = I$; its transpose and product rules are in 05), 58 to 62. Notes: page
  8 (green).
- Headings:
  1. Gauss-Jordan as a use of Gaussian elimination
  2. What an inverse is, and why not every matrix has one: $2^{-1} = \tfrac12$, while 0 has
     no reciprocal; the $2 \times 2$ case and $ad - bc$ (slides 22 to 24)
  3. When the inverse exists: three equivalent tests (notes page 8): $\det A \neq 0$; the
     number of pivot columns equals the number of unknowns; every column is a pivot column
  4. The identity matrices $I_2$, $I_3$, $I_n$, and why $A$ must be square
  5. $[A \mid I] \to [I \mid A^{-1}]$ and why it works (each row operation is the same on
     both halves; slides 61 and 62: each column of $A^{-1}$ solves $Ax = e_i$); the full
     path to $I_n$ (slides 58 to 60)
  6. The full $3 \times 3$ example $A = [1\,{-1}\,{-2};\ 2\,{-3}\,{-5};\ -1\,3\,5]$ to
     $A^{-1} = [0\,1\,1;\ 5\,{-3}\,{-1};\ -3\,2\,1]$, checked by $AA^{-1} = I$
  7. A matrix with no inverse: a zero appears where the last pivot should be
  8. The student's question: can the determinant be used instead
- Visuals: step panels of the full $3 \times 3$ Gauss-Jordan run, left half and right half
  in two colours; slide 60's diagram redrawn (full matrix, upper triangular, diagonal,
  identity); a side-by-side of the invertible and non-invertible runs at the step where
  they differ.
- Kept questions: determinant instead (01:07:28). The answer in the post: yes,
  $\det A \neq 0$ tells whether the inverse exists (taught in week 4); it does not give the
  entries. For a $2 \times 2$ matrix the formula on slide 24 uses it; for larger matrices,
  Gauss-Jordan finds the inverse and shows whether it exists in the same run. The
  lecture's answer, that only this method earns marks in the exam, goes to the week page.
- Added: slides 58 to 62 (not shown in class).
- Corrections: "very few matrices have an inverse" (00:56:44) is loose: most square
  matrices have one, and those with determinant 0 do not. The last step of the example is
  not spoken: $R_1 \to R_1 + R_3$ and $R_2 \to R_2 - R_3$. Gaps: the third row of the first
  matrix was not read out; it was rebuilt as $(-1, 3, 5)$, the only row that fits
  $R_3 + R_1 = (0, 2, 3)$, and the whole run checks. The second matrix is not in any
  source: the post builds a matrix of the same kind and says nothing about the original.
- Links: 05 (row operations, the inverse used there), 06 (pivot columns), week 4 post 01
  (determinants) and post 02 (rank $n$ if and only if $\det A \neq 0$).

## Course notes (week page)

- W1 00:01:54 to 00:06:58: how the class runs (interactive; stop the instructor when
  something is unclear); the course code AIMLCZC416, to be written on every exam and
  assignment (00:02:21); the course page on Taxila: faculty, handout, announcements,
  discussion board, previous papers, quiz 1 hidden until it opens, around session 4 or 5
  (00:03:54), assignment uploads, slides by lecture.
- W1 00:07:59 to 00:09:55 and 00:10:56 to 00:11:45: textbooks (*Mathematics for Machine
  Learning*; *Linear Algebra and Optimization for Machine Learning*); reference books
  mostly not used; library access through OpenAthens; extra books for linear algebra,
  *Thomas' Calculus*, and the deep learning book.
- W1 00:18:18 to 00:23:37: 16 sessions of two hours; no lab, project, case study or
  simulations, but some Matplotlib or Python shown in class, and pseudo-code in
  assignments (00:18:18); two assignments (10 percent each) and two quizzes, online, with
  handout dates that will change (00:20:08); mid exam closed book, lectures 1 to 8;
  comprehensive exam open book with only the original printed textbooks and course
  slides; the lecture 1 learning outcomes: classifying the solutions of a linear system,
  Gauss-Jordan elimination, the inverse (00:22:11; posts 07 and 11); expected outcomes per
  lecture; any doubts about the exam or Taxila (00:23:08).
- Answered by the owner (2026-12-06): the comprehensive exam covers the whole course. The
  owner wrote "30 percent syllabus in 1.2 hours"; the handout said 1.5 hours. The week
  page states the owner's version.
- W1 02:02:35 to 02:06:59: the student's questions on finding the books (OpenAthens, mail
  the operations team, links on Teams); slides and written notes on the course page; the
  deliverables (expectations for lectures 1 to 8) and the readings; the warning that the
  written exams are hard.
- W2 00:02:12 to 00:05:27 (a missed class because of a clash; one extra class planned
  before the quizzes and assignments): on the week 2 page, not repeated here.
- W2 00:37:45: a "find $\lambda$ and $\mu$" question is certain in the mid exam (post 09).
- W2 01:05:20: the deck with the inverse examples was shared in the last class.
- W2 01:07:28: in the exam, find an inverse by the Gauss-Jordan method when the question
  asks for it; a determinant check alone earns no marks, since teaching assistants mark
  to their instructions (post 11 keeps the question).

## Shared terms

| Term | Defined in |
| --- | --- |
| linear algebra, matrix (as a table of rows and columns), data set as a matrix | 01 |
| linear equation, nonlinear, $\mathbb{R}^2$, $\mathbb{R}^3$, $\mathbb{R}^n$, plane, hyperplane | 02 |
| vector (closure definition), closure, scalar, vector space (named only), position vector, unit vectors $\hat{i}, \hat{j}$, column vector | 03 |
| system of linear equations, solution, mathematical modelling, unique / no / infinitely many solutions, $\exists$, $\nexists$ | 04 |
| coefficient matrix, variable matrix, $AX = b$, augmented matrix, $m \times n$, row operations ($R_i \leftrightarrow R_j$, $R_i \to \lambda R_i$, $R_i \to R_i + \lambda R_j$), Gaussian elimination, key element, diagonal, upper and lower triangular, square, rectangular, transpose; inverse (used, defined in 11); echelon form (named, defined in 06) | 05 |
| row echelon form (REF), reduced row echelon form (RREF), leading entry, pivot, pivot column, free variable, basic variable | 06 |
| rank $\operatorname{rk}(A)$ or $\rho(A)$, consistent, inconsistent, back substitution, solution set | 07 |
| particular solution, general solution (the whole set), parameter; $Ax = 0$ used in one line, homogeneous named with a link to 10 | 08 |
| homogeneous, non-homogeneous system, trivial solution | 10 |
| inverse matrix, invertible (non-singular), identity matrix $I_n$, Gauss-Jordan method; determinant (named only, defined in week 4 post 01) | 11 |
| reminders: features and labels, training and test sets (ml/week-01/01 and 05); weights and bias (ml/week-02/05); PCA (ml/week-03/07); gradients (ml/week-04/03) | linked |

## Needs the owner

- The scalar in the vector definition: the lecture says non-zero, the standard definition
  allows zero. Plan: give the standard definition, with an aside (post 03).
- The slip in the final worked example of lecture 1: plan to give the correct $(1, 1, 1)$,
  with an aside (post 07).
- "General solution": the lecture (00:16:48 and 00:20:01 of W2, notes page 6) calls the two
  direction terms "the general solutions" and the constant vector the particular
  solution; slide 37 and textbook 1 call the whole set the general solution. The map uses
  the textbook meaning, and post 08 says in one line how the class notes use the words.
  Confirm, or choose the lecture's usage.
- Post 10: the lecture's "external force" picture of $b$ was told as a joke about married
  and unmarried people (W2 00:48:04). Plan: keep the "external force" idea and leave the
  joke out, unless the owner wants it.
- If the deck with the two inverse examples turns up, post 11 can use its second matrix;
  until then the post builds one of the same kind.

Decided 2026-12-13 (owner: "go with your recommendations"):
- Post 03: standard definition, zero scalar allowed, with an aside. Done.
- Post 07: answer $(1, 1, 1)$, with an aside on the slip. Done.
- Post 08: textbook meaning of "general solution"; an aside names the class-notes usage. Done.
- Post 10: the "outside force" idea kept, the joke left out. Done.
- Post 11: builds its own second matrix until the deck turns up.
- Week page: the items "added beyond the class" are kept.
