# Check: 01-determinants.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants.md`
Sources: week-04 transcript 01:43:12 to the end; week-05 transcript 00:00:24 to 00:06:31; week-04 notes pages 1 and 2 (top and red recap). No deck.

Checked 2026-12-06. Every worked number recomputed by script; every figure's coordinates
read and recomputed; demo maths and touch code read; page rendered at 375 and 320 and run
through `figure-check.py`, the plain-writing `check.py` and `figure-geometry.js`.

## Summary

| Kind | Count |
| --- | --- |
| Wrong or loose facts | 4 (one matters) |
| Missing content | 1 (trivial) |
| Reader, maths approach, rules, layout | 13 |

**Figures belong to this post.** All eight figures (`factor`, `cross`, `area`, `minors`,
`signs`, `expand2`, `expand3`, `one`) are on this post's topic and use its own numbers. None
is from another post. No figure name is reused in another week-04 post.

**Verified correct:** $L U$ in `factor` ($[1,0;2,1][2,1;0,3] = [2,1;4,5]$); `cross` (5);
`area` (unit 14 px; all three parallelograms, tips and fourth corners sit at the computed
points; matrices match their columns; dets 5, -5, 0; turn directions right); `minors`
(struck lines sit on the right rows and columns; kept elements and all three formulas
right); `signs`; `expand2` (every struck line, kept letter and cofactor right on both
sides); `expand3` and its answer ($C_{11} = 1$, $C_{13} = 1$, $|A| = 3$; row 2 check
$1 + 6 - 4 = 3$); `one` (40 px per unit, segments at the right ticks); the JS `det`
function and both sample calls (5, 3); $3! = 6$, $10! = 3{,}628{,}800$; all six Test
yourself answers (14, the $C_{23}$ sign, $-13$ along row 1 and row 3, the $LU$ dets 6, 1, 6).
Both corrections in the map are applied (line 284 for $M_{22}$; line 280 for $M_{32}$).
No dashes, no mention of lecture, instructor, class, slides or exam; no "not just X" pattern.

**Demo maths:** correct. `det()` is $c_1.x \cdot c_2.y - c_2.x \cdot c_1.y = ad - bc$ with
column 1 $= (a, c)$, column 2 $= (b, d)$; the printed working matches. `turn()` gives the
anticlockwise turn in $[0, 2\pi)$; the area is $|c_1||c_2|\sin t$, so positive on
$(0, \pi)$, negative on $(\pi, 2\pi)$, 0 at $0$, $\pi$, $2\pi$: the strip and its three ticks
are right. Integer grid points only, so 0 is exact; a tip can never reach the origin. The
drag hit radius (28 units, about 55 px across at 335 wide) meets the 44 px rule; tap to
place works; a touch blocks scrolling only when it starts on a tip.

**Without script:** the page reads correctly. The `area` figure and the paragraph at line 64
carry the demo's point before it. With scripts off, the site shows the demo's code in
place of the canvas (`hide-code` is applied by `playground.js`); that is site behaviour,
same for every demo, and the code is commented in plain words.

## Wrong or loose facts

1. **Line 274 (caption of `minors`): the explanation of the slip is wrong.** It says $M_{22}$
   "is what comes out when the row and column of a32 are mixed up". Mixing up the row and
   column of $a_{32}$ gives $a_{23}$, so deleting row 2 and column 3: that is $M_{23}$, not
   $M_{22}$. $M_{22}$ comes from deleting the right column (2) but the wrong row (2 instead
   of 3), as line 284 says correctly. Source: transcript R4 01:54:08 and the map's
   correction. Fix: "It is the common wrong answer for M32: it deletes column 2 but keeps
   row 3."
2. **Line 59 (caption of `area`): "the same parallelogram, turned the other way".** The
   parallelogram is identical (same four corners); nothing is turned. Only the order of the
   two columns changes, and with it the sign. Fix: "the same parallelogram with its two
   sides taken in the other order, so the sign flips from 5 to −5."
3. **Line 11: "$A = LU$ ... for a square matrix $A$"** reads as if every square matrix has an
   $LU$ decomposition. Without row swaps some do not ($\begin{bmatrix} 0 & 1 \\ 1 & 0
   \end{bmatrix}$). The source (R4 01:44:13) only says $A$ is $n \times n$. Fix: "for a
   square matrix $A$ whose elimination needs no row swaps", or drop "for a square matrix
   $A$" and rely on the week 3 link.
4. **Line 62: "a matrix with determinant 0 squashes the plane onto a line".** Or onto a
   single point (the zero matrix). General maths. Fix: "onto a line, or a point".

## Missing content

5. **Line 11 / `factor`: the prime example 6 = 2 × 3 is left out** (R4 01:44:13 gives
   6 = 2 × 3 and 12 = 2² × 3). Trivial; the post keeps 12. Fix, if wanted: "12 = 2 × 2 × 3"
   is enough, or add "6 = 2 × 3" to the figure's top row.

