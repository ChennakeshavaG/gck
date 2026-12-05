---
title: "[Draft] From a notebook to a full pipeline: what the session did not reach"
date: 2026-11-27
description: "What a regression task on a real table needs around the fit: a first look, time features, a baseline, steps fitted on training rows only inside one Pipeline, alpha chosen by cross-validation, a check for leaked columns, and error by group."
---

The notebooks of this folder each load a small, complete file, fit a model and print a score. A regression task on a real table needs more steps before the fit and more checks after it, and this page adds them from standard practice. Its code was not run: every number is worked by hand from the table below.

A full task runs in three stages: pre-processing, which makes the cells and rows usable, then feature engineering, which shapes the columns, then model fitting. Checks sit around them: a first look, a baseline, a search for leaked columns, and where the errors fall.

The example is a shop that stays open all night. A file records twelve hours in a row. The task is to predict, at the start of each hour, how many items the shop will sell in that hour.

```figure
table
Twelve hours of the shop's record. The outlined cells are the four things to find: two blank cells, the same door count four hours running, and a count below zero.
```

`time` is the start of the hour. `weather` is typed in by the staff. `temp` is in degrees Celsius, from a sensor at the door. `door` is the number of people inside when the hour starts, from a counter at the door. `sales`, the items sold in the hour, is the target.

## What a real table adds

The table has four things that the notebooks' files did not.

- **Gaps.** One `weather` cell and one `temp` cell are blank. Most models stop with an error at a missing value ([Cleaning data and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)).
- **A text column.** `weather` holds words and has to become numbers by one hot encoding ([Feature engineering, binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).
- **A timestamp.** `time` packs the hour and the day into one value, and a model can use neither until each is a column of its own.
- **Faulty readings that are not extreme.** `door` reads 9 for four hours running while sales climb from 12 to 30: a stuck sensor repeats its last value. At 22:00 it reads $-2$, and a count of people cannot be below zero.

Neither fault is an outlier: the box plot rule of [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) puts the fences of this column near $-5$ and 17, and every value lies inside them. Such readings are found by rules written from what the column measures and where its sensor sits.

## Look first

```python
import numpy as np
import pandas as pd

df = pd.read_csv("shop.csv", parse_dates=["time"])
print(df.shape)
df.info()
df.describe()
```

`read_csv` loads the file into a DataFrame, the table type of pandas ([Simple linear regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/)), and `parse_dates` turns the text of `time` into timestamps. `shape` is 12 rows and 5 columns. `info()` lists each column's type and count of filled cells: 11 of 12 for `weather` and `temp`. `describe()` gives the mean, extremes and quartiles of each number column; the smallest value of `door`, $-2$, shows the impossible count. Only the last line of a notebook cell shows its value, so earlier results are wrapped in `print`.

```python
print(df.isna().sum())
print(df["weather"].value_counts(dropna=False))
df["sales"].describe()
```

`isna()` marks each empty cell and `sum()` counts them per column: 1 for `weather`, 1 for `temp`. `value_counts` counts the rows of each category, like `GROUP BY weather` with `COUNT(*)` in SQL: 8 clear, 3 rain and 1 empty. The target's own look gives its range, 2 to 30, and any gaps; a row with no target is dropped, since it can be neither trained on nor scored.

The two rules for `door` take four lines.

```python
run = (df["door"] != df["door"].shift()).cumsum()
length = df.groupby(run)["door"].transform("size")
faulty = (df["door"] < 0) | (length >= 4)
df["door"] = df["door"].mask(faulty)
```

`shift()` moves the column down one row, so the first line starts a new run number whenever a reading differs from the one before. The second counts the rows in each run. The third marks a reading below zero or in a run of four or more, and `mask` replaces each marked reading with NaN, the marker pandas uses for an empty cell: five cells here, the four 9s and the $-2$, now gaps for the fill step. Both rules use fixed limits and learn nothing from the rows, so they can run on the whole table. In use, a run can be flagged only once it has four readings.

## Features from a timestamp

```python
df["hour"] = df["time"].dt.hour
df["dow"] = df["time"].dt.dayofweek
```

`.dt` gives the parts of a timestamp column. `hour` runs from 0 to 23. `dayofweek` runs from 0 for Monday to 6 for Sunday, so the Friday rows get 4 and the Saturday rows 5. Like the `door` rules, they learn nothing from the rows, so they are made before the split.

```figure
clock
The hour as one number, and the hour on a circle. On the line, 23 and 0 are at opposite ends. On the circle they are neighbours.
```

As one number, hour 23 and hour 0 are 23 apart, although midnight comes one hour after 23:00, and a linear model, which multiplies `hour` by one coefficient, treats them as the most different hours of the day. One hot encoding avoids this by giving every hour a column of its own, at the cost of 24 columns and of any sense of order. The other way places the hour on a circle and stores its position as two columns:

$$
\begin{aligned}
\text{hour\_sin} &= \sin\left(\frac{2\pi \cdot \text{hour}}{24}\right) \\
\text{hour\_cos} &= \cos\left(\frac{2\pi \cdot \text{hour}}{24}\right)
\end{aligned}
$$

The sine and cosine of an angle are the position across and the position up of a point on a circle of radius 1. The hour sets the angle, one full turn for 24 hours, and $2\pi$ is a full turn in radians. Hour 0 becomes $(0, 1)$, hour 6 becomes $(1, 0)$, and hour 23 becomes $(-0.26, 0.97)$, right beside hour 0.

```python
angle = 2 * np.pi * df["hour"] / 24
df["hour_sin"] = np.sin(angle)
df["hour_cos"] = np.cos(angle)
```

The day of the week goes on a circle of 7 in the same way, or is one hot encoded as a category. The pipeline below takes `hour` as a number column; run 4 of the log puts `hour_sin` and `hour_cos` in its place.

## A baseline before any model

```figure
split
The first eight hours are training rows, the last four are test rows. The flat line is the mean of the training rows, carried on over the test rows. Each ring is the sales of the hour before.
```

The rows are split by position: the first eight hours for training, the last four for testing ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). Rows in time order are not shuffled: a shuffled split would train on hours later than the ones it tests on, which cannot happen in use.

```python
train, test = df.iloc[:8], df.iloc[8:]
print(train["sales"].describe())
test["sales"].describe()
```

