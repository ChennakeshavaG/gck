---
title: "[Draft] Q8: dropping rows and removing outliers"
date: 2026-12-07
description: "Two pieces of cleaning advice, each tested by training the Q3 model on fewer rows. Dropping rows with gaps changes nothing and cannot be done at prediction time. The IQR rule removes every high-demand row from the target and flags plausible sensor readings, so the location rules of Q1 replace it."
---

Q8 starts from two pieces of cleaning advice given by an AI assistant: drop every row that has a missing value, and remove all outliers with the IQR rule before training. Each is to be accepted, rejected or modified, judged by an experiment on this data and by how the forecast will be used.

The advice sounds like ordinary cleaning, which makes the question harder than it looks. Followed in full, it removes 7,357 of the 15,782 training rows (46.6 percent) and lowers the mean absolute error (MAE) to 34.15 Wh, below the Q3 model (43.44 Wh) and below persistence (41.73 Wh), the baseline from [Q2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/) that predicts the energy in 30 minutes will equal the energy now. Judged by that one number, both recommendations would be accepted. The model it produces is worse on the high-demand rows, which are the rows the forecast is for.

## The way in: change only the training rows

Each recommendation removes training rows, so each experiment trains the Q3 model on fewer rows and changes nothing else: the cleaning of [Q1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/), the features, the pipeline and the model type stay as in [Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/). The model is Lasso, linear regression with a penalty that can set coefficients to zero. Its penalty strength, alpha, is chosen again for each set of rows by 5-fold cross-validation in time order, as in [Q4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/03-one-change-at-a-time/), and every variant predicts all 3,947 test rows.

```python
variants = {
    "all rows kept": train_clean,
    "drop rows with a gap": train_clean.loc[~has_gap],
    "IQR on the target": train_clean.loc[~y_out],
    "IQR on the readings": train_clean.loc[~x_out.any(axis=1)],
    "IQR on both": train_clean.loc[~(y_out | x_out.any(axis=1))],
    "full advice": full,
}
```

`train_clean` is the training file after the Q1 cleaning. `has_gap` and `y_out` are true or false for each row, `x_out` for each row and reading, and the sections below work them out. `.any(axis=1)` is true for a row where at least one value is true, `~` means "not", `|` means "or", and `.loc[...]` keeps the rows where the value is true. `full` is built at the end of the section on the IQR rule.

The scores are the ones from [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/): MAE is the average size of a miss, RMSE squares each miss first so large misses count for more, and $R^2$ is the share of the target's variation the model explains. $R^2$ falls below zero when a model does worse than always predicting the test target's mean. High demand means a target of 210 Wh or more, the 90th percentile of the training target: 1,590 training rows and 325 test rows. They are the bursts of appliance use the forecast exists to warn about, so the table also has the MAE on those 325 rows alone.

| Training rows | MAE | RMSE | High |
| --- | --- | --- | --- |
| All kept (Q3) | 43.44 | ==79.95== | ==196.2== |
| Gaps dropped | 41.93 | 79.99 | 200.7 |
| IQR, target | 36.49 | 87.02 | 260.7 |
| IQR, readings | 46.74 | 92.28 | 210.2 |
| IQR, both | 34.20 | 82.14 | 219.0 |
| Full advice | ==34.15== | 82.00 | 219.6 |

All errors are in Wh, on the test file, and "High" is the MAE on the high-demand rows. "IQR, both" applies the rule to the target and the readings, and "Full advice" first drops the rows with gaps. The marked cells are the best in each column: the full advice wins on MAE, and keeping every row wins on the other two. $R^2$ moves with RMSE: it is highest with all rows kept (0.229), 0.186 for "IQR, both", 0.189 for the full advice, and $-0.028$ with the IQR rule on the readings.

## Dropping rows with a missing value

```python
has_gap = train_clean.isna().any(axis=1)
```

`isna()` marks every empty cell. The result is true for 1,602 training rows (10.2 percent): 1,194 have a gap in the file as given (in `RH_5`, `T_out` or `occupancy_level`), and the other 408 hold a faulty reading that the Q1 cleaning set to missing.

The rows with gaps are ordinary rows: 10.0 percent of them are high-demand rows, against 10.1 percent of the whole file. Dropping them left RMSE and $R^2$ where they were (79.99 against 79.95 Wh, 0.228 against 0.229) and made the high-demand MAE a little worse.

