# Check: 09-systems-with-unknown-constants.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants.md`
Sources: W2 transcript 00:20:01 to 00:46:28; week-01 notes pages 6 to 8; slides 41 to 52.
Checked 2026-12-06. Numbers recomputed with a script (reduction at five (λ, µ) pairs, the
particular and general solution of the system with a, the line L in planes 1 and 3).
Layout measured in the browser at 320 and 375 wide.

Counts: wrong facts 0; layout and overflow 2; missing content 1; maths approach 4;
order of terms 2; rules 3.

## Wrong facts

None found. Every number in the prose, TeX, figures and demo agrees with the sources and
with a recomputation: last row $(0, 0, 5 - 2\lambda \mid \mu - 6)$; the three cases;
$(2, 2, -1)$ for $\lambda = 3, \mu = 7$; $(3, 0, 0)$ for Test 2; slides 43 to 49 entry by
entry; the particular solution $(2, 0, -1, 1, 0)$ and both direction vectors (each gives 0
in all four equations); $L = (3 + t, -2t, t)$ lies in planes 1 and 3, and equation 2's left
side on it is $6 + (5 - 2\lambda)t$. The listed corrections ($R_3 \to R_3 - 2R_1$; $9 - 9 = 0$;
no solution for $a \neq -1$; $\lambda_1, \lambda_2$ for the free variables) are all applied
silently.

Demo: the λ slider steps by 0.25 from 0, so 2.5 is hit exactly and `c !== 0` is safe; the
zero coefficient, $\mu = 6$, near-parallel values (λ = 2.25, 2.75) all classify correctly.

Figures: all twelve (`order`, `reduce`, `entry`, `cases`, `planes`, `map`, `swap`, `clear`,
`stair`, `scale`, `acases`, `pivotcols`) belong to this post and carry this post's numbers.
None comes from another post. Map and demo coordinates check (λ = 5/2 at x 164, µ = 6 at
y 76; demo Y(6) = 220). In `planes`, the crossing dot sits on L inside the plane, and the
third panel's line misses the plane patch.

## Layout and overflow (the writer's worry)

1. **Line 93, inline formula causes sideways page scroll at 320.**
   `$2(3 + t) + \lambda(-2t) + 3t = 6 + (5 - 2\lambda)t$` renders 312 px on one line,
   37 px past its paragraph, and the page scrolls sideways by 22 px (document 342 px wide
   at a 320 viewport). Breaks "a formula inside a sentence fits one line at 320" and the
   no-sideways-scroll rule. Fix: set it on its own between `$$` lines, as two `aligned`
   rows (`2(3 + t) + \lambda(-2t) + 3t` then `= 6 + (5 - 2\lambda)t`).

2. **Five display formulas are wider than their box at 320** (box 252 px; they scroll
   inside the math block, the page does not). The brief says `$$` formulas must not
   overflow at 320.
   - Lines 315 to 322, the five-unknown system: 294 px. Smallest fix: drop the
     `alignedat` padding by writing it as the augmented matrix only (the `swap` figure
     already shows that matrix), or split each equation's left side over two lines.
   - Lines 360 to 367, the echelon equations: 270 px. Fix: same `alignedat` without the
     empty leading columns, or shorten by moving the $0 = a + 1$ line out.
   - Lines 397 to 402, pivot columns times $x_1, x_3, x_4$: 303 px. Fix: two lines
     (`x_1 [..] + x_3 [..]` then `+ x_4 [..] = [..]`).
   - Lines 406 to 412, back substitution: 321 px, the widest, and it overflows at 375
     too (321 of 307). Fix: move each ", so $x_3 = -1$" to its own aligned row and drop
     the `\text{row N:}\quad` labels or shorten them to `R_3:`.
   - Lines 429 to 434, the general solution: 291 px. Fix: two aligned rows, the
     particular vector plus $\lambda_1$ term, then `+ \lambda_2 [..]`.

## Missing content

3. **Three kept exchanges are told, not posed.** The map keeps as things to try: "a
   student says 2 for many solutions" (00:32:16), "µ − 6 should vanish too" (00:32:35),
   "a student says 2 and corrects it to 3" (00:34:12, the rank of $A$ when
   $\lambda \neq \tfrac52$, $\mu = 6$). Line 65 poses only 00:28:48 and 00:30:46; line 69
   states the first two answers, and line 84 states the third. Smallest fix: add to the
   line 65 prompt "If $5 - 2\lambda = 0$, what must $\mu - 6$ be for the two ranks to be
   equal? With $\lambda \neq \tfrac52$ and $\mu = 6$, is $\rho(A)$ 2 or 3?"