`iloc` picks rows by position; `train_test_split` with `shuffle=False` gives the same split. The two `describe()` outputs compare the parts before any model: a mean of 18 against 6, so the test rows are the quiet night hours.

A **baseline** is a prediction that needs no model, and its score is the number a model has to beat. Two are common in regression:

- The **training mean**: the mean of the target in the training rows, for every row. Here it is $144 / 8 = 18$ items.
- The **persistence baseline**, for rows in time order: each hour is predicted to repeat the hour before.

```figure
base
Both baselines on the four test hours. Each guess is too high, and "over by" is the guess minus the number sold.
```

The mean absolute error, MAE ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)), is 12 items an hour for the training mean and 3 for persistence. A model that cannot get below 3 has learned nothing that last hour's sales did not already say.

```python
from sklearn.metrics import mean_absolute_error

guess = np.full(len(test), train["sales"].mean())
print(mean_absolute_error(test["sales"], guess))

last_hour = df["sales"].shift(1)
mean_absolute_error(test["sales"], last_hour.iloc[8:])
```

`np.full` makes an array that holds 18 four times. `shift(1)` gives each row the sales of the row before it. `mean_absolute_error` takes the actual values, then the predictions, and would print the 12 and the 3 of the figure. `DummyRegressor(strategy="mean")` is the same baseline as a scikit-learn model: its `fit` ignores the features and its `predict` returns the training mean.

R-squared compares a prediction with a flat line at the mean of the rows being scored. The four test hours have a mean of 6, and their squared distances from it add to $25 + 1 + 4 + 16 = 46$. The "over by" amounts in the figure, squared, add to 622 for the training mean and 38 for persistence.

$$
\begin{aligned}
R^2_{\text{mean}} &= 1 - \frac{622}{46} \approx -12.5 \\
R^2_{\text{last hour}} &= 1 - \frac{38}{46} \approx 0.17
\end{aligned}
$$

No single number predicts the test rows better than their own mean, 6, so the training mean, 18, scores 0 at best, and far below 0 when the two means are far apart. For a model, a negative R-squared says that it predicts worse than a flat line at the test rows' mean.

## Fit every step on the training rows only

```figure
fill
The gap in temp, filled with a mean. The mean of the training rows is 28. The mean of all rows is 26. The median, which the pipeline below uses, gives 28 and 25.
```

Many steps learn numbers from the data: the value that fills a gap, the mean and standard deviation for scaling, the list of categories to encode, the coefficients of the model. Each number is learned from the training rows and then applied unchanged to the test rows and to new rows. The test rows stand for the future, and nothing of the future is known when the model is built. A fill value of 26 is pulled down by four night hours the model should never have seen.

In scikit-learn, `fit` learns the numbers and `transform` applies them. `fit_transform` is called on the training rows, and only `transform` on any other rows.

## Missing values, scaling and encoding inside one Pipeline

```figure
pipe
A Pipeline holding a ColumnTransformer and a model. Each arrow passes the columns on to the next step.
```

A **Pipeline** is one scikit-learn object that holds a list of steps in order, with a model as the last step. Its `fit` runs `fit_transform` on each step in turn and then fits the model. Its `predict` runs only `transform` on each step, then the model's `predict`, so the rule of the previous section holds without anyone having to remember it. A `ColumnTransformer` ([Multiple regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/)) sends each group of columns down its own branch and joins the results.

```python
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder

numbers = Pipeline([
    ("fill", SimpleImputer(strategy="median")),
    ("scale", StandardScaler()),
])
text = Pipeline([
    ("fill", SimpleImputer(strategy="most_frequent")),
    ("onehot", OneHotEncoder(handle_unknown="ignore")),
])
```

Each step is a name and an object. `SimpleImputer` fills the empty cells of a column with one value learned from it: the median for numbers, which one extreme value barely moves, and the most frequent category for text, `clear` here. `StandardScaler` subtracts the column's mean and divides by its standard deviation ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). Ridge and Lasso need this step, as their penalty acts on the size of each coefficient ([Regularization and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)). `handle_unknown="ignore"` gives a category that was absent from the training rows, such as `fog`, a row of zeros in place of an error.

```python
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import Ridge

prepare = ColumnTransformer([
    ("num", numbers, ["temp", "door", "hour"]),
    ("txt", text, ["weather"]),
])
model = Pipeline([("prepare", prepare), ("ridge", Ridge(alpha=1.0))])

X_train, y_train = train.drop(columns="sales"), train["sales"]
X_test, y_test = test.drop(columns="sales"), test["sales"]
model.fit(X_train, y_train)
```

Each entry of the `ColumnTransformer` has a name, the steps and the columns they apply to. A column that no entry lists is dropped, which is how `time`, `dow`, `hour_sin` and `hour_cos` leave. The test rows get their `predict` once, at the end of the log below.

## Choosing alpha by cross-validation

`alpha` is the strength of the penalty in Ridge and Lasso ([Ridge and Lasso in practice](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/)). It is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), a setting chosen before training, and it is chosen by trying several values on rows that were not trained on. The test rows cannot be those rows: once they have helped to choose a setting, they are no longer unseen.

```figure
folds
Cross-validation. In every run the filled block is held out and scored, and the model is trained on the solid blocks. A dashed block is not used in that run.
```

Cross-validation ([Lasso, elastic net and choosing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)) gives each of $k$ parts of the training rows, called folds, a turn as the held-out part and averages the $k$ scores. For rows in time order, each run trains on the earlier blocks and scores the block that follows them, as in the lower panel.

```python
from sklearn.model_selection import GridSearchCV, TimeSeriesSplit

folds = TimeSeriesSplit(n_splits=4)
# rows with no time order: KFold(n_splits=5, shuffle=True, random_state=0)
search = GridSearchCV(
    model,
    {"ridge__alpha": [0.01, 0.1, 1, 10, 100]},
    cv=folds,
    scoring="neg_mean_absolute_error",
)
search.fit(X_train, y_train)
search.best_params_
```

`GridSearchCV` takes a model, the settings to try, the folds and the score. `ridge__alpha` is the step's name, two underscores, then the setting's name. For each of the five values the whole pipeline is fitted once per run, fill values and scaling included. scikit-learn always keeps the highest score, so an error is passed as its negative: the `neg_` in the name. After `fit`, `best_params_` holds the winning alpha, and `search.best_estimator_` is the pipeline fitted again on all the training rows with it; `search.predict` uses it.