MAE did fall, by 1.5 Wh, but cross-validation had also chosen a larger alpha on the smaller set, 3.16 in place of 1.78. Two more runs swapped the alphas: all rows at alpha 3.16 gave an MAE of 41.94 Wh, and the reduced rows at 1.78 gave 43.51 Wh. MAE changed with alpha and did not change with the rows, so removing the rows did nothing by itself.

```figure
gaps
Rows with at least one missing value after the Q1 cleaning. The share is almost four times as large in the test file, and those rows still have to be predicted.
```

The reason to reject the advice comes from how the model is used. A row can be dropped from training, but a row that arrives for prediction cannot: the company still needs a forecast for that half hour. The test file as given has 256 rows with a gap. After the Q1 cleaning it has 1,519 of 3,947 (38.5 percent), and 1,222 of them lack `RH_6`, nearly all because the outdoor sensor sat at its floor of 1.0 % on most days in May, for part of each day (Q1). A pipeline with no step for filling gaps, trained on the complete rows only, stops on the test file with the error "Input X contains NaN" (NaN is how pandas writes an empty cell).

So the pipeline needs a step that fills gaps in any case. Once that step exists, the rows with gaps can be used in training as well, and dropping them only throws away a tenth of the data.

**Recommendation 1: reject.** Keep every row and fill the gaps inside the pipeline, with the training median for numbers and the most frequent category for `occupancy_level` ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)).

## What the IQR rule computes

```figure
rule
The rule on the training target. The fences stand 1.5 times the IQR outside the quartiles, and every value beyond a fence is called an outlier.
```

The rule is taught in [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/). Sort a column. The first quartile is the value a quarter of the way up and the third quartile is the value three quarters of the way up. In formulas they are written $Q_1$ and $Q_3$; in the sentences here, Q1 and Q3 are always the questions. The interquartile range, IQR, is the third quartile minus the first, so it is the width of the middle half of the values. The two fences are

$$
\begin{aligned}
\text{lower fence} &= Q_1 - 1.5 \times \text{IQR} \\
\text{upper fence} &= Q_3 + 1.5 \times \text{IQR}
\end{aligned}
$$

For the target the quartiles are 50 and 100 Wh, the IQR is 50, and the fences are $-25$ and 175 Wh. No target is below zero, so only the upper fence does anything.

```python
def iqr_outside(df, cols):
    q1, q3 = df[cols].quantile(0.25), df[cols].quantile(0.75)
    iqr = q3 - q1
    return df[cols].lt(q1 - 1.5 * iqr) | df[cols].gt(q3 + 1.5 * iqr)

y_out = iqr_outside(train_clean, [TARGET])[TARGET]
x_out = iqr_outside(train_clean, READINGS)

full = train_clean.dropna()
full = full.loc[~(iqr_outside(full, [TARGET])[TARGET]
                  | iqr_outside(full, READINGS).any(axis=1))]
```

`quantile(0.25)` returns the first quartile of each column, and `.lt` and `.gt` are "less than" and "greater than". `TARGET` is the column `energy_30min_ahead`, `READINGS` the 26 numeric readings, and the fences are learned from the training file only. `full` follows the advice in its order: `dropna()` drops every row with a gap, and the fences are then learned again on the rows that are left.

The rule uses two facts about a column: where its middle half sits and how wide it is. It ignores what the column measures and where the sensor is. The advice does not say which columns to apply it to, so it was tested on the target, on the readings, and on both.

## The rule on the target

```figure
cut
The training target up to 300 Wh, one bar for each value. The rows right of the fence at 175 Wh would be removed: 819 are drawn here, 47 to 71 at each value, and 956 more lie beyond 300 Wh. The high-demand rows, from 210 Wh, all lie in that part.
```

The fence removes 1,775 training rows (11.2 percent), with targets up to 1,080 Wh. All 1,590 high-demand rows are among them. The largest target left in the training file is 170 Wh.

Trained on targets up to 170 Wh, this model never predicts more than 154 Wh on the test file, so it never predicts high demand. RMSE rises from 79.95 to 87.02 Wh and $R^2$ falls from 0.229 to 0.086.

