# Check: 01-simple-linear-regression-in-python.md

Checked against: writer brief, topic map section 01 and Shared terms, transcript 00:13:00 to
00:18:32 and 00:26:00 to 00:42:06 (and 01:35:58), slides W 4 to 13, lab.md notebook 1
(cells 1 to 16, "Things done loosely or wrongly", "What the notebooks do not show"),
`lab/Salary_year.csv` read as text, terms.md. Links to unwritten posts turned into plain
text were not reported, as asked.

## What was verified and is correct

Recomputed with a script from the 30 rows of the CSV and the stored arrays (cells 14, 15):

- Test rows: the stored `y_test` maps to file rows 2, 10, 11, 13, 17, 22, 24, 26, 27, 28
  (1.3, 3.9, 4.0 at 55794, 4.1, 5.2, 6.8, 7.3, 8.0, 8.2, 8.5). The filled cells of figure
  `split` are exactly these ten positions.
- Fit on the other 20 rows: slope 5994.3184, intercept 34636.7274, training R-squared
  0.896323 (so the 0.8963 under the post's reworded `print` is right).
- Misses (actual minus prediction) in the table, line 245 to 254: all ten correct, signs
  included.
- MSE 4,827,816.09; RMSE 2,197.23 (post 2,197); MAE 1,564.74 (post 1,565); test R-squared
  0.9761 (post 0.98). Prediction for 7 years 76,596.956; for 5 years 64,608.3 (answer 2).
  `test_size=1/3` on 30 rows gives 10 test rows. 14 rows lie below 4.5 years, 4 of them in
  the test set (line 275).
- Figures: every dot of `data` (30), `fit` (20 training rows) and `test` (10 test rows)
  sits at the right place for its CSV row (within 0.15 units). The fitted line, the slope
  step (+5,994 over 1 year), the two marked misses in `test`, the bar heights in `miss`
  and its RMSE and MAE lines all match the numbers.
- Demo: ported to Node and run. Its seeds are its own, and line 279 says so. With 10 test
  rows, seeds 0 to 20 give test R-squared 0.64 to 0.99 (line 470 correct). With 6 test
  rows, seed 3 gives -1.745, and its six test salaries are 56,642 to 67,000 (line 470
  correct). The generator cannot overflow (largest product below 2^53).
- Corrections from the map are all in place: the held-back rows are test rows; salary is
  the target; `random_state` fixes which rows fall in each part. lab.md's loose points are
  shown correctly without comment: R-squared labelled as R-squared, not "Variance score";
  `y_train_pred` instead of `x_pred`; `x_new` instead of overwriting `x`; the training
  score said to be the wrong one to judge by.
- No em or en dashes (the minus signs in the table are U+2212). No mention of the lecture,
  the instructor, the class or slides; no names; no question in the prose outside
  "Test yourself".
- Cross-validation gets one sentence and a link to post 06 (line 472); baselines are not
  explained. No overlap with post 06 at length.

## Wrong or inexact facts

1. **Line 213.** "The test plot changes only the first line, to `plt.scatter(x_test, ...)`"
   is not exact: the notebook's test cell also changes the title, to "Salary vs Experience
   (Test Dataset)" (lab.md cell 12). Fix: "changes the first line, to ..., and the title".
2. **Line 272.** "It is below the RMSE because squaring gives the one miss of 5,203 more
   weight" suggests MAE is below RMSE only because of that miss. The RMSE is never below
   the MAE, for any set of misses; the large miss is why the gap is wide here. Fix: "The
   RMSE is never below the MAE; here it is well above it because squaring gives the one
   miss of 5,203 more weight."

## Missing content

3. **Slide W 5, the advertising example (line 20).** The post describes it in one clause
   but leaves out its numbers: five years of advertising spend and sales (\$90 to \$1000,
   \$120 to \$1300, \$150 to \$1800, \$100 to \$1200, \$130 to \$1380) and \$200 to
   predict. The owner wants nothing left out. Fix: a two-column table of the six rows, or
   the figures in the sentence.
4. **Slide W 4 (line 20).** Two points are missing: regression shows how the target
   changes with one feature "when other independent variables are held fixed", and it is
   used for time series modelling. (The slide's "causal-effect relationship" is rightly
   not repeated: regression alone shows association, not cause. A half sentence saying so
   would be correct and useful, but is optional.) Fix: add both to the sentence on uses.
5. **00:30:39, the form $y = b_0 + b_1 x$.** The session writes the line a third way; the
   post (line 49) lists $Y = aX + b$ and $y = a_0 + a_1 x + \varepsilon$ only. Fix: add
   "or $y = b_0 + b_1 x$" to that sentence.
6. **00:32:43, 80 percent for training.** Said first and then replaced by the notebook's
   one third. A common share is 80 to 20 (`test_size=0.2`, which answer 3 uses). Optional:
   one clause at line 128 that 0.2 is also common.

## The reader

7. **Line 49.** $Y = aX + b$ is given without saying which letter is the slope. With week
   3's $\theta_0$ first, a reader can take $a$ for the intercept. Fix: "as $Y = aX + b$,
   with $a$ the slope and $b$ the intercept".
8. **Line 184.** R-squared is described from 1 down to 0 only; line 470 then shows
   $-1.75$. Line 470 explains the case, but the definition should allow it (lab.md, "A few
   terms"). Fix: add "and below 0 is worse than the mean".
9. **Line 279.** The demo opens at seed 0 with a test R-squared of 0.71 and different test
   rows from figure `split`, right after the post's 0.98 for seed 0. The post says the
   rows differ but not that the score will too. Fix: "... because its random numbers are
   its own, so its scores differ too."
10. **Lines 13, 215, 238, 275.** The edge of the scattered part moves between "below 4
    years" (caption line 13, `fit` aria label) and "below 4.5 years" (lines 217, 238, 275).
    The rows at 4.0, 4.0 and 4.1 are counted among the 14 "scattered rows" at line 275.
    Fix: say "below 4.5 years" in the caption at line 13 too.
11. **Line 151, "residual".** terms.md gives residual as explained in week-03/10 (the cost
    function). The post defines it again with no link. Fix: link the word to
    `week-03/10-the-cost-function/`.
12. **Line 20, "supervised learning".** terms.md gives it as explained in
    `week-01/04-kinds-of-learning`; the post links `week-01/05-supervised-learning`. Both
    exist; the brief asks for the post that first explains the term. Fix: link 04, or keep
    05 if the owner prefers the regression post.
13. **Line 64, optional.** `!pip install` runs pip in a shell, which may install into a
    different Python from the notebook's. The current advice in Jupyter is `%pip install
    scikit-learn`, which installs into the running kernel. Fix, if wanted: one clause.

## The trial's lessons

14. **Length.** figure-check gives `prose: 2906 words` against the aim of 2,800 or less.
    About 110 words to cut. The table of eight types and the "Every call" list are the
    places with repeats (the list restates what each call section already says).
15. **Formula before picture, line 45.** $h_\theta(x) = \theta_0 + \theta_1 x$ comes before
    any drawn line: the only figure above it (`data`) shows dots. The fitted line is drawn
    first at line 136. Fix: point the formula at the line drawn under "Fitting the model",
    or move the formula paragraph there.
16. One data set runs through the post (the real 30 rows; the brief for this check allows
    it), worked tables show their inputs, and $\hat{y}$ follows week 3. No departure.

## Rules and checks

17. figure-check "?" lines: in `steps`, three labels are over 16 characters ("1  Prepare
    the data", "4  Plot training rows", "5  Plot test rows") and all five step titles are
    full contrast. Seven sections have no visual of their own, most of them short code
    sections; no fix needed beyond the owner's taste.
18. Line 217, "a report that asks only for numbers can leave plots out", answers the
    question at 01:35:58, which was about the assignment. It is worded generally and does
    not name the assignment; acceptable, noted only so the owner can judge.
19. The demo writes colours and fonts directly (`'#e6e6ee'`, `'15px monospace'`). The
    writer's brief says tokens only, but the Atelier (`04-blocks.md`, line 73) and the
    visuals skill (line 304) say canvas demos choose their own colours for the dark
    canvas, and other demos do the same. Not counted as a finding.
20. plain-writing check: two "question in prose" hits, both inside "Test yourself"
    (allowed); one overused word at line 167.
