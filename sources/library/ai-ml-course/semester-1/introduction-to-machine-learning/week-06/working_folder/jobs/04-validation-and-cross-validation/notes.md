# Facts for "A score you can trust: validation and cross-validation"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Data sets are made up, unless a line says otherwise.

## Links (full addresses, use each once or more)
- training, validation and test sets, hyperparameter, a search for k in numbers, test set used once: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- choosing $\lambda$ on held-back rows, cross-validation in one paragraph, `RidgeCV` and `LassoCV`, lasso and exact zeros: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/
- nearest class mean, the seven points: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/
- stratified sampling, resampling only after the split: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/
- stratified split, first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- z-score scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- data leakage, `Pipeline`, folds in time order: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/
- overfitting, bias, variance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- penalty strength, `C` in scikit-learn: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/
- accuracy, precision, recall: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/
- choosing a measure, a threshold chosen on validation rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/
- depth of a tree chosen on validation rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/
- prune set: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/

Name without a link, a post of this week still to come: the ROC curve and AUC.

## What problem this solves
- a trained model has a score. two questions: how good on rows it has not seen? how sure is that number?
- score on training rows: too good as a rule (link, overfitting)
- score on rows held back: honest, but depends on which rows were held back

## Three sets, three jobs
- **training rows**: the model learns its parameters from them
- **validation rows**: compare settings. learning rate $\alpha$, penalty strength $\lambda$, threshold, depth of a tree. these are hyperparameters (link)
- **test rows**: one final score, after every choice is made
- 100 rows. 80 and 20 first: 80 for training, 20 for the test. then 10 of the 80 become validation rows: 70, 10, 20. other shares also used (60/40, 70/30 for the first cut)
- where $\alpha$ and the validation rows come in: not in the formula of the gradient step. outside it. train once with $\alpha = 0.01$, score on the 10 validation rows. train again with $\alpha = 0.005$, score on the same 10. keep the better. never on the test rows
- nobody knows a good $\alpha$ beforehand, so values are tried
- catch: after many rounds the choices suit those 10 validation rows too. they are used up as a fair judge
  - 20 "models" that toss a coin, 100 rows, two classes: each has expected accuracy 0.50. the best of the 20 scores about 0.59 on average. picking the best adds luck
- a **prune set** (link) is a validation set too: rows held back to decide which questions of a tree go
- why the test rows stay untouched, as a full answer: any choice made by looking at the test score lets information from the test rows into the model. the score then tends to be too good, and there are no unseen rows left to show it. so: choices on validation rows, test once at the end

## One split is one exam paper
- one exam paper: a student may be lucky with the questions. one split: a model may be lucky with the rows
- real data: 569 breast tumours, 212 malignant (37%), 30 measurements each. comes with scikit-learn. logistic regression, columns scaled
- 30 different 80/20 splits (455 training, 114 test, class shares kept). same data, same method, only the shuffle differs
- question to the reader before the figure: how far apart can the 30 accuracies be?
- 0.939 to 1.000. in rows: 107 of 114 right to 114 of 114
- one split could have reported any of these

## k-fold cross-validation. Figure `kfold`
- **fold**: one of $k$ parts of about equal size. **k-fold cross-validation**:
  1. put the test rows aside. shuffle the training rows (not when they are in time order)
  2. cut them into $k$ folds
  3. $k$ rounds. in each: hold back one fold, train a new model on the other $k - 1$, score it on the held-back fold
  4. average the $k$ scores. give the standard deviation beside it
- 80 training rows, $k = 5$: folds of $80/5 = 16$. round 1 holds back rows 1 to 16 and trains on 17 to 80 (64 rows). round 2 holds back 17 to 32, trains on the rest. rounds 3, 4, 5: 33 to 48, 49 to 64, 65 to 80
- folds of 20 out of 80 would be $k = 4$
- every training row is validated once and trained on $k - 1$ times. no model is scored on a row it was trained on
- each round starts from nothing: new parameters
- what the $k$ models are for: only the scores. then thrown away. final model: trained once more on all 80, with the chosen setting. scored once on the 20 test rows
- `kfold`: filled = rows being scored. plain outline = training rows. dashed = test rows, not touched. top bar: one split 70, 10, 20. middle: five rounds. bottom: train on all 80, score the 20
- average and standard deviation, for scores $s_1, \dots, s_k$:

$$
\bar{s} = \frac{1}{k}\sum_{i=1}^{k} s_i
$$

$$
\text{sd} = \sqrt{\frac{1}{k}\sum_{i=1}^{k}(s_i - \bar{s})^2}
$$

- worked: right answers in the five folds of 16: 13, 14, 15, 13, 14. accuracies 0.8125, 0.875, 0.9375, 0.8125, 0.875. average $4.3125/5 = 0.8625$. standard deviation 0.047. reported: 0.86, give or take 0.05
- check: folds of equal size, so the average accuracy equals all right answers over all rows, $69/80 = 0.8625$. true for accuracy with equal folds. not for precision in general
- some books divide by $k - 1$ in the standard deviation: 0.052 here. say which
- a large standard deviation: the score depends a lot on which rows are used. either the folds are small, or the model changes much with its rows (high variance, link)

## Choosing a setting
- same folds for every setting, so the comparison is fair. keep the best average
- right answers out of 16, same 80 rows:

| $\lambda$ | folds 1 to 5 | average |
| --- | --- | --- |
| 0.01 | 11, 14, 13, 12, 15 | 0.8125 |
| 0.1 | 13, 14, 15, 13, 14 | **0.8625** |
| 1 | 12, 13, 13, 12, 13 | 0.7875 |

- question to the reader: which $\lambda$ would fold 5 alone have picked? $0.01$, 15 of 16. the average picks 0.1
- one validation set is one fold: it can pick the wrong setting by luck
- number of trainings: 3 settings times 5 folds, plus the last one: $3 \times 5 + 1 = 16$. in general settings times $k$, plus 1
- two hyperparameters: every pair is one setting. 4 values of $\alpha$, 3 of $\lambda$: 12 settings, $12 \times 5 + 1 = 61$. called **grid search**
- score is an error: keep the lowest average. score is accuracy or recall: keep the highest (link, choosing a measure)
- averages almost level: the difference may be luck. a sensible pick is then the simpler model (larger $\lambda$, shallower tree)
- the winning average is itself a little too good, as a rule: it was picked for being the best. so the test rows are still needed

### Worked: reading a table over $\lambda$
- 4,000 emails, a column for each of 50,000 words. logistic regression with a penalty. 5-fold accuracy:

| $\lambda$ | accuracy | words kept |
| --- | --- | --- |
| 0.001 | 0.79 | 21,400 |
| 0.01 | 0.86 | 6,200 |
| 0.1 | 0.89 | 900 |
| 1 | 0.84 | 110 |
| 10 | 0.61 | 4 |

- which $\lambda$? 0.1, best average
- which penalty, L1 or L2? L1: weights go to exactly zero. L2 would shrink them and keep nearly every word (link, lasso)
- small $\lambda$: many words, low bias, high variance, overfits. large $\lambda$: 4 words, high bias, low variance, underfits. so a penalty can cause underfitting
- two words that nearly always appear together: L1 tends to keep one and drop the other. L2 shares the weight between them

### In code. Output run and checked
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
- `test_accuracy` in the result: scikit-learn's name for the held-back fold. not the test rows
- `StratifiedKFold`: explained below
- small `C` is a strong penalty (link). averages for the six values: 0.888, 0.947, 0.978, 0.982, 0.967, 0.956. low at both ends: too strong underfits, too weak overfits
- trainings: $6 \times 5 + 1 = 31$
- `cross_validate`: several measures at once, the AUC of the later post on the ROC curve too. `cross_val_score`: one
- `RidgeCV`, `LassoCV`: ready-made versions for regression (link)

## How sure is the average? Figure `spread`
- same 569 patients. cross-validation on all of them here, to compare with the 30 single splits. nothing is chosen, so no test rows are needed
- 30 times: folds redrawn, five-fold average taken. averages from 0.972 to 0.984. width 0.012, against 0.061 for single splits
- why steadier: every patient is scored once in each average. which patients happen to be scored no longer matters. only how the rows are grouped still does
- `spread`: each dot one reported number. top: single splits. bottom: five-fold averages, rounded to the nearest 0.002
- what it does not say: that the accuracy on new patients is known to within 0.012. all 30 averages use the same 569 people. another 569 would give another number
- deeper: rough size of that doubt, for accuracy $p$ on $m$ rows: $\sqrt{p(1-p)/m}$. single split: $\sqrt{0.977 \times 0.023/114} = 0.014$. all 569: 0.006. only rough, since the rounds share training rows