`TimeSeriesSplit(n_splits=4)` makes the four runs of the lower panel; with eight training rows each run scores one row, rows 5 to 8 in turn, trained on all the rows before it. For rows with no time order, `KFold` with `shuffle=True` cuts the folds of the upper panel, and the seed `random_state=0` keeps the folds, and so the chosen alpha, the same on every run.

`RidgeCV(alphas=[...], cv=folds)` and `LassoCV(alphas=[...], cv=folds)` are models that run this search inside their own `fit`. As the last step of a pipeline, either one leaves the steps before it fitted once on all the training rows, not again inside each fold, so `GridSearchCV` over the whole pipeline is the stricter choice.

## A score that is too good: data leakage

Suppose the file had one more column, `bills`: the number of bills printed during the hour.

```figure
leak
What is known when the prediction for the 17:00 hour is made. The bills of that hour are counted while it runs.
```

**Data leakage** is training a model with information that will not exist at the moment of prediction. `bills` is counted during the hour being predicted, so at 17:00 its cell is still empty. A model given `bills` predicts sales almost exactly on the file and has nothing to work with in use.

Three signs give a leak away: a score far better than the baseline and than the problem allows, such as an R-squared near 1 on hourly sales, which depend on who happens to walk in; one coefficient far larger than the others after scaling; a score that falls sharply when one column is removed.

The check for every column is the moment at which its value is written. A column written after the moment of prediction is dropped: `df = df.drop(columns=["bills"])`. A shift follows the same rule: `shift(1)` brings in the hour before, which is known, and `shift(-1)` the hour after, which is a leak. Fitting a fill value or a scaler on all rows is the same fault in a smaller form.

## One change at a time

A task holds many decisions: median or mean for the gaps, the hour on a circle or one hot, Ridge or Lasso, which columns to keep. When two of them change in one run, the change in the score cannot be traced to either. So each run changes one thing from the best run so far, is scored on the same folds of the training rows with the same score, and gets one line in a log.

| Run | One change | MAE | Keep |
| --- | --- | --- | --- |
| 1 | training mean | from the run | baseline |
| 2 | last hour | from the run | baseline |
| 3 | Ridge, alpha 1 | from the run | yes or no |
| 4 | hour on a circle | from the run | yes or no |
| 5 | alpha by search | from the run | yes or no |

```python
from sklearn.dummy import DummyRegressor
from sklearn.model_selection import cross_val_score

def cv_mae(estimator):
    scores = cross_val_score(estimator, X_train, y_train, cv=folds,
                             scoring="neg_mean_absolute_error")
    return -scores.mean()

run1 = cv_mae(DummyRegressor(strategy="mean"))
held = [rows for _, rows in folds.split(X_train)]
run2 = np.mean([mean_absolute_error(y_train.iloc[r], last_hour.iloc[r])
                for r in held])
run3 = cv_mae(model)
run5 = -search.best_score_
```

`cross_val_score` fits a fresh copy of the estimator on each run's training blocks and returns the score of each held-out block; `cv_mae` turns their mean back into an MAE. The persistence baseline learns nothing, so run 2 averages its MAE over the same held-out blocks, from `folds.split`. `best_score_` is the cross-validated score of the winning alpha. A change that made the score worse stays in the log, so that it is not tried twice.

```python
mean_absolute_error(y_test, search.predict(X_test))
```

The test rows are scored once, at the end, for the run that was chosen. The 12 and the 3 worked above are the baselines' test scores, to compare with it.

## Error by group, and the signed error

```figure
group
The miss of the persistence baseline, hour by hour. A bar above the line is an hour that sold more than predicted.
```

One score over all rows can hide where a model fails. The figure takes the persistence baseline as the model, over the eleven hours that have an hour before them, and marks the rush from 17:00 to 19:00, when the shop needs the most staff and stock.

The **signed error** of a row is its [residual](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/), $y^{(i)} - \hat{y}^{(i)}$, kept with its sign rather than made positive as in the MAE. The mean signed error averages it:

$$
\text{mean signed error} = \frac{1}{n} \sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)
$$

Here $n$ is the number of rows, $y^{(i)}$ the actual value of row $i$ and $\hat{y}^{(i)}$ its prediction. A positive value says the model predicts too low on average, and a negative value too high. A value near 0 beside a large MAE says that misses in both directions cancel. Some texts subtract the other way round, which flips the sign.

Over all eleven hours the mean signed error is about $-0.5$, which looks balanced. In the rush every miss points the same way: the model is 6 items short an hour on average, in the hours when being short costs the most.

```python
miss = df["sales"] - last_hour
rush = df["hour"].between(17, 19)
print(miss.groupby(rush).mean())
miss.abs().groupby(rush).mean()
```

`between(17, 19)` is true for the rush hours. `groupby` works like `GROUP BY` in SQL: the third line gives the mean signed error of each group and the fourth its MAE. Any column can define the groups: the weather, the day of the week, low against high values of the target. A group with a large error in one direction shows what the model lacks: here, anything that says sales are about to rise, which the hour of the day would supply.

## What to remember

- Look before fitting: size, target, gaps, categories, and readings that break a rule of the place.
- Hour 23 is next to hour 0; a sine and a cosine column say so.
- A baseline needs no model: the training mean, or the previous value for rows in time order. On test rows the training mean scores an R-squared of 0 or less.
- Every number a step learns comes from the training rows; a `Pipeline` keeps that rule, inside every fold too.
- Alpha is chosen by cross-validation on the training rows, with folds in time order when the rows are.
- A column written after the moment of prediction is a leak; a score that is too good is its sign.
- Change one thing per run and log its cross-validated score. Score the test rows once. Read the error by group, with its sign.

## Test yourself

