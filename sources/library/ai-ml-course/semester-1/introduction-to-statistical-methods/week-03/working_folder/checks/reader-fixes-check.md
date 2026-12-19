# Check of two reader fixes

Checked 2026-12-20 against the working tree (diff against the last commit). Read only.
Browser: in-app pane, 375 and 320 wide, light and dark. `npm test` not run, as asked.

## Revision 1: week 2, 07-independent-and-dependent-events.md, "Try it on one die"

What holds:

- Every number is right. Starting pair: B is 3 of 6 = 1/2, and 2 of A's 5 faces = 2/5;
  product 5/6 x 3/6 = 15/36 against P({4, 5}) = 2/6 = 12/36. {1,2,3,4} with {1,2,5}: 3/6 = 1/2
  and 2/4 = 1/2; 12/36 both sides; rule 4 x 3 = 12 = 6 x 2. {1,2,3} with {3,4}: 2/6 = 1/3 and
  1/3 = 1/3; rule 3 x 2 = 6 x 1.
- Figure `start` from its code: both rows have faces 4, 5, 6 as `start-on` (filled, B) and
  1, 2, 3 as `start-cell`; the loop (x 9 to 161) holds cells 1 to 5 (x 12 to 158) and not cell 6
  (x 162). Labels say 3 of 6, chance 1/2 and 2 of 5, chance 2/5. Tokens only. Reads in both
  themes at 320.
- Demo, tapped through in the browser, every readout line matched my arithmetic:
  start (1/2, 2/5, 15/36, 12/36, dependent); {1,2,3,4}/{1,2,5} (1/2, 1/2, 12/36, 12/36,
  independent); {1,2,3}/{3,4} (1/3, 1/3, 6/36, 6/36, independent); {1,2,3}/{4,5,6}
  (1/2, 0, 9/36, 0/36, dependent, mutually exclusive); A empty ("no meaning, A is empty",
  0/36 = 0/36, independent, mutually exclusive); A all six (shares 1/2 and 1/2, 18/36,
  independent); A all six with B empty (0, 0, independent, mutually exclusive). No division by
  zero: `frac(c, a)` is only called when a > 0, and `frac(0, q)` returns "0".
- At 320 wide the longest lines (`both {1, 2, 3, 4, 5, 6} = 6/6 = 36/36` and
  `B's share of A: no meaning, A is empty`) sit inside the canvas; the last line at y = 320
  fits the new height of 330. No sideways scroll.
- The argument that two events each holding a face cannot be independent and mutually
  exclusive is correct, both as numbers (0 against a product above 0) and in words.
- Test yourself 4 and its answer are correct: S and the null event are each independent of
  every B; only the null event is also mutually exclusive with a B that holds a face.
- The section now works one case in words, then by the product test, then hands over the
  demo; the rule in words comes before $ab = 6c$. No dashes, no mention of a lecture or person.

### Must fix