## How many folds?
- same data, stratified folds, average of three redrawn runs:

| $k$ | accuracy | rows trained on |
| --- | --- | --- |
| 2 | 0.977 | 284 |
| 3 | 0.974 | 379 |
| 5 | 0.975 | 455 |
| 10 | 0.977 | 512 |
| 20 | 0.979 | 541 |

- rows trained on: about, $569(k-1)/k$. hardly any difference here
- three averages with ten folds differ by a standard deviation of 0.0008 between redrawn runs; with two folds, 0.007. steadier with more folds, here
- small $k$: each model sees fewer rows ($k = 2$: half), so the score tends to be a little too low when more rows would still help. fewer trainings
- large $k$: nearly all rows used, more trainings, each fold small, so single fold scores jump about
- usual choice: 5 or 10
- very large data or slow training (deep networks): one validation set is common. it is large enough to be steady, and $k$ trainings cost too much

## Stratified folds. Figure `frauds`
- 3,000 payments, 163 frauds (5.4%). five folds of 600, cut in file order (**plain folds**)
- question to the reader: $163/5 = 32.6$. how many frauds does each fold hold?
- plain: 30, 39, 37, 29, 28. **stratified k-fold**: folds drawn inside each class, so every fold keeps the class shares of the whole. 32, 32, 33, 33, 33
- same idea as stratified sampling (link)
- ten folds of 300: plain 10 to 23 frauds. stratified 16 or 17
- `frauds`: bar per fold
- what it fixes: every round trains and scores on the real mix. no fold short of the rare class
- extreme cases:
  - 500 rows, 10 positives, five random folds: 47% chance that at least one fold has no positive. recall there is 0/0
  - rows sorted by class. iris: 150 flowers, 50 of each of three species, in order. three plain folds, no shuffle: each round trains on two species and is scored on the third, never seen. accuracy 0, 0, 0. with stratified folds: 0.98, 0.96, 0.98
- what it does not fix: luck in which frauds a fold gets. with 33 frauds in a fold, one more fraud caught moves recall by $1/33 = 0.03$. over 60 redrawn cuts of these payments, the standard deviation of recall over the five folds was about 0.07 both ways, plain and stratified. so report the spread of recall even with stratified folds
- does not make the classes equal: fraud stays 5.4%. for that: resampling or class weights (link), inside the training folds only
- use for: every classifier as the default. not for regression: no classes there, plain shuffled folds
- in scikit-learn: `StratifiedKFold(n_splits=5, shuffle=True)`. `cv=5` with a classifier already gives stratified folds, without shuffling. with a regression model, plain folds, without shuffling
- a common wrong reading: "stratified means every row is used for training and for testing in turn". that is every k-fold. stratified is about the class shares

### Worked: a stratified split of loans
- 12,000 loan applications, 960 approved (8%). how to split into training, validation and test?
- stratified, 60/20/20: 7,200, 2,400, 2,400 rows. approved: 576, 192, 192. each 8%
- how: split the 960 and the 11,040 separately in 60/20/20, then join. refused: 6,624, 2,208, 2,208
- why: a purely random split may leave few approved rows in one part, and its score then says little about them
- in code: `stratify=y`, once per cut. first 20% for the test, then 25% of the remaining 9,600 for validation (2,400)

## Leave-one-out. Figures `seven`, `six`
- **leave-one-out cross-validation**: $k = m$, $m$ the number of rows. each round holds back one row. $m$ trainings. error rate = wrong answers over $m$
- good for small data: each model trains on $m - 1$ rows. nothing random, always the same result. slow for large $m$, unless there is a shortcut
- `RidgeCV` does this unless `cv` is set. for ridge regression there is a formula that gives all $m$ errors from one fit
- each round has one row, so its score is right or wrong, 0 or 1. stratified folds are not possible