A capped target does not always cap the predictions. "IQR, both" and the full advice also train on targets up to 170 Wh only, yet predict up to 445 and 427 Wh. They also drop every row with a current energy above 175 Wh, so the model learns how the target follows current energy on low values only, and extends that line to test rows where current energy reaches 850 Wh.

```figure
groups
MAE per row on the test file, split by what really happened. Cutting the target makes the model better on the normal rows and much worse on the high-demand rows.
```

On the high-demand rows the mean error, prediction minus actual, is $-260.7$ Wh, the same size as the MAE, so the model predicts too low on every one of them. The overall MAE still fell, from 43.44 to 36.49 Wh, because MAE gives every row the same weight and the 3,622 normal test rows outnumber the 325 high-demand rows by eleven to one.

```figure
share
The same errors weighted by the number of rows: each group's MAE times its rows, divided by all 3,947. The normal part falls by 12.3 Wh and the high-demand part rises by 5.3 Wh, so the total falls.
```

The rows above the fence are real: they are appliances switching on (Q1), they will keep happening, and they are what the model is asked to anticipate. The target is also unknown when a prediction is made, so the rule could never be applied to the rows the model has to predict.

**On the target: reject.**

## The rule on the readings

```figure
visibility
Visibility in the training file, in bins of 4 km. The fences at 12.5 and 56.5 km flag 2,327 rows, and Q1 kept all of them.
```

Applied to each of the 26 numeric readings, the fences flag 5,739 training rows (36.4 percent). Four readings account for most of them:

- `Visibility`, 2,327 rows: below 12.5 km in fog or haze (152), above 56.5 km in clear air (2,175).
- `current_energy`, 1,775 rows: above 175 Wh, a burst already under way.
- `RH_5`, 1,035 rows: above 66.6 %, the bathroom after a shower.
- `lights`, 606 rows: 30 Wh or more, more lights on than usual.

The airport weather station reports exactly 40 km in a third of the rows, so the third quartile lands on 40 km; the first is 29 km. The middle half is only 11 km wide, the fences sit close in, and ordinary clear days fall outside them. The fences come from the shape of the column, and no instrument is broken.

Removing these rows takes 990 of the 1,590 high-demand rows with them, because a burst usually comes with lights on and energy already high. The model trained on the rest is the worst in the table on every overall score (MAE 46.74 Wh, RMSE 92.28 Wh, $R^2$ of $-0.028$), and its RMSE is higher than that of always predicting the training mean (91.05 Wh, Q2). At prediction time a row with fog, a shower or more lights on than usual still has to be predicted, and this model was trained without any such row.

## What the fences catch and what they miss

The last check compares the IQR rule with the location rules of Q1 on the training file as given: how many readings each Q1 rule found faulty, and how many of those lie outside the IQR fences.

| Fault found in Q1 | Faulty | Outside the IQR fences |
| --- | --- | --- |
| `T2` in Fahrenheit | 36 | 36 |
| Zeros, spikes, humidity outside 0 to 100 % | 15 | 15 |
| `RH_6` at its floor of 1.0 % | 228 | ==0== |
| Frozen humidity sensors | 216 | ==0== |

The fences catch the 51 faults that are extreme values and none of the other 444. A frozen sensor repeats a normal value, such as 38.13 %, for 15 hours or more. A reading of 1.0 % on `RH_6` is far from the rest, but that column runs from 1.0 to 99.9 % with a middle half 44 points wide, so its lower fence is below zero. Both faults sit inside the fences. The fences also flag 7,401 readings that Q1 judged plausible for their sensor.

The Q1 rules check whether a value can happen at the sensor's location. A bedroom cannot be at 0 °C, humidity cannot pass 100 %, and a working sensor does not repeat itself for 15 hours. That check finds the faults inside the normal range and leaves fog, showers and bursts alone.

## How the answer follows

**Recommendation 2: modify.** The idea of removing bad readings is kept and the rule is changed: judge each reading against its sensor's location as in [Q1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/), set only that reading to missing and keep the row, let the pipeline fill the value, and apply no outlier rule to the target. This is the Q3 setup. It keeps all 15,782 rows and has the lowest RMSE, the highest $R^2$ and the lowest high-demand MAE in the table.

