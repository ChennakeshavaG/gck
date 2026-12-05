# Check: 03-multiple-regression-and-encoding-in-python.md

Checked against: writer brief (with "Decisions" and "What a trial of four writers showed"),
topic map section 03 and Shared terms, transcript 00:16:00 to 00:21:00, 00:49:30 to
01:04:00, 01:22:53 and 01:30:15 to 01:31:52, slides W 14 to 18, lab.md notebook 2 (cells 1
to 20, "Things done loosely or wrongly", "What the notebooks do not show"),
`lab/50_CompList.csv` read as text, terms.md, and webinar posts 01, 05 and 06 as now
finished. Links to unwritten posts turned into plain text were not reported, as asked.

## How the code was checked

scikit-learn and statsmodels are not installed on this machine, and nothing was downloaded.
The post's pipeline was rebuilt with NumPy (2.3.5, a copy already on disk) in
`/private/tmp/claude-502/-Users-keshava-13944--claude-spares-spare-9MTktF/cc4af1d9-b767-4881-913e-ad18afe55c10/scratchpad/w4w-03/check.py`:

- `train_test_split(test_size=0.2, random_state=0)` is `RandomState(0).permutation(50)`,
  first 10 as test rows (scikit-learn's ShuffleSplit). Test rows are file rows 3, 5, 11, 12,
  23, 28, 29, 32, 39, 42. Training row 2 is file row 36, which matches lab.md cell 17.
- Encoding fitted on the 40 training rows (all three states occur: California 16, Florida
  10, New York 14), `drop='first'` drops California, columns Florida, New York, R&D, Admin,
  Marketing.
- OLS by least squares, with standard errors, t and two-sided p from the t distribution.

The method is confirmed: the 4-feature fit (New York, three spends) reproduces the stored
statsmodels summary to every printed digit (const -3341.5216, se 3032.495, t -1.102, p
0.278; New York 271.1976, 1217.413, 0.223, 0.825; t 49.359, 42.095, 145.399; Cond. No.
1.48e+06). The 5-feature fit reproduces the stored scikit-learn intercept -3320.8799, the
five stored coefficients, and the training R-squared 0.999601.

Encoding before or after the split gives the same training matrix here, so the post's
corrected order (split, then `fit_transform` on training rows, `transform` on test rows)
leads to exactly the numbers it quotes in lines 122 to 129 and 145.

Every call and argument in the post is valid current usage: `OneHotEncoder(drop='first')`,
`ColumnTransformer(transformers=[('encoder', encoder, [3])], remainder='passthrough')`,
`fit_transform` / `transform`, `np.array(..., dtype=float)` on the object output (dense:
the density is far above the default `sparse_threshold` of 0.3), `LinearRegression`,
`coef_`, `intercept_`, `score`, `sm.add_constant` (prepends), `sm.OLS(y, X).fit()`,
`summary()`, `np.delete(arr, 1, axis=1)`. The line on `handle_unknown` (105) is right: the
default is `'error'`.

## Wrong facts

1. **Lines 202 to 225, figure `back` (497 to 531), caption 206: backward elimination does
   not match the post's own code.** The code in lines 157 to 163 fits five features (both
   state dummies). Its round 1 summary, computed as above, is: const -3320.88 (p 0.289),
   Florida -137.64 (se 1490.15, t -0.092, p 0.927), New York 220.57 (se 1351.20, t 0.163,
   p 0.871), R&D t 48.44, Admin t 41.41, Marketing t 140.74 (p 0.000 each). The post
   instead calls the stored 4-feature summary "round 1" (lines 206, 215, figure label
   "Round 1: four features"). Then:
   - Line 218 `np.delete(x_ols, 1, axis=1)` removes column 1, which in the post's array is
     **Florida**, while line 215 says New York goes.
   - Line 225 says dummy columns of one category "are kept or removed together", but the
     code removes one of them.
   - Line 223 says the procedure then stops. With Florida removed, round 2 still has New
     York at p 0.825, so it does not stop.

   Smallest fix (recommended, it matches W slide 18's per-predictor rule and puts the
   stored output in its true place): three rounds from the post's own code. Round 1: five
   features, Florida has the highest p (0.927), remove it with `np.delete(x_ols, 1,
   axis=1)`. Round 2: the result is **exactly the stored summary** (New York 0.825), so the
   figure `summary` and lines 172 to 183 become round 2's output with no need for line
   170's explanation; remove New York with `np.delete(x_round2, 1, axis=1)`. Round 3: the
   three spends, t 42.9 to 149.5, p 0.000, stop (intercept -3192.37, R&D 0.98699, Admin
   1.01491, Marketing 1.00859). Drop the "removed together" sentence, or keep it as a
   remark that some analysts judge a category's dummies as one group with a joint test.
   The round 1 and round 3 numbers above were computed by this check, not stored in the
   notebook; the owner should decide whether they may appear. Alternative fix: keep the
   "together" rule and write `np.delete(x_ols, [1, 2], axis=1)`; then the stored summary
   is the output of no round, and the post would need to say how a group of columns is
   judged (a joint F test), which it does not.

2. **Lines 155 and 170: "both libraries find the same coefficients", then a summary with
   different ones.** The coefficient table says intercept -3320.88; the summary just below
   says const -3341.5216. Line 170 explains this only afterwards, and only by pointing to a
   run the reader never sees. Fix 1 above removes the clash. If fix 1 is not taken, move
   line 170 above the `summary` figure.

3. **Line 194: "An estimate like 271 would turn up about 8 times in 10".** The p-value is
   the chance of an estimate **at least as far from 0** as 271, not one "like" 271. Fix:
   "An estimate at least as far from 0 as 271 would turn up about 8 times in 10".

