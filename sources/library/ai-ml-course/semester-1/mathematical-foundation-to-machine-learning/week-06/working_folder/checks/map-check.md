# Map check: MFML lecture 6 (week-06/working_folder/topic-map.md)

Checked 2026-12-20 against `week-06/working_folder/transcript.md` from R6 01:46:37 to the end
(02:09:01) and `week-07/working_folder/transcript.md` from the start to R7 01:49:49. No
notes.md exists for either recording. The lecture 5 map (`week-05/working_folder/topic-map.md`)
is not written yet. The lecture 7 map exists and starts at R7 01:47:42, so it meets this map
with no overlap.

Summary: no gaps of substance, no wrong facts. Every number the map quotes recomputes. All
transcript writer's notes in range are listed. The findings below are small: two order
problems with terms, one question to add, one rule from the ln skill the map does not follow,
and some stale or missing bookkeeping.

## 1. The roadmap at R6 01:47:39 to 01:50:17 (the overlap to settle)

Where it should go: this map's course notes (week-06 page), as the map already has it, and
the lecture 5 map should not take it. Reasons:

- The instructor closes lecture 5 before it: "With this, lecture 5 is complete" ends the
  01:46:37 paragraph, just before 01:47:39.
- Everything in it looks forward from lecture 6: differentiation of $f(x)$, $f(x, y)$, then
  vectors and the gradient, gradient descent, RMSProp and Adam, duality and Lagrange
  multipliers, the SVM.
- On the lecture 6 title page (01:50:17) he writes the same roadmap again: "G-D", "O-R",
  $f(x)$, $f(x,y)$, $f(\bar x, \bar y)$. That ties the stretch to lecture 6.

Smallest fix: in "Course notes", drop "it goes here unless the lecture 5 map keeps it" and
state it is settled. In "Needs the owner", remove the first point's hedge. Tell the lecture 5
map writer that lecture 5 ends at R6 01:47:39. Optionally, post 01's opening ("why
differentiation in this course") can reuse one line of the roadmap, since its deck page
(01:50:17) makes the same point.

