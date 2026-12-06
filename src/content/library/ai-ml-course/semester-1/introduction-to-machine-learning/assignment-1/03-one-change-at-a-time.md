---
title: "[Draft] Q4: one change at a time"
date: 2026-12-07
description: "Six decisions of the Q3 pipeline are each changed alone and the model is trained again. Four change nothing, one moves MAE a little, and the log target moves MAE and RMSE in opposite directions."
---

Question 4 asks you to change a few of the choices made while preparing the data, one at a time, and say which ones moved the score. Preprocessing is what is done to the data before the model sees it, such as filling gaps, and feature engineering is making new columns from the ones given, such as the hour of day from a timestamp.

Most differences turn out to be fractions of a watt-hour (Wh), so a rule has to say whether a difference is real or luck. And a decision that changes nothing still needs a reason, or the result could be a bug.

## The way in: a grid with one change per column

The start is the model from [Q2 and Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/), called the Q3 setup here: readings cleaned as in [Q1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/), seven time features made from the timestamp, every sensor and both categorical columns kept, and the target left in Wh. It scores an MAE of 43.44 Wh and an RMSE of 79.95 Wh on the test file. MAE is the average size of a miss, and RMSE is the square root of the average squared miss, so it is ruled by the largest misses ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)).

```figure
grid
A filled square is the one decision changed in that run. Run 1 skips the Q1 cleaning and uses the raw readings, 2 removes the time features, 3 drops RH_6, 4 drops occupancy_level, 5 drops tariff_band, and 6 trains on the logarithm of the target.
```

Each run differs from the Q3 setup in one square, so if its score differs, that square is the only possible cause. Had the time features and the tariff band been removed together, a changed score would not say which of the two did it, and an unchanged score could hide one that helped and one that hurt.

Each of the six was a real choice in Q1 or Q3. `RH_6` is the outdoor humidity sensor that Q1 found stuck at its floor value. `occupancy_level` and `tariff_band` are the two categorical columns, which the pipeline turns into one column of 0 and 1 per category (one-hot encoding). In code, a run is a pair of feature tables and a flag:

```python
q4_variants = {
    "Q3 setup": (X_train, X_test, False),
    "No time features": (
        X_train.drop(columns=TIME_FEATURES),
        X_test.drop(columns=TIME_FEATURES), False),
    "Raw readings (no Q1 cleaning)": (
        make_X(train), make_X(test), False),
    # ... RH_6, occupancy_level, tariff_band
    "Log target": (X_train, X_test, True),
}
```

`drop(columns=...)` is the pandas call that returns a table without the named columns. `make_X` is the Q3 function that builds the feature table, here fed the raw file in place of the cleaned one.

Everything else is held fixed: the model type (Lasso, the one Q3 selected), the rows, the test file, and the way alpha is chosen. Alpha is the strength of Lasso's penalty ([Lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)). Each run chooses it again by the cross-validation of Q3, where five folds are cut in time order and each is scored on rows that come after the rows it trained on ([folds in time order](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/)). An alpha tuned for 39 columns may be wrong for 32, and a run with the wrong alpha would score worse for a reason other than the decision under test.

## When a difference counts as a change

Two different models rarely score the same, so the rule is set before looking at the results. The test file covers 28 days. With 28 other days, every score would be a little different, and so would every difference between two scores.

The check imitates that. It draws 28 days from the 28 at random, with replacement, so some days appear twice and some not at all. On the rows of those days it computes the variant's MAE minus the Q3 setup's MAE, and the same for RMSE. It does this 1,000 times and keeps the middle 95 percent of the differences. This method is called the bootstrap.

```python
rng = np.random.default_rng(SEED)   # SEED is 42
draws = [np.concatenate(
             [rows_by_day[i]
              for i in rng.integers(0, 28, 28)])
         for _ in range(1000)]
```

`rng.integers(0, 28, 28)` gives 28 random day numbers from 0 to 27, and `rows_by_day[i]` holds the row numbers of day `i`. Whole days are drawn, not single rows, because a row and the row 10 minutes later are near copies. Drawing single rows would treat 3,947 rows as 3,947 separate pieces of evidence and make every range too narrow.

The rule is that a difference counts as a change when its 95 percent range does not include zero. If the range includes zero, a different draw of the 28 days could have turned the difference the other way.

Before the next two figures, guess which of the six changes moved the score most.

