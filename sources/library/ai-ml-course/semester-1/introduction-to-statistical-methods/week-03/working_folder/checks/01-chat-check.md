# Check of the chat revision: 01-conditional-probability.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability.md`
(line numbers are the revised post's). Compared with the committed version through
`git diff`. Sources: `chat.md` exchanges 1, 3, 8 and 10; brief `chat-fold.md`, assignment 01;
earlier report `01-check.md`.

Summary: 1 must fix, 9 suggestions. The new numbers, the new figure's geometry and the
Test yourself addition are all correct, and no earlier correction was undone.

## Must fix

1. **Line 108 says conditioning "keeps the top", which is false of an unconditional
   probability in general (A. / D.).** "An unconditional probability is the same kind of
   share, taken of the whole sample space ... Conditioning keeps the top and changes only
   the whole it is a share of." It is true of the top panel of `shrink`, whose top is
   $P(A \cap B)$. Read as general, it says the top of $P(A \mid B)$ is the top of $P(A)$,
   that is $P(A \mid B) = P(A) / P(B)$: the beginner's error this post exists to prevent
   (in the clinic $\frac{11/20}{8/20}$ would be $\frac{11}{8}$, above 1). Source: chat
   exchange 3 says only that plain cases divide by the whole and "given" cases by the
   condition. Fix: "The top panel's $P(A \cap B)$ is a share of the whole sample space: its
   bottom is $P(S)$, which is 1, so it is not written. Conditioning on $B$ keeps that top,
   the overlap, and changes only the whole, from $S$ to $B$."

## Suggestions

2. **The `apart` caption says "Circles drawn to scale", and the box is not (A.).** Read from
   the code and recomputed: circle areas $52^2 : 18.38^2 = 8.00$, the 80 to 10 of the counts;
   the lens is 0.100 of circle A and 0.800 of circle B (intersection points
   (159.16, 74.04) and (159.16, 107.96) match the path's 159.15, 74.03 and 107.97); the arcs'
   flags draw the lens and not its complement. But circle A covers 0.21 of the 284 by 144
   box, where the 80 cricketers are 0.8 of $S$, so the 18 who play nothing look like the
   largest group. A box to scale is impossible at this size; say so instead: "The circles
   are to scale with each other; the box is not."

3. **The `apart` figure uses the reduced sample space before the post explains it (D.).**
   Its panels say "outside B: excluded" and shade the condition as the new whole (line 79
   to 93), while "Shrinking the sample space" (line 97 onward) is where that picture is
   introduced. The `news` figure's "left out" prepares the reader partly. Either add half a
   sentence before the figure ("each panel keeps only the condition, as the box did in the
   first figure") or keep as is and accept the forward use.

4. **Line 118, second sentence, pre-empts post 04 and is hard to follow here (D. / F.).**
   "The bound holds however many terms the top and the bottom have once written out in other
   probabilities, ... the terms add and remove overlaps, and the top is still a part of the
   bottom." The reader has not met three-event conditions or a top written as several
   terms, and the brief gives "a long expression ... still cannot exceed 1" to post 04.
   Cut it to a pointer: "The same holds for conditions built from several events, however
   long their formulas: [Conditional probability with Venn regions](...)."

5. **The condition's letter switches from $B$ to $A$ within three paragraphs (D.).** Lines
   112 to 118 condition on $B$ ($P(A \mid B)$, the `shrink` bottom panel); line 120 then
   fixes "a condition $A$" and writes $P(E \mid A)$, and its "Second, every $P(E \mid A)$
   lies between 0 and 1, as shown above" asks the reader to rename the letters to match.
   Write the axioms paragraph with $B$ as the condition ($P(E \mid B)$, $P(B) > 0$,
   $E \cap B$, $F \cap B$) so it continues from the bound; the complement example after it
   already says "for a negative test", which names its condition. The cricket and football
   example's own $A$ and $B$ cause no trouble: line 99 restates the clinic's letters before
   they are used again.

6. **The third axiom's display skips the step the sentence describes (D.).** Line 120 says
   $E \cap A$ and $F \cap A$ make up $(E \cup F) \cap A$; the display goes from
   $P(E \cup F \mid A)$ straight to the sum. Add the line
   $= \frac{P((E \cup F) \cap A)}{P(A)}$ between them, so each line uses one fact (the
   definition, then axiom 3 on the disjoint pieces).

7. **The cricket and football counts make the two events independent (A. / D.).** With
   80, 10 and 8 of 100: $P(A) P(B) = 0.8 \times 0.1 = 0.08 = P(A \cap B)$, so
   $P(A \mid B) = 0.8 = P(A)$ and $P(B \mid A) = 0.1 = P(B)$. Nothing stated is wrong, but
   the example meant to show how far apart the two directions can be is the special case
   where each equals an unconditional probability; a reader who notices may think that is
   general, and a reader who reaches "Independence, seen through conditioning" may wonder
   why the example was not called independent. The chat's numbers have the same property.
   Fix: make the overlap 9 (regions 71, 9, 1, 19): $\frac{9}{10} = 0.9$ and
   $\frac{9}{80} \approx 0.11$, dependent and still far apart (redraw `apart`'s small
   circle and lens for 9 of 10). Or keep 8 and say in one clause that these two events
   happen to be independent, linking the section below. Related, optional: line 79's "far
   apart when one condition is much larger" has an exact form,
   $\frac{P(A \mid B)}{P(B \mid A)} = \frac{P(A)}{P(B)}$.

8. **Line 99 lost the explicit tie to $\frac{1}{8}$ from correction 1 of `01-check.md`.**
   Earlier: "...what share of them tested negative: $\frac{1}{8}$, the $P(A \mid B)$ of the
   figure above." Now the number appears only in the `shrink` title. Not undone in
   substance (the figure carries it), so keep the cut if words are needed, or restore
   ": $\frac{1}{8}$" at the end of the clause.

9. **Link text differs for the same post.** Line 9 links week 2's 05 as "Three definitions
   of probability", line 120 as "Three definitions of probability, and the addition rule"
   (its full title). Either is fine; pick one.

10. **Length: sentences that could go without losing content.** By my count (prose only,
    without captions, display maths, code and link targets) the post went from 2,099 to
    2,388 words; the reviser's method gives about 2,630. These cuts save about 120 words:
    - Line 118, second sentence (finding 4): about 45 words, down to about 20.
    - Line 110, "When every outcome is equally likely, the formula is counting...": line 62
      ("The 20s cancel and leave the count") and the third What to remember point say it.
      About 30 words.
    - Line 79, first sentence, "The two share a top and differ in the bottom, the whole
      they are a share of.": line 70 and the `twoways` caption have just said it, and the
      `apart` caption says it again. About 20 words; start the paragraph at "When the
      events overlap".
    - Line 120, first two sentences: merge into one, "For a fixed condition $A$ with
      $P(A) > 0$, the numbers $P(E \mid A)$ meet the three axioms of [...], so every rule
      of probability holds inside a condition." About 20 words.
    - Line 93, "Nearly every footballer plays cricket, and few cricketers play football."
      restates the display in words; keep it if the plain reading is wanted, which I would.

## Section by section

- **A. Facts.** Recomputed: 72 + 8 + 2 + 18 = 100; $\frac{8}{10} = 0.8$,
  $\frac{8}{80} = 0.1$ (chat exchange 1 gives the same); "equal only if $P(A) = P(B)$ when
  the events overlap" is right ($P(A \cap B)$ over two bottoms). The bound
  $0 \le P(A \mid B) \le 1$ and its argument (the overlap is part of $B$) are right, and it
  needs no more than week 2's split of $B$ into $A \cap B$ and the rest. The axioms are
  stated with $P(A) > 0$, in week 2's own order and form (`week-02/05` line 335:
  $P(S) = 1$, $0 \le P(E) \le 1$, additivity), and each is shown correctly for
  $P(\cdot \mid A)$; the level suits this reader. Test yourself 4: 0.45 exceeds
  $P(B) = 0.4$, and $\frac{0.45}{0.4} = 1.125$: correct. The `apart` geometry is exact
  (finding 2 is about the caption only). Only finding 1 is wrong.
- **B. Missing.** All four points the brief gives post 01 are taught: smaller universe
  (lines 106 to 108), shared top and the extreme example (79 to 93), never above 1
  (112 to 118), every rule inside a condition through the axioms (120 to 130). Chat
  exchange 1's "A ∩ B and B ∩ A are one region" is at line 70. Nothing missing.
- **C. Order of terms.** Clean; "reduced sample space" is used by the `apart` figure before
  it is named (finding 3).
- **D. The reader.** Findings 1, 3, 4, 5, 6.
- **E. Site rules.** Clean. No em or en dashes. No mention of the chat, lecture, slides,
  class, exam or any person. `apart` uses tokens only (`--muted`, `--accent`, the shared
  `fig-text` and `fig-note`), class names start with `apart-`, no hex colour or font size.
  Browser, own tab: at 375 the figure renders 305 wide with 11 px text, every label inside
  the 300 viewBox (widest title ends at 219), "8" inside the lens (145 to 151 within 134 to
  162), "A cricket" clear of circle A; it reads in light and in dark (the lens shade and
  dashed outlines both visible). At 320 there is no sideways scroll; only the unchanged SQL
  block scrolls inside itself.
- **F. Overlap.** Nothing of post 02's chain rule reading is here. Line 118 states post
  04's "many terms, still at most 1" in brief (finding 4). The third axiom's proof uses
  distribution without naming it, which is fine.
- **Earlier corrections.** All eleven outcomes of `01-check.md` still hold: the line 9
  wording, the `news` labels, `twoways` colours, the sentence before `formula`, "This is
  the definition of conditional probability" (line 53), "new effective sample space", the
  cut punchline. Only the weaker tie in finding 8.

## Unsure

- Whether finding 1 is read as I fear: right after the `shrink` figure a careful reader may
  take "the top" as the top panel's overlap. I rated it must fix because the general
  reading is the classic error and the fix costs no words.
- Word counts depend on method; the reviser's 2,630 and my 2,388 likely differ in whether
  captions and inline maths count.

## Fixes applied

1. Applied. Line 108 replaced with the report's wording: the top panel's $P(A \cap B)$ is a
   share of $S$ (bottom $P(S) = 1$), and conditioning on $B$ keeps that top and changes the
   whole from $S$ to $B$.
2. Applied. Caption now says "The circles are to scale with each other; the box is not."
   The aria-label says the same. A box to scale would need panels about 200 tall each.
3. Applied. Before the `apart` figure: "Each panel of the next figure keeps only the
   condition, as the box did in the first figure."
4. Applied. Line 118's second sentence cut to a pointer: "The same holds for conditions
   built from several events, however long their formulas: [Conditional probability with
   Venn regions](...)."
5. Applied. The axioms paragraph now conditions on $B$ throughout ($P(E \mid B)$,
   $P(B) > 0$, $S \cap B$, $E \cap B$, $F \cap B$). The sentence after it says "the
   condition written after the bar", and the complement example names its condition: "with
   the condition $A$, a negative test".
6. Applied. Display gains the line $= \frac{P((E \cup F) \cap B)}{P(B)}$.
7. Applied, with new counts (not the report's 9): 50 cricket, 10 football, 8 both, of 100.
   Regions 42, 8, 2, 48 (sum 100). $P(A \mid B) = \frac{8}{10} = 0.8$,
   $P(B \mid A) = \frac{8}{50} = 0.16$; $P(A)P(B) = 0.5 \times 0.1 = 0.05 \ne 0.08$, so
   dependent. `apart` redrawn from a script (scratch `w3-chatfix01/apart.py`,
   `apart_svg.py`): $r_A = 52$, $r_B = 23.26$ (area ratio 5.000), centre distance 39.11,
   lens 0.800 of B and 0.160 of A, intersections (157.21, 69.20) and (157.21, 112.80);
   titles "8 of 10 = 0.8" and "8 of 50 = 0.16". The optional exact form is in: line 79 now
   says the tops cancel in $P(A \mid B) / P(B \mid A)$, leaving $P(A) / P(B)$, and line 93
   checks it, $0.8 / 0.16 = 5 = 0.5 / 0.1$. What to remember updated to "8 of 50". No Test
   yourself question used these counts, so none changed.
8. Applied. Line 99 ends ": $\frac{1}{8}$" again (the double colon there turned into
   "conditions on $B$, asking what share ...").
9. Applied. Both links read "Three definitions of probability".
10. Applied: the line 110 sentence cut, line 79's first sentence cut, line 120's first two
    sentences merged, line 118 shortened (finding 4). Line 93's plain reading kept, as
    advised. Prose (reviser's method, inline maths counted) 2,631 to 2,582; without inline
    maths 2,226. The additions from findings 3, 6 and 7 take back part of the cuts.

Checks: figure-check no "!" lines; plain-writing check only the intended questions (prompts
and Test yourself); figure-geometry at 375 and 320, light and dark: no problems, no
sideways scroll, no display formula overflowing at 320 (Firefox, own tab); `npm test` 27 of
27 pass.
