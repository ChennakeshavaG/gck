# Check: 06-what-the-session-did-not-reach.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach.md` (719 lines, read in full with all nine figures).
Sources: transcript 01:23:22 to 01:24:37 and 01:34:38 to 01:35:58 (plus 01:16 to 01:21 and 01:32 to 01:34 for context), lab.md "What the notebooks do not show", topic map section 06, terms.md, week-05/02 and webinar 05 as now finished.

## What was recomputed and is correct

Every worked number was recomputed by hand and by script.

- Data: 12 rows, sales 8, 10, 12, 21, 27, 30, 22, 14, 11, 7, 4, 2. Weather 8 clear, 3 rain, 1 blank; temp and weather 11 of 12 filled; door minimum -2; sales range 2 to 30. 2026-11-06 is a Friday, so `dayofweek` 4 and 5 is right.
- Box plot fences of `door` (L29): with the median-of-halves quartiles that week-03/04 uses, Q1 = 3.5, Q3 = 9, fences -4.75 and 17.25, "near -5 and 17", every value inside. Right.
- Stuck-sensor code (L57 to L60): run ids 1,2,3,3,3,3,4,...; four rows in run 3; with -2 that empties 5 cells. Right.
- Training mean 144 / 8 = 18; test mean 6. Training-mean misses 7, 11, 14, 16, sum 48, MAE 12. Persistence guesses 14, 11, 7, 4, misses 3, 4, 3, 2, sum 12, MAE 3. Right in the `base` figure and in the prose.
- R-squared: SS around the test mean 25 + 1 + 4 + 16 = 46; squared misses 622 and 38; 1 - 622/46 = -12.52, 1 - 38/46 = 0.174. Right. "0 at best for the training mean" is right (any constant c gives SSE = SS_tot + n(c - mean)^2).
- Fill values: training temps sum 196 / 7 = 28; all eleven 286 / 11 = 26. Right.
- Persistence misses by hour: +2, +2, +9, +6, +3, -8, -8, -3, -4, -3, -2. Rush (17 to 19): mean +6, MAE 6. Other eight: mean -24/8 = -3, MAE 32/8 = 4. All eleven: MAE 50/11 = 4.55, mean -6/11 = -0.55 ("about 4.5" and "about -0.5"). Right in the `group` figure and the prose.
- Hour on a circle: 0 -> (0, 1), 6 -> (1, 0), 23 -> (-0.259, 0.966). Right, and the `clock` figure places 23 at (137.1, 107.7), which matches.
- `split` figure: every dot, ring and the mean line at y = 80.8 match the data on its scale (4.4 units per item). Bars of `group` match at 5 units per item.
- Test yourself 1: mean 8; misses 6 and 2, MAE 4; persistence guesses 12 then 14, misses 2 and 4, MAE 3; SS_tot 8, SSE 40, R-squared -4. Right.
- Code calls checked against current pandas and scikit-learn: `read_csv(parse_dates=...)`, `isna().sum()`, `value_counts(dropna=False)`, `shift`, `cumsum`, `groupby(...).transform("size")`, `.loc` assignment of `np.nan`, `.dt.hour`, `.dt.dayofweek`, `between` (inclusive both ends by default), `Pipeline` as a list of (name, object) pairs, `SimpleImputer(strategy="median" / "most_frequent")`, `StandardScaler`, `OneHotEncoder(handle_unknown="ignore")`, `ColumnTransformer` with default `remainder="drop"`, `Ridge(alpha=1.0)`, `mean_absolute_error(y_true, y_pred)`, `DummyRegressor(strategy="mean")`, `GridSearchCV(estimator, param_grid, cv=..., scoring="neg_mean_absolute_error")`, `"ridge__alpha"`, `best_params_`, `KFold(n_splits=5, shuffle=True, random_state=0)`, `TimeSeriesSplit(n_splits=5)`, `RidgeCV(alphas=..., cv=5)`. All valid with correct arguments, apart from the points below.
- No output is invented. The only numbers given for code are the 12 and 3 (L102), which are the hand-worked figures; everything else is described.
- The assignment is not named or described, and none of its data appears. (The headings follow the order of the assignment's questions as read out at 01:32 to 01:34, which is how the map planned the post; the data set and every answer are the post's own. The assignment's data set is not in the sources, so I could not check how close the shop example sits to it.)
- Agreement with week-05/02 and webinar 05: no disagreement. The post never equates `alpha` with lambda, so the ridge "alpha = lambda times n" point does not arise; it keeps `alpha` in code font, apart from the learning rate. Its reason for scaling before Ridge and Lasso (L150, answer 3) matches week-05/02 L349 and webinar 05.

## Wrong facts and faulty code

1. **L216 to L217: the active line applies shuffled `KFold` to the shop data, which is in time order.** The post's own rule (L72, and L301 "with folds in time order when the rows are") says such rows are not shuffled; the time-order splitter is only a comment. Source: the post itself; standard practice. Fix: swap the two lines, so `folds = TimeSeriesSplit(n_splits=5)` is the code and `# rows in any order: folds = KFold(n_splits=5, shuffle=True, random_state=0)` the comment. L230 can stay as written.

2. **L232: `LassoCV(..., random_state=0)` does not seed the folds.** In `LassoCV`, `random_state` only matters with `selection="random"` (the order in which coefficients are updated); `cv=5` gives an unshuffled `KFold`, which is the same on every run. Coming right after L230, the reader will take it as the fold seed. Fix: write `LassoCV(alphas=[...], cv=5)`.

3. **L257 to L265: the log mixes two kinds of score.** Runs 1 and 2 carry the test-row MAE (12 and 3), while L255 says every run uses "the same folds" and L265 says "The test rows are scored once, at the end". A model's cross-validated MAE on training rows cannot be compared with a baseline's test MAE. Fix: put "from the run" in the MAE cells of runs 1 and 2 as well, and change the note under the table to: "The baselines are scored on the same folds as the models, with `DummyRegressor` and the shifted column. The 12 and the 3 worked above are their test scores, for comparison at the end."

4. **L319, answer 5: "two fill values, a mean and standard deviation" undercounts.** The median imputer learns one median for each of `temp`, `door` and `hour`; the scaler learns a mean and a standard deviation for each of the three; the text imputer learns one category. Fix: "a median for each number column and the most frequent weather, a mean and a standard deviation for each number column, the list of categories, the coefficients."

5. **`folds` figure, lower panel, against L217.** The panel cuts the rows into five blocks and shows four runs. `TimeSeriesSplit(n_splits=5)` makes five runs, which needs six blocks. Fix (smallest): make the code `TimeSeriesSplit(n_splits=4)`, which matches the drawing (and suits eight training rows better), and carry that into fix 1.

6. **L228: "`search` is the pipeline fitted again on all the training rows".** `search` is the `GridSearchCV` object; the refitted pipeline is `search.best_estimator_`, and `search.predict` passes calls to it. Fix: "After `fit`, `best_params_` holds the winning alpha, and `search.best_estimator_` is the pipeline fitted again on all the training rows with it; `search.predict` uses it."

## Code that would not run in the order shown

7. **L75 against L157, L163 and L172.** The split (L75) comes before `hour` is made (L172). `train` and `test` are slices taken earlier, so they have no `hour` column, and the `ColumnTransformer` at L157 fails with a missing column if the blocks are run top to bottom. L167 admits it ("the next section makes it, before the split"). Fix (smallest): add one line after L173, "`train, test = df.iloc[:8], df.iloc[8:]` is run again after these columns are made", or move "Features from a timestamp" ahead of "A baseline before any model".

8. **L157 and L167, low.** `hour_sin` and `hour_cos` never enter the pipeline, and `dow` is dropped silently along with `time`. Fix: after L198 add "Run 4 of the log replaces `hour` with `hour_sin` and `hour_cos` in the `num` list"; at L167 write "which is how `time` and `dow` leave".

## Missing content

9. **01:23:22: "looking at the distribution of the test data".** The post shows the test rows sit at a different level only indirectly, through the negative R-squared (L113). It never gives the check itself. Fix: one sentence after L74: "`train["sales"].describe()` beside `test["sales"].describe()` compares the two parts before any model: here a mean of 18 against 6, so the test rows are the quiet night hours."

Everything else in the two exchanges is covered: feature engineering (timestamp features), data leakage, null values, categorical columns (L20 to L50, L234 to L251), pre-processing then feature engineering then model fitting (L9), and changing features and seeing the effect (One change at a time). All ten map headings and all five planned figures are present.

## Order of terms and agreement with other posts

10. **L211: cross-validation and fold are explained in full, in bold, again.** Week-05/02 (L382) now explains cross-validation with bold, folds of $k$ parts, often 5, and averaging. The writer's rule is a one-line reminder and a link. Fix: drop the bold and cut L211's first three sentences to one: "Cross-validation ([Lasso, elastic net and choosing](...)) gives each of $k$ parts of the training rows, called folds, a turn as the held-out part and averages the $k$ scores." Keep the time-order sentence, which is new here.

11. **L204: "hyperparameter" has no link.** terms.md gives it to week-02/06. Fix: link the word to `/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/`.

12. **L276: "its residual with the sign kept".** By terms.md a residual is already signed (actual minus predicted, week-03/10), so "with the sign kept" reads as if residuals had no sign. Fix: "The **signed error** of a row is its [residual](week-03/10 link), $y^{(i)} - \hat{y}^{(i)}$, kept with its sign rather than made positive as in the MAE."

13. **`fill` figure and L141, low.** The figure fills with a mean, the pipeline with a median. The median shows the same pull (training rows 28, all rows 25). Fix: add to the caption "The median, which the pipeline below uses, gives 28 and 25."

14. **`pipe` figure, low.** "fill: commonest" where the prose and code say "most frequent". Fix: "fill: most frequent" (fits the 112-wide box at this size), or "fill: mode".

15. **L63, low.** "Both rules ... can run on the whole table." True for cleaning the stored file, but the run rule flags the 16:00 reading using the readings of 17:00 to 19:00, which do not exist yet when 16:00 is predicted. Fix: add "In use, a run can be flagged only once it has reached four readings."

## Trial lessons and rules

16. **Length.** figure-check gives `prose: 3538 words`, against 2,800 at most on that line. Cut candidates: L9 (repeats the opening), L29's last three sentences, L102's last sentence, L113's last two sentences, L167's Java analogy, L200, L232 (if fix 2 is not wanted, the whole paragraph can go), L247 to L249 could become one sentence.

17. **Title (L2) says "the session".** The rule bars mention of the lecture or the class; the title comes from the topic map, so this is the owner's call. A neutral version: "From a notebook to a full pipeline".

18. One data set throughout, picture before each formula (R-squared after `base`, sine and cosine after `clock`, signed error after `group`), $y^{(i)}$ notation, tokens only in all nine figures, no em or en dashes, questions only in "Test yourself": all kept. Plain-writing check: three "question in prose" hits, all inside Test yourself; one "overused word" (L228, "step"), harmless.

## The `table` figure (figure-check "!": 29 word labels)

Looked at in the browser. At 375 wide (light) the figure renders 305 px wide with 11 px labels: every cell is legible, columns line up, the four outlines sit on the right cells, no sideways scroll. At 320 wide (dark) it renders 250 px wide with about 9 px labels: small but still readable, no sideways scroll. The "!" counts the table's own cells, not crowding. No fix is needed at 375.

If the owner wants larger text at 320, the smallest fix: shorten each time cell to `Fri 14:00` (and `Sat 00:00`, `Sat 01:00`), put "Friday 6 November 2026" in the caption, move the other columns left and narrow the viewBox to about 240 wide. Text then renders about 25 percent larger at the same screen width.
