# Lab, week 6: cross-validation and metrics

Files: `lab/CV_and_Metrics_Interactive_Lab.ipynb` and `lab/CV_and_Metrics_Interactive_Lab.html`. The page holds the same lab with results worked out beforehand, for seeds 0 to 5.

The numbers marked "run" come from running the notebook's code with scikit-learn 1.9.1 on 2026-12-23. Another version may differ in the last digit.

## What the lab teaches

It answers two questions.

1. How do we get a score we can trust? By k-fold cross-validation.
2. Which score should we trust? Accuracy alone can mislead, so precision, recall, F1 and ROC-AUC are read beside it.

## Setup

- **Breast cancer** data, built into scikit-learn: 569 patients, 30 measurements. Positive means malignant: 212 patients, 37.3%.
- **Fraud** data, made up: 3,000 transactions. The share of fraud is a setting. Some labels are flipped as noise, so the true share is a little higher than the setting: "1%" has 45 frauds (1.5%), "2%" has 74 (2.5%), "5%" has 163 (5.4%), "50%" has 1,503.
- **Models**: logistic regression, a decision tree of depth 4, k-nearest neighbours with k = 15, a random forest of 80 trees, and a dummy that always answers no.
- The scaler sits inside a pipeline with the model. Each round fits it on that round's training rows only, so nothing leaks from the test rows.

## Part 1: k-fold cross-validation

One split is like judging a student on one exam paper. In k-fold, the rows are cut into k equal parts. Each part is the test set once, while the other k - 1 parts train the model. The k scores are reported as mean and standard deviation.

- **Plain folds** cut the rows in order. **Stratified folds** keep the share of positives equal in every fold. Use stratified folds for classification, above all when positives are rare.
- Fraud 5%, k = 5 (run). Positives per test fold, plain: 30, 39, 37, 29, 28. Stratified: 32, 32, 33, 33, 33.
- Logistic regression on the same data, 5 plain folds (run):

| Metric | Logistic regression | Always no |
| --- | --- | --- |
| Accuracy | 0.971, std 0.005 | 0.946 |
| Precision | 0.950 | 0 |
| Recall | 0.492, std 0.059 | 0 |
| F1 | 0.646 | 0 |
| ROC-AUC | 0.861 | 0.5 |

- With stratified folds, the standard deviation of recall falls from 0.059 to 0.030.
- With shuffling, seeds 0 to 5 give a mean accuracy from 0.9703 to 0.9723. The mean hardly depends on the seed.

Code: `cross_validate(model, X, y, cv=5, scoring={...})` returns several metrics at once. `cross_val_score` returns one. `StratifiedKFold(n_splits=5, shuffle=True)` makes the folds.

## Part 2: one split against k folds

The lab makes 30 single splits of 80 and 20 percent, each with its own seed, and compares them with stratified k-fold for k = 2, 3, 5, 10 and 20, repeated 3 times.

- Breast cancer, logistic regression (run): the single splits report anything from 0.939 to 1.000. The 10-fold average is 0.977, and its spread over the repeats is 0.0008.
- k = 5 or 10 is the usual choice. A larger k costs more training runs and adds little.

A caution for the post: the two spreads measure different things. One is the spread of single test scores, the other the spread of averages over the same rows. The small second number says the average is stable when the folds are redrawn. It does not say the score is known to 0.0008 for new patients.

## Part 3: the confusion matrix

Fraud is the positive class.

| | Model says fraud | Model says fine |
| --- | --- | --- |
| Really fraud | TP, caught | FN, missed |
| Really fine | FP, false alarm | TN, left alone |

| Metric | Formula | The question it answers |
|---|---|---|
| Accuracy | (TP + TN) / all | How many predictions were right? |
| Precision | TP / (TP + FP) | When the model says fraud, how often is it right? |
| Recall (sensitivity) | TP / (TP + FN) | How many of the real frauds were caught? |
| F1 | 2PR / (P + R) | Are precision and recall both high? |
| Specificity | TN / (TN + FP) | How many good transactions were left alone? |
| Balanced accuracy | (recall + specificity) / 2 | How well does it do on each class, counted equally? |

A model that never says fraud on 1,000 transactions with 20 frauds: TP 0, FN 20, FP 0, TN 980. Accuracy 98%, recall 0, balanced accuracy 0.5. Its precision is 0/0. The code reports it as 0 (`zero_division=0`).

## Part 4: the threshold

The model gives a probability. A threshold, 0.5 unless changed, turns it into yes or no. A lower threshold catches more fraud and raises more false alarms: recall goes up and precision usually goes down.

- **ROC curve**: one point for each threshold, with the false positive rate across and recall up. The area under it (AUC) is 1 for a perfect ranking and 0.5 for a random one. It does not depend on the threshold.
- **Precision and recall curve**: more honest when positives are rare. A random model is a flat line at the share of positives.