## What moved MAE

```figure
mae
Change in MAE against the Q3 setup, with its 95 percent range. Left of zero is better. The log target and the tariff band are clear of zero; three changes round to 0.00.
```

The log target brings MAE down to 37.15 Wh, the only run that beats the persistence baseline of Q2 (41.73 Wh), which predicts that energy in 30 minutes equals energy now.

| Run | Change | 95 % range |
| --- | --- | --- |
| raw readings | 0.00 | 0.00 to 0.00 |
| no time features | +0.03 | -0.39 to +0.40 |
| no RH_6 | 0.00 | 0.00 to 0.00 |
| no occupancy | 0.00 | 0.00 to 0.00 |
| no tariff_band | -1.45 | -1.89 to -1.04 |
| log target | -6.29 | -7.60 to -4.94 |

Values are in Wh, rounded to two decimals as the notebook prints them, and negative is better. The three runs at 0.00 move no test prediction by as much as 0.01 Wh.

## What moved RMSE

```figure
rmse
The same six changes, measured by RMSE on the same scale. Every range touches zero, and the log target leans to the worse side.
```

No change passes the rule for RMSE. The log target raises it to 81.42 Wh. The test file alone cannot settle that, but the training file agrees with the direction: the cross-validation RMSE rises from 89.62 to 92.81 Wh.

| Run | Change | 95 % range |
| --- | --- | --- |
| raw readings | 0.00 | 0.00 to 0.00 |
| no time features | +0.18 | -0.13 to +0.49 |
| no RH_6 | 0.00 | 0.00 to 0.00 |
| no occupancy | 0.00 | 0.00 to 0.00 |
| no tariff_band | +0.05 | -0.40 to +0.47 |
| log target | +1.47 | -0.69 to +3.39 |

## Why three runs changed nothing

"No change" is a finding only when its cause is known; otherwise the change may never have reached the model. With raw readings, with `RH_6` dropped and with `occupancy_level` dropped, it did not. Lasso sets the weights of weak features to exactly zero, and in Q3 it kept 11 of 39. In the training file the Q1 cleaning changed nine sensor columns (`RH_1`, `T2`, `RH_3`, `T5`, `RH_6`, `RH_7`, `RH_8`, `T9`, `RH_9`), and in the test file it also changed `T1`, `T7`, `RH_2` and `RH_4`. All thirteen have a weight of zero, as do the three occupancy columns. A column whose weight is zero cannot change a prediction, whatever it holds.

So this result is about Lasso and says little about the cleaning. The two sensor runs were repeated with Ridge, which shrinks weights without setting any to zero ([Ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)). There, raw readings gave an MAE 0.62 Wh lower than cleaned ones, and dropping `RH_6` one 0.58 Wh lower, both with ranges clear of zero and no change in RMSE. Most of that gap is `RH_6`: its stuck readings, 31 percent of the test rows, are filled with the training median, a winter value used in May. Q1 had already called that fix weak.

## The tariff band is a coarse clock

```figure
clock
The tariff band is set by the hour alone. A model without the hour features can still read the time of day from the band, in three steps. The unlabelled box, from 21:00, is off-peak again.
```

Each hour of the day has one tariff band, in both files. That explains the run without time features, where the predictions change and the score does not: Lasso reads the time of day from the band instead, and the off-peak column gets a weight of $-36.65$ Wh.

One more run tested this by removing both the time features and `tariff_band`. RMSE rose by 1.02 Wh, with a range of +0.16 to +1.79 that excludes zero, and the cross-validation RMSE rose to 91.08 Wh. MAE did not change (-0.00, range -1.23 to +1.21). So the time of day helps RMSE, and the model can take it from either source. This run changes two decisions, so it is a check on the explanation, not the effect of either decision.

Dropping the band and keeping the hour features gave the one small MAE gain, most likely through alpha. That run chose a stronger alpha, 3.16 against 1.78, and kept 7 of 36 features, losing `Windspeed` and `dow_sin` (a day-of-week feature) as well as the band. Two extra fits, made after the notebook, separate the two changes: with the band dropped and alpha held at 1.78, MAE is 43.56 Wh, no gain; with the band kept and alpha at 3.16, it is 41.94 Wh, the same gain. The stronger alpha shrinks the peak column's weight from 18.17 to 1.61 Wh, so predictions from 17:00 to 21:00 fall from 144.7 to 134.1 Wh on average, closer to the typical test row in those hours (median 110 Wh). Ordinary rows gain and bursts lose, a smaller form of the log target's trade.

