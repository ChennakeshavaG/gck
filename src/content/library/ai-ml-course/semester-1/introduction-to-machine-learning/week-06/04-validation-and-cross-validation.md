---
title: "A score you can trust: validation and cross-validation"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why one score on one split is not enough, and how k-fold cross-validation, stratified folds and leave-one-out give a number you can report."
---

A trained model has a score. Two questions follow: how good will it be on rows it has not seen, and how sure is that number?

The score on training rows is [too good, as a rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). The model was fitted to those rows, so it knows their answers already. A score on rows that were held back is honest, but it depends on which rows happened to be held back. This post is about getting a score you can trust, and knowing how much it can move.

## Three sets, three jobs

A data set that will be used to build and judge a model is split into three parts, each with its own job.

**Training rows** are what the model learns its parameters from. **Validation rows** are used to compare settings: a learning rate $\alpha$, a [penalty strength](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/) $\lambda$, [a threshold chosen on validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/), [the depth of a tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/). These are [hyperparameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): the training does not learn them from its rows. Someone, or a search, has to choose them. **Test rows** give one final score, after every choice has been made.

Consider 100 rows. First cut 80 and 20: 80 for training, 20 for the test. Then take 10 of the 80 to be validation rows, leaving 70 for training, 10 for validation, and 20 for the test. Other shares are also used: 60/40 or 70/30 for the first cut.

Here is what the validation rows do, concretely. Nobody knows a good $\alpha$ beforehand, so values are tried. Train once with $\alpha = 0.01$, score the model on the 10 validation rows. Train again with $\alpha = 0.005$, score on the same 10 rows. Keep the better one. The validation rows are never the test rows, and they never appear in the formula of the gradient step. In that formula $\alpha$ is a fixed number. Its value is decided outside, by comparing the scores on the validation rows.

A [prune set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/) is a validation set too: rows held back to decide which branches of a tree to remove.

There is a catch. After many rounds of choosing, the choices start to suit those particular 10 validation rows. They are used up as a fair judge. To see why, imagine 20 "models" that each toss a coin for every row, on a data set of 100 rows with two classes. Each has an expected [accuracy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) of 0.50. But the best of the 20 scores about 0.59 on average. Picking the best adds luck.

