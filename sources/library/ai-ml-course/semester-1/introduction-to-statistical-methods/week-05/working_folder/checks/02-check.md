# Check of 02-the-naive-bayes-classifier.md

Checked against `transcript.md` (00:15:37 to 00:35:40, 00:57:24 to 00:58:04), `slides.md`
(slides 11 to 14 and 19), the topic map section `## 02-the-naive-bayes-classifier.md`, week 4
posts 04 and 05, and week 5 posts 01 and 03. Looked at in the browser at 320 wide: no sideways
scroll, no display formula overflows, both tables fit (280 of 280).

## Numbers recomputed (all correct)

- The 24 emails of slide 12, counted row by row from the post's table (lines 51 to 64): left
  half Dear 3 no and 2 yes, Friend 3 no, Lunch 2 no, Money 2 yes; right half Dear 5 no, Friend
  2 no and 1 yes, Lunch 1 no, Money 1 no and 2 yes. Totals Dear 8 and 2, Friend 5 and 1, Lunch
  3 and 0, Money 1 and 4; 17 normal, 7 spam, 24. The post's table matches slides 12 and 14
  word for word, and the `tally` figure has exactly 24 marks in those cells (8, 2, 5, 1, 3, 0,
  1, 4), with the row and column totals right.
- Six probabilities 8/17, 5/17, 17/24, 2/7, 1/7, 7/24: right, and the `shares` figure boxes
  exactly these six.
- Numerators 40/408 = 5/51 = 0.09804 and 2/168 = 1/84 = 0.01190; sum 471/4284 = 0.1099.
  Posteriors 420/471 = 140/157 = 0.8917 and 17/157 = 0.1083. Rounded first, 0.098/0.11 = 0.891
  and 0.012/0.11 = 0.109. All right. `answer` bar widths (19.6, 2.4, 178.3, 21.7 on a 200-unit
  scale) are right.