1. A second shop sold 4, 6, 10 and 12 items in its four training hours and 14 and 10 in its two test hours. Find the MAE of the training mean and of the persistence baseline on the test hours, and the R-squared of the training mean.
2. The sales of the hour that starts at 17:00 are to be predicted at 17:00. Which of these columns leak: the weather forecast issued at 16:00, the refunds given during the hour, the sales of the 16:00 hour, the total sales of the day?
3. Plain least squares predicts the same with or without scaling. Why do Ridge and Lasso need the columns on a common scale?
4. A model has a mean signed error of 0 and an MAE of 5 over all rows, and a mean signed error of $+4$ on the rain rows. What does each fact say?
5. Draw the pipeline from memory: the two branches, their steps and the model. Mark every box that learns something during `fit`.

> **Answers.**
>
> 1. The training mean is $32 / 4 = 8$. It misses by 6 and 2, so its MAE is 4. Persistence guesses 12 and then 14, misses by 2 and 4, and has an MAE of 3. The test mean is 12, the squared distances from it add to $4 + 4 = 8$, and the squared misses of the training mean add to $36 + 4 = 40$, so $R^2 = 1 - 40 / 8 = -4$.
> 2. The refunds and the day's total: both are written after 17:00. The forecast and the sales of the 16:00 hour are known in time.
> 3. Their penalty acts on the size of each coefficient, and that size depends on the units of the column. Unscaled, a column in large units gets a small coefficient and escapes the penalty.
> 4. Over all rows the misses in the two directions cancel, and a typical miss is 5. On rain rows the model predicts 4 too low on average, so it is missing what rain does to sales.
> 5. Number columns: fill with the median, then scale. Text column: fill with the most frequent category, then one hot. Both feed Ridge. Every box learns during `fit`: a median for each number column and the most frequent weather, a mean and a standard deviation for each number column, the list of categories, the coefficients.

## Figures

```html figure=table
<svg viewBox="0 0 300 211" role="img" aria-label="Twelve rows of a shop's hourly record, from 14:00 on Friday 6 November 2026 to 01:00 on Saturday. Columns: time, weather, temp, door and sales. Sales run 8, 10, 12, 21, 27, 30, 22, 14, 11, 7, 4, 2. Four things are outlined: the weather cell at 20:00 is blank, the temp cell at 18:00 is blank, door reads 9 for four hours running from 16:00 to 19:00, and door reads minus 2 at 22:00.">
  <style>.table-mark { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">time</text>
  <text class="fig-note" x="124" y="16">weather</text>
  <text class="fig-note" x="204" y="16" text-anchor="end">temp</text>
  <text class="fig-note" x="246" y="16" text-anchor="end">door</text>
  <text class="fig-text" x="290" y="16" text-anchor="end">sales</text>
  <path class="fig-line" d="M8 22 H292"/>
  <text class="fig-note" x="8" y="36">2026-11-06 14:00</text>
  <text class="fig-note" x="124" y="36">clear</text>
  <text class="fig-note" x="204" y="36" text-anchor="end">31</text>
  <text class="fig-note" x="246" y="36" text-anchor="end">5</text>
  <text class="fig-text" x="290" y="36" text-anchor="end">8</text>
  <text class="fig-note" x="8" y="51">2026-11-06 15:00</text>
  <text class="fig-note" x="124" y="51">clear</text>
  <text class="fig-note" x="204" y="51" text-anchor="end">31</text>
  <text class="fig-note" x="246" y="51" text-anchor="end">6</text>
  <text class="fig-text" x="290" y="51" text-anchor="end">10</text>
  <text class="fig-note" x="8" y="66">2026-11-06 16:00</text>
  <text class="fig-note" x="124" y="66">clear</text>
  <text class="fig-note" x="204" y="66" text-anchor="end">30</text>
  <text class="fig-text" x="246" y="66" text-anchor="end">9</text>
  <text class="fig-text" x="290" y="66" text-anchor="end">12</text>
  <text class="fig-note" x="8" y="81">2026-11-06 17:00</text>
  <text class="fig-note" x="124" y="81">rain</text>
  <text class="fig-note" x="204" y="81" text-anchor="end">28</text>
  <text class="fig-text" x="246" y="81" text-anchor="end">9</text>
  <text class="fig-text" x="290" y="81" text-anchor="end">21</text>
  <text class="fig-note" x="8" y="96">2026-11-06 18:00</text>
  <text class="fig-note" x="124" y="96">rain</text>
  <text class="fig-text" x="246" y="96" text-anchor="end">9</text>
  <text class="fig-text" x="290" y="96" text-anchor="end">27</text>
  <text class="fig-note" x="8" y="111">2026-11-06 19:00</text>
  <text class="fig-note" x="124" y="111">rain</text>
  <text class="fig-note" x="204" y="111" text-anchor="end">26</text>
  <text class="fig-text" x="246" y="111" text-anchor="end">9</text>
  <text class="fig-text" x="290" y="111" text-anchor="end">30</text>
  <text class="fig-note" x="8" y="126">2026-11-06 20:00</text>
  <text class="fig-note" x="204" y="126" text-anchor="end">25</text>
  <text class="fig-note" x="246" y="126" text-anchor="end">12</text>
  <text class="fig-text" x="290" y="126" text-anchor="end">22</text>
  <text class="fig-note" x="8" y="141">2026-11-06 21:00</text>
  <text class="fig-note" x="124" y="141">clear</text>
  <text class="fig-note" x="204" y="141" text-anchor="end">25</text>
  <text class="fig-note" x="246" y="141" text-anchor="end">8</text>
  <text class="fig-text" x="290" y="141" text-anchor="end">14</text>
  <text class="fig-note" x="8" y="156">2026-11-06 22:00</text>
  <text class="fig-note" x="124" y="156">clear</text>
  <text class="fig-note" x="204" y="156" text-anchor="end">23</text>
  <text class="fig-text" x="246" y="156" text-anchor="end">−2</text>
  <text class="fig-text" x="290" y="156" text-anchor="end">11</text>
  <text class="fig-note" x="8" y="171">2026-11-06 23:00</text>
  <text class="fig-note" x="124" y="171">clear</text>
  <text class="fig-note" x="204" y="171" text-anchor="end">23</text>
  <text class="fig-note" x="246" y="171" text-anchor="end">4</text>
  <text class="fig-text" x="290" y="171" text-anchor="end">7</text>
  <text class="fig-note" x="8" y="186">2026-11-07 00:00</text>
  <text class="fig-note" x="124" y="186">clear</text>
  <text class="fig-note" x="204" y="186" text-anchor="end">22</text>
  <text class="fig-note" x="246" y="186" text-anchor="end">3</text>
  <text class="fig-text" x="290" y="186" text-anchor="end">4</text>
  <text class="fig-note" x="8" y="201">2026-11-07 01:00</text>
  <text class="fig-note" x="124" y="201">clear</text>
  <text class="fig-note" x="204" y="201" text-anchor="end">22</text>
  <text class="fig-note" x="246" y="201" text-anchor="end">1</text>
  <text class="fig-text" x="290" y="201" text-anchor="end">2</text>
  <rect class="table-mark" x="120" y="115" width="42" height="15" rx="2"/>
  <rect class="table-mark" x="180" y="85" width="28" height="15" rx="2"/>
  <rect class="table-mark" x="224" y="55" width="26" height="60" rx="2"/>
  <rect class="table-mark" x="224" y="145" width="26" height="15" rx="2"/>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 200" role="img" aria-label="Sales for the twelve hours as dots. The first eight hours, 14:00 to 21:00, are training rows and the last four are test rows. A flat line at 18, the mean of the training rows, runs on across the test rows, far above their dots at 11, 7, 4 and 2. A ring on each test hour marks the sales of the hour before: 14, 11, 7 and 4.">
  <style>.split-dot { fill: var(--fg); } .split-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .split-dash { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M30 160 H284 M30 160 V20"/>
  <path class="fig-line" d="M26 116 H30"/>
  <text class="fig-note" x="22" y="120" text-anchor="end">10</text>
  <path class="fig-line" d="M26 72 H30"/>
  <text class="fig-note" x="22" y="76" text-anchor="end">20</text>
  <path class="fig-line" d="M26 28 H30"/>
  <text class="fig-note" x="22" y="32" text-anchor="end">30</text>
  <text class="fig-note" x="22" y="164" text-anchor="end">0</text>
  <path class="fig-line" d="M40 160 V164"/>
  <text class="fig-note" x="40" y="176" text-anchor="middle">14</text>
  <path class="fig-line" d="M103 160 V164"/>
  <text class="fig-note" x="103" y="176" text-anchor="middle">17</text>
  <path class="fig-line" d="M166 160 V164"/>
  <text class="fig-note" x="166" y="176" text-anchor="middle">20</text>
  <path class="fig-line" d="M229 160 V164"/>
  <text class="fig-note" x="229" y="176" text-anchor="middle">23</text>
  <path class="fig-line" d="M271 160 V164"/>
  <text class="fig-note" x="271" y="176" text-anchor="middle">1</text>
  <text class="fig-note" x="36" y="14">sales in the hour</text>
  <path class="fig-line split-dash" d="M197.5 24 V180"/>
  <text class="fig-note" x="191.5" y="192" text-anchor="end">training rows</text>
  <text class="fig-note" x="203.5" y="192">test rows</text>
  <path class="fig-line fig-focus" d="M30 80.8 H197.5"/>
  <path class="fig-line fig-focus split-dash" d="M197.5 80.8 H284"/>
  <text class="fig-text" x="284" y="74.8" text-anchor="end">mean 18</text>
  <circle class="split-dot" cx="40" cy="124.8" r="3.5"/>
  <circle class="split-dot" cx="61" cy="116" r="3.5"/>
  <circle class="split-dot" cx="82" cy="107.2" r="3.5"/>
  <circle class="split-dot" cx="103" cy="67.6" r="3.5"/>
  <circle class="split-dot" cx="124" cy="41.2" r="3.5"/>
  <circle class="split-dot" cx="145" cy="28" r="3.5"/>
  <circle class="split-dot" cx="166" cy="63.2" r="3.5"/>
  <circle class="split-dot" cx="187" cy="98.4" r="3.5"/>
  <circle class="split-dot" cx="208" cy="111.6" r="3.5"/>
  <circle class="split-dot" cx="229" cy="129.2" r="3.5"/>
  <circle class="split-dot" cx="250" cy="142.4" r="3.5"/>
  <circle class="split-dot" cx="271" cy="151.2" r="3.5"/>
  <circle class="split-ring" cx="208" cy="98.4" r="4"/>
  <circle class="split-ring" cx="229" cy="111.6" r="4"/>
  <circle class="split-ring" cx="250" cy="129.2" r="4"/>
  <circle class="split-ring" cx="271" cy="142.4" r="4"/>
  <text class="fig-text" x="237" y="112.6">last hour</text>
</svg>
```

