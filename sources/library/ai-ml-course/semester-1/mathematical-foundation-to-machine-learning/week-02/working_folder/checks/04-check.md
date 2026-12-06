# Check: 04-linear-independence.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence.md`
Sources: week-03 `transcript.md` 00:30:54 to 00:51:32 (lines 240 to 463), week-02 `notes.md` pages 5 and 6, topic map section 04.
Checked 2026-12-06. Line numbers are the post's.

## Summary

The maths of the post is right. Every worked number was recomputed with exact fractions
(script in the checker's scratchpad): the two pairs, example 3, both sets of example 4, the
built-from-b example (all three elimination steps, the RREF and $7x_1 + 15x_2 + 18x_3 + x_4 = 0$
on all four rows), the 3 by 5 "wide" matrix (pivots in columns 1, 2, 4), and all six Test
yourself answers. The JavaScript `independent` returns `true` and `false` as the post says.

- Example 3 (rebuilt): $\begin{bmatrix}1&2&3\\2&4&4\end{bmatrix}$, $R_2 - 2R_1$ gives
  $(0, 0, -2)$, pivots in columns 1 and 3, $c_2 = 2c_1$ in both. Matches the spoken
  working at 00:40:29 and the transcript's note.
- Example 4 (new numbers): left set reduces to a staircase of three pivots with a zero
  fourth row, as described at 00:43:03; right set (third entry of $x_3$ changed to 2) loses
  the pivot in column 3, and $x_3 = -x_1 + x_2$ holds: $-(1,1,2,0) + (2,3,4,1) = (1,2,2,1)$.
  RREF of the right set is $[1, 0, -1;\ 0, 1, 1;\ 0,0,0;\ 0,0,0]$, which agrees with
  "column 3 = column 2 minus column 1". Nothing about the original numbers is said.
- All seven figures belong to this post and use its numbers: `combo`, `pair`, `twopairs`,
  `ex3`, `ex4`, `built`, `wide`. Each is placed once and each has its code block. No figure
  from another post was found. Coordinates checked: arrows in `combo` end at (3, 2) and
  (0, 1); in `twopairs` the solid line is $\lambda_1 + 2\lambda_2 = 0$ and the dashed one
  $\lambda_1 + \lambda_2 = 0$, on equal scales, and $(-2, 1)$ sits on the line; pivot boxes
  in `twopairs`, `ex3`, `ex4`, `built` sit on the right cells.
- Demo maths: dependence is the exact test $u_x v_y - u_y v_x = 0$ on whole-number tips, so
  near-parallel cannot be misjudged; a zero coefficient and a zero vector are handled
  (`relation()` is correct in direction for every case). Two output faults below (1, 2).
- Without script: the page reads correctly. The static `pair` figure and the sentences at
  lines 83 and 222 carry everything the demo shows. (Site behaviour, not this post: with no
  script, a `hide-code` demo shows its source code in place of the canvas, since
  `src/scripts/playground.js` hides the `pre` only when it runs.)
- Links: all nine targets exist. No mention of lecture, instructor, class, slides, exam or
  people; no em or en dashes. Map corrections all applied: the swapped words, "at most $k$"
  (line 376), rank as non-zero rows of the echelon form (line 354), infinitely many
  solutions only for the homogeneous system (line 369).

Findings: 4 wrong or misleading facts (all small: two in the demo, one figure, one code
note), 2 missing pieces, 12 others.

## Wrong or misleading facts

1. **Demo, line 112: the printed relation can be false.** `fmt` rounds to two decimals, so
   for $x_1 = (3, 0)$, $x_2 = (1, 0)$ the text reads "−0.33·x1 + 1·x2 = (0, 0)", which does
   not give $(0, 0)$. Same for any ratio like 1/3, 2/3, 1/6. Fix: print whole numbers,
   for example $-(v)\cdot x_1 + (u)\cdot x_2$ from one non-zero component pair divided by
   their gcd ("−1·x1 + 3·x2 = (0, 0)").
2. **Demo, line 161: "dependent: one line" when both tips are at the origin.** Then every
   combination is the single point (0, 0), and no line is drawn (line 137 skips it). Fix:
   when both are zero, print "dependent: one point".
3. **Figure `pair` (lines 452 to 492): the dots do not match the combinations the text
   describes.** The left panel draws 41 of the 49 whole-number points in the square,
   leaving two empty corners: (−3, 2), (−3, 3), (−2, 3), (−1, 3), (1, −3), (2, −3),
   (3, −3), (3, −2). Since $\det = -1$, every whole-number point is a whole-number
   combination of (1, 1) and (2, 1), so the gaps are arbitrary (the drawn set is
   $|\lambda_1| \le 6$), and they look like points the pair cannot reach, against the
   caption's "spread over the whole plane". It also differs from the demo, which at the same
   start shows only the 25 points with $\lambda_1, \lambda_2$ from −3 to 3 (line 83). Fix:
   draw all 49 points, or draw exactly the demo's 25 and say "whole numbers from −3 to 3"
   in the caption.
4. **Line 286: the tolerance note understates the problem.** "with measured data the test
   'is this entry zero' needs a small tolerance". Exact decimal inputs already fail:
   `independent([[0.1, 0.2, 0.3], [0.3, 0.6, 0.9]])` returns `true` (the second is 3 times
   the first), and so does `[[0.1, 0.7], [0.3, 2.1]]`. Fix: "with any data that is not whole
   numbers, the test needs a small tolerance, such as `Math.abs(x) > 1e-9`".

## Missing content

5. **Lines 337 to 342: the jump from echelon form to "reduced fully" is one unshown step.**
   The `built` figure goes from the step-3 echelon form straight to the RREF with
   −7, −15, −18, and the prose checks only row 1. The writer brief asks for every
   calculation as step panels. Back-substitution is three short lines: $\lambda_4 = 1$ free;
   $-\lambda_3 + 18 = 0$ so $\lambda_3 = 18$; $-10\lambda_2 + 7 \cdot 18 + 24 = 0$ so
   $\lambda_2 = 15$; $\lambda_1 - 60 + 36 + 17 = 0$ so $\lambda_1 = 7$. Fix: add these as an
   aligned `$$` block after the figure (it gives $(7, 15, 18, 1)$ directly, which is the
   relation the section wants), or add a panel.
6. **Slide 23 set-up (00:45:08): the general form is not written.** The source gives
   $x_j = \sum_{i=1}^{k} \lambda_{ij} b_i$ for $j = 1$ to $m$, then the 4 by 4 instance. The post
   gives only the instance (line 324) and the general $k$, $m$ in words at line 376. Fix:
   one sentence before line 326: "In general, $m$ new vectors are built from $k$
   independent ones, each with its own numbers; here $k = m = 4$."

## The maths approach

7. **Line 266 to 270: the question's answer is in the caption right under the figure.**
   "say at which step the two sets first differ" is answered by the caption ("row 3 becomes
   zero at step 1") and by the figure's bottom labels. Fix: move "row 3 becomes zero at
   step 1" out of the caption into a short `**Answers.**` aside after the figure, and say
   in the caption only what the panels are.
8. **Test yourself 6 (line 406): the answer is already on the page.** The matrix is the echelon
   form in figure `ex3`, labelled "pivots in columns 1, 3". Fix: use another week 1 matrix,
   for example $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$ (rank 2).
9. **Figure `twopairs`, bottom row: which line is which equation is not said.** Solid is
   row 1, dashed is row 2, but neither the figure nor line 81 says so; and in `combo` and
   `pair` dashed means $x_2$. Fix: add to the caption "solid: first equation, dashed:
   second".

## Order of terms

10. **"pivot" (caption line 76) and "echelon form" (line 232) get no one-line reminder.**
    Shared terms list pivot column as a week 1 reminder (post 06). The first link to post
    06 comes at line 79, for "free variable". Fix: at line 72 add "(a pivot is the first
    non-zero entry of a row once the matrix is in echelon form, a staircase with zeros below
    each pivot; week 1, post 06)". Line 342 also names "week 1, post 06" without a link.

## The reader

11. **Line 235: "and only of those" can be misread.** It reads as "cannot be written using
    any other column", which is not true in general (a non-pivot column can sometimes also
    be written with other non-pivot columns). The source (00:40:29) means "the pivot
    columns to its left are enough". Fix: "is a linear combination of the pivot columns to
    its left; it needs no others."
