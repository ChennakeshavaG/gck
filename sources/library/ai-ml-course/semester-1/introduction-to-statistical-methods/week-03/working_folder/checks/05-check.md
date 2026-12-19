# Check: 06-independent-events-worked-examples.md

Checked 2026-12-13 against `slides.md` (slides 14 to 21), `transcript.md` 01:01:35 to
01:24:21, the post's section of `topic-map.md` and the writer brief. Line numbers are the
post's.

Result: 3 must-fix, 8 suggestions. Every number in the post is right.

## Must fix

1. **Two inline formulas run off the screen in the Test yourself answers (E).** Lines 381
   (answer 1, the exactly-one-vowel sum) and 384 (answer 4, the union). With the answers
   open at 320 wide, they end at 339 px and 348 px, while the answer text stops at 286 px. At
   375 wide, answer 4 still runs 7 px past its box. The brief says a formula inside a sentence
   must fit one line at 320.
   Fix: set each as its own `$$ \begin{aligned}` block, or split it into two shorter inline
   pieces ("$\frac{3}{5} \times \frac{4}{6} = \frac{12}{30}$, and ...").

2. **"A problem has to state it or data has to show it" contradicts the post's own examples
   (A).** Line 363 (What to remember) says to multiply only when independence is something
   "which a problem has to state or data has to show". Line 301 says it "has to be given ...
   or checked against data". Line 7 says the same about email features. But Example 4 never
   states independence: line 51 works it out from the set-up (separate bags), and line 81
   does the same for picks made with replacement. Slide 15 says nothing about independence
   either. A reader who compares the two passages will find them inconsistent.
   Fix: line 363 becomes "...which the set-up guarantees (separate bags, picks put back), the
   problem states, or data shows". On line 301, limit "cannot be read off" to features of real
   data, for example: "for features of real email, independence cannot be read off what the
   features mean".

3. **Line 94 has no verb.** "The left-handed number $300 - 272 = 28$, so one pick is
   left-handed..." is not a sentence.
   Fix: "There are $300 - 272 = 28$ left-handed adults, so one pick is left-handed...".

## Suggestions