Everything else in the range is in the post: decomposition as the aim, LU recalled,
Cholesky $A = LL^\top$ with its conditions, square only (the 2 by 3 example), one real
number, $|A|$ against the norm with the kept norm question, $ad - bc$ asked first and
called cross multiplication, minors and cofactors belonging to elements, $M_{13}$, $M_{32}$,
the cofactors of row 1 with their signs, the two-case definition, the 2 by 2 check along
row 1 and row 2, any row and any column, and $|[-2]| = -2$. All four map visuals are present.

## Reader, maths approach, rules, layout

6. **Line 55: $|ad - bc|$ used as an absolute value**, a few lines after line 34 says
   single bars mean the determinant, and before line 383 insists that $|-2|$ is not the
   absolute value. A reader is told two meanings for the same bars. Fix: "Its area is
   $ad - bc$ without its sign" (or write $\operatorname{abs}(ad - bc)$ and say so).
7. **Four display formulas overflow sideways at 320** (measured: box 252 px wide), against
   the brief's rule. Lines 40 to 44 (276 px: put $A = \dots$ and $\det(A) = ad - bc$ on two
   lines of an `aligned` block instead of `\qquad`); lines 277 to 282 (282 px: put each
   2 by 2 product on its own line, e.g. `&= a_{21}a_{32} - a_{31}a_{22}`); lines 301 to 307
   (271 px: drop the middle "$= (-1)^{1+j} M_{1j}$" or move it to its own line); lines 318 to
   320 (286 px: split after the second term with `aligned`). All fit at 375.
8. **Line 390 to 399: the Symbols table needs a sideways swipe at 320** (301 px in 280).
   Fix: drop the "Said" column (fold it into "Means": "the determinant of $A$, said det A"),
   or shorten its cells.
9. **Demo: the strip's pointer covers the sign words.** The words "area 5, order kept" are
   drawn at y = 326 and the pointer triangle spans y = 324 to 334 (SY − 20 to SY − 10), so
   it lands on the text whenever the turn is small (seen at 320: "area 5▼order kept"). Fix:
   draw the words at y = 316 (or move the strip and its labels down 10 units and the canvas
   to 340x406).
10. **Demo: blue and orange mean two things.** Blue is column 1 and also "positive area"
    (fill and strip); orange is column 2 and also "negative area". A reader matching colours
    will think the negative half of the strip is about column 2. Fix: tint the parallelogram
    and both halves of the strip in the neutral `DIM` (keep solid against dashed, and the
    words "positive" and "negative"), leaving blue and orange for the two columns only.
11. **Figure geometry (from `figure-geometry.js` at 320; strike lines through struck
    letters are intended and not listed):** `cross`: the two answer boxes end at y = 114 in
    a 112-high viewBox, so their bottom edge is cut (fix: viewBox height 118). `signs`: the
    "(−1)i+j" label at y = 98 runs past the 100-high viewBox (fix: height 106). `area`: the
    y-axis (x = 12) runs through the "col 2" label at x = 8 (fix: move it to x = 28, y = 48,
    beside the tip). `minors`: every outlined label with a subscript runs past its 26-wide
    box (fix: boxes 30 wide, with the columns spread 2 units further apart).
    At 320 the `minors` labels render at about 9 px and are hard to read; the figure holds
    99 words.
12. **Line 270: the question's answer is visible at once.** "Before looking at the figure,
    find $M_{32}$" is followed directly by the figure that answers it, on the same screen.
    Same at line 38 ("recall the determinant of a 2 by 2 matrix" with $ad - bc$ on the next
    line). Fix: put the answer for $M_{32}$ in a short `**Answers.**` aside before the figure,
    or move the question above the general 3 by 3 matrix and the figure below the TeX.
13. **Lines 62, 412, 414, 416: matrices inside sentences.** `src/content/CLAUDE.md` says a
    matrix goes on its own line. Line 416 has three matrices inline. Fix: set each on its
    own `$$` line.
14. **"Minors and cofactors" introduces three new symbols** ($a_{ij}$, $M_{ij}$, $C_{ij}$,
    plus $(-1)^{i+j}$), against research rule 8 (at most two per section). Fix: split at line
    286 with a heading "Cofactors".
15. **Line 34: the source contrasts $|A|$ with $\|A\|$** (a matrix norm, notes page 1); the
    post writes only $\|x\|$, so a reader may think double bars apply only to vectors. Fix:
    "Double bars, $\|x\|$ (and $\|A\|$ for a matrix), mean a norm."
16. **Line 416: "From week 3:"** suggests this $LU$ example appears in week 3; it does not
    (week 3 post 07 is still a stub, and its map uses a general 3 by 3). Fix: "Using $LU$
    from week 3: ..."
17. **Lines 36 to 51: the ML post already teaches $ad - bc$ and "singular"**
    (`introduction-to-machine-learning/week-04/02-the-closed-form-solution`, lines 162 and
    405). The post links that page only for $X^\top X$ in line 7. Optional: one clause at the
    2 by 2 section, "met in the closed form solution post".
18. **Prose length 2,496 words**, at the top of the brief's 1,500 to 2,500. No action needed;
    noted because item 7's fixes add none.

Links: all targets exist or are named in the week-04 topic map (week-04 02 and 03;
week-03 01, 02, 07; ML week-04 02), and their link texts match the posts' titles.
