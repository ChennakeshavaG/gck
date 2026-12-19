# Check: 08-the-binary-channel.md

Checked 2026-12-13 against `slides.md` (slides 28 to 31), `transcript.md` (01:44:10 to
01:57:16, 01:59:46 to 02:00:11, 02:00:29 to 02:01:09), the topic map section
`## 08-the-binary-channel.md`, the writer brief, and week 4's `01-bayes-theorem-and-its-proof.md`.
Looked at in the browser at 375 (dark) and 320 (light): no sideways scroll, no formula
overflows.

## Numbers, recomputed

All correct, in prose, figures, aria-labels and answers.

- Given: P(A) = 0.4, P(not A) = 0.6, P(B|A) = 0.95, P(not B|A) = 0.05, P(not B|not A) = 0.90,
  P(B|not A) = 0.10. Branches from each node add to 1.
- Leaves: 0.95 x 0.4 = 0.38, 0.05 x 0.4 = 0.02, 0.1 x 0.6 = 0.06, 0.9 x 0.6 = 0.54; sum 1.
- Joint table: rows 0.38 + 0.02 = 0.4, 0.06 + 0.54 = 0.6; columns 0.44, 0.56; total 1.
- (a) 0.38 + 0.06 = 0.44. (b) 0.38 / 0.44 = 0.86364, so 0.864 (slide 30's 0.863 corrected,
  as the map asks).
- 100 signals: 40 sent as 1, 38 kept; 60 sent as 0, 6 flipped; 44 received as 1; 38 of 44.
  The `hundred` figure has 100 squares per panel, 38 accent and (right) 6 grey, outline round
  the top 40. 6 of 44 = 13.6 percent, "about 14 percent" is right.
- Weighted average: 0.44 is 0.34 from 0.1 and 0.51 from 0.95, so nearer 0.1, right; 0.44 - 0.4
  = 0.04 = 6 - 2 per 100, right.
- Test yourself: 0.54 / 0.56 = 0.964; 0.06 / 0.44 = 0.136 = 1 - 0.8636; 0.4 x 0.44 = 0.176
  against 0.38, dependent; recall 0.90 and precision 0.97 correctly assigned; tree leaves and
  0.02 + 0.54 = 0.56. All right.
- Recall 0.95 = 0.38 / 0.4 (top row), precision 0.864 (left column): right, and the layout
  (true down the side, reported across the top) matches the confusion matrix of
  `ml/week-01/03-when-the-data-is-wrong` (rows actual, columns what the model says).

## Notation, Bayes, week 4