Run, on 900 test rows:

| Fraud setting | Model | AUC | At 0.5: TP, FP, FN | Best F1, and its threshold |
| --- | --- | --- | --- | --- |
| 2% (22 frauds) | logistic regression | 0.784 | 8, 0, 14 (F1 0.533) | 0.581 at 0.34 |
| 5% (49 frauds) | logistic regression | 0.786 | 24, 1, 25 (F1 0.649) | 0.667 at 0.26 |
| 5% (49 frauds) | random forest | 0.910 | 21, 0, 28 (F1 0.600) | 0.688 at 0.26 |

The cost of a recall of at least 0.80:

- 5%, random forest: threshold 0.12, recall 0.837, 71 false alarms.
- 5%, k-nearest neighbours: threshold 0.06, recall 0.837, 232 false alarms.
- 2%, random forest: threshold 0.02, recall 0.818, 294 false alarms.
- 2%, logistic regression: not reached at any threshold from 0.02 up.

Code: `(model.predict_proba(X)[:, 1] >= t)`.

## Part 5: the accuracy trap

As positives become rarer, a model that always says no scores a higher accuracy, while its recall and F1 stay at 0 and its AUC at 0.5.

| Fraud setting | 50% | 35% | 20% | 10% | 5% | 2% | 1% |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Accuracy of always no (run) | 0.499 | 0.648 | 0.797 | 0.897 | 0.946 | 0.975 | 0.985 |

Code: `DummyClassifier(strategy="constant", constant=0)`. Any real model has to beat it.

## Part 6: the best model depends on the metric

Fraud 5%, 5 stratified folds (run). The best in each column is bold.

| Model | Accuracy | Precision | Recall | F1 | AUC |
| --- | --- | --- | --- | --- | --- |
| Logistic regression | **0.972** | 0.953 | 0.503 | **0.653** | 0.860 |
| The same, balanced weights | 0.860 | 0.252 | **0.792** | 0.381 | 0.873 |
| Decision tree | 0.956 | 0.741 | 0.306 | 0.425 | 0.830 |
| k-nearest neighbours | 0.953 | **1.000** | 0.141 | 0.247 | 0.867 |
| Random forest | 0.964 | 0.971 | 0.356 | 0.517 | **0.918** |

So the metric is chosen before the models are compared, from the cost of each kind of mistake:

| Situation | Costly mistake | Metric |
| --- | --- | --- |
| Cancer screening, fraud | a missed positive | recall, then F1 |
| Spam filter, legal alerts | a false alarm | precision |
| One number for both | both | F1 |
| Comparing rankings, threshold not chosen yet | none yet | ROC-AUC, or the area under the precision and recall curve when positives are very rare |
| Equal classes, equal costs | both the same | accuracy |

`class_weight="balanced"` makes mistakes on the rare class count more during training. Recall rises and precision falls.

## Answers to the seven class questions (run)

1. Fraud 5%, 10 plain folds: 10 positives in the smallest fold, 23 in the largest. Stratified: 16 or 17 in each.
2. Logistic regression has the largest standard deviation of recall, 0.059 (k-nearest neighbours 0.051, forest 0.046, tree 0.039). Its recall depends most on which rows it is given, and each fold has only about 30 frauds, so a few cases move the score.
3. The 30 single splits run from 0.939 to 1.000, a width of 0.061. The 10-fold average has a spread of 0.0008.
4. TP 1, FN 9, FP 0, TN 990: accuracy 99.1%, recall 0.1.
5. At 2% with logistic regression, the best F1 is 0.581 at a threshold of 0.34. It is not 0.5.
6. The dummy passes 90% at the 5% setting (0.946). At the 10% setting it has 0.897. Its F1 is 0.
7. Logistic regression with balanced weights wins on recall, 0.792. Three of its four alarms are false (precision 0.252). It can serve for fraud when a check is cheap. It does not suit a spam filter, which would hide too many good messages.

## Cautions

- The notebook says ROC-AUC "still looks great" at 2%. In this run it is 0.784, which is fair and not great. The point behind it holds: AUC can look better than the precision and recall curve when positives are rare.
- It says accuracy "barely changes" with the threshold. That holds in the middle of the range. At very low thresholds accuracy falls to about 0.67.
- The best threshold in part 4 is found on the test rows. In a real project it is chosen on validation rows, and the test rows are used once at the end.

## Where this fits

- The same ideas are in `week-05/slides-revised.pdf`: r51 (splits and folds), r53 to r57 (metrics), r59 and r63 (ROC), r67 and r68 (imbalance), r70 (an exercise). `week-05/working_folder/file-comparison.md` lists the mistakes on those pages.
- `week-02/06` introduces the confusion matrix with two classes, and `week-05/02` introduces cross-validation. The week 6 posts can build on both.
- `status.md` in this folder is out of date. It says the only source is a decision tree deck, which now sits in week 7.