Everything else in the range is in the post: the three cases recalled, the row reorder,
both elimination steps entry by entry, the student's question on $\mu - 6$ (00:35:54),
the swap and why (slide 43), clearing column 1 (slides 44, 45), the out-of-step row and
$R_4 - R_2 - R_3$ (00:40:36), $\rho(A) = 3$, slide 46 to 47 scaling, the cases for $a$,
no unique solution (00:41:38), $\mathbb{R}^5$ explained (00:45:22), pivot and free columns,
names of free variables do not matter (00:46:28), slides 48, 51, 52 and 49. The exam
remark (00:37:45) is rightly left out.

## Maths approach

4. **Answers visible before the reader can try (rule: a question whose answer is already
   visible).** Line 65 says "Try these before reading the answers below them", and the
   answers follow at once in plain paragraphs (67 to 71). Line 373 asks what $a + 1$ must
   be, and the `acases` figure directly under it says "Only a = −1 makes the last
   equation true". Fix: put the short answers in a `**Answers.**` aside after each prompt
   (line 65: "$\rho(A) = 2$; no, both ranks stay 3"; line 373: "0, so $a = -1$"), or move
   the line 373 prompt above the `stair` figure and the `acases` figure below line 382.
5. **Line 49 narrates arithmetic that the `entry` figure draws.** "In step 2 the third
   entry is $1 - 2(\lambda - 2) = 5 - 2\lambda$" repeats the `entry` figure's z row.
   Fix: delete that sentence (keep the step 1 sentence, which no panel shows, or move
   it into the `reduce` labels).
6. **Line 414, the check of the particular solution is prose.** Four sums in one
   sentence. Fix: a short `$$ aligned` block, one equation per row, or cut to "It checks
   in all four original equations with $a = -1$" plus the block.
7. **Line 422 to 423, a step skipped.** $x_1 = 2\lambda_1 - x_3 + x_4 - \lambda_2$ jumps to
   $2 + 2\lambda_1 + 2\lambda_2$. Fix: insert the row
   `&= 2\lambda_1 + (1 + \lambda_2) + (1 + 2\lambda_2) - \lambda_2` (W2 transcript note at
   00:46:28 has this line).

## Order of terms

8. **"Leading entry" used without a gloss** at lines 67, 338, 345 and 351. Line 42
   explains only "pivot, the first non-zero entry of a row". Post 06 defines leading
   entry (Shared terms). Fix at line 42: "...the first non-zero entry of a row, its
   leading entry ([post 06](...))".
9. **"Back substitution" (line 416)** appears without a link or gloss; it is defined in
   07. Line 404 describes the idea, so the reader can follow. Fix (optional): "Back
   substitution ([post 07](...)), again from the bottom row up".

All links resolve: 04, 06, 07, 08 exist, and the ML link
`introduction-to-machine-learning/week-04/02-the-closed-form-solution/` exists with the
title quoted at line 7.

## Rules

10. **Length.** The figure checker counts 2,943 words of prose, over the brief's 1,500 to
    2,500. The map's fallback applies: the system with $a$ (lines 311 to 436) can become
    its own post, "Elimination on a larger system: swaps, a parameter and the general
    solution". Owner's call.
11. **Figure checker notes (low).** Several figures have more full-contrast labels than
    the visuals skill likes (`order`, `reduce`, `swap`, `clear`, `stair`, `scale`); the
    `entry` b-row label runs 24 characters; `acases` "any other a: none" 17.
12. **Unused boilerplate in figure styles (low, harmless).** Every figure's `<style>`
    declares `-new`, `-lam` and `-lamq` classes whether used or not (for example
    `map-new`, `acases-new`, `swap-lam`, `pivotcols-lamq`). Likely from the shared
    scratchpad; no foreign content came with them. Fix: delete unused rules.

Clean: no em or en dashes; no mention of the lecture, instructor, class, slides or exam;
no names; no "not just X" pattern; the questions at lines 31, 51, 65 and 373 are reader
prompts, not rhetorical. Figures use tokens only. The demo's hex colours follow the
documented dark-canvas convention (Atelier blocks, visuals skill), so they are not a breach.