## Why the log target splits the two scores

```figure
aim
Most training rows are near 60 Wh, and a thin tail of bursts pulls the mean up to 98 Wh. With no features at all, a model fitted in Wh would predict 98 for every row, and one fitted in logarithms 73.
```

Least squares, which fits by making the sum of squared errors as small as possible ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), aims at the mean: no other single number has a smaller squared error over a set of values. Lasso is least squares plus a penalty. In Wh the mean is 98.0, pulled well above the typical row by bursts of several hundred Wh. With the target as $\log(1 + y)$, the model aims at the mean of the logarithms, 73.2 Wh once turned back: a logarithm shrinks large values much more than small ones, so the bursts pull far less.

The fitted models move the same way. The Q3 setup predicts 104.5 Wh on average over the test file and the log run 91.3 Wh, where the actual mean is 96.4 Wh and the median 60 Wh. In scikit-learn the log target is a wrapper around the whole pipeline:

```python
pipe = TransformedTargetRegressor(
    regressor=pipe,
    func=np.log1p, inverse_func=np.expm1)
```

`TransformedTargetRegressor` applies `func` to the target before fitting and `inverse_func` to every prediction. `np.log1p(y)` is $\log(1 + y)$ and `np.expm1(p)` is $e^p - 1$, its exact inverse. Predictions come back in Wh, so the scores can be compared with the other runs.

Cross-validation chose alpha again for this run: it fell from 1.78 to 0.01, with 15 of 39 features kept. In logarithms a typical target is about 4, not tens or hundreds of Wh, so errors and weights are far smaller numbers and the same alpha would be a far stronger penalty.

```figure
groups
MAE in Wh by group, test file. On average, the log target is 8.8 Wh better in the many normal rows and 22.5 Wh worse in the few high rows.
```

The split at 210 Wh is the one [Q9](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/07-high-demand-and-deployment/) uses for high demand. MAE counts every row once. On average the 3,622 normal rows gain 8.8 Wh each, about 32,000 Wh in all, and the 325 high rows lose 22.5 Wh each, about 7,300 Wh. The net gain, spread over the 3,947 rows, is 6.29 Wh a row: the fall in MAE.

RMSE squares each miss first. A miss of 20 Wh adds 400 to the sum and a miss of 200 Wh adds 40,000, as much as a hundred of the small ones. The high rows already hold the largest misses, and the log target makes them larger, so the squared sum grows even though most rows improved.

## How the answer follows

Two decisions changed performance: the log target (MAE 6.29 Wh better; RMSE 1.47 Wh worse, which the test file alone does not settle) and dropping `tariff_band` (MAE 1.45 Wh better, most likely through the stronger alpha chosen with it; RMSE unchanged). Four did not: the Q1 cleaning, `RH_6` and `occupancy_level`, because Lasso gives those columns no weight, and the time features, because the tariff band carries the same clock.

The Q3 setup is kept for the later questions. Q3 selected its model by the lowest cross-validation RMSE on the training file, and under that rule no run beats it: 89.62 Wh, against 92.81 for the log target and 89.82 without the tariff band; the run without `occupancy_level` ties at 89.62 when rounded (89.6246 against 89.6239). Choosing the log target for its test MAE would be choosing a model on the test file, and it would give up accuracy in the bursts, the rows that planning for peak demand depends on. If the typical error counted for more than the large misses, the log target would be the better model.

There are three limits. The verdicts for the cleaning and the two dropped columns hold for Lasso only. The test file is one month, and the 95 percent ranges cover only which of its days were drawn, not every way a later month could differ from May. The ranges also hold each trained model fixed, so they leave out the variation that training on other rows would add.

## Test yourself

1. Removing the time features changed MAE by 0.03 Wh. What had to be checked before reporting "time of day does not matter", and what did the check show?
2. Three runs gave a change of 0.00 to two decimals. Why is that different from the 0.03 of the time features, and which model would you use to test the cleaning properly?
3. Why does each run choose its own alpha, when the method is to change one thing at a time?
4. A team trains a model on the log of house prices. Its MAE falls and its RMSE rises. Without seeing the data, what does that say about the prices and about where the model got worse?
5. From week 4: one miss of 200 Wh and one hundred misses of 20 Wh. Which adds more to MAE's sum, and which to RMSE's?
6. Sketch the grid of the first figure from memory, and add the column for the check run that changed two decisions.

