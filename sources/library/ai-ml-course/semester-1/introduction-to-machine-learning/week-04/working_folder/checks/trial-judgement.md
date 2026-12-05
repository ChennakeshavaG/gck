# Trial judgement: week 4 post 07, four versions

Judged 2026-12-05, without knowing who wrote which. Each post was read in full, every
number was recomputed with a script, both checkers were run, and each page was looked at
in the browser at 375 by 812 in light mode, with every figure screenshotted and the demo
tried by tapping the track and the buttons. Tables were also measured at 320 wide.

## Summary table

| Post | Wrong facts | Missing items | Term problems | Rule breaks | figure-check | Prose words | Figures | Demo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P | 0 wrong, 1 loose | 3 | 2 | 0 | no "!" lines; 6 "?" | 2,663 | 5 | works |
| Q | 0 wrong, 1 loose | 2 | 1 | 2 soft | no "!" lines; 4 "?" | 2,686 | 6 | works |
| R | 0 wrong, 2 loose | 0 | 1 | 0 | no "!" lines; 3 "?" | 3,122 | 8 | works |
| S | 0 wrong, 1 loose | 1 | 3 | 2 soft | no "!" lines; 6 "?" | 2,664 | 5 | works |

No post has an em dash or an en dash, a colour or size written directly in a figure, a
"not just X, it's Y" sentence, a console error, or sideways scroll at 375 or 320. The demos
write colours directly, as the approved week 2 posts do. The plain-writing checker reports
only "question in prose" hits: all are inside Test yourself, except one line each in Q and S.

## What was recomputed

- The six meals with line A (0.1462x - 0.8188): residuals 0.85, 2.03, 2.46, -4.05, 0.345,
  -1.64; absolute sum 11.37; MAE 1.89 to 1.90; squares add to 30.08 exactly, or 30.10 when
  the rounded residuals are squared (the figure week 3 uses); MSE 5.01 to 5.02; RMSE 2.24;
  total sum of squares 120; R-squared 0.75; explained sum 89.9; correlation 0.866.
- Lines through the point (74, 10): R-squared is 0 at slope 0 and at 0.2924, highest at
  0.1462, and -1.38 at slope -0.1. MAE is lowest at slope 0.16 (1.853).
- P's flats: residuals -1, 2, 0, 6, -2; sums 11 and 45; MAE 2.2, MSE 9, RMSE 3. With the
  miss of 6 changed to 12: MAE 3.4, RMSE 5.53.
- R's deliveries: the least squares line is exactly 1 + 2x; residuals 1, -2, 0, 2, -1;
  MAE 1.2, MSE 2, RMSE 1.414; total 50, explained 40, R-squared 0.8. The line 5x - 8 gives
  100 and R-squared -1. Slope 4 gives R-squared 0. MAE is lowest at slope 1.5, where it is 1.00.
  Model B: RMSE 2.68.
