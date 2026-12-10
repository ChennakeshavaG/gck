# Check: 06-probability-worked-examples.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples.md`.
Plan: topic-map.md, section 06. Sources read: transcript 01:26:49 to 01:51:53, slides 38 to 48,
the writer brief, posts 04, 05 and 07 of the week (headings and the axiom section of 05), the
voice sample (week 1 post 05), and the two Machine Learning posts the post links to.

Findings are numbered, most serious first. Line numbers are the post's.

## A. Facts

1. **Line 181 drops the two phrases that lines 183 and 201 then quote.** Slide 45 reads "45% of
   them invest in the stock market" and "85% invest in the stock market and/or traditional
   annuities". The post's statement says "45% invest in the stock market" and "in the stock
   market, in annuities, or in both". Line 183 then explains that "and/or" is the union, and
   line 201 discusses "The phrase '45% of them'", neither of which the reader has seen. This also
   loses the ambiguity that the "Smaller items to carry" asks the post to show. Replace line 181
   with: "Suppose 75% of all investors invest in traditional annuities and 45% of them invest
   in the stock market. If 85% invest in the stock market and/or traditional annuities, what
   percentage invest in both?"

2. **Line 7 says the five problems "use nothing else" than the axioms and two rules.** Example 2
   also needs the fact that the 36 outcomes of fair dice are equally likely (line 80), which is
   an assumption about the dice, not a consequence of the axioms: it is the classical count of
   post 05. Replace the second sentence with: "Those two conditions come from the axioms of
   probability. The five problems below use the axioms, two rules that follow from them, and,
   for the dice, the count of equally likely outcomes."

3. **Line 265, answer 5: "on a short diagonal next to the bottom right corner".** The diagonal
   next to the corner cell (6, 6) is the one of sum 11, (5, 6) and (6, 5). Sum 10 is the next one
   in. Replace with: "The cells (4, 6), (5, 5) and (6, 4), on the third diagonal in from the
   bottom right corner, after 12 and the two cells of 11."

4. **Cable figure, step 3 (line 810): the number 0.995 sits over the L box only.** The bracket
   runs from x = 100 to 292 (M and L), but the text is centred at x = 246, the middle of L, just
   above the L box that holds 0.005. A quick reader can take it as P(L) = 0.995. Moving the text
   to the bracket's centre (x = 196) risks touching the step title at y = 164. Simplest fix:
   delete `<text class="fig-text" x="246" y="168" text-anchor="middle">0.995</text>` and change
   the step title (line 808) to
   `<text class="fig-note" x="8" y="164">3  longer than 1990: M or L, 0.995</text>`
   (about 34 characters, ends well before x = 292).

Recomputed and correct:

- Example 1: (a) 0.38 + 0.16 + 0.11 + 0.35 = 1.00; (b) 0.31 + 0.27 + 0.28 + 0.16 = 1.02;
  (c) 0.32 + 0.27 + 0.47 = 1.06, and 1.06 minus 0.06 = 1.00; (d) (8 + 4 + 2 + 1)/16 = 15/16 =
  0.9375; (e) the least common multiple of 8, 6, 3, 9 is 72, and 45 + 12 + 24 + 16 = 97, so
  97/72 = 1.347, about 1.35.
- Example 2: 36 outcomes; counts 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, total 36. Above 8: 4 + 3 + 2 +
  1 = 10. Below 6: 1 + 2 + 3 + 4 = 10. Both 10/36 = 5/18. Long way for (c), nine sums 2, 3, 4,
  5, 6, 8, 9, 10, 12: 1 + 2 + 3 + 4 + 5 + 5 + 4 + 3 + 1 = 28; without 12 it is 27. Complement:
  1 minus (6 + 2)/36 = 28/36 = 7/9.
- Example 3: P(M) = 4/9; 30/45 + 20/45 minus 36/45 = 14/45, about 0.311. Regions: statistics
  only 16, both 14, mathematics only 6, neither 9; 16 + 14 + 6 + 9 = 45; 16 + 14 = 30 (2/3),
  14 + 6 = 20 (4/9), 16 + 14 + 6 = 36 (4/5). The 19/45 of Test yourself 3 is 30 + 25 minus 36.
- Example 4: 0.75 + 0.45 minus 0.85 = 0.35; regions 0.40, 0.35, 0.10, 0.15, total 1.00, and
  0.40 + 0.35 + 0.10 = 0.85. Other reading 0.75 times 0.45 = 0.3375 (and it would then give
  P(B) = 0.4375, so the 85% is indeed not needed to find the overlap).
- Example 5: 2x = 0.01, x = 0.005; (b) 0.99 + 0.005 = 0.995 = 1 minus 0.005.
- Test yourself: (1) total 1.0, allowed; (2) 6 + 6 minus 1 = 11, and 36 minus 25 = 11, so
  11/36; (3) 19/45 from using 5/9; (4) 3x = 0.03, x = 0.01, P(L) = 0.02, longer than 1990 is
  0.99 both ways; (5) 3/36 = 1/12; (6) 0.6 + 0.3 minus 0.2 = 0.7, neither 0.3.

Figures read against the prose:

- `assign`: 0 at x = 28, 1 at x = 204, 176 units per unit. Every segment width is its value
  times 176 (for example 0.38 gives 66.88, 1/6 gives 29.33, 2/9 gives 39.11). (a) ends at 204;
  (b) ends at 207.52 (1.02), with the 0.02 past the line filled; (c) A, B, D end at 214.56
  (1.06) and C is drawn from 17.44 to 28 (minus 0.06); (d) ends at 193 with a dashed gap of 11
  (1/16); (e) ends at 265.11 (97/72). Matches the caption and aria-label.
- `grid`: first die across (x = 72 to 182), second die down (y = 42 to 152). Filled cells:
  (6, 1), (5, 2), (4, 3), (3, 4), (2, 5), (1, 6): six, all sum 7. Every written sum is
  column plus row.
- `sums`: 14 units per cell; heights 14, 28, 42, 56, 70, 84, 70, 56, 42, 28, 14; tops at 122
  minus height; labels match.
- `corners`: left grid filled (6, 3); (5, 4), (6, 4); (4, 5), (5, 5), (6, 5); (3, 6), (4, 6),
  (5, 6), (6, 6): 10 cells, sums 9 to 12. Right grid filled (1..4, 1), (1..3, 2), (1..2, 3),
  (1, 4): 10 cells, sums 2 to 5.
- `neither`: filled the six cells of 7 plus (6, 5) and (5, 6): 8 cells; 28 plain.
- `exams` and `investors`: circles at x = 118 and 182, radius 60, crossing at x = 150, y = 49.25
  and 150.75 (60 squared minus 32 squared is 2576, root 50.75). The lens path is the true
  overlap. Region numbers sit in the right regions.
- `cable`: marks 1990, 2000, 2010 at x = 100, 150, 200; S, M, L boxes in order; values x,
  0.99, x then 0.005, 0.99, 0.005. Only finding 4 above.