```html figure=base
<svg viewBox="0 0 300 150" role="img" aria-label="The four test hours worked for two baselines. Sold: 11, 7, 4, 2. The training mean guesses 18 each time and is over by 7, 11, 14 and 16: sizes add to 48, MAE 12. The last hour baseline guesses 14, 11, 7 and 4 and is over by 3, 4, 3 and 2: sizes add to 12, MAE 3.">
  <text class="fig-text" x="190" y="14" text-anchor="end">training mean</text>
  <text class="fig-text" x="290" y="14" text-anchor="end">last hour</text>
  <text class="fig-note" x="8" y="30">hour</text>
  <text class="fig-note" x="80" y="30" text-anchor="end">sold</text>
  <text class="fig-note" x="126" y="30" text-anchor="end">guess</text>
  <text class="fig-note" x="190" y="30" text-anchor="end">over by</text>
  <text class="fig-note" x="228" y="30" text-anchor="end">guess</text>
  <text class="fig-note" x="290" y="30" text-anchor="end">over by</text>
  <path class="fig-line" d="M8 36 H292"/>
  <text class="fig-note" x="8" y="52">22:00</text>
  <text class="fig-text" x="80" y="52" text-anchor="end">11</text>
  <text class="fig-note" x="126" y="52" text-anchor="end">18</text>
  <text class="fig-text" x="190" y="52" text-anchor="end">7</text>
  <text class="fig-note" x="228" y="52" text-anchor="end">14</text>
  <text class="fig-text" x="290" y="52" text-anchor="end">3</text>
  <text class="fig-note" x="8" y="68">23:00</text>
  <text class="fig-text" x="80" y="68" text-anchor="end">7</text>
  <text class="fig-note" x="126" y="68" text-anchor="end">18</text>
  <text class="fig-text" x="190" y="68" text-anchor="end">11</text>
  <text class="fig-note" x="228" y="68" text-anchor="end">11</text>
  <text class="fig-text" x="290" y="68" text-anchor="end">4</text>
  <text class="fig-note" x="8" y="84">00:00</text>
  <text class="fig-text" x="80" y="84" text-anchor="end">4</text>
  <text class="fig-note" x="126" y="84" text-anchor="end">18</text>
  <text class="fig-text" x="190" y="84" text-anchor="end">14</text>
  <text class="fig-note" x="228" y="84" text-anchor="end">7</text>
  <text class="fig-text" x="290" y="84" text-anchor="end">3</text>
  <text class="fig-note" x="8" y="100">01:00</text>
  <text class="fig-text" x="80" y="100" text-anchor="end">2</text>
  <text class="fig-note" x="126" y="100" text-anchor="end">18</text>
  <text class="fig-text" x="190" y="100" text-anchor="end">16</text>
  <text class="fig-note" x="228" y="100" text-anchor="end">4</text>
  <text class="fig-text" x="290" y="100" text-anchor="end">2</text>
  <path class="fig-line" d="M8 106 H292"/>
  <text class="fig-note" x="8" y="122">sizes add to</text>
  <text class="fig-note" x="190" y="122" text-anchor="end">48</text>
  <text class="fig-note" x="290" y="122" text-anchor="end">12</text>
  <text class="fig-text" x="8" y="140">MAE: sum / 4</text>
  <text class="fig-text" x="190" y="140" text-anchor="end">12</text>
  <text class="fig-text" x="290" y="140" text-anchor="end">3</text>
</svg>
```

