# Facts for "The ROC curve and the area under it"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Data sets are made up, unless a line says otherwise. Keep the main path short: draw the curve by hand, what the area means, cutting, comparing, rare positives. The other examples go near the end.

## Links (full addresses, use each once or more)
- the four counts, recall, specificity, FPR, balanced accuracy, models A and B with their ten customers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/
- threshold as a setting, threshold from costs, precision falling as negatives grow, the fraud table with an AUC for each model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/
- validation rows, folds, `cross_validate`: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/
- training, validation and test rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- a probability from logistic regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/
- a tree as a classifier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/
- precision against recall as the threshold moves, with a slider: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/

Name without a link, post of this week still to come: more than two classes.

## What problem this solves
- a model gives each row a **score**: a number, higher means more likely positive. a probability is one kind of score
- precision, recall, F1 all need a threshold first. two models at 0.5 compared: only one threshold of many compared
- wanted: how well the model separates the classes over all thresholds. then: which threshold to use
- **ROC curve**: every threshold in one picture. **AUC**: the area under it, one number

## One threshold, one point. Figure `corners`
- a threshold gives four counts. two rates from them, reminder of post 05:

$$
\begin{aligned}
\text{TPR} &= \frac{TP}{TP + FN} \\[6pt]
\text{FPR} &= \frac{FP}{FP + TN}
\end{aligned}
$$

- TPR, true positive rate: recall. share of real positives found. FPR, false positive rate: $1 -$ specificity. share of real negatives wrongly called positive
- plot: FPR across, TPR up. one threshold = one point, written (FPR, TPR)
- model A at 0.5 (post 05): TP 4, FN 2, FP 1, TN 3. point (0.25, 0.667)
- corners. (0, 0): nothing called positive. (1, 1): everything called positive. (0, 1): perfect, all positives found, no false alarm
- every curve starts at (0, 0) and ends at (1, 1)
- diagonal, TPR = FPR: random guessing. a coin calls the same share of both classes positive
- up and to the left: better. below the diagonal: worse than guessing. order turned round, so reversing the scores puts it above. with few rows a curve can dip below by chance
- needs at least one positive and one negative row: otherwise one rate is 0/0
- name: **receiver operating characteristic**, from signal detection, telling a signal from noise in a receiver, 1950s
- `corners`: the empty square, its corners, the dashed diagonal

## Drawing the curve from a sorted list. Figure `steps`
- model A, ten customers, positive (+): left the shop within a year. 6 positive, 4 negative
- steps by hand:
  1. sort by score, highest first
  2. start at (0, 0): threshold above every score, nothing called positive
  3. lower the threshold one score at a time. rows at or above it are called positive
  4. next row a +: TP grows by 1, go up by 1/6. next row a -: FP grows by 1, go right by 1/4
  5. end at (1, 1)
- why it works: lowering the threshold only adds rows to the called-positive side. a + changes only TPR, a - only FPR
- question to the reader before the table: first three rows are all +. which way does the curve go?

| Score, class | TP, FP | (FPR, TPR) |
| --- | --- | --- |
| .93 + | 1, 0 | (0, .167) |
| .81 + | 2, 0 | (0, .333) |
| .66 + | 3, 0 | (0, .5) |
| .58 - | 3, 1 | (.25, .5) |
| .54 + | 4, 1 | (.25, .667) |
| .47 + | 5, 1 | (.25, .833) |
| .42 + | 6, 1 | (.25, 1) |
| .36 - | 6, 2 | (.5, 1) |
| .21 - | 6, 3 | (.75, 1) |
| .08 - | 6, 4 | (1, 1) |

- FN and TN from the totals: FN = 6 - TP, TN = 4 - FP
- thresholds .5 and .54 give the same point: no score between them. so only the scores themselves need trying
- rows with the same score: one cut takes all of them. they move together, one point. worked near the end
- `steps`: sorted rows on top (triangle +, square -), the staircase below. each score beside its own step. ringed point: threshold 0.42

## The area and what it means. Figure `pairs`
- **AUC**, area under the ROC curve. from 0 to 1
- model A, staircase cut into rectangles, width times height:
  - FPR 0 to 0.25, height 0.5: $0.25 \times 0.5 = 0.125$
  - FPR 0.25 to 1, height 1: $0.75 \times 1 = 0.75$
  - AUC $= 0.875$
- meaning: the chance that a random positive row scores higher than a random negative row. a pair with equal scores counts half
- count the pairs, model A: $6 \times 4 = 24$ pairs of one + and one -

