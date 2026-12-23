---
title: "The ROC curve and the area under it"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Drawing an ROC curve by hand, computing the area under it, and knowing when it hides the truth."
---

A classifier gives each row a score: a number where higher means more likely positive. A [logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) gives a probability, which is one kind of score. A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) gives the share of positives in the leaf the row lands in. Nearest neighbours and random forests give scores too.

To get a prediction you pick a [threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/): any row at or above it is called positive. Precision, recall and F1 all depend on that threshold. When you compared [models A and B at 0.5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/), you compared one threshold out of many. A model that looks worse at 0.5 might look better at 0.4.

What you want is a picture of how well the model separates the two classes over all thresholds, and then a way to pick the threshold that suits your problem.

The **ROC curve** (receiver operating characteristic, a name from 1950s signal detection) puts every threshold in one picture. The **AUC** (area under the ROC curve) compresses it to a single number.

## One threshold, one point

A threshold gives [four counts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/). Two rates built from them are all the ROC curve needs:

$$
\begin{aligned}
\text{TPR} &= \frac{TP}{TP + FN} \\[6pt]
\text{FPR} &= \frac{FP}{FP + TN}
\end{aligned}
$$

TPR is the true positive rate, another name for [recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/): the share of real positives that the model finds. FPR is the false positive rate, which is $1 -$ [specificity](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/): the share of real negatives that the model wrongly calls positive.

Plot FPR along the bottom, TPR up the side. One threshold gives one point, written (FPR, TPR). [Model A at threshold 0.5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) had TP 4, FN 2, FP 1, TN 3, so its point is (0.25, 0.667).

The square has three important corners. At (0, 0) nothing is called positive. At (1, 1) everything is called positive. At (0, 1) the model is perfect: every positive found, no false alarm. The dashed diagonal from (0, 0) to (1, 1) is where TPR equals FPR, the line of random guessing. A coin flip calls the same share of both classes positive, so on average it lands on this line.

Up and to the left is better. Below the diagonal is worse than guessing, which means the model's ordering is partly turned round; reversing the scores puts the curve above. With few rows, a curve can dip below the diagonal by chance.

Every ROC curve starts at (0, 0) and ends at (1, 1). Drawing it needs at least one positive row and one negative row: otherwise one of the rates is 0/0.

```figure
corners
The ROC square. Perfect is top left, random guessing is the diagonal.
```

## Drawing the curve from a sorted list

Take model A and its ten customers. Positive (+) means the customer left the shop within a year. There are 6 positives and 4 negatives.

The steps by hand:

1. Sort the rows by score, highest first.
2. Start at (0, 0). The threshold is above every score, so nothing is called positive.
3. Lower the threshold one score at a time. Every row at or above it is called positive.
4. When the next row is a +, TP grows by 1, and the curve goes up by $1/6$. When it is a $-$, FP grows by 1, and the curve goes right by $1/4$.
5. End at (1, 1).

Why does this work? Lowering the threshold only adds rows to the called-positive side. A positive row changes only TP (and therefore only TPR), and a negative row changes only FP (and therefore only FPR). So each step moves in exactly one direction.

Before looking at the table, try to answer: the first three rows in the sorted list are all positive. Which way does the curve go from (0, 0)?

It goes straight up, three steps of $1/6$, reaching (0, 0.5). No negative has been called positive yet, so FPR stays at 0.

| Score, class | TP, FP | (FPR, TPR) |
|---|---|---|
| .93 + | 1, 0 | (0, .167) |
| .81 + | 2, 0 | (0, .333) |
| .66 + | 3, 0 | (0, .5) |
| .58 $-$ | 3, 1 | (.25, .5) |
| .54 + | 4, 1 | (.25, .667) |
| .47 + | 5, 1 | (.25, .833) |
| .42 + | 6, 1 | (.25, 1) |
| .36 $-$ | 6, 2 | (.5, 1) |
| .21 $-$ | 6, 3 | (.75, 1) |
| .08 $-$ | 6, 4 | (1, 1) |

FN and TN do not appear in the table, but you can fill them in from the totals: $\text{FN} = 6 - \text{TP}$ and $\text{TN} = 4 - \text{FP}$.

Notice that thresholds 0.5 and 0.54 would give exactly the same point: no score falls between them. So only the actual scores need trying.

```figure
steps
Model A sorted by score. Each positive steps up by one sixth, each negative steps right by one quarter. The ringed point is threshold 0.42.
```

## The area and what it means

