# Check: 03-trace-eigenvalues-and-eigenvectors.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors.md`
Sources: week-05 `transcript.md` 00:34:47 to 01:03:08 and 01:11:49 to 01:12:35 (plus the
kept request at 02:09:03), week-04 `notes.md` pages 4 (bottom) to 7, topic map section 03.
Checked 2026-12-06.

## Summary

- Wrong facts: 1 (a loose claim about how PCA's directions are found).
- Missing content: 1 (small).
- Other: 9 (order of terms 2, reader 3, rules and format 4).
- Numbers: every one recomputed by script and all correct: AB = [[5,2],[2,4]] and
  BA = [[1,2,0],[2,5,3],[0,1,3]], both trace 9; trace figure 2 + 5 − 1 = 6; Au = (−5, −1),
  Av = (4, 2); the sorting answers (A(1,1) = (1,1), A(4,2) = (8,4), A(1,0) = (3,1));
  λ² − 3λ + 2 for [3 −2; 1 0]; eigenvalues 2, 0 of the matrix of ones with (1,1), (1,−1);
  the 90 degree turn ±i; Test yourself 1 to 6 ((4,1;2,3): 5, 2 with (1,1), (1,−2);
  (3,2;2,3): 5, 1). The JS `eigenvalues2` and `eigenvector2` return what the comments say,
  and the row 2 fallback (λ − d, c) does zero row 2.
- Figure coordinates: in `uv` (22 units per step) u, Au, v, Av sit at (130,58), (42,102),
  (196,206), (240,184), and the dotted line passes through the origin with slope 1/2; in
  `line` −v, 0.3v, v, 2v sit at 50, 128, 170, 230 for 0 at 110; in `espace` (26 per unit)
  both lines pass through the origin at slopes ±1, (1,1), (2,2), (1,−1) at (176,86),
  (202,60), (176,138).
- Figures: all nine (trace, trab, uv, line, fork, eig, vec2, vec0, espace) belong to this
  post: same topic, same matrices and numbers as the transcript and notes pages 5 to 7.
  None comes from another post.
- λ drawn as a path: measured in the browser at 375 wide, all eleven paths sit inside the
  blank character slot left for them (for example slot 82.4 to 89.0, path 83.4 to 88.0 in
  "A − λI ="), at the text's height, and they read clearly as λ in the rendered figures.
  The shape is a long stroke top left to bottom right with a short leg from its middle to
  bottom left: a λ. (`fork-lamn` is declared and unused: harmless.)
- Demo: the maths is right. Eigen angles for [3 −2; 1 0] are 26.57, 45, 206.57, 225
  (atan2 of (2,1) and (1,1), and opposites); for the matrix of ones 45, 135, 225, 315; none
  for the turn (x × Ax = 1 always). At 60 degrees it shows Ax = (−0.23, 0.5) and 55
  degrees between, which matches a hand computation (54.9). When lined up, x · Ax is the
  eigenvalue because |x| = 1, and it reads 0 on (1, −1) for the matrix of ones. Snapping
  within 3 degrees cannot wrap round 0/360 with these angles. Without script the block
  shows its code listing, and lines 261 and 453 say in words what it shows, so the page
  reads correctly. Canvas colours are hex, which follows the Atelier rule for the dark
  canvas; Ax is blue in the demo and accent blue in `uv`, so the colour link holds.
- Links: all nine targets exist. No em or en dashes; no mention of the lecture,
  instructor, class, slides or exam; no names; no "not just X" family; tokens only in
  figures.
- Corrections from the map, all applied: eigenvector, not eigenvalue, times a constant
  (line 101); −x1 + k = 0 (`vec2` panel 3); characteristic polynomial against equation
  (line 137); the eigenspace holds 0 and is the null space (lines 244 to 250); complex
  eigenvalues and the 90 degree turn (line 91); an eigenvector is non-zero (lines 84 to 89).
  Kept request for numbered steps: placed at the procedure (line 167). Eigenvalues in
  decreasing order, with SVD as the reason (lines 171, 174).

## Wrong facts

1. **Line 453: "with more than two columns they are found by the procedure, since there
   is nothing to look at."** For real data PCA's eigenvectors are computed by numerical
   methods in a library (the characteristic polynomial is impractical beyond small
   matrices, and has no root formula from degree 5 up); three columns could also still be
   looked at in 3D. Source: general mathematics (the transcript says nothing on this).
   Smallest fix: "PCA's directions are the eigenvectors of a symmetric matrix built from
   the data. For a small matrix the procedure finds them by hand; for real data with many
   columns a library computes them with numerical methods."

## Missing content

2. **Line 141 (and 218): the identity has the size of A.** The transcript at 00:49:43
   stresses that a 2 by 2 A takes I2 and a 3 by 3 A takes I3 (notes page 5 writes
   "2 × 2, 3 × 3" under A), and at 00:58:52 that x then has three entries and the zero
   vector three zeros. The post only shows the 2 by 2 case. Smallest fix: at line 141,
   "subtracting λI, with I the identity of the same size as A (I₃ for a 3 × 3 matrix),
   changes only the diagonal".

## Order of terms

3. **Line 91: "A symmetric matrix always has real eigenvalues"** uses "symmetric" before
   it is glossed at line 257 ("one equal to its own transpose"). Shared terms give
   symmetric as a reminder linked to week 3 post 02. Smallest fix: move the gloss to line
   91, with the link to week 3 post 02, and keep only the link to 05 at line 257.
4. **Line 471 (What to remember): "only when A − λI is singular".** "Singular" appears
   nowhere in the body; the body says "det B = 0". Shared terms list singular as a reminder
   from 02. Smallest fix: "only when det(A − λI) = 0", or add "(singular)" at line 131.

## The reader

5. **Line 209: "one of the four steps will come out the same."** It is not clear what
   comes out the same as what. The intent seems to be that the two products already show
   the eigenvectors step 4 will find. Smallest fix: "step 4 will find these same two
   vectors."
6. **Figures `eig`, `vec2`, `vec0`: two numberings clash.** The post has just listed the
   procedure as steps 1 to 4; `eig` numbers its own panels 1 to 5 under the caption "Steps
   1 to 3 of the procedure", and `vec2` and `vec0` number panels 1 to 5 inside procedure
   step 4. A reader sees "5 solve" and "1 put λ = 2" next to "Step 4 starts with λ = 2"
   (line 218). Smallest fix: letter the panels (a to e), or label them by procedure step
   (1, 2, 3, 3, 3 in `eig`; 4a to 4e in `vec2` and `vec0`).
7. **Line 15, caption of `trace`: "its diagonal stops before it reaches a corner"** gives
   a picture cue as if it were the reason. The reason is the definition (line 11: the
   trace exists only for square matrices). Smallest fix: "The 2 by 3 matrix is not square,
   so it has no trace."

## Rules and format

8. **Length: 2,928 words of prose** (figure-check), above the brief's 1,500 to 2,500.
   Candidates that repeat a figure or another line: line 70 (repeats the `uv` caption),
   line 107's last two sentences (repeat line 72 and the `line` caption), line 216 (repeat
   of line 163's check), line 261's second sentence (also the demo's job; keep it short
   for readers without script).
9. **Symbols table scrolls sideways at 320 wide**: 313 px of table in a 280 px column
   (measured; it fits at 375). Brief: a table fits 320 without a sideways swipe. Smallest
   fix: shorten the "Said" cell "det of A minus lambda I" to "det A minus lambda I", or the
   "Means" cells.
10. **figure-check "?" lines**: labels over 16 characters in `trace` (1), `eig` (2),
    `vec2` (3) and `vec0` (3), mostly equations that cannot be split without loss; six
    full-contrast labels each in `fork`, `eig` and `vec2`. In `fork` the six are the top
    box and the det = 0 chain, which is the point; in `eig` and `vec2` they are the
    working itself. Smallest fix: none needed; accept, or shorten the check lines
    ("A(1, 1) = 2·(1, 1)").
11. **Test yourself has seven questions**; the brief asks for three to six. Smallest fix:
    fold question 5 (sketch the eigenspaces) into question 1.
