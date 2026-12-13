# Check of 03-conditional-probability-on-a-table-of-counts.md

Checked against the checker brief, the writer brief, the map section for post 03,
`slides.md` (slides 07 and 08), the transcript from 00:17:26 to 00:39:07 and 00:43:14 to
00:45:49, and week 4's `04-bayes-from-a-table-of-counts.md`. The page was viewed at 375
(light) and 320 (dark), and every demo condition was tapped.

## Numbers recomputed (all correct)

- Cells and totals match slide 07: rows of the drawn table 10503 + 3586 = 14089,
  27368 + 4851 = 32219, 259 + 120 = 379; columns 38130 and 8557; grand total 46687 both
  ways. The four aligned sums at lines 47 to 54 are right.
- 27368/46687 = 0.5862; 32219/46687 = 0.6901; 38130/46687 = 0.8167.
- Part (a) 27368/32219 = 0.8494; part (b) 27368/38130 = 0.7178.
- Rounded inputs: 0.59/0.69 = 0.8551, which rounds to 0.86, as line 111 says.
- Extra questions: 4851/32219 = 0.1506 = 1 - 0.8494; 259/379 = 0.6834.
- Summary table (lines 140 to 146): every fraction and two-place value is right.
- Test yourself: 3586/8557 = 0.4191, 3586/14089 = 0.2545, 120/379 = 0.3166,
  120/46687 = 0.0026, 120/8557 = 0.0140, 0.8167 x 0.6901 = 0.5636; the 100-loan table
  in answer 5 gives 0.25 in both rows.
- `shares` bar widths are 284 x count / 46687: 166.48, 195.99, 231.95. Right.
- Every number in `loans`, `totals` and `shares` matches the slide. The `loans`
  aria-label gives every cell and total in reading order, so a reader without sight gets
  the whole table.
- Row and column wording: every sentence that says "row" (an age group) or "column" (no,
  yes) is true of the table as drawn: lines 40, 75, 79, 109, 127, 156, 157, 167, 346, and
  answers 1, 3 and 6. Two sentences use the word in another sense; see S4 and S8.

## Demo

Read the code and tapped each choice at 375 wide. Each readout matches my own arithmetic:

- middle-aged row: 0.8494 and 0.1506; over all 0.5862 and 0.1039
- no column: 0.2755, 0.7178, 0.0068; over all 0.2250, 0.5862, 0.0055
- yes column: 0.4191, 0.5669, 0.0140; over all 0.0768, 0.1039, 0.0026
- senior row: 0.6834 and 0.3166
- young row: 0.7455 and 0.2545
- total row, and tapping a chosen row again, both go back to "no condition: everyone"
  with six lines, the last of which fits inside the 400-unit canvas.

Taps land as described at line 167. Line 339 is true. The hex colours are allowed,
because a canvas is dark in both themes (Atelier, `04-blocks.md`, line 73).

## Must fix

1. **Line 82 (with line 75): the classical definition is used without its condition, and
   week 4 calls the same reading empirical.** Week 2's classical definition
   (`week-02/05`, line 18) applies only when every outcome is equally likely. The post
   says the person "is drawn from the whole table" but never says "at random, each of the
   46,687 equally likely". Week 4 (`04-bayes-from-a-table-of-counts.md`, line 61) calls a
   share read off a table of counts "an empirical one" and links the same week 2 post.
   The reader meets two names for one kind of number. Fix: at line 75 write "a person
   chosen at random from all 46,687, each equally likely". At line 82, either keep
   "classical" with that condition stated, or say it is also the empirical share of the
   observed people, as week 4 does.

## Suggestions

1. **Line 93: "the result must come out as zero point something".** A probability can be
   exactly 0 or 1, so "must" is too strong. Fix: "a probability lies between 0 and 1, and
   here the count is under half the total... so expect a little over 0.5".
2. **Line 7: "recall" is used before it is explained.** The one-line meaning comes at
   line 136. Fix: add a short gloss at line 7 ("recall, the share of the truly positive
   cases the model finds") or drop the word there.
3. **Line 34: the prose uses $P(A \mid B)$ and $P(A \cap B)$ before "Naming the events"
   (line 60).** Only the `method` figure has named A and B by then. Fix: add "(A: does not
   default, B: middle-aged, as in the figure)" at line 34.
4. **Line 56: "A condition then keeps the rows of one group only".** Here "rows" means
   database records. In the rest of the post a row is an age group, and the "no default"
   condition keeps a column of the drawn table. Fix: "keeps the records of one group
   only: one row or one column of the table".