- Dear Money (answer 2): 1/51 and 1/21, spam posterior 51/72 = 17/24 = 0.708. Right.
- Lunch only (answer 4): 3/24 = 0.125 and 0, posterior 1. Right. Answer 5: 8/10 both ways. Right.
- Play tennis: the post's 14 rows match slide 19, and match the standard play-tennis data set
  (Quinlan's) with sunny and rainy swapped; day 13 of that set is Overcast, Hot, Normal, weak
  wind, Yes, as the post gives. Counts: yes 9, no 5; sunny 3 and 2, hot 2 and 2, normal 6 and 1,
  calm 6 and 2. Yes term 4/189 = 0.02116, no term 4/875 = 0.00457, posterior 875/1064 = 0.822.
  All right. The sunny days 4, 5, 6, 10, 14 are none of them hot: right.
- Against week 4 post 04: its prose and figures have sunny 3 yes and 2 no, overcast 4 and 0,
  rainy 2 yes and 3 no (P(S | Y) = 3/9, P(Y | S) = 3/5, rainy 2 yes 3 no in its answer 1). These
  match this post's table. The counts quoted in my brief ("sunny 2 yes and 3 no; rainy 3 and 2")
  are week 4's answer 6 read in its column order, which is no then yes. I also placed this
  post's 14 days in week 4's `combos` grid cell by cell: all 14 land in the cells week 4 fills.
  No mismatch.

## Must fix

1. **Line 66, a false statement.** "No word settles the class on its own" is wrong for Lunch:
   3 normal and 0 spam, so an email with Lunch alone is normal with posterior exactly 1, which
   the post's own answer 4 shows. Fix: "Dear and Money go either way, so neither settles the
   class on its own (Lunch, seen only in normal mail, is the exception, and the trouble it causes
   is the subject of post 03)", or simply "Most words go either way".

2. **Line 128 (and 130), a model change from post 01 left unsaid.** "Lunch and Money are not in
   the email, so they get no factor in the product; only the words an email holds are scored."
   That is right for the word-count kind of Naive Bayes used here and in post 04. But post 01
   sets the classifier up with yes-or-no features ("whether an email contains Dear"); its
   `empty` figure even has a "neither" column, and its 2n + 1 counts a factor for every feature.
   Under that model an absent word is evidence too: Lunch absent gives 14/17 and 7/7, Money
   absent 16/17 and 3/7, and Dear Friend comes out normal with posterior 0.937, not 0.892. A
   reader who has just done post 01 will ask why Lunch and Money drop out. Fix: one sentence
   after "only the words an email holds are scored": the features here are word counts, so a
   word that is not there gives no factor; with the yes-or-no features of post 01 each absent
   word would add a factor "word absent given class" (the class here would still be normal).

3. **Lines 165 to 167, overlap with post 01.** The first paragraph of "Why the product can score
   this email" repeats post 01's section "Filling the table: the larger gain" almost point for
   point: no email holds both words, 0 of 17 and 0 of 7, both numerators 0, the formula decides
   nothing, the assumption replaces the empty count with a product of counts the data has.
   Post 01 already works exactly this case, with its own figure (`empty`) and the products 40/289
   and 2/49. The map gave post 02 one line here (heading 10). Fix: cut the paragraph to one or
   two sentences ("No training email holds both words, so the email's own cell is empty in both
   classes; the product scores it from counts the data does have, as [post 01] showed") and keep
   the second paragraph (the zero count, pointer to post 03).

4. **Marks for normal and spam differ from post 03 and from week 4.** In this post's `answer`
   figure the accent fill is normal and muted is spam. In post 03's `bars` figure the accent is
   spam (after smoothing) and normal is a plain surface bar even where it wins (before
   smoothing); post 03's demo draws normal blue and spam orange. A reader going from 02 to 03
   sees the accent change class on the same kind of posterior bars. Separately, the `tally`
   figure uses a triangle for normal and a square for spam, while week 4 post 04 used the
   triangle for "yes" (played) and the square for "no"; here the Spam column says "yes" for
   spam, so the square now marks "yes". Fix: agree one mark per class for 02 and 03 (for example
   accent for spam in both, or accent for the winner in both, decided once), and either keep the
   triangle for the class the table marks "no" and say so in the caption, or note the change. The
   fix may belong in post 03 rather than here; the main session should pick one.

5. **Letters differ from post 01.** Post 01 indexes the features with $j$ ($X_j$,
   $\prod_{j=1}^{n} P(X_j \mid Y)$, also in What to remember). This post indexes them with $i$
   ($X_i$, $\prod_{i=1}^{n}$, lines 30 and 39) and uses $j$ for the classes ($y_j$, line 23). The
   same product in two consecutive posts with two different indices, and $j$ meaning a feature in
   one and a class in the other. The slide uses $i$ for features and $j$ for classes, as this post
   does. Fix: change post 01 to $i$ for features (its Bayes statement keeps $j$ for the events),
   or, if post 01 stays, use $j$ for features here and another letter for the classes.

## Suggestions

6. **The shorter notation $P(y_k \mid X)$ loses little.** "$X$ for all the features together" is
   said in words (line 17) and agrees with post 01's "$P(X)$ for the features $X$". The one thing
   lost from slide 11 is the denominator written as a sum: line 23 says "added over every class
   $y_j$", and $y_j$ then appears in no formula. Fix: add one display line,
   $P(X) = \sum_j P(y_j)\,P(X \mid y_j)$. The slide's second form (product in numerator and
   denominator together) is already in post 01 and in the `derive` figure, so nothing else is
   missing.

7. **The two-half table loses nothing of substance against the planned email tiles,** since the
   `tally` figure carries the picture of counting (one mark per email in its cell). At 320 wide,
   though, the four columns render as one even table with no divider and the headers read
   "WORD SPAM WORD SPAM", which invites reading a line as one email with two words; the prose
   below has to undo that. Fix: headers that say which emails each half holds ("Emails 1 to 12",
   "Emails 13 to 24", or "Word (1-12)" and "Word (13-24)"), so the layout explains itself.

8. **Answer 2, a coincidence that looks like a slip.** The spam posterior of Dear Money is 51/72,
   which simplifies to 17/24, the same fraction as the prior $P(N)$. A reader will suspect a
   copy error. Fix: write "$\frac{51}{72} = \frac{17}{24} \approx 0.708$ (the same fraction as
   $P(N)$, by coincidence)".

9. **Lines 158 to 163, overlap with week 4 post 04.** The `answer` figure and its caption
   ("Dividing stretches both bars by the same factor, so normal stays the longer one") restate
   week 4 post 04's `numerators` figure almost word for word ("Dividing makes both parts larger
   by the same factor, so the yes part stays the longer one"), and line 163 restates its
   conclusion with a link. The two bars 0.892 and 0.108 were asked for, so keep the figure, but
   let the caption state the result (normal 0.892, spam 0.108) and leave the "same factor" lesson
   to the link.

10. **Line 192, overlap with week 4 post 04 and a missing link.** "None of the 14 days had this
    weather ... So the table of whole combinations has no data for today" re-argues week 4 post
    04's grid point (its `combos` figure marks today's empty cell and says "No past day was both
    sunny and hot") without linking that grid; the map asked for one line linking week 4's grid
    and post 01's section. Also "only the product ... can score it" overstates. Fix: "Today falls
    in an empty cell of [the grid of combinations](week-04/04 link), as "Dear Friend" did in
    [post 01](link); the product can still score it."

11. **Term differs from post 03.** This post calls $P(D \mid N)P(F \mid N)P(N)$ the "normal
    numerator" (lines 145, 163, answer 4 "both numerators"); post 03 names the same thing the
    "normal term" and "spam term" and uses that throughout. Fix: add "(post 03 calls these the
    normal term and the spam term)" once, or use one name in both.

12. **Line 79, letters met earlier with other meanings.** The note says $S$ is not week 2's sample
    space. In week 4 post 04, which this post links six times and which the practice section
    returns to, $S$ was "sunny", $N$ "did not play" and $Y$ "he played". Fix: "Here $S$ is the
    class spam and $N$ the class normal, not week 2's sample space or week 4's sunny and did not
    play."

