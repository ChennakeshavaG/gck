# Check: 09-bias-variance-and-overfitting.md

Checked against transcript 01:59:44 to 02:09:40, R slides 73 to 79, the topic map's section 09,
"Shared terms", `terms.md`, and week-05/01 (for overlap). Every worked number was recomputed with
exact least squares (fractions) and a rerun of the gradient descent; the figure paths were parsed and
read back into sizes and prices.

## What was recomputed and agrees

- Least squares fits on the six houses, scored on the five new ones (RMSE, train / test):
  degree 1: 5.542 / 6.033; 2: 2.973 / 3.742; 3: 2.220 / 4.426; 4: 1.517 / 5.952; 5: 0 / 7.600.
  The table (lines 81 to 87), the `fits`, `new` and `curves` figures, line 48, line 49, line 458
  and answers 2 and 5 all match.
- Degree 5 misses the new house of size 5.5 by 12.18 (82.18 against 70): "12 off" is right.
- The curves drawn in `fits` and `new` are the fitted polynomials (within 0.5 lakh at the far ends,
  0.1 elsewhere). The `data` dots are the six houses.
- The demo fits with centred sizes (x - 3.5); that gives the same fits and the same five errors per
  degree as above. At degree 5 the dotted miss at 5.5 is the longest, as line 107 implies.
- Answer 5: with the rounded predictions the squares add to 69.3, mean 13.87, root 3.72 (exact 3.74).
- `resample`: the three lines give 57.0, 56.6, 56.6 at size 3.5 against the pattern's 61.5 (4.5 to
  4.9 too low), and 78.1, 76.6, 79.5 at size 5.5 (2.9 apart). The three degree 5 curves give 82.2,
  66.4, 79.4 at 5.5 (15.8 apart). "5 too low", "3 apart" and "16 apart" hold for the drawn sets.
- `more`: the root mean square distance of each drawn curve from the pattern over sizes 1 to 6 is
  4.30, 2.54 and 0.80; the exact degree 5 fit on the six houses gives 4.33. Dot counts are 6, 15, 100.
- `stop`: rerunning gradient descent (degree 5, sizes rescaled to -1 to 1, start at 0, learning rate
  0.3, gradient (1/n) X^T (X theta - y), the cost of week-03/10 with its 1/(2n)) gives the lowest
  validation error 5.376 at iteration 194, training 1.279 and validation 6.032 at iteration 2,000,
  and 0 / 7.600 at iteration 100,000. Lines 452 and 454 and the figure's path match the run.
- `learning`: a simulation (sizes uniform on 1 to 6, the stated pattern and noise, 200 draws per
  size) gives degree 1 errors near 4.8 to 5.0 at 80 houses and degree 5 errors near 2.9 to 3.0
  (training) and 3.2 to 3.3 (validation). The figure's end values (4.7; 3.0 and 3.2) are plausible.

## Wrong or loose facts

1. **Lines 39, 96, 445, 452, 454: one set of five houses is both the test set and the validation
   set.** Line 39 names the five new houses a test set (link to week-02/06). Line 96 then uses them
   to choose the degree, and line 445 uses them as "the validation set" to choose the stopping
   iteration. `terms.md` (validation set: "rows held back to choose settings, so the test set stays
   untouched") and week-02/06 say rows used to choose a setting are a validation set, and the test
   set is kept out of every choice. As written, the post teaches choosing on the test set, and line
   454 compares 3.7 and 5.4, both of which were picked on those same rows. Smallest fix: one
   sentence after line 96: "Rows used to choose the degree act as a validation set; a final score
   needs rows that took no part in any choice." Optionally call the five houses "new houses"
   throughout and drop "test set" at line 39.
2. **Line 57: the noise is not "2 to 4 lakhs".** The six training houses are 2 to 4 off the pattern
   (-2, 4, 3, -4, 3, 4), but the new houses are -1.5, -3.5, 4.5, 2.5, -3.5 off it, and the 15 and 100
   houses in `more` run from 1.5 to 4.5. Fix: "by 1.5 to 4.5 lakhs at random".
3. **Line 64: "about 5 lakhs too low" is the drawn sets, not the bias.** Bias is defined in the same
   line as the average over many training sets. With sizes 1 to 6, the average line passes through
   the mean of the pattern values at x = 3.5, 55.7, so the average miss at 3.5 is 5.8. The three
   drawn sets happen to give 4.5 to 4.9. Fix: "about 6 lakhs too low on average" (and the figure
   label "5 too low" can stay, since it describes the three drawn lines), or "5 to 6 lakhs".
4. **`darts` figure (lines 659 to 695): the overfit board does not show low bias.** The mean of its
   five crosses sits 12.7 units above the centre, the same distance as the "both wrong" board's mean
   (12.8). The underfit board's mean is 21.9 off; the aim board's 3.5. So the two high variance boards
   show the same bias, and the reader cannot see "right on average" (line 75). Fix: move the overfit
   crosses so their mean is near the centre, for example spread them on both sides (two below, two
   above, one to the side).
5. **`learning` figure (lines 898 to 941): the degree 1 curves cross.** The validation curve dips
   below the training curve at about 40 houses and again from 60 to 80 (validation 4.71 against
   training 4.77 at 80). On average over draws the validation error stays above the training error
   at every size and the gap only shrinks; a crossing comes from a single random draw and reads as an
   error. Fix: average the curves over many draws (or nudge the validation curve to stay just above),
   keeping "both 4.7" as the end label.
6. **Line 452: "the gap between them is still small".** At iteration 194 the gap is 5.4 - 1.6 = 3.7;
   at iteration 2,000 it is 4.7, and in the first iterations it is under 1. "Still small" does not
   match the figure. Fix: "and the gap between them has not yet widened".
7. **Lines 94 and 441: "can only fall" / "always gives a lower training error".** The training error
   never rises with the degree, but it can stay the same (week-04/08 line 424 shows degree 4 equal to
   degree 3). Fix: "never rises" at line 94, "never a higher training error" at line 441.

## Not said, or missing

8. **Lines 428 to 435: the post does not say the learning curves are computed.** The reader is not
   told that these curves come from training sets drawn from the made-up pattern with noise, and
   could take them for measured data. Fix: add to line 428: "The curves below are computed: training
   sets of each size are drawn from the pattern of the houses, with the same noise, and each model is
   scored on a large validation set drawn the same way." (Adjust to how they were made: one draw or an
   average.)
