# Check: 06-echelon-forms-pivots-and-free-variables.md

Checked 2026-12-06 against `briefs/checker.md`, the writer's brief (with the 15 rules from the
maths research), the topic map section for post 06 and "Shared terms", transcript W1 01:27:12
to 01:41:05 (read from 01:24:46 to 01:42:08), slides 50 and 53, notes page 3, and `terms.md`.
Line numbers are lines of the post file.

## What was verified and is correct

Every worked number was recomputed with a script (exact fractions), and the post's JavaScript
was run with node.

- The rebuilt 3x3 system $x_1 - 2x_2 + x_3 = 0$, $2x_2 - 8x_3 = 8$, $5x_1 - 5x_3 = 10$ is
  consistent and matches the transcript's note at 01:27:45 and the map. $R_3 - 5R_1$ gives
  $(0, 10, -10 \mid 10)$; $R_3 - 5R_2$ gives $(0, 0, 30 \mid -30)$; back substitution gives
  $(1, 0, -1)$, which satisfies all three equations; its RREF has pivots in columns 1, 2, 3.
  The figure `deck` shows these numbers, its pivot boxes and staircase sit on the right cells.
- `fail`: the matrix breaks properties 2 and 3; after the swap the leading entries are in
  columns 1, 3, 4. `rref`: the four steps give $[1\,2\,0\,0;\ 0\,0\,1\,0;\ 0\,0\,0\,1]$, the
  true RREF; each highlighted row is the one the step changes.
- `rules`, `stairs`, `pivots`, `free`: every box, shading and staircase line sits on the cells
  the caption names. Pivot columns 1, 2, 4, 5; free $x_2, x_5$.
- `judge`: (a) not echelon, (b) echelon not reduced, (c) reduced, (d) reduced, (e) not
  echelon, (f) echelon not reduced. The answers' reasons are right.
- Free-variable solutions $(4, 0, 1, 2, 0)$ and $(-1, 1, 2, -1, 1)$ both solve the system.
- JS: `isEchelon` of the failing matrix is false, `isReduced` of the RREF is true,
  `pivotColumns` gives `[1, 2, 4, 5]`; it also sorts all six `judge` matrices correctly.
- Test yourself: all six answers recomputed and correct.
- The claim at line 50 (properties 1 and 2 force property 3) is right.
- Figures: all eight (`deck`, `stairs`, `rules`, `fail`, `rref`, `judge`, `pivots`, `free`)
  belong to this post: each is named in this post's prose and shows this post's numbers. No
  figure from another post was found.
- Links: posts 04, 05, 07, 08, 11 and ml/week-04/02-the-closed-form-solution all exist or are
  in the topic map.
- Rules: no em or en dashes, no mention of the lecture, class, slides or people, no colour,
  size or font written in a figure. The three "questions in prose" from the plain-writing
  check (lines 104, 132, 241) are reader prompts and a Test yourself item, as the brief asks.

## Wrong facts

1. **Line 26: "The second matrix is the system's echelon form."** The `deck` figure shows
   three matrices: the system, after step 1, after step 2. The second one has rows 2 and 3
   both leading in column 2, so it is not in echelon form; the echelon form is the third.
   Fix: "The last matrix is the system's echelon form."

## Missing content

None of substance. Every heading of the map section and every kept exchange is in: the
lecturer's own correction (01:28:47) at line 28; the class quiz (01:36:00 to 01:38:36) as the
`judge` practice, whose (a) and (b) answers match the instructor's reasons at 01:37:12 and
01:37:41; "is column 3 a pivot column?" (01:39:42) at line 132; free $x_2, x_5$ (01:41:05)
in `free`. The restated row operations (01:27:45) are left to post 05, which is linked.

## The rest

2. **Answers visible before the reader can try (check 5).** Each prompt sits just above a
   figure whose caption gives the answer: line 23 (`deck`: "Step 1 clears the 5 ... ",
   answering line 11), line 67 (`fail`: "property 2 fails", answering line 54), line 145
   (`pivots`: "column 3 is not a pivot column", answering line 132). Fix: keep captions to
   what to look at, and let the figure or a hidden `**Answers.**` aside give the answer.
3. **Line 26, back substitution.** It is defined here in bold, while "Shared terms" assigns
   it to post 07 (and post 05 line 316 already uses it). Not wrong; post 07 should then give
   a reminder and a link, not a second definition, or the map should move the term to 06.
4. **Line 7, "redundant feature".** `terms.md` lists it as explained in
   ml/week-01/05-supervised-learning; the post explains it in place but gives no link to that
   post. "A combination of the columns" is also used before linear combinations are met
   (week 2). Fix: add the link, and say "a sum of multiples of the columns before it".
5. **Line 251, Test yourself 5 answer.** "Row 1 starts with a leading 1 in column 1" reads as
   forced; with the second pivot in column 3 the first may be in column 1 or 2. Fix: start
   with "For example," or say "column 1 or 2".
6. **Line 28, "when a column has nothing left to clear with".** Vague for the reader. Fix:
   "when a column has only zeros from the current row down, so it gets no leading entry; in
   the figure, column 3".
7. **Picture for the 3x3 system.** Rule 2 of the research asks for the picture beside a
   three-unknown system; the system at lines 13 to 19 has no planes sketch (three planes
   meeting at $(1, 0, -1)$). Owner's call whether this post needs one.
8. **Figure check.** `deck` has a "!" line: 19 word labels. Several labels exceed 16
   characters ("leading entry: not 0", "−1 under the 4: breaks 3", "leading entries boxed",
   "steps left: breaks 2", "0 under the steps", "2 stays: no pivot", "x1 = 4 − 3x2 − 2x5").
9. **Length.** Prose is about 2,600 words by the figure check, above the brief's 1,500 to
   2,500.
