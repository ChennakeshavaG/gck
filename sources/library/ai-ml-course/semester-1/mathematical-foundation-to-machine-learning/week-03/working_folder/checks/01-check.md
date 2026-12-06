# Check: week-03/01-norms.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms.md`
Sources: week-03 `transcript.md` 01:30:30 to 01:39:33 (lines 818 to 896), `notes.md` page 1,
topic map section 01. Checked 2026-12-06.

Recomputed with a script: the p-norm table (4.50, 4.28, 4.02; 4^10 / 3^10 = 17.8), the demo
answers (p = 6 gives 4.11, p = 8 gives 4.05, so 8 is the first stop below 4.1), the
triangle figure (4.12, 3.16, sum 7.29, ‖(5, 4)‖ = 6.40), p = 1/2 on (1, 1) gives 4,
(1, -2, 2) gives 5, 3, 2, the unit vectors (0.6, 0.8) and (3/7, 4/7), and every coordinate
in the seven figures (school 30 px a unit, three 18, map 22, homog 10.8, tri 27.6, unit 32).
All correct, to within a pixel of arrowhead shortening. The demo's maths is right: the
shape is r = 1 / ‖(cos t, sin t)‖_p in each direction, the ring is (3, 4) / ‖(3, 4)‖_p, and
p = infinity takes the max. Rendered at 375: the demo runs with no error and no sideways
page scroll.

Every figure belongs to this post: school, three, balls, map, homog, tri and unit are all
named in the prose, all use (3, 4), (1, 2), (4, 1), (1, 3) or the unit shapes, and no figure
is defined that the prose does not name. No figure from another post.

## Wrong facts (2)

1. **Line 332, equality in the triangle inequality.** "The two sides are equal only when
   x and y point the same way" is stated for norms in general, but it holds only for L2
   (and the p-norms with 1 < p < infinity). Under L1, (1, 0) and (0, 1) give
   ‖x + y‖_1 = 2 = 1 + 1, though they are at right angles; the post's own car on the
   street grid is this case. Under L-infinity, (1, 0) and (1, 1) give 2 = 1 + 1. It also
   misses the case where one vector is 0. Smallest fix: "Under L2, the two sides are equal
   only when x and y point the same way (or one of them is 0), so that the detour is a
   straight line."
2. **Line 60, "With p = 2 the bars can go ... With other powers they cannot."** The bars
   can go for every even p (p = 4: x^4 is never negative either). Smallest fix: "With p = 2,
   or any even p, the bars can go, since an even power is never negative. With odd powers
   they cannot."

## Missing content (2, both small)

3. **Analytic geometry.** At 01:31:29 the topic is named as analytic (analytical)
   geometry, the study of ordinary vectors such as a î + b ĵ. The post never names the
   area. Fix: add the name to the first sentence of line 7.
4. **The vector as a column.** Notes page 1 and 01:34:19 write x = (x_1, ..., x_n) and the
   same vector as a column. Line 43 gives only the row form. Fix: one clause, "written as a
   row here, or as a column, the same vector", with a link to week 1 post 03 (column
   vector).

## Order of terms and links (2)

5. **Line 7** uses "L2 norm" ("the loss of linear regression is built from the L2 norm of
   the list of misses") 29 lines before L2 is defined (line 36). Fix: "built from the
   straight-line length (the L2 norm, below) of the list of misses".
6. **Line 96 and the balls figure (line 482, label "|x|+|y| = 1"; line 488,
   "x² + y² = 1")** use x and y as the two coordinates of a point, while everywhere else
   in the post x and y are vectors (line 43, line 99 on the very next line, and the
   triangle inequality). A reader meets ‖x‖_∞ with x a vector right after |x| with x a
   number. Fix: write $|x_1| + |x_2| = 1$, $x_1 + x_2 = 1$, and the labels
   "|x₁|+|x₂| = 1", "x₁² + x₂² = 1".

All links are valid: week-03 posts 02, 03, 04 exist; week-01/03-what-a-vector-is,
week-02/02-vector-spaces, week-02/03-subspaces-and-the-null-space and
introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth exist.

## The reader and the maths approach (3)

7. **Formulas wider than a phone.** At 320 wide four display formulas are wider than their
   box and scroll inside it: line 46 (311 px in a 280 px box), lines 51 to 58 (335 / 280),
   line 280 (406 / 280) and line 339 (288 / 280). Line 280 overflows at 375 too
   (406 / 335). The writer's brief asks that no `$$` formula overflow at 320. Fixes: line
   280, write it for two entries, $\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2} = \|x\|_2$, and say the
   same holds for n; line 46, split the sum and the root over two aligned lines or drop
   the $x_2$ term; lines 51 to 58, drop the middle lines' second terms (keep
   $|x_1|^1 + \cdots + |x_n|^1$); line 339, put the two statements on two lines.
8. **Line 104, the demo's question without script.** With no script the demo is a code
   block, so the reader cannot find the first p below 4.1: the table (line 64) stops at 4
   and 10, and only the answer aside gives 6 and 8. The rest of the page reads correctly
   without script (the balls figure and the prose carry the three shapes and the fall to
   4). Fix, if wanted: add one sentence before the demo saying the shape fills out from
   the diamond through the circle towards the square as p grows (now only in the answer
   at line 273).
9. **Line 285, ridge and lasso** are named with no reminder of what they are beyond "adds
   ... as a penalty". Fix: link each to its Machine Learning post
   (week-05/01-regularization-and-ridge-regression, week-05/02-lasso-elastic-net-and-choosing),
   as the ML norms post does.

## Rules (3, minor)

10. **Demo slider (line 106 onward)** is drawn on the canvas. The visuals skill asks for a
    native `<input type="range">` (tapping the track moves it, and it works from the
    keyboard). The hit area is large (y 274 to 386, full track width), so touch works.
    Leave as is unless the site has a range control for demos; note only.
11. **Length.** 2,668 words of prose against the brief's 1,500 to 2,500, and the map asks
    to keep this post short and send regularization to the ML post. The p-norm section,
    the unit circles and the five-function sorting question carry it; nothing is padded,
    but the opening of line 285 repeats line 7.
12. **Line 7, "This week builds four things on it".** Close to talking about the course.
    Fix: "Four things are built on it:".

No em or en dashes (the "−" in figures is the minus sign). No mention of the lecture,
instructor, class or slides; no names; no rhetorical questions outside Test yourself (the
plain-writing checker's two hits, lines 11 and 411, are false). Colours and sizes in
figures are tokens and classes only; the demo's own colours are for the dark canvas, as
the Atelier allows. Corrections from the map are all in: absolute values inside the
p-norm, the exponent 1/p, "≥ 0, zero only for 0", and the missing "+".