The decision has two limits. The Q3 model is the worst but one in the table on MAE, so choosing it means deciding that a large miss on a burst costs more than many small misses on quiet rows. That follows from what the forecast is for; the scores alone do not settle it. The Q1 cleaning also did not improve the model: Q4 found that Lasso gives the same predictions with raw readings. The location rules are preferred because they remove only readings that are wrong, and the IQR rule removes rows the model needs.

## Test yourself

1. A column has a first quartile of 29 and a third quartile of 40. Work out both fences, and say which column of this data they belong to.
2. Dropping the rows with gaps lowered MAE by 1.5 Wh. What had to be checked before counting that for the advice, and what did the check show?
3. Cutting the target at the fence lowered the overall MAE from 43.44 to 36.49 Wh. Explain how a model can do that and still be the wrong one to deploy.
4. Draw the target's histogram from memory with the fence and the start of high demand, and write on it how many rows are cut and how many of those are high-demand rows.
5. Which rule fits each case, a fence on the column or a rule from the sensor's location: (a) a bathroom humidity of 90 %, (b) an indoor humidity that reads 38.13 % for 16 hours, (c) a living-room temperature of 67?
6. From Q2: why does persistence do well on MAE and badly on RMSE, and how is that the same effect as in question 3?

> **Answers.**
>
> 1. The IQR is 40 minus 29, which is 11, and 1.5 times 11 is 16.5. The fences are 29 minus 16.5, which is 12.5, and 40 plus 16.5, which is 56.5. This is `Visibility`, in km.
> 2. Whether the change came from the rows or from alpha, because cross-validation had chosen 3.16 on the smaller set in place of 1.78. With the alphas swapped, all rows at 3.16 gave an MAE of 41.94 and the reduced rows at 1.78 gave 43.51. The alpha moved MAE; the rows did not.
> 3. MAE weights every row equally, and 3,622 of the 3,947 test rows are normal. Trained only on targets up to 170 Wh, the model fits those rows better (16.4 against 29.7 Wh). Its largest prediction on the test file is 154 Wh, so it never predicts high demand, and its MAE on the 325 high-demand rows rises from 196.2 to 260.7 Wh. Those rows are the ones the forecast is for.
> 4. A tall peak at 50 to 60 Wh, a thin tail to the right, the fence at 175 Wh and high demand from 210 Wh. 1,775 rows are cut, and all 1,590 high-demand rows are among them.
> 5. A location rule fits all three. (a) is above the fence of 66.6 % and is plausible after a shower, so it is kept. (b) is inside the fences and is a frozen sensor, so it is removed. (c) is outside the fences and is also impossible for a room; it is a Fahrenheit reading, so it is converted, which a fence cannot do.
> 6. Persistence is nearly exact in the many quiet rows and misses each burst twice, by hundreds of Wh. MAE is decided by the many small misses and RMSE by the few large ones. In question 3 the model also gains on the many quiet rows and loses on the few bursts, so MAE improves while RMSE gets worse.

## Figures

```html figure=gaps
<svg viewBox="0 0 300 96" role="img" aria-label="Two bars for the share of rows with a missing value after the Q1 cleaning. Training file: 1,602 of 15,782 rows, 10.2 percent. Test file: 1,519 of 3,947 rows, 38.5 percent.">
  <style>.gaps-quiet { fill: var(--muted); fill-opacity: 0.55; } .gaps-focus { fill: var(--accent); }</style>
  <text class="fig-note" x="12" y="18">training: 1,602 of 15,782 rows</text>
  <rect class="gaps-quiet" x="12" y="24" width="40.8" height="14" data-value="10.2" data-dim="w"/>
  <text class="fig-note" x="59" y="35">10.2 %</text>
  <text class="fig-note" x="12" y="62">test: 1,519 of 3,947 rows</text>
  <rect class="gaps-focus" x="12" y="68" width="154" height="14" data-value="38.5" data-dim="w"/>
  <text class="fig-text" x="172" y="79">38.5 %</text>
</svg>
```

