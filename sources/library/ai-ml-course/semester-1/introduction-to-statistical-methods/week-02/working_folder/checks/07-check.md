# Check of 07-independent-and-dependent-events.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events.md`
Plan: topic-map.md, section "07-independent-and-dependent-events.md" (lines 340 to 380).
Sources read: transcript 01:26:14 to 01:26:49 and 01:51:53 to 02:00:17 (transcript.md lines 689 to 1004), slides 37, 49, 50 (slides.md lines 739 to 1060), the voice sample (week-01/05), posts 04 to 06 of this week for links and overlap.

Line numbers are the post's.

## What was recomputed and found right

All of these check out, so they need no change:

- Independent pair, A = {1, 2, 3, 4}, B = {1, 2, 5}: 4/6 x 3/6 = 12/36 = 1/3; A and B = {1, 2}, 2/6 = 1/3. Equal (lines 47 to 57). The swap at line 45: A holds 2 of the 3 faces of B, 2/3 = 4/6 = P(A). Right.
- First dependent pair, A = {1, 2, 3, 4, 5}, B = {4, 5, 6}: 5/6 x 1/2 = 5/12 against A and B = {4, 5}, 2/6 = 4/12. The chance of B after the news, 2/5 against 1/2 (line 68). Matches transcript 01:55:11 to 01:55:32 and slide 37.
- Second dependent pair, A = {1, 2, 3, 4}, B = {4, 5, 6}: 4/6 x 3/6 = 12/36 = 1/3 against A and B = {4}, 1/6 (lines 72 to 79). Matches 01:56:34 to 01:57:28. "Same A, same P(B), same product as the independent pair" is right.
- Example 7 (lines 85 to 109): A = {(1,2), (2,1), (2,2)} is exactly the pairs whose larger number is 2; B is exactly the nine pairs whose smaller number is 2 (1 + 4 + 4). A and B = {(2,2)}. 3/36 x 9/36 = 27/1296 = 1/48 against 1/36; 1/36 is larger. 1 of 3 against 9 of 36 = 1/4. All right, and the slide-50 ink (empty intersection) is correctly not attached to example 7.
- Different dice (lines 111 to 120): a columns and b rows give ab cells, ab/36 = (a/6)(b/6). Right on the grid as drawn (first die across, so an event about the first die is a set of columns; same convention as post 06 and the IID post). Two sixes 1/36, two heads 1/4: right. See A3 for the assumption it rests on.
- Counting rule (line 261, demo comment lines 153 to 155): with a fair die, (a/6)(b/6) = c/6 is ab = 6c. Tried on every pair in the post: {1,2,3,4} and {1,2,5}: 12 = 12; {1..5} and {4,5,6}: 15 against 12; {1,2,3,4} and {4,5,6}: 12 against 6; odd and even: 9 against 0; Q1: 6 = 6; Q4 even and {1,2}: 6 = 6; Q6 {1,2,3} and {1,4}: 6 = 6. Searching all sizes, the only pairs with neither event empty nor all of S are sizes 2 and 3 sharing 1, and 3 and 4 sharing 2, exactly what line 261 says.
- Test yourself, all six from scratch: (1) 2/6 x 3/6 = 1/6 = P({2}), independent. (2) sum 7 has six pairs, P = 1/6, A and B = {(6,1)}, 1/36 = 1/6 x 1/6, independent; sum 12: B = {(6,6)} = A and B, 1/36 against 1/216, dependent; chance after the news (1/36)/(1/6) = 1/6. (3) right. (4) the empty event with {1, 2, 3}: 0 = 0 x 1/2; even and {1, 2}: 1/2 x 1/3 = 1/6 = P({2}). On a fair die the only event of probability 0 is the empty one, so "on a fair die it is the null event" is right. (5) 0.5 + 0.4 - 0.2 = 0.7. (6) B = {1, 4}: 3/6 x 2/6 = 1/6 = P({1}).
- Conditional probability (line 36): "the share of A that is also in B, P(A and B) divided by P(A)" is the right definition, named in one line, no new notation, and the two reasons for the product form (line 45: it works when P(A) = 0, and it is the same with A and B swapped) are the standard and correct ones. It does not run ahead of the reader.
- The theorem statements at lines 131, 133, 269 carry their condition (both chances above 0). Line 131 "can be independent only when ... one of them has probability 0" is right.
- `share` figure: top row fills 1, 2, 5; bottom row fills 4, 5, 6; the loop (x 6 to 134) encloses cells 1 to 4 (x 12 to 128) in both rows. Labels "3 of 6", "2 of 4", "1 of 4" right. Caption and aria-label match.
- `first` figure: ticks every 42 units from 24 (0) to 276 (6/12); 4/12 sits at 24 + 4 x 42 = 192 and 5/12 at 24 + 5 x 42 = 234, where the two marks are drawn. Steps 1 to 3 fill {1..5}, {4,5,6}, {4,5}. Right.
- `dice7` figure: filled (B) cells are (3,2), (4,2), (5,2), (6,2) in row 2 and (2,3) to (2,6) in column 2; (2,2) in the accent with an outline; (1,2) at x 32, y 62 and (2,1) at x 54, y 40 outlined. Exactly A and B.
- `compare` figure: left circles (x 18 to 70 and 84 to 136) do not touch, 1, 3, 5 in A and 2, 4, 6 in B. Right circles overlap from x 212 to 234; each number's distance from the centres puts 3 and 4 in A only, 1 and 2 in both, 5 in B only, 6 outside both. Numbers below (0 against 1/4; 1/3 against 1/3) right.
- Demo: verdict `a * b === 6 * c` is right for every choice, including A or B empty (0 = 0, independent, and "mutually exclusive" shown, which is true) and A or B all six faces (6b = 6b, independent). The "mutually exclusive" line appears exactly when no face is in both. The product and both lines are right. Hit areas cover the A and B rows only. It starts on {1..5} and {4,5,6} as line 147 says.
- Table (lines 137 to 143): every cell right, two columns, the slide-49 misprint is not carried and the Venn picture is drawn with the circles apart.
- Links: the IID post, Linear regression: the setup (defines "independent variable" at its line 22), and MFML week-02/04-linear-independence all exist. Week 2 links use the week's file names.
- No mention of a class, students, a lecture, slides or the task set in class. No dashes. Four front matter fields (three used).