1. **The tree is drawn differently in post 06 (F, conventions).** Post 06 (line 153) says the
   tree diagram was "first drawn in" post 05, but the two figures look different:
   - Post 05's `tree` has round nodes with R or L inside them, straight slanted branches, an
     unlabelled root dot, and the heading "path" over the products.
   - Post 06's `tree` and `station` have no node shapes (the event names are plain text),
     slant-then-flat branches, a root labelled S, and the heading "leaf".
   The fractions and wording agree: both define a branch as "probability given the stages
   before", and 06's reference to the "second adult" sum is correct.
   Fix: pick one drawing style for the week (05's round nodes are clearer at phone width) and
   apply it to both posts. It is the owner's call, and it changes post 06.

2. **The SGD sentence is too absolute (A).** Line 169 says "stochastic gradient descent puts
   each row back and may draw it again". The linked post (ml week 4 06, line 75) adds that
   many libraries shuffle and take each row once per epoch, which is sampling without
   replacement.
   Fix: "stochastic gradient descent, in the form described there, puts each row back...".

3. **IID is used without its meaning (C).** Line 169: "which is what IID assumes". The shared
   terms table asks post 05 to remind the reader of IID.
   Fix: "IID (independent and identically distributed)".

4. **The addition rule has no reminder or link (C).** Line 308 says "found with the addition
   rule" and gives no link. The map lists the addition rule as reminded in 05.
   Fix: link "the addition rule" to `ism/week-02/05-three-definitions-of-probability`.

5. **The post is longer than the target.** The prose comes to about 2,950 words with the
   lists and answers, against 2,000 to 2,500. Two places to trim:
   - Line 343 repeats in words the steps that the aligned derivation just above it shows. Keep
     its first sentence, which the map asks for, and cut the rest.
   - Line 7 is one long, dense paragraph that could be two short sentences.

6. **"With" and "without" have different marks in the figure and the demo (rule 4).** The
   `gap` figure draws "with" in muted and "without" in accent. The demo draws them blue and
   orange. Both are labelled, so this is minor.
   Fix: say in the demo's lead-in sentence which colour is which, or leave it.

7. **The opening sentence on training is vague (D).** Line 7 reads "a model is trained on
   rows picked from a table. In both, the chance of several things together is found by
   multiplying...". This does not say what is being multiplied for training rows.
   Fix: name it: "the chance of a whole table of rows is the product of the rows' chances
   (IID)", with the link from line 169.

8. **The week 4 comparison has no mismatch, only one coincidence.** Week 4
   `03-prior-likelihood-and-posterior.md` line 97 describes this problem correctly ("offer"
   0.6, link 0.4, independent over all mail) and says the two problems share only the word.
   Its own 0.24 is $P(\text{spam} \cap \text{offer})$; here 0.24 is
   $P(\text{offer} \cap \text{link})$ (and also "neither"). A reader could mix them up.
   - Possible fix, in week 4: add "a different 0.24" if the owner wants it.
   - Week 4 `05-conditional-independence.md` has no spam-feature numbers. Its definition
     ("independent within spam alone and within ham alone") matches post 05 line 347.

## Checked and correct

- **Example 4 (two bags).**
  - $\frac{1}{5} \cdot \frac{1}{6} = \frac{1}{30}$ for J and R, and the same for L and L.
  - $\frac{3}{5} \cdot \frac{2}{6} = \frac{6}{30} = \frac{1}{5}$ for both vowels.
  - With a second L card: $\frac{2}{6} \cdot \frac{1}{6} = \frac{2}{36} = \frac{1}{18}$.
  - The `bags` grid has 30 cells: 22 plain, a 3 by 2 vowel block of 6, and 2 accent cells.
    The accent cells sit on the J and R cell and the L and L cell.
  - The `twol` grid has 36 cells, with 2 accent cells in the L row.
- **Example 5 with replacement.**
  - 272/300 = 0.9067 and 28/300 = 0.0933.
  - All three right-handed: 0.74532. All three left-handed: 0.000813, written 0.00081. At
    least one right-handed: 0.99919, written 0.9992.
  - The rounding notes are right: $0.907^3 = 0.746$, $0.9^3 = 0.729$, $0.093^3 = 0.0008$.
- **Example 5 without replacement.**
  - All three right-handed: $\frac{272 \cdot 271 \cdot 270}{300 \cdot 299 \cdot 298} = 0.74455$.
  - All three left-handed: 0.000735, written 0.00074. At least one right-handed: 0.999265,
    written 0.99926.
  - Second adult right-handed: $\frac{272 (271 + 28)}{300 \cdot 299} = \frac{272}{300}$,
    exactly.
  - $P(B \mid A) = \frac{271}{299} = 0.9064$, which differs from $\frac{272}{300}$.
  - The gap between with and without is 0.00077, under 0.001 as the post says.
- **The `tree` figure.**
  - Path values: 0.8218, 0.0849, 0.0849 and 0.0084, shown as 0.822, 0.085, 0.085 and 0.008,
    which add to 1.
  - The branches from each node add to 1.
- **The `group` figure.**
  - With replacement: 271 filled squares, 1 accent square (the right-handed person put back)
    and 28 hollow, 300 in all.
  - Without replacement: 271 filled and 28 hollow, 299 in all, plus a dashed outline where the
    person was taken out.
- **Spam features.**
  - 0.24, 0.76, 0.24, and the complement check 0.4 × 0.6 = 0.24.
  - The `square` pieces are 108 by 72, 72 by 72, 108 by 108 and 72 by 108 on a 180 by 180
    square. Their areas are 0.24, 0.16, 0.36 and 0.24, matching the labels.
  - The derivation on line 332 is correct.
  - Slide 20's bar is corrected: the bar goes over the event, as in $(A \cup B)^c$ and
    $\overline{A \cup B}$.
- **Slide 21 problems.**
  - Marbles: $\frac{25}{169} = 0.148$ with replacement, $\frac{5}{39} = 0.128$ without.
  - Bulbs: the product of 12 fractions is 0.85978, written 0.860. The last fraction is
    6309/6389, as the post says. With replacement, $0.9875^{12} = 0.85989$.
  - Airports: $0.45 \times 0.20 = 0.09$, so the events are independent.
- **Test yourself.**
  - Q1: $\frac{16}{30} = \frac{8}{15}$.
  - Q4: 0.35 both ways.
  - Q5: $P(A \cap B) = 0$ while the product is 0.2, so the events are dependent.
  - Q6: the paths are 20, 40, 40 and 56 out of 156, which add to 156. Exactly one red is
    $\frac{80}{156} = \frac{20}{39} = 0.513$.
- **Demo "Does putting it back matter?".**
  - The code works out R/N × (R−1)/(N−1) × (R−2)/(N−2) with R = 0.9N. In JavaScript, 0.9N
    is a whole number at all 30 settings, so no long decimals appear on the canvas.
  - My own values: N = 10 gives 0.700 (gap 0.029), 20 gives 0.716 (0.013), 30 gives 0.720
    (0.0086, shown as 0.009), 50 gives 0.724 (0.005) and 300 gives 0.7282 (0.00081, shown as
    0.0008). The text under the demo agrees.
  - Tried in the browser at 375 wide: at 10, 30 and 300 the canvas showed 0.700 / 0.029,
    0.720 / 0.009 and 0.728 / 0.0008, which agree with my values.
  - Dragging and tapping the slider work. A touch outside the slider band still scrolls the
    page. Text is 12 px or larger, and the canvas fits at 333 px.
  - Its colours are written in the code as hex values, which is the site's convention for
    the dark canvas (the same as week 1's demos).
- **The page without scripts.**
  - All six figures are static SVG.
  - The `gap` figure shows groups of 10, 50 and 300 before the demo, and the paragraph after
    the demo gives the numbers. The page makes sense with no script.
  - At 375 and 320, in light and dark, there is no sideways scroll apart from must-fix 1.
- **The `gap` figure.** On the 0 to 1 axis (62 to 252), the bar widths are 0.729 × 190 =
  138.51, then 133.00, 137.56 and 138.36. The figure is drawn to scale.
- **Kept questions.** All seven are woven in: 01:02:10 / 01:02:24, 01:06:40, 01:10:14,
  01:11:04, 01:12:33, 01:17:46 with 01:20:10, and 01:20:34.
- **Corrections.** All the corrections in the map are carried, and nothing in the post says
  the lecture was wrong.
- **Site rules.** The front matter has three fields. There are no names, no mentions of the
  lecture, class or slides, no `text` blocks, and no colours or fonts written into the
  figures. All six week 3 links that the post uses name files in the writer brief.

## The two changed lines of the map

- **"A problem always says so" became "independence has to be given or checked".** The
  change itself is right. The lecture's "always" (01:21:37) is not true, and the brief bans
  "always" for what is only usual. The new wording goes slightly too far, though: see
  must-fix 2.
- **The bar notation credited to "many books".** The post now says "The complement is also
  often written with a bar over the event ... as in [A noisy binary channel]" (line 328).
  That is true, it does not mention the slides, and it gives the map's one clause. This is
  not a problem.

## Unsure

- The browser pane kept a pinch zoom of 1.1 after I dragged the slider, which shifted some
  screenshots sideways. I checked layout with `scrollWidth` and element positions, not
  screenshots. With the answers closed, the page is exactly 320 and 375 wide.
- Must-fix 1 shows only when the Answers aside is opened. Whether the site's figure check
  looks inside closed answers, I do not know.

## Fixes applied

Applied 2026-12-13. Each finding was checked against `topic-map.md`, `slides.md` (slides 15, 19, 20) and `transcript.md` (01:20:36 to 01:22:55) first; all were found correct.

### Must fix

1. Done. Test yourself answer 1 is now two short products and their sum, each its own inline formula; answer 4 gives $P(A \cap B) = 0.15$ first, then the union and the complement as short pieces. With both Answers asides open, every inline formula (102) and every display formula was measured at 320 and 375: none runs past its line or box, and the page is exactly 320 and 375 wide.
2. Done, in every place the post says when independence holds. The opening (line 7) and What to remember (line 363) now say independence is known from how the draws are made (separate bags, picks put back), from being stated, or from checking the numbers. Example 6 (line 301) now limits the point to features of real email: there are no separate bags or picks put back to settle it, so it has to be stated or checked against the numbers. Lines 51, 71, 81 and 92 already tied independence to the set-up and were left as they were.
3. Done: "There are $300 - 272 = 28$ left-handed adults, so ...".

### Suggestions

1. Done in this post only (post 06 is the reference and was not changed). The `tree` figure was redrawn with a script to post 06's convention: the start is a dot labelled S; each branch slants then runs flat, with its probability centred above the flat part, in muted text; the results are plain text, not round nodes; headings "multiply along a path" and "leaf"; leaf values right-aligned under "leaf"; the R then R leaf in the accent colour and boxed, as 06 boxes its B leaves; the sum of the four leaves on the bottom line. Numbers unchanged (0.822, 0.085, 0.085, 0.008, adding to 1). Caption, aria-label and the tree paragraph now name S as the whole sample space.
2. Done: "stochastic gradient descent, in the form described there, puts each row back".
3. Done: IID is now spelled out where it first appears, in the opening paragraph.
4. Done: "the addition rule" now links to `ism/week-02/05-three-definitions-of-probability`.
5. Done in part. Line 343 keeps only its first sentence. The opening paragraph was rewritten (see 7) into four short sentences of about the same length. Prose without the answers is about 2,600 words; the body up to "Three more problems" about 2,200.
6. Done in the demo, not in words: the demo now draws "with" in grey and "without" in the dark theme's accent blue, as the `gap` figure does. Before, the demo's "with" colour was the same blue that the figure uses for "without" in dark.
7. Done: the opening now says that when the rows are IID the chance of the whole table is the product of the rows' chances, with the link to `ml/week-02/07-data-and-iid`.
8. Not applied: the possible fix is in a week 4 post, outside this post, and the report itself finds no mismatch in post 05.

### Checks after the fixes

- `figure-check.py`: no "!" lines. The "?" lines are the same kind as before (sections with no visual, the long label "without replacement", and the tree's sum line, which follows post 06's bottom line).
- `plain-writing check.py`: two questions in prose, both exercise questions.
- Browser, own tab, at 375 by 812 and 320 by 700, light and dark: `figure-geometry.js` found no problems; no sideways scroll; formulas measured as in must-fix 1.
- Demo tried at 375: tapping the track at 30 gives 0.720, gap 0.009; at 300 it gives 0.728, gap 0.0008; first load at 10 gives 0.700, gap 0.029.
- `npm test`: 27 of 27 pass.
- No em or en dashes in the post.