5. **Lines 140 to 146: the fractions in the summary table render very small.** At 320
   they are hard to read on a phone, because inline `\frac` in a table cell is drawn at
   script size. Fix: use `\dfrac`, or write the counts as "27,368 / 46,687".
6. **`totals` figure, panel 2, and its caption.** Panel 2 has no heading row, so a blank
   band sits between its title and the numbers, and the no, yes and total labels are
   missing. The caption says the count is "under three boxes", but it sits inside each
   box. Fix: repeat the no/yes/total headings in panel 2, or close the gap; write "inside
   three boxes" or "in three boxed groups".
7. **Link texts differ from the titles of the posts they open.** "When the data is wrong"
   opens "When the training data is wrong"; "Independent and dependent events" opens
   "Independent events, and how they differ from mutually exclusive ones"; "Three
   definitions of probability" leaves out ", and the addition rule". Post 07 uses full
   titles. Fix: use the target titles.
8. **Line 339: "The right-hand column, the chance of both".** The table also has a
   right-hand total column. Fix: "the right-hand figures under the table".

## Sections with no findings

- B (missing): every heading, kept question, correction and smaller item in the map is
  covered: the young slip at line 43, the struck-out 38,130 at line 127, the 0.86 at
  line 111, P(A) = 0.82, "any number of questions" at line 152, and the senior citizens.
- E (site rules): three front matter fields; no mention of the lecture, the instructor,
  the class or the slides; no `text` blocks; every link uses a file name from the writer
  brief; figure colours use tokens only.
- F (overlap): the complement rule inside a condition repeats post 01 in a few lines
  with a link. That is acceptable.
- Week 4: it says this post's loan table is a contingency table with one variable along
  the rows and one along the columns, read a row or a column at a time. This post says
  the same. The only term mismatch is classical against empirical (Must fix 1).

## Unsure

- With no script, the demo shows its code in place of the canvas. That is how the site
  works. The prose at lines 167 and 339 still gives the results, so the page makes sense.
- At 320 wide the figure text is about 10 px. The visuals skill's size check was reported
  as passed, so I left it.

## Fixes applied

Must fix

1. Applied. "The chance of both" now says the person is "chosen at random from all 46,687, each equally likely to be chosen". The next paragraph keeps "classical" with its condition stated ("With all 46,687 people equally likely to be picked, the share is a classical probability"), then adds that the same fraction, read as a rate from past data, is an empirical probability, an estimate for the next borrower. True to week 2's two definitions and to week 4's reading. Checked against the transcript (00:23:57, 00:27:07), which frames the share as favourable outcomes over all people.

Suggestions

1. Applied, reworded: "A probability lies between 0 and 1, and here the count is less than the total it is divided by, so expect zero point something." The finding is right: a probability can be exactly 0 or 1.
2. Applied by dropping the word: the opening now says "a model's scores are read off it as shares of one row or one column". Recall is still defined where it is first discussed.
3. Applied: the slip sentence now begins "With $A$ for not defaulting and $B$ for middle-aged, as in the figure, ...".
4. Applied: "keeps the records of one group only, one row or one column of the table".
5. Applied: every fraction in the summary table is `\dfrac`. Checked at 320 in dark: full size, no sideways scroll.
6. Applied. Repeating the headings in panels 2 and 3 took the figure to 17 word labels, over figure-check's limit of 14, so I closed the gap instead: panel 2's rows moved up 17 units and the panel below with them (viewBox 300x398 to 300x381). The aria-label now says the middle panel names only its boxed row and the bottom panel only its boxed column. Caption: "in three boxed groups".
7. Applied for the three links named: "When the training data is wrong" (twice), "Independent events, and how they differ from mutually exclusive ones", "Three definitions of probability, and the addition rule" (twice). Links whose text is the start of the target's title ("Conditional probability", "Types of data", "The mean") are left short.
8. Applied: "The right-hand figures under the table, the chance of both, do not change, because they are always over 46,687."

Checks after the fixes: figure-check has no "!" line (prose 2,951 words by its count, 2,841 before; the rise is the must-fix sentence and suggestions 3 and 4). Plain-writing check: only the questions in the problem statements and Test yourself, as before. Browser check at 375 and 320, light and dark: "No problems found", no sideways scroll. Demo tapped by simulated touch: the no heading gives 0.2755, 0.7178, 0.0068 over 38130, and 0.2250, 0.5862, 0.0055 over 46687. `npm test`: 27 of 27 pass.