- S's flat line at 15: sum of squares 270, R-squared -1.25.
- Line B of week 3 (Q's scale figure): 1 - 42.48 / 120 = 0.65.
- Every Test yourself answer in all four posts.

All of these agree with the posts.

## Findings: P

Facts. Nothing wrong.

- Line 73, loose: "one wild prediction moves it little" about MAE. The post's own example
  at line 62 moves MAE from 2.2 to 3.4 when one miss doubles. "Moves it less than it moves
  RMSE" is what is meant.

Coverage. Every kept question is answered (lines 104, 350, 352). Missing:

- The question put in the lecture, whether the ratio is large or small for a good model, is
  never answered in so many words. The post says what the ratio is (line 113) and what
  R-squared 1 means (line 132), and leaves the reader to join them.
- The split of one point's distance, total = explained + residual (R slide 67), is given
  only for the sums (line 118), with no picture and no single-row example. "Unexplained
  variation" and "goodness of fit" are not named.
- No picture of two models with the same MAE and different RMSE. The point is made in one
  sentence with numbers (line 62).

Terms.

- "correlation $r$" (line 121) is used with no explanation and no link.
- "outlier" appears only in What to remember (line 360), with no reminder or link.
- Symbols match week 3. The sums are named $SS_{\text{residual}}$ and $SS_{\text{total}}$, as on the slide.

Rules. No breaks. No mention of the lecture, a person or a week number.

Checkers. figure-check: no "!" lines. "?" lines: five sections with no visual of their own
(Why a separate score, Root mean squared error, Which to use, Residual and total sums of
squares, Why the mean line is the baseline) and five full-contrast labels in `scores`.

The page.

- `scores`: a clean table of whole numbers. Easy to follow by hand.
- `shapes`: the best bars-and-squares figure of the four. The miss of 6 is highlighted in
  both panels, the MAE is a dashed line, and the RMSE is the side of the mean square.
- `sums`: every distance is labelled. The labels +0.35 and +2.03 sit close together but
  can be read.
- `scale`: clear. `tilts`: three small panels that show R-squared 0, 0.75 and -1.38 well.
- Demo: works. It has "flat" and "best" buttons and a note that changes ("the mean line",
  "best fit line", "worse than the mean line"), which is the most helpful of the four. Its
  residual lines are thin grey dashes and hard to see, and it does not draw the mean line.
- The flats are never drawn as points with a line. The reader sees only a table, so the
  first half of the post has no picture of what a residual is.
- The post changes data set half way (flats, then tips). The R-squared of the flats is
  never worked, and the three error scores of the tips are never given, so no one example
  runs through all four scores.

Prose. Correct and compact, but dense. Lines 13 and 30 each pack five or six ideas into one
paragraph.

## Findings: Q

Facts. Nothing wrong.

- `scored` figure, loose: the residual column shows a sum of 0, and the six rounded values
  printed above it add to -0.01. The squares are those of the rounded residuals (30.10,
  as in week 3; 30.08 exactly). The demo computes exactly, so at slope 0.15 it shows MAE
  1.88 where the post says 1.90. The post does not say why they differ.

Coverage. Every kept question is answered (lines 133, 148, 152 to 154), and the lecture's
"large or small" question is put to the reader and answered (lines 105 to 107). Missing:

- "Unexplained variation" and "goodness of fit" (R slide 67) are not named.
- "Reports often give several at once" (line 88) covers the three error scores only;
  R-squared is not included in that sentence.

Terms.

- "line B" is in the `scale` figure and nowhere in the prose. A reader who has forgotten
  week 3 cannot tell what it is.
- Good: correlation is explained in a clause (line 120), outlier and the majority-class
  baseline are linked, absolute value and square root get a one-line refresher.

Rules, soft.

- Line 105 is a question in the prose ("is the fraction large or small? Decide before
  reading on."). It is a real prompt, the lecture's own, but P and R manage without a
  question mark.
- "week 3" is named in the prose four times (lines 9, 57, 133, 152) and "as before" once.
  The approved week 2 example names the post and links it.

Checkers. figure-check: no "!" lines. "?" lines: two sections with no visual, two labels
of 21 characters in `scored`.

The page.

- `scored`: readable, but it has no bill, tip or predicted column, so the residuals cannot
  be recomputed from this page. The rows are numbered 1 to 6 with no heading.
- `barsquares`: clear, with meal 4 highlighted. It does not mark the MAE or the RMSE.
- `outlier`: clear, and the guess is asked before the figure.
- `sums`: clean, both panels on one scale, no labels on the distances.
- `scale`: a dot per line, five lines. Carries "below 0" well.
- `split`: the only picture in the four posts of one point's distance divided into the
  explained part and the residual. It teaches the idea in one look.
- Demo: works. Residuals are drawn in the accent colour and the mean line is dashed, so
  it reads well. "flatter" is the wrong word below slope 0, where it makes the line
  steeper. Steps of 0.01 cannot reach 0.1462, which the text allows for.

Prose. Plain and well ordered. Pictures come before formulas in every section. The table
of cost against score (line 15) is a good opening.

## Findings: R

Facts. Nothing wrong. Every number in the prose, figures, demo and answers was confirmed.

- Table at line 88, loose: "four times, under the root" for RMSE. A single miss does not
  simply count four times in the RMSE. "As in MSE, then the root is taken" would be exact.
- Line 131, loose: R-squared "can be compared between a model of delivery times and a
  model of house prices". True of the units; it needs "with care" or the plain statement
  that it has no unit.

Coverage. Nothing in the transcript range or the map is missing. It is the only post that
has all of R slide 67: explained and unexplained variation, the split with a worked row
($4 = 2 + 2$), the explained sum of squares and "goodness of fit". It also derives
$R^2 = 1 - \text{MSE} / \text{variance}$, which ties the fourth score to the first three.

Terms.

- "fitted by least squares" (line 11) has no reminder or link to week 3 post 10.
- Variance is explained as the average squared distance from the mean; terms.md says the
  standard deviation squared. Both are right, and week 3 post 10 gives both.

Rules. No breaks. No question in the prose (the prompts are written as statements), no
mention of the lecture, a person or a week number.

Checkers. figure-check: no "!" lines. "?" lines: two sections with no visual, eight
full-contrast labels in `two`. Prose is 3,122 words, about 600 over the owner's range.

The page.

- `fit`: the data, the line and five labelled residuals, before any formula. Whole numbers.
- `abs` and `sq`: one picture per score, each with its mean drawn in. Small and clear.
- `outlier`: same MAE, RMSE 1.41 against 2.68, with the guess asked first.
- `two`: both panels labelled with every distance; the sums 50 and 10 can be checked by eye.
- `scale`: simple and correct. `share`: a bar of 50 split 40 and 10; R-squared seen as a share.
- `tips`: brings week 3's meals back as a second example, with the reader asked to work
  the R-squared first.
- Demo: works. At slope 4 it shows R-squared 0.00 exactly, and at 1.5 MAE 1.00, as the
  text promises. "reset" returns to the fitted line; there is no button for the mean line.
- No figure is crowded or misleading.

Prose. The plainest of the four. Short paragraphs, each opening with its point. Every
worked number is a whole number until the square root, so the whole post can be followed
with pencil and paper, including the negative R-squared.

## Findings: S

Facts. Nothing wrong.

- Line 143, loose: "calling it the worst line needs a reason". Nothing earlier in the post
  calls the mean line the worst; the sentence answers a remark that only the lecture made.
- The demo comment says "steps of 0.005" while the buttons step 0.01. Harmless.

Coverage. Every kept question is answered (lines 114, 139, 143 to 145). Missing:

- "Goodness of fit" (R slide 67) is not named.

Terms.

- $y_i$ and $\hat{y}_i$ are used throughout, where week 3 and the other three posts use
  $y^{(i)}$. The brief asks for the symbols of week 3.
- "correlation" (line 110) and "outlier" (lines 51, 85) are used with no reminder or link.
- Good: the mean, variance and the majority-class baseline are reminded and linked.

Rules, soft.

- Line 97 is a question in the prose, the same prompt as in Q.
- "week 3" is named seven times (lines 15, 32, 44, 95, 114, 129, 143), mostly without a link.

Checkers. figure-check: no "!" lines. "?" lines: two sections with no visual, four labels
of 22 to 27 characters.

The page.

- `worked`: the most complete table (bill, tip, predicted, absolute, squared), so each row
  can be recomputed. It has no signed residual column, so the reader never sees the signs
  that the absolute value removes.
- `barsq`: the bars are unevenly spaced, and the dashed mean square sits at the far right
  with "MSE 5.02" and "side 2.24" floating above it. It needs a second look to read.
- `samemae`: correct, but the bars are small and half the figure is empty.
- `scale`: clear, with the flat line at 15 as the line below 0.
- `sums`: clear, but it comes one section after the R-squared formula and its numbers, so
  the idea is read before it is seen.
- The table in Which to use fits at 320, but its last column wraps to four lines.
- Demo: works. Steps of 0.005, three buttons, mean line drawn.

Prose. Plain and correct. It has the best single explanation of why training uses squares
(a smooth curve against a sharp corner, line 85). The R-squared section gives the formula
and the numbers first and the picture later.

## Ranking

1. **R.** One small data set of whole numbers runs from the first figure to the last score,
   so MAE, MSE, RMSE, both sums of squares, the explained share and a negative R-squared
   can all be worked by hand and checked against a picture. It has the most figures (eight),
   each showing one idea before its formula, nothing from the lecture or the slides is
   missing, and the prose is the plainest. Its cost is length: 3,122 words.
2. **Q.** The best pictures for R-squared after R: the split of one point's distance, the
   five-line scale, and a demo that reads well. Picture always comes before formula. It
   loses to R because the worked numbers are two-decimal values taken from week 3, and
   the table leaves out the inputs, so the reader has to trust the residuals.
3. **P.** The three error scores are taught well on whole numbers, with the best
   bars-and-squares figure and the most helpful demo. It falls behind because it uses two
   data sets and neither runs through all four scores, the flats are never drawn, five
   sections have no visual, and the paragraphs are dense.
4. **S.** Correct and complete in words, with the fullest worked table. It has the fewest
   teaching pictures for R-squared, shows the formula before the picture, has the most
   crowded figure, and changes the symbols from week 3.

The gap between first and second is moderate. On correctness, rules and prose the two are
close. The gap comes from the worked example: a month later the reader can rebuild R's
numbers from memory (residuals 1, -2, 0, 2, -1; sums 10 and 50; R-squared 0.8), and cannot
do that with 0.85, 2.03, 2.46, -4.05, 0.34 and -1.64. Second to third is small. Third to
fourth is small.

## What R still needs before it is published

1. Cut about 500 to 600 words to reach the owner's range. The easiest cuts: the four
   paragraphs of "Why a separate score" can be two; the mean line as "the prediction
   that takes no effort" is explained at lines 150 and 179; the software comparison (line 133) and the sentence after the scale repeat the
   "share removed" idea that the `share` figure already shows.
2. Fix the two loose statements: the RMSE cell of the table (line 88) and the claim about
   comparing R-squared across data sets (line 131). Line 99 ("built to say both") also
   promises more than R-squared gives.
3. Add a reminder and link for "least squares" at line 11 (week 3 post 10).
4. Take one idea from Q: a single figure of one point's distance split into the explained
   part and the residual. R gives this as a formula and "$4 = 2 + 2$" only.
5. Take one idea from P for the demo: a button that sets the mean line (slope 0), and a
   short note under the scores that names the state ("the mean line", "worse than the
   mean line"). Make the residual dashes thicker.
6. Lower the contrast of the labels in `two` (eight strong labels; the checker asks for
   fewer).
7. Owner's call: R teaches on a new data set (five deliveries) and brings the week 3 tips
   back only at the end. The other three posts reuse the tips throughout. The new data is
   why the numbers are easy, so the recommendation is to keep it.
8. Owner's call: the demo sits under a heading of its own, "All four scores as the line
   tilts", which is not in the topic map.