```html figure=fill
<svg viewBox="0 0 300 122" role="img" aria-label="The temp column as twelve cells: 31, 31, 30, 28, a blank, 26, 25, 25 in the training rows and 23, 23, 22, 22 in the test rows. The mean of the seven training values is 196 divided by 7, which is 28. The mean of all eleven values is 286 divided by 11, which is 26, and it uses the four test rows.">
  <style>.fill-train { fill: var(--surface); stroke: var(--muted); } .fill-test { fill: none; stroke: var(--line); } .fill-gap { fill: none; stroke: var(--accent); }</style>
  <path class="fig-line" d="M13 26 V20 H193 V26"/>
  <text class="fig-note" x="104" y="14" text-anchor="middle">training rows</text>
  <path class="fig-line" d="M197 26 V20 H285 V26"/>
  <text class="fig-note" x="242" y="14" text-anchor="middle">test rows</text>
  <rect class="fill-train" x="12" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="22.5" y="46" text-anchor="middle">31</text>
  <rect class="fill-train" x="35" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="45.5" y="46" text-anchor="middle">31</text>
  <rect class="fill-train" x="58" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="68.5" y="46" text-anchor="middle">30</text>
  <rect class="fill-train" x="81" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="91.5" y="46" text-anchor="middle">28</text>
  <rect class="fill-gap" x="104" y="32" width="21" height="20" rx="2"/>
  <rect class="fill-train" x="127" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="137.5" y="46" text-anchor="middle">26</text>
  <rect class="fill-train" x="150" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="160.5" y="46" text-anchor="middle">25</text>
  <rect class="fill-train" x="173" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="183.5" y="46" text-anchor="middle">25</text>
  <rect class="fill-test" x="196" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="206.5" y="46" text-anchor="middle">23</text>
  <rect class="fill-test" x="219" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="229.5" y="46" text-anchor="middle">23</text>
  <rect class="fill-test" x="242" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="252.5" y="46" text-anchor="middle">22</text>
  <rect class="fill-test" x="265" y="32" width="21" height="20" rx="2"/>
  <text class="fig-note" x="275.5" y="46" text-anchor="middle">22</text>
  <path class="fig-line" d="M114.5 52 V66"/>
  <text class="fig-text" x="12" y="80">7 training values: 196 / 7 = 28</text>
  <text class="fig-note" x="12" y="98">all 11 values: 286 / 11 = 26</text>
  <text class="fig-note" x="12" y="114">26 uses the four test rows</text>
</svg>
```

```html figure=pipe
<svg viewBox="0 0 300 270" role="img" aria-label="A Pipeline drawn as a flow. Features enter a ColumnTransformer with two branches. Number columns go through fill with the median, then scale. The text column goes through fill with the most frequent category, then one hot. The branches join and feed Ridge, which gives the prediction. On fit with the training rows every box learns; on predict with the test rows the boxes only apply what they learned.">
  <style>.pipe-outer { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <defs><marker id="pipe-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="pipe-outer" x="4" y="4" width="292" height="194" rx="4"/>
  <text class="fig-note" x="12" y="20">Pipeline</text>
  <rect class="fig-box" id="pipe-in" x="100" y="10" width="100" height="22" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">features</text>
  <rect class="pipe-outer" x="12" y="46" width="276" height="102" rx="4"/>
  <path class="fig-line" d="M150 32 V39 H68 V66" marker-end="url(#pipe-arrow)" data-to="pipe-l1"/>
  <path class="fig-line" d="M150 39 H208 V66" marker-end="url(#pipe-arrow)" data-to="pipe-r1"/>
  <text class="fig-note" x="76" y="60">numbers</text>
  <text class="fig-note" x="200" y="60" text-anchor="end">text</text>
  <rect class="fig-box" id="pipe-l1" x="16" y="66" width="104" height="22" rx="4"/>
  <text class="fig-text" x="68" y="81" text-anchor="middle">fill: median</text>
  <rect class="fig-box" id="pipe-r1" x="132" y="66" width="152" height="22" rx="4"/>
  <text class="fig-text" x="208" y="81" text-anchor="middle">fill: most frequent</text>
  <path class="fig-line" d="M68 88 V100" marker-end="url(#pipe-arrow)" data-to="pipe-l2"/>
  <path class="fig-line" d="M208 88 V100" marker-end="url(#pipe-arrow)" data-to="pipe-r2"/>
  <rect class="fig-box" id="pipe-l2" x="16" y="100" width="104" height="22" rx="4"/>
  <text class="fig-text" x="68" y="115" text-anchor="middle">scale</text>
  <rect class="fig-box" id="pipe-r2" x="132" y="100" width="152" height="22" rx="4"/>
  <text class="fig-text" x="208" y="115" text-anchor="middle">one hot</text>
  <text class="fig-note" x="150" y="140" text-anchor="middle">ColumnTransformer</text>
  <path class="fig-line" d="M68 122 V156 H150 V168" marker-end="url(#pipe-arrow)" data-to="pipe-model"/>
  <path class="fig-line" d="M208 122 V156 H150"/>
  <rect class="fig-box fig-focus" id="pipe-model" x="100" y="168" width="100" height="22" rx="4"/>
  <text class="fig-text" x="150" y="183" text-anchor="middle">Ridge</text>
  <path class="fig-line" d="M150 190 V210" marker-end="url(#pipe-arrow)"/>
  <text class="fig-text" x="150" y="224" text-anchor="middle">prediction</text>
  <text class="fig-note" x="150" y="246" text-anchor="middle">fit(train): every box learns</text>
  <text class="fig-note" x="150" y="262" text-anchor="middle">predict(test): boxes only apply</text>
</svg>
```

