---
title: "[Draft] Q7: the R² that was too good"
date: 2026-12-07
description: "An R² above 0.99, on a target the Q3 linear models explain about a quarter of, comes from one column written 30 minutes after the forecast is made. Given the value that exists at forecast time, that model does no better than copying the current reading."
---

Question 7 says that another analyst reports an $R^2$ above 0.99 on the same test file. It asks how such a score can arise in this data, with experiments and the data dictionary as evidence, whether that model can be deployed, and what the score is once the problem is fixed.

Two things make it harder than it looks. Nobody says what the analyst did, so the cause has to be found and then shown to be enough by itself to produce the score. And "can it be deployed" cannot be answered from a score on a file. It needs the time at which each input is written.

## The way in: how far 0.99 is from Q3

The first thing to look at is how far 0.99 is from what the Q3 models reach. $R^2$ is the share of the target's variation that the predictions account for ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)). In [Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/) the three linear models score 0.229 to 0.240 on the test file. On the training rows they were fitted on, Linear reaches 0.265 and Lasso 0.251.

The 0.265 is a ceiling. Least squares finds the weights with the smallest squared error on the training rows, so no linear model on these features, with or without a penalty, scores above 0.265 on those rows, and rows it has not seen usually score lower. Squares and products of the features did not help either: in [Q5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/04-polynomial-features/) they gave a test $R^2$ of 0.036 with Ridge and $-1.110$ with Linear. So a score of 0.99 almost certainly comes from an input that already contains the target.