- Complement: every formula uses $\bar{A}$ and $\bar{B}$ (lines 38 to 176); none writes
  "not A" in TeX. Line 41 gives the one sentence the owner asked for ("It is the complement
  $A^c$ of week 2 ..."). The decision is kept.
- Words in figures ("not A", "not B" in `channel`, `outcomes`, `tree`): acceptable. Line 41
  gives "not A" as the way the bar is read, so the figure labels are the spoken form of the
  same symbol, and an overline in SVG text would depend on the cut-down mono font.
- Bayes' theorem is named (line 136) and not stated in general; the general statement is left
  to week 4 with a link. The two-event formula at line 126 is slide 30's working, which the
  map keeps. The decision is kept.
- Week 4 post 01 (opening, "A question already turned round once"): link text "A noisy binary
  channel" matches this title; 0.95, 0.1, 40 percent, 0.38 / 0.44, about 0.864, "turning a
  conditional probability round", "top by the multiplication rule, bottom by total
  probability" all match. Week 4 writes the events in words, so its use of $A$ for the
  observed event does not clash with this post's $A$. No mismatch found.

## Must fix

1. **The `hundred` figure does not mark the whole on the right (lines 104 to 109, figure
   code line 288).** The caption says "On the right the whole is the 44 received as 1", but
   the right panel draws the same outline as the left, round the 40 sent as 1. On the left the
   outline is the whole; on the right it is not, so the eye reads the same frame as the same
   whole twice, and the 44 are only the scattered accent and grey squares. This is the post's
   key picture for (b) and the brief asks that a conditional probability be seen as a share of
   a highlighted part. Fix: frame the 44 received 1s on the right (for example a dashed frame
   round them, or lay the right panel out with the 38 and the 6 together in one framed block),
   and say in the caption "the 44 filled squares, 38 blue and 6 grey".

2. **The alerting-rule analogy leaves out half of what decides the answer (line 149).** It says
   the rule is tested on attacks, giving P(fires | attack), and that P(attack | fires) "can be
   far lower" when attacks are rare. The answer also needs the chance the rule fires on normal
   sign-ins, the analogue of the channel's 0.1; without it the reader is told the result
   depends on the detection rate and the base rate only. "Far lower" also has no stated
   comparison, and the base-rate effect is shown nowhere in this post (the map leaves it to
   week 4). Verdict: the frame (tested forward, needed backward, read by the engineer paged at
   night) helps this reader and leads well into week 4's sign-in example; as written it
   slightly misleads. Fix: "The rule is tested on known attacks and on normal traffic, which
   gives the chance it fires in each case. ... and when attacks are rare that number can be far
   lower than the chance it fires on an attack." Or cut the paragraph; the classifier bullet
   already makes the point.

3. **Prose is about 3,018 words (figure-check count), above the 2,000 to 2,500 the owner set
   for this week.** Candidates to cut, with no loss of lecture content: line 98's second half
   (the "a little more than 0.4" aside), line 43's last sentence, line 96's restatement of
   each symbol after the aligned block (the table at line 49 already names them), line 147
   (restates line 145 on the table) and line 149 if finding 2 is solved by cutting.

## Suggestions

4. **`steps` figure: step numbers sit in the row-label column (code lines 301, 323, 346).**
   "1  top: ..." is printed directly above the row label "1" (1 sent), and "2 bottom" above
   another "1", so the step number and the signal read alike. Also the headers "1 received"
   and "0 received" are about 10 units apart and run together at 375. Fix: "step 1", "step 2",
   "step 3", or row labels "1 sent" and "0 sent"; shorten headers to "1 recv" or move them.

5. **Slide 31's general formula is not shown (slide 31, 01:56:16).** The post applies the law
   "with two pieces" (line 84) and links post 06, but never ties $A$ and $\bar{A}$ to post 06's
   $A_1, \dots, A_k$ (the brief's words and symbols). Fix: one clause after line 84, "post 06's
   sum with $k = 2$, $A_1 = A$ and $A_2 = \bar{A}$", which also covers slide 31.

6. **Recall and precision are defined again (line 145) where the map says to link post 03's
   sentence.** Post 03 line 136 already gives both as one cell over two totals. Fix: at line 145
   link [Conditional probability on a table of counts] for the pair, and keep only the
   conditional-probability form here; this also trims words (finding 3).

7. **"A spam filter, as in Independent events, worked" (line 143).** Post 05's spam example
   gives P(feature) over all email and two independent features, and says it gives no share of
   spam; it has no "how often a feature appears in spam". Fix: "the spam features of
   [Independent events, worked]" or drop "as in".

8. **`channel` caption (line 17): "Each arrow starts at the signal sent".** The two entry arrows
   labelled 0.4 and 0.6 start at no signal. Fix: "Each arrow between the boxes starts ...", and
   one clause for the entry arrows: "the 0.4 and 0.6 coming in are the shares sent".

9. **`outcomes` figure draws the four outcomes as equal cells (lines 31 to 34).** Coming after
   week 2's equally likely outcomes, four equal cells invite reading each as 1/4. Fix: add to the
   caption "The cells are drawn the same size; their chances differ, as the tree below shows."

## By section of the checker brief

- A. Facts: all numbers right (see above); no errors in maths. Findings 1 and 2.
- B. Missing: every stretch of the range and both extra stretches are covered (statement read
  twice and taken sentence by sentence, the two ways a 1 arrives, 01:53:26, the forward/back
  formula for P(A ∩ B), "reverse the probability", 01:59:46, 02:00:29). All four corrections
  carried; the students' slips not repeated. Only slide 31's sum is absent (finding 5).
- C. Order of terms: clean. Mutually exclusive, exhaustive, tree diagram, complement, reduced
  sample space, precision, recall each get a reminder and a link where first used.
- D. The reader: findings 2 and 9; otherwise clear, with a guess before the answer.
- E. Site rules: clean. Four front matter fields, tokens only (no hex, no font-size), no
  `text` blocks, no mention of the lecture or people, all links use the brief's file names
  and the link titles match the target posts.
- F. Overlap: lines 145 to 147 repeat post 03's recall and precision sentence (finding 6);
  otherwise the post builds on 01, 02, 05 and 06 by reminder and link.

## Unsure

- Whether the 3,018 count includes the Test yourself answers and captions; if it does, the
  prose may be nearer 2,600, still over.
- Whether the owner counts line 126 ($P(A \mid B) = P(B \mid A)P(A)/P(B)$) as "stating"
  Bayes' theorem. I read the decision as "no general statement", which the post keeps.
- figure-check flags five labels over 16 characters (`tree` sum line, `hundred` "given B: 1
  received", the three `steps` step lines). All render at 9.2 px or more at 320 and fit; left to
  the owner.

## Fixes applied

Each finding was checked against the sources first (slides 28 to 31, transcript 01:55:17 to
01:57:16, the topic map section, posts 03, 05 and 06). All nine findings were right.

1. Applied. `hundred`: the right panel no longer repeats the solid outline round the 40 sent
   as 1. A dashed frame now runs round the 44 received 1s (rows 1 to 3, the first 8 of row 4,
   the first 6 of row 5), so each panel frames its own whole. Caption and aria-label say "the
   44 received as 1, inside the dashed frame: 38 in the accent colour, sent as 1, and 6 grey,
   sent as 0" ("accent colour" rather than "blue", as the week's other captions do, since the
   token's colour differs by theme).
2. Applied, keeping the paragraph: the rule is now tested "on known attacks and on normal
   sign-ins, which gives the chance it fires in each case", and "far lower" is compared with
   "the chance it fires on an attack".
3. Applied. Prose by figure-check is now 2,494 (from 3,018); about 1,950 when link addresses
   and TeX are not counted. Cut: the "a little more than 0.4" aside, the last sentence of the
   four-letters paragraph, the symbol restatement after the P(B) block, the loan-table
   sentence after the confusion-matrix paragraph, repeated links (reduced sample space,
   weighted average), the "86.4 percent" restatement after (b), and many merged or shortened
   sentences, captions and answers (answer 6 now points to the tree). No heading, kept
   question, number or correction of the map's section was removed.
4. Applied. `steps`: row labels are "1 sent" and "0 sent"; step lines read "Step 1. Top:",
   "Step 2. Bottom:", "Step 3. Share:"; the column headers are now "received" over two short
   headers "1" and "0" (viewBox 300 by 310, everything below moved down 14).
5. Applied. The P(B) block now opens with post 06's sum, $\sum_{i=1}^{2} P(B \mid A_i)P(A_i)$,
   after "the law of total probability applies with $k = 2$, $A_1 = A$ and $A_2 = \bar{A}$".
   This also carries slide 31.
6. Applied. The classifier bullet gives recall and precision as conditional probabilities
   only, "one cell over two different totals", and links post 03 for that reading. The
   confusion-matrix paragraph keeps the channel's recall 0.95 and precision 0.864, with the
   ML week 1 link moved onto "confusion matrix".
7. Applied: "like the spam features of [Independent events, worked]".
8. Applied: the caption now opens "The 0.4 and 0.6 coming in are the shares sent. Each arrow
   between the boxes carries ...".
9. Applied: the `outcomes` caption ends "The cells are drawn the same size; their chances
   differ, as the tree below shows."

Checks after the fixes: figure-check has no "!" lines (the "?" lines are the long labels
already noted, now also the three step lines); plain-writing check has one hit, the
question in Test yourself, which is fine; the browser geometry check found no problems at
375 and 320, in light and dark, with no sideways scroll and no formula overflow; `npm test`
passes (27 of 27).