> **Answers.**
>
> 1. Whether another column carries the same information. `tariff_band` is fixed by the hour and stood in for the time features. With both removed, RMSE rose by 1.02 Wh, with a range that excludes zero, though MAE did not move.
> 2. No prediction moved by 0.01 Wh, because every changed column has a Lasso weight of zero: the change never reached the model. With the time features the predictions moved and the score did not. Ridge keeps every feature, and with it the raw readings scored 0.62 Wh better on MAE.
> 3. Alpha is a setting chosen by cross-validation, and its best value depends on the columns and on the target's units: 1.78 in Wh, 0.01 in logarithms. Keeping the Q3 alpha would test the decision together with a badly tuned penalty, so the way alpha is chosen is what stays fixed. The cost is that a run can move the score through its new alpha, as the `tariff_band` run most likely did.
> 4. The prices are right-skewed: many ordinary houses and a few very expensive ones. The model became more accurate for ordinary houses and less accurate for the expensive ones, whose large misses rule RMSE.
> 5. MAE: the hundred small misses add 2,000 and the large one 200. RMSE: they tie, since $100 \times 20^2 = 40{,}000 = 200^2$.
> 6. Six rows (Q1 cleaning, time features, RH_6, occupancy_level, tariff_band, target) and a Q3 column with no filled square, then six columns with one filled square each, on the diagonal. The check column has two filled squares: time features and tariff_band.

## Figures

```html figure=grid
<svg viewBox="0 0 300 180" role="img" aria-label="A grid of six decisions by seven runs. In the Q3 run no decision is changed. In each of runs 1 to 6 exactly one decision is changed: run 1 the Q1 cleaning, run 2 the time features, run 3 RH_6, run 4 occupancy_level, run 5 tariff_band, run 6 the target.">
  <style>.grid-on { fill: var(--accent); stroke: var(--accent); } .grid-off { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">one column is one trained model</text>
  <text class="fig-text" x="136" y="40" text-anchor="middle">Q3</text>
  <text class="fig-note" x="160" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="184" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="208" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="232" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="256" y="40" text-anchor="middle">5</text>
  <text class="fig-note" x="280" y="40" text-anchor="middle">6</text>
  <path class="fig-line" d="M148 30 V172" stroke-dasharray="3 3"/>
  <g data-count="6">
  <text class="fig-note" x="8" y="64">Q1 cleaning</text>
  <rect class="grid-off" x="130" y="54" width="12" height="12"/>
  <rect class="grid-on" data-item x="154" y="54" width="12" height="12"/>
  <rect class="grid-off" x="178" y="54" width="12" height="12"/>
  <rect class="grid-off" x="202" y="54" width="12" height="12"/>
  <rect class="grid-off" x="226" y="54" width="12" height="12"/>
  <rect class="grid-off" x="250" y="54" width="12" height="12"/>
  <rect class="grid-off" x="274" y="54" width="12" height="12"/>
  <text class="fig-note" x="8" y="84">time features</text>
  <rect class="grid-off" x="130" y="74" width="12" height="12"/>
  <rect class="grid-off" x="154" y="74" width="12" height="12"/>
  <rect class="grid-on" data-item x="178" y="74" width="12" height="12"/>
  <rect class="grid-off" x="202" y="74" width="12" height="12"/>
  <rect class="grid-off" x="226" y="74" width="12" height="12"/>
  <rect class="grid-off" x="250" y="74" width="12" height="12"/>
  <rect class="grid-off" x="274" y="74" width="12" height="12"/>
  <text class="fig-note" x="8" y="104">RH_6</text>
  <rect class="grid-off" x="130" y="94" width="12" height="12"/>
  <rect class="grid-off" x="154" y="94" width="12" height="12"/>
  <rect class="grid-off" x="178" y="94" width="12" height="12"/>
  <rect class="grid-on" data-item x="202" y="94" width="12" height="12"/>
  <rect class="grid-off" x="226" y="94" width="12" height="12"/>
  <rect class="grid-off" x="250" y="94" width="12" height="12"/>
  <rect class="grid-off" x="274" y="94" width="12" height="12"/>
  <text class="fig-note" x="8" y="124">occupancy_level</text>
  <rect class="grid-off" x="130" y="114" width="12" height="12"/>
  <rect class="grid-off" x="154" y="114" width="12" height="12"/>
  <rect class="grid-off" x="178" y="114" width="12" height="12"/>
  <rect class="grid-off" x="202" y="114" width="12" height="12"/>
  <rect class="grid-on" data-item x="226" y="114" width="12" height="12"/>
  <rect class="grid-off" x="250" y="114" width="12" height="12"/>
  <rect class="grid-off" x="274" y="114" width="12" height="12"/>
  <text class="fig-note" x="8" y="144">tariff_band</text>
  <rect class="grid-off" x="130" y="134" width="12" height="12"/>
  <rect class="grid-off" x="154" y="134" width="12" height="12"/>
  <rect class="grid-off" x="178" y="134" width="12" height="12"/>
  <rect class="grid-off" x="202" y="134" width="12" height="12"/>
  <rect class="grid-off" x="226" y="134" width="12" height="12"/>
  <rect class="grid-on" data-item x="250" y="134" width="12" height="12"/>
  <rect class="grid-off" x="274" y="134" width="12" height="12"/>
  <text class="fig-note" x="8" y="164">target</text>
  <rect class="grid-off" x="130" y="154" width="12" height="12"/>
  <rect class="grid-off" x="154" y="154" width="12" height="12"/>
  <rect class="grid-off" x="178" y="154" width="12" height="12"/>
  <rect class="grid-off" x="202" y="154" width="12" height="12"/>
  <rect class="grid-off" x="226" y="154" width="12" height="12"/>
  <rect class="grid-off" x="250" y="154" width="12" height="12"/>
  <rect class="grid-on" data-item x="274" y="154" width="12" height="12"/>
  </g>
</svg>
```