The **AUC**, area under the ROC curve, runs from 0 to 1. For model A, cut the staircase into rectangles, each width times height:

- FPR 0 to 0.25, height 0.5: $0.25 \times 0.5 = 0.125$.
- FPR 0.25 to 1, height 1: $0.75 \times 1 = 0.75$.
- AUC $= 0.875$.

### What 0.875 means

The AUC is the chance that a randomly chosen positive row scores higher than a randomly chosen negative row. A pair with equal scores counts half.

You can verify this by counting every pair. Model A has 6 positives and 4 negatives, so there are $6 \times 4 = 24$ pairs of one positive and one negative.

| Positive | Negatives below it |
|---|---|
| .93, .81, .66 | 4 each |
| .54, .47, .42 | 3 each |

The sum is $3 \times 4 + 3 \times 3 = 21$. Divide by the total: $21/24 = 0.875$, the same as the area.

Why are they the same? Imagine cutting the unit square into a grid of 6 rows and 4 columns, one cell for each pair, each cell with area $1/24$. A cell lies under the curve exactly when its positive row scores above its negative row (assuming no ties). Counting the cells under the curve and dividing by 24 gives both the area and the fraction of pairs in which the positive scores higher.

### Model B

Now try to predict: model B is scored on the same ten customers. Will it have more or fewer than 21 pairs with the positive on top?

Model B sorted: .77 +, .69 $-$, .62 +, .53 $-$, .50 +, .44 +, .31 +, .27 $-$, .15 $-$, .12 +.

By rectangles, B's staircase has four strips, each of width 0.25, at heights $1/6$, $2/6$, $5/6$, $5/6$. The area is $0.25 \times 13/6 = 0.542$.

By pairs, the negatives below each positive (in sorted order) are: 4, 3, 2, 2, 2, 0. The sum is 13. And $13/24 = 0.542$.

```figure
pairs
Every pair for each model. Model A: 21 of 24 cells lie under the curve. Model B: 13 of 24.
```

Model A ranks these ten customers much better than B. B is only a little better than guessing. But ten rows is weak evidence: each row is a step of $1/6$ or $1/4$, so the curve is coarse.

### Reading AUC values

- **1**: every positive is above every negative. Perfect ranking.
- **0.5**: no better than a random ordering. A model that gives every row the same score (always predicting "no") jumps from (0, 0) straight to (1, 1), with AUC 0.5.
- **Below 0.5**: the ordering is partly turned round. Reversing the scores turns an AUC of $a$ into $1 - a$, so 0.2 becomes 0.8. Before doing that, check that the positive class is the one you meant. Reversing only helps below 0.5: B's 0.542 would become $1 - 0.542 = 0.458$.

### What AUC does not tell you

AUC uses only the rank order of the scores. If you square every probability that model A gives, the order stays the same, and the AUC is still 0.875. So AUC does not say whether the probabilities can be trusted as actual likelihoods.

AUC belongs to the whole curve. A single threshold does not have an AUC.

### The trapezoid rule

The model A staircase had only flat and vertical segments, so rectangles were enough. In general, when rows share a score, the curve has sloping segments too (worked near the end). The general formula for any ROC curve is the **trapezoid rule**: for neighbouring points $(x_k, y_k)$ and $(x_{k+1}, y_{k+1})$, where $x$ is FPR and $y$ is TPR, add up width times mean height:

$$
\sum_k (x_{k+1} - x_k)\,
  \frac{y_k + y_{k+1}}{2}
$$

A flat piece has equal heights, so the mean is just the height, giving a rectangle. A vertical piece has zero width, so it adds nothing. A sloping piece gives the area of a trapezoid.

## Choosing a threshold from the curve

Each plotted point on the curve is a threshold. The AUC does not choose one for you.

One simple way: pick the point nearest the perfect corner (0, 1). The distance from any point to that corner is:

$$
\sqrt{
  \text{FPR}^2
  + (1 - \text{TPR})^2
}
$$

For model A:

| Threshold | Point | Distance |
|---|---|---|
| .66 | (0, .5) | .5 |
| .54 | (.25, .667) | .417 |
| .47 | (.25, .833) | .3 |
| .42 | (.25, 1) | .25 |
| .36 | (.5, 1) | .5 |

The nearest point is at threshold 0.42. This also happens to be the best F1 among the thresholds [tried in the earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/), but the two methods need not agree in general.