```html figure=clock
<svg viewBox="0 0 300 232" role="img" aria-label="Top: the hours 0 to 23 on a straight line, with hour 0 and hour 23 at opposite ends, 23 apart. Bottom: the same hours on a circle like a 24 hour clock, with 0 at the top, 6 on the right, 12 at the bottom and 18 on the left. Hour 23 sits next to hour 0, 1 apart. A point's position across is its sine column and its position up is its cosine column.">
  <style>.clock-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M20 22 V28 M20 25 H280 M280 22 V28"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">23 apart</text>
  <path class="fig-line" d="M20 44 H280"/>
  <path class="fig-line" d="M87.8 40 V48"/>
  <text class="fig-note" x="87.8" y="62" text-anchor="middle">6</text>
  <path class="fig-line" d="M155.7 40 V48"/>
  <text class="fig-note" x="155.7" y="62" text-anchor="middle">12</text>
  <path class="fig-line" d="M223.5 40 V48"/>
  <text class="fig-note" x="223.5" y="62" text-anchor="middle">18</text>
  <text class="fig-text" x="20" y="62" text-anchor="middle">0</text>
  <text class="fig-text" x="280" y="62" text-anchor="middle">23</text>
  <circle class="clock-dot" cx="20" cy="44" r="4"/>
  <circle class="clock-dot" cx="280" cy="44" r="4"/>
  <circle class="fig-line" cx="150" cy="156" r="50"/>
  <path class="fig-line" d="M150 106 L150 100 M162.9 107.7 L163.7 104.8 M175 112.7 L176.5 110.1 M185.4 120.6 L187.5 118.5 M193.3 131 L195.9 129.5 M198.3 143.1 L201.2 142.3 M200 156 L206 156 M198.3 168.9 L201.2 169.7 M193.3 181 L195.9 182.5 M185.4 191.4 L187.5 193.5 M175 199.3 L176.5 201.9 M162.9 204.3 L163.7 207.2 M150 206 L150 212 M137.1 204.3 L136.3 207.2 M125 199.3 L123.5 201.9 M114.6 191.4 L112.5 193.5 M106.7 181 L104.1 182.5 M101.7 168.9 L98.8 169.7 M100 156 L94 156 M101.7 143.1 L98.8 142.3 M106.7 131 L104.1 129.5 M114.6 120.6 L112.5 118.5 M125 112.7 L123.5 110.1 M137.1 107.7 L136.3 104.8"/>
  <circle class="clock-dot" cx="150" cy="106" r="4"/>
  <circle class="clock-dot" cx="137.1" cy="107.7" r="4"/>
  <text class="fig-text" x="157" y="96">0</text>
  <text class="fig-text" x="131.1" y="96" text-anchor="end">23</text>
  <text class="fig-note" x="210" y="160">6</text>
  <text class="fig-note" x="150" y="224" text-anchor="middle">12</text>
  <text class="fig-note" x="90" y="160" text-anchor="end">18</text>
  <text class="fig-text" x="150" y="138" text-anchor="middle">1 apart</text>
  <text class="fig-note" x="150" y="160" text-anchor="middle">sin across</text>
  <text class="fig-note" x="150" y="176" text-anchor="middle">cos up</text>
</svg>
```

```html figure=folds
<svg viewBox="0 0 300 240" role="img" aria-label="Two ways to cut the training rows into five blocks. Top, rows in any order: five runs, and in each run a different one of the five blocks is held out and scored while the other four are trained on. Bottom, rows in time order: four runs; run 1 trains on the first block and scores the second, run 2 trains on the first two and scores the third, and so on, so the scored block always comes after the trained ones.">
  <style>.folds-train { fill: var(--surface); stroke: var(--muted); } .folds-val { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .folds-off { fill: none; stroke: var(--line); stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="14">rows in any order: 5 folds</text>
  <text class="fig-note" x="8" y="35">run 1</text>
  <rect class="folds-val" x="58" y="24" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="24" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="152" y="24" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="199" y="24" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="246" y="24" width="44" height="14" rx="2"/>
  <text class="fig-note" x="8" y="53">run 2</text>
  <rect class="folds-train" x="58" y="42" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="105" y="42" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="152" y="42" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="199" y="42" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="246" y="42" width="44" height="14" rx="2"/>
  <text class="fig-note" x="8" y="71">run 3</text>
  <rect class="folds-train" x="58" y="60" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="60" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="152" y="60" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="199" y="60" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="246" y="60" width="44" height="14" rx="2"/>
  <text class="fig-note" x="8" y="89">run 4</text>
  <rect class="folds-train" x="58" y="78" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="78" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="152" y="78" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="199" y="78" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="246" y="78" width="44" height="14" rx="2"/>
  <text class="fig-note" x="8" y="107">run 5</text>
  <rect class="folds-train" x="58" y="96" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="96" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="152" y="96" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="199" y="96" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="246" y="96" width="44" height="14" rx="2"/>
  <text class="fig-text" x="80" y="35" text-anchor="middle">score</text>
  <text class="fig-note" x="127" y="35" text-anchor="middle">train</text>
  <text class="fig-text" x="8" y="136">rows in time order</text>
  <rect class="folds-train" x="58" y="146" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="105" y="146" width="44" height="14" rx="2"/>
  <rect class="folds-off" x="152" y="146" width="44" height="14" rx="2"/>
  <rect class="folds-off" x="199" y="146" width="44" height="14" rx="2"/>
  <rect class="folds-off" x="246" y="146" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="58" y="164" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="164" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="152" y="164" width="44" height="14" rx="2"/>
  <rect class="folds-off" x="199" y="164" width="44" height="14" rx="2"/>
  <rect class="folds-off" x="246" y="164" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="58" y="182" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="182" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="152" y="182" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="199" y="182" width="44" height="14" rx="2"/>
  <rect class="folds-off" x="246" y="182" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="58" y="200" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="105" y="200" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="152" y="200" width="44" height="14" rx="2"/>
  <rect class="folds-train" x="199" y="200" width="44" height="14" rx="2"/>
  <rect class="folds-val" x="246" y="200" width="44" height="14" rx="2"/>
  <text class="fig-note" x="58" y="232">earlier</text>
  <text class="fig-note" x="290" y="232" text-anchor="end">later</text>
</svg>
```