```html figure=mae
<svg viewBox="0 0 300 172" role="img" aria-label="Change in MAE from the Q3 setup for six single changes, with 95 percent ranges. Log target: minus 6.29 Wh, range minus 7.60 to minus 4.94. No tariff_band: minus 1.45, range minus 1.89 to minus 1.04. No time features: plus 0.03, range minus 0.39 to plus 0.40. Raw readings, no RH_6 and no occupancy: zero to two decimals.">
  <style>.mae-on { fill: var(--accent); stroke: var(--accent); } .mae-off { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">MAE change, Wh</text>
  <path class="fig-line" d="M236 24 V146" stroke-dasharray="3 3"/>
  <path class="fig-line" d="M124 146 H292"/>
  <path class="fig-line" d="M152 146 v4"/>
  <text class="fig-note" x="152" y="164" text-anchor="middle">-6</text>
  <path class="fig-line" d="M180 146 v4"/>
  <text class="fig-note" x="180" y="164" text-anchor="middle">-4</text>
  <path class="fig-line" d="M208 146 v4"/>
  <text class="fig-note" x="208" y="164" text-anchor="middle">-2</text>
  <path class="fig-line" d="M236 146 v4"/>
  <text class="fig-note" x="236" y="164" text-anchor="middle">0</text>
  <path class="fig-line" d="M264 146 v4"/>
  <text class="fig-note" x="264" y="164" text-anchor="middle">+2</text>
  <text class="fig-note" x="8" y="40">raw readings</text>
  <path class="mae-off" d="M236 31.5 L240.5 36 L236 40.5 L231.5 36 Z"/>
  <text class="fig-note" x="8" y="60">no time features</text>
  <path class="fig-line" d="M230.5 56 H241.6 M230.5 52 v8 M241.6 52 v8"/>
  <path class="mae-off" d="M236.4 51.5 L240.9 56 L236.4 60.5 L231.9 56 Z"/>
  <text class="fig-note" x="8" y="80">no RH_6</text>
  <path class="mae-off" d="M236 71.5 L240.5 76 L236 80.5 L231.5 76 Z"/>
  <text class="fig-note" x="8" y="100">no occupancy</text>
  <path class="mae-off" d="M236 91.5 L240.5 96 L236 100.5 L231.5 96 Z"/>
  <text class="fig-note" x="8" y="120">no tariff_band</text>
  <path class="fig-line fig-focus" d="M209.5 116 H221.4 M209.5 112 v8 M221.4 112 v8"/>
  <path class="mae-on" d="M215.7 111.5 L220.2 116 L215.7 120.5 L211.2 116 Z"/>
  <text class="fig-note" x="8" y="140">log target</text>
  <path class="fig-line fig-focus" d="M129.6 136 H166.8 M129.6 132 v8 M166.8 132 v8"/>
  <path class="mae-on" d="M147.9 131.5 L152.4 136 L147.9 140.5 L143.4 136 Z"/>
</svg>
```

