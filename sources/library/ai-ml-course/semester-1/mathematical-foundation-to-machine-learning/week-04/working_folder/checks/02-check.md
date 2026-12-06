# Check: 02-properties-of-determinants.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants.md`
Sources: week-05 `transcript.md` 00:06:31 to 00:34:47, week-04 `notes.md` pages 2 (bottom) to 4, topic map section 02.
Checked 2026-12-06.

## Summary

- Wrong facts: 0. Every number recomputed by script (all 2 by 2 and 3 by 3 determinants, the
  minors −19, −13, −1, the Test yourself answers 30, 2, 54, the rank 2 example, 10! =
  3,628,800, n³/3 ≈ 333). The JS `det` returns −8, 0 and 30 as stated. In the swap, shear
  and scale figures every vertex sits at origin + scale × row (scales 16, 13, 12), the
  fourth corner is R1 + R2, the dotted slide lines in `shear` are parallel to R1
  (direction −2R1), and each "clockwise / anticlockwise" label agrees with the sign of
  r11·r22 − r12·r21. The `twoways` and `ranks` entries match the transcript and notes page 4.
- Missing content: 1 (a planned visual).
- Other: 9 (maths approach 3, figure details 3, order of terms 2, length 1).
- Figures: all six (swap, shear, scale, tri, twoways, ranks) belong to this post: same
  topic, same matrices as the transcript ([[1,2],[3,4]], [[1,3],[2,4]], L, the 3 by 3
  example). No figure from another post.
- Links: all six targets exist. Rules: no em or en dashes, no mention of the lecture,
  instructor, class, slides or exam, no names, no "not just X" family, tokens only in figures.
- Corrections from the map all applied: −34 shown as the sign slip and −8 given (line 144);
  triangular product a11·a22·a33 (line 125); the non-zero condition moved to scaling, c may
  be 0 (lines 66, 79); elimination reaches triangular form whatever the rank, with swaps and
  added multiples only (line 217). Kept question (−13) at line 148 with a hidden answer.

## Missing content

1. **Line 206 to 225: the proof is not drawn.** The map's visuals list "the proof as
   numbered panels"; the post gives it as a numbered list and two prose paragraphs, and
   `figure-check` reports this section has no visual. Source: topic map 02, Visuals;
   transcript 00:28:51 to 00:34:47; notes page 4 (U drawn with a crossed circle on a zero
   diagonal entry). Smallest fix: one figure with two side-by-side U matrices, "all u_ii ≠ 0:
   n pivots, det ≠ 0" against "u_nn = 0: last row zero, det = 0", the `ranks` figure's
   layout in general form.

## Maths approach

2. **Lines 192 to 199, figure `ranks`: the question cannot be answered from the figure, and
   its answer is in open prose.** Line 192 asks the reader to find the step where the two
   runs first differ, but `ranks` shows only the two end matrices; line 199 then narrates
   the steps ((0, 1, −11) against (0, 1, −3), then −8 or 0) in prose, right after the
   figure. Writer brief, research rule 6 (run the same procedure on both, aligned so
   matching steps line up) and rule 13 (no calculation in prose). Smallest fix: add the
   middle matrix of each run to `ranks` (after R2 − 2R1, R3 − 3R1), with the differing row 3
   highlighted, and put the line 199 sentence about steps in an `**Answers.**` aside, keeping
   the sentence on R3 = R1 + R2 in the prose.
3. **Figure `twoways`: too many labels, changed rows not marked.** `figure-check` gives a
   "!" (15 word labels: split into panels) plus four labels over 16 characters. On the right
   the changed rows of each step are not highlighted (brief, "How the maths is shown" 1:
   changed part in accent plus a second cue, the rest grey). Smallest fix: mark rows 2 and 3
   of the middle matrix and row 3 of the last with the accent, and split the figure into two
   (cofactors, row operations) with the shared −8 repeated at the foot of each.
4. **Line 141, caption of `twoways`: "Both rows of the box meet at det A = −8"** does not
   say what it means: the box at the bottom holds one line with two halves, and "det A" is
   not written in it. Smallest fix: "Both halves end in the box at the bottom: det A = −8."

## Figure details

5. **Figure `tri`, line 409: "row 1 and column 1 removed: grey"** but a11 (row 1, column 1)
   is drawn in full contrast (`fig-text`, line 400). The note and the picture disagree, and
   the note names a colour as the cue. Smallest fix: "row 1 and column 1 struck out (grey);
   a11 is the multiplier".
6. **Figures `swap`, `shear`, `scale`: unused CSS classes** (`swap-old`, `swap-slide`,
   `swap-turn`, `shear-turn`, `scale-slide`, `scale-turn`). No visible effect. Smallest fix:
   delete them from each `<style>`.
7. **Labels over 16 characters** (`figure-check` "?"): "det = −2 − 0 = −2" (shear),
   "det = 8 − 12 = −4" (scale). Minor; could drop the middle term.

## Order of terms

8. **Line 91: the transpose is explained again without a link.** It was defined in week 1
   post 05 ("Two rules used later: the transpose and the inverse of a product"), written
   $A^T$ there; this post writes $A^\top$. Shared terms give 02 only the fact det A = det
   A^T. Smallest fix: make line 91 a one-line reminder with a link to
   `/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/`.
9. **Lines 7, 55 and 87: terms used before their reminder.** "full rank" (line 7) and
   "pivot" (line 87) appear before the links to week 1 posts 06 and 07 at line 190; the
   cofactor notation $C_{ik}$ is used at line 55, but $C_{ij} = (-1)^{i+j} M_{ij}$ is first
   restated at line 144. Smallest fix: link rank at line 7 and pivot at line 87, and add
   "$C_{ik}$, the cofactor of $a_{ik}$ (post 01)" at line 55.

## Length

10. **Prose is about 3,070 words** (`figure-check`), above the brief's 1,500 to 2,500.
    Candidates to trim: line 154 (cost of the two methods, beyond the source) and the
    second explanation of fact 3 in the proof (lines 221 to 225 restate each other). Owner's
    call; no fact is wrong.

## Also noted, no change needed

- Line 219: the formula $\det A = (-1)^s \det U = (-1)^s\, u_{11} u_{22} \cdots u_{nn}$
  sits inline in a list item; check at 320 wide that it breaks cleanly or move it to `$$`.
- Added beyond the lecture and correct: equal rows give det 0 (line 36), the cofactor proof
  of the add-a-multiple rule (lines 55 to 66), scaling (line 79), det A^T = det A (line 93),
  the JS function, the X^T X link to regression (line 227).