| Positive | negatives below it |
| --- | --- |
| .93, .81, .66 | 4 each |
| .54, .47, .42 | 3 each |

- $3 \times 4 + 3 \times 3 = 21$. $21/24 = 0.875$, same as the area
- why the same: cut the square into 6 rows and 4 columns, one cell for each pair, each of area 1/24. a cell lies under the curve exactly when its positive scores above its negative (no ties)
- question to the reader: model B on the same customers. more or fewer than 21?
- model B sorted: .77 +, .69 -, .62 +, .53 -, .50 +, .44 +, .31 +, .27 -, .15 -, .12 +
- B, rectangles: width 0.25 each at heights 1/6, 2/6, 5/6, 5/6. $0.25 \times 13/6 = 0.542$
- B, pairs: negatives below each + in that order: 4, 3, 2, 2, 2, 0. sum 13. $13/24 = 0.542$
- A ranks these ten customers much better. B little better than guessing. ten rows only: weak evidence, one row is a step of 1/6 or 1/4
- `pairs`: 24 cells for each model, filled cells under the curve. 21 against 13
- reading values: 1, every positive above every negative. 0.5, no better than random order. below 0.5, order partly turned round. reversing the scores of B: $1 - 0.542 = 0.458$
- a model that gives every row the same score (always "no"): one jump from (0, 0) to (1, 1), AUC 0.5
- AUC uses only the order of the scores. square every probability of A: same order, still 0.875. so AUC does not say whether the probabilities can be trusted
- AUC belongs to the whole curve. a single threshold has no AUC
- general rule for any ROC curve, sloping parts too, the **trapezoid rule**: for neighbouring points $(x_k, y_k)$ and $(x_{k+1}, y_{k+1})$, $x$ the FPR and $y$ the TPR, add up width times mean height:

$$
\sum_k (x_{k+1} - x_k)\,\frac{y_k + y_{k+1}}{2}
$$

- flat piece: the two heights are equal, a rectangle. vertical piece: width 0, adds nothing

## Choosing a threshold from the curve
- each point is a threshold. AUC does not choose one
- one simple way: the point nearest the perfect corner (0, 1). distance:

$$
\sqrt{\text{FPR}^2 + (1 - \text{TPR})^2}
$$

- model A:

| Threshold | point | distance |
| --- | --- | --- |
| .66 | (0, .5) | .5 |
| .54 | (.25, .667) | .417 |
| .47 | (.25, .833) | .3 |
| .42 | (.25, 1) | .25 |
| .36 | (.5, 1) | .5 |

- nearest: 0.42. also the best F1 of the thresholds tried in post 06. the two need not agree in general
- condition: the distance treats both rates alike. it knows no costs and no class sizes. costs known: use the total cost (link, post 06)
- threshold chosen on validation rows, not test rows

## Comparing two models. Figure `cross`
- one curve above the other everywhere: better at every FPR. model A against B: A at or above B everywhere
- curves cross: AUC alone cannot settle it
- models C and D, 5 positive and 5 negative rows. sorted, highest first:
  - C: + + + - - - - - + +
  - D: - - + + + + + - - -
- C area: height 0.6 over the whole width, 0.6. D area: height 0 to FPR 0.4, then 1: $0.6 \times 1 = 0.6$. same AUC
- question to the reader before the figure: the areas are equal. does it matter which one is used?
- FPR below 0.4: C, TPR 0.6 against 0. from FPR 0.4 on: D can reach TPR 1, C still 0.6 until FPR 1
- so first say which FPR is acceptable, then compare there. few alarms can be checked: C. missing nobody matters most and 40% false alarms can be borne: D
- `cross`: C filled colour line, D grey line
- higher AUC: better ranking on average over all FPR values, including ones never used

## When positives are rare. Figure `rare`
- FPR divides by all real negatives. many negatives: a small FPR is still many false alarms. ROC and AUC do not show it
- model A again. the same 6 positives, each negative repeated 10 times, then 100 times. threshold 0.42:

| Negatives | TP, FP | precision |
| --- | --- | --- |
| 4 | 6, 1 | .857 |
| 40 | 6, 10 | .375 |
| 400 | 6, 100 | .057 |