```html figure=rmse
<svg viewBox="0 0 300 172" role="img" aria-label="Change in RMSE from the Q3 setup for the same six single changes. Log target: plus 1.47 Wh, range minus 0.69 to plus 3.39. No time features: plus 0.18, range minus 0.13 to plus 0.49. No tariff_band: plus 0.05, range minus 0.40 to plus 0.47. Raw readings, no RH_6 and no occupancy: zero to two decimals. Every range touches zero.">
  <style>.rmse-on { fill: var(--accent); stroke: var(--accent); } .rmse-off { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">RMSE change, Wh</text>
  <path class="fig-line" d="M236 24 V146" stroke-dasharray="3 3"/>
  <path class="fig-line" d="M124 146 H292"/>
  <path class="fig-line" d="M152 146 v4"/>
  <text class="fig-note" x="152" y="164" text-anchor="middle">-6</text>
  <path class="fig-line" d="M180 146 v4"/>
  <text class="fig-note" x="180" y="164" text-anchor="middle">-4</text>
  <path class="fig-line" d="M208 146 v4"/>
  <text class="fig-note" x="208" y="164" text-anchor="middle">-2</text>
  <path class="fig-line" d="M236 146 v4"/>
  <text class="fig-note" x="236" y="164" text-anchor="middle">0</text>
  <path class="fig-line" d="M264 146 v4"/>
  <text class="fig-note" x="264" y="164" text-anchor="middle">+2</text>
  <text class="fig-note" x="8" y="40">raw readings</text>
  <path class="rmse-off" d="M236 31.5 L240.5 36 L236 40.5 L231.5 36 Z"/>
  <text class="fig-note" x="8" y="60">no time features</text>
  <path class="fig-line" d="M234.2 56 H242.9 M234.2 52 v8 M242.9 52 v8"/>
  <path class="rmse-off" d="M238.5 51.5 L243.0 56 L238.5 60.5 L234.0 56 Z"/>
  <text class="fig-note" x="8" y="80">no RH_6</text>
  <path class="rmse-off" d="M236 71.5 L240.5 76 L236 80.5 L231.5 76 Z"/>
  <text class="fig-note" x="8" y="100">no occupancy</text>
  <path class="rmse-off" d="M236 91.5 L240.5 96 L236 100.5 L231.5 96 Z"/>
  <text class="fig-note" x="8" y="120">no tariff_band</text>
  <path class="fig-line" d="M230.4 116 H242.6 M230.4 112 v8 M242.6 112 v8"/>
  <path class="rmse-off" d="M236.7 111.5 L241.2 116 L236.7 120.5 L232.2 116 Z"/>
  <text class="fig-note" x="8" y="140">log target</text>
  <path class="fig-line" d="M226.3 136 H283.5 M226.3 132 v8 M283.5 132 v8"/>
  <path class="rmse-off" d="M256.6 131.5 L261.1 136 L256.6 140.5 L252.1 136 Z"/>
</svg>
```

