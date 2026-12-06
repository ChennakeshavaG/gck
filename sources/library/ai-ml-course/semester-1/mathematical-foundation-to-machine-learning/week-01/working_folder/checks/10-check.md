# Check: 10-homogeneous-systems.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems.md`
Sources: W2 transcript 00:46:28 to 00:55:37 (`week-02/working_folder/transcript.md`, lines 490 to 562),
slides 53 to 57 (`week-01/working_folder/slides.md`), notes page 8, red part
(`week-01/working_folder/notes.md`), topic map section 10.

## What was recomputed (all correct)

- Pair 1 to 3 of post 04 and their homogeneous versions; ranks 2, 1, 1.
- `kinds` figure: every line end converted back to (x, y) with origin (62, 91) / (204, 91) etc.
  and scale 14: each line satisfies its equation (x - 2y = 4, x + 2y = 2, x + 2y = 4, 6, 8 over
  2, and the zero versions); the crossing (104, 98) is (3, -1/2); the right-hand crossing is the origin.
- `zerocol`: R2 - R1, R2 / 4, R1 + 2R2 on (1, -2 | 4), (1, 2 | 2) give (1, 0 | 3), (0, 1 | -1/2);
  the zero column stays zero. Three operations, matching the prompt at line 38.
- `pivots`, `back`, `split`: slide 54's matrix; x4 = 4b, x3 = -9b, x1 = -3a - 3b;
  a(-3, 1, 0, 0, 0) + b(-3, 0, -9, 4, 1); renaming lambda1 = -a, lambda2 = -b gives slide 57.
- `cols`: 3 col1 - col2 = 0; 3 col1 + 9 col3 - 4 col4 - col5 = 0 (slides 55, 56).
- `yours` and its answer: x3 = -3t, x1 = -2s + t, set s(-2, 1, 0, 0) + t(1, 0, -3, 1); both checks hold.
- `shift`: scale 30, origin (120, 100); both lines satisfy x + 2y = 0 and x + 2y = 4; p = (2, 1),
  h = (-2, 1), p + h = (0, 2), (2, -1) to (4, 0) all lie where drawn; arrows parallel to p.
- Post 08 recall (line 221 to 227): consistent with x1 = 42 - 8 lambda + 4 mu, x2 = 8 - 2 lambda - 12 mu.
- Test yourself 1 to 6: all answers correct (Q2 gives t(3, -2, 1); Q5 system has rank 2, set = multiples of (1, 1, 1)).
- JavaScript `homogeneousSolutions`: run in Node; returns the right vectors for both matrices.
- Links: every target exists or is named in a topic map (week-01 04 to 08, week-02 03, week-04 03,
  ml/week-04/02).

**Every figure belongs to this post.** All eight figures (`kinds`, `zerocol`, `pivots`, `back`,
`split`, `cols`, `yours`, `shift`) use this post's systems and numbers. None comes from another post.

## Wrong facts

None found. Small points on precision:

1. **Line 76.** "An eigenvector is a non-zero solution of a homogeneous system" is loose: it is a
   non-zero solution of one particular homogeneous system, $(A - \lambda I)x = 0$. Source: general
   maths; notes page 8 only says "(Eigenvalues)". Fix: "a non-zero solution of the homogeneous
   system $(A - \lambda I)x = 0$, so for a given $\lambda$ it exists only when that system's rank is less than $n$."
2. **Line 182.** The comment says the call returns `[[-3, 1, 0, 0, 0], ...]`; in a console it
   prints `[ -3, 1, -0, -0, 0 ]`, because `x[p] = -row[f]` makes -0 from 0. Fix: `x[p] = -row[f] || 0;`
   or `0 - row[f]`.

## Missing content

3. **Line 11.** The transcript (00:47:33) gives the other name, "inhomogeneous", for $Ax = b$. Not in
   the post. Fix: "...is **non-homogeneous** (also called inhomogeneous) when...".