1. **The worked pair repeats the section "Two dependent pairs on one die" without saying
   so, and with a different common denominator** (lines 61 to 68 against 155 to 165). That
   section already works A = {1,2,3,4,5}, B = {4,5,6}: 5/12 against 4/12, and 2/5 against
   1/2, and says "Writing both numbers over 12 makes them easy to compare". The new section
   works the same pair again over 36 and says the 36 is there "only so that they can be
   compared". A reader going top to bottom meets the same example twice and two reasons for
   two denominators. Fix: open the worked case with "Take the first pair of [Two dependent
   pairs on one die](#two-dependent-pairs-on-one-die) again" and add one clause that 15/36 and
   12/36 are the 5/12 and 4/12 found there, over 36 because the demo always uses 36.
2. **The opening rule is stated without its condition** (line 148): "independent when B's
   share of all six faces equals B's share of the faces in A". With A empty there is no share
   of A, yet the demo then says "equal: independent", and the second challenge's answer
   relies on that case. The post's own summary (line 312) keeps the condition "When P(A) is
   above 0". Fix: add "(when A holds at least one face)" to line 148, and one sentence after
   the demo's prose or in the second answer that with A empty only the product test can
   decide.

### Suggestions

3. Figure `start` caption (line 152) does not say what the fill and the loop mean; only the
   aria-label does. Fix: "B, the faces 4, 5 and 6, is filled; A is the loop."
4. The colour code changes between figure and demo: in `start` blue (accent) is B, in the demo
   blue is A and orange is B, one screen apart. Fix: say in the demo's lead-in that row A is
   blue and row B orange, or accept as is (the demo's colours predate this revision).
5. The verdict line "equal: independent" now follows two comparisons (shares, then product),
   so "equal" is ambiguous, most of all with A empty, where the shares line says "no
   meaning" and the verdict still says "equal". Fix: "product = both: independent" and
   "product differs: dependent".
6. The shortcut paragraph (line 300) sits outside the closed Answers and names
   {1, 2, 3} and {3, 4}, one of the two answers to the first challenge. Fix: use the example
   from the text, {1, 2, 3, 4} and {1, 2, 5}: 4 x 3 = 6 x 2, or a pair not in the answers.
7. In `start` the loop's right edge (x 161, stroke 1.5) touches cell 6 (x 162). At phone
   width face 6 looks as if it sits on the loop line. Fix: narrow the loop to width 149 or move
   cell 6 a few units right.

Facts A: clean apart from 2. Missing B: none. Order of terms C: clean. Site rules E: clean.
Overlap F: see 1.

## Revision 2: week 3, 01-conditional-probability.md, "When news changes a probability"

What holds:

- Counts in the figure's code, row by row: y 24, 1 filled and 10 empty (11); y 50, 7 filled
  and 2 empty (9); y 147, 1 and 10; y 175, 7 and 2. Both groups have `data-count="20"`.
- Labels "11 negative" and "9 positive" sit just right of their rows (rows end at 206 and
  170); the key "filled: disease, empty: no disease" fits the 300 viewBox (about 232 units).
  The aria-label and the caption match what is drawn. Tokens only; `news-well` now strokes
  `var(--fg)`, visible in both themes.
- Table: 1, 10, 11; 7, 2, 9; 8, 12, 20. Rows and columns add up and match the figure. Every
  later use agrees: 8/20 = 0.4, 1/11 about 0.09, 1/8, 10/11, 7/9 about 0.78, 11/20 x 1/11 =
  1/20, 8/20 x 1/8 = 1/20, 0.4 x 1/8 = 0.05, 11/20 x 8/20 = 0.22, the Venn regions 10, 1,
  7, 2 and 20.
- Naming 11 negative and 9 positive before the figure does not give the answer away: the
  question needs how many of the 11 have the disease, which the sentence does not say.
- The table is 280 wide at 320, no sideways scroll; checked in light and dark.

### Must fix

None.

### Suggestions

1. The top panel is headed "before the test" (figure line 241) and its rows are labelled
   "11 negative" and "9 positive", results that do not exist before the test. That clash is
   close to what confused the reader. Fix: head it "all 20 people" or "before the result is
   known".
2. Table headers "Yes" and "No" (line 22) can be read as test answers, since the rows are test
   results. The sentence above explains them, but the site shows headers in capitals
   ("TEST YES NO ALL"), away from that sentence. Fix: "Disease" and "No disease" (fits at 320),
   or "Has it" and "Does not".
3. The second panel's label shortened "positive, left out" to "9 left out" (line 255), so that
   row no longer says what it is. "9 positive, left out" at x 178 would overflow the viewBox.
   Fix: "9 positive: out", or move the label to x 174 and write "9 positive, out".

Facts A: clean. Missing B: none. Order C: clean. Reader D: see 1. Site rules E: clean.
Overlap F: the table repeats the figure by design; fine.

## Unsure

- Whether the owner wants the repeat in Revision 1, item 1, kept (one worked case right next
  to the demo) with a link back, or the new section to start from the earlier result. Either
  works if the reader is told it is the same pair.
- Canvas text widths were checked on this Mac's monospace font; a phone font a little wider
  would still leave about 10 units for the longest line.

## Fixes applied

Written by the main session: the fixer's own note could not be saved because the disk was full at that moment. From its report:

- Revision 1 (week 2 post 07), findings 1 to 7, all applied. The section names the earlier pair and says 15/36 and 12/36 are its 5/12 and 4/12 multiplied by 3. The share rule now carries "when A holds at least one face". The demo readout, the second answer and Test yourself answer 4 say that only the product test decides when A is empty.
- Revision 2 (week 3 post 01), findings 1 to 3, all applied. The top panel is headed "all 20 people"; the second panel's lower row is labelled "9 positive: out"; the table's headers are Test, Ill, Not ill and All, 280 wide at 320, with no sideways scroll.