- question to the reader before the table: what happens to the ROC curve, and to precision?
- point (0.25, 1) and AUC 0.875 the same in all three. TPR looks only at positives, FPR only at negatives (post 06: precision falls, recall and FPR stay)
- **precision-recall curve**: recall across, precision up, one point for each threshold. shows the false alarms among the calls
- random scores: about a flat line at the share of positives. 6 of 10: 0.6. 6 of 46: 0.13. so its baseline moves with the class shares; 0.5 is not the baseline
- lowering the threshold: recall never falls, precision can go either way
- `rare`: precision-recall for A with 4 and with 40 negatives. the first three points are shared. with 40, precision drops to 0.23 at recall 0.5, 0.375 at recall 1 (threshold 0.42), 0.13 at the last
- larger made-up case: 900 payments, 49 frauds, a random forest (many trees voting). AUC 0.910. a threshold that finds 41 of the 49 (recall 0.837) also flags 71 good payments
  - FPR $= 71/851 = 0.083$, looks small. precision $= 41/112 = 0.366$: nearly two of three alarms false
- rare positives: look at the precision-recall curve too, and at the left end of the ROC curve. AUC still compares rankings fairly on the same rows

## Which models can have an ROC curve
- any two-class classifier that gives a score: logistic regression (probability), decision tree (share of positives in the leaf), nearest neighbours (share of the votes), random forest
- a small tree has few leaves, so few different scores and few points
- only labels, no score: one point, joined to the two corners. for model A at 0.5 that area is $(0.667 + 0.75)/2 = 0.708$, the balanced accuracy, not 0.875
- regression: no. its output is a number to predict, the rows have no positive and negative class
- three or more classes: one curve for each class against the rest (later post of this week)
- which rows: test or validation rows, not training rows. on training rows the curve comes out too good, as a rule
- a curve through (0, 1) on test rows: perfect order, the ideal. also rare in real data: check that no test row was used in training and no feature gives the answer away

### In code. Output run and checked
```python
from sklearn.metrics import (
    roc_auc_score, roc_curve)

y = [1, 0, 1, 1, 0, 1, 0, 1, 0, 1]
a = [.81, .36, .47, .93, .58,
     .66, .08, .42, .21, .54]
b = [.62, .15, .12, .44, .53,
     .77, .27, .31, .69, .50]

print(round(roc_auc_score(y, a), 3))  # 0.875
print(round(roc_auc_score(y, b), 3))  # 0.542

# one point for each different score
fpr, tpr, cut = roc_curve(
    y, a, drop_intermediate=False)
for t, f, r in zip(cut, fpr, tpr):
    print(t, f, round(r, 3))
# first line: inf 0.0 0.0 (nothing called positive)
# 0.42 gives 0.25 1.0

# the labels at 0.5 in place of the scores
labels = [int(v >= 0.5) for v in a]
print(round(roc_auc_score(y, labels), 3))  # 0.708
```
- `roc_auc_score` takes the true classes first, then the scores. for a fitted model with classes 0 and 1: `model.predict_proba(X)[:, 1]`, the probability of class 1
- labels in place of scores: the usual slip. no error, a different number
- `drop_intermediate=False`: keeps every point. default leaves out points that lie on a straight line, same area
- in cross-validation: `scoring="roc_auc"`

## More worked questions
### Five positives, five negatives
- scores and classes: .90 P, .80 P, .70 N, .60 P, .55 P, .54 N, .53 N, .51 N, .50 P, .40 N. table, curve, area, threshold?
- up by 1/5 for a P, right by 1/5 for an N

| Score, class | TP, FP, TN, FN | (FPR, TPR) |
| --- | --- | --- |
| .90 P | 1, 0, 5, 4 | (0, .2) |
| .80 P | 2, 0, 5, 3 | (0, .4) |
| .70 N | 2, 1, 4, 3 | (.2, .4) |
| .60 P | 3, 1, 4, 2 | (.2, .6) |
| .55 P | 4, 1, 4, 1 | (.2, .8) |
| .54 N | 4, 2, 3, 1 | (.4, .8) |
| .53 N | 4, 3, 2, 1 | (.6, .8) |
| .51 N | 4, 4, 1, 1 | (.8, .8) |
| .50 P | 5, 4, 1, 0 | (.8, 1) |
| .40 N | 5, 5, 0, 0 | (1, 1) |

- check in each line: TP + FN = 5, FP + TN = 5
- area: $0.2(0.4) + 0.6(0.8) + 0.2(1) = 0.76$. pairs: 5 + 5 + 4 + 4 + 1 = 19 of 25, 0.76
- nearest to (0, 1): (0.2, 0.8), threshold 0.55. $\sqrt{0.04 + 0.04} = 0.283$. next nearest 0.447