### Worked: seven points
- from the nearest class mean example (link). positive (triangles): (-2,-1), (-1,-1), (1,-1), (2,-1). negative (squares): (0,0), (-2,4), (2,4)
- classifier: nearer class mean wins. all seven: means $(0,-1)$ and $(0, 8/3)$, boundary $x_2 = 5/6$. (0,0) is wrong. training error $1/7$
- method, for each point: take it out. new mean of its class only (the other mean does not change). then test that point against the two means
- leave out a positive: positive mean slides along $x_2 = -1$. nearest one to go wrong would be (-2,-1): new mean $(2/3, -1)$. squared distances: to it $64/9 = 7.1$, to $(0, 8/3)$ $4 + 121/9 = 17.4$. right. (2,-1) is its mirror image. (-1,-1): new mean $(1/3,-1)$, $16/9 = 1.8$ against $1 + 121/9 = 14.4$, right. (1,-1) mirror
- leave out (-2,4): negative mean of (0,0) and (2,4) $= (1, 2)$. squared distances: to it $9 + 4 = 13$, to $(0,-1)$ $4 + 25 = 29$. right. (2,4) mirror, mean $(-1,2)$
- leave out (0,0): negative mean $(0, 4)$. boundary halfway between $-1$ and 4: $x_2 = 1.5$. (0,0) is below it: called positive. wrong. distances 1 and 4
- error rate $1/7 = 0.14$
- question to the reader: is there a point that is right with all seven, and wrong when left out? no. (0,0) is wrong both times
- `seven`: left all seven, right (0,0) left out. tinted: called positive. outlined square: (0,0). crosses: class means
- slip: testing the left-out point on the old boundary. that gives the training error again

### Worked: six points where it matters
- one feature. positive at 2, 3, 7. negative at 8, 12, 13. nearest class mean
- all six: means 4 and 11, cut at 7.5. all right. training error 0
- question to the reader before the figure: leave-one-out error also 0?

| Left out | its class mean becomes | cut, result |
| --- | --- | --- |
| 2 | 5 | 8, right |
| 3 | 4.5 | 7.75, right |
| 7 | 2.5 | 6.75, wrong |
| 8 | 12.5 | 8.25, wrong |
| 12 | 10.5 | 7.25, right |
| 13 | 10 | 7, right |

- cut: halfway between the new mean and the other class's mean, which stays (11 or 4). leave out 7: $(2.5 + 11)/2 = 6.75$
- error rate $2/6 = 0.33$. training error said 0
- why: 7 pulls its own class mean towards itself. without it the cut moves from 7.5 to 6.75 and 7 is on the wrong side. same for 8
- a point that is judged by a model it helped to build gets help. held back, it gets none
- `six`: a row per round. upright mark: the cut. hollow: the left-out point. accent and "wrong": on the wrong side
- six rows only: one point is 17% of the score

### Deeper: a trap of leave-one-out
- 10 rows, 5 of each class. a "model" that always says the more common class of its training rows. leave out a positive: 4 positive, 5 negative remain, says negative. wrong. the same for each row: 0 of 10 right. a coin would get about 5
- the left-out row always changes the class shares of the training rows. matters with few rows and models that lean on the shares

## Leaks: when the held-back rows are not unseen
- **data leakage** (link): information reaches training that will not be there in use. here: from held-back rows into training
- rule: every step that learns something from the data is fitted on the training rows of that round only. scaling, filling gaps, choosing columns, resampling
- scaling: z-score needs a mean and a standard deviation (link). from all rows: the held-back rows have had a say

### Worked: 95% in the test, poor in use
- a credit model. all columns scaled with the mean and standard deviation of the full table. then the split. 95% on the test rows. in use, much worse. what went wrong?
- the test rows helped set the scaling numbers. so they were not unseen, and 95% is not an honest estimate
- repair: split first. fit the scaler on the training rows. apply the same numbers to the validation rows, the test rows and new customers
- with many rows of the same kind, a scaling leak alone usually changes the score little. a big gap calls for more checks: a leaked column, the same customer in both parts, new customers unlike the old
- it is still wrong: how much it helped cannot be known beforehand