```html figure=clock
<svg viewBox="0 0 300 164" role="img" aria-label="Mean energy 30 minutes ahead for each hour of the day in the training file, as 24 bars, from 47 Wh at 02:00 to 198 Wh at 18:00. Under the bars a strip shows the tariff band of each hour: off-peak from 21:00 to 07:00, standard from 07:00 to 17:00, peak from 17:00 to 21:00.">
  <style>.clock-bar { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">mean energy by hour, Wh</text>
  <g data-count="24">
  <rect class="clock-bar" data-item data-value="52" data-dim="h" x="19" y="87.1" width="9" height="22.9"/>
  <rect class="clock-bar" data-item data-value="49" data-dim="h" x="30" y="88.4" width="9" height="21.6"/>
  <rect class="clock-bar" data-item data-value="47" data-dim="h" x="41" y="89.3" width="9" height="20.7"/>
  <rect class="clock-bar" data-item data-value="48" data-dim="h" x="52" y="88.9" width="9" height="21.1"/>
  <rect class="clock-bar" data-item data-value="49" data-dim="h" x="63" y="88.4" width="9" height="21.6"/>
  <rect class="clock-bar" data-item data-value="53" data-dim="h" x="74" y="86.7" width="9" height="23.3"/>
  <rect class="clock-bar" data-item data-value="63" data-dim="h" x="85" y="82.3" width="9" height="27.7"/>
  <rect class="clock-bar" data-item data-value="84" data-dim="h" x="96" y="73.0" width="9" height="37.0"/>
  <rect class="clock-bar" data-item data-value="117" data-dim="h" x="107" y="58.5" width="9" height="51.5"/>
  <rect class="clock-bar" data-item data-value="113" data-dim="h" x="118" y="60.3" width="9" height="49.7"/>
  <rect class="clock-bar" data-item data-value="137" data-dim="h" x="129" y="49.7" width="9" height="60.3"/>
  <rect class="clock-bar" data-item data-value="130" data-dim="h" x="140" y="52.8" width="9" height="57.2"/>
  <rect class="clock-bar" data-item data-value="124" data-dim="h" x="151" y="55.4" width="9" height="54.6"/>
  <rect class="clock-bar" data-item data-value="122" data-dim="h" x="162" y="56.3" width="9" height="53.7"/>
  <rect class="clock-bar" data-item data-value="103" data-dim="h" x="173" y="64.7" width="9" height="45.3"/>
  <rect class="clock-bar" data-item data-value="113" data-dim="h" x="184" y="60.3" width="9" height="49.7"/>
  <rect class="clock-bar" data-item data-value="124" data-dim="h" x="195" y="55.4" width="9" height="54.6"/>
  <rect class="clock-bar" data-item data-value="175" data-dim="h" x="206" y="33.0" width="9" height="77.0"/>
  <rect class="clock-bar" data-item data-value="198" data-dim="h" x="217" y="22.9" width="9" height="87.1"/>
  <rect class="clock-bar" data-item data-value="132" data-dim="h" x="228" y="51.9" width="9" height="58.1"/>
  <rect class="clock-bar" data-item data-value="119" data-dim="h" x="239" y="57.6" width="9" height="52.4"/>
  <rect class="clock-bar" data-item data-value="87" data-dim="h" x="250" y="71.7" width="9" height="38.3"/>
  <rect class="clock-bar" data-item data-value="60" data-dim="h" x="261" y="83.6" width="9" height="26.4"/>
  <rect class="clock-bar" data-item data-value="55" data-dim="h" x="272" y="85.8" width="9" height="24.2"/>
  </g>
  <text class="fig-note" x="233.5" y="31.9">198</text>
  <text class="fig-note" x="45.5" y="84.3" text-anchor="middle">47</text>
  <rect class="fig-box fig-focus" x="18" y="116" width="77" height="18"/>
  <text class="fig-text" x="56.5" y="129" text-anchor="middle">off-peak</text>
  <rect class="fig-box fig-focus" x="95" y="116" width="110" height="18"/>
  <text class="fig-text" x="150.0" y="129" text-anchor="middle">standard</text>
  <rect class="fig-box fig-focus" x="205" y="116" width="44" height="18"/>
  <text class="fig-text" x="227.0" y="129" text-anchor="middle">peak</text>
  <rect class="fig-box fig-focus" x="249" y="116" width="33" height="18"/>
  <text class="fig-note" x="18" y="150" text-anchor="middle">0:00</text>
  <text class="fig-note" x="95" y="150" text-anchor="middle">7:00</text>
  <text class="fig-note" x="205" y="150" text-anchor="middle">17:00</text>
  <text class="fig-note" x="249" y="150" text-anchor="middle">21:00</text>
</svg>
```