Add to the course note: the class question at 01:48:59 ("do you know the advanced forms of
gradient descent?", a student says no, and RMSProp and Adam are named), and the SVM example
the instructor gives (sorting data into two classes, such as a cell being benign or
malignant), with his remark that the SVM is not the SVD of lecture 5.

## 2. Order of terms (Shared terms table)

a. **Jacobian-shaped matrices appear in 06 before 07 defines the Jacobian.** In 06, the
   $2 \times 2$ matrix of $\partial x_i / \partial s$, $\partial x_i / \partial t$ (R7
   01:14:53) and, in the composite example, $\partial g / \partial t \in \mathbb{R}^{2\times1}$
   (the gradient of the vector-valued $g : \mathbb{R} \to \mathbb{R}^2$, R7 01:43:26) are both
   Jacobians. The deck places the composite example after the Jacobian for this reason.
   Smallest fix: keep the composite example in 06 (the move is sound: it is a chain-rule
   example), but tell the 06 writer to call these "the column (matrix) of the derivatives of
   $x_1, x_2$" and not to use the word Jacobian; add to 07's headings one line looking back:
   "the matrix in 06 was a Jacobian, and the chain rule there was the gradient of $f$ times
   the Jacobian of $g$". Add 06 to 07's Links (it is there) with this purpose.

b. **The arrow notation $f : \mathbb{R}^n \to \mathbb{R}$ is used in 05 (R7 00:51:29, the deck's
   definition of partial derivatives) but "domain, codomain" are defined in 07.** No earlier
   Library post defines them. Smallest fix: 05 explains the arrow in one line (inputs are
   vectors of $n$ numbers, output one number); 07 keeps the terms domain and codomain. Or move
   "domain, codomain" to 05 in the Shared terms table.

## 3. Questions

All `[Q]` and `[Class]` exchanges in the range are kept, except one:

- R7 01:12:47 (answered at 01:13:48): "How many paths are there from $f$ to $t$?" for the
  two-parameter case, with the point that it must now be $\partial f / \partial t$, not
  $df/dt$, because the end variables are two. Add it to 06's kept questions, as a prompt
  next to the 01:08:28 one.

Course notes correctly hold the two logistics questions at R6 02:06:40 and 02:06:47.

## 4. The "Left out" list goes against the ln skill

The ln skill, "What we have learned", says that from week 3 on a topic map has no "Left out"
list. What the map lists there has no teaching in it (greetings, fan, pen problem, break,
transcript part gaps, lecture 7), so nothing is lost. Smallest fix: rename the section to
"Not in any post (no teaching)" or fold it into the "Ranges join without holes" note at the
top. Two details inside it:

- R7 01:36:04 to 01:36:45 (the abandoned $\partial f_i / \partial A_{iq}$ page) is listed as
  left out but also sits inside 07's range and 07's corrections. Say it once, in 07.
- The R6 gap between parts, 01:54:26 to 01:55:33 (the instructor opening the lecture 6
  notes), is missing from the list of part gaps.
- The "are you following?" check at R7 00:47 (a student says yes) is fine to drop.

## 5. The instructor's two explanations proposed for replacement (06 and 04)

Both are flagged for the owner, which is right. A note for that decision: the skill's rule is
that every explanation said in the lecture goes into a post. The plainer option for both is
to keep them in one line each, corrected, and lead with the map's replacement:

- 06: the "or becomes plus, as in probability" memory aid (R7 01:09:36) can stay as one
  sentence with the correction that $P(A \cup B) = P(A) + P(B)$ needs mutually exclusive
  events; the first-order reason stays the main explanation. The map's Links line already
  allows for this.
- 04: the hero and heroine story (R7 00:40:31) can be named in one line as the instructor's
  picture of the nested walls, with the nested layers figure as the main explanation.

## 6. Corrections listed by the map: all verified

- 01: the proof covers natural $n$ only; the rule holds for every real $n$ when $x > 0$.
  Right. Constant rule from the definition ($\frac{c-c}{h} = 0$), since $0 \cdot x^{-1}$ is
  undefined at $x = 0$: right. Every $c\,e^x$ is its own derivative: right (writer's note at
  R7 00:09:11). "Bayes strike line" is the chord: right.
- 02: $f''(x)\big|_{x_0}$ means $f''(x_0)$; the captions garble the sums at 00:29:11; the
  board's sums are right. Right.
- 03: $x f'(0)$, not "$x f'(1)$"; the notebook's seventh term $-\frac{x^7}{7!}(-1)$ should be
  $-\frac{x^7}{7!}$. Right ($f^{(7)}(0) = f'''(0) = -1$).
- 04: slide names inner $f$, outer $g$; the notebook's first example is the other way round;
  "288 F cube" is $8f^3$. Right.
- 05: the board drops the $+1$ in $g_x$; the first $g_y$ was corrected. Right; $g_x = g_y =
  3x^2 + 6xy + 3y^2 + 1$.
- 06: the probability analogy holds only for mutually exclusive events; $dx_1/dt$ in place of
  the deck's $\partial x_1/\partial t$; column order $s, t$ against $t, s$; the composite
  tree with $\partial h / \partial g$ terms is wrong. All right.
- 07: the deck's (21) should sum over $j$; the first page shown was for $df/dA$. Right.

Writer's notes in range not listed by the map: none missing. R6 01:59:24 (general
$a^n - b^n$ form) is in 01's headings; R6 02:07:16 (file names) belongs to course notes and
needs no correction.

One label to fix: 05's "Added" says the gradient points in the direction of steepest ascent
"(the deck's page 4 says this of the derivative)". That deck page was on screen at R6
01:51:18, in 01's range, so it is from the lecture, not added. Smallest fix: in 01, note that
the deck states it at 01:51:18 and that 05 explains it; in 05, call it "from the deck,
explained here".

## 7. Facts in the map: all recompute

- Chords of $y = x^2$ at $x = 1$: slope $= 2 + h$, so 3, 2.5, 2.1 for $h = 1, \tfrac12, 0.1$;
  tangent 2. Right.
- $T_6$ of $x^4$ at 1: $f^{(k)}(1) = 1, 4, 12, 24, 24, 0, 0$; coefficients $1, 4, 6, 4, 1$;
  column sums 0, 0, 0, 0, 1. Right. Added $T_3 = 4x^3 - 6x^2 + 4x - 1$, and
  $x^4 - T_3 = (x-1)^4$. Right.
- $\sin x + \cos x$: values at 0 cycle $1, 1, -1, -1$; series signs two at a time. Right.
- $(2x+1)^4$: derivative $8(2x+1)^3$, 8 at $x = 0$; finite difference with step 0.001 gives
  8.024. Right.
- $\nabla (x + 2y^3)^2$ at $(0.4, 0.9)$: $3.716$, $18.060$. Right.
- $2\sin t(\cos t - 1)$ at $t = 0.8$: $-0.43514$. Right.
- Composite $h'(0.8) = 1.02839$; a central difference on $h(t) = e^{t\cos t\,(t\sin t)^2}$
  gives 1.02839. Right.
- $f(1, 2) = 1 + 2 = 3$ for $x_1^2 + x_1x_2$. Right.
- $\frac{d}{dx}x^{-2} = -2/x^3$, $\frac{d}{dx}\sqrt x = \frac{1}{2\sqrt x}$. Right.

## 8. Boundaries

All ranges are right and join: R6 01:50:17 to 02:05:55 (01), course notes 02:05:55 to
02:09:01; R7 00:01:53 to 00:10:12 (01), 00:10:12 to 00:30:12 (02), 00:30:12 to 00:39:30 (03),
00:39:30 to 00:47:51 (04), 00:47:51 to 01:05:10 (05), 01:05:10 to 01:15:54 (06), break
01:15:54 to 01:23:00, 01:23:00 to 01:43:26 (07), 01:43:26 to 01:47:42 (06). Lecture 6 does
start at R6 01:50:17 (title page Lecture_6.pdf, page 2). No corrected timestamps needed.

## 9. Splits

No change. Post 01 is the longest (about 24 minutes over two recordings, light working),
02 and 07 about 20 minutes each. 03 and 04 are short (about 9 and 8 minutes) but each has its
own worked examples and stands alone.

## 10. Bookkeeping

- `lecture-plan.md`: the lecture 5 row should end at R6 01:47:39 and the lecture 6 row should
  read "week-06 01:47:39 (course notes) / 01:50:17 (posts) to end; week-07 00:01:53 to
  01:47:42". The lecture 7 row needs the change the lecture 7 map gives.
- The map's Sources still say the parts "are being joined into transcript.md"; it is joined.
- `week-06/working_folder/status.md` says transcript cleaned and topic map "not started";
  both are now done or drafted.
- The formula sheet's integration column (R6 02:04:54) was shown but not taught; 01 needs only
  the $\int e^x\,dx = e^x + C$ line the map already has.
