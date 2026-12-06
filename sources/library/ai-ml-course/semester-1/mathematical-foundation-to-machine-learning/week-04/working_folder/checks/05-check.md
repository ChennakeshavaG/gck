# Check: 05-symmetric-matrices-and-the-spectral-theorem.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem.md`
Sources: week-05 `transcript.md` 01:37:04 to 02:04:33, week-04 `notes.md` pages 10 (bottom) to 12, topic map section 05. No deck for this lecture.
Checked 2026-12-06.

## Summary

- Wrong facts: 1 (line 112, a general claim that is false outside symmetric matrices).
- Missing content: 0. Every heading of the map's section is in the post, and every
  correction is applied.
- Other: 13 (a claim the body does not support 1, sideways scroll 2, figure layout 5,
  colour links 2, reader 2, length and wording 1).
- Recomputed by script (numpy), all correct:
  - Gram-Schmidt: v1 = (1, −1, 0), v2 = (1, 0, −2), v1·v2 = 1, v1·v1 = 2, shadow ½v1,
    w = (½, ½, −2) = ½(1, 1, −4), v1·w = 0. A(1, 1, −4) = (1, 1, −4). Lengths 3, √2, √18.
    QᵀQ = I and QΛQᵀ = A exactly. Angle v1 to v2 = 71.57 degrees ("about 72").
  - Positive definite examples: [2 1; 1 3] has eigenvalues 3.618 and 1.382 = (5 ± √5)/2;
    xᵀAx = (x1 + x2)² + x1² + 2x2² checked at random points. [1 1; 1 −1] has ±√2, and
    xᵀAx = −1 at (0, 1). Test yourself 4: [4 2; 2 1] has 5 and 0, (2, 1) and (1, −2),
    xᵀAx = 0 at (1, −2): semidefinite. Test yourself 5: [2 1; 1 2] has 3 and 1.
  - Complex: (1+i, 2−i) gives xᵀx = 3 − 2i and xᴴx = 7; Test yourself 2: (2+i, 1−2i) gives
    xᵀx = 0 and xᴴx = 10. Aᵀ of [1 1; 0 2] has eigenvectors (1, −1) for 1 and (0, 1) for 2.
    The rotation has ±i.
- Figure geometry checked against the numbers: in `same` both panels' lines have the right
  directions; in `pd` the curves are 2cos² + 2cs + 3sin² and √2 sin(2θ + 45°) at scale 26.2
  with the marks at 58.3, 148.3, 22.5 and 112.5 degrees; in `gs` the angle (71.6), the length
  ratio √5/√2, the shadow length and |w| match; in `axes` every dotted axis is the true
  projection of e1, e2, e3 onto (q2, q3) and (q3, q1), and both views are right-handed with
  the named vector pointing at the viewer; `qlq` turns by −45, stretches by 3, turns back.
- Figures all belong to this post: tproof, same, pd, gs, axes, qlq, complex, herm, proof.
  Nine figure blocks, each named once in the prose, each on this post's topic and with this
  post's numbers (the matrix [1 1; 0 2], the two positive definite examples, the 3 by 3 of
  post 04, (1+i, 2−i), the Hermitian [1, 3−i; 3+i, 4], the proof of notes page 12). None from
  another post.
- The λ drawn as a path: it reads as λ. Checked zoomed in `tproof`, `same` and `proof` at
  375 (light) and 320 (dark): a hooked top and a long stroke with a short left leg, the same
  height as the mono letters, sitting on the baseline in the gap left for it. Its only fault
  is in `same`, where a drawn line crosses one (finding 5).
- Links: all nine targets exist. Rules: no em or en dashes, no names, no mention of the
  lecture, instructor, class, slides or exam, no "not just X" family, tokens only in figures.
  The plain-writing check finds only the three reader prompts (lines 106, 249, 254), all
  allowed.

## Wrong facts

1. **Line 112: "When an eigenvalue is repeated, its eigenspace is a plane or larger."** False
   in general: [1 1; 0 1] (post 04) has 1 repeated and a line as its eigenspace. It is true
   for a symmetric matrix, which is what the next sentence goes on to say. Source: post 04's
   own counterexample; map 04 correction on multiplicities. Fix: "When an eigenvalue of a
   symmetric matrix is repeated, its eigenspace is a plane or larger, and ..."; and in the
   next sentence "The theorem implies" in place of "The theorem says", since the statement on
   line 87 does not mention dimension.

## Missing content

None. Checked against the range: A and Aᵀ (01:37:04 to 01:41:07), square only (01:38:36),
eigenspace as null space (01:42:08), symmetric and positive definite with both corrections
(01:42:08 to 01:43:11), distinct eigenvalues and the 10, 1, 1 pointer and the pivot-column
recall (01:43:11 to 01:44:14), the theorem and the two orthonormal conditions, with the
"dividing by the norm" correction (01:44:14 to 01:46:17), √5 for (1, 2), 3 − 2i, the
(a − b)(a + b) exchange, 7 (01:47:39 to 01:51:16), the name Hermitian, the definition and
example, real means symmetric (01:52:18 to 01:56:03), the proof with the 1 by 1 argument,
[1+i], [1−i], [2], and the reversed-order rule (01:58:02 to 02:04:33). The orthonormal half
is stated and its proof marked as not given (line 222).