This is why the test rows must stay untouched until the very end. Any choice made by looking at the test score lets information from the test rows into the model. The [test score then tends to be too good](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), and there are no unseen rows left to show it. So: make all choices on validation rows, then [test once at the end](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

## One split is one exam paper

One exam paper can be lucky or unlucky for a student, depending on which questions it asks. One train/test split can be lucky or unlucky for a model, depending on which rows it gets.

To see how much this matters, take a real data set: 569 breast tumours, 212 malignant (37%), with 30 measurements each. The data set comes with scikit-learn. Fit logistic regression with scaled columns, and try 30 different 80/20 splits (455 training, 114 test, class shares kept). The same data, the same method; only the shuffle differs.

Before looking at the results: how far apart can the 30 accuracies be?

```figure
spread
Each dot is one reported number. Top row: single splits. Bottom row: five-fold averages (explained below), rounded to the nearest 0.002.
```

The range is 0.939 to 1.000. In raw numbers, that is 107 of 114 right up to 114 of 114. One split could have reported any of these values.

## k-fold cross-validation

A **fold** is one of $k$ parts of the data, of about equal size. **k-fold cross-validation** uses every fold in turn as the held-back part, so that every training row is scored exactly once. The steps are:

1. Put the test rows aside. Shuffle the training rows. (Do not shuffle when the rows are in time order.)
2. Cut the training rows into $k$ folds.
3. Run $k$ rounds. In each round, hold back one fold, train a new model on the other $k - 1$ folds, and score it on the held-back fold.
4. Average the $k$ scores. Give the standard deviation beside it.

With 80 training rows and $k = 5$, each fold has $80/5 = 16$ rows. Round 1 holds back rows 1 to 16 and trains on rows 17 to 80 (64 rows). Round 2 holds back 17 to 32 and trains on the rest. Rounds 3, 4 and 5 hold back 33 to 48, 49 to 64, and 65 to 80. Folds of 20 out of 80 would be $k = 4$.

```figure
kfold
Filled blocks are rows being scored. Plain outlines are training rows. Dashed blocks are test rows, not touched. Top bar: one split of 70, 10, 20. Middle: five rounds. Bottom: train on all 80, score the 20.
```

Every training row is validated once and trained on $k - 1$ times. No model is ever scored on a row it was trained on. Each round starts from nothing, with new parameters.

What are the $k$ models for? Only the scores. They are thrown away afterwards. The final model is trained once more on all 80 training rows, with the chosen setting. It is then scored once on the 20 test rows.

### The average and standard deviation

For scores $s_1, \dots, s_k$, the average is:

$$
\bar{s} = \frac{1}{k}
  \sum_{i=1}^{k} s_i
$$

and the standard deviation is:

$$
\text{sd} = \sqrt{
  \frac{1}{k}
  \sum_{i=1}^{k}
  (s_i - \bar{s})^2
}
$$

**Worked example.** The five folds of 16 rows get 13, 14, 15, 13, and 14 right. The accuracies are 0.8125, 0.875, 0.9375, 0.8125, and 0.875. The average is $4.3125/5 = 0.8625$. The standard deviation is 0.047. You would report: 0.86, give or take 0.05.

A quick check: when all folds are the same size, the average accuracy equals the total right answers over the total rows, $69/80 = 0.8625$. This holds for accuracy with equal folds, but not for [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) in general.

Some books divide by $k - 1$ instead of $k$ in the standard deviation formula, which gives 0.052 here. Either is acceptable; say which one you used.

A large standard deviation means the score depends a lot on which rows are used. That tends to happen when the folds are small, or when the model changes a lot with its training rows (high [variance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)).

## Choosing a setting with cross-validation

Use the same folds for every setting, so the comparison is fair. Keep the best average.

Here are right answers out of 16, on the same 80 rows, for three values of $\lambda$:

| $\lambda$ | folds 1 to 5 | average |
|---|---|---|
| 0.01 | 11, 14, 13, 12, 15 | 0.8125 |
| 0.1 | 13, 14, 15, 13, 14 | **0.8625** |
| 1 | 12, 13, 13, 12, 13 | 0.7875 |

Which $\lambda$ would fold 5 alone have picked? $\lambda = 0.01$, with 15 of 16 right. But the average across all five folds picks $\lambda = 0.1$. One validation set is one fold: it can pick the wrong setting by luck.

The number of trainings: 3 settings times 5 folds, plus the final model trained on all training rows: $3 \times 5 + 1 = 16$. In general, the count is the number of settings times $k$, plus 1.

When there are two hyperparameters, every pair of values is one setting. With 4 values of $\alpha$ and 3 values of $\lambda$, that is 12 settings, $12 \times 5 + 1 = 61$ trainings. This is called **grid search**.

When the score is an error, keep the lowest average. When it is accuracy or [recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/), keep the highest. The [choice of measure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/) depends on the problem.

When the averages are almost level, the difference may be luck. A sensible pick is then the simpler model: larger $\lambda$, shallower tree.

The winning average is itself a little too good, as a rule, because it was picked for being the best. So the test rows are still needed.

### Worked: reading a table over lambda

A data set of 4,000 emails, with a column for each of 50,000 words. Logistic regression with a penalty. The 5-fold accuracies are below. Which $\lambda$ would you choose, and is the penalty L1 or L2?

| $\lambda$ | accuracy | words kept |
|---|---|---|
| 0.001 | 0.79 | 21,400 |
| 0.01 | 0.86 | 6,200 |
| 0.1 | 0.89 | 900 |
| 1 | 0.84 | 110 |
| 10 | 0.61 | 4 |

The best average is at $\lambda = 0.1$. The penalty is L1, because many weights go to [exactly zero](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/): L2 would shrink them and keep nearly every word.

Small $\lambda$ keeps many words: low [bias](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), high variance, the model overfits. Large $\lambda$ keeps only 4 words: high bias, low variance, the model underfits. So a penalty that is too strong causes underfitting.

One more detail about L1 and L2: when two words nearly always appear together, L1 tends to keep one and drop the other. L2 tends to share the weight between them.

### In code

```python
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import (
    GridSearchCV, StratifiedKFold,
    cross_validate, train_test_split)
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# 569 patients. In y, 1 means malignant
data = load_breast_cancer()
X, y = data.data, 1 - data.target

# keep 20% aside for the one final test
X_train, X_test, y_train, y_test = (
    train_test_split(
        X, y, test_size=0.2,
        stratify=y, random_state=0))

model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=5000))
folds = StratifiedKFold(
    n_splits=5, shuffle=True,
    random_state=0)

# five models, five scores
result = cross_validate(
    model, X_train, y_train, cv=folds,
    scoring=["accuracy", "recall"])
a = result["test_accuracy"]
print(a.round(3))
# [0.989 0.989 0.956 0.978 1.   ]
print(round(a.mean(), 3))  # 0.982
print(round(a.std(), 3))   # 0.015

# choose C, the inverse of the strength
search = GridSearchCV(
    model,
    {"logisticregression__C":
        [0.001, 0.01, 0.1, 1, 10, 100]},
    cv=folds)
search.fit(X_train, y_train)
print(search.best_params_)
# {'logisticregression__C': 1}

# the winner, already trained again
# on all 455 rows, meets the test rows
print(round(
    search.score(X_test, y_test), 3))
# 0.974
```

A few things to note about this code. The name `test_accuracy` in the result is scikit-learn's name for the held-back fold. It does not mean the test rows. `StratifiedKFold` is explained in the section on stratified folds below.

In scikit-learn, [small `C` is a strong penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/), the inverse of $\lambda$. The averages for the six values of `C` are 0.888, 0.947, 0.978, 0.982, 0.967, and 0.956. Low accuracy at both ends: too strong a penalty underfits, too weak a penalty overfits.

The total number of trainings is $6 \times 5 + 1 = 31$.

`cross_validate` can compute several measures at once (here accuracy and recall; it can also give the AUC, which is explained in the later post on [the ROC curve and AUC](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/)). `cross_val_score` computes one measure. For regression, [`RidgeCV` and `LassoCV`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) are ready-made versions that [choose $\lambda$ on held-back rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/).

## How sure is the average?

Using the same 569 patients, run cross-validation on all of them (nothing is being chosen here, so no test rows are needed). Repeat 30 times, redrawing the folds each time and taking the five-fold average.

The 30 averages range from 0.972 to 0.984: a width of 0.012, against 0.061 for the 30 single splits shown earlier. The reason it is steadier is that every patient is scored exactly once in each average. Which patients happen to be scored no longer matters; only how the rows are grouped into folds still does.

What it does not say: that the accuracy on new patients is known to within 0.012. All 30 averages use the same 569 people. Another 569 would give another number.

As a rough guide to the size of that doubt, for accuracy $p$ on $m$ rows the uncertainty is about $\sqrt{p(1-p)/m}$. For a single split of 114 rows with $p = 0.977$, that is about 0.014. For all 569 rows, about 0.006. These are only rough, because the rounds share training rows.

## How many folds?

Using the same data with stratified folds, averaged over three redrawn runs:

| $k$ | accuracy | rows trained on |
|---|---|---|
| 2 | 0.977 | 284 |
| 3 | 0.974 | 379 |
| 5 | 0.975 | 455 |
| 10 | 0.977 | 512 |
| 20 | 0.979 | 541 |

Each model trains on about $569(k-1)/k$ rows. Here the accuracy hardly changes.

Steadiness does change. Redraw the folds 25 times, and the averages with two folds have a standard deviation of 0.005. With ten folds it is 0.003. More folds is steadier, here.

Small $k$ means each model sees fewer rows ($k = 2$ sees only half), so the score tends to be a little too low when more rows would still help. The upside is fewer trainings. Large $k$ uses nearly all rows and runs more trainings, but each fold is small, so single-fold scores jump about.

The usual choice is 5 or 10.

With very large data or slow training (deep networks), one validation set is common. It is large enough to be steady on its own, and $k$ trainings cost too much.

## Stratified folds

Consider 3,000 payments, of which 163 are frauds (5.4%). Five folds of 600, cut in file order: these are **plain folds**. Spread evenly, each fold would get $163/5 = 32.6$ frauds. How many does each fold actually hold?

```figure
frauds
Each bar shows the number of frauds in one fold of 600 payments. Top: plain folds, cut in file order. Bottom: stratified folds.
```

Plain folds: 30, 39, 37, 29, 28. Uneven. **Stratified k-fold** draws folds inside each class, so every fold keeps the class shares of the whole, as closely as whole rows allow: 32, 32, 33, 33, 33. This is the same idea as [stratified sampling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/). With ten folds of 300, plain folds hold 10 to 23 frauds; stratified folds hold 16 or 17.

What it fixes: every round trains and scores on the mix of the whole data set. No fold is short of the rare class.

Extreme cases show why this matters:

- 500 rows, 10 positives, five random folds: there is a 47% chance that at least one fold has no positive at all. Recall there is 0/0.
- Iris: 150 flowers, 50 of each of three species, stored in order. Three plain folds with no shuffle: each round trains on two species and is scored on the third, never seen. Accuracy of logistic regression: 0, 0, 0. With stratified folds: 0.98, 0.96, 0.98.

What it does not fix: luck in which particular frauds a fold gets. With 33 frauds in a fold, one more fraud caught moves recall by $1/33 = 0.03$. Over 60 redrawn cuts of these payments, the standard deviation of recall across the five folds was about 0.07 both ways, plain and stratified. So report the spread of recall even with stratified folds.

Stratified folds do not make the classes equal. Fraud stays at 5.4%. To change the balance you need [resampling or class weights](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/), applied [inside the training folds only](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/).

A common wrong reading: "stratified means every row is used for training and for testing in turn." That describes every k-fold. Stratified is about the class shares.

Use stratified folds for every classifier, as the default. The exceptions are rows in time order and rows that belong together (both below). For regression there are no classes, so plain shuffled folds are used instead.

In scikit-learn: `StratifiedKFold(n_splits=5, shuffle=True)`. Passing `cv=5` with a classifier already gives stratified folds (without shuffling). With a regression model, `cv=5` gives plain folds (without shuffling).

### Worked: a stratified split of loans

12,000 loan applications, 960 approved (8%). How should you split them into training, validation and test?

Use a [stratified split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), 60/20/20: 7,200, 2,400, and 2,400 rows. Approved rows: 576, 192, and 192. Each part is 8%.

How: split the 960 approved and the 11,040 refused separately in 60/20/20, then join. Refused: 6,624, 2,208, and 2,208.

Why: a purely random split leaves the number of approved rows in each part to chance. A part that gets fewer of them has a score that says less about approved applications. The risk grows as the class gets rarer and the part smaller.

In code: use `stratify=y`, once per cut. First take 20% for the test, then take 25% of the remaining 9,600 for validation (2,400).

## Leave-one-out cross-validation

**Leave-one-out cross-validation** sets $k = m$, where $m$ is the number of rows. Each round holds back a single row, trains on the other $m - 1$, and tests on that one row. The error rate is wrong answers divided by $m$.

This is good for small data: each model trains on $m - 1$ rows, almost the full set. There is nothing random about the split, so the result is always the same, unless the training itself uses random numbers. It is slow for large $m$, unless there is a shortcut. `RidgeCV` does leave-one-out by default (unless you set `cv`), because for ridge regression there is a formula that gives all $m$ errors from a single fit.

Since each round has a single row, its score is 0 or 1. Stratified folds are not possible.

### Worked: seven points

Take [the seven points](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/) from the [nearest class mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/) example. Positive (triangles): $(-2,-1)$, $(-1,-1)$, $(1,-1)$, $(2,-1)$. Negative (squares): $(0,0)$, $(-2,4)$, $(2,4)$.

The classifier assigns each point to the nearer class mean. With all seven points, the positive mean is $(0, -1)$ and the negative mean is $(0, 8/3)$. The boundary sits halfway between them, at $x_2 = 5/6$. The point $(0, 0)$ is below the boundary, so it is called positive, but it is negative. Training error: $1/7$.

For leave-one-out, the method is: take each point out in turn. Recompute the mean of its class (the other class's mean does not change). Then test the left-out point against the two means.

**Leave out a positive.** The positive mean slides along $x_2 = -1$. The hardest case is $(-2, -1)$: its new positive mean is $(2/3, -1)$. Squared distance to that mean: $64/9 \approx 7.1$. Squared distance to the negative mean $(0, 8/3)$: $4 + 121/9 \approx 17.4$. Closer to its own class. Right. The point $(2, -1)$ is the mirror image, also right. For $(-1, -1)$: new mean $(1/3, -1)$. Distances $16/9 \approx 1.8$ against $1 + 121/9 \approx 14.4$. Right. $(1, -1)$ mirrors it.

**Leave out $(-2, 4)$.** The negative mean of $(0, 0)$ and $(2, 4)$ is $(1, 2)$. Squared distances from $(-2, 4)$: to $(1, 2)$ is $9 + 4 = 13$, to the positive mean $(0, -1)$ is $4 + 25 = 29$. Right. $(2, 4)$ mirrors it, with a negative mean of $(-1, 2)$.

**Leave out $(0, 0)$.** The negative mean is now $(0, 4)$. The boundary is halfway between $-1$ and $4$: $x_2 = 1.5$. The point $(0, 0)$ is below it, called positive. Wrong. (Distances: 1 to the positive mean, 16 to the negative mean.)

```figure
seven
Left: all seven points and the boundary at 0.83. Right: with (0, 0) left out, boundary at 1.5. The outlined square is (0, 0). Tinted region: called positive. Crosses mark the class means.
```

Leave-one-out error rate: $1/7 \approx 0.14$. Is there a point that is right with all seven but wrong when left out? No. $(0, 0)$ is wrong both times.

A common slip: testing the left-out point against the old boundary, the one computed with all seven. That just gives the training error again. You must recompute the boundary without the left-out point.

### Worked: six points where it matters

One feature. Positive at 2, 3, 7. Negative at 8, 12, 13.

With all six: the positive mean is 4, the negative mean is 11, and the cut is at $(4 + 11)/2 = 7.5$. All six points are on the right side. Training error: 0.

Will the leave-one-out error also be 0?

```figure
six
One row per round. The upright mark is the cut. The hollow point is the one left out. Accent colour and the word wrong mark a point on the wrong side.
```

| Left out | class mean becomes | cut, result |
|---|---|---|
| 2 | 5 | 8, right |
| 3 | 4.5 | 7.75, right |
| 7 | 2.5 | 6.75, wrong |
| 8 | 12.5 | 8.25, wrong |
| 12 | 10.5 | 7.25, right |
| 13 | 10 | 7, right |

The cut is halfway between the new mean and the unchanged mean of the other class. Leave out 7: the positive mean drops to 2.5, and the cut is $(2.5 + 11)/2 = 6.75$. The point 7 is now on the wrong side.

Leave-one-out error rate: $2/6 \approx 0.33$. The training error said 0.

Why the gap? The point 7 pulls its own class mean towards itself. Without it, the cut moves from 7.5 to 6.75, and 7 lands on the wrong side. The same happens to 8. A point that is judged by a model it helped to build tends to get help from it. Held back, it gets none.

With only six rows, a single point is 17% of the score.

<details class="answers">
<summary>Deeper: a trap of leave-one-out</summary>

10 rows, 5 of each class. A "model" that always predicts the more common class of its training rows. Leave out a positive: 4 positive and 5 negative remain, so the model says negative. Wrong. The same thing happens for every row: 0 of 10 right. A coin would get about 5.

The left-out row always changes the class shares of the training rows. This matters with few rows and models that lean on the class shares.

</details>

## Leaks: when the held-back rows are not unseen

[Data leakage](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/) means information reaches training that will not be there in use. In the context of validation, the danger is that information from the held-back rows leaks into training.

The rule: every step that learns something from the data must be fitted on the training rows of that round only. That includes scaling, filling gaps, choosing columns, and resampling.

Take [z-score scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) as an example. It needs a mean and a standard deviation. If those are computed from all rows, the held-back rows have had a say.

### Worked: 95% in the test, poor in use

A team builds a credit model. They scale all columns with the mean and standard deviation of the full table, then split the data. The model scores 95% on the test rows. In use, it does much worse.

What went wrong? The test rows helped set the scaling numbers. They were not truly unseen, and 95% is not an honest estimate.

The repair: split first. Fit the scaler on the training rows. Apply the same numbers to the validation rows, the test rows, and new customers.

How much can a scaling leak do alone? On the 569 patients, scaling all rows before cutting the folds changed the five-fold accuracy by at most 0.002 in 20 redraws. With only 30 of the patients, the change reached 0.03. So with many rows of the same kind, scaling is unlikely to explain a big drop by itself. A big gap between the test score and real performance calls for more checks: a leaked column, the same customer appearing in both parts, or new customers unlike the old ones. Even so, the leak is still a mistake: how much the leak helped cannot be known beforehand.

### A leak that changes everything

100 rows, 2,000 columns, all pure noise. Labels are 50 and 50. There is nothing to learn: the honest accuracy is about 0.5.

Now pick the 20 columns that best match the labels, then cross-validate on those 20 columns. What accuracy do you expect?

```python
import numpy as np
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

# 100 rows, 2,000 columns of pure noise
rng = np.random.default_rng(0)
X = rng.normal(size=(100, 2000))
y = np.array([0, 1] * 50)
model = LogisticRegression()

# wrong: columns chosen from all rows
X20 = SelectKBest(k=20).fit_transform(X, y)
wrong = cross_val_score(model, X20, y, cv=5)
print(round(wrong.mean(), 2))  # 0.9

# right: columns chosen in each round
pipe = make_pipeline(
    SelectKBest(k=20), model)
right = cross_val_score(pipe, X, y, cv=5)
print(round(right.mean(), 2))  # 0.47
```

0.90 from pure noise. Among 2,000 noise columns, some happen to match the 100 labels by luck. Chosen with the held-back labels in view, they match those labels too.

Inside the [pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/): 0.47, about a coin flip. That is the honest answer.

A pipeline wraps the preprocessing steps and the model into one object. In every round of cross-validation it is fitted afresh on the training folds and only applied to the held-back fold. The code in the earlier section scales inside a pipeline for exactly this reason.

### Rows that belong together

If several rows come from one patient, all of them must go in the same fold. Otherwise the model is scored on a patient it has seen. scikit-learn has `GroupKFold` for this.

When rows are in [time order](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/), train on earlier rows and score on later ones, with no shuffle.

## Which one to use

| Situation | Use |
|---|---|
| very many rows, or slow | one split in three |
| hundreds to thousands | test aside, 5 or 10 folds |
| a few dozen rows | leave-one-out, or many folds |
| a classifier | stratified folds |
| time order | earlier trains, later scores |

When the data is too small to put test rows aside and there is nothing to choose, the cross-validation average is the score you report.

## Slips to avoid

- Choosing a setting by the test score.
- Scaling, choosing columns, or [resampling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/) before the split.
- Reporting the best fold in place of the average.
- Keeping one of the $k$ models as the final one. Train again on all training rows.
- Leave-one-out: using the old boundary for the left-out point.
- Using different folds for different settings.

## Symbols

| Symbol | How to say it, what it means |
|---|---|
| $k$ | "k": number of folds (not the k of nearest neighbours) |
| $m$ | "m": number of rows |
| $s_i$ | "s i": score of round $i$ |
| $\bar{s}$ | "s bar": average of the $k$ scores |
| $\lambda$ | "lambda": strength of the penalty |
| $\alpha$ | "alpha": learning rate |
| $p$ | "p": accuracy, as a share between 0 and 1 |

## What to remember

- Training rows fit the model, validation rows choose the settings, test rows judge once at the end.
- One split is one draw. k-fold cross-validation holds back every training row once, averages the scores, and gives the spread.
- After choosing a setting, train once more on all training rows, then test once.
- For classifiers, use stratified folds: same class shares in each fold. This does not remove the luck of a small class.
- Leave-one-out sets $k = m$. Recompute the model without the row, then test that row.
- Anything that learns from data goes inside the rounds: use a pipeline.

## Test yourself

1. 120 training rows, $k = 6$, four values of $\lambda$. How many rows in a fold? How many rows trained on in a round? How many trainings in all, including the final one?

2. Accuracies over three folds. $\lambda = 0.1$: 0.80, 0.90, 0.70. $\lambda = 1$: 0.84, 0.82, 0.83. What are the averages? Which $\lambda$ do you pick, and what else do the numbers show?

3. Positive at 1, 2, 6. Negative at 8, 9, 13. Nearest class mean. What is the training error? What is the leave-one-out error?

4. 6,000 rows, 240 positive. Stratified 70/15/15. How many rows and positives in each part?

5. A team fills missing ages with the mean of all rows, then runs 5-fold cross-validation. What is wrong, and what is the repair?

6. "Stratified folds make both classes equally large." Right or wrong?

7. From the [earlier post on choosing $\lambda$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/): why can the training error not choose $\lambda$?

8. Which method fits each case? (a) 18 patients. (b) 2 million images and a deep network. (c) 900 customers, 12% of whom left.

9. Draw from memory: 12 training rows, four folds, the four rounds, and the test rows at the side.

> **Answers.**
>
> 1. $120/6 = 20$ rows per fold. $120 - 20 = 100$ rows trained on per round. $4 \times 6 + 1 = 25$ trainings.
>
> 2. Averages: 0.80 and 0.83. Pick $\lambda = 1$. It is also much steadier: standard deviation 0.008 against 0.082. Fold 2 alone would have picked $\lambda = 0.1$.
>
> 3. Means 3 and 10, cut at 6.5. Training error 0. Leave out 6: means become 1.5 and 10, cut at 5.75, and 6 is on the wrong side. The other five stay right (cuts 7, 6.75, 7, 6.75, 5.75 for 1, 2, 8, 9, 13 respectively). Leave-one-out error: $1/6$.
>
> 4. 4,200, 900, 900 rows. 168, 36, 36 positives, 4% each.
>
> 5. The held-back fold helped set the mean. Fill missing values inside a pipeline, so the mean is computed from the training folds of each round only.
>
> 6. Wrong. Stratified folds keep the shares of the whole. 5% stays 5%.
>
> 7. The training error is lowest at $\lambda = 0$: a penalty only moves the weights away from the closest fit.
>
> 8. (a) Leave-one-out. (b) One split in three. (c) Test rows aside, stratified 5 or 10 folds on the rest.
>
> 9. Four folds of 3. In round $i$, fold $i$ is the held-back fold (filled). The test rows sit to the side, empty in all four rounds, used once at the end.

## Figures

```html figure=kfold
<svg viewBox="0 0 300 300" role="img" aria-label="100 rows. One split: 70 train, 10 validation, 20 test. Five folds: rows 1 to 80 are cut into five folds of 16, and in rounds 1 to 5 a different fold is held back. The test rows, 81 to 100, are used once at the end, after training on all 80.">
  <style>.kfold-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .kfold-bar { fill: var(--accent); } .kfold-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .kfold-pt { fill: var(--muted); } .kfold-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .kfold-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">one split</text>
  <rect class="kfold-soft" x="28.0" y="22.0" width="182.0" height="18.0"/>
  <rect class="kfold-bar" x="210.0" y="21.2" width="26.0" height="19.5"/>
  <rect class="kfold-dash" x="236.0" y="22.0" width="52.0" height="18.0"/>
  <text class="fig-note" x="119.0" y="35.0" text-anchor="middle">train 70</text>
  <text class="fig-note" x="223.0" y="54.0" text-anchor="middle">validation 10</text>
  <text class="fig-note" x="262.0" y="35.0" text-anchor="middle">test 20</text>
  <text class="fig-text" x="8.0" y="82.0">five folds</text>
  <text class="fig-note" x="8.0" y="105.0">1</text>
  <rect class="kfold-bar" x="28.0" y="91.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="69.6" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="111.2" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="152.8" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="194.4" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="92.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="130.0">2</text>
  <rect class="kfold-soft" x="28.0" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="69.6" y="116.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="111.2" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="152.8" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="194.4" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="117.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="155.0">3</text>
  <rect class="kfold-soft" x="28.0" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="69.6" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="111.2" y="141.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="152.8" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="194.4" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="142.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="180.0">4</text>
  <rect class="kfold-soft" x="28.0" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="69.6" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="111.2" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="152.8" y="166.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="194.4" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="167.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="205.0">5</text>
  <rect class="kfold-soft" x="28.0" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="69.6" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="111.2" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="152.8" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="194.4" y="191.2" width="41.6" height="19.6"/>
  <rect class="kfold-dash" x="240.0" y="192.0" width="48.0" height="18.0"/>
  <text class="fig-text" x="8.0" y="240.0">at the end, once</text>
  <rect class="kfold-soft" x="28.0" y="250.0" width="208.0" height="18.0"/>
  <rect class="kfold-bar" x="240.0" y="249.2" width="48.0" height="19.6"/>
  <text class="fig-note" x="28.0" y="284.0" text-anchor="start">row 1</text>
  <text class="fig-note" x="236.0" y="284.0" text-anchor="end">80</text>
  <text class="fig-note" x="288.0" y="284.0" text-anchor="end">100</text>
</svg>
```

```html figure=spread
<svg viewBox="0 0 300 298" role="img" aria-label="Accuracy on the same 569 patients. 30 single splits give 0.939 to 1.000. 30 averages over five folds, each with the folds redrawn, give 0.972 to 0.984.">
  <style>.spread-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .spread-bar { fill: var(--accent); } .spread-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .spread-pt { fill: var(--muted); } .spread-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .spread-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">30 single splits</text>
  <path class="fig-line" d="M14 109 H286"/>
  <circle class="spread-pt" cx="34.4" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="69.5" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="104.6" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="76.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="69.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="76.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="69.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="62.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="55.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="48.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="41.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="34.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="76.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="280.0" cy="104.0" r="3.1"/>
  <text class="fig-text" x="8.0" y="136.0">30 five-fold averages</text>
  <path class="fig-line" d="M14 259 H286"/>
  <circle class="spread-bar" cx="168.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="176.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="176.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="176.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="184.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="184.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="233.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="226.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="219.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="212.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="205.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="198.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="191.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="184.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="177.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="170.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="163.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="156.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="233.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="233.0" r="3.1"/>
  <circle class="spread-bar" cx="216.0" cy="254.0" r="3.1"/>
  <path class="fig-line" d="M40.0 259 v5"/>
  <text class="fig-note" x="40.0" y="276.0" text-anchor="middle">0.94</text>
  <path class="fig-line" d="M120.0 259 v5"/>
  <text class="fig-note" x="120.0" y="276.0" text-anchor="middle">0.96</text>
  <path class="fig-line" d="M200.0 259 v5"/>
  <text class="fig-note" x="200.0" y="276.0" text-anchor="middle">0.98</text>
  <path class="fig-line" d="M280.0 259 v5"/>
  <text class="fig-note" x="280.0" y="276.0" text-anchor="middle">1.00</text>
  <text class="fig-note" x="150.0" y="292.0" text-anchor="middle">accuracy</text>
</svg>
```

```html figure=frauds
<svg viewBox="0 0 300 278" role="img" aria-label="Frauds in each of five folds of 600 payments. Plain folds, cut in file order: 30, 39, 37, 29, 28. Stratified folds: 32, 32, 33, 33, 33.">
  <style>.frauds-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .frauds-bar { fill: var(--accent); } .frauds-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .frauds-pt { fill: var(--muted); } .frauds-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .frauds-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">plain folds</text>
  <text class="fig-note" x="292.0" y="16.0" text-anchor="end">frauds</text>
  <text class="fig-note" x="8.0" y="38.0">fold 1</text>
  <rect class="frauds-pt" x="60.0" y="26.0" width="150.0" height="15.0" data-value="30" data-dim="w"/>
  <text class="fig-text" x="292.0" y="38.0" text-anchor="end">30</text>
  <text class="fig-note" x="8.0" y="59.0">fold 2</text>
  <rect class="frauds-pt" x="60.0" y="47.0" width="195.0" height="15.0" data-value="39" data-dim="w"/>
  <text class="fig-text" x="292.0" y="59.0" text-anchor="end">39</text>
  <text class="fig-note" x="8.0" y="80.0">fold 3</text>
  <rect class="frauds-pt" x="60.0" y="68.0" width="185.0" height="15.0" data-value="37" data-dim="w"/>
  <text class="fig-text" x="292.0" y="80.0" text-anchor="end">37</text>
  <text class="fig-note" x="8.0" y="101.0">fold 4</text>
  <rect class="frauds-pt" x="60.0" y="89.0" width="145.0" height="15.0" data-value="29" data-dim="w"/>
  <text class="fig-text" x="292.0" y="101.0" text-anchor="end">29</text>
  <text class="fig-note" x="8.0" y="122.0">fold 5</text>
  <rect class="frauds-pt" x="60.0" y="110.0" width="140.0" height="15.0" data-value="28" data-dim="w"/>
  <text class="fig-text" x="292.0" y="122.0" text-anchor="end">28</text>
  <path class="fig-line" d="M60 22 V130"/>
  <text class="fig-text" x="8.0" y="154.0">stratified folds</text>
  <text class="fig-note" x="292.0" y="154.0" text-anchor="end">frauds</text>
  <text class="fig-note" x="8.0" y="176.0">fold 1</text>
  <rect class="frauds-bar" x="60.0" y="164.0" width="160.0" height="15.0" data-value="32" data-dim="w"/>
  <text class="fig-text" x="292.0" y="176.0" text-anchor="end">32</text>
  <text class="fig-note" x="8.0" y="197.0">fold 2</text>
  <rect class="frauds-bar" x="60.0" y="185.0" width="160.0" height="15.0" data-value="32" data-dim="w"/>
  <text class="fig-text" x="292.0" y="197.0" text-anchor="end">32</text>
  <text class="fig-note" x="8.0" y="218.0">fold 3</text>
  <rect class="frauds-bar" x="60.0" y="206.0" width="165.0" height="15.0" data-value="33" data-dim="w"/>
  <text class="fig-text" x="292.0" y="218.0" text-anchor="end">33</text>
  <text class="fig-note" x="8.0" y="239.0">fold 4</text>
  <rect class="frauds-bar" x="60.0" y="227.0" width="165.0" height="15.0" data-value="33" data-dim="w"/>
  <text class="fig-text" x="292.0" y="239.0" text-anchor="end">33</text>
  <text class="fig-note" x="8.0" y="260.0">fold 5</text>
  <rect class="frauds-bar" x="60.0" y="248.0" width="165.0" height="15.0" data-value="33" data-dim="w"/>
  <text class="fig-text" x="292.0" y="260.0" text-anchor="end">33</text>
  <path class="fig-line" d="M60 160 V268"/>
</svg>
```

```html figure=seven
<svg viewBox="0 0 300 236" role="img" aria-label="Seven points and the boundary halfway between the two class means. With all seven the boundary is at 0.83. With (0, 0) left out it is at 1.5. The point (0, 0) is below the boundary both times, so it is called positive, which is wrong.">
  <style>.seven-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .seven-bar { fill: var(--accent); } .seven-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .seven-pt { fill: var(--muted); } .seven-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .seven-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">all seven</text>
  <rect class="fig-box" x="4.0" y="134.7" width="142.0" height="79.3"/>
  <path class="seven-cut" d="M4 134.7 H146"/>
  <text class="fig-text" x="8.0" y="128.7">0.83</text>
  <text class="fig-note" x="8.0" y="208.0">called positive</text>
  <path class="seven-pt" d="M27.0 180.6 L33.0 191.4 H21.0 Z"/>
  <path class="seven-pt" d="M51.0 180.6 L57.0 191.4 H45.0 Z"/>
  <path class="seven-pt" d="M99.0 180.6 L105.0 191.4 H93.0 Z"/>
  <path class="seven-pt" d="M123.0 180.6 L129.0 191.4 H117.0 Z"/>
  <rect class="seven-pt" x="22.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-pt" x="118.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-hot" x="70.0" y="153.0" width="10.0" height="10.0"/>
  <path class="seven-cut" d="M70.0 181.0 L80.0 191.0 M70.0 191.0 L80.0 181.0"/>
  <path class="seven-cut" d="M70.0 78.3 L80.0 88.3 M70.0 88.3 L80.0 78.3"/>
  <text class="fig-text" x="158.0" y="14.0">(0, 0) left out</text>
  <rect class="fig-box" x="154.0" y="116.0" width="142.0" height="98.0"/>
  <path class="seven-cut" d="M154 116.0 H296"/>
  <text class="fig-text" x="158.0" y="110.0">1.5</text>
  <text class="fig-note" x="158.0" y="208.0">called positive</text>
  <path class="seven-pt" d="M177.0 180.6 L183.0 191.4 H171.0 Z"/>
  <path class="seven-pt" d="M201.0 180.6 L207.0 191.4 H195.0 Z"/>
  <path class="seven-pt" d="M249.0 180.6 L255.0 191.4 H243.0 Z"/>
  <path class="seven-pt" d="M273.0 180.6 L279.0 191.4 H267.0 Z"/>
  <rect class="seven-pt" x="172.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-pt" x="268.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-hot" x="220.0" y="153.0" width="10.0" height="10.0"/>
  <path class="seven-cut" d="M220.0 181.0 L230.0 191.0 M220.0 191.0 L230.0 181.0"/>
  <path class="seven-cut" d="M220.0 41.0 L230.0 51.0 M220.0 51.0 L230.0 41.0"/>
  <text class="fig-note" x="150.0" y="230.0" text-anchor="middle">crosses: class means</text>
</svg>
```

```html figure=six
<svg viewBox="0 0 300 284" role="img" aria-label="Six points on a line: positive at 2, 3 and 7, negative at 8, 12 and 13. With all six the cut is at 7.5 and all are right. Leaving out 7 moves the cut to 6.75 and 7 is wrong. Leaving out 8 moves the cut to 8.25 and 8 is wrong. The other four stay right.">
  <style>.six-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .six-bar { fill: var(--accent); } .six-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .six-pt { fill: var(--muted); } .six-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .six-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8.0" y="14.0">left out</text>
  <text class="fig-note" x="292.0" y="14.0" text-anchor="end">cut</text>
  <text class="fig-note" x="8.0" y="40.0">none</text>
  <path class="fig-line" d="M76 44 H236"/>
  <path class="six-cut" d="M155.5 24 V48"/>
  <text class="fig-text" x="292.0" y="40.0" text-anchor="end">7.5</text>
  <path class="six-pt" d="M84.0 30.6 L90.0 41.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 30.6 L103.0 41.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 30.6 L155.0 41.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="31.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="31.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="31.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="74.0">2</text>
  <path class="fig-line" d="M76 78 H236"/>
  <path class="six-cut" d="M162.0 58 V82"/>
  <text class="fig-text" x="292.0" y="74.0" text-anchor="end">8</text>
  <path class="six-soft" d="M84.0 64.6 L90.0 75.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 64.6 L103.0 75.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 64.6 L155.0 75.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="65.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="65.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="65.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="108.0">3</text>
  <path class="fig-line" d="M76 112 H236"/>
  <path class="six-cut" d="M158.8 92 V116"/>
  <text class="fig-text" x="292.0" y="108.0" text-anchor="end">7.75</text>
  <path class="six-pt" d="M84.0 98.6 L90.0 109.4 H78.0 Z"/>
  <path class="six-soft" d="M97.0 98.6 L103.0 109.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 98.6 L155.0 109.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="99.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="99.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="99.0" width="10.0" height="10.0"/>
  <text class="fig-text" x="8.0" y="142.0">7, wrong</text>
  <path class="fig-line" d="M76 146 H236"/>
  <path class="six-cut" d="M145.8 126 V150"/>
  <text class="fig-text" x="292.0" y="142.0" text-anchor="end">6.75</text>
  <path class="six-pt" d="M84.0 132.6 L90.0 143.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 132.6 L103.0 143.4 H91.0 Z"/>
  <path class="six-hot" d="M149.0 132.6 L155.0 143.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="133.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="133.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="133.0" width="10.0" height="10.0"/>
  <text class="fig-text" x="8.0" y="176.0">8, wrong</text>
  <path class="fig-line" d="M76 180 H236"/>
  <path class="six-cut" d="M165.2 160 V184"/>
  <text class="fig-text" x="292.0" y="176.0" text-anchor="end">8.25</text>
  <path class="six-pt" d="M84.0 166.6 L90.0 177.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 166.6 L103.0 177.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 166.6 L155.0 177.4 H143.0 Z"/>
  <rect class="six-hot" x="157.0" y="167.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="167.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="167.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="210.0">12</text>
  <path class="fig-line" d="M76 214 H236"/>
  <path class="six-cut" d="M152.2 194 V218"/>
  <text class="fig-text" x="292.0" y="210.0" text-anchor="end">7.25</text>
  <path class="six-pt" d="M84.0 200.6 L90.0 211.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 200.6 L103.0 211.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 200.6 L155.0 211.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="201.0" width="10.0" height="10.0"/>
  <rect class="six-soft" x="209.0" y="201.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="201.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="244.0">13</text>
  <path class="fig-line" d="M76 248 H236"/>
  <path class="six-cut" d="M149.0 228 V252"/>
  <text class="fig-text" x="292.0" y="244.0" text-anchor="end">7</text>
  <path class="six-pt" d="M84.0 234.6 L90.0 245.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 234.6 L103.0 245.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 234.6 L155.0 245.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="235.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="235.0" width="10.0" height="10.0"/>
  <rect class="six-soft" x="222.0" y="235.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="84.0" y="268.0" text-anchor="middle">2</text>
  <text class="fig-note" x="162.0" y="268.0" text-anchor="middle">8</text>
  <text class="fig-note" x="227.0" y="268.0" text-anchor="middle">13</text>
</svg>
```