4. **Line 57.** The transcript (00:49:05) names the no-solution case "inconsistent"; the post says
   only "consistent", and the table says "no solution". Fix: add "(inconsistent)" after "no solution"
   in line 57 or in the table's first row.

Everything else in the range is present: the four map headings, the external-force reading (the
joke left out, as the map planned), the zero column under row operations, $\rho(A) = \rho(A \mid 0)$,
always consistent, trivial against many with the eigenvalue pointer, slide 54's "pivot columns
generate the non-pivot columns" strategy (line 152 and `cols`), slide 57's "any combination is a
solution" (line 154), the answer written as a set (line 135), the corrected $4b$, $-4$ and $3x_5$,
the unspoken renaming, the added $A$ times each vector check, and the link to 08.

## The reader and the maths approach

5. **`kinds` figure (lines 29 to 32, code 273 to 313).** The two lines in each panel are not labelled
   with their equations; the reader cannot tell that the solid line is the first equation and the
   dashed one the second (no colour or label link between line 23 to 25 and the picture). Pair 2
   with zeros draws one path, while pair 3 with zeros draws both on top of each other. Fix: add in
   the caption "solid: first equation; dashed: second", and draw both paths in the pair 2 right
   panel as in pair 3.
6. **Line 72.** "In the figure above" points to the nearest figure, `zerocol`, but means `kinds`
   (two sections back). Fix: "In the first figure (the three pairs)".
7. **Line 221 to 227.** The recalled post 08 solution is written $\lambda(-8, -2, 1, 0)$, while post 08's
   displayed solution set (08, line 119 to 121) is $\lambda_1(8, 2, -1, 0)$. Both are right, but the
   reader meets a vector they did not see in 08. Fix: use 08's form, or add "(before 08's renaming
   $\lambda_1 = -\lambda$)".
8. **Line 214.** A two-step derivation ($A(q - p) = Aq - Ap = b - b = \mathbf{0}$) is written inline in
   prose; the brief puts derivation steps between `$$` lines, lined up with `aligned`. Fix: move it
   to a `$$ \begin{aligned} ... \end{aligned} $$` block beside the one at line 210.
9. **Line 42 (caption of `zerocol`).** "Pair 1 reduced twice" can read as "two operations", while
   the panels show three. Fix: "Pair 1 reduced with b (left) and with 0 (right), by the same three operations."
10. **Line 90.** The prompt asks for the pivot columns, rank and free count, and the figure right
    under it prints "pivot", "free" and "rank 3: 2 free". The same pattern at lines 19 and 38 is
    the skill's "question above the figure", but here the answer label is at the top of the next
    thing on screen. Optional fix: drop the "rank 3: 2 free" label (the prose at line 97 says it).
11. **Line 7.** "null space" and "eigenvectors" are named in the opening before either is
    explained (null space at line 231, eigenvector at 76). Fix: "...comes back in week 2, as the
    set of all solutions (the null space), and in week 4 for eigenvectors" or move the sentence to the end.

## Rules

12. **`zerocol` figure.** `figure-check.py` reports 20 word labels (house limit about 14) and 8
    full-contrast labels. Most are the operation names and checks ("0 - 0 = 0"). Fix: drop the three
    right-hand "0 - 0 = 0" style notes (the caption and line 45 say it), or make the step headers shorter.
13. **Length.** `figure-check.py` counts 2,666 words of prose against the brief's 1,500 to 2,500
    (the count may include the code block and answers). No fix needed unless the owner wants it shorter.
14. **`split` labels** "a(-3, 1, 0, 0, 0)" and "b(-3, 0, -9, 4, 1)" are 17 and 18 characters (aim 16).
    Harmless; they sit in boxes 190 wide.

No mention of the lecture, instructor, class or slides; no names; no course administration; no em
or en dashes, no curly quotes; no "not just X, it's Y"; the only prose questions are the step
prompt at line 137 (allowed, with a hidden answer) and Test yourself. Figures use tokens only
(stroke widths as in the approved posts). Unused classes `back-ask` (line 451) are harmless.

Not done: a browser check at 375 and 320 (geometry was checked by computing coordinates only).