## Other findings

2. **Line 240 (What to remember): "For a symmetric matrix it is the same as every eigenvalue
   being positive."** The body (lines 59 to 65) proves one direction only: positive definite
   gives positive eigenvalues. The converse needs the orthonormal eigenvector basis and is
   never shown. The `pd` figure hints at it (the curve's lowest value is the smallest
   eigenvalue) but the prose does not say so. Fix: one sentence after line 65, for example
   "The converse also holds: writing x in the orthonormal eigenvector basis of the spectral
   theorem gives xᵀAx = λ1c1² + ... + λncn², positive when every λ is", or soften line 240 to
   "it makes every eigenvalue positive".
3. **Line 137: the inline formula A(1, 1, −4) = (5 + 4 − 8, ...) makes the whole page scroll
   sideways**: page width 504 px at 375 and at 320 (`figure-geometry.js`: "! page: scrolls
   sideways"). Writer brief: a formula in a sentence fits one line at 320. Fix: move it to its
   own `$$` block, one component per line in `aligned`, or as a column vector.
4. **Six display formulas are wider than the screen at 320** (they scroll inside their box;
   the writer brief says they must not): line 32 (Eλ, 330 of 252 px), lines 73 to 79 (309),
   lines 139 to 143 (q1, q2, q3, 387), lines 152 to 154 (A = QΛQᵀ with Λ, 278), lines 167 to
   169 (299), lines 180 to 182 (352). Fix: split each at its comma or `\qquad` onto two lines
   (q1, q2, q3 one per line; Λ on its own line; ‖x‖ = √(xᴴx) on its own line); in lines 73 to
   79 put the reasons in brackets on the line below or shorten to "(× A)", "(× λ2)".
5. **`same` (lines 304 to 312): the dashed λ = 2 line runs through the label "λ = 1 (1, 0)",
   crossing its λ** (seen zoomed; the geometry script reports it too). Fix: move that label
   below the solid line, for example y = 146, or to the left end of the line.
6. **`axes` (lines 405 and 411): "x1, x2" collides with "q1" in the right view** (11 by 8 px
   overlap at 375; visible at 320). Fix: put the "x1, x2" label below-right of the dotted
   axis end (for example x = 250, y = 70) or q1's label left of its arrow tip.
7. **`herm` line 501: "diagonal 1, 4: real" runs past the right edge** of the 300 viewBox
   (starts at x = 178, about 127 units long). Fix: start it at x = 160, or shorten to
   "1, 4: real".
8. **`gs` line 375: the bottom "v1" label runs below the drawing** (y = 340 plus the subscript
   in a 342-high viewBox). Fix: viewBox height 348.
9. **`pd` lines 337 to 339: the dashed curve runs through the label "[1 1; 1 −1]", and the
   x axis line at y = 176 runs through "−1.41".** Also the "[2 1; 1 3]" row-by-semicolon
   notation is not used anywhere else in the post. Fix: move the second label above the
   dashed curve near x = 100 (where it is near 1.41) or below the axis; move "−1.41" to
   the side of its ring (x = 210, y = 170); write the labels as "first", "second" to match
   the table, or say once in the caption what the bracket notation means.
10. **Colour links in `same` and `pd` are broken.** In `same` the λ = 1 line is solid fg but
    its label is muted, and the λ = 2 line is accent but its label is fg. In `pd` the accent
    curve's label is fg. Fix: give each label the colour of its line (class with
    `fill: var(--accent)` for the λ = 2 and [2 1; 1 3] labels). Line style stays the second
    cue.
11. **`gs`: accent marks v2 in panel 1 and w in panel 3**, two different vectors in one
    colour, while v2 turns grey in panel 2. A reader matching by colour takes w for v2. Fix:
    draw v2 in fg (as `gs-v`) in panels 1 and 2 and keep accent for w alone, the result.
12. **Line 56 (`pd` caption): "going once round half the circle"** without saying why half is
    enough. Fix: add "x and −x give the same value, so half the circle covers every
    direction."
13. **Line 11: "The two equations have the same left side"** before the figure shows it; the
    two left sides are different expressions with equal values. Fix: "The two left sides are
    the same polynomial, as the three steps below show, so ...".
14. **Symbols table (lines 224 to 234) leaves out N(·)**, introduced on line 35. Fix: add a
    row "$N(M)$ | "N of M" | the null space of M".
15. **Length and wording.** Prose is 2,999 words by `figure-check.py`, above the brief's 1,500
    to 2,500; the longest stretches are the positive definite section and lines 95 to 112.
    Line 156 "it is taken up in full later in the course" leans on course structure; "it
    returns in a later post" would avoid it. Labels render at 9.2 px at 320 in all nine
    figures (300-wide viewBoxes), the same as the site's other 300-wide figures.