## Missing content

4. **Line 145: the test score.** The post says the test-row score "was not run" and
   "should also be close to 1". Computed by this check with the post's code: test
   R-squared 0.9991 (training 0.9996). If the owner allows checker-computed numbers, give
   it; otherwise keep the line but cut "for this page" (see 9).

5. **The summary, top block (line 179).** The map asks for the summary "with each number
   labelled". Missing: `F-statistic` 2.194e+04 with `Prob (F-statistic)` 6.01e-59 (do the
   features together predict anything), `Df Residuals` 35 (40 rows minus 5 fitted numbers)
   and `Df Model` 4, `Durbin-Watson` 2.171 (about 2: neighbouring residuals unrelated).
   Lines 183 names the residual checks only as a group; Skew -2.811 and Kurtosis 19.654
   against normal 0 and 3 are the numbers that show it. One sentence each, from lab.md
   lines 993 to 1011.

6. **The confidence interval columns** are described in line 177 but not in figure
   `summary`. Small fix: the caption can say they are shown in figure `interval`.

## Order of terms and agreement with other posts

7. **Line 234: stepwise regression.** Post 03 equates stepwise regression with
   bidirectional elimination. Post 05 (line 200) says stepwise regression "adds or removes
   one feature at a time, and backward elimination is one form of it", and links here.
   Both usages exist; the two posts should use one. Smallest fix: in line 234 write
   "Bidirectional elimination | Forward selection with a backward check after each
   addition" and add under the table "All three one-at-a-time methods are called stepwise
   regression", which agrees with post 05.

8. **Line 239: regularization and overfitting** are terms of week 2 (terms.md: week-02/06
   and week-02/05). Line 239 explains regularization again in full and uses "overfitting"
   without a reminder. Fix: one-line reminder with a link to week-02/06 for
   regularization; the Ridge and Lasso sentences are short and point to post 05, which
   owns them, so they are fine.

   Checked and fine: read_csv, iloc, train_test_split, fit and score get one line each and
   a link to post 01 (lines 15, 37, 46, 145), and agree with it (10 of 50 rows,
   `random_state` fixes which, score is R-squared). Post 06 uses
   `OneHotEncoder(handle_unknown="ignore")` inside a pipeline, which agrees with line 105.
   Post 03 does not explain `Pipeline`.

## The reader

9. **"stored" and "for this page"** (lines 120, 145, 170, 206, 223). The reader is never
   told what a stored output is, and "was not run for this page" talks about the post
   itself. Line 170 also names "the session". Fix: "The output, rounded:" (120); "On the
   training rows the score is 0.9996" (145); line 170 goes with fix 1; caption 206 and line
   223 follow fix 1.

10. **Line 183: condition number.** Used without saying what it is. One clause: "a measure
    of how much a small change in the data can swing the coefficients; above about 1,000
    it is a warning".

11. **Line 177: confidence interval** as "a range the true coefficient probably lies in" is
    loose (the 95 percent belongs to the method, not to one interval). Acceptable at this
    level; a stricter wording is "a range built so that 95 times in 100 it contains the
    true coefficient".

## Trial lessons and rules

12. **Length.** figure-check: `prose: 2997 words` against the aim of 2,800 or less on that
    line. Cuts that lose nothing: line 15 repeats line 13's point; line 61's last sentence
    on cleaning can be one clause; line 237's first sentence.

13. **One whole-number data set.** The post uses the 50 companies throughout, with figures
    in thousands; the decimals come from the stored outputs and cannot be avoided in a lab
    post. No change asked.

14. **Rules otherwise clean.** No em or en dashes, no names, no "not just X" family, no
    questions outside Test yourself (the two plain-writing hits, lines 253 and 254, are in
    Test yourself). Figures use tokens only (`stroke-width: 2` in `interval` is also used
    in approved week 3 posts). figure-check has only "?" lines: five labels over 16
    characters and no visual in "Other ways to choose features" (it has a table).

## Verified and correct

- Line 26: 34 rows within 1 of the sum of the spends, 16 off by whole thousands, largest
  19,000.
- Figure `table`: the four rows in thousands match the CSV; 165 + 137 + 472 = 774.
- Coefficient table (122 to 129) and line 131: match lab.md cells 13 and 14 and the
  recomputed fit.
- Figure `terms`: row 1 parts 162.99, 139.05, 476.02, 0.22, intercept -3.32, sum 774.96
  (775.0), actual 774.03. Bar widths to scale. Row 1 is a training row.
- Figure `summary`, line 177 (271.1976 / 1217.413 = 0.2228), figure `interval` (-2200.283
  to 2742.678; 0.945 to 1.026; positions to scale), figure `back` bar for 0.825 to scale.
- Lines 99, 107, figure `route`: sorted categories, California dropped, encoded columns
  first, row codes `0, 1` / `0, 0` / `1, 0`.
- Line 70: adding 100 to the intercept and taking 100 off each of the three state
  coefficients leaves every prediction unchanged. Line 237: 2^10 - 1 = 1,023.
- Test yourself answers 1 to 4 are right (358.21 in answer 2).
- Coverage: the MLR formula and multicollinearity (00:18:32, W 14), the goal (W 15), the
  metrics, adjusted R-squared and stepwise (W 16), the five build types (W 17), the five
  steps (W 18), the OLS question and residual (00:54:52, 00:59:50), both summary notes
  (01:00:51), the king and queen and student marks examples, the "why not in simple
  regression" and "just cleaning" questions (00:55 to 00:59, with the correct answer), the
  regularization remark with the ridge or lasso correction (01:22:53), and the phone
  numbers and addresses example (01:30:39).