```html figure=rule
<svg viewBox="0 0 300 142" role="img" aria-label="A number line in Wh for the training target. A box runs from the first quartile, 50, to the third quartile, 100; its width is the IQR, 50. A span of 1.5 times the IQR, 75, on each side of the box ends at the lower fence, minus 25, and the upper fence, 175. Values beyond a fence are flagged.">
  <path class="fig-line" d="M12 100 H288 M35 100 V104 M60 100 V104 M110 100 V104 M160 100 V104 M235 100 V104"/>
  <rect class="fig-box" x="110" y="62" width="50" height="28"/>
  <path class="fig-line" d="M110 48 H160 M110 44 V52 M160 44 V52"/>
  <text class="fig-text" x="135" y="38" text-anchor="middle">IQR 50</text>
  <path class="fig-line" d="M160 76 H235 M35 76 H110"/>
  <text class="fig-note" x="197.5" y="70" text-anchor="middle">1.5 IQR</text>
  <text class="fig-note" x="72.5" y="70" text-anchor="middle">1.5 IQR</text>
  <path class="fig-line fig-focus" d="M35 56 V100 M235 56 V100"/>
  <text class="fig-note" x="244" y="80">flagged</text>
  <text class="fig-text" x="35" y="120" text-anchor="middle">-25</text>
  <text class="fig-note" x="60" y="120" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="120" text-anchor="middle">50</text>
  <text class="fig-note" x="160" y="120" text-anchor="middle">100</text>
  <text class="fig-text" x="235" y="120" text-anchor="middle">175 Wh</text>
  <text class="fig-text" x="12" y="135">lower fence</text>
  <text class="fig-note" x="135" y="135" text-anchor="middle">quartiles</text>
  <text class="fig-text" x="235" y="135" text-anchor="middle">upper fence</text>
</svg>
```