### Rows with the same score. Figure `tie`
- scores: .95 +, .93 +, .87 -, .85 -, .85 -, .85 +, .76 -, .53 +, .43 -, .25 +. 5 positive, 5 negative
- three rows at .85: two - and one +. "score at or above .85" takes all three. so one point for each **different** score: 8 thresholds, not 10

| Threshold | TP, FP | (FPR, TPR) |
| --- | --- | --- |
| .95 | 1, 0 | (0, .2) |
| .93 | 2, 0 | (0, .4) |
| .87 | 2, 1 | (.2, .4) |
| .85 | 3, 3 | (.6, .6) |
| .76 | 3, 4 | (.8, .6) |
| .53 | 4, 4 | (.8, .8) |
| .43 | 4, 5 | (1, .8) |
| .25 | 5, 5 | (1, 1) |

- the tie: one sloping line from (.2, .4) to (.6, .6)
- area by the trapezoid rule: $0.2(0.4) + 0.4(0.5) + 0.2(0.6) + 0.2(0.8)$ $= 0.08 + 0.20 + 0.12 + 0.16 = 0.56$. 0.5 is the mean height of the sloping part
- pairs, a tie counts half. negatives below each +: 5, 5, then for .85 two below and two tied, $2 + 2 \times 0.5 = 3$, then 1, 0. sum 14 of 25, 0.56
- nearest to (0, 1): (0, .4), threshold .93, distance 0.6. next: threshold .87, 0.632
- usual slip: each tied row given its own point. if the + is taken first: a staircase with area 0.60 and a point (.2, .6) at distance 0.447. no threshold gives that point, and a different order of the tied rows gives a different area
- `tie`: the sloping line, and dashed the false corner

### Two thresholds and an area
- classes 1, 0, 1, 0, 1 with scores .9, .7, .6, .3, .2. points when a score above 0.8 is called 1, and above 0.5? AUC?
- 3 positive, 2 negative. above 0.8: TP 1, FP 0, point (0, 0.333). above 0.5: TP 2, FP 1, point (0.5, 0.667)
- pairs: .9 beats 2, .6 beats 1, .2 beats 0. 3 of 6. AUC 0.5: this order is no better than random

## Slips to avoid
- axes swapped: FPR across, TPR up
- FPR divided by all rows, or by the rows called positive. it divides by the real negatives
- list not sorted before the steps
- tied rows given a point each
- labels given to `roc_auc_score` in place of scores
- AUC quoted for one threshold
- AUC read as accuracy. 0.875 does not mean 87.5% of the rows are called right

## Symbols
| symbol | how to say it, and what it means |
| --- | --- |
| TPR | "true positive rate": recall, up the side |
| FPR | "false positive rate": $1 -$ specificity, along the bottom |
| ROC | "R O C": receiver operating characteristic |
| AUC | "A U C": area under the ROC curve |
| $(x_k, y_k)$ | "x k, y k": point number $k$ on the curve, FPR then TPR |

## To remember
- one threshold, one point. FPR across, TPR up
- sort, highest first. + goes up by 1/positives, - goes right by 1/negatives. same score: one move together
- AUC: chance that a random positive scores above a random negative. 1 perfect, 0.5 random
- the curve offers thresholds. costs, or the distance to (0, 1), choose one
- rare positives: ROC can look fine while most alarms are false. look at precision too

## Test yourself
1. scores .9 +, .8 -, .7 +, .6 +, .4 -, .2 -. points of the curve? AUC by area and by pairs? -> (0, .333), (.333, .333), (.333, .667), (.333, 1), (.667, 1), (1, 1). area $0.333 \times 0.333 + 0.667 \times 1 = 0.778$. pairs 3 + 2 + 2 = 7 of 9
2. same list: threshold nearest to (0, 1)? -> .6, point (.333, 1), distance .333
3. a model has AUC 0.2 on many test rows. what to do? -> its order is mostly turned round. first check that the positive class is the one meant. reversed scores give 0.8
4. 100 positives, 10,000 negatives. at the chosen threshold TPR 0.90, FPR 0.05. precision? -> TP 90, FP 500. 90/590 = 0.153
5. two fraud models, same AUC, curves cross. staff can check only a few payments a day. what to compare? -> the left end: TPR at the small FPR they can afford. precision there too
6. from the post on measures: recall 0.80, specificity 0.90. which point of the ROC square? -> (0.10, 0.80)
7. draw from memory the empty ROC square: axes, three corners, diagonal -> FPR across, TPR up. (0, 0) nothing called positive, (1, 1) everything, (0, 1) perfect. diagonal: random guessing
