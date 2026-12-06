# Check: 05-orthogonal-matrices.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices.md`
Sources: week-04 `transcript.md` R4 00:35:42 to 00:56:08 (and the 45 degree case just after, which the map assigns here), week-03 `topic-map.md` section 05.

Summary: 12 findings. Wrong or loose facts 3, missing content 2, the rest 7.

What was verified and is right: every number in the prose, TeX, figures, code and Test
yourself was recomputed (Q(1,1) = (√2, 0); S = diag(√2, 1) gives Sx·Sy = −1, lengths √3,
arccos(−1/3) = 109.47°; (2,1) and (1,2) at 36.87°, length √5, and their images under
R(45°) at (±0.71, 2.12); R(30°); the reflection line at 22.5°; Test 1 to 6, including
(2.2, 0.4) and the 53.13° rotation). Every SVG coordinate was checked against its vector:
arrow ends, right-angle marks, angle arcs (radius, end points and sweep direction), and
the rotated square. All eight figures belong to this post's topic and use this post's
numbers; none is a stray from another post. All nine links resolve to existing posts,
and PCA is named in the linked Feature engineering post. Every correction in the map is
applied (sin 45°, R(45°) turns by 45°, Qx and Qy against xᵀQy, the symmetric example,
existence of the right inverse, the rows step spelled out, ‖Ax‖ = ‖x‖, xᵀx = ‖x‖²). The
kept question (R4 00:38:35, length 1) is woven in at line 37. No dashes, no mention of the
lecture, no names.

Demo: the maths is right (entries (c, −s; s, c), square (0,0), (c,s), (c−s, s+c), (−s,c),
arrow (2c − s, 2s + c), readouts fixed at 1.00, 1.00, 0.00 and 2.24; `fmt` turns −0 into
0). Its hex colours follow the house rule for canvas demos (atelier 04-blocks: the canvas
stays dark in both themes) and match the approved week-01 demos. Without script, the
`hide-code` block shows its code; the `rot` and `turn` figures and lines 270 and 432 carry
the content, so the page reads correctly.

Not done: the browser check at 375 and 320 (the Browser pane could not open a tab). The
box positions in `leftright` and `keep` were checked by arithmetic for an 11 px mono font
(6.6 units a character), and the glyphs ᵀ, ‖, ², · are inside the font's unicode ranges.

## Wrong or loose facts

1. **Lines 193 and 457: "the only matrix A for which xᵀAy gives the same angles as the
   dot product is A = I" is false.** Any positive multiple of I gives the same angles:
   with A = cI, c > 0, cos θ = c·xᵀy / (√c‖x‖ · √c‖y‖) = xᵀy / (‖x‖‖y‖). The reasoning at
   line 193 ("if S had been orthogonal, SᵀS = I") also shows only that an orthogonal S
   gives A = I, not that nothing else works. The map's correction (section 04, and the
   transcript note at R4 00:34:38 and 00:47:10) is a different statement: the only matrix
   both orthogonal and symmetric positive definite is I.
   Fix, line 193: "So the inner products xᵀAy that give the same angles as the dot
   product are those with A = cI for some c > 0; among orthogonal matrices, only I gives
   an inner product at all." Line 457: "keeps every angle of the dot product only when A
   is a positive multiple of I."

2. **Line 227: "every operation on it is a matrix that keeps lengths" is too broad.**
   Measurement is not such a matrix. Source R4 00:49:57 says orthonormal matrices operate
   on the vectors. Fix: "every gate, each step of the computation before the state is
   measured, is a matrix that keeps lengths".

3. **Line 55: "One equation holds all n² conditions" is loose.** QᵀQ is symmetric (the
   post's own answer at line 80), so the entries below the diagonal repeat those above:
   n(n+1)/2 distinct conditions. Fix: "One equation holds every condition: its n²
   entries, of which those below the diagonal repeat those above."

## Missing content

4. **AAᵀ = I worked entry by entry (R4 00:45:35 to 00:47:10; map heading "$AA^\top = I$
   worked entry by entry").** The post works QᵀQ in figure `ex2` and never multiplies
   QQᵀ. For this symmetric Q the two are the same product, so one sentence after line 82
   covers it: "Row times row, QQᵀ has the same four entries, so QQᵀ = I as well."

5. **The posed question "if the columns are orthonormal, why are the rows?" (R4
   00:41:04), and the reply "multiplying on the left acts on the rows, on the right on the
   columns" (00:42:06).** Neither is in the post. The heuristic is loose and the post's
   entry-by-entry reason replaces it well, but the question suits rule 5 (the reader
   works first). Fix: open the section at line 112 with the question for the reader,
   before the three-step answer.

## The rest

6. **Line 13 and figure `onvec`: the question's answer is visible before the reader can
   try it.** The four pairs are given only inside the figure, which labels each one
   "orthonormal" or "no: ...", and the caption names the failures. Fix: list the four
   pairs in the sentence at line 13 ((1,0),(0,1); (k,k),(k,−k); (1,1),(1,−1);
   (1,0),(k,k)) so the reader can decide before scrolling to the figure.

7. **Lines 270 and 432: "write down R(180°)" is answered in plain prose directly under
   the canvas.** Fix: put the first sentence of line 432 in an `**Answers.**` aside.

8. **Lines 89 to 105, the `isOrthogonal` code: the loop index `k` shadows the post's
   `k = 1/√2`, which line 104 also declares as `const k`.** A reader matching the code to
   the figure sees two meanings for k. Fix: rename the loop index to `r`.

9. **Demo, lines 420 to 427: no `touchcancel` listener.** If the browser cancels a touch
   mid-drag, `dragging` stays true, and the next touch that moves on the canvas, even one
   that started off the track, turns the slider and blocks scrolling. Fix: add
   `addListener(canvas, 'touchcancel', release);`.

10. **Lines 7 and 9: talk about the post itself** ("The posts before this one",
    "Throughout the post"), against the plain-writing rules. Fix: "Post 01 gave a
    length and post 04 an angle ..."; "Here the inner product is the dot product ...".

11. **Length.** figure-check counts 3,276 words of prose against the brief's 1,500 to
    2,500. Owner's call; the post covers every heading, so cuts would come from repeated
    explanation (for example lines 112 and 123 restate the same chain).

12. **figure-check advisories.** `ex2` has labels of 28, 31 and 22 characters (aim 16) and
    seven full-contrast labels; `products` has ten full-contrast labels; `keep` has one
    17-character label. Smallest fix: make the reasons and the unchanged parts `fig-note`
    and keep `fig-text` for the boxed changes.