```html figure=cut
<svg viewBox="0 0 300 154" role="img" aria-label="Histogram of the training target from 10 to 300 Wh, one bar per value. The tallest bar is 3,480 rows at 50 Wh. The upper fence is at 175 Wh; the 1,775 rows above it would be cut. High demand starts at 210 Wh, to the right of the fence.">
  <style>.cut-in { fill: var(--muted); fill-opacity: 0.55; } .cut-out { fill: var(--accent); } .cut-high { stroke: var(--fg); stroke-dasharray: 3 3; }</style>
  <rect class="cut-in" x="33.6" y="127.4" width="6" height="0.6"/>
  <rect class="cut-in" x="42.2" y="119.3" width="6" height="8.7" data-value="329" data-dim="h"/>
  <rect class="cut-in" x="50.8" y="109.8" width="6" height="18.2" data-value="687" data-dim="h"/>
  <rect class="cut-in" x="59.4" y="78.7" width="6" height="49.3" data-value="1863" data-dim="h"/>
  <rect class="cut-in" x="68.0" y="36.0" width="6" height="92.0" data-value="3480" data-dim="h"/>
  <rect class="cut-in" x="76.6" y="65.0" width="6" height="63.0" data-value="2382" data-dim="h"/>
  <rect class="cut-in" x="85.2" y="96.6" width="6" height="31.4" data-value="1186" data-dim="h"/>
  <rect class="cut-in" x="93.8" y="104.5" width="6" height="23.5" data-value="890" data-dim="h"/>
  <rect class="cut-in" x="102.4" y="107.1" width="6" height="20.9" data-value="790" data-dim="h"/>
  <rect class="cut-in" x="111.0" y="107.9" width="6" height="20.1" data-value="761" data-dim="h"/>
  <rect class="cut-in" x="119.6" y="113.3" width="6" height="14.7" data-value="555" data-dim="h"/>
  <rect class="cut-in" x="128.2" y="117.5" width="6" height="10.5" data-value="396" data-dim="h"/>
  <rect class="cut-in" x="136.8" y="121.0" width="6" height="7.0" data-value="263" data-dim="h"/>
  <rect class="cut-in" x="145.4" y="123.1" width="6" height="4.9" data-value="185" data-dim="h"/>
  <rect class="cut-in" x="154.0" y="125.0" width="6" height="3.0"/>
  <rect class="cut-in" x="162.6" y="126.3" width="6" height="1.7"/>
  <rect class="cut-in" x="171.2" y="126.6" width="6" height="1.4"/>
  <rect class="cut-out" x="179.8" y="126.2" width="6" height="1.8"/>
  <rect class="cut-out" x="188.4" y="126.2" width="6" height="1.8"/>
  <rect class="cut-out" x="197.0" y="126.8" width="6" height="1.2"/>
  <rect class="cut-out" x="205.6" y="126.5" width="6" height="1.5"/>
  <rect class="cut-out" x="214.2" y="126.4" width="6" height="1.6"/>
  <rect class="cut-out" x="222.8" y="126.2" width="6" height="1.8"/>
  <rect class="cut-out" x="231.4" y="126.3" width="6" height="1.7"/>
  <rect class="cut-out" x="240.0" y="126.4" width="6" height="1.6"/>
  <rect class="cut-out" x="248.6" y="126.1" width="6" height="1.9"/>
  <rect class="cut-out" x="257.2" y="126.2" width="6" height="1.8"/>
  <rect class="cut-out" x="265.8" y="126.2" width="6" height="1.8"/>
  <rect class="cut-out" x="274.4" y="126.6" width="6" height="1.4"/>
  <rect class="cut-out" x="283.0" y="126.3" width="6" height="1.7"/>
  <path class="fig-line" d="M24 128 H292 M28 128 V132 M114 128 V132 M200 128 V132 M286 128 V132"/>
  <text class="fig-note" x="28" y="145" text-anchor="middle">0</text>
  <text class="fig-note" x="114" y="145" text-anchor="middle">100</text>
  <text class="fig-note" x="200" y="145" text-anchor="middle">200</text>
  <text class="fig-note" x="296" y="145" text-anchor="end">300 Wh</text>
  <path class="fig-line fig-focus" d="M178.5 30 V128"/>
  <text class="fig-text" x="185" y="40">fence 175 Wh</text>
  <text class="fig-text" x="185" y="56">1,775 rows cut</text>
  <path class="fig-line cut-high" d="M204.3 84 V128"/>
  <text class="fig-note" x="211" y="94">high demand</text>
  <text class="fig-note" x="211" y="108">from 210 Wh</text>
  <text class="fig-note" x="92" y="40">3,480 rows</text>
  <text class="fig-note" x="92" y="54">at 50 Wh</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 118" role="img" aria-label="MAE on the test file in two groups. Normal rows, 3,622: 29.7 Wh with all training rows kept, 16.4 Wh with the target cut at the fence. High-demand rows, 325: 196.2 Wh with all rows kept, 260.7 Wh with the target cut.">
  <style>.groups-quiet { fill: var(--muted); fill-opacity: 0.55; } .groups-focus { fill: var(--accent); }</style>
  <text class="fig-note" x="12" y="16">3,622 normal rows, MAE in Wh</text>
  <rect class="groups-quiet" x="12" y="22" width="16.4" height="10" data-value="29.74" data-dim="w"/>
  <text class="fig-note" x="35" y="31">all rows kept 29.7</text>
  <rect class="groups-focus" x="12" y="36" width="9" height="10" data-value="16.37" data-dim="w"/>
  <text class="fig-text" x="27" y="45">target cut 16.4</text>
  <text class="fig-note" x="12" y="70">325 high-demand rows, MAE in Wh</text>
  <rect class="groups-quiet" x="12" y="76" width="107.9" height="10" data-value="196.15" data-dim="w"/>
  <text class="fig-note" x="126" y="85">all rows kept 196.2</text>
  <rect class="groups-focus" x="12" y="90" width="143.4" height="10" data-value="260.68" data-dim="w"/>
  <text class="fig-text" x="162" y="99">target cut 260.7</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 114" role="img" aria-label="The overall test MAE split into a part from the normal rows and a part from the high-demand rows, each part being the group's MAE times its rows divided by all 3,947 test rows. All rows kept: 27.3 plus 16.2, a total of 43.4 Wh. Target cut at the fence: 15.0 plus 21.5, a total of 36.5 Wh.">
  <style>.share-quiet { fill: var(--muted); fill-opacity: 0.55; } .share-focus { fill: var(--accent); }</style>
  <text class="fig-note" x="12" y="16">all rows kept: 43.4</text>
  <rect class="share-quiet" x="12" y="22" width="163.7" height="12" data-value="27.29" data-dim="w"/>
  <rect class="share-quiet" x="178.7" y="22" width="96.9" height="12" data-value="16.15" data-dim="w"/>
  <text class="fig-note" x="12" y="48">normal 27.3</text>
  <text class="fig-note" x="275.7" y="48" text-anchor="end">high demand 16.2</text>
  <text class="fig-text" x="12" y="74">target cut: 36.5</text>
  <rect class="share-focus" x="12" y="80" width="90.1" height="12" data-value="15.02" data-dim="w"/>
  <rect class="share-focus" x="105.1" y="80" width="128.8" height="12" data-value="21.46" data-dim="w"/>
  <text class="fig-text" x="12" y="106">normal 15.0</text>
  <text class="fig-note" x="233.9" y="106" text-anchor="end">high demand 21.5</text>
</svg>
```