```html figure=aim
<svg viewBox="0 0 300 172" role="img" aria-label="Histogram of energy 30 minutes ahead in the training file, in bins of 20 Wh up to 300 Wh. Most rows lie between 20 and 100 Wh, and a thin tail runs to the right. Three vertical marks: the median at 60 Wh; 73 Wh, what a model with no features predicts when fitted in logarithms; and the mean, 98 Wh, what it predicts when fitted in Wh.">
  <style>.aim-bar { fill: var(--muted); } .aim-ring { fill: var(--bg); stroke: var(--accent); }</style>
  <g data-count="15">
  <rect class="aim-bar" data-item data-value="9" data-dim="h" x="11" y="149.865" width="16" height="0.135"/>
  <rect class="aim-bar" data-item data-value="1016" data-dim="h" x="29" y="134.79" width="16" height="15.21"/>
  <rect class="aim-bar" data-item data-value="5343" data-dim="h" x="47" y="70.0" width="16" height="80.0"/>
  <rect class="aim-bar" data-item data-value="3568" data-dim="h" x="65" y="96.58" width="16" height="53.42"/>
  <rect class="aim-bar" data-item data-value="1680" data-dim="h" x="83" y="124.85" width="16" height="25.15"/>
  <rect class="aim-bar" data-item data-value="1316" data-dim="h" x="101" y="130.3" width="16" height="19.7"/>
  <rect class="aim-bar" data-item data-value="659" data-dim="h" x="119" y="140.13" width="16" height="9.87"/>
  <rect class="aim-bar" data-item data-value="298" data-dim="h" x="137" y="145.54" width="16" height="4.46"/>
  <rect class="aim-bar" data-item data-value="118" data-dim="h" x="155" y="148.23" width="16" height="1.77"/>
  <rect class="aim-bar" data-item data-value="138" data-dim="h" x="173" y="147.93" width="16" height="2.07"/>
  <rect class="aim-bar" data-item data-value="104" data-dim="h" x="191" y="148.44" width="16" height="1.56"/>
  <rect class="aim-bar" data-item data-value="130" data-dim="h" x="209" y="148.05" width="16" height="1.95"/>
  <rect class="aim-bar" data-item data-value="125" data-dim="h" x="227" y="148.13" width="16" height="1.87"/>
  <rect class="aim-bar" data-item data-value="138" data-dim="h" x="245" y="147.93" width="16" height="2.07"/>
  <rect class="aim-bar" data-item data-value="120" data-dim="h" x="263" y="148.20" width="16" height="1.80"/>
  </g>
  <path class="fig-line" d="M10 150 H280"/>
  <text class="fig-note" x="10.0" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="100.0" y="166" text-anchor="middle">100</text>
  <text class="fig-note" x="190.0" y="166" text-anchor="middle">200</text>
  <text class="fig-note" x="280.0" y="166" text-anchor="middle">300</text>
  <path class="fig-line" d="M64.0 9 V150" stroke-dasharray="3 3"/>
  <text class="fig-note" x="71.0" y="16">median 60</text>
  <path class="fig-line fig-focus" d="M75.9 33 V150"/>
  <circle class="aim-ring" cx="75.9" cy="30" r="3"/>
  <text class="fig-text" x="82.9" y="34">log target: 73</text>
  <path class="fig-line fig-focus" d="M98.2 51 V150"/>
  <circle class="aim-ring" cx="98.2" cy="48" r="3"/>
  <text class="fig-text" x="105.2" y="52">Wh target: 98</text>
  <text class="fig-note" x="290" y="88" text-anchor="end">training rows per 20 Wh</text>
  <text class="fig-note" x="290" y="124" text-anchor="end">tail runs to 1,080</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 150" role="img" aria-label="MAE in two groups of test rows. In the 3,622 normal rows, below 210 Wh, MAE falls from 29.7 Wh with the Q3 setup to 20.9 Wh with the log target. In the 325 high rows, 210 Wh and above, MAE rises from 196.2 Wh to 218.7 Wh.">
  <style>.groups-log { fill: var(--accent); stroke: var(--accent); } .groups-q3 { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">3,622 normal rows, below 210 Wh</text>
  <rect class="groups-q3" data-value="29.7" data-dim="w" x="8" y="24" width="32.7" height="12"/>
  <text class="fig-note" x="46.7" y="34">Q3 setup 29.7</text>
  <rect class="groups-log" data-value="20.9" data-dim="w" x="8" y="42" width="23.0" height="12"/>
  <text class="fig-text" x="37.0" y="52">log target 20.9</text>
  <text class="fig-note" x="8" y="86">325 high rows, 210 Wh and above</text>
  <rect class="groups-q3" data-value="196.2" data-dim="w" x="8" y="94" width="215.8" height="12"/>
  <text class="fig-note" x="229.8" y="104">196.2</text>
  <rect class="groups-log" data-value="218.7" data-dim="w" x="8" y="112" width="240.6" height="12"/>
  <text class="fig-text" x="254.6" y="122">218.7</text>
</svg>
```