The distance rule treats both rates alike. It knows nothing about costs or class sizes. When you know the [cost of each kind of mistake](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/), use total cost to choose instead.

Whatever method you use, pick the threshold on [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), not test rows.

## Comparing two models

If one curve lies above the other everywhere, it is better at every FPR. Model A is at or above model B everywhere, so A is the better ranker on these ten rows.

But curves can cross, and then AUC alone cannot settle the question.

Models C and D are scored on 5 positives and 5 negatives. Sorted from highest score:

- C: + + + $-$ $-$ $-$ $-$ $-$ + +
- D: $-$ $-$ + + + + + $-$ $-$ $-$

C's curve goes straight up to TPR 0.6, then flat across the whole width. Its area is $1.0 \times 0.6 = 0.6$. D's curve goes right to FPR 0.4 (two negatives scored highest), then straight up to TPR 1. Its area is $0.6 \times 1.0 = 0.6$. The AUCs are equal.

The areas are equal. Does it matter which model you use?

```figure
cross
Two models with the same AUC of 0.6. C is higher on the left, D is higher on the right.
```

It matters a great deal. Below FPR 0.4, C has TPR 0.6 while D has TPR 0. From FPR 0.4 onward, D can reach TPR 1 while C is stuck at 0.6 until FPR reaches 1. So first decide which FPR values are acceptable, then compare the curves there. If only a few alarms can be checked, C is better. If missing nobody is what matters and you can bear 40% false alarms, D is better.

A higher AUC means a better ranking on average over all FPR values, including ones you would never use in practice.

## When positives are rare

[FPR divides by the real negatives](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/). When there are many negatives, even a small FPR is a large number of false alarms. The ROC curve and AUC do not show this.

Take model A's six positives again. Now repeat each negative 10 times (40 negatives total), then 100 times (400 negatives total), each copy with the same score as the original. Set the threshold at 0.42, so every positive is found.

Before looking at the numbers: what happens to the ROC curve? And what happens to precision?

| Negatives | TP, FP | Precision |
|---|---|---|
| 4 | 6, 1 | .857 |
| 40 | 6, 10 | .375 |
| 400 | 6, 100 | .057 |

The ROC point stays at (0.25, 1) and the AUC stays at 0.875 in all three cases. TPR looks only at the positives, and FPR looks only at the negatives, so neither depends on how many rows the other class has. Repeating every negative equally often also leaves the share of them above the threshold unchanged, so FPR itself does not move. But [precision falls as the negatives grow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/), because the false alarms pile up among the calls.