9. **Line 445: the early stopping run is described, but not pinned.** It states the degree, the
   rescaling, the learning rate and the start, which marks it as a computed run (good). The step also
   depends on the cost's factor: with the 1/(2n) of week-03/10 the lowest point is iteration 194; with
   a 1/n cost it would be iteration 96. Fix (optional): "minimising the cost $J(\theta)$ of [The cost
   function](...week-03/10...)".
10. **02:03:41, the x cubed example is not in the post.** The lecture says that if the target is $x^3$,
   a model with only $x^2$ should be tried ("stop the model there"); R slide 77's ink labels the two
   learning curves $x^2$ and $x^3$. The post leaves this out and, at line 441, says the opposite and
   correct thing: the order should not go below what the pattern needs. Fitting $x^2$ to a cubic
   pattern underfits, so the post's version is right as general knowledge. No change needed if the
   owner accepts line 441 as the correction; it is not on the map's Corrections list, so the owner
   should know.
11. Everything else in the range is present: which fit to aim for (02:00:26, line 20), retraining
   after a small change (02:00:30, line 51), the just-right rule (line 53), "fits perfectly, at a
   cost" and $J \approx 0$ (slide 74, line 37), the error chart and its reading (02:01:32, 02:02:36,
   lines 79 to 105), 15 against 100 samples (02:02:36, `more`), a high order model needs a large
   training set (02:03:41, line 426), the learning curves for a lower and a higher order model (slide
   77), come down a few orders (02:04:44, line 441), degree 300 (02:05:48, line 439), early stopping
   with "less complex" at the start (slide 79 ink, line 445), the student's answer on underfitting
   (02:06:50, line 458), regularization next (02:06:56, line 467). The exam questions after the close
   are left out, as the map says. All map headings are present.

## Overlap with week-05/01 (Regularization, and ridge regression)

12. **The bias and variance definitions are written out twice.** Week-05/01 lines 310 to 322 give a
   table of "bias term", "bias of a model" and "variance of a model" with the same definitions as post
   09 lines 64, 66 and 68, and line 322 repeats post 09 line 68 almost word for word ("the variance of
   statistics, the average squared distance from the mean, applied to the predictions..."). Week-05/01
   lines 9 to 22 also retell underfitting and overfitting at a degree slider, with "high bias, low
   variance" and "low bias, high variance", and a second degree slider demo. The words and numbers do
   not disagree (different data; week 5 uses MSE, post 09 RMSE, each stated). Post 09 owns these
   terms, so the trim belongs in week-05/01: keep its one-line reminder and link (its line 312) and its
   new point that regularization trades a little bias for less variance (line 322, second sentence);
   drop the table rows for bias and variance of a model and the restated definition.
13. Week-05/01 line 7 lists the three ways (more rows, 15 to 100; a simpler model; stopping early),
   which agrees with post 09.

## The reader, terms, trial lessons

14. **Line 428: "validation set" has a reminder but no link.** `terms.md` places it in week-02/06.
   Fix: link "validation set" to Judging a model, and the workflow.
15. **`resample` (line 59): the training houses are not drawn.** The caption says each degree 5 curve
   follows "its own houses", but no houses appear, so the reader cannot see why the curves differ.
   Fix: draw the six dots of each set in the bottom panel (small, muted), or say in the caption that
   the dots are left out.
16. **`more` (line 421): "off the pattern by 4.3" is not explained.** It is the root mean square
   distance from the dashed pattern over sizes 1 to 6. Fix: "typical distance from the pattern" in the
   caption, or "off the pattern by 4.3 on average" in the prose.
17. Trial lessons: one data set (six houses, five new ones) runs through the post; the data is drawn
   first; pictures come before the formula; RMSE and the table use one notation; no "week 3" or "last
   week". The degree table shows only results, but its inputs are the drawn houses. Prose 2,453 words
   by figure-check (within 2,800).

## Rules

18. No mention of the lecture, the instructor, the class or the slides; no names; no exam matter; no
   em or en dashes; no "not just X, it's Y"; the plain-writing check finds only the questions in "Test
   yourself". Figures use tokens only. The demo's hex colours follow the Atelier rule that canvas
   demos choose colours for the dark canvas. Links to unwritten posts are plain text, as intended.