```html figure=leak
<svg viewBox="0 0 300 166" role="img" aria-label="A timeline from 16:00 to 18:00. The prediction for the hour from 17:00 to 18:00 is made at 17:00. Known in time, to the left of that moment: weather, temp, door, hour, and the sales of the 16:00 hour. Known only after it: the sales of the hour, which is the target, and the bills column, which is a leak.">
  <style>.leak-box { fill: none; stroke: var(--accent); } .leak-dash { stroke-dasharray: 5 4; }</style>
  <defs><marker id="leak-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M12 112 H288" marker-end="url(#leak-arrow)"/>
  <path class="fig-line" d="M40 108 V116"/>
  <text class="fig-note" x="40" y="130" text-anchor="middle">16:00</text>
  <path class="fig-line" d="M150 108 V116"/>
  <text class="fig-note" x="150" y="130" text-anchor="middle">17:00</text>
  <path class="fig-line" d="M260 108 V116"/>
  <text class="fig-note" x="260" y="130" text-anchor="middle">18:00</text>
  <path class="fig-line fig-focus leak-dash" d="M150 26 V108"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">prediction made, 17:00</text>
  <text class="fig-text" x="12" y="44">known in time</text>
  <text class="fig-note" x="12" y="60">weather, temp,</text>
  <text class="fig-note" x="12" y="74">door, hour,</text>
  <text class="fig-note" x="12" y="88">sales of 16:00</text>
  <text class="fig-text" x="162" y="44">known only after</text>
  <text class="fig-note" x="162" y="60">sales: the target</text>
  <rect class="leak-box" x="158" y="68" width="112" height="24" rx="4"/>
  <text class="fig-text" x="166" y="84">bills: a leak</text>
  <path class="fig-line" d="M150 138 V144 M150 141 H260 M260 138 V144"/>
  <text class="fig-note" x="205" y="158" text-anchor="middle">the hour being predicted</text>
</svg>
```

```html figure=group
<svg viewBox="0 0 300 216" role="img" aria-label="The miss of the last hour baseline for eleven hours, 15:00 to 01:00, as bars above or below a zero line: plus 2, plus 2, plus 9, plus 6, plus 3, minus 8, minus 8, minus 3, minus 4, minus 3, minus 2. The three rush hours, 17 to 19, are all above the line: MAE 6, mean signed error plus 6. The other eight hours: MAE 4, mean signed error minus 3. All eleven hours: MAE about 4.5, mean signed error about minus 0.5.">
  <style>.group-bar { fill: var(--muted); fill-opacity: 0.5; } .group-rush { fill: var(--accent); fill-opacity: 0.6; }</style>
  <path class="fig-line" d="M12 100 H288"/>
  <rect class="group-bar" x="26" y="90" width="16" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="34" y="85" text-anchor="middle">+2</text>
  <rect class="group-bar" x="50" y="90" width="16" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="58" y="85" text-anchor="middle">+2</text>
  <rect class="group-rush" x="74" y="55" width="16" height="45" data-value="9" data-dim="h"/>
  <text class="fig-text" x="82" y="50" text-anchor="middle">+9</text>
  <rect class="group-rush" x="98" y="70" width="16" height="30" data-value="6" data-dim="h"/>
  <text class="fig-text" x="106" y="65" text-anchor="middle">+6</text>
  <rect class="group-rush" x="122" y="85" width="16" height="15" data-value="3" data-dim="h"/>
  <text class="fig-text" x="130" y="80" text-anchor="middle">+3</text>
  <rect class="group-bar" x="146" y="100" width="16" height="40" data-value="8" data-dim="h"/>
  <text class="fig-note" x="154" y="154" text-anchor="middle">−8</text>
  <rect class="group-bar" x="170" y="100" width="16" height="40" data-value="8" data-dim="h"/>
  <text class="fig-note" x="178" y="154" text-anchor="middle">−8</text>
  <rect class="group-bar" x="194" y="100" width="16" height="15" data-value="3" data-dim="h"/>
  <text class="fig-note" x="202" y="129" text-anchor="middle">−3</text>
  <rect class="group-bar" x="218" y="100" width="16" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="226" y="134" text-anchor="middle">−4</text>
  <rect class="group-bar" x="242" y="100" width="16" height="15" data-value="3" data-dim="h"/>
  <text class="fig-note" x="250" y="129" text-anchor="middle">−3</text>
  <rect class="group-bar" x="266" y="100" width="16" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="274" y="124" text-anchor="middle">−2</text>
  <text class="fig-note" x="34" y="16" text-anchor="middle">15</text>
  <text class="fig-note" x="82" y="16" text-anchor="middle">17</text>
  <text class="fig-note" x="130" y="16" text-anchor="middle">19</text>
  <text class="fig-note" x="178" y="16" text-anchor="middle">21</text>
  <text class="fig-note" x="226" y="16" text-anchor="middle">23</text>
  <text class="fig-note" x="274" y="16" text-anchor="middle">1</text>
  <text class="fig-note" x="288" y="32" text-anchor="end">hour</text>
  <text class="fig-text" x="12" y="176">rush, 17 to 19: MAE 6, signed +6</text>
  <text class="fig-note" x="12" y="192">other hours: MAE 4, signed −3</text>
  <text class="fig-note" x="12" y="208">all 11 hours: MAE 4.5, signed −0.5</text>
</svg>
```