### A leak that changes everything. Output run and checked
- 100 rows, 2,000 columns, all pure noise. labels 50 and 50. nothing to learn: the honest accuracy is about 0.5
- question to the reader: pick the 20 columns that best match the labels, then cross-validate on those 20. what accuracy?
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
- 0.90 from noise. among 2,000 noise columns some match the 100 labels by luck. chosen with the held-back labels in view, they match those too
- inside the pipeline: 0.47, about a coin
- a **pipeline** (link): the steps and the model as one object. in every round it is fitted afresh on the training folds, and only applied to the held-back fold. the code further up scales inside a pipeline for this reason

### Rows that belong together
- several rows of one patient: all in the same fold. otherwise the model is scored on a patient it has seen. `GroupKFold`
- rows in time order: train on earlier rows, score on later ones, no shuffle (link)

## Which one to use

| Situation | Use |
| --- | --- |
| very many rows, or slow training | one split in three |
| hundreds or thousands of rows | test rows aside, 5 or 10 folds on the rest |
| a few dozen rows | leave-one-out, or many folds |
| a classifier | stratified folds |
| time order | earlier rows train, later rows score |

- too few rows to put test rows aside, and nothing to choose: the cross-validation average is the score reported

## Slips to avoid
- choosing a setting by the test score
- scaling, choosing columns or resampling before the split
- reporting the best fold in place of the average
- keeping one of the $k$ models as the final one. train again on all training rows
- leave-one-out: old boundary used for the left-out point
- different folds for different settings

## Symbols
| symbol | how to say it, and what it means |
| --- | --- |
| $k$ | "k": number of folds. not the $k$ of nearest neighbours |
| $m$ | "m": number of rows |
| $s_i$ | "s i": score of round $i$ |
| $\bar{s}$ | "s bar": average of the $k$ scores |
| $\lambda$ | "lambda": strength of the penalty |
| $\alpha$ | "alpha": learning rate |

## To remember
- training rows fit, validation rows choose, test rows judge once
- one split is one draw. k-fold: every training row is held back once, scores averaged, spread given
- after choosing: train once more on all training rows, then test once
- classifier: stratified folds, same class shares in each. does not remove the luck of a small class
- leave-one-out: $k = m$. recompute without the row, then test that row
- anything that learns from data goes inside the rounds: a pipeline

## Test yourself
1. 120 training rows, $k = 6$, four values of $\lambda$. rows in a fold? rows trained on in a round? trainings in all, the final one included? -> 20. 100. $4 \times 6 + 1 = 25$
2. accuracies over three folds. $\lambda = 0.1$: 0.80, 0.90, 0.70. $\lambda = 1$: 0.84, 0.82, 0.83. averages? which one? what else do the numbers show? -> 0.80 and 0.83. $\lambda = 1$. it is also much steadier: standard deviation 0.008 against 0.082. fold 2 alone would have picked 0.1
3. positive at 1, 2, 6. negative at 8, 9, 13. nearest class mean. training error, leave-one-out error? -> means 3 and 10, cut 6.5, training error 0. leave out 6: means 1.5 and 10, cut 5.75, 6 is wrong. the other five stay right (cuts 7, 6.75, 7, 6.75, 5.75 for 1, 2, 8, 9, 13). leave-one-out error 1/6
4. 6,000 rows, 240 positive. stratified 70/15/15. rows and positives in each part? -> 4,200, 900, 900 rows. 168, 36, 36 positives, 4% each
5. a team fills missing ages with the mean of all rows, then runs 5-fold cross-validation. what is wrong, what is the repair? -> the held-back fold helped set the mean. fill inside a pipeline, mean from the training folds of each round
6. "stratified folds make both classes equally large." right? -> no. they keep the shares of the whole. 5% stays 5%
7. from week 5: why can the training error not choose $\lambda$? -> it is lowest at $\lambda = 0$: a penalty only moves the weights away from the closest fit
8. which fits: (a) 18 patients, (b) 2 million images and a deep network, (c) 900 customers, 12% of whom left? -> (a) leave-one-out. (b) one split in three. (c) test rows aside, stratified 5 or 10 folds on the rest
9. draw from memory: 12 training rows, four folds, the four rounds, the test rows at the side -> folds of 3. in round $i$ fold $i$ is filled. test rows empty in all four, used once after
