# Check: 02-inner-products.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products.md`
Sources: week-03 transcript 01:39:33 to 01:56:09 (transcript.md lines 896 to 1105), notes pages 1 and 2, topic map section 02.
Checked 2026-12-06. Every worked number was recomputed by script; figure coordinates were read from the SVG and checked against the equations; the page was opened at 375 and 320 wide, light and dark.

Summary: 1 wrong or misleading fact, 3 gaps in coverage, 13 smaller findings. All seven figures belong to this post (xty, shadow, coordsa, pdtest, coordsb, through, ellipse); none was meant for another post. All arithmetic in the prose, figures, code, demo and answers is correct.

## Wrong or misleading facts

1. **Line 348 to 353, figure `ellipse`: the two panels use different coordinates.** The ellipse is drawn in coordinate space: the points with 2a1² + 2a1a2 + 3a2² = 1 (checked: the drawn ellipse, rx 47.6, ry 29.4, rotated 31.72 degrees, fits that equation to within 0.3 percent, and the marked crossings 0.71 and 0.58 are 1/√2 and 1/√3). But in the previous section A was used with coordinates in the basis b1 = (1, 1), b2 = (0, 1), and that is how x = (2, 1) got length √7 (line 342). The left panel, the unit circle of the dot product, is in standard coordinates; in the b1, b2 coordinates the dot product's unit set would be the ellipse of [[2, 1], [1, 1]], not a circle. So "on the same axes" (caption) mixes two coordinate systems, and line 348 says "the vectors of length 1" while the caption says "coordinate vectors". Read with the basis of line 307, the actual vectors of length 1 under A satisfy 3x1² − 4x1x2 + 3x2² = 1 (matrix P⁻ᵀAP⁻¹ = [[3, −2], [−2, 3]]; check: (2, 1) gives 12 − 8 + 3 = 7, matching √7). That ellipse has semi-axis 1 along (1, 1), semi-axis 1/√5 ≈ 0.45 along (1, −1), and crosses both axes at 1/√3 ≈ 0.58.
   Smallest fix, either: (a) one clause in the caption and at line 348: "here A is used with the standard basis, so x̂ = x, as in post 04"; or (b) redraw the right panel in the plane as 3x1² − 4x1x2 + 3x2² = 1 (in the SVG: rx 56, ry 25.0, rotate(−45 225 86), crossings at 32.3 px from the centre, labels 0.58 and 0.58), which ties the picture to the √7 just computed. Post 04 line 322 uses A with the standard basis (xᵀAy), so (a) matches the later post.

## Missing content

2. **Line 292 to 295, figure `pdtest`, step 2: how the squares are formed is not shown.** The source (01:54:05) gives the move: take one a1², the 2a1a2 and one a2² to make (a1 + a2)²; what is left is a1² + 2a2². For the left matrix (01:50:16) the step is a1² + 2a1a2 + a2² − 2a2². The panel label says only "group into squares" and shows the result. Fix: add a muted line under step 2 in each column, for example "a1² + 2a1a2 + a2², then the rest", or write the split on the label (rule 3 of the writer brief: the reason on the panel).
3. **Line 235: "ordered basis" and the names of the coordinates are left out.** Source 01:45:06 and 01:49:13: the canonical basis is also called the standard or ordered basis; a is the x coordinate and b the y coordinate; A is expressed "with respect to some ordered basis B, not necessarily the canonical basis". Fix: "the standard basis, also called the canonical or ordered basis" and at line 258 "in a basis b1, ..., bn, taken in that order (an ordered basis)".
4. **Line 297: the identity matrix being symmetric and positive definite is not said.** Source 01:52:01 notes that I is "symmetric, positive definite, everything", which is why the dot product qualifies as the case A = I. Line 275 gives A = I but not why it passes. Fix at line 275: "I is symmetric, and aᵀIa = a1² + a2² > 0 for a ≠ 0, so it passes the test."

## Order of terms, links, symbols