## A. Facts

1. **Line 133: "The other direction fails too" misstates the logic.** Line 131 proves: mutually exclusive, both chances above 0, so dependent. Line 133 then says "independent events whose chances are both above 0 must overlap", which is the same fact turned round (its contrapositive), not a second direction, and it does not "fail": it is true. A careful reader will stop here and try to work out which direction is meant. Replace the paragraph with: "Turned round, the same fact says that independent events whose chances are both above 0 must overlap: $P(A \cap B) = P(A)\,P(B)$ is above 0, so they can happen together. So an independent pair is not mutually exclusive unless one of its events has probability 0."

2. **Line 109: "the larger number is 2 means both dice show 1 or 2" includes (1, 1).** A reader who counts the pairs where both dice show 1 or 2 finds four, (1,1), (1,2), (2,1), (2,2), and gets 1 in 4, the same as before, which contradicts the 1 in 3 in the same sentence. Replace with: "The news that the larger number is 2 leaves three pairs, (1, 2), (2, 1) and (2, 2): both dice show 1 or 2, and at least one shows 2. The smaller number is 2 only for (2, 2), a chance of 1 in 3, up from 1 in 4."

3. **Lines 111 to 120 and 268: the independence of separate dice is presented as proved, but the proof assumes it.** The grid gives every one of the 36 pairs chance 1/36; that is the same as saying each die is fair and neither throw affects the other. The proof is right on that model, but bullet 268 states it with no condition ("Events about separate throws ... are independent"), one of the week 1 kinds of absolute. Add after the formula at line 120, before "The two sixes": "This rests on the 36 pairs being equally likely, which is what two fair dice thrown so that neither affects the other give: the grid builds the independence of the two throws in." Bullet 268: "Events about separate throws that do not affect each other, such as two fair dice or separate tosses of a coin, are independent. IID asks the same of the rows of a table."

