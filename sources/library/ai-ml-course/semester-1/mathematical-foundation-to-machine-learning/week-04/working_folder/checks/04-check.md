# Check: 04-a-3x3-eigen-example-and-multiplicity.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity.md`
Sources: week-05 `transcript.md` 01:10:22 to 01:11:49 and 01:12:35 to 01:37:04; week-04 `notes.md` pages 7 to 10.
Checked 2026-12-06. No file changed except this report.

## Summary

- Wrong facts: 0. Every number recomputed (script below) and matches.
- Missing content: 0. Every heading and all seven kept questions in the map are in the post.
- Other findings: 8 (1 layout rule broken, 1 misleading figure, 6 smaller).

## What was verified

Recomputed with a short Python script and by running the post's own JavaScript:

- $|A - \lambda I| = -(\lambda - 10)(\lambda - 1)^2$ for every integer $\lambda$ from $-3$ to 12, equal to the
  determinant after $R_1 - R_2$ and $C_2 + C_1$, and to $(1 - \lambda)[(9 - \lambda)(2 - \lambda) - 8]$.
- Trace 12, $|A| = 10$, the expansion $30 - 16 - 4 = 10$.
- $R_1 + 3R_3 = (1, 10, -22)$; $R_2 - 4R_1 = (0, -45, 90)$; $R_3 - 2R_1 = (0, -18, 36)$; both divide to
  $(0, 1, -2)$. Student's $R_2 + R_1 = (-1, -1, 4)$.
- $A(2,2,1) = 10(2,2,1)$; $A(1,-1,0) = (1,-1,0)$; $A(1,0,-2) = (1,0,-2)$; $A(1,1,-4) = (1,1,-4)$ and
  $-(1,-1,0) + 2(1,0,-2) = (1,1,-4)$; $A(2,-1,0) = (6,3,2)$; $(2,-1,0)$ does solve the simplified
  matrix at $\lambda = 1$ (Test yourself 3 is sound); the simplified matrix at 10 sends $(2,2,1)$ to
  $-18$ in its first entry (line 75).
- The $E_1$ general solution for several $c_1, c_2$; plane $2x_1 + 2x_2 + x_3 = 0$ holds all three vectors
  for 1; dot product of the two eigenvectors for 1 is 1.
- Multiplicities: $N$ (2, 1), $S$ (2, 1), zero matrix (2, 2), Test yourself 6 matrix (3, 1); the
  post's `geometricMultiplicity` returns 1, 2, 1, 1, 2, 1 for these. Test yourself answers 1 to 6 correct.
- Figures: every matrix entry in `simp`, `expand`, `ten`, `one`, `count` matches the working; boxes sit
  on the changed rows, columns and pivots. `shear` corners: $S$ sends the square to $(0,0), (1,0),
  (2,1), (1,1)$, drawn at 50 units per 1; $N$ sends it to the segment 0 to 1. `spaces` tilted view:
  the drawn projections of $(1,-1,0)$, $(1,0,-2)$, $(2,2,1)$ fit one orthographic view (lengths and the
  dot product 1 agree within 1 percent).
- Links: all ten targets exist.

### The λ path

It reads as λ. Checked in the browser at 375 wide, light and dark: a long stroke from a hooked top to
the bottom right and a short left leg, the same weight and colour as the text around it. The glyph
sits in the blank slot left for it: measured character positions in the rendered `expand` label are
41.0, 113.6 and 159.8, exactly the `x` values of the three `use` elements; the font advance is 6.6
units, as the placements assume.

### Figures belong to this post

All seven figures (`simp`, `expand`, `ten`, `one`, `spaces`, `count`, `shear`) use this post's matrix
$A$, its eigenvalues 10 and 1, or $N$ and $S$. None was made for another post.

## Findings

### 1. Inline formulas wider than the screen (layout rule)

At 375 wide the page scrolls sideways (document 452 wide); at 320 five formulas overflow. The brief:
"A formula inside a sentence fits one line at 320; anything longer stands on its own."

- Line 54: $\lambda^2 - 10\lambda - \lambda + 10 = (\lambda - 10)(\lambda - 1)$ (overflows at 320).
- Line 71: $5(10 - 4) - 4(8 - 4) + 2(8 - 10) = 30 - 16 - 4 = 10$ (overflows at 375 and 320).
- Line 319, answer 3: $A(2, -1, 0) = (10 - 4,\ 8 - 5,\ 4 - 2) = (6, 3, 2)$.
- Line 320, answer 4: $A(1, 1, -4) = (\dots) = (1, 1, -4)$ and $-(1, -1, 0) + 2(1, 0, -2) = (1, 1, -4)$.

Fix: put each between `$$` lines (inside the Answers aside as `> $$` blocks, as lines 123 to 127 do).

### 2. `shear` figure: the caption invites a wrong reading for N (line 272, figure lines 606 to 624)