13. **Two terms without a link.** "the multiplication rule" (line 94) and "the sample space
    shrinks" (line 119). Fix: link `week-03/02-the-multiplication-rule` and
    `week-02/05-experiments-sample-spaces-and-events` (or `week-03/01-conditional-probability`).

14. **`derive` caption (line 87).** "the changed part underlined in each", but panel 1 has nothing
    underlined. Fix: "in panels 2 to 4".

15. **Lines 107 to 115, small overlap.** Week 4 post 04 already gives the same database reading
    ("a `GROUP BY` on weather and play followed by one division"). The SQL here is correct and
    short; consider linking week 4's line rather than presenting it as new.

## By section

- A. Facts: one false statement (finding 1) and one unstated model change (finding 2); every
  number, figure count and bar is right.
- B. Missing: nothing. Both kept questions (00:15:37, 00:27:01) are answered, the three class
  answers are woven in as reader prompts, MAP and argmax are defined, play tennis is worked under
  Answers with day 13 explained.
- C. Order of terms: clean apart from finding 13.
- D. The reader: findings 2, 7, 8, 12.
- E. Site rules: clean. Four front matter fields, tokens only in figures, no text block, no
  lecture, exam or name mentions, every link uses a listed file name.
- F. Overlap: findings 3, 9, 10, 15. The rest (where data comes in, the four steps, the
  denominator by total probability) is reminder plus link at the right length.

## Unsure

- Whether finding 2's sentence belongs here or in post 01 (post 01 could say that later posts
  count words instead of yes or no).
- Which post should change for findings 4 and 5; I lean to changing post 01's index and agreeing
  the accent in post 03.
- Week 4 post 04's first figure (`days`) lists the 14 outlooks in a different order from days 1
  to 14 here (week 4 starts sunny no, overcast yes; here rainy no, rainy no). The counts and the
  `combos` grid agree, and week 4 only claims "the same counts by weather", so I did not list it.
- Prose is about 2,390 words, inside the brief's range.

## Fixes applied

1. Applied. The sentence now reads: apart from Lunch, never seen in spam, no word settles the class on its own.
2. Applied as directed, in "The six probabilities": the classifier here gives a factor only to each word the email holds; with the yes-or-no features of post 01 (linked to its section "Counting the numbers to learn") each absent word adds a factor, such as P(no Lunch | N) = 14/17, and the email comes out normal with posterior 0.937. Recomputed: normal 1120/14739 = 0.07599, spam 1/196 = 0.00510, posterior 219520/234259 = 0.9371.
3. Not applied in this post. Post 01 has been cut to one paragraph that links here, so this section keeps its heading and its working. Checked that the two agree: both say the direct count is 0 in both classes and the product of one count per word scores the email. Only the trailing "here on real counts" was cut.
4. Not applied, on instruction: this post's marks for normal and spam are the reference, and posts 03 and 04 are being changed to match.
5. Applied: features now use post 01's letter, $X_j$ and $\prod_{j=1}^{n}$, in both displays. The classes keep $y_k$; the sum over classes uses $y$ (see 6), so $j$ no longer means a class.
6. Applied, with the new letter: $P(X) = \sum_{y} P(y)\,P(X \mid y)$ added as a display line after "added over every class $y$".
7. Applied: headers "Emails 1 to 12" and "Emails 13 to 24"; the sentence explaining the two halves is shortened.
8. Applied: answer 2 gives 51/72 = 17/24 and notes the coincidence with P(N).
9. Applied: the `answer` caption states the result (normal 0.892, spam 0.108); the "same factor" lesson is left to week 4. The paragraph after it is shortened and its last sentence dropped. While checking at 320, the geometry script flagged the bars as slightly out of proportion; the widths were set to the exact values (2.38, 178.34, 21.66 on the 200-unit scale) and the check then passed.
10. Applied: the practice paragraph links week 4's grid of combinations and post 01's section "Filling the table: the larger gain", and says the product "can still" score today, not "only the product".
11. Applied: "the normal term" and "the spam term" are named where the two numerators are computed and used in the next paragraph; the denominator paragraph says each term is the numerator of one posterior.
12. Applied, verified against week 4 post 04 (S sunny, Y played, N did not play).
13. Applied: links to week-03/02-the-multiplication-rule and week-03/01-conditional-probability.
14. Applied: caption says "underlined in panels 2 to 4", and the lead-in says "each panel after the first".
15. Not applied. The topic map asks for this callback to week 1's `GROUP BY`, and the lines here add what week 4 does not (the map from word and class to a count, training as building it). A link to week 4 would add words for little gain.

Checks after the fixes: figure-check has no "!" lines; plain-writing check hits only the heading and test questions; the in-browser geometry check passes at 375 and 320 in light and dark, with no sideways scroll and no display formula or table overflowing; every link and anchor in the post resolves on the dev server. `npm test`: 26 of 27 pass, run twice; the build test stops on week-03/02-the-multiplication-rule.md (a figure "chain" with no code block), a week 3 post being written now. Prose length unchanged (2,866 words, links and display maths left out).