4. **Line 7: "Machine learning methods assume that the rows of a data set are independent."** Not all do (the IID post itself, its line 176, names time series, DNA, text and graphs as data whose parts are not independent, with methods built for them). Replace with "Many machine learning methods assume that the rows of a data set are independent".

5. **Line 131: "They are as dependent as two events can be."** An undefined absolute. An event inside another, such as {1} and {1, 2}, raises the chance of the second to 1 on the news of the first, which is as extreme in the other direction. Replace the sentence pair with: "Odd and even are mutually exclusive and dependent: the news that the roll was odd lowers the chance of even from $\frac{1}{2}$ to 0, the lowest it can go."

6. **Lines 135 and 270: "the picture does not draw the size of an overlap to scale", "a Venn picture does not show it".** Usual, not always: a Venn diagram can be drawn with areas to scale, and then it would show independence. Line 135: "... but so do those of the dependent pair {1, 2, 3, 4} and {4, 5, 6}, and a Venn diagram is not usually drawn to scale, so the size of the overlap cannot be read from it." Line 270: "... so an ordinary Venn diagram does not show it."

7. **Line 267: "The test compares the share of A that is in B with the share of S that is in B."** That is the ratio form, which line 45 says is not used as the test because it fails when P(A) = 0. Replace with: "When $P(A)$ is above 0, the test compares the share of $A$ that is in $B$ with the share of $S$ that is in $B$."

8. **Line 22: the coin needs to be fair.** "the chance of heads on the sixth toss is still 1/2" holds for a fair coin; for a bent coin it is still unchanged by the run, but not 1/2. Replace "A coin tossed many times" with "A fair coin tossed many times".

9. **`first` figure (line 319) and its aria-label (line 311): the product is never worked.** The aria-label says the figure shows "the product 5/6 times 1/2, 5/12", but the figure only labels "product 5/12", and the prose never writes 5/6 x 1/2 either, so the reader who did the sum before the figure (line 61) cannot check the step. Replace the text at line 319 with `4  product 5/6 x 1/2 = 5/12` (27 characters, about 180 units at 11 px, clear of the marks below it).

## B. Missing

1. **The comparison has no die example in its cells.** The plan (topic map line 354: "a two-column comparison, mutually exclusive against independent, with one die example in each cell") asks for one. Add a last row to the table at line 143: `| On one die: odd, {1, 3, 5}, and even, {2, 4, 6} | On one die: {1, 2, 3, 4} and {1, 2, 5} |`. It keeps two columns.

2. **Line 135: "On a loaded die ... the same two sets can pass the test or fail it" is asserted with no numbers.** The reader would want to see it once. Add: "If the 6 comes up half the time and each other face a tenth of the time, $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$ have chances 0.4 and 0.3, product 0.12, while the chance of both is 0.2, so they are dependent." (Checked: 0.4 x 0.3 = 0.12; P({1, 2}) = 0.2.)

Kept questions (the remark that mutually exclusive events are independent; whether a mutually exclusive event can be called not independent) are answered at lines 124 and 131. Every "Smaller item to carry" is in: the warning about confusing the two (124), the formula over reasoning (28, 266), the Venn picture (135, 142, 270), the third sense of the word (24), the task and its answers under Answers (Q4). All corrections are carried. The headings of the plan are all covered.

## C. Order of terms

1. **Line 7: IID is not expanded and "the product rule" is used before it is stated.** IID appears here and at line 120 but is never spelled out in this post; the product rule is first written at line 31. Replace the second sentence with: "[Data, and what IID means](...) used the idea informally, with the product rule on two dice (the chance that both happen is the product of their chances), to explain IID, short for independent and identically distributed."

