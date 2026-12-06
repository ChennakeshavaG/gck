# Check: 06-orthonormal-basis-and-gram-schmidt.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt.md`
Sources: topic map section 06; week-04 transcript 00:56:08 to 01:24:21 and 01:34:06 to
01:35:35; week-03 transcript 02:03:36 (PCA preview). No deck for this lecture.
Checked 2026-12-06. Line numbers are the post's.

## What was recomputed (all correct)

A script (exact fractions) and a run of the post's own `gramSchmidt` code reproduce every
number:

- Matrix method on (3, 1), (2, 2): $A^\top A = [[10, 8], [8, 8]]$; $R_1 \div 10$ gives
  $1, 0.8 \mid 0.3, 0.1$; $R_2 - 8R_1$ gives $0, 1.6 \mid -0.4, 1.2$; $R_2 \div 1.6$ gives
  $0, 1 \mid -0.25, 0.75$. $u_1 \cdot u_2 = 0$. $\|u_1\| = \sqrt{0.1} = 0.3162$,
  $\|u_2\| = \sqrt{0.625} = 0.7906$, $q_1 = (0.9487, 0.3162) = (3,1)/\sqrt{10}$,
  $q_2 = (-0.3162, 0.9487) = (-1,3)/\sqrt{10}$. $1/\sqrt{0.1} = 3.162$; the slip value
  $(1.5, 0.5)$ has length $\sqrt{2.5} = 1.581$.
- Projection form: $8/10 = 0.8$, shadow $(2.4, 0.8)$, $w = (-0.4, 1.2)$, equal to row 2 of
  the right block after $R_2 - 8R_1$. The JS function returns
  `[[0.9487, 0.3162], [-0.3162, 0.9487]]`, as its comment says.
- Partly worked example (1, 1), (1, 0) (lines 195 to 207): $[[2,1],[1,1]]$, then
  $0, 0.5 \mid 0.5, -0.5$, then $0, 1 \mid 1, -1$; lengths $\sqrt{0.5}$, $\sqrt2$. Correct.
- Coordinates example (lines 93 to 101): $4/\sqrt2 = 2.83$, $2/\sqrt2 = 1.41$, sum check
  $(2,2) + (1,-1) = (3,1)$. Correct.
- Sorting question (line 52), Test yourself 1 to 6 (lines 449 to 454): all correct,
  including Q3 ($[[5,5],[5,10]]$, $u_1 = (0.2, 0.4)$, $u_2 = (0.4, -0.2)$, both of length
  $\sqrt{0.2}$) and Q4 ($AA^\top = [[13,7],[7,5]]$, rows $\tfrac1{13}(3,1)$ and
  $\tfrac1{13}(5,19)$, dot product $34/169$).
- $\mathbb{R}^3$: $(1,0,0), (0,1,1)/\sqrt2, (0,1,-1)/\sqrt2$ is orthonormal; Gram-Schmidt on
  $(1,0,0), (1,1,0)/\sqrt2, (1,1,1)/\sqrt3$ gives the standard basis (line 76). Correct.

Figures: all five (`onb`, `coords`, `ata`, `gs`, `proj`) belong to this post: they use
this post's vectors and numbers, and no figure from another post is present. Coordinates
checked against the maths: `onb` arrows have length 40 = 1 unit (80 = length 2; the 45
degree arc is right); `coords` uses 40 per unit, feet of the drops at (2, 2) and (1, -1);
`proj` uses 34 per unit, shadow tip at $0.8v_1$, $w$ at $(-0.4, 1.2)$, the right-angle
marks lie along $v_1$ and $w$, $q_1$ and $q_2$ end on the unit circle. `ata` and `gs`
entries match the arithmetic; the boxed row in each `gs` panel is the changed row.
`figure-check.py`: no "!" lines.

Demo: the maths is right ($q_1 = v_1/\|v_1\|$, $w = v_2 - (v_2 \cdot q_1) q_1$,
$q_2 = w/\|w\|$); the default gives $q_1 = (0.95, 0.32)$, $q_2 = (-0.32, 0.95)$. It handles
$v_1 = 0$, $v_2 = 0$ and $v_2$ on the line of $v_1$; with handles snapped to 0.5 the
smallest non-zero $\|w\|$ is about 0.06, far above the 1e-9 test, so near-parallel pairs
are classified correctly. Text is 14 px, `hide-code` is set, canvas colours follow the
dark-canvas convention. Without script the page still reads: lines 253 and 411 say what
the demo shows, and the `proj` figure shows the same construction statically.

Coverage: every heading, kept question and correction in the map's section 06 is in the
post (the 8 the student caught, as the `ata` figure's "4 + 4, not 4 + 2"; the $1/0.2$
question, as the $\mathbf i + 2\mathbf j$ unit vector and the slip check at line 191; how
$u_1$ is read off, lines 153 and 160). No mention of the lecture, instructor, class,
slides or exams; no em or en dashes; no "not just X" family; links all resolve.