The caption says N "flattens it onto the x1 axis" and "In both, the x1 axis is the only direction
that keeps its line". The drawn image of N lies on the x1 axis, but that segment is the image of the
left edge; the x1 axis itself (the eigenvector line) is sent to the origin, since its eigenvalue is 0.
A reader will take the flattened segment as the x1 axis being kept. For N, the line the image lies on
(the column space) and the eigenvector line (the null space) happen to be the same line, and the
figure shows only the first.
Fix: caption "N sends the x1 axis to 0 (eigenvalue 0) and every other vector onto it; S slides points
along it. In both, the x1 axis is the only line through the origin that each matrix maps into itself."
Or mark the bottom edge of the square in N's panel as collapsing to the origin.

### 3. Two questions whose answers are in view at once (maths approach)

- Line 23: "find an operation that would put zeros in the first row". The answer is the next line
  of prose (line 27) and the `simp` figure right under it. Fix: put the hint answer in an `**Answers.**`
  aside after the prompt, or drop the prompt (line 104 is already the one "why" prompt for this
  example, research rule 5).
- Lines 243 to 251: "find the eigenvalues of this matrix and count its independent eigenvectors",
  answered in open prose on line 251. Fix: move lines 251 to 258 under an `**Answers.**` aside, or
  reword line 243 as a plain statement.

### 4. Figure-check "!" lines not fixed (writer brief, "Check, repair, stop" step 4)

`figure-check.py` reports `simp`: 16 word labels and `ten`: 23 word labels, both "!". Fix: shorten
the step labels (for example "−5 + 6 = 1" and "zero row: x3 free" can go to the caption), or split
`ten` into two figures.

### 5. Length

`figure-check.py` counts 3,400 words of prose (the brief asks for about 1,500 to 2,500). The longest
prose that the panels already show: line 77 (the diagonal entries, which `ten` draws) and line 54
(the factoring, which the `aligned` block above it shows). Fix: cut those sentences.

### 6. "rank and nullity theorem" not explained or linked here (line 185)

Nullity is not named in this post, and week 2 post 05 calls it the "rank-nullity theorem". Fix:
"This is the rank-nullity theorem ([Span, basis and dimension](.../week-02/05-basis-span-and-dimension/))
applied to $A - \lambda I$: the free columns count the dimension of the null space."

### 7. Hard sentence (line 163)

"Every eigenvalue of this matrix having perpendicular eigenspaces follows from $A$ being symmetric"
does not parse easily. Fix: "That eigenspaces of different eigenvalues are perpendicular follows
from $A$ being symmetric, which ... proves". (Post 05 proves the perpendicular part and states, but
does not prove, the full-size eigenspace part: its line 222. The wording "proves" is accurate only for
the perpendicular part, so keep the sentence to that.)

### 8. `spaces` figure: small geometry slips (figure lines 537 to 564)

- The tip of $(1, 0, -2)$ at (260.4, 119.1) lies about 1 unit outside the patch: the patch's lower
  edge passes y = 118.1 at x = 260.4. The caption says the patch holds both vectors. Fix: move the
  patch corners (197.2, 132) and (290.1, 111.6) down by 4 units.
- $(2, 2, 1)$ is drawn 59 units long edge on and 63 units in the tilted view, where a tilt should
  make it shorter than edge on. In the tilted view its length fits the other two vectors (about 66
  expected), so the edge-on view simply uses a smaller scale. Harmless; no fix needed unless the two
  views are meant to share a scale.

## Rules

No em or en dashes, no mention of the lecture, the instructor, the class or slides, no names, no
"not just X" family, no colours, sizes or fonts written directly in a figure. The prompts at lines
104 and 112 are the allowed worked-example prompts; the other question marks are in Test yourself.

## Coverage, for the record

Map headings, each found: the matrix (line 14); $R_1 - R_2$, $C_2 + C_1$ and why a column operation is
allowed via $|A| = |A^\top|$ with link to 02 (lines 27 to 34); expansion along row 1, $\lambda = 10, 1, 1$
(36 to 58); trace and det checks (62 to 71); original $A - \lambda I$ for eigenvectors (75); $R_1 + 3R_3$
and the echelon form (77 to 81); $(2,2,1)$ (97 to 102); $(1,-1,0)$, $(1,0,-2)$ (114 to 141); $E_{10}$
line, $E_1$ plane, right angle (143 to 163); the two multiplicities with $n - \rho(A - \lambda I)$ (165
to 193); the recap (231 to 239); $N$ (241 to 260); $S$ with $\det \neq 0$, added (262 to 283); "defective"
named (260). Corrections all applied: at most, not equal; not tied to $\det A$; $-22$; $E_1$
coefficients "not both 0" with $s, t$ in place of $\lambda, \mu$; $E_{10}$ holds $k = 0$; "independent";
pivot of $N$ in column 2; $x_1 = -c_1 - \tfrac12 c_2$.

Kept questions: three on column operations (01:14:56, 01:15:14, 01:15:31) at line 34; the expansion
(01:17:53) at the `expand` figure and line 38; $R_2 + R_1$ (01:21:41) at line 84; repeat of geometric
multiplicity (01:32:09) at lines 170 to 172 and the `count` figure; "not always equal" (01:34:03) at
lines 187 to 193.