2. **Line 131: $\varnothing$ is used ("$A \cap B = \varnothing$") three sentences before it is glossed as the null event.** Gloss at first use: "They share no outcome, so $A \cap B = \varnothing$, the null event with no outcomes, and $P(A \cap B) = 0$, ..." and later "such as the null event $\varnothing$" without the repeated gloss.

3. **"Venn picture" (lines 135, 142, 270) where post 04 (its line 72) defines the term as "Venn diagram".** Use "Venn diagram" in all three places so the reader meets one term.

4. **Q5 (line 278) uses $A \cup B$, but line 9 reminds only the intersection.** Add to line 9: "the union $A \cup B$ holds the outcomes in at least one of them, the intersection ...".

## D. The reader

1. **Line 70: "the bottom panel of the first figure" comes right after the figure named `first`, whose bottom panel is the number line.** The figure meant is `share`. Same at line 261, "the pair of the first figure". Line 70: "Taking the 5 out of $A$ gives $A = \{1, 2, 3, 4\}$ with the same $B$, the bottom panel of the figure under What independent means:". Line 261: "... as do four and three sharing two, the pair $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$."

2. **Line 20 narrates what the `share` figure and its caption (line 17) already say** ("2 of 4", "1/2", "only the 4", "1/4" are all on the figure and in the caption). Keep the reasoning and drop the count-by-count: "Once $A$ is known to have happened, the possible outcomes are the four faces in $A$, each still equally likely, so the chance of $B$ becomes the share of those four faces that are in $B$."

3. **Line 79 ends on a punchline: "and the test sees exactly that."** Replace the last sentence with: "Only the faces of $B$ differ: two inside $A$ there, one here."

4. **Line 24 ends on a short slogan, "The three are separate ideas."** Merge with E1 below.

## E. Site rules

1. **Line 24: "the third meaning of the word in the course".** Not administration, but the post otherwise avoids naming the course, and the voice sample's matching sentence (week 1 post 05, line 29) does not. Replace the paragraph with: "It is a third meaning of the word, after the independent variable of [Linear regression: the setup](...), a column a prediction is made from, and the [linear independence](...) of vectors, and a separate idea from both."

Otherwise clean: four fields, tokens only in the SVGs (the canvas demo's hex colours and pixel fonts follow the approved sample's canvas convention), figure ids prefixed, a two-column table, no `text` blocks, no tall inline formulas, no dashes, no names.

## F. Overlap

Clean. Post 04 (its line 124) uses odd and even and {1, 2, 3, 4} with {4, 5, 6} briefly as mutually exclusive examples; this post reuses them for independence and does not repeat post 04's explanation. Post 06's grid is linked, not redrawn at length.

## Voice, against week 1 post 05

The post is close to the sample: it opens with the machine learning link and one-line reminders of the earlier posts' terms (as the sample's line 7 does), puts a question before each figure, bolds each term at its definition, and gives a demo with a sentence after it that answers the demo's prompt. Where it departs:

- The sample's prose after a figure adds what the picture cannot show (its line 42, "Both counts are true ..."); here line 20 restates the figure (D2).
- The sample backs each general claim with a worked number (the zeros at its lines 334 to 351); here lines 131 to 135 make three abstract claims in a row, one with no example (B2), one with muddled logic (A1).
- The sample has one software analogy (latency p50); this post has none. Not required, and none is obviously needed here.
- Two short closing sentences (lines 24 and 79) read as punchlines, which the sample mostly avoids.

## Unsure

- Whether "in the course" (line 24) falls under the rule against course mentions; I report it as low.
- Whether the plan's "one die example in each cell" is wanted at the cost of a longer table (B1).
- I did not open a browser (the brief says read only). The widest demo line, "both {1, 2, 3, 4, 5, 6} = 6/6 = 36/36", is about 336 of 340 canvas units at 13 px monospace by estimate; and the `--muted` fill of B cells in `dice7` against `--surface` was not seen in either theme.
- Test yourself Q6 is answered in advance by line 261 (three faces and two sharing one). Every non-trivial independent pair on a fair die has those sizes, so a different Q6 would not help; I leave it as is.