**Target leakage**, a kind of data leakage, is training a model on a column whose value will not exist at the moment the prediction has to be made ([A score that is too good: data leakage](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/#a-score-that-is-too-good-data-leakage)). The search is for a column written after the moment of prediction.

## Step 1: when each column is known

The data dictionary is a small file with one line per column, and its last field, `availability`, says when the column's value is known.

```python
dd = data_dictionary
late = dd[dd["availability"]
          != "At prediction time"]
```

A comparison inside the square brackets keeps the rows where it is true. Two rows come back out of 34.

| Column | Availability |
| --- | --- |
| `energy_efficiency_index` | End of reconciliation window |
| `energy_30min_ahead` | Target |

The second is the target. The first is described as an indicator "computed by the building management system at the end of each 30-minute reconciliation window starting at the current timestamp". The window starts at the row's own time and ends 30 minutes later, which is the moment the target is measured.

```figure
when
The row stamped 09:30 on 8 May in the test file. The forecast for 10:00 is made at 09:30. The index of this row is written at 10:00, together with the target.
```

This forecast has to catch the start of the burst on 8 May shown in [Q2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/#why-the-two-metrics-disagree), where energy jumps from 80 Wh to 410 Wh. Whether the index holds the target, and whether it alone explains the analyst's score, has to be shown from the data.

## Step 2: how close each column is to the target

The correlation of two columns is a number from $-1$ to 1 that says how nearly their points lie on a straight line: 1 is a rising line, $-1$ a falling one, 0 no line at all. `corrwith` computes it between each column of a table and one other column.

```python
LEAK = "energy_efficiency_index"
cols = [LEAK, "current_energy"]
train_clean[cols].corrwith(
    train_clean[TARGET])
```

The figure shows the size of each correlation, the number without its sign: `RH_out` is in fact $-0.146$.

```figure
corr
Size of the correlation with the target in the training file. One column is at 0.999. The strongest column that is known at prediction time, current_energy, is at 0.439.
```

In the test file the two numbers are 0.998 and 0.431. A plot of the test rows shows what those numbers look like.

```figure
scatter
160 test rows chosen at random, with the target on the vertical axis of both panels. Against the index the rows lie on one line. Against current_energy they do not.
```

Two more checks say what the index is.

```python
ratio = train_clean[LEAK] / y_train
ratio.median()
ratio.quantile([0.05, 0.95])

report(y_test, test_clean[LEAK])
```

The index divided by the target has a median of 1.000, and 90 percent of the training rows lie between 0.938 and 1.068. The index is the target with a few percent of noise.

The last line uses the index as the prediction, with no model at all. `report`, the assignment's scoring function, returns MAE (mean absolute error) and RMSE (root mean squared error), both in Wh, and $R^2$, all three explained in [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). On the test file they are MAE 3.03 Wh, RMSE 5.38 Wh and $R^2$ 0.997: anyone who has this column knows the target on average within about 3 Wh.

## Step 3: rebuild the analyst's model

A high correlation makes the index a likely cause. To show that it is the cause, the experiment changes one thing: the Q3 pipeline is run again with the index kept as a feature. Q3 removes five columns with the list `DROP_COLS`, so the new list is the same one without the index.

```python
DROP_COLS_WITH_LEAK = [
    c for c in DROP_COLS
    if c != LEAK]
```

The cleaning, the time features, the pipeline, the folds in time order and the grid of alphas all stay as they were. The test-file scores, with the Q3 features alone and with the index added:

| Model | MAE (Wh) | RMSE (Wh) | $R^2$ |
| --- | --- | --- | --- |
| Linear + index | 3.03 | 5.37 | 0.997 |
| Linear | 41.35 | 79.74 | 0.233 |
| Ridge + index | 3.03 | 5.37 | 0.997 |
| Ridge | 41.52 | 79.37 | 0.240 |
| Lasso + index | 3.02 | 5.38 | 0.997 |
| Lasso | 43.44 | 79.95 | 0.229 |

One added column takes all three models from about 0.23 to 0.997, which is the analyst's result. No other change is needed to explain the score.

The Lasso model shows what it learned. The pipeline scales every numeric feature to standard deviation 1, so a weight is the change in the prediction, in Wh, when its feature rises by one standard deviation. With the index available, Lasso keeps 1 of its 40 features: the index, with a weight of 104.73 Wh. Every other weight is zero, and that includes `current_energy`, which had the largest weight in Q3 (34.77). The model copies one column. Its scores are almost the same as those of the index used directly in step 2 (MAE 3.02 against 3.03 Wh).

## Step 4: what the model does in use

A model is deployed to make forecasts before the outcome is known. At 09:30 the index of the 09:30 row has not been written, so the cell the analyst's model depends on is empty. The $R^2$ of 0.997 measures how closely the index follows the target, two numbers written at the same moment. It says nothing about forecasting.

The fairest test is to give the model the newest index that does exist at the moment of prediction. That is the index of the window that started 30 minutes earlier and has just ended.

```figure
stale
The same forecast at 09:30. The newest index on file is that of the 09:00 row, 81.67. It describes the window that has just ended, and it is close to current_energy, 80 Wh.
```

```python
index_by_time = (test_clean
    .set_index("date")[LEAK])
earlier = (test_clean["date"]
    - pd.Timedelta("30min"))
known = earlier.map(index_by_time)
X_in_use = X_test_leak.assign(
    energy_efficiency_index=known)
```

`set_index("date")` makes the timestamp the lookup key, so `index_by_time` works like a `Map` from time to index. `earlier.map` looks up, for every row, the index stored under the time 30 minutes before it. `X_test_leak` is the test feature table built with `DROP_COLS_WITH_LEAK`, so it has the index as a column, and `assign` returns a copy of it with that column replaced by `known`. The first three test rows have no row 30 minutes before them in the file, which leaves 3,944 of 3,947.

Persistence, the baseline from [Q2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/), predicts that energy in 30 minutes equals energy now.

```figure
use
RMSE in Wh, lower is better. The analyst's Lasso goes from 5.38 on the file to 96.32 in use, level with persistence and worse than the Q3 Lasso. The in-use bars are scored on the 3,944 test rows that have an earlier index. On those rows the Q3 Lasso scores 79.42 and persistence 96.53, against 79.95 and 96.98 on all 3,947. The three rows left out are in a burst.
```

The other two scores, on the same 3,944 rows:

| Model | MAE (Wh) | $R^2$ |
| --- | --- | --- |
| Analyst's Lasso | 41.94 | $-0.131$ |
| Persistence | 41.54 | $-0.136$ |
| Q3 Lasso | 43.23 | 0.231 |

The analyst's model in use scores almost the same as persistence, and the data shows why: in the training file the index from 30 minutes earlier has a correlation of 0.999 with `current_energy`. The index that exists in time is the current energy with noise. A model that copies it repeats the current reading, and its $R^2$ is below zero, which means more squared error than a flat line at the mean. On MAE it beats the Q3 Lasso, 41.94 against 43.23 Wh, only because it copies the current reading: persistence beats the Q3 Lasso on MAE too ([Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/#does-it-beat-the-baseline)).

## Other places a leak could hide

One leak found does not show there is no second one, so three more were checked.

- **Another column close to the target, in the same row or a nearby one.** Each numeric column was compared with the target of rows up to an hour before and after. The only near-perfect match is that `current_energy` equals the target of the row 30 minutes earlier, in 100 percent of rows. That is how the target was built, and it is fair: `current_energy` is measured now. A feature taken from a later row would hold the target, and the pipeline uses only each row's own readings.
- **The row number.** `record_id` is numbered in time order. Its correlation with the target is $-0.011$ in the training file and 0.061 in the test file, and adding it to the Lasso model leaves $R^2$ at 0.229. It is no leak, and it stays out because it only records position in time.
- **Rows shared by the two files.** No row has identical readings in both. The training file ends on 30 April at 07:10 and the test file starts at 07:50.

## How the answer follows

The analyst's score almost certainly comes from `energy_efficiency_index`: it is written at the end of the window, it is the target with a few percent of noise, and adding it alone to the Q3 pipeline reproduces 0.997.

The model is not valid for deployment. Its one useful input does not exist when the forecast is made, and with the value that does exist it is no better than persistence.

The fix is to remove the column from the features. The Q3 pipeline already does: the index is in `DROP_COLS`, and the notebook checks it before reporting.

```python
assert LEAK not in X_train.columns
assert LEAK not in X_test.columns
```

So the corrected model is the Q3 Lasso, and the corrected performance is the Q3 result: MAE 43.44 Wh, RMSE 79.95 Wh and $R^2$ 0.229 on the test file.

One alternative was rejected: keeping an older value of the index, the one known in time, as a feature. It duplicates `current_energy`, which the model already has.

The corrected score is modest. An $R^2$ of 0.229 explains less than a quarter of the variation, and on MAE the model is 1.71 Wh worse than persistence (43.44 against 41.73 Wh, from [Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/#does-it-beat-the-baseline)). It is still the score to report, because 0.229 describes forecasts the model can make and 0.997 does not.

## Test yourself

1. Say what target leakage is, and which field of the data dictionary gave the leak away here.
2. A forecast for 10:00 is made at 09:30. Draw its time line, then say which of these leak: `current_energy` of the 09:30 row, the index of the 09:30 row, the index of the 09:00 row, `current_energy` of the 10:00 row.
3. Why can no linear model on the Q3 features, with or without a penalty, reach 0.99?
4. The analyst replies: "The 0.997 is on test rows the model never trained on, so it is a fair score." What is wrong with that?
5. Give the corrected MAE, RMSE and $R^2$, and say why they equal the Q3 result exactly.

> **Answers.**
>
> 1. Training on a column whose value does not exist at the moment the prediction is made. The `availability` field: every column says "At prediction time" except the target and `energy_efficiency_index`, which says "End of reconciliation window".
> 2. The line has the forecast at 09:30 and the target at 10:00. The index of the 09:30 row leaks: its window runs from 09:30 to 10:00 and it is written at 10:00. `current_energy` of the 10:00 row leaks too: it is the target itself. `current_energy` at 09:30 and the index of the 09:00 row are both known at 09:30; the second adds nothing, since it is close to the first.
> 3. Least squares already gives the smallest training error any linear model on these features can reach, and that is an $R^2$ of 0.265; a penalty never lowers it. Squares and products of the features (Q5) did worse on the test file.
> 4. A separate test file protects against a model that memorised its training rows. It does not protect against an input that holds the answer, because the test rows carry the same column. The score is high in both files and the input is missing in use.
> 5. MAE 43.44 Wh, RMSE 79.95 Wh, $R^2$ 0.229. The Q3 feature table never had the index (it is in `DROP_COLS`), so the corrected model and the Q3 Lasso are the same model.

## Figures

```html figure=when
<svg viewBox="0 0 300 176" role="img" aria-label="A time line from 09:00 to 10:00 on 8 May. The forecast is made at 09:30. Known at 09:30: sensors, weather, tariff, time, and current_energy, which is 80 Wh. Written at 10:00: the target, 410 Wh, and the energy efficiency index of the 09:30 row, 382.47. The window the index covers runs from 09:30 to 10:00.">
  <style>.when-box { fill: none; stroke: var(--accent); } .when-dash { stroke-dasharray: 5 4; }</style>
  <defs><marker id="when-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M12 122 H288" marker-end="url(#when-arrow)"/>
  <path class="fig-line" d="M40 118 V126"/>
  <text class="fig-note" x="40" y="140" text-anchor="middle">09:00</text>
  <path class="fig-line" d="M150 118 V126"/>
  <text class="fig-note" x="150" y="140" text-anchor="middle">09:30</text>
  <path class="fig-line" d="M260 118 V126"/>
  <text class="fig-note" x="260" y="140" text-anchor="middle">10:00</text>
  <path class="fig-line fig-focus when-dash" d="M150 24 V118"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">forecast, 09:30</text>
  <text class="fig-text" x="4" y="44">known at 09:30</text>
  <text class="fig-note" x="4" y="60">sensors, weather,</text>
  <text class="fig-note" x="4" y="74">tariff, time,</text>
  <text class="fig-note" x="4" y="88">current_energy: 80 Wh</text>
  <text class="fig-text" x="162" y="44">written at 10:00</text>
  <text class="fig-note" x="162" y="60">target: 410 Wh</text>
  <rect class="when-box" x="156" y="70" width="132" height="24" rx="4"/>
  <text class="fig-text" x="164" y="86">index: 382.47</text>
  <path class="fig-line" d="M150 148 V154 M150 151 H260 M260 148 V154"/>
  <text class="fig-note" x="205" y="168" text-anchor="middle">window the index covers</text>
</svg>
```

```html figure=corr
<svg viewBox="0 0 300 122" role="img" aria-label="Size of the correlation with the target in the training file, as bars on a scale from 0 to 1. energy_efficiency_index 0.999, current_energy 0.439, lights 0.176, RH_out 0.146. The other 25 numeric columns are at 0.131 or less.">
  <style>.corr-bar { fill: var(--muted); fill-opacity: 0.45; } .corr-hot { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="21">the index</text>
  <rect class="corr-hot" x="108" y="10" width="139.9" height="14" data-value="0.999" data-dim="w"/>
  <text class="fig-text" x="253.9" y="21">0.999</text>
  <text class="fig-note" x="8" y="43">current_energy</text>
  <rect class="corr-bar" x="108" y="32" width="61.5" height="14" data-value="0.439" data-dim="w"/>
  <text class="fig-note" x="175.5" y="43">0.439</text>
  <text class="fig-note" x="8" y="65">lights</text>
  <rect class="corr-bar" x="108" y="54" width="24.6" height="14" data-value="0.176" data-dim="w"/>
  <text class="fig-note" x="138.6" y="65">0.176</text>
  <text class="fig-note" x="8" y="87">RH_out</text>
  <rect class="corr-bar" x="108" y="76" width="20.4" height="14" data-value="0.146" data-dim="w"/>
  <text class="fig-note" x="134.4" y="87">0.146</text>
  <text class="fig-note" x="8" y="111">25 other columns: 0.131 or less</text>
</svg>
```

```html figure=scatter
<svg viewBox="0 0 300 190" role="img" aria-label="Two scatter plots of 160 test rows chosen at random, with the target, energy 30 minutes ahead, on the vertical axis of both. Left: against current_energy the dots form a loose cloud, many along the bottom and the left edge; the correlation over the whole test file is 0.431. Right: against energy_efficiency_index the dots lie on one straight line from corner to corner; the correlation is 0.998.">
  <style>.scatter-dot { fill: var(--muted); fill-opacity: 0.55; } .scatter-hot { fill: var(--accent); fill-opacity: 0.7; }</style>
  <text class="fig-note" x="34" y="16">current_energy</text>
  <text class="fig-note" x="34" y="32">correlation 0.431</text>
  <text class="fig-text" x="172" y="16">the index</text>
  <text class="fig-text" x="172" y="32">correlation 0.998</text>
  <path class="fig-line" d="M34 48 V166 H152"/>
  <text class="fig-note" x="34" y="182">0</text>
  <text class="fig-note" x="152" y="182" text-anchor="end">800 Wh</text>
  <path class="fig-line" d="M172 48 V166 H290"/>
  <text class="fig-note" x="172" y="182">0</text>
  <text class="fig-note" x="290" y="182" text-anchor="end">800 Wh</text>
  <text class="fig-note" x="29" y="170" text-anchor="end">0</text>
  <text class="fig-note" x="29" y="111.0" text-anchor="end">400</text>
  <text class="fig-note" x="29" y="52.0" text-anchor="end">800</text>
  <g data-count="160">
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="62.0" cy="118.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="131.3" cy="123.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="146.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="51.7" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="51.7" cy="140.9" r="1.7" data-item/>
    <circle class="scatter-dot" cx="39.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="57.6" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="51.7" cy="114.4" r="1.7" data-item/>
    <circle class="scatter-dot" cx="137.2" cy="120.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="51.7" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="163.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="76.8" cy="138.0" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="62.0" cy="123.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="161.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="39.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="39.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="73.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="54.6" cy="143.9" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="81.9" r="1.7" data-item/>
    <circle class="scatter-dot" cx="103.3" cy="59.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="125.5" cy="124.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="56.1" cy="146.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="56.1" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="121.0" cy="142.4" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="72.3" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="140.9" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="161.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="51.7" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="161.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="121.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="123.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="73.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="126.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="38.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="82.7" cy="143.9" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="89.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="48.8" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-dot" cx="45.8" cy="139.4" r="1.7" data-item/>
    <circle class="scatter-dot" cx="44.3" cy="132.1" r="1.7" data-item/>
    <circle class="scatter-dot" cx="47.3" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="69.4" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="54.6" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="54.6" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-dot" cx="42.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="41.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-dot" cx="50.2" cy="148.3" r="1.7" data-item/>
  </g>
  <g data-count="160">
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.7" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.4" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="184.2" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="192.2" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.0" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.1" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="177.9" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.2" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="178.8" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="219.6" cy="118.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.7" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.2" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.2" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="185.0" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.1" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="178.3" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="213.7" cy="123.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.3" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="190.9" cy="146.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="189.3" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="196.8" cy="140.9" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.6" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.6" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.6" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.0" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="223.5" cy="114.4" r="1.7" data-item/>
    <circle class="scatter-hot" cx="216.8" cy="120.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.5" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="188.3" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.7" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.3" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.2" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="175.0" cy="163.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.3" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="189.4" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.0" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.7" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="200.4" cy="138.0" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.1" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.5" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="212.6" cy="123.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.7" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="176.2" cy="161.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.1" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.5" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.3" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.0" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.7" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.6" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.7" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.1" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="190.1" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.6" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.1" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.2" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.0" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="187.9" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.2" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.9" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.8" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="184.9" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.9" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="193.0" cy="143.9" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="252.1" cy="81.9" r="1.7" data-item/>
    <circle class="scatter-hot" cx="286.3" cy="59.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="214.4" cy="124.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="187.4" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.7" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="178.4" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="190.9" cy="146.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.5" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.6" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.2" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="187.0" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="184.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.0" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.4" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.2" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="184.2" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="194.0" cy="142.4" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.9" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="185.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.5" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="184.7" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.6" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="197.2" cy="140.9" r="1.7" data-item/>
    <circle class="scatter-hot" cx="176.6" cy="161.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.0" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.0" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="184.2" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.9" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.0" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="187.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="176.2" cy="161.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.1" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.6" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.6" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.6" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.2" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="192.4" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="190.4" cy="148.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="216.9" cy="121.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.9" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="213.9" cy="123.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.8" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="268.0" cy="73.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="212.9" cy="126.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.4" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.0" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.7" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.0" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.1" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="181.1" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="185.7" cy="152.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.8" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.5" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.5" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.1" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.5" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.1" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="180.5" cy="157.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="192.9" cy="143.9" r="1.7" data-item/>
    <circle class="scatter-hot" cx="250.0" cy="89.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="178.2" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.4" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.7" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.0" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="177.5" cy="160.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="183.3" cy="154.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="188.3" cy="149.8" r="1.7" data-item/>
    <circle class="scatter-hot" cx="199.0" cy="139.4" r="1.7" data-item/>
    <circle class="scatter-hot" cx="205.0" cy="132.1" r="1.7" data-item/>
    <circle class="scatter-hot" cx="182.7" cy="155.7" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.0" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="186.5" cy="151.2" r="1.7" data-item/>
    <circle class="scatter-hot" cx="178.8" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="192.6" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="191.2" cy="145.3" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.1" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="179.8" cy="158.6" r="1.7" data-item/>
    <circle class="scatter-hot" cx="189.5" cy="148.3" r="1.7" data-item/>
  </g>
</svg>
```

```html figure=stale
<svg viewBox="0 0 300 176" role="img" aria-label="The same time line from 09:00 to 10:00, with the forecast made at 09:30. On file at 09:30: the index of the 09:00 row, 81.67, whose window ran from 09:00 to 09:30, and current_energy, 80 Wh. Not yet written: the target, 410 Wh, and the index of the 09:30 row, 382.47.">
  <style>.stale-box { fill: none; stroke: var(--accent); } .stale-dash { stroke-dasharray: 5 4; }</style>
  <defs><marker id="stale-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M12 122 H288" marker-end="url(#stale-arrow)"/>
  <path class="fig-line" d="M40 118 V126"/>
  <text class="fig-note" x="40" y="140" text-anchor="middle">09:00</text>
  <path class="fig-line" d="M150 118 V126"/>
  <text class="fig-note" x="150" y="140" text-anchor="middle">09:30</text>
  <path class="fig-line" d="M260 118 V126"/>
  <text class="fig-note" x="260" y="140" text-anchor="middle">10:00</text>
  <path class="fig-line fig-focus stale-dash" d="M150 24 V118"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">forecast, 09:30</text>
  <text class="fig-text" x="4" y="44">on file at 09:30</text>
  <rect class="stale-box" x="2" y="52" width="136" height="24" rx="4"/>
  <text class="fig-text" x="8" y="68">old index: 81.67</text>
  <text class="fig-note" x="4" y="94">current_energy: 80 Wh</text>
  <text class="fig-text" x="162" y="44">not yet written</text>
  <text class="fig-note" x="162" y="60">target: 410 Wh</text>
  <text class="fig-note" x="162" y="74">its index: 382.47</text>
  <path class="fig-line" d="M40 148 V154 M40 151 H150 M150 148 V154"/>
  <text class="fig-note" x="95" y="168" text-anchor="middle">window of old index</text>
</svg>
```

```html figure=use
<svg viewBox="0 0 300 144" role="img" aria-label="RMSE in Wh as bars. Scored on all 3,947 rows of the test file with the index of each row, the analyst's Lasso has 5.38. In use, on the 3,944 test rows that have an earlier index: the analyst's Lasso given the newest index that exists has 96.32, persistence has 96.53, and the Q3 Lasso without the index has 79.42.">
  <style>.use-bar { fill: var(--muted); fill-opacity: 0.45; } .use-hot { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">On file</text>
  <text class="fig-note" x="64" y="18">all 3,947 rows</text>
  <text class="fig-note" x="8" y="39">analyst's Lasso</text>
  <rect class="use-bar" x="112" y="28" width="7.5" height="14" data-value="5.38" data-dim="w"/>
  <text class="fig-note" x="125.5" y="39">5.38</text>
  <text class="fig-text" x="8" y="70">In use</text>
  <text class="fig-note" x="64" y="70">3,944 rows</text>
  <text class="fig-note" x="8" y="91">analyst's Lasso</text>
  <rect class="use-hot" x="112" y="80" width="134.8" height="14" data-value="96.32" data-dim="w"/>
  <text class="fig-text" x="252.8" y="91">96.32</text>
  <text class="fig-note" x="8" y="113">persistence</text>
  <rect class="use-bar" x="112" y="102" width="135.1" height="14" data-value="96.53" data-dim="w"/>
  <text class="fig-note" x="253.1" y="113">96.53</text>
  <text class="fig-note" x="8" y="135">Q3 Lasso</text>
  <rect class="use-bar" x="112" y="124" width="111.2" height="14" data-value="79.42" data-dim="w"/>
  <text class="fig-note" x="229.2" y="135">79.42</text>
</svg>
```