5. **Line 81 and 82 use e1, e2 before line 84 defines them.** Fix: move the sentence "e1 = (1, 0) and e2 = (0, 1) are the standard basis vectors" above the table.
6. **Line 7: link text does not match the target's title.** The ML post is titled "Linear regression: the line, the hypothesis and its parameters"; the link says "Linear regression: the setup". Fix: use the real title.
7. **Line 357 to 367, Symbols table: symbols of the post are missing.** Not listed: λ and ψ, V and (V, ⟨·,·⟩), e1 and e2, A (the matrix of an inner product), b1, b2. Writer brief rule 8 asks for all of the post's symbols in one table. Fix: add rows.
8. **Line 59 to 84: more than two new symbols in one section** (⟨x, y⟩, V, λ, ψ, (V, ⟨·,·⟩), e1, e2). Rule 8 of the writer brief says at most two per section. Fix: introduce e1, e2 and the inner product space in their own short paragraph, or accept as is (the owner's call).
9. **Line 275: "⟨e_i, e_j⟩ is 1 on the diagonal and 0 elsewhere" holds only for the dot product**, while ⟨·,·⟩ has just been defined as any inner product. Fix: write e_i · e_j.

## The reader and the maths approach

10. **Line 279 gives away the answer to the question at line 283.** Line 279 calls [[1, 1], [1, −1]] "the wrong one" before line 283 asks the reader to guess whether it passes. Fix: at line 279 say only that it is the matrix that is easy to reach for, and leave "wrong" until after the figure.
11. **Line 11 to 18: the question's answer sits directly under it.** "Before reading on, work out" is followed at once by the worked result. Fix: put the worked block in a closed `**Answers.**` aside, or accept (it is a warm-up).
12. **Line 109: the demo shows x·y and its sign as text at once**, so "Find a place for y where xᵀy is 0 ... before reading the numbers" cannot be done without seeing them. Fix: drop "before reading the numbers", or ask the reader to predict from the picture.
13. **Line 20: "the mixed terms drop out"** refers to terms that are never shown. Fix: one line of TeX expanding (î + ĵ)·(î − 2ĵ) into four products, two of them î·ĵ = 0.
14. **Colour link broken between figure `shadow` and the demo.** In the figure x and y are both `--fg` and the shadow is `--accent`; in the demo y is orange and the shadow blue. Fix: in the figure, draw y in `--accent` and the shadow in a second style, or make the demo's colours match the figure's roles.
15. **Figure `coordsb`: y's first leg (one b1, to (1, 1)) is drawn as part of x's accent path**, so y's route reads as only the dashed b2 step. Fix: draw y's b1 leg in y's dashed style, offset by a pixel or two.

## Demo (Move y and watch its shadow)

The maths is right: p = (x·y / 5)(2, 1), shadow = x·y / √5, signs and the three labels are correct, and snapping to halves makes the zero case exact. The dashed line through x has slope 1/2 and the drop is perpendicular. Two findings:

16. **Line 186: the last line of text is clipped.** The canvas is 380 tall and the line "projection (1.6, 0.8)" has its baseline at y = 379, so the bottom of the letters is cut (seen at 375 wide). Fix: `size=340x392`, or `var base = PB + 18` with 20 px line spacing.
17. **Line 182: at y = (0, 0) the demo says "at right angles".** No angle is defined for the zero vector (post 04). Fix: when y is (0, 0), write "x·y = 0: y is the zero vector".

Without script: the static figure `shadow` and the prose before the demo carry the idea, so the page reads correctly. The canvas colours are hex values, which is the site's convention for demos (dark canvas in both themes, as in `introduction-to-machine-learning/week-04/01-finding-the-lowest-point.md`), so not a finding.

## Layout and rules

18. **Line 78 to 82: the table of non-examples is wider than the screen**: 408 px of content in 335 at 375 wide, 280 at 320. The writer brief asks for a table that fits 320 without a sideways swipe. Fix: shorten the Why column ("2x gives 4 times", "⟨e1,e2⟩ = 1, ⟨e2,e1⟩ = 0", "⟨e2,e2⟩ = −1") or turn the table into three short lines.
19. **Four `$$` blocks scroll sideways at 320** (the writer brief says they must not): lines 13 to 18 (288 px in 252), 31 to 36 (256 in 252), 272 (278 in 252), 285 to 290 (274 in 252). Fix: break line 15 after "=" ((1)(1) + (1)(−2) on its own line); line 33 onto two lines; line 272 into two aligned lines; line 287 with the row times column on its own line. The Symbols table is also 299 in 280 at 320.
20. **Line 297: "a shortcut, added here"** talks about the post itself. Fix: drop "added here".
21. **Prose length**: figure-check counts 3,055 words; the writer brief aims for 1,500 to 2,500.

No em or en dashes, no "not just X" family, no mention of the lecture, instructor, class or slides, no names. The plain-writing checker's two "question in prose" hits (lines 86 and 382) are reader exercises, which is allowed.

## Checked and correct

Dot products (−1, −2 as 2 × (−1), 4, −1); the three non-examples each break exactly one condition (the second is positive definite since x1² + x1x2 + x2² > 0); the sorting answers; proj = (1.6, 0.8) and shadow 1.79 = 4/√5, −0.71 = −1/√2; every point of `shadow`, `coordsa`, `coordsb` (scale 40 and 44 px a unit) including the right-angle marks; coordinates (3/2, 1/2), (2, −1), (1, 1); 2I and the check 5 = 2² + 1²; both aᵀAa expansions and square forms, the value at (0, 1), determinants −2 and 5; Aŷ = (3, 4), value 2; [[2, 1], [1, 1]] and value 4; the `inner()` code outputs; lengths √7 and √7 under A; every Test yourself answer (−1; (a1 + a2)² + 2a1²; −2 and det −3; projection (1, 1) and √2; 4 against 1; (2, 1) and 10). All corrections listed in the topic map are applied: [[1, 1], [1, −1]] not positive definite, the matrix of an inner product is ⟨b_i, b_j⟩, PSD against positive definite, "every time" means every non-zero vector, three conditions, bilinear defined, one loop and vectorised code, the value 2 and the dot product matrix.