## Findings

### Wrong facts

1. **Line 418, Symbols table: the norm renders as an absolute value.** `$\|u\|$` inside a
   Markdown table: the table parser takes `\|` as an escaped pipe, so KaTeX receives
   `|u|` and the page shows single bars (checked in the rendered HTML). Fix: write
   `$\lVert u \rVert$`, as post 01 does at line 385. (Post 03 line 272 has the same fault;
   outside this check.)

### Missing content

None of substance.

### The rest

2. **Lines 146, 150 (caption of `gs`), 170, 224 and the `gs` panel labels: "step" means two
   things.** The procedure has steps 1 to 4 (line 123 to 126; step 2 is "form
   $[A^\top A \mid A^\top]$", and line 128 and 146 use it so), but the caption and lines
   170 and 224 call the three row operations "step 1", "step 2", "step 3" (so "Step 2,
   $R_2 - 8R_1$" at line 224 collides with "Step 2 places $A^\top A$ on the left" at line
   146). A reader following the four steps gets lost. Fix: call the row operations
   "operation 1, 2, 3" (or (a), (b), (c)) in the caption, the panel labels and lines 170 and 224.
3. **Formulas overflow sideways at phone width.** Measured in the browser: at 375 wide
   five display formulas are wider than their box (lines 24 to 29 by 12 px, 95 to 101,
   162 to 164 by 162 px, 182 to 189 by 123 px, 197 to 201); at 320 also lines 70 to 72; the
   Symbols table is 314 px in a 280 px column at 320. The writer brief says `$$` formulas
   must not overflow at 320. Fix: break the long lines (put $u_1 \cdot u_2$ on two aligned
   lines; split the norm block into one block for $u_1$, $q_1$ and one for $u_2$, $q_2$;
   stack the two augmented matrices at 197 to 201 or drop the arrow label onto its own
   line; move the clause labels "(1) orthogonal" out of the TeX at 24 to 29).
4. **Line 56: the answer is visible before the reader can try.** "Try both before reading
   on" comes after the `onb` figure (line 17), which already labels the standard basis and
   the turned basis as ONBs, and the answers follow in the next paragraph, not hidden.
   Fix: put the two questions before the `onb` figure, or move the answers into an
   `**Answers.**` aside. (Line 139 is acceptable, since it says "before looking at the
   figure", but the `ata` caption also states the 8; dropping "The bottom right entry is
   2·2 + 2·2 = 8" from the caption would keep the figure as the only reveal.)
5. **Line 128: "with it the rows at the end are not orthogonal" is too absolute.** It holds
   in general, not always: for a symmetric $A$, $AA^\top = A^\top A$ and the method still
   works. Fix: "are in general not orthogonal".
6. **Lines 35 to 46: the proof does not match its claim.** The claim is for non-zero
   orthogonal vectors, but the last step uses $\langle b_i, b_i \rangle = 1$ (clause 2).
   Fix at line 46: "and $\langle b_i, b_i \rangle \neq 0$ because $b_i \neq 0$ (here it is 1),
   so each $c_i$ is 0."
7. **Line 86: "the length of the shadow".** A coordinate can be negative; it is the signed
   length. Fix: "the signed length of the shadow ... (negative when the shadow points
   against $q_i$)".
8. **Line 119 against line 125.** Line 119 says the row operations stop "as soon as the left
   side is upper triangular", which happens after $R_2 - 8R_1$; step 3 (line 125) and the
   example go on to make the diagonal 1. Both are fine mathematically (the last scaling
   only rescales a row), but a reader may stop one operation early and wonder whether
   that is allowed. Fix: line 119 "until the left side is upper triangular with ones on
   its diagonal".
9. **Length.** Prose is about 2,860 words (code, figures and TeX left out); the brief asks
   for 1,500 to 2,500.
10. **Line 113, 119: row operations and the augmented matrix get no reminder link.** Both
    are week 1 post 05 terms in "Shared terms". Fix: link "Row operations" at line 119 to
    `/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/`.
11. **Demo, line 259: handle colour.** The handles are orange while the vectors they move
    are white; the visuals skill says a control is coloured like the thing it changes.
    Minor; fix by drawing $v_1$, $v_2$ in the handle colour or the handles in white.

`plain-writing` check: one question in prose (line 166), a worked-example prompt with a
hidden answer, as research rule 5 allows. Not a finding.

## Counts

Wrong facts: 1. Missing content: 0. The rest: 10 (one naming clash, one layout, one
reveal, four small precision points in the maths prose, length, one link, one demo colour).