```html figure=visibility
<svg viewBox="0 0 300 154" role="img" aria-label="Histogram of visibility in the training file from 0 to 68 km. The tallest bar, 36.5 to 40.5 km, holds 5,930 rows, 5,263 of them at exactly 40 km. The lower fence is at 12.5 km with 152 rows below it, and the upper fence is at 56.5 km with 2,175 rows above it.">
  <style>.visibility-in { fill: var(--muted); fill-opacity: 0.55; } .visibility-out { fill: var(--accent); }</style>
  <rect class="visibility-out" x="26.7" y="127.2" width="13.6" height="0.8"/>
  <rect class="visibility-out" x="41.9" y="127.4" width="13.6" height="0.6"/>
  <rect class="visibility-out" x="57.1" y="127.2" width="13.6" height="0.8"/>
  <rect class="visibility-in" x="72.3" y="127.4" width="13.6" height="0.6"/>
  <rect class="visibility-in" x="87.5" y="124.1" width="13.6" height="3.9" data-value="277" data-dim="h"/>
  <rect class="visibility-in" x="102.7" y="104.7" width="13.6" height="23.3" data-value="1643" data-dim="h"/>
  <rect class="visibility-in" x="117.9" y="104.4" width="13.6" height="23.6" data-value="1665" data-dim="h"/>
  <rect class="visibility-in" x="133.1" y="111.9" width="13.6" height="16.1" data-value="1135" data-dim="h"/>
  <rect class="visibility-in" x="148.3" y="110.4" width="13.6" height="17.6" data-value="1239" data-dim="h"/>
  <rect class="visibility-in" x="163.5" y="44.0" width="13.6" height="84.0" data-value="5930" data-dim="h"/>
  <rect class="visibility-in" x="178.7" y="122.0" width="13.6" height="6.0" data-value="424" data-dim="h"/>
  <rect class="visibility-in" x="193.9" y="123.6" width="13.6" height="4.4" data-value="311" data-dim="h"/>
  <rect class="visibility-in" x="209.1" y="121.8" width="13.6" height="6.2" data-value="440" data-dim="h"/>
  <rect class="visibility-in" x="224.3" y="123.1" width="13.6" height="4.9" data-value="348" data-dim="h"/>
  <rect class="visibility-out" x="239.5" y="121.1" width="13.6" height="6.9" data-value="484" data-dim="h"/>
  <rect class="visibility-out" x="254.7" y="107.2" width="13.6" height="20.8" data-value="1471" data-dim="h"/>
  <rect class="visibility-out" x="269.9" y="124.9" width="13.6" height="3.1" data-value="220" data-dim="h"/>
  <path class="fig-line" d="M20 128 H292 M24 128 V132 M100 128 V132 M176 128 V132 M252 128 V132"/>
  <text class="fig-note" x="24" y="145" text-anchor="middle">0</text>
  <text class="fig-note" x="100" y="145" text-anchor="middle">20</text>
  <text class="fig-note" x="176" y="145" text-anchor="middle">40</text>
  <text class="fig-note" x="252" y="145" text-anchor="middle">60 km</text>
  <path class="fig-line fig-focus" d="M71.5 66 V128 M238.7 66 V128"/>
  <text class="fig-text" x="24" y="44">152 rows below</text>
  <text class="fig-text" x="24" y="58">12.5 km</text>
  <text class="fig-text" x="292" y="44" text-anchor="end">2,175 rows above</text>
  <text class="fig-text" x="292" y="58" text-anchor="end">56.5 km</text>
  <text class="fig-note" x="158" y="84" text-anchor="end">5,930 rows</text>
</svg>
```