12. **Line 248 (and 393): "column 2 is dependent".** Dependence belongs to a set. The
    definition at line 47 is about sets. Fix: "columns 1 and 3 are independent, and column 2
    is a combination of column 1".
13. **Line 376: "In particular" skips a step.** Applying the rule to $\mathbb{R}^n$ needs $n$
    independent vectors that build every vector (the unit vectors), which come in post 05.
    Fix: argue it directly: "put more than $n$ vectors of $\mathbb{R}^n$ as columns: $n$
    rows, more than $n$ columns, so some column has no pivot."
14. **Line 32: the caption says "One linear combination" for a figure that shows two.**
    Fix: "Two linear combinations of ...".
15. **Symbols table (line 378): $b_1, \dots, b_4$, $k$, $m$, $n$ are missing.** Fix: add a
    row for $b_1, \dots, b_k$ ("the independent vectors the $x$'s are built from") and one
    for $m, n$ (rows, columns).

## Rules and demo build

16. **Demo: no Reset.** `START_U` and `START_V` (line 91) are defined and never used. The
    visuals skill asks for a Reset. Fix: a tap on a "reset" text line, or remove the unused
    variables. Also, a touch anywhere on the 312 by 312 plot blocks page scrolling (line 198),
    which is most of the canvas on a phone; the skill wants scrolling blocked only on a
    control or a handle. That is a judgement call here, since tap-to-place makes the whole
    plot a control.
17. **Demo comment line 92: class colours used for two vectors.** Blue and orange are the
    course's colours for two classes (visuals skill, "Marks, colour and arrows"). Here they
    mark $x_1$ and $x_2$, and the comment calls them "the two classes". The hex colours and
    the 14px font are allowed for canvas demos (Atelier 04-blocks line 73), so this is
    only a meaning clash. Fix: correct the comment, or say in line 83 that blue is $x_1$
    and orange is $x_2$.
18. **Length and figure text.** Prose is 3,168 words (figure-check), against the brief's
    1,500 to 2,500. `figure-check.py` gives one "!": `built` has 32 word labels; most are
    negative matrix entries counted as words, and about 15 are real labels, at the limit.
    Labels over 16 characters: "1 pivot, column 2 free", "column 2 = 2 × column 1, in
    both" (32), "at most 3 pivots, so at least 2 free" (36), "3 pivots: independent". Line 63,
    "The figure shows the difference; the working proves it.", is close to a slogan; plain
    version: "The working below proves what the figure shows."

Not findings: line 250's "Why does it still hold there?" is the one allowed prompt per worked
example, with a hidden answer. The plain-writing script's "isn't X, it's Y" hit at line 284 is
a false positive. The browser geometry check (`figure-geometry.js` at 375 and 320) was not run.
