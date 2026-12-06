# Check: 03-cauchy-schwarz-and-distance.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance.md`
Sources: week-03 transcript 01:56:09 to 02:06:12, week-04 transcript 00:04:50 to 00:13:00, week-03 notes pages 2 and 3. Checked 2026-12-06.

## Summary

- Wrong as rendered: 2 (norm bars inside tables print as absolute-value bars; wrong link for k-nearest neighbours)
- Layout at 320 wide: 2 (two inline formulas push the page sideways; five display formulas wider than 252 px)
- Missing content: 2 (small)
- Reader, maths approach, rules: 9 (low)

Every number was recomputed by script and is right: the cs-four bars and arrows, every point and curve vertex in cs-proof (gap lengths 2.69, 1.40, 2.20; parabola 25 - 48 alpha + 25 alpha^2, lowest point 1.96 at alpha 0.96; the shortest gap is at right angles to v), cs-dist (5, 3.16, 4.12, -0.96, tick marks at right angles), cs-tri (5, 6.40, 11.40, 8, 3, 5), cs-grid (1, 53.98, 53.38), the worked pair (1, 2), (3, 1), all six Test yourself answers and the JS output. All nine proof steps follow from the step before, and each reason is correct. Every figure belongs to this post: its topic and numbers match the prose. No dashes, no mention of the lecture, tokens only in figures.

## Wrong facts or wrong rendering

1. **Lines 209 and 272: the norm prints as a single bar.** Inside a Markdown table `\|` is read as an escaped pipe, so `$\|x - y\|^2$` (line 209) renders as |x − y|² and `$\|x\|$` in the Symbols table (line 272) renders as |x|, the same as the absolute value one row above. Checked in the rendered HTML (MathML shows `∣`, not `∥`). Row 1 of the same table already uses `\lvert` for this reason. Fix: write `$\lVert x - y \rVert^2$` and `$\lVert x \rVert$`.

2. **Line 7: k-nearest neighbours linked to the wrong post.** The link "Unsupervised learning" (ml week-01/06) covers k-means, but k-nearest neighbours is a supervised method and is explained in `ml/week-02/05-instance-based-and-model-based-learning` (terms.md line 55). Fix: link "k-nearest neighbours" to `/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/` and keep the Unsupervised learning link for k-means.

## Layout at 320 wide

3. **Two inline formulas cause a sideways scroll at 320.** Measured in the browser: the page is 349 px wide (386 px with the answers open).
   - Line 201: `$\|y - x\| = \|-(x - y)\| = |-1| \, \|x - y\|$` ends at 349 px. Fix: move it to its own `$$` block, or split into two short inline formulas ("$\|y - x\| = \|-(x - y)\|$, which is $|-1| \, \|x - y\|$").
   - Line 133 (Answers): `$u - 0.5v = (1 - 1.5,\ 2 - 0.5) = (-0.5, 1.5)$` ends at 386 px. Fix: "$u - 0.5v$ is $(1 - 1.5,\ 2 - 0.5)$, which is $(-0.5, 1.5)$".

4. **Five display formulas are wider than the 252 px box at 320** (they scroll inside the box, so no page scroll):
   - Line 142, the projection check: 363 px. Fix: an `aligned` block, one `=` per line (`v^\top (u - \alpha v) &= v^\top u - \alpha \|v\|^2 \\ &= u^\top v - u^\top v = 0`).
   - Step 7 (line 99), first line: 276 px. Fix: put `\ge 0` on its own continuation line (`&\qquad \ge 0`), or drop the `\boxed` on that line.
   - Step 3 (line 65), "the lowest point of the parabola;": 262 px. Fix: break as "the lowest point of the" / "parabola; allowed as $v \ne 0$".
   - Step 6 (line 91): 254 px. Fix: move `\ge 0` to the next line.
   - Step 9 (line 116), "square roots of both sides; both": 253 px. Fix: "take square roots; both sides" / "are $\ge 0$, so the order stays".

## Missing content

5. **Step 2 skips the transpose of the bracket.** The source writes $(u - \alpha v)^\top = u^\top - \alpha v^\top$ and says that strictly it is $v^\top \alpha^\top$, but $\alpha$ is a real number so its transpose is itself (R3 01:58:25; notes page 2, line "$= (u^T - \alpha v^T)(u - \alpha v)$"). The post goes straight to the four terms. Fix: add the line `&= (u^\top - \alpha v^\top)(u - \alpha v)` to step 2, with the reason "the transpose of a sum is the sum of transposes; $\alpha^\top = \alpha$".

6. **The donkey's law example changed.** The source's donkey walks to paper (R4 00:11:58); line 199 says food. Small, but the owner keeps every example. Fix: "a donkey walking to a sheet of paper it wants to eat".

## The reader

7. **Line 64 / step 3: why this $\alpha$ is the lowest point is not shown.** Step 3 calls $u^\top v / \|v\|^2$ the lowest point of the parabola with no reason. One line fixes it: the squared gap is $\|v\|^2\alpha^2 - 2(u^\top v)\alpha + \|u\|^2$, a parabola whose lowest point is at $\alpha = -b/(2a) = u^\top v / \|v\|^2$ (for the example, $48/50 = 0.96$, matching the figure).

8. **Line 41 says "the changed part boxed", but steps 3, 5, 6, 8 and 9 have no box**, and step 2 boxes the whole expansion rather than a change. Fix: either box the changed term in each step, or say "the term that changes is boxed where one does".

9. **cs-proof: the line of v carries no label "v", and two of the three gaps have no length.** The caption says "three gaps" but only 1.4 is written; 2.69 and 2.2 are only in the aria-label. Fix: label the line "line of v" near its end, and add "2.69" and "2.2" beside the two dashed gaps (or say in the caption they are longer).

10. **Line 7: "cosine similarity" and "embeddings" are used before they are explained.** Cosine similarity is defined in post 04 (Shared terms); "embeddings" is in neither terms.md nor this week's posts. Fix: "and the cosine similarity of post 04, used to compare documents, comes from it", dropping "embeddings" or explaining it in a clause.

## Maths approach

11. **The map asks for the parabola beside each proof panel**; the post has one parabola figure before the steps. Acceptable as built, but the owner should know it differs from the map.

12. **Answers visible before the reader can try.** The questions at line 11 and line 225 say "before looking at the figure/grid", but the figure follows directly and its caption gives the answer (25; "x and y are 1 apart"). Test yourself 6 asks for the L2 distance between $(1, 3)$ and $(4, -1)$, which the cs-dist figure already shows as 5. Fix for Q6: use another pair, such as $(2, 5)$ and $(-1, 1)$ (difference $(3, 4)$: L1 7, L2 5), or $(0, 2)$ and $(5, -10)$ (L1 17, L2 13).

## Rules and length

13. **Prose is 2,946 words** (figure-check), above the 1,500 to 2,500 the writer brief sets. The Symbols table, the Java analogy and "What the proof used" are where words could go if the owner wants it shorter.

14. **Line 9: heading as a question** ("How large can an inner product be?"), flagged by the plain-writing check. It opens a reader prompt, so it may stand; if not, "The size of an inner product".

15. **Line 139: "The chosen $\alpha$ is no accident."** reads as a reveal. Fix: "The chosen $\alpha$ makes the gap meet $v$ at a right angle:".

Not findings: the heading on line 135 and the questions on lines 292 and 295 (Test yourself) flagged by the checker are fine. The name "Cauchy-Schwarz" is the theorem's name, not a person named in the text.