The words "always", "never", "cannot", "every": the uses are all true as written ("a
probability is never below 0", "every cell has exactly one sum", "every cable falls in exactly
one of three events"). The only overclaim is finding 2.

## B. Missing

5. **Example 4 asks the reader to finish it, then gives the answer on the next line in the
   open (lines 183 to 194).** The plan's visuals ask for "the answer closed until tapped where it
   works as a self-test", and this is the one place the post invites it. Other posts use
   `**Answers.**` asides mid-post (for example Mathematical Foundations week 1 post 04). Replace
   the `$$` block and line 194 with:

   ```
   > **Answers.**
   >
   > $P(A \cap B) = 0.75 + 0.45 - 0.85 = 0.35$, so 35% of investors invest in both.
   ```

   and keep the `investors` figure after it.

Otherwise complete. The three kept questions are answered: why (d) is not allowed (lines 45 to
55), the first and last lines (1, 1) and (6, 6) (line 82), why P(S) = P(L) (line 236). Every
correction is carried: 1.02 (line 43), 15/16 (line 51), (c) adds to 1 and fails on the negative
value (line 43), the long sum includes 12 (line 124), the (b) terms in matching order (line
116), P(M) = 4/9 (line 155, Test 3), P(11) not P(10) (line 141), 1 minus 0.99 (line 227), the
example 4 answer (line 190), 0.995 stated (line 234). The smaller items are all in: why 36 (line
80), "45% of them" (line 201, but see finding 1), X at least 2010 (line 238), the letter S
(lines 21, 153, 209, 222), "just as likely" (line 207). Both additions are in: 1(e) over 72
(lines 55 to 63), the eleven probabilities add to 1 (line 89).

## C. Order of terms

6. **Axioms are cited by number (lines 27, 28, 216, 261, and Test 1 asks the reader to name
   them) but line 9 lists them without numbers.** The reader has to work out from the order
   that "axiom 2" is the 0 to 1 rule. Number them in line 9: "The three axioms say: (1) $P(S) =
   1$ for the sample space $S$; (2) $0 \le P(E) \le 1$ for every event $E$; (3) the
   probabilities of events with no outcome in common add."

7. **"Tolerance" (heading line 203 and the description) is never tied to the numbers.** Line
   205: "A maker's specification for a computer cable is $2000 \pm 10$ millimetres: a target of
   2000 with a tolerance of 10 either way, so a cable from 1990 mm to 2010 mm meets it."

Every other term is reminded with a link at first use (sample space, event, union,
intersection, complement, mutually exclusive at line 19; the rules at lines 9 to 19);
"permissible assignment" is defined at line 25; X is defined at lines 89 and 238.

## D. The reader

8. **Line 82, "Every other pair" reads as "every second pair".** Replace with: "Any pair other
   than these two has a face above 1, which makes its sum more than 2, and a face below 6,
   which makes it less than 12."

9. **Cable: the prose repeats what the step panels show.** Steps 2 and 3 of the `cable` figure
   draw $2x + 0.99 = 1$, $x = 0.005$ and "longer than 1990: M or L, 0.995"; lines 224 to 234
   then work the same in a `$$` block and in words. Keep the panels and shorten the prose:
   replace the last sentence of line 222 and the `aligned` block (lines 224 to 230) with "The
   equal chances at the two ends give $P(S) = P(L)$; calling each $x$, step 2 of the figure
   solves $x + 0.99 + x = 1$ to give $x = 0.005$." Keep (a) and (b) at lines 232 and 234: (b)
   adds the complement route, which the panels do not show.

10. **Line 93 asks the reader to count before reading on, and the figure right below shows the
    answer** ("Both corners hold 10 cells", and "10 cells of 36" under each grid). Replace
    with: "Count the cells of each event on the first grid before looking at the next
    figure."

11. **Line 45: "since each value is half of the one before" does not say why that looks
    allowed.** Replace the first sentence with: "List (d) looks allowed: halving again and
    again seems to fill up to 1, but four halvings stop short."

12. **Line 216, "and axiom 1 give", in the one section where S means "too small".** The
    misreading the post guards against at line 222 is invited two lines earlier. Replace with
    "So axiom 3, applied twice, and axiom 1, which gives the whole sample space probability 1,
    give". Line 222 can then stay as it is.

13. **Line 177: "counts the students who pass both twice".** The problem is about one student's
    chances, not a group. Replace with "Adding $P(S)$ and $P(M)$ counts the overlap, passing
    both, twice, once in each circle:".

14. **Line 238: "Written as $X \ge 2010$ ... the event would take it in" gives no reason anyone
    would write it so.** Replace the second sentence with: "Solutions often write the event as
    $X \ge 2010$, for a length $X$, which takes it in."

15. **`exams` and `investors` figures: the word "both" sits at (150, 167), below the circles,
    in the region that is "neither".** At y = 118 the lens spans x = 125 to 175, room for the
    word. In both figures change the "both" text to `y="118"`.

16. **Voice, against week 1 post 05.** The post matches the sample in its opening (where the
    topic sits in machine learning, with a link), in bolding a defined term, in putting the
    software analogy after the plain explanation (line 65), and in paragraphs that lead with
    their point. It departs in two ways. (a) Examples 3 and 4 work the algebra first and show
    the picture afterwards as a check; the sample puts the picture first. A Venn picture with
    the given totals and a "?" in the overlap, before the algebra, would match the sample; this
    is the owner's call, not a fault. (b) Two paragraphs end on a closing line: line 43 ("the
    total alone would let it through") and line 147 ("and the complement would show it was
    wrong"). For line 147, delete the last sentence: line 124 already says 12 is easy to
    forget. For line 43, end at "...and a probability is never below 0. With both checks, (c) is
    caught; with the total alone it would pass."

17. **Length.** Prose, with code blocks and `$$` blocks removed, is 2,764 words, 2,509 without
    the Test yourself answers. The aim is 2,000 to 2,500; the voice sample counts 2,943 the same
    way, so it is not long for this subject, but it is above the aim. About 120 words come out
    with no loss: the last sentence of line 147 (finding 16), the sentence "They must: ..."
    in line 89 (the same point is in What to remember, line 243), and the last two sentences
    of line 238 cut to one: "For a length on a continuous scale a single exact value has
    probability 0, so the answer is the same either way."

## E. Site rules

18. **Line 7 names "the section on probability estimation" of the textbook-words post, but that
    post has no such section; it is "Three kinds of target: a class, a number, a probability".**
    The link resolves (no anchor). Replace with "(the section [Three kinds of
    target](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/#three-kinds-of-target-a-class-a-number-a-probability)
    of The workflow on one example, and the words of the textbook)".

Otherwise clean: three front matter fields; colours only through tokens, no font-size or hex
in any figure; ids and classes start with the figure name; each of the eight figures named
once and none inside a list or quote; no `text` blocks; no em or en dashes; no mention of a
lecture, class, slides, instructor or exam advice (the student and exams of example 3 are the
problem's own content); no names. Links to posts 04 and 05 use the week's file names; both
Machine Learning links resolve, and the IID post's grid has the same orientation (first roll
across, second down), so "It is the grid of ... with the sums written in" (line 80) holds.

## F. Overlap

Clean. Lines 9 to 19 recap the axioms and the two rules in one sentence and one formula, with
a link to post 05, and do not teach them again. Line 177 repeats post 05's reason for
subtracting the overlap in two sentences, on example 3's own numbers, which is a check, not a
second lesson. Post 07 links here for the two-dice grid rather than drawing it again.

## Unsure

- Whether the owner wants examples 1 to 4 as step panels (the plan says "each example as step
  panels") rather than aligned `$$` working. The writer brief asks for both, so I did not
  report it as a fault.
- The plan's grid has "each sum's diagonal coloured"; the post writes each sum in its cell and
  fills only 7. That seems better with tokens only, but it differs from the plan.
- "A single exact value has probability 0" (line 238) holds for an ideal continuous length; a
  length recorded to the nearest millimetre would give 2010 a small positive chance. The answer
  is unaffected because the problem does not separate the end points.
- The anchor in finding 18 assumes the site's heading ids follow the same form as the existing
  links (for example `#which-measure-to-report`).
- Display maths inside an `**Answers.**` aside: other posts use inline maths there; finding 5's
  replacement uses inline maths to be safe.