The **precision-recall curve** plots recall across and precision up, one point for each threshold. It shows how the false alarms look among the rows the model actually calls positive. You can see [how precision and recall trade off as the threshold moves](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

```figure
rare
Precision against recall for model A. With 4 negatives, precision stays high. With 40, it drops sharply.
```

The first three points are the same in both, because no negative has been called yet. After that, with 40 negatives, precision drops to 0.23 at recall 0.5, is 0.375 at recall 1 (threshold 0.42), and ends at 0.13.

For random scores the precision-recall curve is roughly a flat line at the share of positives. With 6 positives out of 10 that line sits at 0.6. With 6 out of 46 it sits at 0.13. So 0.5 is not the baseline on this curve; the baseline moves with the class shares.

One thing to note: lowering the threshold can never decrease recall, but precision can go either way.

A larger example: 900 payments, 49 of them fraudulent, scored by a random forest (many trees voting). The AUC is 0.910. A threshold that finds 41 of the 49 frauds (recall 0.837) also flags 71 good payments. The FPR is $71/851 = 0.083$, which looks small. But the precision is $41/112 = 0.366$: nearly two out of three alarms are false.

When positives are rare, look at the precision-recall curve too, and pay close attention to the left end of the ROC curve. The AUC still compares rankings fairly on the same set of rows.

## Which models can have an ROC curve

Any two-class classifier that gives a score: logistic regression (probability), a decision tree (share of positives in the leaf), nearest neighbours (share of the votes), a random forest. A small tree has only a few leaves, so it produces few different scores and the curve has few points.

If a model gives only labels and no score, you have a single point, joined to the two corners (0, 0) and (1, 1). For model A at threshold 0.5, that area is $(0.667 + 0.75)/2 = 0.708$, which is the [balanced accuracy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/), not 0.875.

Regression does not apply. A regression model's output is a number to predict, and the rows have no positive and negative class.

Three or more classes: one curve for each class against the rest ([a later post of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/08-more-than-two-classes/)).

Which rows to use: [test or validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), not training rows. On training rows the curve comes out too good, as a rule. A curve that passes through (0, 1) on test rows means perfect separation. That is the ideal, and it is rare in real data: check that no test row was used in training and that no feature gives the answer away.

## In code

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

`roc_auc_score` takes the true classes first, then the scores. For a fitted model with classes 0 and 1, pass `model.predict_proba(X)[:, 1]` as the scores: the probability of class 1.

A common slip is to pass the predicted labels in place of the scores. The function does not complain, but the number is different: 0.708 instead of 0.875 for model A. That 0.708 is the balanced accuracy, not the AUC of the full curve.

`drop_intermediate=False` keeps every point. The default leaves out points that lie on a straight line between their neighbours, which does not change the area.

In [cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/), pass `scoring="roc_auc"` to `cross_validate`.

## Rows with the same score

Two rows can share a score. Take this list and find the points, the area and the threshold nearest to (0, 1). Scores: .95 +, .93 +, .87 $-$, .85 $-$, .85 $-$, .85 +, .76 $-$, .53 +, .43 $-$, .25 +. That is 5 positives and 5 negatives.

Three rows share the score .85: two negatives and one positive. A threshold of .85 calls all three positive, because "at or above .85" takes them all. So there is one point per different score: 8 thresholds, not 10.

| Threshold | TP, FP | (FPR, TPR) |
|---|---|---|
| .95 | 1, 0 | (0, .2) |
| .93 | 2, 0 | (0, .4) |
| .87 | 2, 1 | (.2, .4) |
| .85 | 3, 3 | (.6, .6) |
| .76 | 3, 4 | (.8, .6) |
| .53 | 4, 4 | (.8, .8) |
| .43 | 4, 5 | (1, .8) |
| .25 | 5, 5 | (1, 1) |

The tie at .85 draws one sloping line from (.2, .4) to (.6, .6), because a jump of two negatives and one positive happens all at once.

```figure
tie
The sloping line from the tied rows at .85, and the dashed false corner that appears if each tied row is drawn separately.
```

Area by the trapezoid rule (the sloping part needs the mean of its two heights, which is 0.5):

$$
\begin{aligned}
&0.2(0.4) + 0.4(0.5) \\
&+ 0.2(0.6) + 0.2(0.8) \\
&= 0.08 + 0.20 \\
&\quad + 0.12 + 0.16 = 0.56
\end{aligned}
$$

By pairs, a tie counts half. Negatives below each positive: 5, 5, then for the positive at .85 there are two negatives below and two tied, giving $2 + 2 \times 0.5 = 3$, then 1, 0. Sum 14 out of 25, and $14/25 = 0.56$.

Nearest point to (0, 1): the point (0, .4) at threshold .93, with distance 0.6. The next nearest is threshold .87, at distance 0.632.

A common slip: give each tied row its own point. If the positive at .85 is taken first, you get a staircase with area 0.60 and a point at (.2, .6) with distance 0.447. But no threshold actually produces that point, and a different ordering of the tied rows gives a different area. The correct treatment is one move for all tied rows together.

## More worked examples

Two more lists to work with pen and paper. Try each one before you open it.

<details class="answers">
<summary>Worked example: five positives, five negatives</summary>

Find the points, the area and the threshold nearest to (0, 1). Scores and classes: .90 P, .80 P, .70 N, .60 P, .55 P, .54 N, .53 N, .51 N, .50 P, .40 N. Each P steps up by $1/5$, each N steps right by $1/5$.

| Score, class | TP, FP, TN, FN | (FPR, TPR) |
|---|---|---|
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

A quick check on each line: $\text{TP} + \text{FN} = 5$ and $\text{FP} + \text{TN} = 5$.

Area by rectangles:

$$
\begin{aligned}
&0.2(0.4) + 0.6(0.8) \\
&\quad + 0.2(1) = 0.76
\end{aligned}
$$

By pairs: negatives below each positive are 5, 5, 4, 4, 1. Sum 19 out of 25, and $19/25 = 0.76$.

Nearest point to (0, 1): the point (0.2, 0.8) at threshold 0.55. Its distance is $\sqrt{0.04 + 0.04} = 0.283$. The next nearest has distance 0.447.

</details>

<details class="answers">
<summary>Worked example: two thresholds and an area</summary>

Classes: 1, 0, 1, 0, 1 with scores .9, .7, .6, .3, .2. Which points do thresholds 0.8 and 0.5 give, and what is the AUC? There are 3 positives and 2 negatives.

The point when a score above 0.8 is called 1: TP 1, FP 0, giving (0, 0.333). The point when a score above 0.5 is called 1: TP 2, FP 1, giving (0.5, 0.667).

By pairs: .9 beats 2 negatives, .6 beats 1, .2 beats 0. Total 3 out of 6. AUC 0.5: this ranking is no better than random.

</details>

## Slips to avoid

- **Axes swapped.** FPR goes across, TPR goes up.
- **FPR divided by the wrong total.** FPR divides by the real negatives, not by all rows, and not by the rows called positive.
- **List not sorted.** Sort by score, highest first, before walking through the steps.
- **Tied rows given a point each.** Rows with the same score must move together: one point.
- **Labels given to `roc_auc_score` instead of scores.** No error message, just a different (and wrong) number.
- **AUC quoted for one threshold.** AUC belongs to the whole curve.
- **AUC read as accuracy.** An AUC of 0.875 does not mean 87.5% of the rows are classified correctly.

## Symbols

| Symbol | Meaning |
|---|---|
| TPR | "true positive rate": recall, up the side of the ROC square |
| FPR | "false positive rate": $1 -$ specificity, along the bottom |
| ROC | "R O C": receiver operating characteristic |
| AUC | "A U C": area under the ROC curve |
| $(x_k, y_k)$ | "x k, y k": point $k$ on the curve, FPR then TPR |

## What to remember

- One threshold, one point. FPR across, TPR up.
- Sort by score, highest first. A positive goes up by $1/\text{positives}$, a negative goes right by $1/\text{negatives}$. Same score: one move together.
- AUC is the chance that a random positive scores above a random negative. 1 is perfect, 0.5 is random.
- The curve offers thresholds. Costs, or the distance to (0, 1), choose one.
- Rare positives: the ROC curve can look fine while most alarms are false. Look at precision too.

## Test yourself

1. Scores: .9 +, .8 $-$, .7 +, .6 +, .4 $-$, .2 $-$. Write the points of the curve. Compute the AUC by area and by pairs.

2. Same list: which threshold is nearest to (0, 1)?

3. A model has AUC 0.2 on many test rows. What should you do?

4. 100 positives, 10,000 negatives. At the chosen threshold, TPR is 0.90 and FPR is 0.05. What is the precision?

5. Two fraud models have the same AUC and their curves cross. Staff can check only a few payments a day. What should you compare?

6. From the [post on measures](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/): recall 0.80, specificity 0.90. Which point of the ROC square is that?

7. Draw from memory the empty ROC square: axes, three corners, diagonal.

> **Answers.**
>
> 1. Points: (0, .333), (.333, .333), (.333, .667), (.333, 1), (.667, 1), (1, 1). Area: $0.333 \times 0.333 = 0.111$ and $0.667 \times 1 = 0.667$, together 0.778. Pairs: 3 + 2 + 2 = 7 out of 9, and $7/9 = 0.778$.
>
> 2. Threshold .6, point (.333, 1), distance .333.
>
> 3. Its ordering is mostly turned round. First check that the positive class is the one you meant. Reversing the scores gives AUC 0.8.
>
> 4. TP $= 90$, FP $= 0.05 \times 10{,}000 = 500$. Precision $= 90/590 = 0.153$.
>
> 5. The left end of the ROC curve: TPR at the small FPR the staff can afford. The precision at that point too.
>
> 6. FPR $= 1 - 0.90 = 0.10$. The point is (0.10, 0.80).
>
> 7. FPR across, TPR up. (0, 0): nothing called positive. (1, 1): everything called positive. (0, 1): perfect. The diagonal from (0, 0) to (1, 1): random guessing.

## Figures

```html figure=corners
<svg viewBox="0 0 300 290" role="img" aria-label="An empty square with the false positive rate across and the true positive rate up. Top left corner: perfect. Bottom left: nothing called positive. Top right: everything called positive. A dashed diagonal: random guessing.">
  <style>.corners-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .corners-bar { fill: var(--accent); } .corners-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .corners-pt { fill: var(--muted); } .corners-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .corners-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .corners-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <path class="corners-cut" d="M40.0 246.0 L260.0 26.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="40.0" y="17.0">TPR (recall)</text>
  <circle class="corners-bar" cx="40.0" cy="26.0" r="6"/>
  <circle class="corners-pt" cx="40.0" cy="246.0" r="5"/>
  <circle class="corners-pt" cx="260.0" cy="26.0" r="5"/>
  <text class="fig-text" x="52.0" y="44.0">perfect</text>
  <text class="fig-note" x="260.0" y="17.0" text-anchor="end">all called +</text>
  <text class="fig-note" x="70.0" y="238.0">none called +</text>
  <text class="fig-note" x="162.0" y="158.0">random</text>
  <text class="fig-text" x="66.4" y="96.4">better</text>
  <text class="fig-note" x="185.2" y="184.4">worse</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 324" role="img" aria-label="Model A: ten rows sorted by score, + + + - + + + - - -, and the curve they draw. Each + goes up by one sixth, each - goes right by one quarter. The cut at 0.42 gives the point 0.25 across, 1 up.">
  <style>.steps-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .steps-bar { fill: var(--accent); } .steps-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .steps-pt { fill: var(--muted); } .steps-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .steps-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .steps-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <path class="steps-bar" d="M22.0 6.6 L28.0 17.4 H16.0 Z"/>
  <text class="fig-note" x="22.0" y="34.0" text-anchor="middle">.93</text>
  <path class="steps-bar" d="M50.4 6.6 L56.4 17.4 H44.4 Z"/>
  <text class="fig-note" x="50.4" y="34.0" text-anchor="middle">.81</text>
  <path class="steps-bar" d="M78.8 6.6 L84.8 17.4 H72.8 Z"/>
  <text class="fig-note" x="78.8" y="34.0" text-anchor="middle">.66</text>
  <rect class="steps-soft" x="102.2" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="107.2" y="34.0" text-anchor="middle">.58</text>
  <path class="steps-bar" d="M135.6 6.6 L141.6 17.4 H129.6 Z"/>
  <text class="fig-note" x="135.6" y="34.0" text-anchor="middle">.54</text>
  <path class="steps-bar" d="M164.0 6.6 L170.0 17.4 H158.0 Z"/>
  <text class="fig-note" x="164.0" y="34.0" text-anchor="middle">.47</text>
  <path class="steps-bar" d="M192.4 6.6 L198.4 17.4 H186.4 Z"/>
  <text class="fig-note" x="192.4" y="34.0" text-anchor="middle">.42</text>
  <rect class="steps-soft" x="215.8" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="220.8" y="34.0" text-anchor="middle">.36</text>
  <rect class="steps-soft" x="244.2" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="249.2" y="34.0" text-anchor="middle">.21</text>
  <rect class="steps-soft" x="272.6" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="277.6" y="34.0" text-anchor="middle">.08</text>
  <rect class="fig-box" x="44.0" y="68.0" width="224.0" height="216.0"/>
  <path class="steps-cut" d="M44.0 284.0 L268.0 68.0"/>
  <text class="fig-note" x="44.0" y="302.0" text-anchor="middle">0</text>
  <text class="fig-note" x="100.0" y="302.0" text-anchor="middle">0.25</text>
  <text class="fig-note" x="156.0" y="302.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="212.0" y="302.0" text-anchor="middle">0.75</text>
  <text class="fig-note" x="268.0" y="302.0" text-anchor="middle">1</text>
  <text class="fig-note" x="38.0" y="285.0" text-anchor="end">0</text>
  <text class="fig-note" x="38.0" y="180.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38.0" y="72.0" text-anchor="end">1</text>
  <text class="fig-note" x="156.0" y="317.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="44.0" y="59.0">TPR</text>
  <path class="steps-hot" d="M44.0 284.0 L44.0 248.0 L44.0 212.0 L44.0 176.0 L100.0 176.0 L100.0 140.0 L100.0 104.0 L100.0 68.0 L156.0 68.0 L212.0 68.0 L268.0 68.0"/>
  <text class="fig-text" x="72.0" y="270.0">.93</text>
  <text class="fig-text" x="52.0" y="234.0">.81</text>
  <text class="fig-text" x="52.0" y="198.0">.66</text>
  <text class="fig-note" x="72.0" y="169.0" text-anchor="middle">.58</text>
  <text class="fig-text" x="108.0" y="162.0">.54</text>
  <text class="fig-text" x="108.0" y="126.0">.47</text>
  <text class="fig-text" x="108.0" y="90.0">.42</text>
  <text class="fig-note" x="128.0" y="61.0" text-anchor="middle">.36</text>
  <text class="fig-note" x="184.0" y="61.0" text-anchor="middle">.21</text>
  <text class="fig-note" x="240.0" y="61.0" text-anchor="middle">.08</text>
  <circle class="steps-bar" cx="44.0" cy="284.0" r="3"/>
  <circle class="steps-bar" cx="44.0" cy="248.0" r="3"/>
  <circle class="steps-bar" cx="44.0" cy="212.0" r="3"/>
  <circle class="steps-bar" cx="44.0" cy="176.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="176.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="140.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="104.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="68.0" r="3"/>
  <circle class="steps-bar" cx="156.0" cy="68.0" r="3"/>
  <circle class="steps-bar" cx="212.0" cy="68.0" r="3"/>
  <circle class="steps-bar" cx="268.0" cy="68.0" r="3"/>
  <circle class="steps-hot" cx="100.0" cy="68.0" r="7"/>
</svg>
```

```html figure=pairs
<svg viewBox="0 0 300 206" role="img" aria-label="Two squares of 24 cells, one for each pair of a positive and a negative row. Model A: 21 cells lie under the curve. Model B: 13.">
  <style>.pairs-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .pairs-bar { fill: var(--accent); } .pairs-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .pairs-pt { fill: var(--muted); } .pairs-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .pairs-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .pairs-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <text class="fig-text" x="22.0" y="14.0">model A</text>
  <text class="fig-note" x="22.0" y="31.0">TPR</text>
  <g>
  <rect class="pairs-cell" x="22.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="22.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="22.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="22.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="22.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="22.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="40.0" width="30.0" height="23.0"/>
  </g>
  <path class="pairs-hot" d="M22.0 178.0 L22.0 155.0 L22.0 132.0 L22.0 109.0 L52.0 109.0 L52.0 86.0 L52.0 63.0 L52.0 40.0 L82.0 40.0 L112.0 40.0 L142.0 40.0"/>
  <text class="fig-text" x="142.0" y="31.0" text-anchor="end">21 of 24</text>
  <text class="fig-note" x="82.0" y="196.0" text-anchor="middle">FPR</text>
  <text class="fig-text" x="168.0" y="14.0">model B</text>
  <text class="fig-note" x="168.0" y="31.0">TPR</text>
  <g>
  <rect class="pairs-cell" x="168.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="198.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="198.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="228.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="258.0" y="40.0" width="30.0" height="23.0"/>
  </g>
  <path class="pairs-hot" d="M168.0 178.0 L168.0 155.0 L198.0 155.0 L198.0 132.0 L228.0 132.0 L228.0 109.0 L228.0 86.0 L228.0 63.0 L258.0 63.0 L288.0 63.0 L288.0 40.0"/>
  <text class="fig-text" x="288.0" y="31.0" text-anchor="end">13 of 24</text>
  <text class="fig-note" x="228.0" y="196.0" text-anchor="middle">FPR</text>
</svg>
```

```html figure=cross
<svg viewBox="0 0 300 290" role="img" aria-label="Two curves with the same area, 0.60. C goes straight up to 0.6, then across. D goes across to 0.4, then straight up to 1. C is higher left of 0.4, D is higher right of it.">
  <style>.cross-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cross-bar { fill: var(--accent); } .cross-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cross-pt { fill: var(--muted); } .cross-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .cross-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .cross-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <path class="cross-cut" d="M40.0 246.0 L260.0 26.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="128.0" y="264.0" text-anchor="middle">0.4</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="118.0" text-anchor="end">0.6</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="40.0" y="17.0">TPR (recall)</text>
  <path class="cross-hot" d="M40.0 246.0 L40.0 202.0 L40.0 158.0 L40.0 114.0 L84.0 114.0 L128.0 114.0 L172.0 114.0 L216.0 114.0 L260.0 114.0 L260.0 70.0 L260.0 26.0"/>
  <path class="cross-soft" d="M40.0 246.0 L84.0 246.0 L128.0 246.0 L128.0 202.0 L128.0 158.0 L128.0 114.0 L128.0 70.0 L128.0 26.0 L172.0 26.0 L216.0 26.0 L260.0 26.0"/>
  <text class="fig-text" x="53.2" y="106.0">model C</text>
  <text class="fig-note" x="138.0" y="44.0">model D</text>
</svg>
```

```html figure=rare
<svg viewBox="0 0 300 306" role="img" aria-label="Precision against recall for model A at every cut. With 4 negatives, precision stays between 0.6 and 1. With 40 negatives it falls to 0.23 at a recall of 0.5 and is never above 0.38 after that.">
  <style>.rare-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .rare-bar { fill: var(--accent); } .rare-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .rare-pt { fill: var(--muted); } .rare-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .rare-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .rare-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="264.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="140.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">recall</text>
  <text class="fig-note" x="40.0" y="17.0">precision</text>
  <path class="rare-soft" d="M76.7 26.0 L113.3 26.0 L150.0 26.0 L150.0 81.0 L186.7 70.0 L223.3 62.7 L260.0 57.4 L260.0 81.0 L260.0 99.3 L260.0 114.0"/>
  <circle class="rare-pt" cx="76.7" cy="26.0" r="3.5"/>
  <circle class="rare-pt" cx="113.3" cy="26.0" r="3.5"/>
  <circle class="rare-pt" cx="150.0" cy="26.0" r="3.5"/>
  <circle class="rare-pt" cx="150.0" cy="81.0" r="3.5"/>
  <circle class="rare-pt" cx="186.7" cy="70.0" r="3.5"/>
  <circle class="rare-pt" cx="223.3" cy="62.7" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="57.4" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="81.0" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="99.3" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="114.0" r="3.5"/>
  <path class="rare-hot" d="M76.7 26.0 L113.3 26.0 L150.0 26.0 L150.0 195.2 L186.7 183.1 L223.3 172.7 L260.0 163.5 L260.0 195.2 L260.0 209.3 L260.0 217.3"/>
  <circle class="rare-bar" cx="76.7" cy="26.0" r="3.5"/>
  <circle class="rare-bar" cx="113.3" cy="26.0" r="3.5"/>
  <circle class="rare-bar" cx="150.0" cy="26.0" r="3.5"/>
  <circle class="rare-bar" cx="150.0" cy="195.2" r="3.5"/>
  <circle class="rare-bar" cx="186.7" cy="183.1" r="3.5"/>
  <circle class="rare-bar" cx="223.3" cy="172.7" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="163.5" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="195.2" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="209.3" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="217.3" r="3.5"/>
  <text class="fig-note" x="251.2" y="41.4" text-anchor="end">4 negatives</text>
  <text class="fig-text" x="244.6" y="153.6" text-anchor="end">40 negatives</text>
  <text class="fig-note" x="150.0" y="300.0" text-anchor="middle">the ROC curve is the same</text>
</svg>
```

```html figure=tie
<svg viewBox="0 0 300 290" role="img" aria-label="Three rows share the score 0.85. Taken together they draw one sloping line from 0.2, 0.4 to 0.6, 0.6. Drawn one by one they make a false corner at 0.2, 0.6.">
  <style>.tie-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .tie-bar { fill: var(--accent); } .tie-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .tie-pt { fill: var(--muted); } .tie-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .tie-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .tie-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="84.0" y="264.0" text-anchor="middle">0.2</text>
  <text class="fig-note" x="172.0" y="264.0" text-anchor="middle">0.6</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="162.0" text-anchor="end">0.4</text>
  <text class="fig-note" x="34.0" y="118.0" text-anchor="end">0.6</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="40.0" y="17.0">TPR (recall)</text>
  <path class="tie-cut" d="M84.0 158.0 V114.0 H172.0"/>
  <path class="tie-hot" d="M40.0 246.0 L40.0 202.0 L40.0 158.0 L84.0 158.0 L172.0 114.0 L216.0 114.0 L216.0 70.0 L260.0 70.0 L260.0 26.0"/>
  <circle class="tie-bar" cx="40.0" cy="246.0" r="3.5"/>
  <circle class="tie-bar" cx="40.0" cy="202.0" r="3.5"/>
  <circle class="tie-bar" cx="40.0" cy="158.0" r="3.5"/>
  <circle class="tie-bar" cx="84.0" cy="158.0" r="3.5"/>
  <circle class="tie-bar" cx="172.0" cy="114.0" r="3.5"/>
  <circle class="tie-bar" cx="216.0" cy="114.0" r="3.5"/>
  <circle class="tie-bar" cx="216.0" cy="70.0" r="3.5"/>
  <circle class="tie-bar" cx="260.0" cy="70.0" r="3.5"/>
  <circle class="tie-bar" cx="260.0" cy="26.0" r="3.5"/>
  <circle class="tie-soft" cx="84.0" cy="114.0" r="5"/>
  <text class="fig-note" x="88.0" y="102.0">no cut gives this</text>
  <text class="fig-text" x="132.4" y="153.6">3 rows at .85</text>
</svg>
```
